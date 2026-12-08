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
      "assets/dist-js-BLD1JNE6.js",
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
  l as S,
  p as C,
  u as w,
} from "./eds.js";
import { Kt as ee, Lt as te, _t as ne, g as re, vt as T } from "./icons.js";
import { B as E, t as D } from "./EdsViewModeSelect.js";
import {
  A as O,
  At as ie,
  B as ae,
  C as oe,
  D as k,
  F as A,
  G as se,
  H as ce,
  K as le,
  L as ue,
  N as de,
  Nt as j,
  O as fe,
  P as pe,
  Pt as M,
  Q as me,
  T as N,
  Z as he,
  _ as ge,
  b as _e,
  d as ve,
  g as ye,
  k as be,
  lt as xe,
  w as Se,
} from "./notificationStore.js";
import { O as Ce, T as we, i as P, j as Te, k as F, n as I } from "./ipc.js";
import {
  B as Ee,
  I as L,
  J as De,
  M as Oe,
  P as ke,
  R as Ae,
  V as je,
  dt as R,
  ht as Me,
  j as Ne,
  l as Pe,
  mt as Fe,
  nt as Ie,
  p as Le,
  pt as Re,
  q as z,
  rt as B,
  u as ze,
  ut as Be,
  w as Ve,
  z as He,
} from "./useLaunchArgsPreview.js";
import { a as Ue, o as V, r as We, t as Ge } from "./productStateStore.js";
import { n as H } from "./bindings.js";
import { r as Ke } from "./unwrapResult.js";
import { n as qe } from "./useEngines.js";
import { S as Je, f as Ye, g as U, o as Xe, t as Ze, w as Qe, y as $e } from "./useBridge.js";
import {
  a as et,
  c as tt,
  n as nt,
  o as rt,
  r as it,
  s as at,
  t as ot,
  x as W,
} from "./downloadStore.js";
import { t as st } from "./useFeatureFlag.js";
import { r as ct } from "./uiStore.js";
import { a as lt, c as ut, i as dt, n as ft, o as pt, s as mt } from "./useGameLaunch.js";
import { p as ht, t as gt } from "./useLibrary.js";
import { t as _t } from "./useByteFormatters.js";
import { t as vt } from "./nativeDialog.js";
import { i as yt, t as bt } from "./engineInstallRoot.js";
import { i as xt, n as G } from "./useEnginePlugins.js";
var K = e(t(), 1);
async function St(e) {
  await e.unminimize(),
    await e.show(),
    await new Promise((e) => setTimeout(e, 0)),
    await e.setFocus();
}
async function Ct(e) {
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
  if (l) return await St(l), !0;
  try {
    await I(`open_shell_window`, { label: t, route: r, title: a, size: o, minSize: s });
  } catch (e) {
    return (
      i(`warn`, `App.DetachedWindow.CreateFailed`, `open_shell_window failed`, {
        ...M(e),
        context: { label: t, error: e },
      }),
      !1
    );
  }
  return !0;
}
async function wt(e) {
  if (!P()) return !1;
  let { WebviewWindow: t } = await n(
      async () => {
        let { WebviewWindow: e } = await import(`./webviewWindow.js`);
        return { WebviewWindow: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
    ),
    r = await t.getByLabel(e);
  return r ? (await St(r), !0) : !1;
}
var Tt = `downloads-window`,
  Et = 960,
  Dt = 720,
  Ot = 760,
  kt = 480,
  At = `/downloads-window?surface=downloads`,
  jt = `downloads-window-open-settings`,
  Mt = `downloads-window-open-downloads`,
  Nt = `downloads-window-open-library`,
  Pt = `downloads-window-open-develop`,
  Ft = `downloads-window-request-completed`,
  It = `downloads-window-completed-snapshot`,
  q = `downloads-window-recent-change`,
  Lt =
    typeof window < `u` &&
    new URLSearchParams(window.location.search).get(`surface`) === `downloads`;
function Rt() {
  return Lt;
}
async function zt() {
  return Ct({
    label: Tt,
    route: At,
    title: c.t(`pageTitle`, { ns: `downloads` }),
    defaultSize: { width: Et, height: Dt },
    minSize: { width: Ot, height: kt },
  });
}
async function Bt() {
  return wt(Tt);
}
async function Vt() {
  if (!P()) return;
  let { WebviewWindow: e } = await n(
      async () => {
        let { WebviewWindow: e } = await import(`./webviewWindow.js`);
        return { WebviewWindow: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
    ),
    t = await e.getByLabel(Tt);
  if (t)
    try {
      await t.destroy();
    } catch (e) {
      i(`warn`, `Download.Window.DestroyFailed`, `destroy failed, falling back to close`, {
        ...M(e),
        context: { error: e },
      });
      try {
        await t.close();
      } catch (e) {
        i(`warn`, `Download.Window.CloseFailed`, `close fallback also failed`, {
          ...M(e),
          context: { error: e },
        });
      }
    }
}
async function Ht() {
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
      ...M(e),
      context: { error: e },
    });
    try {
      await t.close();
    } catch (e) {
      i(`warn`, `Download.Window.CloseFailed`, `close fallback also failed`, {
        ...M(e),
        context: { error: e },
      });
    }
  }
}
async function Ut() {
  if (!P()) return;
  let { emit: e } = await n(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.p);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await e(jt);
}
async function Wt(e) {
  if (!P()) return null;
  let { listen: t } = await n(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.p);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(jt, () => e());
}
async function Gt() {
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
async function Kt(e) {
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
async function qt(e) {
  if (!P()) return;
  let { emit: t } = await n(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.p);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await t(Nt, { gameKey: e });
}
async function Jt(e) {
  if (!P()) return null;
  let { listen: t } = await n(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.p);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(Nt, (t) => {
    let n = t.payload?.gameKey;
    typeof n == `string` && n !== `` && e(n);
  });
}
async function Yt(e) {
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
async function Xt(e) {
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
async function Zt() {
  if (!P()) return;
  let { emit: e } = await n(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.p);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await e(Ft);
}
async function Qt(e) {
  if (!P()) return null;
  let { listen: t } = await n(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.p);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(Ft, () => e());
}
async function $t(e) {
  if (!P()) return;
  let { emit: t } = await n(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.p);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await t(It, e);
}
async function en(e) {
  if (!P()) return null;
  let { listen: t } = await n(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.p);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(It, (t) => {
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
var tn = Lt ? `detached` : `main`;
async function nn(e) {
  if (!P()) return;
  let { emit: t } = await n(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.p);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await t(q, { ...e, origin: tn });
}
function rn(e) {
  return Array.isArray(e) ? e.filter((e) => typeof e == `string` && e !== ``) : null;
}
async function an(e) {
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
    if (n && n.origin !== tn)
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
          let t = rn(n.keys);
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
function on(e) {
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
async function sn() {
  try {
    let { platform: e } = await n(
        async () => {
          let { platform: e } = await import(`./dist-js-BLD1JNE6.js`).then((e) => e.t);
          return { platform: e };
        },
        __vite__mapDeps([7, 2, 4, 5]),
      ),
      t = await e();
    if (t === `linux`) {
      ln();
      return;
    }
    let r = on(t);
    J.setState({ currentPlatform: r }), cn(r);
  } catch {}
}
function cn(e) {
  F.getState().hasInitializedPlatformDefault ||
    F.setState({ platformFilters: [e], hasInitializedPlatformDefault: !0 });
}
function ln() {
  F.getState().hasInitializedPlatformDefault ||
    F.setState({ platformFilters: [], hasInitializedPlatformDefault: !0 });
}
var un = { eaApp: `the EA app`, ubisoftConnect: `Ubisoft Connect` },
  dn = 500,
  fn = 0;
function pn() {
  return (0, K.useCallback)(() => {
    let e = performance.now();
    e - fn < dn || ((fn = e), I(`prefetch_exchange_code`).catch(() => {}));
  }, []);
}
var mn = new Set([`Update`, `Modify`, `Verify`]);
function hn(e) {
  let t = new Set();
  for (let n of [...e.queued, ...e.awaitingResume]) mn.has(n.kind) && t.add(n.appKey);
  return t;
}
function gn(e, t, n) {
  let r = et(e, n);
  if (
    (r && r.status !== `uninstalling` && (r.bytesDownloaded > 0 || r.bytesInstalled > 0)) ||
    (r && Je(r) !== null)
  )
    return !0;
  let i = (e) => e.appKey === n && mn.has(e.kind);
  return t.queued.some(i) || t.awaitingResume.some(i);
}
function _n(e, t) {
  let n = [];
  for (let r of e.values()) {
    if (r.status !== `paused`) continue;
    let e = O(r.appId);
    (r.bytesDownloaded > 0 || r.bytesInstalled > 0 || t.has(e)) && n.push(e);
  }
  return n;
}
function vn(e) {
  let t = [];
  for (let n of e.values()) n.status !== `uninstalling` && t.push(O(n.appId));
  return t;
}
var yn = new Set([`updating`, `verifying`, `repairing`]);
function bn(e) {
  return yn.has(e);
}
function xn(e) {
  return e && (bn(e) || e === `queued`) ? e : `installing`;
}
var Sn = new Set([...yn, `canResumeInstall`, `repairingPaused`, `installing`, `queued`]);
function Cn(e) {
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
    default:
      return e;
  }
}
function wn(e, t, n) {
  let r = new Set((e ?? []).map((e) => O(e.appId))),
    i = new Set(),
    a = new Map();
  for (let [e, n] of t)
    if (bn(n)) a.set(e, n);
    else if (r.has(e)) continue;
    else (n === `canResumeInstall` || n === `repairingPaused`) && i.add(e);
  for (let e of n) !r.has(e) && !a.has(e) && i.add(e);
  return { installedOrResumable: new Set([...r, ...i, ...a.keys()]), resumable: i, busy: a };
}
function Tn(e, t, n) {
  if (!e) return t;
  let r = new Set(t.installedOrResumable),
    i = new Map(t.busy);
  for (let t of e.installedOrResumable) {
    let e = n.get(t);
    !r.has(t) && e && (r.add(t), i.set(t, e));
  }
  return { installedOrResumable: r, resumable: t.resumable, busy: i };
}
function En(e, t) {
  return new Map(e.map((e) => [e, xn(t.get(e))]));
}
var Dn = `
`,
  On = `	`;
function kn(e) {
  let t = [];
  for (let n of new Set([...e.states.keys(), ...e.optimisticOverrides.keys()])) {
    let r = We(e, n);
    r !== `unknown` && Sn.has(r) && t.push(n + On + r);
  }
  return t.sort().join(Dn);
}
var An = new Set([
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
function jn(e) {
  let t = [];
  for (let n of new Set([...e.states.keys(), ...e.optimisticOverrides.keys()])) {
    let r = We(e, n);
    r !== `unknown` && An.has(r) && t.push(n);
  }
  return t.sort().join(Dn);
}
function Mn(e) {
  let t = [];
  for (let n of new Set([...e.states.keys(), ...e.optimisticOverrides.keys()]))
    We(e, n) !== `canInstall` && t.push(n);
  return t.sort().join(Dn);
}
function Nn(e) {
  let t = new Map();
  if (!e) return t;
  for (let n of e.split(Dn)) {
    let [e, r] = n.split(On);
    e && r && t.set(e, r);
  }
  return t;
}
function Pn(e) {
  return e ? e.split(Dn) : [];
}
function Fn() {
  let { data: e } = Xe(),
    t = V(kn),
    n = W((e) => _n(e.activeDownloads, hn(e.queueTopology)).join(Dn)),
    r = W((e) => vn(e.activeDownloads).join(Dn)),
    i = (0, K.useRef)(void 0);
  return (0, K.useMemo)(() => {
    if (!e) return;
    let a = Nn(t),
      o = Tn(i.current, wn(e, a, Pn(n)), En(Pn(r), a));
    return (i.current = o), o;
  }, [e, t, n, r]);
}
function In(e, { isVerify: t = !1 } = {}) {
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
function Ln(e, t) {
  return `downloads:${In(e, t)}`;
}
function Rn(e) {
  return Re(e.namespaceId);
}
function zn(e) {
  let t = e.split(`:`);
  if (t.length !== 3) return null;
  let [n, r, i] = t;
  return !n || !r || !i ? null : { namespaceId: n, itemId: r, appName: i };
}
function Bn(e) {
  let t = zn(e);
  return !t || !Re(t.namespaceId) ? null : t;
}
async function Vn(e) {
  let [{ developPathForAppId: t }, r] = await Promise.all([
    n(
      () => import(`./developPdpPath.js`),
      __vite__mapDeps([
        8, 9, 2, 10, 11, 4, 5, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28,
        29, 30, 31, 32, 33, 34, 35, 36, 7, 37, 38, 39, 40, 41, 42, 1, 3, 6, 43, 44, 45, 46, 47, 48,
        49, 50, 51,
      ]),
    ),
    e.namespaceId === `ue` ? Hn() : void 0,
  ]);
  return t(e, r);
}
async function Hn() {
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
      ...M(e),
    });
    return;
  }
}
var Un = `open`,
  Wn = `game`,
  Gn = `acquired`,
  Kn = [`pin`, `downloads`, `toast`, `deeplink`];
function qn(e) {
  return Kn.find((t) => t === e) ?? `deeplink`;
}
function Jn(e) {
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
function Yn(e) {
  return e.itemId
    ? e.appName
      ? `${e.namespaceId}:${e.itemId}:${e.appName}`
      : `${e.namespaceId}:${e.itemId}`
    : e.namespaceId;
}
function Xn(e) {
  let t = Jn(e.get(`open`) ?? e.get(`game`)),
    n = e.get(Gn) === `1`;
  return !t && !n ? null : { target: t, acquisition: n, trigger: qn(e.get(`src`)) };
}
var Zn = [Un, Wn, Gn, `src`];
function Qn(e, t = {}) {
  let n = new URLSearchParams({ [Un]: Yn(e) });
  return (
    t.acquisition && n.set(Gn, `1`),
    t.trigger && t.trigger !== `deeplink` && n.set(`src`, t.trigger),
    `/library?${n.toString()}`
  );
}
function $n(e, t = {}) {
  let n = Jn(e);
  return n ? Qn(n, t) : `/library`;
}
async function er() {
  if (P())
    try {
      await H.toastFocusLauncher();
    } catch (e) {
      i(`debug`, `Toast.MainWindowFocusFailed`, `Failed to focus main window`, {
        ...M(e),
        context: { error: e },
      });
    }
}
async function tr() {
  if (P()) {
    try {
      if (await H.socialFocusUndockedPanel()) return;
    } catch (e) {
      i(`debug`, `Toast.SocialPanelFocusFailed`, `social_focus_undocked_panel failed`, {
        ...M(e),
        context: { error: e },
      });
    }
    await er();
  }
}
async function nr(e) {
  if (e.socialActionQuery) {
    try {
      await I(`social_notification_actioned`, { query: e.socialActionQuery });
    } catch (e) {
      i(`debug`, `Toast.SocialActionReportFailed`, `social_notification_actioned failed`, {
        ...M(e),
        context: { error: e },
      });
    }
    await tr();
  } else await er();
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
function rr(e, t, n) {
  let r = t?.find((t) => O(t.appId) === e);
  if (!r) return null;
  let i = n[r.appId.itemId]?.mainGameItem?.id;
  if (!i) return null;
  let a = t?.find((e) => n[e.appId.itemId]?.id === i);
  return a ? O(a.appId) : null;
}
function ir(e, t, n) {
  let r = t?.find((t) => O(t.appId) === e);
  return r && be(n[r.appId.itemId]) ? e : (rr(e, t, n) ?? e);
}
var ar = (e, t) => (n) => {
  i(A(n) ? `warn` : `error`, e, `failed to ${t} download history`, {
    ...M(n),
    context: { error: j(n) },
  });
};
function or(e, t) {
  let n = new Set(t.map((e) => e.key));
  return [...t, ...e.filter((e) => !n.has(e.key))];
}
var sr = { history: [], accountId: null },
  cr = a()(
    Te(
      (e, t) => ({
        ...sr,
        archive: (n) => {
          n.length !== 0 &&
            (e((e) => ({ history: or(e.history, n) })),
            Ke(H.archiveDownloadHistory(t().accountId, n)).catch(
              ar(`Download.HistoryArchiveFailed`, `archive`),
            ));
        },
        clearHistory: () => {
          e({ history: [] }),
            Ke(H.clearDownloadHistory(t().accountId)).catch(
              ar(`Download.HistoryClearFailed`, `clear`),
            );
        },
        setAccountId: (t) => e({ accountId: t }),
        setHistory: (t) => e({ history: t }),
        mirrorArchived: (t) => {
          t.length !== 0 && e((e) => ({ history: or(e.history, t) }));
        },
      }),
      { name: `download-history-store` },
    ),
  );
function lr(e) {
  return {
    key: e.key,
    completedAt: e.completedAt,
    titleCache: e.titleCache ?? void 0,
    imageUrlCache: e.imageUrlCache ?? null,
    source: e.source ?? void 0,
    listingUid: e.listingUid ?? void 0,
  };
}
var ur = 0;
async function dr(e) {
  let t = ++ur;
  cr.setState({ history: [], accountId: e });
  try {
    let n = await H.getDownloadHistory(e);
    if (t !== ur) return;
    cr.setState({ history: n.status === `ok` ? n.data.map(lr) : [], accountId: e });
  } catch {
    if (t !== ur) return;
    i(`debug`, `Download.HistoryLoadFailed`, `Failed to load download history`);
  }
}
function fr() {
  let e = de((e) => e.accountId);
  (0, K.useEffect)(() => {
    dr(e);
  }, [e]);
}
function pr(e) {
  nn(e).catch((t) => {
    i(`warn`, `Download.Window.ListEditBroadcastFailed`, `list edit broadcast failed`, {
      context: { kind: e.kind, error: j(t) },
    });
  });
}
function mr(e) {
  switch (e.kind) {
    case `archived`:
      cr.getState().mirrorArchived(e.entries),
        W.getState().removeCompletedKeys(e.entries.map((e) => e.key));
      return;
    case `removed`:
      W.getState().removeCompletedKeys(e.keys);
      return;
    case `history-cleared`:
      cr.getState().setHistory([]);
      return;
  }
}
function hr() {
  (0, K.useEffect)(() => {
    let e = !1,
      t = null;
    return (
      an(mr)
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
function gr(e) {
  return e.startsWith(`ue:`);
}
var _r = {
  componentListUnavailable: `COMPONENT_LIST_UNAVAILABLE`,
  importedSelectionUnavailable: `IMPORTED_SELECTION_UNAVAILABLE`,
  driveCorrupt: `INSTALL_DRIVE_CORRUPT`,
  filesStayDamaged: `FILES_STAY_DAMAGED`,
  folderNotWritable: `INSTALL_FOLDER_NOT_WRITABLE`,
};
function vr(e) {
  return ue({ code: e, message: `` }, c.getFixedT(null, `errors`));
}
function yr(e) {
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
function br(e, { title: t, isEngine: n, refusedBy: r }) {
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
      return vr(_r[e]);
    case `componentListUnavailable`:
      return r ? c.t(`games:failure.componentListUnavailableAddon`, { addon: r }) : vr(_r[e]);
    case `importedSelectionUnavailable`:
      return r ? c.t(`games:failure.importedSelectionUnavailableAddon`, { addon: r }) : vr(_r[e]);
    case `notEntitled`:
      return c.t(`games:failure.notEntitled`);
    case `generic`:
      return c.t(`games:failure.generic`);
  }
}
function xr(e, t) {
  let { title: n } = t;
  switch (e) {
    case `filesInUse`:
    case `driveNotResponding`:
      return {
        message: c.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: br(e, t) }),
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
        message: c.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: br(e, t) }),
        offersRetry: e === `launcherDataWriteFailed`,
      };
    case `driveCorrupt`:
    case `filesStayDamaged`:
    case `folderNotWritable`:
      return {
        message: c.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: br(e, t) }),
        offersRetry: !1,
        ...(e === `folderNotWritable` && { offersFolderDialog: !0 }),
      };
    case `componentListUnavailable`:
    case `importedSelectionUnavailable`:
      return {
        message: c.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: br(e, t) }),
        offersRetry: e === `componentListUnavailable`,
      };
    case `notEntitled`:
      return {
        message: c.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: br(e, t) }),
        offersRetry: !0,
      };
    case `generic`:
      return { message: c.t(`games:toasts.downloadFailed`, { title: n }), offersRetry: !1 };
  }
}
function Sr(e, t, n) {
  let r = n
    ? `games:toasts.downloadFailedDataDriveFull`
    : `games:toasts.downloadFailedDataDriveFullAlone`;
  return c.t(r, { title: e, drive: t });
}
function Cr(e) {
  return ce(), W((t) => (e && e in t.failed ? yr(t.failed[e].reason) : null));
}
function wr(e) {
  let t = W((t) => (e && e in t.failed ? t.failed[e].refusedBy : null));
  return R((e) => ge(t, e.catalog));
}
var Tr = `unknown`,
  Er = `Windows|Win64|Win32|Mac|MacOS|Linux|Android|IOS`,
  Dr = RegExp(`-(?:${Er})$`, `i`),
  Or = RegExp(`^(?:${Er})$`, `i`),
  kr = /^\+\+[^+]+\+/;
function Ar(e) {
  if (!e) return null;
  let t = e.trim();
  if (!t || t.toLowerCase() === Tr) return null;
  let n = t.replace(kr, ``).replace(Dr, ``);
  return !n || Or.test(n) ? t : n;
}
var jr = /^[0-9a-f]{32}$/i,
  Mr = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
  Nr = /^\+\+([^+]+)\+/;
function Pr(e) {
  return e ? jr.test(e) || Mr.test(e) : !1;
}
function Fr(e) {
  return !!e?.title && !Pr(e.title);
}
function Ir(e, t) {
  if (!Pr(e.appName)) return null;
  let { libraryItems: n, catalog: r, installedGames: i, liveVersion: a } = t,
    o = O(e),
    s = r[e.itemId],
    c = s?.mainGameItem?.id,
    l = c ? r[c] : void 0,
    u = i?.find((e) => O(e.appId) === o),
    d = a || u?.pendingVersion || u?.version || null,
    f = Ar(d);
  if (Fr(s)) return { product: s.title, version: f, imageUrl: Se(s) ?? Se(l), ownTitle: !0 };
  let p = Fr(l)
      ? []
      : [
          ...new Set(
            n
              ?.filter((t) => t.appId.namespaceId === e.namespaceId && O(t.appId) !== o)
              .map((e) => r[e.appId.itemId])
              .filter((e) => Fr(e) && !e.mainGameItem),
          ),
        ],
    m = Fr(l) ? l : p.length === 1 ? p[0] : void 0,
    h = d?.match(Nr)?.[1] ?? null;
  return { product: m?.title ?? h, version: f, imageUrl: Se(m), ownTitle: !1 };
}
function Lr(e, t) {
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
function Rr(e, t) {
  let { version: n, ownTitle: r } = e;
  return r && n ? t(`artifact.buildVersion`, { version: n }) : null;
}
function zr(e, t, n) {
  let r = t.libraryItems?.find((t) => O(t.appId) === e)?.appId ?? zn(e);
  if (!r) return null;
  let i = t.catalog[r.itemId]?.title;
  if (i && !Pr(i)) return i;
  let a = Fe(r.namespaceId);
  if (a) return a;
  let o = Ir(r, t);
  return o ? Lr(o, n) : r.appName;
}
var Br = a((e) => ({
    byApp: {},
    set: (t, n) => e((e) => (e.byApp[t] === n ? e : { byApp: { ...e.byApp, [t]: n } })),
  })),
  Vr = new Set();
function Hr(e, t) {
  let n = Se(t ?? void 0);
  if (!n) return;
  let r = O(e);
  Vr.has(r) ||
    Br.getState().byApp[r] ||
    (Vr.add(r),
    I(`prefetch_hero`, { hero: { url: n, md5: null } })
      .then((e) => {
        e?.localUrl && Br.getState().set(r, e);
      })
      .catch(() => {})
      .finally(() => {
        Vr.delete(r);
      }));
}
function Ur(e, t) {
  let n = Se(t ?? void 0);
  if (!n) return;
  let r = O(e);
  Vr.has(r) ||
    Br.getState().byApp[r] ||
    (Vr.add(r),
    I(`get_hero`, { hero: { url: n, md5: null } })
      .then((e) => {
        e?.localUrl && Br.getState().set(r, e);
      })
      .catch(() => {})
      .finally(() => {
        Vr.delete(r);
      }));
}
function Wr(e) {
  return e?.clientPresent && e.gameInstalled ? `play` : `install`;
}
function Gr(e) {
  return e === `play` ? `launch` : `install`;
}
function Kr(e) {
  return e === `play`
    ? `partner:toasts.acquisitionStartedForPlay`
    : `partner:toasts.acquisitionStarted`;
}
function qr() {
  let e = ve((e) => e.addToast),
    t = (0, K.useCallback)((e) => {
      H.cancelPartnerClientAcquisition(e)
        .then((e) => {
          e.status === `error` &&
            i(
              `warn`,
              `Library.Partner.AcquisitionCancelFailed`,
              `cancel_partner_client_acquisition failed`,
              { ...M(e.error), context: { error: e.error } },
            );
        })
        .catch((e) => {
          i(
            `warn`,
            `Library.Partner.AcquisitionCancelFailed`,
            `cancel_partner_client_acquisition threw`,
            { ...M(e), context: { error: e } },
          );
        });
    }, []),
    n = (0, K.useCallback)(
      (t, n) => {
        let r = O(t.appId),
          a = L(r);
        if ((z.getState().endAwaiting(r), a)) {
          let r = un[a.provider],
            i = R.getState().catalog[t.appId.itemId];
          e(c.t(`partner:toasts.waitEnded`, { client: r, title: n }), `info`, 6e3, {
            gameName: n,
            imageUrl: N(i) ?? void 0,
          });
        }
        I(`end_partner_install_wait`, { appId: t.appId })
          .then((e) => {
            e && z.getState().upsertTitle(r, e);
          })
          .catch((e) => {
            i(`warn`, `Library.Partner.PostWaitReadFailed`, `end_partner_install_wait failed`, {
              ...M(e),
              context: { error: e },
            });
          });
      },
      [e],
    );
  return {
    requestPartnerAction: (0, K.useCallback)(
      (n, r, i) => {
        let a = O(n.appId),
          o = L(a);
        if (!o) return !1;
        let s = un[o.provider],
          l = R.getState().catalog[n.appId.itemId],
          u = N(l) ?? void 0;
        if (!o.platformSupported || o.stateUndeterminable) return !0;
        if (o.accountLinkRequired) return Jr(o.provider, { addToast: e, client: s }), !0;
        if (o.redemptionRequired)
          return (
            Qr({ addToast: e, appId: n.appId, appIdKey: a, client: s, title: r, imageUrl: u }), !0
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
            I(`begin_partner_client_acquisition`, { appId: n.appId, action: Gr(i) }).catch((e) => {
              ai(e, { ...d, phase: `acquisition` });
            });
          },
        };
        return (
          (async () => {
            try {
              if (!o.clientPresent) {
                try {
                  await I(`begin_partner_client_acquisition`, { appId: n.appId, action: Gr(i) });
                } catch (e) {
                  ai(e, { ...d, phase: `acquisition` });
                  return;
                }
                e(c.t(Kr(i), { client: s, title: r }), `info`, 12e3, {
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
              ai(e, { ...d, phase: `handoff` });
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
async function Jr(e, t) {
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
      { ...M(n.error), provider: e, context: { error: j(n.error) } },
    ),
    t.addToast(c.t(`partner:toasts.accountLinkOpenFailed`, { client: t.client }), `error`));
}
function Yr(e, t) {
  (!t.accountLinkRequired || t.accountLinkUndetermined) &&
    z.getState().upsertTitle(e, { ...t, accountLinkRequired: !0, accountLinkUndetermined: !1 });
}
async function Xr(e) {
  let { addToast: t, appIdKey: n, title: r, imageUrl: i } = e,
    a = L(n);
  (a ||= (await Ze(), L(n))), a && Yr(n, a);
  let o = a?.provider ?? null;
  t(
    o
      ? c.t(`partner:toasts.accountNotLinked`, { client: un[o] })
      : c.t(`partner:toasts.accountNotLinkedUnknownClient`),
    `error`,
    15e3,
    {
      gameName: r,
      imageUrl: i,
      actionLabel: c.t(`partner:actions.linkAccount`),
      actionHandler: () => {
        Zr(L(n)?.provider ?? o, t);
      },
    },
  );
}
async function Zr(e, t) {
  e
    ? await Jr(e, { addToast: t, client: un[e] })
    : t(c.t(`partner:toasts.accountLinkUnresolved`), `error`, 1e4);
}
async function Qr(e) {
  let { addToast: t, appId: n, appIdKey: r, client: a, title: o, imageUrl: s } = e;
  if (!z.getState().beginRequest(r)) return;
  let l = { gameName: o, imageUrl: s };
  try {
    let e = await H.redeemPartnerCodes(n);
    e.status === `error`
      ? ni(e.error, { addToast: t, client: a, title: o, toastOptions: l })
      : $r(e.data, { addToast: t, client: a, title: o, toastOptions: l });
  } catch (e) {
    i(`warn`, `Library.Partner.RedemptionFailed`, `redeem_partner_codes threw`, {
      ...M(e),
      context: { error: j(e) },
    }),
      t(c.t(`partner:toasts.redeemFailedGeneric`, { client: a }), `error`, 1e4, l);
  } finally {
    await Ze(), z.getState().endRequest(r);
  }
}
function $r(e, { addToast: t, client: n, toastOptions: r }) {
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
      let i = ti(e.failedItems);
      t(c.t(`partner:toasts.redeemPartial`, { client: n, items: i }), `error`, 12e3, r);
      return;
    }
    default:
      e.outcome, t(c.t(`partner:toasts.redeemFailedGeneric`, { client: n }), `error`, 1e4, r);
  }
}
function ei(e) {
  let t = e.appId.split(`:`)[1];
  return (
    (t ? R.getState().catalog[t]?.title : void 0) ||
    e.title ||
    c.t(`partner:toasts.redeemUnnamedItem`)
  );
}
function ti(e) {
  let t = [...new Set(e.map(ei))];
  return new Intl.ListFormat(c.language, { type: `conjunction` }).format(t);
}
function ni(e, { addToast: t, client: n, title: r, toastOptions: a }) {
  let o = A(e) ? e.code : null;
  o === `AUTH_ERROR`
    ? t(c.t(`partner:toasts.signInRequired`, { client: n, title: r }), `error`, 1e4, a)
    : (o !== `PARTNER_REDEMPTION_FAILED` &&
        i(
          `warn`,
          `Library.Partner.RedemptionFailed`,
          `redeem_partner_codes returned an unexpected error`,
          { ...M(e), context: { error: j(e) } },
        ),
      t(c.t(`partner:toasts.redeemFailedGeneric`, { client: n }), `error`, 1e4, a));
}
function ri(e, t) {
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
async function ii(e) {
  let { addToast: t, appId: n, appIdKey: r, title: i, imageUrl: a } = e,
    o = L(r);
  (o ||= (await Ze(), L(r))), o && ri(r, o);
  let s = (e) => un[e?.provider ?? `ubisoftConnect`];
  t(c.t(`partner:toasts.redemptionRequired`, { client: s(o) }), `error`, 15e3, {
    gameName: i,
    imageUrl: a,
    actionLabel: c.t(`partner:actions.redeem`),
    actionHandler: () => {
      Qr({ addToast: t, appId: n, appIdKey: r, client: s(L(r) ?? o), title: i, imageUrl: a });
    },
  });
}
function ai(e, t) {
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
      n(c.t(Kr(u), { client: r, title: i }), `info`, 12e3, {
        ...p,
        actionLabel: c.t(`partner:actions.getClient`, { client: r }),
        actionHandler: o,
      });
      return;
    case `PARTNER_ACCOUNT_NOT_LINKED`:
      Xr({ addToast: n, appIdKey: l, title: i, imageUrl: a });
      return;
    case `PARTNER_REDEMPTION_REQUIRED`:
      ii({ addToast: n, appId: s, appIdKey: l, title: i, imageUrl: a });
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
var oi = new Map(),
  si = 3e5;
function ci(e) {
  let t = O(e),
    { setUpdating: n, clearUpdating: r } = ye.getState();
  n(t);
  let i = oi.get(t);
  i && clearTimeout(i),
    oi.set(
      t,
      setTimeout(() => {
        r(t), oi.delete(t);
      }, si),
    );
}
function li(e) {
  ye.getState().clearUpdating(e);
  let t = oi.get(e);
  t && clearTimeout(t), oi.delete(e);
}
function ui() {
  let e = ve((e) => e.addToast),
    t = ye((e) => e.updatingGames),
    n = (0, K.useCallback)(
      async (t, r) => {
        let i = O(t),
          { setUpdating: a, clearUpdating: s } = ye.getState();
        if (ye.getState().updatingGames.has(i)) return;
        a(i), V.getState().setOptimistic(i, `updating`);
        let l = oi.get(i);
        l && clearTimeout(l),
          oi.set(
            i,
            setTimeout(() => {
              s(i), oi.delete(i);
            }, si),
          );
        try {
          let e = await I(`update_game`, { appId: t });
          o(`User.GameUpdateStarted`, { ..._e(t), operation_id: e ?? null }), e ?? li(i);
        } catch (a) {
          s(i), V.getState().clearOptimistic(i);
          let o = oi.get(i);
          if (
            (o && clearTimeout(o),
            oi.delete(i),
            mt(a, { appId: t, action: `update`, continue: () => n(t, r) }))
          )
            return;
          let l = A(a)
              ? ue(a, c.getFixedT(null, `errors`))
              : a instanceof Error
                ? a.message
                : c.t(`games:toasts.unknownError`),
            u = N(R.getState().catalog[t.itemId]) ?? void 0;
          e(c.t(`games:toasts.updateFailed`, { title: r, message: l }), `error`, 1e4, {
            gameName: r,
            imageUrl: u,
            userInitiated: !0,
          });
        }
      },
      [e],
    );
  return { updateGame: n, isUpdating: (0, K.useCallback)((e) => t.has(O(e)), [t]) };
}
var di = a((e) => ({ appId: null, open: (t) => e({ appId: t }), close: () => e({ appId: null }) })),
  fi = `fortnite-linux-unavailable`,
  pi = `https://www.epicgames.com/help/fortnite-battle-royale-c-34254770/gameplay-c-33726977/can-i-play-fortnite-on-linux-a22610900`,
  mi = `https://www.easy.ac/support/articles#linux-setup`,
  hi = `fn`;
function gi(e, t, n, r) {
  return t === `Linux` && e.namespaceId === hi && (n || r.has(O(e)));
}
function _i() {
  let e = ce(),
    t = st(fi, !0),
    n = ht();
  return (0, K.useCallback)((r) => gi(r, e, t, n), [e, t, n]);
}
function vi() {
  let e = ce(),
    t = st(fi, !0),
    n = ht(),
    r = pt((e) => e.readiness);
  return (0, K.useCallback)(
    (a, { onContinue: o, final: s = !1 } = {}) => {
      if (gi(a, e, t, n))
        return (
          i(
            `debug`,
            `Compat.FortniteLinuxInstallIntercepted`,
            `Install of a Fortnite-family item on Linux intercepted; showing the not-available notice`,
            { app_id: O(a) },
          ),
          di.getState().open(a),
          !0
        );
      if (e === `Linux` && !t && a.namespaceId === hi) {
        if (r === null || r.length === 0) return !1;
        let e = pt.getState();
        if (!o) {
          let t = O(a);
          if (s ? e.takeContinued(t) : e.peekContinued(t)) return !1;
        }
        return (
          i(
            `debug`,
            `Compat.FortniteEacInstallIntercepted`,
            `Install of a Fortnite-family item on Linux intercepted; showing the EAC readiness warning`,
            { app_id: O(a), count: r.length },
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
function yi(e, t) {
  return e && !Re(t.namespaceId);
}
async function bi(e, t) {
  try {
    await I(`create_desktop_shortcut`, { appId: e, title: t });
  } catch (t) {
    i(`warn`, `Install.ShortcutCreateFailed`, `create_desktop_shortcut failed`, {
      ...M(t),
      app_id: O(e),
      context: { error: j(t) },
    });
  }
}
function xi(e) {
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
var Si = (e) => e,
  Ci = (e) => e;
function wi(e, t, n) {
  let r = new Set(t),
    i = n?.baseDownloadSize ?? 0,
    a = n?.baseInstallSize ?? 0;
  for (let t of e)
    r.has(t.uniqueId) &&
      (t.downloadSize != null && (i += t.downloadSize),
      t.installSize != null && (a += t.installSize));
  return { downloadSize: i, installSize: a };
}
function Ti(e) {
  return e.requires ?? [];
}
function Ei(e, t) {
  return e.filter((e) => Ti(e).includes(t));
}
function Di(e, t, n) {
  let r = [...n];
  for (; r.length > 0; ) {
    let n = r.pop();
    if (t.has(n)) continue;
    let i = e.get(n);
    i && (t.add(n), r.push(...Ti(i)));
  }
}
function Oi(e, t) {
  let n = new Map(e.map((e) => [e.uniqueId, e])),
    r = new Set();
  return Di(n, r, t), r;
}
function ki(e) {
  let t = e.filter((e) => e.isRequired || e.isDefaultSelected).map((e) => e.uniqueId);
  return Array.from(Oi(e, t), Si);
}
function Ai(e, t) {
  let n = new Set(e),
    r = [];
  for (let e of t)
    if (n.has(e.uniqueId))
      for (let t of e.tags) {
        let e = Ci(t);
        r.includes(e) || r.push(e);
      }
  return r;
}
var ji = ``;
function Mi(e, t) {
  if (!t || t.length === 0) return null;
  let n = new Set(t.filter((e) => e !== ji)),
    r = Ni(e),
    i = new Set();
  for (let t of e) {
    let e = t.tags.filter((e) => e !== ji && !r.has(e)),
      a = e.length > 0 ? e : t.tags;
    (t.isRequired || a.some((e) => n.has(e))) && i.add(t.uniqueId);
  }
  return i;
}
function Ni(e) {
  let t = new Map();
  for (let n of e) for (let e of new Set(n.tags)) e !== ji && t.set(e, (t.get(e) ?? 0) + 1);
  return new Set([...t].filter(([, e]) => e > 1).map(([e]) => e));
}
function Pi(e, t) {
  return Oi(e, t ?? e.filter((e) => e.isRequired).map((e) => e.uniqueId));
}
function Fi(e, t, n) {
  let r = new Set(t),
    i = new Map(e.map((e) => [e.uniqueId, e]));
  if (r.has(n)) {
    let t = [n];
    for (; t.length > 0; ) {
      let n = t.pop();
      if (r.delete(n)) for (let i of Ei(e, n)) r.has(i.uniqueId) && t.push(i.uniqueId);
    }
    return r;
  }
  return Di(i, r, [n]), r;
}
function Ii(e) {
  return e.some(
    (e) =>
      e.logic?.requiredRule != null ||
      e.logic?.invisibleSelectedExpression != null ||
      e.logic?.defaultSelectedExpression != null ||
      (e.invisible && (e.logic?.contentErrors.length ?? 0) > 0),
  );
}
function Li(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return Array.isArray(t.selected) && Array.isArray(t.locked) && Array.isArray(t.tags);
}
function Ri(e) {
  return e.tags.map(Ci);
}
function zi(e, t) {
  if (!t?.hasRules) return e;
  let n = new Map(t.rowSizes.map((e) => [e.componentId, e]));
  return e.map((e) => {
    if (e.invisible) return { ...e, installSize: null, downloadSize: null };
    let t = n.get(e.uniqueId);
    return t ? { ...e, installSize: t.installSize, downloadSize: t.downloadSize } : e;
  });
}
function Bi(e) {
  return !e?.hasRules || e.installSize == null || e.downloadSize == null
    ? null
    : { downloadSize: e.downloadSize, installSize: e.installSize };
}
function Vi(e) {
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
function Hi(e, t) {
  let n = new Set(t);
  return e
    .filter((e) => e.logic?.isGroup && e.isRequired)
    .filter((t) => !e.some((e) => e.logic?.parentId === t.uniqueId && n.has(e.uniqueId)))
    .map((e) => e.uniqueId);
}
function Ui(e) {
  return e.logic?.isGroup === !0 && e.tags.every((e) => e === ji);
}
function Wi(e, t, n, r) {
  return n?.hasRules && !r ? Ri(n) : Ai(Array.from(e), t);
}
function Gi(e, t) {
  return e !== null && t > 0 && e < t;
}
async function Ki(e) {
  try {
    let t = await I(`get_disk_free_space`, { path: e });
    return typeof t == `number` && Number.isFinite(t) ? t : null;
  } catch {
    return null;
  }
}
async function qi(e) {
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
    let { installSize: e } = wi(n, r, i);
    return e > 0 ? e : null;
  }
  try {
    let e = await a.fetchQuery({
      queryKey: ze.game(t, null),
      queryFn: () =>
        I(`get_manifest_info`, { appId: t, selectedTags: null, purpose: `quick_install` }),
      staleTime: Pe,
    });
    return e.installSize > 0 ? e.installSize : null;
  } catch {
    return null;
  }
}
var Ji = new Set([`queued`, `updating`]);
function Yi(e) {
  return !e || be(e) ? !1 : (e.categories ?? []).some((e) => e.path === `applications`);
}
function Xi(e, t) {
  return (n) => {
    let r = t[n.itemId];
    return (
      n.namespaceId === e.namespaceId &&
      n.itemId !== e.itemId &&
      r?.mainGameItem?.id === e.itemId &&
      Yi(r)
    );
  };
}
function Zi(e) {
  return e !== void 0 && Ji.has(e);
}
function Qi(e) {
  let t = W.getState();
  return !Zi(V.getState().states.get(O(e))) || at(t, e)
    ? null
    : ot(t.queueTopology, Xi(e, R.getState().catalog));
}
function $i(e, t, n, r) {
  if (Zi(t)) return it(n, Xi(e, r));
}
var ea = new Map();
function ta(e, t) {
  let n = ea.get(e);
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
  return ea.set(e, r), r;
}
async function na(e, t) {
  let n = ta(e, performance.now());
  if (n)
    try {
      await t();
    } finally {
      n.inFlightSince = null;
    }
}
var ra = { byApp: (e) => [`gameSettings`, e] };
function ia(e) {
  return me({
    queryKey: ra.byApp(e ? O(e) : ``),
    queryFn: e
      ? async () => {
          let t = await H.getGameSettings(e);
          return t.status === `error`
            ? (i(`warn`, `Library.GameSettingsReadFailed`, `read failed; treating as unset`, {
                ...M(t.error),
                context: { err: j(t.error) },
              }),
              null)
            : (t.data ?? null);
        }
      : ie,
    staleTime: 3e5,
  });
}
function aa(e) {
  return Re(e.appId.namespaceId);
}
async function oa(e, t, n) {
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
      ...M(e),
      context: { error: e },
    });
    return;
  }
  await n.invalidateQueries({ queryKey: ra.byApp(O(e)) });
}
var sa = Symbol(`malformed reply`);
function ca(e, t, n) {
  let r = n === sa;
  i(`warn`, `Install.SelectionResolveFailed`, e, {
    ...(r ? {} : M(n)),
    app_id: t,
    context: { error: r ? `malformed reply` : j(n) },
  });
}
var la = `resolve_sd_selection failed for quick install`;
async function ua(e, t) {
  let n;
  try {
    n = await t.fetchQuery({
      queryKey: Le.game(e.appId),
      queryFn: () => I(`get_selective_download_info`, { appId: e.appId, purpose: `quick_install` }),
      staleTime: Pe,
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
  let a = await da(e);
  if (a)
    return {
      components: r,
      selectedIds: Array.from(Oi(r, a.selected)),
      selectedTags: Ri(a),
      hasSelectiveDownload: i,
      sdInfo: n,
      resolvedSizes: Bi(a),
      groupErrors: [...a.groupErrors],
    };
  let o = ki(r);
  return {
    components: r,
    selectedIds: o,
    selectedTags: Ai(o, r),
    hasSelectiveDownload: i,
    sdInfo: n,
    resolvedSizes: null,
    groupErrors: Hi(r, o),
  };
}
async function da(e) {
  try {
    let t = await H.resolveSdSelection(e.appId, null);
    if (t.status === `ok` && Li(t.data)) return t.data;
    ca(la, O(e.appId), t.status === `error` ? t.error : sa);
  } catch (t) {
    ca(la, O(e.appId), t);
  }
  return null;
}
function fa(e, t, n, r) {
  if (t?.mainGameItem?.id !== n) return !1;
  if (!fe(t)) return !0;
  let i = r.get(O(e.appId));
  return i !== void 0 && i !== `canInstall`;
}
function pa(e, t, n) {
  let r = new Map();
  for (let i of e) {
    let e = t[i.appId.itemId],
      a = e?.mainGameItem?.id;
    if (!a || !fa(i, e, a, n)) continue;
    let o = r.get(a);
    o ? o.push(i) : r.set(a, [i]);
  }
  return r;
}
function ma(e, t, n, r) {
  let i = n[e.appId.itemId]?.id;
  return i ? t.filter((e) => fa(e, n[e.appId.itemId], i, r)) : [];
}
function ha(e, t, n) {
  let r = n[e.appId.itemId]?.mainGameItem?.id;
  return r ? (t.find((e) => n[e.appId.itemId]?.id === r) ?? null) : null;
}
function ga(e, t) {
  let n = new Map();
  if (!e || !t) return n;
  for (let r of e) {
    let e = O(r.appId),
      i = t.get(e);
    i != null && i > 0 && n.set(e, i);
  }
  return n;
}
function _a(e, t, n, r, i) {
  if (!be(n[e.appId.itemId])) return !1;
  let a = ha(e, t, n);
  if (!a) return !1;
  let o = O(a.appId);
  return !r.has(o) && i(o) === `canInstall`;
}
function va(e) {
  return (
    e.getQueryData(Ve) !== void 0 && e.getQueryData(B.installed) !== void 0 && V.getState().hydrated
  );
}
function ya(e, t) {
  let n = t.getQueryData(Ve)?.library.items,
    r = t.getQueryData(B.installed);
  if (!n || !r || !V.getState().hydrated) return !1;
  let i = new Set(r.map((e) => O(e.appId)));
  return _a(e, n, R.getState().catalog, i, Ge);
}
async function ba(e, t) {
  let n = await H.getDlcManifestSizes(e, t);
  if (n.status === `error`) return null;
  let r = n.data,
    i = 0;
  for (let e of t) {
    let t = O(e),
      n = r.find((e) => O(e.appId) === t);
    if (n?.status !== `AVAILABLE` || n.installSize === null) return null;
    i += n.installSize;
  }
  return i;
}
var xa = new Map(),
  Sa = 3e4;
function Ca(e) {
  let t = xa.get(e);
  t && (t.replaced = !0);
  let n = { startedAt: performance.now(), replaced: !1 };
  return (
    xa.set(e, n),
    {
      isCurrent: () => !n.replaced,
      release: () => {
        xa.get(e) === n && xa.delete(e);
      },
    }
  );
}
function wa(e) {
  let t = xa.get(e);
  if (t) {
    let n = Math.round(performance.now() - t.startedAt);
    if (n < Sa)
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
  return Ca(e);
}
function Ta(e) {
  return Ca(e);
}
function Ea(e, t, n) {
  if (n) return n;
  let r = at(W.getState(), t) ?? Qi(t);
  return r || i(`debug`, e, `No operation holds the app; nothing to act on`, { app_id: O(t) }), r;
}
function Da() {
  let e = xe(),
    t = ve((e) => e.addToast),
    n = W((e) => e.removeActiveDownload),
    r = W((e) => e.removeFromCompleted),
    a = vi(),
    s = (0, K.useCallback)(
      async (e, l, u, d) => {
        let f = R.getState().catalog[e.appId.itemId],
          p = oe(e, f),
          m = N(f) ?? void 0;
        Hr(e.appId, f);
        let h = O(e.appId);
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
        V.getState().setOptimistic(h, `queued`), r(e.appId), pr({ kind: `removed`, keys: [h] });
        try {
          let t = await xi({
            appId: e.appId,
            installPath: l || null,
            selectedTags: u,
            secondaryActions: d?.secondaryActions,
            operationId: d?.operationId,
            surface: d?.surface,
          });
          return (
            o(`User.GameInstallStarted`, {
              ..._e(e.appId),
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
            return Xr({ addToast: t, appIdKey: h, title: p, imageUrl: m }), !1;
          if (A(r) && r.code === `PARTNER_REDEMPTION_REQUIRED`)
            return ii({ addToast: t, appId: e.appId, appIdKey: h, title: p, imageUrl: m }), !1;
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
                    message: r instanceof Error ? r.message : ue(r, c.getFixedT(null, `errors`)),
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
              ...pe(r),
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
          u = oe(n, l);
        if (be(l) && (!va(e) || ya(n, e)))
          return { status: `needsDialog`, reason: `launchableAddon` };
        let d;
        try {
          d = await I(`get_settings`);
        } catch (e) {
          return (
            t(
              c.t(`games:toasts.installFailed`, {
                title: u,
                message: ue(e, c.getFixedT(null, `errors`)),
              }),
              `error`,
              1e4,
              { userInitiated: !0 },
            ),
            { status: `failed` }
          );
        }
        let f = bt(
          n.appId,
          d,
          Re(n.appId.namespaceId) ? await qe(e) : [],
          se.getState().installDirDefaults,
        );
        if (Re(n.appId.namespaceId)) {
          let e = await I(`check_install_location_writable`, { path: f }).catch(
            (e) => (
              i(
                `warn`,
                `Install.LocationCheckFailed`,
                `writability check failed; installing anyway`,
                { ...M(e), app_id: O(n.appId), context: { error: e } },
              ),
              null
            ),
          );
          if (e === `notWritable` || e === `unavailable`)
            return { status: `needsDialog`, reason: `locationNotWritable` };
        }
        let p = await ua(n, e);
        if (!p) return { status: `needsDialog`, reason: `componentsUnavailable` };
        if (p.groupErrors.length > 0)
          return { status: `needsDialog`, reason: `requiredGroupEmpty` };
        let m = await qi({
          appId: n.appId,
          components: p.components,
          selectedIds: p.selectedIds,
          sdInfo: p.sdInfo,
          resolvedInstallSize: p.resolvedSizes?.installSize,
          queryClient: e,
        });
        if (m === null) return { status: `needsDialog`, reason: `sizeUnavailable` };
        let h = r?.withAddons ?? [],
          g = h.length > 0 ? await ba(n.appId, h) : 0;
        if (g === null) return { status: `needsDialog`, reason: `sizeUnavailable` };
        if (Gi(await Ki(f), m + g)) return { status: `needsDialog`, reason: `insufficientSpace` };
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
              { ...M(e.error), context: { error: e.error } },
            );
        }
        if (!o.isCurrent()) return { status: `alreadyRunning` };
        aa(n) && (await oa(n.appId, { autoUpdate: !1 }, e));
        let _ =
          ct.getState().desktopShortcutOnInstall &&
          yi(se.getState().supportsDesktopShortcut, n.appId);
        if (!o.isCurrent()) return { status: `alreadyRunning` };
        let v = s(n, f, p.selectedTags, {
          createShortcut: _,
          hasSelectiveDownload: p.hasSelectiveDownload,
          secondaryActions: h,
          surface: r?.surface,
        });
        o.release();
        let y = await v;
        return y && _ && (await bi(n.appId, u)), y ? { status: `started` } : { status: `failed` };
      },
      [e, s, t, a],
    ),
    u = (0, K.useCallback)(
      async (e, t) => {
        let n = wa(O(e.appId));
        if (!n) return { status: `alreadyRunning` };
        try {
          let r = await l(e, t, n);
          return n.isCurrent()
            ? r
            : (i(
                `debug`,
                `Install.RequestTakenOver`,
                `A one-click install stood down for a later install request`,
                { app_id: O(e.appId) },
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
        let r = Ea(`Download.PauseFailed`, t, n);
        if (!r) return;
        let a = O(t);
        V.getState().setOptimistic(a, `paused`), o(`User.DownloadPauseRequested`, _e(t));
        try {
          await I(`pause_download`, { operationId: r });
        } catch (t) {
          V.getState().clearOptimistic(a),
            i(`debug`, `Download.PauseFailed`, `Pause failed`, { ...M(t), context: { error: t } }),
            setTimeout(() => {
              e.invalidateQueries({ queryKey: B.installed });
            }, 2e3);
        }
      },
      [e],
    ),
    f = (0, K.useCallback)(
      async (n, r) => {
        let a = Ea(`Download.ResumeFailed`, n, r);
        if (!a) return;
        let s = O(n),
          l = V.getState().states.get(s),
          u = l === `updating` || l === `update` || ye.getState().updatingGames.has(s);
        V.getState().setOptimistic(s, u ? `updating` : `installing`),
          o(`User.DownloadResumeRequested`, _e(n));
        try {
          await I(`resume_download`, { operationId: a });
        } catch (r) {
          if (
            (V.getState().clearOptimistic(s),
            i(`debug`, `Download.ResumeFailed`, `Resume failed`, {
              ...M(r),
              context: { error: r },
            }),
            A(r) && r.code !== `FORTNITE_LINUX_UNAVAILABLE`)
          ) {
            let e = R.getState().catalog[n.itemId],
              i = ue(r, c.getFixedT(null, `errors`)),
              a = e?.title ?? ``;
            t(
              u
                ? c.t(`games:toasts.updateFailed`, { title: a, message: i })
                : c.t(`games:toasts.installFailed`, { title: a, message: i }),
              `error`,
              1e4,
              { imageUrl: N(e) ?? void 0, userInitiated: !0 },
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
        let r = O(e),
          i = W.getState().failed[r];
        o(`User.InstallResumeRequested`, {
          ..._e(e),
          cause: i ? yr(i.reason) : null,
          surface: n ?? null,
        }),
          V.getState().states.get(r) !== `canLaunch` && V.getState().setOptimistic(r, `installing`);
        try {
          await I(`resume_incomplete_install`, { appId: e });
        } catch (i) {
          if (
            (V.getState().clearOptimistic(r),
            (A(i) && i.code === `FORTNITE_LINUX_UNAVAILABLE`) ||
              mt(i, { appId: e, action: `resume`, continue: () => p(e, n) }))
          )
            return;
          let a = R.getState().catalog[e.itemId],
            o = A(i) ? i.message : String(i),
            s;
          (s = /install location is unavailable/i.test(o)
            ? c.t(`games:toasts.installLocationUnavailable`, { title: a?.title ?? `` })
            : c.t(`games:toasts.installFailed`, {
                title: a?.title ?? ``,
                message: i instanceof Error ? i.message : ue(i, c.getFixedT(null, `errors`)),
              })),
            t(s, `error`, 1e4, { imageUrl: N(a) ?? void 0, userInitiated: !0 });
        }
      },
      [t],
    ),
    m = (0, K.useCallback)((e, t) => na(O(e), () => d(e, t)), [d]),
    h = (0, K.useCallback)((e, t) => na(O(e), () => f(e, t)), [f]),
    g = (0, K.useCallback)((e, t) => na(O(e), () => p(e, t)), [p]),
    _ = (0, K.useCallback)(
      async (e, t, r) => {
        let a = t ? null : Qi(e);
        if (a) {
          try {
            await I(`cancel_download`, { operationId: a, surface: r ?? null });
          } catch (e) {
            i(`debug`, `Download.CancelFailed`, `Cancel of the add-on's operation failed`, {
              ...M(e),
              context: { error: e, operation: a },
            });
          }
          return;
        }
        let o = O(e),
          s = V.getState().states.get(o),
          c = s === `queued` || s === void 0;
        V.getState().setOptimistic(o, c ? `canInstall` : `canResumeInstall`);
        let l = W.getState().activeDownloads,
          u = t ? l.get(t) : et(l, o);
        n(e, { ended: u !== void 0, operationId: t }), li(o);
        try {
          let n = r ?? null;
          t
            ? await I(`cancel_download`, { operationId: t, surface: n })
            : await I(`cancel_app_downloads`, { appId: e, surface: n });
        } catch (e) {
          V.getState().clearOptimistic(o),
            u && W.getState().updateProgress(u),
            i(`debug`, `Download.CancelFailed`, `Cancel failed`, {
              ...M(e),
              context: { error: e },
            });
        }
      },
      [n],
    ),
    v = (0, K.useCallback)(async (e, t) => {
      o(`User.DownloadQueueReorderRequested`, { kind: `prioritize`, ..._e(e) });
      let n = Ea(`Download.PrioritizeFailed`, e, t);
      if (n)
        try {
          await I(`prioritize_download`, { operationId: n });
        } catch (e) {
          i(`debug`, `Download.PrioritizeFailed`, `Prioritize failed`, {
            ...M(e),
            context: { error: e },
          });
        }
    }, []),
    y = (0, K.useCallback)(
      async (n, r, a) => {
        let o = O(n);
        V.getState().setOptimistic(o, `canInstall`);
        try {
          await I(`uninstall_game`, { appId: n, deleteCompatData: a?.deleteCompatData ?? !1 }),
            e.invalidateQueries({ queryKey: B.installed }),
            e.invalidateQueries({ queryKey: Ve }),
            e.invalidateQueries({ queryKey: B.recentlyPlayed });
        } catch (e) {
          if (
            (V.getState().clearOptimistic(o),
            i(`debug`, `Install.UninstallFailed`, `Uninstall failed`, {
              ...M(e),
              context: { error: e },
            }),
            mt(e, { appId: n, action: `uninstall`, continue: () => y(n, r, a) }))
          )
            return;
          let s =
              A(e) && e.code === `FILES_IN_USE`
                ? c.t(`games:toasts.uninstallFilesInUse`, { title: r })
                : c.t(`games:toasts.uninstallFailed`, {
                    title: r,
                    message: ue(e, c.getFixedT(null, `errors`)),
                  }),
            l = N(R.getState().catalog[n.itemId]) ?? void 0;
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
function Oa(e, t, n = O(t)) {
  if (e) return ka(e, n);
}
function ka(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t) ? e[t] : void 0;
}
var Aa = /[\uFE00-\uFE0F\u20E3\u{E0100}-\u{E01EF}]/gu;
function ja(e) {
  return e
    .replace(/[\uFF00-\uFFEF]+/g, (e) => e.normalize(`NFKC`))
    .normalize(`NFD`)
    .replace(Aa, ``)
    .replace(/(\p{Script=Latin})\p{M}+/gu, `$1`)
    .replace(/(^|[^\p{L}\p{N}\p{M}])\p{M}+/gu, `$1`)
    .normalize(`NFC`)
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ``);
}
var Ma = /[\s\u0085]+/u,
  Na = /[\p{L}\p{N}]/u,
  Pa = 2e4,
  Fa = new Map();
function Ia(e) {
  let t = Fa.get(e);
  if (t === void 0) {
    if (Fa.size >= Pa) {
      let e = Fa.keys().next().value;
      e !== void 0 && Fa.delete(e);
    }
    (t = { words: e.split(Ma).map(ja).filter(Boolean).join(` `), literal: e.toLowerCase() }),
      Fa.set(e, t);
  }
  return t;
}
var La = { words: [], symbols: [] };
function Ra(e) {
  return e.words.length === 0 && e.symbols.length === 0;
}
var za = ``,
  Ba = La;
function Va(e) {
  if (e === za) return Ba;
  za = e;
  let t = e.trim().toLowerCase();
  if (!t) return (Ba = La), Ba;
  let n = [],
    r = [];
  for (let e of t.split(Ma)) {
    if (!e) continue;
    let t = Na.test(e) ? ja(e) : ``;
    t ? n.push(t) : r.push(e);
  }
  return (Ba = { words: n, symbols: r }), Ba;
}
function Ha(e, t) {
  return t.words.every((t) => e.words.includes(t)) && t.symbols.every((t) => e.literal.includes(t));
}
var Ua = new Intl.Collator(void 0, { sensitivity: `base` });
function Wa(e, t) {
  return e.filter((e) => {
    let n = t[e.appId.itemId];
    return !!n?.title && !fe(n);
  });
}
function Ga(e, t) {
  return e.filter((e) => e.recordType === `SUBSCRIPTION` || !k(t[e.appId.itemId]));
}
function Ka(e) {
  let t = e.trim().toLowerCase();
  return t === `win32` ? `windows` : t;
}
function qa(e, t, n) {
  if (t.length === 0) return !0;
  let r = new Set(t.map(Ka));
  if (n) {
    for (let e of n) r.delete(Ka(e));
    if (r.size === 0) return !1;
  }
  let i = e?.releaseInfo;
  return i ? i.some((e) => e.platform?.some((e) => r.has(Ka(e)))) : !1;
}
function Ja(e, t) {
  return { item: e, titleKey: Ia(t?.title || e.title || ``), serializedAppId: O(e.appId) };
}
var Ya = new Set(),
  Xa = [];
function Za() {
  let e = ke(Ne),
    t = V((e) => e.hydrated),
    n = V(Mn),
    r = z(je);
  return (0, K.useMemo)(() => {
    if (!t || !e) return Ya;
    let i = new Set([...Pn(n), ...Ee(r)]),
      a = Oe(e).filter((e) => !i.has(e));
    return a.length > 0 ? new Set(a) : Ya;
  }, [t, e, n, r]);
}
function Qa() {
  let e = Fn()?.installedOrResumable,
    t = V(jn),
    n = z(He);
  return (0, K.useMemo)(
    () => (!t && !n ? (e ?? Ya) : new Set([...(e ?? []), ...Pn(t), ...Ae(n)])),
    [e, t, n],
  );
}
function $a(e, t) {
  if (t.length === 0) return !0;
  let n = e.tags;
  return !n || n.length === 0 ? !1 : n.some((e) => t.includes(e.id));
}
function eo(e, t) {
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
      !Re(e.item.appId.namespaceId)
        ? f
        : void 0;
    if (!qa(n[e.item.appId.itemId], a, t)) return !1;
  }
  return !(
    (!Ra(r) && !Ha(e.titleKey, r)) ||
    (i && !o.has(e.serializedAppId)) ||
    !$a(e.item, s) ||
    !$a(e.item, c)
  );
}
function to(e, t) {
  let n = F((e) => e.keywordFilter),
    r = t?.keywordOverride ?? n,
    i = F((e) => e.installedOnly),
    a = F((e) => e.platformFilters),
    o = F((e) => e.genreFilters),
    s = F((e) => e.featureFilters),
    c = F((e) => e.hiddenItems),
    l = F(Ce),
    u = F((e) => e.hasInitializedPlatformDefault),
    d = F((e) => e.sortOrder),
    f = F((e) => t?.holdForColdCatalog === !0 && e.coldCatalogHold === `holding`),
    p = J((e) => e.currentPlatform),
    { data: m } = U(),
    { data: h = [] } = Ye(),
    g = dt(h),
    _ = dt(Ie()),
    v = R((e) => e.catalog),
    y = (0, K.useDeferredValue)(r),
    b = Qa(),
    x = Za(),
    S = ae(),
    C = b.size,
    w = (0, K.useMemo)(() => new Set(c), [c]),
    ee = (0, K.useMemo)(
      () => (m ? new Map(m.map((e) => [e.artifactId, e.totalTime])) : new Map()),
      [m],
    ),
    te = (0, K.useMemo)(() => {
      if (!e) return [];
      let n = Wa(e, v);
      return t?.skipDlcFilter ? n : Ga(n, v);
    }, [e, v, t?.skipDlcFilter]),
    ne = (0, K.useMemo)(() => (te.length ? te.map((e) => Ja(e, v[e.appId.itemId])) : []), [te, v]),
    re = (0, K.useMemo)(() => {
      if (w.size === 0) return 0;
      let e = 0;
      for (let t of ne) w.has(t.serializedAppId) && e++;
      return e;
    }, [ne, w]),
    T = (0, K.useMemo)(
      () => ({
        catalog: v,
        keyword: Va(y),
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
    E = (0, K.useMemo)(
      () => ao(we[d], { catalog: v, recentlyPlayed: g, lastPlayed: _, playtimeMap: ee }),
      [d, v, g, _, ee],
    ),
    D = (0, K.useMemo)(() => {
      let e = ne.filter((e) => eo(e, T));
      return E ? e.sort(E) : e;
    }, [ne, T, E]),
    O = t?.pendingSource ?? e,
    ie = (0, K.useMemo)(() => {
      if (!f || !O) return Xa;
      let e = { ...T, platformFilters: [] },
        t = [];
      for (let n of O) {
        if (v[n.appId.itemId]) continue;
        let r = Ja(n);
        eo(r, e) && t.push(r);
      }
      return t;
    }, [f, O, v, T]),
    oe = (0, K.useMemo)(() => (f && E ? lo(D, ie, E) : D), [f, E, D, ie]),
    k = (0, K.useMemo)(() => oe.map((e) => e.item), [oe]),
    A = D.length - oe.length,
    se = ie.length;
  fo(f, oe.length, A, se);
  let ce = te.length,
    le = D.length,
    ue = !u || a.length === 0 || (a.length === 1 && a[0] === p),
    de = !l && re > 0,
    j = y.trim().length > 0 || i || !ue || o.length > 0 || s.length > 0,
    fe = de && !j;
  return {
    filteredItems: k,
    totalCount: ce,
    filteredCount: le,
    heldCount: A,
    pendingCount: se,
    isFiltered: j || de,
    hasActiveFilters:
      y.trim().length > 0 || i || a.length > 0 || o.length > 0 || s.length > 0 || de,
    installedSet: b,
    installedCount: C,
    hiddenCount: re,
    hiddenIsOnlyExclusion: fe,
    deferredKeyword: y,
  };
}
var no = { genre: new Map(), feature: new Map() };
function ro(e, t, n = []) {
  let r = new Map(),
    i = new Set();
  for (let a of e)
    if (eo(a, t) && !(n.length > 0 && $a(a.item, n))) {
      i.clear();
      for (let e of a.item.tags ?? [])
        i.has(e.id) || (i.add(e.id), r.set(e.id, (r.get(e.id) ?? 0) + 1));
    }
  return r;
}
function io(e, t) {
  let n = R((e) => e.catalog),
    r = F((e) => e.installedOnly),
    i = F((e) => e.platformFilters),
    a = F((e) => e.genreFilters),
    o = F((e) => e.featureFilters),
    s = F((e) => e.hiddenItems),
    c = F((e) => e.showHiddenItems),
    l = Qa(),
    u = Za(),
    d = ae(),
    f = (0, K.useMemo)(() => new Set(s), [s]),
    p = (0, K.useMemo)(
      () =>
        t ? e.filter((e) => (e.tags?.length ?? 0) > 0).map((e) => Ja(e, n[e.appId.itemId])) : Xa,
      [t, e, n],
    );
  return (0, K.useMemo)(() => {
    if (p.length === 0) return no;
    let e = {
      catalog: n,
      keyword: La,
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
      genre: ro(p, { ...e, genreFilters: [] }, a),
      feature: ro(p, { ...e, featureFilters: [] }, o),
    };
  }, [p, n, r, i, l, a, o, f, c, u, d]);
}
function ao(e, t) {
  if (!e) return null;
  let { catalog: n } = t,
    r = (e, t) =>
      Ua.compare(oe(e.item, n?.[e.item.appId.itemId]), oe(t.item, n?.[t.item.appId.itemId]));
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
        n = oo(t.lastPlayed);
      return (t, i) => {
        let a = e.get(t.serializedAppId),
          o = e.get(i.serializedAppId);
        if (a !== void 0 || o !== void 0) return (a ?? 1 / 0) - (o ?? 1 / 0);
        let s = Oa(n, t.item.appId, t.serializedAppId) ?? -1 / 0,
          c = Oa(n, i.item.appId, i.serializedAppId) ?? -1 / 0;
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
function oo(e) {
  let t = Object.create(null);
  if (!e) return t;
  for (let [n, r] of Object.entries(e)) {
    let e = Date.parse(r);
    Number.isNaN(e) || (t[n] = e);
  }
  return t;
}
function so(e, t) {
  let n = e.map((e) => ({ item: e, serializedAppId: O(e.appId) }));
  return t && n.sort(t), n.map((e) => e.item);
}
function co(e, t) {
  return so(e, ao(we.recentlyPlayed, t));
}
function lo(e, t, n) {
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
var uo = 3e3;
function fo(e, t, n, r) {
  let a = (0, K.useRef)(n);
  a.current = n;
  let o = n + r > 0;
  (0, K.useEffect)(() => {
    if (!e || !o) return;
    let n = setTimeout(() => {
      i(`debug`, `Library.ViewVerdictChanged`, `cold-catalog hold released: prefix stalled`, {
        count: t,
        context: { heldCount: a.current, pendingCount: r, stallMs: uo },
      }),
        F.getState().releaseColdCatalogHold();
    }, uo);
    return () => clearTimeout(n);
  }, [e, o, t, r]);
}
var po = { root: [`installActivity`], all: (e) => [...po.root, e ?? ``] };
async function mo(e) {
  let t = await H.getInstallActivity(e);
  return t.status === `error`
    ? (i(`warn`, `Library.InstallActivityReadFailed`, `read failed; feed will be empty`, {
        ...M(t.error),
        context: { err: j(t.error) },
      }),
      [])
    : t.data;
}
var ho = 3e5,
  go = 36e5;
function _o(e) {
  let t = de((e) => e.accountId);
  return me({
    queryKey: po.all(t),
    queryFn: () => mo(t),
    enabled: t != null,
    staleTime: ho,
    gcTime: go,
    select: (t) => t.filter((t) => t.key === e),
  });
}
var vo = a((e, t) => ({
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
  yo = {
    arm: (e) => vo.getState().arm(e),
    consume: (e) => vo.getState().consume(e),
    clear: (e) => vo.getState().clear(e),
  },
  bo = new Set([`copying`, `finishing`]),
  xo = a()((e) => ({
    progress: {},
    apply: (t) =>
      e((e) => {
        let n = O(t.appId),
          { [n]: r, ...i } = e.progress;
        return { progress: bo.has(t.status) ? { ...i, [n]: t } : i };
      }),
  }));
function So(e) {
  return xo((t) => t.progress[e] ?? null);
}
function Co(e) {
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
var wo = new Set();
function To(e, t) {
  let n = t ? `suppressed` : `shown`;
  i(`info`, `Download.FailureShown`, `failure toast ${n}: ${e}`, {
    cause: e,
    surface: `toast`,
    result: n,
    context: { gate: t },
  });
}
function Eo(e) {
  wo.add(O(e));
}
function Do(e) {
  wo.delete(O(e));
}
function Oo(e, t = `library`) {
  let n = t === `library`;
  n && Eo(e),
    I(`verify_game_files`, { appId: e }).catch((r) => {
      n && Do(e),
        i(
          `warn`,
          n ? `Library.VerifyStartFailed` : `Engines.VerifyStartFailed`,
          `verify_game_files failed`,
          { ...M(r), app_id: O(e), context: { error: j(r) } },
        ),
        mt(r, { appId: e, action: `repair`, continue: () => Oo(e, t) });
    });
}
var ko = new Set();
function Ao(e) {
  ko.add(O(e));
}
function jo(e) {
  ko.delete(O(e));
}
var Mo = { Verify: `repair`, Update: `update`, Modify: `modify` };
function No(e) {
  return wo.has(e) ? (wo.delete(e), !0) : !1;
}
function Po(e, t) {
  let n = R.getState().catalog,
    r = ir(e, t, n);
  return Ga(Wa(t ?? [], n), n).some((e) => O(e.appId) === r) ? $n(r, { trigger: `toast` }) : null;
}
function Fo() {
  let e = ve((e) => e.addToast),
    t = xe(),
    { data: a } = gt(),
    o = (0, K.useRef)(a);
  o.current = a;
  let { launchGame: s } = ft(),
    l = (0, K.useRef)(s);
  l.current = s;
  let { launchGame: u } = ft(`library`, { unattended: !0 }),
    d = (0, K.useRef)(u);
  d.current = u;
  let { resumeIncompleteInstall: f } = Da(),
    p = (0, K.useRef)(f);
  p.current = f;
  let { updateGame: m } = ui(),
    h = (0, K.useRef)(m);
  h.current = m;
  let g = (0, K.useRef)((e) => o.current?.find((t) => O(t.appId) === e)),
    _ = (0, K.useRef)(new Set()),
    v = (0, K.useRef)({ count: 0, lastTitle: ``, timer: null }),
    y = (0, K.useRef)(new Map()),
    b = (0, K.useRef)(
      (e) =>
        zr(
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
      let t = o.current?.find((t) => O(t.appId) === e);
      if (!t) return;
      let n = R.getState().catalog[t.appId.itemId];
      return N(n) ?? void 0;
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
              i = O(n),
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
                o = O(n),
                s = b.current(o),
                c = lt({ prereqName: r, prereqDeclined: i, prereqExitCode: a }, s);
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
              if ((xo.getState().apply(r), !r.mainGame)) return;
              let i = O(r.appId),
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
                : r.status === `failed` && e(c.t(Co(r.failure), { title: a }), `error`, 1e4, o);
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
                  o = a ? O(a) : null,
                  s = o ? y.current.get(o) : void 0;
                if (o && s) {
                  y.current.delete(o),
                    e(Sr(s.title, n, r > 0), `error`, 1e4, {
                      gameName: s.title,
                      imageUrl: s.imageUrl,
                      actionLabel: c.t(`downloads:actions.viewDownloads`),
                      actionHandler: () => nr({ targetRoute: `/downloads` }),
                      targetRoute: `/downloads`,
                      quietTimeCategory: `FORCE_SEND`,
                      onNotShown: (e) => To(`dataDriveFull`, e),
                    }) && To(`dataDriveFull`, null);
                  return;
                }
                if (r === 0) return;
                let l = i ? `downloads:toasts.dataDriveFull` : `downloads:toasts.driveFull`;
                e(c.t(l, { drive: n }), `warning`, 1e4, {
                  actionLabel: c.t(`downloads:actions.viewDownloads`),
                  actionHandler: () => nr({ targetRoute: `/downloads` }),
                  targetRoute: `/downloads`,
                  quietTimeCategory: `FORCE_SEND`,
                });
              }),
              r(`folder-update-held-event`, (t) => {
                let { appId: n } = t.payload,
                  r = O(n),
                  i = b.current(r);
                e(c.t(`games:toasts.updateHeldFolderNotWritable`, { title: i }), `warning`, 1e4, {
                  gameName: i,
                  imageUrl: x.current(r),
                  actionLabel: c.t(`games:folderPermission.details`),
                  actionHandler: () =>
                    ut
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
            li(a);
            let f = u?.title ?? s(a),
              p = x.current(a);
            if (No(a)) {
              e(c.t(`games:toasts.allFilesVerified`), `success`, 5e3, {
                gameName: f,
                imageUrl: p,
                targetRoute: Po(a, o.current) ?? `/library`,
              }),
                t.invalidateQueries({ queryKey: B.installed }),
                yo.clear(a);
              continue;
            }
            t.invalidateQueries({ queryKey: B.installed }),
              t.invalidateQueries({ queryKey: Ve }),
              t.invalidateQueries({ queryKey: po.root });
            let h = `/downloads`,
              v = ir(a, o.current, R.getState().catalog),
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
                  secondaryActionHandler: () => nr({ targetRoute: h }),
                  targetRoute: h,
                  quietTimeCategory: `FORCE_SEND`,
                }),
              S = yo.consume(a),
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
                    (await I(`get_installed_games`)).some((e) => O(e.appId) === a) &&
                      (b(),
                      (await I(`deeplink_launch_held`, { appId: e }).catch(
                        (e) => (
                          i(
                            `warn`,
                            `Download.AutoLaunchHoldReadFailed`,
                            `held-launch read failed; launching on completion`,
                            { app_id: a, ...M(e) },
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
          let i = O(r.appId),
            o = et(n.activeDownloads, i);
          if (
            !n.activeDownloads.has(t) &&
            (!o || (rt(o) && !rt(r))) &&
            !u.has(i) &&
            (li(i), wo.delete(i), yo.clear(i), i in n.failed && !ko.has(i))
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
                o = yr(a.reason);
              if (o === `dataDriveFull`) {
                y.current.set(i, { title: t, imageUrl: x.current(i) });
                continue;
              }
              let {
                  message: l,
                  offersRetry: u,
                  offersFolderDialog: d,
                } = xr(o, {
                  title: t,
                  isEngine: gr(i),
                  refusedBy: ge(a.refusedBy, R.getState().catalog),
                }),
                f = u || d ? r.appId : void 0,
                m = (r.operationKind && Mo[r.operationKind]) || `resume`,
                g = (e) =>
                  ({
                    repair: () => Oo(e, gr(i) ? `engine` : `library`),
                    update: () => h.current(e, t),
                    resume: () => p.current(e, `toast`),
                  })[V.getState().states.get(O(e)) === `canResumeInstall` ? `resume` : m],
                _ = (e) => {
                  ut.getState().open({ appId: e, action: m, continue: g(e) });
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
                onNotShown: (e) => To(o, e),
              }) && To(o, null);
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
var Io = { fraction: null, percent: null };
function Lo(e, t) {
  let n = t && e.totalDownloadBytes > 0,
    r = n ? e.bytesDownloaded : e.bytesInstalled,
    i = n ? e.totalDownloadBytes : e.totalInstallBytes;
  return i > 0
    ? { fraction: Math.max(0, Math.min(1, r / i)), percent: Qe(r, i) }
    : { fraction: 0, percent: 0 };
}
function Ro(e) {
  let t = e.operation?.actions;
  if (!t || (t.secondary.length === 0 && t.implicit.length === 0)) return [];
  let n = new Map((e.operation?.actionProgress ?? []).map((e) => [O(e.appId), e])),
    r = new Map((e.operation?.actionSizes ?? []).map((e) => [O(e.appId), e.installBytes])),
    i = $e(e).phase === `transfer`,
    a = (e, t) => {
      let a = O(e),
        o = n.get(a);
      return {
        appId: e,
        key: a,
        role: t,
        installBytes: o ? o.totalInstallBytes : (r.get(a) ?? null),
        ...(o ? Lo(o, i) : Io),
      };
    };
  return [
    a(t.primary.appId, `primary`),
    ...t.secondary.map((e) => a(e.appId, `secondary`)),
    ...t.implicit.map((e) => a(e.appId, `implicit`)),
  ];
}
function zo(e) {
  return e.operation?.actions?.primary.appId ?? e.appId;
}
var Bo = new Set([
    `preparing`,
    `downloading`,
    `installing`,
    `verifying`,
    `repairing`,
    `finalizing`,
  ]),
  Vo = new Set([`canLaunch`, `update`]),
  Ho = new Set([
    `queued`,
    `installing`,
    `updating`,
    `paused`,
    `verifying`,
    `repairing`,
    `repairingPaused`,
  ]);
function Uo(e, t, n, r) {
  if (!e || !t || O(zo(e)) === n || !nt(e).includes(n) || r === `unknown` || Ho.has(r)) return null;
  let i = Bo.has(e.status);
  return (!i && e.status !== `paused`) || (!i && Vo.has(r))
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
function Wo(e) {
  let t = Ue(e);
  return (
    W((n) => {
      let r = e ? Go(n, e) : void 0;
      return Uo(r, r !== void 0 && n.queueTopology.activeKey === tt(r), e, t);
    }) ?? t
  );
}
function Go(e, t) {
  let { activeKey: n } = e.queueTopology,
    r = n ? e.activeDownloads.get(n) : void 0;
  return r && nt(r).includes(t) ? r : et(e.activeDownloads, t);
}
function Ko(e, t) {
  let { t: n } = E([`games`]),
    r = _t(),
    i = ke((e) => e.statuses),
    a = (0, K.useMemo)(() => {
      let t = new Map();
      for (let n of e ?? []) t.set(O(n.appId), n);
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
var qo = `__ue_core`,
  Jo = {
    [qo]: `unrealEngine:components.core`,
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
function Yo(e) {
  return Jo[e] ?? null;
}
var Xo = new Set([
  qo,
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
function Zo() {
  let { t: e } = E([`unrealEngine`]);
  return (0, K.useCallback)(
    (t) =>
      Xo.has(t.uniqueId)
        ? e(`unrealEngine:moduleDescriptions.${t.uniqueId}`)
        : e(`unrealEngine:module.descriptionMissing`),
    [e],
  );
}
function Qo(e) {
  return e.startsWith(`platform_`) ? `targetPlatform` : `component`;
}
function $o() {
  let { t: e } = E([`unrealEngine`]);
  return (0, K.useCallback)(
    (t) => {
      let n = Yo(t.uniqueId);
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
    sizeLine: `S9R19us6`,
    actions: `_6wox3SFA`,
    options: `iM4j2tSb`,
    sizeIcon: `zscmMw-i`,
  },
  es = {
    tabbed: `SnttRAzB`,
    header: `_7B95iQO6`,
    chevron: `CBtVb1lp`,
    chevronOpen: `twR0W6Cu`,
    title: `_2uexjdYX`,
    summary: `wQadMLtX`,
    body: `k-nz3PhQ`,
  },
  X = l();
function ts({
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
    className: r ? es.tabbed : void 0,
    "data-tabbed": r || void 0,
    "data-testid": a,
    children: [
      (0, X.jsxs)(`button`, {
        type: `button`,
        className: es.header,
        onClick: () => s((e) => !e),
        "aria-expanded": o,
        "aria-controls": c,
        "data-testid": a ? `${a}-toggle` : void 0,
        children: [
          (0, X.jsx)(te, {
            width: 16,
            height: 16,
            className: `${es.chevron} ${o ? es.chevronOpen : ``}`,
          }),
          (0, X.jsx)(d, { variant: `body-md`, as: `span`, className: es.title, children: e }),
          t != null &&
            (0, X.jsx)(d, {
              variant: r ? `body-md` : `body-sm`,
              color: `secondary`,
              as: `span`,
              className: es.summary,
              children: t,
            }),
        ],
      }),
      o && (0, X.jsx)(`div`, { id: c, className: es.body, children: i }),
    ],
  });
}
function ns(e) {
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
function rs(e) {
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
function is(e, t) {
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
  as = `clamp(640px, 85vh, 960px)`;
function os() {
  return [ct((e) => e.ueModuleViewMode), ct((e) => e.setUeModuleViewMode)];
}
function ss({ value: e, onChange: t }) {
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
function cs() {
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
function ls(e, t) {
  if (t.length === 0) return !1;
  let n = new Set(t);
  return e.tags.some((e) => n.has(e));
}
function us({ uniqueId: e }) {
  let { t } = E([`unrealEngine`]);
  return (0, X.jsx)(`span`, {
    className: Z.eyebrow,
    children: t(
      Qo(e) === `component`
        ? `unrealEngine:module.categoryComponent`
        : `unrealEngine:module.categoryTargetPlatform`,
    ),
  });
}
function ds({ uniqueId: e, description: t, className: n }) {
  let [r, i] = cs();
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
function fs({ title: e }) {
  let [t, n] = cs();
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
function ps({ uniqueId: e, removing: t }) {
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
function ms({ bytes: e }) {
  let t = _t();
  return e == null || e <= 0
    ? null
    : (0, X.jsx)(d, { variant: `paragraph-sm`, color: `secondary`, as: `span`, children: t(e) });
}
function hs({ comp: e, title: t, selected: n, locked: r, forced: i = !1, onToggle: a }) {
  return (0, X.jsx)(x, {
    checked: r || n,
    onChange: a,
    disabled: r,
    "aria-label": t,
    "data-forced": i,
    "data-testid": s.moduleCard.switch(e.uniqueId),
  });
}
function gs({ uniqueId: e, label: t, className: n }) {
  return t
    ? (0, X.jsx)(`p`, { className: n, "data-testid": s.moduleCard.requires(e), children: t })
    : null;
}
function _s(e) {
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
          (0, X.jsx)(us, { uniqueId: c }),
          (0, X.jsx)(d, { variant: `heading-sm`, as: `h3`, color: `primary`, children: n }),
          (0, X.jsx)(ds, { uniqueId: c, description: r, className: Z.description }),
          (0, X.jsx)(gs, { uniqueId: c, label: i, className: Z.requires }),
          (a || o) && (0, X.jsx)(ps, { uniqueId: c, removing: o }),
        ],
      }),
      (0, X.jsxs)(`div`, {
        className: Z.cardFooter,
        children: [(0, X.jsx)(hs, { ...e }), (0, X.jsx)(ms, { bytes: t.installSize })],
      }),
    ],
  });
}
function vs(e) {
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
              (0, X.jsx)(fs, { title: n }),
              a && (0, X.jsx)(ps, { uniqueId: o, removing: !0 }),
            ],
          }),
          (0, X.jsx)(ds, { uniqueId: o, description: r, className: Z.rowDescription }),
        ],
      }),
      (0, X.jsxs)(`div`, {
        className: Z.rowControls,
        children: [
          (0, X.jsxs)(`div`, {
            className: Z.rowMeta,
            children: [(0, X.jsx)(us, { uniqueId: o }), (0, X.jsx)(ms, { bytes: t.installSize })],
          }),
          (0, X.jsx)(hs, { ...e }),
          (0, X.jsx)(gs, { uniqueId: o, label: i, className: Z.rowRequires }),
        ],
      }),
    ],
  });
}
function ys({ value: e, onChange: t, disabled: n = !1 }) {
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
function bs(e, t) {
  let n = e.filter((e) => ls(e, t)).length;
  return n > 0 && n < e.length;
}
function xs({ components: e, installedTags: t, query: n, installFilter: r, resolveTitle: i }) {
  let a = r !== void 0 && bs(e, t),
    o = n.trim().toLowerCase();
  return {
    visible: e.filter((e) => {
      if (o && !i(e).toLowerCase().includes(o)) return !1;
      if (!a || r === `all`) return !0;
      let n = ls(e, t);
      return r === `installed` ? n : !n;
    }),
    canPartition: a,
  };
}
function Ss({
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
    f = $o(),
    p = Zo(),
    m = (t) => {
      let n = Ti(t)
        .map((t) => e.find((e) => e.uniqueId === t))
        .filter((e) => e !== void 0)
        .map(f);
      return n.length === 0 ? null : d(`unrealEngine:module.requires`, { modules: n.join(`, `) });
    },
    h = l !== void 0,
    g = (0, K.useMemo)(
      () =>
        h ? new Set(e.filter((e) => !e.isRequired && ls(e, t)).map((e) => e.uniqueId)) : new Set(),
      [e, t, h],
    ),
    { visible: _ } = xs({
      components: e,
      installedTags: t,
      query: a,
      installFilter: o,
      resolveTitle: f,
    }),
    v = u === `list` ? vs : _s;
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
function Cs(e) {
  return A(e) && e.code === `DOWNLOAD_NOT_PERMITTED`;
}
function ws(e, { platformIsFinal: t }) {
  return Cs(e)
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
  Ts = {
    c5c30696e4e0482f9c0a170873975230: `fab`,
    "1ce536b653df463bb2492f529d832b71": `quixelBridge`,
  };
function Es() {
  let { t: e } = E([`unrealEngine`]);
  return (0, K.useCallback)(
    (t) => {
      switch (Ts[t]) {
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
function Ds(e, t, n, r) {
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
function Os({ item: e, busy: t, onToggle: n, onRemove: r, onUpdate: i, layout: a }) {
  let { t: o } = E([`unrealEngine`]);
  return (0, X.jsxs)(`div`, {
    className: Q.controls,
    "data-layout": a,
    children: [
      (0, X.jsx)(ks, { item: e, busy: t, onToggle: n, onRemove: r }),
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
function ks({ item: e, busy: t, onToggle: n, onRemove: r }) {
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
function As({ item: e }) {
  return e.update === `available`
    ? (0, X.jsx)(`span`, {
        className: Q.updateDot,
        "aria-hidden": `true`,
        "data-testid": s.pluginCard.updateDot(e.appName),
      })
    : null;
}
function js({ item: e }) {
  let { t } = E([`unrealEngine`]);
  return (0, X.jsx)(`span`, {
    className: Z.eyebrow,
    children:
      e.kind === `marketplace`
        ? t(`unrealEngine:plugin.categoryFab`)
        : t(`unrealEngine:plugin.categoryIncluded`),
  });
}
function Ms({ item: e, mode: t, className: n }) {
  let { t: r } = E([`unrealEngine`]),
    i = Ds(r, t, e.status, e.update);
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
function Ns({ item: e }) {
  let t = _t();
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
function Ps({ item: e, className: t }) {
  let [n, r] = cs();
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
function Fs({ item: e, mode: t, busy: n = !1, onToggle: r, onRemove: i, onUpdate: a }) {
  return (0, X.jsxs)(`section`, {
    className: `${Z.card} ${Q.card}`,
    "data-kind": e.kind,
    "data-mode": t,
    "data-testid": s.pluginCard.card(e.appName),
    children: [
      (0, X.jsxs)(`div`, {
        className: Z.cardBody,
        children: [
          (0, X.jsx)(js, { item: e }),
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
                  (0, X.jsx)(As, { item: e }),
                ],
              }),
              (0, X.jsx)(Ms, { item: e, mode: t }),
            ],
          }),
          (0, X.jsx)(Ps, { item: e, className: `${Z.description} ${Q.description}` }),
        ],
      }),
      (0, X.jsxs)(`div`, {
        className: Z.cardFooter,
        children: [
          (0, X.jsx)(Os, {
            item: e,
            busy: n,
            onToggle: r,
            onRemove: i,
            onUpdate: a,
            layout: `card`,
          }),
          (0, X.jsx)(Ns, { item: e }),
        ],
      }),
    ],
  });
}
function Is({ item: e, mode: t, busy: n = !1, onToggle: r, onRemove: i, onUpdate: a }) {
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
              (0, X.jsx)(As, { item: e }),
              (0, X.jsx)(Ms, { item: e, mode: t, className: Q.rowStatus }),
            ],
          }),
          (0, X.jsx)(Ps, { item: e, className: Z.rowDescription }),
        ],
      }),
      (0, X.jsxs)(`div`, {
        className: Z.rowControls,
        children: [
          (0, X.jsxs)(`div`, {
            className: Z.rowMeta,
            children: [(0, X.jsx)(js, { item: e }), (0, X.jsx)(Ns, { item: e })],
          }),
          (0, X.jsx)(Os, {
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
function Ls({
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
      (0, X.jsx)(Rs, { mode: e, plugins: t, onGetMore: c }),
      (0, X.jsx)(zs, {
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
function Rs({ mode: e, plugins: t, onGetMore: n }) {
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
function zs({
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
  let p = c === `list` ? Is : Fs;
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
function Bs({ query: e, onQueryChange: t, viewMode: n, onViewModeChange: r, "data-testid": i }) {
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
      (0, X.jsx)(ss, { value: n, onChange: r }),
    ],
  });
}
var Vs = {
  group: `hMXIenNW`,
  head: `_306IHWFi`,
  headContent: `IUDl4vDQ`,
  expand: `Ak1RZLQb`,
  chevron: `_1jWDJ3my`,
  chevronOpen: `_54TseAZd`,
  error: `NaLrnxdV`,
  children: `dB-hnXX-`,
};
function Hs({ comp: e, title: t, row: n, error: r, children: i }) {
  let { t: a } = E([`games`]),
    [o, c] = (0, K.useState)(e.logic?.isDefaultExpanded ?? !1),
    l = (0, K.useId)();
  return (0, X.jsxs)(`div`, {
    className: Vs.group,
    "data-testid": s.selectiveDownload.group(e.uniqueId),
    "data-expanded": o,
    children: [
      (0, X.jsxs)(`div`, {
        className: Vs.head,
        children: [
          (0, X.jsx)(`button`, {
            type: `button`,
            className: Vs.expand,
            onClick: () => c((e) => !e),
            "aria-expanded": o,
            "aria-controls": l,
            "aria-label": a(`games:selectiveInstall.groupExpandAria`, { title: t }),
            "data-testid": s.selectiveDownload.groupExpand(e.uniqueId),
            children: (0, X.jsx)(te, {
              width: 16,
              height: 16,
              className: `${Vs.chevron} ${o ? Vs.chevronOpen : ``}`,
            }),
          }),
          (0, X.jsx)(`div`, {
            className: Vs.headContent,
            children: n ?? (0, X.jsx)(d, { variant: `body-md`, as: `span`, children: t }),
          }),
        ],
      }),
      r &&
        (0, X.jsx)(d, {
          variant: `body-sm`,
          color: `critical`,
          as: `p`,
          className: Vs.error,
          "data-testid": s.selectiveDownload.groupError(e.uniqueId),
          children: r,
        }),
      o && (0, X.jsx)(`div`, { id: l, className: Vs.children, children: i }),
    ],
  });
}
function Us(e, t, n) {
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
function Ws({ title: e, row: t, countLine: n, linkLabel: r, testId: i, linkTestId: a }) {
  let { t: o } = E([`unrealEngine`, `games`]),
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
                children: (0, X.jsx)(te, {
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
function Gs({ modules: e, plugins: t }) {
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
      (0, X.jsx)(Ws, {
        title: n(`unrealEngine:install.tabModules`),
        row: e,
        countLine: r(e),
        linkLabel: n(`unrealEngine:install.summarySelectModules`),
        testId: s.installDialog.summaryModules,
        linkTestId: s.installDialog.summaryModulesLink,
      }),
      t &&
        (0, X.jsx)(Ws, {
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
function Ks(e, t, n) {
  let { plugins: r, isLoading: i } = xt(e, t),
    a = (0, K.useMemo)(() => r.map((e) => e.appId), [r]),
    { sizes: o, isLoading: s } = G(e, a, t),
    c = Es();
  return {
    plugins: r,
    isLoading: i,
    items: (0, K.useMemo)(() => qs(r, n, o, c), [r, n, o, c]),
    selectedSizes: (0, K.useMemo)(() => {
      let e = 0,
        t = 0;
      for (let i of r) {
        let r = O(i.appId);
        (n[r] ?? i.defaultSelected) &&
          ((e += o[r]?.installSize ?? 0), (t += o[r]?.downloadSize ?? 0));
      }
      return { install: e, download: t };
    }, [r, n, o]),
    totalsPending: t && (i || s),
  };
}
function qs(e, t, n, r) {
  return e.map((e) => {
    let i = O(e.appId);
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
function Js({
  moduleCards: e,
  selectedIds: t,
  formatModuleTotal: n,
  onOpenModules: r,
  plugins: i,
}) {
  let a = _t(),
    o = $o(),
    s = Zo(),
    c = e.filter((e) => e.isRequired || t.has(e.uniqueId)),
    l = c.reduce((e, t) => e + (t.installSize ?? 0), 0),
    u = i?.items.filter((e) => e.on) ?? [],
    d = u.reduce((e, t) => e + (t.installSize ?? 0), 0);
  return (0, X.jsx)(Gs, {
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
function Ys({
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
              (0, X.jsx)(ss, { value: d, onChange: f }),
            ],
          })
        : e === `plugins`
          ? (0, X.jsx)(Bs, {
              query: l,
              onQueryChange: u,
              viewMode: d,
              onViewModeChange: f,
              "data-testid": `install-dialog-plugins-search`,
            })
          : void 0,
  });
}
function Xs(e, t, n) {
  let r = new Set((t ?? []).map(O)),
    i = new Set();
  for (let t of e) {
    let e = O(t.appId),
      a = n[t.appId.itemId];
    r.has(e) && a && !be(a) && i.add(e);
  }
  return i;
}
function Zs(e, t, n, r) {
  let i = O(t.appId),
    a = n.length > 0,
    {
      data: o,
      isFetching: s,
      dataUpdatedAt: c,
      errorUpdatedAt: l,
    } = me({
      queryKey: [`dlc-installation-pools`, i, ...n.map((e) => O(e.appId))],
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
    (p === void 0 && l < t) || f({ subject: i, key: [...Xs(n, p, r)].sort().join(`,`) });
  }, [e, a, s, c, l, o, n, r, i, d]);
  let p = d?.subject === i ? d : null,
    m = p?.key ?? ``;
  return {
    defaultOnKeys: (0, K.useMemo)(() => new Set(m ? m.split(`,`) : []), [m]),
    latchId: p ? `${i}|${m}` : null,
  };
}
function Qs(e, t) {
  I(`prefetch_manifest`, { appId: e, hold: t }).catch((e) =>
    i(`warn`, `Install.ManifestHoldFailed`, `manifest hold failed`, {
      ...M(e),
      context: { hold: t },
    }),
  );
}
function $s(e, t) {
  let n = O(e),
    r = (0, K.useRef)(e);
  (0, K.useLayoutEffect)(() => {
    r.current = e;
  });
  let i = (0, K.useRef)(null);
  (0, K.useEffect)(() => {
    if (t)
      return (
        (i.current = O(r.current)),
        Qs(r.current, `pin`),
        () => {
          (i.current = null), Qs(r.current, `release`);
        }
      );
  }, [t]),
    (0, K.useEffect)(() => {
      if (!t || i.current === n) return;
      let e = setTimeout(() => {
        (i.current = n), Qs(r.current, `select`);
      }, 300);
      return () => clearTimeout(e);
    }, [t, n]);
}
var ec = `resolve_sd_selection failed`;
function tc(e, t, n) {
  let [r, a] = (0, K.useState)(() => new Set(n?.() ?? [])),
    [o, s] = (0, K.useState)(null),
    [c, l] = (0, K.useState)(!1),
    u = (0, K.useRef)(r),
    d = (0, K.useRef)(t),
    f = (0, K.useRef)(0),
    p = (0, K.useCallback)((e) => {
      (u.current = e), a(e);
    }, []),
    m = e ? O(e) : null,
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
              if (a.status === `error` || !Li(a.data)) {
                l(!1), s(null), ca(ec, O(r), a.status === `error` ? a.error : sa);
                return;
              }
              let o = a.data,
                c = (t ?? []).filter((e) => !o.selected.includes(e));
              c.length > 0
                ? g([...o.selected, ...c])
                : (l(!1),
                  s(o),
                  p(new Set([...o.selected, ...Oi(d.current, o.selected)])),
                  i(`debug`, `Install.SelectionResolved`, `selection resolved`, {
                    app_id: O(r),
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
              n === f.current && (l(!1), s(null), ca(ec, O(r), e));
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
        let t = Fi(d.current, u.current, e);
        return p(t), g(Array.from(t)), t;
      },
      [g, p],
    );
  return {
    selected: r,
    view: o,
    pending: c,
    locked: (0, K.useMemo)(() => new Set(o?.locked ?? []), [o]),
    groupErrors: (0, K.useMemo)(() => (o && !c ? o.groupErrors : Hi(d.current, r)), [o, c, r]),
    seed: _,
    toggle: v,
  };
}
function nc(e, t) {
  if (e?.components && e.components.length > 0) {
    let t = wi(e.components, ki(e.components), e);
    if (t.installSize > 0) return t;
  }
  return t
    ? { downloadSize: t.downloadSize, installSize: t.installSize }
    : { downloadSize: 0, installSize: 0 };
}
function rc(e, t) {
  let n = ki(e);
  if (t.length === 0) return n;
  let r = ic(e, t);
  return Array.from(Oi(e, [...n, ...r]));
}
function ic(e, t) {
  if (t.length === 0) return [];
  let n = new Set(t.map((e) => e.toLowerCase()));
  return e.filter((e) => e.tags.some((e) => n.has(e.toLowerCase()))).map((e) => e.uniqueId);
}
var ac = `install-dialog-addons-select-all-toggle`,
  oc = (e) => `install-dialog-addon-toggle-${e}`;
function sc(e, t, n, r = new Set()) {
  let i = new Map((t ?? []).map((e) => [O(e.appId), e.shouldBeInstalled])),
    a = {};
  for (let t of e) {
    let e = O(t.appId);
    a[e] = r.has(e) ? !0 : (i.get(e) ?? n.has(e));
  }
  return a;
}
function cc(e) {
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
function lc({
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
    te = (0, K.useId)(),
    re = (0, K.useRef)(a);
  re.current = a;
  let T = _t(),
    D = xe(),
    ie = D.getQueryData(Le.game(e.appId)),
    ae = D.getQueryData(ze.game(e.appId)),
    k = Re(e.appId.namespaceId),
    A = e.appId.namespaceId === `ue`,
    ce = $o(),
    ue = (0, K.useCallback)((e) => (k ? ce(e) : e.title), [k, ce]),
    de = nc(ie, ae),
    fe = de.installSize <= 0,
    pe = ie?.components ?? [],
    [N, he] = (0, K.useState)(``),
    ge = yt(N),
    ve = ct((e) => e.desktopShortcutOnInstall),
    ye = ct((e) => e.setDesktopShortcutOnInstall),
    be = yi(le(), e.appId),
    Se = be && ve,
    [Ce, we] = (0, K.useState)(de.downloadSize),
    [P, Te] = (0, K.useState)(de.installSize),
    [F, Ee] = (0, K.useState)(fe),
    [L, De] = (0, K.useState)(pe),
    [Oe, ke] = (0, K.useState)(ie !== void 0),
    [Ae, je] = (0, K.useState)(() => ({
      baseDownloadSize: ie?.baseDownloadSize,
      baseInstallSize: ie?.baseInstallSize,
    })),
    {
      selected: Me,
      view: Ne,
      pending: Pe,
      locked: Fe,
      groupErrors: Ie,
      seed: z,
      toggle: B,
    } = tc(e.appId, L, () => ki(pe)),
    [Ve, He] = (0, K.useState)(!1),
    [Ue, We] = (0, K.useState)(null),
    [Ge, Ke] = (0, K.useState)(null),
    [Je, Ye] = (0, K.useState)(null),
    [U, Xe] = (0, K.useState)(null),
    [Ze, Qe] = (0, K.useState)(`settings`),
    [$e, et] = (0, K.useState)(``),
    [tt, nt] = os(),
    [rt, it] = (0, K.useState)(``),
    [at, ot] = (0, K.useState)(!1),
    [W, st] = (0, K.useState)(!1),
    [lt, ut] = (0, K.useState)({}),
    dt = (0, K.useRef)(new Set()),
    ft = (0, K.useRef)(Me);
  (0, K.useEffect)(() => {
    ft.current = Me;
  }, [Me]);
  let { startInstall: pt, getManifestInfo: mt } = Da(),
    ht = Be(e.appId.itemId),
    xt = h || oe(e, ht),
    G = O(e.appId),
    St = (0, K.useRef)(G),
    Ct = (0, K.useRef)(null);
  (0, K.useEffect)(() => {
    Qe(`settings`), et(``), it(``), ot(!1), st(!1), ut({}), dt.current.clear();
  }, [t, G]),
    $s(e.appId, t);
  let wt = (0, K.useMemo)(() => zi(L, Ne), [L, Ne]),
    Tt = (0, K.useMemo)(() => wt.filter((e) => !e.invisible), [wt]),
    Et = (0, K.useCallback)((e) => e.isRequired || Fe.has(e.uniqueId), [Fe]),
    Dt = Us(L, Ie, ue),
    Ot = Dt.size > 0,
    kt = Tt.some((e) => !e.isRequired),
    At = k,
    jt = (0, K.useMemo)(() => {
      let e = Ae.baseInstallSize;
      return !k || e == null || e <= 0
        ? Tt
        : [
            {
              title: qo,
              titleTranslate: !1,
              description: ``,
              isRequired: !0,
              uniqueId: qo,
              isDefaultSelected: !0,
              tags: [],
              invisible: !1,
              installSize: e,
              downloadSize: Ae.baseDownloadSize ?? null,
            },
            ...Tt,
          ];
    }, [k, Ae.baseInstallSize, Ae.baseDownloadSize, Tt]),
    Mt = jt.filter((e) => e.isRequired || Me.has(e.uniqueId)).length,
    Nt = (Ze === `modules` && !kt) || (Ze === `plugins` && !A) ? `settings` : Ze,
    Pt = gt().data,
    Ft = R((e) => e.catalog),
    It = V((e) => e.states),
    q = (0, K.useMemo)(() => ma(e, Pt ?? [], Ft, It), [e, Pt, Ft, It]),
    Lt = q.length > 0,
    Rt = (u ?? []).map(O).sort().join(`,`),
    zt = (0, K.useMemo)(() => new Set(Rt ? Rt.split(`,`) : []), [Rt]),
    Bt = (0, K.useMemo)(
      () => q.filter((e) => zt.has(O(e.appId))).map((e) => oe(e, Ft[e.appId.itemId])),
      [q, zt, Ft],
    ),
    { data: Vt, isLoading: Ht } = me({
      queryKey: [`dlc-manifest-sizes`, G, ...q.map((e) => O(e.appId))],
      queryFn: () =>
        I(`get_dlc_manifest_sizes`, { parentAppId: e.appId, items: q.map((e) => e.appId) }),
      enabled: t && Lt,
      staleTime: 0,
    }),
    {
      plugins: Ut,
      isLoading: Wt,
      items: Gt,
      selectedSizes: Kt,
      totalsPending: qt,
    } = Ks(e.appId, t && A, lt),
    Jt = Ut.length > 0,
    { data: Yt, isLoading: Xt } = me({
      queryKey: [`dlc-config`, G],
      queryFn: () => I(`get_app_configuration`, { parentAppId: e.appId }),
      enabled: t && (Lt || A),
      staleTime: 0,
    }),
    Zt = Ko(Vt, Ht),
    { defaultOnKeys: Qt, latchId: $t } = Zs(t, e, q, Ft),
    [en, tn] = (0, K.useState)(null),
    nn = Lt && ($t === null || en !== $t),
    rn = (0, K.useMemo)(() => {
      let e = {};
      for (let t of Vt ?? []) e[O(t.appId)] = t.installSize ?? 0;
      return e;
    }, [Vt]),
    an = (0, K.useMemo)(() => {
      let e = {};
      for (let t of Vt ?? []) e[O(t.appId)] = t.downloadSize ?? 0;
      return e;
    }, [Vt]),
    [J, on] = (0, K.useState)({}),
    sn = (0, K.useRef)(new Set());
  (0, K.useEffect)(() => {
    sn.current = new Set();
  }, [G]),
    (0, K.useEffect)(() => {
      t
        ? (on((e) => {
            let t = sc(q, Yt, Qt, zt);
            for (let n of sn.current) n in t && n in e && (t[n] = e[n]);
            return t;
          }),
          tn($t))
        : ((sn.current = new Set()), tn(null));
    }, [t, q, Yt, Qt, $t, zt]),
    (0, K.useEffect)(() => {
      if (!t || !Jt) return;
      let e = new Map((Yt ?? []).map((e) => [O(e.appId), e.shouldBeInstalled]));
      ut((t) => {
        let n = {};
        for (let r of Ut) {
          let i = O(r.appId);
          n[i] = dt.current.has(i) ? (t[i] ?? r.defaultSelected) : (e.get(i) ?? r.defaultSelected);
        }
        return n;
      });
    }, [t, Jt, Ut, Yt]);
  let cn = (0, K.useCallback)((e, t) => {
      dt.current.add(e), ut((n) => ({ ...n, [e]: !t }));
    }, []),
    ln = (0, K.useCallback)((e) => {
      sn.current.add(e), on((t) => ({ ...t, [e]: !t[e] }));
    }, []),
    un = q.map((e) => O(e.appId)).filter((e) => Zt(e).selectable),
    dn = un.length > 0 && un.every((e) => J[e]),
    fn = (e) => {
      for (let e of un) sn.current.add(e);
      on((t) => ({ ...t, ...Object.fromEntries(un.map((t) => [t, e])) }));
    },
    pn = m ? (J[O(m.appId)] ?? zt.has(O(m.appId))) : !1,
    mn = (0, K.useMemo)(() => {
      let e = 0;
      for (let t of q) {
        let n = O(t.appId);
        J[n] && (e += rn[n] ?? 0);
      }
      return e;
    }, [q, J, rn]),
    hn = (0, K.useMemo)(() => {
      let e = 0;
      for (let t of q) {
        let n = O(t.appId);
        J[n] && (e += an[n] ?? 0);
      }
      return e;
    }, [q, J, an]),
    gn = (0, K.useCallback)(
      (e) => {
        let t = B(e),
          n = wi(L, Array.from(t), Ae);
        we(n.downloadSize), Te(n.installSize);
      },
      [B, L, Ae],
    );
  (0, K.useEffect)(() => {
    let e = Bi(Ne);
    !e ||
      e.installSize <= 0 ||
      (we(e.downloadSize),
      Te(e.installSize),
      He(!1),
      Ee(!1),
      Xe((e) => (e === `unresolved` ? null : e)));
  }, [Ne]),
    (0, K.useEffect)(() => {
      St.current = G;
      let n = G;
      if (!t) return;
      if ((Xe(null), !N)) {
        let t = k ? qe(D) : Promise.resolve([]);
        Promise.all([I(`get_settings`), t])
          .then(([t, r]) => {
            if (St.current !== n) return;
            let i = bt(e.appId, t, r, se.getState().installDirDefaults);
            he((e) => e || i);
          })
          .catch((e) => {
            i(`warn`, `Install.DefaultDirLoadFailed`, `get_settings failed`, {
              ...M(e),
              context: { error: j(e) },
            });
          });
      }
      let r = (t, r) => {
          let { selectedTags: a, estimate: o } = cc(r),
            s = ze.game(e.appId, a),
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
                  e.installSize > 0 && D.setQueryData(s, e), St.current === n && c(e);
                })
                .catch((r) => {
                  i(`warn`, `Install.ManifestFallbackFailed`, `manifest fallback failed`, {
                    ...M(r),
                    reason: t,
                    app_id: O(e.appId),
                    context: { error: r },
                  }),
                    St.current === n && (Xe(ws(r, { platformIsFinal: k }) ?? `unresolved`), Ee(!1));
                }));
        },
        a = (t) => {
          if ((ke(!0), t?.components && t.components.length > 0)) {
            De(t.components),
              je({ baseDownloadSize: t.baseDownloadSize, baseInstallSize: t.baseInstallSize });
            let n = rc(t.components, re.current);
            z(n, null, ic(t.components, re.current));
            let a = wi(t.components, n, t);
            a.installSize > 0
              ? (we(a.downloadSize), Te(a.installSize), He(!1), Ee(!1))
              : (i(
                  `warn`,
                  `Install.ComponentSizesMissing`,
                  `SD components have null sizes, falling back to manifest`,
                  { app_id: O(e.appId) },
                ),
                r(`sd-null-sizes`, { kind: `selection`, tags: Ai(n, t.components) }));
          } else De([]), r(`no-sd-components`, { kind: `whole-build` });
        },
        o = D.getQueryData(Le.game(e.appId));
      o === void 0
        ? (Ee(!0),
          ke(!1),
          I(`get_selective_download_info`, { appId: e.appId, purpose: `install_dialog` })
            .then((e) => {
              St.current === n && a(e);
            })
            .catch((t) => {
              if (
                (i(`warn`, `Install.ComponentInfoFailed`, `SD info unavailable`, {
                  ...M(t),
                  app_id: O(e.appId),
                  context: { error: t },
                }),
                St.current !== n)
              )
                return;
              let r = ws(t, { platformIsFinal: k });
              r === null ? (ke(!0), Xe(`unresolved`), Ee(!1)) : (Xe(r), Ee(!1));
            }))
        : a(o);
    }, [t, G, mt, D, k, z]),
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
              if (r || O(e.payload.appId) !== G) return;
              let t = e.payload.info.components;
              if (t.length === 0) return;
              let n = ft.current,
                i = Array.from(
                  Oi(
                    t,
                    t.filter((e) => e.isRequired || n.has(e.uniqueId)).map((e) => e.uniqueId),
                  ),
                );
              De(t),
                je({
                  baseDownloadSize: e.payload.info.baseDownloadSize,
                  baseInstallSize: e.payload.info.baseInstallSize,
                }),
                z(i, i);
              let a = wi(t, i, e.payload.info);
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
    }, [t, G, z]),
    (0, K.useEffect)(() => {
      if (!t || !N) {
        We(null), Ke(null);
        return;
      }
      let e = !1,
        n = setTimeout(() => {
          I(`get_disk_free_space`, { path: N })
            .then((t) => {
              e || We(t);
            })
            .catch((t) => {
              i(`warn`, `Install.FreeSpaceQueryFailed`, `get_disk_free_space failed`, {
                ...M(t),
                context: { error: j(t) },
              }),
                e || We(null);
            })
            .finally(() => {
              e || Ke(N);
            });
        }, 300);
      return () => {
        (e = !0), clearTimeout(n);
      };
    }, [t, N]),
    (0, K.useEffect)(() => {
      if (!t || !N) {
        Ye(null);
        return;
      }
      Ye(null);
      let e = setTimeout(() => {
        I(`check_install_location_writable`, { path: N })
          .then(Ye)
          .catch(() => Ye(null));
      }, 300);
      return () => clearTimeout(e);
    }, [t, N]);
  let _n = (0, K.useMemo)(() => Wi(Me, L, Ne, Pe), [Me, L, Ne, Pe]),
    vn = L.length > 0 ? _n : null,
    { data: yn } = me({
      queryKey: [`install-path-depth`, G, vn],
      queryFn: () => I(`get_install_path_depth`, { appId: e.appId, selectedTags: vn }),
      enabled: t && !F && Oe && U === null,
      staleTime: 1 / 0,
      retry: !1,
    }),
    bn = is(N, yn),
    xn = P + mn + Kt.install,
    Sn = Ce + hn + Kt.download,
    Cn = Gi(Ue, xn) && !Ve,
    wn = Ue !== null && xn > 0 && !Cn && xn > Ue * 0.9,
    Tn = t && N !== `` && Ge === N,
    En = Je === `notWritable`,
    Dn = Je === `unavailable`,
    On = En || Dn,
    kn = nn || (Qt.size > 0 && Xt) || (A && Wt) || (Jt && Xt),
    An = (0, K.useRef)(null),
    jn = (0, K.useCallback)(() => ((An.current ??= crypto.randomUUID()), An.current), []),
    Mn = (0, K.useRef)(!1),
    Nn = (0, K.useRef)(!1),
    Pn = (0, K.useCallback)(() => {
      if (Nn.current || F || U !== null || P <= 0) return;
      Nn.current = !0;
      let t = Tn ? Ue : null;
      o(`Game.InstallDialogShown`, {
        ..._e(e.appId),
        operation_id: jn(),
        result: `succeeded`,
        reason: null,
        has_enough_space: t === null ? null : !Cn,
        required_bytes: P,
        free_bytes: t,
        has_selective_download: L.length > 0,
      });
    }, [F, U, P, Tn, Ue, Cn, L.length, e.appId, jn]),
    Fn = (0, K.useCallback)(
      (t, n) => {
        Mn.current ||
          ((Mn.current = !0),
          Pn(),
          o(`User.GameInstallDialogClosed`, {
            ..._e(e.appId),
            operation_id: jn(),
            result: t,
            reason: n,
          }));
      },
      [e.appId, jn, Pn],
    ),
    In = (0, K.useCallback)(() => {
      Fn(
        `cancelled`,
        rs({
          isLoading: F || kn,
          loadError: U,
          installBlocked: v,
          insufficientSpace: Cn,
          locationUnavailable: Dn,
          locationNotWritable: En,
        }),
      ),
        r();
    }, [Fn, F, kn, U, v, Cn, Dn, En, r]),
    Ln = (0, K.useCallback)(async () => {
      let t = Ct.current,
        n = jn();
      Fn(`confirmed`, null), c?.(), r();
      let a = (e) => (J[e] ?? !1) && Zt(e).selectable,
        o = q.filter((e) => a(O(e.appId))).map((e) => e.appId),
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
      if (Lt) {
        let t = q.map((e) => ({ appId: e.appId, shouldBeInstalled: a(O(e.appId)) }));
        try {
          let n = await H.setAppConfiguration(e.appId, t, !1);
          if (n.status === `error`) throw n.error;
        } catch (e) {
          i(`debug`, `Install.AddonSelectionSaveFailed`, `Failed to persist add-on selection`, {
            ...M(e),
            context: { error: e },
          });
        }
      }
      if (s()) return;
      if (Jt) {
        let t = Ut.map((e) => ({
          appId: e.appId,
          shouldBeInstalled: lt[O(e.appId)] ?? e.defaultSelected,
        }));
        try {
          let n = await H.setAppConfiguration(e.appId, t, !1);
          if (n.status === `error`) throw n.error;
        } catch (e) {
          i(
            `debug`,
            `Install.EnginePluginSelectionSaveFailed`,
            `Failed to persist engine-plugin selection`,
            { ...M(e), context: { error: e } },
          );
        }
      }
      if (s() || (aa(e) && (await oa(e.appId, { autoUpdate: W }, D)), s())) return;
      at && yo.arm(G);
      let u = pt(e, N, L.length > 0 ? _n : void 0, {
        createShortcut: Se,
        hasSelectiveDownload: L.length > 0,
        operationId: n,
        secondaryActions: o,
        surface: S,
      });
      t?.release();
      let d = await u;
      at && !d && yo.clear(G), d || l?.(), d && Se && (await bi(e.appId, xt));
    }, [e, N, Se, xt, _n, L, pt, r, c, l, Lt, q, J, Zt, Jt, Ut, lt, at, W, k, G, jn, Fn, S]),
    Rn = (0, K.useCallback)(async () => {
      let e = Ta(G);
      Ct.current = e;
      try {
        await Ln();
      } finally {
        e.release();
      }
    }, [G, Ln]);
  (0, K.useEffect)(() => {
    t
      ? Nn.current ||
        F ||
        (U === null
          ? Tn && Pn()
          : ((Nn.current = !0),
            o(`Game.InstallDialogShown`, {
              ..._e(e.appId),
              operation_id: jn(),
              result: `failed`,
              reason: ns(U),
              has_enough_space: null,
              required_bytes: null,
              free_bytes: null,
              has_selective_download: L.length > 0,
            })))
      : ((Nn.current = !1), (Mn.current = !1), (An.current = null), Xe(null));
  }, [t, F, U, Tn, Pn, L.length, e.appId, jn]);
  let zn = (0, K.useCallback)(async () => {
      try {
        let e = { directory: !0 };
        N && (e.defaultPath = N);
        let t = await vt(e);
        t && typeof t == `string` && he(t);
      } catch {}
    }, [N]),
    Bn = (e) =>
      F
        ? C(`games:installDialog.calculating`)
        : U === null
          ? T(e)
          : C(`games:installDialog.unavailable`),
    Vn = (e) => (qt && !F && U === null ? C(`games:installDialog.calculating`) : Bn(e)),
    Hn =
      Lt &&
      (0, X.jsxs)(ts, {
        title: C(`games:installDialog.addonsTitle`),
        tabbed: At,
        defaultOpen: Bt.length > 0,
        summary: mn > 0 ? T(mn) : void 0,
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
            un.length > 1 &&
            (0, X.jsxs)(`div`, {
              className: `${Y.row} ${Y.selectAllRow}`,
              children: [
                (0, X.jsx)(`div`, {
                  className: Y.rowText,
                  children: (0, X.jsx)(`label`, {
                    className: Y.rowLabel,
                    htmlFor: ac,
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
                    checked: dn,
                    onChange: fn,
                    size: `sm`,
                    id: ac,
                    "aria-label": C(`games:installDialog.addonsSelectAll`),
                    "data-testid": s.installDialog.addonsSelectAll,
                  }),
                }),
              ],
            }),
          (nn ? [] : q).map((e) => {
            let t = O(e.appId),
              n = oe(e, Ft[e.appId.itemId]),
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
                          htmlFor: oc(t),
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
                          checked: J[t] ?? !1,
                          onChange: () => ln(t),
                          size: `sm`,
                          id: oc(t),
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
    Un =
      Bt.length > 0 &&
      (0, X.jsx)(d, {
        variant: `body-sm`,
        color: `secondary`,
        as: `p`,
        "data-testid": `install-dialog-addon-requires-base`,
        children: C(`games:installDialog.addonRequiresBase`, { addon: Bt.join(`, `), game: xt }),
      }),
    Wn =
      k &&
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
            checked: W,
            onClick: () => st((e) => !e),
            label: C(`unrealEngine:install.autoUpdateLabel`),
            "data-testid": `install-dialog-auto-update`,
          }),
        ],
      }),
    Gn = (0, X.jsx)(Ls, {
      mode: `install`,
      plugins: Gt,
      query: rt,
      viewMode: tt,
      onToggle: (e, t) => cn(e, !t),
      onGetMore: x,
      className: `${Y.panelStack} ${Y.scrollGutter}`,
    }),
    Kn =
      At &&
      (0, X.jsx)(Js, {
        moduleCards: jt,
        selectedIds: Me,
        formatModuleTotal: Bn,
        onOpenModules: kt ? () => Qe(`modules`) : void 0,
        plugins: A ? { items: Gt, onOpen: () => Qe(`plugins`) } : void 0,
      }),
    qn = (0, X.jsxs)(`div`, {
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
              error: On,
              "data-testid": `install-dialog-path`,
            }),
            (0, X.jsx)(p, {
              variant: `secondary`,
              size: `md`,
              onClick: () => void zn(),
              "data-testid": `install-dialog-browse`,
              children: C(`games:actions.browse`),
            }),
          ],
        }),
        En &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `critical`,
            as: `p`,
            "data-testid": `install-dialog-location-not-writable`,
            children: C(`games:installDialog.locationNotWritable`),
          }),
        Dn &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `critical`,
            as: `p`,
            "data-testid": `install-dialog-location-unavailable`,
            children: C(`games:installDialog.locationUnavailable`),
          }),
        !On &&
          bn &&
          yn?.pathLimit != null &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `warning`,
            as: `p`,
            "data-testid": `install-dialog-location-too-long`,
            children: C(`games:installDialog.locationTooLong`, { limit: yn.pathLimit }),
          }),
      ],
    }),
    Jn =
      be &&
      (0, X.jsx)(w, {
        checked: ve,
        onChange: ye,
        label: C(`games:installDialog.createShortcut`),
        "data-testid": `install-dialog-shortcut`,
      }),
    Yn = (e) => {
      let t = ue(e),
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
                  checked: n || Me.has(e.uniqueId),
                  disabled: n,
                  onChange: () => gn(e.uniqueId),
                  "aria-label": C(
                    n
                      ? `games:selectiveInstall.requiredAria`
                      : `games:selectiveInstall.componentAria`,
                    { title: t },
                  ),
                  "data-forced": !e.isRequired && Fe.has(e.uniqueId),
                  "data-testid": s.selectiveDownload.toggle(e.uniqueId),
                }),
              ],
            }),
          ],
        },
        e.uniqueId,
      );
    },
    Xn = (e) =>
      e.comp.logic?.isGroup
        ? (0, X.jsx)(
            Hs,
            {
              comp: e.comp,
              title: ue(e.comp),
              row: Ui(e.comp) ? null : Yn(e.comp),
              error: Dt.get(e.comp.uniqueId) ?? null,
              children: e.children.map(Xn),
            },
            e.comp.uniqueId,
          )
        : Yn(e.comp),
    Zn = Vi(Tt).map(Xn),
    Qn =
      kt &&
      (0, X.jsx)(ts, {
        title: C(`games:installDialog.optionsTitle`),
        defaultOpen: !1,
        summary: !F && U === null && P > 0 ? T(P) : void 0,
        "data-testid": `install-dialog-options`,
        children: Zn,
      }),
    $n = (0, X.jsxs)(`div`, {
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
        (0, X.jsx)(Ss, {
          components: jt,
          selectedIds: Me,
          lockedIds: Fe,
          onToggle: gn,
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
    er = (0, X.jsxs)(`div`, {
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
                    k && (0, X.jsx)(ee, { width: 20, height: 20, className: Y.sizeIcon }),
                    (0, X.jsx)(d, {
                      variant: k ? `ui-md` : `body-sm`,
                      color: `secondary`,
                      as: `span`,
                      children: C(`games:installDialog.downloadSize`),
                    }),
                    (0, X.jsx)(d, {
                      variant: k ? `ui-md` : `body-sm`,
                      as: `span`,
                      "data-testid": `install-dialog-download-size`,
                      children: Vn(Sn),
                    }),
                  ],
                }),
                (0, X.jsxs)(`div`, {
                  className: Y.sizeLine,
                  children: [
                    k && (0, X.jsx)(ne, { width: 20, height: 20, className: Y.sizeIcon }),
                    (0, X.jsx)(d, {
                      variant: k ? `ui-md` : `body-sm`,
                      color: `secondary`,
                      as: `span`,
                      children: C(`games:installDialog.requiredSpace`),
                    }),
                    (0, X.jsx)(d, {
                      variant: k ? `ui-md` : `body-sm`,
                      as: `span`,
                      "data-testid": `install-dialog-required-size`,
                      children: Vn(xn),
                    }),
                  ],
                }),
              ],
            }),
            (0, X.jsxs)(`div`, {
              className: Y.actions,
              children: [
                (0, X.jsx)(p, {
                  variant: `ghost`,
                  size: `md`,
                  onClick: In,
                  "data-testid": `install-dialog-cancel`,
                  children: C(`common:actions.cancel`),
                }),
                (0, X.jsx)(p, {
                  variant: `primary`,
                  size: `md`,
                  onClick: () => void Rn(),
                  disabled: F || kn || U !== null || Cn || On || v || Ot,
                  "aria-describedby": v ? te : void 0,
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
            id: te,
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
        !F &&
          U !== null &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `critical`,
            as: `p`,
            "data-testid": `install-dialog-manifest-error`,
            children: C(
              U === `refused`
                ? `games:tooltip.downloadNotPermitted`
                : U === `notReleased`
                  ? `errors:byCode.ARTIFACT_NOT_RELEASED`
                  : U === `platformUnavailable`
                    ? `errors:byCode.PLATFORM_UNAVAILABLE`
                    : `games:installDialog.downloadInfoError`,
            ),
          }),
        !F &&
          U === null &&
          Cn &&
          Ue !== null &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `critical`,
            as: `p`,
            "data-testid": `install-dialog-disk-insufficient`,
            children: C(`games:installDialog.notEnoughSpace`, {
              required: T(xn),
              available: T(Ue),
            }),
          }),
        !F &&
          U === null &&
          wn &&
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
    onClose: In,
    title:
      m && pn
        ? C(`games:installDialog.titleWithAddon`, { addon: m.name, title: xt })
        : C(`games:installDialog.title`, { title: xt }),
    size: At ? `xl` : void 0,
    variant: At ? `spacious` : void 0,
    height: At ? as : void 0,
    bodyScroll: !At,
    footer: er,
    "data-testid": `install-dialog`,
    children: (0, X.jsx)(`div`, {
      className: Y.body,
      children: At
        ? (0, X.jsx)(Ys, {
            value: Nt,
            onChange: Qe,
            title: xt,
            settings: (0, X.jsxs)(`div`, {
              className: Y.panelStack,
              children: [Un, g, Kn, qn, Wn, Jn, Hn],
            }),
            modules: $n,
            modulesDisabled: !kt,
            plugins: A ? Gn : void 0,
            moduleQuery: $e,
            onModuleQueryChange: et,
            pluginQuery: rt,
            onPluginQueryChange: it,
            viewMode: tt,
            onViewModeChange: nt,
          })
        : (0, X.jsxs)(X.Fragment, { children: [Un, g, qn, Wn, Jn, Qn, Hn] }),
    }),
  });
}
var uc = {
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
function dc({
  appId: e,
  components: t,
  installedTags: n,
  base: r,
  installed: i = !1,
  locked: a = !1,
  lockedSelection: o,
}) {
  let s = (0, K.useMemo)(() => Mi(t, n), [t, n]),
    c = i && s === null,
    l = (0, K.useMemo)(() => {
      if (i) return Pi(t, s);
      let e = new Set();
      if (s) for (let t of s) e.add(t);
      else for (let n of t) (n.isRequired || n.isDefaultSelected) && e.add(n.uniqueId);
      return Oi(t, e);
    }, [t, s, i]),
    {
      selected: u,
      view: d,
      pending: f,
      locked: p,
      groupErrors: m,
      seed: h,
      toggle: g,
    } = tc(e, t, () => l);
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
    y = Us(t, m, (e) => e.title),
    b = y.size > 0,
    x = (0, K.useCallback)(() => Wi(u, t, d, f), [u, t, d, f]),
    S = (0, K.useMemo)(() => zi(t, d), [t, d]),
    C = (0, K.useMemo)(() => new Set(t.filter((e) => !e.invisible).map((e) => e.uniqueId)), [t]),
    w = (0, K.useMemo)(() => {
      if (!s) return !0;
      let e = [...u].filter((e) => C.has(e)),
        t = [...s].filter((e) => C.has(e));
      return e.length !== t.length || e.some((e) => !s.has(e));
    }, [u, s, C]),
    { totalInstallSize: ee, totalDownloadSize: te } = (0, K.useMemo)(() => {
      let e = (a ? null : Bi(d)) ?? wi(S, Array.from(_), r);
      return { totalInstallSize: e.installSize, totalDownloadSize: e.downloadSize };
    }, [S, _, r, d, a]),
    {
      addDownloadSize: ne,
      netDiskChange: re,
      hasRemovals: T,
      removedIds: E,
    } = (0, K.useMemo)(() => {
      if (!s)
        return { addDownloadSize: 0, netDiskChange: 0, hasRemovals: c, removedIds: new Set() };
      let e = [],
        t = [];
      for (let t of _) C.has(t) && !s.has(t) && e.push(t);
      for (let e of s) C.has(e) && !_.has(e) && t.push(e);
      let n = wi(S, e),
        r = wi(S, t);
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
    hasRemovals: T,
    removedIds: E,
  };
}
function fc({ selection: e, installed: t, removalWarning: n }) {
  let { t: r } = E(`games`),
    i = _t(),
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
        className: uc.footer,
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
      (0, X.jsx)(pc, { text: n, visible: f }),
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
function pc({ text: e, visible: t, className: n }) {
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
var mc = new Set();
function hc({
  components: e,
  selectedIds: t,
  onToggle: n,
  forcedIds: r = mc,
  groupErrorMessages: i,
  flat: a = !1,
  locked: o = !1,
  pendingIds: c,
}) {
  let { t: l } = E(`games`),
    u = _t(),
    f = (e) => {
      let i = e.isRequired || r.has(e.uniqueId);
      return (0, X.jsxs)(
        `div`,
        {
          className: uc.componentRow,
          "data-testid": s.selectiveDownload.component(e.uniqueId),
          children: [
            (0, X.jsxs)(`div`, {
              className: uc.componentTitle,
              children: [
                (0, X.jsxs)(`div`, {
                  className: uc.componentTitleRow,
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
                    className: uc.componentDescription,
                    children: e.description,
                  }),
              ],
            }),
            e.installSize != null &&
              (0, X.jsx)(d, {
                variant: `body-sm`,
                color: `secondary`,
                as: `span`,
                className: uc.componentSize,
                children: u(e.installSize),
              }),
            (0, X.jsx)(`span`, {
              className: uc.spinnerSlot,
              "aria-hidden": !c?.has(e.uniqueId),
              children:
                c?.has(e.uniqueId) &&
                (0, X.jsx)(re, {
                  className: uc.spinner,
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
            Hs,
            {
              comp: e.comp,
              title: e.comp.title,
              row: Ui(e.comp) ? null : f(e.comp),
              error: i?.get(e.comp.uniqueId) ?? null,
              children: e.children.map(p),
            },
            e.comp.uniqueId,
          )
        : f(e.comp);
  return (0, X.jsx)(`div`, { className: uc.componentList, children: a ? e.map(f) : Vi(e).map(p) });
}
function gc(e) {
  return e == null ? null : A(e) && e.code === `NOT_FOUND` ? `notFound` : `failed`;
}
function _c(e) {
  let t = he({
    mutationKey: [`manageDialog`, `openInstallLocation`],
    mutationFn: () => I(`open_install_location`, { appId: e }),
    meta: { errorReported: !0 },
    onError: (e) => {
      i(`warn`, `Library.Manage.InstallFolderOpenFailed`, `Failed to open install location`, {
        ...M(e),
        context: { error: e },
      });
    },
  });
  return { open: () => t.mutate(), opening: t.isPending, result: gc(t.error), reset: t.reset };
}
export {
  Mi as $,
  Rt as $t,
  _o as A,
  er as At,
  Ia as B,
  Vn as Bt,
  jo as C,
  Cr as Ct,
  Oo as D,
  fr as Dt,
  Eo as E,
  hr as Et,
  to as F,
  $n as Ft,
  ga as G,
  Fn as Gt,
  Oa as H,
  Ln as Ht,
  io as I,
  Xn as It,
  ra as J,
  sn as Jt,
  sa as K,
  pn as Kt,
  ja as L,
  zn as Lt,
  Ga as M,
  nr as Mt,
  Wa as N,
  Zn as Nt,
  Fo as O,
  cr as Ot,
  co as P,
  Qn as Pt,
  ki as Q,
  Bt as Qt,
  Ra as R,
  Bn as Rt,
  zo as S,
  gr as St,
  Ao as T,
  pr as Tt,
  Da as U,
  Cn as Ut,
  Va as V,
  In as Vt,
  pa as W,
  gn as Wt,
  $i as X,
  Ht as Xt,
  ia as Y,
  J as Yt,
  wi as Z,
  Vt as Zt,
  bs as _,
  Lr as _t,
  pc as a,
  Wt as an,
  pi as at,
  Wo as b,
  Ar as bt,
  lc as c,
  Zt as cn,
  vi as ct,
  Es as d,
  qt as dn,
  ui as dt,
  en,
  Li as et,
  Cs as f,
  Ut as fn,
  Wr as ft,
  ss as g,
  Rr as gt,
  ys as h,
  Br as ht,
  fc as i,
  Jt as in,
  mi as it,
  Ua as j,
  tr as jt,
  So as k,
  ir as kt,
  Bs as l,
  Yt as ln,
  di as lt,
  Ss as m,
  Ur as mt,
  _c as n,
  Xt as nn,
  Bi as nt,
  dc as o,
  zt as on,
  fi as ot,
  as as p,
  qr as pt,
  ca as q,
  un as qt,
  hc as r,
  Kt as rn,
  yi as rt,
  uc as s,
  $t as sn,
  _i as st,
  gc as t,
  Qt as tn,
  Ii as tt,
  Ls as u,
  Gt as un,
  ci as ut,
  os as v,
  Pr as vt,
  Do as w,
  wr as wt,
  Ro as x,
  br as xt,
  Ko as y,
  Ir as yt,
  Ha as z,
  Rn as zt,
};
//# sourceMappingURL=useOpenInstallLocation.js.map
