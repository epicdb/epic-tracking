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
  Fi as E,
  Gr as D,
  Kr as O,
  Mi as k,
  Qn as ee,
  Xn as te,
  Xr as A,
  Yr as ne,
  Zn as re,
  dr as ie,
  er as ae,
  fi as j,
  hi as oe,
  ir as se,
  nr as ce,
  p as le,
  qr as ue,
  tr as M,
  vn as de,
  w as fe,
  x as pe,
} from "./main.js";
import { Y as N, ft as me, ht as he, pt as ge } from "./useLaunchArgsPreview.js";
import { C as _e, S as ve, i as ye, l as P, n as F, o as be, r as I, u as xe } from "./global.js";
import {
  A as Se,
  D as Ce,
  E as we,
  It as Te,
  K as Ee,
  Lt as L,
  M as De,
  N as R,
  R as Oe,
  S as ke,
  Tt as z,
  g as B,
  tt as Ae,
} from "./notificationStore.js";
import {
  $t as je,
  Bt as Me,
  Ft as Ne,
  Ht as Pe,
  Lt as Fe,
  Ot as Ie,
  Rt as Le,
  S as V,
  Tt as Re,
  U as ze,
  Xt as Be,
  _t as Ve,
  c as He,
  dn as Ue,
  fn as We,
  gt as Ge,
  ht as Ke,
  kt as qe,
  ln as Je,
  mt as Ye,
  on as Xe,
  un as Ze,
  vt as Qe,
  x as $e,
  yt as et,
  zt as tt,
} from "./useOpenInstallLocation.js";
import { n as nt } from "./bindings.js";
import { n as rt, r as it } from "./unwrapResult.js";
import { a as H, i as at, n as ot, r as U, t as st, u as ct } from "./useByteFormatters.js";
import { a as lt, f as ut, o as dt, r as ft } from "./useEngines.js";
import { i as pt, n as mt, r as ht } from "./engineInstallRoot.js";
import { t as gt } from "./useChangeInstallDir.js";
import { B as W } from "./EdsViewModeSelect.js";
import { h as _t, n as vt, t as yt, v as bt } from "./ipc.js";
import { C as xt, b as St, o as Ct, x as wt, y as Tt } from "./useBridge.js";
import { n as Et } from "./useGameLaunch.js";
import { t as Dt } from "./useLibrary.js";
import { S as Ot, b as kt, c as G, x as At, y as jt } from "./downloadStore.js";
import { a as Mt } from "./productStateStore.js";
import { l as Nt, s as Pt } from "./hooks.js";
function Ft() {
  let { data: e } = N(),
    t = e?.performanceProfile;
  return !t || !D(t.preset ?? `default`, O(t.customOverrides)).disableGpu;
}
var K = e(_e(), 1),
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
    phase: `lfIAF27M`,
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
    phase1: `HfJ0J36j`,
    phase2: `_984-74zI`,
    auroraPhase: `cimoYYV-`,
  },
  J = ve(),
  It = 3,
  Lt = [
    [0, 1, 2],
    [1, 2, 0],
    [2, 0, 1],
  ],
  Rt = 0.7,
  zt = 0.28,
  Bt = 8,
  Vt = 64,
  Ht = 16;
