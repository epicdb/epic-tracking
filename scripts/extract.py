#!/usr/bin/env python3

from __future__ import annotations

import argparse
import collections
import hashlib
import io
import json
import os
import re
import shutil
import struct
import subprocess
import sys
import tarfile
import tempfile
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

import brotli

CDN_BASE_URL = "https://content-download-egs.distro.on.epicgames.com/Builds/EGLv2"
STABLE_TARGET_URL = f"{CDN_BASE_URL}/stable-target.json"
EPIC_PAYLOAD_MARKER = b"EPICPAYLOAD\x00"
ZSTD_MAGIC = b"\x28\xb5\x2f\xfd"

# Vite outputs hashed files under /assets/ as <name>-<8-char-base64url>.<ext>
VITE_HASH_RE = re.compile(r"^(/assets/.+?)-([A-Za-z0-9_-]{8})(\.[A-Za-z0-9]+)$")
TEXT_REF_EXTENSIONS = {".js", ".mjs", ".cjs", ".css", ".html", ".htm"}

# Sentry Vite plugin injects a per-build release/debug-ID IIFE into every JS chunk,
# causing every untouched chunk to diff on every release unless stripped.
SENTRY_BANNER_RE = re.compile(
    r"\(function\s*\(\)\s*\{\s*try\s*\{\s*var\s+\w+\s*=[\s\S]{0,600}?"
    r"_sentryDebugIdIdentifier[\s\S]{0,200}?\}\s*catch\s*(?:\([^)]*\))?\s*\{\s*\}\s*\}\)\(\)[;,]?\s*"
)
SENTRY_DEBUG_ID_COMMENT_RE = re.compile(r"^//#\s*debugId=[0-9a-fA-F-]+\s*\r?\n?", re.MULTILINE)


def write_github_output(values: dict[str, str]) -> None:
    """Write key=value pairs to $GITHUB_OUTPUT when running inside GitHub Actions."""
    out_path = os.environ.get("GITHUB_OUTPUT")
    if not out_path:
        return
    with open(out_path, "a", encoding="utf-8") as f:
        for k, v in values.items():
            f.write(f"{k}={v}\n")


