const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/window.js",
      "assets/rolldown-runtime.js",
      "assets/global.js",
      "assets/global.css",
      "assets/image.js",
    ]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import { L as t, N as n, O as r, c as i, y as a } from "./eds.js";
import {
  Ct as o,
  Et as s,
  F as c,
  Ht as l,
  Lt as u,
  Rt as d,
  S as f,
  Tt as p,
  k as m,
  lt as h,
  n as g,
  qt as _,
  vt as v,
  wt as y,
} from "./icons.js";
import { t as b } from "./PageHeader.js";
import {
  $n as x,
  Ai as S,
  Ar as C,
  Bn as w,
  Cr as T,
  Gr as E,
  Jr as D,
  Kr as O,
  Ni as k,
  Oi as ee,
  Qn as te,
  Xn as ne,
  Yr as re,
  Zn as ie,
  di as ae,
  dr as A,
  er as oe,
  ir as se,
  nr as ce,
  p as j,
  pi as le,
  tr as M,
  vn as ue,
  w as de,
  x as fe,
} from "./main.js";
import { Y as N, dt as pe, ft as P, mt as me } from "./useLaunchArgsPreview.js";
import { S as he, a as ge, c as F, i as _e, l as I, n as L, x as ve } from "./global.js";
import {
  $ as ye,
  A as be,
  Ct as xe,
  Ft as R,
  I as Se,
  O as z,
  Pt as Ce,
  T as we,
  W as Te,
  b as B,
  g as Ee,
  j as V,
  w as De,
} from "./notificationStore.js";
import {
  $t as Oe,
  Bt as ke,
  Ft as Ae,
  Ht as je,
  Lt as Me,
  Ot as Ne,
  Rt as Pe,
  S as Fe,
  Tt as Ie,
  U as Le,
  Xt as Re,
  _t as ze,
  c as Be,
  dn as Ve,
  fn as He,
  gt as Ue,
  ht as We,
  kt as Ge,
  ln as Ke,
  mt as qe,
  on as Je,
  un as Ye,
  vt as Xe,
  x as Ze,
  yt as Qe,
  zt as $e,
} from "./useOpenInstallLocation.js";
import { n as H } from "./bindings.js";
import { n as U, r as et } from "./unwrapResult.js";
import { a as tt, i as nt, n as rt, r as it, t as W, u as at } from "./useByteFormatters.js";
import { a as ot, f as st, o as ct, r as lt } from "./useEngines.js";
import { i as ut, n as dt, r as ft } from "./engineInstallRoot.js";
import { t as pt } from "./useChangeInstallDir.js";
import { B as G } from "./EdsViewModeSelect.js";
import { h as mt, n as ht, t as gt, v as _t } from "./ipc.js";
import { C as vt, b as yt, o as bt, x as xt, y as St } from "./useBridge.js";
import { n as Ct } from "./useGameLaunch.js";
import { t as wt } from "./useLibrary.js";
import { S as Tt, b as Et, c as Dt, x as Ot, y as kt } from "./downloadStore.js";
import { a as At } from "./productStateStore.js";
import { l as jt, s as Mt } from "./hooks.js";
function Nt() {
  let { data: e } = N(),
    t = e?.performanceProfile;
  return !t || !E(t.preset ?? `default`, O(t.customOverrides)).disableGpu;
}
var K = e(he(), 1),
  q = {
    aurora: `VB81BmM2`,
    animateIn: `Stg-mxaM`,
    subtle: `AjBaCx0N`,
    paused: `KturJ8Iq`,
    curtain: `kkpjb6mR`,
    frozen: `_7yYfp85m`,
    staticAurora: `PBDDO2bi`,
    staticAuroraWisp: `i-sVtvsa`,
    staticAuroraPaused: `d8yd6csd`,
    c1: `_5si9VgXU`,
    auroraSwayA: `RVkT3Cw2`,
    c2: `CAAsSeIh`,
    auroraSwayB: `_6TIiRgQX`,
    c3: `ziKqx7rR`,
    auroraSwayC: `mExxTkFx`,
    fan: `tdKj9xME`,
    wisp: `pifvWbr6`,
    auroraMorphA: `QDB6R8PJ`,
    auroraMorphB: `_57z0tLNt`,
    auroraMorphC: `bMG3PQyG`,
    noise: `-GYZEtHV`,
    auroraCycle: `v-c2YDXh`,
  },
  J = ve(),
  Pt = 3,
  Ft = 0.7,
  It = 0.28,
  Lt = 8,
  Rt = 64,
  zt = 16;
