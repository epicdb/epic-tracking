const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/webviewWindow.js",
      "assets/webview.js",
      "assets/rolldown-runtime.js",
      "assets/window.js",
      "assets/global.js",
      "assets/global.css",
      "assets/image.js",
      "assets/dist-js-TzyQPz2t.js",
      "assets/developPdpPath.js",
      "assets/main.js",
      "assets/modulepreload-polyfill.js",
      "assets/eds.js",
      "assets/icons.js",
      "assets/EdsViewModeSelect.js",
      "assets/EdsViewModeSelect.css",
      "assets/useOverlayRegion.js",
      "assets/eds.css",
      "assets/notificationStore.js",
      "assets/ipc.js",
      "assets/useBuildBranch.js",
      "assets/ErrorState.js",
      "assets/ErrorState.css",
      "assets/useLaunchArgsPreview.js",
      "assets/productStateStore.js",
      "assets/bindings.js",
      "assets/unwrapResult.js",
      "assets/authApi.js",
      "assets/clipsBanNotice.js",
      "assets/clipsQueryKeys.js",
      "assets/useEngines.js",
      "assets/destroyFabWebview.js",
      "assets/useFeedbackHistory.js",
      "assets/useBridge.js",
      "assets/downloadStore.js",
      "assets/curtainTiming.js",
      "assets/toolGateStore.js",
      "assets/useFeatureFlag.js",
      "assets/components.js",
      "assets/hooks.js",
      "assets/uiStore.js",
      "assets/ContentCurtain.js",
      "assets/ContentCurtain.css",
      "assets/useNonCabinedAccess.js",
      "assets/useLibrary.js",
      "assets/linux-unavailable-apps.js",
      "assets/Trans.js",
      "assets/contentGutter.js",
      "assets/useGameLaunch.js",
      "assets/useByteFormatters.js",
      "assets/nativeDialog.js",
      "assets/engineInstallRoot.js",
      "assets/main.css",
    ]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import {
  S as t,
  a as n,
  b as r,
  c as i,
  i as a,
  l as o,
  n as s,
  o as c,
  x as l,
} from "./global.js";
import {
  D as u,
  L as d,
  M as f,
  N as p,
  O as m,
  T as h,
  _ as g,
  b as _,
  c as v,
  d as y,
  f as b,
  h as x,
  l as ee,
  p as S,
  u as C,
  y as te,
} from "./eds.js";
import { Kt as ne, Lt as re, _t as ie, g as ae, vt as w } from "./icons.js";
import { B as T, t as E } from "./EdsViewModeSelect.js";
import {
  $ as oe,
  A as D,
  E as se,
  F as O,
  Ft as k,
  I as A,
  K as ce,
  O as le,
  P as ue,
  Pt as j,
  Q as de,
  R as fe,
  T as pe,
  U as M,
  V as me,
  _ as he,
  b as ge,
  d as _e,
  g as ve,
  j as N,
  jt as ye,
  k as be,
  q as xe,
  ut as Se,
  w as Ce,
} from "./notificationStore.js";
import { O as we, T as Te, i as P, j as Ee, k as F, n as I } from "./ipc.js";
import {
  B as De,
  I as L,
  J as Oe,
  M as ke,
  P as Ae,
  R as je,
  V as Me,
  dt as R,
  ht as Ne,
  j as Pe,
  l as Fe,
  mt as Ie,
  nt as Le,
  p as Re,
  pt as ze,
  q as z,
  rt as B,
  u as Be,
  ut as Ve,
  w as He,
  z as Ue,
} from "./useLaunchArgsPreview.js";
import { a as We, o as V, r as Ge, t as Ke } from "./productStateStore.js";
import { n as H } from "./bindings.js";
import { r as qe } from "./unwrapResult.js";
import { n as Je } from "./useEngines.js";
import { S as Ye, f as Xe, g as U, o as Ze, t as Qe, w as $e, y as et } from "./useBridge.js";
import {
  a as tt,
  c as nt,
  n as rt,
  o as it,
  r as at,
  s as ot,
  t as st,
  x as W,
} from "./downloadStore.js";
import { t as ct } from "./useFeatureFlag.js";
import { r as lt } from "./uiStore.js";
import { a as ut, c as dt, i as ft, n as pt, o as mt, s as ht } from "./useGameLaunch.js";
import { p as gt, t as _t } from "./useLibrary.js";
import { t as vt } from "./useByteFormatters.js";
import { t as yt } from "./nativeDialog.js";
import { i as bt, t as xt } from "./engineInstallRoot.js";
import { i as St, n as G } from "./useEnginePlugins.js";
var K = e(t(), 1);
async function Ct(e) {
  await e.unminimize(),
    await e.show(),
    await new Promise((e) => setTimeout(e, 0)),
    await e.setFocus();
}
async function wt(e) {
  if (!P()) return !1;
  let { label: t, route: r, title: a, defaultSize: o, minSize: s } = e,
    { WebviewWindow: c } = await n(
      async () => {
        let { WebviewWindow: e } = await import(`./webviewWindow.js`);
        return { WebviewWindow: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
    ),
    l = await c.getByLabel(t);
  if (l) return await Ct(l), !0;
  try {
    await I(`open_shell_window`, { label: t, route: r, title: a, size: o, minSize: s });
  } catch (e) {
    return (
      i(`warn`, `App.DetachedWindow.CreateFailed`, `open_shell_window failed`, {
        ...k(e),
        context: { label: t, error: e },
      }),
      !1
    );
  }
  return !0;
}
async function Tt(e) {
  if (!P()) return !1;
  let { WebviewWindow: t } = await n(
      async () => {
        let { WebviewWindow: e } = await import(`./webviewWindow.js`);
        return { WebviewWindow: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
    ),
    r = await t.getByLabel(e);
  return r ? (await Ct(r), !0) : !1;
}
var Et = `downloads-window`,
  Dt = 960,
  Ot = 720,
  kt = 760,
  At = 480,
  jt = `/downloads-window?surface=downloads`,
  Mt = `downloads-window-open-settings`,
  Nt = `downloads-window-open-downloads`,
  Pt = `downloads-window-open-library`,
  Ft = `downloads-window-open-develop`,
  It = `downloads-window-request-completed`,
  Lt = `downloads-window-completed-snapshot`,
  q = `downloads-window-recent-change`,
  Rt =
    typeof window < `u` &&
    new URLSearchParams(window.location.search).get(`surface`) === `downloads`;
function zt() {
  return Rt;
}
async function Bt() {
  return wt({
    label: Et,
    route: jt,
    title: c.t(`pageTitle`, { ns: `downloads` }),
    defaultSize: { width: Dt, height: Ot },
    minSize: { width: kt, height: At },
  });
}
async function Vt() {
  return Tt(Et);
}
async function Ht() {
  if (!P()) return;
  let { WebviewWindow: e } = await n(
      async () => {
        let { WebviewWindow: e } = await import(`./webviewWindow.js`);
        return { WebviewWindow: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
    ),
    t = await e.getByLabel(Et);
  if (t)
    try {
      await t.destroy();
    } catch (e) {
      i(`warn`, `Download.Window.DestroyFailed`, `destroy failed, falling back to close`, {
        ...k(e),
        context: { error: e },
      });
      try {
        await t.close();
      } catch (e) {
        i(`warn`, `Download.Window.CloseFailed`, `close fallback also failed`, {
          ...k(e),
          context: { error: e },
        });
      }
    }
}
async function Ut() {
  if (!P()) {
    i(`warn`, `Download.Window.CloseSkipped`, `close skipped — not in Tauri`);
    return;
  }
  let { getCurrentWebviewWindow: e } = await n(
      async () => {
        let { getCurrentWebviewWindow: e } = await import(`./webviewWindow.js`);
        return { getCurrentWebviewWindow: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
    ),
    t = e();
  i(`info`, `Download.Window.DestroyRequested`, `destroying current window`, {
    context: { label: t.label },
  });
  try {
    await t.destroy();
  } catch (e) {
    i(`warn`, `Download.Window.DestroyFailed`, `destroy failed, falling back to close`, {
      ...k(e),
      context: { error: e },
    });
    try {
      await t.close();
    } catch (e) {
      i(`warn`, `Download.Window.CloseFailed`, `close fallback also failed`, {
        ...k(e),
        context: { error: e },
      });
    }
  }
}
async function Wt() {
  if (!P()) return;
  let { emit: e } = await n(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.p);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await e(Mt);
}
async function Gt(e) {
  if (!P()) return null;
  let { listen: t } = await n(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.p);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(Mt, () => e());
}
async function Kt() {
  if (!P()) return;
  let { emit: e } = await n(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.p);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await e(Nt);
}
async function qt(e) {
  if (!P()) return null;
  let { listen: t } = await n(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.p);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(Nt, () => e());
}
async function Jt(e) {
  if (!P()) return;
  let { emit: t } = await n(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.p);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await t(Pt, { gameKey: e });
}
async function Yt(e) {
  if (!P()) return null;
  let { listen: t } = await n(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.p);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(Pt, (t) => {
    let n = t.payload?.gameKey;
    typeof n == `string` && n !== `` && e(n);
  });
}
async function Xt(e) {
  if (!P()) return;
  let { emit: t } = await n(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.p);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await t(Ft, { gameKey: e });
}
async function Zt(e) {
  if (!P()) return null;
  let { listen: t } = await n(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.p);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(Ft, (t) => {
    let n = t.payload?.gameKey;
    typeof n == `string` && n !== `` && e(n);
  });
}
async function Qt() {
  if (!P()) return;
  let { emit: e } = await n(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.p);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await e(It);
}
async function $t(e) {
  if (!P()) return null;
  let { listen: t } = await n(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.p);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(It, () => e());
}
async function en(e) {
  if (!P()) return;
  let { emit: t } = await n(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.p);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await t(Lt, e);
}
async function tn(e) {
  if (!P()) return null;
  let { listen: t } = await n(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.p);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(Lt, (t) => {
    let n = t.payload?.completedDownloads;
    Array.isArray(n) &&
      e({
        completedDownloads: n.filter((e) => typeof e == `string` && e !== ``),
        completedAt: t.payload?.completedAt ?? {},
        completedDisplay: t.payload?.completedDisplay ?? {},
        fabDisplay: t.payload?.fabDisplay ?? {},
      });
  });
}
var nn = Rt ? `detached` : `main`;
async function rn(e) {
  if (!P()) return;
  let { emit: t } = await n(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.p);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await t(q, { ...e, origin: nn });
}
function an(e) {
  return Array.isArray(e) ? e.filter((e) => typeof e == `string` && e !== ``) : null;
}
async function on(e) {
  if (!P()) return null;
  let { listen: t } = await n(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.p);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(q, (t) => {
    let n = t.payload;
    if (n && n.origin !== nn)
      switch (n.kind) {
        case `archived`:
          if (!Array.isArray(n.entries)) return;
          e({
            kind: `archived`,
            entries: n.entries.filter(
              (e) => typeof e == `object` && !!e && typeof e.key == `string` && e.key !== ``,
            ),
          });
          return;
        case `removed`: {
          let t = an(n.keys);
          t && e({ kind: `removed`, keys: t });
          return;
        }
        case `history-cleared`:
          e({ kind: `history-cleared` });
          return;
      }
  });
}
var J = a(() => ({ currentPlatform: `Windows` }));
function sn(e) {
  switch (e) {
    case `macos`:
      return `Mac`;
    case `ios`:
      return `iOS`;
    case `android`:
      return `Android`;
    case `windows`:
      return `Windows`;
    default:
      return `Windows`;
  }
}
async function cn() {
  try {
    let { platform: e } = await n(
        async () => {
          let { platform: e } = await import(`./dist-js-TzyQPz2t.js`).then((e) => e.t);
          return { platform: e };
        },
        __vite__mapDeps([7, 2, 4, 5]),
      ),
      t = await e();
    if (t === `linux`) {
      un();
      return;
    }
    let r = sn(t);
    J.setState({ currentPlatform: r }), ln(r);
  } catch {}
}
function ln(e) {
  F.getState().hasInitializedPlatformDefault ||
    F.setState({ platformFilters: [e], hasInitializedPlatformDefault: !0 });
}
function un() {
  F.getState().hasInitializedPlatformDefault ||
    F.setState({ platformFilters: [], hasInitializedPlatformDefault: !0 });
}
var dn = { eaApp: `the EA app`, ubisoftConnect: `Ubisoft Connect` },
  fn = 500,
  pn = 0;
function mn() {
  return (0, K.useCallback)(() => {
    let e = performance.now();
    e - pn < fn || ((pn = e), I(`prefetch_exchange_code`).catch(() => {}));
  }, []);
}
var hn = new Set([`Update`, `Modify`, `Verify`]);
function gn(e) {
  let t = new Set();
  for (let n of [...e.queued, ...e.awaitingResume]) hn.has(n.kind) && t.add(n.appKey);
  return t;
}
function _n(e, t, n) {
  let r = tt(e, n);
  if (
    (r && r.status !== `uninstalling` && (r.bytesDownloaded > 0 || r.bytesInstalled > 0)) ||
    (r && Ye(r) !== null)
  )
    return !0;
  let i = (e) => e.appKey === n && hn.has(e.kind);
  return t.queued.some(i) || t.awaitingResume.some(i);
}
function vn(e, t) {
  let n = [];
  for (let r of e.values()) {
    if (r.status !== `paused`) continue;
    let e = N(r.appId);
    (r.bytesDownloaded > 0 || r.bytesInstalled > 0 || t.has(e)) && n.push(e);
  }
  return n;
}
function yn(e) {
  let t = [];
  for (let n of e.values()) n.status !== `uninstalling` && t.push(N(n.appId));
  return t;
}
var bn = new Set([`updating`, `verifying`, `repairing`]);
function xn(e) {
  return bn.has(e);
}
function Sn(e) {
  return e && (xn(e) || e === `queued`) ? e : `installing`;
}
var Cn = new Set([
  ...bn,
  `canResumeInstall`,
  `repairingPaused`,
  `installing`,
  `queued`,
  `uninstalling`,
]);
function wn(e) {
  switch (e) {
    case `verifying`:
      return c.t(`games:state.verifying`);
    case `repairing`:
      return c.t(`games:state.repairing`);
    case `installing`:
      return c.t(`games:state.installing`);
    case `queued`:
      return c.t(`games:state.queued`);
    case `updating`:
      return c.t(`games:state.updating`);
    case `uninstalling`:
      return c.t(`games:state.uninstalling`);
    default:
      return e;
  }
}
function Tn(e, t, n) {
  let r = new Set((e ?? []).map((e) => N(e.appId))),
    i = new Set(),
    a = new Map();
  for (let [e, n] of t)
    if (xn(n) || n === `uninstalling`) a.set(e, n);
    else if (r.has(e)) continue;
    else (n === `canResumeInstall` || n === `repairingPaused`) && i.add(e);
  for (let e of n) !r.has(e) && !a.has(e) && i.add(e);
  return { installedOrResumable: new Set([...r, ...i, ...a.keys()]), resumable: i, busy: a };
}
function En(e, t, n) {
  if (!e) return t;
  let r = new Set(t.installedOrResumable),
    i = new Map(t.busy);
  for (let t of e.installedOrResumable) {
    let e = n.get(t);
    !r.has(t) && e && (r.add(t), i.set(t, e));
  }
  return { installedOrResumable: r, resumable: t.resumable, busy: i };
}
function Dn(e, t) {
  return new Map(e.map((e) => [e, Sn(t.get(e))]));
}
var On = `
`,
  kn = `	`;
function An(e) {
  let t = [];
  for (let n of new Set([...e.states.keys(), ...e.optimisticOverrides.keys()])) {
    let r = Ge(e, n);
    r !== `unknown` && Cn.has(r) && t.push(n + kn + r);
  }
  return t.sort().join(On);
}
var jn = new Set([
  `installing`,
  `queued`,
  `paused`,
  `canLaunch`,
  `update`,
  `running`,
  `installingPrereqs`,
  `preloaded`,
  `preloading`,
  `canResumePreload`,
]);
function Mn(e) {
  let t = [];
  for (let n of new Set([...e.states.keys(), ...e.optimisticOverrides.keys()])) {
    let r = Ge(e, n);
    r !== `unknown` && jn.has(r) && t.push(n);
  }
  return t.sort().join(On);
}
function Nn(e) {
  let t = [];
  for (let n of new Set([...e.states.keys(), ...e.optimisticOverrides.keys()]))
    Ge(e, n) !== `canInstall` && t.push(n);
  return t.sort().join(On);
}
function Pn(e) {
  let t = new Map();
  if (!e) return t;
  for (let n of e.split(On)) {
    let [e, r] = n.split(kn);
    e && r && t.set(e, r);
  }
  return t;
}
function Fn(e) {
  return e ? e.split(On) : [];
}
function In() {
  let { data: e } = Ze(),
    t = V(An),
    n = W((e) => vn(e.activeDownloads, gn(e.queueTopology)).join(On)),
    r = W((e) => yn(e.activeDownloads).join(On)),
    i = (0, K.useRef)(void 0);
  return (0, K.useMemo)(() => {
    if (!e) return;
    let a = Pn(t),
      o = En(i.current, Tn(e, a, Fn(n)), Dn(Fn(r), a));
    return (i.current = o), o;
  }, [e, t, n, r]);
}
function Ln(e, { isVerify: t = !1 } = {}) {
  let n = t ? `status.queuedVerify` : `status.queued`;
  switch (e) {
    case `preparing`:
      return `status.preparing`;
    case `downloading`:
      return `status.downloading`;
    case `installing`:
      return `status.installingFiles`;
    case `finalizing`:
      return `status.finalizing`;
    case `waitingForExit`:
      return `status.waitingForExit`;
    case `verifying`:
      return `status.verifying`;
    case `repairing`:
      return `status.repairing`;
    case `uninstalling`:
      return `status.uninstalling`;
    case `paused`:
      return `status.paused`;
    case `queued`:
      return n;
    case `completed`:
      return `status.completed`;
    case `uninstalled`:
      return `status.uninstalling`;
    case `failed`:
    case `cancelled`:
      return `status.downloading`;
    case `waitingForNetwork`:
      return `status.waitingForNetwork`;
    case `waitingForDiskSpace`:
      return `status.waitingForDiskSpace`;
  }
}
function Rn(e, t) {
  return `downloads:${Ln(e, t)}`;
}
function zn(e) {
  return ze(e.namespaceId);
}
function Bn(e) {
  let t = e.split(`:`);
  if (t.length !== 3) return null;
  let [n, r, i] = t;
  return !n || !r || !i ? null : { namespaceId: n, itemId: r, appName: i };
}
function Vn(e) {
  let t = Bn(e);
  return !t || !ze(t.namespaceId) ? null : t;
}
async function Hn(e) {
  let [{ developPathForAppId: t }, r] = await Promise.all([
    n(
      () => import(`./developPdpPath.js`),
      __vite__mapDeps([
        8, 9, 2, 10, 11, 4, 5, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28,
        29, 30, 31, 32, 33, 34, 35, 36, 7, 37, 38, 39, 40, 41, 42, 1, 3, 6, 43, 44, 45, 46, 47, 48,
        49, 50, 51,
      ]),
    ),
    e.namespaceId === `ue` ? Un() : void 0,
  ]);
  return t(e, r);
}
async function Un() {
  let { engineKeys: e, listEngineVersions: t } = await n(
    async () => {
      let { engineKeys: e, listEngineVersions: t } = await import(`./useEngines.js`).then(
        (e) => e.c,
      );
      return { engineKeys: e, listEngineVersions: t };
    },
    __vite__mapDeps([29, 2, 4, 5, 17, 18, 22, 13, 12, 14, 23, 24, 25]),
  );
  try {
    return await Ne.ensureQueryData({
      queryKey: e.all,
      queryFn: t,
      retry: !1,
      meta: { errorReported: !0 },
    });
  } catch (e) {
    i(`warn`, `Engines.EngineListUnavailable`, `engine list unavailable for a Develop route`, {
      ...k(e),
    });
    return;
  }
}
var Wn = `open`,
  Gn = `game`,
  Kn = `acquired`,
  qn = [`pin`, `downloads`, `toast`, `deeplink`];
function Jn(e) {
  return qn.find((t) => t === e) ?? `deeplink`;
}
function Yn(e) {
  if (!e) return null;
  let t = e.indexOf(`:`),
    n = (t === -1 ? e : e.slice(0, t)).trim();
  if (!n) return null;
  if (t === -1) return { namespaceId: n };
  let r = e.slice(t + 1),
    i = r.indexOf(`:`),
    a = (i === -1 ? r : r.slice(0, i)).trim();
  if (!a) return { namespaceId: n };
  let o = i === -1 ? `` : r.slice(i + 1).trim();
  return o ? { namespaceId: n, itemId: a, appName: o } : { namespaceId: n, itemId: a };
}
function Xn(e) {
  return e.itemId
    ? e.appName
      ? `${e.namespaceId}:${e.itemId}:${e.appName}`
      : `${e.namespaceId}:${e.itemId}`
    : e.namespaceId;
}
function Zn(e) {
  let t = Yn(e.get(`open`) ?? e.get(`game`)),
    n = e.get(Kn) === `1`;
  return !t && !n ? null : { target: t, acquisition: n, trigger: Jn(e.get(`src`)) };
}
var Qn = [Wn, Gn, Kn, `src`];
function $n(e, t = {}) {
  let n = new URLSearchParams({ [Wn]: Xn(e) });
  return (
    t.acquisition && n.set(Kn, `1`),
    t.trigger && t.trigger !== `deeplink` && n.set(`src`, t.trigger),
    `/library?${n.toString()}`
  );
}
function er(e, t = {}) {
  let n = Yn(e);
  return n ? $n(n, t) : `/library`;
}
async function tr() {
  if (P())
    try {
      await H.toastFocusLauncher();
    } catch (e) {
      i(`debug`, `Toast.MainWindowFocusFailed`, `Failed to focus main window`, {
        ...k(e),
        context: { error: e },
      });
    }
}
async function nr() {
  if (P()) {
    try {
      if (await H.socialFocusUndockedPanel()) return;
    } catch (e) {
      i(`debug`, `Toast.SocialPanelFocusFailed`, `social_focus_undocked_panel failed`, {
        ...k(e),
        context: { error: e },
      });
    }
    await tr();
  }
}
async function rr(e) {
  if (e.socialActionQuery) {
    try {
      await I(`social_notification_actioned`, { query: e.socialActionQuery });
    } catch (e) {
      i(`debug`, `Toast.SocialActionReportFailed`, `social_notification_actioned failed`, {
        ...k(e),
        context: { error: e },
      });
    }
    await nr();
  } else await tr();
  if (e.targetRoute) {
    let { router: t } = await n(
        async () => {
          let { router: e } = await import(`./main.js`).then((e) => e.t);
          return { router: e };
        },
        __vite__mapDeps([
          9, 2, 10, 11, 4, 5, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28,
          29, 30, 31, 32, 33, 34, 35, 36, 7, 37, 38, 39, 40, 41, 42, 1, 3, 6, 43, 44, 45, 46, 47,
          48, 49, 50, 51,
        ]),
      ),
      { pathname: r, search: i } = t.state.location;
    `${r}${i}` !== e.targetRoute && (await t.navigate(e.targetRoute));
  }
}
function ir(e, t, n) {
  let r = t?.find((t) => N(t.appId) === e);
  if (!r) return null;
  let i = n[r.appId.itemId]?.mainGameItem?.id;
  if (!i) return null;
  let a = t?.find((e) => n[e.appId.itemId]?.id === i);
  return a ? N(a.appId) : null;
}
function ar(e, t, n) {
  let r = t?.find((t) => N(t.appId) === e);
  return r && D(n[r.appId.itemId]) ? e : (ir(e, t, n) ?? e);
}
var or = (e, t) => (n) => {
  i(A(n) ? `warn` : `error`, e, `failed to ${t} download history`, {
    ...k(n),
    context: { error: j(n) },
  });
};
function sr(e, t) {
  let n = new Set(t.map((e) => e.key));
  return [...t, ...e.filter((e) => !n.has(e.key))];
}
var cr = { history: [], accountId: null },
  lr = a()(
    Ee(
      (e, t) => ({
        ...cr,
        archive: (n) => {
          n.length !== 0 &&
            (e((e) => ({ history: sr(e.history, n) })),
            qe(H.archiveDownloadHistory(t().accountId, n)).catch(
              or(`Download.HistoryArchiveFailed`, `archive`),
            ));
        },
        clearHistory: () => {
          e({ history: [] }),
            qe(H.clearDownloadHistory(t().accountId)).catch(
              or(`Download.HistoryClearFailed`, `clear`),
            );
        },
        setAccountId: (t) => e({ accountId: t }),
        setHistory: (t) => e({ history: t }),
        mirrorArchived: (t) => {
          t.length !== 0 && e((e) => ({ history: sr(e.history, t) }));
        },
      }),
      { name: `download-history-store` },
    ),
  );
function ur(e) {
  return {
    key: e.key,
    completedAt: e.completedAt,
    titleCache: e.titleCache ?? void 0,
    imageUrlCache: e.imageUrlCache ?? null,
    source: e.source ?? void 0,
    listingUid: e.listingUid ?? void 0,
  };
}
var dr = 0;
async function fr(e) {
  let t = ++dr;
  lr.setState({ history: [], accountId: e });
  try {
    let n = await H.getDownloadHistory(e);
    if (t !== dr) return;
    lr.setState({ history: n.status === `ok` ? n.data.map(ur) : [], accountId: e });
  } catch {
    if (t !== dr) return;
    i(`debug`, `Download.HistoryLoadFailed`, `Failed to load download history`);
  }
}
function pr() {
  let e = ue((e) => e.accountId);
  (0, K.useEffect)(() => {
    fr(e);
  }, [e]);
}
function mr(e) {
  rn(e).catch((t) => {
    i(`warn`, `Download.Window.ListEditBroadcastFailed`, `list edit broadcast failed`, {
      context: { kind: e.kind, error: j(t) },
    });
  });
}
function hr(e) {
  switch (e.kind) {
    case `archived`:
      lr.getState().mirrorArchived(e.entries),
        W.getState().removeCompletedKeys(e.entries.map((e) => e.key));
      return;
    case `removed`:
      W.getState().removeCompletedKeys(e.keys);
      return;
    case `history-cleared`:
      lr.getState().setHistory([]);
      return;
  }
}
function gr() {
  (0, K.useEffect)(() => {
    let e = !1,
      t = null;
    return (
      on(hr)
        .then((n) => {
          e ? n?.() : (t = n);
        })
        .catch((e) => {
          i(
            `error`,
            `Download.Window.ListEditMirrorFailed`,
            `failed to mirror the other window's list edits`,
            { context: { error: j(e) } },
          );
        }),
      () => {
        (e = !0), t?.();
      }
    );
  }, []);
}
function _r(e) {
  return e.startsWith(`ue:`);
}
var vr = {
  componentListUnavailable: `COMPONENT_LIST_UNAVAILABLE`,
  importedSelectionUnavailable: `IMPORTED_SELECTION_UNAVAILABLE`,
  driveCorrupt: `INSTALL_DRIVE_CORRUPT`,
  filesStayDamaged: `FILES_STAY_DAMAGED`,
  folderNotWritable: `INSTALL_FOLDER_NOT_WRITABLE`,
};
function yr(e) {
  return fe({ code: e, message: `` }, c.getFixedT(null, `errors`));
}
function br(e) {
  switch (e) {
    case `filesInUse`:
      return `filesInUse`;
    case `installLocationUnavailable`:
      return `location`;
    case `installLocationNotResponding`:
      return `driveNotResponding`;
    case `insufficientDiskSpace`:
      return `diskFull`;
    case `dataDriveFull`:
      return `dataDriveFull`;
    case `launcherDataAccessDenied`:
      return `launcherDataAccessDenied`;
    case `launcherDataWriteFailed`:
      return `launcherDataWriteFailed`;
    case `installDriveCorrupt`:
      return `driveCorrupt`;
    case `filesStayDamaged`:
      return `filesStayDamaged`;
    case `componentListUnavailable`:
      return `componentListUnavailable`;
    case `importedSelectionUnavailable`:
      return `importedSelectionUnavailable`;
    case `installFolderNotWritable`:
      return `folderNotWritable`;
    case `notEntitled`:
      return `notEntitled`;
    default:
      return `generic`;
  }
}
function xr(e, { title: t, isEngine: n, refusedBy: r }) {
  switch (e) {
    case `filesInUse`:
      return n
        ? c.t(`games:failure.filesInUseEngine`)
        : c.t(`games:failure.filesInUse`, { title: t });
    case `location`:
      return c.t(`games:failure.location`);
    case `driveNotResponding`:
      return c.t(`games:failure.driveNotResponding`);
    case `diskFull`:
      return c.t(`games:failure.diskFull`);
    case `dataDriveFull`:
      return c.t(`games:failure.dataDriveFull`);
    case `launcherDataAccessDenied`:
      return c.t(`games:failure.launcherDataAccessDenied`);
    case `launcherDataWriteFailed`:
      return c.t(`games:failure.launcherDataWriteFailed`);
    case `driveCorrupt`:
    case `filesStayDamaged`:
    case `folderNotWritable`:
      return yr(vr[e]);
    case `componentListUnavailable`:
      return r ? c.t(`games:failure.componentListUnavailableAddon`, { addon: r }) : yr(vr[e]);
    case `importedSelectionUnavailable`:
      return r ? c.t(`games:failure.importedSelectionUnavailableAddon`, { addon: r }) : yr(vr[e]);
    case `notEntitled`:
      return c.t(`games:failure.notEntitled`);
    case `generic`:
      return c.t(`games:failure.generic`);
  }
}
function Sr(e, t) {
  let { title: n } = t;
  switch (e) {
    case `filesInUse`:
    case `driveNotResponding`:
      return {
        message: c.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: xr(e, t) }),
        offersRetry: !0,
      };
    case `location`:
      return {
        message: c.t(`games:toasts.downloadFailedLocationUnavailable`, { title: n }),
        offersRetry: !1,
      };
    case `diskFull`:
      return { message: c.t(`games:toasts.downloadFailedDiskFull`, { title: n }), offersRetry: !1 };
    case `launcherDataAccessDenied`:
    case `launcherDataWriteFailed`:
      return {
        message: c.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: xr(e, t) }),
        offersRetry: e === `launcherDataWriteFailed`,
      };
    case `driveCorrupt`:
    case `filesStayDamaged`:
    case `folderNotWritable`:
      return {
        message: c.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: xr(e, t) }),
        offersRetry: !1,
        ...(e === `folderNotWritable` && { offersFolderDialog: !0 }),
      };
    case `componentListUnavailable`:
    case `importedSelectionUnavailable`:
      return {
        message: c.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: xr(e, t) }),
        offersRetry: e === `componentListUnavailable`,
      };
    case `notEntitled`:
      return {
        message: c.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: xr(e, t) }),
        offersRetry: !0,
      };
    case `generic`:
      return { message: c.t(`games:toasts.downloadFailed`, { title: n }), offersRetry: !1 };
  }
}
function Cr(e, t, n) {
  let r = n
    ? `games:toasts.downloadFailedDataDriveFull`
    : `games:toasts.downloadFailedDataDriveFullAlone`;
  return c.t(r, { title: e, drive: t });
}
function wr(e) {
  return M(), W((t) => (e && e in t.failed ? br(t.failed[e].reason) : null));
}
function Tr(e) {
  let t = W((t) => (e && e in t.failed ? t.failed[e].refusedBy : null));
  return R((e) => he(t, e.catalog));
}
var Er = `unknown`,
  Dr = `Windows|Win64|Win32|Mac|MacOS|Linux|Android|IOS`,
  Or = RegExp(`-(?:${Dr})$`, `i`),
  kr = RegExp(`^(?:${Dr})$`, `i`),
  Ar = /^\+\+[^+]+\+/;
