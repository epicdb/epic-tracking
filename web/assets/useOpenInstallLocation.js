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
      "assets/dist-js-CG_FzqL8.js",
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
      "assets/useByteFormatters.js",
      "assets/useGameLaunch.js",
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
  l as S,
  p as C,
  u as w,
  y as ee,
} from "./eds.js";
import { Kt as te, Lt as ne, _t as re, g as ie, vt as T } from "./icons.js";
import { B as E, t as D } from "./EdsViewModeSelect.js";
import {
  $ as ae,
  A as oe,
  D as O,
  E as k,
  F as se,
  Ft as A,
  H as ce,
  I as le,
  It as j,
  J as ue,
  L as M,
  M as N,
  Mt as de,
  T as fe,
  W as P,
  d as pe,
  dt as me,
  et as he,
  g as ge,
  j as _e,
  k as ve,
  q as ye,
  v as be,
  x as xe,
  z as Se,
} from "./notificationStore.js";
import { O as Ce, T as we, i as F, j as Te, k as I, n as L } from "./ipc.js";
import {
  B as Ee,
  I as R,
  J as De,
  M as Oe,
  P as ke,
  R as Ae,
  V as je,
  dt as z,
  ft as B,
  gt as Me,
  ht as Ne,
  j as Pe,
  l as Fe,
  mt as Ie,
  nt as Le,
  p as Re,
  q as V,
  rt as ze,
  u as Be,
  ut as Ve,
  w as He,
  z as Ue,
} from "./useLaunchArgsPreview.js";
import { a as We, o as H, r as Ge, t as Ke } from "./productStateStore.js";
import { n as U } from "./bindings.js";
import { r as qe } from "./unwrapResult.js";
import { n as Je } from "./useEngines.js";
import { S as Ye, f as W, g as Xe, o as Ze, t as Qe, w as $e, y as et } from "./useBridge.js";
import {
  a as tt,
  c as nt,
  n as rt,
  o as it,
  r as at,
  s as ot,
  t as st,
  x as G,
} from "./downloadStore.js";
import { t as ct } from "./useFeatureFlag.js";
import { r as lt } from "./uiStore.js";
import { a as ut, c as dt, i as ft, n as pt, o as mt, s as ht } from "./useGameLaunch.js";
import { p as gt, t as _t } from "./useLibrary.js";
import { t as vt } from "./useByteFormatters.js";
import { t as yt } from "./nativeDialog.js";
import { i as bt, t as xt } from "./engineInstallRoot.js";
import { i as K, n as St } from "./useEnginePlugins.js";
var q = e(t(), 1);
async function Ct(e) {
  await e.unminimize(),
    await e.show(),
    await new Promise((e) => setTimeout(e, 0)),
    await e.setFocus();
}
async function wt(e) {
  if (!F()) return !1;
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
    await L(`open_shell_window`, { label: t, route: r, title: a, size: o, minSize: s });
  } catch (e) {
    return (
      i(`warn`, `App.DetachedWindow.CreateFailed`, `open_shell_window failed`, {
        ...j(e),
        context: { label: t, error: e },
      }),
      !1
    );
  }
  return !0;
}
async function Tt(e) {
  if (!F()) return !1;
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
  J = `downloads-window-completed-snapshot`,
  Lt = `downloads-window-recent-change`,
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
  if (!F()) return;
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
        ...j(e),
        context: { error: e },
      });
      try {
        await t.close();
      } catch (e) {
        i(`warn`, `Download.Window.CloseFailed`, `close fallback also failed`, {
          ...j(e),
          context: { error: e },
        });
      }
    }
}
async function Ut() {
  if (!F()) {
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
      ...j(e),
      context: { error: e },
    });
    try {
      await t.close();
    } catch (e) {
      i(`warn`, `Download.Window.CloseFailed`, `close fallback also failed`, {
        ...j(e),
        context: { error: e },
      });
    }
  }
}
async function Wt() {
  if (!F()) return;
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
  if (!F()) return null;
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
  if (!F()) return;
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
  if (!F()) return null;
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
  if (!F()) return;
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
  if (!F()) return null;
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
  if (!F()) return;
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
  if (!F()) return null;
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
  if (!F()) return;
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
  if (!F()) return null;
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
  if (!F()) return;
  let { emit: t } = await n(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.p);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await t(J, e);
}
async function tn(e) {
  if (!F()) return null;
  let { listen: t } = await n(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.p);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(J, (t) => {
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
  if (!F()) return;
  let { emit: t } = await n(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.p);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await t(Lt, { ...e, origin: nn });
}
function an(e) {
  return Array.isArray(e) ? e.filter((e) => typeof e == `string` && e !== ``) : null;
}
async function on(e) {
  if (!F()) return null;
  let { listen: t } = await n(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.p);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(Lt, (t) => {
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
var sn = a(() => ({ currentPlatform: `Windows` }));
function cn(e) {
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
async function ln() {
  try {
    let { platform: e } = await n(
        async () => {
          let { platform: e } = await import(`./dist-js-CG_FzqL8.js`).then((e) => e.t);
          return { platform: e };
        },
        __vite__mapDeps([7, 2, 4, 5]),
      ),
      t = await e();
    if (t === `linux`) {
      dn();
      return;
    }
    let r = cn(t);
    sn.setState({ currentPlatform: r }), un(r);
  } catch {}
}
function un(e) {
  I.getState().hasInitializedPlatformDefault ||
    I.setState({ platformFilters: [e], hasInitializedPlatformDefault: !0 });
}
function dn() {
  I.getState().hasInitializedPlatformDefault ||
    I.setState({ platformFilters: [], hasInitializedPlatformDefault: !0 });
}
var fn = { eaApp: `the EA app`, ubisoftConnect: `Ubisoft Connect` },
  pn = 500,
  mn = 0;
function hn() {
  return (0, q.useCallback)(() => {
    let e = performance.now();
    e - mn < pn || ((mn = e), L(`prefetch_exchange_code`).catch(() => {}));
  }, []);
}
var gn = new Set([`Update`, `Modify`, `Verify`]);
function _n(e) {
  let t = new Set();
  for (let n of [...e.queued, ...e.awaitingResume]) gn.has(n.kind) && t.add(n.appKey);
  return t;
}
function vn(e, t, n) {
  let r = tt(e, n);
  if (
    (r && r.status !== `uninstalling` && (r.bytesDownloaded > 0 || r.bytesInstalled > 0)) ||
    (r && Ye(r) !== null)
  )
    return !0;
  let i = (e) => e.appKey === n && gn.has(e.kind);
  return t.queued.some(i) || t.awaitingResume.some(i);
}
function yn(e, t) {
  let n = [];
  for (let r of e.values()) {
    if (r.status !== `paused`) continue;
    let e = N(r.appId);
    (r.bytesDownloaded > 0 || r.bytesInstalled > 0 || t.has(e)) && n.push(e);
  }
  return n;
}
function bn(e) {
  let t = [];
  for (let n of e.values()) n.status !== `uninstalling` && t.push(N(n.appId));
  return t;
}
var xn = new Set([`updating`, `verifying`, `repairing`]);
function Sn(e) {
  return xn.has(e);
}
function Cn(e) {
  return e && (Sn(e) || e === `queued`) ? e : `installing`;
}
var wn = new Set([
  ...xn,
  `canResumeInstall`,
  `repairingPaused`,
  `installing`,
  `queued`,
  `uninstalling`,
]);
function Tn(e) {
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
function En(e, t, n) {
  let r = new Set((e ?? []).map((e) => N(e.appId))),
    i = new Set(),
    a = new Map();
  for (let [e, n] of t)
    if (Sn(n) || n === `uninstalling`) a.set(e, n);
    else if (r.has(e)) continue;
    else (n === `canResumeInstall` || n === `repairingPaused`) && i.add(e);
  for (let e of n) !r.has(e) && !a.has(e) && i.add(e);
  return { installedOrResumable: new Set([...r, ...i, ...a.keys()]), resumable: i, busy: a };
}
function Dn(e, t, n) {
  if (!e) return t;
  let r = new Set(t.installedOrResumable),
    i = new Map(t.busy);
  for (let t of e.installedOrResumable) {
    let e = n.get(t);
    !r.has(t) && e && (r.add(t), i.set(t, e));
  }
  return { installedOrResumable: r, resumable: t.resumable, busy: i };
}
function On(e, t) {
  return new Map(e.map((e) => [e, Cn(t.get(e))]));
}
var kn = `
`,
  An = `	`;
function jn(e) {
  let t = [];
  for (let n of new Set([...e.states.keys(), ...e.optimisticOverrides.keys()])) {
    let r = Ge(e, n);
    r !== `unknown` && wn.has(r) && t.push(n + An + r);
  }
  return t.sort().join(kn);
}
var Mn = new Set([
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
function Nn(e) {
  let t = [];
  for (let n of new Set([...e.states.keys(), ...e.optimisticOverrides.keys()])) {
    let r = Ge(e, n);
    r !== `unknown` && Mn.has(r) && t.push(n);
  }
  return t.sort().join(kn);
}
function Pn(e) {
  let t = [];
  for (let n of new Set([...e.states.keys(), ...e.optimisticOverrides.keys()]))
    Ge(e, n) !== `canInstall` && t.push(n);
  return t.sort().join(kn);
}
function Fn(e) {
  let t = new Map();
  if (!e) return t;
  for (let n of e.split(kn)) {
    let [e, r] = n.split(An);
    e && r && t.set(e, r);
  }
  return t;
}
function In(e) {
  return e ? e.split(kn) : [];
}
function Ln() {
  let { data: e } = Ze(),
    t = H(jn),
    n = G((e) => yn(e.activeDownloads, _n(e.queueTopology)).join(kn)),
    r = G((e) => bn(e.activeDownloads).join(kn)),
    i = (0, q.useRef)(void 0);
  return (0, q.useMemo)(() => {
    if (!e) return;
    let a = Fn(t),
      o = Dn(i.current, En(e, a, In(n)), On(In(r), a));
    return (i.current = o), o;
  }, [e, t, n, r]);
}
function Rn(e, { isVerify: t = !1 } = {}) {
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
function zn(e, t) {
  return `downloads:${Rn(e, t)}`;
}
function Bn(e) {
  return Ie(e.namespaceId);
}
function Vn(e) {
  let t = e.split(`:`);
  if (t.length !== 3) return null;
  let [n, r, i] = t;
  return !n || !r || !i ? null : { namespaceId: n, itemId: r, appName: i };
}
function Hn(e) {
  let t = Vn(e);
  return !t || !Ie(t.namespaceId) ? null : t;
}
async function Un(e) {
  let [{ developPathForAppId: t }, r] = await Promise.all([
    n(
      () => import(`./developPdpPath.js`),
      __vite__mapDeps([
        8, 9, 2, 10, 11, 4, 5, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28,
        29, 30, 31, 32, 33, 34, 35, 36, 7, 37, 38, 39, 40, 41, 42, 1, 3, 6, 43, 44, 45, 46, 47, 48,
        49, 50, 51,
      ]),
    ),
    e.namespaceId === `ue` ? Wn() : void 0,
  ]);
  return t(e, r);
}
async function Wn() {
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
    return await Me.ensureQueryData({
      queryKey: e.all,
      queryFn: t,
      retry: !1,
      meta: { errorReported: !0 },
    });
  } catch (e) {
    i(`warn`, `Engines.EngineListUnavailable`, `engine list unavailable for a Develop route`, {
      ...j(e),
    });
    return;
  }
}
var Gn = `open`,
  Kn = `game`,
  qn = `acquired`,
  Jn = [`pin`, `downloads`, `toast`, `deeplink`];
function Yn(e) {
  return Jn.find((t) => t === e) ?? `deeplink`;
}
function Xn(e) {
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
function Zn(e) {
  return e.itemId
    ? e.appName
      ? `${e.namespaceId}:${e.itemId}:${e.appName}`
      : `${e.namespaceId}:${e.itemId}`
    : e.namespaceId;
}
function Qn(e) {
  let t = Xn(e.get(`open`) ?? e.get(`game`)),
    n = e.get(qn) === `1`;
  return !t && !n ? null : { target: t, acquisition: n, trigger: Yn(e.get(`src`)) };
}
var $n = [Gn, Kn, qn, `src`];
function er(e, t = {}) {
  let n = new URLSearchParams({ [Gn]: Zn(e) });
  return (
    t.acquisition && n.set(qn, `1`),
    t.trigger && t.trigger !== `deeplink` && n.set(`src`, t.trigger),
    `/library?${n.toString()}`
  );
}
function tr(e, t = {}) {
  let n = Xn(e);
  return n ? er(n, t) : `/library`;
}
async function nr() {
  if (F())
    try {
      await U.toastFocusLauncher();
    } catch (e) {
      i(`debug`, `Toast.MainWindowFocusFailed`, `Failed to focus main window`, {
        ...j(e),
        context: { error: e },
      });
    }
}
async function rr() {
  if (F()) {
    try {
      if (await U.socialFocusUndockedPanel()) return;
    } catch (e) {
      i(`debug`, `Toast.SocialPanelFocusFailed`, `social_focus_undocked_panel failed`, {
        ...j(e),
        context: { error: e },
      });
    }
    await nr();
  }
}
async function ir(e) {
  if (e.socialActionQuery) {
    try {
      await L(`social_notification_actioned`, { query: e.socialActionQuery });
    } catch (e) {
      i(`debug`, `Toast.SocialActionReportFailed`, `social_notification_actioned failed`, {
        ...j(e),
        context: { error: e },
      });
    }
    await rr();
  } else await nr();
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
function ar(e, t, n) {
  let r = t?.find((t) => N(t.appId) === e);
  if (!r) return null;
  let i = n[r.appId.itemId]?.mainGameItem?.id;
  if (!i) return null;
  let a = t?.find((e) => n[e.appId.itemId]?.id === i);
  return a ? N(a.appId) : null;
}
function or(e, t, n) {
  let r = t?.find((t) => N(t.appId) === e);
  return r && _e(n[r.appId.itemId]) ? e : (ar(e, t, n) ?? e);
}
var sr = (e, t) => (n) => {
  i(M(n) ? `warn` : `error`, e, `failed to ${t} download history`, {
    ...j(n),
    context: { error: A(n) },
  });
};
function cr(e, t) {
  let n = new Set(t.map((e) => e.key));
  return [...t, ...e.filter((e) => !n.has(e.key))];
}
var lr = { history: [], accountId: null },
  ur = a()(
    Te(
      (e, t) => ({
        ...lr,
        archive: (n) => {
          n.length !== 0 &&
            (e((e) => ({ history: cr(e.history, n) })),
            qe(U.archiveDownloadHistory(t().accountId, n)).catch(
              sr(`Download.HistoryArchiveFailed`, `archive`),
            ));
        },
        clearHistory: () => {
          e({ history: [] }),
            qe(U.clearDownloadHistory(t().accountId)).catch(
              sr(`Download.HistoryClearFailed`, `clear`),
            );
        },
        setAccountId: (t) => e({ accountId: t }),
        setHistory: (t) => e({ history: t }),
        mirrorArchived: (t) => {
          t.length !== 0 && e((e) => ({ history: cr(e.history, t) }));
        },
      }),
      { name: `download-history-store` },
    ),
  );
function dr(e) {
  return {
    key: e.key,
    completedAt: e.completedAt,
    titleCache: e.titleCache ?? void 0,
    imageUrlCache: e.imageUrlCache ?? null,
    source: e.source ?? void 0,
    listingUid: e.listingUid ?? void 0,
  };
}
var fr = 0;
async function pr(e) {
  let t = ++fr;
  ur.setState({ history: [], accountId: e });
  try {
    let n = await U.getDownloadHistory(e);
    if (t !== fr) return;
    ur.setState({ history: n.status === `ok` ? n.data.map(dr) : [], accountId: e });
  } catch {
    if (t !== fr) return;
    i(`debug`, `Download.HistoryLoadFailed`, `Failed to load download history`);
  }
}
function mr() {
  let e = se((e) => e.accountId);
  (0, q.useEffect)(() => {
    pr(e);
  }, [e]);
}
function hr(e) {
  rn(e).catch((t) => {
    i(`warn`, `Download.Window.ListEditBroadcastFailed`, `list edit broadcast failed`, {
      context: { kind: e.kind, error: A(t) },
    });
  });
}
function gr(e) {
  switch (e.kind) {
    case `archived`:
      ur.getState().mirrorArchived(e.entries),
        G.getState().removeCompletedKeys(e.entries.map((e) => e.key));
      return;
    case `removed`:
      G.getState().removeCompletedKeys(e.keys);
      return;
    case `history-cleared`:
      ur.getState().setHistory([]);
      return;
  }
}
function _r() {
  (0, q.useEffect)(() => {
    let e = !1,
      t = null;
    return (
      on(gr)
        .then((n) => {
          e ? n?.() : (t = n);
        })
        .catch((e) => {
          i(
            `error`,
            `Download.Window.ListEditMirrorFailed`,
            `failed to mirror the other window's list edits`,
            { context: { error: A(e) } },
          );
        }),
      () => {
        (e = !0), t?.();
      }
    );
  }, []);
}
function vr(e) {
  return e.startsWith(`ue:`);
}
var yr = {
  componentListUnavailable: `COMPONENT_LIST_UNAVAILABLE`,
  importedSelectionUnavailable: `IMPORTED_SELECTION_UNAVAILABLE`,
  driveCorrupt: `INSTALL_DRIVE_CORRUPT`,
  filesStayDamaged: `FILES_STAY_DAMAGED`,
  folderNotWritable: `INSTALL_FOLDER_NOT_WRITABLE`,
};
function br(e) {
  return Se({ code: e, message: `` }, c.getFixedT(null, `errors`));
}
function xr(e) {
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
function Sr(e, { title: t, isEngine: n, refusedBy: r }) {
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
      return br(yr[e]);
    case `componentListUnavailable`:
      return r ? c.t(`games:failure.componentListUnavailableAddon`, { addon: r }) : br(yr[e]);
    case `importedSelectionUnavailable`:
      return r ? c.t(`games:failure.importedSelectionUnavailableAddon`, { addon: r }) : br(yr[e]);
    case `notEntitled`:
      return c.t(`games:failure.notEntitled`);
    case `generic`:
      return c.t(`games:failure.generic`);
  }
}
function Cr(e, t) {
  let { title: n } = t;
  switch (e) {
    case `filesInUse`:
    case `driveNotResponding`:
      return {
        message: c.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: Sr(e, t) }),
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
        message: c.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: Sr(e, t) }),
        offersRetry: e === `launcherDataWriteFailed`,
      };
    case `driveCorrupt`:
    case `filesStayDamaged`:
    case `folderNotWritable`:
      return {
        message: c.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: Sr(e, t) }),
        offersRetry: !1,
        ...(e === `folderNotWritable` && { offersFolderDialog: !0 }),
      };
    case `componentListUnavailable`:
    case `importedSelectionUnavailable`:
      return {
        message: c.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: Sr(e, t) }),
        offersRetry: e === `componentListUnavailable`,
      };
    case `notEntitled`:
      return {
        message: c.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: Sr(e, t) }),
        offersRetry: !0,
      };
    case `generic`:
      return { message: c.t(`games:toasts.downloadFailed`, { title: n }), offersRetry: !1 };
  }
}
function wr(e, t, n) {
  let r = n
    ? `games:toasts.downloadFailedDataDriveFull`
    : `games:toasts.downloadFailedDataDriveFullAlone`;
  return c.t(r, { title: e, drive: t });
}
function Tr(e) {
  return P(), G((t) => (e && e in t.failed ? xr(t.failed[e].reason) : null));
}
function Er(e) {
  let t = G((t) => (e && e in t.failed ? t.failed[e].refusedBy : null));
  return B((e) => be(t, e.catalog));
}
var Dr = `unknown`,
  Or = `Windows|Win64|Win32|Mac|MacOS|Linux|Android|IOS`,
  kr = RegExp(`-(?:${Or})$`, `i`),
  Ar = RegExp(`^(?:${Or})$`, `i`),
  jr = /^\+\+[^+]+\+/;
function Mr(e) {
  if (!e) return null;
  let t = e.trim();
  if (!t || t.toLowerCase() === Dr) return null;
  let n = t.replace(jr, ``).replace(kr, ``);
  return !n || Ar.test(n) ? t : n;
}
var Nr = /^[0-9a-f]{32}$/i,
  Pr = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
  Fr = /^\+\+([^+]+)\+/;
function Ir(e) {
  return e ? Nr.test(e) || Pr.test(e) : !1;
}
function Lr(e) {
  return !!e?.title && !Ir(e.title);
}
function Rr(e, t) {
  if (!Ir(e.appName)) return null;
  let { libraryItems: n, catalog: r, installedGames: i, liveVersion: a } = t,
    o = N(e),
    s = r[e.itemId],
    c = s?.mainGameItem?.id,
    l = c ? r[c] : void 0,
    u = i?.find((e) => N(e.appId) === o),
    d = a || u?.pendingVersion || u?.version || null,
    f = Mr(d);
  if (Lr(s)) return { product: s.title, version: f, imageUrl: k(s) ?? k(l), ownTitle: !0 };
  let p = Lr(l)
      ? []
      : [
          ...new Set(
            n
              ?.filter((t) => t.appId.namespaceId === e.namespaceId && N(t.appId) !== o)
              .map((e) => r[e.appId.itemId])
              .filter((e) => Lr(e) && !e.mainGameItem),
          ),
        ],
    m = Lr(l) ? l : p.length === 1 ? p[0] : void 0,
    h = d?.match(Fr)?.[1] ?? null;
  return { product: m?.title ?? h, version: f, imageUrl: k(m), ownTitle: !1 };
}
function zr(e, t) {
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
function Br(e, t) {
  let { version: n, ownTitle: r } = e;
  return r && n ? t(`artifact.buildVersion`, { version: n }) : null;
}
function Vr(e, t, n) {
  let r = t.libraryItems?.find((t) => N(t.appId) === e)?.appId ?? Vn(e);
  if (!r) return null;
  let i = t.catalog[r.itemId]?.title;
  if (i && !Ir(i)) return i;
  let a = Ne(r.namespaceId);
  if (a) return a;
  let o = Rr(r, t);
  return o ? zr(o, n) : r.appName;
}
var Hr = a((e) => ({
    byApp: {},
    set: (t, n) => e((e) => (e.byApp[t] === n ? e : { byApp: { ...e.byApp, [t]: n } })),
  })),
  Ur = new Set();
function Wr(e, t) {
  let n = k(t ?? void 0);
  if (!n) return;
  let r = N(e);
  Ur.has(r) ||
    Hr.getState().byApp[r] ||
    (Ur.add(r),
    L(`prefetch_hero`, { hero: { url: n, md5: null } })
      .then((e) => {
        e?.localUrl && Hr.getState().set(r, e);
      })
      .catch(() => {})
      .finally(() => {
        Ur.delete(r);
      }));
}
function Gr(e, t) {
  let n = k(t ?? void 0);
  if (!n) return;
  let r = N(e);
  Ur.has(r) ||
    Hr.getState().byApp[r] ||
    (Ur.add(r),
    L(`get_hero`, { hero: { url: n, md5: null } })
      .then((e) => {
        e?.localUrl && Hr.getState().set(r, e);
      })
      .catch(() => {})
      .finally(() => {
        Ur.delete(r);
      }));
}
function Kr(e) {
  return e?.clientPresent && e.gameInstalled ? `play` : `install`;
}
function qr(e) {
  return e === `play` ? `launch` : `install`;
}
function Jr(e) {
  return e === `play`
    ? `partner:toasts.acquisitionStartedForPlay`
    : `partner:toasts.acquisitionStarted`;
}
function Yr() {
  let e = pe((e) => e.addToast),
    t = (0, q.useCallback)((e) => {
      U.cancelPartnerClientAcquisition(e)
        .then((e) => {
          e.status === `error` &&
            i(
              `warn`,
              `Library.Partner.AcquisitionCancelFailed`,
              `cancel_partner_client_acquisition failed`,
              { ...j(e.error), context: { error: e.error } },
            );
        })
        .catch((e) => {
          i(
            `warn`,
            `Library.Partner.AcquisitionCancelFailed`,
            `cancel_partner_client_acquisition threw`,
            { ...j(e), context: { error: e } },
          );
        });
    }, []),
    n = (0, q.useCallback)(
      (t, n) => {
        let r = N(t.appId),
          a = R(r);
        if ((V.getState().endAwaiting(r), a)) {
          let r = fn[a.provider],
            i = B.getState().catalog[t.appId.itemId];
          e(c.t(`partner:toasts.waitEnded`, { client: r, title: n }), `info`, 6e3, {
            gameName: n,
            imageUrl: O(i) ?? void 0,
          });
        }
        L(`end_partner_install_wait`, { appId: t.appId })
          .then((e) => {
            e && V.getState().upsertTitle(r, e);
          })
          .catch((e) => {
            i(`warn`, `Library.Partner.PostWaitReadFailed`, `end_partner_install_wait failed`, {
              ...j(e),
              context: { error: e },
            });
          });
      },
      [e],
    );
  return {
    requestPartnerAction: (0, q.useCallback)(
      (n, r, i) => {
        let a = N(n.appId),
          o = R(a);
        if (!o) return !1;
        let s = fn[o.provider],
          l = B.getState().catalog[n.appId.itemId],
          u = O(l) ?? void 0;
        if (!o.platformSupported || o.stateUndeterminable) return !0;
        if (o.accountLinkRequired) return Xr(o.provider, { addToast: e, client: s }), !0;
        if (o.redemptionRequired)
          return (
            ei({ addToast: e, appId: n.appId, appIdKey: a, client: s, title: r, imageUrl: u }), !0
          );
        if (!V.getState().beginRequest(a)) return !0;
        let d = {
          addToast: e,
          client: s,
          title: r,
          imageUrl: u,
          appId: n.appId,
          appIdKey: a,
          intent: i,
          onAcquire: () => {
            L(`begin_partner_client_acquisition`, { appId: n.appId, action: qr(i) }).catch((e) => {
              si(e, { ...d, phase: `acquisition` });
            });
          },
        };
        return (
          (async () => {
            try {
              if (!o.clientPresent) {
                try {
                  await L(`begin_partner_client_acquisition`, { appId: n.appId, action: qr(i) });
                } catch (e) {
                  si(e, { ...d, phase: `acquisition` });
                  return;
                }
                e(c.t(Jr(i), { client: s, title: r }), `info`, 12e3, {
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
                    await L(`launch_game`, { appId: n.appId, extraLaunchOptionId: null }))
                  : (e(c.t(`partner:toasts.installStarted`, { client: s, title: r }), `info`, 6e3, {
                      gameName: r,
                      imageUrl: u,
                    }),
                    await L(`install_game`, { appId: n.appId, installPath: null }));
            } catch (e) {
              si(e, { ...d, phase: `handoff` });
            } finally {
              V.getState().endRequest(a);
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
async function Xr(e, t) {
  let n = await U.openPartnerAccountLink(e, {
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
      { ...j(n.error), provider: e, context: { error: A(n.error) } },
    ),
    t.addToast(c.t(`partner:toasts.accountLinkOpenFailed`, { client: t.client }), `error`));
}
function Zr(e, t) {
  (!t.accountLinkRequired || t.accountLinkUndetermined) &&
    V.getState().upsertTitle(e, { ...t, accountLinkRequired: !0, accountLinkUndetermined: !1 });
}
async function Qr(e) {
  let { addToast: t, appIdKey: n, title: r, imageUrl: i } = e,
    a = R(n);
  (a ||= (await Qe(), R(n))), a && Zr(n, a);
  let o = a?.provider ?? null;
  t(
    o
      ? c.t(`partner:toasts.accountNotLinked`, { client: fn[o] })
      : c.t(`partner:toasts.accountNotLinkedUnknownClient`),
    `error`,
    15e3,
    {
      gameName: r,
      imageUrl: i,
      actionLabel: c.t(`partner:actions.linkAccount`),
      actionHandler: () => {
        $r(R(n)?.provider ?? o, t);
      },
    },
  );
}
async function $r(e, t) {
  e
    ? await Xr(e, { addToast: t, client: fn[e] })
    : t(c.t(`partner:toasts.accountLinkUnresolved`), `error`, 1e4);
}
async function ei(e) {
  let { addToast: t, appId: n, appIdKey: r, client: a, title: o, imageUrl: s } = e;
  if (!V.getState().beginRequest(r)) return;
  let l = { gameName: o, imageUrl: s };
  try {
    let e = await U.redeemPartnerCodes(n);
    e.status === `error`
      ? ii(e.error, { addToast: t, client: a, title: o, toastOptions: l })
      : ti(e.data, { addToast: t, client: a, title: o, toastOptions: l });
  } catch (e) {
    i(`warn`, `Library.Partner.RedemptionFailed`, `redeem_partner_codes threw`, {
      ...j(e),
      context: { error: A(e) },
    }),
      t(c.t(`partner:toasts.redeemFailedGeneric`, { client: a }), `error`, 1e4, l);
  } finally {
    await Qe(), V.getState().endRequest(r);
  }
}
function ti(e, { addToast: t, client: n, toastOptions: r }) {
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
      let i = ri(e.failedItems);
      t(c.t(`partner:toasts.redeemPartial`, { client: n, items: i }), `error`, 12e3, r);
      return;
    }
    default:
      e.outcome, t(c.t(`partner:toasts.redeemFailedGeneric`, { client: n }), `error`, 1e4, r);
  }
}
function ni(e) {
  let t = e.appId.split(`:`)[1];
  return (
    (t ? B.getState().catalog[t]?.title : void 0) ||
    e.title ||
    c.t(`partner:toasts.redeemUnnamedItem`)
  );
}
function ri(e) {
  let t = [...new Set(e.map(ni))];
  return new Intl.ListFormat(c.language, { type: `conjunction` }).format(t);
}
function ii(e, { addToast: t, client: n, title: r, toastOptions: a }) {
  let o = M(e) ? e.code : null;
  o === `AUTH_ERROR`
    ? t(c.t(`partner:toasts.signInRequired`, { client: n, title: r }), `error`, 1e4, a)
    : (o !== `PARTNER_REDEMPTION_FAILED` &&
        i(
          `warn`,
          `Library.Partner.RedemptionFailed`,
          `redeem_partner_codes returned an unexpected error`,
          { ...j(e), context: { error: A(e) } },
        ),
      t(c.t(`partner:toasts.redeemFailedGeneric`, { client: n }), `error`, 1e4, a));
}
function ai(e, t) {
  (!t.redemptionRequired || t.accountLinkRequired || t.accountLinkUndetermined) &&
    V.getState().upsertTitle(e, {
      ...t,
      redemptionRequired: !0,
      accountLinkRequired: !1,
      accountLinkUndetermined: !1,
    });
}
async function oi(e) {
  let { addToast: t, appId: n, appIdKey: r, title: i, imageUrl: a } = e,
    o = R(r);
  (o ||= (await Qe(), R(r))), o && ai(r, o);
  let s = (e) => fn[e?.provider ?? `ubisoftConnect`];
  t(c.t(`partner:toasts.redemptionRequired`, { client: s(o) }), `error`, 15e3, {
    gameName: i,
    imageUrl: a,
    actionLabel: c.t(`partner:actions.redeem`),
    actionHandler: () => {
      ei({ addToast: t, appId: n, appIdKey: r, client: s(R(r) ?? o), title: i, imageUrl: a });
    },
  });
}
function si(e, t) {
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
    f = M(e) ? e.code : null,
    p = { gameName: i, imageUrl: a };
  switch (f) {
    case `PARTNER_CLIENT_MISSING`:
      n(c.t(Jr(u), { client: r, title: i }), `info`, 12e3, {
        ...p,
        actionLabel: c.t(`partner:actions.getClient`, { client: r }),
        actionHandler: o,
      });
      return;
    case `PARTNER_ACCOUNT_NOT_LINKED`:
      Qr({ addToast: n, appIdKey: l, title: i, imageUrl: a });
      return;
    case `PARTNER_REDEMPTION_REQUIRED`:
      oi({ addToast: n, appId: s, appIdKey: l, title: i, imageUrl: a });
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
var ci = new Map(),
  li = 3e5;
function ui(e) {
  let t = N(e),
    { setUpdating: n, clearUpdating: r } = ge.getState();
  n(t);
  let i = ci.get(t);
  i && clearTimeout(i),
    ci.set(
      t,
      setTimeout(() => {
        r(t), ci.delete(t);
      }, li),
    );
}
function di(e) {
  ge.getState().clearUpdating(e);
  let t = ci.get(e);
  t && clearTimeout(t), ci.delete(e);
}
function fi() {
  let e = pe((e) => e.addToast),
    t = ge((e) => e.updatingGames),
    n = (0, q.useCallback)(
      async (t, r) => {
        let i = N(t),
          { setUpdating: a, clearUpdating: s } = ge.getState();
        if (ge.getState().updatingGames.has(i)) return;
        a(i), H.getState().setOptimistic(i, `updating`);
        let l = ci.get(i);
        l && clearTimeout(l),
          ci.set(
            i,
            setTimeout(() => {
              s(i), ci.delete(i);
            }, li),
          );
        try {
          let e = await L(`update_game`, { appId: t });
          o(`User.GameUpdateStarted`, { ...xe(t), operation_id: e ?? null }), e ?? di(i);
        } catch (a) {
          s(i), H.getState().clearOptimistic(i);
          let o = ci.get(i);
          if (
            (o && clearTimeout(o),
            ci.delete(i),
            ht(a, { appId: t, action: `update`, continue: () => n(t, r) }))
          )
            return;
          let l = M(a)
              ? Se(a, c.getFixedT(null, `errors`))
              : a instanceof Error
                ? a.message
                : c.t(`games:toasts.unknownError`),
            u = O(B.getState().catalog[t.itemId]) ?? void 0;
          e(c.t(`games:toasts.updateFailed`, { title: r, message: l }), `error`, 1e4, {
            gameName: r,
            imageUrl: u,
            userInitiated: !0,
          });
        }
      },
      [e],
    );
  return { updateGame: n, isUpdating: (0, q.useCallback)((e) => t.has(N(e)), [t]) };
}
var pi = a((e) => ({ appId: null, open: (t) => e({ appId: t }), close: () => e({ appId: null }) })),
  mi = `fortnite-linux-unavailable`,
  hi = `https://www.epicgames.com/help/fortnite-battle-royale-c-34254770/gameplay-c-33726977/can-i-play-fortnite-on-linux-a22610900`,
  gi = `https://www.easy.ac/support/articles#linux-setup`,
  _i = `fn`;
function vi(e, t, n, r) {
  return t === `Linux` && e.namespaceId === _i && (n || r.has(N(e)));
}
function yi() {
  let e = P(),
    t = ct(mi, !0),
    n = gt();
  return (0, q.useCallback)((r) => vi(r, e, t, n), [e, t, n]);
}
function bi() {
  let e = P(),
    t = ct(mi, !0),
    n = gt(),
    r = mt((e) => e.readiness);
  return (0, q.useCallback)(
    (a, { onContinue: o, final: s = !1 } = {}) => {
      if (vi(a, e, t, n))
        return (
          i(
            `debug`,
            `Compat.FortniteLinuxInstallIntercepted`,
            `Install of a Fortnite-family item on Linux intercepted; showing the not-available notice`,
            { app_id: N(a) },
          ),
          pi.getState().open(a),
          !0
        );
      if (e === `Linux` && !t && a.namespaceId === _i) {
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
function xi(e, t) {
  return e && !Ie(t.namespaceId);
}
async function Si(e, t) {
  try {
    await L(`create_desktop_shortcut`, { appId: e, title: t });
  } catch (t) {
    i(`warn`, `Install.ShortcutCreateFailed`, `create_desktop_shortcut failed`, {
      ...j(t),
      app_id: N(e),
      context: { error: A(t) },
    });
  }
}
function Ci(e) {
  let {
    appId: t,
    installPath: n,
    selectedTags: r,
    secondaryActions: i,
    operationId: a,
    surface: o,
  } = e;
  return L(`install_game`, {
    appId: t,
    installPath: n,
    ...(r ? { selectedTags: r } : {}),
    ...(i && i.length > 0 ? { secondaryActions: i.map((e) => ({ appId: e, tags: null })) } : {}),
    ...(a ? { operationId: a } : {}),
    ...(o ? { surface: o } : {}),
  });
}
var wi = (e) => e,
  Ti = (e) => e;
function Ei(e, t, n) {
  let r = new Set(t),
    i = n?.baseDownloadSize ?? 0,
    a = n?.baseInstallSize ?? 0;
  for (let t of e)
    r.has(t.uniqueId) &&
      (t.downloadSize != null && (i += t.downloadSize),
      t.installSize != null && (a += t.installSize));
  return { downloadSize: i, installSize: a };
}
function Di(e) {
  return e.requires ?? [];
}
function Oi(e, t) {
  return e.filter((e) => Di(e).includes(t));
}
function ki(e, t, n) {
  let r = [...n];
  for (; r.length > 0; ) {
    let n = r.pop();
    if (t.has(n)) continue;
    let i = e.get(n);
    i && (t.add(n), r.push(...Di(i)));
  }
}
function Ai(e, t) {
  let n = new Map(e.map((e) => [e.uniqueId, e])),
    r = new Set();
  return ki(n, r, t), r;
}
function ji(e) {
  let t = e.filter((e) => e.isRequired || e.isDefaultSelected).map((e) => e.uniqueId);
  return Array.from(Ai(e, t), wi);
}
function Mi(e, t) {
  let n = new Set(e),
    r = [];
  for (let e of t)
    if (n.has(e.uniqueId))
      for (let t of e.tags) {
        let e = Ti(t);
        r.includes(e) || r.push(e);
      }
  return r;
}
var Ni = ``;
function Pi(e, t) {
  if (!t || t.length === 0) return null;
  let n = new Set(t.filter((e) => e !== Ni)),
    r = Fi(e),
    i = new Set();
  for (let t of e) {
    let e = t.tags.filter((e) => e !== Ni && !r.has(e)),
      a = e.length > 0 ? e : t.tags;
    (t.isRequired || a.some((e) => n.has(e))) && i.add(t.uniqueId);
  }
  return i;
}
function Fi(e) {
  let t = new Map();
  for (let n of e) for (let e of new Set(n.tags)) e !== Ni && t.set(e, (t.get(e) ?? 0) + 1);
  return new Set([...t].filter(([, e]) => e > 1).map(([e]) => e));
}
function Ii(e, t) {
  return Ai(e, t ?? e.filter((e) => e.isRequired).map((e) => e.uniqueId));
}
function Li(e, t, n) {
  let r = new Set(t),
    i = new Map(e.map((e) => [e.uniqueId, e]));
  if (r.has(n)) {
    let t = [n];
    for (; t.length > 0; ) {
      let n = t.pop();
      if (r.delete(n)) for (let i of Oi(e, n)) r.has(i.uniqueId) && t.push(i.uniqueId);
    }
    return r;
  }
  return ki(i, r, [n]), r;
}
function Ri(e) {
  return e.some(
    (e) =>
      e.logic?.requiredRule != null ||
      e.logic?.invisibleSelectedExpression != null ||
      e.logic?.defaultSelectedExpression != null ||
      (e.invisible && (e.logic?.contentErrors.length ?? 0) > 0),
  );
}
function zi(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return Array.isArray(t.selected) && Array.isArray(t.locked) && Array.isArray(t.tags);
}
function Bi(e) {
  return e.tags.map(Ti);
}
function Vi(e, t) {
  if (!t?.hasRules) return e;
  let n = new Map(t.rowSizes.map((e) => [e.componentId, e]));
  return e.map((e) => {
    if (e.invisible) return { ...e, installSize: null, downloadSize: null };
    let t = n.get(e.uniqueId);
    return t ? { ...e, installSize: t.installSize, downloadSize: t.downloadSize } : e;
  });
}
function Hi(e) {
  return !e?.hasRules || e.installSize == null || e.downloadSize == null
    ? null
    : { downloadSize: e.downloadSize, installSize: e.installSize };
}
function Ui(e) {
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
function Wi(e, t) {
  let n = new Set(t);
  return e
    .filter((e) => e.logic?.isGroup && e.isRequired)
    .filter((t) => !e.some((e) => e.logic?.parentId === t.uniqueId && n.has(e.uniqueId)))
    .map((e) => e.uniqueId);
}
function Gi(e) {
  return e.logic?.isGroup === !0 && e.tags.every((e) => e === Ni);
}
function Ki(e, t, n, r) {
  return n?.hasRules && !r ? Bi(n) : Mi(Array.from(e), t);
}
function qi(e, t) {
  return e !== null && t > 0 && e < t;
}
async function Ji(e) {
  try {
    let t = await L(`get_disk_free_space`, { path: e });
    return typeof t == `number` && Number.isFinite(t) ? t : null;
  } catch {
    return null;
  }
}
async function Yi(e) {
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
    let { installSize: e } = Ei(n, r, i);
    return e > 0 ? e : null;
  }
  try {
    let e = await a.fetchQuery({
      queryKey: Be.game(t, null),
      queryFn: () =>
        L(`get_manifest_info`, { appId: t, selectedTags: null, purpose: `quick_install` }),
      staleTime: Fe,
    });
    return e.installSize > 0 ? e.installSize : null;
  } catch {
    return null;
  }
}
var Xi = new Set([`queued`, `updating`]);
function Zi(e) {
  return !e || _e(e) ? !1 : (e.categories ?? []).some((e) => e.path === `applications`);
}
function Qi(e, t) {
  return (n) => {
    let r = t[n.itemId];
    return (
      n.namespaceId === e.namespaceId &&
      n.itemId !== e.itemId &&
      r?.mainGameItem?.id === e.itemId &&
      Zi(r)
    );
  };
}
function $i(e) {
  return e !== void 0 && Xi.has(e);
}
function ea(e) {
  let t = G.getState();
  return !$i(H.getState().states.get(N(e))) || ot(t, e)
    ? null
    : st(t.queueTopology, Qi(e, B.getState().catalog));
}
function ta(e, t, n, r) {
  if ($i(t)) return at(n, Qi(e, r));
}
var na = new Map();
function ra(e, t) {
  let n = na.get(e);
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
  return na.set(e, r), r;
}
async function ia(e, t) {
  let n = ra(e, performance.now());
  if (n)
    try {
      await t();
    } finally {
      n.inFlightSince = null;
    }
}
var aa = { byApp: (e) => [`gameSettings`, e] };
function oa(e) {
  return he({
    queryKey: aa.byApp(e ? N(e) : ``),
    queryFn: e
      ? async () => {
          let t = await U.getGameSettings(e);
          return t.status === `error`
            ? (i(`warn`, `Library.GameSettingsReadFailed`, `read failed; treating as unset`, {
                ...j(t.error),
                context: { err: A(t.error) },
              }),
              null)
            : (t.data ?? null);
        }
      : de,
    staleTime: 3e5,
  });
}
function sa(e) {
  return Ie(e.appId.namespaceId);
}
async function ca(e, t, n) {
  try {
    let n = await U.setGameSettings(e, {
      autoUpdate: t.autoUpdate,
      priorityDownload: !1,
      additionalCommandsEnabled: !1,
      additionalCommands: ``,
    });
    if (n.status === `error`) throw n.error;
  } catch (e) {
    i(`debug`, `Install.GameSettingsSaveFailed`, `Failed to persist per-game settings`, {
      ...j(e),
      context: { error: e },
    });
    return;
  }
  await n.invalidateQueries({ queryKey: aa.byApp(N(e)) });
}
var la = Symbol(`malformed reply`);
function ua(e, t, n) {
  let r = n === la;
  i(`warn`, `Install.SelectionResolveFailed`, e, {
    ...(r ? {} : j(n)),
    app_id: t,
    context: { error: r ? `malformed reply` : A(n) },
  });
}
var da = `resolve_sd_selection failed for quick install`;
async function fa(e, t) {
  let n;
  try {
    n = await t.fetchQuery({
      queryKey: Re.game(e.appId),
      queryFn: () => L(`get_selective_download_info`, { appId: e.appId, purpose: `quick_install` }),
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
  let a = await pa(e);
  if (a)
    return {
      components: r,
      selectedIds: Array.from(Ai(r, a.selected)),
      selectedTags: Bi(a),
      hasSelectiveDownload: i,
      sdInfo: n,
      resolvedSizes: Hi(a),
      groupErrors: [...a.groupErrors],
    };
  let o = ji(r);
  return {
    components: r,
    selectedIds: o,
    selectedTags: Mi(o, r),
    hasSelectiveDownload: i,
    sdInfo: n,
    resolvedSizes: null,
    groupErrors: Wi(r, o),
  };
}
async function pa(e) {
  try {
    let t = await U.resolveSdSelection(e.appId, null);
    if (t.status === `ok` && zi(t.data)) return t.data;
    ua(da, N(e.appId), t.status === `error` ? t.error : la);
  } catch (t) {
    ua(da, N(e.appId), t);
  }
  return null;
}
function ma(e, t, n, r) {
  if (t?.mainGameItem?.id !== n) return !1;
  if (!oe(t)) return !0;
  let i = r.get(N(e.appId));
  return i !== void 0 && i !== `canInstall`;
}
function ha(e, t, n) {
  let r = new Map();
  for (let i of e) {
    let e = t[i.appId.itemId],
      a = e?.mainGameItem?.id;
    if (!a || !ma(i, e, a, n)) continue;
    let o = r.get(a);
    o ? o.push(i) : r.set(a, [i]);
  }
  return r;
}
function ga(e, t, n, r) {
  let i = n[e.appId.itemId]?.id;
  return i ? t.filter((e) => ma(e, n[e.appId.itemId], i, r)) : [];
}
function _a(e, t, n) {
  let r = n[e.appId.itemId]?.mainGameItem?.id;
  return r ? (t.find((e) => n[e.appId.itemId]?.id === r) ?? null) : null;
}
function va(e, t) {
  let n = new Map();
  if (!e || !t) return n;
  for (let r of e) {
    let e = N(r.appId),
      i = t.get(e);
    i != null && i > 0 && n.set(e, i);
  }
  return n;
}
function ya(e, t, n, r, i) {
  if (!_e(n[e.appId.itemId])) return !1;
  let a = _a(e, t, n);
  if (!a) return !1;
  let o = N(a.appId);
  return !r.has(o) && i(o) === `canInstall`;
}
function ba(e) {
  return (
    e.getQueryData(He) !== void 0 &&
    e.getQueryData(ze.installed) !== void 0 &&
    H.getState().hydrated
  );
}
function xa(e, t) {
  let n = t.getQueryData(He)?.library.items,
    r = t.getQueryData(ze.installed);
  if (!n || !r || !H.getState().hydrated) return !1;
  let i = new Set(r.map((e) => N(e.appId)));
  return ya(e, n, B.getState().catalog, i, Ke);
}
function Sa(e, t) {
  return M(e) && e.code === `PROCESS_RUNNING_FROM_FOLDER` && e.processName
    ? c.t(`games:toasts.uninstallProgramRunning`, { title: t, process: e.processName })
    : M(e) && e.code === `FILES_IN_USE`
      ? c.t(`games:toasts.uninstallFilesInUse`, { title: t })
      : c.t(`games:toasts.uninstallFailed`, {
          title: t,
          message: Se(e, c.getFixedT(null, `errors`)),
        });
}
async function Ca(e, t) {
  let n = await U.getDlcManifestSizes(e, t);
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
var wa = new Map(),
  Ta = 3e4;
function Ea(e) {
  let t = wa.get(e);
  t && (t.replaced = !0);
  let n = { startedAt: performance.now(), replaced: !1 };
  return (
    wa.set(e, n),
    {
      isCurrent: () => !n.replaced,
      release: () => {
        wa.get(e) === n && wa.delete(e);
      },
    }
  );
}
function Da(e) {
  let t = wa.get(e);
  if (t) {
    let n = Math.round(performance.now() - t.startedAt);
    if (n < Ta)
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
  return Ea(e);
}
function Oa(e) {
  return Ea(e);
}
function ka(e, t, n) {
  if (n) return n;
  let r = ot(G.getState(), t) ?? ea(t);
  return r || i(`debug`, e, `No operation holds the app; nothing to act on`, { app_id: N(t) }), r;
}
function Aa({ addToast: e, appId: t, title: n, kept: r }) {
  let a = O(B.getState().catalog[t.itemId]) ?? void 0;
  e(c.t(`games:toasts.uninstallKeptFiles`, { title: n, count: r.fileCount }), `info`, 1e4, {
    gameName: n,
    imageUrl: a,
    actionLabel: c.t(`games:toasts.uninstallKeptFilesAction`),
    actionHandler: () => {
      L(`open_ue_engine_dir`, { path: r.folder }).catch((e) => {
        i(`warn`, `Engines.FolderOpenFailed`, `open_ue_engine_dir failed`, j(e));
      });
    },
    userInitiated: !0,
  });
}
function ja() {
  let e = me(),
    t = pe((e) => e.addToast),
    n = G((e) => e.removeActiveDownload),
    r = G((e) => e.removeFromCompleted),
    a = bi(),
    s = (0, q.useCallback)(
      async (e, l, u, d) => {
        let f = B.getState().catalog[e.appId.itemId],
          p = fe(e, f),
          m = O(f) ?? void 0;
        Wr(e.appId, f);
        let h = N(e.appId);
        if (R(h))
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
        H.getState().setOptimistic(h, `queued`), r(e.appId), hr({ kind: `removed`, keys: [h] });
        try {
          let t = await Ci({
            appId: e.appId,
            installPath: l || null,
            selectedTags: u,
            secondaryActions: d?.secondaryActions,
            operationId: d?.operationId,
            surface: d?.surface,
          });
          return (
            o(`User.GameInstallStarted`, {
              ...xe(e.appId),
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
            (H.getState().clearOptimistic(h),
            n(e.appId),
            M(r) && r.code === `FORTNITE_LINUX_UNAVAILABLE`)
          )
            return !1;
          if (M(r) && r.code === `PARTNER_ACCOUNT_NOT_LINKED`)
            return Qr({ addToast: t, appIdKey: h, title: p, imageUrl: m }), !1;
          if (M(r) && r.code === `PARTNER_REDEMPTION_REQUIRED`)
            return oi({ addToast: t, appId: e.appId, appIdKey: h, title: p, imageUrl: m }), !1;
          if (M(r) && r.code === `PARTNER_INSTALLER_ELEVATION_DECLINED`)
            return (
              t(c.t(`partner:toasts.elevationDeclinedUnknownClient`), `info`, 1e4, {
                gameName: p,
                imageUrl: m,
                userInitiated: !0,
              }),
              !1
            );
          if (M(r) && r.code === `ALREADY_INSTALLING`)
            return (
              t(c.t(`games:toasts.alreadyInstalling`, { title: p }), `error`, 1e4, {
                gameName: p,
                imageUrl: m,
                targetRoute: `/downloads`,
                userInitiated: !0,
              }),
              !1
            );
          if (M(r) && r.code === `INSTALL_LOCATION_OCCUPIED`)
            return (
              t(c.t(`games:toasts.installLocationOccupied`, { title: p }), `error`, 1e4, {
                gameName: p,
                imageUrl: m,
                userInitiated: !0,
              }),
              !1
            );
          if (M(r) && r.code === `INSTALL_LOCATION_UNAVAILABLE`)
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
          let i = M(r) ? r.message : String(r),
            a;
          a =
            M(r) && r.code === `INSTALL_FOLDER_NOT_WRITABLE`
              ? c.t(`games:toasts.installLocationNotWritable`, { title: p })
              : /install location is unavailable/i.test(i)
                ? c.t(`games:toasts.installLocationUnavailable`, { title: p })
                : c.t(`games:toasts.installFailed`, {
                    title: p,
                    message: r instanceof Error ? r.message : Se(r, c.getFixedT(null, `errors`)),
                  });
          let o =
            M(r) &&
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
              ...le(r),
            }),
            !1
          );
        }
      },
      [n, r, t, a],
    ),
    l = (0, q.useCallback)(
      async (n, r, o) => {
        if (a(n.appId)) return { status: `failed` };
        let l = B.getState().catalog[n.appId.itemId],
          u = fe(n, l);
        if (_e(l) && (!ba(e) || xa(n, e)))
          return { status: `needsDialog`, reason: `launchableAddon` };
        let d;
        try {
          d = await L(`get_settings`);
        } catch (e) {
          return (
            t(
              c.t(`games:toasts.installFailed`, {
                title: u,
                message: Se(e, c.getFixedT(null, `errors`)),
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
          Ie(n.appId.namespaceId) ? await Je(e) : [],
          ye.getState().installDirDefaults,
        );
        if (Ie(n.appId.namespaceId)) {
          let e = await L(`check_install_location_writable`, { path: f }).catch(
            (e) => (
              i(
                `warn`,
                `Install.LocationCheckFailed`,
                `writability check failed; installing anyway`,
                { ...j(e), app_id: N(n.appId), context: { error: e } },
              ),
              null
            ),
          );
          if (e === `notWritable` || e === `unavailable`)
            return { status: `needsDialog`, reason: `locationNotWritable` };
        }
        let p = await fa(n, e);
        if (!p) return { status: `needsDialog`, reason: `componentsUnavailable` };
        if (p.groupErrors.length > 0)
          return { status: `needsDialog`, reason: `requiredGroupEmpty` };
        let m = await Yi({
          appId: n.appId,
          components: p.components,
          selectedIds: p.selectedIds,
          sdInfo: p.sdInfo,
          resolvedInstallSize: p.resolvedSizes?.installSize,
          queryClient: e,
        });
        if (m === null) return { status: `needsDialog`, reason: `sizeUnavailable` };
        let h = r?.withAddons ?? [],
          g = h.length > 0 ? await Ca(n.appId, h) : 0;
        if (g === null) return { status: `needsDialog`, reason: `sizeUnavailable` };
        if (qi(await Ji(f), m + g)) return { status: `needsDialog`, reason: `insufficientSpace` };
        if (!o.isCurrent()) return { status: `alreadyRunning` };
        if (h.length > 0) {
          let e = await U.setAppConfiguration(
            n.appId,
            h.map((e) => ({ appId: e, shouldBeInstalled: !0 })),
            !1,
          );
          e.status === `error` &&
            i(
              `warn`,
              `Install.AddonSelectionSaveFailed`,
              `Failed to save add-ons for quick install`,
              { ...j(e.error), context: { error: e.error } },
            );
        }
        if (!o.isCurrent()) return { status: `alreadyRunning` };
        sa(n) && (await ca(n.appId, { autoUpdate: !1 }, e));
        let _ =
          lt.getState().desktopShortcutOnInstall &&
          xi(ye.getState().supportsDesktopShortcut, n.appId);
        if (!o.isCurrent()) return { status: `alreadyRunning` };
        let v = s(n, f, p.selectedTags, {
          createShortcut: _,
          hasSelectiveDownload: p.hasSelectiveDownload,
          secondaryActions: h,
          surface: r?.surface,
        });
        o.release();
        let y = await v;
        return y && _ && (await Si(n.appId, u)), y ? { status: `started` } : { status: `failed` };
      },
      [e, s, t, a],
    ),
    u = (0, q.useCallback)(
      async (e, t) => {
        let n = Da(N(e.appId));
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
    d = (0, q.useCallback)(
      async (t, n) => {
        let r = ka(`Download.PauseFailed`, t, n);
        if (!r) return;
        let a = N(t);
        H.getState().setOptimistic(a, `paused`), o(`User.DownloadPauseRequested`, xe(t));
        try {
          await L(`pause_download`, { operationId: r });
        } catch (t) {
          H.getState().clearOptimistic(a),
            i(`debug`, `Download.PauseFailed`, `Pause failed`, { ...j(t), context: { error: t } }),
            setTimeout(() => {
              e.invalidateQueries({ queryKey: ze.installed });
            }, 2e3);
        }
      },
      [e],
    ),
    f = (0, q.useCallback)(
      async (n, r) => {
        let a = ka(`Download.ResumeFailed`, n, r);
        if (!a) return;
        let s = N(n),
          l = H.getState().states.get(s),
          u = l === `updating` || l === `update` || ge.getState().updatingGames.has(s);
        H.getState().setOptimistic(s, u ? `updating` : `installing`),
          o(`User.DownloadResumeRequested`, xe(n));
        try {
          await L(`resume_download`, { operationId: a });
        } catch (r) {
          if (
            (H.getState().clearOptimistic(s),
            i(`debug`, `Download.ResumeFailed`, `Resume failed`, {
              ...j(r),
              context: { error: r },
            }),
            M(r) && r.code !== `FORTNITE_LINUX_UNAVAILABLE`)
          ) {
            let e = B.getState().catalog[n.itemId],
              i = Se(r, c.getFixedT(null, `errors`)),
              a = e?.title ?? ``;
            t(
              u
                ? c.t(`games:toasts.updateFailed`, { title: a, message: i })
                : c.t(`games:toasts.installFailed`, { title: a, message: i }),
              `error`,
              1e4,
              { imageUrl: O(e) ?? void 0, userInitiated: !0 },
            );
          }
          setTimeout(() => {
            e.invalidateQueries({ queryKey: ze.installed });
          }, 2e3);
        }
      },
      [t, e],
    ),
    p = (0, q.useCallback)(
      async (e, n) => {
        let r = N(e),
          i = G.getState().failed[r];
        o(`User.InstallResumeRequested`, {
          ...xe(e),
          cause: i ? xr(i.reason) : null,
          surface: n ?? null,
        }),
          H.getState().states.get(r) !== `canLaunch` && H.getState().setOptimistic(r, `installing`);
        try {
          await L(`resume_incomplete_install`, { appId: e });
        } catch (i) {
          if (
            (H.getState().clearOptimistic(r),
            (M(i) && i.code === `FORTNITE_LINUX_UNAVAILABLE`) ||
              ht(i, { appId: e, action: `resume`, continue: () => p(e, n) }))
          )
            return;
          let a = B.getState().catalog[e.itemId],
            o = M(i) ? i.message : String(i),
            s;
          (s = /install location is unavailable/i.test(o)
            ? c.t(`games:toasts.installLocationUnavailable`, { title: a?.title ?? `` })
            : c.t(`games:toasts.installFailed`, {
                title: a?.title ?? ``,
                message: i instanceof Error ? i.message : Se(i, c.getFixedT(null, `errors`)),
              })),
            t(s, `error`, 1e4, { imageUrl: O(a) ?? void 0, userInitiated: !0 });
        }
      },
      [t],
    ),
    m = (0, q.useCallback)((e, t) => ia(N(e), () => d(e, t)), [d]),
    h = (0, q.useCallback)((e, t) => ia(N(e), () => f(e, t)), [f]),
    g = (0, q.useCallback)((e, t) => ia(N(e), () => p(e, t)), [p]),
    _ = (0, q.useCallback)(
      async (e, t, r) => {
        let a = t ? null : ea(e);
        if (a) {
          try {
            await L(`cancel_download`, { operationId: a, surface: r ?? null });
          } catch (e) {
            i(`debug`, `Download.CancelFailed`, `Cancel of the add-on's operation failed`, {
              ...j(e),
              context: { error: e, operation: a },
            });
          }
          return;
        }
        let o = N(e),
          s = H.getState().states.get(o),
          c = s === `queued` || s === void 0;
        H.getState().setOptimistic(o, c ? `canInstall` : `canResumeInstall`);
        let l = G.getState().activeDownloads,
          u = t ? l.get(t) : tt(l, o);
        n(e, { ended: u !== void 0, operationId: t }), di(o);
        try {
          let n = r ?? null;
          t
            ? await L(`cancel_download`, { operationId: t, surface: n })
            : await L(`cancel_app_downloads`, { appId: e, surface: n });
        } catch (e) {
          H.getState().clearOptimistic(o),
            u && G.getState().updateProgress(u),
            i(`debug`, `Download.CancelFailed`, `Cancel failed`, {
              ...j(e),
              context: { error: e },
            });
        }
      },
      [n],
    ),
    v = (0, q.useCallback)(async (e, t) => {
      o(`User.DownloadQueueReorderRequested`, { kind: `prioritize`, ...xe(e) });
      let n = ka(`Download.PrioritizeFailed`, e, t);
      if (n)
        try {
          await L(`prioritize_download`, { operationId: n });
        } catch (e) {
          i(`debug`, `Download.PrioritizeFailed`, `Prioritize failed`, {
            ...j(e),
            context: { error: e },
          });
        }
    }, []),
    y = (0, q.useCallback)(
      async (n, r, a) => {
        let o = N(n);
        H.getState().setOptimistic(o, `uninstalling`);
        try {
          let i = await L(`uninstall_game`, {
            appId: n,
            deleteCompatData: a?.deleteCompatData ?? !1,
          });
          H.getState().setOptimistic(o, `canInstall`),
            i && Aa({ addToast: t, appId: n, title: r, kept: i }),
            e.invalidateQueries({ queryKey: ze.installed }),
            e.invalidateQueries({ queryKey: He }),
            e.invalidateQueries({ queryKey: ze.recentlyPlayed });
        } catch (e) {
          if (
            (H.getState().clearOptimistic(o),
            i(`debug`, `Install.UninstallFailed`, `Uninstall failed`, {
              ...j(e),
              context: { error: e },
            }),
            ht(e, { appId: n, action: `uninstall`, continue: () => y(n, r, a) }))
          )
            return;
          let s = Sa(e, r),
            l = O(B.getState().catalog[n.itemId]) ?? void 0;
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
    getManifestInfo: (0, q.useCallback)(
      async (e, t, n) => L(`get_manifest_info`, { appId: e, selectedTags: t, purpose: n }),
      [],
    ),
  };
}
function Ma(e, t, n = N(t)) {
  if (e) return Na(e, n);
}
function Na(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t) ? e[t] : void 0;
}
var Pa = /[\uFE00-\uFE0F\u20E3\u{E0100}-\u{E01EF}]/gu;
function Fa(e) {
  return e
    .replace(/[\uFF00-\uFFEF]+/g, (e) => e.normalize(`NFKC`))
    .normalize(`NFD`)
    .replace(Pa, ``)
    .replace(/(\p{Script=Latin})\p{M}+/gu, `$1`)
    .replace(/(^|[^\p{L}\p{N}\p{M}])\p{M}+/gu, `$1`)
    .normalize(`NFC`)
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ``);
}
var Ia = /[\s\u0085]+/u,
  La = /[\p{L}\p{N}]/u,
  Ra = 2e4,
  za = new Map();
function Ba(e) {
  let t = za.get(e);
  if (t === void 0) {
    if (za.size >= Ra) {
      let e = za.keys().next().value;
      e !== void 0 && za.delete(e);
    }
    (t = { words: e.split(Ia).map(Fa).filter(Boolean).join(` `), literal: e.toLowerCase() }),
      za.set(e, t);
  }
  return t;
}
var Va = { words: [], symbols: [] };
function Ha(e) {
  return e.words.length === 0 && e.symbols.length === 0;
}
var Ua = ``,
  Wa = Va;
function Ga(e) {
  if (e === Ua) return Wa;
  Ua = e;
  let t = e.trim().toLowerCase();
  if (!t) return (Wa = Va), Wa;
  let n = [],
    r = [];
  for (let e of t.split(Ia)) {
    if (!e) continue;
    let t = La.test(e) ? Fa(e) : ``;
    t ? n.push(t) : r.push(e);
  }
  return (Wa = { words: n, symbols: r }), Wa;
}
function Ka(e, t) {
  return t.words.every((t) => e.words.includes(t)) && t.symbols.every((t) => e.literal.includes(t));
}
var qa = new Intl.Collator(void 0, { sensitivity: `base` });
function Ja(e, t) {
  return e.filter((e) => {
    let n = t[e.appId.itemId];
    return !!n?.title && !oe(n);
  });
}
function Ya(e, t) {
  return e.filter((e) => e.recordType === `SUBSCRIPTION` || !ve(t[e.appId.itemId]));
}
function Xa(e) {
  let t = e.trim().toLowerCase();
  return t === `win32` ? `windows` : t;
}
function Za(e, t, n) {
  if (t.length === 0) return !0;
  let r = new Set(t.map(Xa));
  if (n) {
    for (let e of n) r.delete(Xa(e));
    if (r.size === 0) return !1;
  }
  let i = e?.releaseInfo;
  return i ? i.some((e) => e.platform?.some((e) => r.has(Xa(e)))) : !1;
}
function Qa(e, t) {
  return { item: e, titleKey: Ba(t?.title || e.title || ``), serializedAppId: N(e.appId) };
}
var $a = new Set(),
  eo = [];
function to() {
  let e = ke(Pe),
    t = H((e) => e.hydrated),
    n = H(Pn),
    r = V(je);
  return (0, q.useMemo)(() => {
    if (!t || !e) return $a;
    let i = new Set([...In(n), ...Ee(r)]),
      a = Oe(e).filter((e) => !i.has(e));
    return a.length > 0 ? new Set(a) : $a;
  }, [t, e, n, r]);
}
function no() {
  let e = Ln()?.installedOrResumable,
    t = H(Nn),
    n = V(Ue);
  return (0, q.useMemo)(
    () => (!t && !n ? (e ?? $a) : new Set([...(e ?? []), ...In(t), ...Ae(n)])),
    [e, t, n],
  );
}
function ro(e, t) {
  if (t.length === 0) return !0;
  let n = e.tags;
  return !n || n.length === 0 ? !1 : n.some((e) => t.includes(e.id));
}
function io(e, t) {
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
      !Ie(e.item.appId.namespaceId)
        ? f
        : void 0;
    if (!Za(n[e.item.appId.itemId], a, t)) return !1;
  }
  return !(
    (!Ha(r) && !Ka(e.titleKey, r)) ||
    (i && !o.has(e.serializedAppId)) ||
    !ro(e.item, s) ||
    !ro(e.item, c)
  );
}
function ao(e, t) {
  let n = I((e) => e.keywordFilter),
    r = t?.keywordOverride ?? n,
    i = I((e) => e.installedOnly),
    a = I((e) => e.platformFilters),
    o = I((e) => e.genreFilters),
    s = I((e) => e.featureFilters),
    c = I((e) => e.hiddenItems),
    l = I(Ce),
    u = I((e) => e.hasInitializedPlatformDefault),
    d = I((e) => e.sortOrder),
    f = I((e) => t?.holdForColdCatalog === !0 && e.coldCatalogHold === `holding`),
    p = sn((e) => e.currentPlatform),
    { data: m } = Xe(),
    { data: h = [] } = W(),
    g = ft(h),
    _ = ft(Le()),
    v = z(),
    y = (0, q.useDeferredValue)(r),
    b = no(),
    x = to(),
    S = ce(),
    C = b.size,
    w = (0, q.useMemo)(() => new Set(c), [c]),
    ee = (0, q.useMemo)(
      () => (m ? new Map(m.map((e) => [e.artifactId, e.totalTime])) : new Map()),
      [m],
    ),
    te = (0, q.useMemo)(() => {
      if (!e) return [];
      let n = Ja(e, v);
      return t?.skipDlcFilter ? n : Ya(n, v);
    }, [e, v, t?.skipDlcFilter]),
    ne = (0, q.useMemo)(() => (te.length ? te.map((e) => Qa(e, v[e.appId.itemId])) : []), [te, v]),
    re = (0, q.useMemo)(() => {
      if (w.size === 0) return 0;
      let e = 0;
      for (let t of ne) w.has(t.serializedAppId) && e++;
      return e;
    }, [ne, w]),
    ie = (0, q.useMemo)(
      () => ({
        catalog: v,
        keyword: Ga(y),
        installedOnly: i,
        platformFilters: a,
        installedSet: b,
        genreFilters: o,
        featureFilters: s,
        hiddenSet: w,
        showHiddenItems: l,
        incompatibleOnHost: x,
        hostBuildPlatforms: S,
      }),
      [v, y, i, a, b, o, s, w, l, x, S],
    ),
    T = (0, q.useMemo)(
      () => lo(we[d], { catalog: v, recentlyPlayed: g, lastPlayed: _, playtimeMap: ee }),
      [d, v, g, _, ee],
    ),
    E = (0, q.useMemo)(() => {
      let e = ne.filter((e) => io(e, ie));
      return T ? e.sort(T) : e;
    }, [ne, ie, T]),
    D = t?.pendingSource ?? e,
    ae = (0, q.useMemo)(() => {
      if (!f || !D) return eo;
      let e = { ...ie, platformFilters: [] },
        t = [];
      for (let n of D) {
        if (v[n.appId.itemId]) continue;
        let r = Qa(n);
        io(r, e) && t.push(r);
      }
      return t;
    }, [f, D, v, ie]),
    oe = (0, q.useMemo)(() => (f && T ? mo(E, ae, T) : E), [f, T, E, ae]),
    O = (0, q.useMemo)(() => oe.map((e) => e.item), [oe]),
    k = E.length - oe.length,
    se = ae.length;
  go(f, oe.length, k, se);
  let A = te.length,
    le = E.length,
    j = !u || a.length === 0 || (a.length === 1 && a[0] === p),
    ue = !l && re > 0,
    M = y.trim().length > 0 || i || !j || o.length > 0 || s.length > 0,
    N = ue && !M;
  return {
    filteredItems: O,
    totalCount: A,
    filteredCount: le,
    heldCount: k,
    pendingCount: se,
    isFiltered: M || ue,
    hasActiveFilters:
      y.trim().length > 0 || i || a.length > 0 || o.length > 0 || s.length > 0 || ue,
    installedSet: b,
    installedCount: C,
    hiddenCount: re,
    hiddenIsOnlyExclusion: N,
    deferredKeyword: y,
  };
}
var oo = { genre: new Map(), feature: new Map() };
function so(e, t, n = []) {
  let r = new Map(),
    i = new Set();
  for (let a of e)
    if (io(a, t) && !(n.length > 0 && ro(a.item, n))) {
      i.clear();
      for (let e of a.item.tags ?? [])
        i.has(e.id) || (i.add(e.id), r.set(e.id, (r.get(e.id) ?? 0) + 1));
    }
  return r;
}
function co(e, t) {
  let n = z(),
    r = I((e) => e.installedOnly),
    i = I((e) => e.platformFilters),
    a = I((e) => e.genreFilters),
    o = I((e) => e.featureFilters),
    s = I((e) => e.hiddenItems),
    c = I((e) => e.showHiddenItems),
    l = no(),
    u = to(),
    d = ce(),
    f = (0, q.useMemo)(() => new Set(s), [s]),
    p = (0, q.useMemo)(
      () =>
        t ? e.filter((e) => (e.tags?.length ?? 0) > 0).map((e) => Qa(e, n[e.appId.itemId])) : eo,
      [t, e, n],
    );
  return (0, q.useMemo)(() => {
    if (p.length === 0) return oo;
    let e = {
      catalog: n,
      keyword: Va,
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
      genre: so(p, { ...e, genreFilters: [] }, a),
      feature: so(p, { ...e, featureFilters: [] }, o),
    };
  }, [p, n, r, i, l, a, o, f, c, u, d]);
}
function lo(e, t) {
  if (!e) return null;
  let { catalog: n } = t,
    r = (e, t) =>
      qa.compare(fe(e.item, n?.[e.item.appId.itemId]), fe(t.item, n?.[t.item.appId.itemId]));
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
        n = uo(t.lastPlayed);
      return (t, i) => {
        let a = e.get(t.serializedAppId),
          o = e.get(i.serializedAppId);
        if (a !== void 0 || o !== void 0) return (a ?? 1 / 0) - (o ?? 1 / 0);
        let s = Ma(n, t.item.appId, t.serializedAppId) ?? -1 / 0,
          c = Ma(n, i.item.appId, i.serializedAppId) ?? -1 / 0;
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
function uo(e) {
  let t = Object.create(null);
  if (!e) return t;
  for (let [n, r] of Object.entries(e)) {
    let e = Date.parse(r);
    Number.isNaN(e) || (t[n] = e);
  }
  return t;
}
function fo(e, t) {
  let n = e.map((e) => ({ item: e, serializedAppId: N(e.appId) }));
  return t && n.sort(t), n.map((e) => e.item);
}
function po(e, t) {
  return fo(e, lo(we.recentlyPlayed, t));
}
function mo(e, t, n) {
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
var ho = 3e3;
function go(e, t, n, r) {
  let a = (0, q.useRef)(n);
  a.current = n;
  let o = n + r > 0;
  (0, q.useEffect)(() => {
    if (!e || !o) return;
    let n = setTimeout(() => {
      i(`debug`, `Library.ViewVerdictChanged`, `cold-catalog hold released: prefix stalled`, {
        count: t,
        context: { heldCount: a.current, pendingCount: r, stallMs: ho },
      }),
        I.getState().releaseColdCatalogHold();
    }, ho);
    return () => clearTimeout(n);
  }, [e, o, t, r]);
}
var _o = { root: [`installActivity`], all: (e) => [..._o.root, e ?? ``] };
async function vo(e) {
  let t = await U.getInstallActivity(e);
  return t.status === `error`
    ? (i(`warn`, `Library.InstallActivityReadFailed`, `read failed; feed will be empty`, {
        ...j(t.error),
        context: { err: A(t.error) },
      }),
      [])
    : t.data;
}
var yo = 3e5,
  bo = 36e5;
function xo(e) {
  let t = se((e) => e.accountId);
  return he({
    queryKey: _o.all(t),
    queryFn: () => vo(t),
    enabled: t != null,
    staleTime: yo,
    gcTime: bo,
    select: (t) => t.filter((t) => t.key === e),
  });
}
var So = a((e, t) => ({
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
  Co = {
    arm: (e) => So.getState().arm(e),
    consume: (e) => So.getState().consume(e),
    clear: (e) => So.getState().clear(e),
  },
  wo = new Set([`copying`, `finishing`]),
  To = a()((e) => ({
    progress: {},
    apply: (t) =>
      e((e) => {
        let n = N(t.appId),
          { [n]: r, ...i } = e.progress;
        return { progress: wo.has(t.status) ? { ...i, [n]: t } : i };
      }),
  }));
function Eo(e) {
  return To((t) => t.progress[e] ?? null);
}
function Do(e) {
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
var Oo = new Set();
function ko(e, t) {
  let n = t ? `suppressed` : `shown`;
  i(`info`, `Download.FailureShown`, `failure toast ${n}: ${e}`, {
    cause: e,
    surface: `toast`,
    result: n,
    context: { gate: t },
  });
}
function Ao(e) {
  Oo.add(N(e));
}
function jo(e) {
  Oo.delete(N(e));
}
function Mo(e, t = `library`) {
  let n = t === `library`;
  n && Ao(e),
    L(`verify_game_files`, { appId: e }).catch((r) => {
      n && jo(e),
        i(
          `warn`,
          n ? `Library.VerifyStartFailed` : `Engines.VerifyStartFailed`,
          `verify_game_files failed`,
          { ...j(r), app_id: N(e), context: { error: A(r) } },
        ),
        ht(r, { appId: e, action: `repair`, continue: () => Mo(e, t) });
    });
}
var No = new Set();
function Po(e) {
  No.add(N(e));
}
function Fo(e) {
  No.delete(N(e));
}
var Io = { Verify: `repair`, Update: `update`, Modify: `modify` };
function Lo(e) {
  return Oo.has(e) ? (Oo.delete(e), !0) : !1;
}
function Ro(e, t) {
  let n = B.getState().catalog,
    r = or(e, t, n);
  return Ya(Ja(t ?? [], n), n).some((e) => N(e.appId) === r) ? tr(r, { trigger: `toast` }) : null;
}
function zo() {
  let e = pe((e) => e.addToast),
    t = me(),
    { data: a } = _t(),
    o = (0, q.useRef)(a);
  o.current = a;
  let { launchGame: s } = pt(),
    l = (0, q.useRef)(s);
  l.current = s;
  let { launchGame: u } = pt(`library`, { unattended: !0 }),
    d = (0, q.useRef)(u);
  d.current = u;
  let { resumeIncompleteInstall: f } = ja(),
    p = (0, q.useRef)(f);
  p.current = f;
  let { updateGame: m } = fi(),
    h = (0, q.useRef)(m);
  h.current = m;
  let g = (0, q.useRef)((e) => o.current?.find((t) => N(t.appId) === e)),
    _ = (0, q.useRef)(new Set()),
    v = (0, q.useRef)({ count: 0, lastTitle: ``, timer: null }),
    y = (0, q.useRef)(new Map()),
    b = (0, q.useRef)(
      (e) =>
        Vr(
          e,
          {
            libraryItems: o.current,
            catalog: B.getState().catalog,
            installedGames: t.getQueryData(ze.installed),
          },
          c.getFixedT(null, `downloads`),
        ) ?? c.t(`games:toasts.untitledGame`),
    ),
    x = (0, q.useRef)((e) => {
      let t = o.current?.find((t) => N(t.appId) === e);
      if (!t) return;
      let n = B.getState().catalog[t.appId.itemId];
      return O(n) ?? void 0;
    });
  (0, q.useEffect)(() => {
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
    (0, q.useEffect)(() => {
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
    (0, q.useEffect)(() => {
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
              if ((To.getState().apply(r), !r.mainGame)) return;
              let i = N(r.appId),
                a = b.current(i),
                o = { gameName: a, imageUrl: x.current(i) };
              r.status === `moved`
                ? (t.invalidateQueries({ queryKey: ze.installed }),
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
                : r.status === `failed` && e(c.t(Do(r.failure), { title: a }), `error`, 1e4, o);
            });
          a ? o() : (i = o);
        })(),
        () => {
          (a = !0), i?.();
        }
      );
    }, [e, t]),
    (0, q.useEffect)(() => {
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
                    e(wr(s.title, n, r > 0), `error`, 1e4, {
                      gameName: s.title,
                      imageUrl: s.imageUrl,
                      actionLabel: c.t(`downloads:actions.viewDownloads`),
                      actionHandler: () => ir({ targetRoute: `/downloads` }),
                      targetRoute: `/downloads`,
                      quietTimeCategory: `FORCE_SEND`,
                      onNotShown: (e) => ko(`dataDriveFull`, e),
                    }) && ko(`dataDriveFull`, null);
                  return;
                }
                if (r === 0) return;
                let l = i ? `downloads:toasts.dataDriveFull` : `downloads:toasts.driveFull`;
                e(c.t(l, { drive: n }), `warning`, 1e4, {
                  actionLabel: c.t(`downloads:actions.viewDownloads`),
                  actionHandler: () => ir({ targetRoute: `/downloads` }),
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
    (0, q.useEffect)(() => {
      let n = G.subscribe((n, a) => {
        if (
          n.activeDownloads === a.activeDownloads &&
          n.completedDownloads === a.completedDownloads
        )
          return;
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
            di(a);
            let f = u?.title ?? s(a),
              p = x.current(a);
            if (Lo(a)) {
              e(c.t(`games:toasts.allFilesVerified`), `success`, 5e3, {
                gameName: f,
                imageUrl: p,
                targetRoute: Ro(a, o.current) ?? `/library`,
              }),
                t.invalidateQueries({ queryKey: ze.installed }),
                Co.clear(a);
              continue;
            }
            t.invalidateQueries({ queryKey: ze.installed }),
              t.invalidateQueries({ queryKey: He }),
              t.invalidateQueries({ queryKey: _o.root });
            let h = `/downloads`,
              v = or(a, o.current, B.getState().catalog),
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
                  secondaryActionHandler: () => ir({ targetRoute: h }),
                  targetRoute: h,
                  quietTimeCategory: `FORCE_SEND`,
                }),
              S = Co.consume(a),
              C = t.getQueryData(De)?.autoLaunchOnDownloadComplete ?? !1,
              w = n.completedKinds[a] === `Install`,
              ee = !m && (S || (C && w)) ? g.current(a) : void 0;
            if (!ee) b();
            else {
              m = !0;
              let { appId: e } = ee;
              (async () => {
                if (!r()) b();
                else
                  try {
                    (await L(`get_installed_games`)).some((e) => N(e.appId) === a) &&
                      (b(),
                      (await L(`deeplink_launch_held`, { appId: e }).catch(
                        (e) => (
                          i(
                            `warn`,
                            `Download.AutoLaunchHoldReadFailed`,
                            `held-launch read failed; launching on completion`,
                            { app_id: a, ...j(e) },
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
          if (n.activeDownloads.has(t)) continue;
          let i = N(r.appId),
            o = tt(n.activeDownloads, i);
          if (
            (!o || (it(o) && !it(r))) &&
            !u.has(i) &&
            (di(i), Oo.delete(i), Co.clear(i), i in n.failed && !No.has(i))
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
                o = xr(a.reason);
              if (o === `dataDriveFull`) {
                y.current.set(i, { title: t, imageUrl: x.current(i) });
                continue;
              }
              let {
                  message: l,
                  offersRetry: u,
                  offersFolderDialog: d,
                } = Cr(o, {
                  title: t,
                  isEngine: vr(i),
                  refusedBy: be(a.refusedBy, B.getState().catalog),
                }),
                f = u || d ? r.appId : void 0,
                m = (r.operationKind && Io[r.operationKind]) || `resume`,
                g = (e) =>
                  ({
                    repair: () => Mo(e, vr(i) ? `engine` : `library`),
                    update: () => h.current(e, t),
                    resume: () => p.current(e, `toast`),
                  })[H.getState().states.get(N(e)) === `canResumeInstall` ? `resume` : m],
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
                onNotShown: (e) => ko(o, e),
              }) && ko(o, null);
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
var Bo = { fraction: null, percent: null };
function Vo(e, t) {
  let n = t && e.totalDownloadBytes > 0,
    r = n ? e.bytesDownloaded : e.bytesInstalled,
    i = n ? e.totalDownloadBytes : e.totalInstallBytes;
  return i > 0
    ? { fraction: Math.max(0, Math.min(1, r / i)), percent: $e(r, i) }
    : { fraction: 0, percent: 0 };
}
function Ho(e) {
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
        ...(o ? Vo(o, a) : Bo),
      };
    };
  return [
    o(t.primary.appId, `primary`),
    ...t.secondary.map((e) => o(e.appId, `secondary`)),
    ...t.implicit.map((e) => o(e.appId, `implicit`)),
    ...n.map((e) => o(e.appId, `remove`)),
  ];
}
function Uo(e) {
  return e.operation?.actions?.primary.appId ?? e.appId;
}
var Wo = new Set([
    `preparing`,
    `downloading`,
    `installing`,
    `verifying`,
    `repairing`,
    `finalizing`,
  ]),
  Go = new Set([`canLaunch`, `update`]),
  Ko = new Set([
    `queued`,
    `installing`,
    `updating`,
    `paused`,
    `verifying`,
    `repairing`,
    `repairingPaused`,
  ]);
function qo(e, t, n, r) {
  if (!e || !t || N(Uo(e)) === n || !rt(e).includes(n) || r === `unknown` || Ko.has(r)) return null;
  let i = Wo.has(e.status);
  return (!i && e.status !== `paused`) || (!i && Go.has(r))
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
function Jo(e) {
  let t = We(e);
  return (
    G((n) => {
      let r = e ? Yo(n, e) : void 0;
      return qo(r, r !== void 0 && n.queueTopology.activeKey === nt(r), e, t);
    }) ?? t
  );
}
function Yo(e, t) {
  let { activeKey: n } = e.queueTopology,
    r = n ? e.activeDownloads.get(n) : void 0;
  return r && rt(r).includes(t) ? r : tt(e.activeDownloads, t);
}
function Xo(e, t) {
  let { t: n } = E([`games`]),
    r = vt(),
    i = ke((e) => e.statuses),
    a = (0, q.useMemo)(() => {
      let t = new Map();
      for (let n of e ?? []) t.set(N(n.appId), n);
      return t;
    }, [e]);
  return (0, q.useCallback)(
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
var Zo = `__ue_core`,
  Qo = {
    [Zo]: `unrealEngine:components.core`,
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
function $o(e) {
  return Qo[e] ?? null;
}
var es = new Set([
  Zo,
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
function ts() {
  let { t: e } = E([`unrealEngine`]);
  return (0, q.useCallback)(
    (t) =>
      es.has(t.uniqueId)
        ? e(`unrealEngine:moduleDescriptions.${t.uniqueId}`)
        : e(`unrealEngine:module.descriptionMissing`),
    [e],
  );
}
function ns(e) {
  return e.startsWith(`platform_`) ? `targetPlatform` : `component`;
}
function rs() {
  let { t: e } = E([`unrealEngine`]);
  return (0, q.useCallback)(
    (t) => {
      let n = $o(t.uniqueId);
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
  is = {
    tabbed: `SnttRAzB`,
    header: `_7B95iQO6`,
    chevron: `CBtVb1lp`,
    chevronOpen: `twR0W6Cu`,
    title: `_2uexjdYX`,
    summary: `wQadMLtX`,
    body: `k-nz3PhQ`,
  },
  X = l();
function as({
  title: e,
  summary: t,
  defaultOpen: n = !0,
  tabbed: r = !1,
  children: i,
  "data-testid": a,
}) {
  let [o, s] = (0, q.useState)(n),
    c = (0, q.useId)();
  return (0, X.jsxs)(`section`, {
    className: r ? is.tabbed : void 0,
    "data-tabbed": r || void 0,
    "data-testid": a,
    children: [
      (0, X.jsxs)(`button`, {
        type: `button`,
        className: is.header,
        onClick: () => s((e) => !e),
        "aria-expanded": o,
        "aria-controls": c,
        "data-testid": a ? `${a}-toggle` : void 0,
        children: [
          (0, X.jsx)(ne, {
            width: 16,
            height: 16,
            className: `${is.chevron} ${o ? is.chevronOpen : ``}`,
          }),
          (0, X.jsx)(d, { variant: `body-md`, as: `span`, className: is.title, children: e }),
          t != null &&
            (0, X.jsx)(d, {
              variant: r ? `body-md` : `body-sm`,
              color: `secondary`,
              as: `span`,
              className: is.summary,
              children: t,
            }),
        ],
      }),
      o && (0, X.jsx)(`div`, { id: c, className: is.body, children: i }),
    ],
  });
}
function os(e) {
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
function ss(e) {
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
function cs(e, t) {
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
  ls = `clamp(640px, 85vh, 960px)`;
function us() {
  return [lt((e) => e.ueModuleViewMode), lt((e) => e.setUeModuleViewMode)];
}
function ds({ value: e, onChange: t }) {
  return (0, X.jsx)(D, {
    value: e,
    onChange: t,
    testIds: {
      trigger: s.moduleCard.viewModeTrigger,
      grid: s.moduleCard.viewModeGrid,
      list: s.moduleCard.viewModeList,
    },
  });
}
function fs() {
  let [e, t] = (0, q.useState)(null),
    [n, r] = (0, q.useState)(!1);
  return (
    (0, q.useEffect)(() => {
      if (!e) return;
      let t = () => r(e.scrollHeight - e.clientHeight > 1 || e.scrollWidth - e.clientWidth > 1);
      t();
      let n = new ResizeObserver(t);
      return n.observe(e), () => n.disconnect();
    }, [e]),
    [t, n]
  );
}
function ps(e, t) {
  if (t.length === 0) return !1;
  let n = new Set(t);
  return e.tags.some((e) => n.has(e));
}
function ms({ uniqueId: e }) {
  let { t } = E([`unrealEngine`]);
  return (0, X.jsx)(`span`, {
    className: Z.eyebrow,
    children: t(
      ns(e) === `component`
        ? `unrealEngine:module.categoryComponent`
        : `unrealEngine:module.categoryTargetPlatform`,
    ),
  });
}
function hs({ uniqueId: e, description: t, className: n }) {
  let [r, i] = fs();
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
function gs({ title: e }) {
  let [t, n] = fs();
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
function _s({ uniqueId: e, removing: t }) {
  let { t: n } = E([`unrealEngine`]);
  return (0, X.jsxs)(d, {
    variant: `paragraph-sm`,
    color: `warning`,
    as: `span`,
    className: Z.removeWarning,
    "data-reserved": !t || void 0,
    "data-testid": t ? s.moduleCard.removeWarning(e) : void 0,
    children: [
      (0, X.jsx)(T, { width: 14, height: 14, "aria-hidden": `true` }),
      n(`unrealEngine:module.removeWarning`),
    ],
  });
}
function vs({ bytes: e }) {
  let t = vt();
  return e == null || e <= 0
    ? null
    : (0, X.jsx)(d, { variant: `paragraph-sm`, color: `secondary`, as: `span`, children: t(e) });
}
function ys({ comp: e, title: t, selected: n, locked: r, forced: i = !1, onToggle: a }) {
  return (0, X.jsx)(x, {
    checked: r || n,
    onChange: a,
    disabled: r,
    "aria-label": t,
    "data-forced": i,
    "data-testid": s.moduleCard.switch(e.uniqueId),
  });
}
function bs({ uniqueId: e, label: t, className: n }) {
  return t
    ? (0, X.jsx)(`p`, { className: n, "data-testid": s.moduleCard.requires(e), children: t })
    : null;
}
function xs(e) {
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
          (0, X.jsx)(ms, { uniqueId: c }),
          (0, X.jsx)(d, { variant: `heading-sm`, as: `h3`, color: `primary`, children: n }),
          (0, X.jsx)(hs, { uniqueId: c, description: r, className: Z.description }),
          (0, X.jsx)(bs, { uniqueId: c, label: i, className: Z.requires }),
          (a || o) && (0, X.jsx)(_s, { uniqueId: c, removing: o }),
        ],
      }),
      (0, X.jsxs)(`div`, {
        className: Z.cardFooter,
        children: [(0, X.jsx)(ys, { ...e }), (0, X.jsx)(vs, { bytes: t.installSize })],
      }),
    ],
  });
}
function Ss(e) {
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
              (0, X.jsx)(gs, { title: n }),
              a && (0, X.jsx)(_s, { uniqueId: o, removing: !0 }),
            ],
          }),
          (0, X.jsx)(hs, { uniqueId: o, description: r, className: Z.rowDescription }),
        ],
      }),
      (0, X.jsxs)(`div`, {
        className: Z.rowControls,
        children: [
          (0, X.jsxs)(`div`, {
            className: Z.rowMeta,
            children: [(0, X.jsx)(ms, { uniqueId: o }), (0, X.jsx)(vs, { bytes: t.installSize })],
          }),
          (0, X.jsx)(ys, { ...e }),
          (0, X.jsx)(bs, { uniqueId: o, label: i, className: Z.rowRequires }),
        ],
      }),
    ],
  });
}
function Cs({ value: e, onChange: t, disabled: n = !1 }) {
  let { t: r } = E([`unrealEngine`]);
  return (0, X.jsx)(S, {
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
function ws(e, t) {
  let n = e.filter((e) => ps(e, t)).length;
  return n > 0 && n < e.length;
}
function Ts({ components: e, installedTags: t, query: n, installFilter: r, resolveTitle: i }) {
  let a = r !== void 0 && ws(e, t),
    o = n.trim().toLowerCase();
  return {
    visible: e.filter((e) => {
      if (o && !i(e).toLowerCase().includes(o)) return !1;
      if (!a || r === `all`) return !0;
      let n = ps(e, t);
      return r === `installed` ? n : !n;
    }),
    canPartition: a,
  };
}
function Es({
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
  let { t: d } = E([`unrealEngine`]),
    f = rs(),
    p = ts(),
    m = (t) => {
      let n = Di(t)
        .map((t) => e.find((e) => e.uniqueId === t))
        .filter((e) => e !== void 0)
        .map(f);
      return n.length === 0 ? null : d(`unrealEngine:module.requires`, { modules: n.join(`, `) });
    },
    h = l !== void 0,
    g = (0, q.useMemo)(
      () =>
        h ? new Set(e.filter((e) => !e.isRequired && ps(e, t)).map((e) => e.uniqueId)) : new Set(),
      [e, t, h],
    ),
    { visible: _ } = Ts({
      components: e,
      installedTags: t,
      query: a,
      installFilter: o,
      resolveTitle: f,
    }),
    v = u === `list` ? Ss : xs;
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
function Ds(e) {
  return M(e) && e.code === `DOWNLOAD_NOT_PERMITTED`;
}
function Os(e, { platformIsFinal: t }) {
  return Ds(e)
    ? `refused`
    : M(e)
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
  ks = {
    c5c30696e4e0482f9c0a170873975230: `fab`,
    "1ce536b653df463bb2492f529d832b71": `quixelBridge`,
  };
function As() {
  let { t: e } = E([`unrealEngine`]);
  return (0, q.useCallback)(
    (t) => {
      switch (ks[t]) {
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
function js(e, t, n, r) {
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
function Ms({ item: e, busy: t, onToggle: n, onRemove: r, onUpdate: i, layout: a }) {
  let { t: o } = E([`unrealEngine`]);
  return (0, X.jsxs)(`div`, {
    className: Q.controls,
    "data-layout": a,
    children: [
      (0, X.jsx)(Ns, { item: e, busy: t, onToggle: n, onRemove: r }),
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
function Ns({ item: e, busy: t, onToggle: n, onRemove: r }) {
  let { t: i } = E([`unrealEngine`]);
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
function Ps({ item: e }) {
  return e.update === `available`
    ? (0, X.jsx)(`span`, {
        className: Q.updateDot,
        "aria-hidden": `true`,
        "data-testid": s.pluginCard.updateDot(e.appName),
      })
    : null;
}
function Fs({ item: e }) {
  let { t } = E([`unrealEngine`]);
  return (0, X.jsx)(`span`, {
    className: Z.eyebrow,
    children:
      e.kind === `marketplace`
        ? t(`unrealEngine:plugin.categoryFab`)
        : t(`unrealEngine:plugin.categoryIncluded`),
  });
}
function Is({ item: e, mode: t, className: n }) {
  let { t: r } = E([`unrealEngine`]),
    i = js(r, t, e.status, e.update);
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
function Ls({ item: e }) {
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
function Rs({ item: e, className: t }) {
  let [n, r] = fs();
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
function zs({ item: e, mode: t, busy: n = !1, onToggle: r, onRemove: i, onUpdate: a }) {
  return (0, X.jsxs)(`section`, {
    className: `${Z.card} ${Q.card}`,
    "data-kind": e.kind,
    "data-mode": t,
    "data-testid": s.pluginCard.card(e.appName),
    children: [
      (0, X.jsxs)(`div`, {
        className: Z.cardBody,
        children: [
          (0, X.jsx)(Fs, { item: e }),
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
                  (0, X.jsx)(Ps, { item: e }),
                ],
              }),
              (0, X.jsx)(Is, { item: e, mode: t }),
            ],
          }),
          (0, X.jsx)(Rs, { item: e, className: `${Z.description} ${Q.description}` }),
        ],
      }),
      (0, X.jsxs)(`div`, {
        className: Z.cardFooter,
        children: [
          (0, X.jsx)(Ms, {
            item: e,
            busy: n,
            onToggle: r,
            onRemove: i,
            onUpdate: a,
            layout: `card`,
          }),
          (0, X.jsx)(Ls, { item: e }),
        ],
      }),
    ],
  });
}
function Bs({ item: e, mode: t, busy: n = !1, onToggle: r, onRemove: i, onUpdate: a }) {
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
              (0, X.jsx)(Ps, { item: e }),
              (0, X.jsx)(Is, { item: e, mode: t, className: Q.rowStatus }),
            ],
          }),
          (0, X.jsx)(Rs, { item: e, className: Z.rowDescription }),
        ],
      }),
      (0, X.jsxs)(`div`, {
        className: Z.rowControls,
        children: [
          (0, X.jsxs)(`div`, {
            className: Z.rowMeta,
            children: [(0, X.jsx)(Fs, { item: e }), (0, X.jsx)(Ls, { item: e })],
          }),
          (0, X.jsx)(Ms, {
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
function Vs({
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
      (0, X.jsx)(Hs, { mode: e, plugins: t, onGetMore: c }),
      (0, X.jsx)(Us, {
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
function Hs({ mode: e, plugins: t, onGetMore: n }) {
  let { t: r } = E([`unrealEngine`]),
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
function Us({
  mode: e,
  plugins: t,
  query: n,
  pendingKeys: r,
  onToggle: i,
  onRemove: a,
  onUpdate: o,
  viewMode: c,
}) {
  let { t: l } = E([`unrealEngine`]),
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
  let p = c === `list` ? Bs : zs;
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
function Ws({ query: e, onQueryChange: t, viewMode: n, onViewModeChange: r, "data-testid": i }) {
  let { t: a } = E([`unrealEngine`]);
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
      (0, X.jsx)(ds, { value: n, onChange: r }),
    ],
  });
}
var Gs = {
  group: `hMXIenNW`,
  head: `_306IHWFi`,
  headContent: `IUDl4vDQ`,
  expand: `Ak1RZLQb`,
  chevron: `_1jWDJ3my`,
  chevronOpen: `_54TseAZd`,
  error: `NaLrnxdV`,
  children: `dB-hnXX-`,
};
function Ks({ comp: e, title: t, row: n, error: r, children: i }) {
  let { t: a } = E([`games`]),
    [o, c] = (0, q.useState)(e.logic?.isDefaultExpanded ?? !1),
    l = (0, q.useId)();
  return (0, X.jsxs)(`div`, {
    className: Gs.group,
    "data-testid": s.selectiveDownload.group(e.uniqueId),
    "data-expanded": o,
    children: [
      (0, X.jsxs)(`div`, {
        className: Gs.head,
        children: [
          (0, X.jsx)(`button`, {
            type: `button`,
            className: Gs.expand,
            onClick: () => c((e) => !e),
            "aria-expanded": o,
            "aria-controls": l,
            "aria-label": a(`games:selectiveInstall.groupExpandAria`, { title: t }),
            "data-testid": s.selectiveDownload.groupExpand(e.uniqueId),
            children: (0, X.jsx)(ne, {
              width: 16,
              height: 16,
              className: `${Gs.chevron} ${o ? Gs.chevronOpen : ``}`,
            }),
          }),
          (0, X.jsx)(`div`, {
            className: Gs.headContent,
            children: n ?? (0, X.jsx)(d, { variant: `body-md`, as: `span`, children: t }),
          }),
        ],
      }),
      r &&
        (0, X.jsx)(d, {
          variant: `body-sm`,
          color: `critical`,
          as: `p`,
          className: Gs.error,
          "data-testid": s.selectiveDownload.groupError(e.uniqueId),
          children: r,
        }),
      o && (0, X.jsx)(`div`, { id: l, className: Gs.children, children: i }),
    ],
  });
}
function qs(e, t, n) {
  let { t: r } = E([`games`]),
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
function Js({ title: e, row: t, countLine: n, linkLabel: r, testId: i, linkTestId: a }) {
  let { t: o } = E([`unrealEngine`, `games`]),
    [s, c] = (0, q.useState)(!1),
    l = (0, q.useId)();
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
                children: (0, X.jsx)(ne, {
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
function Ys({ modules: e, plugins: t }) {
  let { t: n } = E([`unrealEngine`]),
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
      (0, X.jsx)(Js, {
        title: n(`unrealEngine:install.tabModules`),
        row: e,
        countLine: r(e),
        linkLabel: n(`unrealEngine:install.summarySelectModules`),
        testId: s.installDialog.summaryModules,
        linkTestId: s.installDialog.summaryModulesLink,
      }),
      t &&
        (0, X.jsx)(Js, {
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
function Xs(e, t, n) {
  let { plugins: r, isLoading: i } = K(e, t),
    a = (0, q.useMemo)(() => r.map((e) => e.appId), [r]),
    { sizes: o, isLoading: s } = St(e, a, t),
    c = As();
  return {
    plugins: r,
    isLoading: i,
    items: (0, q.useMemo)(() => Zs(r, n, o, c), [r, n, o, c]),
    selectedSizes: (0, q.useMemo)(() => {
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
function Zs(e, t, n, r) {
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
function Qs({
  moduleCards: e,
  selectedIds: t,
  formatModuleTotal: n,
  onOpenModules: r,
  plugins: i,
}) {
  let a = vt(),
    o = rs(),
    s = ts(),
    c = e.filter((e) => e.isRequired || t.has(e.uniqueId)),
    l = c.reduce((e, t) => e + (t.installSize ?? 0), 0),
    u = i?.items.filter((e) => e.on) ?? [],
    d = u.reduce((e, t) => e + (t.installSize ?? 0), 0);
  return (0, X.jsx)(Ys, {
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
function $s({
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
  let { t: p } = E([`unrealEngine`]);
  return (0, X.jsx)(C, {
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
              (0, X.jsx)(ds, { value: d, onChange: f }),
            ],
          })
        : e === `plugins`
          ? (0, X.jsx)(Ws, {
              query: l,
              onQueryChange: u,
              viewMode: d,
              onViewModeChange: f,
              "data-testid": `install-dialog-plugins-search`,
            })
          : void 0,
  });
}
function ec(e, t, n) {
  let r = new Set((t ?? []).map(N)),
    i = new Set();
  for (let t of e) {
    let e = N(t.appId),
      a = n[t.appId.itemId];
    r.has(e) && a && !_e(a) && i.add(e);
  }
  return i;
}
function tc(e, t, n, r) {
  let i = N(t.appId),
    a = n.length > 0,
    {
      data: o,
      isFetching: s,
      dataUpdatedAt: c,
      errorUpdatedAt: l,
    } = he({
      queryKey: [`dlc-installation-pools`, i, ...n.map((e) => N(e.appId))],
      queryFn: () =>
        L(`get_dlc_installation_pools`, { parentAppId: t.appId, items: n.map((e) => e.appId) }),
      enabled: e && a,
      staleTime: 0,
      networkMode: `always`,
    }),
    u = (0, q.useRef)(0);
  (0, q.useEffect)(() => {
    e && (u.current = Date.now());
  }, [e, i]);
  let [d, f] = (0, q.useState)(null);
  (0, q.useEffect)(() => {
    if (!e) {
      f(null);
      return;
    }
    if (!a || s || d?.subject === i) return;
    let t = u.current,
      p = c >= t ? o : void 0;
    (p === void 0 && l < t) || f({ subject: i, key: [...ec(n, p, r)].sort().join(`,`) });
  }, [e, a, s, c, l, o, n, r, i, d]);
  let p = d?.subject === i ? d : null,
    m = p?.key ?? ``;
  return {
    defaultOnKeys: (0, q.useMemo)(() => new Set(m ? m.split(`,`) : []), [m]),
    latchId: p ? `${i}|${m}` : null,
  };
}
function nc(e, t) {
  L(`prefetch_manifest`, { appId: e, hold: t }).catch((e) =>
    i(`warn`, `Install.ManifestHoldFailed`, `manifest hold failed`, {
      ...j(e),
      context: { hold: t },
    }),
  );
}
function rc(e, t) {
  let n = N(e),
    r = (0, q.useRef)(e);
  (0, q.useLayoutEffect)(() => {
    r.current = e;
  });
  let i = (0, q.useRef)(null);
  (0, q.useEffect)(() => {
    if (t)
      return (
        (i.current = N(r.current)),
        nc(r.current, `pin`),
        () => {
          (i.current = null), nc(r.current, `release`);
        }
      );
  }, [t]),
    (0, q.useEffect)(() => {
      if (!t || i.current === n) return;
      let e = setTimeout(() => {
        (i.current = n), nc(r.current, `select`);
      }, 300);
      return () => clearTimeout(e);
    }, [t, n]);
}
var ic = `resolve_sd_selection failed`;
function ac(e, t, n) {
  let [r, a] = (0, q.useState)(() => new Set(n?.() ?? [])),
    [o, s] = (0, q.useState)(null),
    [c, l] = (0, q.useState)(!1),
    u = (0, q.useRef)(r),
    d = (0, q.useRef)(t),
    f = (0, q.useRef)(0),
    p = (0, q.useCallback)((e) => {
      (u.current = e), a(e);
    }, []),
    m = e ? N(e) : null,
    h = (0, q.useRef)(e);
  (0, q.useLayoutEffect)(() => {
    (d.current = t), (h.current = e);
  }, [t, e]);
  let g = (0, q.useCallback)(
    (e, t) => {
      let n = ++f.current,
        r = h.current;
      r
        ? (l(!0),
          Promise.resolve()
            .then(() => U.resolveSdSelection(r, e))
            .then((a) => {
              if (n !== f.current) return;
              if (a.status === `error` || !zi(a.data)) {
                l(!1), s(null), ua(ic, N(r), a.status === `error` ? a.error : la);
                return;
              }
              let o = a.data,
                c = (t ?? []).filter((e) => !o.selected.includes(e));
              c.length > 0
                ? g([...o.selected, ...c])
                : (l(!1),
                  s(o),
                  p(new Set([...o.selected, ...Ai(d.current, o.selected)])),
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
              n === f.current && (l(!1), s(null), ua(ic, N(r), e));
            }))
        : l(!1);
    },
    [p],
  );
  (0, q.useEffect)(() => {
    f.current++, s(null), l(!1);
  }, [m]);
  let _ = (0, q.useCallback)(
      (e, t, n) => {
        s(null), p(new Set(e)), g(t, n);
      },
      [g, p],
    ),
    v = (0, q.useCallback)(
      (e) => {
        let t = Li(d.current, u.current, e);
        return p(t), g(Array.from(t)), t;
      },
      [g, p],
    );
  return {
    selected: r,
    view: o,
    pending: c,
    locked: (0, q.useMemo)(() => new Set(o?.locked ?? []), [o]),
    groupErrors: (0, q.useMemo)(() => (o && !c ? o.groupErrors : Wi(d.current, r)), [o, c, r]),
    seed: _,
    toggle: v,
  };
}
function oc(e, t) {
  if (e?.components && e.components.length > 0) {
    let t = Ei(e.components, ji(e.components), e);
    if (t.installSize > 0) return t;
  }
  return t
    ? { downloadSize: t.downloadSize, installSize: t.installSize }
    : { downloadSize: 0, installSize: 0 };
}
function sc(e, t) {
  let n = ji(e);
  if (t.length === 0) return n;
  let r = cc(e, t);
  return Array.from(Ai(e, [...n, ...r]));
}
function cc(e, t) {
  if (t.length === 0) return [];
  let n = new Set(t.map((e) => e.toLowerCase()));
  return e.filter((e) => e.tags.some((e) => n.has(e.toLowerCase()))).map((e) => e.uniqueId);
}
var lc = `install-dialog-addons-select-all-toggle`,
  uc = (e) => `install-dialog-addon-toggle-${e}`;
function dc(e, t, n, r = new Set()) {
  let i = new Map((t ?? []).map((e) => [N(e.appId), e.shouldBeInstalled])),
    a = {};
  for (let t of e) {
    let e = N(t.appId);
    a[e] = r.has(e) ? !0 : (i.get(e) ?? n.has(e));
  }
  return a;
}
function fc(e) {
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
function pc({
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
  surface: S,
}) {
  let { t: C } = E([`common`, `games`, `unrealEngine`, `errors`]),
    ne = (0, q.useId)(),
    ie = (0, q.useRef)(a);
  ie.current = a;
  let T = vt(),
    D = me(),
    ae = D.getQueryData(Re.game(e.appId)),
    oe = D.getQueryData(Be.game(e.appId)),
    O = Ie(e.appId.namespaceId),
    k = e.appId.namespaceId === `ue`,
    se = rs(),
    ce = (0, q.useCallback)((e) => (O ? se(e) : e.title), [O, se]),
    le = oc(ae, oe),
    M = le.installSize <= 0,
    de = ae?.components ?? [],
    [P, pe] = (0, q.useState)(``),
    ge = bt(P),
    _e = lt((e) => e.desktopShortcutOnInstall),
    ve = lt((e) => e.setDesktopShortcutOnInstall),
    be = xi(ue(), e.appId),
    Se = be && _e,
    [Ce, we] = (0, q.useState)(le.downloadSize),
    [F, Te] = (0, q.useState)(le.installSize),
    [I, Ee] = (0, q.useState)(M),
    [R, De] = (0, q.useState)(de),
    [Oe, ke] = (0, q.useState)(ae !== void 0),
    [Ae, je] = (0, q.useState)(() => ({
      baseDownloadSize: ae?.baseDownloadSize,
      baseInstallSize: ae?.baseInstallSize,
    })),
    {
      selected: z,
      view: Me,
      pending: Ne,
      locked: Pe,
      groupErrors: Fe,
      seed: Le,
      toggle: V,
    } = ac(e.appId, R, () => ji(de)),
    [ze, He] = (0, q.useState)(!1),
    [Ue, We] = (0, q.useState)(null),
    [Ge, Ke] = (0, q.useState)(null),
    [qe, Ye] = (0, q.useState)(null),
    [W, Xe] = (0, q.useState)(null),
    [Ze, Qe] = (0, q.useState)(`settings`),
    [$e, et] = (0, q.useState)(``),
    [tt, nt] = us(),
    [rt, it] = (0, q.useState)(``),
    [at, ot] = (0, q.useState)(!1),
    [st, G] = (0, q.useState)(!1),
    [ct, ut] = (0, q.useState)({}),
    dt = (0, q.useRef)(new Set()),
    ft = (0, q.useRef)(z);
  (0, q.useEffect)(() => {
    ft.current = z;
  }, [z]);
  let { startInstall: pt, getManifestInfo: mt } = ja(),
    ht = Ve(e.appId.itemId),
    gt = h || fe(e, ht),
    K = N(e.appId),
    St = (0, q.useRef)(K),
    Ct = (0, q.useRef)(null);
  (0, q.useEffect)(() => {
    Qe(`settings`), et(``), it(``), ot(!1), G(!1), ut({}), dt.current.clear();
  }, [t, K]),
    rc(e.appId, t);
  let wt = (0, q.useMemo)(() => Vi(R, Me), [R, Me]),
    Tt = (0, q.useMemo)(() => wt.filter((e) => !e.invisible), [wt]),
    Et = (0, q.useCallback)((e) => e.isRequired || Pe.has(e.uniqueId), [Pe]),
    Dt = qs(R, Fe, ce),
    Ot = Dt.size > 0,
    kt = Tt.some((e) => !e.isRequired),
    At = O,
    jt = (0, q.useMemo)(() => {
      let e = Ae.baseInstallSize;
      return !O || e == null || e <= 0
        ? Tt
        : [
            {
              title: Zo,
              titleTranslate: !1,
              description: ``,
              isRequired: !0,
              uniqueId: Zo,
              isDefaultSelected: !0,
              tags: [],
              invisible: !1,
              installSize: e,
              downloadSize: Ae.baseDownloadSize ?? null,
            },
            ...Tt,
          ];
    }, [O, Ae.baseInstallSize, Ae.baseDownloadSize, Tt]),
    Mt = jt.filter((e) => e.isRequired || z.has(e.uniqueId)).length,
    Nt = (Ze === `modules` && !kt) || (Ze === `plugins` && !k) ? `settings` : Ze,
    Pt = _t().data,
    Ft = B((e) => e.catalog),
    It = H((e) => e.states),
    J = (0, q.useMemo)(() => ga(e, Pt ?? [], Ft, It), [e, Pt, Ft, It]),
    Lt = J.length > 0,
    Rt = (u ?? []).map(N).sort().join(`,`),
    zt = (0, q.useMemo)(() => new Set(Rt ? Rt.split(`,`) : []), [Rt]),
    Bt = (0, q.useMemo)(
      () => J.filter((e) => zt.has(N(e.appId))).map((e) => fe(e, Ft[e.appId.itemId])),
      [J, zt, Ft],
    ),
    { data: Vt, isLoading: Ht } = he({
      queryKey: [`dlc-manifest-sizes`, K, ...J.map((e) => N(e.appId))],
      queryFn: () =>
        L(`get_dlc_manifest_sizes`, { parentAppId: e.appId, items: J.map((e) => e.appId) }),
      enabled: t && Lt,
      staleTime: 0,
    }),
    {
      plugins: Ut,
      isLoading: Wt,
      items: Gt,
      selectedSizes: Kt,
      totalsPending: qt,
    } = Xs(e.appId, t && k, ct),
    Jt = Ut.length > 0,
    { data: Yt, isLoading: Xt } = he({
      queryKey: [`dlc-config`, K],
      queryFn: () => L(`get_app_configuration`, { parentAppId: e.appId }),
      enabled: t && (Lt || k),
      staleTime: 0,
    }),
    Zt = Xo(Vt, Ht),
    { defaultOnKeys: Qt, latchId: $t } = tc(t, e, J, Ft),
    [en, tn] = (0, q.useState)(null),
    nn = Lt && ($t === null || en !== $t),
    rn = (0, q.useMemo)(() => {
      let e = {};
      for (let t of Vt ?? []) e[N(t.appId)] = t.installSize ?? 0;
      return e;
    }, [Vt]),
    an = (0, q.useMemo)(() => {
      let e = {};
      for (let t of Vt ?? []) e[N(t.appId)] = t.downloadSize ?? 0;
      return e;
    }, [Vt]),
    [on, sn] = (0, q.useState)({}),
    cn = (0, q.useRef)(new Set());
  (0, q.useEffect)(() => {
    cn.current = new Set();
  }, [K]),
    (0, q.useEffect)(() => {
      t
        ? (sn((e) => {
            let t = dc(J, Yt, Qt, zt);
            for (let n of cn.current) n in t && n in e && (t[n] = e[n]);
            return t;
          }),
          tn($t))
        : ((cn.current = new Set()), tn(null));
    }, [t, J, Yt, Qt, $t, zt]),
    (0, q.useEffect)(() => {
      if (!t || !Jt) return;
      let e = new Map((Yt ?? []).map((e) => [N(e.appId), e.shouldBeInstalled]));
      ut((t) => {
        let n = {};
        for (let r of Ut) {
          let i = N(r.appId);
          n[i] = dt.current.has(i) ? (t[i] ?? r.defaultSelected) : (e.get(i) ?? r.defaultSelected);
        }
        return n;
      });
    }, [t, Jt, Ut, Yt]);
  let ln = (0, q.useCallback)((e, t) => {
      dt.current.add(e), ut((n) => ({ ...n, [e]: !t }));
    }, []),
    un = (0, q.useCallback)((e) => {
      cn.current.add(e), sn((t) => ({ ...t, [e]: !t[e] }));
    }, []),
    dn = J.map((e) => N(e.appId)).filter((e) => Zt(e).selectable),
    fn = dn.length > 0 && dn.every((e) => on[e]),
    pn = (e) => {
      for (let e of dn) cn.current.add(e);
      sn((t) => ({ ...t, ...Object.fromEntries(dn.map((t) => [t, e])) }));
    },
    mn = m ? (on[N(m.appId)] ?? zt.has(N(m.appId))) : !1,
    hn = (0, q.useMemo)(() => {
      let e = 0;
      for (let t of J) {
        let n = N(t.appId);
        on[n] && (e += rn[n] ?? 0);
      }
      return e;
    }, [J, on, rn]),
    gn = (0, q.useMemo)(() => {
      let e = 0;
      for (let t of J) {
        let n = N(t.appId);
        on[n] && (e += an[n] ?? 0);
      }
      return e;
    }, [J, on, an]),
    _n = (0, q.useCallback)(
      (e) => {
        let t = V(e),
          n = Ei(R, Array.from(t), Ae);
        we(n.downloadSize), Te(n.installSize);
      },
      [V, R, Ae],
    );
  (0, q.useEffect)(() => {
    let e = Hi(Me);
    !e ||
      e.installSize <= 0 ||
      (we(e.downloadSize),
      Te(e.installSize),
      He(!1),
      Ee(!1),
      Xe((e) => (e === `unresolved` ? null : e)));
  }, [Me]);
  let vn = (0, q.useCallback)(
      (t, n, r) => {
        let { selectedTags: a, estimate: o } = fc(r),
          s = Be.game(e.appId, a),
          c = (e) => {
            we(e.downloadSize),
              Te(e.installSize),
              He(o),
              e.installSize <= 0 && Xe(`unresolved`),
              Ee(!1);
          },
          l = D.getQueryData(s);
        l !== void 0 && l.installSize > 0
          ? c(l)
          : (Ee(!0),
            mt(e.appId, a, `install_dialog`)
              .then((e) => {
                e.installSize > 0 && D.setQueryData(s, e), St.current === t && c(e);
              })
              .catch((r) => {
                i(`warn`, `Install.ManifestFallbackFailed`, `manifest fallback failed`, {
                  ...j(r),
                  reason: n,
                  app_id: N(e.appId),
                  context: { error: r },
                }),
                  St.current === t && (Xe(Os(r, { platformIsFinal: O }) ?? `unresolved`), Ee(!1));
              }));
      },
      [K, mt, D, O],
    ),
    yn = (0, q.useCallback)(
      (t) => {
        let n = (n) => {
            if ((ke(!0), n?.components && n.components.length > 0)) {
              De(n.components),
                je({ baseDownloadSize: n.baseDownloadSize, baseInstallSize: n.baseInstallSize });
              let r = sc(n.components, ie.current);
              Le(r, null, cc(n.components, ie.current));
              let a = Ei(n.components, r, n);
              a.installSize > 0
                ? (we(a.downloadSize), Te(a.installSize), He(!1), Ee(!1))
                : (i(
                    `warn`,
                    `Install.ComponentSizesMissing`,
                    `SD components have null sizes, falling back to manifest`,
                    { app_id: N(e.appId) },
                  ),
                  vn(t, `sd-null-sizes`, { kind: `selection`, tags: Mi(r, n.components) }));
            } else De([]), vn(t, `no-sd-components`, { kind: `whole-build` });
          },
          r = D.getQueryData(Re.game(e.appId));
        r === void 0
          ? (Ee(!0),
            ke(!1),
            L(`get_selective_download_info`, { appId: e.appId, purpose: `install_dialog` })
              .then((e) => {
                St.current === t && n(e);
              })
              .catch((n) => {
                if (
                  (i(`warn`, `Install.ComponentInfoFailed`, `SD info unavailable`, {
                    ...j(n),
                    app_id: N(e.appId),
                    context: { error: n },
                  }),
                  St.current !== t)
                )
                  return;
                let r = Os(n, { platformIsFinal: O });
                r === null ? (ke(!0), Xe(`unresolved`), Ee(!1)) : (Xe(r), Ee(!1));
              }))
          : n(r);
      },
      [K, vn, D, O, Le],
    );
  (0, q.useEffect)(() => {
    St.current = K;
    let n = K;
    if (t) {
      if ((Xe(null), !P)) {
        let t = O ? Je(D) : Promise.resolve([]);
        Promise.all([L(`get_settings`), t])
          .then(([t, r]) => {
            if (St.current !== n) return;
            let i = xt(e.appId, t, r, ye.getState().installDirDefaults);
            pe((e) => e || i);
          })
          .catch((e) => {
            i(`warn`, `Install.DefaultDirLoadFailed`, `get_settings failed`, {
              ...j(e),
              context: { error: A(e) },
            });
          });
      }
      yn(n);
    }
  }, [t, K, D, O, yn]);
  let bn = (0, q.useCallback)(() => {
    Xe(null),
      D.removeQueries({ queryKey: Re.game(e.appId) }),
      D.removeQueries({ queryKey: Be.game(e.appId) }),
      yn(St.current);
  }, [K, D, yn]);
  (0, q.useEffect)(() => {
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
            if (r || N(e.payload.appId) !== K) return;
            let t = e.payload.info.components;
            if (t.length === 0) return;
            let n = ft.current,
              i = Array.from(
                Ai(
                  t,
                  t.filter((e) => e.isRequired || n.has(e.uniqueId)).map((e) => e.uniqueId),
                ),
              );
            De(t),
              je({
                baseDownloadSize: e.payload.info.baseDownloadSize,
                baseInstallSize: e.payload.info.baseInstallSize,
              }),
              Le(i, i);
            let a = Ei(t, i, e.payload.info);
            we(a.downloadSize), Te(a.installSize), Xe(a.installSize <= 0 ? `unresolved` : null);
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
  }, [t, K, Le]),
    (0, q.useEffect)(() => {
      if (!t || !P) {
        We(null), Ke(null);
        return;
      }
      let e = !1,
        n = setTimeout(() => {
          L(`get_disk_free_space`, { path: P })
            .then((t) => {
              e || We(t);
            })
            .catch((t) => {
              i(`warn`, `Install.FreeSpaceQueryFailed`, `get_disk_free_space failed`, {
                ...j(t),
                context: { error: A(t) },
              }),
                e || We(null);
            })
            .finally(() => {
              e || Ke(P);
            });
        }, 300);
      return () => {
        (e = !0), clearTimeout(n);
      };
    }, [t, P]),
    (0, q.useEffect)(() => {
      if (!t || !P) {
        Ye(null);
        return;
      }
      Ye(null);
      let e = setTimeout(() => {
        L(`check_install_location_writable`, { path: P })
          .then(Ye)
          .catch(() => Ye(null));
      }, 300);
      return () => clearTimeout(e);
    }, [t, P]);
  let xn = (0, q.useMemo)(() => Ki(z, R, Me, Ne), [z, R, Me, Ne]),
    Sn = R.length > 0 ? xn : null,
    { data: Cn } = he({
      queryKey: [`install-path-depth`, K, Sn],
      queryFn: () => L(`get_install_path_depth`, { appId: e.appId, selectedTags: Sn }),
      enabled: t && !I && Oe && W === null,
      staleTime: 1 / 0,
      retry: !1,
    }),
    wn = cs(P, Cn),
    Tn = F + hn + Kt.install,
    En = Ce + gn + Kt.download,
    Dn = qi(Ue, Tn) && !ze,
    On = Ue !== null && Tn > 0 && !Dn && Tn > Ue * 0.9,
    kn = t && P !== `` && Ge === P,
    An = qe === `notWritable`,
    jn = qe === `unavailable`,
    Mn = An || jn,
    Nn = nn || (Qt.size > 0 && Xt) || (k && Wt) || (Jt && Xt),
    Pn = (0, q.useRef)(null),
    Fn = (0, q.useCallback)(() => ((Pn.current ??= crypto.randomUUID()), Pn.current), []),
    In = (0, q.useRef)(!1),
    Ln = (0, q.useRef)(!1),
    Rn = (0, q.useCallback)(() => {
      if (Ln.current || I || W !== null || F <= 0) return;
      Ln.current = !0;
      let t = kn ? Ue : null;
      o(`Game.InstallDialogShown`, {
        ...xe(e.appId),
        operation_id: Fn(),
        result: `succeeded`,
        reason: null,
        has_enough_space: t === null ? null : !Dn,
        required_bytes: F,
        free_bytes: t,
        has_selective_download: R.length > 0,
      });
    }, [I, W, F, kn, Ue, Dn, R.length, e.appId, Fn]),
    zn = (0, q.useCallback)(
      (t, n) => {
        In.current ||
          ((In.current = !0),
          Rn(),
          o(`User.GameInstallDialogClosed`, {
            ...xe(e.appId),
            operation_id: Fn(),
            result: t,
            reason: n,
          }));
      },
      [e.appId, Fn, Rn],
    ),
    Bn = (0, q.useCallback)(() => {
      zn(
        `cancelled`,
        ss({
          isLoading: I || Nn,
          loadError: W,
          installBlocked: v,
          insufficientSpace: Dn,
          locationUnavailable: jn,
          locationNotWritable: An,
        }),
      ),
        r();
    }, [zn, I, Nn, W, v, Dn, jn, An, r]),
    Vn = (0, q.useCallback)(async () => {
      let t = Ct.current,
        n = Fn();
      zn(`confirmed`, null), c?.(), r();
      let a = (e) => (on[e] ?? !1) && Zt(e).selectable,
        o = J.filter((e) => a(N(e.appId))).map((e) => e.appId),
        s = () =>
          !t || t.isCurrent()
            ? !1
            : (i(
                `debug`,
                `Install.RequestTakenOver`,
                `An install dialog confirm stood down for a later install request`,
                { app_id: K },
              ),
              l?.(),
              !0);
      if (s()) return;
      if (Lt) {
        let t = J.map((e) => ({ appId: e.appId, shouldBeInstalled: a(N(e.appId)) }));
        try {
          let n = await U.setAppConfiguration(e.appId, t, !1);
          if (n.status === `error`) throw n.error;
        } catch (e) {
          i(`debug`, `Install.AddonSelectionSaveFailed`, `Failed to persist add-on selection`, {
            ...j(e),
            context: { error: e },
          });
        }
      }
      if (s()) return;
      let u = Ut.filter((e) => dt.current.has(N(e.appId))).map((e) => ({
        appId: e.appId,
        shouldBeInstalled: ct[N(e.appId)] ?? e.defaultSelected,
      }));
      if (u.length > 0)
        try {
          let t = await U.setAppConfiguration(e.appId, u, !1);
          if (t.status === `error`) throw t.error;
        } catch (e) {
          i(
            `debug`,
            `Install.EnginePluginSelectionSaveFailed`,
            `Failed to persist engine-plugin selection`,
            { ...j(e), context: { error: e } },
          );
        }
      if (s() || (sa(e) && (await ca(e.appId, { autoUpdate: st }, D)), s())) return;
      at && Co.arm(K);
      let d = pt(e, P, R.length > 0 ? xn : void 0, {
        createShortcut: Se,
        hasSelectiveDownload: R.length > 0,
        operationId: n,
        secondaryActions: o,
        surface: S,
      });
      t?.release();
      let f = await d;
      at && !f && Co.clear(K), f || l?.(), f && Se && (await Si(e.appId, gt));
    }, [e, P, Se, gt, xn, R, pt, r, c, l, Lt, J, on, Zt, Jt, Ut, ct, at, st, O, K, Fn, zn, S]),
    Hn = (0, q.useCallback)(async () => {
      let e = Oa(K);
      Ct.current = e;
      try {
        await Vn();
      } finally {
        e.release();
      }
    }, [K, Vn]);
  (0, q.useEffect)(() => {
    t
      ? Ln.current ||
        I ||
        (W === null
          ? kn && Rn()
          : ((Ln.current = !0),
            o(`Game.InstallDialogShown`, {
              ...xe(e.appId),
              operation_id: Fn(),
              result: `failed`,
              reason: os(W),
              has_enough_space: null,
              required_bytes: null,
              free_bytes: null,
              has_selective_download: R.length > 0,
            })))
      : ((Ln.current = !1), (In.current = !1), (Pn.current = null), Xe(null));
  }, [t, I, W, kn, Rn, R.length, e.appId, Fn]);
  let Un = (0, q.useCallback)(async () => {
      try {
        let e = { directory: !0 };
        P && (e.defaultPath = P);
        let t = await yt(e);
        t && typeof t == `string` && pe(t);
      } catch {}
    }, [P]),
    Wn = (e) =>
      I
        ? C(`games:installDialog.calculating`)
        : W === null
          ? T(e)
          : C(`games:installDialog.unavailable`),
    Gn = I || (qt && W === null),
    Kn = (e) => (Gn ? C(`games:installDialog.calculating`) : Wn(e)),
    qn =
      Lt &&
      (0, X.jsxs)(as, {
        title: C(`games:installDialog.addonsTitle`),
        tabbed: At,
        defaultOpen: Bt.length > 0,
        summary: hn > 0 ? T(hn) : void 0,
        "data-testid": `install-dialog-addons`,
        children: [
          Bt.length === 0 &&
            (0, X.jsx)(d, {
              variant: `body-sm`,
              color: `secondary`,
              as: `p`,
              children: C(`games:installDialog.addonsChooseHint`),
            }),
          nn &&
            (0, X.jsx)(d, {
              variant: `body-sm`,
              color: `secondary`,
              as: `p`,
              "data-testid": s.installDialog.addonsLoading,
              children: C(`games:installDialog.addonsLoading`),
            }),
          !nn &&
            dn.length > 1 &&
            (0, X.jsxs)(`div`, {
              className: `${Y.row} ${Y.selectAllRow}`,
              children: [
                (0, X.jsx)(`div`, {
                  className: Y.rowText,
                  children: (0, X.jsx)(`label`, {
                    className: Y.rowLabel,
                    htmlFor: lc,
                    children: (0, X.jsx)(d, {
                      variant: `body-sm`,
                      as: `span`,
                      children: C(`games:installDialog.addonsSelectAll`),
                    }),
                  }),
                }),
                (0, X.jsx)(`div`, {
                  className: Y.rowControl,
                  children: (0, X.jsx)(w, {
                    checked: fn,
                    onChange: pn,
                    size: `sm`,
                    id: lc,
                    "aria-label": C(`games:installDialog.addonsSelectAll`),
                    "data-testid": s.installDialog.addonsSelectAll,
                  }),
                }),
              ],
            }),
          (nn ? [] : J).map((e) => {
            let t = N(e.appId),
              n = fe(e, Ft[e.appId.itemId]),
              r = Zt(t);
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
                          htmlFor: uc(t),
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
                        (0, X.jsx)(w, {
                          checked: on[t] ?? !1,
                          onChange: () => un(t),
                          size: `sm`,
                          id: uc(t),
                          "aria-label": C(`games:addons.toggle`, { title: n }),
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
      Bt.length > 0 &&
      (0, X.jsx)(d, {
        variant: `body-sm`,
        color: `secondary`,
        as: `p`,
        "data-testid": `install-dialog-addon-requires-base`,
        children: C(`games:installDialog.addonRequiresBase`, { addon: Bt.join(`, `), game: gt }),
      }),
    Yn =
      O &&
      (0, X.jsxs)(`div`, {
        className: Y.options,
        children: [
          (0, X.jsx)(f, {
            checked: at,
            onClick: () => ot((e) => !e),
            label: C(`unrealEngine:install.autoLaunchLabel`),
            "data-testid": `install-dialog-auto-launch`,
          }),
          (0, X.jsx)(f, {
            checked: st,
            onClick: () => G((e) => !e),
            label: C(`unrealEngine:install.autoUpdateLabel`),
            "data-testid": `install-dialog-auto-update`,
          }),
        ],
      }),
    Xn = (0, X.jsx)(Vs, {
      mode: `install`,
      plugins: Gt,
      query: rt,
      viewMode: tt,
      onToggle: (e, t) => ln(e, !t),
      onGetMore: x,
      className: `${Y.panelStack} ${Y.scrollGutter}`,
    }),
    Zn =
      At &&
      (0, X.jsx)(Qs, {
        moduleCards: jt,
        selectedIds: z,
        formatModuleTotal: Wn,
        onOpenModules: kt ? () => Qe(`modules`) : void 0,
        plugins: k ? { items: Gt, onOpen: () => Qe(`plugins`) } : void 0,
      }),
    Qn = (0, X.jsxs)(`div`, {
      className: Y.field,
      children: [
        (0, X.jsxs)(`div`, {
          className: Y.pathRow,
          children: [
            (0, X.jsx)(y, {
              className: Y.pathInput,
              label: C(`games:installDialog.installLocation`),
              value: ge,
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
              children: C(`games:actions.browse`),
            }),
          ],
        }),
        An &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `critical`,
            as: `p`,
            "data-testid": `install-dialog-location-not-writable`,
            children: C(`games:installDialog.locationNotWritable`),
          }),
        jn &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `critical`,
            as: `p`,
            "data-testid": `install-dialog-location-unavailable`,
            children: C(`games:installDialog.locationUnavailable`),
          }),
        !Mn &&
          wn &&
          Cn?.pathLimit != null &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `warning`,
            as: `p`,
            "data-testid": `install-dialog-location-too-long`,
            children: C(`games:installDialog.locationTooLong`, { limit: Cn.pathLimit }),
          }),
      ],
    }),
    $n =
      be &&
      (0, X.jsx)(w, {
        checked: _e,
        onChange: ve,
        label: C(`games:installDialog.createShortcut`),
        "data-testid": `install-dialog-shortcut`,
      }),
    er = (e) => {
      let t = ce(e),
        n = Et(e);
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
                    n && (0, X.jsx)(b, { label: C(`games:installDialog.requiredTag`), size: `sm` }),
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
                    children: T(e.installSize),
                  }),
                (0, X.jsx)(w, {
                  size: `sm`,
                  checked: n || z.has(e.uniqueId),
                  disabled: n,
                  onChange: () => _n(e.uniqueId),
                  "aria-label": C(
                    n
                      ? `games:selectiveInstall.requiredAria`
                      : `games:selectiveInstall.componentAria`,
                    { title: t },
                  ),
                  "data-forced": !e.isRequired && Pe.has(e.uniqueId),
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
            Ks,
            {
              comp: e.comp,
              title: ce(e.comp),
              row: Gi(e.comp) ? null : er(e.comp),
              error: Dt.get(e.comp.uniqueId) ?? null,
              children: e.children.map(tr),
            },
            e.comp.uniqueId,
          )
        : er(e.comp),
    nr = Ui(Tt).map(tr),
    rr =
      kt &&
      (0, X.jsx)(as, {
        title: C(`games:installDialog.optionsTitle`),
        defaultOpen: !1,
        summary: !I && W === null && F > 0 ? T(F) : void 0,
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
              children: C(`unrealEngine:install.modulesHint`),
            }),
            (0, X.jsx)(d, {
              variant: `body-sm`,
              color: `secondary`,
              as: `span`,
              className: Y.modulesCount,
              "data-testid": `install-dialog-modules-count`,
              children: C(`unrealEngine:install.modulesSelected`, {
                selected: Mt,
                total: jt.length,
              }),
            }),
          ],
        }),
        (0, X.jsx)(Es, {
          components: jt,
          selectedIds: z,
          lockedIds: Pe,
          onToggle: _n,
          query: $e,
          installFilter: void 0,
          viewMode: tt,
          emptyMessage: (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `secondary`,
            as: `p`,
            "data-testid": `install-dialog-modules-no-match`,
            children: C(`unrealEngine:install.modulesNoMatch`, { query: $e.trim() }),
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
                    O && (0, X.jsx)(te, { width: 20, height: 20, className: Y.sizeIcon }),
                    (0, X.jsx)(d, {
                      variant: O ? `ui-md` : `body-sm`,
                      color: `secondary`,
                      as: `span`,
                      children: C(`games:installDialog.downloadSize`),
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
                    O && (0, X.jsx)(re, { width: 20, height: 20, className: Y.sizeIcon }),
                    (0, X.jsx)(d, {
                      variant: O ? `ui-md` : `body-sm`,
                      color: `secondary`,
                      as: `span`,
                      children: C(`games:installDialog.requiredSpace`),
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
                (0, X.jsx)(ee, {
                  indeterminate: !0,
                  size: `sm`,
                  className: Y.sizingProgress,
                  "aria-label": C(`games:installDialog.calculating`),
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
                  children: C(`common:actions.cancel`),
                }),
                (0, X.jsx)(p, {
                  variant: `primary`,
                  size: `md`,
                  onClick: () => void Hn(),
                  disabled: I || Nn || W !== null || Dn || Mn || v || Ot,
                  "aria-describedby": v ? ne : void 0,
                  "data-testid": `install-dialog-confirm`,
                  children: C(`games:actions.install`),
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
            id: ne,
            "data-testid": s.installDialog.installBlocked,
            children: C(`games:installDialog.alreadyInstalledOrInstalling`),
          }),
        Ot &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `critical`,
            as: `p`,
            "data-testid": s.selectiveDownload.selectionError,
            children: Array.from(Dt.values()).join(` `),
          }),
        !I &&
          W !== null &&
          (0, X.jsxs)(`div`, {
            className: Y.sizingError,
            children: [
              (0, X.jsx)(d, {
                variant: `body-sm`,
                color: `critical`,
                as: `p`,
                "data-testid": `install-dialog-manifest-error`,
                children: C(
                  W === `refused`
                    ? `games:tooltip.downloadNotPermitted`
                    : W === `notReleased`
                      ? `errors:byCode.ARTIFACT_NOT_RELEASED`
                      : W === `platformUnavailable`
                        ? `errors:byCode.PLATFORM_UNAVAILABLE`
                        : `games:installDialog.downloadInfoError`,
                ),
              }),
              W === `unresolved` &&
                (0, X.jsx)(p, {
                  variant: `secondary`,
                  size: `sm`,
                  onClick: bn,
                  "data-testid": s.installDialog.sizingRetry,
                  children: C(`common:actions.retry`),
                }),
            ],
          }),
        !I &&
          W === null &&
          Dn &&
          Ue !== null &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `critical`,
            as: `p`,
            "data-testid": `install-dialog-disk-insufficient`,
            children: C(`games:installDialog.notEnoughSpace`, {
              required: T(Tn),
              available: T(Ue),
            }),
          }),
        !I &&
          W === null &&
          On &&
          Ue !== null &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `warning`,
            as: `p`,
            "data-testid": `install-dialog-disk-tight`,
            children: C(`games:installDialog.tightSpace`, { available: T(Ue) }),
          }),
      ],
    });
  return (0, X.jsx)(_, {
    isOpen: t,
    onClose: Bn,
    title:
      m && mn
        ? C(`games:installDialog.titleWithAddon`, { addon: m.name, title: gt })
        : C(`games:installDialog.title`, { title: gt }),
    size: At ? `xl` : void 0,
    variant: At ? `spacious` : void 0,
    height: At ? ls : void 0,
    bodyScroll: !At,
    footer: ar,
    "data-testid": `install-dialog`,
    children: (0, X.jsx)(`div`, {
      className: Y.body,
      children: At
        ? (0, X.jsx)($s, {
            value: Nt,
            onChange: Qe,
            title: gt,
            settings: (0, X.jsxs)(`div`, {
              className: Y.panelStack,
              children: [Jn, g, Zn, Qn, Yn, $n, qn],
            }),
            modules: ir,
            modulesDisabled: !kt,
            plugins: k ? Xn : void 0,
            moduleQuery: $e,
            onModuleQueryChange: et,
            pluginQuery: rt,
            onPluginQueryChange: it,
            viewMode: tt,
            onViewModeChange: nt,
          })
        : (0, X.jsxs)(X.Fragment, { children: [Jn, g, Qn, Yn, $n, rr, qn] }),
    }),
  });
}
var mc = {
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
function hc({
  appId: e,
  components: t,
  installedTags: n,
  base: r,
  installed: i = !1,
  locked: a = !1,
  lockedSelection: o,
}) {
  let s = (0, q.useMemo)(() => Pi(t, n), [t, n]),
    c = i && s === null,
    l = (0, q.useMemo)(() => {
      if (i) return Ii(t, s);
      let e = new Set();
      if (s) for (let t of s) e.add(t);
      else for (let n of t) (n.isRequired || n.isDefaultSelected) && e.add(n.uniqueId);
      return Ai(t, e);
    }, [t, s, i]),
    {
      selected: u,
      view: d,
      pending: f,
      locked: p,
      groupErrors: m,
      seed: h,
      toggle: g,
    } = ac(e, t, () => l);
  (0, q.useEffect)(() => {
    let e = s ? Array.from(s) : i ? [] : null;
    h(l, e);
  }, [l, s, i, h]);
  let _ = a && o ? o : u,
    v = (0, q.useCallback)(
      (e) => {
        g(e);
      },
      [g],
    ),
    y = qs(t, m, (e) => e.title),
    b = y.size > 0,
    x = (0, q.useCallback)(() => Ki(u, t, d, f), [u, t, d, f]),
    S = (0, q.useMemo)(() => Vi(t, d), [t, d]),
    C = (0, q.useMemo)(() => new Set(t.filter((e) => !e.invisible).map((e) => e.uniqueId)), [t]),
    w = (0, q.useMemo)(() => {
      if (!s) return !0;
      let e = [...u].filter((e) => C.has(e)),
        t = [...s].filter((e) => C.has(e));
      return e.length !== t.length || e.some((e) => !s.has(e));
    }, [u, s, C]),
    { totalInstallSize: ee, totalDownloadSize: te } = (0, q.useMemo)(() => {
      let e = (a ? null : Hi(d)) ?? Ei(S, Array.from(_), r);
      return { totalInstallSize: e.installSize, totalDownloadSize: e.downloadSize };
    }, [S, _, r, d, a]),
    {
      addDownloadSize: ne,
      netDiskChange: re,
      hasRemovals: ie,
      removedIds: T,
    } = (0, q.useMemo)(() => {
      if (!s)
        return { addDownloadSize: 0, netDiskChange: 0, hasRemovals: c, removedIds: new Set() };
      let e = [],
        t = [];
      for (let t of _) C.has(t) && !s.has(t) && e.push(t);
      for (let e of s) C.has(e) && !_.has(e) && t.push(e);
      let n = Ei(S, e),
        r = Ei(S, t);
      return {
        addDownloadSize: n.downloadSize,
        netDiskChange: n.installSize - r.installSize,
        hasRemovals: t.length > 0,
        removedIds: new Set(t),
      };
    }, [S, _, s, c, C]);
  return {
    selectedIds: _,
    requestedIds: u,
    toggle: v,
    sizedComponents: S,
    forcedIds: p,
    groupErrorMessages: y,
    hasGroupErrors: b,
    installTags: x,
    baselineUnknown: c,
    differsFromInstalled: w,
    totalInstallSize: ee,
    totalDownloadSize: te,
    addDownloadSize: ne,
    netDiskChange: re,
    hasRemovals: ie,
    removedIds: T,
  };
}
function gc({ selection: e, installed: t, removalWarning: n }) {
  let { t: r } = E(`games`),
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
        className: mc.footer,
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
      (0, X.jsx)(_c, { text: n, visible: f }),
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
function _c({ text: e, visible: t, className: n }) {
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
var vc = new Set();
function yc({
  components: e,
  selectedIds: t,
  onToggle: n,
  forcedIds: r = vc,
  groupErrorMessages: i,
  flat: a = !1,
  locked: o = !1,
  pendingIds: c,
}) {
  let { t: l } = E(`games`),
    u = vt(),
    f = (e) => {
      let i = e.isRequired || r.has(e.uniqueId);
      return (0, X.jsxs)(
        `div`,
        {
          className: mc.componentRow,
          "data-testid": s.selectiveDownload.component(e.uniqueId),
          children: [
            (0, X.jsxs)(`div`, {
              className: mc.componentTitle,
              children: [
                (0, X.jsxs)(`div`, {
                  className: mc.componentTitleRow,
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
                    className: mc.componentDescription,
                    children: e.description,
                  }),
              ],
            }),
            e.installSize != null &&
              (0, X.jsx)(d, {
                variant: `body-sm`,
                color: `secondary`,
                as: `span`,
                className: mc.componentSize,
                children: u(e.installSize),
              }),
            (0, X.jsx)(`span`, {
              className: mc.spinnerSlot,
              "aria-hidden": !c?.has(e.uniqueId),
              children:
                c?.has(e.uniqueId) &&
                (0, X.jsx)(ie, {
                  className: mc.spinner,
                  width: 14,
                  height: 14,
                  "data-testid": s.selectiveDownload.spinner(e.uniqueId),
                  "aria-label": l(`selectiveInstall.modifyingAria`, { title: e.title }),
                }),
            }),
            (0, X.jsx)(w, {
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
            Ks,
            {
              comp: e.comp,
              title: e.comp.title,
              row: Gi(e.comp) ? null : f(e.comp),
              error: i?.get(e.comp.uniqueId) ?? null,
              children: e.children.map(p),
            },
            e.comp.uniqueId,
          )
        : f(e.comp);
  return (0, X.jsx)(`div`, { className: mc.componentList, children: a ? e.map(f) : Ui(e).map(p) });
}
function bc(e) {
  return e == null ? null : M(e) && e.code === `NOT_FOUND` ? `notFound` : `failed`;
}
function xc(e) {
  let t = ae({
    mutationKey: [`manageDialog`, `openInstallLocation`],
    mutationFn: () => L(`open_install_location`, { appId: e }),
    meta: { errorReported: !0 },
    onError: (e) => {
      i(`warn`, `Library.Manage.InstallFolderOpenFailed`, `Failed to open install location`, {
        ...j(e),
        context: { error: e },
      });
    },
  });
  return { open: () => t.mutate(), opening: t.isPending, result: bc(t.error), reset: t.reset };
}
export {
  Pi as $,
  zt as $t,
  xo as A,
  nr as At,
  Ba as B,
  Un as Bt,
  Fo as C,
  Tr as Ct,
  Mo as D,
  mr as Dt,
  Ao as E,
  _r as Et,
  ao as F,
  tr as Ft,
  va as G,
  Ln as Gt,
  Ma as H,
  zn as Ht,
  co as I,
  Qn as It,
  aa as J,
  ln as Jt,
  la as K,
  hn as Kt,
  Fa as L,
  Vn as Lt,
  Ya as M,
  ir as Mt,
  Ja as N,
  $n as Nt,
  zo as O,
  ur as Ot,
  po as P,
  er as Pt,
  ji as Q,
  Vt as Qt,
  Ha as R,
  Hn as Rt,
  Uo as S,
  vr as St,
  Po as T,
  hr as Tt,
  ja as U,
  Tn as Ut,
  Ga as V,
  Rn as Vt,
  ha as W,
  vn as Wt,
  ta as X,
  Ut as Xt,
  oa as Y,
  sn as Yt,
  Ei as Z,
  Ht as Zt,
  ws as _,
  zr as _t,
  _c as a,
  Gt as an,
  hi as at,
  Jo as b,
  Mr as bt,
  pc as c,
  Qt as cn,
  bi as ct,
  As as d,
  Jt as dn,
  fi as dt,
  tn as en,
  zi as et,
  Ds as f,
  Wt as fn,
  Kr as ft,
  ds as g,
  Br as gt,
  Cs as h,
  Hr as ht,
  gc as i,
  Yt as in,
  gi as it,
  qa as j,
  rr as jt,
  Eo as k,
  or as kt,
  Ws as l,
  Xt as ln,
  pi as lt,
  Es as m,
  Gr as mt,
  xc as n,
  Zt as nn,
  Hi as nt,
  hc as o,
  Bt as on,
  mi as ot,
  ls as p,
  Yr as pt,
  ua as q,
  fn as qt,
  yc as r,
  qt as rn,
  xi as rt,
  mc as s,
  en as sn,
  yi as st,
  bc as t,
  $t as tn,
  Ri as tt,
  Vs as u,
  Kt as un,
  ui as ut,
  us as v,
  Ir as vt,
  jo as w,
  Er as wt,
  Ho as x,
  Sr as xt,
  Xo as y,
  Rr as yt,
  Ka as z,
  Bn as zt,
};
//# sourceMappingURL=useOpenInstallLocation.js.map
