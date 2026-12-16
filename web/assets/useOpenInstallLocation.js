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
      "assets/dist-js-DI1cNxG7.js",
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
import { C as t, S as n, i as r, l as i, n as a, o, s, u as c, x as l } from "./global.js";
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
  h as ee,
  l as te,
  p as x,
  u as ne,
  y as re,
} from "./eds.js";
import { Kt as ie, Lt as S, _t as ae, g as oe, vt as C } from "./icons.js";
import { B as w, t as se } from "./EdsViewModeSelect.js";
import {
  A as ce,
  B as T,
  D as le,
  E as ue,
  G as de,
  I as fe,
  It as E,
  J as pe,
  L as D,
  Lt as O,
  M as me,
  N as k,
  Nt as he,
  O as A,
  R as j,
  S as ge,
  U as _e,
  Y as ve,
  d as ye,
  et as be,
  ft as xe,
  g as Se,
  j as Ce,
  tt as we,
  v as M,
} from "./notificationStore.js";
import { O as Te, T as Ee, i as N, j as De, k as P, n as F } from "./ipc.js";
import {
  B as Oe,
  I as ke,
  J as Ae,
  M as je,
  P as Me,
  R as I,
  V as Ne,
  dt as L,
  ft as R,
  gt as Pe,
  ht as Fe,
  j as Ie,
  l as Le,
  mt as Re,
  nt as ze,
  p as Be,
  q as z,
  rt as B,
  u as Ve,
  ut as He,
  w as Ue,
  z as We,
} from "./useLaunchArgsPreview.js";
import { a as Ge, o as V, r as Ke, t as qe } from "./productStateStore.js";
import { n as H } from "./bindings.js";
import { r as Je } from "./unwrapResult.js";
import { n as Ye } from "./useEngines.js";
import { S as Xe, f as Ze, g as Qe, o as $e, t as et, w as tt, y as nt } from "./useBridge.js";
import {
  a as U,
  c as rt,
  n as it,
  o as at,
  r as ot,
  s as st,
  t as ct,
  x as W,
} from "./downloadStore.js";
import { t as lt } from "./useFeatureFlag.js";
import { r as ut } from "./uiStore.js";
import { a as dt, c as ft, i as pt, n as mt, o as ht, s as gt } from "./useGameLaunch.js";
import { p as _t, t as vt } from "./useLibrary.js";
import { t as yt } from "./useByteFormatters.js";
import { t as bt } from "./nativeDialog.js";
import { i as xt, t as St } from "./engineInstallRoot.js";
import { i as Ct, n as wt } from "./useEnginePlugins.js";
var G = e(t(), 1);
async function Tt(e) {
  await e.unminimize(),
    await e.show(),
    await new Promise((e) => setTimeout(e, 0)),
    await e.setFocus();
}
async function Et(e) {
  if (!N()) return !1;
  let { label: t, route: n, title: r, defaultSize: a, minSize: s } = e,
    { WebviewWindow: c } = await o(
      async () => {
        let { WebviewWindow: e } = await import(`./webviewWindow.js`);
        return { WebviewWindow: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
    ),
    l = await c.getByLabel(t);
  if (l) return await Tt(l), !0;
  try {
    await F(`open_shell_window`, { label: t, route: n, title: r, size: a, minSize: s });
  } catch (e) {
    return (
      i(`warn`, `App.DetachedWindow.CreateFailed`, `open_shell_window failed`, {
        ...O(e),
        context: { label: t, error: e },
      }),
      !1
    );
  }
  return !0;
}
async function Dt(e) {
  if (!N()) return !1;
  let { WebviewWindow: t } = await o(
      async () => {
        let { WebviewWindow: e } = await import(`./webviewWindow.js`);
        return { WebviewWindow: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
    ),
    n = await t.getByLabel(e);
  return n ? (await Tt(n), !0) : !1;
}
var Ot = `downloads-window`,
  K = 960,
  kt = 720,
  At = 760,
  jt = 480,
  Mt = `/downloads-window?surface=downloads`,
  Nt = `downloads-window-open-settings`,
  Pt = `downloads-window-open-downloads`,
  Ft = `downloads-window-open-library`,
  It = `downloads-window-open-develop`,
  Lt = `downloads-window-request-completed`,
  Rt = `downloads-window-completed-snapshot`,
  zt = `downloads-window-recent-change`,
  Bt =
    typeof window < `u` &&
    new URLSearchParams(window.location.search).get(`surface`) === `downloads`;
function Vt() {
  return Bt;
}
async function Ht() {
  return Et({
    label: Ot,
    route: Mt,
    title: s.t(`pageTitle`, { ns: `downloads` }),
    defaultSize: { width: K, height: kt },
    minSize: { width: At, height: jt },
  });
}
async function Ut() {
  return Dt(Ot);
}
async function q() {
  if (!N()) return;
  let { WebviewWindow: e } = await o(
      async () => {
        let { WebviewWindow: e } = await import(`./webviewWindow.js`);
        return { WebviewWindow: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
    ),
    t = await e.getByLabel(Ot);
  if (t)
    try {
      await t.destroy();
    } catch (e) {
      i(`warn`, `Download.Window.DestroyFailed`, `destroy failed, falling back to close`, {
        ...O(e),
        context: { error: e },
      });
      try {
        await t.close();
      } catch (e) {
        i(`warn`, `Download.Window.CloseFailed`, `close fallback also failed`, {
          ...O(e),
          context: { error: e },
        });
      }
    }
}
async function Wt() {
  if (!N()) {
    i(`warn`, `Download.Window.CloseSkipped`, `close skipped — not in Tauri`);
    return;
  }
  let { getCurrentWebviewWindow: e } = await o(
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
      ...O(e),
      context: { error: e },
    });
    try {
      await t.close();
    } catch (e) {
      i(`warn`, `Download.Window.CloseFailed`, `close fallback also failed`, {
        ...O(e),
        context: { error: e },
      });
    }
  }
}
async function Gt() {
  if (!N()) return;
  let { emit: e } = await o(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.m);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await e(Nt);
}
async function Kt(e) {
  if (!N()) return null;
  let { listen: t } = await o(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.m);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(Nt, () => e());
}
async function qt() {
  if (!N()) return;
  let { emit: e } = await o(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.m);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await e(Pt);
}
async function Jt(e) {
  if (!N()) return null;
  let { listen: t } = await o(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.m);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(Pt, () => e());
}
async function Yt(e) {
  if (!N()) return;
  let { emit: t } = await o(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.m);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await t(Ft, { gameKey: e });
}
async function Xt(e) {
  if (!N()) return null;
  let { listen: t } = await o(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.m);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(Ft, (t) => {
    let n = t.payload?.gameKey;
    typeof n == `string` && n !== `` && e(n);
  });
}
async function Zt(e) {
  if (!N()) return;
  let { emit: t } = await o(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.m);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await t(It, { gameKey: e });
}
async function Qt(e) {
  if (!N()) return null;
  let { listen: t } = await o(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.m);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(It, (t) => {
    let n = t.payload?.gameKey;
    typeof n == `string` && n !== `` && e(n);
  });
}
async function $t() {
  if (!N()) return;
  let { emit: e } = await o(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.m);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await e(Lt);
}
async function en(e) {
  if (!N()) return null;
  let { listen: t } = await o(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.m);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(Lt, () => e());
}
async function tn(e) {
  if (!N()) return;
  let { emit: t } = await o(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.m);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await t(Rt, e);
}
async function nn(e) {
  if (!N()) return null;
  let { listen: t } = await o(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.m);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(Rt, (t) => {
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
var rn = Bt ? `detached` : `main`;
async function an(e) {
  if (!N()) return;
  let { emit: t } = await o(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.m);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await t(zt, { ...e, origin: rn });
}
function on(e) {
  return Array.isArray(e) ? e.filter((e) => typeof e == `string` && e !== ``) : null;
}
async function sn(e) {
  if (!N()) return null;
  let { listen: t } = await o(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.m);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(zt, (t) => {
    let n = t.payload;
    if (n && n.origin !== rn)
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
          let t = on(n.keys);
          t && e({ kind: `removed`, keys: t });
          return;
        }
        case `history-cleared`:
          e({ kind: `history-cleared` });
          return;
      }
  });
}
var cn = r(() => ({ currentPlatform: `Windows` }));
function ln(e) {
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
async function un() {
  try {
    let { platform: e } = await o(
        async () => {
          let { platform: e } = await import(`./dist-js-DI1cNxG7.js`).then((e) => e.t);
          return { platform: e };
        },
        __vite__mapDeps([7, 2, 4, 5]),
      ),
      t = await e();
    if (t === `linux`) {
      fn();
      return;
    }
    let n = ln(t);
    cn.setState({ currentPlatform: n }), dn(n);
  } catch {}
}
function dn(e) {
  P.getState().hasInitializedPlatformDefault ||
    P.setState({ platformFilters: [e], hasInitializedPlatformDefault: !0 });
}
function fn() {
  P.getState().hasInitializedPlatformDefault ||
    P.setState({ platformFilters: [], hasInitializedPlatformDefault: !0 });
}
var J = { eaApp: `the EA app`, ubisoftConnect: `Ubisoft Connect` },
  pn = 500,
  mn = 0;
function hn() {
  return (0, G.useCallback)(() => {
    let e = performance.now();
    e - mn < pn || ((mn = e), F(`prefetch_exchange_code`).catch(() => {}));
  }, []);
}
var gn = new Set([`Update`, `Modify`, `Verify`]);
function _n(e) {
  let t = new Set();
  for (let n of [...e.queued, ...e.awaitingResume]) gn.has(n.kind) && t.add(n.appKey);
  return t;
}
function vn(e, t, n) {
  let r = U(e, n);
  if (
    (r && r.status !== `uninstalling` && (r.bytesDownloaded > 0 || r.bytesInstalled > 0)) ||
    (r && Xe(r) !== null)
  )
    return !0;
  let i = (e) => e.appKey === n && gn.has(e.kind);
  return t.queued.some(i) || t.awaitingResume.some(i);
}
function yn(e, t) {
  let n = [];
  for (let r of e.values()) {
    if (r.status !== `paused`) continue;
    let e = k(r.appId);
    (r.bytesDownloaded > 0 || r.bytesInstalled > 0 || t.has(e)) && n.push(e);
  }
  return n;
}
function bn(e) {
  let t = [];
  for (let n of e.values()) n.status !== `uninstalling` && t.push(k(n.appId));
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
      return s.t(`games:state.verifying`);
    case `repairing`:
      return s.t(`games:state.repairing`);
    case `installing`:
      return s.t(`games:state.installing`);
    case `queued`:
      return s.t(`games:state.queued`);
    case `updating`:
      return s.t(`games:state.updating`);
    case `uninstalling`:
      return s.t(`games:state.uninstalling`);
    default:
      return e;
  }
}
function En(e, t, n) {
  let r = new Set((e ?? []).map((e) => k(e.appId))),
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
    let r = Ke(e, n);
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
    let r = Ke(e, n);
    r !== `unknown` && Mn.has(r) && t.push(n);
  }
  return t.sort().join(kn);
}
function Pn(e) {
  let t = [];
  for (let n of new Set([...e.states.keys(), ...e.optimisticOverrides.keys()]))
    Ke(e, n) !== `canInstall` && t.push(n);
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
  let { data: e } = $e(),
    t = V(jn),
    n = W((e) => yn(e.activeDownloads, _n(e.queueTopology)).join(kn)),
    r = W((e) => bn(e.activeDownloads).join(kn)),
    i = (0, G.useRef)(void 0);
  return (0, G.useMemo)(() => {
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
  return Re(e.namespaceId);
}
function Vn(e) {
  let t = e.split(`:`);
  if (t.length !== 3) return null;
  let [n, r, i] = t,
    a = i.lastIndexOf(`#`),
    o = a >= 0 ? i.slice(a + 1) : ``,
    s = /^[A-Za-z0-9_.-]+$/.test(o) ? o.toLowerCase() : ``,
    c = s ? i.slice(0, a) : i;
  return !n || !r || !c
    ? null
    : s
      ? { namespaceId: n, itemId: r, appName: c, sublabel: s }
      : { namespaceId: n, itemId: r, appName: c };
}
function Hn(e) {
  let t = Vn(e);
  return !t || !Re(t.namespaceId) ? null : t;
}
async function Un(e) {
  let [{ developPathForAppId: t }, n] = await Promise.all([
    o(
      () => import(`./developPdpPath.js`),
      __vite__mapDeps([
        8, 9, 2, 10, 11, 4, 5, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28,
        29, 30, 31, 32, 33, 34, 35, 36, 7, 37, 38, 39, 40, 41, 42, 1, 3, 6, 43, 44, 45, 46, 47, 48,
        49, 50, 51,
      ]),
    ),
    e.namespaceId === `ue` ? Wn() : void 0,
  ]);
  return t(e, n);
}
async function Wn() {
  let { engineKeys: e, listEngineVersions: t } = await o(
    async () => {
      let { engineKeys: e, listEngineVersions: t } = await import(`./useEngines.js`).then(
        (e) => e.c,
      );
      return { engineKeys: e, listEngineVersions: t };
    },
    __vite__mapDeps([29, 2, 4, 5, 17, 18, 22, 13, 12, 14, 23, 24, 25]),
  );
  try {
    return await Pe.ensureQueryData({
      queryKey: e.all,
      queryFn: t,
      retry: !1,
      meta: { errorReported: !0 },
    });
  } catch (e) {
    i(`warn`, `Engines.EngineListUnavailable`, `engine list unavailable for a Develop route`, {
      ...O(e),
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
  if (N())
    try {
      await H.toastFocusLauncher();
    } catch (e) {
      i(`debug`, `Toast.MainWindowFocusFailed`, `Failed to focus main window`, {
        ...O(e),
        context: { error: e },
      });
    }
}
async function rr() {
  if (N()) {
    try {
      if (await H.socialFocusUndockedPanel()) return;
    } catch (e) {
      i(`debug`, `Toast.SocialPanelFocusFailed`, `social_focus_undocked_panel failed`, {
        ...O(e),
        context: { error: e },
      });
    }
    await nr();
  }
}
async function ir(e) {
  if (e.socialActionQuery) {
    try {
      await F(`social_notification_actioned`, { query: e.socialActionQuery });
    } catch (e) {
      i(`debug`, `Toast.SocialActionReportFailed`, `social_notification_actioned failed`, {
        ...O(e),
        context: { error: e },
      });
    }
    await rr();
  } else await nr();
  if (e.targetRoute) {
    let { router: t } = await o(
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
      { pathname: n, search: r } = t.state.location;
    `${n}${r}` !== e.targetRoute && (await t.navigate(e.targetRoute));
  }
}
function ar(e, t, n) {
  let r = t?.find((t) => k(t.appId) === e);
  if (!r) return null;
  let i = n[r.appId.itemId]?.mainGameItem?.id;
  if (!i) return null;
  let a = t?.find((e) => n[e.appId.itemId]?.id === i);
  return a ? k(a.appId) : null;
}
function or(e, t, n) {
  let r = t?.find((t) => k(t.appId) === e);
  return r && me(n[r.appId.itemId]) ? e : (ar(e, t, n) ?? e);
}
var sr = (e, t) => (n) => {
  i(j(n) ? `warn` : `error`, e, `failed to ${t} download history`, {
    ...O(n),
    context: { error: E(n) },
  });
};
function cr(e, t) {
  let n = new Set(t.map((e) => e.key));
  return [...t, ...e.filter((e) => !n.has(e.key))];
}
var lr = { history: [], accountId: null },
  ur = r()(
    De(
      (e, t) => ({
        ...lr,
        archive: (n) => {
          n.length !== 0 &&
            (e((e) => ({ history: cr(e.history, n) })),
            Je(H.archiveDownloadHistory(t().accountId, n)).catch(
              sr(`Download.HistoryArchiveFailed`, `archive`),
            ));
        },
        clearHistory: () => {
          e({ history: [] }),
            Je(H.clearDownloadHistory(t().accountId)).catch(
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
    let n = await H.getDownloadHistory(e);
    if (t !== fr) return;
    ur.setState({ history: n.status === `ok` ? n.data.map(dr) : [], accountId: e });
  } catch {
    if (t !== fr) return;
    i(`debug`, `Download.HistoryLoadFailed`, `Failed to load download history`);
  }
}
function mr() {
  let e = fe((e) => e.accountId);
  (0, G.useEffect)(() => {
    pr(e);
  }, [e]);
}
function hr(e) {
  an(e).catch((t) => {
    i(`warn`, `Download.Window.ListEditBroadcastFailed`, `list edit broadcast failed`, {
      context: { kind: e.kind, error: E(t) },
    });
  });
}
function gr(e) {
  switch (e.kind) {
    case `archived`:
      ur.getState().mirrorArchived(e.entries),
        W.getState().removeCompletedKeys(e.entries.map((e) => e.key));
      return;
    case `removed`:
      W.getState().removeCompletedKeys(e.keys);
      return;
    case `history-cleared`:
      ur.getState().setHistory([]);
      return;
  }
}
function _r() {
  (0, G.useEffect)(() => {
    let e = !1,
      t = null;
    return (
      sn(gr)
        .then((n) => {
          e ? n?.() : (t = n);
        })
        .catch((e) => {
          i(
            `error`,
            `Download.Window.ListEditMirrorFailed`,
            `failed to mirror the other window's list edits`,
            { context: { error: E(e) } },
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
  return T({ code: e, message: `` }, s.getFixedT(null, `errors`));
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
        ? s.t(`games:failure.filesInUseEngine`)
        : s.t(`games:failure.filesInUse`, { title: t });
    case `location`:
      return s.t(`games:failure.location`);
    case `driveNotResponding`:
      return s.t(`games:failure.driveNotResponding`);
    case `diskFull`:
      return s.t(`games:failure.diskFull`);
    case `dataDriveFull`:
      return s.t(`games:failure.dataDriveFull`);
    case `launcherDataAccessDenied`:
      return s.t(`games:failure.launcherDataAccessDenied`);
    case `launcherDataWriteFailed`:
      return s.t(`games:failure.launcherDataWriteFailed`);
    case `driveCorrupt`:
    case `filesStayDamaged`:
    case `folderNotWritable`:
      return br(yr[e]);
    case `componentListUnavailable`:
      return r ? s.t(`games:failure.componentListUnavailableAddon`, { addon: r }) : br(yr[e]);
    case `importedSelectionUnavailable`:
      return r ? s.t(`games:failure.importedSelectionUnavailableAddon`, { addon: r }) : br(yr[e]);
    case `notEntitled`:
      return s.t(`games:failure.notEntitled`);
    case `generic`:
      return s.t(`games:failure.generic`);
  }
}
function Cr(e, t) {
  let { title: n } = t;
  switch (e) {
    case `filesInUse`:
    case `driveNotResponding`:
      return {
        message: s.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: Sr(e, t) }),
        offersRetry: !0,
      };
    case `location`:
      return {
        message: s.t(`games:toasts.downloadFailedLocationUnavailable`, { title: n }),
        offersRetry: !1,
      };
    case `diskFull`:
      return { message: s.t(`games:toasts.downloadFailedDiskFull`, { title: n }), offersRetry: !1 };
    case `launcherDataAccessDenied`:
    case `launcherDataWriteFailed`:
      return {
        message: s.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: Sr(e, t) }),
        offersRetry: e === `launcherDataWriteFailed`,
      };
    case `driveCorrupt`:
    case `filesStayDamaged`:
    case `folderNotWritable`:
      return {
        message: s.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: Sr(e, t) }),
        offersRetry: !1,
        ...(e === `folderNotWritable` && { offersFolderDialog: !0 }),
      };
    case `componentListUnavailable`:
    case `importedSelectionUnavailable`:
      return {
        message: s.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: Sr(e, t) }),
        offersRetry: e === `componentListUnavailable`,
      };
    case `notEntitled`:
      return {
        message: s.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: Sr(e, t) }),
        offersRetry: !0,
      };
    case `generic`:
      return { message: s.t(`games:toasts.downloadFailed`, { title: n }), offersRetry: !1 };
  }
}
function wr(e, t, n) {
  let r = n
    ? `games:toasts.downloadFailedDataDriveFull`
    : `games:toasts.downloadFailedDataDriveFullAlone`;
  return s.t(r, { title: e, drive: t });
}
function Tr(e) {
  return de(), W((t) => (e && e in t.failed ? xr(t.failed[e].reason) : null));
}
function Er(e) {
  let t = W((t) => (e && e in t.failed ? t.failed[e].refusedBy : null));
  return R((e) => M(t, e.catalog));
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
    o = k(e),
    s = r[e.itemId],
    c = s?.mainGameItem?.id,
    l = c ? r[c] : void 0,
    u = i?.find((e) => k(e.appId) === o),
    d = a || u?.pendingVersion || u?.version || null,
    f = Mr(d);
  if (Lr(s)) return { product: s.title, version: f, imageUrl: le(s) ?? le(l), ownTitle: !0 };
  let p = Lr(l)
      ? []
      : [
          ...new Set(
            n
              ?.filter((t) => t.appId.namespaceId === e.namespaceId && k(t.appId) !== o)
              .map((e) => r[e.appId.itemId])
              .filter((e) => Lr(e) && !e.mainGameItem),
          ),
        ],
    m = Lr(l) ? l : p.length === 1 ? p[0] : void 0,
    h = d?.match(Fr)?.[1] ?? null;
  return { product: m?.title ?? h, version: f, imageUrl: le(m), ownTitle: !1 };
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
  let r = t.libraryItems?.find((t) => k(t.appId) === e)?.appId ?? Vn(e);
  if (!r) return null;
  let i = t.catalog[r.itemId]?.title;
  if (i && !Ir(i)) return i;
  let a = Fe(r.namespaceId);
  if (a) return a;
  let o = Rr(r, t);
  return o ? zr(o, n) : r.appName;
}
var Hr = r((e) => ({
    byApp: {},
    set: (t, n) => e((e) => (e.byApp[t] === n ? e : { byApp: { ...e.byApp, [t]: n } })),
  })),
  Ur = new Set();
function Wr(e, t) {
  let n = le(t ?? void 0);
  if (!n) return;
  let r = k(e);
  Ur.has(r) ||
    Hr.getState().byApp[r] ||
    (Ur.add(r),
    F(`prefetch_hero`, { hero: { url: n, md5: null } })
      .then((e) => {
        e?.localUrl && Hr.getState().set(r, e);
      })
      .catch(() => {})
      .finally(() => {
        Ur.delete(r);
      }));
}
function Gr(e, t) {
  let n = le(t ?? void 0);
  if (!n) return;
  let r = k(e);
  Ur.has(r) ||
    Hr.getState().byApp[r] ||
    (Ur.add(r),
    F(`get_hero`, { hero: { url: n, md5: null } })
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
  let e = ye((e) => e.addToast),
    t = (0, G.useCallback)((e) => {
      H.cancelPartnerClientAcquisition(e)
        .then((e) => {
          e.status === `error` &&
            i(
              `warn`,
              `Library.Partner.AcquisitionCancelFailed`,
              `cancel_partner_client_acquisition failed`,
              { ...O(e.error), context: { error: e.error } },
            );
        })
        .catch((e) => {
          i(
            `warn`,
            `Library.Partner.AcquisitionCancelFailed`,
            `cancel_partner_client_acquisition threw`,
            { ...O(e), context: { error: e } },
          );
        });
    }, []),
    n = (0, G.useCallback)(
      (t, n) => {
        let r = k(t.appId),
          a = ke(r);
        if ((z.getState().endAwaiting(r), a)) {
          let r = J[a.provider],
            i = R.getState().catalog[t.appId.itemId];
          e(s.t(`partner:toasts.waitEnded`, { client: r, title: n }), `info`, 6e3, {
            gameName: n,
            imageUrl: A(i) ?? void 0,
          });
        }
        F(`end_partner_install_wait`, { appId: t.appId })
          .then((e) => {
            e && z.getState().upsertTitle(r, e);
          })
          .catch((e) => {
            i(`warn`, `Library.Partner.PostWaitReadFailed`, `end_partner_install_wait failed`, {
              ...O(e),
              context: { error: e },
            });
          });
      },
      [e],
    );
  return {
    requestPartnerAction: (0, G.useCallback)(
      (n, r, i) => {
        let a = k(n.appId),
          o = ke(a);
        if (!o) return !1;
        let c = J[o.provider],
          l = R.getState().catalog[n.appId.itemId],
          u = A(l) ?? void 0;
        if (!o.platformSupported || o.stateUndeterminable) return !0;
        if (o.accountLinkRequired) return Xr(o.provider, { addToast: e, client: c }), !0;
        if (o.redemptionRequired)
          return (
            ei({ addToast: e, appId: n.appId, appIdKey: a, client: c, title: r, imageUrl: u }), !0
          );
        if (!z.getState().beginRequest(a)) return !0;
        let d = {
          addToast: e,
          client: c,
          title: r,
          imageUrl: u,
          appId: n.appId,
          appIdKey: a,
          intent: i,
          onAcquire: () => {
            F(`begin_partner_client_acquisition`, { appId: n.appId, action: qr(i) }).catch((e) => {
              si(e, { ...d, phase: `acquisition` });
            });
          },
        };
        return (
          (async () => {
            try {
              if (!o.clientPresent) {
                try {
                  await F(`begin_partner_client_acquisition`, { appId: n.appId, action: qr(i) });
                } catch (e) {
                  si(e, { ...d, phase: `acquisition` });
                  return;
                }
                e(s.t(Jr(i), { client: c, title: r }), `info`, 12e3, {
                  gameName: r,
                  imageUrl: u,
                  secondaryActionLabel: s.t(`common:actions.cancel`),
                  secondaryActionHandler: () => t(n.appId),
                });
                return;
              }
              o.accountLinkUndetermined &&
                e(s.t(`partner:toasts.accountLinkUndetermined`, { client: c }), `warning`, 8e3, {
                  gameName: r,
                  imageUrl: u,
                }),
                o.redemptionHeldElsewhere &&
                  e(s.t(`partner:toasts.codesHeldElsewhere`, { client: c }), `info`, 8e3, {
                    gameName: r,
                    imageUrl: u,
                  }),
                i === `play`
                  ? (e(s.t(`partner:toasts.launchStarted`, { client: c, title: r }), `info`, 6e3, {
                      gameName: r,
                      imageUrl: u,
                    }),
                    await F(`launch_game`, { appId: n.appId, extraLaunchOptionId: null }))
                  : (e(s.t(`partner:toasts.installStarted`, { client: c, title: r }), `info`, 6e3, {
                      gameName: r,
                      imageUrl: u,
                    }),
                    await F(`install_game`, { appId: n.appId, installPath: null }));
            } catch (e) {
              si(e, { ...d, phase: `handoff` });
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
async function Xr(e, t) {
  let n = await H.openPartnerAccountLink(e, {
    lang: s.language,
    successHeading: s.t(`partner:browserPage.successTitle`),
    successBody: s.t(`partner:browserPage.successBody`),
    errorHeading: s.t(`partner:browserPage.errorTitle`),
    errorBody: s.t(`partner:browserPage.errorBody`),
  });
  n.status === `error` &&
    (i(
      `warn`,
      `Library.Partner.AccountLinkOpenFailed`,
      `Failed to open the partner account-linking page`,
      { ...O(n.error), provider: e, context: { error: E(n.error) } },
    ),
    t.addToast(s.t(`partner:toasts.accountLinkOpenFailed`, { client: t.client }), `error`));
}
function Zr(e, t) {
  (!t.accountLinkRequired || t.accountLinkUndetermined) &&
    z.getState().upsertTitle(e, { ...t, accountLinkRequired: !0, accountLinkUndetermined: !1 });
}
async function Qr(e) {
  let { addToast: t, appIdKey: n, title: r, imageUrl: i } = e,
    a = ke(n);
  (a ||= (await et(), ke(n))), a && Zr(n, a);
  let o = a?.provider ?? null;
  t(
    o
      ? s.t(`partner:toasts.accountNotLinked`, { client: J[o] })
      : s.t(`partner:toasts.accountNotLinkedUnknownClient`),
    `error`,
    15e3,
    {
      gameName: r,
      imageUrl: i,
      actionLabel: s.t(`partner:actions.linkAccount`),
      actionHandler: () => {
        $r(ke(n)?.provider ?? o, t);
      },
    },
  );
}
async function $r(e, t) {
  e
    ? await Xr(e, { addToast: t, client: J[e] })
    : t(s.t(`partner:toasts.accountLinkUnresolved`), `error`, 1e4);
}
async function ei(e) {
  let { addToast: t, appId: n, appIdKey: r, client: a, title: o, imageUrl: c } = e;
  if (!z.getState().beginRequest(r)) return;
  let l = { gameName: o, imageUrl: c };
  try {
    let e = await H.redeemPartnerCodes(n);
    e.status === `error`
      ? ii(e.error, { addToast: t, client: a, title: o, toastOptions: l })
      : ti(e.data, { addToast: t, client: a, title: o, toastOptions: l });
  } catch (e) {
    i(`warn`, `Library.Partner.RedemptionFailed`, `redeem_partner_codes threw`, {
      ...O(e),
      context: { error: E(e) },
    }),
      t(s.t(`partner:toasts.redeemFailedGeneric`, { client: a }), `error`, 1e4, l);
  } finally {
    await et(), z.getState().endRequest(r);
  }
}
function ti(e, { addToast: t, client: n, toastOptions: r }) {
  switch (e.outcome) {
    case `redeemed`:
      t(s.t(`partner:toasts.redeemed`, { client: n }), `info`, 8e3, r);
      return;
    case `nothingToRedeem`:
      return;
    case `partiallyFailed`:
    case `failed`: {
      if (e.failedItems.length === 0) {
        t(s.t(`partner:toasts.redeemFailedGeneric`, { client: n }), `error`, 1e4, r);
        return;
      }
      let i = ri(e.failedItems);
      t(s.t(`partner:toasts.redeemPartial`, { client: n, items: i }), `error`, 12e3, r);
      return;
    }
    default:
      e.outcome, t(s.t(`partner:toasts.redeemFailedGeneric`, { client: n }), `error`, 1e4, r);
  }
}
function ni(e) {
  let t = e.appId.split(`:`)[1];
  return (
    (t ? R.getState().catalog[t]?.title : void 0) ||
    e.title ||
    s.t(`partner:toasts.redeemUnnamedItem`)
  );
}
function ri(e) {
  let t = [...new Set(e.map(ni))];
  return new Intl.ListFormat(s.language, { type: `conjunction` }).format(t);
}
function ii(e, { addToast: t, client: n, title: r, toastOptions: a }) {
  let o = j(e) ? e.code : null;
  o === `AUTH_ERROR`
    ? t(s.t(`partner:toasts.signInRequired`, { client: n, title: r }), `error`, 1e4, a)
    : (o !== `PARTNER_REDEMPTION_FAILED` &&
        i(
          `warn`,
          `Library.Partner.RedemptionFailed`,
          `redeem_partner_codes returned an unexpected error`,
          { ...O(e), context: { error: E(e) } },
        ),
      t(s.t(`partner:toasts.redeemFailedGeneric`, { client: n }), `error`, 1e4, a));
}
function ai(e, t) {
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
async function oi(e) {
  let { addToast: t, appId: n, appIdKey: r, title: i, imageUrl: a } = e,
    o = ke(r);
  (o ||= (await et(), ke(r))), o && ai(r, o);
  let c = (e) => J[e?.provider ?? `ubisoftConnect`];
  t(s.t(`partner:toasts.redemptionRequired`, { client: c(o) }), `error`, 15e3, {
    gameName: i,
    imageUrl: a,
    actionLabel: s.t(`partner:actions.redeem`),
    actionHandler: () => {
      ei({ addToast: t, appId: n, appIdKey: r, client: c(ke(r) ?? o), title: i, imageUrl: a });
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
      appId: c,
      appIdKey: l,
      intent: u,
      phase: d,
    } = t,
    f = j(e) ? e.code : null,
    p = { gameName: i, imageUrl: a };
  switch (f) {
    case `PARTNER_CLIENT_MISSING`:
      n(s.t(Jr(u), { client: r, title: i }), `info`, 12e3, {
        ...p,
        actionLabel: s.t(`partner:actions.getClient`, { client: r }),
        actionHandler: o,
      });
      return;
    case `PARTNER_ACCOUNT_NOT_LINKED`:
      Qr({ addToast: n, appIdKey: l, title: i, imageUrl: a });
      return;
    case `PARTNER_REDEMPTION_REQUIRED`:
      oi({ addToast: n, appId: c, appIdKey: l, title: i, imageUrl: a });
      return;
    case `PARTNER_AUTH_FAILED`:
      n(s.t(`partner:toasts.authFailed`, { client: r }), `error`, 1e4, p);
      return;
    case `PARTNER_HANDOFF_FAILED`:
      n(s.t(`partner:toasts.handoffFailed`, { client: r, title: i }), `error`, 1e4, p);
      return;
    case `AUTH_ERROR`:
      n(s.t(`partner:toasts.signInRequired`, { client: r, title: i }), `error`, 1e4, p);
      return;
    case `PLATFORM_UNAVAILABLE`:
      n(s.t(`partner:tooltip.clientUnavailableHere`, { client: r }), `info`, 8e3, p);
      return;
    case `CABINED_LAUNCH_BLOCKED`:
      return;
    case `PARTNER_CLIENT_ACQUISITION_FAILED`:
      n(s.t(`partner:toasts.acquisitionFailed`, { client: r }), `error`, 1e4, p);
      return;
    case `PARTNER_INSTALLER_ELEVATION_DECLINED`:
      n(s.t(`partner:toasts.elevationDeclined`, { client: r }), `info`, 1e4, p);
      return;
    default:
      n(
        d === `acquisition`
          ? s.t(`partner:toasts.acquisitionFailed`, { client: r })
          : s.t(`partner:toasts.handoffFailed`, { client: r, title: i }),
        `error`,
        1e4,
        p,
      );
  }
}
var ci = new Map(),
  li = 3e5;
function ui(e) {
  let t = k(e),
    { setUpdating: n, clearUpdating: r } = Se.getState();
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
  Se.getState().clearUpdating(e);
  let t = ci.get(e);
  t && clearTimeout(t), ci.delete(e);
}
function fi() {
  let e = ye((e) => e.addToast),
    t = Se((e) => e.updatingGames),
    n = (0, G.useCallback)(
      async (t, r) => {
        let i = k(t),
          { setUpdating: a, clearUpdating: o } = Se.getState();
        if (Se.getState().updatingGames.has(i)) return;
        a(i), V.getState().setOptimistic(i, `updating`);
        let l = ci.get(i);
        l && clearTimeout(l),
          ci.set(
            i,
            setTimeout(() => {
              o(i), ci.delete(i);
            }, li),
          );
        try {
          let e = await F(`update_game`, { appId: t });
          c(`User.GameUpdateStarted`, { ...ge(t), operation_id: e ?? null }), e ?? di(i);
        } catch (a) {
          o(i), V.getState().clearOptimistic(i);
          let c = ci.get(i);
          if (
            (c && clearTimeout(c),
            ci.delete(i),
            gt(a, { appId: t, action: `update`, continue: () => n(t, r) }))
          )
            return;
          let l = j(a)
              ? T(a, s.getFixedT(null, `errors`))
              : a instanceof Error
                ? a.message
                : s.t(`games:toasts.unknownError`),
            u = A(R.getState().catalog[t.itemId]) ?? void 0;
          e(s.t(`games:toasts.updateFailed`, { title: r, message: l }), `error`, 1e4, {
            gameName: r,
            imageUrl: u,
            userInitiated: !0,
          });
        }
      },
      [e],
    );
  return { updateGame: n, isUpdating: (0, G.useCallback)((e) => t.has(k(e)), [t]) };
}
var pi = r((e) => ({ appId: null, open: (t) => e({ appId: t }), close: () => e({ appId: null }) })),
  mi = `fortnite-linux-unavailable`,
  hi = `https://www.epicgames.com/help/fortnite-battle-royale-c-34254770/gameplay-c-33726977/can-i-play-fortnite-on-linux-a22610900`,
  gi = `https://www.easy.ac/support/articles#linux-setup`,
  _i = `fn`;
function vi(e, t, n, r) {
  return t === `Linux` && e.namespaceId === _i && (n || r.has(k(e)));
}
function yi() {
  let e = de(),
    t = lt(mi, !0),
    n = _t();
  return (0, G.useCallback)((r) => vi(r, e, t, n), [e, t, n]);
}
function bi() {
  let e = de(),
    t = lt(mi, !0),
    n = _t(),
    r = ht((e) => e.readiness);
  return (0, G.useCallback)(
    (a, { onContinue: o, final: s = !1 } = {}) => {
      if (vi(a, e, t, n))
        return (
          i(
            `debug`,
            `Compat.FortniteLinuxInstallIntercepted`,
            `Install of a Fortnite-family item on Linux intercepted; showing the not-available notice`,
            { app_id: k(a) },
          ),
          pi.getState().open(a),
          !0
        );
      if (e === `Linux` && !t && a.namespaceId === _i) {
        if (r === null || r.length === 0) return !1;
        let e = ht.getState();
        if (!o) {
          let t = k(a);
          if (s ? e.takeContinued(t) : e.peekContinued(t)) return !1;
        }
        return (
          i(
            `debug`,
            `Compat.FortniteEacInstallIntercepted`,
            `Install of a Fortnite-family item on Linux intercepted; showing the EAC readiness warning`,
            { app_id: k(a), count: r.length },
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
  return e && !Re(t.namespaceId);
}
async function Si(e, t) {
  try {
    await F(`create_desktop_shortcut`, { appId: e, title: t });
  } catch (t) {
    i(`warn`, `Install.ShortcutCreateFailed`, `create_desktop_shortcut failed`, {
      ...O(t),
      app_id: k(e),
      context: { error: E(t) },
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
  return F(`install_game`, {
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
    let t = await F(`get_disk_free_space`, { path: e });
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
      queryKey: Ve.game(t, null),
      queryFn: () =>
        F(`get_manifest_info`, { appId: t, selectedTags: null, purpose: `quick_install` }),
      staleTime: Le,
    });
    return e.installSize > 0 ? e.installSize : null;
  } catch {
    return null;
  }
}
var Xi = new Set([`queued`, `updating`]);
function Zi(e) {
  return !e || me(e) ? !1 : (e.categories ?? []).some((e) => e.path === `applications`);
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
  let t = W.getState();
  return !$i(V.getState().states.get(k(e))) || st(t, e)
    ? null
    : ct(t.queueTopology, Qi(e, R.getState().catalog));
}
function ta(e, t, n, r) {
  if ($i(t)) return ot(n, Qi(e, r));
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
  return we({
    queryKey: aa.byApp(e ? k(e) : ``),
    queryFn: e
      ? async () => {
          let t = await H.getGameSettings(e);
          return t.status === `error`
            ? (i(`warn`, `Library.GameSettingsReadFailed`, `read failed; treating as unset`, {
                ...O(t.error),
                context: { err: E(t.error) },
              }),
              null)
            : (t.data ?? null);
        }
      : he,
    staleTime: 3e5,
  });
}
function sa(e) {
  return Re(e.appId.namespaceId);
}
async function ca(e, t, n) {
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
      ...O(e),
      context: { error: e },
    });
    return;
  }
  await n.invalidateQueries({ queryKey: aa.byApp(k(e)) });
}
var la = Symbol(`malformed reply`);
function ua(e, t, n) {
  let r = n === la;
  i(`warn`, `Install.SelectionResolveFailed`, e, {
    ...(r ? {} : O(n)),
    app_id: t,
    context: { error: r ? `malformed reply` : E(n) },
  });
}
var da = `resolve_sd_selection failed for quick install`;
async function fa(e, t) {
  let n;
  try {
    n = await t.fetchQuery({
      queryKey: Be.game(e.appId),
      queryFn: () => F(`get_selective_download_info`, { appId: e.appId, purpose: `quick_install` }),
      staleTime: Le,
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
    let t = await H.resolveSdSelection(e.appId, null);
    if (t.status === `ok` && zi(t.data)) return t.data;
    ua(da, k(e.appId), t.status === `error` ? t.error : la);
  } catch (t) {
    ua(da, k(e.appId), t);
  }
  return null;
}
function ma(e, t, n, r) {
  if (t?.mainGameItem?.id !== n) return !1;
  if (!Ce(t)) return !0;
  let i = r.get(k(e.appId));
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
    let e = k(r.appId),
      i = t.get(e);
    i != null && i > 0 && n.set(e, i);
  }
  return n;
}
function ya(e, t, n, r, i) {
  if (!me(n[e.appId.itemId])) return !1;
  let a = _a(e, t, n);
  if (!a) return !1;
  let o = k(a.appId);
  return !r.has(o) && i(o) === `canInstall`;
}
function ba(e) {
  return (
    e.getQueryData(Ue) !== void 0 && e.getQueryData(B.installed) !== void 0 && V.getState().hydrated
  );
}
function xa(e, t) {
  let n = t.getQueryData(Ue)?.library.items,
    r = t.getQueryData(B.installed);
  if (!n || !r || !V.getState().hydrated) return !1;
  let i = new Set(r.map((e) => k(e.appId)));
  return ya(e, n, R.getState().catalog, i, qe);
}
function Sa(e, t) {
  return j(e) && e.code === `PROCESS_RUNNING_FROM_FOLDER` && e.processName
    ? s.t(`games:toasts.uninstallProgramRunning`, { title: t, process: e.processName })
    : j(e) && e.code === `FILES_IN_USE`
      ? s.t(`games:toasts.uninstallFilesInUse`, { title: t })
      : s.t(`games:toasts.uninstallFailed`, {
          title: t,
          message: T(e, s.getFixedT(null, `errors`)),
        });
}
async function Ca(e, t) {
  let n = await H.getDlcManifestSizes(e, t);
  if (n.status === `error`) return null;
  let r = n.data,
    i = 0;
  for (let e of t) {
    let t = k(e),
      n = r.find((e) => k(e.appId) === t);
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
  let r = st(W.getState(), t) ?? ea(t);
  return r || i(`debug`, e, `No operation holds the app; nothing to act on`, { app_id: k(t) }), r;
}
function Aa({ addToast: e, appId: t, title: n, kept: r }) {
  let a = A(R.getState().catalog[t.itemId]) ?? void 0;
  e(s.t(`games:toasts.uninstallKeptFiles`, { title: n, count: r.fileCount }), `info`, 1e4, {
    gameName: n,
    imageUrl: a,
    actionLabel: s.t(`games:toasts.uninstallKeptFilesAction`),
    actionHandler: () => {
      F(`open_ue_engine_dir`, { path: r.folder }).catch((e) => {
        i(`warn`, `Engines.FolderOpenFailed`, `open_ue_engine_dir failed`, O(e));
      });
    },
    userInitiated: !0,
  });
}
function ja() {
  let e = xe(),
    t = ye((e) => e.addToast),
    n = W((e) => e.removeActiveDownload),
    r = W((e) => e.removeFromCompleted),
    a = bi(),
    o = (0, G.useCallback)(
      async (e, l, u, d) => {
        let f = R.getState().catalog[e.appId.itemId],
          p = ue(e, f),
          m = A(f) ?? void 0;
        Wr(e.appId, f);
        let h = k(e.appId);
        if (ke(h))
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
        V.getState().setOptimistic(h, `queued`), r(e.appId), hr({ kind: `removed`, keys: [h] });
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
            c(`User.GameInstallStarted`, {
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
            j(r) && r.code === `FORTNITE_LINUX_UNAVAILABLE`)
          )
            return !1;
          if (j(r) && r.code === `PARTNER_ACCOUNT_NOT_LINKED`)
            return Qr({ addToast: t, appIdKey: h, title: p, imageUrl: m }), !1;
          if (j(r) && r.code === `PARTNER_REDEMPTION_REQUIRED`)
            return oi({ addToast: t, appId: e.appId, appIdKey: h, title: p, imageUrl: m }), !1;
          if (j(r) && r.code === `PARTNER_INSTALLER_ELEVATION_DECLINED`)
            return (
              t(s.t(`partner:toasts.elevationDeclinedUnknownClient`), `info`, 1e4, {
                gameName: p,
                imageUrl: m,
                userInitiated: !0,
              }),
              !1
            );
          if (j(r) && r.code === `ALREADY_INSTALLING`)
            return (
              t(s.t(`games:toasts.alreadyInstalling`, { title: p }), `error`, 1e4, {
                gameName: p,
                imageUrl: m,
                targetRoute: `/downloads`,
                userInitiated: !0,
              }),
              !1
            );
          if (j(r) && r.code === `INSTALL_LOCATION_OCCUPIED`)
            return (
              t(s.t(`games:toasts.installLocationOccupied`, { title: p }), `error`, 1e4, {
                gameName: p,
                imageUrl: m,
                userInitiated: !0,
              }),
              !1
            );
          if (j(r) && r.code === `INSTALL_LOCATION_UNAVAILABLE`)
            return (
              t(s.t(`games:toasts.installLocationUnavailable`, { title: p }), `error`, 1e4, {
                gameName: p,
                imageUrl: m,
                userInitiated: !0,
                actionLabel: s.t(`common:actions.retry`),
                actionHandler: () =>
                  void o(e, l, u, { secondaryActions: d?.secondaryActions, surface: d?.surface }),
              }),
              !1
            );
          let i = j(r) ? r.message : String(r),
            a;
          a =
            j(r) && r.code === `INSTALL_FOLDER_NOT_WRITABLE`
              ? s.t(`games:toasts.installLocationNotWritable`, { title: p })
              : /install location is unavailable/i.test(i)
                ? s.t(`games:toasts.installLocationUnavailable`, { title: p })
                : s.t(`games:toasts.installFailed`, {
                    title: p,
                    message: r instanceof Error ? r.message : T(r, s.getFixedT(null, `errors`)),
                  });
          let c =
            j(r) &&
            (r.code === `INSTALL_SELECTION_MATCHED_NOTHING` || r.code === `ARTIFACT_NOT_RELEASED`);
          return (
            t(a, `error`, 1e4, {
              gameName: p,
              imageUrl: m,
              userInitiated: !0,
              ...(c
                ? {}
                : {
                    actionLabel: s.t(`common:actions.retry`),
                    actionHandler: () =>
                      void o(e, l, u, {
                        secondaryActions: d?.secondaryActions,
                        surface: d?.surface,
                      }),
                  }),
              ...D(r),
            }),
            !1
          );
        }
      },
      [n, r, t, a],
    ),
    l = (0, G.useCallback)(
      async (n, r, c) => {
        if (a(n.appId)) return { status: `failed` };
        let l = R.getState().catalog[n.appId.itemId],
          u = ue(n, l);
        if (me(l) && (!ba(e) || xa(n, e)))
          return { status: `needsDialog`, reason: `launchableAddon` };
        let d;
        try {
          d = await F(`get_settings`);
        } catch (e) {
          return (
            t(
              s.t(`games:toasts.installFailed`, {
                title: u,
                message: T(e, s.getFixedT(null, `errors`)),
              }),
              `error`,
              1e4,
              { userInitiated: !0 },
            ),
            { status: `failed` }
          );
        }
        let f = St(
          n.appId,
          d,
          Re(n.appId.namespaceId) ? await Ye(e) : [],
          pe.getState().installDirDefaults,
        );
        if (Re(n.appId.namespaceId)) {
          let e = await F(`check_install_location_writable`, { path: f }).catch(
            (e) => (
              i(
                `warn`,
                `Install.LocationCheckFailed`,
                `writability check failed; installing anyway`,
                { ...O(e), app_id: k(n.appId), context: { error: e } },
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
        if (!c.isCurrent()) return { status: `alreadyRunning` };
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
              { ...O(e.error), context: { error: e.error } },
            );
        }
        if (!c.isCurrent()) return { status: `alreadyRunning` };
        sa(n) && (await ca(n.appId, { autoUpdate: !1 }, e));
        let _ =
          ut.getState().desktopShortcutOnInstall &&
          xi(pe.getState().supportsDesktopShortcut, n.appId);
        if (!c.isCurrent()) return { status: `alreadyRunning` };
        let v = o(n, f, p.selectedTags, {
          createShortcut: _,
          hasSelectiveDownload: p.hasSelectiveDownload,
          secondaryActions: h,
          surface: r?.surface,
        });
        c.release();
        let y = await v;
        return y && _ && (await Si(n.appId, u)), y ? { status: `started` } : { status: `failed` };
      },
      [e, o, t, a],
    ),
    u = (0, G.useCallback)(
      async (e, t) => {
        let n = Da(k(e.appId));
        if (!n) return { status: `alreadyRunning` };
        try {
          let r = await l(e, t, n);
          return n.isCurrent()
            ? r
            : (i(
                `debug`,
                `Install.RequestTakenOver`,
                `A one-click install stood down for a later install request`,
                { app_id: k(e.appId) },
              ),
              { status: `alreadyRunning` });
        } finally {
          n.release();
        }
      },
      [l],
    ),
    d = (0, G.useCallback)(
      async (t, n) => {
        let r = ka(`Download.PauseFailed`, t, n);
        if (!r) return;
        let a = k(t);
        V.getState().setOptimistic(a, `paused`), c(`User.DownloadPauseRequested`, ge(t));
        try {
          await F(`pause_download`, { operationId: r });
        } catch (t) {
          V.getState().clearOptimistic(a),
            i(`debug`, `Download.PauseFailed`, `Pause failed`, { ...O(t), context: { error: t } }),
            setTimeout(() => {
              e.invalidateQueries({ queryKey: B.installed });
            }, 2e3);
        }
      },
      [e],
    ),
    f = (0, G.useCallback)(
      async (n, r) => {
        let a = ka(`Download.ResumeFailed`, n, r);
        if (!a) return;
        let o = k(n),
          l = V.getState().states.get(o),
          u = l === `updating` || l === `update` || Se.getState().updatingGames.has(o);
        V.getState().setOptimistic(o, u ? `updating` : `installing`),
          c(`User.DownloadResumeRequested`, ge(n));
        try {
          await F(`resume_download`, { operationId: a });
        } catch (r) {
          if (
            (V.getState().clearOptimistic(o),
            i(`debug`, `Download.ResumeFailed`, `Resume failed`, {
              ...O(r),
              context: { error: r },
            }),
            j(r) && r.code !== `FORTNITE_LINUX_UNAVAILABLE`)
          ) {
            let e = R.getState().catalog[n.itemId],
              i = T(r, s.getFixedT(null, `errors`)),
              a = e?.title ?? ``;
            t(
              u
                ? s.t(`games:toasts.updateFailed`, { title: a, message: i })
                : s.t(`games:toasts.installFailed`, { title: a, message: i }),
              `error`,
              1e4,
              { imageUrl: A(e) ?? void 0, userInitiated: !0 },
            );
          }
          setTimeout(() => {
            e.invalidateQueries({ queryKey: B.installed });
          }, 2e3);
        }
      },
      [t, e],
    ),
    p = (0, G.useCallback)(
      async (e, n) => {
        let r = k(e),
          i = W.getState().failed[r];
        c(`User.InstallResumeRequested`, {
          ...ge(e),
          cause: i ? xr(i.reason) : null,
          surface: n ?? null,
        }),
          V.getState().states.get(r) !== `canLaunch` && V.getState().setOptimistic(r, `installing`);
        try {
          await F(`resume_incomplete_install`, { appId: e });
        } catch (i) {
          if (
            (V.getState().clearOptimistic(r),
            (j(i) && i.code === `FORTNITE_LINUX_UNAVAILABLE`) ||
              gt(i, { appId: e, action: `resume`, continue: () => p(e, n) }))
          )
            return;
          let a = R.getState().catalog[e.itemId],
            o = j(i) ? i.message : String(i),
            c;
          (c = /install location is unavailable/i.test(o)
            ? s.t(`games:toasts.installLocationUnavailable`, { title: a?.title ?? `` })
            : s.t(`games:toasts.installFailed`, {
                title: a?.title ?? ``,
                message: i instanceof Error ? i.message : T(i, s.getFixedT(null, `errors`)),
              })),
            t(c, `error`, 1e4, { imageUrl: A(a) ?? void 0, userInitiated: !0 });
        }
      },
      [t],
    ),
    m = (0, G.useCallback)((e, t) => ia(k(e), () => d(e, t)), [d]),
    h = (0, G.useCallback)((e, t) => ia(k(e), () => f(e, t)), [f]),
    g = (0, G.useCallback)((e, t) => ia(k(e), () => p(e, t)), [p]),
    _ = (0, G.useCallback)(
      async (e, t, r) => {
        let a = t ? null : ea(e);
        if (a) {
          try {
            await F(`cancel_download`, { operationId: a, surface: r ?? null });
          } catch (e) {
            i(`debug`, `Download.CancelFailed`, `Cancel of the add-on's operation failed`, {
              ...O(e),
              context: { error: e, operation: a },
            });
          }
          return;
        }
        let o = k(e),
          s = V.getState().states.get(o),
          c = s === `queued` || s === void 0;
        V.getState().setOptimistic(o, c ? `canInstall` : `canResumeInstall`);
        let l = W.getState().activeDownloads,
          u = t ? l.get(t) : U(l, o);
        n(e, { ended: u !== void 0, operationId: t }), di(o);
        try {
          let n = r ?? null;
          t
            ? await F(`cancel_download`, { operationId: t, surface: n })
            : await F(`cancel_app_downloads`, { appId: e, surface: n });
        } catch (e) {
          V.getState().clearOptimistic(o),
            u && W.getState().updateProgress(u),
            i(`debug`, `Download.CancelFailed`, `Cancel failed`, {
              ...O(e),
              context: { error: e },
            });
        }
      },
      [n],
    ),
    v = (0, G.useCallback)(async (e, t) => {
      c(`User.DownloadQueueReorderRequested`, { kind: `prioritize`, ...ge(e) });
      let n = ka(`Download.PrioritizeFailed`, e, t);
      if (n)
        try {
          await F(`prioritize_download`, { operationId: n });
        } catch (e) {
          i(`debug`, `Download.PrioritizeFailed`, `Prioritize failed`, {
            ...O(e),
            context: { error: e },
          });
        }
    }, []),
    y = (0, G.useCallback)(
      async (n, r, a) => {
        let o = k(n);
        V.getState().setOptimistic(o, `uninstalling`);
        try {
          let i = await F(`uninstall_game`, {
            appId: n,
            deleteCompatData: a?.deleteCompatData ?? !1,
          });
          V.getState().setOptimistic(o, `canInstall`),
            i && Aa({ addToast: t, appId: n, title: r, kept: i }),
            e.invalidateQueries({ queryKey: B.installed }),
            e.invalidateQueries({ queryKey: Ue }),
            e.invalidateQueries({ queryKey: B.recentlyPlayed });
        } catch (e) {
          if (
            (V.getState().clearOptimistic(o),
            i(`debug`, `Install.UninstallFailed`, `Uninstall failed`, {
              ...O(e),
              context: { error: e },
            }),
            gt(e, { appId: n, action: `uninstall`, continue: () => y(n, r, a) }))
          )
            return;
          let c = Sa(e, r),
            l = A(R.getState().catalog[n.itemId]) ?? void 0;
          t(c, `error`, 1e4, {
            gameName: r,
            imageUrl: l,
            actionLabel: s.t(`common:actions.retry`),
            actionHandler: () => void y(n, r, a),
            userInitiated: !0,
          });
        }
      },
      [e, t],
    );
  return {
    startInstall: o,
    quickInstall: u,
    pauseDownload: m,
    resumeDownload: h,
    resumeIncompleteInstall: g,
    cancelDownload: _,
    prioritizeDownload: v,
    uninstallGame: y,
    getManifestInfo: (0, G.useCallback)(
      async (e, t, n) => F(`get_manifest_info`, { appId: e, selectedTags: t, purpose: n }),
      [],
    ),
  };
}
function Ma(e, t, n = k(t)) {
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
    return !!n?.title && !Ce(n);
  });
}
function Ya(e, t) {
  return e.filter((e) => e.recordType === `SUBSCRIPTION` || !ce(t[e.appId.itemId]));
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
  return { item: e, titleKey: Ba(t?.title || e.title || ``), serializedAppId: k(e.appId) };
}
var $a = new Set(),
  eo = [];
function to() {
  let e = Me(Ie),
    t = V((e) => e.hydrated),
    n = V(Pn),
    r = z(Ne);
  return (0, G.useMemo)(() => {
    if (!t || !e) return $a;
    let i = new Set([...In(n), ...Oe(r)]),
      a = je(e).filter((e) => !i.has(e));
    return a.length > 0 ? new Set(a) : $a;
  }, [t, e, n, r]);
}
function no() {
  let e = Ln()?.installedOrResumable,
    t = V(Nn),
    n = z(We);
  return (0, G.useMemo)(
    () => (!t && !n ? (e ?? $a) : new Set([...(e ?? []), ...In(t), ...I(n)])),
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
      !Re(e.item.appId.namespaceId)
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
  let n = P((e) => e.keywordFilter),
    r = t?.keywordOverride ?? n,
    i = P((e) => e.installedOnly),
    a = P((e) => e.platformFilters),
    o = P((e) => e.genreFilters),
    s = P((e) => e.featureFilters),
    c = P((e) => e.hiddenItems),
    l = P(Te),
    u = P((e) => e.hasInitializedPlatformDefault),
    d = P((e) => e.sortOrder),
    f = P((e) => t?.holdForColdCatalog === !0 && e.coldCatalogHold === `holding`),
    p = cn((e) => e.currentPlatform),
    { data: m } = Qe(),
    { data: h = [] } = Ze(),
    g = pt(h),
    _ = pt(ze()),
    v = L(),
    y = (0, G.useDeferredValue)(r),
    b = no(),
    ee = to(),
    te = _e(),
    x = b.size,
    ne = (0, G.useMemo)(() => new Set(c), [c]),
    re = (0, G.useMemo)(
      () => (m ? new Map(m.map((e) => [e.artifactId, e.totalTime])) : new Map()),
      [m],
    ),
    ie = (0, G.useMemo)(() => {
      if (!e) return [];
      let n = Ja(e, v);
      return t?.skipDlcFilter ? n : Ya(n, v);
    }, [e, v, t?.skipDlcFilter]),
    S = (0, G.useMemo)(() => (ie.length ? ie.map((e) => Qa(e, v[e.appId.itemId])) : []), [ie, v]),
    ae = (0, G.useMemo)(() => {
      if (ne.size === 0) return 0;
      let e = 0;
      for (let t of S) ne.has(t.serializedAppId) && e++;
      return e;
    }, [S, ne]),
    oe = (0, G.useMemo)(
      () => ({
        catalog: v,
        keyword: Ga(y),
        installedOnly: i,
        platformFilters: a,
        installedSet: b,
        genreFilters: o,
        featureFilters: s,
        hiddenSet: ne,
        showHiddenItems: l,
        incompatibleOnHost: ee,
        hostBuildPlatforms: te,
      }),
      [v, y, i, a, b, o, s, ne, l, ee, te],
    ),
    C = (0, G.useMemo)(
      () => lo(Ee[d], { catalog: v, recentlyPlayed: g, lastPlayed: _, playtimeMap: re }),
      [d, v, g, _, re],
    ),
    w = (0, G.useMemo)(() => {
      let e = S.filter((e) => io(e, oe));
      return C ? e.sort(C) : e;
    }, [S, oe, C]),
    se = t?.pendingSource ?? e,
    ce = (0, G.useMemo)(() => {
      if (!f || !se) return eo;
      let e = { ...oe, platformFilters: [] },
        t = [];
      for (let n of se) {
        if (v[n.appId.itemId]) continue;
        let r = Qa(n);
        io(r, e) && t.push(r);
      }
      return t;
    }, [f, se, v, oe]),
    T = (0, G.useMemo)(() => (f && C ? mo(w, ce, C) : w), [f, C, w, ce]),
    le = (0, G.useMemo)(() => T.map((e) => e.item), [T]),
    ue = w.length - T.length,
    de = ce.length;
  go(f, T.length, ue, de);
  let fe = ie.length,
    E = w.length,
    pe = !u || a.length === 0 || (a.length === 1 && a[0] === p),
    D = !l && ae > 0,
    O = y.trim().length > 0 || i || !pe || o.length > 0 || s.length > 0,
    me = D && !O;
  return {
    filteredItems: le,
    totalCount: fe,
    filteredCount: E,
    heldCount: ue,
    pendingCount: de,
    isFiltered: O || D,
    hasActiveFilters: y.trim().length > 0 || i || a.length > 0 || o.length > 0 || s.length > 0 || D,
    installedSet: b,
    installedCount: x,
    hiddenCount: ae,
    hiddenIsOnlyExclusion: me,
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
  let n = L(),
    r = P((e) => e.installedOnly),
    i = P((e) => e.platformFilters),
    a = P((e) => e.genreFilters),
    o = P((e) => e.featureFilters),
    s = P((e) => e.hiddenItems),
    c = P((e) => e.showHiddenItems),
    l = no(),
    u = to(),
    d = _e(),
    f = (0, G.useMemo)(() => new Set(s), [s]),
    p = (0, G.useMemo)(
      () =>
        t ? e.filter((e) => (e.tags?.length ?? 0) > 0).map((e) => Qa(e, n[e.appId.itemId])) : eo,
      [t, e, n],
    );
  return (0, G.useMemo)(() => {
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
      qa.compare(ue(e.item, n?.[e.item.appId.itemId]), ue(t.item, n?.[t.item.appId.itemId]));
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
  let n = e.map((e) => ({ item: e, serializedAppId: k(e.appId) }));
  return t && n.sort(t), n.map((e) => e.item);
}
function po(e, t) {
  return fo(e, lo(Ee.recentlyPlayed, t));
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
  let a = (0, G.useRef)(n);
  a.current = n;
  let o = n + r > 0;
  (0, G.useEffect)(() => {
    if (!e || !o) return;
    let n = setTimeout(() => {
      i(`debug`, `Library.ViewVerdictChanged`, `cold-catalog hold released: prefix stalled`, {
        count: t,
        context: { heldCount: a.current, pendingCount: r, stallMs: ho },
      }),
        P.getState().releaseColdCatalogHold();
    }, ho);
    return () => clearTimeout(n);
  }, [e, o, t, r]);
}
var _o = { root: [`installActivity`], all: (e) => [..._o.root, e ?? ``] };
async function vo(e) {
  let t = await H.getInstallActivity(e);
  return t.status === `error`
    ? (i(`warn`, `Library.InstallActivityReadFailed`, `read failed; feed will be empty`, {
        ...O(t.error),
        context: { err: E(t.error) },
      }),
      [])
    : t.data;
}
var yo = 3e5,
  bo = 36e5;
function xo(e) {
  let t = fe((e) => e.accountId);
  return we({
    queryKey: _o.all(t),
    queryFn: () => vo(t),
    enabled: t != null,
    staleTime: yo,
    gcTime: bo,
    select: (t) => t.filter((t) => t.key === e),
  });
}
var So = r((e, t) => ({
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
  To = r()((e) => ({
    progress: {},
    apply: (t) =>
      e((e) => {
        let n = k(t.appId),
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
  Oo.add(k(e));
}
function jo(e) {
  Oo.delete(k(e));
}
function Mo(e, t = `library`) {
  let n = t === `library`;
  n && Ao(e),
    F(`verify_game_files`, { appId: e }).catch((r) => {
      n && jo(e),
        i(
          `warn`,
          n ? `Library.VerifyStartFailed` : `Engines.VerifyStartFailed`,
          `verify_game_files failed`,
          { ...O(r), app_id: k(e), context: { error: E(r) } },
        ),
        gt(r, { appId: e, action: `repair`, continue: () => Mo(e, t) });
    });
}
var No = new Set();
function Po(e) {
  No.add(k(e));
}
function Fo(e) {
  No.delete(k(e));
}
var Io = { Verify: `repair`, Update: `update`, Modify: `modify` };
function Lo(e) {
  return Oo.has(e) ? (Oo.delete(e), !0) : !1;
}
function Ro(e, t) {
  let n = R.getState().catalog,
    r = or(e, t, n);
  return Ya(Ja(t ?? [], n), n).some((e) => k(e.appId) === r) ? tr(r, { trigger: `toast` }) : null;
}
function zo() {
  let e = ye((e) => e.addToast),
    t = xe(),
    { data: n } = vt(),
    r = (0, G.useRef)(n);
  r.current = n;
  let { launchGame: a } = mt(),
    c = (0, G.useRef)(a);
  c.current = a;
  let { launchGame: u } = mt(`library`, { unattended: !0 }),
    d = (0, G.useRef)(u);
  d.current = u;
  let { resumeIncompleteInstall: f } = ja(),
    p = (0, G.useRef)(f);
  p.current = f;
  let { updateGame: m } = fi(),
    h = (0, G.useRef)(m);
  h.current = m;
  let g = (0, G.useRef)((e) => r.current?.find((t) => k(t.appId) === e)),
    _ = (0, G.useRef)(new Set()),
    v = (0, G.useRef)({ count: 0, lastTitle: ``, timer: null }),
    y = (0, G.useRef)(new Map()),
    b = (0, G.useRef)(
      (e) =>
        Vr(
          e,
          {
            libraryItems: r.current,
            catalog: R.getState().catalog,
            installedGames: t.getQueryData(B.installed),
          },
          s.getFixedT(null, `downloads`),
        ) ?? s.t(`games:toasts.untitledGame`),
    ),
    ee = (0, G.useRef)((e) => {
      let t = r.current?.find((t) => k(t.appId) === e);
      if (!t) return;
      let n = R.getState().catalog[t.appId.itemId];
      return A(n) ?? void 0;
    });
  (0, G.useEffect)(() => {
    if (!l()) return;
    let t,
      n = !1;
    return (
      (async () => {
        let { listen: r } = await o(
            async () => {
              let { listen: e } = await import(`./global.js`).then((e) => e.m);
              return { listen: e };
            },
            __vite__mapDeps([4, 2, 5]),
          ),
          i = await r(`verify-repair-started-event`, (t) => {
            let { appId: n, corruptFileCount: r } = t.payload,
              i = k(n),
              a = b.current(i);
            e(s.t(`games:toasts.verifyRepairStarted`, { count: r, title: a }), `warning`, 1e4, {
              gameName: a,
              imageUrl: ee.current(i),
              targetRoute: `/downloads`,
            });
          });
        n ? i() : (t = i);
      })(),
      () => {
        (n = !0), t?.();
      }
    );
  }, [e]),
    (0, G.useEffect)(() => {
      if (!l()) return;
      let t,
        n = !1;
      return (
        (async () => {
          let { listen: r } = await o(
              async () => {
                let { listen: e } = await import(`./global.js`).then((e) => e.m);
                return { listen: e };
              },
              __vite__mapDeps([4, 2, 5]),
            ),
            i = await r(`prereq-failed-event`, (t) => {
              let { appId: n, prereqName: r, declined: i, exitCode: a } = t.payload,
                o = k(n),
                s = b.current(o),
                c = dt({ prereqName: r, prereqDeclined: i, prereqExitCode: a }, s);
              e(c, `error`, 1e4, {
                gameName: s,
                imageUrl: ee.current(o),
                targetRoute: `/library`,
                quietTimeCategory: `FORCE_SEND`,
              });
            });
          n ? i() : (t = i);
        })(),
        () => {
          (n = !0), t?.();
        }
      );
    }, [e]),
    (0, G.useEffect)(() => {
      if (!l()) return;
      let n,
        r = !1;
      return (
        (async () => {
          let { listen: i } = await o(
              async () => {
                let { listen: e } = await import(`./global.js`).then((e) => e.m);
                return { listen: e };
              },
              __vite__mapDeps([4, 2, 5]),
            ),
            a = await i(`game-move-progress-event`, (n) => {
              let r = n.payload;
              if ((To.getState().apply(r), !r.mainGame)) return;
              let i = k(r.appId),
                a = b.current(i),
                o = { gameName: a, imageUrl: ee.current(i) };
              r.status === `moved`
                ? (t.invalidateQueries({ queryKey: B.installed }),
                  e(
                    r.oldCopyLeft
                      ? s.t(`games:toasts.movedOldCopyLeft`, {
                          title: a,
                          path: r.targetPath,
                          oldPath: r.oldCopyLeft,
                        })
                      : s.t(`games:toasts.moved`, { title: a, path: r.targetPath }),
                    `success`,
                    6e3,
                    o,
                  ))
                : r.status === `failed` && e(s.t(Do(r.failure), { title: a }), `error`, 1e4, o);
            });
          r ? a() : (n = a);
        })(),
        () => {
          (r = !0), n?.();
        }
      );
    }, [e, t]),
    (0, G.useEffect)(() => {
      if (!l()) return;
      let t = [],
        n = !1;
      return (
        (async () => {
          let { listen: r } = await o(
              async () => {
                let { listen: e } = await import(`./global.js`).then((e) => e.m);
                return { listen: e };
              },
              __vite__mapDeps([4, 2, 5]),
            ),
            i = await Promise.all([
              r(`drive-full-event`, (t) => {
                let { drive: n, waiting: r, launcherData: i, failed: a } = t.payload,
                  o = a ? k(a) : null,
                  c = o ? y.current.get(o) : void 0;
                if (o && c) {
                  y.current.delete(o),
                    e(wr(c.title, n, r > 0), `error`, 1e4, {
                      gameName: c.title,
                      imageUrl: c.imageUrl,
                      actionLabel: s.t(`downloads:actions.viewDownloads`),
                      actionHandler: () => ir({ targetRoute: `/downloads` }),
                      targetRoute: `/downloads`,
                      quietTimeCategory: `FORCE_SEND`,
                      onNotShown: (e) => ko(`dataDriveFull`, e),
                    }) && ko(`dataDriveFull`, null);
                  return;
                }
                if (r === 0) return;
                let l = i ? `downloads:toasts.dataDriveFull` : `downloads:toasts.driveFull`;
                e(s.t(l, { drive: n }), `warning`, 1e4, {
                  actionLabel: s.t(`downloads:actions.viewDownloads`),
                  actionHandler: () => ir({ targetRoute: `/downloads` }),
                  targetRoute: `/downloads`,
                  quietTimeCategory: `FORCE_SEND`,
                });
              }),
              r(`folder-update-held-event`, (t) => {
                let { appId: n } = t.payload,
                  r = k(n),
                  i = b.current(r);
                e(s.t(`games:toasts.updateHeldFolderNotWritable`, { title: i }), `warning`, 1e4, {
                  gameName: i,
                  imageUrl: ee.current(r),
                  actionLabel: s.t(`games:folderPermission.details`),
                  actionHandler: () =>
                    ft
                      .getState()
                      .open({ appId: n, action: `update`, continue: () => h.current(n, i) }),
                  quietTimeCategory: `FORCE_SEND`,
                });
              }),
            ]);
          if (n) for (let e of i) e();
          else t.push(...i);
        })(),
        () => {
          n = !0;
          for (let e of t) e();
        }
      );
    }, [e]),
    (0, G.useEffect)(() => {
      let n = W.subscribe((n, a) => {
        if (
          n.activeDownloads === a.activeDownloads &&
          n.completedDownloads === a.completedDownloads
        )
          return;
        let o = b.current,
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
            let f = u?.title ?? o(a),
              p = ee.current(a);
            if (Lo(a)) {
              e(s.t(`games:toasts.allFilesVerified`), `success`, 5e3, {
                gameName: f,
                imageUrl: p,
                targetRoute: Ro(a, r.current) ?? `/library`,
              }),
                t.invalidateQueries({ queryKey: B.installed }),
                Co.clear(a);
              continue;
            }
            t.invalidateQueries({ queryKey: B.installed }),
              t.invalidateQueries({ queryKey: Ue }),
              t.invalidateQueries({ queryKey: _o.root });
            let h = `/downloads`,
              v = or(a, r.current, R.getState().catalog),
              y = g.current(v),
              b = () =>
                e(s.t(`games:toasts.installFinished`, { title: f }), `success`, 5e3, {
                  gameName: f,
                  imageUrl: p,
                  ...(y
                    ? {
                        actionLabel: s.t(`games:actions.launch`),
                        actionHandler: () => c.current(y.appId, o(v)),
                      }
                    : {}),
                  secondaryActionLabel: s.t(`games:actions.view`),
                  secondaryActionHandler: () => ir({ targetRoute: h }),
                  targetRoute: h,
                  quietTimeCategory: `FORCE_SEND`,
                }),
              te = Co.consume(a),
              x = t.getQueryData(Ae)?.autoLaunchOnDownloadComplete ?? !1,
              ne = n.completedKinds[a] === `Install`,
              re = !m && (te || (x && ne)) ? g.current(a) : void 0;
            if (!re) b();
            else {
              m = !0;
              let { appId: e } = re;
              (async () => {
                if (!l()) b();
                else
                  try {
                    (await F(`get_installed_games`)).some((e) => k(e.appId) === a) &&
                      (b(),
                      (await F(`deeplink_launch_held`, { appId: e }).catch(
                        (e) => (
                          i(
                            `warn`,
                            `Download.AutoLaunchHoldReadFailed`,
                            `held-launch read failed; launching on completion`,
                            { app_id: a, ...O(e) },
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
          let i = k(r.appId),
            c = U(n.activeDownloads, i);
          if (
            (!c || (at(c) && !at(r))) &&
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
                      ? s.t(`games:toasts.downloadFailed`, { title: r })
                      : s.t(`games:toasts.downloadsFailedMany`, { count: t });
                  e(i, `error`, 1e4, {
                    targetRoute: `/downloads`,
                    quietTimeCategory: `FORCE_SEND`,
                  });
                }, 1e4));
            } else {
              let t = o(i),
                a = n.failed[i],
                c = xr(a.reason);
              if (c === `dataDriveFull`) {
                y.current.set(i, { title: t, imageUrl: ee.current(i) });
                continue;
              }
              let {
                  message: l,
                  offersRetry: u,
                  offersFolderDialog: d,
                } = Cr(c, {
                  title: t,
                  isEngine: vr(i),
                  refusedBy: M(a.refusedBy, R.getState().catalog),
                }),
                f = u || d ? r.appId : void 0,
                m = (r.operationKind && Io[r.operationKind]) || `resume`,
                g = (e) =>
                  ({
                    repair: () => Mo(e, vr(i) ? `engine` : `library`),
                    update: () => h.current(e, t),
                    resume: () => p.current(e, `toast`),
                  })[V.getState().states.get(k(e)) === `canResumeInstall` ? `resume` : m],
                _ = (e) => {
                  ft.getState().open({ appId: e, action: m, continue: g(e) });
                };
              e(l, `error`, 1e4, {
                gameName: t,
                imageUrl: ee.current(i),
                ...(f && d
                  ? {
                      actionLabel: s.t(`games:folderPermission.details`),
                      actionHandler: () => _(f),
                    }
                  : f
                    ? {
                        actionLabel: s.t(`common:actions.retry`),
                        actionHandler: () => (g(f) ?? (() => p.current(f, `toast`)))(),
                      }
                    : {}),
                targetRoute: `/downloads`,
                quietTimeCategory: `FORCE_SEND`,
                onNotShown: (e) => ko(c, e),
              }) && ko(c, null);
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
    ? { fraction: Math.max(0, Math.min(1, r / i)), percent: tt(r, i) }
    : { fraction: 0, percent: 0 };
}
function Ho(e) {
  let t = e.operation?.actions;
  if (!t) return [];
  let n = t.remove ?? [];
  if (t.secondary.length === 0 && t.implicit.length === 0 && n.length === 0) return [];
  let r = new Map((e.operation?.actionProgress ?? []).map((e) => [k(e.appId), e])),
    i = new Map((e.operation?.actionSizes ?? []).map((e) => [k(e.appId), e])),
    a = nt(e).phase === `transfer`,
    o = (e, t) => {
      let n = k(e),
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
  if (!e || !t || k(Uo(e)) === n || !it(e).includes(n) || r === `unknown` || Ko.has(r)) return null;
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
  let t = Ge(e);
  return (
    W((n) => {
      let r = e ? Yo(n, e) : void 0;
      return qo(r, r !== void 0 && n.queueTopology.activeKey === rt(r), e, t);
    }) ?? t
  );
}
function Yo(e, t) {
  let { activeKey: n } = e.queueTopology,
    r = n ? e.activeDownloads.get(n) : void 0;
  return r && it(r).includes(t) ? r : U(e.activeDownloads, t);
}
function Xo(e, t) {
  let { t: n } = w([`games`]),
    r = yt(),
    i = Me((e) => e.statuses),
    a = (0, G.useMemo)(() => {
      let t = new Map();
      for (let n of e ?? []) t.set(k(n.appId), n);
      return t;
    }, [e]);
  return (0, G.useCallback)(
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
  let { t: e } = w([`unrealEngine`]);
  return (0, G.useCallback)(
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
  let { t: e } = w([`unrealEngine`]);
  return (0, G.useCallback)(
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
    sizeLinePending: `J7vU2CdC`,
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
  X = n();
function as({
  title: e,
  summary: t,
  defaultOpen: n = !0,
  tabbed: r = !1,
  children: i,
  "data-testid": a,
}) {
  let [o, s] = (0, G.useState)(n),
    c = (0, G.useId)();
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
          (0, X.jsx)(S, {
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
  return [ut((e) => e.ueModuleViewMode), ut((e) => e.setUeModuleViewMode)];
}
function ds({ value: e, onChange: t }) {
  return (0, X.jsx)(se, {
    value: e,
    onChange: t,
    testIds: {
      trigger: a.moduleCard.viewModeTrigger,
      grid: a.moduleCard.viewModeGrid,
      list: a.moduleCard.viewModeList,
    },
  });
}
function fs() {
  let [e, t] = (0, G.useState)(null),
    [n, r] = (0, G.useState)(!1);
  return (
    (0, G.useEffect)(() => {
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
  let { t } = w([`unrealEngine`]);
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
      "data-testid": a.moduleCard.description(e),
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
  let { t: n } = w([`unrealEngine`]);
  return (0, X.jsxs)(d, {
    variant: `paragraph-sm`,
    color: `warning`,
    as: `span`,
    className: Z.removeWarning,
    "data-reserved": !t || void 0,
    "data-testid": t ? a.moduleCard.removeWarning(e) : void 0,
    children: [
      (0, X.jsx)(C, { width: 14, height: 14, "aria-hidden": `true` }),
      n(`unrealEngine:module.removeWarning`),
    ],
  });
}
function vs({ bytes: e }) {
  let t = yt();
  return e == null || e <= 0
    ? null
    : (0, X.jsx)(d, { variant: `paragraph-sm`, color: `secondary`, as: `span`, children: t(e) });
}
function ys({ comp: e, title: t, selected: n, locked: r, forced: i = !1, onToggle: o }) {
  return (0, X.jsx)(ee, {
    checked: r || n,
    onChange: o,
    disabled: r,
    "aria-label": t,
    "data-forced": i,
    "data-testid": a.moduleCard.switch(e.uniqueId),
  });
}
function bs({ uniqueId: e, label: t, className: n }) {
  return t
    ? (0, X.jsx)(`p`, { className: n, "data-testid": a.moduleCard.requires(e), children: t })
    : null;
}
function xs(e) {
  let {
      comp: t,
      title: n,
      description: r,
      requiresLabel: i,
      removable: o = !1,
      removing: s = !1,
    } = e,
    c = t.uniqueId;
  return (0, X.jsxs)(`section`, {
    className: Z.card,
    "data-testid": a.moduleCard.card(c),
    children: [
      (0, X.jsxs)(`div`, {
        className: Z.cardBody,
        children: [
          (0, X.jsx)(ms, { uniqueId: c }),
          (0, X.jsx)(d, { variant: `heading-sm`, as: `h3`, color: `primary`, children: n }),
          (0, X.jsx)(hs, { uniqueId: c, description: r, className: Z.description }),
          (0, X.jsx)(bs, { uniqueId: c, label: i, className: Z.requires }),
          (o || s) && (0, X.jsx)(_s, { uniqueId: c, removing: s }),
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
  let { comp: t, title: n, description: r, requiresLabel: i, removing: o = !1 } = e,
    s = t.uniqueId;
  return (0, X.jsxs)(`section`, {
    className: Z.row,
    "data-testid": a.moduleCard.card(s),
    children: [
      (0, X.jsxs)(`div`, {
        className: Z.rowText,
        children: [
          (0, X.jsxs)(`div`, {
            className: Z.rowHead,
            children: [
              (0, X.jsx)(gs, { title: n }),
              o && (0, X.jsx)(_s, { uniqueId: s, removing: !0 }),
            ],
          }),
          (0, X.jsx)(hs, { uniqueId: s, description: r, className: Z.rowDescription }),
        ],
      }),
      (0, X.jsxs)(`div`, {
        className: Z.rowControls,
        children: [
          (0, X.jsxs)(`div`, {
            className: Z.rowMeta,
            children: [(0, X.jsx)(ms, { uniqueId: s }), (0, X.jsx)(vs, { bytes: t.installSize })],
          }),
          (0, X.jsx)(ys, { ...e }),
          (0, X.jsx)(bs, { uniqueId: s, label: i, className: Z.rowRequires }),
        ],
      }),
    ],
  });
}
function Cs({ value: e, onChange: t, disabled: n = !1 }) {
  let { t: r } = w([`unrealEngine`]);
  return (0, X.jsx)(te, {
    variant: `outline`,
    items: [
      { id: `all`, label: r(`unrealEngine:module.filterAll`), disabled: n },
      { id: `installed`, label: r(`unrealEngine:module.filterInstalled`), disabled: n },
      { id: `notInstalled`, label: r(`unrealEngine:module.filterNotInstalled`), disabled: n },
    ],
    value: e,
    onChange: t,
    ariaLabel: r(`unrealEngine:module.filterAria`),
    testIdPrefix: a.moduleCard.filterPrefix,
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
  query: o = ``,
  installFilter: s,
  emptyMessage: c,
  removingIds: l,
  viewMode: u = `grid`,
}) {
  let { t: d } = w([`unrealEngine`]),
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
    g = (0, G.useMemo)(
      () =>
        h ? new Set(e.filter((e) => !e.isRequired && ps(e, t)).map((e) => e.uniqueId)) : new Set(),
      [e, t, h],
    ),
    { visible: _ } = Ts({
      components: e,
      installedTags: t,
      query: o,
      installFilter: s,
      resolveTitle: f,
    }),
    v = u === `list` ? Ss : xs;
  return (0, X.jsx)(X.Fragment, {
    children:
      _.length === 0
        ? c
        : (0, X.jsx)(`div`, {
            className: u === `list` ? Z.list : Z.grid,
            "data-testid": a.moduleCard.list,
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
  return j(e) && e.code === `DOWNLOAD_NOT_PERMITTED`;
}
function Os(e, { platformIsFinal: t }) {
  return Ds(e)
    ? `refused`
    : j(e)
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
  let { t: e } = w([`unrealEngine`]);
  return (0, G.useCallback)(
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
function Ms({ item: e, busy: t, onToggle: n, onRemove: r, onUpdate: i, layout: o }) {
  let { t: s } = w([`unrealEngine`]);
  return (0, X.jsxs)(`div`, {
    className: Q.controls,
    "data-layout": o,
    children: [
      (0, X.jsx)(Ns, { item: e, busy: t, onToggle: n, onRemove: r }),
      e.update === `available` &&
        (0, X.jsx)(v, {
          content: s(`unrealEngine:plugin.updateTooltip`),
          placement: `top`,
          children: (0, X.jsx)(u, {
            size: `sm`,
            icon: (0, X.jsx)(m, { name: `download`, size: `sm`, color: `accent` }),
            onClick: i,
            "aria-label": s(`unrealEngine:plugin.updateAria`, { plugin: e.title }),
            "data-testid": a.pluginCard.update(e.appName),
          }),
        }),
    ],
  });
}
function Ns({ item: e, busy: t, onToggle: n, onRemove: r }) {
  let { t: i } = w([`unrealEngine`]);
  return e.kind === `marketplace`
    ? (0, X.jsx)(p, {
        variant: `secondary`,
        size: `sm`,
        loading: t,
        onClick: r,
        "aria-label": i(`unrealEngine:plugin.removeAria`, { plugin: e.title }),
        "data-testid": a.pluginCard.remove(e.appName),
        children: i(`unrealEngine:plugin.remove`),
      })
    : (0, X.jsx)(ee, {
        checked: e.on,
        onChange: n,
        disabled: t,
        "aria-label": e.title,
        "data-testid": a.pluginCard.switch(e.appName),
      });
}
function Ps({ item: e }) {
  return e.update === `available`
    ? (0, X.jsx)(`span`, {
        className: Q.updateDot,
        "aria-hidden": `true`,
        "data-testid": a.pluginCard.updateDot(e.appName),
      })
    : null;
}
function Fs({ item: e }) {
  let { t } = w([`unrealEngine`]);
  return (0, X.jsx)(`span`, {
    className: Z.eyebrow,
    children:
      e.kind === `marketplace`
        ? t(`unrealEngine:plugin.categoryFab`)
        : t(`unrealEngine:plugin.categoryIncluded`),
  });
}
function Is({ item: e, mode: t, className: n }) {
  let { t: r } = w([`unrealEngine`]),
    i = js(r, t, e.status, e.update);
  return i
    ? (0, X.jsx)(d, {
        variant: `paragraph-sm`,
        color: `secondary`,
        as: `span`,
        className: n,
        "data-status": e.status,
        "data-testid": a.pluginCard.status(e.appName),
        children: i,
      })
    : null;
}
function Ls({ item: e }) {
  let t = yt();
  return e.installSize == null || e.installSize <= 0
    ? null
    : (0, X.jsx)(d, {
        variant: `paragraph-sm`,
        color: `secondary`,
        as: `span`,
        "data-testid": a.pluginCard.size(e.appName),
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
function zs({ item: e, mode: t, busy: n = !1, onToggle: r, onRemove: i, onUpdate: o }) {
  return (0, X.jsxs)(`section`, {
    className: `${Z.card} ${Q.card}`,
    "data-kind": e.kind,
    "data-mode": t,
    "data-testid": a.pluginCard.card(e.appName),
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
            onUpdate: o,
            layout: `card`,
          }),
          (0, X.jsx)(Ls, { item: e }),
        ],
      }),
    ],
  });
}
function Bs({ item: e, mode: t, busy: n = !1, onToggle: r, onRemove: i, onUpdate: o }) {
  return (0, X.jsxs)(`section`, {
    className: Z.row,
    "data-kind": e.kind,
    "data-mode": t,
    "data-testid": a.pluginCard.card(e.appName),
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
            onUpdate: o,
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
  onRemove: o,
  onUpdate: s,
  onGetMore: c,
  viewMode: l = `grid`,
  className: u,
}) {
  return (0, X.jsxs)(`div`, {
    className: [Q.panel, u].filter(Boolean).join(` `),
    "data-testid": a.pluginsPanel.root,
    children: [
      (0, X.jsx)(Hs, { mode: e, plugins: t, onGetMore: c }),
      (0, X.jsx)(Us, {
        mode: e,
        plugins: t,
        query: n,
        pendingKeys: r,
        onToggle: i,
        onRemove: o,
        onUpdate: s,
        viewMode: l,
      }),
    ],
  });
}
function Hs({ mode: e, plugins: t, onGetMore: n }) {
  let { t: r } = w([`unrealEngine`]),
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
              "data-testid": a.pluginsPanel.count,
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
              "data-testid": a.pluginsPanel.getMore,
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
  onRemove: o,
  onUpdate: s,
  viewMode: c,
}) {
  let { t: l } = w([`unrealEngine`]),
    u = n.trim().toLowerCase(),
    f = u ? t.filter((e) => e.title.toLowerCase().includes(u)) : t;
  if (t.length === 0)
    return (0, X.jsx)(d, {
      variant: `body-sm`,
      color: `secondary`,
      as: `p`,
      "data-testid": a.pluginsPanel.empty,
      children: l(
        e === `install` ? `unrealEngine:plugin.emptyInstall` : `unrealEngine:plugin.emptyManage`,
      ),
    });
  if (f.length === 0)
    return (0, X.jsx)(d, {
      variant: `body-sm`,
      color: `secondary`,
      as: `p`,
      "data-testid": a.pluginsPanel.noMatch,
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
          onRemove: () => o?.(t.key),
          onUpdate: () => s?.(t.key),
        },
        t.key,
      ),
    ),
  });
}
function Ws({ query: e, onQueryChange: t, viewMode: n, onViewModeChange: r, "data-testid": i }) {
  let { t: a } = w([`unrealEngine`]);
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
  let { t: o } = w([`games`]),
    [s, c] = (0, G.useState)(e.logic?.isDefaultExpanded ?? !1),
    l = (0, G.useId)();
  return (0, X.jsxs)(`div`, {
    className: Gs.group,
    "data-testid": a.selectiveDownload.group(e.uniqueId),
    "data-expanded": s,
    children: [
      (0, X.jsxs)(`div`, {
        className: Gs.head,
        children: [
          (0, X.jsx)(`button`, {
            type: `button`,
            className: Gs.expand,
            onClick: () => c((e) => !e),
            "aria-expanded": s,
            "aria-controls": l,
            "aria-label": o(`games:selectiveInstall.groupExpandAria`, { title: t }),
            "data-testid": a.selectiveDownload.groupExpand(e.uniqueId),
            children: (0, X.jsx)(S, {
              width: 16,
              height: 16,
              className: `${Gs.chevron} ${s ? Gs.chevronOpen : ``}`,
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
          "data-testid": a.selectiveDownload.groupError(e.uniqueId),
          children: r,
        }),
      s && (0, X.jsx)(`div`, { id: l, className: Gs.children, children: i }),
    ],
  });
}
function qs(e, t, n) {
  let { t: r } = w([`games`]),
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
  let { t: o } = w([`unrealEngine`, `games`]),
    [s, c] = (0, G.useState)(!1),
    l = (0, G.useId)();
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
                children: (0, X.jsx)(S, {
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
  let { t: n } = w([`unrealEngine`]),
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
    "data-testid": a.installDialog.summary,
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
        testId: a.installDialog.summaryModules,
        linkTestId: a.installDialog.summaryModulesLink,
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
          testId: a.installDialog.summaryPlugins,
          linkTestId: a.installDialog.summaryPluginsLink,
        }),
    ],
  });
}
function Xs(e, t, n) {
  let { plugins: r, isLoading: i } = Ct(e, t),
    a = (0, G.useMemo)(() => r.map((e) => e.appId), [r]),
    { sizes: o, isLoading: s } = wt(e, a, t),
    c = As();
  return {
    plugins: r,
    isLoading: i,
    items: (0, G.useMemo)(() => Zs(r, n, o, c), [r, n, o, c]),
    selectedSizes: (0, G.useMemo)(() => {
      let e = 0,
        t = 0;
      for (let i of r) {
        let r = k(i.appId);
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
    let i = k(e.appId);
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
  let a = yt(),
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
  pluginsDisabled: s = !1,
  moduleQuery: c,
  onModuleQueryChange: l,
  pluginQuery: u,
  onPluginQueryChange: d,
  viewMode: f,
  onViewModeChange: p,
}) {
  let { t: m } = w([`unrealEngine`]);
  return (0, X.jsx)(x, {
    tabs: [
      { id: `settings`, label: m(`unrealEngine:install.tabSettings`), content: r },
      { id: `modules`, label: m(`unrealEngine:install.tabModules`), content: i, disabled: a },
      ...(o === void 0
        ? []
        : [
            { id: `plugins`, label: m(`unrealEngine:install.tabPlugins`), content: o, disabled: s },
          ]),
    ],
    value: e,
    onChange: t,
    ariaLabel: m(`unrealEngine:install.tabsAria`, { title: n }),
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
                value: c,
                onChange: l,
                placeholder: m(`unrealEngine:install.modulesSearchLabel`),
                "aria-label": m(`unrealEngine:install.modulesSearchLabel`),
                "data-testid": `install-dialog-modules-search`,
                className: Y.modulesSearch,
              }),
              (0, X.jsx)(ds, { value: f, onChange: p }),
            ],
          })
        : e === `plugins`
          ? (0, X.jsx)(Ws, {
              query: u,
              onQueryChange: d,
              viewMode: f,
              onViewModeChange: p,
              "data-testid": `install-dialog-plugins-search`,
            })
          : void 0,
  });
}
function ec(e, t, n) {
  let r = new Set((t ?? []).map(k)),
    i = new Set();
  for (let t of e) {
    let e = k(t.appId),
      a = n[t.appId.itemId];
    r.has(e) && a && !me(a) && i.add(e);
  }
  return i;
}
function tc(e, t, n, r) {
  let i = k(t.appId),
    a = n.length > 0,
    {
      data: o,
      isFetching: s,
      dataUpdatedAt: c,
      errorUpdatedAt: l,
    } = we({
      queryKey: [`dlc-installation-pools`, i, ...n.map((e) => k(e.appId))],
      queryFn: () =>
        F(`get_dlc_installation_pools`, { parentAppId: t.appId, items: n.map((e) => e.appId) }),
      enabled: e && a,
      staleTime: 0,
      networkMode: `always`,
    }),
    u = (0, G.useRef)(0);
  (0, G.useEffect)(() => {
    e && (u.current = Date.now());
  }, [e, i]);
  let [d, f] = (0, G.useState)(null);
  (0, G.useEffect)(() => {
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
    defaultOnKeys: (0, G.useMemo)(() => new Set(m ? m.split(`,`) : []), [m]),
    latchId: p ? `${i}|${m}` : null,
  };
}
function nc(e, t) {
  F(`prefetch_manifest`, { appId: e, hold: t }).catch((e) =>
    i(`warn`, `Install.ManifestHoldFailed`, `manifest hold failed`, {
      ...O(e),
      context: { hold: t },
    }),
  );
}
function rc(e, t) {
  let n = k(e),
    r = (0, G.useRef)(e);
  (0, G.useLayoutEffect)(() => {
    r.current = e;
  });
  let i = (0, G.useRef)(null);
  (0, G.useEffect)(() => {
    if (t)
      return (
        (i.current = k(r.current)),
        nc(r.current, `pin`),
        () => {
          (i.current = null), nc(r.current, `release`);
        }
      );
  }, [t]),
    (0, G.useEffect)(() => {
      if (!t || i.current === n) return;
      let e = setTimeout(() => {
        (i.current = n), nc(r.current, `select`);
      }, 300);
      return () => clearTimeout(e);
    }, [t, n]);
}
var ic = `resolve_sd_selection failed`;
function ac(e, t, n) {
  let [r, a] = (0, G.useState)(() => new Set(n?.() ?? [])),
    [o, s] = (0, G.useState)(null),
    [c, l] = (0, G.useState)(!1),
    u = (0, G.useRef)(r),
    d = (0, G.useRef)(t),
    f = (0, G.useRef)(0),
    p = (0, G.useCallback)((e) => {
      (u.current = e), a(e);
    }, []),
    m = e ? k(e) : null,
    h = (0, G.useRef)(e);
  (0, G.useLayoutEffect)(() => {
    (d.current = t), (h.current = e);
  }, [t, e]);
  let g = (0, G.useCallback)(
    (e, t) => {
      let n = ++f.current,
        r = h.current;
      r
        ? (l(!0),
          Promise.resolve()
            .then(() => H.resolveSdSelection(r, e))
            .then((a) => {
              if (n !== f.current) return;
              if (a.status === `error` || !zi(a.data)) {
                l(!1), s(null), ua(ic, k(r), a.status === `error` ? a.error : la);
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
                    app_id: k(r),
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
              n === f.current && (l(!1), s(null), ua(ic, k(r), e));
            }))
        : l(!1);
    },
    [p],
  );
  (0, G.useEffect)(() => {
    f.current++, s(null), l(!1);
  }, [m]);
  let _ = (0, G.useCallback)(
      (e, t, n) => {
        s(null), p(new Set(e)), g(t, n);
      },
      [g, p],
    ),
    v = (0, G.useCallback)(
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
    locked: (0, G.useMemo)(() => new Set(o?.locked ?? []), [o]),
    groupErrors: (0, G.useMemo)(() => (o && !c ? o.groupErrors : Wi(d.current, r)), [o, c, r]),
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
  let i = new Map((t ?? []).map((e) => [k(e.appId), e.shouldBeInstalled])),
    a = {};
  for (let t of e) {
    let e = k(t.appId);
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
  onClose: n,
  initialSelectedTags: r = [],
  onInstallStart: s,
  onInstallNotStarted: l,
  preselectAddonIds: u,
  titleAddon: m,
  titleOverride: h,
  subjectCard: g,
  installBlocked: v = !1,
  onGetMorePlugins: ee,
  surface: te,
  entitlement: x,
}) {
  let { t: S } = w([`common`, `games`, `unrealEngine`, `errors`]),
    oe = (0, G.useId)(),
    C = x?.owned === !1,
    se = t && !C,
    [ce, T] = (0, G.useState)(!1),
    le = (0, G.useRef)(0),
    de = (0, G.useRef)(r);
  de.current = r;
  let fe = yt(),
    D = xe(),
    me = D.getQueryData(Be.game(e.appId)),
    he = D.getQueryData(Ve.game(e.appId)),
    A = Re(e.appId.namespaceId),
    j = e.appId.namespaceId === `ue`,
    _e = rs(),
    ye = (0, G.useCallback)((e) => (A ? _e(e) : e.title), [A, _e]),
    be = oc(me, he),
    Se = be.installSize <= 0,
    Ce = me?.components ?? [],
    [M, Te] = (0, G.useState)(``),
    Ee = xt(M),
    N = ut((e) => e.desktopShortcutOnInstall),
    De = ut((e) => e.setDesktopShortcutOnInstall),
    P = xi(ve(), e.appId),
    Oe = P && N,
    [ke, Ae] = (0, G.useState)(be.downloadSize),
    [je, Me] = (0, G.useState)(be.installSize),
    [I, Ne] = (0, G.useState)(Se && !C),
    [L, Pe] = (0, G.useState)(Ce),
    [Fe, Ie] = (0, G.useState)(me !== void 0),
    [Le, ze] = (0, G.useState)(() => ({
      baseDownloadSize: me?.baseDownloadSize,
      baseInstallSize: me?.baseInstallSize,
    })),
    {
      selected: z,
      view: B,
      pending: Ue,
      locked: We,
      groupErrors: Ge,
      seed: Ke,
      toggle: qe,
    } = ac(e.appId, L, () => ji(Ce)),
    [Je, Xe] = (0, G.useState)(!1),
    [Ze, Qe] = (0, G.useState)(null),
    [$e, et] = (0, G.useState)(null),
    [tt, nt] = (0, G.useState)(null),
    [U, rt] = (0, G.useState)(null),
    [it, at] = (0, G.useState)(`settings`),
    [ot, st] = (0, G.useState)(``),
    [ct, W] = us(),
    [lt, dt] = (0, G.useState)(``),
    [ft, pt] = (0, G.useState)(!1),
    [mt, ht] = (0, G.useState)(!1),
    [gt, _t] = (0, G.useState)({}),
    Ct = (0, G.useRef)(new Set()),
    wt = (0, G.useRef)(z);
  (0, G.useEffect)(() => {
    wt.current = z;
  }, [z]);
  let { startInstall: Tt, getManifestInfo: Et } = ja(),
    Dt = He(e.appId.itemId),
    Ot = h || ue(e, Dt),
    K = k(e.appId),
    kt = (0, G.useRef)(K),
    At = (0, G.useRef)(null);
  (0, G.useEffect)(
    () => (
      at(`settings`),
      st(``),
      dt(``),
      pt(!1),
      ht(!1),
      _t({}),
      Ct.current.clear(),
      () => {
        le.current += 1;
      }
    ),
    [t, K],
  ),
    rc(e.appId, se);
  let jt = (0, G.useMemo)(() => Vi(L, B), [L, B]),
    Mt = (0, G.useMemo)(() => jt.filter((e) => !e.invisible), [jt]),
    Nt = (0, G.useCallback)((e) => e.isRequired || We.has(e.uniqueId), [We]),
    Pt = qs(L, Ge, ye),
    Ft = Pt.size > 0,
    It = Mt.some((e) => !e.isRequired),
    Lt = A,
    Rt = (0, G.useMemo)(() => {
      let e = Le.baseInstallSize;
      return !A || e == null || e <= 0
        ? Mt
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
              downloadSize: Le.baseDownloadSize ?? null,
            },
            ...Mt,
          ];
    }, [A, Le.baseInstallSize, Le.baseDownloadSize, Mt]),
    zt = Rt.filter((e) => e.isRequired || z.has(e.uniqueId)).length,
    Bt = (it === `modules` && !It) || (it === `plugins` && (!j || C)) ? `settings` : it,
    Vt = vt().data,
    Ht = R((e) => e.catalog),
    Ut = V((e) => e.states),
    q = (0, G.useMemo)(() => ga(e, Vt ?? [], Ht, Ut), [e, Vt, Ht, Ut]),
    Wt = q.length > 0,
    Gt = (u ?? []).map(k).sort().join(`,`),
    Kt = (0, G.useMemo)(() => new Set(Gt ? Gt.split(`,`) : []), [Gt]),
    qt = (0, G.useMemo)(
      () => q.filter((e) => Kt.has(k(e.appId))).map((e) => ue(e, Ht[e.appId.itemId])),
      [q, Kt, Ht],
    ),
    { data: Jt, isLoading: Yt } = we({
      queryKey: [`dlc-manifest-sizes`, K, ...q.map((e) => k(e.appId))],
      queryFn: () =>
        F(`get_dlc_manifest_sizes`, { parentAppId: e.appId, items: q.map((e) => e.appId) }),
      enabled: se && Wt,
      staleTime: 0,
    }),
    {
      plugins: Xt,
      isLoading: Zt,
      items: Qt,
      selectedSizes: $t,
      totalsPending: en,
    } = Xs(e.appId, se && j, gt),
    tn = Xt.length > 0,
    { data: nn, isLoading: rn } = we({
      queryKey: [`dlc-config`, K],
      queryFn: () => F(`get_app_configuration`, { parentAppId: e.appId }),
      enabled: se && (Wt || j),
      staleTime: 0,
    }),
    an = Xo(Jt, Yt),
    { defaultOnKeys: on, latchId: sn } = tc(se, e, q, Ht),
    [cn, ln] = (0, G.useState)(null),
    un = Wt && (sn === null || cn !== sn),
    dn = (0, G.useMemo)(() => {
      let e = {};
      for (let t of Jt ?? []) e[k(t.appId)] = t.installSize ?? 0;
      return e;
    }, [Jt]),
    fn = (0, G.useMemo)(() => {
      let e = {};
      for (let t of Jt ?? []) e[k(t.appId)] = t.downloadSize ?? 0;
      return e;
    }, [Jt]),
    [J, pn] = (0, G.useState)({}),
    mn = (0, G.useRef)(new Set());
  (0, G.useEffect)(() => {
    mn.current = new Set();
  }, [K]),
    (0, G.useEffect)(() => {
      t
        ? (pn((e) => {
            let t = dc(q, nn, on, Kt);
            for (let n of mn.current) n in t && n in e && (t[n] = e[n]);
            return t;
          }),
          ln(sn))
        : ((mn.current = new Set()), ln(null));
    }, [t, q, nn, on, sn, Kt]),
    (0, G.useEffect)(() => {
      if (!t || !tn) return;
      let e = new Map((nn ?? []).map((e) => [k(e.appId), e.shouldBeInstalled]));
      _t((t) => {
        let n = {};
        for (let r of Xt) {
          let i = k(r.appId);
          n[i] = Ct.current.has(i) ? (t[i] ?? r.defaultSelected) : (e.get(i) ?? r.defaultSelected);
        }
        return n;
      });
    }, [t, tn, Xt, nn]);
  let hn = (0, G.useCallback)((e, t) => {
      Ct.current.add(e), _t((n) => ({ ...n, [e]: !t }));
    }, []),
    gn = (0, G.useCallback)((e) => {
      mn.current.add(e), pn((t) => ({ ...t, [e]: !t[e] }));
    }, []),
    _n = q.map((e) => k(e.appId)).filter((e) => an(e).selectable),
    vn = _n.length > 0 && _n.every((e) => J[e]),
    yn = (e) => {
      for (let e of _n) mn.current.add(e);
      pn((t) => ({ ...t, ...Object.fromEntries(_n.map((t) => [t, e])) }));
    },
    bn = m ? (J[k(m.appId)] ?? Kt.has(k(m.appId))) : !1,
    xn = (0, G.useMemo)(() => {
      let e = 0;
      for (let t of q) {
        let n = k(t.appId);
        J[n] && (e += dn[n] ?? 0);
      }
      return e;
    }, [q, J, dn]),
    Sn = (0, G.useMemo)(() => {
      let e = 0;
      for (let t of q) {
        let n = k(t.appId);
        J[n] && (e += fn[n] ?? 0);
      }
      return e;
    }, [q, J, fn]),
    Cn = (0, G.useCallback)(
      (e) => {
        let t = qe(e),
          n = Ei(L, Array.from(t), Le);
        Ae(n.downloadSize), Me(n.installSize);
      },
      [qe, L, Le],
    );
  (0, G.useEffect)(() => {
    let e = Hi(B);
    !e ||
      e.installSize <= 0 ||
      (Ae(e.downloadSize),
      Me(e.installSize),
      Xe(!1),
      Ne(!1),
      rt((e) => (e === `unresolved` ? null : e)));
  }, [B]);
  let wn = (0, G.useCallback)(
      (t, n, r) => {
        let { selectedTags: a, estimate: o } = fc(r),
          s = Ve.game(e.appId, a),
          c = (e) => {
            Ae(e.downloadSize),
              Me(e.installSize),
              Xe(o),
              e.installSize <= 0 && rt(`unresolved`),
              Ne(!1);
          },
          l = D.getQueryData(s);
        l !== void 0 && l.installSize > 0
          ? c(l)
          : (Ne(!0),
            Et(e.appId, a, `install_dialog`)
              .then((e) => {
                e.installSize > 0 && D.setQueryData(s, e), kt.current === t && c(e);
              })
              .catch((r) => {
                i(`warn`, `Install.ManifestFallbackFailed`, `manifest fallback failed`, {
                  ...O(r),
                  reason: n,
                  app_id: k(e.appId),
                  context: { error: r },
                }),
                  kt.current === t && (rt(Os(r, { platformIsFinal: A }) ?? `unresolved`), Ne(!1));
              }));
      },
      [K, Et, D, A],
    ),
    Tn = (0, G.useCallback)(
      (t) => {
        let n = (n) => {
            if ((Ie(!0), n?.components && n.components.length > 0)) {
              Pe(n.components),
                ze({ baseDownloadSize: n.baseDownloadSize, baseInstallSize: n.baseInstallSize });
              let r = sc(n.components, de.current);
              Ke(r, null, cc(n.components, de.current));
              let a = Ei(n.components, r, n);
              a.installSize > 0
                ? (Ae(a.downloadSize), Me(a.installSize), Xe(!1), Ne(!1))
                : (i(
                    `warn`,
                    `Install.ComponentSizesMissing`,
                    `SD components have null sizes, falling back to manifest`,
                    { app_id: k(e.appId) },
                  ),
                  wn(t, `sd-null-sizes`, { kind: `selection`, tags: Mi(r, n.components) }));
            } else Pe([]), wn(t, `no-sd-components`, { kind: `whole-build` });
          },
          r = D.getQueryData(Be.game(e.appId));
        r === void 0
          ? (Ne(!0),
            Ie(!1),
            F(`get_selective_download_info`, { appId: e.appId, purpose: `install_dialog` })
              .then((e) => {
                kt.current === t && n(e);
              })
              .catch((n) => {
                if (
                  (i(`warn`, `Install.ComponentInfoFailed`, `SD info unavailable`, {
                    ...O(n),
                    app_id: k(e.appId),
                    context: { error: n },
                  }),
                  kt.current !== t)
                )
                  return;
                let r = Os(n, { platformIsFinal: A });
                r === null ? (Ie(!0), rt(`unresolved`), Ne(!1)) : (rt(r), Ne(!1));
              }))
          : n(r);
      },
      [K, wn, D, A, Ke],
    );
  (0, G.useEffect)(() => {
    kt.current = K;
    let n = K;
    if (t) {
      if ((rt(null), !M)) {
        let t = A ? Ye(D) : Promise.resolve([]);
        Promise.all([F(`get_settings`), t])
          .then(([t, r]) => {
            if (kt.current !== n) return;
            let i = St(e.appId, t, r, pe.getState().installDirDefaults);
            Te((e) => e || i);
          })
          .catch((e) => {
            i(`warn`, `Install.DefaultDirLoadFailed`, `get_settings failed`, {
              ...O(e),
              context: { error: E(e) },
            });
          });
      }
      C ? (Pe([]), ze({}), Ie(!1), Ae(0), Me(0), Ne(!1)) : Tn(n);
    }
  }, [t, K, D, A, Tn, C]);
  let En = (0, G.useCallback)(() => {
    rt(null),
      D.removeQueries({ queryKey: Be.game(e.appId) }),
      D.removeQueries({ queryKey: Ve.game(e.appId) }),
      Tn(kt.current);
  }, [K, D, Tn]);
  (0, G.useEffect)(() => {
    if (!t) return;
    let e = null,
      n = !1;
    return (
      (async () => {
        try {
          let { listen: t } = await o(
            async () => {
              let { listen: e } = await import(`./global.js`).then((e) => e.m);
              return { listen: e };
            },
            __vite__mapDeps([4, 2, 5]),
          );
          if (n) return;
          let r = await t(`selective-download-info-updated-event`, (e) => {
            if (n || k(e.payload.appId) !== K) return;
            let t = e.payload.info.components;
            if (t.length === 0) return;
            let r = wt.current,
              i = Array.from(
                Ai(
                  t,
                  t.filter((e) => e.isRequired || r.has(e.uniqueId)).map((e) => e.uniqueId),
                ),
              );
            Pe(t),
              ze({
                baseDownloadSize: e.payload.info.baseDownloadSize,
                baseInstallSize: e.payload.info.baseInstallSize,
              }),
              Ke(i, i);
            let a = Ei(t, i, e.payload.info);
            Ae(a.downloadSize), Me(a.installSize), rt(a.installSize <= 0 ? `unresolved` : null);
          });
          if (n) {
            r();
            return;
          }
          e = r;
        } catch {}
      })(),
      () => {
        (n = !0), e?.();
      }
    );
  }, [t, K, Ke]),
    (0, G.useEffect)(() => {
      if (!t || !M) {
        Qe(null), et(null);
        return;
      }
      let e = !1,
        n = setTimeout(() => {
          F(`get_disk_free_space`, { path: M })
            .then((t) => {
              e || Qe(t);
            })
            .catch((t) => {
              i(`warn`, `Install.FreeSpaceQueryFailed`, `get_disk_free_space failed`, {
                ...O(t),
                context: { error: E(t) },
              }),
                e || Qe(null);
            })
            .finally(() => {
              e || et(M);
            });
        }, 300);
      return () => {
        (e = !0), clearTimeout(n);
      };
    }, [t, M]),
    (0, G.useEffect)(() => {
      if (!t || !M) {
        nt(null);
        return;
      }
      nt(null);
      let e = setTimeout(() => {
        F(`check_install_location_writable`, { path: M })
          .then(nt)
          .catch(() => nt(null));
      }, 300);
      return () => clearTimeout(e);
    }, [t, M]);
  let Dn = (0, G.useMemo)(() => Ki(z, L, B, Ue), [z, L, B, Ue]),
    On = L.length > 0 ? Dn : null,
    { data: kn } = we({
      queryKey: [`install-path-depth`, K, On],
      queryFn: () => F(`get_install_path_depth`, { appId: e.appId, selectedTags: On }),
      enabled: se && !I && Fe && U === null,
      staleTime: 1 / 0,
      retry: !1,
    }),
    An = cs(M, kn),
    jn = je + xn + $t.install,
    Mn = ke + Sn + $t.download,
    Nn = qi(Ze, jn) && !Je,
    Pn = Ze !== null && jn > 0 && !Nn && jn > Ze * 0.9,
    Fn = t && M !== `` && $e === M,
    In = Fn && Ze !== null,
    Ln = tt === `notWritable`,
    Rn = tt === `unavailable`,
    zn = Ln || Rn,
    Bn = un || (on.size > 0 && rn) || (j && Zt) || (tn && rn),
    Vn = (0, G.useRef)(null),
    Hn = (0, G.useCallback)(() => ((Vn.current ??= crypto.randomUUID()), Vn.current), []),
    Un = (0, G.useRef)(!1),
    Wn = (0, G.useRef)(!1),
    Gn = (0, G.useCallback)(() => {
      if (Wn.current || I || U !== null || je <= 0) return;
      Wn.current = !0;
      let t = Fn ? Ze : null;
      c(`Game.InstallDialogShown`, {
        ...ge(e.appId),
        operation_id: Hn(),
        result: `succeeded`,
        reason: null,
        has_enough_space: t === null ? null : !Nn,
        required_bytes: je,
        free_bytes: t,
        has_selective_download: L.length > 0,
      });
    }, [I, U, je, Fn, Ze, Nn, L.length, e.appId, Hn]),
    Kn = (0, G.useCallback)(
      (t, n) => {
        Un.current ||
          ((Un.current = !0),
          Gn(),
          c(`User.GameInstallDialogClosed`, {
            ...ge(e.appId),
            operation_id: Hn(),
            result: t,
            reason: n,
          }));
      },
      [e.appId, Hn, Gn],
    ),
    qn = (0, G.useCallback)(() => {
      (le.current += 1),
        Kn(
          `cancelled`,
          ss({
            isLoading: I || Bn,
            loadError: U,
            installBlocked: v,
            insufficientSpace: Nn,
            locationUnavailable: Rn,
            locationNotWritable: Ln,
          }),
        ),
        n();
    }, [Kn, I, Bn, U, v, Nn, Rn, Ln, n]),
    Jn = (0, G.useCallback)(async () => {
      let t = At.current,
        r = Hn();
      Kn(`confirmed`, null), s?.(), n();
      let a = (e) => (J[e] ?? !1) && an(e).selectable,
        o = q.filter((e) => a(k(e.appId))).map((e) => e.appId),
        c = () =>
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
      if (c()) return;
      if (Wt) {
        let t = q.map((e) => ({ appId: e.appId, shouldBeInstalled: a(k(e.appId)) }));
        try {
          let n = await H.setAppConfiguration(e.appId, t, !1);
          if (n.status === `error`) throw n.error;
        } catch (e) {
          i(`debug`, `Install.AddonSelectionSaveFailed`, `Failed to persist add-on selection`, {
            ...O(e),
            context: { error: e },
          });
        }
      }
      if (c()) return;
      let u = Xt.filter((e) => Ct.current.has(k(e.appId))).map((e) => ({
        appId: e.appId,
        shouldBeInstalled: gt[k(e.appId)] ?? e.defaultSelected,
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
            { ...O(e), context: { error: e } },
          );
        }
      if (c() || (sa(e) && (await ca(e.appId, { autoUpdate: mt }, D)), c())) return;
      ft && Co.arm(K);
      let d = Tt(e, M, L.length > 0 ? Dn : void 0, {
        createShortcut: Oe,
        hasSelectiveDownload: L.length > 0,
        operationId: r,
        secondaryActions: o,
        surface: te,
      });
      t?.release();
      let f = await d;
      ft && !f && Co.clear(K), f || l?.(), f && Oe && (await Si(e.appId, Ot));
    }, [e, M, Oe, Ot, Dn, L, Tt, n, s, l, Wt, q, J, an, tn, Xt, gt, ft, mt, A, K, Hn, Kn, te]),
    Yn = (0, G.useCallback)(async () => {
      let e = C,
        t = le.current;
      if (x) {
        T(!0);
        let n = await x.ensure(() => le.current === t);
        if ((T(!1), !n || e || le.current !== t)) return;
      }
      let n = Oa(K);
      At.current = n;
      try {
        await Jn();
      } finally {
        n.release();
      }
    }, [K, Jn, C, x]);
  (0, G.useEffect)(() => {
    t
      ? Wn.current ||
        I ||
        (U === null
          ? Fn && Gn()
          : ((Wn.current = !0),
            c(`Game.InstallDialogShown`, {
              ...ge(e.appId),
              operation_id: Hn(),
              result: `failed`,
              reason: os(U),
              has_enough_space: null,
              required_bytes: null,
              free_bytes: null,
              has_selective_download: L.length > 0,
            })))
      : ((Wn.current = !1), (Un.current = !1), (Vn.current = null), rt(null));
  }, [t, I, U, Fn, Gn, L.length, e.appId, Hn]);
  let Xn = (0, G.useCallback)(async () => {
      try {
        let e = { directory: !0 };
        M && (e.defaultPath = M);
        let t = await bt(e);
        t && typeof t == `string` && Te(t);
      } catch {}
    }, [M]),
    Zn = (e) =>
      I
        ? S(`games:installDialog.calculating`)
        : U === null
          ? fe(e)
          : S(`games:installDialog.unavailable`),
    Qn = I || (en && U === null),
    $n = (e) => (Qn ? S(`games:installDialog.calculating`) : Zn(e)),
    er =
      Wt &&
      (0, X.jsxs)(as, {
        title: S(`games:installDialog.addonsTitle`),
        tabbed: Lt,
        defaultOpen: qt.length > 0,
        summary: xn > 0 ? fe(xn) : void 0,
        "data-testid": `install-dialog-addons`,
        children: [
          qt.length === 0 &&
            (0, X.jsx)(d, {
              variant: `body-sm`,
              color: `secondary`,
              as: `p`,
              children: S(`games:installDialog.addonsChooseHint`),
            }),
          un &&
            (0, X.jsx)(d, {
              variant: `body-sm`,
              color: `secondary`,
              as: `p`,
              "data-testid": a.installDialog.addonsLoading,
              children: S(`games:installDialog.addonsLoading`),
            }),
          !un &&
            _n.length > 1 &&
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
                      children: S(`games:installDialog.addonsSelectAll`),
                    }),
                  }),
                }),
                (0, X.jsx)(`div`, {
                  className: Y.rowControl,
                  children: (0, X.jsx)(ne, {
                    checked: vn,
                    onChange: yn,
                    size: `sm`,
                    id: lc,
                    "aria-label": S(`games:installDialog.addonsSelectAll`),
                    "data-testid": a.installDialog.addonsSelectAll,
                  }),
                }),
              ],
            }),
          (un ? [] : q).map((e) => {
            let t = k(e.appId),
              n = ue(e, Ht[e.appId.itemId]),
              r = an(t);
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
                        (0, X.jsx)(ne, {
                          checked: J[t] ?? !1,
                          onChange: () => gn(t),
                          size: `sm`,
                          id: uc(t),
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
    tr =
      qt.length > 0 &&
      (0, X.jsx)(d, {
        variant: `body-sm`,
        color: `secondary`,
        as: `p`,
        "data-testid": `install-dialog-addon-requires-base`,
        children: S(`games:installDialog.addonRequiresBase`, { addon: qt.join(`, `), game: Ot }),
      }),
    nr =
      A &&
      (0, X.jsxs)(`div`, {
        className: Y.options,
        children: [
          (0, X.jsx)(f, {
            checked: ft,
            onClick: () => pt((e) => !e),
            label: S(`unrealEngine:install.autoLaunchLabel`),
            "data-testid": `install-dialog-auto-launch`,
          }),
          (0, X.jsx)(f, {
            checked: mt,
            onClick: () => ht((e) => !e),
            label: S(`unrealEngine:install.autoUpdateLabel`),
            "data-testid": `install-dialog-auto-update`,
          }),
        ],
      }),
    rr = (0, X.jsx)(Vs, {
      mode: `install`,
      plugins: Qt,
      query: lt,
      viewMode: ct,
      onToggle: (e, t) => hn(e, !t),
      onGetMore: ee,
      className: `${Y.panelStack} ${Y.scrollGutter}`,
    }),
    ir =
      Lt &&
      !C &&
      (0, X.jsx)(Qs, {
        moduleCards: Rt,
        selectedIds: z,
        formatModuleTotal: Zn,
        onOpenModules: It ? () => at(`modules`) : void 0,
        plugins: j ? { items: Qt, onOpen: () => at(`plugins`) } : void 0,
      }),
    ar = (0, X.jsxs)(`div`, {
      className: Y.field,
      children: [
        (0, X.jsxs)(`div`, {
          className: Y.pathRow,
          children: [
            (0, X.jsx)(y, {
              className: Y.pathInput,
              label: S(`games:installDialog.installLocation`),
              value: Ee,
              onChange: () => {},
              dir: `ltr`,
              readOnly: !0,
              error: zn,
              "data-testid": `install-dialog-path`,
            }),
            (0, X.jsx)(p, {
              variant: `secondary`,
              size: `md`,
              onClick: () => void Xn(),
              "data-testid": `install-dialog-browse`,
              children: S(`games:actions.browse`),
            }),
          ],
        }),
        Ln &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `critical`,
            as: `p`,
            "data-testid": `install-dialog-location-not-writable`,
            children: S(`games:installDialog.locationNotWritable`),
          }),
        Rn &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `critical`,
            as: `p`,
            "data-testid": `install-dialog-location-unavailable`,
            children: S(`games:installDialog.locationUnavailable`),
          }),
        !zn &&
          An &&
          kn?.pathLimit != null &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `warning`,
            as: `p`,
            "data-testid": `install-dialog-location-too-long`,
            children: S(`games:installDialog.locationTooLong`, { limit: kn.pathLimit }),
          }),
      ],
    }),
    or =
      P &&
      (0, X.jsx)(ne, {
        checked: N,
        onChange: De,
        label: S(`games:installDialog.createShortcut`),
        "data-testid": `install-dialog-shortcut`,
      }),
    sr = (e) => {
      let t = ye(e),
        n = Nt(e);
      return (0, X.jsxs)(
        `div`,
        {
          className: Y.row,
          "data-testid": a.selectiveDownload.option(e.uniqueId),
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
                    children: fe(e.installSize),
                  }),
                (0, X.jsx)(ne, {
                  size: `sm`,
                  checked: n || z.has(e.uniqueId),
                  disabled: n,
                  onChange: () => Cn(e.uniqueId),
                  "aria-label": S(
                    n
                      ? `games:selectiveInstall.requiredAria`
                      : `games:selectiveInstall.componentAria`,
                    { title: t },
                  ),
                  "data-forced": !e.isRequired && We.has(e.uniqueId),
                  "data-testid": a.selectiveDownload.toggle(e.uniqueId),
                }),
              ],
            }),
          ],
        },
        e.uniqueId,
      );
    },
    cr = (e) =>
      e.comp.logic?.isGroup
        ? (0, X.jsx)(
            Ks,
            {
              comp: e.comp,
              title: ye(e.comp),
              row: Gi(e.comp) ? null : sr(e.comp),
              error: Pt.get(e.comp.uniqueId) ?? null,
              children: e.children.map(cr),
            },
            e.comp.uniqueId,
          )
        : sr(e.comp),
    lr = Ui(Mt).map(cr),
    ur =
      It &&
      (0, X.jsx)(as, {
        title: S(`games:installDialog.optionsTitle`),
        defaultOpen: !1,
        summary: !I && U === null && je > 0 ? fe(je) : void 0,
        "data-testid": `install-dialog-options`,
        children: lr,
      }),
    dr = (0, X.jsxs)(`div`, {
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
                selected: zt,
                total: Rt.length,
              }),
            }),
          ],
        }),
        (0, X.jsx)(Es, {
          components: Rt,
          selectedIds: z,
          lockedIds: We,
          onToggle: Cn,
          query: ot,
          installFilter: void 0,
          viewMode: ct,
          emptyMessage: (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `secondary`,
            as: `p`,
            "data-testid": `install-dialog-modules-no-match`,
            children: S(`unrealEngine:install.modulesNoMatch`, { query: ot.trim() }),
          }),
        }),
      ],
    }),
    fr = (0, X.jsxs)(`div`, {
      className: Y.footer,
      children: [
        (0, X.jsxs)(`div`, {
          className: Y.footerRow,
          children: [
            C
              ? (0, X.jsx)(d, {
                  variant: `body-sm`,
                  color: `secondary`,
                  as: `p`,
                  className: Y.sizes,
                  "data-testid": a.installDialog.licenseHint,
                  children: S(`unrealEngine:install.licenseHint`),
                })
              : (0, X.jsxs)(`div`, {
                  className: Y.sizes,
                  children: [
                    (0, X.jsxs)(`div`, {
                      className: Y.sizeLine,
                      children: [
                        A && (0, X.jsx)(ie, { width: 20, height: 20, className: Y.sizeIcon }),
                        (0, X.jsx)(d, {
                          variant: A ? `ui-md` : `body-sm`,
                          color: `secondary`,
                          as: `span`,
                          children: S(`games:installDialog.downloadSize`),
                        }),
                        (0, X.jsx)(d, {
                          variant: A ? `ui-md` : `body-sm`,
                          as: `span`,
                          "data-testid": `install-dialog-download-size`,
                          children: $n(Mn),
                        }),
                      ],
                    }),
                    (0, X.jsxs)(`div`, {
                      className: Y.sizeLine,
                      children: [
                        A && (0, X.jsx)(ae, { width: 20, height: 20, className: Y.sizeIcon }),
                        (0, X.jsx)(d, {
                          variant: A ? `ui-md` : `body-sm`,
                          color: `secondary`,
                          as: `span`,
                          children: S(`games:installDialog.requiredSpace`),
                        }),
                        (0, X.jsx)(d, {
                          variant: A ? `ui-md` : `body-sm`,
                          as: `span`,
                          "data-testid": `install-dialog-required-size`,
                          children: $n(jn),
                        }),
                      ],
                    }),
                    !A &&
                      (0, X.jsxs)(`div`, {
                        className: `${Y.sizeLine} ${In ? `` : Y.sizeLinePending}`,
                        "aria-hidden": !In || void 0,
                        "data-testid": a.installDialog.availableSpaceRow,
                        children: [
                          (0, X.jsx)(d, {
                            variant: `body-sm`,
                            color: `secondary`,
                            as: `span`,
                            children: S(`games:installDialog.availableSpace`),
                          }),
                          (0, X.jsx)(d, {
                            variant: `body-sm`,
                            as: `span`,
                            "data-testid": a.installDialog.availableSpace,
                            children: In ? fe(Ze) : ``,
                          }),
                        ],
                      }),
                  ],
                }),
            (0, X.jsx)(`div`, {
              className: Y.sizingStatus,
              children:
                Qn &&
                (0, X.jsx)(re, {
                  indeterminate: !0,
                  size: `sm`,
                  className: Y.sizingProgress,
                  "aria-label": S(`games:installDialog.calculating`),
                  "data-testid": a.installDialog.sizingProgress,
                }),
            }),
            (0, X.jsxs)(`div`, {
              className: Y.actions,
              children: [
                (0, X.jsx)(p, {
                  variant: `ghost`,
                  size: `md`,
                  onClick: qn,
                  "data-testid": `install-dialog-cancel`,
                  children: S(`common:actions.cancel`),
                }),
                (0, X.jsx)(p, {
                  variant: `primary`,
                  size: `md`,
                  onClick: () => void Yn(),
                  loading: ce,
                  disabled: I || Bn || U !== null || Nn || zn || v || Ft,
                  "aria-describedby": v ? oe : void 0,
                  "data-testid": `install-dialog-confirm`,
                  "data-requires-claim": x ? C : void 0,
                  children: S(C ? `unrealEngine:install.reviewLicense` : `games:actions.install`),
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
            id: oe,
            "data-testid": a.installDialog.installBlocked,
            children: S(`games:installDialog.alreadyInstalledOrInstalling`),
          }),
        Ft &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `critical`,
            as: `p`,
            "data-testid": a.selectiveDownload.selectionError,
            children: Array.from(Pt.values()).join(` `),
          }),
        !I &&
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
                  onClick: En,
                  "data-testid": a.installDialog.sizingRetry,
                  children: S(`common:actions.retry`),
                }),
            ],
          }),
        !I &&
          U === null &&
          Nn &&
          Ze !== null &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `critical`,
            as: `p`,
            "data-testid": `install-dialog-disk-insufficient`,
            children: S(`games:installDialog.notEnoughSpace`, {
              required: fe(jn),
              available: fe(Ze),
            }),
          }),
        !I &&
          U === null &&
          Pn &&
          Ze !== null &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `warning`,
            as: `p`,
            "data-testid": `install-dialog-disk-tight`,
            children: S(`games:installDialog.tightSpace`, { available: fe(Ze) }),
          }),
      ],
    });
  return (0, X.jsx)(_, {
    isOpen: t,
    onClose: qn,
    title:
      m && bn
        ? S(`games:installDialog.titleWithAddon`, { addon: m.name, title: Ot })
        : S(`games:installDialog.title`, { title: Ot }),
    size: Lt ? `xl` : void 0,
    variant: Lt ? `spacious` : void 0,
    height: Lt ? ls : void 0,
    bodyScroll: !Lt,
    footer: fr,
    "data-testid": `install-dialog`,
    children: (0, X.jsx)(`div`, {
      className: Y.body,
      children: Lt
        ? (0, X.jsx)($s, {
            value: Bt,
            onChange: at,
            title: Ot,
            settings: (0, X.jsxs)(`div`, {
              className: Y.panelStack,
              children: [tr, g, ir, ar, nr, or, er],
            }),
            modules: dr,
            modulesDisabled: !It,
            plugins: j ? rr : void 0,
            pluginsDisabled: C,
            moduleQuery: ot,
            onModuleQueryChange: st,
            pluginQuery: lt,
            onPluginQueryChange: dt,
            viewMode: ct,
            onViewModeChange: W,
          })
        : (0, X.jsxs)(X.Fragment, { children: [tr, g, ar, nr, or, ur, er] }),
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
  let s = (0, G.useMemo)(() => Pi(t, n), [t, n]),
    c = i && s === null,
    l = (0, G.useMemo)(() => {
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
  (0, G.useEffect)(() => {
    let e = s ? Array.from(s) : i ? [] : null;
    h(l, e);
  }, [l, s, i, h]);
  let _ = a && o ? o : u,
    v = (0, G.useCallback)(
      (e) => {
        g(e);
      },
      [g],
    ),
    y = qs(t, m, (e) => e.title),
    b = y.size > 0,
    ee = (0, G.useCallback)(() => Ki(u, t, d, f), [u, t, d, f]),
    te = (0, G.useMemo)(() => Vi(t, d), [t, d]),
    x = (0, G.useMemo)(() => new Set(t.filter((e) => !e.invisible).map((e) => e.uniqueId)), [t]),
    ne = (0, G.useMemo)(() => {
      if (!s) return !0;
      let e = [...u].filter((e) => x.has(e)),
        t = [...s].filter((e) => x.has(e));
      return e.length !== t.length || e.some((e) => !s.has(e));
    }, [u, s, x]),
    { totalInstallSize: re, totalDownloadSize: ie } = (0, G.useMemo)(() => {
      let e = (a ? null : Hi(d)) ?? Ei(te, Array.from(_), r);
      return { totalInstallSize: e.installSize, totalDownloadSize: e.downloadSize };
    }, [te, _, r, d, a]),
    {
      addDownloadSize: S,
      netDiskChange: ae,
      hasRemovals: oe,
      removedIds: C,
    } = (0, G.useMemo)(() => {
      if (!s)
        return { addDownloadSize: 0, netDiskChange: 0, hasRemovals: c, removedIds: new Set() };
      let e = [],
        t = [];
      for (let t of _) x.has(t) && !s.has(t) && e.push(t);
      for (let e of s) x.has(e) && !_.has(e) && t.push(e);
      let n = Ei(te, e),
        r = Ei(te, t);
      return {
        addDownloadSize: n.downloadSize,
        netDiskChange: n.installSize - r.installSize,
        hasRemovals: t.length > 0,
        removedIds: new Set(t),
      };
    }, [te, _, s, c, x]);
  return {
    selectedIds: _,
    requestedIds: u,
    toggle: v,
    sizedComponents: te,
    forcedIds: p,
    groupErrorMessages: y,
    hasGroupErrors: b,
    installTags: ee,
    baselineUnknown: c,
    differsFromInstalled: ne,
    totalInstallSize: re,
    totalDownloadSize: ie,
    addDownloadSize: S,
    netDiskChange: ae,
    hasRemovals: oe,
    removedIds: C,
  };
}
function gc({ selection: e, installed: t, removalWarning: n }) {
  let { t: r } = w(`games`),
    i = yt(),
    {
      baselineUnknown: o,
      addDownloadSize: s,
      netDiskChange: c,
      totalDownloadSize: l,
      totalInstallSize: u,
      hasRemovals: f,
      groupErrorMessages: p,
      hasGroupErrors: m,
    } = e;
  return (0, X.jsxs)(X.Fragment, {
    children: [
      o &&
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
          t && !o
            ? (0, X.jsxs)(X.Fragment, {
                children: [
                  s > 0 &&
                    (0, X.jsx)(d, {
                      variant: `body-sm`,
                      color: `secondary`,
                      as: `span`,
                      children: r(`selectiveInstall.downloadSize`, { size: i(s) }),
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
          "data-testid": a.selectiveDownload.selectionError,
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
  flat: o = !1,
  locked: s = !1,
  pendingIds: c,
}) {
  let { t: l } = w(`games`),
    u = yt(),
    f = (e) => {
      let i = e.isRequired || r.has(e.uniqueId);
      return (0, X.jsxs)(
        `div`,
        {
          className: mc.componentRow,
          "data-testid": a.selectiveDownload.component(e.uniqueId),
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
                (0, X.jsx)(oe, {
                  className: mc.spinner,
                  width: 14,
                  height: 14,
                  "data-testid": a.selectiveDownload.spinner(e.uniqueId),
                  "aria-label": l(`selectiveInstall.modifyingAria`, { title: e.title }),
                }),
            }),
            (0, X.jsx)(ne, {
              size: `sm`,
              checked: i || t.has(e.uniqueId),
              disabled: i || s,
              onChange: () => n(e.uniqueId),
              "aria-label": l(
                i ? `selectiveInstall.requiredAria` : `selectiveInstall.componentAria`,
                { title: e.title },
              ),
              "data-forced": !e.isRequired && r.has(e.uniqueId),
              "data-testid": a.selectiveDownload.checkbox(e.uniqueId),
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
  return (0, X.jsx)(`div`, { className: mc.componentList, children: o ? e.map(f) : Ui(e).map(p) });
}
function bc(e) {
  return e == null ? null : j(e) && e.code === `NOT_FOUND` ? `notFound` : `failed`;
}
function xc(e) {
  let t = be({
    mutationKey: [`manageDialog`, `openInstallLocation`],
    mutationFn: () => F(`open_install_location`, { appId: e }),
    meta: { errorReported: !0 },
    onError: (e) => {
      i(`warn`, `Library.Manage.InstallFolderOpenFailed`, `Failed to open install location`, {
        ...O(e),
        context: { error: e },
      });
    },
  });
  return { open: () => t.mutate(), opening: t.isPending, result: bc(t.error), reset: t.reset };
}
export {
  Pi as $,
  Vt as $t,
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
  un as Jt,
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
  Ut as Qt,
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
  Wt as Xt,
  oa as Y,
  cn as Yt,
  Ei as Z,
  q as Zt,
  ws as _,
  zr as _t,
  _c as a,
  Kt as an,
  hi as at,
  Jo as b,
  Mr as bt,
  pc as c,
  $t as cn,
  bi as ct,
  As as d,
  Yt as dn,
  fi as dt,
  nn as en,
  zi as et,
  Ds as f,
  Gt as fn,
  Kr as ft,
  ds as g,
  Br as gt,
  Cs as h,
  Hr as ht,
  gc as i,
  Xt as in,
  gi as it,
  qa as j,
  rr as jt,
  Eo as k,
  or as kt,
  Ws as l,
  Zt as ln,
  pi as lt,
  Es as m,
  Gr as mt,
  xc as n,
  Qt as nn,
  Hi as nt,
  hc as o,
  Ht as on,
  mi as ot,
  ls as p,
  Yr as pt,
  ua as q,
  J as qt,
  yc as r,
  Jt as rn,
  xi as rt,
  mc as s,
  tn as sn,
  yi as st,
  bc as t,
  en as tn,
  Ri as tt,
  Vs as u,
  qt as un,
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