function jr(e) {
  if (!e) return null;
  let t = e.trim();
  if (!t || t.toLowerCase() === Er) return null;
  let n = t.replace(Ar, ``).replace(Or, ``);
  return !n || kr.test(n) ? t : n;
}
var Mr = /^[0-9a-f]{32}$/i,
  Nr = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
  Pr = /^\+\+([^+]+)\+/;
function Fr(e) {
  return e ? Mr.test(e) || Nr.test(e) : !1;
}
function Ir(e) {
  return !!e?.title && !Fr(e.title);
}
function Lr(e, t) {
  if (!Fr(e.appName)) return null;
  let { libraryItems: n, catalog: r, installedGames: i, liveVersion: a } = t,
    o = N(e),
    s = r[e.itemId],
    c = s?.mainGameItem?.id,
    l = c ? r[c] : void 0,
    u = i?.find((e) => N(e.appId) === o),
    d = a || u?.pendingVersion || u?.version || null,
    f = jr(d);
  if (Ir(s)) return { product: s.title, version: f, imageUrl: pe(s) ?? pe(l), ownTitle: !0 };
  let p = Ir(l)
      ? []
      : [
          ...new Set(
            n
              ?.filter((t) => t.appId.namespaceId === e.namespaceId && N(t.appId) !== o)
              .map((e) => r[e.appId.itemId])
              .filter((e) => Ir(e) && !e.mainGameItem),
          ),
        ],
    m = Ir(l) ? l : p.length === 1 ? p[0] : void 0,
    h = d?.match(Pr)?.[1] ?? null;
  return { product: m?.title ?? h, version: f, imageUrl: pe(m), ownTitle: !1 };
}
function Rr(e, t) {
  let { product: n, version: r, ownTitle: i } = e;
  return n && i
    ? n
    : n && r
      ? t(`artifact.productBuildVersion`, { product: n, version: r })
      : r
        ? t(`artifact.buildVersion`, { version: r })
        : n
          ? t(`artifact.productBuild`, { product: n })
          : null;
}
function zr(e, t) {
  let { version: n, ownTitle: r } = e;
  return r && n ? t(`artifact.buildVersion`, { version: n }) : null;
}
function Br(e, t, n) {
  let r = t.libraryItems?.find((t) => N(t.appId) === e)?.appId ?? Bn(e);
  if (!r) return null;
  let i = t.catalog[r.itemId]?.title;
  if (i && !Fr(i)) return i;
  let a = Ie(r.namespaceId);
  if (a) return a;
  let o = Lr(r, t);
  return o ? Rr(o, n) : r.appName;
}
var Vr = a((e) => ({
    byApp: {},
    set: (t, n) => e((e) => (e.byApp[t] === n ? e : { byApp: { ...e.byApp, [t]: n } })),
  })),
  Hr = new Set();
function Ur(e, t) {
  let n = pe(t ?? void 0);
  if (!n) return;
  let r = N(e);
  Hr.has(r) ||
    Vr.getState().byApp[r] ||
    (Hr.add(r),
    I(`prefetch_hero`, { hero: { url: n, md5: null } })
      .then((e) => {
        e?.localUrl && Vr.getState().set(r, e);
      })
      .catch(() => {})
      .finally(() => {
        Hr.delete(r);
      }));
}
function Wr(e, t) {
  let n = pe(t ?? void 0);
  if (!n) return;
  let r = N(e);
  Hr.has(r) ||
    Vr.getState().byApp[r] ||
    (Hr.add(r),
    I(`get_hero`, { hero: { url: n, md5: null } })
      .then((e) => {
        e?.localUrl && Vr.getState().set(r, e);
      })
      .catch(() => {})
      .finally(() => {
        Hr.delete(r);
      }));
}
function Gr(e) {
  return e?.clientPresent && e.gameInstalled ? `play` : `install`;
}
function Kr(e) {
  return e === `play` ? `launch` : `install`;
}
function qr(e) {
  return e === `play`
    ? `partner:toasts.acquisitionStartedForPlay`
    : `partner:toasts.acquisitionStarted`;
}
function Jr() {
  let e = _e((e) => e.addToast),
    t = (0, K.useCallback)((e) => {
      H.cancelPartnerClientAcquisition(e)
        .then((e) => {
          e.status === `error` &&
            i(
              `warn`,
              `Library.Partner.AcquisitionCancelFailed`,
              `cancel_partner_client_acquisition failed`,
              { ...k(e.error), context: { error: e.error } },
            );
        })
        .catch((e) => {
          i(
            `warn`,
            `Library.Partner.AcquisitionCancelFailed`,
            `cancel_partner_client_acquisition threw`,
            { ...k(e), context: { error: e } },
          );
        });
    }, []),
    n = (0, K.useCallback)(
      (t, n) => {
        let r = N(t.appId),
          a = L(r);
        if ((z.getState().endAwaiting(r), a)) {
          let r = dn[a.provider],
            i = R.getState().catalog[t.appId.itemId];
          e(c.t(`partner:toasts.waitEnded`, { client: r, title: n }), `info`, 6e3, {
            gameName: n,
            imageUrl: se(i) ?? void 0,
          });
        }
        I(`end_partner_install_wait`, { appId: t.appId })
          .then((e) => {
            e && z.getState().upsertTitle(r, e);
          })
          .catch((e) => {
            i(`warn`, `Library.Partner.PostWaitReadFailed`, `end_partner_install_wait failed`, {
              ...k(e),
              context: { error: e },
            });
          });
      },
      [e],
    );
  return {
    requestPartnerAction: (0, K.useCallback)(
      (n, r, i) => {
        let a = N(n.appId),
          o = L(a);
        if (!o) return !1;
        let s = dn[o.provider],
          l = R.getState().catalog[n.appId.itemId],
          u = se(l) ?? void 0;
        if (!o.platformSupported || o.stateUndeterminable) return !0;
        if (o.accountLinkRequired) return Yr(o.provider, { addToast: e, client: s }), !0;
        if (o.redemptionRequired)
          return (
            $r({ addToast: e, appId: n.appId, appIdKey: a, client: s, title: r, imageUrl: u }), !0
          );
        if (!z.getState().beginRequest(a)) return !0;
        let d = {
          addToast: e,
          client: s,
          title: r,
          imageUrl: u,
          appId: n.appId,
          appIdKey: a,
          intent: i,
          onAcquire: () => {
            I(`begin_partner_client_acquisition`, { appId: n.appId, action: Kr(i) }).catch((e) => {
              oi(e, { ...d, phase: `acquisition` });
            });
          },
        };
        return (
          (async () => {
            try {
              if (!o.clientPresent) {
                try {
                  await I(`begin_partner_client_acquisition`, { appId: n.appId, action: Kr(i) });
                } catch (e) {
                  oi(e, { ...d, phase: `acquisition` });
                  return;
                }
                e(c.t(qr(i), { client: s, title: r }), `info`, 12e3, {
                  gameName: r,
                  imageUrl: u,
                  secondaryActionLabel: c.t(`common:actions.cancel`),
                  secondaryActionHandler: () => t(n.appId),
                });
                return;
              }
              o.accountLinkUndetermined &&
                e(c.t(`partner:toasts.accountLinkUndetermined`, { client: s }), `warning`, 8e3, {
                  gameName: r,
                  imageUrl: u,
                }),
                o.redemptionHeldElsewhere &&
                  e(c.t(`partner:toasts.codesHeldElsewhere`, { client: s }), `info`, 8e3, {
                    gameName: r,
                    imageUrl: u,
                  }),
                i === `play`
                  ? (e(c.t(`partner:toasts.launchStarted`, { client: s, title: r }), `info`, 6e3, {
                      gameName: r,
                      imageUrl: u,
                    }),
                    await I(`launch_game`, { appId: n.appId, extraLaunchOptionId: null }))
                  : (e(c.t(`partner:toasts.installStarted`, { client: s, title: r }), `info`, 6e3, {
                      gameName: r,
                      imageUrl: u,
                    }),
                    await I(`install_game`, { appId: n.appId, installPath: null }));
            } catch (e) {
              oi(e, { ...d, phase: `handoff` });
            } finally {
              z.getState().endRequest(a);
            }
          })(),
          !0
        );
      },
      [e, t],
    ),
    cancelPartnerAcquisition: t,
    endPartnerInstallWait: n,
  };
}
async function Yr(e, t) {
  let n = await H.openPartnerAccountLink(e, {
    lang: c.language,
    successHeading: c.t(`partner:browserPage.successTitle`),
    successBody: c.t(`partner:browserPage.successBody`),
    errorHeading: c.t(`partner:browserPage.errorTitle`),
    errorBody: c.t(`partner:browserPage.errorBody`),
  });
  n.status === `error` &&
    (i(
      `warn`,
      `Library.Partner.AccountLinkOpenFailed`,
      `Failed to open the partner account-linking page`,
      { ...k(n.error), provider: e, context: { error: j(n.error) } },
    ),
    t.addToast(c.t(`partner:toasts.accountLinkOpenFailed`, { client: t.client }), `error`));
}
function Xr(e, t) {
  (!t.accountLinkRequired || t.accountLinkUndetermined) &&
    z.getState().upsertTitle(e, { ...t, accountLinkRequired: !0, accountLinkUndetermined: !1 });
}
async function Zr(e) {
  let { addToast: t, appIdKey: n, title: r, imageUrl: i } = e,
    a = L(n);
  (a ||= (await Qe(), L(n))), a && Xr(n, a);
  let o = a?.provider ?? null;
  t(
    o
      ? c.t(`partner:toasts.accountNotLinked`, { client: dn[o] })
      : c.t(`partner:toasts.accountNotLinkedUnknownClient`),
    `error`,
    15e3,
    {
      gameName: r,
      imageUrl: i,
      actionLabel: c.t(`partner:actions.linkAccount`),
      actionHandler: () => {
        Qr(L(n)?.provider ?? o, t);
      },
    },
  );
}
async function Qr(e, t) {
  e
    ? await Yr(e, { addToast: t, client: dn[e] })
    : t(c.t(`partner:toasts.accountLinkUnresolved`), `error`, 1e4);
}
async function $r(e) {
  let { addToast: t, appId: n, appIdKey: r, client: a, title: o, imageUrl: s } = e;
  if (!z.getState().beginRequest(r)) return;
  let l = { gameName: o, imageUrl: s };
  try {
    let e = await H.redeemPartnerCodes(n);
    e.status === `error`
      ? ri(e.error, { addToast: t, client: a, title: o, toastOptions: l })
      : ei(e.data, { addToast: t, client: a, title: o, toastOptions: l });
  } catch (e) {
    i(`warn`, `Library.Partner.RedemptionFailed`, `redeem_partner_codes threw`, {
      ...k(e),
      context: { error: j(e) },
    }),
      t(c.t(`partner:toasts.redeemFailedGeneric`, { client: a }), `error`, 1e4, l);
  } finally {
    await Qe(), z.getState().endRequest(r);
  }
}
function ei(e, { addToast: t, client: n, toastOptions: r }) {
  switch (e.outcome) {
    case `redeemed`:
      t(c.t(`partner:toasts.redeemed`, { client: n }), `info`, 8e3, r);
      return;
    case `nothingToRedeem`:
      return;
    case `partiallyFailed`:
    case `failed`: {
      if (e.failedItems.length === 0) {
        t(c.t(`partner:toasts.redeemFailedGeneric`, { client: n }), `error`, 1e4, r);
        return;
      }
      let i = ni(e.failedItems);
      t(c.t(`partner:toasts.redeemPartial`, { client: n, items: i }), `error`, 12e3, r);
      return;
    }
    default:
      e.outcome, t(c.t(`partner:toasts.redeemFailedGeneric`, { client: n }), `error`, 1e4, r);
  }
}
function ti(e) {
  let t = e.appId.split(`:`)[1];
  return (
    (t ? R.getState().catalog[t]?.title : void 0) ||
    e.title ||
    c.t(`partner:toasts.redeemUnnamedItem`)
  );
}
function ni(e) {
  let t = [...new Set(e.map(ti))];
  return new Intl.ListFormat(c.language, { type: `conjunction` }).format(t);
}
function ri(e, { addToast: t, client: n, title: r, toastOptions: a }) {
  let o = A(e) ? e.code : null;
  o === `AUTH_ERROR`
    ? t(c.t(`partner:toasts.signInRequired`, { client: n, title: r }), `error`, 1e4, a)
    : (o !== `PARTNER_REDEMPTION_FAILED` &&
        i(
          `warn`,
          `Library.Partner.RedemptionFailed`,
          `redeem_partner_codes returned an unexpected error`,
          { ...k(e), context: { error: j(e) } },
        ),
      t(c.t(`partner:toasts.redeemFailedGeneric`, { client: n }), `error`, 1e4, a));
}
function ii(e, t) {
  (!t.redemptionRequired || t.accountLinkRequired || t.accountLinkUndetermined) &&
    z
      .getState()
      .upsertTitle(e, {
        ...t,
        redemptionRequired: !0,
        accountLinkRequired: !1,
        accountLinkUndetermined: !1,
      });
}
async function ai(e) {
  let { addToast: t, appId: n, appIdKey: r, title: i, imageUrl: a } = e,
    o = L(r);
  (o ||= (await Qe(), L(r))), o && ii(r, o);
  let s = (e) => dn[e?.provider ?? `ubisoftConnect`];
  t(c.t(`partner:toasts.redemptionRequired`, { client: s(o) }), `error`, 15e3, {
    gameName: i,
    imageUrl: a,
    actionLabel: c.t(`partner:actions.redeem`),
    actionHandler: () => {
      $r({ addToast: t, appId: n, appIdKey: r, client: s(L(r) ?? o), title: i, imageUrl: a });
    },
  });
}
function oi(e, t) {
  let {
      addToast: n,
      client: r,
      title: i,
      imageUrl: a,
      onAcquire: o,
      appId: s,
      appIdKey: l,
      intent: u,
      phase: d,
    } = t,
    f = A(e) ? e.code : null,
    p = { gameName: i, imageUrl: a };
  switch (f) {
    case `PARTNER_CLIENT_MISSING`:
      n(c.t(qr(u), { client: r, title: i }), `info`, 12e3, {
        ...p,
        actionLabel: c.t(`partner:actions.getClient`, { client: r }),
        actionHandler: o,
      });
      return;
    case `PARTNER_ACCOUNT_NOT_LINKED`:
      Zr({ addToast: n, appIdKey: l, title: i, imageUrl: a });
      return;
    case `PARTNER_REDEMPTION_REQUIRED`:
      ai({ addToast: n, appId: s, appIdKey: l, title: i, imageUrl: a });
      return;
    case `PARTNER_AUTH_FAILED`:
      n(c.t(`partner:toasts.authFailed`, { client: r }), `error`, 1e4, p);
      return;
    case `PARTNER_HANDOFF_FAILED`:
      n(c.t(`partner:toasts.handoffFailed`, { client: r, title: i }), `error`, 1e4, p);
      return;
    case `AUTH_ERROR`:
      n(c.t(`partner:toasts.signInRequired`, { client: r, title: i }), `error`, 1e4, p);
      return;
    case `PLATFORM_UNAVAILABLE`:
      n(c.t(`partner:tooltip.clientUnavailableHere`, { client: r }), `info`, 8e3, p);
      return;
    case `CABINED_LAUNCH_BLOCKED`:
      return;
    case `PARTNER_CLIENT_ACQUISITION_FAILED`:
      n(c.t(`partner:toasts.acquisitionFailed`, { client: r }), `error`, 1e4, p);
      return;
    case `PARTNER_INSTALLER_ELEVATION_DECLINED`:
      n(c.t(`partner:toasts.elevationDeclined`, { client: r }), `info`, 1e4, p);
      return;
    default:
      n(
        d === `acquisition`
          ? c.t(`partner:toasts.acquisitionFailed`, { client: r })
          : c.t(`partner:toasts.handoffFailed`, { client: r, title: i }),
        `error`,
        1e4,
        p,
      );
  }
}
var si = new Map(),
  ci = 3e5;
function li(e) {
  let t = N(e),
    { setUpdating: n, clearUpdating: r } = ve.getState();
  n(t);
  let i = si.get(t);
  i && clearTimeout(i),
    si.set(
      t,
      setTimeout(() => {
        r(t), si.delete(t);
      }, ci),
    );
}
function ui(e) {
  ve.getState().clearUpdating(e);
  let t = si.get(e);
  t && clearTimeout(t), si.delete(e);
}
function di() {
  let e = _e((e) => e.addToast),
    t = ve((e) => e.updatingGames),
    n = (0, K.useCallback)(
      async (t, r) => {
        let i = N(t),
          { setUpdating: a, clearUpdating: s } = ve.getState();
        if (ve.getState().updatingGames.has(i)) return;
        a(i), V.getState().setOptimistic(i, `updating`);
        let l = si.get(i);
        l && clearTimeout(l),
          si.set(
            i,
            setTimeout(() => {
              s(i), si.delete(i);
            }, ci),
          );
        try {
          let e = await I(`update_game`, { appId: t });
          o(`User.GameUpdateStarted`, { ...ge(t), operation_id: e ?? null }), e ?? ui(i);
        } catch (a) {
          s(i), V.getState().clearOptimistic(i);
          let o = si.get(i);
          if (
            (o && clearTimeout(o),
            si.delete(i),
            ht(a, { appId: t, action: `update`, continue: () => n(t, r) }))
          )
            return;
          let l = A(a)
              ? fe(a, c.getFixedT(null, `errors`))
              : a instanceof Error
                ? a.message
                : c.t(`games:toasts.unknownError`),
            u = se(R.getState().catalog[t.itemId]) ?? void 0;
          e(c.t(`games:toasts.updateFailed`, { title: r, message: l }), `error`, 1e4, {
            gameName: r,
            imageUrl: u,
            userInitiated: !0,
          });
        }
      },
      [e],
    );
  return { updateGame: n, isUpdating: (0, K.useCallback)((e) => t.has(N(e)), [t]) };
}
var fi = a((e) => ({ appId: null, open: (t) => e({ appId: t }), close: () => e({ appId: null }) })),
  pi = `fortnite-linux-unavailable`,
  mi = `https://www.epicgames.com/help/fortnite-battle-royale-c-34254770/gameplay-c-33726977/can-i-play-fortnite-on-linux-a22610900`,
  hi = `https://www.easy.ac/support/articles#linux-setup`,
  gi = `fn`;
function _i(e, t, n, r) {
  return t === `Linux` && e.namespaceId === gi && (n || r.has(N(e)));
}
function vi() {
  let e = M(),
    t = ct(pi, !0),
    n = gt();
  return (0, K.useCallback)((r) => _i(r, e, t, n), [e, t, n]);
}
function yi() {
  let e = M(),
    t = ct(pi, !0),
    n = gt(),
    r = mt((e) => e.readiness);
  return (0, K.useCallback)(
    (a, { onContinue: o, final: s = !1 } = {}) => {
      if (_i(a, e, t, n))
        return (
          i(
            `debug`,
            `Compat.FortniteLinuxInstallIntercepted`,
            `Install of a Fortnite-family item on Linux intercepted; showing the not-available notice`,
            { app_id: N(a) },
          ),
          fi.getState().open(a),
          !0
        );
      if (e === `Linux` && !t && a.namespaceId === gi) {
        if (r === null || r.length === 0) return !1;
        let e = mt.getState();
        if (!o) {
          let t = N(a);
          if (s ? e.takeContinued(t) : e.peekContinued(t)) return !1;
        }
        return (
          i(
            `debug`,
            `Compat.FortniteEacInstallIntercepted`,
            `Install of a Fortnite-family item on Linux intercepted; showing the EAC readiness warning`,
            { app_id: N(a), count: r.length },
          ),
          e.open({ appId: a, action: `install`, failed: r, onContinue: o }),
          !0
        );
      }
      return !1;
    },
    [e, t, n, r],
  );
}
function bi(e, t) {
  return e && !ze(t.namespaceId);
}
async function xi(e, t) {
  try {
    await I(`create_desktop_shortcut`, { appId: e, title: t });
  } catch (t) {
    i(`warn`, `Install.ShortcutCreateFailed`, `create_desktop_shortcut failed`, {
      ...k(t),
      app_id: N(e),
      context: { error: j(t) },
    });
  }
}
function Si(e) {
  let {
    appId: t,
    installPath: n,
    selectedTags: r,
    secondaryActions: i,
    operationId: a,
    surface: o,
  } = e;
  return I(`install_game`, {
    appId: t,
    installPath: n,
    ...(r ? { selectedTags: r } : {}),
    ...(i && i.length > 0 ? { secondaryActions: i.map((e) => ({ appId: e, tags: null })) } : {}),
    ...(a ? { operationId: a } : {}),
    ...(o ? { surface: o } : {}),
  });
}
var Ci = (e) => e,
  wi = (e) => e;