function Ut({ widthPx: e, heightPx: t, colors: [n, r, i], opacity: a }) {
  let o = Math.max(Vt, Math.round(e / Bt)),
    s = Math.max(Ht, Math.round(t / Bt)),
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
function Wt({ c1: e, c2: t, c3: n, variant: r, paused: i, subtle: a }) {
  let o = (0, K.useRef)(null);
  return (
    (0, K.useEffect)(() => {
      let r = o.current;
      if (!r) return;
      let i = a ? zt : Rt,
        s = [e, t, n],
        c = null,
        l = () => {
          let e = r.getBoundingClientRect();
          if (e.width === 0 || e.height === 0) return;
          let t = Ut({ widthPx: e.width, heightPx: e.height, colors: s, opacity: i });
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
function Gt({
  colors: e,
  variant: t = `curtains`,
  paused: n = !1,
  subtle: r = !1,
  animateIn: i = !1,
}) {
  let a = re(e ?? [], It).map(x),
    [o, s, c] = a,
    l = !Ft();
  return E()
    ? (0, J.jsx)(Wt, { c1: o, c2: s, c3: c, variant: t, paused: n, subtle: r })
    : (0, J.jsxs)(`div`, {
        "aria-hidden": `true`,
        className: `${q.aurora} ${q[t]}${n ? ` ${q.paused}` : ``}${r ? ` ${q.subtle}` : ``}${i ? ` ${q.animateIn}` : ``}${l ? ` ${q.frozen}` : ``}`,
        children: [
          (t === `wisp` ? Lt : Lt.slice(0, 1)).map(([e, t, n], r) =>
            (0, J.jsxs)(
              `span`,
              {
                "data-testid": `download-aurora-phase`,
                className: `${q.phase} ${q[`phase${r}`] ?? ``}`,
                style: { "--aurora-c1": a[e], "--aurora-c2": a[t], "--aurora-c3": a[n] },
                children: [
                  (0, J.jsx)(`span`, { className: `${q.curtain} ${q.c1}` }),
                  (0, J.jsx)(`span`, { className: `${q.curtain} ${q.c2}` }),
                  (0, J.jsx)(`span`, { className: `${q.curtain} ${q.c3}` }),
                ],
              },
              r,
            ),
          ),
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
function Kt(e, t, n) {
  return `${t ? `f${n ?? ``}` : `l`}|${R(e)}`;
}
function qt(e) {
  let t = e.indexOf(`|`),
    n = e.slice(0, t),
    r = t > 0 ? Fe(e.slice(t + 1)) : null;
  if (!r) return null;
  let i = n.startsWith(`f`),
    a = i && n.length > 1 ? Number(n.slice(1)) : null;
  return { appId: r, finished: i, completedAtMs: a != null && Number.isFinite(a) ? a : null };
}
var Jt = ye((e) => ({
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
function Yt(e) {
  return e == null ? `—` : e.length === 0 ? `(none)` : e.join(`, `);
}
function Xt(e) {
  switch (e.kind) {
    case `ui`:
      return `UI`;
    case `api`:
      return e.correlationId ? `API (corr ${e.correlationId})` : `API`;
    case `unknown`:
      return `Unknown (restored after restart)`;
  }
}
function Zt(e) {
  return `${(e / 1e6).toFixed(2)} MB/s (${Math.round(e)} B/s)`;
}
function Qt(e, t) {
  let n = t.normal != null && t.normal > 0 ? t.normal : null,
    r;
  return (
    (r =
      e != null && (n == null || e < n)
        ? `${Zt(e)} (API)`
        : n == null
          ? `None`
          : `${Zt(n)} (global setting)`),
    t.gameplay != null &&
      t.gameplay > 0 &&
      (r += `; while a game runs: ${Zt(t.gameplay)} (global setting)`),
    r
  );
}
function $t(e, t) {
  let n = e.installation?.version || null,
    r = t ?? e.installation?.pendingVersion ?? null;
  return n && r && r !== n ? `${n} → ${r}` : (n ?? r ?? `—`);
}
function en(e, t, n, r = null) {
  let i = t?.operation ?? null,
    a = t?.installation ?? null,
    o = [e.namespaceId, e.itemId, e.appName, t ? $t(t, r) : (r ?? `—`)].join(` / `);
  return [
    {
      label: `Operation ID`,
      value: i ? `${i.operationId}${i.finished ? ` (finished)` : ``}` : `—`,
    },
    { label: `Download type`, value: i?.kind ?? `—` },
    { label: `Requestor`, value: i ? Xt(i.requestor) : `—` },
    { label: `Installation ID`, value: a?.installationId ?? i?.installationId ?? `—` },
    {
      label: `Parent installation ID`,
      value: a?.parentInstallationId ?? i?.parentInstallationId ?? `—`,
    },
    { label: `Namespace / item / artifact / build version`, value: o },
    { label: `Current tags`, value: Yt(a?.tags) },
    { label: `Pending tags`, value: Yt(a?.pendingTags ?? i?.requestedTags) },
    { label: `Current components`, value: Yt(a?.components) },
    { label: `Pending components`, value: Yt(a?.pendingComponents) },
    { label: `sdmeta hash (operation)`, value: i?.sdMetaHash ?? `—` },
    { label: `sdmeta hash (installed selection)`, value: a?.sdMetaHash ?? `—` },
    { label: `Speed limit`, value: Qt(i?.apiSpeedLimitBps ?? null, n) },
    { label: `Manifest path`, value: a?.manifestPath ?? `—`, kind: `manifestPath` },
  ];
}
function tn(e, t) {
  return [`# ${e}`, ...t.map((e) => `${e.label}: ${e.value}`)].join(`
`);
}
function nn(e, t) {
  if (e.length <= t) return e;
  let n = t - 1,
    r = Math.ceil(n / 2),
    i = Math.floor(n / 2);
  return (
    rn(e.charCodeAt(r - 1)) && --r,
    i > 0 && an(e.charCodeAt(e.length - i)) && --i,
    `${e.slice(0, r)}…${e.slice(e.length - i)}`
  );
}
function rn(e) {
  return e >= 55296 && e <= 56319;
}
function an(e) {
  return e >= 56320 && e <= 57343;
}
function on() {
  let { active: e } = oe(),
    { data: t } = N();
  return e && (t?.showDownloadDebugInfo ?? !1);
}
function sn() {
  let { data: e } = N();
  return { normal: e?.downloadSpeedLimit ?? null, gameplay: e?.downloadSpeedLimitGameplay ?? null };
}
async function cn(e) {
  return rt(await nt.downloadDebug({ action: `get`, rows: e }));
}
function ln() {
  let e = [...Jt((e) => e.expanded)].sort();
  return Ae({
    queryKey: [`downloadDebug`, ...e],
    queryFn: async () => {
      let t = e.flatMap((e) => {
          let t = qt(e);
          return t ? [{ key: e, row: t }] : [];
        }),
        n = await cn(t.map((e) => e.row));
      return new Map(t.map((e, t) => [e.key, n[t]]));
    },
    enabled: e.length > 0,
    placeholderData: z,
    refetchInterval: 3e3,
  });
}
function un(e) {
  it(nt.downloadDebug({ action: `revealManifest`, appId: e })).catch((t) => {
    P(`warn`, `Download.DebugRevealFailed`, `reveal manifest failed`, { ...L(t), app_id: R(e) });
  });
}
async function dn(e) {
  if (!navigator.clipboard)
    return P(`warn`, `Download.DebugCopyFailed`, `clipboard unavailable`), !1;
  try {
    return await navigator.clipboard.writeText(e), !0;
  } catch (e) {
    return P(`warn`, `Download.DebugCopyFailed`, `clipboard write failed`, { ...L(e) }), !1;
  }
}
var fn = 7.3;
function pn({
  appId: e,
  title: t,
  finished: n = !1,
  completedAt: r = null,
  liveBuildVersion: i = null,
}) {
  let a = on(),
    o = Kt(e, n, r),
    s = Jt((e) => e.expanded.has(o)),
    c = Jt((e) => e.toggle);
  return a
    ? (0, J.jsxs)(`div`, {
        className: Y.section,
        children: [
          s && (0, J.jsx)(mn, { appId: e, debugKey: o, title: t, liveBuildVersion: i }),
          (0, J.jsx)(`div`, {
            className: Y.toggleRow,
            children: (0, J.jsxs)(`button`, {
              type: `button`,
              className: Y.toggle,
              onClick: () => c(o),
              "aria-expanded": s,
              "data-expanded": s,
              "data-testid": F.downloadsList.debugToggle,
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
function mn({ appId: e, debugKey: t, title: n, liveBuildVersion: r }) {
  let { data: i, isError: a } = ln(),
    o = i?.get(t),
    s = en(e, o, sn(), r);
  return (0, J.jsxs)(`div`, {
    className: Y.panel,
    "data-testid": F.downloadsList.debugPanel,
    children: [
      (0, J.jsx)(_n, {
        className: Y.panelCopy,
        getText: () => tn(n, s),
        testId: F.downloadsList.debugCopy,
      }),
      o === void 0 && !a
        ? (0, J.jsx)(`span`, { className: Y.status, children: `Loading…` })
        : (0, J.jsxs)(J.Fragment, {
            children: [
              a &&
                (0, J.jsx)(`span`, { className: Y.status, children: `Could not load debug info.` }),
              (0, J.jsx)(`dl`, {
                className: Y.rows,
                children: s.map((t) => (0, J.jsx)(hn, { row: t, appId: e }, t.label)),
              }),
            ],
          }),
    ],
  });
}
function hn({ row: e, appId: t }) {
  return (0, J.jsxs)(J.Fragment, {
    children: [
      (0, J.jsx)(`dt`, { className: Y.label, children: e.label }),
      e.kind === `manifestPath` && e.value !== `—`
        ? (0, J.jsxs)(`dd`, {
            className: `${Y.value} ${Y.pathValue}`,
            children: [
              (0, J.jsx)(gn, { path: e.value }),
              (0, J.jsx)(i, {
                content: `Open manifest folder`,
                placement: `top`,
                children: (0, J.jsx)(`button`, {
                  type: `button`,
                  className: Y.iconButton,
                  onClick: () => un(t),
                  "aria-label": `Open manifest folder`,
                  "data-testid": F.downloadsList.debugRevealManifest,
                  children: (0, J.jsx)(h, { width: 14, height: 14 }),
                }),
              }),
            ],
          })
        : (0, J.jsx)(`dd`, { className: Y.value, children: e.value }),
    ],
  });
}
function gn({ path: e }) {
  let [t, n] = (0, K.useState)(null),
    [r, i] = (0, K.useState)(0);
  (0, K.useEffect)(() => {
    if (!t) return;
    let e = new ResizeObserver(([e]) => i(e?.contentRect.width ?? 0));
    return e.observe(t), () => e.disconnect();
  }, [t]);
  let a = r > 0 ? Math.max(16, Math.floor(r / fn)) : e.length;
  return (0, J.jsx)(`span`, { ref: n, className: Y.pathText, title: e, children: nn(e, a) });
}
function _n({ getText: e, testId: t, className: n, disabled: r }) {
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
              .then(dn)
              .then((e) => o(e))
              .catch((e) => {
                P(`warn`, `Download.DebugCopyFailed`, `collecting debug info failed`, { ...L(e) });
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
function vn({ rows: e }) {
  let t = on(),
    r = sn(),
    i = e.map((e) => Kt(e.appId, e.finished ?? !1, e.completedAt)),
    a = Jt((e) => i.length > 0 && i.every((t) => e.expanded.has(t))),
    o = Jt((e) => e.setAll);
  return t
    ? (0, J.jsxs)(`span`, {
        className: Y.headerActions,
        children: [
          (0, J.jsx)(n, {
            variant: `secondary`,
            size: `sm`,
            disabled: e.length === 0,
            onClick: () => o(i, !a),
            "data-testid": F.downloadsList.debugExpandAll,
            "data-expanded": a,
            children: a ? `Collapse all` : `Expand all`,
          }),
          (0, J.jsx)(_n, {
            getText: async () => {
              let t = await cn(
                e.map((e) => ({
                  appId: e.appId,
                  finished: e.finished ?? !1,
                  completedAtMs: e.completedAt ?? null,
                })),
              );
              return e
                .map((e, n) => tn(e.title, en(e.appId, t[n], r, e.liveBuildVersion ?? null)))
                .join(`

`);
            },
            disabled: e.length === 0,
            testId: F.downloadsList.debugCopyAll,
          }),
        ],
      })
    : null;
}
function yn() {
  let [e, t] = (0, K.useState)(null);
  return (
    (0, K.useEffect)(() => {
      let e = !1,
        n = yt((n) => {
          e || t(n);
        });
      return (
        (async () => {
          try {
            let r = await vt(`listen_disk_space`, { action: `start`, onReading: n });
            e || t((e) => e ?? r);
          } catch (e) {
            P(`warn`, `Download.DiskSpaceListenFailed`, `listen_disk_space failed`, { ...L(e) });
          }
        })(),
        () => {
          (e = !0),
            vt(`listen_disk_space`, { action: `stop`, onReading: n }).catch((e) => {
              P(`warn`, `Download.DiskSpaceListenFailed`, `listen_disk_space stop failed`, {
                ...L(e),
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
  bn = /^([A-Za-z]:)\\?$/;
function xn(e, t) {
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
function Sn(e, t) {
  let n = e.mountPoint.match(bn);
  return n ? `${e.volumeName.trim() || t} (${n[1]})` : e.volumeName.trim() || e.mountPoint;
}
function Cn(e) {
  let t = e.mountPoint.match(bn)?.[1];
  if (t) return t;
  let n = e.volumeName.trim();
  return n && !n.startsWith(`/dev/`)
    ? n
    : e.mountPoint
        .replace(/[\\/]+$/, ``)
        .split(`/`)
        .pop() || e.mountPoint;
}
function wn({ disk: e }) {
  let { t: n } = W(`downloads`),
    r = U(),
    i = e.status;
  if (!i) return null;
  let a = Cn(e),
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
    "data-testid": F.downloadsList.storageDriveStatus,
    "data-state": i.state,
    children: [(0, J.jsx)(v, { width: 14, height: 14, "aria-hidden": `true` }), o],
  });
}
function Tn({ installDir: e, onChange: t, label: r, testId: i, changeTestId: a }) {
  let { t: o } = W([`common`, `downloads`]),
    s = pt(e);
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
            children: (0, J.jsx)(ie, { children: s }),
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
function En({ disk: e, variant: t }) {
  let { t: n } = W(`downloads`),
    r = U(),
    o = at(),
    s = Math.max(0, e.totalBytes - e.availableBytes),
    c = e.totalBytes > 0 ? s / e.totalBytes : 0,
    l = Math.round(c * 100),
    u = Sn(e, n(`storage.localDisk`)),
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
      (0, J.jsx)(wn, { disk: e }),
    ],
  });
}
var Dn = (0, K.memo)(On);
function On() {
  let { t: e } = W(`downloads`),
    t = yn(),
    { data: n } = N(),
    r = n?.defaultInstallDir ?? ``,
    i = dt(),
    a = Ee(),
    o = ht({ defaultInstallDir: r, toolsInstallDir: n?.toolsInstallDir }, i ?? [], a),
    s = k((e) => S(e.items)),
    c = n !== void 0 && o.length > 0 && !mt(o, r),
    l = s === `developer` ? n !== void 0 && o.length > 0 : s === `both` && c,
    u = s !== `developer` && r.length > 0,
    d = (0, K.useMemo)(() => xn(t ?? [], r), [t, r]),
    f = (0, K.useMemo)(() => (l ? xn(t ?? [], o) : null), [t, o, l]),
    p = gt(),
    m = gt(`toolsInstallDir`, o);
  if (!t || t.length === 0) return null;
  let h = u
      ? (0, J.jsx)(Tn, {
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
      ? (0, J.jsx)(Tn, {
          installDir: o,
          onChange: m,
          label: e(`storage.toolsInstallLocation`),
          testId: F.storageCard.toolsInstallLocation,
          changeTestId: F.storageCard.changeToolsInstallLocation,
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
              (0, J.jsx)(En, { disk: e, variant: t === 0 ? `lime` : `orange` }),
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
function kn() {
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
  An = 1.2,
  jn = 0.95;
function Mn(e) {
  let t = e.filter((e) => e > 0).sort((e, t) => e - t);
  if (t.length === 0) return 1;
  let n = Math.ceil(jn * e.length) - 1 - (e.length - t.length),
    r = n >= 0 ? t[n] : 0;
  return (r > 0 ? r : t[t.length - 1]) * An;
}
function Nn(e, t, n) {
  return n - Math.min(e / t, 1) * n;
}
function Pn() {
  return window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches ?? !1;
}
var Fn = 48,
  In = 102,
  Ln = 12,
  Rn = 114,
  zn = 0.6,
  Bn = [114, 112, 246],
  Vn = [254, 84, 186],
  Hn = ([e, t, n], r) => `rgba(${e}, ${t}, ${n}, ${r})`,
  Un = (0, K.memo)(function ({ series: e, color: t, ariaLabel: n, labelRef: r }) {
    let i = (0, K.useRef)(null),
      a = (0, K.useRef)(null),
      o = (0, K.useRef)(120),
      s = (0, K.useRef)(In),
      c = (0, K.useCallback)(() => {
        let n = i.current;
        if (!n) return;
        let { buffer: r, pending: a } = ce(e),
          c = window.devicePixelRatio || 1,
          l = o.current,
          u = Fn,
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
          _ = Mn([...g, a]),
          v = (120 - r.count) * d,
          y = v + r.count * d,
          b = Nn(a, _, 44);
        h.beginPath(), h.moveTo(v, 44);
        for (let e = 0; e < r.count; e++) {
          let t = v + e * d,
            n = Nn(g[e], _, 44);
          h.lineTo(t, n);
        }
        h.lineTo(y, b), h.lineTo(y, 44), h.closePath();
        let x = h.createLinearGradient(0, 0, 0, 44);
        x.addColorStop(0, Hn(t, 0.55)),
          x.addColorStop(0.75, Hn(t, 0.05)),
          x.addColorStop(1, Hn(t, 0)),
          (h.fillStyle = x),
          h.fill(),
          h.beginPath();
        let S = !1;
        for (let e = 0; e < r.count; e++) {
          let t = v + e * d,
            n = Nn(g[e], _, 44);
          S ? h.lineTo(t, n) : (h.moveTo(t, n), (S = !0));
        }
        S ? h.lineTo(y, b) : h.moveTo(y, b),
          (h.strokeStyle = Hn(t, 1)),
          (h.lineWidth = 1.5),
          h.stroke();
        let C = Math.min(s.current, l * zn) + Ln;
        if (C >= f) {
          h.clearRect(0, 0, f, u);
          return;
        }
        h.globalCompositeOperation = `destination-in`;
        let w = h.createLinearGradient(0, 0, f, 0),
          T = C / f,
          E = Math.min((C + Rn) / f, 1);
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
        let t = null,
          n = se.subscribe((e, n) => {
            if (e.tick === n.tick) return;
            c();
            let r = i.current;
            if (!r) return;
            let a = `translateX(${-o.current / 119}px)`;
            (r.style.transform = a),
              t?.cancel(),
              (t =
                typeof r.animate == `function` && !Pn()
                  ? r.animate([{ transform: `translateX(0)` }, { transform: a }], {
                      duration: 500,
                      easing: `linear`,
                    })
                  : null);
          });
        return () => {
          n(), t?.cancel();
        };
      }, [c]),
      (0, J.jsx)(`div`, {
        ref: a,
        className: Z.sparklineCanvasWrap,
        children: (0, J.jsx)(`canvas`, {
          ref: i,
          className: Z.sparklineCanvas,
          style: { height: Fn },
          "aria-label": n,
          role: `img`,
        }),
      })
    );
  }),
  Wn = (0, K.memo)(function ({
    icon: e,
    label: t,
    valueBps: n,
    series: r,
    color: i,
    ariaLabel: a,
    unit: o,
  }) {
    let s = H(),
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
          children: (0, J.jsx)(Un, { series: r, color: i, ariaLabel: a, labelRef: c }),
        }),
      ],
    });
  }),
  Gn = (0, J.jsx)(r, { name: `download`, size: `sm` }),
  Kn = (0, J.jsx)(r, { name: `external-drive`, size: `sm` });
function qn({ networkBps: e, diskWriteBps: t, status: n, standaloneVerify: r = !1 }) {
  let { t: i } = W(`downloads`),
    a = kn(),
    o = se((e) => e.frozen);
  return n === `verifying` && r
    ? (0, J.jsx)(`div`, {
        className: Z.seriesList,
        children: (0, J.jsx)(`p`, { className: Z.verifyNote, children: i(`panels.verifyingNote`) }),
      })
    : (0, J.jsxs)(`div`, {
        className: `${Z.seriesList}${o ? ` ${Z.frozen}` : ``}`,
        children: [
          (0, J.jsx)(Wn, {
            icon: Gn,
            label: i(`panels.series.download`),
            valueBps: e,
            series: `download`,
            color: Bn,
            ariaLabel: i(`aria.speedSeriesDownload`),
            unit: a,
          }),
          (0, J.jsx)(Wn, {
            icon: Kn,
            label: i(`panels.series.write`),
            valueBps: t,
            series: `write`,
            color: Vn,
            ariaLabel: i(`aria.speedSeriesWrite`),
            unit: a,
          }),
        ],
      });
}
function Jn(e, t, n, r) {
  n &&
    xe(`User.DownloadQueueReorderRequested`, {
      kind: e === `promote` ? `prioritize` : e,
      ...ke(n),
    }),
    it(r).catch((n) => {
      P(
        Oe(n) ? `warn` : `error`,
        `Download.QueueOrderSaveFailed`,
        `queue ${e} failed; display order may not match the install queue`,
        { ...L(n), operation_kind: e, operation_id: t, context: { error: Te(n) } },
      );
    });
}
var Yn = `button, a[href], input, select, textarea, label, summary, [role="button"], [role="link"], [role="menuitem"], [role="checkbox"], [role="switch"], [role="slider"], [role="tab"], [contenteditable]:not([contenteditable="false"])`;
function Xn(e, t, n) {
  let r = e.getBoundingClientRect();
  return n > r.top + r.height / 2 ? t + 1 : t;
}
var Zn = { "data-queue-card": !0 };
function Qn(e, t) {
  let n = document.elementFromPoint(e, t);
  if (n?.closest(`[data-active-drop]`)) return { kind: `active` };
  let r = n?.closest(`[data-queue-index]`);
  if (r) return { kind: `queue`, index: Xn(r, Number(r.dataset.queueIndex), t) };
  let i = n?.closest(`[data-queue-card]`);
  if (!i) return null;
  let a = 0;
  for (let e of i.querySelectorAll(`[data-queue-index]`)) {
    let n = e.getBoundingClientRect();
    t > n.top + n.height / 2 && a++;
  }
  return { kind: `queue`, index: a };
}
function $n(e, t, n) {
  let r = Qn(t, n);
  return r?.kind === `active` && e !== `queue` ? null : r;
}
function er(e, t) {
  return e?.kind === `queue` && t?.kind === `queue` ? e.index === t.index : e?.kind === t?.kind;
}
function tr() {
  let e = (e) => {
    e.preventDefault(), e.stopPropagation();
  };
  window.addEventListener(`click`, e, { capture: !0, once: !0 }),
    setTimeout(() => window.removeEventListener(`click`, e, { capture: !0 }), 0);
}
function nr(e) {
  if (e.button !== 0 || !e.isPrimary) return !1;
  let t = e.target;
  if (!(t instanceof Element) || !e.currentTarget.contains(t)) return !1;
  let n = t.closest(Yn);
  return !(n && e.currentTarget.contains(n));
}
function rr(e) {
  for (let [t, n, r, i] of e) t.addEventListener(n, r, i);
  return () => {
    for (let [t, n, r, i] of e) t.removeEventListener(n, r, i);
  };
}
function ir(e) {
  e.resizes?.disconnect(),
    delete document.documentElement.dataset.downloadDrag,
    typeof e.el.hasPointerCapture == `function` &&
      e.el.hasPointerCapture(e.pointerId) &&
      e.el.releasePointerCapture(e.pointerId);
}
function ar({ queueKeys: e, activeKey: t, appIdOf: n }) {
  let [r, i] = (0, K.useState)(null),
    [a, o] = (0, K.useState)(null),
    [s, c] = (0, K.useState)([]),
    l = (0, K.useRef)(null),
    u = (0, K.useRef)(null),
    d = (0, K.useRef)(null),
    f = (0, K.useRef)(null),
    p = (0, K.useCallback)(
      (e) => {
        if (s.length === 0) return e;
        let t = new Map(s.map((e, t) => [e, t]));
        return [...e].sort((e, n) => (t.has(e) ? t.get(e) : 1 / 0) - (t.has(n) ? t.get(n) : 1 / 0));
      },
      [s],
    ),
    m = (0, K.useCallback)(
      (e, t, r) => {
        let i = r.filter((t) => t !== e),
          a = r.indexOf(e),
          o = a !== -1 && a < t ? t - 1 : t;
        a !== Math.max(0, Math.min(o, i.length)) &&
          (i.splice(Math.max(0, Math.min(o, i.length)), 0, e),
          c(i),
          Jn(`reorder`, e, n(e), nt.reorderDownload(e, Math.max(0, Math.min(o, i.length - 1)))));
      },
      [n],
    ),
    h = (0, K.useCallback)(
      (t) => {
        c((n) => [t, ...(n.length ? n : p(e)).filter((e) => e !== t)]),
          Jn(`promote`, t, n(t), nt.prioritizeDownload(t));
      },
      [p, e, n],
    ),
    g = (0, K.useCallback)(
      (r, i, a) => {
        if (a && (r !== `queue` || e.includes(i))) {
          if (a.kind === `active`) {
            if (r !== `queue` || i === t) return;
            h(i);
          } else
            r === `active`
              ? Jn(`demote`, i, n(i), nt.deprioritizeDownload(i))
              : m(i, a.index, p(e));
        }
      },
      [e, t, n, p, m, h],
    ),
    _ = (0, K.useRef)(g);
  (0, K.useLayoutEffect)(() => {
    _.current = g;
  }, [g]);
  let v = (0, K.useCallback)(() => {
      let e = d.current,
        t = l.current;
      e && t && (e.style.transform = `translate(${t.x}px, ${t.y}px)`);
    }, []),
    y = (0, K.useCallback)(
      (e) => {
        (d.current = e), v();
      },
      [v],
    ),
    b = (0, K.useCallback)(() => {
      let e = l.current;
      if (!e?.dragging) return;
      let t = $n(e.source, e.x, e.y);
      o((e) => (er(e, t) ? e : t));
    }, []),
    x = (0, K.useCallback)((e) => {
      f.current = e;
    }, []),
    S = (0, K.useCallback)(() => f.current, []),
    C = (0, K.useCallback)(() => {
      let e = l.current;
      return e?.dragging ? { x: e.x, y: e.y } : null;
    }, []),
    w = (0, K.useCallback)(() => {
      let e = l.current?.dragging ?? !1;
      u.current?.(), (u.current = null), (l.current = null), e && (i(null), o(null));
    }, []);
  (0, K.useEffect)(() => w, [w]),
    (0, K.useLayoutEffect)(() => {
      let t = l.current;
      t?.dragging && (t.source === `queue` && !e.includes(t.key) ? w() : b());
    }, [e, w, b]);
  let T = (0, K.useCallback)(
      (e) => {
        (e.dragging = !0),
          window.getSelection()?.removeAllRanges(),
          (document.documentElement.dataset.downloadDrag = ``),
          e.el.isConnected &&
            typeof e.el.setPointerCapture == `function` &&
            e.el.setPointerCapture(e.pointerId),
          f.current && ((e.resizes = new ResizeObserver(() => b())), e.resizes.observe(f.current)),
          i(e.key);
      },
      [b],
    ),
    E = (0, K.useCallback)(
      (e, t) => {
        if (!(t.buttons & 1)) w();
        else {
          if (((e.x = t.clientX), (e.y = t.clientY), !e.dragging)) {
            if (Math.hypot(e.x - e.startX, e.y - e.startY) < 5) return;
            T(e);
          }
          v(), b();
        }
      },
      [w, T, v, b],
    ),
    D = (0, K.useCallback)(
      (e, t) => {
        let n = e.dragging ? $n(e.source, t.clientX, t.clientY) : void 0;
        w(), n !== void 0 && (tr(), _.current(e.source, e.key, n));
      },
      [w],
    ),
    O = (0, K.useCallback)(
      (e, t, n) => {
        if (!nr(e)) return;
        w();
        let r = {
          source: t,
          key: n,
          el: e.currentTarget,
          pointerId: e.pointerId,
          startX: e.clientX,
          startY: e.clientY,
          x: e.clientX,
          y: e.clientY,
          dragging: !1,
          resizes: null,
        };
        l.current = r;
        let i = (e) => (t) => {
            t.pointerId === r.pointerId && e(t);
          },
          a = rr([
            [window, `pointermove`, i((e) => E(r, e)), { passive: !0 }],
            [window, `pointerup`, i((e) => D(r, e)), {}],
            [window, `pointercancel`, i(w), {}],
            [
              window,
              `keydown`,
              (e) => {
                e.key === `Escape` &&
                  (r.dragging && (e.preventDefault(), e.stopPropagation()), w());
              },
              { capture: !0 },
            ],
            [window, `blur`, w, {}],
            [document, `visibilitychange`, w, {}],
            [document, `scroll`, b, { capture: !0, passive: !0 }],
          ]);
        u.current = () => {
          a(), ir(r);
        };
      },
      [w, E, D, b],
    ),
    k = (0, K.useCallback)(
      (n) => {
        n !== t && e.includes(n) && h(n);
      },
      [t, e, h],
    );
  return {
    draggingKey: r,
    dropIndicator: a,
    orderQueue: p,
    moveTo: (0, K.useCallback)(
      (t, r) => {
        let i = p(e);
        if (!i.includes(t)) return;
        let a = i.filter((e) => e !== t),
          o = Math.max(0, Math.min(r, a.length));
        o !== i.indexOf(t) &&
          (a.splice(o, 0, t), c(a), Jn(`reorder`, t, n(t), nt.reorderDownload(t, o)));
      },
      [p, e, n],
    ),
    promoteToTop: k,
    previewRef: y,
    layoutRef: x,
    layoutElement: S,
    dragPoint: C,
    queueCardProps: Zn,
    queueRowProps: (0, K.useCallback)(
      (e, t) => ({ "data-queue-index": e, onPointerDown: (e) => O(e, `queue`, t) }),
      [O],
    ),
    activeCardProps: (0, K.useMemo)(
      () => ({
        "data-active-drop": !0,
        onPointerDown: (e) => {
          t && O(e, `active`, t);
        },
      }),
      [t, O],
    ),
  };
}
function or(e, t, n) {
  let r = e - t;
  if (r < 60) return -Math.ceil(16 * (1 - Math.max(0, r) / 60));
  let i = n - e;
  return i < 60 ? Math.ceil(16 * (1 - Math.max(0, i) / 60)) : 0;
}
function sr({ scrollRef: e, stickyTopRef: t, active: n, dragPoint: r, column: i }) {
  (0, K.useEffect)(() => {
    let a = e.current;
    if (!n || !a) return;
    let o = 0,
      s = 0,
      c = () => {
        let e = a.scrollTop;
        (a.scrollTop = e + o), (s = a.scrollTop === e ? 0 : requestAnimationFrame(c));
      },
      l = (e, n) => {
        let r = a.getBoundingClientRect(),
          l = i?.()?.getBoundingClientRect() ?? r,
          u = e < l.left || e >= l.right,
          d = t?.current?.getBoundingClientRect().bottom ?? r.top;
        (o = u ? 0 : or(n, d, r.bottom)),
          o === 0 ? (cancelAnimationFrame(s), (s = 0)) : s === 0 && (s = requestAnimationFrame(c));
      },
      u = (e) => l(e.clientX, e.clientY),
      d = r?.();
    return (
      d && l(d.x, d.y),
      window.addEventListener(`pointermove`, u, { passive: !0 }),
      () => {
        cancelAnimationFrame(s), window.removeEventListener(`pointermove`, u);
      }
    );
  }, [e, t, n, r, i]);
}
var cr = I(),
  Q = {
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
    dragPreview: `IuE5j9XN`,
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
function lr(e, t, n) {
  return e.verb === null ? t : n(`operation.verb.${e.verb}`, { title: t });
}
function ur(e, t, n) {
  let r = e.installBytes === null ? null : t(e.installBytes);
  return r !== null && e.percent !== null
    ? n(`operation.sizeAndPercent`, { size: r, percent: e.percent })
    : r === null
      ? e.percent === null
        ? null
        : n(`status.percent`, { percent: e.percent })
      : r;
}
function dr({ download: e, title: t, resolveTitle: n }) {
  let { t: r } = W(`downloads`),
    i = st(),
    [o, s] = (0, K.useState)(!1),
    c = (0, K.useId)(),
    l = $e(e);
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
            "data-testid": F.downloadsList.actionsToggle,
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
              "data-testid": F.downloadsList.actionsList,
              children: l.map((e) => {
                let t = n(e.appId),
                  o = lr(e, t, r),
                  s = ur(e, i, r);
                return (0, J.jsxs)(
                  `li`,
                  {
                    className: $.action,
                    "data-testid": F.downloadsList.actionRow,
                    "data-role": e.role,
                    "data-verb": e.verb ?? void 0,
                    children: [
                      (0, J.jsx)(`span`, { className: $.name, children: o }),
                      s !== null &&
                        (0, J.jsx)(`span`, {
                          className: $.detail,
                          "data-testid": F.downloadsList.actionDetail,
                          children: s,
                        }),
                      e.percent !== null &&
                        (0, J.jsx)(a, {
                          className: $.bar,
                          size: `sm`,
                          value: e.percent,
                          "aria-label": r(`aria.actionProgress`, { title: t, percent: e.percent }),
                          "data-testid": F.downloadsList.actionProgress,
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
var fr = { kebabButton: `mBzHZPz1` },
  pr = `view-in-library`,
  mr = `manage`,
  hr = `uninstall`,
  gr = `download-now`,
  _r = `move-to-top`,
  vr = `move-up`,
  yr = `move-down`;
function br({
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
  let { t: p } = W([`downloads`, `games`]),
    m = (0, K.useRef)(null),
    h = (0, K.useId)(),
    [g, _] = (0, K.useState)(!1),
    [v, y] = (0, K.useState)(null),
    [b, x] = (0, K.useState)([]),
    S = (0, K.useCallback)(() => {
      let e = [];
      return (
        d &&
          (d.canDownloadNow && e.push({ label: p(`rowActions.downloadNow`), action: gr }),
          e.push(
            { label: p(`rowActions.moveToTop`), action: _r, disabled: !d.canMoveToTop },
            { label: p(`rowActions.moveUp`), action: vr, disabled: !d.canMoveUp },
            { label: p(`rowActions.moveDown`), action: yr, disabled: !d.canMoveDown },
            { label: ``, action: `__sep_move__`, separator: !0 },
          )),
        e.push({
          label: p(r === `develop` ? `rowActions.viewInDevelop` : `rowActions.viewInLibrary`),
          action: pr,
        }),
        t && a && e.push({ label: p(`games:actions.manage`), action: mr }),
        c &&
          s &&
          e.push(
            { label: ``, action: `__sep_uninstall__`, separator: !0 },
            { label: p(`games:actions.uninstall`), action: hr, danger: !0, disabled: l },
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
          case pr:
            n();
            break;
          case mr:
            a?.();
            break;
          case hr:
            s?.();
            break;
          case gr:
            d?.onDownloadNow();
            break;
          case _r:
            d?.onMoveToTop();
            break;
          case vr:
            d?.onMoveUp();
            break;
          case yr:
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
          className: fr.kebabButton,
          "aria-label": p(`rowActions.moreActions`, { title: e }),
          "aria-haspopup": `menu`,
          "aria-expanded": g,
          "aria-controls": g ? h : void 0,
          onClick: w,
          disabled: u,
          "data-testid": F.downloadsList.rowKebab,
          children: (0, J.jsx)(o, { width: 20, height: 20 }),
        }),
      }),
      g &&
        v &&
        (0, J.jsx)(j, { id: h, items: b, position: v, align: `end`, onAction: T, onClose: E }),
    ],
  });
}
var xr = new Set();
function Sr(e) {
  let t = (0, K.useRef)({ key: ``, entering: !1 });
  t.current.key !== e && (t.current = { key: e, entering: e !== `` && !xr.has(e) });
  let n = t.current.entering;
  return (
    (0, K.useEffect)(() => {
      e && n && xr.add(e);
    }, [e, n]),
    n
  );
}
var Cr = `wisp`,
  wr = new Set([`downloading`, `repairing`]),
  Tr = new Set([
    `preparing`,
    `downloading`,
    `installing`,
    `verifying`,
    `repairing`,
    `paused`,
    `waitingForNetwork`,
    `uninstalling`,
  ]);
function Er({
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
function Dr(e, t, n) {
  return { canMoveUp: e > 0, canMoveToTop: e > 0, canMoveDown: e < t - 1, canDownloadNow: n };
}
function Or({ value: e, total: t }) {
  return `${e} / ${t}`;
}
function kr({ download: e }) {
  let { t } = W(`downloads`),
    n = ot(),
    i = st(),
    a = (e, t) => Or(n(e, t)),
    o = wt(e) ? t(`meta.sizeUnknown`) : a(e.bytesDownloaded, e.totalDownloadBytes),
    s = e.totalInstallBytes > 0 ? a(e.bytesInstalled, e.totalInstallBytes) : i(e.bytesInstalled),
    c = St(e),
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
                "data-testid": F.downloadsList.metaDownloaded,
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
function Ar({ title: e, hint: t }) {
  return t
    ? (0, J.jsx)(i, {
        content: t,
        className: Q.rowTitleTooltip,
        children: (0, J.jsx)(`span`, { className: Q.rowTitle, "aria-description": t, children: e }),
      })
    : (0, J.jsx)(`span`, { className: Q.rowTitle, children: e });
}
function jr({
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
  let { t: d, i18n: f } = W([`common`, `downloads`]),
    p = st(),
    { pauseDownload: h, resumeDownload: _, cancelDownload: v } = ze(),
    y = e.status === `paused`,
    b = e.status === `waitingForNetwork`,
    x = y || b,
    S = e.operation?.driveNotResponding === !0,
    C = e.operation?.retryingChunk === !0,
    w = x || S || C,
    T = e.status === `verifying`,
    E = xt(e),
    D = T && E.kind === `emptyTransfer`,
    O = T && !D,
    k = E.kind === `unknownTotal`,
    ee = e.status === `repairing`,
    te = e.status === `preparing`,
    re = e.status === `finalizing`,
    ie = e.status === `installing`,
    ae = ie && !((e.totalAssembleBytes ?? 0) > 0),
    j = e.status === `uninstalling`,
    oe = i === `fabUe` || i === `fabBlob`,
    se = E.kind === `fileCount` && E.counted,
    ce = E.kind === `fileCount` ? E.percent : 0,
    le = j && e.totalInstallBytes > 0,
    ue = A(y && e.pauseDraining === !0),
    M = e.status === `queued`,
    de = M || e.status === `waitingForExit` || e.status === `waitingForDiskSpace` || b,
    fe = e.bytesVerified != null && e.totalDownloadBytes <= 0,
    pe = j
      ? `downloads:status.uninstalling`
      : te
        ? `downloads:status.preparing`
        : T
          ? `downloads:status.verifying`
          : ee
            ? `downloads:status.repairing`
            : re
              ? `downloads:status.finalizing`
              : ie
                ? `downloads:status.installingFiles`
                : y
                  ? ue
                    ? `downloads:status.pausing`
                    : `downloads:status.paused`
                  : de
                    ? Mr(e.status, fe)
                    : `downloads:status.downloading`,
    N = S ? `downloads:status.driveNotResponding` : C ? `downloads:status.retryingChunk` : pe,
    me = d(N),
    he = Tt(e),
    ge = he.fraction ?? 0,
    _e = `${R(e.appId)}:${u}:${k ? `unknown` : `known`}:${he.phase}`,
    { barRef: ve, ariaPercentage: ye } = ne(ge, e.status === `completed` || re, w, _e),
    [be, I] = (0, K.useState)(!1),
    xe = (0, K.useRef)(u);
  (0, K.useLayoutEffect)(() => {
    xe.current !== u && ((xe.current = u), I(!0));
  }, [u]),
    (0, K.useEffect)(() => {
      if (!be) return;
      let e = requestAnimationFrame(() => I(!1));
      return () => cancelAnimationFrame(e);
    }, [be]);
  let Se =
      wr.has(e.status) && !y && !S && !C && !k
        ? ct(e.etaSeconds, f.language, {
            calculating: d(`downloads:eta.calculating`),
            complete: d(`downloads:eta.complete`),
          })
        : null,
    Ce = T && he.percent !== null,
    we = Ce ? (he.percent ?? 0) : 0,
    Ee = he.percent,
    De = te ? Ee === null : k || ae || T,
    Oe = Tr.has(e.status) ? Ee : null,
    ke = () => {
      T
        ? vt(`cancel_verify`, { appId: e.appId }).catch((t) => {
            P(`warn`, `Download.VerifyCancelFailed`, `cancel_verify failed`, {
              ...L(t),
              app_id: R(e.appId),
              context: { error: Te(t) },
            });
          })
        : v(e.appId, e.operation?.operationId, `downloads_page`);
    },
    z = (!T || O) && !j,
    B = !j && (x || M || D || O),
    Ae = O,
    je = re || Ae,
    Me = d(y ? `downloads:aria.resumeDownload` : `downloads:aria.pauseDownload`, { title: t }),
    Ne = d(T ? `downloads:aria.cancelVerifyFor` : `downloads:aria.cancelDownloadFor`, { title: t });
  return (0, J.jsxs)(`section`, {
    className: `${Q.activeRow}${w ? ` ${Q.activeRowPaused}` : ``}${j ? ` ${Q.activeRowUninstalling}` : ``}`,
    "data-testid": F.downloadsList.item,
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
                  (0, J.jsx)(Ar, { title: t, hint: n }),
                  (0, J.jsxs)(`div`, {
                    className: Q.activeProgressGroup,
                    children: [
                      (0, J.jsx)(`div`, {
                        className: `${Q.progressBar}${w ? ` ${Q.paused}` : ``}`,
                        "data-testid": F.downloadsList.progressBar,
                        children: j
                          ? (0, J.jsx)(a, {
                              indeterminate: !se,
                              value: ce,
                              instant: be,
                              "aria-label": d(`downloads:aria.uninstallProgress`, { title: t }),
                            })
                          : Ce
                            ? (0, J.jsx)(
                                a,
                                {
                                  value: we,
                                  instant: be,
                                  "aria-label": d(`downloads:aria.statusProgress`, {
                                    status: me,
                                    percent: we,
                                  }),
                                },
                                `verify`,
                              )
                            : De
                              ? (0, J.jsx)(a, {
                                  indeterminate: !0,
                                  paused: w,
                                  "aria-label": te
                                    ? d(`downloads:aria.preparingFor`, { title: t })
                                    : d(
                                        k
                                          ? `downloads:aria.statusProgressUnknown`
                                          : `downloads:aria.statusProgressIndeterminate`,
                                        { status: me, title: t },
                                      ),
                                })
                              : (0, J.jsx)(a, {
                                  value: ye,
                                  barRef: ve,
                                  "aria-valuenow": Ee ?? 0,
                                  "aria-label": d(`downloads:aria.statusProgress`, {
                                    status: me,
                                    percent: Ee ?? 0,
                                  }),
                                }),
                      }),
                      (0, J.jsxs)(`div`, {
                        className: Q.rowStatus,
                        children: [
                          (0, J.jsx)(`span`, {
                            "data-testid": F.downloadsList.status,
                            "data-state": N.replace(`downloads:`, ``),
                            children: me,
                          }),
                          Oe !== null &&
                            (0, J.jsx)(`span`, {
                              "data-testid": F.downloadsList.percent,
                              children: d(`downloads:status.percent`, { percent: Oe }),
                            }),
                          le &&
                            (0, J.jsx)(`span`, {
                              "data-testid": F.downloadsList.uninstallBytes,
                              children: d(`downloads:status.reclaimed`, {
                                reclaimed: p(e.bytesInstalled),
                                total: p(e.totalInstallBytes),
                              }),
                            }),
                          Se &&
                            (0, J.jsx)(`span`, {
                              "data-testid": F.downloadsList.progressText,
                              children: Se,
                            }),
                        ],
                      }),
                      S &&
                        (0, J.jsx)(`div`, {
                          className: Q.rowStatusDetail,
                          "data-testid": F.downloadsList.statusDetail,
                          children: d(`downloads:status.driveNotRespondingDetail`),
                        }),
                    ],
                  }),
                ],
              }),
              (0, J.jsxs)(`div`, {
                className: Q.rowControls,
                children: [
                  z &&
                    (0, J.jsx)(Er, {
                      variant: `solid`,
                      label: Me,
                      tooltip: d(y ? `downloads:tooltip.resume` : `downloads:tooltip.pause`),
                      disabled: je,
                      onClick: () => {
                        y
                          ? _(e.appId, e.operation?.operationId)
                          : h(e.appId, e.operation?.operationId);
                      },
                      testId: F.downloadsList.pauseButton,
                      children: y
                        ? (0, J.jsx)(m, { width: 20, height: 20 })
                        : (0, J.jsx)(c, { width: 16, height: 16 }),
                    }),
                  !j &&
                    (0, J.jsx)(Er, {
                      variant: `solid`,
                      label: Ne,
                      tooltip: d(T ? `downloads:tooltip.cancelVerify` : `downloads:tooltip.cancel`),
                      disabled: !B,
                      disabledReason: d(`downloads:tooltip.cancelNeedsPause`),
                      onClick: ke,
                      testId: F.downloadsList.cancelButton,
                      children: (0, J.jsx)(g, { width: 16, height: 16 }),
                    }),
                  !oe &&
                    (0, J.jsx)(br, {
                      title: t,
                      showManage: !1,
                      disabled: Ae,
                      onViewInLibrary: () => o(V(e)),
                      viewDestination: tt(V(e)) ? `develop` : `library`,
                      onManage: () => s(V(e)),
                    }),
                ],
              }),
            ],
          }),
          !j &&
            (0, J.jsxs)(J.Fragment, {
              children: [
                !te &&
                  (0, J.jsxs)(J.Fragment, {
                    children: [
                      (0, J.jsx)(`hr`, { className: Q.activeDivider }),
                      (0, J.jsx)(kr, { download: e }),
                    ],
                  }),
                (0, J.jsx)(dr, { download: e, title: t, resolveTitle: l }),
              ],
            }),
          (0, J.jsx)(pn, { appId: e.appId, title: t, liveBuildVersion: e.buildVersion ?? null }),
        ],
      }),
    ],
  });
}
function Mr(e, t) {
  return Pe(e, { isVerify: t });
}
var Nr = (0, K.memo)(function ({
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
  let { t: S } = W([`common`, `downloads`]),
    C = st(),
    { cancelDownload: w, pauseDownload: T } = ze(),
    E = e.status === `waitingForExit`,
    D = (0, K.useRef)(null),
    O = (0, K.useCallback)(() => {
      xe(`User.DownloadQueueReorderRequested`, { kind: `prioritize`, ...ke(e.appId) }),
        vt(`prioritize_download`, { operationId: G(e) }).catch((t) => {
          P(`warn`, `Download.PrioritizeFailed`, `prioritize_download failed`, {
            ...L(t),
            app_id: R(e.appId),
            context: { error: Te(t) },
          });
        });
    }, [e]),
    k = e.bytesVerified != null && e.totalDownloadBytes <= 0,
    ee = S(k ? `downloads:aria.startVerify` : `downloads:aria.downloadNowFor`, { title: t }),
    te = S(`downloads:aria.cancelDownloadFor`, { title: t }),
    A =
      E && v
        ? S(`downloads:status.waitingForGameExit`, { game: v })
        : S(y ? `downloads:status.waitingForDiskSpace` : Mr(e.status, k)),
    ne =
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
            "data-testid": F.downloadsList.queueThumbnailEmpty,
          }),
      (0, J.jsxs)(`div`, {
        className: Q.rowMain,
        children: [
          (0, J.jsx)(Ar, { title: t, hint: r }),
          (0, J.jsxs)(`div`, {
            className: `${Q.rowStatus} ${Q.rowStatusSplit}${y ? ` ${Q.rowStatusDisk}` : ``}`,
            children: [
              (0, J.jsx)(`span`, {
                "data-testid": `downloads-queue-item-status`,
                className: y ? Q.rowStatusWarning : void 0,
                children: A,
              }),
              ne &&
                (0, J.jsx)(`span`, {
                  "data-testid": `downloads-queue-item-status-detail`,
                  children: ne,
                }),
            ],
          }),
          (0, J.jsx)(dr, { download: e, title: t, resolveTitle: x }),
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
                "data-testid": F.downloadsList.pauseWaiting,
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
          (0, J.jsx)(Er, {
            label: te,
            tooltip: S(`downloads:tooltip.cancel`),
            onClick: () => void w(e.appId, e.operation?.operationId, `queue_remove`),
            children: (0, J.jsx)(g, { width: 16, height: 16 }),
          }),
          (0, J.jsx)(br, {
            title: t,
            showManage: a,
            onViewInLibrary: () => m(V(e)),
            viewDestination: tt(V(e)) ? `develop` : `library`,
            onManage: () => h(V(e)),
            queueMove: {
              canMoveUp: s,
              canMoveToTop: c,
              canMoveDown: l,
              canDownloadNow: u,
              onMoveToTop: () => d(G(e), 0),
              onMoveUp: () => d(G(e), o - 1),
              onMoveDown: () => d(G(e), o + 1),
              onDownloadNow: () => f(G(e)),
            },
            contextMenuRef: D,
          }),
        ],
      }),
    ],
  });
});
function Pr({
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
  let { t: _, i18n: v } = W([`common`, `downloads`, `fab`]),
    y = Mt(e ? R(e) : ``),
    b = e != null && y === `canInstall`,
    x = y === `canLaunch` && o,
    S = y !== `unknown`,
    C = B((t) => e != null && t.runningGames.has(R(e))) || y === `running`,
    w = S && !b && f && !je(),
    T = a == null ? null : le(a, void 0, v.language, _(`downloads:relativeTime.justNow`));
  return (0, J.jsxs)(`div`, {
    className: Q.row,
    "data-testid": `downloads-completed-item`,
    "data-app-id": e?.appName,
    children: [
      i && (0, J.jsx)(`img`, { src: i, alt: t, className: Q.thumbnailSmall }),
      (0, J.jsxs)(`div`, {
        className: Q.rowMain,
        children: [
          (0, J.jsx)(Ar, { title: t, hint: r }),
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
            (0, J.jsx)(br, {
              title: t,
              showManage: S && !b,
              onViewInLibrary: l,
              viewDestination: tt(e) ? `develop` : `library`,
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
function Fr({
  items: e,
  libraryItems: t,
  catalog: n,
  onLaunch: r,
  onInstall: i,
  onViewInLibrary: a,
  onOpenManage: o,
  onUninstall: s,
}) {
  let { t: c } = W(`downloads`),
    { data: l } = Ct(),
    u = ft(),
    d = lt(e.some((e) => e.key.startsWith(`ue:`))),
    f = ue(t);
  return (0, J.jsx)(J.Fragment, {
    children: e.map((e, p) => {
      let m = e.source === `fabUe` || e.source === `fabBlob`,
        h = m ? void 0 : f.get(e.key),
        g = h ? n[h.appId.itemId] : void 0,
        _ = e.key.startsWith(`ue:`) ? (e.key.split(`:`).pop() ?? null) : null,
        v = e.key.split(`:`)[0] ?? ``,
        y = ge(v) ? he(v) : null,
        b = h
          ? we(h, g)
          : (e.titleCache ??
            (_ ? (d(_, `installed`) ?? ut(_)) : null) ??
            y ??
            e.key.split(`:`).pop() ??
            e.key),
        x = h
          ? Ce(g)
          : (e.imageUrlCache ?? (_ ? u(_, `installed`) : null) ?? (ge(v) ? de() : null)),
        S = !m && Qe(b) ? Fe(e.key) : null,
        C = S ? et(S, { libraryItems: t, catalog: n, installedGames: l }) : null,
        T = (C && Ve(C, c)) ?? b,
        E = C && Ge(C, c),
        D = x ?? C?.imageUrl ?? null,
        O = m || h ? null : Le(e.key),
        k = h?.appId ?? O,
        ee = !g || !Se(g) || De(g),
        te = g != null && !Se(g),
        A =
          e.source === `fabUe` && e.listingUid ? () => w.getState().openModal(e.listingUid) : null,
        ne =
          m && e.listingUid
            ? () => {
                vt(`fab_egl_reveal_listing_by_uid`, { uid: e.listingUid }).catch(() => {});
              }
            : null,
        re = Fe(e.key);
      return (0, J.jsxs)(
        `div`,
        {
          children: [
            p > 0 && (0, J.jsx)(`hr`, { className: Q.rowDivider }),
            (0, J.jsx)(Pr, {
              appId: k,
              title: T,
              titleHint: E,
              imageUrl: D,
              completedAt: e.completedAt,
              launchAllowed: ee,
              onLaunch: k ? () => void r(k, T) : null,
              onInstall: k && !O ? () => i(k) : null,
              onViewInLibrary: k ? () => a(k) : null,
              onOpenManage: k && !O ? () => o(k) : null,
              onUninstall: k && !O ? () => s(k) : null,
              uninstallKindAllowed: te,
              onAddToProject: A,
              onReveal: ne,
            }),
            re &&
              (0, J.jsx)(pn, {
                appId: re,
                title: T,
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
var Ir = (0, K.memo)(Rr),
  Lr = (0, K.memo)(zr);
function Rr({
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
  let { t: l } = W([`common`, `downloads`]);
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
        children: (0, J.jsx)(Fr, {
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
function zr({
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
  let { t: l } = W([`common`, `downloads`]),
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
          children: (0, J.jsx)(Fr, {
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
function Br() {
  let { t: e } = W([`common`, `downloads`]);
  return (0, J.jsx)(`div`, {
    className: Q.emptyState,
    "data-testid": F.downloadsList.emptyState,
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
var Vr = 1428;
function Hr(e) {
  let [t, n] = (0, K.useState)(!1);
  return (
    (0, K.useLayoutEffect)(() => {
      let t = e.current;
      if (!t) return;
      let r = (e) =>
        n((t) => {
          let n = e <= Vr;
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
async function Ur() {
  try {
    let { Window: e } = await be(
        async () => {
          let { Window: e } = await import(`./window.js`).then((e) => e.r);
          return { Window: e };
        },
        __vite__mapDeps([0, 1, 2, 3, 4]),
      ),
      t = await e.getByLabel(`main`);
    if (!t) {
      P(
        `warn`,
        `Download.Window.MainWindowUnresolved`,
        `main window handle did not resolve — not brought forward`,
      );
      return;
    }
    await t.unminimize(), await t.show(), await t.setFocus();
  } catch (e) {
    P(`warn`, `Download.Window.MainWindowRaiseFailed`, `could not bring the main window forward`, {
      ...L(e),
      context: { error: e instanceof Error ? e.message : String(e) },
    });
  }
}
function Wr({ visibilityToken: e = 0 } = {}) {
  let { t } = W([`common`, `downloads`]),
    { t: n } = W(`downloads`),
    r = Nt(),
    i = Pt(),
    a = At((e) => e.clearCompleted),
    o = Ie((e) => e.archive),
    s = Ie((e) => e.clearHistory),
    c = (0, K.useCallback)(() => {
      s(), Re({ kind: `history-cleared` });
    }, [s]),
    u = Ie((e) => e.history),
    { launchGame: d } = Et(),
    p = je(),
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
    } = Ot(),
    E = (0, K.useMemo)(() => {
      let e = new Set(g);
      return h.filter((t) => !e.has(R(t.appId)));
    }, [h, g]),
    { data: D } = Dt(),
    O = ue(D),
    { data: k } = Ct(),
    A = me((e) => e.catalog),
    ne = lt(E.some((e) => e.appId.namespaceId === `ue`)),
    { openManage: re, requestUninstall: ie, manageDialog: j } = pe(),
    { game: oe, open: se, close: ce } = fe(),
    le = (0, K.useCallback)((e) => O.get(R(e)), [O]),
    M = (0, K.useCallback)(
      (e) => {
        let t = R(e);
        if (tt(e)) {
          if (p) {
            (async () => {
              await Ur();
              try {
                await Je(t);
              } catch (e) {
                P(
                  `warn`,
                  `Download.Window.OpenDevelopRequestFailed`,
                  `open-develop request failed`,
                  { context: { target: t, error: e instanceof Error ? e.message : String(e) } },
                );
              }
            })();
            return;
          }
          Me(e).then((e) => r(e));
          return;
        }
        if (p) {
          (async () => {
            await Ur();
            try {
              await Ue(t);
            } catch (e) {
              P(`warn`, `Download.Window.OpenLibraryRequestFailed`, `open-library request failed`, {
                ...L(e),
                context: { target: t, error: e instanceof Error ? e.message : String(e) },
              });
            }
          })();
          return;
        }
        let n = qe(t, D, A);
        r(Ne(n, { trigger: `downloads` }));
      },
      [r, D, A, p],
    ),
    N = (0, K.useCallback)(
      (e) => {
        let t = le(e);
        t && re(t);
      },
      [le, re],
    ),
    _e = (0, K.useCallback)(
      (e) => {
        let t = le(e);
        t
          ? ie(t)
          : P(
              `debug`,
              `Download.UninstallItemUnresolved`,
              `row Uninstall chosen, no library item`,
              { app_id: R(e) },
            );
      },
      [le, ie],
    ),
    ve = (0, K.useCallback)(
      (e) => {
        let t = le(e);
        t && se(t);
      },
      [le, se],
    ),
    ye = JSON.stringify(h.flatMap((e) => (e.buildVersion ? [[R(e.appId), e.buildVersion]] : []))),
    be = (0, K.useMemo)(() => new Map(JSON.parse(ye)), [ye]),
    I = (0, K.useCallback)(
      (e) => {
        let t = (e) => ({ title: e, titleHint: null }),
          r = R(e),
          i = S[r];
        if (i?.title) return t(i.title);
        let a = O.get(r);
        if (!a) {
          if (e.namespaceId === `ue`) return t(ne(e.appName) ?? ut(e.appName));
          if (ge(e.namespaceId)) return t(he(e.namespaceId) ?? e.appName);
        }
        let o = a ? we(a, A[a.appId.itemId]) : e.appName;
        if (!Qe(o)) return t(o);
        let s = et(e, { libraryItems: D, catalog: A, installedGames: k, liveVersion: be.get(r) });
        return s ? { title: Ve(s, n) ?? o, titleHint: Ge(s, n) } : t(o);
      },
      [D, O, A, S, k, be, n, ne],
    ),
    xe = Ke((e) => e.byApp),
    Se = ft(),
    Te = (0, K.useCallback)(
      (e) => {
        let t = R(e),
          n = xe[t]?.localUrl;
        if (n) return n;
        let r = S[t];
        if (r?.imageUrl) return r.imageUrl;
        let i = O.get(t);
        if (!i) {
          if (e.namespaceId === `ue`) return Se(e.appName);
          if (ge(e.namespaceId)) return de();
        }
        let a = i ? Ce(A[i.appId.itemId]) : null;
        if (a) return a;
        let o = r?.title || (i ? we(i, A[i.appId.itemId]) : e.appName);
        return Qe(o)
          ? (et(e, { libraryItems: D, catalog: A, installedGames: k })?.imageUrl ?? null)
          : null;
      },
      [xe, D, O, A, S, k, Se],
    ),
    Ee = E.filter((e) => e.status === `uninstalling`),
    De = E.filter((e) => e.status !== `uninstalling`),
    Oe = (0, K.useMemo)(() => ({ activeDownloads: h, queueTopology: x }), [h, x]),
    ke = jt(Oe),
    z = (0, K.useMemo)(() => new Map(De.map((e) => [G(e), e])), [De]),
    B = ke ? (z.get(ke) ?? null) : null,
    Ae = B ? B.status === `paused` : null,
    Pe = (0, K.useMemo)(() => (Ae === null ? null : { paused: Ae }), [Ae]),
    Le = (0, K.useMemo)(
      () =>
        kt(Oe)
          .map((e) => z.get(e.key))
          .filter((e) => e !== void 0),
      [Oe, z],
    ),
    V = JSON.stringify(Le.map(G)),
    ze = (0, K.useMemo)(() => JSON.parse(V), [V]),
    $e = (0, K.useMemo)(
      () => new Set(x.queued.filter((e) => e.heldForDiskSpace).map((e) => e.key)),
      [x],
    ),
    nt = (0, K.useMemo)(
      () =>
        new Map(
          [...x.queued, ...x.awaitingResume].flatMap((e) =>
            e.diskWait ? [[e.key, e.diskWait]] : [],
          ),
        ),
      [x],
    ),
    rt = B ? G(B) : null,
    it = (0, K.useRef)(z);
  (0, K.useLayoutEffect)(() => {
    it.current = z;
  }, [z]);
  let H = ar({
      queueKeys: ze,
      activeKey: rt,
      appIdOf: (0, K.useCallback)((e) => it.current.get(e)?.appId ?? null, []),
    }),
    at = H.draggingKey ? z.get(H.draggingKey)?.appId : void 0,
    ot = at ? I(at).title : null,
    U = (0, K.useMemo)(() => {
      let e = new Map(Le.map((e) => [G(e), e]));
      return H.orderQueue(ze)
        .map((t) => e.get(t))
        .filter((e) => e != null);
    }, [H, ze, Le]),
    st = (0, K.useCallback)((e) => I(e).title, [I]),
    ct = Sr(B ? R(B.appId) : ``),
    dt = Ft(),
    pt = ct && dt,
    mt = B ? R(B.appId) : null,
    ht = mt ? xe[mt] : void 0,
    gt = B ? Te(B.appId) : null,
    vt = ht?.localUrl ?? gt,
    yt = te(ht ? null : vt),
    xt = ht && ht.palette.length > 0 ? ht.palette : yt;
  (0, K.useEffect)(() => {
    for (let e of E) Ye(e.appId, A[e.appId.itemId]);
  }, [E, A]);
  let [St, wt] = ee(xt),
    Tt = { "--art-c1": St, "--art-c2": wt },
    Mt = (0, K.useMemo)(() => [...g].reverse(), [g]),
    q = (0, K.useMemo)(
      () =>
        Mt.map((e) => {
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
      [Mt, v, w],
    ),
    It = (0, K.useMemo)(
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
    Lt = (0, K.useCallback)(() => {
      let e = Mt.map((e) => {
        let t = w[e],
          n = O.get(e),
          r = n ? A[n.appId.itemId] : void 0;
        return {
          key: e,
          completedAt: v[e] ?? Date.now(),
          titleCache: t?.title ?? (n ? we(n, r) : void 0),
          imageUrlCache: t?.imageUrl ?? (n ? Ce(r) : void 0),
          source: t?.source,
          listingUid: t?.listingUid,
        };
      });
      o(e), a(), Re({ kind: `archived`, entries: e });
    }, [Mt, v, w, O, A, o, a]),
    Rt = B != null || U.length > 0 || Ee.length > 0;
  (0, K.useEffect)(() => {
    bt(`downloads`), _t(`downloads`);
  }, []);
  let zt = (0, K.useCallback)(() => {
      p
        ? (async () => {
            await Ze(), await Be();
          })()
        : Xe().then((e) => {
            e && m();
          });
    }, [p, m]),
    Bt = (0, K.useCallback)(() => {
      p
        ? (async () => {
            await Ur();
            try {
              await We();
            } catch (e) {
              P(
                `warn`,
                `Download.Window.OpenSettingsRequestFailed`,
                `open-settings request failed`,
                { ...L(e), context: { error: e instanceof Error ? e.message : String(e) } },
              );
            }
          })()
        : C({ pane: `downloads` });
    }, [p]),
    Vt = on()
      ? JSON.stringify([
          ...[...Ee, ...(B ? [B] : []), ...U].map((e) => ({
            appId: e.appId,
            title: I(e.appId).title,
            liveBuildVersion: e.buildVersion ?? null,
          })),
          ...[...q, ...It].flatMap((e) => {
            let t = Fe(e.key);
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
    Ht = (0, K.useMemo)(() => JSON.parse(Vt), [Vt]),
    Ut = (0, K.useRef)(null),
    Wt = (0, K.useMemo)(
      () =>
        (0, J.jsx)(b, {
          ref: Ut,
          title: t(`downloads:pageTitle`),
          className: Q.stickyPageHeader,
          rightSlot: (0, J.jsxs)(`div`, {
            className: Q.headerActions,
            children: [
              (0, J.jsx)(vn, { rows: Ht }),
              (0, J.jsx)(`button`, {
                type: `button`,
                className: Q.headerActionButton,
                onClick: Bt,
                "aria-label": t(`downloads:header.settingsAria`),
                title: t(`downloads:header.settingsAria`),
                "data-testid": F.downloadsList.headerSettings,
                children: (0, J.jsx)(f, { width: 24, height: 24 }),
              }),
              (0, J.jsx)(`button`, {
                type: `button`,
                className: Q.headerActionButton,
                onClick: zt,
                "aria-label": t(
                  p ? `downloads:header.collapseAria` : `downloads:header.detachAria`,
                ),
                title: t(p ? `downloads:header.collapseAria` : `downloads:header.detachAria`),
                "data-testid": p ? F.downloadsList.headerCollapse : F.downloadsList.headerDetach,
                children: p
                  ? (0, J.jsx)(_, { width: 24, height: 24 })
                  : (0, J.jsx)(l, { width: 24, height: 24 }),
              }),
            ],
          }),
        }),
      [t, Bt, zt, p, Ht],
    ),
    Y = (0, K.useRef)(null),
    Kt = Hr(Y);
  sr({
    scrollRef: Y,
    stickyTopRef: Ut,
    active: H.draggingKey !== null,
    dragPoint: H.dragPoint,
    column: H.layoutElement,
  });
  let qt = (0, J.jsxs)(`div`, {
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
        children: (0, J.jsx)(qn, {
          networkBps: B ? ae(B) : 0,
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
      (0, J.jsx)(Dn, {}),
    ],
  });
  return (0, J.jsxs)(`div`, {
    className: Q.downloadsPage,
    "data-component": `DownloadsPage`,
    "data-testid": F.pages.downloads,
    children: [
      ot !== null &&
        (0, cr.createPortal)(
          (0, J.jsx)(`div`, {
            ref: H.previewRef,
            className: Q.dragPreview,
            "data-testid": F.downloadsList.dragPreview,
            "aria-hidden": `true`,
            children: ot,
          }),
          document.body,
        ),
      (0, J.jsxs)(`div`, {
        className: Q.scrollArea,
        ref: Y,
        children: [
          Wt,
          (0, J.jsxs)(`div`, {
            className: Q.layout,
            children: [
              (0, J.jsxs)(`section`, {
                className: Q.mainColumn,
                ref: H.layoutRef,
                children: [
                  !Rt && (0, J.jsx)(Br, {}),
                  Ee.map((t) =>
                    (0, J.jsx)(
                      `div`,
                      {
                        className: Q.activeBlock,
                        "data-testid": F.downloadsList.uninstallingItem,
                        children: (0, J.jsx)(jr, {
                          download: t,
                          ...I(t.appId),
                          imageUrl: Te(t.appId),
                          onViewInLibrary: M,
                          onOpenManage: N,
                          resolveActionTitle: st,
                          visibilityToken: e,
                        }),
                      },
                      R(t.appId),
                    ),
                  ),
                  (B || U.length > 0) &&
                    (0, J.jsxs)(`div`, {
                      className: `${Q.activeBlock}${pt ? ` ${Q.entering}` : ``}${B && U.length > 0 ? ` ${Q.hasQueued}` : ``}`,
                      style: Tt,
                      "data-testid": F.downloadsList.root,
                      children: [
                        B &&
                          (0, J.jsx)(
                            Gt,
                            {
                              variant: Cr,
                              colors: xt ?? void 0,
                              paused: B.status === `paused` || B.status === `waitingForNetwork`,
                              subtle: !0,
                              animateIn: pt,
                            },
                            `aurora-${R(B.appId)}`,
                          ),
                        B &&
                          (0, J.jsx)(
                            `span`,
                            { className: Q.edgeGlow, "aria-hidden": `true` },
                            `glow-${R(B.appId)}`,
                          ),
                        B &&
                          (0, J.jsx)(`div`, {
                            className: `${Q.activeDropZone}${H.dropIndicator?.kind === `active` ? ` ${Q.activeDropTarget}` : ``}`,
                            ...H.activeCardProps,
                            children: (0, J.jsx)(
                              jr,
                              {
                                download: B,
                                ...I(B.appId),
                                imageUrl: vt,
                                source: S[R(B.appId)]?.source,
                                onViewInLibrary: M,
                                onOpenManage: N,
                                resolveActionTitle: st,
                                visibilityToken: e,
                              },
                              R(B.appId),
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
                                ...H.queueCardProps,
                                children: U.map((e, t) => {
                                  let n = G(e),
                                    {
                                      canMoveUp: r,
                                      canMoveToTop: i,
                                      canMoveDown: a,
                                      canDownloadNow: o,
                                    } = Dr(t, U.length, rt !== null),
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
                                            (0, J.jsx)(Nr, {
                                              download: e,
                                              ...I(e.appId),
                                              imageUrl: Te(e.appId),
                                              showManage: !1,
                                              queueIndex: t,
                                              canMoveUp: r,
                                              canMoveToTop: i,
                                              canMoveDown: a,
                                              canDownloadNow: o,
                                              onMoveTo: H.moveTo,
                                              onForceToTop: H.promoteToTop,
                                              onViewInLibrary: M,
                                              onOpenManage: N,
                                              waitingOn: Pe,
                                              waitingForTitle: e.operation?.waitingFor
                                                ? I(e.operation.waitingFor).title
                                                : null,
                                              waitingForDiskSpace:
                                                e.status === `waitingForDiskSpace` || $e.has(n),
                                              diskWait: nt.get(n) ?? null,
                                              resolveActionTitle: st,
                                            }),
                                            (0, J.jsx)(`div`, {
                                              className: Q.queueGrabber,
                                              "aria-hidden": `true`,
                                              children: (0, J.jsx)(y, { width: 24, height: 24 }),
                                            }),
                                          ],
                                        }),
                                        (0, J.jsx)(pn, {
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
                  Kt && (0, J.jsx)(`aside`, { className: Q.sidebarColumn, children: qt }),
                  q.length > 0 &&
                    (0, J.jsx)(Ir, {
                      items: q,
                      libraryItems: D,
                      catalog: A,
                      onLaunch: d,
                      onInstall: ve,
                      onViewInLibrary: M,
                      onOpenManage: N,
                      onUninstall: _e,
                      onClear: Lt,
                    }),
                  It.length > 0 &&
                    (0, J.jsx)(Lr, {
                      items: It,
                      libraryItems: D,
                      catalog: A,
                      onLaunch: d,
                      onInstall: ve,
                      onViewInLibrary: M,
                      onOpenManage: N,
                      onUninstall: _e,
                      onClear: c,
                    }),
                ],
              }),
              !Kt && (0, J.jsx)(`aside`, { className: Q.sidebarColumn, children: qt }),
            ],
          }),
        ],
      }),
      j,
      oe && (0, J.jsx)(He, { game: oe, isOpen: !0, onClose: ce, surface: `downloads` }),
    ],
  });
}
export {
  Wr as DownloadsPage,
  kr as MetaRow,
  Vr as SINGLE_COLUMN_MAX_WIDTH,
  Dr as queueMoveOptions,
  Mr as queuedRowStatusKey,
};
//# sourceMappingURL=DownloadsPage.js.map