function Bt({ widthPx: e, heightPx: t, colors: [n, r, i], opacity: a }) {
  let o = Math.max(Rt, Math.round(e / Lt)),
    s = Math.max(zt, Math.round(t / Lt)),
    c = document.createElement(`canvas`);
  (c.width = o), (c.height = s);
  let l = c.getContext(`2d`);
  if (!l) return null;
  try {
    let e = (e, t, n, r, i) => {
        l.save(), l.translate(e, t), l.scale(1, r / n);
        let a = l.createRadialGradient(0, 0, 0, 0, 0, n);
        a.addColorStop(0, i),
          a.addColorStop(1, `rgba(0,0,0,0)`),
          (l.fillStyle = a),
          l.fillRect(-n, -n, 2 * n, 2 * n),
          l.restore();
      },
      t = l.createLinearGradient(0, 0, o, 0);
    t.addColorStop(0, n),
      t.addColorStop(0.5, r),
      t.addColorStop(1, i),
      (l.globalAlpha = 0.6),
      (l.fillStyle = t),
      l.fillRect(0, 0, o, s),
      e(o * 0.16, s * 0.28, o * 0.42, s * 0.6, n),
      e(o * 0.76, s * 0.18, o * 0.46, s * 0.56, r),
      e(o * 0.48, s * 0.82, o * 0.52, s * 0.66, i),
      e(o * 0.92, s * 0.72, o * 0.4, s * 0.52, r),
      (l.globalAlpha = 1),
      (l.globalCompositeOperation = `destination-in`);
    let u = l.createLinearGradient(0, 0, 0, s);
    return (
      u.addColorStop(0.12, `rgba(0,0,0,${a})`),
      u.addColorStop(0.48, `rgba(0,0,0,${0.65 * a})`),
      u.addColorStop(0.78, `rgba(0,0,0,${0.25 * a})`),
      u.addColorStop(1, `rgba(0,0,0,0)`),
      (l.fillStyle = u),
      l.fillRect(0, 0, o, s),
      c.toDataURL()
    );
  } catch {
    return null;
  }
}
function Vt({ c1: e, c2: t, c3: n, variant: r, paused: i, subtle: a }) {
  let o = (0, K.useRef)(null);
  return (
    (0, K.useEffect)(() => {
      let r = o.current;
      if (!r) return;
      let i = a ? It : Ft,
        s = [e, t, n],
        c = null,
        l = () => {
          let e = r.getBoundingClientRect();
          if (e.width === 0 || e.height === 0) return;
          let t = Bt({ widthPx: e.width, heightPx: e.height, colors: s, opacity: i });
          r.style.backgroundImage = t ? `url("${t}")` : ``;
        };
      l();
      let u = new ResizeObserver(() => {
        c === null &&
          (c = requestAnimationFrame(() => {
            (c = null), l();
          }));
      });
      return (
        u.observe(r),
        () => {
          u.disconnect(), c !== null && cancelAnimationFrame(c);
        }
      );
    }, [e, t, n, a]),
    (0, J.jsx)(`div`, {
      ref: o,
      "aria-hidden": `true`,
      "data-testid": `download-aurora-static`,
      className: `${q.staticAurora}${r === `wisp` ? ` ${q.staticAuroraWisp}` : ``}${i ? ` ${q.staticAuroraPaused}` : ``}`,
    })
  );
}
function Ht({
  colors: e,
  variant: t = `curtains`,
  paused: n = !1,
  subtle: r = !1,
  animateIn: i = !1,
}) {
  let [a, o, s] = ie(e ?? [], Pt).map(x),
    c = !Nt();
  return k()
    ? (0, J.jsx)(Vt, { c1: a, c2: o, c3: s, variant: t, paused: n, subtle: r })
    : (0, J.jsxs)(`div`, {
        "aria-hidden": `true`,
        className: `${q.aurora} ${q[t]}${n ? ` ${q.paused}` : ``}${r ? ` ${q.subtle}` : ``}${i ? ` ${q.animateIn}` : ``}${c ? ` ${q.frozen}` : ``}`,
        style: { "--aurora-c1": a, "--aurora-c2": o, "--aurora-c3": s },
        children: [
          (0, J.jsx)(`span`, { className: `${q.curtain} ${q.c1}` }),
          (0, J.jsx)(`span`, { className: `${q.curtain} ${q.c2}` }),
          (0, J.jsx)(`span`, { className: `${q.curtain} ${q.c3}` }),
          (0, J.jsx)(`span`, { className: q.noise }),
        ],
      });
}
var Y = {
  section: `cQg79Xii`,
  toggleRow: `IYoRtY42`,
  toggle: `FjdY-9gK`,
  iconButton: `_1lkaea58`,
  chevron: `V4PWwMPr`,
  chevronOpen: `Xmm183D-`,
  panel: `ojnkKGhE`,
  panelCopy: `OaQSIROR`,
  rows: `oAveGKvN`,
  label: `DjTuXD8z`,
  value: `RtxWTRbq`,
  pathValue: `tH3lRch1`,
  pathText: `zV9heHDT`,
  status: `hIiah0Cu`,
  headerActions: `qAEGZafX`,
};
function Ut(e, t, n) {
  return `${t ? `f${n ?? ``}` : `l`}|${V(e)}`;
}
function Wt(e) {
  let t = e.indexOf(`|`),
    n = e.slice(0, t),
    r = t > 0 ? Me(e.slice(t + 1)) : null;
  if (!r) return null;
  let i = n.startsWith(`f`),
    a = i && n.length > 1 ? Number(n.slice(1)) : null;
  return { appId: r, finished: i, completedAtMs: a != null && Number.isFinite(a) ? a : null };
}
var Gt = _e((e) => ({
  expanded: new Set(),
  toggle: (t) =>
    e(({ expanded: e }) => {
      let n = new Set(e);
      return n.delete(t) || n.add(t), { expanded: n };
    }),
  setAll: (t, n) =>
    e(({ expanded: e }) => {
      let r = new Set(e);
      for (let e of t) n ? r.add(e) : r.delete(e);
      return { expanded: r };
    }),
}));
function Kt(e) {
  return e == null ? `—` : e.length === 0 ? `(none)` : e.join(`, `);
}
function qt(e) {
  switch (e.kind) {
    case `ui`:
      return `UI`;
    case `api`:
      return e.correlationId ? `API (corr ${e.correlationId})` : `API`;
    case `unknown`:
      return `Unknown (restored after restart)`;
  }
}
function Jt(e) {
  return `${(e / 1e6).toFixed(2)} MB/s (${Math.round(e)} B/s)`;
}
function Yt(e, t) {
  let n = t.normal != null && t.normal > 0 ? t.normal : null,
    r;
  return (
    (r =
      e != null && (n == null || e < n)
        ? `${Jt(e)} (API)`
        : n == null
          ? `None`
          : `${Jt(n)} (global setting)`),
    t.gameplay != null &&
      t.gameplay > 0 &&
      (r += `; while a game runs: ${Jt(t.gameplay)} (global setting)`),
    r
  );
}
function Xt(e, t) {
  let n = e.installation?.version || null,
    r = t ?? e.installation?.pendingVersion ?? null;
  return n && r && r !== n ? `${n} → ${r}` : (n ?? r ?? `—`);
}
function Zt(e, t, n, r = null) {
  let i = t?.operation ?? null,
    a = t?.installation ?? null,
    o = [e.namespaceId, e.itemId, e.appName, t ? Xt(t, r) : (r ?? `—`)].join(` / `);
  return [
    {
      label: `Operation ID`,
      value: i ? `${i.operationId}${i.finished ? ` (finished)` : ``}` : `—`,
    },
    { label: `Download type`, value: i?.kind ?? `—` },
    { label: `Requestor`, value: i ? qt(i.requestor) : `—` },
    { label: `Installation ID`, value: a?.installationId ?? i?.installationId ?? `—` },
    {
      label: `Parent installation ID`,
      value: a?.parentInstallationId ?? i?.parentInstallationId ?? `—`,
    },
    { label: `Namespace / item / artifact / build version`, value: o },
    { label: `Current tags`, value: Kt(a?.tags) },
    { label: `Pending tags`, value: Kt(a?.pendingTags ?? i?.requestedTags) },
    { label: `Current components`, value: Kt(a?.components) },
    { label: `Pending components`, value: Kt(a?.pendingComponents) },
    { label: `sdmeta hash (operation)`, value: i?.sdMetaHash ?? `—` },
    { label: `sdmeta hash (installed selection)`, value: a?.sdMetaHash ?? `—` },
    { label: `Speed limit`, value: Yt(i?.apiSpeedLimitBps ?? null, n) },
    { label: `Manifest path`, value: a?.manifestPath ?? `—`, kind: `manifestPath` },
  ];
}
function Qt(e, t) {
  return [`# ${e}`, ...t.map((e) => `${e.label}: ${e.value}`)].join(`
`);
}
function $t(e, t) {
  if (e.length <= t) return e;
  let n = t - 1,
    r = Math.ceil(n / 2),
    i = Math.floor(n / 2);
  return (
    en(e.charCodeAt(r - 1)) && --r,
    i > 0 && tn(e.charCodeAt(e.length - i)) && --i,
    `${e.slice(0, r)}…${e.slice(e.length - i)}`
  );
}
function en(e) {
  return e >= 55296 && e <= 56319;
}
function tn(e) {
  return e >= 56320 && e <= 57343;
}
function nn() {
  let { active: e } = le(),
    { data: t } = N();
  return e && (t?.showDownloadDebugInfo ?? !1);
}
function rn() {
  let { data: e } = N();
  return { normal: e?.downloadSpeedLimit ?? null, gameplay: e?.downloadSpeedLimitGameplay ?? null };
}
async function an(e) {
  return U(await H.downloadDebug({ action: `get`, rows: e }));
}
function on() {
  let e = [...Gt((e) => e.expanded)].sort();
  return ye({
    queryKey: [`downloadDebug`, ...e],
    queryFn: async () => {
      let t = e.flatMap((e) => {
          let t = Wt(e);
          return t ? [{ key: e, row: t }] : [];
        }),
        n = await an(t.map((e) => e.row));
      return new Map(t.map((e, t) => [e.key, n[t]]));
    },
    enabled: e.length > 0,
    placeholderData: xe,
    refetchInterval: 3e3,
  });
}
function sn(e) {
  et(H.downloadDebug({ action: `revealManifest`, appId: e })).catch((t) => {
    F(`warn`, `Download.DebugRevealFailed`, `reveal manifest failed`, { ...R(t), app_id: V(e) });
  });
}
async function cn(e) {
  if (!navigator.clipboard)
    return F(`warn`, `Download.DebugCopyFailed`, `clipboard unavailable`), !1;
  try {
    return await navigator.clipboard.writeText(e), !0;
  } catch (e) {
    return F(`warn`, `Download.DebugCopyFailed`, `clipboard write failed`, { ...R(e) }), !1;
  }
}
var ln = 7.3;
function un({
  appId: e,
  title: t,
  finished: n = !1,
  completedAt: r = null,
  liveBuildVersion: i = null,
}) {
  let a = nn(),
    o = Ut(e, n, r),
    s = Gt((e) => e.expanded.has(o)),
    c = Gt((e) => e.toggle);
  return a
    ? (0, J.jsxs)(`div`, {
        className: Y.section,
        children: [
          s && (0, J.jsx)(dn, { appId: e, debugKey: o, title: t, liveBuildVersion: i }),
          (0, J.jsx)(`div`, {
            className: Y.toggleRow,
            children: (0, J.jsxs)(`button`, {
              type: `button`,
              className: Y.toggle,
              onClick: () => c(o),
              "aria-expanded": s,
              "data-expanded": s,
              "data-testid": L.downloadsList.debugToggle,
              children: [
                `Debug`,
                (0, J.jsx)(u, {
                  width: 12,
                  height: 12,
                  className: `${Y.chevron}${s ? ` ${Y.chevronOpen}` : ``}`,
                }),
              ],
            }),
          }),
        ],
      })
    : null;
}
function dn({ appId: e, debugKey: t, title: n, liveBuildVersion: r }) {
  let { data: i, isError: a } = on(),
    o = i?.get(t),
    s = Zt(e, o, rn(), r);
  return (0, J.jsxs)(`div`, {
    className: Y.panel,
    "data-testid": L.downloadsList.debugPanel,
    children: [
      (0, J.jsx)(mn, {
        className: Y.panelCopy,
        getText: () => Qt(n, s),
        testId: L.downloadsList.debugCopy,
      }),
      o === void 0 && !a
        ? (0, J.jsx)(`span`, { className: Y.status, children: `Loading…` })
        : (0, J.jsxs)(J.Fragment, {
            children: [
              a &&
                (0, J.jsx)(`span`, { className: Y.status, children: `Could not load debug info.` }),
              (0, J.jsx)(`dl`, {
                className: Y.rows,
                children: s.map((t) => (0, J.jsx)(fn, { row: t, appId: e }, t.label)),
              }),
            ],
          }),
    ],
  });
}
function fn({ row: e, appId: t }) {
  return (0, J.jsxs)(J.Fragment, {
    children: [
      (0, J.jsx)(`dt`, { className: Y.label, children: e.label }),
      e.kind === `manifestPath` && e.value !== `—`
        ? (0, J.jsxs)(`dd`, {
            className: `${Y.value} ${Y.pathValue}`,
            children: [
              (0, J.jsx)(pn, { path: e.value }),
              (0, J.jsx)(i, {
                content: `Open manifest folder`,
                placement: `top`,
                children: (0, J.jsx)(`button`, {
                  type: `button`,
                  className: Y.iconButton,
                  onClick: () => sn(t),
                  "aria-label": `Open manifest folder`,
                  "data-testid": L.downloadsList.debugRevealManifest,
                  children: (0, J.jsx)(h, { width: 14, height: 14 }),
                }),
              }),
            ],
          })
        : (0, J.jsx)(`dd`, { className: Y.value, children: e.value }),
    ],
  });
}
function pn({ path: e }) {
  let [t, n] = (0, K.useState)(null),
    [r, i] = (0, K.useState)(0);
  (0, K.useEffect)(() => {
    if (!t) return;
    let e = new ResizeObserver(([e]) => i(e?.contentRect.width ?? 0));
    return e.observe(t), () => e.disconnect();
  }, [t]);
  let a = r > 0 ? Math.max(16, Math.floor(r / ln)) : e.length;
  return (0, J.jsx)(`span`, { ref: n, className: Y.pathText, title: e, children: $t(e, a) });
}
function mn({ getText: e, testId: t, className: n, disabled: r }) {
  let [a, o] = (0, K.useState)(!1);
  return (
    (0, K.useEffect)(() => {
      if (!a) return;
      let e = setTimeout(() => o(!1), 1500);
      return () => clearTimeout(e);
    }, [a]),
    (0, J.jsx)(`span`, {
      className: n,
      children: (0, J.jsx)(i, {
        content: `Copy debug info`,
        placement: `top`,
        children: (0, J.jsx)(`button`, {
          type: `button`,
          className: Y.iconButton,
          disabled: r,
          onClick: () => {
            Promise.resolve()
              .then(e)
              .then(cn)
              .then((e) => o(e))
              .catch((e) => {
                F(`warn`, `Download.DebugCopyFailed`, `collecting debug info failed`, { ...R(e) });
              });
          },
          "aria-label": `Copy debug info`,
          "data-testid": t,
          children: a
            ? (0, J.jsx)(d, { width: 14, height: 14 })
            : (0, J.jsx)(s, { width: 14, height: 14 }),
        }),
      }),
    })
  );
}
function hn({ rows: e }) {
  let t = nn(),
    r = rn(),
    i = e.map((e) => Ut(e.appId, e.finished ?? !1, e.completedAt)),
    a = Gt((e) => i.length > 0 && i.every((t) => e.expanded.has(t))),
    o = Gt((e) => e.setAll);
  return t
    ? (0, J.jsxs)(`span`, {
        className: Y.headerActions,
        children: [
          (0, J.jsx)(n, {
            variant: `secondary`,
            size: `sm`,
            disabled: e.length === 0,
            onClick: () => o(i, !a),
            "data-testid": L.downloadsList.debugExpandAll,
            "data-expanded": a,
            children: a ? `Collapse all` : `Expand all`,
          }),
          (0, J.jsx)(mn, {
            getText: async () => {
              let t = await an(
                e.map((e) => ({
                  appId: e.appId,
                  finished: e.finished ?? !1,
                  completedAtMs: e.completedAt ?? null,
                })),
              );
              return e
                .map((e, n) => Qt(e.title, Zt(e.appId, t[n], r, e.liveBuildVersion ?? null)))
                .join(`

`);
            },
            disabled: e.length === 0,
            testId: L.downloadsList.debugCopyAll,
          }),
        ],
      })
    : null;
}
function gn() {
  let [e, t] = (0, K.useState)(null);
  return (
    (0, K.useEffect)(() => {
      let e = !1,
        n = gt((n) => {
          e || t(n);
        });
      return (
        (async () => {
          try {
            let r = await ht(`listen_disk_space`, { action: `start`, onReading: n });
            e || t((e) => e ?? r);
          } catch (e) {
            F(`warn`, `Download.DiskSpaceListenFailed`, `listen_disk_space failed`, { ...R(e) });
          }
        })(),
        () => {
          (e = !0),
            ht(`listen_disk_space`, { action: `stop`, onReading: n }).catch((e) => {
              F(`warn`, `Download.DiskSpaceListenFailed`, `listen_disk_space stop failed`, {
                ...R(e),
              });
            });
        }
      );
    }, []),
    e
  );
}
var X = {
    card: `cJHyJ5SJ`,
    diskGroup: `gCb6h9Hl`,
    barTooltip: `RwmQI-1R`,
    disk: `-JT79PFc`,
    diskHeader: `_5r9h40W6`,
    diskName: `_8D8nK5AR`,
    diskUsage: `Q4C4OOcL`,
    barFill: `_6F3Ypjk6`,
    barFillLime: `ijQUfQ5G`,
    barFillOrange: `r0DjjcOG`,
    installLocation: `_-3wQi8x-`,
    installLabel: `YtZFAFlE`,
    installRow: `d0S5PlsL`,
    installPath: `-MZGcXvT`,
    changeButton: `NnFgYxzj`,
    driveStatus: `-VGTgLaI`,
  },
  _n = /^([A-Za-z]:)\\?$/;
function vn(e, t) {
  if (!t) return null;
  let n = t.toLowerCase(),
    r = null,
    i = -1;
  for (let t of e) {
    let e = t.mountPoint.toLowerCase(),
      a = e.includes(`\\`) ? `\\` : `/`,
      o = /[/\\]$/.test(e) ? e : e + a;
    (n === e || n.startsWith(o)) && e.length > i && ((r = t.mountPoint), (i = e.length));
  }
  return r;
}
function yn(e, t) {
  let n = e.mountPoint.match(_n);
  return n ? `${e.volumeName.trim() || t} (${n[1]})` : e.volumeName.trim() || e.mountPoint;
}
function bn(e) {
  let t = e.mountPoint.match(_n)?.[1];
  if (t) return t;
  let n = e.volumeName.trim();
  return n && !n.startsWith(`/dev/`)
    ? n
    : e.mountPoint
        .replace(/[\\/]+$/, ``)
        .split(`/`)
        .pop() || e.mountPoint;
}
function xn({ disk: e }) {
  let { t: n } = G(`downloads`),
    r = it(),
    i = e.status;
  if (!i) return null;
  let a = bn(e),
    o =
      i.state === `full`
        ? n(`storage.driveFull`, { drive: a, count: i.waiting })
        : i.state === `dataDriveFull`
          ? n(`storage.dataDriveFull`, { drive: a, count: i.waiting })
          : n(`storage.queuedNeed`, {
              needed: r(i.neededBytes),
              drive: a,
              free: r(e.availableBytes),
            });
  return (0, J.jsxs)(t, {
    variant: `paragraph-sm`,
    color: `warning`,
    as: `p`,
    role: `status`,
    className: X.driveStatus,
    "data-testid": L.downloadsList.storageDriveStatus,
    "data-state": i.state,
    children: [(0, J.jsx)(v, { width: 14, height: 14, "aria-hidden": `true` }), o],
  });
}
function Sn({ installDir: e, onChange: t, label: r, testId: i, changeTestId: a }) {
  let { t: o } = G([`common`, `downloads`]),
    s = ut(e);
  return (0, J.jsxs)(`div`, {
    className: X.installLocation,
    "data-testid": i,
    children: [
      (0, J.jsx)(`span`, { className: X.installLabel, children: r }),
      (0, J.jsxs)(`div`, {
        className: X.installRow,
        children: [
          (0, J.jsx)(`span`, {
            className: X.installPath,
            title: s,
            children: (0, J.jsx)(A, { children: s }),
          }),
          (0, J.jsx)(n, {
            variant: `secondary`,
            size: `sm`,
            className: X.changeButton,
            onClick: t,
            "data-testid": a,
            children: o(`common:actions.change`),
          }),
        ],
      }),
    ],
  });
}
function Cn({ disk: e, variant: t }) {
  let { t: n } = G(`downloads`),
    r = it(),
    o = nt(),
    s = Math.max(0, e.totalBytes - e.availableBytes),
    c = e.totalBytes > 0 ? s / e.totalBytes : 0,
    l = Math.round(c * 100),
    u = yn(e, n(`storage.localDisk`)),
    d = o(s, e.totalBytes),
    f = n(`storage.usage`, { used: d.used, total: d.total }),
    p = n(`storage.free`, { free: r(e.totalBytes - s), total: r(e.totalBytes) }),
    m = `${X.barFill} ${t === `lime` ? X.barFillLime : X.barFillOrange}`;
  return (0, J.jsxs)(`div`, {
    className: X.disk,
    "data-testid": `storage-disk`,
    children: [
      (0, J.jsxs)(`div`, {
        className: X.diskHeader,
        children: [
          (0, J.jsx)(`span`, { className: X.diskName, title: u, children: u }),
          (0, J.jsx)(i, {
            content: f,
            children: (0, J.jsx)(`span`, { className: X.diskUsage, children: p }),
          }),
        ],
      }),
      (0, J.jsx)(i, {
        content: f,
        className: X.barTooltip,
        children: (0, J.jsx)(`div`, {
          className: m,
          children: (0, J.jsx)(a, {
            value: l,
            "aria-label": n(`storage.barLabel`, { name: u, usage: f }),
          }),
        }),
      }),
      (0, J.jsx)(xn, { disk: e }),
    ],
  });
}
var wn = (0, K.memo)(Tn);
function Tn() {
  let { t: e } = G(`downloads`),
    t = gn(),
    { data: n } = N(),
    r = n?.defaultInstallDir ?? ``,
    i = ct(),
    a = Te(),
    o = ft({ defaultInstallDir: r, toolsInstallDir: n?.toolsInstallDir }, i ?? [], a),
    s = S((e) => ee(e.items)),
    c = n !== void 0 && o.length > 0 && !dt(o, r),
    l = s === `developer` ? n !== void 0 && o.length > 0 : s === `both` && c,
    u = s !== `developer` && r.length > 0,
    d = (0, K.useMemo)(() => vn(t ?? [], r), [t, r]),
    f = (0, K.useMemo)(() => (l ? vn(t ?? [], o) : null), [t, o, l]),
    p = pt(),
    m = pt(`toolsInstallDir`, o);
  if (!t || t.length === 0) return null;
  let h = u
      ? (0, J.jsx)(Sn, {
          installDir: r,
          onChange: p,
          label: e(
            s === `both` && !c
              ? `storage.gamesAndToolsInstallLocation`
              : `storage.defaultInstallLocation`,
          ),
          testId: `storage-install-location`,
          changeTestId: `storage-change-install-location`,
        })
      : null,
    g = l
      ? (0, J.jsx)(Sn, {
          installDir: o,
          onChange: m,
          label: e(`storage.toolsInstallLocation`),
          testId: L.storageCard.toolsInstallLocation,
          changeTestId: L.storageCard.changeToolsInstallLocation,
        })
      : null;
  return (0, J.jsxs)(`div`, {
    className: X.card,
    "data-testid": `storage-card`,
    children: [
      t.map((e, t) =>
        (0, J.jsxs)(
          `div`,
          {
            className: X.diskGroup,
            "data-testid": `storage-disk-group`,
            children: [
              (0, J.jsx)(Cn, { disk: e, variant: t === 0 ? `lime` : `orange` }),
              h && e.mountPoint === d && h,
              g && e.mountPoint === f && g,
            ],
          },
          e.mountPoint,
        ),
      ),
      h && d === null && h,
      g && f === null && g,
    ],
  });
}
function En() {
  let { data: e } = N();
  return e?.downloadSpeedUnit ?? `bits`;
}
var Z = {
    seriesList: `O0t3s8b9`,
    frozen: `XxctAzGk`,
    verifyNote: `WYrhobnx`,
    seriesRow: `aWh-DSBO`,
    seriesGraph: `SgvsKRbA`,
    sparklineCanvasWrap: `sUu4x01s`,
    sparklineCanvas: `_6FF-XbMY`,
    seriesText: `_-3UlqY9z`,
    seriesLabel: `_2Q-h68tQ`,
    seriesIcon: `pwybyhHY`,
    seriesValue: `_0ul2v2GO`,
  },
  Dn = 1.2,
  On = 0.95;
