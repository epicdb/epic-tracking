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
  C as x,
  Ci as S,
  Ei as C,
  Er as w,
  Fn as T,
  Gr as E,
  Hr as D,
  Jn as O,
  Kn as k,
  Qn as ee,
  Sn as te,
  Vr as A,
  Wr as ne,
  Xn as re,
  Yn as ie,
  Zn as j,
  b as ae,
  er as oe,
  f as se,
  ii as ce,
  oi as le,
  qn as M,
  sr as ue,
  xi as de,
  yr as fe,
} from "./main.js";
import { Y as N, dt as pe, ft as P, mt as me } from "./useLaunchArgsPreview.js";
import { S as he, a as ge, c as F, i as _e, l as I, n as L, x as ve } from "./global.js";
import {
  A as R,
  C as ye,
  D as be,
  F as xe,
  Nt as Se,
  Pt as z,
  Q as Ce,
  St as we,
  U as Te,
  b as B,
  g as V,
  k as Ee,
  w as De,
} from "./notificationStore.js";
import {
  At as Oe,
  Bt as ke,
  Et as Ae,
  It as je,
  Rt as Me,
  S as H,
  U as Ne,
  Ut as Pe,
  Vt as Fe,
  Zt as Ie,
  _t as Le,
  bt as Re,
  c as ze,
  dn as Be,
  en as Ve,
  fn as He,
  gt as Ue,
  ht as We,
  kt as Ge,
  pn as Ke,
  sn as qe,
  un as Je,
  vt as Ye,
  x as Xe,
  yt as Ze,
  zt as Qe,
} from "./useOpenInstallLocation.js";
import { n as U } from "./bindings.js";
import { n as W, r as $e } from "./unwrapResult.js";
import { a as et, i as tt, n as nt, r as rt, t as G, u as it } from "./useByteFormatters.js";
import { a as at, f as ot, o as st, r as ct } from "./useEngines.js";
import { i as lt, n as ut, r as dt } from "./engineInstallRoot.js";
import { t as ft } from "./useChangeInstallDir.js";
import { I as K } from "./EdsViewModeSelect.js";
import { h as pt, n as mt, t as ht, v as gt } from "./ipc.js";
import { C as _t, b as vt, o as yt, x as bt, y as xt } from "./useBridge.js";
import { n as St } from "./useGameLaunch.js";
import { t as Ct } from "./useLibrary.js";
import { S as wt, b as Tt, c as Et, x as Dt, y as Ot } from "./downloadStore.js";
import { a as kt } from "./productStateStore.js";
import { a as At, r as jt } from "./hooks.js";
function Mt() {
  let { data: e } = N(),
    t = e?.performanceProfile;
  return !t || !A(t.preset ?? `default`, D(t.customOverrides)).disableGpu;
}
var q = e(he(), 1),
  J = {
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
  Y = ve(),
  Nt = 3,
  Pt = 0.7,
  Ft = 0.28,
  It = 8,
  Lt = 64,
  Rt = 16;
function zt({ widthPx: e, heightPx: t, colors: [n, r, i], opacity: a }) {
  let o = Math.max(Lt, Math.round(e / It)),
    s = Math.max(Rt, Math.round(t / It)),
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
function Bt({ c1: e, c2: t, c3: n, variant: r, paused: i, subtle: a }) {
  let o = (0, q.useRef)(null);
  return (
    (0, q.useEffect)(() => {
      let r = o.current;
      if (!r) return;
      let i = a ? Ft : Pt,
        s = [e, t, n],
        c = null,
        l = () => {
          let e = r.getBoundingClientRect();
          if (e.width === 0 || e.height === 0) return;
          let t = zt({ widthPx: e.width, heightPx: e.height, colors: s, opacity: i });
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
    (0, Y.jsx)(`div`, {
      ref: o,
      "aria-hidden": `true`,
      "data-testid": `download-aurora-static`,
      className: `${J.staticAurora}${r === `wisp` ? ` ${J.staticAuroraWisp}` : ``}${i ? ` ${J.staticAuroraPaused}` : ``}`,
    })
  );
}
function Vt({
  colors: e,
  variant: t = `curtains`,
  paused: n = !1,
  subtle: r = !1,
  animateIn: i = !1,
}) {
  let [a, o, s] = M(e ?? [], Nt).map(ie),
    c = !Mt();
  return C()
    ? (0, Y.jsx)(Bt, { c1: a, c2: o, c3: s, variant: t, paused: n, subtle: r })
    : (0, Y.jsxs)(`div`, {
        "aria-hidden": `true`,
        className: `${J.aurora} ${J[t]}${n ? ` ${J.paused}` : ``}${r ? ` ${J.subtle}` : ``}${i ? ` ${J.animateIn}` : ``}${c ? ` ${J.frozen}` : ``}`,
        style: { "--aurora-c1": a, "--aurora-c2": o, "--aurora-c3": s },
        children: [
          (0, Y.jsx)(`span`, { className: `${J.curtain} ${J.c1}` }),
          (0, Y.jsx)(`span`, { className: `${J.curtain} ${J.c2}` }),
          (0, Y.jsx)(`span`, { className: `${J.curtain} ${J.c3}` }),
          (0, Y.jsx)(`span`, { className: J.noise }),
        ],
      });
}
var X = {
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
function Ht(e, t, n) {
  return `${t ? `f${n ?? ``}` : `l`}|${R(e)}`;
}
function Ut(e) {
  let t = e.indexOf(`|`),
    n = e.slice(0, t),
    r = t > 0 ? Me(e.slice(t + 1)) : null;
  if (!r) return null;
  let i = n.startsWith(`f`),
    a = i && n.length > 1 ? Number(n.slice(1)) : null;
  return { appId: r, finished: i, completedAtMs: a != null && Number.isFinite(a) ? a : null };
}
var Wt = _e((e) => ({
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
function Gt(e) {
  return e == null ? `—` : e.length === 0 ? `(none)` : e.join(`, `);
}
function Kt(e) {
  switch (e.kind) {
    case `ui`:
      return `UI`;
    case `api`:
      return e.correlationId ? `API (corr ${e.correlationId})` : `API`;
    case `unknown`:
      return `Unknown (restored after restart)`;
  }
}
function qt(e) {
  return `${(e / 1e6).toFixed(2)} MB/s (${Math.round(e)} B/s)`;
}
function Jt(e, t) {
  let n = t.normal != null && t.normal > 0 ? t.normal : null,
    r;
  return (
    (r =
      e != null && (n == null || e < n)
        ? `${qt(e)} (API)`
        : n == null
          ? `None`
          : `${qt(n)} (global setting)`),
    t.gameplay != null &&
      t.gameplay > 0 &&
      (r += `; while a game runs: ${qt(t.gameplay)} (global setting)`),
    r
  );
}
function Yt(e, t) {
  let n = e.installation?.version || null,
    r = t ?? e.installation?.pendingVersion ?? null;
  return n && r && r !== n ? `${n} → ${r}` : (n ?? r ?? `—`);
}
function Xt(e, t, n, r = null) {
  let i = t?.operation ?? null,
    a = t?.installation ?? null,
    o = [e.namespaceId, e.itemId, e.appName, t ? Yt(t, r) : (r ?? `—`)].join(` / `);
  return [
    {
      label: `Operation ID`,
      value: i ? `${i.operationId}${i.finished ? ` (finished)` : ``}` : `—`,
    },
    { label: `Download type`, value: i?.kind ?? `—` },
    { label: `Requestor`, value: i ? Kt(i.requestor) : `—` },
    { label: `Installation ID`, value: a?.installationId ?? i?.installationId ?? `—` },
    {
      label: `Parent installation ID`,
      value: a?.parentInstallationId ?? i?.parentInstallationId ?? `—`,
    },
    { label: `Namespace / item / artifact / build version`, value: o },
    { label: `Current tags`, value: Gt(a?.tags) },
    { label: `Pending tags`, value: Gt(a?.pendingTags ?? i?.requestedTags) },
    { label: `Current components`, value: Gt(a?.components) },
    { label: `Pending components`, value: Gt(a?.pendingComponents) },
    { label: `sdmeta hash (operation)`, value: i?.sdMetaHash ?? `—` },
    { label: `sdmeta hash (installed selection)`, value: a?.sdMetaHash ?? `—` },
    { label: `Speed limit`, value: Jt(i?.apiSpeedLimitBps ?? null, n) },
    { label: `Manifest path`, value: a?.manifestPath ?? `—`, kind: `manifestPath` },
  ];
}
function Zt(e, t) {
  return [`# ${e}`, ...t.map((e) => `${e.label}: ${e.value}`)].join(`
`);
}
function Qt(e, t) {
  if (e.length <= t) return e;
  let n = t - 1,
    r = Math.ceil(n / 2),
    i = Math.floor(n / 2);
  return (
    $t(e.charCodeAt(r - 1)) && --r,
    i > 0 && en(e.charCodeAt(e.length - i)) && --i,
    `${e.slice(0, r)}…${e.slice(e.length - i)}`
  );
}
function $t(e) {
  return e >= 55296 && e <= 56319;
}
function en(e) {
  return e >= 56320 && e <= 57343;
}
function tn() {
  let { active: e } = le(),
    { data: t } = N();
  return e && (t?.showDownloadDebugInfo ?? !1);
}
function nn() {
  let { data: e } = N();
  return { normal: e?.downloadSpeedLimit ?? null, gameplay: e?.downloadSpeedLimitGameplay ?? null };
}
async function rn(e) {
  return W(await U.downloadDebug({ action: `get`, rows: e }));
}
function an() {
  let e = [...Wt((e) => e.expanded)].sort();
  return Ce({
    queryKey: [`downloadDebug`, ...e],
    queryFn: async () => {
      let t = e.flatMap((e) => {
          let t = Ut(e);
          return t ? [{ key: e, row: t }] : [];
        }),
        n = await rn(t.map((e) => e.row));
      return new Map(t.map((e, t) => [e.key, n[t]]));
    },
    enabled: e.length > 0,
    placeholderData: we,
    refetchInterval: 3e3,
  });
}
function on(e) {
  $e(U.downloadDebug({ action: `revealManifest`, appId: e })).catch((t) => {
    F(`warn`, `Download.DebugRevealFailed`, `reveal manifest failed`, { ...z(t), app_id: R(e) });
  });
}
async function sn(e) {
  if (!navigator.clipboard)
    return F(`warn`, `Download.DebugCopyFailed`, `clipboard unavailable`), !1;
  try {
    return await navigator.clipboard.writeText(e), !0;
  } catch (e) {
    return F(`warn`, `Download.DebugCopyFailed`, `clipboard write failed`, { ...z(e) }), !1;
  }
}
var cn = 7.3;
function ln({
  appId: e,
  title: t,
  finished: n = !1,
  completedAt: r = null,
  liveBuildVersion: i = null,
}) {
  let a = tn(),
    o = Ht(e, n, r),
    s = Wt((e) => e.expanded.has(o)),
    c = Wt((e) => e.toggle);
  return a
    ? (0, Y.jsxs)(`div`, {
        className: X.section,
        children: [
          s && (0, Y.jsx)(un, { appId: e, debugKey: o, title: t, liveBuildVersion: i }),
          (0, Y.jsx)(`div`, {
            className: X.toggleRow,
            children: (0, Y.jsxs)(`button`, {
              type: `button`,
              className: X.toggle,
              onClick: () => c(o),
              "aria-expanded": s,
              "data-expanded": s,
              "data-testid": L.downloadsList.debugToggle,
              children: [
                `Debug`,
                (0, Y.jsx)(u, {
                  width: 12,
                  height: 12,
                  className: `${X.chevron}${s ? ` ${X.chevronOpen}` : ``}`,
                }),
              ],
            }),
          }),
        ],
      })
    : null;
}
function un({ appId: e, debugKey: t, title: n, liveBuildVersion: r }) {
  let { data: i, isError: a } = an(),
    o = i?.get(t),
    s = Xt(e, o, nn(), r);
  return (0, Y.jsxs)(`div`, {
    className: X.panel,
    "data-testid": L.downloadsList.debugPanel,
    children: [
      (0, Y.jsx)(pn, {
        className: X.panelCopy,
        getText: () => Zt(n, s),
        testId: L.downloadsList.debugCopy,
      }),
      o === void 0 && !a
        ? (0, Y.jsx)(`span`, { className: X.status, children: `Loading…` })
        : (0, Y.jsxs)(Y.Fragment, {
            children: [
              a &&
                (0, Y.jsx)(`span`, { className: X.status, children: `Could not load debug info.` }),
              (0, Y.jsx)(`dl`, {
                className: X.rows,
                children: s.map((t) => (0, Y.jsx)(dn, { row: t, appId: e }, t.label)),
              }),
            ],
          }),
    ],
  });
}
function dn({ row: e, appId: t }) {
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(`dt`, { className: X.label, children: e.label }),
      e.kind === `manifestPath` && e.value !== `—`
        ? (0, Y.jsxs)(`dd`, {
            className: `${X.value} ${X.pathValue}`,
            children: [
              (0, Y.jsx)(fn, { path: e.value }),
              (0, Y.jsx)(i, {
                content: `Open manifest folder`,
                placement: `top`,
                children: (0, Y.jsx)(`button`, {
                  type: `button`,
                  className: X.iconButton,
                  onClick: () => on(t),
                  "aria-label": `Open manifest folder`,
                  "data-testid": L.downloadsList.debugRevealManifest,
                  children: (0, Y.jsx)(h, { width: 14, height: 14 }),
                }),
              }),
            ],
          })
        : (0, Y.jsx)(`dd`, { className: X.value, children: e.value }),
    ],
  });
}
function fn({ path: e }) {
  let [t, n] = (0, q.useState)(null),
    [r, i] = (0, q.useState)(0);
  (0, q.useEffect)(() => {
    if (!t) return;
    let e = new ResizeObserver(([e]) => i(e?.contentRect.width ?? 0));
    return e.observe(t), () => e.disconnect();
  }, [t]);
  let a = r > 0 ? Math.max(16, Math.floor(r / cn)) : e.length;
  return (0, Y.jsx)(`span`, { ref: n, className: X.pathText, title: e, children: Qt(e, a) });
}
function pn({ getText: e, testId: t, className: n, disabled: r }) {
  let [a, o] = (0, q.useState)(!1);
  return (
    (0, q.useEffect)(() => {
      if (!a) return;
      let e = setTimeout(() => o(!1), 1500);
      return () => clearTimeout(e);
    }, [a]),
    (0, Y.jsx)(`span`, {
      className: n,
      children: (0, Y.jsx)(i, {
        content: `Copy debug info`,
        placement: `top`,
        children: (0, Y.jsx)(`button`, {
          type: `button`,
          className: X.iconButton,
          disabled: r,
          onClick: () => {
            Promise.resolve()
              .then(e)
              .then(sn)
              .then((e) => o(e))
              .catch((e) => {
                F(`warn`, `Download.DebugCopyFailed`, `collecting debug info failed`, { ...z(e) });
              });
          },
          "aria-label": `Copy debug info`,
          "data-testid": t,
          children: a
            ? (0, Y.jsx)(d, { width: 14, height: 14 })
            : (0, Y.jsx)(s, { width: 14, height: 14 }),
        }),
      }),
    })
  );
}
function mn({ rows: e }) {
  let t = tn(),
    r = nn(),
    i = e.map((e) => Ht(e.appId, e.finished ?? !1, e.completedAt)),
    a = Wt((e) => i.length > 0 && i.every((t) => e.expanded.has(t))),
    o = Wt((e) => e.setAll);
  return t
    ? (0, Y.jsxs)(`span`, {
        className: X.headerActions,
        children: [
          (0, Y.jsx)(n, {
            variant: `secondary`,
            size: `sm`,
            disabled: e.length === 0,
            onClick: () => o(i, !a),
            "data-testid": L.downloadsList.debugExpandAll,
            "data-expanded": a,
            children: a ? `Collapse all` : `Expand all`,
          }),
          (0, Y.jsx)(pn, {
            getText: async () => {
              let t = await rn(
                e.map((e) => ({
                  appId: e.appId,
                  finished: e.finished ?? !1,
                  completedAtMs: e.completedAt ?? null,
                })),
              );
              return e
                .map((e, n) => Zt(e.title, Xt(e.appId, t[n], r, e.liveBuildVersion ?? null)))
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
function hn() {
  let [e, t] = (0, q.useState)(null);
  return (
    (0, q.useEffect)(() => {
      let e = !1,
        n = ht((n) => {
          e || t(n);
        });
      return (
        (async () => {
          try {
            let r = await mt(`listen_disk_space`, { action: `start`, onReading: n });
            e || t((e) => e ?? r);
          } catch (e) {
            F(`warn`, `Download.DiskSpaceListenFailed`, `listen_disk_space failed`, { ...z(e) });
          }
        })(),
        () => {
          (e = !0),
            mt(`listen_disk_space`, { action: `stop`, onReading: n }).catch((e) => {
              F(`warn`, `Download.DiskSpaceListenFailed`, `listen_disk_space stop failed`, {
                ...z(e),
              });
            });
        }
      );
    }, []),
    e
  );
}
var Z = {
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
  gn = /^([A-Za-z]:)\\?$/;
function _n(e, t) {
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
function vn(e, t) {
  let n = e.mountPoint.match(gn);
  return n ? `${e.volumeName.trim() || t} (${n[1]})` : e.volumeName.trim() || e.mountPoint;
}
function yn(e) {
  let t = e.mountPoint.match(gn)?.[1];
  if (t) return t;
  let n = e.volumeName.trim();
  return n && !n.startsWith(`/dev/`)
    ? n
    : e.mountPoint
        .replace(/[\\/]+$/, ``)
        .split(`/`)
        .pop() || e.mountPoint;
}
function bn({ disk: e }) {
  let { t: n } = K(`downloads`),
    r = rt(),
    i = e.status;
  if (!i) return null;
  let a = yn(e),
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
  return (0, Y.jsxs)(t, {
    variant: `paragraph-sm`,
    color: `warning`,
    as: `p`,
    role: `status`,
    className: Z.driveStatus,
    "data-testid": L.downloadsList.storageDriveStatus,
    "data-state": i.state,
    children: [(0, Y.jsx)(v, { width: 14, height: 14, "aria-hidden": `true` }), o],
  });
}
function xn({ installDir: e, onChange: t, label: r, testId: i, changeTestId: a }) {
  let { t: o } = K([`common`, `downloads`]),
    s = lt(e);
  return (0, Y.jsxs)(`div`, {
    className: Z.installLocation,
    "data-testid": i,
    children: [
      (0, Y.jsx)(`span`, { className: Z.installLabel, children: r }),
      (0, Y.jsxs)(`div`, {
        className: Z.installRow,
        children: [
          (0, Y.jsx)(`span`, {
            className: Z.installPath,
            title: s,
            children: (0, Y.jsx)(ue, { children: s }),
          }),
          (0, Y.jsx)(n, {
            variant: `secondary`,
            size: `sm`,
            className: Z.changeButton,
            onClick: t,
            "data-testid": a,
            children: o(`common:actions.change`),
          }),
        ],
      }),
    ],
  });
}
function Sn({ disk: e, variant: t }) {
  let { t: n } = K(`downloads`),
    r = rt(),
    o = tt(),
    s = Math.max(0, e.totalBytes - e.availableBytes),
    c = e.totalBytes > 0 ? s / e.totalBytes : 0,
    l = Math.round(c * 100),
    u = vn(e, n(`storage.localDisk`)),
    d = o(s, e.totalBytes),
    f = n(`storage.usage`, { used: d.used, total: d.total }),
    p = n(`storage.free`, { free: r(e.totalBytes - s), total: r(e.totalBytes) }),
    m = `${Z.barFill} ${t === `lime` ? Z.barFillLime : Z.barFillOrange}`;
  return (0, Y.jsxs)(`div`, {
    className: Z.disk,
    "data-testid": `storage-disk`,
    children: [
      (0, Y.jsxs)(`div`, {
        className: Z.diskHeader,
        children: [
          (0, Y.jsx)(`span`, { className: Z.diskName, title: u, children: u }),
          (0, Y.jsx)(i, {
            content: f,
            children: (0, Y.jsx)(`span`, { className: Z.diskUsage, children: p }),
          }),
        ],
      }),
      (0, Y.jsx)(i, {
        content: f,
        className: Z.barTooltip,
        children: (0, Y.jsx)(`div`, {
          className: m,
          children: (0, Y.jsx)(a, {
            value: l,
            "aria-label": n(`storage.barLabel`, { name: u, usage: f }),
          }),
        }),
      }),
      (0, Y.jsx)(bn, { disk: e }),
    ],
  });
}
var Cn = (0, q.memo)(wn);
function wn() {
  let { t: e } = K(`downloads`),
    t = hn(),
    { data: n } = N(),
    r = n?.defaultInstallDir ?? ``,
    i = st(),
    a = Te(),
    o = dt({ defaultInstallDir: r, toolsInstallDir: n?.toolsInstallDir }, i ?? [], a),
    s = S((e) => de(e.items)),
    c = n !== void 0 && o.length > 0 && !ut(o, r),
    l = s === `developer` ? n !== void 0 && o.length > 0 : s === `both` && c,
    u = s !== `developer` && r.length > 0,
    d = (0, q.useMemo)(() => _n(t ?? [], r), [t, r]),
    f = (0, q.useMemo)(() => (l ? _n(t ?? [], o) : null), [t, o, l]),
    p = ft(),
    m = ft(`toolsInstallDir`, o);
  if (!t || t.length === 0) return null;
  let h = u
      ? (0, Y.jsx)(xn, {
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
      ? (0, Y.jsx)(xn, {
          installDir: o,
          onChange: m,
          label: e(`storage.toolsInstallLocation`),
          testId: L.storageCard.toolsInstallLocation,
          changeTestId: L.storageCard.changeToolsInstallLocation,
        })
      : null;
  return (0, Y.jsxs)(`div`, {
    className: Z.card,
    "data-testid": `storage-card`,
    children: [
      t.map((e, t) =>
        (0, Y.jsxs)(
          `div`,
          {
            className: Z.diskGroup,
            "data-testid": `storage-disk-group`,
            children: [
              (0, Y.jsx)(Sn, { disk: e, variant: t === 0 ? `lime` : `orange` }),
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
function Tn() {
  let { data: e } = N();
  return e?.downloadSpeedUnit ?? `bits`;
}
var Q = {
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
  En = 1.2,
  Dn = 0.95;
function On(e) {
  let t = e.filter((e) => e > 0).sort((e, t) => e - t);
  if (t.length === 0) return 1;
  let n = Math.ceil(Dn * e.length) - 1 - (e.length - t.length),
    r = n >= 0 ? t[n] : 0;
  return (r > 0 ? r : t[t.length - 1]) * En;
}
function kn(e, t, n) {
  return n - Math.min(e / t, 1) * n;
}
var An = 48,
  jn = 102,
  Mn = 12,
  Nn = 114,
  Pn = 0.6,
  Fn = [114, 112, 246],
  In = [254, 84, 186],
  Ln = ([e, t, n], r) => `rgba(${e}, ${t}, ${n}, ${r})`,
  Rn = (0, q.memo)(function ({ series: e, color: t, ariaLabel: n, labelRef: r }) {
    let i = (0, q.useRef)(null),
      a = (0, q.useRef)(null),
      o = (0, q.useRef)(120),
      s = (0, q.useRef)(jn),
      c = (0, q.useCallback)(() => {
        let n = i.current;
        if (!n) return;
        let { buffer: r, pending: a } = ee(e),
          c = window.devicePixelRatio || 1,
          l = o.current,
          u = An,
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
        let g = j(r.samples, r.head, r.count),
          _ = On([...g, a]),
          v = (120 - r.count) * d,
          y = v + r.count * d,
          b = kn(a, _, 44);
        h.beginPath(), h.moveTo(v, 44);
        for (let e = 0; e < r.count; e++) {
          let t = v + e * d,
            n = kn(g[e], _, 44);
          h.lineTo(t, n);
        }
        h.lineTo(y, b), h.lineTo(y, 44), h.closePath();
        let x = h.createLinearGradient(0, 0, 0, 44);
        x.addColorStop(0, Ln(t, 0.55)),
          x.addColorStop(0.75, Ln(t, 0.05)),
          x.addColorStop(1, Ln(t, 0)),
          (h.fillStyle = x),
          h.fill(),
          h.beginPath();
        let S = !1;
        for (let e = 0; e < r.count; e++) {
          let t = v + e * d,
            n = kn(g[e], _, 44);
          S ? h.lineTo(t, n) : (h.moveTo(t, n), (S = !0));
        }
        S ? h.lineTo(y, b) : h.moveTo(y, b),
          (h.strokeStyle = Ln(t, 1)),
          (h.lineWidth = 1.5),
          h.stroke();
        let C = Math.min(s.current, l * Pn) + Mn;
        if (C >= f) {
          h.clearRect(0, 0, f, u);
          return;
        }
        h.globalCompositeOperation = `destination-in`;
        let w = h.createLinearGradient(0, 0, f, 0),
          T = C / f,
          E = Math.min((C + Nn) / f, 1);
        w.addColorStop(0, `rgba(0,0,0,0)`),
          w.addColorStop(T, `rgba(0,0,0,0)`),
          w.addColorStop(E, `rgba(0,0,0,1)`),
          w.addColorStop(1, `rgba(0,0,0,1)`),
          (h.fillStyle = w),
          h.fillRect(0, 0, f, u),
          (h.globalCompositeOperation = `source-over`);
      }, [t, e]);
    return (
      (0, q.useEffect)(() => {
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
      (0, q.useEffect)(() => {
        c();
        let e = i.current;
        if (e) {
          let t = o.current / 119;
          (e.style.transition = `none`), (e.style.transform = `translateX(${-t}px)`);
        }
        return oe.subscribe((e, t) => {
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
      (0, Y.jsx)(`div`, {
        ref: a,
        className: Q.sparklineCanvasWrap,
        children: (0, Y.jsx)(`canvas`, {
          ref: i,
          className: Q.sparklineCanvas,
          style: { height: An },
          "aria-label": n,
          role: `img`,
        }),
      })
    );
  }),
  zn = (0, q.memo)(function ({
    icon: e,
    label: t,
    valueBps: n,
    series: r,
    color: i,
    ariaLabel: a,
    unit: o,
  }) {
    let s = et(),
      c = (0, q.useRef)(null);
    return (0, Y.jsxs)(`div`, {
      className: Q.seriesRow,
      children: [
        (0, Y.jsxs)(`div`, {
          ref: c,
          className: Q.seriesText,
          children: [
            (0, Y.jsxs)(`div`, {
              className: Q.seriesLabel,
              children: [
                (0, Y.jsx)(`span`, { className: Q.seriesIcon, "aria-hidden": `true`, children: e }),
                (0, Y.jsx)(`span`, { children: t }),
              ],
            }),
            (0, Y.jsx)(`div`, { className: Q.seriesValue, children: s(n, o) }),
          ],
        }),
        (0, Y.jsx)(`div`, {
          className: Q.seriesGraph,
          children: (0, Y.jsx)(Rn, { series: r, color: i, ariaLabel: a, labelRef: c }),
        }),
      ],
    });
  }),
  Bn = (0, Y.jsx)(r, { name: `download`, size: `sm` }),
  Vn = (0, Y.jsx)(r, { name: `external-drive`, size: `sm` });
function Hn({ networkBps: e, diskWriteBps: t, status: n, standaloneVerify: r = !1 }) {
  let { t: i } = K(`downloads`),
    a = Tn(),
    o = oe((e) => e.frozen);
  return n === `verifying` && r
    ? (0, Y.jsx)(`div`, {
        className: Q.seriesList,
        children: (0, Y.jsx)(`p`, { className: Q.verifyNote, children: i(`panels.verifyingNote`) }),
      })
    : (0, Y.jsxs)(`div`, {
        className: `${Q.seriesList}${o ? ` ${Q.frozen}` : ``}`,
        children: [
          (0, Y.jsx)(zn, {
            icon: Bn,
            label: i(`panels.series.download`),
            valueBps: e,
            series: `download`,
            color: Fn,
            ariaLabel: i(`aria.speedSeriesDownload`),
            unit: a,
          }),
          (0, Y.jsx)(zn, {
            icon: Vn,
            label: i(`panels.series.write`),
            valueBps: t,
            series: `write`,
            color: In,
            ariaLabel: i(`aria.speedSeriesWrite`),
            unit: a,
          }),
        ],
      });
}
function Un(e, t, n, r) {
  n &&
    I(`User.DownloadQueueReorderRequested`, { kind: e === `promote` ? `prioritize` : e, ...B(n) }),
    $e(r).catch((n) => {
      F(
        xe(n) ? `warn` : `error`,
        `Download.QueueOrderSaveFailed`,
        `queue ${e} failed; display order may not match the install queue`,
        { ...z(n), operation_kind: e, operation_id: t, context: { error: Se(n) } },
      );
    });
}
function Wn({ queueKeys: e, activeKey: t, appIdOf: n }) {
  let [r, i] = (0, q.useState)(null),
    [a, o] = (0, q.useState)(null),
    [s, c] = (0, q.useState)([]),
    l = (0, q.useRef)(null),
    u = (0, q.useCallback)(
      (e) => {
        if (s.length === 0) return e;
        let t = new Map(s.map((e, t) => [e, t]));
        return [...e].sort((e, n) => (t.has(e) ? t.get(e) : 1 / 0) - (t.has(n) ? t.get(n) : 1 / 0));
      },
      [s],
    ),
    d = (0, q.useCallback)(() => {
      i(null), o(null), (l.current = null);
    }, []),
    f = (0, q.useCallback)((e, t) => {
      (l.current = `queue`),
        i(t),
        (e.dataTransfer.effectAllowed = `move`),
        e.dataTransfer.setData(`text/plain`, t);
    }, []),
    p = (0, q.useCallback)(
      (e) => {
        t &&
          ((l.current = `active`),
          i(t),
          (e.dataTransfer.effectAllowed = `move`),
          e.dataTransfer.setData(`text/plain`, t));
      },
      [t],
    ),
    m = (0, q.useCallback)((e, t) => {
      e.preventDefault(), (e.dataTransfer.dropEffect = `move`);
      let n = e.currentTarget.getBoundingClientRect(),
        r = e.clientY > n.top + n.height / 2;
      o({ kind: `queue`, index: r ? t + 1 : t });
    }, []),
    h = (0, q.useCallback)((e) => {
      l.current === `queue` &&
        (e.preventDefault(), (e.dataTransfer.dropEffect = `move`), o({ kind: `active` }));
    }, []),
    g = (0, q.useCallback)(
      (e, t, r) => {
        let i = r.filter((t) => t !== e),
          a = r.indexOf(e),
          o = a !== -1 && a < t ? t - 1 : t;
        a !== Math.max(0, Math.min(o, i.length)) &&
          (i.splice(Math.max(0, Math.min(o, i.length)), 0, e),
          c(i),
          Un(`reorder`, e, n(e), U.reorderDownload(e, Math.max(0, Math.min(o, i.length - 1)))));
      },
      [n],
    ),
    _ = (0, q.useCallback)(
      (i) => {
        i.preventDefault();
        let o = r,
          s = a,
          c = l.current;
        if ((d(), !o || !s || s.kind !== `queue`)) return;
        let f = u(e);
        c === `active` || o === t
          ? Un(`demote`, o, n(o), U.deprioritizeDownload(o))
          : g(o, s.index, f);
      },
      [r, a, e, t, n, u, g, d],
    ),
    v = (0, q.useCallback)(
      (t) => {
        c((n) => [t, ...(n.length ? n : u(e)).filter((e) => e !== t)]),
          Un(`promote`, t, n(t), U.prioritizeDownload(t));
      },
      [u, e, n],
    ),
    y = (0, q.useCallback)(
      (n) => {
        n.preventDefault();
        let i = r,
          a = l.current;
        d(), i && a === `queue` && i !== t && e.includes(i) && v(i);
      },
      [r, t, e, d, v],
    ),
    b = (0, q.useCallback)(
      (n) => {
        n !== t && e.includes(n) && v(n);
      },
      [t, e, v],
    );
  return {
    draggingKey: r,
    dropIndicator: a,
    orderQueue: u,
    moveTo: (0, q.useCallback)(
      (t, r) => {
        let i = u(e);
        if (!i.includes(t)) return;
        let a = i.filter((e) => e !== t),
          o = Math.max(0, Math.min(r, a.length));
        o !== i.indexOf(t) &&
          (a.splice(o, 0, t), c(a), Un(`reorder`, t, n(t), U.reorderDownload(t, o)));
      },
      [u, e, n],
    ),
    promoteToTop: b,
    queueRowProps: (0, q.useCallback)(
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
    activeCardProps: (0, q.useMemo)(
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
var $ = {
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
  Gn = {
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
  let r = e.installBytes === null ? null : t(e.installBytes);
  return r !== null && e.percent !== null
    ? n(`operation.sizeAndPercent`, { size: r, percent: e.percent })
    : r === null
      ? e.percent === null
        ? null
        : n(`status.percent`, { percent: e.percent })
      : r;
}
function qn({ download: e, title: t, resolveTitle: n }) {
  let { t: r } = K(`downloads`),
    i = G(),
    [o, s] = (0, q.useState)(!1),
    c = (0, q.useId)(),
    l = Xe(e);
  return l.length === 0
    ? null
    : (0, Y.jsxs)(`div`, {
        className: Gn.actions,
        children: [
          (0, Y.jsxs)(`button`, {
            type: `button`,
            className: Gn.toggle,
            onClick: () => s((e) => !e),
            "aria-expanded": o,
            "aria-controls": c,
            "aria-label": r(o ? `aria.hideActions` : `aria.showActions`, { title: t }),
            "data-testid": L.downloadsList.actionsToggle,
            children: [
              (0, Y.jsx)(`span`, {
                className: `${Gn.chevron}${o ? ` ${Gn.chevronOpen}` : ``}`,
                "aria-hidden": `true`,
                children: (0, Y.jsx)(u, { width: 16, height: 16 }),
              }),
              r(`operation.itemCount`, { count: l.length }),
            ],
          }),
          o &&
            (0, Y.jsx)(`ul`, {
              id: c,
              className: Gn.list,
              "aria-label": r(`aria.actionsList`, { title: t }),
              "data-testid": L.downloadsList.actionsList,
              children: l.map((e) => {
                let t = n(e.appId),
                  o = Kn(e, i, r);
                return (0, Y.jsxs)(
                  `li`,
                  {
                    className: Gn.action,
                    "data-testid": L.downloadsList.actionRow,
                    "data-role": e.role,
                    children: [
                      (0, Y.jsx)(`span`, { className: Gn.name, children: t }),
                      o !== null &&
                        (0, Y.jsx)(`span`, {
                          className: Gn.detail,
                          "data-testid": L.downloadsList.actionDetail,
                          children: o,
                        }),
                      e.percent !== null &&
                        (0, Y.jsx)(a, {
                          className: Gn.bar,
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
var Jn = { kebabButton: `mBzHZPz1` },
  Yn = `view-in-library`,
  Xn = `manage`,
  Zn = `uninstall`,
  Qn = `download-now`,
  $n = `move-to-top`,
  er = `move-up`,
  tr = `move-down`;
function nr({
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
  let { t: p } = K([`downloads`, `games`]),
    m = (0, q.useRef)(null),
    h = (0, q.useId)(),
    [g, _] = (0, q.useState)(!1),
    [v, y] = (0, q.useState)(null),
    [b, x] = (0, q.useState)([]),
    S = (0, q.useCallback)(() => {
      let e = [];
      return (
        d &&
          (d.canDownloadNow && e.push({ label: p(`rowActions.downloadNow`), action: Qn }),
          e.push(
            { label: p(`rowActions.moveToTop`), action: $n, disabled: !d.canMoveToTop },
            { label: p(`rowActions.moveUp`), action: er, disabled: !d.canMoveUp },
            { label: p(`rowActions.moveDown`), action: tr, disabled: !d.canMoveDown },
            { label: ``, action: `__sep_move__`, separator: !0 },
          )),
        e.push({
          label: p(r === `develop` ? `rowActions.viewInDevelop` : `rowActions.viewInLibrary`),
          action: Yn,
        }),
        t && a && e.push({ label: p(`games:actions.manage`), action: Xn }),
        c &&
          s &&
          e.push(
            { label: ``, action: `__sep_uninstall__`, separator: !0 },
            { label: p(`games:actions.uninstall`), action: Zn, danger: !0, disabled: l },
          ),
        e
      );
    }, [t, a, c, s, l, r, d, p]),
    C = (0, q.useCallback)(
      (e) => {
        x(S()), y(e), _(!0);
      },
      [S],
    ),
    w = (0, q.useCallback)(() => {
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
  let T = (0, q.useCallback)(
      (e) => {
        switch (e) {
          case Yn:
            n();
            break;
          case Xn:
            a?.();
            break;
          case Zn:
            s?.();
            break;
          case Qn:
            d?.onDownloadNow();
            break;
          case $n:
            d?.onMoveToTop();
            break;
          case er:
            d?.onMoveUp();
            break;
          case tr:
            d?.onMoveDown();
        }
      },
      [n, a, s, d],
    ),
    E = (0, q.useCallback)(() => {
      _(!1), y(null), m.current?.focus({ preventScroll: !0 });
    }, []);
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(i, {
        content: p(`games:actions.options`),
        placement: `top`,
        children: (0, Y.jsx)(`button`, {
          ref: m,
          type: `button`,
          className: Jn.kebabButton,
          "aria-label": p(`rowActions.moreActions`, { title: e }),
          "aria-haspopup": `menu`,
          "aria-expanded": g,
          "aria-controls": g ? h : void 0,
          onClick: w,
          disabled: u,
          "data-testid": L.downloadsList.rowKebab,
          children: (0, Y.jsx)(o, { width: 20, height: 20 }),
        }),
      }),
      g &&
        v &&
        (0, Y.jsx)(ce, { id: h, items: b, position: v, align: `end`, onAction: T, onClose: E }),
    ],
  });
}
var rr = new Set();
function ir(e) {
  let t = (0, q.useRef)({ key: ``, entering: !1 });
  t.current.key !== e && (t.current = { key: e, entering: e !== `` && !rr.has(e) });
  let n = t.current.entering;
  return (
    (0, q.useEffect)(() => {
      e && n && rr.add(e);
    }, [e, n]),
    n
  );
}
var ar = `wisp`,
  or = new Set([`downloading`, `repairing`]),
  sr = new Set([
    `preparing`,
    `downloading`,
    `installing`,
    `verifying`,
    `repairing`,
    `paused`,
    `waitingForNetwork`,
    `uninstalling`,
  ]);
function cr({
  label: e,
  tooltip: t,
  onClick: n,
  disabled: r,
  disabledReason: a,
  variant: o = `solid`,
  children: s,
  testId: c,
}) {
  let l = o === `ghost` ? `${$.iconButton} ${$.iconButtonGhost}` : $.iconButton;
  return (0, Y.jsx)(i, {
    content: r && a ? a : t,
    placement: `top`,
    children: (0, Y.jsx)(`button`, {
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
function lr(e, t, n) {
  return { canMoveUp: e > 0, canMoveToTop: e > 0, canMoveDown: e < t - 1, canDownloadNow: n };
}
function ur({ value: e, total: t }) {
  return `${e} / ${t}`;
}
function dr({ download: e }) {
  let { t } = K(`downloads`),
    n = nt(),
    i = G(),
    a = (e, t) => ur(n(e, t)),
    o = bt(e) ? t(`meta.sizeUnknown`) : a(e.bytesDownloaded, e.totalDownloadBytes),
    s = e.totalInstallBytes > 0 ? a(e.bytesInstalled, e.totalInstallBytes) : i(e.bytesInstalled),
    c = vt(e),
    l = [];
  return (
    c ||
      l.push(
        (0, Y.jsxs)(
          `span`,
          {
            className: $.metaItem,
            children: [
              (0, Y.jsx)(`span`, {
                className: $.metaIcon,
                "aria-hidden": `true`,
                children: (0, Y.jsx)(r, { name: `download`, size: `sm` }),
              }),
              (0, Y.jsx)(`span`, { className: $.metaLabel, children: t(`meta.downloaded`) }),
              (0, Y.jsx)(`span`, {
                className: $.metaValue,
                "data-testid": L.downloadsList.metaDownloaded,
                children: o,
              }),
            ],
          },
          `downloaded`,
        ),
        (0, Y.jsxs)(
          `span`,
          {
            className: $.metaItem,
            children: [
              (0, Y.jsx)(`span`, {
                className: $.metaIcon,
                "aria-hidden": `true`,
                children: (0, Y.jsx)(r, { name: `external-drive`, size: `sm` }),
              }),
              (0, Y.jsx)(`span`, { className: $.metaLabel, children: t(`meta.written`) }),
              (0, Y.jsx)(`span`, {
                className: $.metaValue,
                "data-testid": `downloads-meta-written`,
                children: s,
              }),
            ],
          },
          `written`,
        ),
      ),
    (0, Y.jsx)(`div`, {
      className: $.metaRow,
      "data-testid": `downloads-meta-row`,
      children: l.map((e, t) => (0, Y.jsx)(q.Fragment, { children: e }, t)),
    })
  );
}
function fr({ title: e, hint: t }) {
  return t
    ? (0, Y.jsx)(i, {
        content: t,
        className: $.rowTitleTooltip,
        children: (0, Y.jsx)(`span`, { className: $.rowTitle, "aria-description": t, children: e }),
      })
    : (0, Y.jsx)(`span`, { className: $.rowTitle, children: e });
}
function pr({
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
  let { t: d, i18n: f } = K([`common`, `downloads`]),
    p = G(),
    { pauseDownload: h, resumeDownload: _, cancelDownload: v } = Ne(),
    y = e.status === `paused`,
    b = e.status === `waitingForNetwork`,
    x = y || b,
    S = e.operation?.driveNotResponding === !0,
    C = x || S,
    w = e.status === `verifying`,
    T = _t(e),
    D = w && T.kind === `emptyTransfer`,
    O = w && !D,
    k = T.kind === `unknownTotal`,
    ee = e.status === `repairing`,
    te = e.status === `preparing`,
    A = e.status === `finalizing`,
    re = e.status === `installing`,
    ie = re && !((e.totalAssembleBytes ?? 0) > 0),
    j = e.status === `uninstalling`,
    ae = i === `fabUe` || i === `fabBlob`,
    oe = T.kind === `fileCount` && T.counted,
    se = T.kind === `fileCount` ? T.percent : 0,
    ce = j && e.totalInstallBytes > 0,
    le = E(y && e.pauseDraining === !0),
    M = e.status === `queued`,
    ue = M || e.status === `waitingForExit` || e.status === `waitingForDiskSpace` || b,
    de = e.bytesVerified != null && e.totalDownloadBytes <= 0,
    fe = j
      ? `downloads:status.uninstalling`
      : te
        ? `downloads:status.preparing`
        : w
          ? `downloads:status.verifying`
          : ee
            ? `downloads:status.repairing`
            : A
              ? `downloads:status.finalizing`
              : re
                ? `downloads:status.installingFiles`
                : y
                  ? le
                    ? `downloads:status.pausing`
                    : `downloads:status.paused`
                  : ue
                    ? mr(e.status, de)
                    : `downloads:status.downloading`,
    N = S ? `downloads:status.driveNotResponding` : fe,
    pe = d(N),
    P = xt(e),
    me = P.fraction ?? 0,
    he = `${R(e.appId)}:${u}:${k ? `unknown` : `known`}:${P.phase}`,
    { barRef: ge, ariaPercentage: _e } = ne(me, e.status === `completed` || A, C, he),
    [I, ve] = (0, q.useState)(!1),
    ye = (0, q.useRef)(u);
  (0, q.useLayoutEffect)(() => {
    ye.current !== u && ((ye.current = u), ve(!0));
  }, [u]),
    (0, q.useEffect)(() => {
      if (!I) return;
      let e = requestAnimationFrame(() => ve(!1));
      return () => cancelAnimationFrame(e);
    }, [I]);
  let be =
      or.has(e.status) && !y && !S && !k
        ? it(e.etaSeconds, f.language, {
            calculating: d(`downloads:eta.calculating`),
            complete: d(`downloads:eta.complete`),
          })
        : null,
    xe = w && P.percent !== null,
    Ce = xe ? (P.percent ?? 0) : 0,
    we = P.percent,
    Te = te ? we === null : k || ie || w,
    B = sr.has(e.status) ? we : null,
    V = () => {
      w
        ? mt(`cancel_verify`, { appId: e.appId }).catch((t) => {
            F(`warn`, `Download.VerifyCancelFailed`, `cancel_verify failed`, {
              ...z(t),
              app_id: R(e.appId),
              context: { error: Se(t) },
            });
          })
        : v(e.appId, e.operation?.operationId, `downloads_page`);
    },
    Ee = (!w || O) && !j,
    De = !j && (x || M || D || O),
    Oe = O,
    Ae = A || Oe,
    je = d(y ? `downloads:aria.resumeDownload` : `downloads:aria.pauseDownload`, { title: t }),
    Me = d(w ? `downloads:aria.cancelVerifyFor` : `downloads:aria.cancelDownloadFor`, { title: t });
  return (0, Y.jsxs)(`section`, {
    className: `${$.activeRow}${C ? ` ${$.activeRowPaused}` : ``}${j ? ` ${$.activeRowUninstalling}` : ``}`,
    "data-testid": L.downloadsList.item,
    "aria-label": d(`downloads:aria.activeDownload`, { title: t }),
    children: [
      (0, Y.jsx)(`div`, {
        className: `${$.heroArt}${r ? `` : ` ${$.heroArtEmpty}`}`,
        "aria-hidden": `true`,
        children:
          r &&
          (0, Y.jsxs)(Y.Fragment, {
            children: [
              (0, Y.jsx)(`img`, { src: r, alt: ``, className: $.heroArtBleed }),
              (0, Y.jsx)(`img`, { src: r, alt: ``, className: $.heroArtSharp }),
            ],
          }),
      }),
      (0, Y.jsxs)(`div`, {
        className: $.activeDetails,
        children: [
          (0, Y.jsxs)(`div`, {
            className: $.activeTopRow,
            children: [
              (0, Y.jsxs)(`div`, {
                className: $.activeTopMain,
                children: [
                  (0, Y.jsx)(fr, { title: t, hint: n }),
                  (0, Y.jsxs)(`div`, {
                    className: $.activeProgressGroup,
                    children: [
                      (0, Y.jsx)(`div`, {
                        className: `${$.progressBar}${C ? ` ${$.paused}` : ``}`,
                        "data-testid": L.downloadsList.progressBar,
                        children: j
                          ? (0, Y.jsx)(a, {
                              indeterminate: !oe,
                              value: se,
                              instant: I,
                              "aria-label": d(`downloads:aria.uninstallProgress`, { title: t }),
                            })
                          : xe
                            ? (0, Y.jsx)(
                                a,
                                {
                                  value: Ce,
                                  instant: I,
                                  "aria-label": d(`downloads:aria.statusProgress`, {
                                    status: pe,
                                    percent: Ce,
                                  }),
                                },
                                `verify`,
                              )
                            : Te
                              ? (0, Y.jsx)(a, {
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
                              : (0, Y.jsx)(a, {
                                  value: _e,
                                  barRef: ge,
                                  "aria-valuenow": we ?? 0,
                                  "aria-label": d(`downloads:aria.statusProgress`, {
                                    status: pe,
                                    percent: we ?? 0,
                                  }),
                                }),
                      }),
                      (0, Y.jsxs)(`div`, {
                        className: $.rowStatus,
                        children: [
                          (0, Y.jsx)(`span`, {
                            "data-testid": L.downloadsList.status,
                            "data-state": N.replace(`downloads:`, ``),
                            children: pe,
                          }),
                          B !== null &&
                            (0, Y.jsx)(`span`, {
                              "data-testid": L.downloadsList.percent,
                              children: d(`downloads:status.percent`, { percent: B }),
                            }),
                          ce &&
                            (0, Y.jsx)(`span`, {
                              "data-testid": L.downloadsList.uninstallBytes,
                              children: d(`downloads:status.reclaimed`, {
                                reclaimed: p(e.bytesInstalled),
                                total: p(e.totalInstallBytes),
                              }),
                            }),
                          be &&
                            (0, Y.jsx)(`span`, {
                              "data-testid": L.downloadsList.progressText,
                              children: be,
                            }),
                        ],
                      }),
                      S &&
                        (0, Y.jsx)(`div`, {
                          className: $.rowStatusDetail,
                          "data-testid": L.downloadsList.statusDetail,
                          children: d(`downloads:status.driveNotRespondingDetail`),
                        }),
                    ],
                  }),
                ],
              }),
              (0, Y.jsxs)(`div`, {
                className: $.rowControls,
                children: [
                  Ee &&
                    (0, Y.jsx)(cr, {
                      variant: `solid`,
                      label: je,
                      tooltip: d(y ? `downloads:tooltip.resume` : `downloads:tooltip.pause`),
                      disabled: Ae,
                      onClick: () => {
                        y
                          ? _(e.appId, e.operation?.operationId)
                          : h(e.appId, e.operation?.operationId);
                      },
                      testId: L.downloadsList.pauseButton,
                      children: y
                        ? (0, Y.jsx)(m, { width: 20, height: 20 })
                        : (0, Y.jsx)(c, { width: 16, height: 16 }),
                    }),
                  !j &&
                    (0, Y.jsx)(cr, {
                      variant: `solid`,
                      label: Me,
                      tooltip: d(w ? `downloads:tooltip.cancelVerify` : `downloads:tooltip.cancel`),
                      disabled: !De,
                      disabledReason: d(`downloads:tooltip.cancelNeedsPause`),
                      onClick: V,
                      testId: L.downloadsList.cancelButton,
                      children: (0, Y.jsx)(g, { width: 16, height: 16 }),
                    }),
                  !ae &&
                    (0, Y.jsx)(nr, {
                      title: t,
                      showManage: !1,
                      disabled: Oe,
                      onViewInLibrary: () => o(H(e)),
                      viewDestination: ke(H(e)) ? `develop` : `library`,
                      onManage: () => s(H(e)),
                    }),
                ],
              }),
            ],
          }),
          !j &&
            (0, Y.jsxs)(Y.Fragment, {
              children: [
                !te &&
                  (0, Y.jsxs)(Y.Fragment, {
                    children: [
                      (0, Y.jsx)(`hr`, { className: $.activeDivider }),
                      (0, Y.jsx)(dr, { download: e }),
                    ],
                  }),
                (0, Y.jsx)(qn, { download: e, title: t, resolveTitle: l }),
              ],
            }),
          (0, Y.jsx)(ln, { appId: e.appId, title: t, liveBuildVersion: e.buildVersion ?? null }),
        ],
      }),
    ],
  });
}
function mr(e, t) {
  return Pe(e, { isVerify: t });
}
function hr({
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
  let { t: S } = K([`common`, `downloads`]),
    C = G(),
    { cancelDownload: w, pauseDownload: T } = Ne(),
    E = e.status === `waitingForExit`,
    D = (0, q.useRef)(null),
    O = (0, q.useCallback)(() => {
      I(`User.DownloadQueueReorderRequested`, { kind: `prioritize`, ...B(e.appId) }),
        mt(`prioritize_download`, { operationId: Et(e) }).catch((t) => {
          F(`warn`, `Download.PrioritizeFailed`, `prioritize_download failed`, {
            ...z(t),
            app_id: R(e.appId),
            context: { error: Se(t) },
          });
        });
    }, [e]),
    k = e.bytesVerified != null && e.totalDownloadBytes <= 0,
    ee = S(k ? `downloads:aria.startVerify` : `downloads:aria.downloadNowFor`, { title: t }),
    te = S(`downloads:aria.cancelDownloadFor`, { title: t }),
    A =
      E && v
        ? S(`downloads:status.waitingForGameExit`, { game: v })
        : S(y ? `downloads:status.waitingForDiskSpace` : mr(e.status, k)),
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
  return (0, Y.jsxs)(`div`, {
    className: $.row,
    "data-testid": `downloads-queue-item`,
    onContextMenu: (e) => D.current?.(e),
    children: [
      i
        ? (0, Y.jsx)(`img`, { src: i, alt: t, className: $.thumbnailSmall })
        : (0, Y.jsx)(`div`, {
            className: `${$.thumbnailSmall} ${$.thumbnailEmpty}`,
            "aria-hidden": `true`,
            "data-testid": L.downloadsList.queueThumbnailEmpty,
          }),
      (0, Y.jsxs)(`div`, {
        className: $.rowMain,
        children: [
          (0, Y.jsx)(fr, { title: t, hint: r }),
          (0, Y.jsxs)(`div`, {
            className: `${$.rowStatus} ${$.rowStatusSplit}${y ? ` ${$.rowStatusDisk}` : ``}`,
            children: [
              (0, Y.jsx)(`span`, {
                "data-testid": `downloads-queue-item-status`,
                className: y ? $.rowStatusWarning : void 0,
                children: A,
              }),
              ne &&
                (0, Y.jsx)(`span`, {
                  "data-testid": `downloads-queue-item-status-detail`,
                  children: ne,
                }),
            ],
          }),
          (0, Y.jsx)(qn, { download: e, title: t, resolveTitle: x }),
        ],
      }),
      (0, Y.jsxs)(`div`, {
        className: $.rowControls,
        children: [
          E
            ? (0, Y.jsx)(n, {
                variant: `secondary`,
                size: `sm`,
                className: $.queueButton,
                onClick: () => void T(e.appId, e.operation?.operationId),
                "aria-label": S(`downloads:aria.pauseWaitingFor`, { title: t }),
                "data-testid": L.downloadsList.pauseWaiting,
                children: S(`downloads:actions.pause`),
              })
            : (0, Y.jsx)(n, {
                variant: `secondary`,
                size: `sm`,
                className: $.queueButton,
                onClick: O,
                leftIcon: (0, Y.jsx)(p, { width: 16, height: 16 }),
                "aria-label": ee,
                "data-testid": `downloads-start-queued`,
                children: S(k ? `downloads:actions.start` : `downloads:rowActions.downloadNow`),
              }),
          (0, Y.jsx)(cr, {
            label: te,
            tooltip: S(`downloads:tooltip.cancel`),
            onClick: () => void w(e.appId, e.operation?.operationId, `queue_remove`),
            children: (0, Y.jsx)(g, { width: 16, height: 16 }),
          }),
          (0, Y.jsx)(nr, {
            title: t,
            showManage: a,
            onViewInLibrary: () => m(H(e)),
            viewDestination: ke(H(e)) ? `develop` : `library`,
            onManage: () => h(H(e)),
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
function gr({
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
  let { t: _, i18n: v } = K([`common`, `downloads`, `fab`]),
    y = kt(e ? R(e) : ``),
    b = e != null && y === `canInstall`,
    x = y === `canLaunch` && o,
    S = y !== `unknown`,
    C = V((t) => e != null && t.runningGames.has(R(e))) || y === `running`,
    w = S && !b && f && !Ve(),
    T = a == null ? null : se(a, void 0, v.language, _(`downloads:relativeTime.justNow`));
  return (0, Y.jsxs)(`div`, {
    className: $.row,
    "data-testid": `downloads-completed-item`,
    "data-app-id": e?.appName,
    children: [
      i && (0, Y.jsx)(`img`, { src: i, alt: t, className: $.thumbnailSmall }),
      (0, Y.jsxs)(`div`, {
        className: $.rowMain,
        children: [
          (0, Y.jsx)(fr, { title: t, hint: r }),
          (0, Y.jsxs)(`div`, {
            className: `${$.rowStatus} ${$.rowStatusSplit}`,
            children: [
              (0, Y.jsx)(`span`, { children: _(`downloads:status.completed`) }),
              T &&
                (0, Y.jsx)(`span`, { "data-testid": `downloads-completed-relative`, children: T }),
            ],
          }),
        ],
      }),
      (0, Y.jsxs)(`div`, {
        className: $.rowControls,
        children: [
          g &&
            (0, Y.jsx)(n, {
              variant: `secondary`,
              size: `sm`,
              className: $.ctaButton,
              onClick: g,
              "aria-label": _(`fab:reveal.onDisk`),
              "data-testid": `downloads-reveal-on-disk-button`,
              children: _(`fab:reveal.onDisk`),
            }),
          h &&
            (0, Y.jsx)(n, {
              variant: `secondary`,
              size: `sm`,
              className: $.ctaButton,
              onClick: h,
              "aria-label": _(`fab:addToProject.title`),
              "data-testid": `downloads-add-to-project-button`,
              children: _(`fab:addToProject.deploy`),
            }),
          x &&
            s &&
            (0, Y.jsx)(n, {
              variant: `primary`,
              size: `sm`,
              className: $.ctaButton,
              onClick: s,
              leftIcon: (0, Y.jsx)(m, { width: 20, height: 20 }),
              "aria-label": _(`downloads:aria.launch`, { title: t }),
              "data-testid": `downloads-launch-button`,
              children: _(`downloads:actions.launch`),
            }),
          b &&
            c &&
            (0, Y.jsx)(n, {
              variant: `primary`,
              size: `sm`,
              className: $.ctaButton,
              onClick: c,
              leftIcon: (0, Y.jsx)(p, { width: 20, height: 20 }),
              "aria-label": _(`downloads:aria.install`, { title: t }),
              "data-testid": `downloads-install-button`,
              children: _(`downloads:actions.install`),
            }),
          e &&
            l &&
            (0, Y.jsx)(nr, {
              title: t,
              showManage: S && !b,
              onViewInLibrary: l,
              viewDestination: ke(e) ? `develop` : `library`,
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
function _r({
  items: e,
  libraryItems: t,
  catalog: n,
  onLaunch: r,
  onInstall: i,
  onViewInLibrary: a,
  onOpenManage: o,
  onUninstall: s,
}) {
  let { t: c } = K(`downloads`),
    { data: l } = yt(),
    u = ct(),
    d = at(e.some((e) => e.key.startsWith(`ue:`)));
  return (0, Y.jsx)(Y.Fragment, {
    children: e.map((e, f) => {
      let p = e.source === `fabUe` || e.source === `fabBlob`,
        m = p ? void 0 : t?.find((t) => R(t.appId) === e.key),
        h = m ? n[m.appId.itemId] : void 0,
        g = e.key.startsWith(`ue:`) ? (e.key.split(`:`).pop() ?? null) : null,
        _ = e.key.split(`:`)[0] ?? ``,
        v = P(_) ? me(_) : null,
        y = m
          ? ye(m, h)
          : (e.titleCache ??
            (g ? (d(g, `installed`) ?? ot(g)) : null) ??
            v ??
            e.key.split(`:`).pop() ??
            e.key),
        b = m ? De(h) : (e.imageUrlCache ?? (g ? u(g, `installed`) : null) ?? (P(_) ? te() : null)),
        x = !p && Ze(y) ? Me(e.key) : null,
        S = x ? Re(x, { libraryItems: t, catalog: n, installedGames: l }) : null,
        C = (S && Ye(S, c)) ?? y,
        w = S && Le(S, c),
        E = b ?? S?.imageUrl ?? null,
        D = p || m ? null : Qe(e.key),
        O = m?.appId ?? D,
        k = !h || !be(h) || Ee(h),
        ee = h != null && !be(h),
        A =
          e.source === `fabUe` && e.listingUid ? () => T.getState().openModal(e.listingUid) : null,
        ne =
          p && e.listingUid
            ? () => {
                mt(`fab_egl_reveal_listing_by_uid`, { uid: e.listingUid }).catch(() => {});
              }
            : null,
        re = Me(e.key);
      return (0, Y.jsxs)(
        `div`,
        {
          children: [
            f > 0 && (0, Y.jsx)(`hr`, { className: $.rowDivider }),
            (0, Y.jsx)(gr, {
              appId: O,
              title: C,
              titleHint: w,
              imageUrl: E,
              completedAt: e.completedAt,
              launchAllowed: k,
              onLaunch: O ? () => void r(O, C) : null,
              onInstall: O && !D ? () => i(O) : null,
              onViewInLibrary: O ? () => a(O) : null,
              onOpenManage: O && !D ? () => o(O) : null,
              onUninstall: O && !D ? () => s(O) : null,
              uninstallKindAllowed: ee,
              onAddToProject: A,
              onReveal: ne,
            }),
            re &&
              (0, Y.jsx)(ln, {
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
var vr = (0, q.memo)(br),
  yr = (0, q.memo)(xr);
function br({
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
  let { t: l } = K([`common`, `downloads`]);
  return (0, Y.jsxs)(`div`, {
    className: $.section,
    children: [
      (0, Y.jsxs)(`div`, {
        className: $.sectionHeading,
        children: [
          (0, Y.jsxs)(`div`, {
            className: $.sectionHeadingLeft,
            children: [
              (0, Y.jsx)(`span`, { children: l(`downloads:sections.recentlyUpdated`) }),
              e.length > 1 &&
                (0, Y.jsx)(`span`, {
                  className: $.sectionCount,
                  "data-testid": `downloads-recently-updated-count`,
                  children: e.length,
                }),
            ],
          }),
          (0, Y.jsx)(`div`, {
            className: $.sectionHeadingRight,
            children: (0, Y.jsx)(`button`, {
              type: `button`,
              className: $.sectionHeadingLink,
              onClick: c,
              "aria-label": l(`downloads:aria.clearCompleted`),
              "data-testid": `downloads-clear-completed`,
              children: l(`downloads:actions.clearRecent`),
            }),
          }),
        ],
      }),
      (0, Y.jsx)(`div`, {
        className: $.sectionCard,
        children: (0, Y.jsx)(_r, {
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
  let { t: l } = K([`common`, `downloads`]),
    [d, f] = (0, q.useState)(!1),
    p = `downloads-history-heading`,
    m = `downloads-history-panel`;
  return (0, Y.jsxs)(`div`, {
    className: $.section,
    "data-testid": `downloads-history-section`,
    children: [
      (0, Y.jsxs)(`div`, {
        className: $.sectionHeading,
        children: [
          (0, Y.jsxs)(`button`, {
            type: `button`,
            className: $.sectionHeadingToggle,
            onClick: () => f((e) => !e),
            "aria-expanded": d,
            "aria-controls": m,
            id: p,
            "data-testid": `downloads-history-toggle`,
            children: [
              (0, Y.jsx)(`span`, { children: l(`downloads:sections.downloadHistory`) }),
              e.length > 1 &&
                (0, Y.jsx)(`span`, {
                  className: $.sectionCount,
                  "data-testid": `downloads-history-count`,
                  children: e.length,
                }),
            ],
          }),
          (0, Y.jsxs)(`div`, {
            className: $.sectionHeadingRight,
            children: [
              d &&
                (0, Y.jsx)(`button`, {
                  type: `button`,
                  className: $.sectionHeadingLink,
                  onClick: c,
                  "aria-label": l(`downloads:aria.clearHistory`),
                  "data-testid": `downloads-clear-history`,
                  children: l(`downloads:actions.clearHistoryForever`),
                }),
              (0, Y.jsx)(`button`, {
                type: `button`,
                className: $.sectionHeadingChevronButton,
                onClick: () => f((e) => !e),
                "aria-expanded": d,
                "aria-controls": m,
                "aria-labelledby": p,
                "data-testid": `downloads-history-chevron`,
                children: (0, Y.jsx)(`span`, {
                  className: `${$.sectionHeadingChevron}${d ? ` ${$.sectionHeadingChevronOpen}` : ``}`,
                  "aria-hidden": `true`,
                  children: (0, Y.jsx)(u, { width: 16, height: 16 }),
                }),
              }),
            ],
          }),
        ],
      }),
      d &&
        (0, Y.jsx)(`section`, {
          className: $.sectionCard,
          id: m,
          "aria-labelledby": p,
          children: (0, Y.jsx)(_r, {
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
function Sr() {
  let { t: e } = K([`common`, `downloads`]);
  return (0, Y.jsx)(`div`, {
    className: $.emptyState,
    "data-testid": L.downloadsList.emptyState,
    children: (0, Y.jsxs)(`div`, {
      className: $.emptyContent,
      children: [
        (0, Y.jsx)(p, { width: 32, height: 32, className: $.emptyIcon }),
        (0, Y.jsxs)(`div`, {
          className: $.emptyText,
          children: [
            (0, Y.jsx)(t, {
              variant: `body-lg`,
              weight: `bold`,
              as: `p`,
              children: e(`downloads:empty.title`),
            }),
            (0, Y.jsx)(t, {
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
var Cr = 1428;
function wr(e) {
  let [t, n] = (0, q.useState)(!1);
  return (
    (0, q.useLayoutEffect)(() => {
      let t = e.current;
      if (!t) return;
      let r = (e) =>
        n((t) => {
          let n = e <= Cr;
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
async function Tr() {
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
      ...z(e),
      context: { error: e instanceof Error ? e.message : String(e) },
    });
  }
}
function Er({ visibilityToken: e = 0 } = {}) {
  let { t } = K([`common`, `downloads`]),
    { t: n } = K(`downloads`),
    r = At(),
    i = jt(),
    a = Dt((e) => e.clearCompleted),
    o = Ge((e) => e.archive),
    s = Ge((e) => e.clearHistory),
    c = (0, q.useCallback)(() => {
      s(), Ae({ kind: `history-cleared` });
    }, [s]),
    u = Ge((e) => e.history),
    { launchGame: d } = St(),
    p = Ve(),
    m = (0, q.useCallback)(() => {
      p || (i.key === "default" ? r(fe(), { replace: !0 }) : r(-1));
    }, [r, i.key, p]);
  (0, q.useEffect)(() => {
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
      queueTopology: S,
      fabDisplay: C,
      completedDisplay: T,
    } = wt(),
    E = (0, q.useMemo)(() => {
      let e = new Set(g);
      return h.filter((t) => !e.has(R(t.appId)));
    }, [h, g]),
    { data: D } = Ct(),
    { data: ee } = yt(),
    A = pe((e) => e.catalog),
    ne = at(E.some((e) => e.appId.namespaceId === `ue`)),
    { openManage: ie, requestUninstall: j, manageDialog: oe } = ae(),
    { game: se, open: ce, close: le } = x(),
    M = (0, q.useCallback)(
      (e) => {
        let t = R(e);
        return D?.find((e) => R(e.appId) === t);
      },
      [D],
    ),
    ue = (0, q.useCallback)(
      (e) => {
        let t = R(e);
        if (ke(e)) {
          if (p) {
            (async () => {
              await Tr();
              try {
                await Je(t);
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
          Fe(e).then((e) => r(e));
          return;
        }
        if (p) {
          (async () => {
            await Tr();
            try {
              await He(t);
            } catch (e) {
              F(`warn`, `Download.Window.OpenLibraryRequestFailed`, `open-library request failed`, {
                ...z(e),
                context: { target: t, error: e instanceof Error ? e.message : String(e) },
              });
            }
          })();
          return;
        }
        let n = Oe(t, D, A);
        r(je(n, { trigger: `downloads` }));
      },
      [r, D, A, p],
    ),
    de = (0, q.useCallback)(
      (e) => {
        let t = M(e);
        t && ie(t);
      },
      [M, ie],
    ),
    N = (0, q.useCallback)(
      (e) => {
        let t = M(e);
        t
          ? j(t)
          : F(
              `debug`,
              `Download.UninstallItemUnresolved`,
              `row Uninstall chosen, no library item`,
              { app_id: R(e) },
            );
      },
      [M, j],
    ),
    he = (0, q.useCallback)(
      (e) => {
        let t = M(e);
        t && ce(t);
      },
      [M, ce],
    ),
    ge = JSON.stringify(h.flatMap((e) => (e.buildVersion ? [[R(e.appId), e.buildVersion]] : []))),
    _e = (0, q.useMemo)(() => new Map(JSON.parse(ge)), [ge]),
    I = (0, q.useCallback)(
      (e) => {
        let t = (e) => ({ title: e, titleHint: null }),
          r = R(e),
          i = C[r];
        if (i?.title) return t(i.title);
        let a = D?.find((e) => R(e.appId) === r);
        if (!a) {
          if (e.namespaceId === `ue`) return t(ne(e.appName) ?? ot(e.appName));
          if (P(e.namespaceId)) return t(me(e.namespaceId) ?? e.appName);
        }
        let o = a ? ye(a, A[a.appId.itemId]) : e.appName;
        if (!Ze(o)) return t(o);
        let s = Re(e, { libraryItems: D, catalog: A, installedGames: ee, liveVersion: _e.get(r) });
        return s ? { title: Ye(s, n) ?? o, titleHint: Le(s, n) } : t(o);
      },
      [D, A, C, ee, _e, n, ne],
    ),
    ve = Ue((e) => e.byApp),
    be = ct(),
    xe = (0, q.useCallback)(
      (e) => {
        let t = R(e),
          n = ve[t]?.localUrl;
        if (n) return n;
        let r = C[t];
        if (r?.imageUrl) return r.imageUrl;
        let i = D?.find((e) => R(e.appId) === t);
        if (!i) {
          if (e.namespaceId === `ue`) return be(e.appName);
          if (P(e.namespaceId)) return te();
        }
        let a = i ? De(A[i.appId.itemId]) : null;
        if (a) return a;
        let o = r?.title || (i ? ye(i, A[i.appId.itemId]) : e.appName);
        return Ze(o)
          ? (Re(e, { libraryItems: D, catalog: A, installedGames: ee })?.imageUrl ?? null)
          : null;
      },
      [ve, D, A, C, ee, be],
    ),
    Se = E.filter((e) => e.status === `uninstalling`),
    Ce = E.filter((e) => e.status !== `uninstalling`),
    we = (0, q.useMemo)(() => ({ activeDownloads: h, queueTopology: S }), [h, S]),
    Te = Ot(we),
    B = (0, q.useMemo)(() => new Map(Ce.map((e) => [Et(e), e])), [Ce]),
    V = Te ? (B.get(Te) ?? null) : null,
    Ee = V ? { paused: V.status === `paused` } : null,
    H = (0, q.useMemo)(
      () =>
        Tt(we)
          .map((e) => B.get(e.key))
          .filter((e) => e !== void 0),
      [we, B],
    ),
    Ne = (0, q.useMemo)(() => H.map(Et), [H]),
    Pe = (0, q.useMemo)(
      () => new Set(S.queued.filter((e) => e.heldForDiskSpace).map((e) => e.key)),
      [S],
    ),
    Xe = (0, q.useMemo)(
      () =>
        new Map(
          [...S.queued, ...S.awaitingResume].flatMap((e) =>
            e.diskWait ? [[e.key, e.diskWait]] : [],
          ),
        ),
      [S],
    ),
    Qe = V ? Et(V) : null,
    U = Wn({
      queueKeys: Ne,
      activeKey: Qe,
      appIdOf: (0, q.useCallback)((e) => B.get(e)?.appId ?? null, [B]),
    }),
    W = (0, q.useMemo)(() => {
      let e = new Map(H.map((e) => [Et(e), e]));
      return U.orderQueue(Ne)
        .map((t) => e.get(t))
        .filter((e) => e != null);
    }, [U, Ne, H]),
    $e = (0, q.useCallback)((e) => I(e).title, [I]),
    et = ir(V ? R(V.appId) : ``),
    tt = Mt(),
    nt = et && tt,
    rt = V ? R(V.appId) : null,
    G = rt ? ve[rt] : void 0,
    it = V ? xe(V.appId) : null,
    st = G?.localUrl ?? it,
    lt = k(G ? null : st),
    ut = G && G.palette.length > 0 ? G.palette : lt;
  (0, q.useEffect)(() => {
    for (let e of E) We(e.appId, A[e.appId.itemId]);
  }, [E, A]);
  let [dt, ft] = O(ut),
    mt = { "--art-c1": dt, "--art-c2": ft },
    ht = (0, q.useMemo)(
      () =>
        g.map((e) => {
          let t = T[e];
          return {
            key: e,
            completedAt: v[e],
            source: t?.source,
            titleCache: t?.title,
            imageUrlCache: t?.imageUrl ?? null,
            listingUid: t?.listingUid,
          };
        }),
      [g, v, T],
    ),
    _t = (0, q.useMemo)(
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
    vt = (0, q.useCallback)(() => {
      let e = g.map((e) => {
        let t = T[e],
          n = D?.find((t) => R(t.appId) === e),
          r = n ? A[n.appId.itemId] : void 0;
        return {
          key: e,
          completedAt: v[e] ?? Date.now(),
          titleCache: t?.title ?? (n ? ye(n, r) : void 0),
          imageUrlCache: t?.imageUrl ?? (n ? De(r) : void 0),
          source: t?.source,
          listingUid: t?.listingUid,
        };
      });
      o(e), a(), Ae({ kind: `archived`, entries: e });
    }, [g, v, T, D, A, o, a]),
    bt = V != null || W.length > 0 || Se.length > 0;
  (0, q.useEffect)(() => {
    gt(`downloads`), pt(`downloads`);
  }, []);
  let xt = (0, q.useCallback)(() => {
      p
        ? (async () => {
            await Be(), await Ie();
          })()
        : qe().then((e) => {
            e && m();
          });
    }, [p, m]),
    kt = (0, q.useCallback)(() => {
      p
        ? (async () => {
            await Tr();
            try {
              await Ke();
            } catch (e) {
              F(
                `warn`,
                `Download.Window.OpenSettingsRequestFailed`,
                `open-settings request failed`,
                { ...z(e), context: { error: e instanceof Error ? e.message : String(e) } },
              );
            }
          })()
        : w({ pane: `downloads` });
    }, [p]),
    J = tn()
      ? JSON.stringify([
          ...[...Se, ...(V ? [V] : []), ...W].map((e) => ({
            appId: e.appId,
            title: I(e.appId).title,
            liveBuildVersion: e.buildVersion ?? null,
          })),
          ...[...ht, ..._t].flatMap((e) => {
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
    Nt = (0, q.useMemo)(() => JSON.parse(J), [J]),
    Pt = (0, q.useMemo)(
      () =>
        (0, Y.jsx)(b, {
          title: t(`downloads:pageTitle`),
          className: $.stickyPageHeader,
          rightSlot: (0, Y.jsxs)(`div`, {
            className: $.headerActions,
            children: [
              (0, Y.jsx)(mn, { rows: Nt }),
              (0, Y.jsx)(`button`, {
                type: `button`,
                className: $.headerActionButton,
                onClick: kt,
                "aria-label": t(`downloads:header.settingsAria`),
                title: t(`downloads:header.settingsAria`),
                "data-testid": L.downloadsList.headerSettings,
                children: (0, Y.jsx)(f, { width: 24, height: 24 }),
              }),
              (0, Y.jsx)(`button`, {
                type: `button`,
                className: $.headerActionButton,
                onClick: xt,
                "aria-label": t(
                  p ? `downloads:header.collapseAria` : `downloads:header.detachAria`,
                ),
                title: t(p ? `downloads:header.collapseAria` : `downloads:header.detachAria`),
                "data-testid": p ? L.downloadsList.headerCollapse : L.downloadsList.headerDetach,
                children: p
                  ? (0, Y.jsx)(_, { width: 24, height: 24 })
                  : (0, Y.jsx)(l, { width: 24, height: 24 }),
              }),
            ],
          }),
        }),
      [t, kt, xt, p, Nt],
    ),
    Ft = (0, q.useRef)(null),
    It = wr(Ft),
    Lt = (0, Y.jsxs)(`div`, {
      className: $.section,
      children: [
        (0, Y.jsx)(`div`, {
          className: $.sectionHeading,
          children: (0, Y.jsx)(`div`, {
            className: $.sectionHeadingLeft,
            children: (0, Y.jsx)(`span`, { children: t(`downloads:panels.downloadSpeed`) }),
          }),
        }),
        (0, Y.jsx)(`div`, {
          className: $.sectionCard,
          children: (0, Y.jsx)(Hn, {
            networkBps: V ? re(V) : 0,
            diskReadBps: V?.diskReadBps ?? 0,
            diskWriteBps: V?.diskWriteBps ?? 0,
            status: V?.status ?? `queued`,
            standaloneVerify: V?.status === `verifying` && (V?.totalDownloadBytes ?? 0) <= 0,
          }),
        }),
        (0, Y.jsx)(`div`, {
          className: $.sectionHeading,
          children: (0, Y.jsx)(`div`, {
            className: $.sectionHeadingLeft,
            children: (0, Y.jsx)(`span`, { children: t(`downloads:storage.title`) }),
          }),
        }),
        (0, Y.jsx)(Cn, {}),
      ],
    });
  return (0, Y.jsxs)(`div`, {
    className: $.downloadsPage,
    "data-component": `DownloadsPage`,
    "data-testid": L.pages.downloads,
    children: [
      (0, Y.jsxs)(`div`, {
        className: $.scrollArea,
        ref: Ft,
        children: [
          Pt,
          (0, Y.jsxs)(`div`, {
            className: $.layout,
            children: [
              (0, Y.jsxs)(`section`, {
                className: $.mainColumn,
                children: [
                  !bt && (0, Y.jsx)(Sr, {}),
                  Se.map((t) =>
                    (0, Y.jsx)(
                      `div`,
                      {
                        className: $.activeBlock,
                        "data-testid": L.downloadsList.uninstallingItem,
                        children: (0, Y.jsx)(pr, {
                          download: t,
                          ...I(t.appId),
                          imageUrl: xe(t.appId),
                          onViewInLibrary: ue,
                          onOpenManage: de,
                          resolveActionTitle: $e,
                          visibilityToken: e,
                        }),
                      },
                      R(t.appId),
                    ),
                  ),
                  (V || W.length > 0) &&
                    (0, Y.jsxs)(`div`, {
                      className: `${$.activeBlock}${nt ? ` ${$.entering}` : ``}${V && W.length > 0 ? ` ${$.hasQueued}` : ``}`,
                      style: mt,
                      "data-testid": L.downloadsList.root,
                      children: [
                        V &&
                          (0, Y.jsx)(
                            Vt,
                            {
                              variant: ar,
                              colors: ut ?? void 0,
                              paused: V.status === `paused` || V.status === `waitingForNetwork`,
                              subtle: !0,
                              animateIn: nt,
                            },
                            `aurora-${R(V.appId)}`,
                          ),
                        V &&
                          (0, Y.jsx)(
                            `span`,
                            { className: $.edgeGlow, "aria-hidden": `true` },
                            `glow-${R(V.appId)}`,
                          ),
                        V &&
                          (0, Y.jsx)(`div`, {
                            className: `${$.activeDropZone}${U.dropIndicator?.kind === `active` ? ` ${$.activeDropTarget}` : ``}`,
                            draggable: U.activeCardProps.draggable,
                            onDragStart: U.activeCardProps.onDragStart,
                            onDragEnter: U.activeCardProps.onDragEnter,
                            onDragOver: U.activeCardProps.onDragOver,
                            onDrop: U.activeCardProps.onDrop,
                            onDragEnd: U.activeCardProps.onDragEnd,
                            children: (0, Y.jsx)(
                              pr,
                              {
                                download: V,
                                ...I(V.appId),
                                imageUrl: st,
                                source: C[R(V.appId)]?.source,
                                onViewInLibrary: ue,
                                onOpenManage: de,
                                resolveActionTitle: $e,
                                visibilityToken: e,
                              },
                              R(V.appId),
                            ),
                          }),
                        W.length > 0 &&
                          (0, Y.jsxs)(Y.Fragment, {
                            children: [
                              (0, Y.jsx)(`div`, {
                                className: $.sectionHeading,
                                children: (0, Y.jsxs)(`div`, {
                                  className: $.sectionHeadingLeft,
                                  children: [
                                    (0, Y.jsx)(`span`, {
                                      children: t(`downloads:sections.queued`),
                                    }),
                                    W.length > 1 &&
                                      (0, Y.jsx)(`span`, {
                                        className: $.sectionCount,
                                        "data-testid": `downloads-queued-count`,
                                        children: W.length,
                                      }),
                                  ],
                                }),
                              }),
                              (0, Y.jsx)(`div`, {
                                className: $.sectionCard,
                                children: W.map((e, t) => {
                                  let n = Et(e),
                                    {
                                      canMoveUp: r,
                                      canMoveToTop: i,
                                      canMoveDown: a,
                                      canDownloadNow: o,
                                    } = lr(t, W.length, Qe !== null),
                                    s = U.draggingKey === n,
                                    c =
                                      U.dropIndicator?.kind === `queue` &&
                                      U.dropIndicator.index === t,
                                    l =
                                      U.dropIndicator?.kind === `queue` &&
                                      U.dropIndicator.index === W.length &&
                                      t === W.length - 1;
                                  return (0, Y.jsxs)(
                                    `div`,
                                    {
                                      className: $.queueRowDnd,
                                      ...U.queueRowProps(t, n),
                                      children: [
                                        t > 0 && (0, Y.jsx)(`hr`, { className: $.rowDivider }),
                                        c &&
                                          (0, Y.jsx)(`div`, {
                                            className: `${$.queueDropLine}${t === 0 ? ` ${$.queueDropLineFirst}` : ``}`,
                                            "aria-hidden": `true`,
                                          }),
                                        l &&
                                          (0, Y.jsx)(`div`, {
                                            className: `${$.queueDropLine} ${$.queueDropLineEnd}`,
                                            "aria-hidden": `true`,
                                          }),
                                        (0, Y.jsxs)(`div`, {
                                          className: `${$.queueRowInner}${s ? ` ${$.queueRowDragging}` : ``}${t === W.length - 1 ? ` ${$.queueRowInnerLast}` : ``}`,
                                          children: [
                                            (0, Y.jsx)(hr, {
                                              download: e,
                                              ...I(e.appId),
                                              imageUrl: xe(e.appId),
                                              showManage: !1,
                                              queueIndex: t,
                                              canMoveUp: r,
                                              canMoveToTop: i,
                                              canMoveDown: a,
                                              canDownloadNow: o,
                                              onMoveTo: (e, t) => U.moveTo(n, t),
                                              onForceToTop: () => U.promoteToTop(n),
                                              onViewInLibrary: ue,
                                              onOpenManage: de,
                                              waitingOn: Ee,
                                              waitingForTitle: e.operation?.waitingFor
                                                ? I(e.operation.waitingFor).title
                                                : null,
                                              waitingForDiskSpace:
                                                e.status === `waitingForDiskSpace` || Pe.has(n),
                                              diskWait: Xe.get(n) ?? null,
                                              resolveActionTitle: $e,
                                            }),
                                            (0, Y.jsx)(`div`, {
                                              className: $.queueGrabber,
                                              "aria-hidden": `true`,
                                              children: (0, Y.jsx)(y, { width: 24, height: 24 }),
                                            }),
                                          ],
                                        }),
                                        (0, Y.jsx)(ln, {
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
                  It && (0, Y.jsx)(`aside`, { className: $.sidebarColumn, children: Lt }),
                  ht.length > 0 &&
                    (0, Y.jsx)(vr, {
                      items: ht,
                      libraryItems: D,
                      catalog: A,
                      onLaunch: d,
                      onInstall: he,
                      onViewInLibrary: ue,
                      onOpenManage: de,
                      onUninstall: N,
                      onClear: vt,
                    }),
                  _t.length > 0 &&
                    (0, Y.jsx)(yr, {
                      items: _t,
                      libraryItems: D,
                      catalog: A,
                      onLaunch: d,
                      onInstall: he,
                      onViewInLibrary: ue,
                      onOpenManage: de,
                      onUninstall: N,
                      onClear: c,
                    }),
                ],
              }),
              !It && (0, Y.jsx)(`aside`, { className: $.sidebarColumn, children: Lt }),
            ],
          }),
        ],
      }),
      oe,
      se && (0, Y.jsx)(ze, { game: se, isOpen: !0, onClose: le, surface: `downloads` }),
    ],
  });
}
export {
  Er as DownloadsPage,
  dr as MetaRow,
  Cr as SINGLE_COLUMN_MAX_WIDTH,
  lr as queueMoveOptions,
  mr as queuedRowStatusKey,
};
//# sourceMappingURL=DownloadsPage.js.map