function Ti(e, t, n) {
  let r = new Set(t),
    i = n?.baseDownloadSize ?? 0,
    a = n?.baseInstallSize ?? 0;
  for (let t of e)
    r.has(t.uniqueId) &&
      (t.downloadSize != null && (i += t.downloadSize),
      t.installSize != null && (a += t.installSize));
  return { downloadSize: i, installSize: a };
}
function Ei(e) {
  return e.requires ?? [];
}
function Di(e, t) {
  return e.filter((e) => Ei(e).includes(t));
}
function Oi(e, t, n) {
  let r = [...n];
  for (; r.length > 0; ) {
    let n = r.pop();
    if (t.has(n)) continue;
    let i = e.get(n);
    i && (t.add(n), r.push(...Ei(i)));
  }
}
function ki(e, t) {
  let n = new Map(e.map((e) => [e.uniqueId, e])),
    r = new Set();
  return Oi(n, r, t), r;
}
function Ai(e) {
  let t = e.filter((e) => e.isRequired || e.isDefaultSelected).map((e) => e.uniqueId);
  return Array.from(ki(e, t), Ci);
}
function ji(e, t) {
  let n = new Set(e),
    r = [];
  for (let e of t)
    if (n.has(e.uniqueId))
      for (let t of e.tags) {
        let e = wi(t);
        r.includes(e) || r.push(e);
      }
  return r;
}
var Mi = ``;
function Ni(e, t) {
  if (!t || t.length === 0) return null;
  let n = new Set(t.filter((e) => e !== Mi)),
    r = Pi(e),
    i = new Set();
  for (let t of e) {
    let e = t.tags.filter((e) => e !== Mi && !r.has(e)),
      a = e.length > 0 ? e : t.tags;
    (t.isRequired || a.some((e) => n.has(e))) && i.add(t.uniqueId);
  }
  return i;
}
function Pi(e) {
  let t = new Map();
  for (let n of e) for (let e of new Set(n.tags)) e !== Mi && t.set(e, (t.get(e) ?? 0) + 1);
  return new Set([...t].filter(([, e]) => e > 1).map(([e]) => e));
}
function Fi(e, t) {
  return ki(e, t ?? e.filter((e) => e.isRequired).map((e) => e.uniqueId));
}
function Ii(e, t, n) {
  let r = new Set(t),
    i = new Map(e.map((e) => [e.uniqueId, e]));
  if (r.has(n)) {
    let t = [n];
    for (; t.length > 0; ) {
      let n = t.pop();
      if (r.delete(n)) for (let i of Di(e, n)) r.has(i.uniqueId) && t.push(i.uniqueId);
    }
    return r;
  }
  return Oi(i, r, [n]), r;
}
function Li(e) {
  return e.some(
    (e) =>
      e.logic?.requiredRule != null ||
      e.logic?.invisibleSelectedExpression != null ||
      e.logic?.defaultSelectedExpression != null ||
      (e.invisible && (e.logic?.contentErrors.length ?? 0) > 0),
  );
}
function Ri(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return Array.isArray(t.selected) && Array.isArray(t.locked) && Array.isArray(t.tags);
}
function zi(e) {
  return e.tags.map(wi);
}
function Bi(e, t) {
  if (!t?.hasRules) return e;
  let n = new Map(t.rowSizes.map((e) => [e.componentId, e]));
  return e.map((e) => {
    if (e.invisible) return { ...e, installSize: null, downloadSize: null };
    let t = n.get(e.uniqueId);
    return t ? { ...e, installSize: t.installSize, downloadSize: t.downloadSize } : e;
  });
}
function Vi(e) {
  return !e?.hasRules || e.installSize == null || e.downloadSize == null
    ? null
    : { downloadSize: e.downloadSize, installSize: e.installSize };
}
function Hi(e) {
  let t = e.filter((e) => !e.invisible),
    n = new Map(t.map((e) => [e.uniqueId, { comp: e, children: [] }])),
    r = [];
  for (let e of t) {
    let t = n.get(e.uniqueId),
      i = e.logic?.parentId ? n.get(e.logic.parentId) : void 0;
    i ? i.children.push(t) : r.push(t);
  }
  return r;
}
function Ui(e, t) {
  let n = new Set(t);
  return e
    .filter((e) => e.logic?.isGroup && e.isRequired)
    .filter((t) => !e.some((e) => e.logic?.parentId === t.uniqueId && n.has(e.uniqueId)))
    .map((e) => e.uniqueId);
}
function Wi(e) {
  return e.logic?.isGroup === !0 && e.tags.every((e) => e === Mi);
}
function Gi(e, t, n, r) {
  return n?.hasRules && !r ? zi(n) : ji(Array.from(e), t);
}
function Ki(e, t) {
  return e !== null && t > 0 && e < t;
}
async function qi(e) {
  try {
    let t = await I(`get_disk_free_space`, { path: e });
    return typeof t == `number` && Number.isFinite(t) ? t : null;
  } catch {
    return null;
  }
}
async function Ji(e) {
  let {
    appId: t,
    components: n,
    selectedIds: r,
    sdInfo: i,
    queryClient: a,
    resolvedInstallSize: o,
  } = e;
  if (o != null && o > 0) return o;
  if (n.length > 0) {
    let { installSize: e } = Ti(n, r, i);
    return e > 0 ? e : null;
  }
  try {
    let e = await a.fetchQuery({
      queryKey: Be.game(t, null),
      queryFn: () =>
        I(`get_manifest_info`, { appId: t, selectedTags: null, purpose: `quick_install` }),
      staleTime: Fe,
    });
    return e.installSize > 0 ? e.installSize : null;
  } catch {
    return null;
  }
}
var Yi = new Set([`queued`, `updating`]);
function Xi(e) {
  return !e || D(e) ? !1 : (e.categories ?? []).some((e) => e.path === `applications`);
}
function Zi(e, t) {
  return (n) => {
    let r = t[n.itemId];
    return (
      n.namespaceId === e.namespaceId &&
      n.itemId !== e.itemId &&
      r?.mainGameItem?.id === e.itemId &&
      Xi(r)
    );
  };
}
function Qi(e) {
  return e !== void 0 && Yi.has(e);
}
function $i(e) {
  let t = W.getState();
  return !Qi(V.getState().states.get(N(e))) || ot(t, e)
    ? null
    : st(t.queueTopology, Zi(e, R.getState().catalog));
}
function ea(e, t, n, r) {
  if (Qi(t)) return at(n, Zi(e, r));
}
var ta = new Map();
function na(e, t) {
  let n = ta.get(e);
  if (n) {
    let r = n.inFlightSince !== null && t - n.inFlightSince < 3e4;
    if (r || t - n.lastPressAt < 1e3)
      return (
        (n.lastPressAt = t),
        n.ignoring ||
          ((n.ignoring = !0),
          i(
            `debug`,
            `Download.ControlPressIgnored`,
            `Ignoring Pause/Resume presses that come faster than the last one settles`,
            { app_id: e, context: { inFlight: r } },
          )),
        null
      );
  }
  let r = { inFlightSince: t, lastPressAt: t, ignoring: !1 };
  return ta.set(e, r), r;
}
async function ra(e, t) {
  let n = na(e, performance.now());
  if (n)
    try {
      await t();
    } finally {
      n.inFlightSince = null;
    }
}
var ia = { byApp: (e) => [`gameSettings`, e] };
function aa(e) {
  return oe({
    queryKey: ia.byApp(e ? N(e) : ``),
    queryFn: e
      ? async () => {
          let t = await H.getGameSettings(e);
          return t.status === `error`
            ? (i(`warn`, `Library.GameSettingsReadFailed`, `read failed; treating as unset`, {
                ...k(t.error),
                context: { err: j(t.error) },
              }),
              null)
            : (t.data ?? null);
        }
      : ye,
    staleTime: 3e5,
  });
}
function oa(e) {
  return ze(e.appId.namespaceId);
}
async function sa(e, t, n) {
  try {
    let n = await H.setGameSettings(e, {
      autoUpdate: t.autoUpdate,
      priorityDownload: !1,
      additionalCommandsEnabled: !1,
      additionalCommands: ``,
    });
    if (n.status === `error`) throw n.error;
  } catch (e) {
    i(`debug`, `Install.GameSettingsSaveFailed`, `Failed to persist per-game settings`, {
      ...k(e),
      context: { error: e },
    });
    return;
  }
  await n.invalidateQueries({ queryKey: ia.byApp(N(e)) });
}
var ca = Symbol(`malformed reply`);
function la(e, t, n) {
  let r = n === ca;
  i(`warn`, `Install.SelectionResolveFailed`, e, {
    ...(r ? {} : k(n)),
    app_id: t,
    context: { error: r ? `malformed reply` : j(n) },
  });
}
var ua = `resolve_sd_selection failed for quick install`;
async function da(e, t) {
  let n;
  try {
    n = await t.fetchQuery({
      queryKey: Re.game(e.appId),
      queryFn: () => I(`get_selective_download_info`, { appId: e.appId, purpose: `quick_install` }),
      staleTime: Fe,
    });
  } catch {
    return null;
  }
  let r = n?.components ?? [],
    i = r.length > 0;
  if (!i)
    return {
      components: r,
      selectedIds: [],
      selectedTags: void 0,
      hasSelectiveDownload: i,
      sdInfo: n,
      resolvedSizes: null,
      groupErrors: [],
    };
  let a = await fa(e);
  if (a)
    return {
      components: r,
      selectedIds: Array.from(ki(r, a.selected)),
      selectedTags: zi(a),
      hasSelectiveDownload: i,
      sdInfo: n,
      resolvedSizes: Vi(a),
      groupErrors: [...a.groupErrors],
    };
  let o = Ai(r);
  return {
    components: r,
    selectedIds: o,
    selectedTags: ji(o, r),
    hasSelectiveDownload: i,
    sdInfo: n,
    resolvedSizes: null,
    groupErrors: Ui(r, o),
  };
}
async function fa(e) {
  try {
    let t = await H.resolveSdSelection(e.appId, null);
    if (t.status === `ok` && Ri(t.data)) return t.data;
    la(ua, N(e.appId), t.status === `error` ? t.error : ca);
  } catch (t) {
    la(ua, N(e.appId), t);
  }
  return null;
}
function pa(e, t, n, r) {
  if (t?.mainGameItem?.id !== n) return !1;
  if (!be(t)) return !0;
  let i = r.get(N(e.appId));
  return i !== void 0 && i !== `canInstall`;
}
function ma(e, t, n) {
  let r = new Map();
  for (let i of e) {
    let e = t[i.appId.itemId],
      a = e?.mainGameItem?.id;
    if (!a || !pa(i, e, a, n)) continue;
    let o = r.get(a);
    o ? o.push(i) : r.set(a, [i]);
  }
  return r;
}
function ha(e, t, n, r) {
  let i = n[e.appId.itemId]?.id;
  return i ? t.filter((e) => pa(e, n[e.appId.itemId], i, r)) : [];
}
function ga(e, t, n) {
  let r = n[e.appId.itemId]?.mainGameItem?.id;
  return r ? (t.find((e) => n[e.appId.itemId]?.id === r) ?? null) : null;
}
function _a(e, t) {
  let n = new Map();
  if (!e || !t) return n;
  for (let r of e) {
    let e = N(r.appId),
      i = t.get(e);
    i != null && i > 0 && n.set(e, i);
  }
  return n;
}
function va(e, t, n, r, i) {
  if (!D(n[e.appId.itemId])) return !1;
  let a = ga(e, t, n);
  if (!a) return !1;
  let o = N(a.appId);
  return !r.has(o) && i(o) === `canInstall`;
}
function ya(e) {
  return (
    e.getQueryData(He) !== void 0 && e.getQueryData(B.installed) !== void 0 && V.getState().hydrated
  );
}
function ba(e, t) {
  let n = t.getQueryData(He)?.library.items,
    r = t.getQueryData(B.installed);
  if (!n || !r || !V.getState().hydrated) return !1;
  let i = new Set(r.map((e) => N(e.appId)));
  return va(e, n, R.getState().catalog, i, Ke);
}
function xa(e, t) {
  return A(e) && e.code === `PROCESS_RUNNING_FROM_FOLDER` && e.processName
    ? c.t(`games:toasts.uninstallProgramRunning`, { title: t, process: e.processName })
    : A(e) && e.code === `FILES_IN_USE`
      ? c.t(`games:toasts.uninstallFilesInUse`, { title: t })
      : c.t(`games:toasts.uninstallFailed`, {
          title: t,
          message: fe(e, c.getFixedT(null, `errors`)),
        });
}
async function Sa(e, t) {
  let n = await H.getDlcManifestSizes(e, t);
  if (n.status === `error`) return null;
  let r = n.data,
    i = 0;
  for (let e of t) {
    let t = N(e),
      n = r.find((e) => N(e.appId) === t);
    if (n?.status !== `AVAILABLE` || n.installSize === null) return null;
    i += n.installSize;
  }
  return i;
}
var Ca = new Map(),
  wa = 3e4;
function Ta(e) {
  let t = Ca.get(e);
  t && (t.replaced = !0);
  let n = { startedAt: performance.now(), replaced: !1 };
  return (
    Ca.set(e, n),
    {
      isCurrent: () => !n.replaced,
      release: () => {
        Ca.get(e) === n && Ca.delete(e);
      },
    }
  );
}
function Ea(e) {
  let t = Ca.get(e);
  if (t) {
    let n = Math.round(performance.now() - t.startedAt);
    if (n < wa)
      return (
        i(
          `debug`,
          `Install.QuickInstallAlreadyRunning`,
          `Ignoring a one-click install press while an earlier request has not reached the queue`,
          { app_id: e },
        ),
        null
      );
    i(
      `warn`,
      `Install.QuickInstallStuck`,
      `An earlier install request never reached the queue; letting this press through`,
      { app_id: e, duration_ms: n },
    );
  }
  return Ta(e);
}
function Da(e) {
  return Ta(e);
}
function Oa(e, t, n) {
  if (n) return n;
  let r = ot(W.getState(), t) ?? $i(t);
  return r || i(`debug`, e, `No operation holds the app; nothing to act on`, { app_id: N(t) }), r;
}
function ka({ addToast: e, appId: t, title: n, kept: r }) {
  let a = se(R.getState().catalog[t.itemId]) ?? void 0;
  e(c.t(`games:toasts.uninstallKeptFiles`, { title: n, count: r.fileCount }), `info`, 1e4, {
    gameName: n,
    imageUrl: a,
    actionLabel: c.t(`games:toasts.uninstallKeptFilesAction`),
    actionHandler: () => {
      I(`open_ue_engine_dir`, { path: r.folder }).catch((e) => {
        i(`warn`, `Engines.FolderOpenFailed`, `open_ue_engine_dir failed`, k(e));
      });
    },
    userInitiated: !0,
  });
}
function Aa() {
  let e = Se(),
    t = _e((e) => e.addToast),
    n = W((e) => e.removeActiveDownload),
    r = W((e) => e.removeFromCompleted),
    a = yi(),
    s = (0, K.useCallback)(
      async (e, l, u, d) => {
        let f = R.getState().catalog[e.appId.itemId],
          p = Ce(e, f),
          m = se(f) ?? void 0;
        Ur(e.appId, f);
        let h = N(e.appId);
        if (L(h))
          return (
            i(
              `debug`,
              `Install.PartnerTitleRefused`,
              `Refusing to install a partner-managed title through the Epic path; route it through usePartnerActions.`,
              { app_id: h },
            ),
            !1
          );
        if (a(e.appId, { final: !0 })) return !1;
        V.getState().setOptimistic(h, `queued`), r(e.appId), mr({ kind: `removed`, keys: [h] });
        try {
          let t = await Si({
            appId: e.appId,
            installPath: l || null,
            selectedTags: u,
            secondaryActions: d?.secondaryActions,
            operationId: d?.operationId,
            surface: d?.surface,
          });
          return (
            o(`User.GameInstallStarted`, {
              ...ge(e.appId),
              operation_id: t ?? null,
              create_shortcut: d?.createShortcut ?? !1,
              has_selective_download: d?.hasSelectiveDownload ?? !1,
              selected_tags: (u ?? []).join(`,`),
              selected_tag_count: u?.length ?? 0,
            }),
            !0
          );
        } catch (r) {
          if (
            (V.getState().clearOptimistic(h),
            n(e.appId),
            A(r) && r.code === `FORTNITE_LINUX_UNAVAILABLE`)
          )
            return !1;
          if (A(r) && r.code === `PARTNER_ACCOUNT_NOT_LINKED`)
            return Zr({ addToast: t, appIdKey: h, title: p, imageUrl: m }), !1;
          if (A(r) && r.code === `PARTNER_REDEMPTION_REQUIRED`)
            return ai({ addToast: t, appId: e.appId, appIdKey: h, title: p, imageUrl: m }), !1;
          if (A(r) && r.code === `PARTNER_INSTALLER_ELEVATION_DECLINED`)
            return (
              t(c.t(`partner:toasts.elevationDeclinedUnknownClient`), `info`, 1e4, {
                gameName: p,
                imageUrl: m,
                userInitiated: !0,
              }),
              !1
            );
          if (A(r) && r.code === `ALREADY_INSTALLING`)
            return (
              t(c.t(`games:toasts.alreadyInstalling`, { title: p }), `error`, 1e4, {
                gameName: p,
                imageUrl: m,
                targetRoute: `/downloads`,
                userInitiated: !0,
              }),
              !1
            );
          if (A(r) && r.code === `INSTALL_LOCATION_OCCUPIED`)
            return (
              t(c.t(`games:toasts.installLocationOccupied`, { title: p }), `error`, 1e4, {
                gameName: p,
                imageUrl: m,
                userInitiated: !0,
              }),
              !1
            );
          if (A(r) && r.code === `INSTALL_LOCATION_UNAVAILABLE`)
            return (
              t(c.t(`games:toasts.installLocationUnavailable`, { title: p }), `error`, 1e4, {
                gameName: p,
                imageUrl: m,
                userInitiated: !0,
                actionLabel: c.t(`common:actions.retry`),
                actionHandler: () =>
                  void s(e, l, u, { secondaryActions: d?.secondaryActions, surface: d?.surface }),
              }),
              !1
            );
          let i = A(r) ? r.message : String(r),
            a;
          a =
            A(r) && r.code === `INSTALL_FOLDER_NOT_WRITABLE`
              ? c.t(`games:toasts.installLocationNotWritable`, { title: p })
              : /install location is unavailable/i.test(i)
                ? c.t(`games:toasts.installLocationUnavailable`, { title: p })
                : c.t(`games:toasts.installFailed`, {
                    title: p,
                    message: r instanceof Error ? r.message : fe(r, c.getFixedT(null, `errors`)),
                  });
          let o =
            A(r) &&
            (r.code === `INSTALL_SELECTION_MATCHED_NOTHING` || r.code === `ARTIFACT_NOT_RELEASED`);
          return (
            t(a, `error`, 1e4, {
              gameName: p,
              imageUrl: m,
              userInitiated: !0,
              ...(o
                ? {}
                : {
                    actionLabel: c.t(`common:actions.retry`),
                    actionHandler: () =>
                      void s(e, l, u, {
                        secondaryActions: d?.secondaryActions,
                        surface: d?.surface,
                      }),
                  }),
              ...O(r),
            }),
            !1
          );
        }
      },
      [n, r, t, a],
    ),
    l = (0, K.useCallback)(
      async (n, r, o) => {
        if (a(n.appId)) return { status: `failed` };
        let l = R.getState().catalog[n.appId.itemId],
          u = Ce(n, l);
        if (D(l) && (!ya(e) || ba(n, e)))
          return { status: `needsDialog`, reason: `launchableAddon` };
        let d;
        try {
          d = await I(`get_settings`);
        } catch (e) {
          return (
            t(
              c.t(`games:toasts.installFailed`, {
                title: u,
                message: fe(e, c.getFixedT(null, `errors`)),
              }),
              `error`,
              1e4,
              { userInitiated: !0 },
            ),
            { status: `failed` }
          );
        }
        let f = xt(
          n.appId,
          d,
          ze(n.appId.namespaceId) ? await Je(e) : [],
          ce.getState().installDirDefaults,
        );
        if (ze(n.appId.namespaceId)) {
          let e = await I(`check_install_location_writable`, { path: f }).catch(
            (e) => (
              i(
                `warn`,
                `Install.LocationCheckFailed`,
                `writability check failed; installing anyway`,
                { ...k(e), app_id: N(n.appId), context: { error: e } },
              ),
              null
            ),
          );
          if (e === `notWritable` || e === `unavailable`)
            return { status: `needsDialog`, reason: `locationNotWritable` };
        }
        let p = await da(n, e);
        if (!p) return { status: `needsDialog`, reason: `componentsUnavailable` };
        if (p.groupErrors.length > 0)
          return { status: `needsDialog`, reason: `requiredGroupEmpty` };
        let m = await Ji({
          appId: n.appId,
          components: p.components,
          selectedIds: p.selectedIds,
          sdInfo: p.sdInfo,
          resolvedInstallSize: p.resolvedSizes?.installSize,
          queryClient: e,
        });
        if (m === null) return { status: `needsDialog`, reason: `sizeUnavailable` };
        let h = r?.withAddons ?? [],
          g = h.length > 0 ? await Sa(n.appId, h) : 0;
        if (g === null) return { status: `needsDialog`, reason: `sizeUnavailable` };
        if (Ki(await qi(f), m + g)) return { status: `needsDialog`, reason: `insufficientSpace` };
        if (!o.isCurrent()) return { status: `alreadyRunning` };
        if (h.length > 0) {
          let e = await H.setAppConfiguration(
            n.appId,
            h.map((e) => ({ appId: e, shouldBeInstalled: !0 })),
            !1,
          );
          e.status === `error` &&
            i(
              `warn`,
              `Install.AddonSelectionSaveFailed`,
              `Failed to save add-ons for quick install`,
              { ...k(e.error), context: { error: e.error } },
            );
        }
        if (!o.isCurrent()) return { status: `alreadyRunning` };
        oa(n) && (await sa(n.appId, { autoUpdate: !1 }, e));
        let _ =
          lt.getState().desktopShortcutOnInstall &&
          bi(ce.getState().supportsDesktopShortcut, n.appId);
        if (!o.isCurrent()) return { status: `alreadyRunning` };
        let v = s(n, f, p.selectedTags, {
          createShortcut: _,
          hasSelectiveDownload: p.hasSelectiveDownload,
          secondaryActions: h,
          surface: r?.surface,
        });
        o.release();
        let y = await v;
        return y && _ && (await xi(n.appId, u)), y ? { status: `started` } : { status: `failed` };
      },
      [e, s, t, a],
    ),
    u = (0, K.useCallback)(
      async (e, t) => {
        let n = Ea(N(e.appId));
        if (!n) return { status: `alreadyRunning` };
        try {
          let r = await l(e, t, n);
          return n.isCurrent()
            ? r
            : (i(
                `debug`,
                `Install.RequestTakenOver`,
                `A one-click install stood down for a later install request`,
                { app_id: N(e.appId) },
              ),
              { status: `alreadyRunning` });
        } finally {
          n.release();
        }
      },
      [l],
    ),
    d = (0, K.useCallback)(
      async (t, n) => {
        let r = Oa(`Download.PauseFailed`, t, n);
        if (!r) return;
        let a = N(t);
        V.getState().setOptimistic(a, `paused`), o(`User.DownloadPauseRequested`, ge(t));
        try {
          await I(`pause_download`, { operationId: r });
        } catch (t) {
          V.getState().clearOptimistic(a),
            i(`debug`, `Download.PauseFailed`, `Pause failed`, { ...k(t), context: { error: t } }),
            setTimeout(() => {
              e.invalidateQueries({ queryKey: B.installed });
            }, 2e3);
        }
      },
      [e],
    ),
    f = (0, K.useCallback)(
      async (n, r) => {
        let a = Oa(`Download.ResumeFailed`, n, r);
        if (!a) return;
        let s = N(n),
          l = V.getState().states.get(s),
          u = l === `updating` || l === `update` || ve.getState().updatingGames.has(s);
        V.getState().setOptimistic(s, u ? `updating` : `installing`),
          o(`User.DownloadResumeRequested`, ge(n));
        try {
          await I(`resume_download`, { operationId: a });
        } catch (r) {
          if (
            (V.getState().clearOptimistic(s),
            i(`debug`, `Download.ResumeFailed`, `Resume failed`, {
              ...k(r),
              context: { error: r },
            }),
            A(r) && r.code !== `FORTNITE_LINUX_UNAVAILABLE`)
          ) {
            let e = R.getState().catalog[n.itemId],
              i = fe(r, c.getFixedT(null, `errors`)),
              a = e?.title ?? ``;
            t(
              u
                ? c.t(`games:toasts.updateFailed`, { title: a, message: i })
                : c.t(`games:toasts.installFailed`, { title: a, message: i }),
              `error`,
              1e4,
              { imageUrl: se(e) ?? void 0, userInitiated: !0 },
            );
          }
          setTimeout(() => {
            e.invalidateQueries({ queryKey: B.installed });
          }, 2e3);
        }
      },
      [t, e],
    ),
    p = (0, K.useCallback)(
      async (e, n) => {
        let r = N(e),
          i = W.getState().failed[r];
        o(`User.InstallResumeRequested`, {
          ...ge(e),
          cause: i ? br(i.reason) : null,
          surface: n ?? null,
        }),
          V.getState().states.get(r) !== `canLaunch` && V.getState().setOptimistic(r, `installing`);
        try {
          await I(`resume_incomplete_install`, { appId: e });
        } catch (i) {
          if (
            (V.getState().clearOptimistic(r),
            (A(i) && i.code === `FORTNITE_LINUX_UNAVAILABLE`) ||
              ht(i, { appId: e, action: `resume`, continue: () => p(e, n) }))
          )
            return;
          let a = R.getState().catalog[e.itemId],
            o = A(i) ? i.message : String(i),
            s;
          (s = /install location is unavailable/i.test(o)
            ? c.t(`games:toasts.installLocationUnavailable`, { title: a?.title ?? `` })
            : c.t(`games:toasts.installFailed`, {
                title: a?.title ?? ``,
                message: i instanceof Error ? i.message : fe(i, c.getFixedT(null, `errors`)),
              })),
            t(s, `error`, 1e4, { imageUrl: se(a) ?? void 0, userInitiated: !0 });
        }
      },
      [t],
    ),
    m = (0, K.useCallback)((e, t) => ra(N(e), () => d(e, t)), [d]),
    h = (0, K.useCallback)((e, t) => ra(N(e), () => f(e, t)), [f]),
    g = (0, K.useCallback)((e, t) => ra(N(e), () => p(e, t)), [p]),
    _ = (0, K.useCallback)(
      async (e, t, r) => {
        let a = t ? null : $i(e);
        if (a) {
          try {
            await I(`cancel_download`, { operationId: a, surface: r ?? null });
          } catch (e) {
            i(`debug`, `Download.CancelFailed`, `Cancel of the add-on's operation failed`, {
              ...k(e),
              context: { error: e, operation: a },
            });
          }
          return;
        }
        let o = N(e),
          s = V.getState().states.get(o),
          c = s === `queued` || s === void 0;
        V.getState().setOptimistic(o, c ? `canInstall` : `canResumeInstall`);
        let l = W.getState().activeDownloads,
          u = t ? l.get(t) : tt(l, o);
        n(e, { ended: u !== void 0, operationId: t }), ui(o);
        try {
          let n = r ?? null;
          t
            ? await I(`cancel_download`, { operationId: t, surface: n })
            : await I(`cancel_app_downloads`, { appId: e, surface: n });
        } catch (e) {
          V.getState().clearOptimistic(o),
            u && W.getState().updateProgress(u),
            i(`debug`, `Download.CancelFailed`, `Cancel failed`, {
              ...k(e),
              context: { error: e },
            });
        }
      },
      [n],
    ),
    v = (0, K.useCallback)(async (e, t) => {
      o(`User.DownloadQueueReorderRequested`, { kind: `prioritize`, ...ge(e) });
      let n = Oa(`Download.PrioritizeFailed`, e, t);
      if (n)
        try {
          await I(`prioritize_download`, { operationId: n });
        } catch (e) {
          i(`debug`, `Download.PrioritizeFailed`, `Prioritize failed`, {
            ...k(e),
            context: { error: e },
          });
        }
    }, []),
    y = (0, K.useCallback)(
      async (n, r, a) => {
        let o = N(n);
        V.getState().setOptimistic(o, `uninstalling`);
        try {
          let i = await I(`uninstall_game`, {
            appId: n,
            deleteCompatData: a?.deleteCompatData ?? !1,
          });
          V.getState().setOptimistic(o, `canInstall`),
            i && ka({ addToast: t, appId: n, title: r, kept: i }),
            e.invalidateQueries({ queryKey: B.installed }),
            e.invalidateQueries({ queryKey: He }),
            e.invalidateQueries({ queryKey: B.recentlyPlayed });
        } catch (e) {
          if (
            (V.getState().clearOptimistic(o),
            i(`debug`, `Install.UninstallFailed`, `Uninstall failed`, {
              ...k(e),
              context: { error: e },
            }),
            ht(e, { appId: n, action: `uninstall`, continue: () => y(n, r, a) }))
          )
            return;
          let s = xa(e, r),
            l = se(R.getState().catalog[n.itemId]) ?? void 0;
          t(s, `error`, 1e4, {
            gameName: r,
            imageUrl: l,
            actionLabel: c.t(`common:actions.retry`),
            actionHandler: () => void y(n, r, a),
            userInitiated: !0,
          });
        }
      },
      [e, t],
    );
  return {
    startInstall: s,
    quickInstall: u,
    pauseDownload: m,
    resumeDownload: h,
    resumeIncompleteInstall: g,
    cancelDownload: _,
    prioritizeDownload: v,
    uninstallGame: y,
    getManifestInfo: (0, K.useCallback)(
      async (e, t, n) => I(`get_manifest_info`, { appId: e, selectedTags: t, purpose: n }),
      [],
    ),
  };
}
function ja(e, t, n = N(t)) {
  if (e) return Ma(e, n);
}
function Ma(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t) ? e[t] : void 0;
}
var Na = /[\uFE00-\uFE0F\u20E3\u{E0100}-\u{E01EF}]/gu;
function Pa(e) {
  return e
    .replace(/[\uFF00-\uFFEF]+/g, (e) => e.normalize(`NFKC`))
    .normalize(`NFD`)
    .replace(Na, ``)
    .replace(/(\p{Script=Latin})\p{M}+/gu, `$1`)
    .replace(/(^|[^\p{L}\p{N}\p{M}])\p{M}+/gu, `$1`)
    .normalize(`NFC`)
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ``);
}
var Fa = /[\s\u0085]+/u,
  Ia = /[\p{L}\p{N}]/u,
  La = 2e4,
  Ra = new Map();