function kn(e) {
  let t = e.filter((e) => e > 0).sort((e, t) => e - t);
  if (t.length === 0) return 1;
  let n = Math.ceil(On * e.length) - 1 - (e.length - t.length),
    r = n >= 0 ? t[n] : 0;
  return (r > 0 ? r : t[t.length - 1]) * Dn;
}
function An(e, t, n) {
  return n - Math.min(e / t, 1) * n;
}
var jn = 48,
  Mn = 102,
  Nn = 12,
  Pn = 114,
  Fn = 0.6,
  In = [114, 112, 246],
  Ln = [254, 84, 186],
  Rn = ([e, t, n], r) => `rgba(${e}, ${t}, ${n}, ${r})`,
  zn = (0, K.memo)(function ({ series: e, color: t, ariaLabel: n, labelRef: r }) {
    let i = (0, K.useRef)(null),
      a = (0, K.useRef)(null),
      o = (0, K.useRef)(120),
      s = (0, K.useRef)(Mn),
      c = (0, K.useCallback)(() => {
        let n = i.current;
        if (!n) return;
        let { buffer: r, pending: a } = ce(e),
          c = window.devicePixelRatio || 1,
          l = o.current,
          u = jn,
          d = l / 119,
          f = l + d,
          p = Math.round(f * c),
          m = Math.round(u * c);
        (n.width !== p || n.height !== m) && ((n.width = p), (n.height = m));
        let h = n.getContext(`2d`);
        if (
          !h ||
          (h.setTransform(c, 0, 0, c, 0, 0), h.clearRect(0, 0, f, u), r.count === 0 && a === 0)
        )
          return;
        let g = M(r.samples, r.head, r.count),
          _ = kn([...g, a]),
          v = (120 - r.count) * d,
          y = v + r.count * d,
          b = An(a, _, 44);
        h.beginPath(), h.moveTo(v, 44);
        for (let e = 0; e < r.count; e++) {
          let t = v + e * d,
            n = An(g[e], _, 44);
          h.lineTo(t, n);
        }
        h.lineTo(y, b), h.lineTo(y, 44), h.closePath();
        let x = h.createLinearGradient(0, 0, 0, 44);
        x.addColorStop(0, Rn(t, 0.55)),
          x.addColorStop(0.75, Rn(t, 0.05)),
          x.addColorStop(1, Rn(t, 0)),
          (h.fillStyle = x),
          h.fill(),
          h.beginPath();
        let S = !1;
        for (let e = 0; e < r.count; e++) {
          let t = v + e * d,
            n = An(g[e], _, 44);
          S ? h.lineTo(t, n) : (h.moveTo(t, n), (S = !0));
        }
        S ? h.lineTo(y, b) : h.moveTo(y, b),
          (h.strokeStyle = Rn(t, 1)),
          (h.lineWidth = 1.5),
          h.stroke();
        let C = Math.min(s.current, l * Fn) + Nn;
        if (C >= f) {
          h.clearRect(0, 0, f, u);
          return;
        }
        h.globalCompositeOperation = `destination-in`;
        let w = h.createLinearGradient(0, 0, f, 0),
          T = C / f,
          E = Math.min((C + Pn) / f, 1);
        w.addColorStop(0, `rgba(0,0,0,0)`),
          w.addColorStop(T, `rgba(0,0,0,0)`),
          w.addColorStop(E, `rgba(0,0,0,1)`),
          w.addColorStop(1, `rgba(0,0,0,1)`),
          (h.fillStyle = w),
          h.fillRect(0, 0, f, u),
          (h.globalCompositeOperation = `source-over`);
      }, [t, e]);
    return (
      (0, K.useEffect)(() => {
        let e = a.current;
        if (!e) return;
        o.current = e.getBoundingClientRect().width || o.current;
        let t = r.current;
        t && (s.current = t.getBoundingClientRect().width || s.current);
        let n = new ResizeObserver((n) => {
          for (let r of n)
            r.target === e
              ? (o.current = r.contentRect.width)
              : r.target === t && (s.current = r.contentRect.width);
          c();
        });
        return n.observe(e), t && n.observe(t), () => n.disconnect();
      }, [c, r]),
      (0, K.useEffect)(() => {
        c();
        let e = i.current;
        if (e) {
          let t = o.current / 119;
          (e.style.transition = `none`), (e.style.transform = `translateX(${-t}px)`);
        }
        return se.subscribe((e, t) => {
          if (e.tick === t.tick) return;
          c();
          let n = i.current;
          if (!n) return;
          let r = o.current / 119;
          (n.style.transition = `none`),
            (n.style.transform = `translateX(0)`),
            n.offsetWidth,
            (n.style.transition = `transform 500ms linear`),
            (n.style.transform = `translateX(${-r}px)`);
        });
      }, [c]),
      (0, J.jsx)(`div`, {
        ref: a,
        className: Z.sparklineCanvasWrap,
        children: (0, J.jsx)(`canvas`, {
          ref: i,
          className: Z.sparklineCanvas,
          style: { height: jn },
          "aria-label": n,
          role: `img`,
        }),
      })
    );
  }),
  Bn = (0, K.memo)(function ({
    icon: e,
    label: t,
    valueBps: n,
    series: r,
    color: i,
    ariaLabel: a,
    unit: o,
  }) {
    let s = tt(),
      c = (0, K.useRef)(null);
    return (0, J.jsxs)(`div`, {
      className: Z.seriesRow,
      children: [
        (0, J.jsxs)(`div`, {
          ref: c,
          className: Z.seriesText,
          children: [
            (0, J.jsxs)(`div`, {
              className: Z.seriesLabel,
              children: [
                (0, J.jsx)(`span`, { className: Z.seriesIcon, "aria-hidden": `true`, children: e }),
                (0, J.jsx)(`span`, { children: t }),
              ],
            }),
            (0, J.jsx)(`div`, { className: Z.seriesValue, children: s(n, o) }),
          ],
        }),
        (0, J.jsx)(`div`, {
          className: Z.seriesGraph,
          children: (0, J.jsx)(zn, { series: r, color: i, ariaLabel: a, labelRef: c }),
        }),
      ],
    });
  }),
  Vn = (0, J.jsx)(r, { name: `download`, size: `sm` }),
  Hn = (0, J.jsx)(r, { name: `external-drive`, size: `sm` });
