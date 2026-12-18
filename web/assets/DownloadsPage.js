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
import { P as t, R as n, c as r, k as i, y as a } from "./eds.js";
import {
  A as o,
  C as s,
  Dt as c,
  Et as l,
  I as u,
  Jt as d,
  Rt as f,
  Tt as p,
  Ut as m,
  n as h,
  ut as g,
  wt as _,
  yt as v,
  zt as y,
} from "./icons.js";
import { t as b } from "./PageHeader.js";
import {
  A as x,
  D as S,
  En as C,
  Gi as w,
  Ji as T,
  Lr as E,
  Oi as D,
  Ui as O,
  Xn as k,
  ai as A,
  cr as ee,
  dr as j,
  fr as M,
  li as te,
  lr as ne,
  mr as N,
  oi as re,
  or as ie,
  p as ae,
  si as oe,
  sr as se,
  ui as ce,
  ur as le,
  vr as ue,
  wr as de,
} from "./main.js";
import { Q as P, _t as fe, gt as pe, yt as me } from "./useLaunchArgsPreview.js";
import { C as he, S as ge, i as _e, l as F, n as I, o as ve, r as L, u as ye } from "./global.js";
import {
  A as be,
  D as xe,
  E as Se,
  Et as Ce,
  K as we,
  Lt as Te,
  M as Ee,
  N as R,
  R as De,
  Rt as z,
  S as B,
  g as V,
  tt as Oe,
} from "./notificationStore.js";
import {
  Ct as ke,
  Ht as Ae,
  J as je,
  Kt as Me,
  Mt as Ne,
  Nt as Pe,
  Qt as Fe,
  S as H,
  St as Ie,
  Ut as Le,
  Vt as Re,
  Wt as ze,
  bt as Be,
  c as Ve,
  cn as He,
  dn as Ue,
  fn as We,
  kt as Ge,
  mn as Ke,
  pn as qe,
  tn as Je,
  vt as Ye,
  x as Xe,
  xt as Ze,
  yt as Qe,
  zt as $e,
} from "./useOpenInstallLocation.js";
import { n as et } from "./bindings.js";
import { n as tt, r as nt } from "./unwrapResult.js";
import { a as U, i as rt, n as it, r as W, t as at, u as ot } from "./useByteFormatters.js";
import { a as st, f as ct, o as lt, r as ut } from "./useEngines.js";
import { i as dt, n as ft, r as pt } from "./engineInstallRoot.js";
import { t as mt } from "./useChangeInstallDir.js";
import { B as G } from "./EdsViewModeSelect.js";
import { h as ht, n as gt, t as _t, v as vt } from "./ipc.js";
import { C as yt, b as bt, o as xt, x as St, y as Ct } from "./useBridge.js";
import { r as wt } from "./useGameLaunch.js";
import { n as Tt } from "./useLibrary.js";
import { C as Et, S as Dt, b as Ot, c as K, y as kt } from "./downloadStore.js";
import { a as At } from "./productStateStore.js";
import { t as jt } from "./settingsUiStore.js";
import { l as Mt, s as Nt } from "./hooks.js";
import { n as Pt } from "./ContextMenu.js";
function Ft() {
  let { data: e } = P(),
    t = e?.performanceProfile;
  return !t || !A(t.preset ?? `default`, re(t.customOverrides)).disableGpu;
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
  Y = ge(),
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
  let o = (0, q.useRef)(null);
  return (
    (0, q.useEffect)(() => {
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
    (0, Y.jsx)(`div`, {
      ref: o,
      "aria-hidden": `true`,
      "data-testid": `download-aurora-static`,
      className: `${J.staticAurora}${r === `wisp` ? ` ${J.staticAuroraWisp}` : ``}${i ? ` ${J.staticAuroraPaused}` : ``}`,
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
  let a = se(e ?? [], It).map(ne),
    [o, s, c] = a,
    l = !Ft();
  return T()
    ? (0, Y.jsx)(Wt, { c1: o, c2: s, c3: c, variant: t, paused: n, subtle: r })
    : (0, Y.jsxs)(`div`, {
        "aria-hidden": `true`,
        className: `${J.aurora} ${J[t]}${n ? ` ${J.paused}` : ``}${r ? ` ${J.subtle}` : ``}${i ? ` ${J.animateIn}` : ``}${l ? ` ${J.frozen}` : ``}`,
        children: [
          (t === `wisp` ? Lt : Lt.slice(0, 1)).map(([e, t, n], r) =>
            (0, Y.jsxs)(
              `span`,
              {
                "data-testid": `download-aurora-phase`,
                className: `${J.phase} ${J[`phase${r}`] ?? ``}`,
                style: { "--aurora-c1": a[e], "--aurora-c2": a[t], "--aurora-c3": a[n] },
                children: [
                  (0, Y.jsx)(`span`, { className: `${J.curtain} ${J.c1}` }),
                  (0, Y.jsx)(`span`, { className: `${J.curtain} ${J.c2}` }),
                  (0, Y.jsx)(`span`, { className: `${J.curtain} ${J.c3}` }),
                ],
              },
              r,
            ),
          ),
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
function Kt(e, t, n) {
  return `${t ? `f${n ?? ``}` : `l`}|${R(e)}`;
}
function qt(e) {
  let t = e.indexOf(`|`),
    n = e.slice(0, t),
    r = t > 0 ? Re(e.slice(t + 1)) : null;
  if (!r) return null;
  let i = n.startsWith(`f`),
    a = i && n.length > 1 ? Number(n.slice(1)) : null;
  return { appId: r, finished: i, completedAtMs: a != null && Number.isFinite(a) ? a : null };
}
var Jt = _e((e) => ({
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
  let { active: e } = D(),
    { data: t } = P();
  return e && (t?.showDownloadDebugInfo ?? !1);
}
function sn() {
  let { data: e } = P();
  return { normal: e?.downloadSpeedLimit ?? null, gameplay: e?.downloadSpeedLimitGameplay ?? null };
}
async function cn(e) {
  return tt(await et.downloadDebug({ action: `get`, rows: e }));
}
function ln() {
  let e = [...Jt((e) => e.expanded)].sort();
  return Oe({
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
    placeholderData: Ce,
    refetchInterval: 3e3,
  });
}
function un(e) {
  nt(et.downloadDebug({ action: `revealManifest`, appId: e })).catch((t) => {
    F(`warn`, `Download.DebugRevealFailed`, `reveal manifest failed`, { ...z(t), app_id: R(e) });
  });
}
async function dn(e) {
  if (!navigator.clipboard)
    return F(`warn`, `Download.DebugCopyFailed`, `clipboard unavailable`), !1;
  try {
    return await navigator.clipboard.writeText(e), !0;
  } catch (e) {
    return F(`warn`, `Download.DebugCopyFailed`, `clipboard write failed`, { ...z(e) }), !1;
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
    ? (0, Y.jsxs)(`div`, {
        className: X.section,
        children: [
          s && (0, Y.jsx)(mn, { appId: e, debugKey: o, title: t, liveBuildVersion: i }),
          (0, Y.jsx)(`div`, {
            className: X.toggleRow,
            children: (0, Y.jsxs)(`button`, {
              type: `button`,
              className: X.toggle,
              onClick: () => c(o),
              "aria-expanded": s,
              "data-expanded": s,
              "data-testid": I.downloadsList.debugToggle,
              children: [
                `Debug`,
                (0, Y.jsx)(f, {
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
function mn({ appId: e, debugKey: t, title: n, liveBuildVersion: r }) {
  let { data: i, isError: a } = ln(),
    o = i?.get(t),
    s = en(e, o, sn(), r);
  return (0, Y.jsxs)(`div`, {
    className: X.panel,
    "data-testid": I.downloadsList.debugPanel,
    children: [
      (0, Y.jsx)(_n, {
        className: X.panelCopy,
        getText: () => tn(n, s),
        testId: I.downloadsList.debugCopy,
      }),
      o === void 0 && !a
        ? (0, Y.jsx)(`span`, { className: X.status, children: `Loading…` })
        : (0, Y.jsxs)(Y.Fragment, {
            children: [
              a &&
                (0, Y.jsx)(`span`, { className: X.status, children: `Could not load debug info.` }),
              (0, Y.jsx)(`dl`, {
                className: X.rows,
                children: s.map((t) => (0, Y.jsx)(hn, { row: t, appId: e }, t.label)),
              }),
            ],
          }),
    ],
  });
}
function hn({ row: e, appId: t }) {
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(`dt`, { className: X.label, children: e.label }),
      e.kind === `manifestPath` && e.value !== `—`
        ? (0, Y.jsxs)(`dd`, {
            className: `${X.value} ${X.pathValue}`,
            children: [
              (0, Y.jsx)(gn, { path: e.value }),
              (0, Y.jsx)(r, {
                content: `Open manifest folder`,
                placement: `top`,
                children: (0, Y.jsx)(`button`, {
                  type: `button`,
                  className: X.iconButton,
                  onClick: () => un(t),
                  "aria-label": `Open manifest folder`,
                  "data-testid": I.downloadsList.debugRevealManifest,
                  children: (0, Y.jsx)(g, { width: 14, height: 14 }),
                }),
              }),
            ],
          })
        : (0, Y.jsx)(`dd`, { className: X.value, children: e.value }),
    ],
  });
}
function gn({ path: e }) {
  let [t, n] = (0, q.useState)(null),
    [r, i] = (0, q.useState)(0);
  (0, q.useEffect)(() => {
    if (!t) return;
    let e = new ResizeObserver(([e]) => i(e?.contentRect.width ?? 0));
    return e.observe(t), () => e.disconnect();
  }, [t]);
  let a = r > 0 ? Math.max(16, Math.floor(r / fn)) : e.length;
  return (0, Y.jsx)(`span`, { ref: n, className: X.pathText, title: e, children: nn(e, a) });
}
function _n({ getText: e, testId: t, className: n, disabled: i }) {
  let [a, o] = (0, q.useState)(!1);
  return (
    (0, q.useEffect)(() => {
      if (!a) return;
      let e = setTimeout(() => o(!1), 1500);
      return () => clearTimeout(e);
    }, [a]),
    (0, Y.jsx)(`span`, {
      className: n,
      children: (0, Y.jsx)(r, {
        content: `Copy debug info`,
        placement: `top`,
        children: (0, Y.jsx)(`button`, {
          type: `button`,
          className: X.iconButton,
          disabled: i,
          onClick: () => {
            Promise.resolve()
              .then(e)
              .then(dn)
              .then((e) => o(e))
              .catch((e) => {
                F(`warn`, `Download.DebugCopyFailed`, `collecting debug info failed`, { ...z(e) });
              });
          },
          "aria-label": `Copy debug info`,
          "data-testid": t,
          children: a
            ? (0, Y.jsx)(y, { width: 14, height: 14 })
            : (0, Y.jsx)(c, { width: 14, height: 14 }),
        }),
      }),
    })
  );
}
function vn({ rows: e }) {
  let n = on(),
    r = sn(),
    i = e.map((e) => Kt(e.appId, e.finished ?? !1, e.completedAt)),
    a = Jt((e) => i.length > 0 && i.every((t) => e.expanded.has(t))),
    o = Jt((e) => e.setAll);
  return n
    ? (0, Y.jsxs)(`span`, {
        className: X.headerActions,
        children: [
          (0, Y.jsx)(t, {
            variant: `secondary`,
            size: `sm`,
            disabled: e.length === 0,
            onClick: () => o(i, !a),
            "data-testid": I.downloadsList.debugExpandAll,
            "data-expanded": a,
            children: a ? `Collapse all` : `Expand all`,
          }),
          (0, Y.jsx)(_n, {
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
            testId: I.downloadsList.debugCopyAll,
          }),
        ],
      })
    : null;
}
function yn() {
  let [e, t] = (0, q.useState)(null);
  return (
    (0, q.useEffect)(() => {
      let e = !1,
        n = _t((n) => {
          e || t(n);
        });
      return (
        (async () => {
          try {
            let r = await gt(`listen_disk_space`, { action: `start`, onReading: n });
            e || t((e) => e ?? r);
          } catch (e) {
            F(`warn`, `Download.DiskSpaceListenFailed`, `listen_disk_space failed`, { ...z(e) });
          }
        })(),
        () => {
          (e = !0),
            gt(`listen_disk_space`, { action: `stop`, onReading: n }).catch((e) => {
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
  let { t } = G(`downloads`),
    r = W(),
    i = e.status;
  if (!i) return null;
  let a = Cn(e),
    o =
      i.state === `full`
        ? t(`storage.driveFull`, { drive: a, count: i.waiting })
        : i.state === `dataDriveFull`
          ? t(`storage.dataDriveFull`, { drive: a, count: i.waiting })
          : t(`storage.queuedNeed`, {
              needed: r(i.neededBytes),
              drive: a,
              free: r(e.availableBytes),
            });
  return (0, Y.jsxs)(n, {
    variant: `paragraph-sm`,
    color: `warning`,
    as: `p`,
    role: `status`,
    className: Z.driveStatus,
    "data-testid": I.downloadsList.storageDriveStatus,
    "data-state": i.state,
    children: [(0, Y.jsx)(v, { width: 14, height: 14, "aria-hidden": `true` }), o],
  });
}
function Tn({ installDir: e, onChange: n, label: r, testId: i, changeTestId: a }) {
  let { t: o } = G([`common`, `downloads`]),
    s = dt(e);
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
            children: (0, Y.jsx)(de, { children: s }),
          }),
          (0, Y.jsx)(t, {
            variant: `secondary`,
            size: `sm`,
            className: Z.changeButton,
            onClick: n,
            "data-testid": a,
            children: o(`common:actions.change`),
          }),
        ],
      }),
    ],
  });
}
function En({ disk: e, variant: t }) {
  let { t: n } = G(`downloads`),
    i = W(),
    o = rt(),
    s = Math.max(0, e.totalBytes - e.availableBytes),
    c = e.totalBytes > 0 ? s / e.totalBytes : 0,
    l = Math.round(c * 100),
    u = Sn(e, n(`storage.localDisk`)),
    d = o(s, e.totalBytes),
    f = n(`storage.usage`, { used: d.used, total: d.total }),
    p = n(`storage.free`, { free: i(e.totalBytes - s), total: i(e.totalBytes) }),
    m = `${Z.barFill} ${t === `lime` ? Z.barFillLime : Z.barFillOrange}`;
  return (0, Y.jsxs)(`div`, {
    className: Z.disk,
    "data-testid": `storage-disk`,
    children: [
      (0, Y.jsxs)(`div`, {
        className: Z.diskHeader,
        children: [
          (0, Y.jsx)(`span`, { className: Z.diskName, title: u, children: u }),
          (0, Y.jsx)(r, {
            content: f,
            children: (0, Y.jsx)(`span`, { className: Z.diskUsage, children: p }),
          }),
        ],
      }),
      (0, Y.jsx)(r, {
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
      (0, Y.jsx)(wn, { disk: e }),
    ],
  });
}
var Dn = (0, q.memo)(On);
function On() {
  let { t: e } = G(`downloads`),
    t = yn(),
    { data: n } = P(),
    r = n?.defaultInstallDir ?? ``,
    i = lt(),
    a = we(),
    o = pt({ defaultInstallDir: r, toolsInstallDir: n?.toolsInstallDir }, i ?? [], a),
    s = w((e) => O(e.items)),
    c = n !== void 0 && o.length > 0 && !ft(o, r),
    l = s === `developer` ? n !== void 0 && o.length > 0 : s === `both` && c,
    u = s !== `developer` && r.length > 0,
    d = (0, q.useMemo)(() => xn(t ?? [], r), [t, r]),
    f = (0, q.useMemo)(() => (l ? xn(t ?? [], o) : null), [t, o, l]),
    p = mt(),
    m = mt(`toolsInstallDir`, o);
  if (!t || t.length === 0) return null;
  let h = u
      ? (0, Y.jsx)(Tn, {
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
      ? (0, Y.jsx)(Tn, {
          installDir: o,
          onChange: m,
          label: e(`storage.toolsInstallLocation`),
          testId: I.storageCard.toolsInstallLocation,
          changeTestId: I.storageCard.changeToolsInstallLocation,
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
              (0, Y.jsx)(En, { disk: e, variant: t === 0 ? `lime` : `orange` }),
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
  let { data: e } = P();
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
  Un = (0, q.memo)(function ({ series: e, color: t, ariaLabel: n, labelRef: r }) {
    let i = (0, q.useRef)(null),
      a = (0, q.useRef)(null),
      o = (0, q.useRef)(120),
      s = (0, q.useRef)(In),
      c = (0, q.useCallback)(() => {
        let n = i.current;
        if (!n) return;
        let { buffer: r, pending: a } = M(e),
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
        let g = j(r.samples, r.head, r.count),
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
        let t = null,
          n = N.subscribe((e, n) => {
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
      (0, Y.jsx)(`div`, {
        ref: a,
        className: Q.sparklineCanvasWrap,
        children: (0, Y.jsx)(`canvas`, {
          ref: i,
          className: Q.sparklineCanvas,
          style: { height: Fn },
          "aria-label": n,
          role: `img`,
        }),
      })
    );
  }),
  Wn = (0, q.memo)(function ({
    icon: e,
    label: t,
    valueBps: n,
    series: r,
    color: i,
    ariaLabel: a,
    unit: o,
  }) {
    let s = U(),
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
          children: (0, Y.jsx)(Un, { series: r, color: i, ariaLabel: a, labelRef: c }),
        }),
      ],
    });
  }),
  Gn = (0, Y.jsx)(i, { name: `download`, size: `sm` }),
  Kn = (0, Y.jsx)(i, { name: `external-drive`, size: `sm` });
function qn({ networkBps: e, diskWriteBps: t, status: n, standaloneVerify: r = !1 }) {
  let { t: i } = G(`downloads`),
    a = kn(),
    o = N((e) => e.frozen);
  return n === `verifying` && r
    ? (0, Y.jsx)(`div`, {
        className: Q.seriesList,
        children: (0, Y.jsx)(`p`, { className: Q.verifyNote, children: i(`panels.verifyingNote`) }),
      })
    : (0, Y.jsxs)(`div`, {
        className: `${Q.seriesList}${o ? ` ${Q.frozen}` : ``}`,
        children: [
          (0, Y.jsx)(Wn, {
            icon: Gn,
            label: i(`panels.series.download`),
            valueBps: e,
            series: `download`,
            color: Bn,
            ariaLabel: i(`aria.speedSeriesDownload`),
            unit: a,
          }),
          (0, Y.jsx)(Wn, {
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
    ye(`User.DownloadQueueReorderRequested`, { kind: e === `promote` ? `prioritize` : e, ...B(n) }),
    nt(r).catch((n) => {
      F(
        De(n) ? `warn` : `error`,
        `Download.QueueOrderSaveFailed`,
        `queue ${e} failed; display order may not match the install queue`,
        { ...z(n), operation_kind: e, operation_id: t, context: { error: Te(n) } },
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
  let [r, i] = (0, q.useState)(null),
    [a, o] = (0, q.useState)(null),
    [s, c] = (0, q.useState)([]),
    l = (0, q.useRef)(null),
    u = (0, q.useRef)(null),
    d = (0, q.useRef)(null),
    f = (0, q.useRef)(null),
    p = (0, q.useCallback)(
      (e) => {
        if (s.length === 0) return e;
        let t = new Map(s.map((e, t) => [e, t]));
        return [...e].sort((e, n) => (t.has(e) ? t.get(e) : 1 / 0) - (t.has(n) ? t.get(n) : 1 / 0));
      },
      [s],
    ),
    m = (0, q.useCallback)(
      (e, t, r) => {
        let i = r.filter((t) => t !== e),
          a = r.indexOf(e),
          o = a !== -1 && a < t ? t - 1 : t;
        a !== Math.max(0, Math.min(o, i.length)) &&
          (i.splice(Math.max(0, Math.min(o, i.length)), 0, e),
          c(i),
          Jn(`reorder`, e, n(e), et.reorderDownload(e, Math.max(0, Math.min(o, i.length - 1)))));
      },
      [n],
    ),
    h = (0, q.useCallback)(
      (t) => {
        c((n) => [t, ...(n.length ? n : p(e)).filter((e) => e !== t)]),
          Jn(`promote`, t, n(t), et.prioritizeDownload(t));
      },
      [p, e, n],
    ),
    g = (0, q.useCallback)(
      (r, i, a) => {
        if (a && (r !== `queue` || e.includes(i))) {
          if (a.kind === `active`) {
            if (r !== `queue` || i === t) return;
            h(i);
          } else
            r === `active`
              ? Jn(`demote`, i, n(i), et.deprioritizeDownload(i))
              : m(i, a.index, p(e));
        }
      },
      [e, t, n, p, m, h],
    ),
    _ = (0, q.useRef)(g);
  (0, q.useLayoutEffect)(() => {
    _.current = g;
  }, [g]);
  let v = (0, q.useCallback)(() => {
      let e = d.current,
        t = l.current;
      e && t && (e.style.transform = `translate(${t.x}px, ${t.y}px)`);
    }, []),
    y = (0, q.useCallback)(
      (e) => {
        (d.current = e), v();
      },
      [v],
    ),
    b = (0, q.useCallback)(() => {
      let e = l.current;
      if (!e?.dragging) return;
      let t = $n(e.source, e.x, e.y);
      o((e) => (er(e, t) ? e : t));
    }, []),
    x = (0, q.useCallback)((e) => {
      f.current = e;
    }, []),
    S = (0, q.useCallback)(() => f.current, []),
    C = (0, q.useCallback)(() => {
      let e = l.current;
      return e?.dragging ? { x: e.x, y: e.y } : null;
    }, []),
    w = (0, q.useCallback)(() => {
      let e = l.current?.dragging ?? !1;
      u.current?.(), (u.current = null), (l.current = null), e && (i(null), o(null));
    }, []);
  (0, q.useEffect)(() => w, [w]),
    (0, q.useLayoutEffect)(() => {
      let t = l.current;
      t?.dragging && (t.source === `queue` && !e.includes(t.key) ? w() : b());
    }, [e, w, b]);
  let T = (0, q.useCallback)(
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
    E = (0, q.useCallback)(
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
    D = (0, q.useCallback)(
      (e, t) => {
        let n = e.dragging ? $n(e.source, t.clientX, t.clientY) : void 0;
        w(), n !== void 0 && (tr(), _.current(e.source, e.key, n));
      },
      [w],
    ),
    O = (0, q.useCallback)(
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
    k = (0, q.useCallback)(
      (n) => {
        n !== t && e.includes(n) && h(n);
      },
      [t, e, h],
    );
  return {
    draggingKey: r,
    dropIndicator: a,
    orderQueue: p,
    moveTo: (0, q.useCallback)(
      (t, r) => {
        let i = p(e);
        if (!i.includes(t)) return;
        let a = i.filter((e) => e !== t),
          o = Math.max(0, Math.min(r, a.length));
        o !== i.indexOf(t) &&
          (a.splice(o, 0, t), c(a), Jn(`reorder`, t, n(t), et.reorderDownload(t, o)));
      },
      [p, e, n],
    ),
    promoteToTop: k,
    previewRef: y,
    layoutRef: x,
    layoutElement: S,
    dragPoint: C,
    queueCardProps: Zn,
    queueRowProps: (0, q.useCallback)(
      (e, t) => ({ "data-queue-index": e, onPointerDown: (e) => O(e, `queue`, t) }),
      [O],
    ),
    activeCardProps: (0, q.useMemo)(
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
  (0, q.useEffect)(() => {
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
var cr = L(),
  $ = {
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
  lr = {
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
function ur(e, t, n) {
  return e.verb === null ? t : n(`operation.verb.${e.verb}`, { title: t });
}
function dr(e, t, n) {
  let r = e.installBytes === null ? null : t(e.installBytes);
  return r !== null && e.percent !== null
    ? n(`operation.sizeAndPercent`, { size: r, percent: e.percent })
    : r === null
      ? e.percent === null
        ? null
        : n(`status.percent`, { percent: e.percent })
      : r;
}
function fr({ download: e, title: t, resolveTitle: n }) {
  let { t: r } = G(`downloads`),
    i = at(),
    [o, s] = (0, q.useState)(!1),
    c = (0, q.useId)(),
    l = Xe(e);
  return l.length === 0
    ? null
    : (0, Y.jsxs)(`div`, {
        className: lr.actions,
        children: [
          (0, Y.jsxs)(`button`, {
            type: `button`,
            className: lr.toggle,
            onClick: () => s((e) => !e),
            "aria-expanded": o,
            "aria-controls": c,
            "aria-label": r(o ? `aria.hideActions` : `aria.showActions`, { title: t }),
            "data-testid": I.downloadsList.actionsToggle,
            children: [
              (0, Y.jsx)(`span`, {
                className: `${lr.chevron}${o ? ` ${lr.chevronOpen}` : ``}`,
                "aria-hidden": `true`,
                children: (0, Y.jsx)(f, { width: 16, height: 16 }),
              }),
              r(`operation.itemCount`, { count: l.length }),
            ],
          }),
          o &&
            (0, Y.jsx)(`ul`, {
              id: c,
              className: lr.list,
              "aria-label": r(`aria.actionsList`, { title: t }),
              "data-testid": I.downloadsList.actionsList,
              children: l.map((e) => {
                let t = n(e.appId),
                  o = ur(e, t, r),
                  s = dr(e, i, r);
                return (0, Y.jsxs)(
                  `li`,
                  {
                    className: lr.action,
                    "data-testid": I.downloadsList.actionRow,
                    "data-role": e.role,
                    "data-verb": e.verb ?? void 0,
                    children: [
                      (0, Y.jsx)(`span`, { className: lr.name, children: o }),
                      s !== null &&
                        (0, Y.jsx)(`span`, {
                          className: lr.detail,
                          "data-testid": I.downloadsList.actionDetail,
                          children: s,
                        }),
                      e.percent !== null &&
                        (0, Y.jsx)(a, {
                          className: lr.bar,
                          size: `sm`,
                          value: e.percent,
                          "aria-label": r(`aria.actionProgress`, { title: t, percent: e.percent }),
                          "data-testid": I.downloadsList.actionProgress,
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
var pr = { kebabButton: `mBzHZPz1` },
  mr = `view-in-library`,
  hr = `manage`,
  gr = `uninstall`,
  _r = `download-now`,
  vr = `move-to-top`,
  yr = `move-up`,
  br = `move-down`;
function xr({
  title: e,
  showManage: t,
  onViewInLibrary: n,
  viewDestination: i = `library`,
  onManage: a,
  onUninstall: o,
  showUninstall: s = !1,
  uninstallDisabled: c = !1,
  disabled: l = !1,
  queueMove: u,
  contextMenuRef: d,
}) {
  let { t: f } = G([`downloads`, `games`]),
    p = (0, q.useRef)(null),
    m = (0, q.useId)(),
    [h, g] = (0, q.useState)(!1),
    [v, y] = (0, q.useState)(null),
    [b, x] = (0, q.useState)([]),
    S = (0, q.useCallback)(() => {
      let e = [];
      return (
        u &&
          (u.canDownloadNow && e.push({ label: f(`rowActions.downloadNow`), action: _r }),
          e.push(
            { label: f(`rowActions.moveToTop`), action: vr, disabled: !u.canMoveToTop },
            { label: f(`rowActions.moveUp`), action: yr, disabled: !u.canMoveUp },
            { label: f(`rowActions.moveDown`), action: br, disabled: !u.canMoveDown },
            { label: ``, action: `__sep_move__`, separator: !0 },
          )),
        e.push({
          label: f(i === `develop` ? `rowActions.viewInDevelop` : `rowActions.viewInLibrary`),
          action: mr,
        }),
        t && a && e.push({ label: f(`games:actions.manage`), action: hr }),
        s &&
          o &&
          e.push(
            { label: ``, action: `__sep_uninstall__`, separator: !0 },
            { label: f(`games:actions.uninstall`), action: gr, danger: !0, disabled: c },
          ),
        e
      );
    }, [t, a, s, o, c, i, u, f]),
    C = (0, q.useCallback)(
      (e) => {
        x(S()), y(e), g(!0);
      },
      [S],
    ),
    w = (0, q.useCallback)(() => {
      let e = p.current;
      if (!e) return;
      let t = e.getBoundingClientRect();
      C({ x: t.right, y: t.bottom + 8 });
    }, [C]);
  d &&
    (d.current = l
      ? null
      : (e) => {
          e.preventDefault(), C({ x: e.clientX, y: e.clientY });
        });
  let T = (0, q.useCallback)(
      (e) => {
        switch (e) {
          case mr:
            n();
            break;
          case hr:
            a?.();
            break;
          case gr:
            o?.();
            break;
          case _r:
            u?.onDownloadNow();
            break;
          case vr:
            u?.onMoveToTop();
            break;
          case yr:
            u?.onMoveUp();
            break;
          case br:
            u?.onMoveDown();
        }
      },
      [n, a, o, u],
    ),
    E = (0, q.useCallback)(() => {
      g(!1), y(null), p.current?.focus({ preventScroll: !0 });
    }, []);
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(r, {
        content: f(`games:actions.options`),
        placement: `top`,
        children: (0, Y.jsx)(`button`, {
          ref: p,
          type: `button`,
          className: pr.kebabButton,
          "aria-label": f(`rowActions.moreActions`, { title: e }),
          "aria-haspopup": `menu`,
          "aria-expanded": h,
          "aria-controls": h ? m : void 0,
          onClick: w,
          disabled: l,
          "data-testid": I.downloadsList.rowKebab,
          children: (0, Y.jsx)(_, { width: 20, height: 20 }),
        }),
      }),
      h &&
        v &&
        (0, Y.jsx)(Pt, { id: m, items: b, position: v, align: `end`, onAction: T, onClose: E }),
    ],
  });
}
var Sr = new Set();
function Cr(e) {
  let t = (0, q.useRef)({ key: ``, entering: !1 });
  t.current.key !== e && (t.current = { key: e, entering: e !== `` && !Sr.has(e) });
  let n = t.current.entering;
  return (
    (0, q.useEffect)(() => {
      e && n && Sr.add(e);
    }, [e, n]),
    n
  );
}
var wr = `wisp`,
  Tr = new Set([`downloading`, `repairing`]),
  Er = new Set([
    `preparing`,
    `downloading`,
    `installing`,
    `verifying`,
    `repairing`,
    `paused`,
    `waitingForNetwork`,
    `uninstalling`,
  ]);
function Dr({
  label: e,
  tooltip: t,
  onClick: n,
  disabled: i,
  disabledReason: a,
  variant: o = `solid`,
  children: s,
  testId: c,
}) {
  let l = o === `ghost` ? `${$.iconButton} ${$.iconButtonGhost}` : $.iconButton;
  return (0, Y.jsx)(r, {
    content: i && a ? a : t,
    placement: `top`,
    children: (0, Y.jsx)(`button`, {
      type: `button`,
      className: l,
      onClick: n,
      disabled: i,
      "aria-label": e,
      "aria-description": i ? a : void 0,
      "data-testid": c,
      children: s,
    }),
  });
}
function Or(e, t, n) {
  return { canMoveUp: e > 0, canMoveToTop: e > 0, canMoveDown: e < t - 1, canDownloadNow: n };
}
function kr({ value: e, total: t }) {
  return `${e} / ${t}`;
}
function Ar({ download: e }) {
  let { t } = G(`downloads`),
    n = it(),
    r = at(),
    a = (e, t) => kr(n(e, t)),
    o = St(e) ? t(`meta.sizeUnknown`) : a(e.bytesDownloaded, e.totalDownloadBytes),
    s = e.totalInstallBytes > 0 ? a(e.bytesInstalled, e.totalInstallBytes) : r(e.bytesInstalled),
    c = bt(e),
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
                children: (0, Y.jsx)(i, { name: `download`, size: `sm` }),
              }),
              (0, Y.jsx)(`span`, { className: $.metaLabel, children: t(`meta.downloaded`) }),
              (0, Y.jsx)(`span`, {
                className: $.metaValue,
                "data-testid": I.downloadsList.metaDownloaded,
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
                children: (0, Y.jsx)(i, { name: `external-drive`, size: `sm` }),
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
function jr({ title: e, hint: t }) {
  return t
    ? (0, Y.jsx)(r, {
        content: t,
        className: $.rowTitleTooltip,
        children: (0, Y.jsx)(`span`, { className: $.rowTitle, "aria-description": t, children: e }),
      })
    : (0, Y.jsx)(`span`, { className: $.rowTitle, children: e });
}
function Mr({
  download: e,
  title: t,
  titleHint: n,
  imageUrl: r,
  source: i,
  onViewInLibrary: s,
  onOpenManage: c,
  resolveActionTitle: l,
  visibilityToken: d = 0,
}) {
  let { t: f, i18n: p } = G([`common`, `downloads`]),
    m = at(),
    { pauseDownload: g, resumeDownload: _, cancelDownload: v } = je(),
    y = e.status === `paused`,
    b = e.status === `waitingForNetwork`,
    x = y || b,
    S = e.operation?.driveNotResponding === !0,
    C = e.operation?.retryingChunk === !0,
    w = x || S || C,
    T = e.status === `verifying`,
    E = yt(e),
    D = T && E.kind === `emptyTransfer`,
    O = T && !D,
    k = E.kind === `unknownTotal`,
    A = e.status === `repairing`,
    ee = e.status === `preparing`,
    j = e.status === `finalizing`,
    M = e.status === `installing`,
    ne = M && !((e.totalAssembleBytes ?? 0) > 0),
    N = e.status === `uninstalling`,
    re = i === `fabUe` || i === `fabBlob`,
    ie = E.kind === `fileCount` && E.counted,
    ae = E.kind === `fileCount` ? E.percent : 0,
    oe = N && e.totalInstallBytes > 0,
    se = ce(y && e.pauseDraining === !0),
    le = e.status === `queued`,
    ue = le || e.status === `waitingForExit` || e.status === `waitingForDiskSpace` || b,
    de = e.bytesVerified != null && e.totalDownloadBytes <= 0,
    P = N
      ? `downloads:status.uninstalling`
      : ee
        ? `downloads:status.preparing`
        : T
          ? `downloads:status.verifying`
          : A
            ? `downloads:status.repairing`
            : j
              ? `downloads:status.finalizing`
              : M
                ? `downloads:status.installingFiles`
                : y
                  ? se
                    ? `downloads:status.pausing`
                    : `downloads:status.paused`
                  : ue
                    ? Nr(e.status, de)
                    : `downloads:status.downloading`,
    fe = S ? `downloads:status.driveNotResponding` : C ? `downloads:status.retryingChunk` : P,
    pe = f(fe),
    me = Ct(e),
    he = me.fraction ?? 0,
    ge = `${R(e.appId)}:${d}:${k ? `unknown` : `known`}:${me.phase}`,
    { barRef: _e, ariaPercentage: ve } = te(he, e.status === `completed` || j, w, ge),
    [L, ye] = (0, q.useState)(!1),
    be = (0, q.useRef)(d);
  (0, q.useLayoutEffect)(() => {
    be.current !== d && ((be.current = d), ye(!0));
  }, [d]),
    (0, q.useEffect)(() => {
      if (!L) return;
      let e = requestAnimationFrame(() => ye(!1));
      return () => cancelAnimationFrame(e);
    }, [L]);
  let xe =
      Tr.has(e.status) && !y && !S && !C && !k
        ? ot(e.etaSeconds, p.language, {
            calculating: f(`downloads:eta.calculating`),
            complete: f(`downloads:eta.complete`),
          })
        : null,
    Se = T && me.percent !== null,
    Ce = Se ? (me.percent ?? 0) : 0,
    we = me.percent,
    Ee = ee ? we === null : k || ne || T,
    De = Er.has(e.status) ? we : null,
    B = () => {
      T
        ? gt(`cancel_verify`, { appId: e.appId }).catch((t) => {
            F(`warn`, `Download.VerifyCancelFailed`, `cancel_verify failed`, {
              ...z(t),
              app_id: R(e.appId),
              context: { error: Te(t) },
            });
          })
        : v(e.appId, e.operation?.operationId, `downloads_page`);
    },
    V = (!T || O) && !N,
    Oe = !N && (x || le || D || O),
    ke = O,
    Ae = j || ke,
    Me = f(y ? `downloads:aria.resumeDownload` : `downloads:aria.pauseDownload`, { title: t }),
    Ne = f(T ? `downloads:aria.cancelVerifyFor` : `downloads:aria.cancelDownloadFor`, { title: t });
  return (0, Y.jsxs)(`section`, {
    className: `${$.activeRow}${w ? ` ${$.activeRowPaused}` : ``}${N ? ` ${$.activeRowUninstalling}` : ``}`,
    "data-testid": I.downloadsList.item,
    "aria-label": f(`downloads:aria.activeDownload`, { title: t }),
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
                  (0, Y.jsx)(jr, { title: t, hint: n }),
                  (0, Y.jsxs)(`div`, {
                    className: $.activeProgressGroup,
                    children: [
                      (0, Y.jsx)(`div`, {
                        className: `${$.progressBar}${w ? ` ${$.paused}` : ``}`,
                        "data-testid": I.downloadsList.progressBar,
                        children: N
                          ? (0, Y.jsx)(a, {
                              indeterminate: !ie,
                              value: ae,
                              instant: L,
                              "aria-label": f(`downloads:aria.uninstallProgress`, { title: t }),
                            })
                          : Se
                            ? (0, Y.jsx)(
                                a,
                                {
                                  value: Ce,
                                  instant: L,
                                  "aria-label": f(`downloads:aria.statusProgress`, {
                                    status: pe,
                                    percent: Ce,
                                  }),
                                },
                                `verify`,
                              )
                            : Ee
                              ? (0, Y.jsx)(a, {
                                  indeterminate: !0,
                                  paused: w,
                                  "aria-label": ee
                                    ? f(`downloads:aria.preparingFor`, { title: t })
                                    : f(
                                        k
                                          ? `downloads:aria.statusProgressUnknown`
                                          : `downloads:aria.statusProgressIndeterminate`,
                                        { status: pe, title: t },
                                      ),
                                })
                              : (0, Y.jsx)(a, {
                                  value: ve,
                                  barRef: _e,
                                  "aria-valuenow": we ?? 0,
                                  "aria-label": f(`downloads:aria.statusProgress`, {
                                    status: pe,
                                    percent: we ?? 0,
                                  }),
                                }),
                      }),
                      (0, Y.jsxs)(`div`, {
                        className: $.rowStatus,
                        children: [
                          (0, Y.jsx)(`span`, {
                            "data-testid": I.downloadsList.status,
                            "data-state": fe.replace(`downloads:`, ``),
                            children: pe,
                          }),
                          De !== null &&
                            (0, Y.jsx)(`span`, {
                              "data-testid": I.downloadsList.percent,
                              children: f(`downloads:status.percent`, { percent: De }),
                            }),
                          oe &&
                            (0, Y.jsx)(`span`, {
                              "data-testid": I.downloadsList.uninstallBytes,
                              children: f(`downloads:status.reclaimed`, {
                                reclaimed: m(e.bytesInstalled),
                                total: m(e.totalInstallBytes),
                              }),
                            }),
                          xe &&
                            (0, Y.jsx)(`span`, {
                              "data-testid": I.downloadsList.progressText,
                              children: xe,
                            }),
                        ],
                      }),
                      S &&
                        (0, Y.jsx)(`div`, {
                          className: $.rowStatusDetail,
                          "data-testid": I.downloadsList.statusDetail,
                          children: f(`downloads:status.driveNotRespondingDetail`),
                        }),
                    ],
                  }),
                ],
              }),
              (0, Y.jsxs)(`div`, {
                className: $.rowControls,
                children: [
                  V &&
                    (0, Y.jsx)(Dr, {
                      variant: `solid`,
                      label: Me,
                      tooltip: f(y ? `downloads:tooltip.resume` : `downloads:tooltip.pause`),
                      disabled: Ae,
                      onClick: () => {
                        y
                          ? _(e.appId, e.operation?.operationId)
                          : g(e.appId, e.operation?.operationId);
                      },
                      testId: I.downloadsList.pauseButton,
                      children: y
                        ? (0, Y.jsx)(o, { width: 20, height: 20 })
                        : (0, Y.jsx)(u, { width: 16, height: 16 }),
                    }),
                  !N &&
                    (0, Y.jsx)(Dr, {
                      variant: `solid`,
                      label: Ne,
                      tooltip: f(T ? `downloads:tooltip.cancelVerify` : `downloads:tooltip.cancel`),
                      disabled: !Oe,
                      disabledReason: f(`downloads:tooltip.cancelNeedsPause`),
                      onClick: B,
                      testId: I.downloadsList.cancelButton,
                      children: (0, Y.jsx)(h, { width: 16, height: 16 }),
                    }),
                  !re &&
                    (0, Y.jsx)(xr, {
                      title: t,
                      showManage: !1,
                      disabled: ke,
                      onViewInLibrary: () => s(H(e)),
                      viewDestination: Le(H(e)) ? `develop` : `library`,
                      onManage: () => c(H(e)),
                    }),
                ],
              }),
            ],
          }),
          !N &&
            (0, Y.jsxs)(Y.Fragment, {
              children: [
                !ee &&
                  (0, Y.jsxs)(Y.Fragment, {
                    children: [
                      (0, Y.jsx)(`hr`, { className: $.activeDivider }),
                      (0, Y.jsx)(Ar, { download: e }),
                    ],
                  }),
                (0, Y.jsx)(fr, { download: e, title: t, resolveTitle: l }),
              ],
            }),
          (0, Y.jsx)(pn, { appId: e.appId, title: t, liveBuildVersion: e.buildVersion ?? null }),
        ],
      }),
    ],
  });
}
function Nr(e, t) {
  return Me(e, { isVerify: t });
}
var Pr = (0, q.memo)(function ({
  download: e,
  title: n,
  titleHint: r,
  imageUrl: i,
  showManage: a,
  queueIndex: o,
  canMoveUp: s,
  canMoveToTop: c,
  canMoveDown: u,
  canDownloadNow: d,
  onMoveTo: f,
  onForceToTop: p,
  onViewInLibrary: m,
  onOpenManage: g,
  waitingOn: _ = null,
  waitingForTitle: v = null,
  waitingForDiskSpace: y = !1,
  diskWait: b = null,
  resolveActionTitle: x,
}) {
  let { t: S } = G([`common`, `downloads`]),
    C = at(),
    { cancelDownload: w, pauseDownload: T } = je(),
    E = e.status === `waitingForExit`,
    D = (0, q.useRef)(null),
    O = (0, q.useCallback)(() => {
      ye(`User.DownloadQueueReorderRequested`, { kind: `prioritize`, ...B(e.appId) }),
        gt(`prioritize_download`, { operationId: K(e) }).catch((t) => {
          F(`warn`, `Download.PrioritizeFailed`, `prioritize_download failed`, {
            ...z(t),
            app_id: R(e.appId),
            context: { error: Te(t) },
          });
        });
    }, [e]),
    k = e.bytesVerified != null && e.totalDownloadBytes <= 0,
    A = S(k ? `downloads:aria.startVerify` : `downloads:aria.downloadNowFor`, { title: n }),
    ee = S(`downloads:aria.cancelDownloadFor`, { title: n }),
    j =
      E && v
        ? S(`downloads:status.waitingForGameExit`, { game: v })
        : S(y ? `downloads:status.waitingForDiskSpace` : Nr(e.status, k)),
    M =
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
        ? (0, Y.jsx)(`img`, { src: i, alt: n, className: $.thumbnailSmall })
        : (0, Y.jsx)(`div`, {
            className: `${$.thumbnailSmall} ${$.thumbnailEmpty}`,
            "aria-hidden": `true`,
            "data-testid": I.downloadsList.queueThumbnailEmpty,
          }),
      (0, Y.jsxs)(`div`, {
        className: $.rowMain,
        children: [
          (0, Y.jsx)(jr, { title: n, hint: r }),
          (0, Y.jsxs)(`div`, {
            className: `${$.rowStatus} ${$.rowStatusSplit}${y ? ` ${$.rowStatusDisk}` : ``}`,
            children: [
              (0, Y.jsx)(`span`, {
                "data-testid": `downloads-queue-item-status`,
                className: y ? $.rowStatusWarning : void 0,
                children: j,
              }),
              M &&
                (0, Y.jsx)(`span`, {
                  "data-testid": `downloads-queue-item-status-detail`,
                  children: M,
                }),
            ],
          }),
          (0, Y.jsx)(fr, { download: e, title: n, resolveTitle: x }),
        ],
      }),
      (0, Y.jsxs)(`div`, {
        className: $.rowControls,
        children: [
          E
            ? (0, Y.jsx)(t, {
                variant: `secondary`,
                size: `sm`,
                className: $.queueButton,
                onClick: () => void T(e.appId, e.operation?.operationId),
                "aria-label": S(`downloads:aria.pauseWaitingFor`, { title: n }),
                "data-testid": I.downloadsList.pauseWaiting,
                children: S(`downloads:actions.pause`),
              })
            : (0, Y.jsx)(t, {
                variant: `secondary`,
                size: `sm`,
                className: $.queueButton,
                onClick: O,
                leftIcon: (0, Y.jsx)(l, { width: 16, height: 16 }),
                "aria-label": A,
                "data-testid": `downloads-start-queued`,
                children: S(k ? `downloads:actions.start` : `downloads:rowActions.downloadNow`),
              }),
          (0, Y.jsx)(Dr, {
            label: ee,
            tooltip: S(`downloads:tooltip.cancel`),
            onClick: () => void w(e.appId, e.operation?.operationId, `queue_remove`),
            children: (0, Y.jsx)(h, { width: 16, height: 16 }),
          }),
          (0, Y.jsx)(xr, {
            title: n,
            showManage: a,
            onViewInLibrary: () => m(H(e)),
            viewDestination: Le(H(e)) ? `develop` : `library`,
            onManage: () => g(H(e)),
            queueMove: {
              canMoveUp: s,
              canMoveToTop: c,
              canMoveDown: u,
              canDownloadNow: d,
              onMoveToTop: () => f(K(e), 0),
              onMoveUp: () => f(K(e), o - 1),
              onMoveDown: () => f(K(e), o + 1),
              onDownloadNow: () => p(K(e)),
            },
            contextMenuRef: D,
          }),
        ],
      }),
    ],
  });
});
function Fr({
  appId: e,
  title: n,
  titleHint: r,
  imageUrl: i,
  completedAt: a,
  launchAllowed: s,
  onLaunch: c,
  onInstall: u,
  onViewInLibrary: d,
  onOpenManage: f,
  onUninstall: p,
  uninstallKindAllowed: m,
  onAddToProject: h,
  onReveal: g,
}) {
  let { t: _, i18n: v } = G([`common`, `downloads`, `fab`]),
    y = At(e ? R(e) : ``),
    b = e != null && y === `canInstall`,
    x = y === `canLaunch` && s,
    S = y !== `unknown`,
    C = V((t) => e != null && t.runningGames.has(R(e))) || y === `running`,
    w = S && !b && m && !Je(),
    T = ue(a != null),
    E = a == null ? null : ae(a, T, v.language, _(`downloads:relativeTime.justNow`));
  return (0, Y.jsxs)(`div`, {
    className: $.row,
    "data-testid": `downloads-completed-item`,
    "data-app-id": e?.appName,
    children: [
      i && (0, Y.jsx)(`img`, { src: i, alt: n, className: $.thumbnailSmall }),
      (0, Y.jsxs)(`div`, {
        className: $.rowMain,
        children: [
          (0, Y.jsx)(jr, { title: n, hint: r }),
          (0, Y.jsxs)(`div`, {
            className: `${$.rowStatus} ${$.rowStatusSplit}`,
            children: [
              (0, Y.jsx)(`span`, { children: _(`downloads:status.completed`) }),
              E &&
                (0, Y.jsx)(`span`, { "data-testid": `downloads-completed-relative`, children: E }),
            ],
          }),
        ],
      }),
      (0, Y.jsxs)(`div`, {
        className: $.rowControls,
        children: [
          g &&
            (0, Y.jsx)(t, {
              variant: `secondary`,
              size: `sm`,
              className: $.ctaButton,
              onClick: g,
              "aria-label": _(`fab:reveal.onDisk`),
              "data-testid": `downloads-reveal-on-disk-button`,
              children: _(`fab:reveal.onDisk`),
            }),
          h &&
            (0, Y.jsx)(t, {
              variant: `secondary`,
              size: `sm`,
              className: $.ctaButton,
              onClick: h,
              "aria-label": _(`fab:addToProject.title`),
              "data-testid": `downloads-add-to-project-button`,
              children: _(`fab:addToProject.deploy`),
            }),
          x &&
            c &&
            (0, Y.jsx)(t, {
              variant: `primary`,
              size: `sm`,
              className: $.ctaButton,
              onClick: c,
              leftIcon: (0, Y.jsx)(o, { width: 20, height: 20 }),
              "aria-label": _(`downloads:aria.launch`, { title: n }),
              "data-testid": `downloads-launch-button`,
              children: _(`downloads:actions.launch`),
            }),
          b &&
            u &&
            (0, Y.jsx)(t, {
              variant: `primary`,
              size: `sm`,
              className: $.ctaButton,
              onClick: u,
              leftIcon: (0, Y.jsx)(l, { width: 20, height: 20 }),
              "aria-label": _(`downloads:aria.install`, { title: n }),
              "data-testid": `downloads-install-button`,
              children: _(`downloads:actions.install`),
            }),
          e &&
            d &&
            (0, Y.jsx)(xr, {
              title: n,
              showManage: S && !b,
              onViewInLibrary: d,
              viewDestination: Le(e) ? `develop` : `library`,
              onManage: f ?? void 0,
              showUninstall: w,
              uninstallDisabled: C,
              onUninstall: p ?? void 0,
            }),
        ],
      }),
    ],
  });
}
function Ir({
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
    { data: l } = xt(),
    u = ut(),
    d = st(e.some((e) => e.key.startsWith(`ue:`))),
    f = oe(t);
  return (0, Y.jsx)(Y.Fragment, {
    children: e.map((e, p) => {
      let m = e.source === `fabUe` || e.source === `fabBlob`,
        h = m ? void 0 : f.get(e.key),
        g = h ? n[h.appId.itemId] : void 0,
        _ = e.key.startsWith(`ue:`) ? (e.key.split(`:`).pop() ?? null) : null,
        v = e.key.split(`:`)[0] ?? ``,
        y = fe(v) ? me(v) : null,
        b = h
          ? Se(h, g)
          : (e.titleCache ??
            (_ ? (d(_, `installed`) ?? ct(_)) : null) ??
            y ??
            e.key.split(`:`).pop() ??
            e.key),
        x = h ? xe(g) : (e.imageUrlCache ?? (_ ? u(_, `installed`) : null) ?? (fe(v) ? C() : null)),
        S = !m && Ie(b) ? Re(e.key) : null,
        w = S ? ke(S, { libraryItems: t, catalog: n, installedGames: l }) : null,
        T = (w && Ze(w, c)) ?? b,
        E = w && Be(w, c),
        D = x ?? w?.imageUrl ?? null,
        O = m || h ? null : Ae(e.key),
        A = h?.appId ?? O,
        ee = !g || !be(g) || Ee(g),
        j = g != null && !be(g),
        M =
          e.source === `fabUe` && e.listingUid ? () => k.getState().openModal(e.listingUid) : null,
        te =
          m && e.listingUid
            ? () => {
                gt(`fab_egl_reveal_listing_by_uid`, { uid: e.listingUid }).catch(() => {});
              }
            : null,
        ne = Re(e.key);
      return (0, Y.jsxs)(
        `div`,
        {
          children: [
            p > 0 && (0, Y.jsx)(`hr`, { className: $.rowDivider }),
            (0, Y.jsx)(Fr, {
              appId: A,
              title: T,
              titleHint: E,
              imageUrl: D,
              completedAt: e.completedAt,
              launchAllowed: ee,
              onLaunch: A ? () => void r(A, T) : null,
              onInstall: A && !O ? () => i(A) : null,
              onViewInLibrary: A ? () => a(A) : null,
              onOpenManage: A && !O ? () => o(A) : null,
              onUninstall: A && !O ? () => s(A) : null,
              uninstallKindAllowed: j,
              onAddToProject: M,
              onReveal: te,
            }),
            ne &&
              (0, Y.jsx)(pn, {
                appId: ne,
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
var Lr = (0, q.memo)(zr),
  Rr = (0, q.memo)(Br);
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
  let { t: l } = G([`common`, `downloads`]);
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
        children: (0, Y.jsx)(Ir, {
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
function Br({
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
    [u, d] = (0, q.useState)(!1),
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
            onClick: () => d((e) => !e),
            "aria-expanded": u,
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
              u &&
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
                onClick: () => d((e) => !e),
                "aria-expanded": u,
                "aria-controls": m,
                "aria-labelledby": p,
                "data-testid": `downloads-history-chevron`,
                children: (0, Y.jsx)(`span`, {
                  className: `${$.sectionHeadingChevron}${u ? ` ${$.sectionHeadingChevronOpen}` : ``}`,
                  "aria-hidden": `true`,
                  children: (0, Y.jsx)(f, { width: 16, height: 16 }),
                }),
              }),
            ],
          }),
        ],
      }),
      u &&
        (0, Y.jsx)(`section`, {
          className: $.sectionCard,
          id: m,
          "aria-labelledby": p,
          children: (0, Y.jsx)(Ir, {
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
function Vr() {
  let { t: e } = G([`common`, `downloads`]);
  return (0, Y.jsx)(`div`, {
    className: $.emptyState,
    "data-testid": I.downloadsList.emptyState,
    children: (0, Y.jsxs)(`div`, {
      className: $.emptyContent,
      children: [
        (0, Y.jsx)(l, { width: 32, height: 32, className: $.emptyIcon }),
        (0, Y.jsxs)(`div`, {
          className: $.emptyText,
          children: [
            (0, Y.jsx)(n, {
              variant: `body-lg`,
              weight: `bold`,
              as: `p`,
              children: e(`downloads:empty.title`),
            }),
            (0, Y.jsx)(n, {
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
var Hr = 1428;
function Ur(e) {
  let [t, n] = (0, q.useState)(!1);
  return (
    (0, q.useLayoutEffect)(() => {
      let t = e.current;
      if (!t) return;
      let r = (e) =>
        n((t) => {
          let n = e <= Hr;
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
async function Wr() {
  try {
    let { Window: e } = await ve(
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
function Gr({ visibilityToken: e = 0 } = {}) {
  let { t } = G([`common`, `downloads`]),
    { t: n } = G(`downloads`),
    r = Mt(),
    i = Nt(),
    a = Dt((e) => e.clearCompleted),
    o = Ne((e) => e.archive),
    c = Ne((e) => e.clearHistory),
    l = (0, q.useCallback)(() => {
      c(), Ge({ kind: `history-cleared` });
    }, [c]),
    u = Ne((e) => e.history),
    { launchGame: f } = wt(),
    h = Je(),
    g = (0, q.useCallback)(() => {
      h || (i.key === "default" ? r(E(), { replace: !0 }) : r(-1));
    }, [r, i.key, h]);
  (0, q.useEffect)(() => {
    if (h) return;
    function e(e) {
      if (e.key !== `Escape` || e.defaultPrevented) return;
      let t = e.target;
      if (!t?.isContentEditable) {
        if (t?.tagName === `INPUT` || t?.tagName === `TEXTAREA`) {
          let e = t;
          if (!e.readOnly && !e.disabled) return;
        }
        e.preventDefault(), g();
      }
    }
    return window.addEventListener(`keydown`, e), () => window.removeEventListener(`keydown`, e);
  }, [g, h]);
  let {
      activeDownloads: _,
      completedDownloads: v,
      completedAt: y,
      queueTopology: w,
      fabDisplay: T,
      completedDisplay: D,
    } = Et(),
    O = (0, q.useMemo)(() => {
      let e = new Set(v);
      return _.filter((t) => !e.has(R(t.appId)));
    }, [_, v]),
    { data: k } = Tt(),
    A = oe(k),
    { data: j } = xt(),
    M = pe((e) => e.catalog),
    te = st(O.some((e) => e.appId.namespaceId === `ue`)),
    { openManage: ne, requestUninstall: N, manageDialog: re } = S(),
    { game: ae, open: se, close: ce } = x(),
    ue = (0, q.useCallback)((e) => A.get(R(e)), [A]),
    de = (0, q.useCallback)(
      (e) => {
        let t = R(e);
        if (Le(e)) {
          if (h) {
            (async () => {
              await Wr();
              try {
                await Ue(t);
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
          ze(e).then((e) => r(e));
          return;
        }
        if (h) {
          (async () => {
            await Wr();
            try {
              await qe(t);
            } catch (e) {
              F(`warn`, `Download.Window.OpenLibraryRequestFailed`, `open-library request failed`, {
                ...z(e),
                context: { target: t, error: e instanceof Error ? e.message : String(e) },
              });
            }
          })();
          return;
        }
        let n = Pe(t, k, M);
        r($e(n, { trigger: `downloads` }));
      },
      [r, k, M, h],
    ),
    P = (0, q.useCallback)(
      (e) => {
        let t = ue(e);
        t && ne(t);
      },
      [ue, ne],
    ),
    he = (0, q.useCallback)(
      (e) => {
        let t = ue(e);
        t
          ? N(t)
          : F(
              `debug`,
              `Download.UninstallItemUnresolved`,
              `row Uninstall chosen, no library item`,
              { app_id: R(e) },
            );
      },
      [ue, N],
    ),
    ge = (0, q.useCallback)(
      (e) => {
        let t = ue(e);
        t && se(t);
      },
      [ue, se],
    ),
    _e = JSON.stringify(_.flatMap((e) => (e.buildVersion ? [[R(e.appId), e.buildVersion]] : []))),
    ve = (0, q.useMemo)(() => new Map(JSON.parse(_e)), [_e]),
    L = (0, q.useCallback)(
      (e) => {
        let t = (e) => ({ title: e, titleHint: null }),
          r = R(e),
          i = T[r];
        if (i?.title) return t(i.title);
        let a = A.get(r);
        if (!a) {
          if (e.namespaceId === `ue`) return t(te(e.appName) ?? ct(e.appName));
          if (fe(e.namespaceId)) return t(me(e.namespaceId) ?? e.appName);
        }
        let o = a ? Se(a, M[a.appId.itemId]) : e.appName;
        if (!Ie(o)) return t(o);
        let s = ke(e, { libraryItems: k, catalog: M, installedGames: j, liveVersion: ve.get(r) });
        return s ? { title: Ze(s, n) ?? o, titleHint: Be(s, n) } : t(o);
      },
      [k, A, M, T, j, ve, n, te],
    ),
    ye = Qe((e) => e.byApp),
    be = ut(),
    Ce = (0, q.useCallback)(
      (e) => {
        let t = R(e),
          n = ye[t]?.localUrl;
        if (n) return n;
        let r = T[t];
        if (r?.imageUrl) return r.imageUrl;
        let i = A.get(t);
        if (!i) {
          if (e.namespaceId === `ue`) return be(e.appName);
          if (fe(e.namespaceId)) return C();
        }
        let a = i ? xe(M[i.appId.itemId]) : null;
        if (a) return a;
        let o = r?.title || (i ? Se(i, M[i.appId.itemId]) : e.appName);
        return Ie(o)
          ? (ke(e, { libraryItems: k, catalog: M, installedGames: j })?.imageUrl ?? null)
          : null;
      },
      [ye, k, A, M, T, j, be],
    ),
    we = O.filter((e) => e.status === `uninstalling`),
    Te = O.filter((e) => e.status !== `uninstalling`),
    Ee = (0, q.useMemo)(() => ({ activeDownloads: _, queueTopology: w }), [_, w]),
    De = kt(Ee),
    B = (0, q.useMemo)(() => new Map(Te.map((e) => [K(e), e])), [Te]),
    V = De ? (B.get(De) ?? null) : null,
    Oe = V ? V.status === `paused` : null,
    Ae = (0, q.useMemo)(() => (Oe === null ? null : { paused: Oe }), [Oe]),
    je = (0, q.useMemo)(
      () =>
        Ot(Ee)
          .map((e) => B.get(e.key))
          .filter((e) => e !== void 0),
      [Ee, B],
    ),
    Me = JSON.stringify(je.map(K)),
    H = (0, q.useMemo)(() => JSON.parse(Me), [Me]),
    Xe = (0, q.useMemo)(
      () => new Set(w.queued.filter((e) => e.heldForDiskSpace).map((e) => e.key)),
      [w],
    ),
    et = (0, q.useMemo)(
      () =>
        new Map(
          [...w.queued, ...w.awaitingResume].flatMap((e) =>
            e.diskWait ? [[e.key, e.diskWait]] : [],
          ),
        ),
      [w],
    ),
    tt = V ? K(V) : null,
    nt = (0, q.useRef)(B);
  (0, q.useLayoutEffect)(() => {
    nt.current = B;
  }, [B]);
  let U = ar({
      queueKeys: H,
      activeKey: tt,
      appIdOf: (0, q.useCallback)((e) => nt.current.get(e)?.appId ?? null, []),
    }),
    rt = U.draggingKey ? B.get(U.draggingKey)?.appId : void 0,
    it = rt ? L(rt).title : null,
    W = (0, q.useMemo)(() => {
      let e = new Map(je.map((e) => [K(e), e]));
      return U.orderQueue(H)
        .map((t) => e.get(t))
        .filter((e) => e != null);
    }, [U, H, je]),
    at = (0, q.useCallback)((e) => L(e).title, [L]),
    ot = Cr(V ? R(V.appId) : ``),
    lt = Ft(),
    dt = ot && lt,
    ft = V ? R(V.appId) : null,
    pt = ft ? ye[ft] : void 0,
    mt = V ? Ce(V.appId) : null,
    gt = pt?.localUrl ?? mt,
    _t = ie(pt ? null : gt),
    yt = pt && pt.palette.length > 0 ? pt.palette : _t;
  (0, q.useEffect)(() => {
    for (let e of O) Ye(e.appId, M[e.appId.itemId]);
  }, [O, M]);
  let [bt, St] = ee(yt),
    Ct = { "--art-c1": bt, "--art-c2": St },
    At = (0, q.useMemo)(() => [...v].reverse(), [v]),
    Pt = (0, q.useMemo)(
      () =>
        At.map((e) => {
          let t = D[e];
          return {
            key: e,
            completedAt: y[e],
            source: t?.source,
            titleCache: t?.title,
            imageUrlCache: t?.imageUrl ?? null,
            listingUid: t?.listingUid,
          };
        }),
      [At, y, D],
    ),
    J = (0, q.useMemo)(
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
    It = (0, q.useCallback)(() => {
      let e = At.map((e) => {
        let t = D[e],
          n = A.get(e),
          r = n ? M[n.appId.itemId] : void 0;
        return {
          key: e,
          completedAt: y[e] ?? Date.now(),
          titleCache: t?.title ?? (n ? Se(n, r) : void 0),
          imageUrlCache: t?.imageUrl ?? (n ? xe(r) : void 0),
          source: t?.source,
          listingUid: t?.listingUid,
        };
      });
      o(e), a(), Ge({ kind: `archived`, entries: e });
    }, [At, y, D, A, M, o, a]),
    Lt = V != null || W.length > 0 || we.length > 0;
  (0, q.useEffect)(() => {
    vt(`downloads`), ht(`downloads`);
  }, []);
  let Rt = (0, q.useCallback)(() => {
      h
        ? (async () => {
            await We(), await Fe();
          })()
        : He().then((e) => {
            e && g();
          });
    }, [h, g]),
    zt = (0, q.useCallback)(() => {
      h
        ? (async () => {
            await Wr();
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
        : jt({ pane: `downloads` });
    }, [h]),
    Bt = on()
      ? JSON.stringify([
          ...[...we, ...(V ? [V] : []), ...W].map((e) => ({
            appId: e.appId,
            title: L(e.appId).title,
            liveBuildVersion: e.buildVersion ?? null,
          })),
          ...[...Pt, ...J].flatMap((e) => {
            let t = Re(e.key);
            return t
              ? [
                  {
                    appId: t,
                    title: e.titleCache ?? L(t).title,
                    finished: !0,
                    completedAt: e.completedAt ?? null,
                  },
                ]
              : [];
          }),
        ])
      : `[]`,
    Vt = (0, q.useMemo)(() => JSON.parse(Bt), [Bt]),
    Ht = (0, q.useRef)(null),
    Ut = (0, q.useMemo)(
      () =>
        (0, Y.jsx)(b, {
          ref: Ht,
          title: t(`downloads:pageTitle`),
          className: $.stickyPageHeader,
          rightSlot: (0, Y.jsxs)(`div`, {
            className: $.headerActions,
            children: [
              (0, Y.jsx)(vn, { rows: Vt }),
              (0, Y.jsx)(`button`, {
                type: `button`,
                className: $.headerActionButton,
                onClick: zt,
                "aria-label": t(`downloads:header.settingsAria`),
                title: t(`downloads:header.settingsAria`),
                "data-testid": I.downloadsList.headerSettings,
                children: (0, Y.jsx)(s, { width: 24, height: 24 }),
              }),
              (0, Y.jsx)(`button`, {
                type: `button`,
                className: $.headerActionButton,
                onClick: Rt,
                "aria-label": t(
                  h ? `downloads:header.collapseAria` : `downloads:header.detachAria`,
                ),
                title: t(h ? `downloads:header.collapseAria` : `downloads:header.detachAria`),
                "data-testid": h ? I.downloadsList.headerCollapse : I.downloadsList.headerDetach,
                children: h
                  ? (0, Y.jsx)(d, { width: 24, height: 24 })
                  : (0, Y.jsx)(m, { width: 24, height: 24 }),
              }),
            ],
          }),
        }),
      [t, zt, Rt, h, Vt],
    ),
    Wt = (0, q.useRef)(null),
    X = Ur(Wt);
  sr({
    scrollRef: Wt,
    stickyTopRef: Ht,
    active: U.draggingKey !== null,
    dragPoint: U.dragPoint,
    column: U.layoutElement,
  });
  let Kt = (0, Y.jsxs)(`div`, {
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
        children: (0, Y.jsx)(qn, {
          networkBps: V ? le(V) : 0,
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
      (0, Y.jsx)(Dn, {}),
    ],
  });
  return (0, Y.jsxs)(`div`, {
    className: $.downloadsPage,
    "data-component": `DownloadsPage`,
    "data-testid": I.pages.downloads,
    children: [
      it !== null &&
        (0, cr.createPortal)(
          (0, Y.jsx)(`div`, {
            ref: U.previewRef,
            className: $.dragPreview,
            "data-testid": I.downloadsList.dragPreview,
            "aria-hidden": `true`,
            children: it,
          }),
          document.body,
        ),
      (0, Y.jsxs)(`div`, {
        className: $.scrollArea,
        ref: Wt,
        children: [
          Ut,
          (0, Y.jsxs)(`div`, {
            className: $.layout,
            children: [
              (0, Y.jsxs)(`section`, {
                className: $.mainColumn,
                ref: U.layoutRef,
                children: [
                  !Lt && (0, Y.jsx)(Vr, {}),
                  we.map((t) =>
                    (0, Y.jsx)(
                      `div`,
                      {
                        className: $.activeBlock,
                        "data-testid": I.downloadsList.uninstallingItem,
                        children: (0, Y.jsx)(Mr, {
                          download: t,
                          ...L(t.appId),
                          imageUrl: Ce(t.appId),
                          onViewInLibrary: de,
                          onOpenManage: P,
                          resolveActionTitle: at,
                          visibilityToken: e,
                        }),
                      },
                      R(t.appId),
                    ),
                  ),
                  (V || W.length > 0) &&
                    (0, Y.jsxs)(`div`, {
                      className: `${$.activeBlock}${dt ? ` ${$.entering}` : ``}${V && W.length > 0 ? ` ${$.hasQueued}` : ``}`,
                      style: Ct,
                      "data-testid": I.downloadsList.root,
                      children: [
                        V &&
                          (0, Y.jsx)(
                            Gt,
                            {
                              variant: wr,
                              colors: yt ?? void 0,
                              paused: V.status === `paused` || V.status === `waitingForNetwork`,
                              subtle: !0,
                              animateIn: dt,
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
                            ...U.activeCardProps,
                            children: (0, Y.jsx)(
                              Mr,
                              {
                                download: V,
                                ...L(V.appId),
                                imageUrl: gt,
                                source: T[R(V.appId)]?.source,
                                onViewInLibrary: de,
                                onOpenManage: P,
                                resolveActionTitle: at,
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
                                ...U.queueCardProps,
                                children: W.map((e, t) => {
                                  let n = K(e),
                                    {
                                      canMoveUp: r,
                                      canMoveToTop: i,
                                      canMoveDown: a,
                                      canDownloadNow: o,
                                    } = Or(t, W.length, tt !== null),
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
                                            (0, Y.jsx)(Pr, {
                                              download: e,
                                              ...L(e.appId),
                                              imageUrl: Ce(e.appId),
                                              showManage: !1,
                                              queueIndex: t,
                                              canMoveUp: r,
                                              canMoveToTop: i,
                                              canMoveDown: a,
                                              canDownloadNow: o,
                                              onMoveTo: U.moveTo,
                                              onForceToTop: U.promoteToTop,
                                              onViewInLibrary: de,
                                              onOpenManage: P,
                                              waitingOn: Ae,
                                              waitingForTitle: e.operation?.waitingFor
                                                ? L(e.operation.waitingFor).title
                                                : null,
                                              waitingForDiskSpace:
                                                e.status === `waitingForDiskSpace` || Xe.has(n),
                                              diskWait: et.get(n) ?? null,
                                              resolveActionTitle: at,
                                            }),
                                            (0, Y.jsx)(`div`, {
                                              className: $.queueGrabber,
                                              "aria-hidden": `true`,
                                              children: (0, Y.jsx)(p, { width: 24, height: 24 }),
                                            }),
                                          ],
                                        }),
                                        (0, Y.jsx)(pn, {
                                          appId: e.appId,
                                          title: L(e.appId).title,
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
                  X && (0, Y.jsx)(`aside`, { className: $.sidebarColumn, children: Kt }),
                  Pt.length > 0 &&
                    (0, Y.jsx)(Lr, {
                      items: Pt,
                      libraryItems: k,
                      catalog: M,
                      onLaunch: f,
                      onInstall: ge,
                      onViewInLibrary: de,
                      onOpenManage: P,
                      onUninstall: he,
                      onClear: It,
                    }),
                  J.length > 0 &&
                    (0, Y.jsx)(Rr, {
                      items: J,
                      libraryItems: k,
                      catalog: M,
                      onLaunch: f,
                      onInstall: ge,
                      onViewInLibrary: de,
                      onOpenManage: P,
                      onUninstall: he,
                      onClear: l,
                    }),
                ],
              }),
              !X && (0, Y.jsx)(`aside`, { className: $.sidebarColumn, children: Kt }),
            ],
          }),
        ],
      }),
      re,
      ae && (0, Y.jsx)(Ve, { game: ae, isOpen: !0, onClose: ce, surface: `downloads` }),
    ],
  });
}
export {
  Gr as DownloadsPage,
  Ar as MetaRow,
  Hr as SINGLE_COLUMN_MAX_WIDTH,
  Or as queueMoveOptions,
  Nr as queuedRowStatusKey,
};
//# sourceMappingURL=DownloadsPage.js.map