function za(e) {
  let t = Ra.get(e);
  if (t === void 0) {
    if (Ra.size >= La) {
      let e = Ra.keys().next().value;
      e !== void 0 && Ra.delete(e);
    }
    (t = { words: e.split(Fa).map(Pa).filter(Boolean).join(` `), literal: e.toLowerCase() }),
      Ra.set(e, t);
  }
  return t;
}
var Ba = { words: [], symbols: [] };
function Va(e) {
  return e.words.length === 0 && e.symbols.length === 0;
}
var Ha = ``,
  Ua = Ba;
function Wa(e) {
  if (e === Ha) return Ua;
  Ha = e;
  let t = e.trim().toLowerCase();
  if (!t) return (Ua = Ba), Ua;
  let n = [],
    r = [];
  for (let e of t.split(Fa)) {
    if (!e) continue;
    let t = Ia.test(e) ? Pa(e) : ``;
    t ? n.push(t) : r.push(e);
  }
  return (Ua = { words: n, symbols: r }), Ua;
}
function Ga(e, t) {
  return t.words.every((t) => e.words.includes(t)) && t.symbols.every((t) => e.literal.includes(t));
}
var Ka = new Intl.Collator(void 0, { sensitivity: `base` });
function qa(e, t) {
  return e.filter((e) => {
    let n = t[e.appId.itemId];
    return !!n?.title && !be(n);
  });
}
function Ja(e, t) {
  return e.filter((e) => e.recordType === `SUBSCRIPTION` || !le(t[e.appId.itemId]));
}
function Ya(e) {
  let t = e.trim().toLowerCase();
  return t === `win32` ? `windows` : t;
}
function Xa(e, t, n) {
  if (t.length === 0) return !0;
  let r = new Set(t.map(Ya));
  if (n) {
    for (let e of n) r.delete(Ya(e));
    if (r.size === 0) return !1;
  }
  let i = e?.releaseInfo;
  return i ? i.some((e) => e.platform?.some((e) => r.has(Ya(e)))) : !1;
}
function Za(e, t) {
  return { item: e, titleKey: za(t?.title || e.title || ``), serializedAppId: N(e.appId) };
}
var Qa = new Set(),
  $a = [];
function eo() {
  let e = Ae(Pe),
    t = V((e) => e.hydrated),
    n = V(Nn),
    r = z(Me);
  return (0, K.useMemo)(() => {
    if (!t || !e) return Qa;
    let i = new Set([...Fn(n), ...De(r)]),
      a = ke(e).filter((e) => !i.has(e));
    return a.length > 0 ? new Set(a) : Qa;
  }, [t, e, n, r]);
}
function to() {
  let e = In()?.installedOrResumable,
    t = V(Mn),
    n = z(Ue);
  return (0, K.useMemo)(
    () => (!t && !n ? (e ?? Qa) : new Set([...(e ?? []), ...Fn(t), ...je(n)])),
    [e, t, n],
  );
}
function no(e, t) {
  if (t.length === 0) return !0;
  let n = e.tags;
  return !n || n.length === 0 ? !1 : n.some((e) => t.includes(e.id));
}
function ro(e, t) {
  let {
    catalog: n,
    keyword: r,
    installedOnly: i,
    platformFilters: a,
    installedSet: o,
    genreFilters: s,
    featureFilters: c,
    hiddenSet: l,
    showHiddenItems: u,
    incompatibleOnHost: d,
    hostBuildPlatforms: f,
  } = t;
  if (!u && l.has(e.serializedAppId)) return !1;
  if (a.length > 0) {
    let t =
      f &&
      f.length > 0 &&
      d?.has(e.serializedAppId) &&
      e.item.recordType !== `SUBSCRIPTION` &&
      !ze(e.item.appId.namespaceId)
        ? f
        : void 0;
    if (!Xa(n[e.item.appId.itemId], a, t)) return !1;
  }
  return !(
    (!Va(r) && !Ga(e.titleKey, r)) ||
    (i && !o.has(e.serializedAppId)) ||
    !no(e.item, s) ||
    !no(e.item, c)
  );
}
function io(e, t) {
  let n = F((e) => e.keywordFilter),
    r = t?.keywordOverride ?? n,
    i = F((e) => e.installedOnly),
    a = F((e) => e.platformFilters),
    o = F((e) => e.genreFilters),
    s = F((e) => e.featureFilters),
    c = F((e) => e.hiddenItems),
    l = F(we),
    u = F((e) => e.hasInitializedPlatformDefault),
    d = F((e) => e.sortOrder),
    f = F((e) => t?.holdForColdCatalog === !0 && e.coldCatalogHold === `holding`),
    p = J((e) => e.currentPlatform),
    { data: m } = U(),
    { data: h = [] } = Xe(),
    g = ft(h),
    _ = ft(Le()),
    v = R((e) => e.catalog),
    y = (0, K.useDeferredValue)(r),
    b = to(),
    x = eo(),
    ee = me(),
    S = b.size,
    C = (0, K.useMemo)(() => new Set(c), [c]),
    te = (0, K.useMemo)(
      () => (m ? new Map(m.map((e) => [e.artifactId, e.totalTime])) : new Map()),
      [m],
    ),
    ne = (0, K.useMemo)(() => {
      if (!e) return [];
      let n = qa(e, v);
      return t?.skipDlcFilter ? n : Ja(n, v);
    }, [e, v, t?.skipDlcFilter]),
    re = (0, K.useMemo)(() => (ne.length ? ne.map((e) => Za(e, v[e.appId.itemId])) : []), [ne, v]),
    ie = (0, K.useMemo)(() => {
      if (C.size === 0) return 0;
      let e = 0;
      for (let t of re) C.has(t.serializedAppId) && e++;
      return e;
    }, [re, C]),
    ae = (0, K.useMemo)(
      () => ({
        catalog: v,
        keyword: Wa(y),
        installedOnly: i,
        platformFilters: a,
        installedSet: b,
        genreFilters: o,
        featureFilters: s,
        hiddenSet: C,
        showHiddenItems: l,
        incompatibleOnHost: x,
        hostBuildPlatforms: ee,
      }),
      [v, y, i, a, b, o, s, C, l, x, ee],
    ),
    w = (0, K.useMemo)(
      () => co(Te[d], { catalog: v, recentlyPlayed: g, lastPlayed: _, playtimeMap: te }),
      [d, v, g, _, te],
    ),
    T = (0, K.useMemo)(() => {
      let e = re.filter((e) => ro(e, ae));
      return w ? e.sort(w) : e;
    }, [re, ae, w]),
    E = t?.pendingSource ?? e,
    oe = (0, K.useMemo)(() => {
      if (!f || !E) return $a;
      let e = { ...ae, platformFilters: [] },
        t = [];
      for (let n of E) {
        if (v[n.appId.itemId]) continue;
        let r = Za(n);
        ro(r, e) && t.push(r);
      }
      return t;
    }, [f, E, v, ae]),
    D = (0, K.useMemo)(() => (f && w ? po(T, oe, w) : T), [f, w, T, oe]),
    se = (0, K.useMemo)(() => D.map((e) => e.item), [D]),
    O = T.length - D.length,
    k = oe.length;
  ho(f, D.length, O, k);
  let A = ne.length,
    ce = T.length,
    le = !u || a.length === 0 || (a.length === 1 && a[0] === p),
    ue = !l && ie > 0,
    j = y.trim().length > 0 || i || !le || o.length > 0 || s.length > 0,
    de = ue && !j;
  return {
    filteredItems: se,
    totalCount: A,
    filteredCount: ce,
    heldCount: O,
    pendingCount: k,
    isFiltered: j || ue,
    hasActiveFilters:
      y.trim().length > 0 || i || a.length > 0 || o.length > 0 || s.length > 0 || ue,
    installedSet: b,
    installedCount: S,
    hiddenCount: ie,
    hiddenIsOnlyExclusion: de,
    deferredKeyword: y,
  };
}
var ao = { genre: new Map(), feature: new Map() };
function oo(e, t, n = []) {
  let r = new Map(),
    i = new Set();
  for (let a of e)
    if (ro(a, t) && !(n.length > 0 && no(a.item, n))) {
      i.clear();
      for (let e of a.item.tags ?? [])
        i.has(e.id) || (i.add(e.id), r.set(e.id, (r.get(e.id) ?? 0) + 1));
    }
  return r;
}
function so(e, t) {
  let n = R((e) => e.catalog),
    r = F((e) => e.installedOnly),
    i = F((e) => e.platformFilters),
    a = F((e) => e.genreFilters),
    o = F((e) => e.featureFilters),
    s = F((e) => e.hiddenItems),
    c = F((e) => e.showHiddenItems),
    l = to(),
    u = eo(),
    d = me(),
    f = (0, K.useMemo)(() => new Set(s), [s]),
    p = (0, K.useMemo)(
      () =>
        t ? e.filter((e) => (e.tags?.length ?? 0) > 0).map((e) => Za(e, n[e.appId.itemId])) : $a,
      [t, e, n],
    );
  return (0, K.useMemo)(() => {
    if (p.length === 0) return ao;
    let e = {
      catalog: n,
      keyword: Ba,
      installedOnly: r,
      platformFilters: i,
      installedSet: l,
      genreFilters: a,
      featureFilters: o,
      hiddenSet: f,
      showHiddenItems: c,
      incompatibleOnHost: u,
      hostBuildPlatforms: d,
    };
    return {
      genre: oo(p, { ...e, genreFilters: [] }, a),
      feature: oo(p, { ...e, featureFilters: [] }, o),
    };
  }, [p, n, r, i, l, a, o, f, c, u, d]);
}
function co(e, t) {
  if (!e) return null;
  let { catalog: n } = t,
    r = (e, t) =>
      Ka.compare(Ce(e.item, n?.[e.item.appId.itemId]), Ce(t.item, n?.[t.item.appId.itemId]));
  switch (e.field) {
    case `name`: {
      let t = e.direction === `asc` ? 1 : -1;
      return (e, n) => t * r(e, n);
    }
    case `acquisitionDate`: {
      let t = e.direction === `desc` ? -1 : 1;
      return (e, n) =>
        t * (e.item.acquisitionDate ?? ``).localeCompare(n.item.acquisitionDate ?? ``);
    }
    case `recentlyPlayed`: {
      let e = new Map(t.recentlyPlayed?.map((e, t) => [e, t])),
        n = lo(t.lastPlayed);
      return (t, i) => {
        let a = e.get(t.serializedAppId),
          o = e.get(i.serializedAppId);
        if (a !== void 0 || o !== void 0) return (a ?? 1 / 0) - (o ?? 1 / 0);
        let s = ja(n, t.item.appId, t.serializedAppId) ?? -1 / 0,
          c = ja(n, i.item.appId, i.serializedAppId) ?? -1 / 0;
        return s === c ? r(t, i) : c > s ? 1 : -1;
      };
    }
    case `timePlayed`: {
      let e = t.playtimeMap;
      return (t, n) => {
        let i = e?.get(t.item.appId.appName) ?? 0,
          a = e?.get(n.item.appId.appName) ?? 0;
        return i === a ? r(t, n) : a - i;
      };
    }
  }
}
function lo(e) {
  let t = Object.create(null);
  if (!e) return t;
  for (let [n, r] of Object.entries(e)) {
    let e = Date.parse(r);
    Number.isNaN(e) || (t[n] = e);
  }
  return t;
}
function uo(e, t) {
  let n = e.map((e) => ({ item: e, serializedAppId: N(e.appId) }));
  return t && n.sort(t), n.map((e) => e.item);
}
function fo(e, t) {
  return uo(e, co(Te.recentlyPlayed, t));
}
function po(e, t, n) {
  if (t.length === 0) return e;
  let r = t[0];
  for (let e = 1; e < t.length; e++) {
    let i = t[e];
    n(i, r) < 0 && (r = i);
  }
  let i = 0;
  for (; i < e.length && n(e[i], r) < 0; ) i++;
  return i === e.length ? e : e.slice(0, i);
}
var mo = 3e3;
function ho(e, t, n, r) {
  let a = (0, K.useRef)(n);
  a.current = n;
  let o = n + r > 0;
  (0, K.useEffect)(() => {
    if (!e || !o) return;
    let n = setTimeout(() => {
      i(`debug`, `Library.ViewVerdictChanged`, `cold-catalog hold released: prefix stalled`, {
        count: t,
        context: { heldCount: a.current, pendingCount: r, stallMs: mo },
      }),
        F.getState().releaseColdCatalogHold();
    }, mo);
    return () => clearTimeout(n);
  }, [e, o, t, r]);
}
var go = { root: [`installActivity`], all: (e) => [...go.root, e ?? ``] };
async function _o(e) {
  let t = await H.getInstallActivity(e);
  return t.status === `error`
    ? (i(`warn`, `Library.InstallActivityReadFailed`, `read failed; feed will be empty`, {
        ...k(t.error),
        context: { err: j(t.error) },
      }),
      [])
    : t.data;
}
var vo = 3e5,
  yo = 36e5;
function bo(e) {
  let t = ue((e) => e.accountId);
  return oe({
    queryKey: go.all(t),
    queryFn: () => _o(t),
    enabled: t != null,
    staleTime: vo,
    gcTime: yo,
    select: (t) => t.filter((t) => t.key === e),
  });
}
var xo = a((e, t) => ({
    armed: new Set(),
    arm: (t) =>
      e((e) => {
        if (e.armed.has(t)) return e;
        let n = new Set(e.armed);
        return n.add(t), { armed: n };
      }),
    consume: (n) => {
      let r = t().armed.has(n);
      return (
        r &&
          e((e) => {
            let t = new Set(e.armed);
            return t.delete(n), { armed: t };
          }),
        r
      );
    },
    clear: (t) =>
      e((e) => {
        if (!e.armed.has(t)) return e;
        let n = new Set(e.armed);
        return n.delete(t), { armed: n };
      }),
  })),
  So = {
    arm: (e) => xo.getState().arm(e),
    consume: (e) => xo.getState().consume(e),
    clear: (e) => xo.getState().clear(e),
  },
  Co = new Set([`copying`, `finishing`]),
  wo = a()((e) => ({
    progress: {},
    apply: (t) =>
      e((e) => {
        let n = N(t.appId),
          { [n]: r, ...i } = e.progress;
        return { progress: Co.has(t.status) ? { ...i, [n]: t } : i };
      }),
  }));