def fetch_json(url: str) -> dict[str, Any]:
    req = urllib.request.Request(url, headers={"User-Agent": "EpicDB-EGLv2-Tracker/1.0"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def download_file(url: str, dest: Path) -> None:
    req = urllib.request.Request(url, headers={"User-Agent": "EpicDB-EGLv2-Tracker/1.0"})
    with urllib.request.urlopen(req, timeout=300) as resp, open(dest, "wb") as out:
        total = resp.headers.get("Content-Length")
        total_int = int(total) if total and total.isdigit() else None
        downloaded = 0
        last_pct = -1
        while True:
            chunk = resp.read(1024 * 1024)
            if not chunk:
                break
            out.write(chunk)
            downloaded += len(chunk)
            if total_int:
                pct = int(downloaded * 100 / total_int)
                if pct >= last_pct + 10 or pct == 100:
                    print(
                        f"  Downloaded {downloaded / (1024 * 1024):.1f} / "
                        f"{total_int / (1024 * 1024):.1f} MB ({pct}%)",
                        flush=True,
                    )
                    last_pct = pct


def parse_pe_sections(data: bytes) -> tuple[int, list[tuple[str, int, int, int, int]], int]:
    """
    Parse PE headers and return (image_base, sections, security_dir_offset).
    Each section tuple is (name, virtual_address, virtual_size, raw_offset, raw_size).
    """
    if len(data) < 0x40 or data[:2] != b"MZ":
        raise ValueError("Input is not a valid PE executable (missing MZ header)")
    e_lfanew = struct.unpack_from("<I", data, 0x3C)[0]
    if data[e_lfanew : e_lfanew + 4] != b"PE\x00\x00":
        raise ValueError("Input is not a valid PE executable (missing PE signature)")

    _, num_sections, _, _, _, opt_hdr_size, _ = struct.unpack_from("<HHIIIHH", data, e_lfanew + 4)
    opt_off = e_lfanew + 24
    opt_magic = struct.unpack_from("<H", data, opt_off)[0]
    if opt_magic == 0x20B:  # PE32+ (64-bit)
        image_base = struct.unpack_from("<Q", data, opt_off + 24)[0]
        data_dir_off = opt_off + 112
    elif opt_magic == 0x10B:  # PE32 (32-bit)
        image_base = struct.unpack_from("<I", data, opt_off + 28)[0]
        data_dir_off = opt_off + 96
    else:
        raise ValueError(f"Unsupported PE optional header magic: {hex(opt_magic)}")

    # Security directory is DataDirectory[4]; its VirtualAddress field is a raw file offset.
    sec_dir_off, _ = struct.unpack_from("<II", data, data_dir_off + 4 * 8)

    sec_table_off = opt_off + opt_hdr_size
    sections: list[tuple[str, int, int, int, int]] = []
    for i in range(num_sections):
        off = sec_table_off + i * 40
        name = data[off : off + 8].rstrip(b"\x00").decode("ascii", errors="replace")
        vsize, vaddr, rsize, roff = struct.unpack_from("<IIII", data, off + 8)
        sections.append((name, vaddr, vsize, roff, rsize))

    return image_base, sections, sec_dir_off


def extract_pe_version(data: bytes) -> str | None:
    """Extract FileVersion or ProductVersion from PE .rsrc VS_VERSION_INFO."""
    _, sections, _ = parse_pe_sections(data)
    rsrc_bytes = data
    for name, _, _, roff, rsize in sections:
        if name == ".rsrc":
            rsrc_bytes = data[roff : roff + rsize]
            break

    for field in ("FileVersion", "ProductVersion"):
        key = field.encode("utf-16le")
        idx = rsrc_bytes.find(key)
        if idx == -1:
            continue
        # Skip key + null terminator + 4-byte alignment padding
        pos = idx + len(key) + 2
        if pos % 4:
            pos += 4 - (pos % 4)
        # Read UTF-16LE null-terminated string
        end = pos
        while end + 1 < len(rsrc_bytes):
            if rsrc_bytes[end] == 0 and rsrc_bytes[end + 1] == 0:
                break
            end += 2
        val = rsrc_bytes[pos:end].decode("utf-16le", errors="ignore").strip()
        if val:
            return val
    return None


def locate_setup_payload(setup_path: Path) -> tuple[int, int]:
    """
    Locate the embedded .tar.zst payload inside EpicGamesLauncherSetup.exe.
    Returns (payload_offset, payload_length).
    """
    file_size = setup_path.stat().st_size
    with open(setup_path, "rb") as f:
        hdr = f.read(min(0x4000, file_size))
        _, _, sec_dir_off = parse_pe_sections(hdr)

        search_end = sec_dir_off if sec_dir_off > 0 else file_size
        window = min(1024, search_end)
        f.seek(search_end - window)
        tail = f.read(window)

        idx = tail.rfind(EPIC_PAYLOAD_MARKER)
        if idx == -1:
            raise RuntimeError("Could not find EPICPAYLOAD marker in setup executable")

        marker_off = (search_end - window) + idx
        payload_len = struct.unpack_from("<Q", tail, idx + len(EPIC_PAYLOAD_MARKER))[0]
        payload_off = marker_off - payload_len
        if payload_off < 0:
            raise RuntimeError(f"Invalid payload bounds: offset={payload_off}, len={payload_len}")

        f.seek(payload_off)
        magic = f.read(4)
        if magic != ZSTD_MAGIC:
            raise RuntimeError(f"Expected zstd magic at {hex(payload_off)}, got {magic!r}")

    return payload_off, payload_len


def extract_launcher_from_setup(setup_path: Path, dest_exe: Path) -> None:
    """Extract only EpicGamesLauncher.exe from the .tar.zst payload inside EpicGamesLauncherSetup.exe."""
    payload_off, payload_len = locate_setup_payload(setup_path)
    print(
        f"Unpacking EpicGamesLauncher.exe from setup payload "
        f"(offset={hex(payload_off)}, {payload_len / (1024 * 1024):.1f} MB zstd)...",
        flush=True,
    )

    # Prefer pure-Python zstandard + tarfile when available (100% cross-platform)
    try:
        import zstandard  # type: ignore

        dctx = zstandard.ZstdDecompressor()
        with open(setup_path, "rb") as raw_f:
            raw_f.seek(payload_off)

            class BoundedReader(io.RawIOBase):
                def __init__(self, fh: Any, remaining: int) -> None:
                    self._fh = fh
                    self._remaining = remaining

                def readable(self) -> bool:
                    return True

                def readinto(self, b: bytearray | memoryview) -> int:
                    if self._remaining <= 0:
                        return 0
                    to_read = min(len(b), self._remaining)
                    chunk = self._fh.read(to_read)
                    n = len(chunk)
                    b[:n] = chunk
                    self._remaining -= n
                    return n

            with dctx.stream_reader(BoundedReader(raw_f, payload_len)) as zf:
                with tarfile.open(fileobj=zf, mode="r|") as tf:
                    for member in tf:
                        norm = member.name.lstrip("./")
                        if norm == "EpicGamesLauncher.exe":
                            src = tf.extractfile(member)
                            if src is None:
                                raise RuntimeError("EpicGamesLauncher.exe tar entry has no content")
                            with open(dest_exe, "wb") as out:
                                shutil.copyfileobj(src, out, length=1024 * 1024)
                            return
        raise RuntimeError("EpicGamesLauncher.exe not found inside setup tar.zst payload")
    except ImportError:
        pass

    # Fallback: stream through system tar (bsdtar on Windows 10/11 or GNU tar --zstd on Linux)
    tar_bin = "tar.exe" if os.name == "nt" else "tar"
    cmd = [tar_bin]
    if os.name != "nt":
        cmd.append("--zstd")
    cmd.extend(["-xf", "-", "-C", str(dest_exe.parent), "EpicGamesLauncher.exe"])

    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
    assert proc.stdin is not None
    with open(setup_path, "rb") as f:
        f.seek(payload_off)
        remaining = payload_len
        try:
            while remaining > 0:
                chunk = f.read(min(1024 * 1024, remaining))
                if not chunk:
                    break
                proc.stdin.write(chunk)
                remaining -= len(chunk)
        except BrokenPipeError:
            pass
        finally:
            proc.stdin.close()

    _, err = proc.communicate()
    if proc.returncode != 0 or not dest_exe.exists():
        # Retry with ./EpicGamesLauncher.exe in case tar paths are ./-prefixed
        cmd[-1] = "./EpicGamesLauncher.exe"
        proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
        assert proc.stdin is not None
        with open(setup_path, "rb") as f:
            f.seek(payload_off)
            remaining = payload_len
            try:
                while remaining > 0:
                    chunk = f.read(min(1024 * 1024, remaining))
                    if not chunk:
                        break
                    proc.stdin.write(chunk)
                    remaining -= len(chunk)
            except BrokenPipeError:
                pass
            finally:
                proc.stdin.close()
        _, err2 = proc.communicate()
        if proc.returncode != 0 or not dest_exe.exists():
            raise RuntimeError(
                f"Failed to unpack EpicGamesLauncher.exe via {tar_bin} "
                f"(install 'zstandard' python package or zstd CLI): "
                f"{err.decode(errors='replace')} / {err2.decode(errors='replace')}"
            )


def extract_tauri_assets(exe_path: Path) -> list[tuple[str, bytes, int]]:
    """
    Locate Tauri's embedded PHF asset map in .rdata and decompress all assets.
    Returns a list of (original_asset_path, decompressed_bytes, compressed_size).
    """
    data = exe_path.read_bytes()
    image_base, sections, _ = parse_pe_sections(data)

    def va_to_raw(va: int) -> int | None:
        if va < image_base:
            return None
        rva = va - image_base
        for _, vaddr, _, roff, rsize in sections:
            if vaddr <= rva < vaddr + rsize:
                return roff + (rva - vaddr)
        return None

    def raw_to_va(raw: int) -> int | None:
        for _, vaddr, _, roff, rsize in sections:
            if roff <= raw < roff + rsize:
                return image_base + vaddr + (raw - roff)
        return None

    def parse_entry(raw_off: int) -> tuple[str, int, int] | None:
        if raw_off < 0 or raw_off + 32 > len(data):
            return None
        k_ptr, k_len, v_ptr, v_len = struct.unpack_from("<4Q", data, raw_off)
        if not (1 <= k_len <= 1024) or v_len > 100_000_000:
            return None
        k_raw = va_to_raw(k_ptr)
        v_raw = va_to_raw(v_ptr)
        if k_raw is None or v_raw is None:
            return None
        if k_raw + k_len > len(data) or v_raw + v_len > len(data):
            return None
        try:
            key = data[k_raw : k_raw + k_len].decode("utf-8")
        except UnicodeDecodeError:
            return None
        if not key.startswith("/") or any(ord(c) < 32 for c in key):
            return None
        return key, v_raw, v_len

    rdata_sections = [s for s in sections if s[0] == ".rdata"] or sections

    best_entries: list[tuple[str, int, int]] = []
    anchors = (b"/index.html", b"/error/error.html")

    for _, _, _, r_off, r_size in rdata_sections:
        rdata = data[r_off : r_off + r_size]
        for anchor in anchors:
            for m in re.finditer(re.escape(anchor), rdata):
                str_raw = r_off + m.start()
                str_va = raw_to_va(str_raw)
                if str_va is None:
                    continue
                packed_va = struct.pack("<Q", str_va)
                for pm in re.finditer(re.escape(packed_va), rdata):
                    entry_off = r_off + pm.start()
                    parsed = parse_entry(entry_off)
                    if parsed is None or parsed[0].encode("utf-8") != anchor:
                        continue

                    # Confirm this value is an HTML payload (Brotli-compressed or raw)
                    _, v_raw, v_len = parsed
                    blob = data[v_raw : v_raw + v_len]
                    try:
                        decoded = brotli.decompress(blob)
                    except brotli.error:
                        decoded = blob
                    if b"<html" not in decoded[:512].lower() and b"<!doctype" not in decoded[:512].lower():
                        continue

                    # Walk backwards and forwards across contiguous 32-byte PHF entries
                    start = entry_off
                    while parse_entry(start - 32) is not None:
                        start -= 32
                    end = entry_off + 32
                    while parse_entry(end) is not None:
                        end += 32

                    table = []
                    for off in range(start, end, 32):
                        item = parse_entry(off)
                        if item is not None:
                            table.append(item)
                    if len(table) > len(best_entries):
                        best_entries = table

    if len(best_entries) < 5:
        raise RuntimeError(
            f"Could not locate Tauri PHF asset table in {exe_path} "
            f"(largest candidate had {len(best_entries)} entries)"
        )

    assets: list[tuple[str, bytes, int]] = []
    for key, v_raw, v_len in best_entries:
        blob = data[v_raw : v_raw + v_len]
        try:
            raw_bytes = brotli.decompress(blob)
        except brotli.error:
            # Fallback in case an asset is stored uncompressed
            raw_bytes = blob
        assets.append((key, raw_bytes, v_len))

    return assets


def compute_output_paths(
    original_paths: list[str], keep_hashes: bool = False
) -> dict[str, str]:
    """
    Map each original Tauri asset path (e.g. '/assets/main-BRBPhNv9.js') to its
    normalized output path relative to 'web/' (e.g. 'assets/main.js').

    Strips Vite's 8-character content hash for unique basenames under /assets/,
    while preserving the hash on colliding basenames so nothing is overwritten.
    """
    if keep_hashes:
        return {p: p.lstrip("/") for p in original_paths}

    stripped_candidates: dict[str, str] = {}
    counts: collections.Counter[str] = collections.Counter()

    for p in original_paths:
        m = VITE_HASH_RE.match(p)
        if m:
            candidate = f"{m.group(1)}{m.group(3)}"
        else:
            candidate = p
        stripped_candidates[p] = candidate
        counts[candidate] += 1

    mapping: dict[str, str] = {}
    for p in original_paths:
        candidate = stripped_candidates[p]
        if counts[candidate] == 1:
            mapping[p] = candidate.lstrip("/")
        else:
            # Keep original hashed filename on collision
            mapping[p] = p.lstrip("/")
    return mapping


def build_ref_normalizer(path_map: dict[str, str]) -> tuple[re.Pattern[str] | None, dict[str, str]]:
    """
    Build a regex and lookup dict to rewrite internal references from original
    hashed filenames (e.g. 'main-BRBPhNv9.js') to normalized names ('main.js').
    """
    basename_map: dict[str, str] = {}
    for orig_path, out_path in path_map.items():
        orig_name = orig_path.rsplit("/", 1)[-1]
        out_name = out_path.rsplit("/", 1)[-1]
        if orig_name != out_name:
            basename_map[orig_name] = out_name

    if not basename_map:
        return None, {}

    # Longest-first alternation ensures deterministic matching
    pattern = re.compile("|".join(re.escape(k) for k in sorted(basename_map, key=len, reverse=True)))
    return pattern, basename_map


def format_web_dir(web_dir: Path, repo_root: Path) -> None:
    """Format extracted JS/CSS files using Biome for clean, readable Git diffs."""
    biome_bin = shutil.which("biome")
    if biome_bin:
        cmd = [biome_bin, "format", "--write", "--config-path", str(repo_root), str(web_dir)]
    else:
        npx_bin = shutil.which("npx")
        if not npx_bin:
            print("Warning: neither 'biome' nor 'npx' found on PATH; skipping formatting.", file=sys.stderr)
            return
        cmd = [
            npx_bin,
            "--yes",
            "@biomejs/biome@1.9.4",
            "format",
            "--write",
            "--config-path",
            str(repo_root),
            str(web_dir),
        ]

    print(f"Formatting JS/CSS assets with Biome...", flush=True)
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        print("Biome stderr:", res.stderr, file=sys.stderr)
        print("Biome stdout:", res.stdout, file=sys.stderr)
        raise RuntimeError(f"Biome formatting failed with exit code {res.returncode}")
    if res.stdout.strip():
        print(f"  {res.stdout.strip()}", flush=True)


def write_extracted_repo(
    output_root: Path,
    assets: list[tuple[str, bytes, int]],
    metadata: dict[str, Any],
    keep_hashes: bool = False,
    strip_sentry: bool = True,
    do_format: bool = True,
) -> None:
    web_dir = output_root / "web"
    if web_dir.exists():
        shutil.rmtree(web_dir)
    web_dir.mkdir(parents=True, exist_ok=True)

    original_paths = [p for p, _, _ in assets]
    path_map = compute_output_paths(original_paths, keep_hashes=keep_hashes)
    ref_re, basename_map = build_ref_normalizer(path_map)

    manifest_entries: list[dict[str, Any]] = []
    ext_counts: collections.Counter[str] = collections.Counter()
    total_compressed = 0
    total_uncompressed = 0

    for orig_path, raw_bytes, comp_size in assets:
        rel_out = path_map[orig_path]
        dest = web_dir / rel_out
        dest.parent.mkdir(parents=True, exist_ok=True)

        sha256 = hashlib.sha256(raw_bytes).hexdigest()
        total_compressed += comp_size
        total_uncompressed += len(raw_bytes)

        ext = dest.suffix.lower()
        ext_counts[ext.lstrip(".") or "(none)"] += 1

        # Rewrite hashed chunk references and strip per-build Sentry debug IDs for clean diffs
        out_bytes = raw_bytes
        if ext in TEXT_REF_EXTENSIONS:
            try:
                text = raw_bytes.decode("utf-8")
                if strip_sentry and ext in {".js", ".mjs", ".cjs"}:
                    text = SENTRY_BANNER_RE.sub("", text, count=1)
                    text = SENTRY_DEBUG_ID_COMMENT_RE.sub("", text)
                if ref_re is not None:
                    text = ref_re.sub(lambda m: basename_map[m.group(0)], text)
                out_bytes = text.encode("utf-8")
            except UnicodeDecodeError:
                pass

        dest.write_bytes(out_bytes)
        manifest_entries.append(
            {
                "path": f"web/{rel_out}",
                "original_path": orig_path,
                "size": len(raw_bytes),
                "compressed_size": comp_size,
                "sha256": sha256,
            }
        )

    if do_format:
        format_web_dir(web_dir, output_root)

    manifest_entries.sort(key=lambda e: e["path"])
    manifest = {
        "version": metadata["version"],
        "asset_count": len(manifest_entries),
        "total_size": total_uncompressed,
        "total_compressed_size": total_compressed,
        "files": manifest_entries,
    }
    (output_root / "manifest.json").write_text(
        json.dumps(manifest, indent=2) + "\n", encoding="utf-8", newline="\n"
    )

    full_metadata = {
        **metadata,
        "asset_count": len(manifest_entries),
        "total_size": total_uncompressed,
        "total_compressed_size": total_compressed,
        "extensions": dict(sorted(ext_counts.items())),
    }
    (output_root / "metadata.json").write_text(
        json.dumps(full_metadata, indent=2) + "\n", encoding="utf-8", newline="\n"
    )

    print(
        f"Wrote {len(manifest_entries)} assets "
        f"({total_uncompressed / (1024 * 1024):.2f} MB uncompressed) to {web_dir}",
        flush=True,
    )


def load_existing_version(output_root: Path) -> str | None:
    meta_path = output_root / "metadata.json"
    if not meta_path.exists():
        return None
    try:
        return json.loads(meta_path.read_text(encoding="utf-8")).get("version")
    except Exception:
        return None


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Track and extract embedded Tauri web assets from Epic Games Launcher v2."
    )
    parser.add_argument(
        "--output",
        type=Path,
        default=Path("."),
        help="Target repository directory (default: current directory)",
    )
    parser.add_argument(
        "--version",
        help="Specific EGL v2 version to fetch from CDN (e.g. 0.132.0+g6db2b82)",
    )
    parser.add_argument(
        "--exe",
        type=Path,
        help="Extract directly from a local EpicGamesLauncher.exe",
    )
    parser.add_argument(
        "--setup",
        type=Path,
        help="Unpack and extract directly from a local EpicGamesLauncherSetup.exe",
    )
    parser.add_argument(
        "--check-only",
        action="store_true",
        help="Only check whether a newer version is available on stable-target.json",
    )
    parser.add_argument(
        "--force",
        action="store_true",
        help="Re-extract even if metadata.json already matches the target version",
    )
    parser.add_argument(
        "--keep-hashes",
        action="store_true",
        help="Keep original Vite content hashes in filenames instead of normalizing",
    )
    parser.add_argument(
        "--keep-sentry",
        action="store_true",
        help="Keep per-build Sentry release/debugId IIFE banners in JS chunks",
    )
    parser.add_argument(
        "--no-format",
        action="store_true",
        help="Skip formatting JS/CSS files with Biome",
    )
    args = parser.parse_args()

    output_root = args.output.resolve()
    current_version = load_existing_version(output_root)

    # Local --exe or --setup mode
    if args.exe or args.setup:
        with tempfile.TemporaryDirectory(prefix="egl-extract-") as tmp:
            tmp_dir = Path(tmp)
            if args.setup:
                exe_path = tmp_dir / "EpicGamesLauncher.exe"
                extract_launcher_from_setup(args.setup.resolve(), exe_path)
                source = f"local:{args.setup.name}"
            else:
                exe_path = args.exe.resolve()
                source = f"local:{exe_path.name}"

            version = args.version or extract_pe_version(exe_path.read_bytes()) or "unknown"
            print(f"Extracting local build {version} from {exe_path}...", flush=True)
            assets = extract_tauri_assets(exe_path)
            metadata = {
                "version": version,
                "source": source,
            }
            write_extracted_repo(
                output_root,
                assets,
                metadata,
                keep_hashes=args.keep_hashes,
                strip_sentry=not args.keep_sentry,
                do_format=not args.no_format,
            )
            write_github_output({"updated": "true", "version": version})
            return 0

    # Remote CDN mode
    stable_target: dict[str, Any] | None = None
    if args.version:
        target_version = args.version.strip()
    else:
        print(f"Fetching {STABLE_TARGET_URL}...", flush=True)
        stable_target = fetch_json(STABLE_TARGET_URL)
        target_version = stable_target["version"]

    print(f"Current tracked version: {current_version or '(none)'}", flush=True)
    print(f"Target version:          {target_version}", flush=True)

    if current_version == target_version and not args.force:
        print("Already up to date.", flush=True)
        write_github_output({"updated": "false", "version": target_version})
        return 0

    if args.check_only:
        print("Update available.", flush=True)
        write_github_output({"updated": "true", "version": target_version})
        return 0

    encoded_ver = urllib.parse.quote(target_version, safe="")
    buildinfo_url = f"{CDN_BASE_URL}/{encoded_ver}/Windows/buildinfo.json"
    print(f"Fetching {buildinfo_url}...", flush=True)
    buildinfo = fetch_json(buildinfo_url)

    win_platform = buildinfo.get("platforms", {}).get("windows-x86_64")
    if not win_platform or "url" not in win_platform:
        raise RuntimeError(f"windows-x86_64 platform entry missing in {buildinfo_url}")

    installer_url = win_platform["url"]
    with tempfile.TemporaryDirectory(prefix="egl-extract-") as tmp:
        tmp_dir = Path(tmp)
        setup_path = tmp_dir / "EpicGamesLauncherSetup.exe"
        exe_path = tmp_dir / "EpicGamesLauncher.exe"

        print(f"Downloading {installer_url}...", flush=True)
        download_file(installer_url, setup_path)
        extract_launcher_from_setup(setup_path, exe_path)

        print(f"Extracting embedded Tauri assets from {exe_path.name}...", flush=True)
        assets = extract_tauri_assets(exe_path)

    metadata: dict[str, Any] = {
        "version": buildinfo.get("version", target_version),
        "pub_date": buildinfo.get("pub_date"),
        "notes": buildinfo.get("notes"),
        "buildinfo_url": buildinfo_url,
        "installer_url": installer_url,
        "signature": win_platform.get("signature"),
    }
    if stable_target is not None:
        metadata["stable_target"] = stable_target

    write_extracted_repo(
        output_root,
        assets,
        metadata,
        keep_hashes=args.keep_hashes,
        strip_sentry=not args.keep_sentry,
        do_format=not args.no_format,
    )
    write_github_output(
        {
            "updated": "true",
            "version": metadata["version"],
            "pub_date": metadata.get("pub_date") or "",
        }
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