function Un({ networkBps: e, diskWriteBps: t, status: n, standaloneVerify: r = !1 }) {
  let { t: i } = G(`downloads`),
    a = En(),
    o = se((e) => e.frozen);
  return n === `verifying` && r
    ? (0, J.jsx)(`div`, {
        className: Z.seriesList,
        children: (0, J.jsx)(`p`, { className: Z.verifyNote, children: i(`panels.verifyingNote`) }),
      })
    : (0, J.jsxs)(`div`, {
        className: `${Z.seriesList}${o ? ` ${Z.frozen}` : ``}`,
        children: [
          (0, J.jsx)(Bn, {
            icon: Vn,
            label: i(`panels.series.download`),
            valueBps: e,
            series: `download`,
            color: In,
            ariaLabel: i(`aria.speedSeriesDownload`),
            unit: a,
          }),
          (0, J.jsx)(Bn, {
            icon: Hn,
            label: i(`panels.series.write`),
            valueBps: t,
            series: `write`,
            color: Ln,
            ariaLabel: i(`aria.speedSeriesWrite`),
            unit: a,
          }),
        ],
      });
}
function Wn(e, t, n, r) {
  n &&
    I(`User.DownloadQueueReorderRequested`, { kind: e === `promote` ? `prioritize` : e, ...B(n) }),
    et(r).catch((n) => {
      F(
        Se(n) ? `warn` : `error`,
        `Download.QueueOrderSaveFailed`,
        `queue ${e} failed; display order may not match the install queue`,
        { ...R(n), operation_kind: e, operation_id: t, context: { error: Ce(n) } },
      );
    });
}
function Gn({ queueKeys: e, activeKey: t, appIdOf: n }) {
  let [r, i] = (0, K.useState)(null),
    [a, o] = (0, K.useState)(null),
    [s, c] = (0, K.useState)([]),
    l = (0, K.useRef)(null),
    u = (0, K.useCallback)(
      (e) => {
        if (s.length === 0) return e;
        let t = new Map(s.map((e, t) => [e, t]));
        return [...e].sort((e, n) => (t.has(e) ? t.get(e) : 1 / 0) - (t.has(n) ? t.get(n) : 1 / 0));
      },
      [s],
    ),
    d = (0, K.useCallback)(() => {
      i(null), o(null), (l.current = null);
    }, []),
    f = (0, K.useCallback)((e, t) => {
      (l.current = `queue`),
        i(t),
        (e.dataTransfer.effectAllowed = `move`),
        e.dataTransfer.setData(`text/plain`, t);
    }, []),
    p = (0, K.useCallback)(
      (e) => {
        t &&
          ((l.current = `active`),
          i(t),
          (e.dataTransfer.effectAllowed = `move`),
          e.dataTransfer.setData(`text/plain`, t));
      },
      [t],
    ),
    m = (0, K.useCallback)((e, t) => {
      e.preventDefault(), (e.dataTransfer.dropEffect = `move`);
      let n = e.currentTarget.getBoundingClientRect(),
        r = e.clientY > n.top + n.height / 2;
      o({ kind: `queue`, index: r ? t + 1 : t });
    }, []),
    h = (0, K.useCallback)((e) => {
      l.current === `queue` &&
        (e.preventDefault(), (e.dataTransfer.dropEffect = `move`), o({ kind: `active` }));
    }, []),
    g = (0, K.useCallback)(
      (e, t, r) => {
        let i = r.filter((t) => t !== e),
          a = r.indexOf(e),
          o = a !== -1 && a < t ? t - 1 : t;
        a !== Math.max(0, Math.min(o, i.length)) &&
          (i.splice(Math.max(0, Math.min(o, i.length)), 0, e),
          c(i),
          Wn(`reorder`, e, n(e), H.reorderDownload(e, Math.max(0, Math.min(o, i.length - 1)))));
      },
      [n],
    ),
    _ = (0, K.useCallback)(
      (i) => {
        i.preventDefault();
        let o = r,
          s = a,
          c = l.current;
        if ((d(), !o || !s || s.kind !== `queue`)) return;
        let f = u(e);
        c === `active` || o === t
          ? Wn(`demote`, o, n(o), H.deprioritizeDownload(o))
          : g(o, s.index, f);
      },
      [r, a, e, t, n, u, g, d],
    ),
    v = (0, K.useCallback)(
      (t) => {
        c((n) => [t, ...(n.length ? n : u(e)).filter((e) => e !== t)]),
          Wn(`promote`, t, n(t), H.prioritizeDownload(t));
      },
      [u, e, n],
    ),
    y = (0, K.useCallback)(
      (n) => {
        n.preventDefault();
        let i = r,
          a = l.current;
        d(), i && a === `queue` && i !== t && e.includes(i) && v(i);
      },
      [r, t, e, d, v],
    ),
    b = (0, K.useCallback)(
      (n) => {
        n !== t && e.includes(n) && v(n);
      },
      [t, e, v],
    );
  return {
    draggingKey: r,
    dropIndicator: a,
    orderQueue: u,
    moveTo: (0, K.useCallback)(
      (t, r) => {
        let i = u(e);
        if (!i.includes(t)) return;
        let a = i.filter((e) => e !== t),
          o = Math.max(0, Math.min(r, a.length));
        o !== i.indexOf(t) &&
          (a.splice(o, 0, t), c(a), Wn(`reorder`, t, n(t), H.reorderDownload(t, o)));
      },
      [u, e, n],
    ),
    promoteToTop: b,
    queueRowProps: (0, K.useCallback)(
      (e, t) => ({
        draggable: !0,
        onDragStart: (e) => f(e, t),
        onDragEnter: (e) => e.preventDefault(),
        onDragOver: (t) => m(t, e),
        onDrop: _,
        onDragEnd: d,
      }),
      [f, m, _, d],
    ),
    activeCardProps: (0, K.useMemo)(
      () => ({
        draggable: t != null,
        onDragStart: p,
        onDragEnter: (e) => {
          l.current === `queue` && e.preventDefault();
        },
        onDragOver: h,
        onDrop: y,
        onDragEnd: d,
      }),
      [t, p, h, y, d],
    ),
  };
}
var Q = {
    downloadsPage: `ifUFJOKP`,
    scrollArea: `GmDYaLqn ZTxQNQTI MElDGyMm BDLuQZWJ`,
    stickyPageHeader: `ZERt4HXZ`,
    layout: `toV1Zpcl`,
    mainColumn: `ypb1VAjh`,
    sidebarColumn: `Igs0lJ3y`,
    headerActions: `M979mksI`,
    headerActionButton: `BtK0jG6J`,
    sectionHeading: `NfC0rzvb`,
    sectionHeadingLeft: `zUwE1wdn`,
    sectionHeadingRight: `fW57-S-D`,
    sectionHeadingLink: `c5fg86sn`,
    sectionHeadingToggle: `yCPNO1b0`,
    sectionHeadingChevronButton: `_245blC0D`,
    sectionHeadingChevron: `jGwX9TUY`,
    sectionHeadingChevronOpen: `raTZVfRX`,
    sectionCount: `ow7vx-4c`,
    sectionCard: `J66R65E4`,
    rowDivider: `lOpmDtBG`,
    fullDivider: `CzwgZlrR`,
    row: `NB3W21QP`,
    rowMain: `F5aecvDr`,
    rowControls: `pmHVJecj`,
    iconButton: `jP34nqNJ`,
    iconButtonGhost: `yvKOFhvW`,
    ctaButton: `IG5qwFbm`,
    queueButton: `KGGLvUE3`,
    activeRow: `_1iYuMg-z`,
    hasQueued: `M2k2l5LH`,
    activeRowUninstalling: `fK99fIMo`,
    entering: `uC5UqFZh`,
    dlActiveEnter: `jCe-bNsU`,
    heroArtSharp: `yWbgzeLL`,
    dlArtWake: `cOko6Ctt`,
    heroArtBleed: `nb1OChqL`,
    dlArtWakeBleed: `_8danPnQ8`,
    heroArt: `JR-loOb-`,
    heroArtEmpty: `HDKHWW6d`,
    activeDetails: `URmT7p-a`,
    activeTopRow: `_9jTPbywF`,
    activeTopMain: `tl923ZNR`,
    activeProgressGroup: `oYwGdCug`,
    rowStatus: `yjGrf19e`,
    activeDivider: `V8m6hAZb`,
    thumbnailSmall: `RWdF5frP`,
    thumbnailEmpty: `mV5WaWV1`,
    rowTitle: `_4JL-bEK-`,
    rowTitleTooltip: `Qenm-Gd7`,
    rowStatusSplit: `X5k-vhFi`,
    rowStatusWarning: `am4C-4Yz`,
    rowStatusDisk: `knsiA5qP`,
    rowStatusDetail: `WfsofPwh`,
    statusError: `aWbEb9RE`,
    progressBar: `_48Q9wrUc`,
    edsDownloadShimmer: `ZXFtYfnB`,
    paused: `FC9I8Wie`,
    verifyBar: `LesSJ86p`,
    verifyStatus: `_-8jV6N1-`,
    metaRow: `YAkVL1Ly`,
    metaItem: `qYBawT5r`,
    metaIcon: `S6PxfFBB`,
    metaLabel: `PadNvUnQ`,
    metaValue: `DZ-osj-E`,
    sectionList: `tm4nhFxo`,
    activeBlock: `BVzn8MHg`,
    edgeGlow: `IY7dyPi5`,
    dlGlowEnter: `N0lnQO6C`,
    dlBorderTravel: `GYvCPSx0`,
    activeRowPaused: `A-v8WxqF`,
    section: `TRdQ1Q-Y`,
    emptyState: `c2hk1eD7`,
    emptyContent: `otNAopT8`,
    emptyIcon: `sw7upOH9`,
    emptyText: `DfxzX05S`,
    srOnly: `_8uRs7Fq9`,
    queueRowDnd: `_9TvMqe-g`,
    queueRowDragging: `CnhoHvPx`,
    queueRowInner: `NvzjjOAv`,
    queueGrabber: `YZK7InS6`,
    queueRowInnerLast: `xGo-u9sA`,
    queueDropLine: `knxaBxEw`,
    queueDropLineFirst: `sQqqTXRG`,
    queueDropLineEnd: `YLjIIMVT`,
    activeDropZone: `-vZYqBMx`,
    activeDropTarget: `taqt0Bpi`,
  },
  $ = {
    actions: `GkgMyA0A`,
    toggle: `F8aSWhI2`,
    chevron: `_5r9ug39C`,
    chevronOpen: `MqCDqdmu`,
    list: `EH6-e0Hi`,
    action: `VDjQD8Uf`,
    name: `E4ZOZh15`,
    detail: `mLhmv3-u`,
    bar: `_8xmr9dO1`,
  };
function Kn(e, t, n) {
  return e.verb === null ? t : n(`operation.verb.${e.verb}`, { title: t });
}
function qn(e, t, n) {
  let r = e.installBytes === null ? null : t(e.installBytes);
  return r !== null && e.percent !== null
    ? n(`operation.sizeAndPercent`, { size: r, percent: e.percent })
    : r === null
      ? e.percent === null
        ? null
        : n(`status.percent`, { percent: e.percent })
      : r;
}
function Jn({ download: e, title: t, resolveTitle: n }) {
  let { t: r } = G(`downloads`),
    i = W(),
    [o, s] = (0, K.useState)(!1),
    c = (0, K.useId)(),
    l = Ze(e);
  return l.length === 0
    ? null
    : (0, J.jsxs)(`div`, {
        className: $.actions,
        children: [
          (0, J.jsxs)(`button`, {
            type: `button`,
            className: $.toggle,
            onClick: () => s((e) => !e),
            "aria-expanded": o,
            "aria-controls": c,
            "aria-label": r(o ? `aria.hideActions` : `aria.showActions`, { title: t }),
            "data-testid": L.downloadsList.actionsToggle,
            children: [
              (0, J.jsx)(`span`, {
                className: `${$.chevron}${o ? ` ${$.chevronOpen}` : ``}`,
                "aria-hidden": `true`,
                children: (0, J.jsx)(u, { width: 16, height: 16 }),
              }),
              r(`operation.itemCount`, { count: l.length }),
            ],
          }),
          o &&
            (0, J.jsx)(`ul`, {
              id: c,
              className: $.list,
              "aria-label": r(`aria.actionsList`, { title: t }),
              "data-testid": L.downloadsList.actionsList,
              children: l.map((e) => {
                let t = n(e.appId),
                  o = Kn(e, t, r),
                  s = qn(e, i, r);
                return (0, J.jsxs)(
                  `li`,
                  {
                    className: $.action,
                    "data-testid": L.downloadsList.actionRow,
                    "data-role": e.role,
                    "data-verb": e.verb ?? void 0,
                    children: [
                      (0, J.jsx)(`span`, { className: $.name, children: o }),
                      s !== null &&
                        (0, J.jsx)(`span`, {
                          className: $.detail,
                          "data-testid": L.downloadsList.actionDetail,
                          children: s,
                        }),
                      e.percent !== null &&
                        (0, J.jsx)(a, {
                          className: $.bar,
                          size: `sm`,
                          value: e.percent,
                          "aria-label": r(`aria.actionProgress`, { title: t, percent: e.percent }),
                          "data-testid": L.downloadsList.actionProgress,
                        }),
                    ],
                  },
                  e.key,
                );
              }),
            }),
        ],
      });
}
var Yn = { kebabButton: `mBzHZPz1` },
  Xn = `view-in-library`,
  Zn = `manage`,
  Qn = `uninstall`,
  $n = `download-now`,
  er = `move-to-top`,
  tr = `move-up`,
  nr = `move-down`;
function rr({
  title: e,
  showManage: t,
  onViewInLibrary: n,
  viewDestination: r = `library`,
  onManage: a,
  onUninstall: s,
  showUninstall: c = !1,
  uninstallDisabled: l = !1,
  disabled: u = !1,
  queueMove: d,
  contextMenuRef: f,
}) {
  let { t: p } = G([`downloads`, `games`]),
    m = (0, K.useRef)(null),
    h = (0, K.useId)(),
    [g, _] = (0, K.useState)(!1),
    [v, y] = (0, K.useState)(null),
    [b, x] = (0, K.useState)([]),
    S = (0, K.useCallback)(() => {
      let e = [];
      return (
        d &&
          (d.canDownloadNow && e.push({ label: p(`rowActions.downloadNow`), action: $n }),
          e.push(
            { label: p(`rowActions.moveToTop`), action: er, disabled: !d.canMoveToTop },
            { label: p(`rowActions.moveUp`), action: tr, disabled: !d.canMoveUp },
            { label: p(`rowActions.moveDown`), action: nr, disabled: !d.canMoveDown },
            { label: ``, action: `__sep_move__`, separator: !0 },
          )),
        e.push({
          label: p(r === `develop` ? `rowActions.viewInDevelop` : `rowActions.viewInLibrary`),
          action: Xn,
        }),
        t && a && e.push({ label: p(`games:actions.manage`), action: Zn }),
        c &&
          s &&
          e.push(
            { label: ``, action: `__sep_uninstall__`, separator: !0 },
            { label: p(`games:actions.uninstall`), action: Qn, danger: !0, disabled: l },
          ),
        e
      );
    }, [t, a, c, s, l, r, d, p]),
    C = (0, K.useCallback)(
      (e) => {
        x(S()), y(e), _(!0);
      },
      [S],
    ),
    w = (0, K.useCallback)(() => {
      let e = m.current;
      if (!e) return;
      let t = e.getBoundingClientRect();
      C({ x: t.right, y: t.bottom + 8 });
    }, [C]);
  f &&
    (f.current = u
      ? null
      : (e) => {
          e.preventDefault(), C({ x: e.clientX, y: e.clientY });
        });
  let T = (0, K.useCallback)(
      (e) => {
        switch (e) {
          case Xn:
            n();
            break;
          case Zn:
            a?.();
            break;
          case Qn:
            s?.();
            break;
          case $n:
            d?.onDownloadNow();
            break;
          case er:
            d?.onMoveToTop();
            break;
          case tr:
            d?.onMoveUp();
            break;
          case nr:
            d?.onMoveDown();
        }
      },
      [n, a, s, d],
    ),
    E = (0, K.useCallback)(() => {
      _(!1), y(null), m.current?.focus({ preventScroll: !0 });
    }, []);
  return (0, J.jsxs)(J.Fragment, {
    children: [
      (0, J.jsx)(i, {
        content: p(`games:actions.options`),
        placement: `top`,
        children: (0, J.jsx)(`button`, {
          ref: m,
          type: `button`,
          className: Yn.kebabButton,
          "aria-label": p(`rowActions.moreActions`, { title: e }),
          "aria-haspopup": `menu`,
          "aria-expanded": g,
          "aria-controls": g ? h : void 0,
          onClick: w,
          disabled: u,
          "data-testid": L.downloadsList.rowKebab,
          children: (0, J.jsx)(o, { width: 20, height: 20 }),
        }),
      }),
      g &&
        v &&
        (0, J.jsx)(ae, { id: h, items: b, position: v, align: `end`, onAction: T, onClose: E }),
    ],
  });
}
var ir = new Set();
function ar(e) {
  let t = (0, K.useRef)({ key: ``, entering: !1 });
  t.current.key !== e && (t.current = { key: e, entering: e !== `` && !ir.has(e) });
  let n = t.current.entering;
  return (
    (0, K.useEffect)(() => {
      e && n && ir.add(e);
    }, [e, n]),
    n
  );
}
var or = `wisp`,
  sr = new Set([`downloading`, `repairing`]),
  cr = new Set([
    `preparing`,
    `downloading`,
    `installing`,
    `verifying`,
    `repairing`,
    `paused`,
    `waitingForNetwork`,
    `uninstalling`,
  ]);