function To(e) {
  return wo((t) => t.progress[e] ?? null);
}
function Eo(e) {
  switch (e) {
    case `notEnoughSpace`:
      return `games:toasts.moveFailedNotEnoughSpace`;
    case `filesInUse`:
      return `games:toasts.moveFailedFilesInUse`;
    case `operationStarted`:
      return `games:toasts.moveFailedOperationStarted`;
    case `restartNeeded`:
      return `games:toasts.moveFailedRestartNeeded`;
    case `accessDenied`:
      return `games:toasts.moveFailedAccessDenied`;
    case `driveCannotRunPrograms`:
      return `games:toasts.moveFailedDriveCannotRunPrograms`;
    case `linksUnsupported`:
      return `games:toasts.moveFailedLinksUnsupported`;
    default:
      return `games:toasts.moveFailed`;
  }
}
var Do = new Set();
function Oo(e, t) {
  let n = t ? `suppressed` : `shown`;
  i(`info`, `Download.FailureShown`, `failure toast ${n}: ${e}`, {
    cause: e,
    surface: `toast`,
    result: n,
    context: { gate: t },
  });
}
function ko(e) {
  Do.add(N(e));
}
function Ao(e) {
  Do.delete(N(e));
}
function jo(e, t = `library`) {
  let n = t === `library`;
  n && ko(e),
    I(`verify_game_files`, { appId: e }).catch((r) => {
      n && Ao(e),
        i(
          `warn`,
          n ? `Library.VerifyStartFailed` : `Engines.VerifyStartFailed`,
          `verify_game_files failed`,
          { ...k(r), app_id: N(e), context: { error: j(r) } },
        ),
        ht(r, { appId: e, action: `repair`, continue: () => jo(e, t) });
    });
}
var Mo = new Set();
function No(e) {
  Mo.add(N(e));
}
function Po(e) {
  Mo.delete(N(e));
}
var Fo = { Verify: `repair`, Update: `update`, Modify: `modify` };
function Io(e) {
  return Do.has(e) ? (Do.delete(e), !0) : !1;
}
function Lo(e, t) {
  let n = R.getState().catalog,
    r = ar(e, t, n);
  return Ja(qa(t ?? [], n), n).some((e) => N(e.appId) === r) ? er(r, { trigger: `toast` }) : null;
}
function Ro() {
  let e = _e((e) => e.addToast),
    t = Se(),
    { data: a } = _t(),
    o = (0, K.useRef)(a);
  o.current = a;
  let { launchGame: s } = pt(),
    l = (0, K.useRef)(s);
  l.current = s;
  let { launchGame: u } = pt(`library`, { unattended: !0 }),
    d = (0, K.useRef)(u);
  d.current = u;
  let { resumeIncompleteInstall: f } = Aa(),
    p = (0, K.useRef)(f);
  p.current = f;
  let { updateGame: m } = di(),
    h = (0, K.useRef)(m);
  h.current = m;
  let g = (0, K.useRef)((e) => o.current?.find((t) => N(t.appId) === e)),
    _ = (0, K.useRef)(new Set()),
    v = (0, K.useRef)({ count: 0, lastTitle: ``, timer: null }),
    y = (0, K.useRef)(new Map()),
    b = (0, K.useRef)(
      (e) =>
        Br(
          e,
          {
            libraryItems: o.current,
            catalog: R.getState().catalog,
            installedGames: t.getQueryData(B.installed),
          },
          c.getFixedT(null, `downloads`),
        ) ?? c.t(`games:toasts.untitledGame`),
    ),
    x = (0, K.useRef)((e) => {
      let t = o.current?.find((t) => N(t.appId) === e);
      if (!t) return;
      let n = R.getState().catalog[t.appId.itemId];
      return se(n) ?? void 0;
    });
  (0, K.useEffect)(() => {
    if (!r()) return;
    let t,
      i = !1;
    return (
      (async () => {
        let { listen: r } = await n(
            async () => {
              let { listen: e } = await import(`./global.js`).then((e) => e.p);
              return { listen: e };
            },
            __vite__mapDeps([4, 2, 5]),
          ),
          a = await r(`verify-repair-started-event`, (t) => {
            let { appId: n, corruptFileCount: r } = t.payload,
              i = N(n),
              a = b.current(i);
            e(c.t(`games:toasts.verifyRepairStarted`, { count: r, title: a }), `warning`, 1e4, {
              gameName: a,
              imageUrl: x.current(i),
              targetRoute: `/downloads`,
            });
          });
        i ? a() : (t = a);
      })(),
      () => {
        (i = !0), t?.();
      }
    );
  }, [e]),
    (0, K.useEffect)(() => {
      if (!r()) return;
      let t,
        i = !1;
      return (
        (async () => {
          let { listen: r } = await n(
              async () => {
                let { listen: e } = await import(`./global.js`).then((e) => e.p);
                return { listen: e };
              },
              __vite__mapDeps([4, 2, 5]),
            ),
            a = await r(`prereq-failed-event`, (t) => {
              let { appId: n, prereqName: r, declined: i, exitCode: a } = t.payload,
                o = N(n),
                s = b.current(o),
                c = ut({ prereqName: r, prereqDeclined: i, prereqExitCode: a }, s);
              e(c, `error`, 1e4, {
                gameName: s,
                imageUrl: x.current(o),
                targetRoute: `/library`,
                quietTimeCategory: `FORCE_SEND`,
              });
            });
          i ? a() : (t = a);
        })(),
        () => {
          (i = !0), t?.();
        }
      );
    }, [e]),
    (0, K.useEffect)(() => {
      if (!r()) return;
      let i,
        a = !1;
      return (
        (async () => {
          let { listen: r } = await n(
              async () => {
                let { listen: e } = await import(`./global.js`).then((e) => e.p);
                return { listen: e };
              },
              __vite__mapDeps([4, 2, 5]),
            ),
            o = await r(`game-move-progress-event`, (n) => {
              let r = n.payload;
              if ((wo.getState().apply(r), !r.mainGame)) return;
              let i = N(r.appId),
                a = b.current(i),
                o = { gameName: a, imageUrl: x.current(i) };
              r.status === `moved`
                ? (t.invalidateQueries({ queryKey: B.installed }),
                  e(
                    r.oldCopyLeft
                      ? c.t(`games:toasts.movedOldCopyLeft`, {
                          title: a,
                          path: r.targetPath,
                          oldPath: r.oldCopyLeft,
                        })
                      : c.t(`games:toasts.moved`, { title: a, path: r.targetPath }),
                    `success`,
                    6e3,
                    o,
                  ))
                : r.status === `failed` && e(c.t(Eo(r.failure), { title: a }), `error`, 1e4, o);
            });
          a ? o() : (i = o);
        })(),
        () => {
          (a = !0), i?.();
        }
      );
    }, [e, t]),
    (0, K.useEffect)(() => {
      if (!r()) return;
      let t = [],
        i = !1;
      return (
        (async () => {
          let { listen: r } = await n(
              async () => {
                let { listen: e } = await import(`./global.js`).then((e) => e.p);
                return { listen: e };
              },
              __vite__mapDeps([4, 2, 5]),
            ),
            a = await Promise.all([
              r(`drive-full-event`, (t) => {
                let { drive: n, waiting: r, launcherData: i, failed: a } = t.payload,
                  o = a ? N(a) : null,
                  s = o ? y.current.get(o) : void 0;
                if (o && s) {
                  y.current.delete(o),
                    e(Cr(s.title, n, r > 0), `error`, 1e4, {
                      gameName: s.title,
                      imageUrl: s.imageUrl,
                      actionLabel: c.t(`downloads:actions.viewDownloads`),
                      actionHandler: () => rr({ targetRoute: `/downloads` }),
                      targetRoute: `/downloads`,
                      quietTimeCategory: `FORCE_SEND`,
                      onNotShown: (e) => Oo(`dataDriveFull`, e),
                    }) && Oo(`dataDriveFull`, null);
                  return;
                }
                if (r === 0) return;
                let l = i ? `downloads:toasts.dataDriveFull` : `downloads:toasts.driveFull`;
                e(c.t(l, { drive: n }), `warning`, 1e4, {
                  actionLabel: c.t(`downloads:actions.viewDownloads`),
                  actionHandler: () => rr({ targetRoute: `/downloads` }),
                  targetRoute: `/downloads`,
                  quietTimeCategory: `FORCE_SEND`,
                });
              }),
              r(`folder-update-held-event`, (t) => {
                let { appId: n } = t.payload,
                  r = N(n),
                  i = b.current(r);
                e(c.t(`games:toasts.updateHeldFolderNotWritable`, { title: i }), `warning`, 1e4, {
                  gameName: i,
                  imageUrl: x.current(r),
                  actionLabel: c.t(`games:folderPermission.details`),
                  actionHandler: () =>
                    dt
                      .getState()
                      .open({ appId: n, action: `update`, continue: () => h.current(n, i) }),
                  quietTimeCategory: `FORCE_SEND`,
                });
              }),
            ]);
          if (i) for (let e of a) e();
          else t.push(...a);
        })(),
        () => {
          i = !0;
          for (let e of t) e();
        }
      );
    }, [e]),
    (0, K.useEffect)(() => {
      let n = W.subscribe((n, a) => {
        let s = b.current,
          u = new Set(n.completedDownloads),
          f = new Set(a.completedDownloads);
        for (let e of f) u.has(e) || _.current.delete(e);
        let m = !1;
        for (let a of u)
          if (!f.has(a) && !_.current.has(a)) {
            _.current.add(a);
            let u = n.completedDisplay[a] ?? n.fabDisplay[a];
            if (u && u.source !== `game`) continue;
            ui(a);
            let f = u?.title ?? s(a),
              p = x.current(a);
            if (Io(a)) {
              e(c.t(`games:toasts.allFilesVerified`), `success`, 5e3, {
                gameName: f,
                imageUrl: p,
                targetRoute: Lo(a, o.current) ?? `/library`,
              }),
                t.invalidateQueries({ queryKey: B.installed }),
                So.clear(a);
              continue;
            }
            t.invalidateQueries({ queryKey: B.installed }),
              t.invalidateQueries({ queryKey: He }),
              t.invalidateQueries({ queryKey: go.root });
            let h = `/downloads`,
              v = ar(a, o.current, R.getState().catalog),
              y = g.current(v),
              b = () =>
                e(c.t(`games:toasts.installFinished`, { title: f }), `success`, 5e3, {
                  gameName: f,
                  imageUrl: p,
                  ...(y
                    ? {
                        actionLabel: c.t(`games:actions.launch`),
                        actionHandler: () => l.current(y.appId, s(v)),
                      }
                    : {}),
                  secondaryActionLabel: c.t(`games:actions.view`),
                  secondaryActionHandler: () => rr({ targetRoute: h }),
                  targetRoute: h,
                  quietTimeCategory: `FORCE_SEND`,
                }),
              ee = So.consume(a),
              S = t.getQueryData(Oe)?.autoLaunchOnDownloadComplete ?? !1,
              C = n.completedKinds[a] === `Install`,
              te = !m && (ee || (S && C)) ? g.current(a) : void 0;
            if (!te) b();
            else {
              m = !0;
              let { appId: e } = te;
              (async () => {
                if (!r()) b();
                else
                  try {
                    (await I(`get_installed_games`)).some((e) => N(e.appId) === a) &&
                      (b(),
                      (await I(`deeplink_launch_held`, { appId: e }).catch(
                        (e) => (
                          i(
                            `warn`,
                            `Download.AutoLaunchHoldReadFailed`,
                            `held-launch read failed; launching on completion`,
                            { app_id: a, ...k(e) },
                          ),
                          !1
                        ),
                      )) || d.current(e, f));
                  } catch {
                    b();
                  }
              })();
            }
          }
        for (let [t, r] of a.activeDownloads) {
          let i = N(r.appId),
            o = tt(n.activeDownloads, i);
          if (
            !n.activeDownloads.has(t) &&
            (!o || (it(o) && !it(r))) &&
            !u.has(i) &&
            (ui(i), Do.delete(i), So.clear(i), i in n.failed && !Mo.has(i))
          ) {
            let t = a.fabDisplay[i]?.title ?? a.completedDisplay[i]?.title;
            if (t != null) {
              let n = v.current;
              (n.count += 1),
                (n.lastTitle = t),
                n.timer && clearTimeout(n.timer),
                (n.timer = setTimeout(() => {
                  let { count: t, lastTitle: r } = n;
                  (n.count = 0), (n.timer = null);
                  let i =
                    t <= 1
                      ? c.t(`games:toasts.downloadFailed`, { title: r })
                      : c.t(`games:toasts.downloadsFailedMany`, { count: t });
                  e(i, `error`, 1e4, {
                    targetRoute: `/downloads`,
                    quietTimeCategory: `FORCE_SEND`,
                  });
                }, 1e4));
            } else {
              let t = s(i),
                a = n.failed[i],
                o = br(a.reason);
              if (o === `dataDriveFull`) {
                y.current.set(i, { title: t, imageUrl: x.current(i) });
                continue;
              }
              let {
                  message: l,
                  offersRetry: u,
                  offersFolderDialog: d,
                } = Sr(o, {
                  title: t,
                  isEngine: _r(i),
                  refusedBy: he(a.refusedBy, R.getState().catalog),
                }),
                f = u || d ? r.appId : void 0,
                m = (r.operationKind && Fo[r.operationKind]) || `resume`,
                g = (e) =>
                  ({
                    repair: () => jo(e, _r(i) ? `engine` : `library`),
                    update: () => h.current(e, t),
                    resume: () => p.current(e, `toast`),
                  })[V.getState().states.get(N(e)) === `canResumeInstall` ? `resume` : m],
                _ = (e) => {
                  dt.getState().open({ appId: e, action: m, continue: g(e) });
                };
              e(l, `error`, 1e4, {
                gameName: t,
                imageUrl: x.current(i),
                ...(f && d
                  ? {
                      actionLabel: c.t(`games:folderPermission.details`),
                      actionHandler: () => _(f),
                    }
                  : f
                    ? {
                        actionLabel: c.t(`common:actions.retry`),
                        actionHandler: () => (g(f) ?? (() => p.current(f, `toast`)))(),
                      }
                    : {}),
                targetRoute: `/downloads`,
                quietTimeCategory: `FORCE_SEND`,
                onNotShown: (e) => Oo(o, e),
              }) && Oo(o, null);
            }
          }
        }
      });
      return () => {
        n(),
          v.current.timer &&
            (clearTimeout(v.current.timer), (v.current.timer = null), (v.current.count = 0));
      };
    }, [e, t]);
}
var zo = { fraction: null, percent: null };
function Bo(e, t) {
  let n = t && e.totalDownloadBytes > 0,
    r = n ? e.bytesDownloaded : e.bytesInstalled,
    i = n ? e.totalDownloadBytes : e.totalInstallBytes;
  return i > 0
    ? { fraction: Math.max(0, Math.min(1, r / i)), percent: $e(r, i) }
    : { fraction: 0, percent: 0 };
}
function Vo(e) {
  let t = e.operation?.actions;
  if (!t) return [];
  let n = t.remove ?? [];
  if (t.secondary.length === 0 && t.implicit.length === 0 && n.length === 0) return [];
  let r = new Map((e.operation?.actionProgress ?? []).map((e) => [N(e.appId), e])),
    i = new Map((e.operation?.actionSizes ?? []).map((e) => [N(e.appId), e])),
    a = et(e).phase === `transfer`,
    o = (e, t) => {
      let n = N(e),
        o = r.get(n),
        s = i.get(n),
        c = o ? o.totalInstallBytes : (s?.installBytes ?? null),
        l = o?.verb ?? s?.verb ?? null;
      return {
        appId: e,
        key: n,
        role: t,
        installBytes: c,
        verb: t === `remove` ? `uninstalling` : l,
        ...(o ? Bo(o, a) : zo),
      };
    };
  return [
    o(t.primary.appId, `primary`),
    ...t.secondary.map((e) => o(e.appId, `secondary`)),
    ...t.implicit.map((e) => o(e.appId, `implicit`)),
    ...n.map((e) => o(e.appId, `remove`)),
  ];
}
function Ho(e) {
  return e.operation?.actions?.primary.appId ?? e.appId;
}
var Uo = new Set([
    `preparing`,
    `downloading`,
    `installing`,
    `verifying`,
    `repairing`,
    `finalizing`,
  ]),
  Wo = new Set([`canLaunch`, `update`]),
  Go = new Set([
    `queued`,
    `installing`,
    `updating`,
    `paused`,
    `verifying`,
    `repairing`,
    `repairingPaused`,
  ]);
function Ko(e, t, n, r) {
  if (!e || !t || N(Ho(e)) === n || !rt(e).includes(n) || r === `unknown` || Go.has(r)) return null;
  let i = Uo.has(e.status);
  return (!i && e.status !== `paused`) || (!i && Wo.has(r))
    ? null
    : r === `canInstall`
      ? i
        ? `installing`
        : `paused`
      : r === `canLaunch` || r === `update` || r === `canResumeInstall`
        ? i
          ? `updating`
          : `paused`
        : null;
}
function qo(e) {
  let t = We(e);
  return (
    W((n) => {
      let r = e ? Jo(n, e) : void 0;
      return Ko(r, r !== void 0 && n.queueTopology.activeKey === nt(r), e, t);
    }) ?? t
  );
}
function Jo(e, t) {
  let { activeKey: n } = e.queueTopology,
    r = n ? e.activeDownloads.get(n) : void 0;
  return r && rt(r).includes(t) ? r : tt(e.activeDownloads, t);
}
function Yo(e, t) {
  let { t: n } = T([`games`]),
    r = vt(),
    i = Ae((e) => e.statuses),
    a = (0, K.useMemo)(() => {
      let t = new Map();
      for (let n of e ?? []) t.set(N(n.appId), n);
      return t;
    }, [e]);
  return (0, K.useCallback)(
    (e) => {
      if (i.get(e) === `incompatible`)
        return { label: n(`games:addons.notOnThisPlatform`), selectable: !1 };
      let o = a.get(e);
      return o
        ? o.status === `PLATFORM_UNAVAILABLE`
          ? { label: n(`games:addons.notOnThisPlatform`), selectable: !1 }
          : o.status === `LOOKUP_FAILED` || o.installSize == null
            ? { label: n(`games:addons.sizeUnavailable`), selectable: !0 }
            : { label: r(o.installSize), selectable: !0 }
        : t
          ? { label: n(`games:addons.calculating`), selectable: !0 }
          : { label: n(`games:addons.sizeUnavailable`), selectable: !0 };
    },
    [a, t, r, i, n],
  );
}
var Xo = `__ue_core`,
  Zo = {
    [Xo]: `unrealEngine:components.core`,
    editor_symbols: `unrealEngine:components.debug-symbols`,
    engine_source: `unrealEngine:components.engine-source`,
    metahuman_content: `unrealEngine:components.metahuman`,
    starter_content: `unrealEngine:components.starter-content`,
    templates: `unrealEngine:components.templates`,
    platform_Android: `unrealEngine:platforms.Android`,
    platform_IOS: `unrealEngine:platforms.iOS`,
    platform_Linux: `unrealEngine:platforms.Linux`,
    platform_LinuxArm64: `unrealEngine:platforms.LinuxArm64`,
    platform_Mac: `unrealEngine:platforms.macOS`,
    platform_TVOS: `unrealEngine:platforms.tvOS`,
    platform_VOS: `unrealEngine:platforms.visionOS`,
    platform_Win32: `unrealEngine:platforms.Win32`,
    platform_WinARM64: `unrealEngine:platforms.WinArm64`,
  };
function Qo(e) {
  return Zo[e] ?? null;
}
var $o = new Set([
  Xo,
  `editor_symbols`,
  `engine_source`,
  `metahuman_content`,
  `starter_content`,
  `templates`,
  `platform_Android`,
  `platform_IOS`,
  `platform_TVOS`,
  `platform_VOS`,
  `platform_WinARM64`,
]);
function es() {
  let { t: e } = T([`unrealEngine`]);
  return (0, K.useCallback)(
    (t) =>
      $o.has(t.uniqueId)
        ? e(`unrealEngine:moduleDescriptions.${t.uniqueId}`)
        : e(`unrealEngine:module.descriptionMissing`),
    [e],
  );
}
function ts(e) {
  return e.startsWith(`platform_`) ? `targetPlatform` : `component`;
}
function ns() {
  let { t: e } = T([`unrealEngine`]);
  return (0, K.useCallback)(
    (t) => {
      let n = Qo(t.uniqueId);
      return n ? e(n) : t.title;
    },
    [e],
  );
}
var Y = {
    body: `j0Cu9izu`,
    field: `mKwUNjs1`,
    pathRow: `Bh3xFgyD`,
    pathInput: `xh1kXeOq`,
    row: `I4JMWcih`,
    selectAllRow: `_5I4pUXQ1`,
    rowLabel: `hp8-HdEf`,
    rowText: `_63Ui9uxS`,
    rowTitleLine: `-MJaDWkq`,
    rowControl: `PlZdC5Cv`,
    rowSize: `ZlYovI4S`,
    detailsLink: `_44YCoi8c`,
    panelStack: `qqTSdzQ7`,
    scrollGutter: `KVLZjMvj`,
    modulesHeader: `QyH430u3`,
    modulesCount: `_3GtaRaU8`,
    modulesToolbar: `OHwMqOl-`,
    modulesSearch: `GKYLjJxF`,
    moduleList: `zyxTV15t`,
    footer: `Zgz1rg9T`,
    footerRow: `vxuSTgGQ`,
    sizes: `_6PUU6oHL`,
    sizingStatus: `_9YFyl2AQ`,
    sizingProgress: `ZnbIU0xi`,
    sizingError: `LlhULVX2`,
    sizeLine: `S9R19us6`,
    actions: `_6wox3SFA`,
    options: `iM4j2tSb`,
    sizeIcon: `zscmMw-i`,
  },
  rs = {
    tabbed: `SnttRAzB`,
    header: `_7B95iQO6`,
    chevron: `CBtVb1lp`,
    chevronOpen: `twR0W6Cu`,
    title: `_2uexjdYX`,
    summary: `wQadMLtX`,
    body: `k-nz3PhQ`,
  },
  X = l();
function is({
  title: e,
  summary: t,
  defaultOpen: n = !0,
  tabbed: r = !1,
  children: i,
  "data-testid": a,
}) {
  let [o, s] = (0, K.useState)(n),
    c = (0, K.useId)();
  return (0, X.jsxs)(`section`, {
    className: r ? rs.tabbed : void 0,
    "data-tabbed": r || void 0,
    "data-testid": a,
    children: [
      (0, X.jsxs)(`button`, {
        type: `button`,
        className: rs.header,
        onClick: () => s((e) => !e),
        "aria-expanded": o,
        "aria-controls": c,
        "data-testid": a ? `${a}-toggle` : void 0,
        children: [
          (0, X.jsx)(re, {
            width: 16,
            height: 16,
            className: `${rs.chevron} ${o ? rs.chevronOpen : ``}`,
          }),
          (0, X.jsx)(d, { variant: `body-md`, as: `span`, className: rs.title, children: e }),
          t != null &&
            (0, X.jsx)(d, {
              variant: r ? `body-md` : `body-sm`,
              color: `secondary`,
              as: `span`,
              className: rs.summary,
              children: t,
            }),
        ],
      }),
      o && (0, X.jsx)(`div`, { id: c, className: rs.body, children: i }),
    ],
  });
}
function as(e) {
  switch (e) {
    case `refused`:
      return `not_permitted`;
    case `notReleased`:
      return `not_released`;
    case `platformUnavailable`:
      return `platform_unavailable`;
    case `unresolved`:
      return `size_unavailable`;
  }
}
function os(e) {
  return e.isLoading
    ? `loading`
    : e.loadError === null
      ? e.installBlocked
        ? `already_installed`
        : e.insufficientSpace
          ? `insufficient_space`
          : e.locationUnavailable
            ? `location_unavailable`
            : e.locationNotWritable
              ? `location_not_writable`
              : null
      : `load_failed`;
}
function ss(e, t) {
  return !e || t?.pathLimit == null
    ? !1
    : e.replace(/[\\/]+$/, ``).length + t.deepestSuffixLen >= t.pathLimit;
}
var Z = {
    grid: `c6g6Yp8Y`,
    card: `D-7-2pXv`,
    cardBody: `OG2RB7FC`,
    eyebrow: `jD4-zYT6`,
    description: `D6DMDsZd`,
    descriptionWrap: `_45z5mOOd`,
    requires: `nR0kttI2`,
    cardFooter: `fEryYbOn`,
    removeWarning: `ZA0hp5kV`,
    list: `_8HTLgELa`,
    row: `W3PiQNWG`,
    rowText: `_0DLMLvXX`,
    rowHead: `VeER-cA-`,
    rowTitleWrap: `tcj2hnmi`,
    rowTitle: `NvY-SPNN`,
    rowMeta: `Uwacu3qU`,
    rowDescription: `UcslT-uS D6DMDsZd`,
    rowControls: `jfj2Dgok`,
    rowRequires: `_0hgT3ALI nR0kttI2`,
  },
  cs = `clamp(640px, 85vh, 960px)`;
function ls() {
  return [lt((e) => e.ueModuleViewMode), lt((e) => e.setUeModuleViewMode)];
}
function us({ value: e, onChange: t }) {
  return (0, X.jsx)(E, {
    value: e,
    onChange: t,
    testIds: {
      trigger: s.moduleCard.viewModeTrigger,
      grid: s.moduleCard.viewModeGrid,
      list: s.moduleCard.viewModeList,
    },
  });
}
function ds() {
  let [e, t] = (0, K.useState)(null),
    [n, r] = (0, K.useState)(!1);
  return (
    (0, K.useEffect)(() => {
      if (!e) return;
      let t = () => r(e.scrollHeight - e.clientHeight > 1 || e.scrollWidth - e.clientWidth > 1);
      t();
      let n = new ResizeObserver(t);
      return n.observe(e), () => n.disconnect();
    }, [e]),
    [t, n]
  );
}
function fs(e, t) {
  if (t.length === 0) return !1;
  let n = new Set(t);
  return e.tags.some((e) => n.has(e));
}
function ps({ uniqueId: e }) {
  let { t } = T([`unrealEngine`]);
  return (0, X.jsx)(`span`, {
    className: Z.eyebrow,
    children: t(
      ts(e) === `component`
        ? `unrealEngine:module.categoryComponent`
        : `unrealEngine:module.categoryTargetPlatform`,
    ),
  });
}
function ms({ uniqueId: e, description: t, className: n }) {
  let [r, i] = ds();
  return (0, X.jsx)(v, {
    content: t,
    disabled: !i,
    placement: `top`,
    className: Z.descriptionWrap,
    children: (0, X.jsx)(`p`, {
      ref: r,
      className: n,
      "data-testid": s.moduleCard.description(e),
      children: t,
    }),
  });
}
function hs({ title: e }) {
  let [t, n] = ds();
  return (0, X.jsx)(v, {
    content: e,
    disabled: !n,
    placement: `top`,
    className: Z.rowTitleWrap,
    children: (0, X.jsx)(d, {
      ref: t,
      variant: `heading-sm`,
      as: `h3`,
      color: `primary`,
      className: Z.rowTitle,
      children: e,
    }),
  });
}
function gs({ uniqueId: e, removing: t }) {
  let { t: n } = T([`unrealEngine`]);
  return (0, X.jsxs)(d, {
    variant: `paragraph-sm`,
    color: `warning`,
    as: `span`,
    className: Z.removeWarning,
    "data-reserved": !t || void 0,
    "data-testid": t ? s.moduleCard.removeWarning(e) : void 0,
    children: [
      (0, X.jsx)(w, { width: 14, height: 14, "aria-hidden": `true` }),
      n(`unrealEngine:module.removeWarning`),
    ],
  });
}
function _s({ bytes: e }) {
  let t = vt();
  return e == null || e <= 0
    ? null
    : (0, X.jsx)(d, { variant: `paragraph-sm`, color: `secondary`, as: `span`, children: t(e) });
}
function vs({ comp: e, title: t, selected: n, locked: r, forced: i = !1, onToggle: a }) {
  return (0, X.jsx)(x, {
    checked: r || n,
    onChange: a,
    disabled: r,
    "aria-label": t,
    "data-forced": i,
    "data-testid": s.moduleCard.switch(e.uniqueId),
  });
}
function ys({ uniqueId: e, label: t, className: n }) {
  return t
    ? (0, X.jsx)(`p`, { className: n, "data-testid": s.moduleCard.requires(e), children: t })
    : null;
}
function bs(e) {
  let {
      comp: t,
      title: n,
      description: r,
      requiresLabel: i,
      removable: a = !1,
      removing: o = !1,
    } = e,
    c = t.uniqueId;
  return (0, X.jsxs)(`section`, {
    className: Z.card,
    "data-testid": s.moduleCard.card(c),
    children: [
      (0, X.jsxs)(`div`, {
        className: Z.cardBody,
        children: [
          (0, X.jsx)(ps, { uniqueId: c }),
          (0, X.jsx)(d, { variant: `heading-sm`, as: `h3`, color: `primary`, children: n }),
          (0, X.jsx)(ms, { uniqueId: c, description: r, className: Z.description }),
          (0, X.jsx)(ys, { uniqueId: c, label: i, className: Z.requires }),
          (a || o) && (0, X.jsx)(gs, { uniqueId: c, removing: o }),
        ],
      }),
      (0, X.jsxs)(`div`, {
        className: Z.cardFooter,
        children: [(0, X.jsx)(vs, { ...e }), (0, X.jsx)(_s, { bytes: t.installSize })],
      }),
    ],
  });
}
function xs(e) {
  let { comp: t, title: n, description: r, requiresLabel: i, removing: a = !1 } = e,
    o = t.uniqueId;
  return (0, X.jsxs)(`section`, {
    className: Z.row,
    "data-testid": s.moduleCard.card(o),
    children: [
      (0, X.jsxs)(`div`, {
        className: Z.rowText,
        children: [
          (0, X.jsxs)(`div`, {
            className: Z.rowHead,
            children: [
              (0, X.jsx)(hs, { title: n }),
              a && (0, X.jsx)(gs, { uniqueId: o, removing: !0 }),
            ],
          }),
          (0, X.jsx)(ms, { uniqueId: o, description: r, className: Z.rowDescription }),
        ],
      }),
      (0, X.jsxs)(`div`, {
        className: Z.rowControls,
        children: [
          (0, X.jsxs)(`div`, {
            className: Z.rowMeta,
            children: [(0, X.jsx)(ps, { uniqueId: o }), (0, X.jsx)(_s, { bytes: t.installSize })],
          }),
          (0, X.jsx)(vs, { ...e }),
          (0, X.jsx)(ys, { uniqueId: o, label: i, className: Z.rowRequires }),
        ],
      }),
    ],
  });
}
function Ss({ value: e, onChange: t, disabled: n = !1 }) {
  let { t: r } = T([`unrealEngine`]);
  return (0, X.jsx)(ee, {
    variant: `outline`,
    items: [
      { id: `all`, label: r(`unrealEngine:module.filterAll`), disabled: n },
      { id: `installed`, label: r(`unrealEngine:module.filterInstalled`), disabled: n },
      { id: `notInstalled`, label: r(`unrealEngine:module.filterNotInstalled`), disabled: n },
    ],
    value: e,
    onChange: t,
    ariaLabel: r(`unrealEngine:module.filterAria`),
    testIdPrefix: s.moduleCard.filterPrefix,
  });
}
function Cs(e, t) {
  let n = e.filter((e) => fs(e, t)).length;
  return n > 0 && n < e.length;
}
function ws({ components: e, installedTags: t, query: n, installFilter: r, resolveTitle: i }) {
  let a = r !== void 0 && Cs(e, t),
    o = n.trim().toLowerCase();
  return {
    visible: e.filter((e) => {
      if (o && !i(e).toLowerCase().includes(o)) return !1;
      if (!a || r === `all`) return !0;
      let n = fs(e, t);
      return r === `installed` ? n : !n;
    }),
    canPartition: a,
  };
}
function Ts({
  components: e,
  installedTags: t = [],
  selectedIds: n,
  lockedIds: r,
  onToggle: i,
  query: a = ``,
  installFilter: o,
  emptyMessage: c,
  removingIds: l,
  viewMode: u = `grid`,
}) {
  let { t: d } = T([`unrealEngine`]),
    f = ns(),
    p = es(),
    m = (t) => {
      let n = Ei(t)
        .map((t) => e.find((e) => e.uniqueId === t))
        .filter((e) => e !== void 0)
        .map(f);
      return n.length === 0 ? null : d(`unrealEngine:module.requires`, { modules: n.join(`, `) });
    },
    h = l !== void 0,
    g = (0, K.useMemo)(
      () =>
        h ? new Set(e.filter((e) => !e.isRequired && fs(e, t)).map((e) => e.uniqueId)) : new Set(),
      [e, t, h],
    ),
    { visible: _ } = ws({
      components: e,
      installedTags: t,
      query: a,
      installFilter: o,
      resolveTitle: f,
    }),
    v = u === `list` ? xs : bs;
  return (0, X.jsx)(X.Fragment, {
    children:
      _.length === 0
        ? c
        : (0, X.jsx)(`div`, {
            className: u === `list` ? Z.list : Z.grid,
            "data-testid": s.moduleCard.list,
            "data-view-mode": u,
            children: _.map((e) =>
              (0, X.jsx)(
                v,
                {
                  comp: e,
                  title: f(e),
                  description: p(e),
                  requiresLabel: m(e),
                  selected: n.has(e.uniqueId),
                  locked: e.isRequired || (r?.has(e.uniqueId) ?? !1),
                  forced: !e.isRequired && (r?.has(e.uniqueId) ?? !1),
                  removable: g.has(e.uniqueId),
                  removing: l?.has(e.uniqueId) ?? !1,
                  onToggle: () => i(e.uniqueId),
                },
                e.uniqueId,
              ),
            ),
          }),
  });
}
function Es(e) {
  return A(e) && e.code === `DOWNLOAD_NOT_PERMITTED`;
}
function Ds(e, { platformIsFinal: t }) {
  return Es(e)
    ? `refused`
    : A(e)
      ? e.code === `ARTIFACT_NOT_RELEASED`
        ? `notReleased`
        : e.code === `PLATFORM_UNAVAILABLE` && t
          ? `platformUnavailable`
          : null
      : null;
}
var Q = {
    panel: `IPnHu1lw`,
    header: `mNyAXLuS`,
    getMore: `_3hcNTNvv`,
    card: `AOpDhuNp`,
    titleGroup: `rT21pHD-`,
    description: `EMGPLlZT`,
    headerMeta: `_06wuRkzU`,
    count: `_3nn1a2OX`,
    titleLine: `xRN0DAUj`,
    updateDot: `-yGGBvow`,
    controls: `IcHE2Ow9`,
    rowStatus: `HRBn10dO`,
    searchBar: `_4MuuvV-x`,
    searchField: `L2npJNm-`,
  },
  Os = {
    c5c30696e4e0482f9c0a170873975230: `fab`,
    "1ce536b653df463bb2492f529d832b71": `quixelBridge`,
  };
