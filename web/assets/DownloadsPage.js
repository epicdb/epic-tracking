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
  Fi as C,
  Kr as w,
  Mi as T,
  Qn as E,
  Vn as D,
  Xr as O,
  Yr as k,
  Zn as ee,
  ar as A,
  er as te,
  fi as j,
  fr as ne,
  hi as re,
  jr as ie,
  nr as M,
  p as ae,
  qr as oe,
  rr as se,
  tr as ce,
  w as le,
  wr as ue,
  x as de,
  yn as fe,
} from "./main.js";
import { Y as pe, ft as me, ht as he, pt as N } from "./useLaunchArgsPreview.js";
import { S as ge, a as _e, c as P, i as ve, l as F, n as I, x as ye } from "./global.js";
import {
  E as be,
  Ft as xe,
  G as Se,
  It as L,
  L as Ce,
  M as R,
  T as we,
  et as Te,
  g as z,
  j as Ee,
  k as B,
  wt as V,
  x as De,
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
import { n as et } from "./bindings.js";
import { n as tt, r as nt } from "./unwrapResult.js";
import { a as H, i as U, n as rt, r as it, t as at, u as ot } from "./useByteFormatters.js";
import { a as st, f as ct, o as lt, r as ut } from "./useEngines.js";
import { i as dt, n as ft, r as pt } from "./engineInstallRoot.js";
import { t as mt } from "./useChangeInstallDir.js";
import { B as W } from "./EdsViewModeSelect.js";
import { h as ht, n as gt, t as _t, v as vt } from "./ipc.js";
import { C as yt, b as bt, o as xt, x as St, y as Ct } from "./useBridge.js";
import { n as wt } from "./useGameLaunch.js";
import { t as Tt } from "./useLibrary.js";
import { S as Et, b as Dt, c as G, x as Ot, y as kt } from "./downloadStore.js";
import { a as At } from "./productStateStore.js";
import { l as jt, s as Mt } from "./hooks.js";
function Nt() {
  let { data: e } = pe(),
    t = e?.performanceProfile;
  return !t || !w(t.preset ?? `default`, oe(t.customOverrides)).disableGpu;
}
var K = e(ge(), 1),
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
  J = ye(),
  Pt = 3,
  Ft = [
    [0, 1, 2],
    [1, 2, 0],
    [2, 0, 1],
  ],
  It = 0.7,
  Lt = 0.28,
  Rt = 8,
  zt = 64,
  Bt = 16;
function Vt({ widthPx: e, heightPx: t, colors: [n, r, i], opacity: a }) {
  let o = Math.max(zt, Math.round(e / Rt)),
    s = Math.max(Bt, Math.round(t / Rt)),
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
function Ht({ c1: e, c2: t, c3: n, variant: r, paused: i, subtle: a }) {
  let o = (0, K.useRef)(null);
  return (
    (0, K.useEffect)(() => {
      let r = o.current;
      if (!r) return;
      let i = a ? Lt : It,
        s = [e, t, n],
        c = null,
        l = () => {
          let e = r.getBoundingClientRect();
          if (e.width === 0 || e.height === 0) return;
          let t = Vt({ widthPx: e.width, heightPx: e.height, colors: s, opacity: i });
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
function Ut({
  colors: e,
  variant: t = `curtains`,
  paused: n = !1,
  subtle: r = !1,
  animateIn: i = !1,
}) {
  let a = E(e ?? [], Pt).map(te),
    [o, s, c] = a,
    l = !Nt();
  return C()
    ? (0, J.jsx)(Ht, { c1: o, c2: s, c3: c, variant: t, paused: n, subtle: r })
    : (0, J.jsxs)(`div`, {
        "aria-hidden": `true`,
        className: `${q.aurora} ${q[t]}${n ? ` ${q.paused}` : ``}${r ? ` ${q.subtle}` : ``}${i ? ` ${q.animateIn}` : ``}${l ? ` ${q.frozen}` : ``}`,
        children: [
          (t === `wisp` ? Ft : Ft.slice(0, 1)).map(([e, t, n], r) =>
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
function Wt(e, t, n) {
  return `${t ? `f${n ?? ``}` : `l`}|${R(e)}`;
}
function Gt(e) {
  let t = e.indexOf(`|`),
    n = e.slice(0, t),
    r = t > 0 ? Me(e.slice(t + 1)) : null;
  if (!r) return null;
  let i = n.startsWith(`f`),
    a = i && n.length > 1 ? Number(n.slice(1)) : null;
  return { appId: r, finished: i, completedAtMs: a != null && Number.isFinite(a) ? a : null };
}
var Kt = ve((e) => ({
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
function qt(e) {
  return e == null ? `—` : e.length === 0 ? `(none)` : e.join(`, `);
}
function Jt(e) {
  switch (e.kind) {
    case `ui`:
      return `UI`;
    case `api`:
      return e.correlationId ? `API (corr ${e.correlationId})` : `API`;
    case `unknown`:
      return `Unknown (restored after restart)`;
  }
}
function Yt(e) {
  return `${(e / 1e6).toFixed(2)} MB/s (${Math.round(e)} B/s)`;
}
function Xt(e, t) {
  let n = t.normal != null && t.normal > 0 ? t.normal : null,
    r;
  return (
    (r =
      e != null && (n == null || e < n)
        ? `${Yt(e)} (API)`
        : n == null
          ? `None`
          : `${Yt(n)} (global setting)`),
    t.gameplay != null &&
      t.gameplay > 0 &&
      (r += `; while a game runs: ${Yt(t.gameplay)} (global setting)`),
    r
  );
}
function Zt(e, t) {
  let n = e.installation?.version || null,
    r = t ?? e.installation?.pendingVersion ?? null;
  return n && r && r !== n ? `${n} → ${r}` : (n ?? r ?? `—`);
}
function Qt(e, t, n, r = null) {
  let i = t?.operation ?? null,
    a = t?.installation ?? null,
    o = [e.namespaceId, e.itemId, e.appName, t ? Zt(t, r) : (r ?? `—`)].join(` / `);
  return [
    {
      label: `Operation ID`,
      value: i ? `${i.operationId}${i.finished ? ` (finished)` : ``}` : `—`,
    },
    { label: `Download type`, value: i?.kind ?? `—` },
    { label: `Requestor`, value: i ? Jt(i.requestor) : `—` },
    { label: `Installation ID`, value: a?.installationId ?? i?.installationId ?? `—` },
    {
      label: `Parent installation ID`,
      value: a?.parentInstallationId ?? i?.parentInstallationId ?? `—`,
    },
    { label: `Namespace / item / artifact / build version`, value: o },
    { label: `Current tags`, value: qt(a?.tags) },
    { label: `Pending tags`, value: qt(a?.pendingTags ?? i?.requestedTags) },
    { label: `Current components`, value: qt(a?.components) },
    { label: `Pending components`, value: qt(a?.pendingComponents) },
    { label: `sdmeta hash (operation)`, value: i?.sdMetaHash ?? `—` },
    { label: `sdmeta hash (installed selection)`, value: a?.sdMetaHash ?? `—` },
    { label: `Speed limit`, value: Xt(i?.apiSpeedLimitBps ?? null, n) },
    { label: `Manifest path`, value: a?.manifestPath ?? `—`, kind: `manifestPath` },
  ];
}
function $t(e, t) {
  return [`# ${e}`, ...t.map((e) => `${e.label}: ${e.value}`)].join(`
`);
}
function en(e, t) {
  if (e.length <= t) return e;
  let n = t - 1,
    r = Math.ceil(n / 2),
    i = Math.floor(n / 2);
  return (
    tn(e.charCodeAt(r - 1)) && --r,
    i > 0 && nn(e.charCodeAt(e.length - i)) && --i,
    `${e.slice(0, r)}…${e.slice(e.length - i)}`
  );
}
function tn(e) {
  return e >= 55296 && e <= 56319;
}
function nn(e) {
  return e >= 56320 && e <= 57343;
}
function rn() {
  let { active: e } = re(),
    { data: t } = pe();
  return e && (t?.showDownloadDebugInfo ?? !1);
}
function an() {
  let { data: e } = pe();
  return { normal: e?.downloadSpeedLimit ?? null, gameplay: e?.downloadSpeedLimitGameplay ?? null };
}
async function on(e) {
  return tt(await et.downloadDebug({ action: `get`, rows: e }));
}
function sn() {
  let e = [...Kt((e) => e.expanded)].sort();
  return Te({
    queryKey: [`downloadDebug`, ...e],
    queryFn: async () => {
      let t = e.flatMap((e) => {
          let t = Gt(e);
          return t ? [{ key: e, row: t }] : [];
        }),
        n = await on(t.map((e) => e.row));
      return new Map(t.map((e, t) => [e.key, n[t]]));
    },
    enabled: e.length > 0,
    placeholderData: V,
    refetchInterval: 3e3,
  });
}
function cn(e) {
  nt(et.downloadDebug({ action: `revealManifest`, appId: e })).catch((t) => {
    P(`warn`, `Download.DebugRevealFailed`, `reveal manifest failed`, { ...L(t), app_id: R(e) });
  });
}
async function ln(e) {
  if (!navigator.clipboard)
    return P(`warn`, `Download.DebugCopyFailed`, `clipboard unavailable`), !1;
  try {
    return await navigator.clipboard.writeText(e), !0;
  } catch (e) {
    return P(`warn`, `Download.DebugCopyFailed`, `clipboard write failed`, { ...L(e) }), !1;
  }
}
var un = 7.3;
function dn({
  appId: e,
  title: t,
  finished: n = !1,
  completedAt: r = null,
  liveBuildVersion: i = null,
}) {
  let a = rn(),
    o = Wt(e, n, r),
    s = Kt((e) => e.expanded.has(o)),
    c = Kt((e) => e.toggle);
  return a
    ? (0, J.jsxs)(`div`, {
        className: Y.section,
        children: [
          s && (0, J.jsx)(fn, { appId: e, debugKey: o, title: t, liveBuildVersion: i }),
          (0, J.jsx)(`div`, {
            className: Y.toggleRow,
            children: (0, J.jsxs)(`button`, {
              type: `button`,
              className: Y.toggle,
              onClick: () => c(o),
              "aria-expanded": s,
              "data-expanded": s,
              "data-testid": I.downloadsList.debugToggle,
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
function fn({ appId: e, debugKey: t, title: n, liveBuildVersion: r }) {
  let { data: i, isError: a } = sn(),
    o = i?.get(t),
    s = Qt(e, o, an(), r);
  return (0, J.jsxs)(`div`, {
    className: Y.panel,
    "data-testid": I.downloadsList.debugPanel,
    children: [
      (0, J.jsx)(hn, {
        className: Y.panelCopy,
        getText: () => $t(n, s),
        testId: I.downloadsList.debugCopy,
      }),
      o === void 0 && !a
        ? (0, J.jsx)(`span`, { className: Y.status, children: `Loading…` })
        : (0, J.jsxs)(J.Fragment, {
            children: [
              a &&
                (0, J.jsx)(`span`, { className: Y.status, children: `Could not load debug info.` }),
              (0, J.jsx)(`dl`, {
                className: Y.rows,
                children: s.map((t) => (0, J.jsx)(pn, { row: t, appId: e }, t.label)),
              }),
            ],
          }),
    ],
  });
}
function pn({ row: e, appId: t }) {
  return (0, J.jsxs)(J.Fragment, {
    children: [
      (0, J.jsx)(`dt`, { className: Y.label, children: e.label }),
      e.kind === `manifestPath` && e.value !== `—`
        ? (0, J.jsxs)(`dd`, {
            className: `${Y.value} ${Y.pathValue}`,
            children: [
              (0, J.jsx)(mn, { path: e.value }),
              (0, J.jsx)(i, {
                content: `Open manifest folder`,
                placement: `top`,
                children: (0, J.jsx)(`button`, {
                  type: `button`,
                  className: Y.iconButton,
                  onClick: () => cn(t),
                  "aria-label": `Open manifest folder`,
                  "data-testid": I.downloadsList.debugRevealManifest,
                  children: (0, J.jsx)(h, { width: 14, height: 14 }),
                }),
              }),
            ],
          })
        : (0, J.jsx)(`dd`, { className: Y.value, children: e.value }),
    ],
  });
}
function mn({ path: e }) {
  let [t, n] = (0, K.useState)(null),
    [r, i] = (0, K.useState)(0);
  (0, K.useEffect)(() => {
    if (!t) return;
    let e = new ResizeObserver(([e]) => i(e?.contentRect.width ?? 0));
    return e.observe(t), () => e.disconnect();
  }, [t]);
  let a = r > 0 ? Math.max(16, Math.floor(r / un)) : e.length;
  return (0, J.jsx)(`span`, { ref: n, className: Y.pathText, title: e, children: en(e, a) });
}
function hn({ getText: e, testId: t, className: n, disabled: r }) {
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
              .then(ln)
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
function gn({ rows: e }) {
  let t = rn(),
    r = an(),
    i = e.map((e) => Wt(e.appId, e.finished ?? !1, e.completedAt)),
    a = Kt((e) => i.length > 0 && i.every((t) => e.expanded.has(t))),
    o = Kt((e) => e.setAll);
  return t
    ? (0, J.jsxs)(`span`, {
        className: Y.headerActions,
        children: [
          (0, J.jsx)(n, {
            variant: `secondary`,
            size: `sm`,
            disabled: e.length === 0,
            onClick: () => o(i, !a),
            "data-testid": I.downloadsList.debugExpandAll,
            "data-expanded": a,
            children: a ? `Collapse all` : `Expand all`,
          }),
          (0, J.jsx)(hn, {
            getText: async () => {
              let t = await on(
                e.map((e) => ({
                  appId: e.appId,
                  finished: e.finished ?? !1,
                  completedAtMs: e.completedAt ?? null,
                })),
              );
              return e
                .map((e, n) => $t(e.title, Qt(e.appId, t[n], r, e.liveBuildVersion ?? null)))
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
function _n() {
  let [e, t] = (0, K.useState)(null);
  return (
    (0, K.useEffect)(() => {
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
            P(`warn`, `Download.DiskSpaceListenFailed`, `listen_disk_space failed`, { ...L(e) });
          }
        })(),
        () => {
          (e = !0),
            gt(`listen_disk_space`, { action: `stop`, onReading: n }).catch((e) => {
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
  vn = /^([A-Za-z]:)\\?$/;
function yn(e, t) {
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
function bn(e, t) {
  let n = e.mountPoint.match(vn);
  return n ? `${e.volumeName.trim() || t} (${n[1]})` : e.volumeName.trim() || e.mountPoint;
}
function xn(e) {
  let t = e.mountPoint.match(vn)?.[1];
  if (t) return t;
  let n = e.volumeName.trim();
  return n && !n.startsWith(`/dev/`)
    ? n
    : e.mountPoint
        .replace(/[\\/]+$/, ``)
        .split(`/`)
        .pop() || e.mountPoint;
}
function Sn({ disk: e }) {
  let { t: n } = W(`downloads`),
    r = it(),
    i = e.status;
  if (!i) return null;
  let a = xn(e),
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
    "data-testid": I.downloadsList.storageDriveStatus,
    "data-state": i.state,
    children: [(0, J.jsx)(v, { width: 14, height: 14, "aria-hidden": `true` }), o],
  });
}
function Cn({ installDir: e, onChange: t, label: r, testId: i, changeTestId: a }) {
  let { t: o } = W([`common`, `downloads`]),
    s = dt(e);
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
            children: (0, J.jsx)(ne, { children: s }),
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
function wn({ disk: e, variant: t }) {
  let { t: n } = W(`downloads`),
    r = it(),
    o = U(),
    s = Math.max(0, e.totalBytes - e.availableBytes),
    c = e.totalBytes > 0 ? s / e.totalBytes : 0,
    l = Math.round(c * 100),
    u = bn(e, n(`storage.localDisk`)),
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
      (0, J.jsx)(Sn, { disk: e }),
    ],
  });
}
var Tn = (0, K.memo)(En);
function En() {
  let { t: e } = W(`downloads`),
    t = _n(),
    { data: n } = pe(),
    r = n?.defaultInstallDir ?? ``,
    i = lt(),
    a = Se(),
    o = pt({ defaultInstallDir: r, toolsInstallDir: n?.toolsInstallDir }, i ?? [], a),
    s = T((e) => S(e.items)),
    c = n !== void 0 && o.length > 0 && !ft(o, r),
    l = s === `developer` ? n !== void 0 && o.length > 0 : s === `both` && c,
    u = s !== `developer` && r.length > 0,
    d = (0, K.useMemo)(() => yn(t ?? [], r), [t, r]),
    f = (0, K.useMemo)(() => (l ? yn(t ?? [], o) : null), [t, o, l]),
    p = mt(),
    m = mt(`toolsInstallDir`, o);
  if (!t || t.length === 0) return null;
  let h = u
      ? (0, J.jsx)(Cn, {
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
      ? (0, J.jsx)(Cn, {
          installDir: o,
          onChange: m,
          label: e(`storage.toolsInstallLocation`),
          testId: I.storageCard.toolsInstallLocation,
          changeTestId: I.storageCard.changeToolsInstallLocation,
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
              (0, J.jsx)(wn, { disk: e, variant: t === 0 ? `lime` : `orange` }),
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
function Dn() {
  let { data: e } = pe();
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
  On = 1.2,
  kn = 0.95;
function An(e) {
  let t = e.filter((e) => e > 0).sort((e, t) => e - t);
  if (t.length === 0) return 1;
  let n = Math.ceil(kn * e.length) - 1 - (e.length - t.length),
    r = n >= 0 ? t[n] : 0;
  return (r > 0 ? r : t[t.length - 1]) * On;
}
function jn(e, t, n) {
  return n - Math.min(e / t, 1) * n;
}
function Mn() {
  return window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches ?? !1;
}
var Nn = 48,
  Pn = 102,
  Fn = 12,
  In = 114,
  Ln = 0.6,
  Rn = [114, 112, 246],
  zn = [254, 84, 186],
  Bn = ([e, t, n], r) => `rgba(${e}, ${t}, ${n}, ${r})`,
  Vn = (0, K.memo)(function ({ series: e, color: t, ariaLabel: n, labelRef: r }) {
    let i = (0, K.useRef)(null),
      a = (0, K.useRef)(null),
      o = (0, K.useRef)(120),
      s = (0, K.useRef)(Pn),
      c = (0, K.useCallback)(() => {
        let n = i.current;
        if (!n) return;
        let { buffer: r, pending: a } = se(e),
          c = window.devicePixelRatio || 1,
          l = o.current,
          u = Nn,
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
          _ = An([...g, a]),
          v = (120 - r.count) * d,
          y = v + r.count * d,
          b = jn(a, _, 44);
        h.beginPath(), h.moveTo(v, 44);
        for (let e = 0; e < r.count; e++) {
          let t = v + e * d,
            n = jn(g[e], _, 44);
          h.lineTo(t, n);
        }
        h.lineTo(y, b), h.lineTo(y, 44), h.closePath();
        let x = h.createLinearGradient(0, 0, 0, 44);
        x.addColorStop(0, Bn(t, 0.55)),
          x.addColorStop(0.75, Bn(t, 0.05)),
          x.addColorStop(1, Bn(t, 0)),
          (h.fillStyle = x),
          h.fill(),
          h.beginPath();
        let S = !1;
        for (let e = 0; e < r.count; e++) {
          let t = v + e * d,
            n = jn(g[e], _, 44);
          S ? h.lineTo(t, n) : (h.moveTo(t, n), (S = !0));
        }
        S ? h.lineTo(y, b) : h.moveTo(y, b),
          (h.strokeStyle = Bn(t, 1)),
          (h.lineWidth = 1.5),
          h.stroke();
        let C = Math.min(s.current, l * Ln) + Fn;
        if (C >= f) {
          h.clearRect(0, 0, f, u);
          return;
        }
        h.globalCompositeOperation = `destination-in`;
        let w = h.createLinearGradient(0, 0, f, 0),
          T = C / f,
          E = Math.min((C + In) / f, 1);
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
          n = A.subscribe((e, n) => {
            if (e.tick === n.tick) return;
            c();
            let r = i.current;
            if (!r) return;
            let a = `translateX(${-o.current / 119}px)`;
            (r.style.transform = a),
              t?.cancel(),
              (t =
                typeof r.animate == `function` && !Mn()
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
          style: { height: Nn },
          "aria-label": n,
          role: `img`,
        }),
      })
    );
  }),
  Hn = (0, K.memo)(function ({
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
          children: (0, J.jsx)(Vn, { series: r, color: i, ariaLabel: a, labelRef: c }),
        }),
      ],
    });
  }),
  Un = (0, J.jsx)(r, { name: `download`, size: `sm` }),
  Wn = (0, J.jsx)(r, { name: `external-drive`, size: `sm` });
function Gn({ networkBps: e, diskWriteBps: t, status: n, standaloneVerify: r = !1 }) {
  let { t: i } = W(`downloads`),
    a = Dn(),
    o = A((e) => e.frozen);
  return n === `verifying` && r
    ? (0, J.jsx)(`div`, {
        className: Z.seriesList,
        children: (0, J.jsx)(`p`, { className: Z.verifyNote, children: i(`panels.verifyingNote`) }),
      })
    : (0, J.jsxs)(`div`, {
        className: `${Z.seriesList}${o ? ` ${Z.frozen}` : ``}`,
        children: [
          (0, J.jsx)(Hn, {
            icon: Un,
            label: i(`panels.series.download`),
            valueBps: e,
            series: `download`,
            color: Rn,
            ariaLabel: i(`aria.speedSeriesDownload`),
            unit: a,
          }),
          (0, J.jsx)(Hn, {
            icon: Wn,
            label: i(`panels.series.write`),
            valueBps: t,
            series: `write`,
            color: zn,
            ariaLabel: i(`aria.speedSeriesWrite`),
            unit: a,
          }),
        ],
      });
}
function Kn(e, t, n, r) {
  n &&
    F(`User.DownloadQueueReorderRequested`, { kind: e === `promote` ? `prioritize` : e, ...De(n) }),
    nt(r).catch((n) => {
      P(
        Ce(n) ? `warn` : `error`,
        `Download.QueueOrderSaveFailed`,
        `queue ${e} failed; display order may not match the install queue`,
        { ...L(n), operation_kind: e, operation_id: t, context: { error: xe(n) } },
      );
    });
}
function qn({ queueKeys: e, activeKey: t, appIdOf: n }) {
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
        r = e.clientY > n.top + n.height / 2 ? t + 1 : t;
      o((e) => (e?.kind === `queue` && e.index === r ? e : { kind: `queue`, index: r }));
    }, []),
    h = (0, K.useCallback)((e) => {
      l.current === `queue` &&
        (e.preventDefault(),
        (e.dataTransfer.dropEffect = `move`),
        o((e) => (e?.kind === `active` ? e : { kind: `active` })));
    }, []),
    g = (0, K.useCallback)(
      (e, t, r) => {
        let i = r.filter((t) => t !== e),
          a = r.indexOf(e),
          o = a !== -1 && a < t ? t - 1 : t;
        a !== Math.max(0, Math.min(o, i.length)) &&
          (i.splice(Math.max(0, Math.min(o, i.length)), 0, e),
          c(i),
          Kn(`reorder`, e, n(e), et.reorderDownload(e, Math.max(0, Math.min(o, i.length - 1)))));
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
          ? Kn(`demote`, o, n(o), et.deprioritizeDownload(o))
          : g(o, s.index, f);
      },
      [r, a, e, t, n, u, g, d],
    ),
    v = (0, K.useCallback)(
      (t) => {
        c((n) => [t, ...(n.length ? n : u(e)).filter((e) => e !== t)]),
          Kn(`promote`, t, n(t), et.prioritizeDownload(t));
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
          (a.splice(o, 0, t), c(a), Kn(`reorder`, t, n(t), et.reorderDownload(t, o)));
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
function Jn(e, t, n) {
  return e.verb === null ? t : n(`operation.verb.${e.verb}`, { title: t });
}
function Yn(e, t, n) {
  let r = e.installBytes === null ? null : t(e.installBytes);
  return r !== null && e.percent !== null
    ? n(`operation.sizeAndPercent`, { size: r, percent: e.percent })
    : r === null
      ? e.percent === null
        ? null
        : n(`status.percent`, { percent: e.percent })
      : r;
}
function Xn({ download: e, title: t, resolveTitle: n }) {
  let { t: r } = W(`downloads`),
    i = at(),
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
            "data-testid": I.downloadsList.actionsToggle,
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
              "data-testid": I.downloadsList.actionsList,
              children: l.map((e) => {
                let t = n(e.appId),
                  o = Jn(e, t, r),
                  s = Yn(e, i, r);
                return (0, J.jsxs)(
                  `li`,
                  {
                    className: $.action,
                    "data-testid": I.downloadsList.actionRow,
                    "data-role": e.role,
                    "data-verb": e.verb ?? void 0,
                    children: [
                      (0, J.jsx)(`span`, { className: $.name, children: o }),
                      s !== null &&
                        (0, J.jsx)(`span`, {
                          className: $.detail,
                          "data-testid": I.downloadsList.actionDetail,
                          children: s,
                        }),
                      e.percent !== null &&
                        (0, J.jsx)(a, {
                          className: $.bar,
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
var Zn = { kebabButton: `mBzHZPz1` },
  Qn = `view-in-library`,
  $n = `manage`,
  er = `uninstall`,
  tr = `download-now`,
  nr = `move-to-top`,
  rr = `move-up`,
  ir = `move-down`;
function ar({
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
          (d.canDownloadNow && e.push({ label: p(`rowActions.downloadNow`), action: tr }),
          e.push(
            { label: p(`rowActions.moveToTop`), action: nr, disabled: !d.canMoveToTop },
            { label: p(`rowActions.moveUp`), action: rr, disabled: !d.canMoveUp },
            { label: p(`rowActions.moveDown`), action: ir, disabled: !d.canMoveDown },
            { label: ``, action: `__sep_move__`, separator: !0 },
          )),
        e.push({
          label: p(r === `develop` ? `rowActions.viewInDevelop` : `rowActions.viewInLibrary`),
          action: Qn,
        }),
        t && a && e.push({ label: p(`games:actions.manage`), action: $n }),
        c &&
          s &&
          e.push(
            { label: ``, action: `__sep_uninstall__`, separator: !0 },
            { label: p(`games:actions.uninstall`), action: er, danger: !0, disabled: l },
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
          case Qn:
            n();
            break;
          case $n:
            a?.();
            break;
          case er:
            s?.();
            break;
          case tr:
            d?.onDownloadNow();
            break;
          case nr:
            d?.onMoveToTop();
            break;
          case rr:
            d?.onMoveUp();
            break;
          case ir:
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
          className: Zn.kebabButton,
          "aria-label": p(`rowActions.moreActions`, { title: e }),
          "aria-haspopup": `menu`,
          "aria-expanded": g,
          "aria-controls": g ? h : void 0,
          onClick: w,
          disabled: u,
          "data-testid": I.downloadsList.rowKebab,
          children: (0, J.jsx)(o, { width: 20, height: 20 }),
        }),
      }),
      g &&
        v &&
        (0, J.jsx)(j, { id: h, items: b, position: v, align: `end`, onAction: T, onClose: E }),
    ],
  });
}
var or = new Set();
function sr(e) {
  let t = (0, K.useRef)({ key: ``, entering: !1 });
  t.current.key !== e && (t.current = { key: e, entering: e !== `` && !or.has(e) });
  let n = t.current.entering;
  return (
    (0, K.useEffect)(() => {
      e && n && or.add(e);
    }, [e, n]),
    n
  );
}
var cr = `wisp`,
  lr = new Set([`downloading`, `repairing`]),
  ur = new Set([
    `preparing`,
    `downloading`,
    `installing`,
    `verifying`,
    `repairing`,
    `paused`,
    `waitingForNetwork`,
    `uninstalling`,
  ]);
function dr({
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
function fr(e, t, n) {
  return { canMoveUp: e > 0, canMoveToTop: e > 0, canMoveDown: e < t - 1, canDownloadNow: n };
}
function pr({ value: e, total: t }) {
  return `${e} / ${t}`;
}
function mr({ download: e }) {
  let { t } = W(`downloads`),
    n = rt(),
    i = at(),
    a = (e, t) => pr(n(e, t)),
    o = St(e) ? t(`meta.sizeUnknown`) : a(e.bytesDownloaded, e.totalDownloadBytes),
    s = e.totalInstallBytes > 0 ? a(e.bytesInstalled, e.totalInstallBytes) : i(e.bytesInstalled),
    c = bt(e),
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
                "data-testid": I.downloadsList.metaDownloaded,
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
function hr({ title: e, hint: t }) {
  return t
    ? (0, J.jsx)(i, {
        content: t,
        className: Q.rowTitleTooltip,
        children: (0, J.jsx)(`span`, { className: Q.rowTitle, "aria-description": t, children: e }),
      })
    : (0, J.jsx)(`span`, { className: Q.rowTitle, children: e });
}
function gr({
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
    p = at(),
    { pauseDownload: h, resumeDownload: _, cancelDownload: v } = Le(),
    y = e.status === `paused`,
    b = e.status === `waitingForNetwork`,
    x = y || b,
    S = e.operation?.driveNotResponding === !0,
    C = e.operation?.retryingChunk === !0,
    w = x || S || C,
    T = e.status === `verifying`,
    E = yt(e),
    D = T && E.kind === `emptyTransfer`,
    ee = T && !D,
    A = E.kind === `unknownTotal`,
    te = e.status === `repairing`,
    j = e.status === `preparing`,
    ne = e.status === `finalizing`,
    re = e.status === `installing`,
    ie = re && !((e.totalAssembleBytes ?? 0) > 0),
    M = e.status === `uninstalling`,
    ae = i === `fabUe` || i === `fabBlob`,
    oe = E.kind === `fileCount` && E.counted,
    se = E.kind === `fileCount` ? E.percent : 0,
    ce = M && e.totalInstallBytes > 0,
    le = O(y && e.pauseDraining === !0),
    ue = e.status === `queued`,
    de = ue || e.status === `waitingForExit` || e.status === `waitingForDiskSpace` || b,
    fe = e.bytesVerified != null && e.totalDownloadBytes <= 0,
    pe = M
      ? `downloads:status.uninstalling`
      : j
        ? `downloads:status.preparing`
        : T
          ? `downloads:status.verifying`
          : te
            ? `downloads:status.repairing`
            : ne
              ? `downloads:status.finalizing`
              : re
                ? `downloads:status.installingFiles`
                : y
                  ? le
                    ? `downloads:status.pausing`
                    : `downloads:status.paused`
                  : de
                    ? _r(e.status, fe)
                    : `downloads:status.downloading`,
    me = S ? `downloads:status.driveNotResponding` : C ? `downloads:status.retryingChunk` : pe,
    he = d(me),
    N = Ct(e),
    ge = N.fraction ?? 0,
    _e = `${R(e.appId)}:${u}:${A ? `unknown` : `known`}:${N.phase}`,
    { barRef: ve, ariaPercentage: F } = k(ge, e.status === `completed` || ne, w, _e),
    [ye, be] = (0, K.useState)(!1),
    Se = (0, K.useRef)(u);
  (0, K.useLayoutEffect)(() => {
    Se.current !== u && ((Se.current = u), be(!0));
  }, [u]),
    (0, K.useEffect)(() => {
      if (!ye) return;
      let e = requestAnimationFrame(() => be(!1));
      return () => cancelAnimationFrame(e);
    }, [ye]);
  let Ce =
      lr.has(e.status) && !y && !S && !C && !A
        ? ot(e.etaSeconds, f.language, {
            calculating: d(`downloads:eta.calculating`),
            complete: d(`downloads:eta.complete`),
          })
        : null,
    we = T && N.percent !== null,
    Te = we ? (N.percent ?? 0) : 0,
    z = N.percent,
    Ee = j ? z === null : A || ie || T,
    B = ur.has(e.status) ? z : null,
    V = () => {
      T
        ? gt(`cancel_verify`, { appId: e.appId }).catch((t) => {
            P(`warn`, `Download.VerifyCancelFailed`, `cancel_verify failed`, {
              ...L(t),
              app_id: R(e.appId),
              context: { error: xe(t) },
            });
          })
        : v(e.appId, e.operation?.operationId, `downloads_page`);
    },
    De = (!T || ee) && !M,
    Oe = !M && (x || ue || D || ee),
    ke = ee,
    Ae = ne || ke,
    je = d(y ? `downloads:aria.resumeDownload` : `downloads:aria.pauseDownload`, { title: t }),
    Me = d(T ? `downloads:aria.cancelVerifyFor` : `downloads:aria.cancelDownloadFor`, { title: t });
  return (0, J.jsxs)(`section`, {
    className: `${Q.activeRow}${w ? ` ${Q.activeRowPaused}` : ``}${M ? ` ${Q.activeRowUninstalling}` : ``}`,
    "data-testid": I.downloadsList.item,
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
                  (0, J.jsx)(hr, { title: t, hint: n }),
                  (0, J.jsxs)(`div`, {
                    className: Q.activeProgressGroup,
                    children: [
                      (0, J.jsx)(`div`, {
                        className: `${Q.progressBar}${w ? ` ${Q.paused}` : ``}`,
                        "data-testid": I.downloadsList.progressBar,
                        children: M
                          ? (0, J.jsx)(a, {
                              indeterminate: !oe,
                              value: se,
                              instant: ye,
                              "aria-label": d(`downloads:aria.uninstallProgress`, { title: t }),
                            })
                          : we
                            ? (0, J.jsx)(
                                a,
                                {
                                  value: Te,
                                  instant: ye,
                                  "aria-label": d(`downloads:aria.statusProgress`, {
                                    status: he,
                                    percent: Te,
                                  }),
                                },
                                `verify`,
                              )
                            : Ee
                              ? (0, J.jsx)(a, {
                                  indeterminate: !0,
                                  paused: w,
                                  "aria-label": j
                                    ? d(`downloads:aria.preparingFor`, { title: t })
                                    : d(
                                        A
                                          ? `downloads:aria.statusProgressUnknown`
                                          : `downloads:aria.statusProgressIndeterminate`,
                                        { status: he, title: t },
                                      ),
                                })
                              : (0, J.jsx)(a, {
                                  value: F,
                                  barRef: ve,
                                  "aria-valuenow": z ?? 0,
                                  "aria-label": d(`downloads:aria.statusProgress`, {
                                    status: he,
                                    percent: z ?? 0,
                                  }),
                                }),
                      }),
                      (0, J.jsxs)(`div`, {
                        className: Q.rowStatus,
                        children: [
                          (0, J.jsx)(`span`, {
                            "data-testid": I.downloadsList.status,
                            "data-state": me.replace(`downloads:`, ``),
                            children: he,
                          }),
                          B !== null &&
                            (0, J.jsx)(`span`, {
                              "data-testid": I.downloadsList.percent,
                              children: d(`downloads:status.percent`, { percent: B }),
                            }),
                          ce &&
                            (0, J.jsx)(`span`, {
                              "data-testid": I.downloadsList.uninstallBytes,
                              children: d(`downloads:status.reclaimed`, {
                                reclaimed: p(e.bytesInstalled),
                                total: p(e.totalInstallBytes),
                              }),
                            }),
                          Ce &&
                            (0, J.jsx)(`span`, {
                              "data-testid": I.downloadsList.progressText,
                              children: Ce,
                            }),
                        ],
                      }),
                      S &&
                        (0, J.jsx)(`div`, {
                          className: Q.rowStatusDetail,
                          "data-testid": I.downloadsList.statusDetail,
                          children: d(`downloads:status.driveNotRespondingDetail`),
                        }),
                    ],
                  }),
                ],
              }),
              (0, J.jsxs)(`div`, {
                className: Q.rowControls,
                children: [
                  De &&
                    (0, J.jsx)(dr, {
                      variant: `solid`,
                      label: je,
                      tooltip: d(y ? `downloads:tooltip.resume` : `downloads:tooltip.pause`),
                      disabled: Ae,
                      onClick: () => {
                        y
                          ? _(e.appId, e.operation?.operationId)
                          : h(e.appId, e.operation?.operationId);
                      },
                      testId: I.downloadsList.pauseButton,
                      children: y
                        ? (0, J.jsx)(m, { width: 20, height: 20 })
                        : (0, J.jsx)(c, { width: 16, height: 16 }),
                    }),
                  !M &&
                    (0, J.jsx)(dr, {
                      variant: `solid`,
                      label: Me,
                      tooltip: d(T ? `downloads:tooltip.cancelVerify` : `downloads:tooltip.cancel`),
                      disabled: !Oe,
                      disabledReason: d(`downloads:tooltip.cancelNeedsPause`),
                      onClick: V,
                      testId: I.downloadsList.cancelButton,
                      children: (0, J.jsx)(g, { width: 16, height: 16 }),
                    }),
                  !ae &&
                    (0, J.jsx)(ar, {
                      title: t,
                      showManage: !1,
                      disabled: ke,
                      onViewInLibrary: () => o(Fe(e)),
                      viewDestination: $e(Fe(e)) ? `develop` : `library`,
                      onManage: () => s(Fe(e)),
                    }),
                ],
              }),
            ],
          }),
          !M &&
            (0, J.jsxs)(J.Fragment, {
              children: [
                !j &&
                  (0, J.jsxs)(J.Fragment, {
                    children: [
                      (0, J.jsx)(`hr`, { className: Q.activeDivider }),
                      (0, J.jsx)(mr, { download: e }),
                    ],
                  }),
                (0, J.jsx)(Xn, { download: e, title: t, resolveTitle: l }),
              ],
            }),
          (0, J.jsx)(dn, { appId: e.appId, title: t, liveBuildVersion: e.buildVersion ?? null }),
        ],
      }),
    ],
  });
}
function _r(e, t) {
  return je(e, { isVerify: t });
}
var vr = (0, K.memo)(function ({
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
    C = at(),
    { cancelDownload: w, pauseDownload: T } = Le(),
    E = e.status === `waitingForExit`,
    D = (0, K.useRef)(null),
    O = (0, K.useCallback)(() => {
      F(`User.DownloadQueueReorderRequested`, { kind: `prioritize`, ...De(e.appId) }),
        gt(`prioritize_download`, { operationId: G(e) }).catch((t) => {
          P(`warn`, `Download.PrioritizeFailed`, `prioritize_download failed`, {
            ...L(t),
            app_id: R(e.appId),
            context: { error: xe(t) },
          });
        });
    }, [e]),
    k = e.bytesVerified != null && e.totalDownloadBytes <= 0,
    ee = S(k ? `downloads:aria.startVerify` : `downloads:aria.downloadNowFor`, { title: t }),
    A = S(`downloads:aria.cancelDownloadFor`, { title: t }),
    te =
      E && v
        ? S(`downloads:status.waitingForGameExit`, { game: v })
        : S(y ? `downloads:status.waitingForDiskSpace` : _r(e.status, k)),
    j =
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
            "data-testid": I.downloadsList.queueThumbnailEmpty,
          }),
      (0, J.jsxs)(`div`, {
        className: Q.rowMain,
        children: [
          (0, J.jsx)(hr, { title: t, hint: r }),
          (0, J.jsxs)(`div`, {
            className: `${Q.rowStatus} ${Q.rowStatusSplit}${y ? ` ${Q.rowStatusDisk}` : ``}`,
            children: [
              (0, J.jsx)(`span`, {
                "data-testid": `downloads-queue-item-status`,
                className: y ? Q.rowStatusWarning : void 0,
                children: te,
              }),
              j &&
                (0, J.jsx)(`span`, {
                  "data-testid": `downloads-queue-item-status-detail`,
                  children: j,
                }),
            ],
          }),
          (0, J.jsx)(Xn, { download: e, title: t, resolveTitle: x }),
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
                "data-testid": I.downloadsList.pauseWaiting,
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
          (0, J.jsx)(dr, {
            label: A,
            tooltip: S(`downloads:tooltip.cancel`),
            onClick: () => void w(e.appId, e.operation?.operationId, `queue_remove`),
            children: (0, J.jsx)(g, { width: 16, height: 16 }),
          }),
          (0, J.jsx)(ar, {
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
function yr({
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
    y = At(e ? R(e) : ``),
    b = e != null && y === `canInstall`,
    x = y === `canLaunch` && o,
    S = y !== `unknown`,
    C = z((t) => e != null && t.runningGames.has(R(e))) || y === `running`,
    w = S && !b && f && !Oe(),
    T = a == null ? null : ae(a, void 0, v.language, _(`downloads:relativeTime.justNow`));
  return (0, J.jsxs)(`div`, {
    className: Q.row,
    "data-testid": `downloads-completed-item`,
    "data-app-id": e?.appName,
    children: [
      i && (0, J.jsx)(`img`, { src: i, alt: t, className: Q.thumbnailSmall }),
      (0, J.jsxs)(`div`, {
        className: Q.rowMain,
        children: [
          (0, J.jsx)(hr, { title: t, hint: r }),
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
            (0, J.jsx)(ar, {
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
function br({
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
    { data: l } = xt(),
    u = ut(),
    d = st(e.some((e) => e.key.startsWith(`ue:`)));
  return (0, J.jsx)(J.Fragment, {
    children: e.map((e, f) => {
      let p = e.source === `fabUe` || e.source === `fabBlob`,
        m = p ? void 0 : t?.find((t) => R(t.appId) === e.key),
        h = m ? n[m.appId.itemId] : void 0,
        g = e.key.startsWith(`ue:`) ? (e.key.split(`:`).pop() ?? null) : null,
        _ = e.key.split(`:`)[0] ?? ``,
        v = N(_) ? he(_) : null,
        y = m
          ? we(m, h)
          : (e.titleCache ??
            (g ? (d(g, `installed`) ?? ct(g)) : null) ??
            v ??
            e.key.split(`:`).pop() ??
            e.key),
        b = m ? be(h) : (e.imageUrlCache ?? (g ? u(g, `installed`) : null) ?? (N(_) ? fe() : null)),
        x = !p && Xe(y) ? Me(e.key) : null,
        S = x ? Qe(x, { libraryItems: t, catalog: n, installedGames: l }) : null,
        C = (S && ze(S, c)) ?? y,
        w = S && Ue(S, c),
        T = b ?? S?.imageUrl ?? null,
        E = p || m ? null : Pe(e.key),
        O = m?.appId ?? E,
        k = !h || !B(h) || Ee(h),
        ee = h != null && !B(h),
        A =
          e.source === `fabUe` && e.listingUid ? () => D.getState().openModal(e.listingUid) : null,
        te =
          p && e.listingUid
            ? () => {
                gt(`fab_egl_reveal_listing_by_uid`, { uid: e.listingUid }).catch(() => {});
              }
            : null,
        j = Me(e.key);
      return (0, J.jsxs)(
        `div`,
        {
          children: [
            f > 0 && (0, J.jsx)(`hr`, { className: Q.rowDivider }),
            (0, J.jsx)(yr, {
              appId: O,
              title: C,
              titleHint: w,
              imageUrl: T,
              completedAt: e.completedAt,
              launchAllowed: k,
              onLaunch: O ? () => void r(O, C) : null,
              onInstall: O && !E ? () => i(O) : null,
              onViewInLibrary: O ? () => a(O) : null,
              onOpenManage: O && !E ? () => o(O) : null,
              onUninstall: O && !E ? () => s(O) : null,
              uninstallKindAllowed: ee,
              onAddToProject: A,
              onReveal: te,
            }),
            j &&
              (0, J.jsx)(dn, {
                appId: j,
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
var xr = (0, K.memo)(Cr),
  Sr = (0, K.memo)(wr);
function Cr({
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
        children: (0, J.jsx)(br, {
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
function wr({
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
          children: (0, J.jsx)(br, {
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
function Tr() {
  let { t: e } = W([`common`, `downloads`]);
  return (0, J.jsx)(`div`, {
    className: Q.emptyState,
    "data-testid": I.downloadsList.emptyState,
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
var Er = 1428;
function Dr(e) {
  let [t, n] = (0, K.useState)(!1);
  return (
    (0, K.useLayoutEffect)(() => {
      let t = e.current;
      if (!t) return;
      let r = (e) =>
        n((t) => {
          let n = e <= Er;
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
async function Or() {
  try {
    let { Window: e } = await _e(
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
function kr({ visibilityToken: e = 0 } = {}) {
  let { t } = W([`common`, `downloads`]),
    { t: n } = W(`downloads`),
    r = jt(),
    i = Mt(),
    a = Ot((e) => e.clearCompleted),
    o = Ne((e) => e.archive),
    s = Ne((e) => e.clearHistory),
    c = (0, K.useCallback)(() => {
      s(), Ie({ kind: `history-cleared` });
    }, [s]),
    u = Ne((e) => e.history),
    { launchGame: d } = wt(),
    p = Oe(),
    m = (0, K.useCallback)(() => {
      p || (i.key === "default" ? r(ue(), { replace: !0 }) : r(-1));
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
      queueTopology: S,
      fabDisplay: C,
      completedDisplay: w,
    } = Et(),
    T = (0, K.useMemo)(() => {
      let e = new Set(g);
      return h.filter((t) => !e.has(R(t.appId)));
    }, [h, g]),
    { data: E } = Tt(),
    { data: D } = xt(),
    O = me((e) => e.catalog),
    k = st(T.some((e) => e.appId.namespaceId === `ue`)),
    { openManage: A, requestUninstall: te, manageDialog: j } = de(),
    { game: ne, open: re, close: M } = le(),
    ae = (0, K.useCallback)(
      (e) => {
        let t = R(e);
        return E?.find((e) => R(e.appId) === t);
      },
      [E],
    ),
    oe = (0, K.useCallback)(
      (e) => {
        let t = R(e);
        if ($e(e)) {
          if (p) {
            (async () => {
              await Or();
              try {
                await Ke(t);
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
          ke(e).then((e) => r(e));
          return;
        }
        if (p) {
          (async () => {
            await Or();
            try {
              await Ve(t);
            } catch (e) {
              P(`warn`, `Download.Window.OpenLibraryRequestFailed`, `open-library request failed`, {
                ...L(e),
                context: { target: t, error: e instanceof Error ? e.message : String(e) },
              });
            }
          })();
          return;
        }
        let n = Ge(t, E, O);
        r(Ae(n, { trigger: `downloads` }));
      },
      [r, E, O, p],
    ),
    se = (0, K.useCallback)(
      (e) => {
        let t = ae(e);
        t && A(t);
      },
      [ae, A],
    ),
    pe = (0, K.useCallback)(
      (e) => {
        let t = ae(e);
        t
          ? te(t)
          : P(
              `debug`,
              `Download.UninstallItemUnresolved`,
              `row Uninstall chosen, no library item`,
              { app_id: R(e) },
            );
      },
      [ae, te],
    ),
    ge = (0, K.useCallback)(
      (e) => {
        let t = ae(e);
        t && re(t);
      },
      [ae, re],
    ),
    _e = JSON.stringify(h.flatMap((e) => (e.buildVersion ? [[R(e.appId), e.buildVersion]] : []))),
    ve = (0, K.useMemo)(() => new Map(JSON.parse(_e)), [_e]),
    F = (0, K.useCallback)(
      (e) => {
        let t = (e) => ({ title: e, titleHint: null }),
          r = R(e),
          i = C[r];
        if (i?.title) return t(i.title);
        let a = E?.find((e) => R(e.appId) === r);
        if (!a) {
          if (e.namespaceId === `ue`) return t(k(e.appName) ?? ct(e.appName));
          if (N(e.namespaceId)) return t(he(e.namespaceId) ?? e.appName);
        }
        let o = a ? we(a, O[a.appId.itemId]) : e.appName;
        if (!Xe(o)) return t(o);
        let s = Qe(e, { libraryItems: E, catalog: O, installedGames: D, liveVersion: ve.get(r) });
        return s ? { title: ze(s, n) ?? o, titleHint: Ue(s, n) } : t(o);
      },
      [E, O, C, D, ve, n, k],
    ),
    ye = We((e) => e.byApp),
    xe = ut(),
    Se = (0, K.useCallback)(
      (e) => {
        let t = R(e),
          n = ye[t]?.localUrl;
        if (n) return n;
        let r = C[t];
        if (r?.imageUrl) return r.imageUrl;
        let i = E?.find((e) => R(e.appId) === t);
        if (!i) {
          if (e.namespaceId === `ue`) return xe(e.appName);
          if (N(e.namespaceId)) return fe();
        }
        let a = i ? be(O[i.appId.itemId]) : null;
        if (a) return a;
        let o = r?.title || (i ? we(i, O[i.appId.itemId]) : e.appName);
        return Xe(o)
          ? (Qe(e, { libraryItems: E, catalog: O, installedGames: D })?.imageUrl ?? null)
          : null;
      },
      [ye, E, O, C, D, xe],
    ),
    Ce = T.filter((e) => e.status === `uninstalling`),
    Te = T.filter((e) => e.status !== `uninstalling`),
    z = (0, K.useMemo)(() => ({ activeDownloads: h, queueTopology: S }), [h, S]),
    Ee = kt(z),
    B = (0, K.useMemo)(() => new Map(Te.map((e) => [G(e), e])), [Te]),
    V = Ee ? (B.get(Ee) ?? null) : null,
    De = V ? V.status === `paused` : null,
    je = (0, K.useMemo)(() => (De === null ? null : { paused: De }), [De]),
    Pe = (0, K.useMemo)(
      () =>
        Dt(z)
          .map((e) => B.get(e.key))
          .filter((e) => e !== void 0),
      [z, B],
    ),
    Fe = JSON.stringify(Pe.map(G)),
    Le = (0, K.useMemo)(() => JSON.parse(Fe), [Fe]),
    Ze = (0, K.useMemo)(
      () => new Set(S.queued.filter((e) => e.heldForDiskSpace).map((e) => e.key)),
      [S],
    ),
    et = (0, K.useMemo)(
      () =>
        new Map(
          [...S.queued, ...S.awaitingResume].flatMap((e) =>
            e.diskWait ? [[e.key, e.diskWait]] : [],
          ),
        ),
      [S],
    ),
    tt = V ? G(V) : null,
    nt = (0, K.useRef)(B);
  (0, K.useLayoutEffect)(() => {
    nt.current = B;
  }, [B]);
  let H = qn({
      queueKeys: Le,
      activeKey: tt,
      appIdOf: (0, K.useCallback)((e) => nt.current.get(e)?.appId ?? null, []),
    }),
    U = (0, K.useMemo)(() => {
      let e = new Map(Pe.map((e) => [G(e), e]));
      return H.orderQueue(Le)
        .map((t) => e.get(t))
        .filter((e) => e != null);
    }, [H, Le, Pe]),
    rt = (0, K.useCallback)((e) => F(e).title, [F]),
    it = sr(V ? R(V.appId) : ``),
    at = Nt(),
    ot = it && at,
    lt = V ? R(V.appId) : null,
    dt = lt ? ye[lt] : void 0,
    ft = V ? Se(V.appId) : null,
    pt = dt?.localUrl ?? ft,
    mt = ee(dt ? null : pt),
    gt = dt && dt.palette.length > 0 ? dt.palette : mt;
  (0, K.useEffect)(() => {
    for (let e of T) qe(e.appId, O[e.appId.itemId]);
  }, [T, O]);
  let [_t, yt] = x(gt),
    bt = { "--art-c1": _t, "--art-c2": yt },
    St = (0, K.useMemo)(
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
    Ct = (0, K.useMemo)(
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
    At = (0, K.useCallback)(() => {
      let e = g.map((e) => {
        let t = w[e],
          n = E?.find((t) => R(t.appId) === e),
          r = n ? O[n.appId.itemId] : void 0;
        return {
          key: e,
          completedAt: v[e] ?? Date.now(),
          titleCache: t?.title ?? (n ? we(n, r) : void 0),
          imageUrlCache: t?.imageUrl ?? (n ? be(r) : void 0),
          source: t?.source,
          listingUid: t?.listingUid,
        };
      });
      o(e), a(), Ie({ kind: `archived`, entries: e });
    }, [g, v, w, E, O, o, a]),
    q = V != null || U.length > 0 || Ce.length > 0;
  (0, K.useEffect)(() => {
    vt(`downloads`), ht(`downloads`);
  }, []);
  let Pt = (0, K.useCallback)(() => {
      p
        ? (async () => {
            await Ye(), await Re();
          })()
        : Je().then((e) => {
            e && m();
          });
    }, [p, m]),
    Ft = (0, K.useCallback)(() => {
      p
        ? (async () => {
            await Or();
            try {
              await He();
            } catch (e) {
              P(
                `warn`,
                `Download.Window.OpenSettingsRequestFailed`,
                `open-settings request failed`,
                { ...L(e), context: { error: e instanceof Error ? e.message : String(e) } },
              );
            }
          })()
        : ie({ pane: `downloads` });
    }, [p]),
    It = rn()
      ? JSON.stringify([
          ...[...Ce, ...(V ? [V] : []), ...U].map((e) => ({
            appId: e.appId,
            title: F(e.appId).title,
            liveBuildVersion: e.buildVersion ?? null,
          })),
          ...[...St, ...Ct].flatMap((e) => {
            let t = Me(e.key);
            return t
              ? [
                  {
                    appId: t,
                    title: e.titleCache ?? F(t).title,
                    finished: !0,
                    completedAt: e.completedAt ?? null,
                  },
                ]
              : [];
          }),
        ])
      : `[]`,
    Lt = (0, K.useMemo)(() => JSON.parse(It), [It]),
    Rt = (0, K.useMemo)(
      () =>
        (0, J.jsx)(b, {
          title: t(`downloads:pageTitle`),
          className: Q.stickyPageHeader,
          rightSlot: (0, J.jsxs)(`div`, {
            className: Q.headerActions,
            children: [
              (0, J.jsx)(gn, { rows: Lt }),
              (0, J.jsx)(`button`, {
                type: `button`,
                className: Q.headerActionButton,
                onClick: Ft,
                "aria-label": t(`downloads:header.settingsAria`),
                title: t(`downloads:header.settingsAria`),
                "data-testid": I.downloadsList.headerSettings,
                children: (0, J.jsx)(f, { width: 24, height: 24 }),
              }),
              (0, J.jsx)(`button`, {
                type: `button`,
                className: Q.headerActionButton,
                onClick: Pt,
                "aria-label": t(
                  p ? `downloads:header.collapseAria` : `downloads:header.detachAria`,
                ),
                title: t(p ? `downloads:header.collapseAria` : `downloads:header.detachAria`),
                "data-testid": p ? I.downloadsList.headerCollapse : I.downloadsList.headerDetach,
                children: p
                  ? (0, J.jsx)(_, { width: 24, height: 24 })
                  : (0, J.jsx)(l, { width: 24, height: 24 }),
              }),
            ],
          }),
        }),
      [t, Ft, Pt, p, Lt],
    ),
    zt = (0, K.useRef)(null),
    Bt = Dr(zt),
    Vt = (0, J.jsxs)(`div`, {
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
          children: (0, J.jsx)(Gn, {
            networkBps: V ? ce(V) : 0,
            diskReadBps: V?.diskReadBps ?? 0,
            diskWriteBps: V?.diskWriteBps ?? 0,
            status: V?.status ?? `queued`,
            standaloneVerify: V?.status === `verifying` && (V?.totalDownloadBytes ?? 0) <= 0,
          }),
        }),
        (0, J.jsx)(`div`, {
          className: Q.sectionHeading,
          children: (0, J.jsx)(`div`, {
            className: Q.sectionHeadingLeft,
            children: (0, J.jsx)(`span`, { children: t(`downloads:storage.title`) }),
          }),
        }),
        (0, J.jsx)(Tn, {}),
      ],
    });
  return (0, J.jsxs)(`div`, {
    className: Q.downloadsPage,
    "data-component": `DownloadsPage`,
    "data-testid": I.pages.downloads,
    children: [
      (0, J.jsxs)(`div`, {
        className: Q.scrollArea,
        ref: zt,
        children: [
          Rt,
          (0, J.jsxs)(`div`, {
            className: Q.layout,
            children: [
              (0, J.jsxs)(`section`, {
                className: Q.mainColumn,
                children: [
                  !q && (0, J.jsx)(Tr, {}),
                  Ce.map((t) =>
                    (0, J.jsx)(
                      `div`,
                      {
                        className: Q.activeBlock,
                        "data-testid": I.downloadsList.uninstallingItem,
                        children: (0, J.jsx)(gr, {
                          download: t,
                          ...F(t.appId),
                          imageUrl: Se(t.appId),
                          onViewInLibrary: oe,
                          onOpenManage: se,
                          resolveActionTitle: rt,
                          visibilityToken: e,
                        }),
                      },
                      R(t.appId),
                    ),
                  ),
                  (V || U.length > 0) &&
                    (0, J.jsxs)(`div`, {
                      className: `${Q.activeBlock}${ot ? ` ${Q.entering}` : ``}${V && U.length > 0 ? ` ${Q.hasQueued}` : ``}`,
                      style: bt,
                      "data-testid": I.downloadsList.root,
                      children: [
                        V &&
                          (0, J.jsx)(
                            Ut,
                            {
                              variant: cr,
                              colors: gt ?? void 0,
                              paused: V.status === `paused` || V.status === `waitingForNetwork`,
                              subtle: !0,
                              animateIn: ot,
                            },
                            `aurora-${R(V.appId)}`,
                          ),
                        V &&
                          (0, J.jsx)(
                            `span`,
                            { className: Q.edgeGlow, "aria-hidden": `true` },
                            `glow-${R(V.appId)}`,
                          ),
                        V &&
                          (0, J.jsx)(`div`, {
                            className: `${Q.activeDropZone}${H.dropIndicator?.kind === `active` ? ` ${Q.activeDropTarget}` : ``}`,
                            draggable: H.activeCardProps.draggable,
                            onDragStart: H.activeCardProps.onDragStart,
                            onDragEnter: H.activeCardProps.onDragEnter,
                            onDragOver: H.activeCardProps.onDragOver,
                            onDrop: H.activeCardProps.onDrop,
                            onDragEnd: H.activeCardProps.onDragEnd,
                            children: (0, J.jsx)(
                              gr,
                              {
                                download: V,
                                ...F(V.appId),
                                imageUrl: pt,
                                source: C[R(V.appId)]?.source,
                                onViewInLibrary: oe,
                                onOpenManage: se,
                                resolveActionTitle: rt,
                                visibilityToken: e,
                              },
                              R(V.appId),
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
                                  let n = G(e),
                                    {
                                      canMoveUp: r,
                                      canMoveToTop: i,
                                      canMoveDown: a,
                                      canDownloadNow: o,
                                    } = fr(t, U.length, tt !== null),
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
                                            (0, J.jsx)(vr, {
                                              download: e,
                                              ...F(e.appId),
                                              imageUrl: Se(e.appId),
                                              showManage: !1,
                                              queueIndex: t,
                                              canMoveUp: r,
                                              canMoveToTop: i,
                                              canMoveDown: a,
                                              canDownloadNow: o,
                                              onMoveTo: H.moveTo,
                                              onForceToTop: H.promoteToTop,
                                              onViewInLibrary: oe,
                                              onOpenManage: se,
                                              waitingOn: je,
                                              waitingForTitle: e.operation?.waitingFor
                                                ? F(e.operation.waitingFor).title
                                                : null,
                                              waitingForDiskSpace:
                                                e.status === `waitingForDiskSpace` || Ze.has(n),
                                              diskWait: et.get(n) ?? null,
                                              resolveActionTitle: rt,
                                            }),
                                            (0, J.jsx)(`div`, {
                                              className: Q.queueGrabber,
                                              "aria-hidden": `true`,
                                              children: (0, J.jsx)(y, { width: 24, height: 24 }),
                                            }),
                                          ],
                                        }),
                                        (0, J.jsx)(dn, {
                                          appId: e.appId,
                                          title: F(e.appId).title,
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
                  Bt && (0, J.jsx)(`aside`, { className: Q.sidebarColumn, children: Vt }),
                  St.length > 0 &&
                    (0, J.jsx)(xr, {
                      items: St,
                      libraryItems: E,
                      catalog: O,
                      onLaunch: d,
                      onInstall: ge,
                      onViewInLibrary: oe,
                      onOpenManage: se,
                      onUninstall: pe,
                      onClear: At,
                    }),
                  Ct.length > 0 &&
                    (0, J.jsx)(Sr, {
                      items: Ct,
                      libraryItems: E,
                      catalog: O,
                      onLaunch: d,
                      onInstall: ge,
                      onViewInLibrary: oe,
                      onOpenManage: se,
                      onUninstall: pe,
                      onClear: c,
                    }),
                ],
              }),
              !Bt && (0, J.jsx)(`aside`, { className: Q.sidebarColumn, children: Vt }),
            ],
          }),
        ],
      }),
      j,
      ne && (0, J.jsx)(Be, { game: ne, isOpen: !0, onClose: M, surface: `downloads` }),
    ],
  });
}
export {
  kr as DownloadsPage,
  mr as MetaRow,
  Er as SINGLE_COLUMN_MAX_WIDTH,
  fr as queueMoveOptions,
  _r as queuedRowStatusKey,
};
//# sourceMappingURL=DownloadsPage.js.map