function lr({
  label: e,
  tooltip: t,
  onClick: n,
  disabled: r,
  disabledReason: a,
  variant: o = `solid`,
  children: s,
  testId: c,
}) {
  let l = o === `ghost` ? `${Q.iconButton} ${Q.iconButtonGhost}` : Q.iconButton;
  return (0, J.jsx)(i, {
    content: r && a ? a : t,
    placement: `top`,
    children: (0, J.jsx)(`button`, {
      type: `button`,
      className: l,
      onClick: n,
      disabled: r,
      "aria-label": e,
      "aria-description": r ? a : void 0,
      "data-testid": c,
      children: s,
    }),
  });
}
function ur(e, t, n) {
  return { canMoveUp: e > 0, canMoveToTop: e > 0, canMoveDown: e < t - 1, canDownloadNow: n };
}
function dr({ value: e, total: t }) {
  return `${e} / ${t}`;
}
function fr({ download: e }) {
  let { t } = G(`downloads`),
    n = rt(),
    i = W(),
    a = (e, t) => dr(n(e, t)),
    o = xt(e) ? t(`meta.sizeUnknown`) : a(e.bytesDownloaded, e.totalDownloadBytes),
    s = e.totalInstallBytes > 0 ? a(e.bytesInstalled, e.totalInstallBytes) : i(e.bytesInstalled),
    c = yt(e),
    l = [];
  return (
    c ||
      l.push(
        (0, J.jsxs)(
          `span`,
          {
            className: Q.metaItem,
            children: [
              (0, J.jsx)(`span`, {
                className: Q.metaIcon,
                "aria-hidden": `true`,
                children: (0, J.jsx)(r, { name: `download`, size: `sm` }),
              }),
              (0, J.jsx)(`span`, { className: Q.metaLabel, children: t(`meta.downloaded`) }),
              (0, J.jsx)(`span`, {
                className: Q.metaValue,
                "data-testid": L.downloadsList.metaDownloaded,
                children: o,
              }),
            ],
          },
          `downloaded`,
        ),
        (0, J.jsxs)(
          `span`,
          {
            className: Q.metaItem,
            children: [
              (0, J.jsx)(`span`, {
                className: Q.metaIcon,
                "aria-hidden": `true`,
                children: (0, J.jsx)(r, { name: `external-drive`, size: `sm` }),
              }),
              (0, J.jsx)(`span`, { className: Q.metaLabel, children: t(`meta.written`) }),
              (0, J.jsx)(`span`, {
                className: Q.metaValue,
                "data-testid": `downloads-meta-written`,
                children: s,
              }),
            ],
          },
          `written`,
        ),
      ),
    (0, J.jsx)(`div`, {
      className: Q.metaRow,
      "data-testid": `downloads-meta-row`,
      children: l.map((e, t) => (0, J.jsx)(K.Fragment, { children: e }, t)),
    })
  );
}
function pr({ title: e, hint: t }) {
  return t
    ? (0, J.jsx)(i, {
        content: t,
        className: Q.rowTitleTooltip,
        children: (0, J.jsx)(`span`, { className: Q.rowTitle, "aria-description": t, children: e }),
      })
    : (0, J.jsx)(`span`, { className: Q.rowTitle, children: e });
}
function mr({
  download: e,
  title: t,
  titleHint: n,
  imageUrl: r,
  source: i,
  onViewInLibrary: o,
  onOpenManage: s,
  resolveActionTitle: l,
  visibilityToken: u = 0,
}) {
  let { t: d, i18n: f } = G([`common`, `downloads`]),
    p = W(),
    { pauseDownload: h, resumeDownload: _, cancelDownload: v } = Le(),
    y = e.status === `paused`,
    b = e.status === `waitingForNetwork`,
    x = y || b,
    S = e.operation?.driveNotResponding === !0,
    C = x || S,
    w = e.status === `verifying`,
    T = vt(e),
    E = w && T.kind === `emptyTransfer`,
    O = w && !E,
    k = T.kind === `unknownTotal`,
    ee = e.status === `repairing`,
    te = e.status === `preparing`,
    ne = e.status === `finalizing`,
    ie = e.status === `installing`,
    ae = ie && !((e.totalAssembleBytes ?? 0) > 0),
    A = e.status === `uninstalling`,
    oe = i === `fabUe` || i === `fabBlob`,
    se = T.kind === `fileCount` && T.counted,
    ce = T.kind === `fileCount` ? T.percent : 0,
    j = A && e.totalInstallBytes > 0,
    le = re(y && e.pauseDraining === !0),
    M = e.status === `queued`,
    ue = M || e.status === `waitingForExit` || e.status === `waitingForDiskSpace` || b,
    de = e.bytesVerified != null && e.totalDownloadBytes <= 0,
    fe = A
      ? `downloads:status.uninstalling`
      : te
        ? `downloads:status.preparing`
        : w
          ? `downloads:status.verifying`
          : ee
            ? `downloads:status.repairing`
            : ne
              ? `downloads:status.finalizing`
              : ie
                ? `downloads:status.installingFiles`
                : y
                  ? le
                    ? `downloads:status.pausing`
                    : `downloads:status.paused`
                  : ue
                    ? hr(e.status, de)
                    : `downloads:status.downloading`,
    N = S ? `downloads:status.driveNotResponding` : fe,
    pe = d(N),
    P = St(e),
    me = P.fraction ?? 0,
    he = `${V(e.appId)}:${u}:${k ? `unknown` : `known`}:${P.phase}`,
    { barRef: ge, ariaPercentage: _e } = D(me, e.status === `completed` || ne, C, he),
    [I, ve] = (0, K.useState)(!1),
    ye = (0, K.useRef)(u);
  (0, K.useLayoutEffect)(() => {
    ye.current !== u && ((ye.current = u), ve(!0));
  }, [u]),
    (0, K.useEffect)(() => {
      if (!I) return;
      let e = requestAnimationFrame(() => ve(!1));
      return () => cancelAnimationFrame(e);
    }, [I]);
  let be =
      sr.has(e.status) && !y && !S && !k
        ? at(e.etaSeconds, f.language, {
            calculating: d(`downloads:eta.calculating`),
            complete: d(`downloads:eta.complete`),
          })
        : null,
    xe = w && P.percent !== null,
    Se = xe ? (P.percent ?? 0) : 0,
    z = P.percent,
    we = te ? z === null : k || ae || w,
    Te = cr.has(e.status) ? z : null,
    B = () => {
      w
        ? ht(`cancel_verify`, { appId: e.appId }).catch((t) => {
            F(`warn`, `Download.VerifyCancelFailed`, `cancel_verify failed`, {
              ...R(t),
              app_id: V(e.appId),
              context: { error: Ce(t) },
            });
          })
        : v(e.appId, e.operation?.operationId, `downloads_page`);
    },
    Ee = (!w || O) && !A,
    De = !A && (x || M || E || O),
    Oe = O,
    ke = ne || Oe,
    Ae = d(y ? `downloads:aria.resumeDownload` : `downloads:aria.pauseDownload`, { title: t }),
    je = d(w ? `downloads:aria.cancelVerifyFor` : `downloads:aria.cancelDownloadFor`, { title: t });
  return (0, J.jsxs)(`section`, {
    className: `${Q.activeRow}${C ? ` ${Q.activeRowPaused}` : ``}${A ? ` ${Q.activeRowUninstalling}` : ``}`,
    "data-testid": L.downloadsList.item,
    "aria-label": d(`downloads:aria.activeDownload`, { title: t }),
    children: [
      (0, J.jsx)(`div`, {
        className: `${Q.heroArt}${r ? `` : ` ${Q.heroArtEmpty}`}`,
        "aria-hidden": `true`,
        children:
          r &&
          (0, J.jsxs)(J.Fragment, {
            children: [
              (0, J.jsx)(`img`, { src: r, alt: ``, className: Q.heroArtBleed }),
              (0, J.jsx)(`img`, { src: r, alt: ``, className: Q.heroArtSharp }),
            ],
          }),
      }),
      (0, J.jsxs)(`div`, {
        className: Q.activeDetails,
        children: [
          (0, J.jsxs)(`div`, {
            className: Q.activeTopRow,
            children: [
              (0, J.jsxs)(`div`, {
                className: Q.activeTopMain,
                children: [
                  (0, J.jsx)(pr, { title: t, hint: n }),
                  (0, J.jsxs)(`div`, {
                    className: Q.activeProgressGroup,
                    children: [
                      (0, J.jsx)(`div`, {
                        className: `${Q.progressBar}${C ? ` ${Q.paused}` : ``}`,
                        "data-testid": L.downloadsList.progressBar,
                        children: A
                          ? (0, J.jsx)(a, {
                              indeterminate: !se,
                              value: ce,
                              instant: I,
                              "aria-label": d(`downloads:aria.uninstallProgress`, { title: t }),
                            })
                          : xe
                            ? (0, J.jsx)(
                                a,
                                {
                                  value: Se,
                                  instant: I,
                                  "aria-label": d(`downloads:aria.statusProgress`, {
                                    status: pe,
                                    percent: Se,
                                  }),
                                },
                                `verify`,
                              )
                            : we
                              ? (0, J.jsx)(a, {
                                  indeterminate: !0,
                                  paused: C,
                                  "aria-label": te
                                    ? d(`downloads:aria.preparingFor`, { title: t })
                                    : d(
                                        k
                                          ? `downloads:aria.statusProgressUnknown`
                                          : `downloads:aria.statusProgressIndeterminate`,
                                        { status: pe, title: t },
                                      ),
                                })
                              : (0, J.jsx)(a, {
                                  value: _e,
                                  barRef: ge,
                                  "aria-valuenow": z ?? 0,
                                  "aria-label": d(`downloads:aria.statusProgress`, {
                                    status: pe,
                                    percent: z ?? 0,
                                  }),
                                }),
                      }),
                      (0, J.jsxs)(`div`, {
                        className: Q.rowStatus,
                        children: [
                          (0, J.jsx)(`span`, {
                            "data-testid": L.downloadsList.status,
                            "data-state": N.replace(`downloads:`, ``),
                            children: pe,
                          }),
                          Te !== null &&
                            (0, J.jsx)(`span`, {
                              "data-testid": L.downloadsList.percent,
                              children: d(`downloads:status.percent`, { percent: Te }),
                            }),
                          j &&
                            (0, J.jsx)(`span`, {
                              "data-testid": L.downloadsList.uninstallBytes,
                              children: d(`downloads:status.reclaimed`, {
                                reclaimed: p(e.bytesInstalled),
                                total: p(e.totalInstallBytes),
                              }),
                            }),
                          be &&
                            (0, J.jsx)(`span`, {
                              "data-testid": L.downloadsList.progressText,
                              children: be,
                            }),
                        ],
                      }),
                      S &&
                        (0, J.jsx)(`div`, {
                          className: Q.rowStatusDetail,
                          "data-testid": L.downloadsList.statusDetail,
                          children: d(`downloads:status.driveNotRespondingDetail`),
                        }),
                    ],
                  }),
                ],
              }),
              (0, J.jsxs)(`div`, {
                className: Q.rowControls,
                children: [
                  Ee &&
                    (0, J.jsx)(lr, {
                      variant: `solid`,
                      label: Ae,
                      tooltip: d(y ? `downloads:tooltip.resume` : `downloads:tooltip.pause`),
                      disabled: ke,
                      onClick: () => {
                        y
                          ? _(e.appId, e.operation?.operationId)
                          : h(e.appId, e.operation?.operationId);
                      },
                      testId: L.downloadsList.pauseButton,
                      children: y
                        ? (0, J.jsx)(m, { width: 20, height: 20 })
                        : (0, J.jsx)(c, { width: 16, height: 16 }),
                    }),
                  !A &&
                    (0, J.jsx)(lr, {
                      variant: `solid`,
                      label: je,
                      tooltip: d(w ? `downloads:tooltip.cancelVerify` : `downloads:tooltip.cancel`),
                      disabled: !De,
                      disabledReason: d(`downloads:tooltip.cancelNeedsPause`),
                      onClick: B,
                      testId: L.downloadsList.cancelButton,
                      children: (0, J.jsx)(g, { width: 16, height: 16 }),
                    }),
                  !oe &&
                    (0, J.jsx)(rr, {
                      title: t,
                      showManage: !1,
                      disabled: Oe,
                      onViewInLibrary: () => o(Fe(e)),
                      viewDestination: $e(Fe(e)) ? `develop` : `library`,
                      onManage: () => s(Fe(e)),
                    }),
                ],
              }),
            ],
          }),
          !A &&
            (0, J.jsxs)(J.Fragment, {
              children: [
                !te &&
                  (0, J.jsxs)(J.Fragment, {
                    children: [
                      (0, J.jsx)(`hr`, { className: Q.activeDivider }),
                      (0, J.jsx)(fr, { download: e }),
                    ],
                  }),
                (0, J.jsx)(Jn, { download: e, title: t, resolveTitle: l }),
              ],
            }),
          (0, J.jsx)(un, { appId: e.appId, title: t, liveBuildVersion: e.buildVersion ?? null }),
        ],
      }),
    ],
  });
}
function hr(e, t) {
  return je(e, { isVerify: t });
}
function gr({
  download: e,
  title: t,
  titleHint: r,
  imageUrl: i,
  showManage: a,
  queueIndex: o,
  canMoveUp: s,
  canMoveToTop: c,
  canMoveDown: l,
  canDownloadNow: u,
  onMoveTo: d,
  onForceToTop: f,
  onViewInLibrary: m,
  onOpenManage: h,
  waitingOn: _ = null,
  waitingForTitle: v = null,
  waitingForDiskSpace: y = !1,
  diskWait: b = null,
  resolveActionTitle: x,
}) {
  let { t: S } = G([`common`, `downloads`]),
    C = W(),
    { cancelDownload: w, pauseDownload: T } = Le(),
    E = e.status === `waitingForExit`,
    D = (0, K.useRef)(null),
    O = (0, K.useCallback)(() => {
      I(`User.DownloadQueueReorderRequested`, { kind: `prioritize`, ...B(e.appId) }),
        ht(`prioritize_download`, { operationId: Dt(e) }).catch((t) => {
          F(`warn`, `Download.PrioritizeFailed`, `prioritize_download failed`, {
            ...R(t),
            app_id: V(e.appId),
            context: { error: Ce(t) },
          });
        });
    }, [e]),
    k = e.bytesVerified != null && e.totalDownloadBytes <= 0,
    ee = S(k ? `downloads:aria.startVerify` : `downloads:aria.downloadNowFor`, { title: t }),
    te = S(`downloads:aria.cancelDownloadFor`, { title: t }),
    ne =
      E && v
        ? S(`downloads:status.waitingForGameExit`, { game: v })
        : S(y ? `downloads:status.waitingForDiskSpace` : hr(e.status, k)),
    re =
      (e.status === `paused` && b?.reason === `dataDriveFull`
        ? S(`downloads:status.dataDriveFullDetail`, { drive: b.drive })
        : !y || !b
          ? null
          : b.reason === `driveFull`
            ? b.drive
              ? S(`downloads:status.diskFullDetail`, { drive: b.drive })
              : null
            : b.needBytes > 0 && b.freeBytes != null
              ? S(`downloads:status.needsSpaceDetail`, {
                  need: C(b.needBytes),
                  free: C(b.freeBytes),
                })
              : null) ??
      (e.status === `queued` && !k && !y && _
        ? S(
            _.paused
              ? `downloads:status.queuedDetailPaused`
              : `downloads:status.queuedDetailBehind`,
          )
        : null);
  return (0, J.jsxs)(`div`, {
    className: Q.row,
    "data-testid": `downloads-queue-item`,
    onContextMenu: (e) => D.current?.(e),
    children: [
      i
        ? (0, J.jsx)(`img`, { src: i, alt: t, className: Q.thumbnailSmall })
        : (0, J.jsx)(`div`, {
            className: `${Q.thumbnailSmall} ${Q.thumbnailEmpty}`,
            "aria-hidden": `true`,
            "data-testid": L.downloadsList.queueThumbnailEmpty,
          }),
      (0, J.jsxs)(`div`, {
        className: Q.rowMain,
        children: [
          (0, J.jsx)(pr, { title: t, hint: r }),
          (0, J.jsxs)(`div`, {
            className: `${Q.rowStatus} ${Q.rowStatusSplit}${y ? ` ${Q.rowStatusDisk}` : ``}`,
            children: [
              (0, J.jsx)(`span`, {
                "data-testid": `downloads-queue-item-status`,
                className: y ? Q.rowStatusWarning : void 0,
                children: ne,
              }),
              re &&
                (0, J.jsx)(`span`, {
                  "data-testid": `downloads-queue-item-status-detail`,
                  children: re,
                }),
            ],
          }),
          (0, J.jsx)(Jn, { download: e, title: t, resolveTitle: x }),
        ],
      }),
      (0, J.jsxs)(`div`, {
        className: Q.rowControls,
        children: [
          E
            ? (0, J.jsx)(n, {
                variant: `secondary`,
                size: `sm`,
                className: Q.queueButton,
                onClick: () => void T(e.appId, e.operation?.operationId),
                "aria-label": S(`downloads:aria.pauseWaitingFor`, { title: t }),
                "data-testid": L.downloadsList.pauseWaiting,
                children: S(`downloads:actions.pause`),
              })
            : (0, J.jsx)(n, {
                variant: `secondary`,
                size: `sm`,
                className: Q.queueButton,
                onClick: O,
                leftIcon: (0, J.jsx)(p, { width: 16, height: 16 }),
                "aria-label": ee,
                "data-testid": `downloads-start-queued`,
                children: S(k ? `downloads:actions.start` : `downloads:rowActions.downloadNow`),
              }),
          (0, J.jsx)(lr, {
            label: te,
            tooltip: S(`downloads:tooltip.cancel`),
            onClick: () => void w(e.appId, e.operation?.operationId, `queue_remove`),
            children: (0, J.jsx)(g, { width: 16, height: 16 }),
          }),
          (0, J.jsx)(rr, {
            title: t,
            showManage: a,
            onViewInLibrary: () => m(Fe(e)),
            viewDestination: $e(Fe(e)) ? `develop` : `library`,
            onManage: () => h(Fe(e)),
            queueMove: {
              canMoveUp: s,
              canMoveToTop: c,
              canMoveDown: l,
              canDownloadNow: u,
              onMoveToTop: () => d(e.appId, 0),
              onMoveUp: () => d(e.appId, o - 1),
              onMoveDown: () => d(e.appId, o + 1),
              onDownloadNow: () => f(e.appId),
            },
            contextMenuRef: D,
          }),
        ],
      }),
    ],
  });
}
function _r({
  appId: e,
  title: t,
  titleHint: r,
  imageUrl: i,
  completedAt: a,
  launchAllowed: o,
  onLaunch: s,
  onInstall: c,
  onViewInLibrary: l,
  onOpenManage: u,
  onUninstall: d,
  uninstallKindAllowed: f,
  onAddToProject: h,
  onReveal: g,
}) {
  let { t: _, i18n: v } = G([`common`, `downloads`, `fab`]),
    y = At(e ? V(e) : ``),
    b = e != null && y === `canInstall`,
    x = y === `canLaunch` && o,
    S = y !== `unknown`,
    C = Ee((t) => e != null && t.runningGames.has(V(e))) || y === `running`,
    w = S && !b && f && !Oe(),
    T = a == null ? null : j(a, void 0, v.language, _(`downloads:relativeTime.justNow`));
  return (0, J.jsxs)(`div`, {
    className: Q.row,
    "data-testid": `downloads-completed-item`,
    "data-app-id": e?.appName,
    children: [
      i && (0, J.jsx)(`img`, { src: i, alt: t, className: Q.thumbnailSmall }),
      (0, J.jsxs)(`div`, {
        className: Q.rowMain,
        children: [
          (0, J.jsx)(pr, { title: t, hint: r }),
          (0, J.jsxs)(`div`, {
            className: `${Q.rowStatus} ${Q.rowStatusSplit}`,
            children: [
              (0, J.jsx)(`span`, { children: _(`downloads:status.completed`) }),
              T &&
                (0, J.jsx)(`span`, { "data-testid": `downloads-completed-relative`, children: T }),
            ],
          }),
        ],
      }),
      (0, J.jsxs)(`div`, {
        className: Q.rowControls,
        children: [
          g &&
            (0, J.jsx)(n, {
              variant: `secondary`,
              size: `sm`,
              className: Q.ctaButton,
              onClick: g,
              "aria-label": _(`fab:reveal.onDisk`),
              "data-testid": `downloads-reveal-on-disk-button`,
              children: _(`fab:reveal.onDisk`),
            }),
          h &&
            (0, J.jsx)(n, {
              variant: `secondary`,
              size: `sm`,
              className: Q.ctaButton,
              onClick: h,
              "aria-label": _(`fab:addToProject.title`),
              "data-testid": `downloads-add-to-project-button`,
              children: _(`fab:addToProject.deploy`),
            }),
          x &&
            s &&
            (0, J.jsx)(n, {
              variant: `primary`,
              size: `sm`,
              className: Q.ctaButton,
              onClick: s,
              leftIcon: (0, J.jsx)(m, { width: 20, height: 20 }),
              "aria-label": _(`downloads:aria.launch`, { title: t }),
              "data-testid": `downloads-launch-button`,
              children: _(`downloads:actions.launch`),
            }),
          b &&
            c &&
            (0, J.jsx)(n, {
              variant: `primary`,
              size: `sm`,
              className: Q.ctaButton,
              onClick: c,
              leftIcon: (0, J.jsx)(p, { width: 20, height: 20 }),
              "aria-label": _(`downloads:aria.install`, { title: t }),
              "data-testid": `downloads-install-button`,
              children: _(`downloads:actions.install`),
            }),
          e &&
            l &&
            (0, J.jsx)(rr, {
              title: t,
              showManage: S && !b,
              onViewInLibrary: l,
              viewDestination: $e(e) ? `develop` : `library`,
              onManage: u ?? void 0,
              showUninstall: w,
              uninstallDisabled: C,
              onUninstall: d ?? void 0,
            }),
        ],
      }),
    ],
  });
}
function vr({
  items: e,
  libraryItems: t,
  catalog: n,
  onLaunch: r,
  onInstall: i,
  onViewInLibrary: a,
  onOpenManage: o,
  onUninstall: s,
}) {
  let { t: c } = G(`downloads`),
    { data: l } = bt(),
    u = lt(),
    d = ot(e.some((e) => e.key.startsWith(`ue:`)));
  return (0, J.jsx)(J.Fragment, {
    children: e.map((e, f) => {
      let p = e.source === `fabUe` || e.source === `fabBlob`,
        m = p ? void 0 : t?.find((t) => V(t.appId) === e.key),
        h = m ? n[m.appId.itemId] : void 0,
        g = e.key.startsWith(`ue:`) ? (e.key.split(`:`).pop() ?? null) : null,
        _ = e.key.split(`:`)[0] ?? ``,
        v = P(_) ? me(_) : null,
        y = m
          ? De(m, h)
          : (e.titleCache ??
            (g ? (d(g, `installed`) ?? st(g)) : null) ??
            v ??
            e.key.split(`:`).pop() ??
            e.key),
        b = m ? we(h) : (e.imageUrlCache ?? (g ? u(g, `installed`) : null) ?? (P(_) ? ue() : null)),
        x = !p && Xe(y) ? Me(e.key) : null,
        S = x ? Qe(x, { libraryItems: t, catalog: n, installedGames: l }) : null,
        C = (S && ze(S, c)) ?? y,
        T = S && Ue(S, c),
        E = b ?? S?.imageUrl ?? null,
        D = p || m ? null : Pe(e.key),
        O = m?.appId ?? D,
        k = !h || !z(h) || be(h),
        ee = h != null && !z(h),
        te =
          e.source === `fabUe` && e.listingUid ? () => w.getState().openModal(e.listingUid) : null,
        ne =
          p && e.listingUid
            ? () => {
                ht(`fab_egl_reveal_listing_by_uid`, { uid: e.listingUid }).catch(() => {});
              }
            : null,
        re = Me(e.key);
      return (0, J.jsxs)(
        `div`,
        {
          children: [
            f > 0 && (0, J.jsx)(`hr`, { className: Q.rowDivider }),
            (0, J.jsx)(_r, {
              appId: O,
              title: C,
              titleHint: T,
              imageUrl: E,
              completedAt: e.completedAt,
              launchAllowed: k,
              onLaunch: O ? () => void r(O, C) : null,
              onInstall: O && !D ? () => i(O) : null,
              onViewInLibrary: O ? () => a(O) : null,
              onOpenManage: O && !D ? () => o(O) : null,
              onUninstall: O && !D ? () => s(O) : null,
              uninstallKindAllowed: ee,
              onAddToProject: te,
              onReveal: ne,
            }),
            re &&
              (0, J.jsx)(un, {
                appId: re,
                title: C,
                finished: !0,
                completedAt: e.completedAt ?? null,
              }),
          ],
        },
        e.key,
      );
    }),
  });
}
var yr = (0, K.memo)(xr),
  br = (0, K.memo)(Sr);