function ks() {
  let { t: e } = T([`unrealEngine`]);
  return (0, K.useCallback)(
    (t) => {
      switch (Os[t]) {
        case `fab`:
          return e(`unrealEngine:plugin.descriptionFab`);
        case `quixelBridge`:
          return e(`unrealEngine:plugin.descriptionQuixelBridge`);
        default:
          return;
      }
    },
    [e],
  );
}
function As(e, t, n, r) {
  return t !== `manage` || !n
    ? null
    : e(
        r === `inProgress`
          ? `unrealEngine:plugin.stateUpdating`
          : n === `installing`
            ? `unrealEngine:plugin.stateInstalling`
            : n === `incomplete`
              ? `unrealEngine:plugin.stateIncomplete`
              : n === `notInstalled`
                ? `unrealEngine:plugin.stateNotInstalled`
                : `unrealEngine:plugin.stateInstalled`,
      );
}
function js({ item: e, busy: t, onToggle: n, onRemove: r, onUpdate: i, layout: a }) {
  let { t: o } = T([`unrealEngine`]);
  return (0, X.jsxs)(`div`, {
    className: Q.controls,
    "data-layout": a,
    children: [
      (0, X.jsx)(Ms, { item: e, busy: t, onToggle: n, onRemove: r }),
      e.update === `available` &&
        (0, X.jsx)(v, {
          content: o(`unrealEngine:plugin.updateTooltip`),
          placement: `top`,
          children: (0, X.jsx)(u, {
            size: `sm`,
            icon: (0, X.jsx)(m, { name: `download`, size: `sm`, color: `accent` }),
            onClick: i,
            "aria-label": o(`unrealEngine:plugin.updateAria`, { plugin: e.title }),
            "data-testid": s.pluginCard.update(e.appName),
          }),
        }),
    ],
  });
}
function Ms({ item: e, busy: t, onToggle: n, onRemove: r }) {
  let { t: i } = T([`unrealEngine`]);
  return e.kind === `marketplace`
    ? (0, X.jsx)(p, {
        variant: `secondary`,
        size: `sm`,
        loading: t,
        onClick: r,
        "aria-label": i(`unrealEngine:plugin.removeAria`, { plugin: e.title }),
        "data-testid": s.pluginCard.remove(e.appName),
        children: i(`unrealEngine:plugin.remove`),
      })
    : (0, X.jsx)(x, {
        checked: e.on,
        onChange: n,
        disabled: t,
        "aria-label": e.title,
        "data-testid": s.pluginCard.switch(e.appName),
      });
}
function Ns({ item: e }) {
  return e.update === `available`
    ? (0, X.jsx)(`span`, {
        className: Q.updateDot,
        "aria-hidden": `true`,
        "data-testid": s.pluginCard.updateDot(e.appName),
      })
    : null;
}
function Ps({ item: e }) {
  let { t } = T([`unrealEngine`]);
  return (0, X.jsx)(`span`, {
    className: Z.eyebrow,
    children:
      e.kind === `marketplace`
        ? t(`unrealEngine:plugin.categoryFab`)
        : t(`unrealEngine:plugin.categoryIncluded`),
  });
}
function Fs({ item: e, mode: t, className: n }) {
  let { t: r } = T([`unrealEngine`]),
    i = As(r, t, e.status, e.update);
  return i
    ? (0, X.jsx)(d, {
        variant: `paragraph-sm`,
        color: `secondary`,
        as: `span`,
        className: n,
        "data-status": e.status,
        "data-testid": s.pluginCard.status(e.appName),
        children: i,
      })
    : null;
}
function Is({ item: e }) {
  let t = vt();
  return e.installSize == null || e.installSize <= 0
    ? null
    : (0, X.jsx)(d, {
        variant: `paragraph-sm`,
        color: `secondary`,
        as: `span`,
        "data-testid": s.pluginCard.size(e.appName),
        children: t(e.installSize),
      });
}
function Ls({ item: e, className: t }) {
  let [n, r] = ds();
  return e.description
    ? (0, X.jsx)(v, {
        content: e.description,
        disabled: !r,
        placement: `top`,
        className: Z.descriptionWrap,
        children: (0, X.jsx)(`p`, { ref: n, className: t, children: e.description }),
      })
    : null;
}
function Rs({ item: e, mode: t, busy: n = !1, onToggle: r, onRemove: i, onUpdate: a }) {
  return (0, X.jsxs)(`section`, {
    className: `${Z.card} ${Q.card}`,
    "data-kind": e.kind,
    "data-mode": t,
    "data-testid": s.pluginCard.card(e.appName),
    children: [
      (0, X.jsxs)(`div`, {
        className: Z.cardBody,
        children: [
          (0, X.jsx)(Ps, { item: e }),
          (0, X.jsxs)(`div`, {
            className: Q.titleGroup,
            children: [
              (0, X.jsxs)(`div`, {
                className: Q.titleLine,
                children: [
                  (0, X.jsx)(d, {
                    variant: `heading-sm`,
                    as: `h3`,
                    color: `primary`,
                    children: e.title,
                  }),
                  (0, X.jsx)(Ns, { item: e }),
                ],
              }),
              (0, X.jsx)(Fs, { item: e, mode: t }),
            ],
          }),
          (0, X.jsx)(Ls, { item: e, className: `${Z.description} ${Q.description}` }),
        ],
      }),
      (0, X.jsxs)(`div`, {
        className: Z.cardFooter,
        children: [
          (0, X.jsx)(js, {
            item: e,
            busy: n,
            onToggle: r,
            onRemove: i,
            onUpdate: a,
            layout: `card`,
          }),
          (0, X.jsx)(Is, { item: e }),
        ],
      }),
    ],
  });
}
function zs({ item: e, mode: t, busy: n = !1, onToggle: r, onRemove: i, onUpdate: a }) {
  return (0, X.jsxs)(`section`, {
    className: Z.row,
    "data-kind": e.kind,
    "data-mode": t,
    "data-testid": s.pluginCard.card(e.appName),
    children: [
      (0, X.jsxs)(`div`, {
        className: Z.rowText,
        children: [
          (0, X.jsxs)(`div`, {
            className: Z.rowHead,
            children: [
              (0, X.jsx)(d, {
                variant: `heading-sm`,
                as: `h3`,
                color: `primary`,
                className: Z.rowTitle,
                children: e.title,
              }),
              (0, X.jsx)(Ns, { item: e }),
              (0, X.jsx)(Fs, { item: e, mode: t, className: Q.rowStatus }),
            ],
          }),
          (0, X.jsx)(Ls, { item: e, className: Z.rowDescription }),
        ],
      }),
      (0, X.jsxs)(`div`, {
        className: Z.rowControls,
        children: [
          (0, X.jsxs)(`div`, {
            className: Z.rowMeta,
            children: [(0, X.jsx)(Ps, { item: e }), (0, X.jsx)(Is, { item: e })],
          }),
          (0, X.jsx)(js, {
            item: e,
            busy: n,
            onToggle: r,
            onRemove: i,
            onUpdate: a,
            layout: `row`,
          }),
        ],
      }),
    ],
  });
}
function Bs({
  mode: e,
  plugins: t,
  query: n = ``,
  pendingKeys: r,
  onToggle: i,
  onRemove: a,
  onUpdate: o,
  onGetMore: c,
  viewMode: l = `grid`,
  className: u,
}) {
  return (0, X.jsxs)(`div`, {
    className: [Q.panel, u].filter(Boolean).join(` `),
    "data-testid": s.pluginsPanel.root,
    children: [
      (0, X.jsx)(Vs, { mode: e, plugins: t, onGetMore: c }),
      (0, X.jsx)(Hs, {
        mode: e,
        plugins: t,
        query: n,
        pendingKeys: r,
        onToggle: i,
        onRemove: a,
        onUpdate: o,
        viewMode: l,
      }),
    ],
  });
}
function Vs({ mode: e, plugins: t, onGetMore: n }) {
  let { t: r } = T([`unrealEngine`]),
    i = t.filter((t) => (e === `manage` && t.status ? t.status === `installed` : t.on)).length;
  return (0, X.jsxs)(`div`, {
    className: Q.header,
    children: [
      (0, X.jsx)(d, {
        variant: `paragraph-sm`,
        as: `p`,
        children: r(
          e === `install` ? `unrealEngine:plugin.hintInstall` : `unrealEngine:plugin.hintManage`,
        ),
      }),
      (0, X.jsxs)(`span`, {
        className: Q.headerMeta,
        children: [
          t.length > 0 &&
            (0, X.jsx)(d, {
              variant: `body-sm`,
              color: `secondary`,
              as: `span`,
              className: Q.count,
              "data-testid": s.pluginsPanel.count,
              children:
                e === `install`
                  ? r(`unrealEngine:install.modulesSelected`, { selected: i, total: t.length })
                  : r(`unrealEngine:plugin.installedCount`, { installed: i, total: t.length }),
            }),
          n &&
            (0, X.jsx)(h, {
              href: `#`,
              onClick: (e) => {
                e.preventDefault(), n();
              },
              className: Q.getMore,
              "data-testid": s.pluginsPanel.getMore,
              children: r(`unrealEngine:plugin.getMore`),
            }),
        ],
      }),
    ],
  });
}
function Hs({
  mode: e,
  plugins: t,
  query: n,
  pendingKeys: r,
  onToggle: i,
  onRemove: a,
  onUpdate: o,
  viewMode: c,
}) {
  let { t: l } = T([`unrealEngine`]),
    u = n.trim().toLowerCase(),
    f = u ? t.filter((e) => e.title.toLowerCase().includes(u)) : t;
  if (t.length === 0)
    return (0, X.jsx)(d, {
      variant: `body-sm`,
      color: `secondary`,
      as: `p`,
      "data-testid": s.pluginsPanel.empty,
      children: l(
        e === `install` ? `unrealEngine:plugin.emptyInstall` : `unrealEngine:plugin.emptyManage`,
      ),
    });
  if (f.length === 0)
    return (0, X.jsx)(d, {
      variant: `body-sm`,
      color: `secondary`,
      as: `p`,
      "data-testid": s.pluginsPanel.noMatch,
      children: l(`unrealEngine:plugin.noMatch`, { query: n.trim() }),
    });
  let p = c === `list` ? zs : Rs;
  return (0, X.jsx)(`div`, {
    className: c === `list` ? Z.list : Z.grid,
    "data-view-mode": c,
    children: f.map((t) =>
      (0, X.jsx)(
        p,
        {
          item: t,
          mode: e,
          busy: r?.has(t.key) ?? !1,
          onToggle: (e) => i(t.key, e),
          onRemove: () => a?.(t.key),
          onUpdate: () => o?.(t.key),
        },
        t.key,
      ),
    ),
  });
}
function Us({ query: e, onQueryChange: t, viewMode: n, onViewModeChange: r, "data-testid": i }) {
  let { t: a } = T([`unrealEngine`]);
  return (0, X.jsxs)(`div`, {
    className: Q.searchBar,
    children: [
      (0, X.jsx)(g, {
        size: `md`,
        variant: `highEmphasis`,
        value: e,
        onChange: t,
        placeholder: a(`unrealEngine:plugin.searchLabel`),
        "aria-label": a(`unrealEngine:plugin.searchLabel`),
        "data-testid": i,
        className: Q.searchField,
      }),
      (0, X.jsx)(us, { value: n, onChange: r }),
    ],
  });
}
var Ws = {
  group: `hMXIenNW`,
  head: `_306IHWFi`,
  headContent: `IUDl4vDQ`,
  expand: `Ak1RZLQb`,
  chevron: `_1jWDJ3my`,
  chevronOpen: `_54TseAZd`,
  error: `NaLrnxdV`,
  children: `dB-hnXX-`,
};
function Gs({ comp: e, title: t, row: n, error: r, children: i }) {
  let { t: a } = T([`games`]),
    [o, c] = (0, K.useState)(e.logic?.isDefaultExpanded ?? !1),
    l = (0, K.useId)();
  return (0, X.jsxs)(`div`, {
    className: Ws.group,
    "data-testid": s.selectiveDownload.group(e.uniqueId),
    "data-expanded": o,
    children: [
      (0, X.jsxs)(`div`, {
        className: Ws.head,
        children: [
          (0, X.jsx)(`button`, {
            type: `button`,
            className: Ws.expand,
            onClick: () => c((e) => !e),
            "aria-expanded": o,
            "aria-controls": l,
            "aria-label": a(`games:selectiveInstall.groupExpandAria`, { title: t }),
            "data-testid": s.selectiveDownload.groupExpand(e.uniqueId),
            children: (0, X.jsx)(re, {
              width: 16,
              height: 16,
              className: `${Ws.chevron} ${o ? Ws.chevronOpen : ``}`,
            }),
          }),
          (0, X.jsx)(`div`, {
            className: Ws.headContent,
            children: n ?? (0, X.jsx)(d, { variant: `body-md`, as: `span`, children: t }),
          }),
        ],
      }),
      r &&
        (0, X.jsx)(d, {
          variant: `body-sm`,
          color: `critical`,
          as: `p`,
          className: Ws.error,
          "data-testid": s.selectiveDownload.groupError(e.uniqueId),
          children: r,
        }),
      o && (0, X.jsx)(`div`, { id: l, className: Ws.children, children: i }),
    ],
  });
}
function Ks(e, t, n) {
  let { t: r } = T([`games`]),
    i = new Map();
  for (let a of t) {
    let t = e.find((e) => e.uniqueId === a);
    if (!t) continue;
    let o = t.logic?.isRequiredError?.trim();
    i.set(a, o || r(`games:selectiveInstall.groupRequiredError`, { group: n(t) }));
  }
  return i;
}
var $ = {
  summary: `EtNj88V1`,
  heading: `XG79bWAU`,
  row: `SSHngET1`,
  header: `QK6TXn-p`,
  toggle: `_021h-9Bi`,
  chevronSlot: `W2jOih3Z`,
  chevron: `ntr9uOP2`,
  chevronOpen: `vUawzidb`,
  text: `_8vvDV0nh`,
  link: `YwAnoK8h`,
  body: `uwnI9v4k`,
  items: `pci4YKR4`,
  item: `QXbjjD5j`,
  itemText: `K-icJAA9`,
  name: `kXtkh-6B`,
  description: `X0126Ju-`,
  none: `_5k5d8SjE`,
  size: `urEmNwV3`,
};
function qs({ title: e, row: t, countLine: n, linkLabel: r, testId: i, linkTestId: a }) {
  let { t: o } = T([`unrealEngine`, `games`]),
    [s, c] = (0, K.useState)(!1),
    l = (0, K.useId)();
  return (0, X.jsxs)(`div`, {
    className: $.row,
    "data-open": s,
    "data-testid": i,
    children: [
      (0, X.jsxs)(`div`, {
        className: $.header,
        children: [
          (0, X.jsxs)(`button`, {
            type: `button`,
            className: $.toggle,
            onClick: () => c((e) => !e),
            "aria-expanded": s,
            "aria-controls": l,
            "data-testid": `${i}-toggle`,
            children: [
              (0, X.jsx)(`span`, {
                className: $.chevronSlot,
                "aria-hidden": `true`,
                children: (0, X.jsx)(re, {
                  width: 16,
                  height: 16,
                  className: `${$.chevron} ${s ? $.chevronOpen : ``}`,
                }),
              }),
              (0, X.jsxs)(`span`, {
                className: $.text,
                children: [
                  (0, X.jsx)(d, { variant: `ui-md`, as: `span`, children: e }),
                  (0, X.jsx)(d, {
                    variant: `paragraph-sm`,
                    color: `secondary`,
                    as: `span`,
                    children: n,
                  }),
                ],
              }),
            ],
          }),
          t.onOpen &&
            (0, X.jsx)(h, {
              href: `#`,
              onClick: (e) => {
                e.preventDefault(), t.onOpen?.();
              },
              className: $.link,
              "data-testid": a,
              children: r,
            }),
        ],
      }),
      s &&
        (0, X.jsx)(`div`, {
          id: l,
          className: $.body,
          children:
            t.items.length === 0
              ? (0, X.jsx)(d, {
                  variant: `body-sm`,
                  color: `secondary`,
                  as: `p`,
                  className: $.none,
                  children: o(`unrealEngine:install.summaryNoPlugins`),
                })
              : (0, X.jsx)(`ul`, {
                  className: $.items,
                  children: t.items.map((e) =>
                    (0, X.jsxs)(
                      `li`,
                      {
                        className: $.item,
                        children: [
                          (0, X.jsxs)(`div`, {
                            className: $.itemText,
                            children: [
                              (0, X.jsxs)(`span`, {
                                className: $.name,
                                children: [
                                  (0, X.jsx)(d, {
                                    variant: `body-sm`,
                                    as: `span`,
                                    children: e.name,
                                  }),
                                  e.required &&
                                    (0, X.jsx)(b, {
                                      label: o(`games:installDialog.requiredTag`),
                                      size: `sm`,
                                    }),
                                ],
                              }),
                              e.description &&
                                (0, X.jsx)(d, {
                                  variant: `body-sm`,
                                  color: `secondary`,
                                  as: `p`,
                                  className: $.description,
                                  children: e.description,
                                }),
                            ],
                          }),
                          e.size &&
                            (0, X.jsx)(d, {
                              variant: `body-sm`,
                              color: `secondary`,
                              as: `span`,
                              className: $.size,
                              children: e.size,
                            }),
                        ],
                      },
                      e.key,
                    ),
                  ),
                }),
        }),
    ],
  });
}
function Js({ modules: e, plugins: t }) {
  let { t: n } = T([`unrealEngine`]),
    r = (e) =>
      e.total === 0
        ? n(`unrealEngine:install.summaryNoPlugins`)
        : e.size
          ? n(`unrealEngine:install.summarySelectedWithSize`, {
              selected: e.items.length,
              total: e.total,
              size: e.size,
            })
          : n(`unrealEngine:install.modulesSelected`, { selected: e.items.length, total: e.total });
  return (0, X.jsxs)(`div`, {
    className: $.summary,
    "data-testid": s.installDialog.summary,
    children: [
      (0, X.jsx)(d, {
        variant: `ui-md`,
        color: `secondary`,
        as: `h3`,
        className: $.heading,
        children: n(`unrealEngine:install.summaryHeading`),
      }),
      (0, X.jsx)(qs, {
        title: n(`unrealEngine:install.tabModules`),
        row: e,
        countLine: r(e),
        linkLabel: n(`unrealEngine:install.summarySelectModules`),
        testId: s.installDialog.summaryModules,
        linkTestId: s.installDialog.summaryModulesLink,
      }),
      t &&
        (0, X.jsx)(qs, {
          title: n(`unrealEngine:install.tabPlugins`),
          row: t,
          countLine: r(t),
          linkLabel:
            t.total === 0
              ? n(`unrealEngine:install.summaryViewPlugins`)
              : n(`unrealEngine:install.summarySelectPlugins`),
          testId: s.installDialog.summaryPlugins,
          linkTestId: s.installDialog.summaryPluginsLink,
        }),
    ],
  });
}
function Ys(e, t, n) {
  let { plugins: r, isLoading: i } = St(e, t),
    a = (0, K.useMemo)(() => r.map((e) => e.appId), [r]),
    { sizes: o, isLoading: s } = G(e, a, t),
    c = ks();
  return {
    plugins: r,
    isLoading: i,
    items: (0, K.useMemo)(() => Xs(r, n, o, c), [r, n, o, c]),
    selectedSizes: (0, K.useMemo)(() => {
      let e = 0,
        t = 0;
      for (let i of r) {
        let r = N(i.appId);
        (n[r] ?? i.defaultSelected) &&
          ((e += o[r]?.installSize ?? 0), (t += o[r]?.downloadSize ?? 0));
      }
      return { install: e, download: t };
    }, [r, n, o]),
    totalsPending: t && (i || s),
  };
}
function Xs(e, t, n, r) {
  return e.map((e) => {
    let i = N(e.appId);
    return {
      key: i,
      appName: e.appId.appName,
      title: e.title,
      kind: `seeded`,
      description: r(e.appId.itemId),
      on: t[i] ?? e.defaultSelected,
      installSize: n[i]?.installSize,
    };
  });
}
function Zs({
  moduleCards: e,
  selectedIds: t,
  formatModuleTotal: n,
  onOpenModules: r,
  plugins: i,
}) {
  let a = vt(),
    o = ns(),
    s = es(),
    c = e.filter((e) => e.isRequired || t.has(e.uniqueId)),
    l = c.reduce((e, t) => e + (t.installSize ?? 0), 0),
    u = i?.items.filter((e) => e.on) ?? [],
    d = u.reduce((e, t) => e + (t.installSize ?? 0), 0);
  return (0, X.jsx)(Js, {
    modules: {
      items: c.map((e) => ({
        key: e.uniqueId,
        name: o(e),
        description: s(e),
        size: e.installSize ? a(e.installSize) : void 0,
        required: e.isRequired,
      })),
      total: e.length,
      size: l > 0 ? n(l) : void 0,
      onOpen: r,
    },
    plugins: i && {
      items: u.map((e) => ({
        key: e.key,
        name: e.title,
        description: e.description,
        size: e.installSize ? a(e.installSize) : void 0,
      })),
      total: i.items.length,
      size: d > 0 ? a(d) : void 0,
      onOpen: i.onOpen,
    },
  });
}
function Qs({
  value: e,
  onChange: t,
  title: n,
  settings: r,
  modules: i,
  modulesDisabled: a,
  plugins: o,
  moduleQuery: s,
  onModuleQueryChange: c,
  pluginQuery: l,
  onPluginQueryChange: u,
  viewMode: d,
  onViewModeChange: f,
}) {
  let { t: p } = T([`unrealEngine`]);
  return (0, X.jsx)(S, {
    tabs: [
      { id: `settings`, label: p(`unrealEngine:install.tabSettings`), content: r },
      { id: `modules`, label: p(`unrealEngine:install.tabModules`), content: i, disabled: a },
      ...(o === void 0
        ? []
        : [{ id: `plugins`, label: p(`unrealEngine:install.tabPlugins`), content: o }]),
    ],
    value: e,
    onChange: t,
    ariaLabel: p(`unrealEngine:install.tabsAria`, { title: n }),
    testIdPrefix: `install-dialog-tab`,
    fill: !0,
    trailing:
      e === `modules`
        ? (0, X.jsxs)(`div`, {
            className: Y.modulesToolbar,
            children: [
              (0, X.jsx)(g, {
                size: `md`,
                variant: `highEmphasis`,
                value: s,
                onChange: c,
                placeholder: p(`unrealEngine:install.modulesSearchLabel`),
                "aria-label": p(`unrealEngine:install.modulesSearchLabel`),
                "data-testid": `install-dialog-modules-search`,
                className: Y.modulesSearch,
              }),
              (0, X.jsx)(us, { value: d, onChange: f }),
            ],
          })
        : e === `plugins`
          ? (0, X.jsx)(Us, {
              query: l,
              onQueryChange: u,
              viewMode: d,
              onViewModeChange: f,
              "data-testid": `install-dialog-plugins-search`,
            })
          : void 0,
  });
}
function $s(e, t, n) {
  let r = new Set((t ?? []).map(N)),
    i = new Set();
  for (let t of e) {
    let e = N(t.appId),
      a = n[t.appId.itemId];
    r.has(e) && a && !D(a) && i.add(e);
  }
  return i;
}
function ec(e, t, n, r) {
  let i = N(t.appId),
    a = n.length > 0,
    {
      data: o,
      isFetching: s,
      dataUpdatedAt: c,
      errorUpdatedAt: l,
    } = oe({
      queryKey: [`dlc-installation-pools`, i, ...n.map((e) => N(e.appId))],
      queryFn: () =>
        I(`get_dlc_installation_pools`, { parentAppId: t.appId, items: n.map((e) => e.appId) }),
      enabled: e && a,
      staleTime: 0,
      networkMode: `always`,
    }),
    u = (0, K.useRef)(0);
  (0, K.useEffect)(() => {
    e && (u.current = Date.now());
  }, [e, i]);
  let [d, f] = (0, K.useState)(null);
  (0, K.useEffect)(() => {
    if (!e) {
      f(null);
      return;
    }
    if (!a || s || d?.subject === i) return;
    let t = u.current,
      p = c >= t ? o : void 0;
    (p === void 0 && l < t) || f({ subject: i, key: [...$s(n, p, r)].sort().join(`,`) });
  }, [e, a, s, c, l, o, n, r, i, d]);
  let p = d?.subject === i ? d : null,
    m = p?.key ?? ``;
  return {
    defaultOnKeys: (0, K.useMemo)(() => new Set(m ? m.split(`,`) : []), [m]),
    latchId: p ? `${i}|${m}` : null,
  };
}
function tc(e, t) {
  I(`prefetch_manifest`, { appId: e, hold: t }).catch((e) =>
    i(`warn`, `Install.ManifestHoldFailed`, `manifest hold failed`, {
      ...k(e),
      context: { hold: t },
    }),
  );
}
function nc(e, t) {
  let n = N(e),
    r = (0, K.useRef)(e);
  (0, K.useLayoutEffect)(() => {
    r.current = e;
  });
  let i = (0, K.useRef)(null);
  (0, K.useEffect)(() => {
    if (t)
      return (
        (i.current = N(r.current)),
        tc(r.current, `pin`),
        () => {
          (i.current = null), tc(r.current, `release`);
        }
      );
  }, [t]),
    (0, K.useEffect)(() => {
      if (!t || i.current === n) return;
      let e = setTimeout(() => {
        (i.current = n), tc(r.current, `select`);
      }, 300);
      return () => clearTimeout(e);
    }, [t, n]);
}
var rc = `resolve_sd_selection failed`;
function ic(e, t, n) {
  let [r, a] = (0, K.useState)(() => new Set(n?.() ?? [])),
    [o, s] = (0, K.useState)(null),
    [c, l] = (0, K.useState)(!1),
    u = (0, K.useRef)(r),
    d = (0, K.useRef)(t),
    f = (0, K.useRef)(0),
    p = (0, K.useCallback)((e) => {
      (u.current = e), a(e);
    }, []),
    m = e ? N(e) : null,
    h = (0, K.useRef)(e);
  (0, K.useLayoutEffect)(() => {
    (d.current = t), (h.current = e);
  }, [t, e]);
  let g = (0, K.useCallback)(
    (e, t) => {
      let n = ++f.current,
        r = h.current;
      r
        ? (l(!0),
          Promise.resolve()
            .then(() => H.resolveSdSelection(r, e))
            .then((a) => {
              if (n !== f.current) return;
              if (a.status === `error` || !Ri(a.data)) {
                l(!1), s(null), la(rc, N(r), a.status === `error` ? a.error : ca);
                return;
              }
              let o = a.data,
                c = (t ?? []).filter((e) => !o.selected.includes(e));
              c.length > 0
                ? g([...o.selected, ...c])
                : (l(!1),
                  s(o),
                  p(new Set([...o.selected, ...ki(d.current, o.selected)])),
                  i(`debug`, `Install.SelectionResolved`, `selection resolved`, {
                    app_id: N(r),
                    count: o.selected.length,
                    context: {
                      requested: e === null ? `defaults` : e.join(`,`),
                      locked: o.locked.join(`,`),
                      groupErrors: o.groupErrors.join(`,`),
                      hasRules: o.hasRules,
                    },
                  }));
            })
            .catch((e) => {
              n === f.current && (l(!1), s(null), la(rc, N(r), e));
            }))
        : l(!1);
    },
    [p],
  );
  (0, K.useEffect)(() => {
    f.current++, s(null), l(!1);
  }, [m]);
  let _ = (0, K.useCallback)(
      (e, t, n) => {
        s(null), p(new Set(e)), g(t, n);
      },
      [g, p],
    ),
    v = (0, K.useCallback)(
      (e) => {
        let t = Ii(d.current, u.current, e);
        return p(t), g(Array.from(t)), t;
      },
      [g, p],
    );
  return {
    selected: r,
    view: o,
    pending: c,
    locked: (0, K.useMemo)(() => new Set(o?.locked ?? []), [o]),
    groupErrors: (0, K.useMemo)(() => (o && !c ? o.groupErrors : Ui(d.current, r)), [o, c, r]),
    seed: _,
    toggle: v,
  };
}
function ac(e, t) {
  if (e?.components && e.components.length > 0) {
    let t = Ti(e.components, Ai(e.components), e);
    if (t.installSize > 0) return t;
  }
  return t
    ? { downloadSize: t.downloadSize, installSize: t.installSize }
    : { downloadSize: 0, installSize: 0 };
}
function oc(e, t) {
  let n = Ai(e);
  if (t.length === 0) return n;
  let r = sc(e, t);
  return Array.from(ki(e, [...n, ...r]));
}
function sc(e, t) {
  if (t.length === 0) return [];
  let n = new Set(t.map((e) => e.toLowerCase()));
  return e.filter((e) => e.tags.some((e) => n.has(e.toLowerCase()))).map((e) => e.uniqueId);
}
var cc = `install-dialog-addons-select-all-toggle`,
  lc = (e) => `install-dialog-addon-toggle-${e}`;