function xr({
  items: e,
  libraryItems: t,
  catalog: n,
  onLaunch: r,
  onInstall: i,
  onViewInLibrary: a,
  onOpenManage: o,
  onUninstall: s,
  onClear: c,
}) {
  let { t: l } = G([`common`, `downloads`]);
  return (0, J.jsxs)(`div`, {
    className: Q.section,
    children: [
      (0, J.jsxs)(`div`, {
        className: Q.sectionHeading,
        children: [
          (0, J.jsxs)(`div`, {
            className: Q.sectionHeadingLeft,
            children: [
              (0, J.jsx)(`span`, { children: l(`downloads:sections.recentlyUpdated`) }),
              e.length > 1 &&
                (0, J.jsx)(`span`, {
                  className: Q.sectionCount,
                  "data-testid": `downloads-recently-updated-count`,
                  children: e.length,
                }),
            ],
          }),
          (0, J.jsx)(`div`, {
            className: Q.sectionHeadingRight,
            children: (0, J.jsx)(`button`, {
              type: `button`,
              className: Q.sectionHeadingLink,
              onClick: c,
              "aria-label": l(`downloads:aria.clearCompleted`),
              "data-testid": `downloads-clear-completed`,
              children: l(`downloads:actions.clearRecent`),
            }),
          }),
        ],
      }),
      (0, J.jsx)(`div`, {
        className: Q.sectionCard,
        children: (0, J.jsx)(vr, {
          items: e,
          libraryItems: t,
          catalog: n,
          onLaunch: r,
          onInstall: i,
          onViewInLibrary: a,
          onOpenManage: o,
          onUninstall: s,
        }),
      }),
    ],
  });
}
function Sr({
  items: e,
  libraryItems: t,
  catalog: n,
  onLaunch: r,
  onInstall: i,
  onViewInLibrary: a,
  onOpenManage: o,
  onUninstall: s,
  onClear: c,
}) {
  let { t: l } = G([`common`, `downloads`]),
    [d, f] = (0, K.useState)(!1),
    p = `downloads-history-heading`,
    m = `downloads-history-panel`;
  return (0, J.jsxs)(`div`, {
    className: Q.section,
    "data-testid": `downloads-history-section`,
    children: [
      (0, J.jsxs)(`div`, {
        className: Q.sectionHeading,
        children: [
          (0, J.jsxs)(`button`, {
            type: `button`,
            className: Q.sectionHeadingToggle,
            onClick: () => f((e) => !e),
            "aria-expanded": d,
            "aria-controls": m,
            id: p,
            "data-testid": `downloads-history-toggle`,
            children: [
              (0, J.jsx)(`span`, { children: l(`downloads:sections.downloadHistory`) }),
              e.length > 1 &&
                (0, J.jsx)(`span`, {
                  className: Q.sectionCount,
                  "data-testid": `downloads-history-count`,
                  children: e.length,
                }),
            ],
          }),
          (0, J.jsxs)(`div`, {
            className: Q.sectionHeadingRight,
            children: [
              d &&
                (0, J.jsx)(`button`, {
                  type: `button`,
                  className: Q.sectionHeadingLink,
                  onClick: c,
                  "aria-label": l(`downloads:aria.clearHistory`),
                  "data-testid": `downloads-clear-history`,
                  children: l(`downloads:actions.clearHistoryForever`),
                }),
              (0, J.jsx)(`button`, {
                type: `button`,
                className: Q.sectionHeadingChevronButton,
                onClick: () => f((e) => !e),
                "aria-expanded": d,
                "aria-controls": m,
                "aria-labelledby": p,
                "data-testid": `downloads-history-chevron`,
                children: (0, J.jsx)(`span`, {
                  className: `${Q.sectionHeadingChevron}${d ? ` ${Q.sectionHeadingChevronOpen}` : ``}`,
                  "aria-hidden": `true`,
                  children: (0, J.jsx)(u, { width: 16, height: 16 }),
                }),
              }),
            ],
          }),
        ],
      }),
      d &&
        (0, J.jsx)(`section`, {
          className: Q.sectionCard,
          id: m,
          "aria-labelledby": p,
          children: (0, J.jsx)(vr, {
            items: e,
            libraryItems: t,
            catalog: n,
            onLaunch: r,
            onInstall: i,
            onViewInLibrary: a,
            onOpenManage: o,
            onUninstall: s,
          }),
        }),
    ],
  });
}
function Cr() {
  let { t: e } = G([`common`, `downloads`]);
  return (0, J.jsx)(`div`, {
    className: Q.emptyState,
    "data-testid": L.downloadsList.emptyState,
    children: (0, J.jsxs)(`div`, {
      className: Q.emptyContent,
      children: [
        (0, J.jsx)(p, { width: 32, height: 32, className: Q.emptyIcon }),
        (0, J.jsxs)(`div`, {
          className: Q.emptyText,
          children: [
            (0, J.jsx)(t, {
              variant: `body-lg`,
              weight: `bold`,
              as: `p`,
              children: e(`downloads:empty.title`),
            }),
            (0, J.jsx)(t, {
              variant: `body-md`,
              color: `secondary`,
              as: `p`,
              children: e(`downloads:empty.hint`),
            }),
          ],
        }),
      ],
    }),
  });
}
var wr = 1428;
function Tr(e) {
  let [t, n] = (0, K.useState)(!1);
  return (
    (0, K.useLayoutEffect)(() => {
      let t = e.current;
      if (!t) return;
      let r = (e) =>
        n((t) => {
          let n = e <= wr;
          return t === n ? t : n;
        });
      r(t.clientWidth);
      let i = new ResizeObserver((e) => {
        for (let t of e) r(t.contentRect.width);
      });
      return i.observe(t), () => i.disconnect();
    }, [e]),
    t
  );
}
async function Er() {
  try {
    let { Window: e } = await ge(
        async () => {
          let { Window: e } = await import(`./window.js`).then((e) => e.r);
          return { Window: e };
        },
        __vite__mapDeps([0, 1, 2, 3, 4]),
      ),
      t = await e.getByLabel(`main`);
    if (!t) {
      F(
        `warn`,
        `Download.Window.MainWindowUnresolved`,
        `main window handle did not resolve — not brought forward`,
      );
      return;
    }
    await t.unminimize(), await t.show(), await t.setFocus();
  } catch (e) {
    F(`warn`, `Download.Window.MainWindowRaiseFailed`, `could not bring the main window forward`, {
      ...R(e),
      context: { error: e instanceof Error ? e.message : String(e) },
    });
  }
}
function Dr({ visibilityToken: e = 0 } = {}) {
  let { t } = G([`common`, `downloads`]),
    { t: n } = G(`downloads`),
    r = jt(),
    i = Mt(),
    a = Ot((e) => e.clearCompleted),
    o = Ne((e) => e.archive),
    s = Ne((e) => e.clearHistory),
    c = (0, K.useCallback)(() => {
      s(), Ie({ kind: `history-cleared` });
    }, [s]),
    u = Ne((e) => e.history),
    { launchGame: d } = Ct(),
    p = Oe(),
    m = (0, K.useCallback)(() => {
      p || (i.key === "default" ? r(T(), { replace: !0 }) : r(-1));
    }, [r, i.key, p]);
  (0, K.useEffect)(() => {
    if (p) return;
    function e(e) {
      if (e.key !== `Escape` || e.defaultPrevented) return;
      let t = e.target;
      if (!t?.isContentEditable) {
        if (t?.tagName === `INPUT` || t?.tagName === `TEXTAREA`) {
          let e = t;
          if (!e.readOnly && !e.disabled) return;
        }
        e.preventDefault(), m();
      }
    }
    return window.addEventListener(`keydown`, e), () => window.removeEventListener(`keydown`, e);
  }, [m, p]);
  let {
      activeDownloads: h,
      completedDownloads: g,
      completedAt: v,
      queueTopology: x,
      fabDisplay: S,
      completedDisplay: w,
    } = Tt(),
    E = (0, K.useMemo)(() => {
      let e = new Set(g);
      return h.filter((t) => !e.has(V(t.appId)));
    }, [h, g]),
    { data: D } = wt(),
    { data: O } = bt(),
    k = pe((e) => e.catalog),
    ee = ot(E.some((e) => e.appId.namespaceId === `ue`)),
    { openManage: re, requestUninstall: ie, manageDialog: ae } = fe(),
    { game: A, open: se, close: ce } = de(),
    j = (0, K.useCallback)(
      (e) => {
        let t = V(e);
        return D?.find((e) => V(e.appId) === t);
      },
      [D],
    ),
    le = (0, K.useCallback)(
      (e) => {
        let t = V(e);
        if ($e(e)) {
          if (p) {
            (async () => {
              await Er();
              try {
                await Ke(t);
              } catch (e) {
                F(
                  `warn`,
                  `Download.Window.OpenDevelopRequestFailed`,
                  `open-develop request failed`,
                  { context: { target: t, error: e instanceof Error ? e.message : String(e) } },
                );
              }
            })();
            return;
          }
          ke(e).then((e) => r(e));
          return;
        }
        if (p) {
          (async () => {
            await Er();
            try {
              await Ve(t);
            } catch (e) {
              F(`warn`, `Download.Window.OpenLibraryRequestFailed`, `open-library request failed`, {
                ...R(e),
                context: { target: t, error: e instanceof Error ? e.message : String(e) },
              });
            }
          })();
          return;
        }
        let n = Ge(t, D, k);
        r(Ae(n, { trigger: `downloads` }));
      },
      [r, D, k, p],
    ),
    M = (0, K.useCallback)(
      (e) => {
        let t = j(e);
        t && re(t);
      },
      [j, re],
    ),
    N = (0, K.useCallback)(
      (e) => {
        let t = j(e);
        t
          ? ie(t)
          : F(
              `debug`,
              `Download.UninstallItemUnresolved`,
              `row Uninstall chosen, no library item`,
              { app_id: V(e) },
            );
      },
      [j, ie],
    ),
    he = (0, K.useCallback)(
      (e) => {
        let t = j(e);
        t && se(t);
      },
      [j, se],
    ),
    ge = JSON.stringify(h.flatMap((e) => (e.buildVersion ? [[V(e.appId), e.buildVersion]] : []))),
    _e = (0, K.useMemo)(() => new Map(JSON.parse(ge)), [ge]),
    I = (0, K.useCallback)(
      (e) => {
        let t = (e) => ({ title: e, titleHint: null }),
          r = V(e),
          i = S[r];
        if (i?.title) return t(i.title);
        let a = D?.find((e) => V(e.appId) === r);
        if (!a) {
          if (e.namespaceId === `ue`) return t(ee(e.appName) ?? st(e.appName));
          if (P(e.namespaceId)) return t(me(e.namespaceId) ?? e.appName);
        }
        let o = a ? De(a, k[a.appId.itemId]) : e.appName;
        if (!Xe(o)) return t(o);
        let s = Qe(e, { libraryItems: D, catalog: k, installedGames: O, liveVersion: _e.get(r) });
        return s ? { title: ze(s, n) ?? o, titleHint: Ue(s, n) } : t(o);
      },
      [D, k, S, O, _e, n, ee],
    ),
    ve = We((e) => e.byApp),
    ye = lt(),
    be = (0, K.useCallback)(
      (e) => {
        let t = V(e),
          n = ve[t]?.localUrl;
        if (n) return n;
        let r = S[t];
        if (r?.imageUrl) return r.imageUrl;
        let i = D?.find((e) => V(e.appId) === t);
        if (!i) {
          if (e.namespaceId === `ue`) return ye(e.appName);
          if (P(e.namespaceId)) return ue();
        }
        let a = i ? we(k[i.appId.itemId]) : null;
        if (a) return a;
        let o = r?.title || (i ? De(i, k[i.appId.itemId]) : e.appName);
        return Xe(o)
          ? (Qe(e, { libraryItems: D, catalog: k, installedGames: O })?.imageUrl ?? null)
          : null;
      },
      [ve, D, k, S, O, ye],
    ),
    xe = E.filter((e) => e.status === `uninstalling`),
    Se = E.filter((e) => e.status !== `uninstalling`),
    z = (0, K.useMemo)(() => ({ activeDownloads: h, queueTopology: x }), [h, x]),
    Ce = kt(z),
    Te = (0, K.useMemo)(() => new Map(Se.map((e) => [Dt(e), e])), [Se]),
    B = Ce ? (Te.get(Ce) ?? null) : null,
    Ee = B ? { paused: B.status === `paused` } : null,
    je = (0, K.useMemo)(
      () =>
        Et(z)
          .map((e) => Te.get(e.key))
          .filter((e) => e !== void 0),
      [z, Te],
    ),
    Pe = (0, K.useMemo)(() => je.map(Dt), [je]),
    Fe = (0, K.useMemo)(
      () => new Set(x.queued.filter((e) => e.heldForDiskSpace).map((e) => e.key)),
      [x],
    ),
    Le = (0, K.useMemo)(
      () =>
        new Map(
          [...x.queued, ...x.awaitingResume].flatMap((e) =>
            e.diskWait ? [[e.key, e.diskWait]] : [],
          ),
        ),
      [x],
    ),
    Ze = B ? Dt(B) : null,
    H = Gn({
      queueKeys: Pe,
      activeKey: Ze,
      appIdOf: (0, K.useCallback)((e) => Te.get(e)?.appId ?? null, [Te]),
    }),
    U = (0, K.useMemo)(() => {
      let e = new Map(je.map((e) => [Dt(e), e]));
      return H.orderQueue(Pe)
        .map((t) => e.get(t))
        .filter((e) => e != null);
    }, [H, Pe, je]),
    et = (0, K.useCallback)((e) => I(e).title, [I]),
    tt = ar(B ? V(B.appId) : ``),
    nt = Nt(),
    rt = tt && nt,
    it = B ? V(B.appId) : null,
    W = it ? ve[it] : void 0,
    at = B ? be(B.appId) : null,
    ct = W?.localUrl ?? at,
    ut = ne(W ? null : ct),
    dt = W && W.palette.length > 0 ? W.palette : ut;
  (0, K.useEffect)(() => {
    for (let e of E) qe(e.appId, k[e.appId.itemId]);
  }, [E, k]);
  let [ft, pt] = te(dt),
    ht = { "--art-c1": ft, "--art-c2": pt },
    gt = (0, K.useMemo)(
      () =>
        g.map((e) => {
          let t = w[e];
          return {
            key: e,
            completedAt: v[e],
            source: t?.source,
            titleCache: t?.title,
            imageUrlCache: t?.imageUrl ?? null,
            listingUid: t?.listingUid,
          };
        }),
      [g, v, w],
    ),
    vt = (0, K.useMemo)(
      () =>
        u.map((e) => ({
          key: e.key,
          completedAt: e.completedAt,
          titleCache: e.titleCache,
          imageUrlCache: e.imageUrlCache,
          source: e.source,
          listingUid: e.listingUid,
        })),
      [u],
    ),
    yt = (0, K.useCallback)(() => {
      let e = g.map((e) => {
        let t = w[e],
          n = D?.find((t) => V(t.appId) === e),
          r = n ? k[n.appId.itemId] : void 0;
        return {
          key: e,
          completedAt: v[e] ?? Date.now(),
          titleCache: t?.title ?? (n ? De(n, r) : void 0),
          imageUrlCache: t?.imageUrl ?? (n ? we(r) : void 0),
          source: t?.source,
          listingUid: t?.listingUid,
        };
      });
      o(e), a(), Ie({ kind: `archived`, entries: e });
    }, [g, v, w, D, k, o, a]),
    xt = B != null || U.length > 0 || xe.length > 0;
  (0, K.useEffect)(() => {
    _t(`downloads`), mt(`downloads`);
  }, []);
  let St = (0, K.useCallback)(() => {
      p
        ? (async () => {
            await Ye(), await Re();
          })()
        : Je().then((e) => {
            e && m();
          });
    }, [p, m]),
    At = (0, K.useCallback)(() => {
      p
        ? (async () => {
            await Er();
            try {
              await He();
            } catch (e) {
              F(
                `warn`,
                `Download.Window.OpenSettingsRequestFailed`,
                `open-settings request failed`,
                { ...R(e), context: { error: e instanceof Error ? e.message : String(e) } },
              );
            }
          })()
        : C({ pane: `downloads` });
    }, [p]),
    q = nn()
      ? JSON.stringify([
          ...[...xe, ...(B ? [B] : []), ...U].map((e) => ({
            appId: e.appId,
            title: I(e.appId).title,
            liveBuildVersion: e.buildVersion ?? null,
          })),
          ...[...gt, ...vt].flatMap((e) => {
            let t = Me(e.key);
            return t
              ? [
                  {
                    appId: t,
                    title: e.titleCache ?? I(t).title,
                    finished: !0,
                    completedAt: e.completedAt ?? null,
                  },
                ]
              : [];
          }),
        ])
      : `[]`,
    Pt = (0, K.useMemo)(() => JSON.parse(q), [q]),
    Ft = (0, K.useMemo)(
      () =>
        (0, J.jsx)(b, {
          title: t(`downloads:pageTitle`),
          className: Q.stickyPageHeader,
          rightSlot: (0, J.jsxs)(`div`, {
            className: Q.headerActions,
            children: [
              (0, J.jsx)(hn, { rows: Pt }),
              (0, J.jsx)(`button`, {
                type: `button`,
                className: Q.headerActionButton,
                onClick: At,
                "aria-label": t(`downloads:header.settingsAria`),
                title: t(`downloads:header.settingsAria`),
                "data-testid": L.downloadsList.headerSettings,
                children: (0, J.jsx)(f, { width: 24, height: 24 }),
              }),
              (0, J.jsx)(`button`, {
                type: `button`,
                className: Q.headerActionButton,
                onClick: St,
                "aria-label": t(
                  p ? `downloads:header.collapseAria` : `downloads:header.detachAria`,
                ),
                title: t(p ? `downloads:header.collapseAria` : `downloads:header.detachAria`),
                "data-testid": p ? L.downloadsList.headerCollapse : L.downloadsList.headerDetach,
                children: p
                  ? (0, J.jsx)(_, { width: 24, height: 24 })
                  : (0, J.jsx)(l, { width: 24, height: 24 }),
              }),
            ],
          }),
        }),
      [t, At, St, p, Pt],
    ),
    It = (0, K.useRef)(null),
    Lt = Tr(It),
    Rt = (0, J.jsxs)(`div`, {
      className: Q.section,
      children: [
        (0, J.jsx)(`div`, {
          className: Q.sectionHeading,
          children: (0, J.jsx)(`div`, {
            className: Q.sectionHeadingLeft,
            children: (0, J.jsx)(`span`, { children: t(`downloads:panels.downloadSpeed`) }),
          }),
        }),
        (0, J.jsx)(`div`, {
          className: Q.sectionCard,
          children: (0, J.jsx)(Un, {
            networkBps: B ? oe(B) : 0,
            diskReadBps: B?.diskReadBps ?? 0,
            diskWriteBps: B?.diskWriteBps ?? 0,
            status: B?.status ?? `queued`,
            standaloneVerify: B?.status === `verifying` && (B?.totalDownloadBytes ?? 0) <= 0,
          }),
        }),
        (0, J.jsx)(`div`, {
          className: Q.sectionHeading,
          children: (0, J.jsx)(`div`, {
            className: Q.sectionHeadingLeft,
            children: (0, J.jsx)(`span`, { children: t(`downloads:storage.title`) }),
          }),
        }),
        (0, J.jsx)(wn, {}),
      ],
    });
  return (0, J.jsxs)(`div`, {
    className: Q.downloadsPage,
    "data-component": `DownloadsPage`,
    "data-testid": L.pages.downloads,
    children: [
      (0, J.jsxs)(`div`, {
        className: Q.scrollArea,
        ref: It,
        children: [
          Ft,
          (0, J.jsxs)(`div`, {
            className: Q.layout,
            children: [
              (0, J.jsxs)(`section`, {
                className: Q.mainColumn,
                children: [
                  !xt && (0, J.jsx)(Cr, {}),
                  xe.map((t) =>
                    (0, J.jsx)(
                      `div`,
                      {
                        className: Q.activeBlock,
                        "data-testid": L.downloadsList.uninstallingItem,
                        children: (0, J.jsx)(mr, {
                          download: t,
                          ...I(t.appId),
                          imageUrl: be(t.appId),
                          onViewInLibrary: le,
                          onOpenManage: M,
                          resolveActionTitle: et,
                          visibilityToken: e,
                        }),
                      },
                      V(t.appId),
                    ),
                  ),
                  (B || U.length > 0) &&
                    (0, J.jsxs)(`div`, {
                      className: `${Q.activeBlock}${rt ? ` ${Q.entering}` : ``}${B && U.length > 0 ? ` ${Q.hasQueued}` : ``}`,
                      style: ht,
                      "data-testid": L.downloadsList.root,
                      children: [
                        B &&
                          (0, J.jsx)(
                            Ht,
                            {
                              variant: or,
                              colors: dt ?? void 0,
                              paused: B.status === `paused` || B.status === `waitingForNetwork`,
                              subtle: !0,
                              animateIn: rt,
                            },
                            `aurora-${V(B.appId)}`,
                          ),
                        B &&
                          (0, J.jsx)(
                            `span`,
                            { className: Q.edgeGlow, "aria-hidden": `true` },
                            `glow-${V(B.appId)}`,
                          ),
                        B &&
                          (0, J.jsx)(`div`, {
                            className: `${Q.activeDropZone}${H.dropIndicator?.kind === `active` ? ` ${Q.activeDropTarget}` : ``}`,
                            draggable: H.activeCardProps.draggable,
                            onDragStart: H.activeCardProps.onDragStart,
                            onDragEnter: H.activeCardProps.onDragEnter,
                            onDragOver: H.activeCardProps.onDragOver,
                            onDrop: H.activeCardProps.onDrop,
                            onDragEnd: H.activeCardProps.onDragEnd,
                            children: (0, J.jsx)(
                              mr,
                              {
                                download: B,
                                ...I(B.appId),
                                imageUrl: ct,
                                source: S[V(B.appId)]?.source,
                                onViewInLibrary: le,
                                onOpenManage: M,
                                resolveActionTitle: et,
                                visibilityToken: e,
                              },
                              V(B.appId),
                            ),
                          }),
                        U.length > 0 &&
                          (0, J.jsxs)(J.Fragment, {
                            children: [
                              (0, J.jsx)(`div`, {
                                className: Q.sectionHeading,
                                children: (0, J.jsxs)(`div`, {
                                  className: Q.sectionHeadingLeft,
                                  children: [
                                    (0, J.jsx)(`span`, {
                                      children: t(`downloads:sections.queued`),
                                    }),
                                    U.length > 1 &&
                                      (0, J.jsx)(`span`, {
                                        className: Q.sectionCount,
                                        "data-testid": `downloads-queued-count`,
                                        children: U.length,
                                      }),
                                  ],
                                }),
                              }),
                              (0, J.jsx)(`div`, {
                                className: Q.sectionCard,
                                children: U.map((e, t) => {
                                  let n = Dt(e),
                                    {
                                      canMoveUp: r,
                                      canMoveToTop: i,
                                      canMoveDown: a,
                                      canDownloadNow: o,
                                    } = ur(t, U.length, Ze !== null),
                                    s = H.draggingKey === n,
                                    c =
                                      H.dropIndicator?.kind === `queue` &&
                                      H.dropIndicator.index === t,
                                    l =
                                      H.dropIndicator?.kind === `queue` &&
                                      H.dropIndicator.index === U.length &&
                                      t === U.length - 1;
                                  return (0, J.jsxs)(
                                    `div`,
                                    {
                                      className: Q.queueRowDnd,
                                      ...H.queueRowProps(t, n),
                                      children: [
                                        t > 0 && (0, J.jsx)(`hr`, { className: Q.rowDivider }),
                                        c &&
                                          (0, J.jsx)(`div`, {
                                            className: `${Q.queueDropLine}${t === 0 ? ` ${Q.queueDropLineFirst}` : ``}`,
                                            "aria-hidden": `true`,
                                          }),
                                        l &&
                                          (0, J.jsx)(`div`, {
                                            className: `${Q.queueDropLine} ${Q.queueDropLineEnd}`,
                                            "aria-hidden": `true`,
                                          }),
                                        (0, J.jsxs)(`div`, {
                                          className: `${Q.queueRowInner}${s ? ` ${Q.queueRowDragging}` : ``}${t === U.length - 1 ? ` ${Q.queueRowInnerLast}` : ``}`,
                                          children: [
                                            (0, J.jsx)(gr, {
                                              download: e,
                                              ...I(e.appId),
                                              imageUrl: be(e.appId),
                                              showManage: !1,
                                              queueIndex: t,
                                              canMoveUp: r,
                                              canMoveToTop: i,
                                              canMoveDown: a,
                                              canDownloadNow: o,
                                              onMoveTo: (e, t) => H.moveTo(n, t),
                                              onForceToTop: () => H.promoteToTop(n),
                                              onViewInLibrary: le,
                                              onOpenManage: M,
                                              waitingOn: Ee,
                                              waitingForTitle: e.operation?.waitingFor
                                                ? I(e.operation.waitingFor).title
                                                : null,
                                              waitingForDiskSpace:
                                                e.status === `waitingForDiskSpace` || Fe.has(n),
                                              diskWait: Le.get(n) ?? null,
                                              resolveActionTitle: et,
                                            }),
                                            (0, J.jsx)(`div`, {
                                              className: Q.queueGrabber,
                                              "aria-hidden": `true`,
                                              children: (0, J.jsx)(y, { width: 24, height: 24 }),
                                            }),
                                          ],
                                        }),
                                        (0, J.jsx)(un, {
                                          appId: e.appId,
                                          title: I(e.appId).title,
                                          liveBuildVersion: e.buildVersion ?? null,
                                        }),
                                      ],
                                    },
                                    n,
                                  );
                                }),
                              }),
                            ],
                          }),
                      ],
                    }),
                  Lt && (0, J.jsx)(`aside`, { className: Q.sidebarColumn, children: Rt }),
                  gt.length > 0 &&
                    (0, J.jsx)(yr, {
                      items: gt,
                      libraryItems: D,
                      catalog: k,
                      onLaunch: d,
                      onInstall: he,
                      onViewInLibrary: le,
                      onOpenManage: M,
                      onUninstall: N,
                      onClear: yt,
                    }),
                  vt.length > 0 &&
                    (0, J.jsx)(br, {
                      items: vt,
                      libraryItems: D,
                      catalog: k,
                      onLaunch: d,
                      onInstall: he,
                      onViewInLibrary: le,
                      onOpenManage: M,
                      onUninstall: N,
                      onClear: c,
                    }),
                ],
              }),
              !Lt && (0, J.jsx)(`aside`, { className: Q.sidebarColumn, children: Rt }),
            ],
          }),
        ],
      }),
      ae,
      A && (0, J.jsx)(Be, { game: A, isOpen: !0, onClose: ce, surface: `downloads` }),
    ],
  });
}
export {
  Dr as DownloadsPage,
  fr as MetaRow,
  wr as SINGLE_COLUMN_MAX_WIDTH,
  ur as queueMoveOptions,
  hr as queuedRowStatusKey,
};
//# sourceMappingURL=DownloadsPage.js.map