function uc(e, t, n, r = new Set()) {
  let i = new Map((t ?? []).map((e) => [N(e.appId), e.shouldBeInstalled])),
    a = {};
  for (let t of e) {
    let e = N(t.appId);
    a[e] = r.has(e) ? !0 : (i.get(e) ?? n.has(e));
  }
  return a;
}
function dc(e) {
  switch (e.kind) {
    case `selection`:
      return e.tags.length > 0
        ? { selectedTags: e.tags, estimate: !1 }
        : { selectedTags: null, estimate: !0 };
    case `whole-build`:
      return { selectedTags: null, estimate: !1 };
    default:
      return { selectedTags: null, estimate: !0 };
  }
}
function fc({
  game: e,
  isOpen: t,
  onClose: r,
  initialSelectedTags: a = [],
  onInstallStart: c,
  onInstallNotStarted: l,
  preselectAddonIds: u,
  titleAddon: m,
  titleOverride: h,
  subjectCard: g,
  installBlocked: v = !1,
  onGetMorePlugins: x,
  surface: ee,
}) {
  let { t: S } = T([`common`, `games`, `unrealEngine`, `errors`]),
    re = (0, K.useId)(),
    ae = (0, K.useRef)(a);
  ae.current = a;
  let w = vt(),
    E = Se(),
    D = E.getQueryData(Re.game(e.appId)),
    se = E.getQueryData(Be.game(e.appId)),
    O = ze(e.appId.namespaceId),
    A = e.appId.namespaceId === `ue`,
    le = ns(),
    ue = (0, K.useCallback)((e) => (O ? le(e) : e.title), [O, le]),
    de = ac(D, se),
    fe = de.installSize <= 0,
    pe = D?.components ?? [],
    [M, me] = (0, K.useState)(``),
    he = bt(M),
    _e = lt((e) => e.desktopShortcutOnInstall),
    ve = lt((e) => e.setDesktopShortcutOnInstall),
    ye = bi(xe(), e.appId),
    be = ye && _e,
    [we, Te] = (0, K.useState)(de.downloadSize),
    [P, Ee] = (0, K.useState)(de.installSize),
    [F, De] = (0, K.useState)(fe),
    [L, Oe] = (0, K.useState)(pe),
    [ke, Ae] = (0, K.useState)(D !== void 0),
    [je, Me] = (0, K.useState)(() => ({
      baseDownloadSize: D?.baseDownloadSize,
      baseInstallSize: D?.baseInstallSize,
    })),
    {
      selected: Ne,
      view: Pe,
      pending: Fe,
      locked: Ie,
      groupErrors: Le,
      seed: z,
      toggle: B,
    } = ic(e.appId, L, () => Ai(pe)),
    [He, Ue] = (0, K.useState)(!1),
    [We, Ge] = (0, K.useState)(null),
    [Ke, qe] = (0, K.useState)(null),
    [Ye, Xe] = (0, K.useState)(null),
    [U, Ze] = (0, K.useState)(null),
    [Qe, $e] = (0, K.useState)(`settings`),
    [et, tt] = (0, K.useState)(``),
    [nt, rt] = ls(),
    [it, at] = (0, K.useState)(``),
    [ot, st] = (0, K.useState)(!1),
    [W, ct] = (0, K.useState)(!1),
    [ut, dt] = (0, K.useState)({}),
    ft = (0, K.useRef)(new Set()),
    pt = (0, K.useRef)(Ne);
  (0, K.useEffect)(() => {
    pt.current = Ne;
  }, [Ne]);
  let { startInstall: mt, getManifestInfo: ht } = Aa(),
    gt = Ve(e.appId.itemId),
    St = h || Ce(e, gt),
    G = N(e.appId),
    Ct = (0, K.useRef)(G),
    wt = (0, K.useRef)(null);
  (0, K.useEffect)(() => {
    $e(`settings`), tt(``), at(``), st(!1), ct(!1), dt({}), ft.current.clear();
  }, [t, G]),
    nc(e.appId, t);
  let Tt = (0, K.useMemo)(() => Bi(L, Pe), [L, Pe]),
    Et = (0, K.useMemo)(() => Tt.filter((e) => !e.invisible), [Tt]),
    Dt = (0, K.useCallback)((e) => e.isRequired || Ie.has(e.uniqueId), [Ie]),
    Ot = Ks(L, Le, ue),
    kt = Ot.size > 0,
    At = Et.some((e) => !e.isRequired),
    jt = O,
    Mt = (0, K.useMemo)(() => {
      let e = je.baseInstallSize;
      return !O || e == null || e <= 0
        ? Et
        : [
            {
              title: Xo,
              titleTranslate: !1,
              description: ``,
              isRequired: !0,
              uniqueId: Xo,
              isDefaultSelected: !0,
              tags: [],
              invisible: !1,
              installSize: e,
              downloadSize: je.baseDownloadSize ?? null,
            },
            ...Et,
          ];
    }, [O, je.baseInstallSize, je.baseDownloadSize, Et]),
    Nt = Mt.filter((e) => e.isRequired || Ne.has(e.uniqueId)).length,
    Pt = (Qe === `modules` && !At) || (Qe === `plugins` && !A) ? `settings` : Qe,
    Ft = _t().data,
    It = R((e) => e.catalog),
    Lt = V((e) => e.states),
    q = (0, K.useMemo)(() => ha(e, Ft ?? [], It, Lt), [e, Ft, It, Lt]),
    Rt = q.length > 0,
    zt = (u ?? []).map(N).sort().join(`,`),
    Bt = (0, K.useMemo)(() => new Set(zt ? zt.split(`,`) : []), [zt]),
    Vt = (0, K.useMemo)(
      () => q.filter((e) => Bt.has(N(e.appId))).map((e) => Ce(e, It[e.appId.itemId])),
      [q, Bt, It],
    ),
    { data: Ht, isLoading: Ut } = oe({
      queryKey: [`dlc-manifest-sizes`, G, ...q.map((e) => N(e.appId))],
      queryFn: () =>
        I(`get_dlc_manifest_sizes`, { parentAppId: e.appId, items: q.map((e) => e.appId) }),
      enabled: t && Rt,
      staleTime: 0,
    }),
    {
      plugins: Wt,
      isLoading: Gt,
      items: Kt,
      selectedSizes: qt,
      totalsPending: Jt,
    } = Ys(e.appId, t && A, ut),
    Yt = Wt.length > 0,
    { data: Xt, isLoading: Zt } = oe({
      queryKey: [`dlc-config`, G],
      queryFn: () => I(`get_app_configuration`, { parentAppId: e.appId }),
      enabled: t && (Rt || A),
      staleTime: 0,
    }),
    Qt = Yo(Ht, Ut),
    { defaultOnKeys: $t, latchId: en } = ec(t, e, q, It),
    [tn, nn] = (0, K.useState)(null),
    rn = Rt && (en === null || tn !== en),
    an = (0, K.useMemo)(() => {
      let e = {};
      for (let t of Ht ?? []) e[N(t.appId)] = t.installSize ?? 0;
      return e;
    }, [Ht]),
    on = (0, K.useMemo)(() => {
      let e = {};
      for (let t of Ht ?? []) e[N(t.appId)] = t.downloadSize ?? 0;
      return e;
    }, [Ht]),
    [J, sn] = (0, K.useState)({}),
    cn = (0, K.useRef)(new Set());
  (0, K.useEffect)(() => {
    cn.current = new Set();
  }, [G]),
    (0, K.useEffect)(() => {
      t
        ? (sn((e) => {
            let t = uc(q, Xt, $t, Bt);
            for (let n of cn.current) n in t && n in e && (t[n] = e[n]);
            return t;
          }),
          nn(en))
        : ((cn.current = new Set()), nn(null));
    }, [t, q, Xt, $t, en, Bt]),
    (0, K.useEffect)(() => {
      if (!t || !Yt) return;
      let e = new Map((Xt ?? []).map((e) => [N(e.appId), e.shouldBeInstalled]));
      dt((t) => {
        let n = {};
        for (let r of Wt) {
          let i = N(r.appId);
          n[i] = ft.current.has(i) ? (t[i] ?? r.defaultSelected) : (e.get(i) ?? r.defaultSelected);
        }
        return n;
      });
    }, [t, Yt, Wt, Xt]);
  let ln = (0, K.useCallback)((e, t) => {
      ft.current.add(e), dt((n) => ({ ...n, [e]: !t }));
    }, []),
    un = (0, K.useCallback)((e) => {
      cn.current.add(e), sn((t) => ({ ...t, [e]: !t[e] }));
    }, []),
    dn = q.map((e) => N(e.appId)).filter((e) => Qt(e).selectable),
    fn = dn.length > 0 && dn.every((e) => J[e]),
    pn = (e) => {
      for (let e of dn) cn.current.add(e);
      sn((t) => ({ ...t, ...Object.fromEntries(dn.map((t) => [t, e])) }));
    },
    mn = m ? (J[N(m.appId)] ?? Bt.has(N(m.appId))) : !1,
    hn = (0, K.useMemo)(() => {
      let e = 0;
      for (let t of q) {
        let n = N(t.appId);
        J[n] && (e += an[n] ?? 0);
      }
      return e;
    }, [q, J, an]),
    gn = (0, K.useMemo)(() => {
      let e = 0;
      for (let t of q) {
        let n = N(t.appId);
        J[n] && (e += on[n] ?? 0);
      }
      return e;
    }, [q, J, on]),
    _n = (0, K.useCallback)(
      (e) => {
        let t = B(e),
          n = Ti(L, Array.from(t), je);
        Te(n.downloadSize), Ee(n.installSize);
      },
      [B, L, je],
    );
  (0, K.useEffect)(() => {
    let e = Vi(Pe);
    !e ||
      e.installSize <= 0 ||
      (Te(e.downloadSize),
      Ee(e.installSize),
      Ue(!1),
      De(!1),
      Ze((e) => (e === `unresolved` ? null : e)));
  }, [Pe]);
  let vn = (0, K.useCallback)(
      (t, n, r) => {
        let { selectedTags: a, estimate: o } = dc(r),
          s = Be.game(e.appId, a),
          c = (e) => {
            Te(e.downloadSize),
              Ee(e.installSize),
              Ue(o),
              e.installSize <= 0 && Ze(`unresolved`),
              De(!1);
          },
          l = E.getQueryData(s);
        l !== void 0 && l.installSize > 0
          ? c(l)
          : (De(!0),
            ht(e.appId, a, `install_dialog`)
              .then((e) => {
                e.installSize > 0 && E.setQueryData(s, e), Ct.current === t && c(e);
              })
              .catch((r) => {
                i(`warn`, `Install.ManifestFallbackFailed`, `manifest fallback failed`, {
                  ...k(r),
                  reason: n,
                  app_id: N(e.appId),
                  context: { error: r },
                }),
                  Ct.current === t && (Ze(Ds(r, { platformIsFinal: O }) ?? `unresolved`), De(!1));
              }));
      },
      [G, ht, E, O],
    ),
    yn = (0, K.useCallback)(
      (t) => {
        let n = (n) => {
            if ((Ae(!0), n?.components && n.components.length > 0)) {
              Oe(n.components),
                Me({ baseDownloadSize: n.baseDownloadSize, baseInstallSize: n.baseInstallSize });
              let r = oc(n.components, ae.current);
              z(r, null, sc(n.components, ae.current));
              let a = Ti(n.components, r, n);
              a.installSize > 0
                ? (Te(a.downloadSize), Ee(a.installSize), Ue(!1), De(!1))
                : (i(
                    `warn`,
                    `Install.ComponentSizesMissing`,
                    `SD components have null sizes, falling back to manifest`,
                    { app_id: N(e.appId) },
                  ),
                  vn(t, `sd-null-sizes`, { kind: `selection`, tags: ji(r, n.components) }));
            } else Oe([]), vn(t, `no-sd-components`, { kind: `whole-build` });
          },
          r = E.getQueryData(Re.game(e.appId));
        r === void 0
          ? (De(!0),
            Ae(!1),
            I(`get_selective_download_info`, { appId: e.appId, purpose: `install_dialog` })
              .then((e) => {
                Ct.current === t && n(e);
              })
              .catch((n) => {
                if (
                  (i(`warn`, `Install.ComponentInfoFailed`, `SD info unavailable`, {
                    ...k(n),
                    app_id: N(e.appId),
                    context: { error: n },
                  }),
                  Ct.current !== t)
                )
                  return;
                let r = Ds(n, { platformIsFinal: O });
                r === null ? (Ae(!0), Ze(`unresolved`), De(!1)) : (Ze(r), De(!1));
              }))
          : n(r);
      },
      [G, vn, E, O, z],
    );
  (0, K.useEffect)(() => {
    Ct.current = G;
    let n = G;
    if (t) {
      if ((Ze(null), !M)) {
        let t = O ? Je(E) : Promise.resolve([]);
        Promise.all([I(`get_settings`), t])
          .then(([t, r]) => {
            if (Ct.current !== n) return;
            let i = xt(e.appId, t, r, ce.getState().installDirDefaults);
            me((e) => e || i);
          })
          .catch((e) => {
            i(`warn`, `Install.DefaultDirLoadFailed`, `get_settings failed`, {
              ...k(e),
              context: { error: j(e) },
            });
          });
      }
      yn(n);
    }
  }, [t, G, E, O, yn]);
  let bn = (0, K.useCallback)(() => {
    Ze(null),
      E.removeQueries({ queryKey: Re.game(e.appId) }),
      E.removeQueries({ queryKey: Be.game(e.appId) }),
      yn(Ct.current);
  }, [G, E, yn]);
  (0, K.useEffect)(() => {
    if (!t) return;
    let e = null,
      r = !1;
    return (
      (async () => {
        try {
          let { listen: t } = await n(
            async () => {
              let { listen: e } = await import(`./global.js`).then((e) => e.p);
              return { listen: e };
            },
            __vite__mapDeps([4, 2, 5]),
          );
          if (r) return;
          let i = await t(`selective-download-info-updated-event`, (e) => {
            if (r || N(e.payload.appId) !== G) return;
            let t = e.payload.info.components;
            if (t.length === 0) return;
            let n = pt.current,
              i = Array.from(
                ki(
                  t,
                  t.filter((e) => e.isRequired || n.has(e.uniqueId)).map((e) => e.uniqueId),
                ),
              );
            Oe(t),
              Me({
                baseDownloadSize: e.payload.info.baseDownloadSize,
                baseInstallSize: e.payload.info.baseInstallSize,
              }),
              z(i, i);
            let a = Ti(t, i, e.payload.info);
            Te(a.downloadSize), Ee(a.installSize), Ze(a.installSize <= 0 ? `unresolved` : null);
          });
          if (r) {
            i();
            return;
          }
          e = i;
        } catch {}
      })(),
      () => {
        (r = !0), e?.();
      }
    );
  }, [t, G, z]),
    (0, K.useEffect)(() => {
      if (!t || !M) {
        Ge(null), qe(null);
        return;
      }
      let e = !1,
        n = setTimeout(() => {
          I(`get_disk_free_space`, { path: M })
            .then((t) => {
              e || Ge(t);
            })
            .catch((t) => {
              i(`warn`, `Install.FreeSpaceQueryFailed`, `get_disk_free_space failed`, {
                ...k(t),
                context: { error: j(t) },
              }),
                e || Ge(null);
            })
            .finally(() => {
              e || qe(M);
            });
        }, 300);
      return () => {
        (e = !0), clearTimeout(n);
      };
    }, [t, M]),
    (0, K.useEffect)(() => {
      if (!t || !M) {
        Xe(null);
        return;
      }
      Xe(null);
      let e = setTimeout(() => {
        I(`check_install_location_writable`, { path: M })
          .then(Xe)
          .catch(() => Xe(null));
      }, 300);
      return () => clearTimeout(e);
    }, [t, M]);
  let xn = (0, K.useMemo)(() => Gi(Ne, L, Pe, Fe), [Ne, L, Pe, Fe]),
    Sn = L.length > 0 ? xn : null,
    { data: Cn } = oe({
      queryKey: [`install-path-depth`, G, Sn],
      queryFn: () => I(`get_install_path_depth`, { appId: e.appId, selectedTags: Sn }),
      enabled: t && !F && ke && U === null,
      staleTime: 1 / 0,
      retry: !1,
    }),
    wn = ss(M, Cn),
    Tn = P + hn + qt.install,
    En = we + gn + qt.download,
    Dn = Ki(We, Tn) && !He,
    On = We !== null && Tn > 0 && !Dn && Tn > We * 0.9,
    kn = t && M !== `` && Ke === M,
    An = Ye === `notWritable`,
    jn = Ye === `unavailable`,
    Mn = An || jn,
    Nn = rn || ($t.size > 0 && Zt) || (A && Gt) || (Yt && Zt),
    Pn = (0, K.useRef)(null),
    Fn = (0, K.useCallback)(() => ((Pn.current ??= crypto.randomUUID()), Pn.current), []),
    In = (0, K.useRef)(!1),
    Ln = (0, K.useRef)(!1),
    Rn = (0, K.useCallback)(() => {
      if (Ln.current || F || U !== null || P <= 0) return;
      Ln.current = !0;
      let t = kn ? We : null;
      o(`Game.InstallDialogShown`, {
        ...ge(e.appId),
        operation_id: Fn(),
        result: `succeeded`,
        reason: null,
        has_enough_space: t === null ? null : !Dn,
        required_bytes: P,
        free_bytes: t,
        has_selective_download: L.length > 0,
      });
    }, [F, U, P, kn, We, Dn, L.length, e.appId, Fn]),
    zn = (0, K.useCallback)(
      (t, n) => {
        In.current ||
          ((In.current = !0),
          Rn(),
          o(`User.GameInstallDialogClosed`, {
            ...ge(e.appId),
            operation_id: Fn(),
            result: t,
            reason: n,
          }));
      },
      [e.appId, Fn, Rn],
    ),
    Bn = (0, K.useCallback)(() => {
      zn(
        `cancelled`,
        os({
          isLoading: F || Nn,
          loadError: U,
          installBlocked: v,
          insufficientSpace: Dn,
          locationUnavailable: jn,
          locationNotWritable: An,
        }),
      ),
        r();
    }, [zn, F, Nn, U, v, Dn, jn, An, r]),
    Vn = (0, K.useCallback)(async () => {
      let t = wt.current,
        n = Fn();
      zn(`confirmed`, null), c?.(), r();
      let a = (e) => (J[e] ?? !1) && Qt(e).selectable,
        o = q.filter((e) => a(N(e.appId))).map((e) => e.appId),
        s = () =>
          !t || t.isCurrent()
            ? !1
            : (i(
                `debug`,
                `Install.RequestTakenOver`,
                `An install dialog confirm stood down for a later install request`,
                { app_id: G },
              ),
              l?.(),
              !0);
      if (s()) return;
      if (Rt) {
        let t = q.map((e) => ({ appId: e.appId, shouldBeInstalled: a(N(e.appId)) }));
        try {
          let n = await H.setAppConfiguration(e.appId, t, !1);
          if (n.status === `error`) throw n.error;
        } catch (e) {
          i(`debug`, `Install.AddonSelectionSaveFailed`, `Failed to persist add-on selection`, {
            ...k(e),
            context: { error: e },
          });
        }
      }
      if (s()) return;
      let u = Wt.filter((e) => ft.current.has(N(e.appId))).map((e) => ({
        appId: e.appId,
        shouldBeInstalled: ut[N(e.appId)] ?? e.defaultSelected,
      }));
      if (u.length > 0)
        try {
          let t = await H.setAppConfiguration(e.appId, u, !1);
          if (t.status === `error`) throw t.error;
        } catch (e) {
          i(
            `debug`,
            `Install.EnginePluginSelectionSaveFailed`,
            `Failed to persist engine-plugin selection`,
            { ...k(e), context: { error: e } },
          );
        }
      if (s() || (oa(e) && (await sa(e.appId, { autoUpdate: W }, E)), s())) return;
      ot && So.arm(G);
      let d = mt(e, M, L.length > 0 ? xn : void 0, {
        createShortcut: be,
        hasSelectiveDownload: L.length > 0,
        operationId: n,
        secondaryActions: o,
        surface: ee,
      });
      t?.release();
      let f = await d;
      ot && !f && So.clear(G), f || l?.(), f && be && (await xi(e.appId, St));
    }, [e, M, be, St, xn, L, mt, r, c, l, Rt, q, J, Qt, Yt, Wt, ut, ot, W, O, G, Fn, zn, ee]),
    Hn = (0, K.useCallback)(async () => {
      let e = Da(G);
      wt.current = e;
      try {
        await Vn();
      } finally {
        e.release();
      }
    }, [G, Vn]);
  (0, K.useEffect)(() => {
    t
      ? Ln.current ||
        F ||
        (U === null
          ? kn && Rn()
          : ((Ln.current = !0),
            o(`Game.InstallDialogShown`, {
              ...ge(e.appId),
              operation_id: Fn(),
              result: `failed`,
              reason: as(U),
              has_enough_space: null,
              required_bytes: null,
              free_bytes: null,
              has_selective_download: L.length > 0,
            })))
      : ((Ln.current = !1), (In.current = !1), (Pn.current = null), Ze(null));
  }, [t, F, U, kn, Rn, L.length, e.appId, Fn]);
  let Un = (0, K.useCallback)(async () => {
      try {
        let e = { directory: !0 };
        M && (e.defaultPath = M);
        let t = await yt(e);
        t && typeof t == `string` && me(t);
      } catch {}
    }, [M]),
    Wn = (e) =>
      F
        ? S(`games:installDialog.calculating`)
        : U === null
          ? w(e)
          : S(`games:installDialog.unavailable`),
    Gn = F || (Jt && U === null),
    Kn = (e) => (Gn ? S(`games:installDialog.calculating`) : Wn(e)),
    qn =
      Rt &&
      (0, X.jsxs)(is, {
        title: S(`games:installDialog.addonsTitle`),
        tabbed: jt,
        defaultOpen: Vt.length > 0,
        summary: hn > 0 ? w(hn) : void 0,
        "data-testid": `install-dialog-addons`,
        children: [
          Vt.length === 0 &&
            (0, X.jsx)(d, {
              variant: `body-sm`,
              color: `secondary`,
              as: `p`,
              children: S(`games:installDialog.addonsChooseHint`),
            }),
          rn &&
            (0, X.jsx)(d, {
              variant: `body-sm`,
              color: `secondary`,
              as: `p`,
              "data-testid": s.installDialog.addonsLoading,
              children: S(`games:installDialog.addonsLoading`),
            }),
          !rn &&
            dn.length > 1 &&
            (0, X.jsxs)(`div`, {
              className: `${Y.row} ${Y.selectAllRow}`,
              children: [
                (0, X.jsx)(`div`, {
                  className: Y.rowText,
                  children: (0, X.jsx)(`label`, {
                    className: Y.rowLabel,
                    htmlFor: cc,
                    children: (0, X.jsx)(d, {
                      variant: `body-sm`,
                      as: `span`,
                      children: S(`games:installDialog.addonsSelectAll`),
                    }),
                  }),
                }),
                (0, X.jsx)(`div`, {
                  className: Y.rowControl,
                  children: (0, X.jsx)(C, {
                    checked: fn,
                    onChange: pn,
                    size: `sm`,
                    id: cc,
                    "aria-label": S(`games:installDialog.addonsSelectAll`),
                    "data-testid": s.installDialog.addonsSelectAll,
                  }),
                }),
              ],
            }),
          (rn ? [] : q).map((e) => {
            let t = N(e.appId),
              n = Ce(e, It[e.appId.itemId]),
              r = Qt(t);
            return (0, X.jsxs)(
              `div`,
              {
                className: Y.row,
                "data-testid": `addon-${t}`,
                children: [
                  (0, X.jsx)(`div`, {
                    className: Y.rowText,
                    children: r.selectable
                      ? (0, X.jsx)(`label`, {
                          className: Y.rowLabel,
                          htmlFor: lc(t),
                          children: (0, X.jsx)(d, { variant: `body-sm`, as: `span`, children: n }),
                        })
                      : (0, X.jsx)(d, { variant: `body-sm`, as: `span`, children: n }),
                  }),
                  (0, X.jsxs)(`div`, {
                    className: Y.rowControl,
                    children: [
                      (0, X.jsx)(d, {
                        variant: `body-sm`,
                        color: `secondary`,
                        as: `span`,
                        className: Y.rowSize,
                        children: r.label,
                      }),
                      r.selectable &&
                        (0, X.jsx)(C, {
                          checked: J[t] ?? !1,
                          onChange: () => un(t),
                          size: `sm`,
                          id: lc(t),
                          "aria-label": S(`games:addons.toggle`, { title: n }),
                        }),
                    ],
                  }),
                ],
              },
              t,
            );
          }),
        ],
      }),
    Jn =
      Vt.length > 0 &&
      (0, X.jsx)(d, {
        variant: `body-sm`,
        color: `secondary`,
        as: `p`,
        "data-testid": `install-dialog-addon-requires-base`,
        children: S(`games:installDialog.addonRequiresBase`, { addon: Vt.join(`, `), game: St }),
      }),
    Yn =
      O &&
      (0, X.jsxs)(`div`, {
        className: Y.options,
        children: [
          (0, X.jsx)(f, {
            checked: ot,
            onClick: () => st((e) => !e),
            label: S(`unrealEngine:install.autoLaunchLabel`),
            "data-testid": `install-dialog-auto-launch`,
          }),
          (0, X.jsx)(f, {
            checked: W,
            onClick: () => ct((e) => !e),
            label: S(`unrealEngine:install.autoUpdateLabel`),
            "data-testid": `install-dialog-auto-update`,
          }),
        ],
      }),
    Xn = (0, X.jsx)(Bs, {
      mode: `install`,
      plugins: Kt,
      query: it,
      viewMode: nt,
      onToggle: (e, t) => ln(e, !t),
      onGetMore: x,
      className: `${Y.panelStack} ${Y.scrollGutter}`,
    }),
    Zn =
      jt &&
      (0, X.jsx)(Zs, {
        moduleCards: Mt,
        selectedIds: Ne,
        formatModuleTotal: Wn,
        onOpenModules: At ? () => $e(`modules`) : void 0,
        plugins: A ? { items: Kt, onOpen: () => $e(`plugins`) } : void 0,
      }),
    Qn = (0, X.jsxs)(`div`, {
      className: Y.field,
      children: [
        (0, X.jsxs)(`div`, {
          className: Y.pathRow,
          children: [
            (0, X.jsx)(y, {
              className: Y.pathInput,
              label: S(`games:installDialog.installLocation`),
              value: he,
              onChange: () => {},
              dir: `ltr`,
              readOnly: !0,
              error: Mn,
              "data-testid": `install-dialog-path`,
            }),
            (0, X.jsx)(p, {
              variant: `secondary`,
              size: `md`,
              onClick: () => void Un(),
              "data-testid": `install-dialog-browse`,
              children: S(`games:actions.browse`),
            }),
          ],
        }),
        An &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `critical`,
            as: `p`,
            "data-testid": `install-dialog-location-not-writable`,
            children: S(`games:installDialog.locationNotWritable`),
          }),
        jn &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `critical`,
            as: `p`,
            "data-testid": `install-dialog-location-unavailable`,
            children: S(`games:installDialog.locationUnavailable`),
          }),
        !Mn &&
          wn &&
          Cn?.pathLimit != null &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `warning`,
            as: `p`,
            "data-testid": `install-dialog-location-too-long`,
            children: S(`games:installDialog.locationTooLong`, { limit: Cn.pathLimit }),
          }),
      ],
    }),
    $n =
      ye &&
      (0, X.jsx)(C, {
        checked: _e,
        onChange: ve,
        label: S(`games:installDialog.createShortcut`),
        "data-testid": `install-dialog-shortcut`,
      }),
    er = (e) => {
      let t = ue(e),
        n = Dt(e);
      return (0, X.jsxs)(
        `div`,
        {
          className: Y.row,
          "data-testid": s.selectiveDownload.option(e.uniqueId),
          children: [
            (0, X.jsxs)(`div`, {
              className: Y.rowText,
              children: [
                (0, X.jsxs)(`div`, {
                  className: Y.rowTitleLine,
                  children: [
                    (0, X.jsx)(d, { variant: `body-sm`, as: `span`, children: t }),
                    n && (0, X.jsx)(b, { label: S(`games:installDialog.requiredTag`), size: `sm` }),
                  ],
                }),
                e.description &&
                  (0, X.jsx)(d, {
                    variant: `body-sm`,
                    color: `secondary`,
                    as: `span`,
                    children: e.description,
                  }),
              ],
            }),
            (0, X.jsxs)(`div`, {
              className: Y.rowControl,
              children: [
                e.installSize != null &&
                  (0, X.jsx)(d, {
                    variant: `body-sm`,
                    color: `secondary`,
                    as: `span`,
                    className: Y.rowSize,
                    children: w(e.installSize),
                  }),
                (0, X.jsx)(C, {
                  size: `sm`,
                  checked: n || Ne.has(e.uniqueId),
                  disabled: n,
                  onChange: () => _n(e.uniqueId),
                  "aria-label": S(
                    n
                      ? `games:selectiveInstall.requiredAria`
                      : `games:selectiveInstall.componentAria`,
                    { title: t },
                  ),
                  "data-forced": !e.isRequired && Ie.has(e.uniqueId),
                  "data-testid": s.selectiveDownload.toggle(e.uniqueId),
                }),
              ],
            }),
          ],
        },
        e.uniqueId,
      );
    },
    tr = (e) =>
      e.comp.logic?.isGroup
        ? (0, X.jsx)(
            Gs,
            {
              comp: e.comp,
              title: ue(e.comp),
              row: Wi(e.comp) ? null : er(e.comp),
              error: Ot.get(e.comp.uniqueId) ?? null,
              children: e.children.map(tr),
            },
            e.comp.uniqueId,
          )
        : er(e.comp),
    nr = Hi(Et).map(tr),
    rr =
      At &&
      (0, X.jsx)(is, {
        title: S(`games:installDialog.optionsTitle`),
        defaultOpen: !1,
        summary: !F && U === null && P > 0 ? w(P) : void 0,
        "data-testid": `install-dialog-options`,
        children: nr,
      }),
    ir = (0, X.jsxs)(`div`, {
      className: `${Y.panelStack} ${Y.scrollGutter}`,
      children: [
        (0, X.jsxs)(`div`, {
          className: Y.modulesHeader,
          children: [
            (0, X.jsx)(d, {
              variant: `paragraph-sm`,
              as: `p`,
              children: S(`unrealEngine:install.modulesHint`),
            }),
            (0, X.jsx)(d, {
              variant: `body-sm`,
              color: `secondary`,
              as: `span`,
              className: Y.modulesCount,
              "data-testid": `install-dialog-modules-count`,
              children: S(`unrealEngine:install.modulesSelected`, {
                selected: Nt,
                total: Mt.length,
              }),
            }),
          ],
        }),
        (0, X.jsx)(Ts, {
          components: Mt,
          selectedIds: Ne,
          lockedIds: Ie,
          onToggle: _n,
          query: et,
          installFilter: void 0,
          viewMode: nt,
          emptyMessage: (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `secondary`,
            as: `p`,
            "data-testid": `install-dialog-modules-no-match`,
            children: S(`unrealEngine:install.modulesNoMatch`, { query: et.trim() }),
          }),
        }),
      ],
    }),
    ar = (0, X.jsxs)(`div`, {
      className: Y.footer,
      children: [
        (0, X.jsxs)(`div`, {
          className: Y.footerRow,
          children: [
            (0, X.jsxs)(`div`, {
              className: Y.sizes,
              children: [
                (0, X.jsxs)(`div`, {
                  className: Y.sizeLine,
                  children: [
                    O && (0, X.jsx)(ne, { width: 20, height: 20, className: Y.sizeIcon }),
                    (0, X.jsx)(d, {
                      variant: O ? `ui-md` : `body-sm`,
                      color: `secondary`,
                      as: `span`,
                      children: S(`games:installDialog.downloadSize`),
                    }),
                    (0, X.jsx)(d, {
                      variant: O ? `ui-md` : `body-sm`,
                      as: `span`,
                      "data-testid": `install-dialog-download-size`,
                      children: Kn(En),
                    }),
                  ],
                }),
                (0, X.jsxs)(`div`, {
                  className: Y.sizeLine,
                  children: [
                    O && (0, X.jsx)(ie, { width: 20, height: 20, className: Y.sizeIcon }),
                    (0, X.jsx)(d, {
                      variant: O ? `ui-md` : `body-sm`,
                      color: `secondary`,
                      as: `span`,
                      children: S(`games:installDialog.requiredSpace`),
                    }),
                    (0, X.jsx)(d, {
                      variant: O ? `ui-md` : `body-sm`,
                      as: `span`,
                      "data-testid": `install-dialog-required-size`,
                      children: Kn(Tn),
                    }),
                  ],
                }),
              ],
            }),
            (0, X.jsx)(`div`, {
              className: Y.sizingStatus,
              children:
                Gn &&
                (0, X.jsx)(te, {
                  indeterminate: !0,
                  size: `sm`,
                  className: Y.sizingProgress,
                  "aria-label": S(`games:installDialog.calculating`),
                  "data-testid": s.installDialog.sizingProgress,
                }),
            }),
            (0, X.jsxs)(`div`, {
              className: Y.actions,
              children: [
                (0, X.jsx)(p, {
                  variant: `ghost`,
                  size: `md`,
                  onClick: Bn,
                  "data-testid": `install-dialog-cancel`,
                  children: S(`common:actions.cancel`),
                }),
                (0, X.jsx)(p, {
                  variant: `primary`,
                  size: `md`,
                  onClick: () => void Hn(),
                  disabled: F || Nn || U !== null || Dn || Mn || v || kt,
                  "aria-describedby": v ? re : void 0,
                  "data-testid": `install-dialog-confirm`,
                  children: S(`games:actions.install`),
                }),
              ],
            }),
          ],
        }),
        v &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `secondary`,
            as: `p`,
            id: re,
            "data-testid": s.installDialog.installBlocked,
            children: S(`games:installDialog.alreadyInstalledOrInstalling`),
          }),
        kt &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `critical`,
            as: `p`,
            "data-testid": s.selectiveDownload.selectionError,
            children: Array.from(Ot.values()).join(` `),
          }),
        !F &&
          U !== null &&
          (0, X.jsxs)(`div`, {
            className: Y.sizingError,
            children: [
              (0, X.jsx)(d, {
                variant: `body-sm`,
                color: `critical`,
                as: `p`,
                "data-testid": `install-dialog-manifest-error`,
                children: S(
                  U === `refused`
                    ? `games:tooltip.downloadNotPermitted`
                    : U === `notReleased`
                      ? `errors:byCode.ARTIFACT_NOT_RELEASED`
                      : U === `platformUnavailable`
                        ? `errors:byCode.PLATFORM_UNAVAILABLE`
                        : `games:installDialog.downloadInfoError`,
                ),
              }),
              U === `unresolved` &&
                (0, X.jsx)(p, {
                  variant: `secondary`,
                  size: `sm`,
                  onClick: bn,
                  "data-testid": s.installDialog.sizingRetry,
                  children: S(`common:actions.retry`),
                }),
            ],
          }),
        !F &&
          U === null &&
          Dn &&
          We !== null &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `critical`,
            as: `p`,
            "data-testid": `install-dialog-disk-insufficient`,
            children: S(`games:installDialog.notEnoughSpace`, {
              required: w(Tn),
              available: w(We),
            }),
          }),
        !F &&
          U === null &&
          On &&
          We !== null &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `warning`,
            as: `p`,
            "data-testid": `install-dialog-disk-tight`,
            children: S(`games:installDialog.tightSpace`, { available: w(We) }),
          }),
      ],
    });
  return (0, X.jsx)(_, {
    isOpen: t,
    onClose: Bn,
    title:
      m && mn
        ? S(`games:installDialog.titleWithAddon`, { addon: m.name, title: St })
        : S(`games:installDialog.title`, { title: St }),
    size: jt ? `xl` : void 0,
    variant: jt ? `spacious` : void 0,
    height: jt ? cs : void 0,
    bodyScroll: !jt,
    footer: ar,
    "data-testid": `install-dialog`,
    children: (0, X.jsx)(`div`, {
      className: Y.body,
      children: jt
        ? (0, X.jsx)(Qs, {
            value: Pt,
            onChange: $e,
            title: St,
            settings: (0, X.jsxs)(`div`, {
              className: Y.panelStack,
              children: [Jn, g, Zn, Qn, Yn, $n, qn],
            }),
            modules: ir,
            modulesDisabled: !At,
            plugins: A ? Xn : void 0,
            moduleQuery: et,
            onModuleQueryChange: tt,
            pluginQuery: it,
            onPluginQueryChange: at,
            viewMode: nt,
            onViewModeChange: rt,
          })
        : (0, X.jsxs)(X.Fragment, { children: [Jn, g, Qn, Yn, $n, rr, qn] }),
    }),
  });
}
var pc = {
  fieldset: `rp9NukOT`,
  fieldsetCards: `hqbC3exi rp9NukOT`,
  componentList: `b7B7CmtT`,
  componentRow: `dCMo87Jm`,
  componentTitle: `ZeiFvv-3`,
  componentTitleRow: `_2CLk3xQs`,
  componentDescription: `WnvQCOjB`,
  componentSize: `sfPnlvBs`,
  spinnerSlot: `xmA4m5ZU`,
  spinner: `ExpKDUKa`,
  sdComponentSpin: `wloL9D5G`,
  footer: `lQTFMtyG`,
  footerRow: `ufdOuI6f`,
  removalWarning: `_84KwsB5S`,
  summary: `IXPYk1m2`,
  actions: `VlR-iRDc`,
  subheader: `oKYuSmYp`,
  searchRow: `_70i03T81`,
  search: `DDDONOx1`,
  tabsBody: `Nzqml3-P`,
  tabPanel: `OoxuXAeP`,
  pillsRow: `sAwJjSyW`,
};
function mc({
  appId: e,
  components: t,
  installedTags: n,
  base: r,
  installed: i = !1,
  locked: a = !1,
  lockedSelection: o,
}) {
  let s = (0, K.useMemo)(() => Ni(t, n), [t, n]),
    c = i && s === null,
    l = (0, K.useMemo)(() => {
      if (i) return Fi(t, s);
      let e = new Set();
      if (s) for (let t of s) e.add(t);
      else for (let n of t) (n.isRequired || n.isDefaultSelected) && e.add(n.uniqueId);
      return ki(t, e);
    }, [t, s, i]),
    {
      selected: u,
      view: d,
      pending: f,
      locked: p,
      groupErrors: m,
      seed: h,
      toggle: g,
    } = ic(e, t, () => l);
  (0, K.useEffect)(() => {
    let e = s ? Array.from(s) : i ? [] : null;
    h(l, e);
  }, [l, s, i, h]);
  let _ = a && o ? o : u,
    v = (0, K.useCallback)(
      (e) => {
        g(e);
      },
      [g],
    ),
    y = Ks(t, m, (e) => e.title),
    b = y.size > 0,
    x = (0, K.useCallback)(() => Gi(u, t, d, f), [u, t, d, f]),
    ee = (0, K.useMemo)(() => Bi(t, d), [t, d]),
    S = (0, K.useMemo)(() => new Set(t.filter((e) => !e.invisible).map((e) => e.uniqueId)), [t]),
    C = (0, K.useMemo)(() => {
      if (!s) return !0;
      let e = [...u].filter((e) => S.has(e)),
        t = [...s].filter((e) => S.has(e));
      return e.length !== t.length || e.some((e) => !s.has(e));
    }, [u, s, S]),
    { totalInstallSize: te, totalDownloadSize: ne } = (0, K.useMemo)(() => {
      let e = (a ? null : Vi(d)) ?? Ti(ee, Array.from(_), r);
      return { totalInstallSize: e.installSize, totalDownloadSize: e.downloadSize };
    }, [ee, _, r, d, a]),
    {
      addDownloadSize: re,
      netDiskChange: ie,
      hasRemovals: ae,
      removedIds: w,
    } = (0, K.useMemo)(() => {
      if (!s)
        return { addDownloadSize: 0, netDiskChange: 0, hasRemovals: c, removedIds: new Set() };
      let e = [],
        t = [];
      for (let t of _) S.has(t) && !s.has(t) && e.push(t);
      for (let e of s) S.has(e) && !_.has(e) && t.push(e);
      let n = Ti(ee, e),
        r = Ti(ee, t);
      return {
        addDownloadSize: n.downloadSize,
        netDiskChange: n.installSize - r.installSize,
        hasRemovals: t.length > 0,
        removedIds: new Set(t),
      };
    }, [ee, _, s, c, S]);
  return {
    selectedIds: _,
    requestedIds: u,
    toggle: v,
    sizedComponents: ee,
    forcedIds: p,
    groupErrorMessages: y,
    hasGroupErrors: b,
    installTags: x,
    baselineUnknown: c,
    differsFromInstalled: C,
    totalInstallSize: te,
    totalDownloadSize: ne,
    addDownloadSize: re,
    netDiskChange: ie,
    hasRemovals: ae,
    removedIds: w,
  };
}
function hc({ selection: e, installed: t, removalWarning: n }) {
  let { t: r } = T(`games`),
    i = vt(),
    {
      baselineUnknown: a,
      addDownloadSize: o,
      netDiskChange: c,
      totalDownloadSize: l,
      totalInstallSize: u,
      hasRemovals: f,
      groupErrorMessages: p,
      hasGroupErrors: m,
    } = e;
  return (0, X.jsxs)(X.Fragment, {
    children: [
      a &&
        (0, X.jsx)(d, {
          variant: `body-sm`,
          color: `secondary`,
          as: `p`,
          "data-testid": `selective-install-baseline-unknown`,
          children: r(`selectiveInstall.baselineUnknown`),
        }),
      (0, X.jsx)(`div`, {
        className: pc.footer,
        children:
          t && !a
            ? (0, X.jsxs)(X.Fragment, {
                children: [
                  o > 0 &&
                    (0, X.jsx)(d, {
                      variant: `body-sm`,
                      color: `secondary`,
                      as: `span`,
                      children: r(`selectiveInstall.downloadSize`, { size: i(o) }),
                    }),
                  (0, X.jsx)(d, {
                    variant: `body-sm`,
                    color: `secondary`,
                    as: `span`,
                    children:
                      c > 0
                        ? r(`selectiveInstall.diskAdds`, { size: i(c) })
                        : c < 0
                          ? r(`selectiveInstall.diskFrees`, { size: i(-c) })
                          : r(`selectiveInstall.diskNoChange`),
                  }),
                ],
              })
            : (0, X.jsxs)(X.Fragment, {
                children: [
                  l > 0 &&
                    (0, X.jsx)(d, {
                      variant: `body-sm`,
                      color: `secondary`,
                      as: `span`,
                      children: r(`selectiveInstall.downloadSize`, { size: i(l) }),
                    }),
                  (0, X.jsx)(d, {
                    variant: `body-sm`,
                    color: `secondary`,
                    as: `span`,
                    children: r(`selectiveInstall.requiredStorage`, { size: i(u) }),
                  }),
                ],
              }),
      }),
      (0, X.jsx)(gc, { text: n, visible: f }),
      m &&
        (0, X.jsx)(d, {
          variant: `body-sm`,
          color: `critical`,
          as: `p`,
          "data-testid": s.selectiveDownload.selectionError,
          children: Array.from(p.values()).join(` `),
        }),
    ],
  });
}
function gc({ text: e, visible: t, className: n }) {
  return !e || !t
    ? null
    : (0, X.jsx)(d, {
        variant: `body-sm`,
        color: `warning`,
        as: `p`,
        className: n,
        "data-testid": `selective-install-removal-warning`,
        children: e,
      });
}
var _c = new Set();
function vc({
  components: e,
  selectedIds: t,
  onToggle: n,
  forcedIds: r = _c,
  groupErrorMessages: i,
  flat: a = !1,
  locked: o = !1,
  pendingIds: c,
}) {
  let { t: l } = T(`games`),
    u = vt(),
    f = (e) => {
      let i = e.isRequired || r.has(e.uniqueId);
      return (0, X.jsxs)(
        `div`,
        {
          className: pc.componentRow,
          "data-testid": s.selectiveDownload.component(e.uniqueId),
          children: [
            (0, X.jsxs)(`div`, {
              className: pc.componentTitle,
              children: [
                (0, X.jsxs)(`div`, {
                  className: pc.componentTitleRow,
                  children: [
                    (0, X.jsx)(d, { variant: `body-md`, as: `span`, children: e.title }),
                    i &&
                      (0, X.jsx)(d, {
                        variant: `body-sm`,
                        color: `secondary`,
                        as: `span`,
                        children: l(`selectiveInstall.required`),
                      }),
                  ],
                }),
                e.description &&
                  (0, X.jsx)(d, {
                    variant: `body-sm`,
                    color: `secondary`,
                    as: `p`,
                    className: pc.componentDescription,
                    children: e.description,
                  }),
              ],
            }),
            e.installSize != null &&
              (0, X.jsx)(d, {
                variant: `body-sm`,
                color: `secondary`,
                as: `span`,
                className: pc.componentSize,
                children: u(e.installSize),
              }),
            (0, X.jsx)(`span`, {
              className: pc.spinnerSlot,
              "aria-hidden": !c?.has(e.uniqueId),
              children:
                c?.has(e.uniqueId) &&
                (0, X.jsx)(ae, {
                  className: pc.spinner,
                  width: 14,
                  height: 14,
                  "data-testid": s.selectiveDownload.spinner(e.uniqueId),
                  "aria-label": l(`selectiveInstall.modifyingAria`, { title: e.title }),
                }),
            }),
            (0, X.jsx)(C, {
              size: `sm`,
              checked: i || t.has(e.uniqueId),
              disabled: i || o,
              onChange: () => n(e.uniqueId),
              "aria-label": l(
                i ? `selectiveInstall.requiredAria` : `selectiveInstall.componentAria`,
                { title: e.title },
              ),
              "data-forced": !e.isRequired && r.has(e.uniqueId),
              "data-testid": s.selectiveDownload.checkbox(e.uniqueId),
            }),
          ],
        },
        e.uniqueId,
      );
    },
    p = (e) =>
      e.comp.logic?.isGroup
        ? (0, X.jsx)(
            Gs,
            {
              comp: e.comp,
              title: e.comp.title,
              row: Wi(e.comp) ? null : f(e.comp),
              error: i?.get(e.comp.uniqueId) ?? null,
              children: e.children.map(p),
            },
            e.comp.uniqueId,
          )
        : f(e.comp);
  return (0, X.jsx)(`div`, { className: pc.componentList, children: a ? e.map(f) : Hi(e).map(p) });
}
function yc(e) {
  return e == null ? null : A(e) && e.code === `NOT_FOUND` ? `notFound` : `failed`;
}
function bc(e) {
  let t = de({
    mutationKey: [`manageDialog`, `openInstallLocation`],
    mutationFn: () => I(`open_install_location`, { appId: e }),
    meta: { errorReported: !0 },
    onError: (e) => {
      i(`warn`, `Library.Manage.InstallFolderOpenFailed`, `Failed to open install location`, {
        ...k(e),
        context: { error: e },
      });
    },
  });
  return { open: () => t.mutate(), opening: t.isPending, result: yc(t.error), reset: t.reset };
}
export {
  Ni as $,
  zt as $t,
  bo as A,
  tr as At,
  za as B,
  Hn as Bt,
  Po as C,
  wr as Ct,
  jo as D,
  pr as Dt,
  ko as E,
  gr as Et,
  io as F,
  er as Ft,
  _a as G,
  In as Gt,
  ja as H,
  Rn as Ht,
  so as I,
  Zn as It,
  ia as J,
  cn as Jt,
  ca as K,
  mn as Kt,
  Pa as L,
  Bn as Lt,
  Ja as M,
  rr as Mt,
  qa as N,
  Qn as Nt,
  Ro as O,
  lr as Ot,
  fo as P,
  $n as Pt,
  Ai as Q,
  Vt as Qt,
  Va as R,
  Vn as Rt,
  Ho as S,
  _r as St,
  No as T,
  mr as Tt,
  Aa as U,
  wn as Ut,
  Wa as V,
  Ln as Vt,
  ma as W,
  _n as Wt,
  ea as X,
  Ut as Xt,
  aa as Y,
  J as Yt,
  Ti as Z,
  Ht as Zt,
  Cs as _,
  Rr as _t,
  gc as a,
  Gt as an,
  mi as at,
  qo as b,
  jr as bt,
  fc as c,
  Qt as cn,
  yi as ct,
  ks as d,
  Jt as dn,
  di as dt,
  tn as en,
  Ri as et,
  Es as f,
  Wt as fn,
  Gr as ft,
  us as g,
  zr as gt,
  Ss as h,
  Vr as ht,
  hc as i,
  Yt as in,
  hi as it,
  Ka as j,
  nr as jt,
  To as k,
  ar as kt,
  Us as l,
  Xt as ln,
  fi as lt,
  Ts as m,
  Wr as mt,
  bc as n,
  Zt as nn,
  Vi as nt,
  mc as o,
  Bt as on,
  pi as ot,
  cs as p,
  Jr as pt,
  la as q,
  dn as qt,
  vc as r,
  qt as rn,
  bi as rt,
  pc as s,
  en as sn,
  vi as st,
  yc as t,
  $t as tn,
  Li as tt,
  Bs as u,
  Kt as un,
  li as ut,
  ls as v,
  Fr as vt,
  Ao as w,
  Tr as wt,
  Vo as x,
  xr as xt,
  Yo as y,
  Lr as yt,
  Ga as z,
  zn as zt,
};
//# sourceMappingURL=useOpenInstallLocation.js.map
