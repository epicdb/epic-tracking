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
      "assets/dist-js-Bi_dVJDy.js",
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
      "assets/useNonCabinedAccess.js",
      "assets/useLibrary.js",
      "assets/Trans.js",
      "assets/contentGutter.js",
      "assets/useGameLaunch.js",
      "assets/useByteFormatters.js",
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
  u as ee,
} from "./eds.js";
import { Kt as te, Lt as ne, _t as re, g as ie, vt as w } from "./icons.js";
import { I as T, t as E } from "./EdsViewModeSelect.js";
import {
  A as D,
  At as ae,
  B as oe,
  C as se,
  D as O,
  F as k,
  G as ce,
  H as le,
  K as ue,
  L as de,
  N as fe,
  Nt as A,
  O as pe,
  P as me,
  Pt as j,
  Q as he,
  T as ge,
  Z as M,
  _ as _e,
  b as ve,
  d as ye,
  g as be,
  k as xe,
  lt as Se,
  w as Ce,
} from "./notificationStore.js";
import { O as we, T as Te, i as N, j as Ee, k as P, n as F } from "./ipc.js";
import {
  B as I,
  I as L,
  J as R,
  M as De,
  P as Oe,
  R as ke,
  V as Ae,
  dt as z,
  ht as je,
  j as Me,
  l as Ne,
  mt as Pe,
  nt as Fe,
  p as Ie,
  pt as Le,
  q as Re,
  rt as B,
  u as ze,
  ut as Be,
  w as Ve,
  z as He,
} from "./useLaunchArgsPreview.js";
import { a as Ue, o as V, r as H, t as We } from "./productStateStore.js";
import { n as U } from "./bindings.js";
import { r as Ge } from "./unwrapResult.js";
import { n as Ke } from "./useEngines.js";
import { S as qe, f as Je, g as Ye, o as W, t as Xe, w as Ze, y as Qe } from "./useBridge.js";
import {
  a as $e,
  c as et,
  n as tt,
  o as nt,
  r as rt,
  s as it,
  t as at,
  x as G,
} from "./downloadStore.js";
import { t as ot } from "./useFeatureFlag.js";
import { r as st } from "./uiStore.js";
import { a as ct, c as lt, i as ut, n as dt, o as ft, s as pt } from "./useGameLaunch.js";
import { t as mt } from "./useLibrary.js";
import { t as ht } from "./useByteFormatters.js";
import { a as gt, i as _t, t as vt } from "./engineInstallRoot.js";
import { i as yt, n as bt } from "./useEnginePlugins.js";
var K = e(t(), 1);
async function xt(e) {
  await e.unminimize(),
    await e.show(),
    await new Promise((e) => setTimeout(e, 0)),
    await e.setFocus();
}
async function q(e) {
  if (!N()) return !1;
  let { label: t, route: r, title: a, defaultSize: o, minSize: s } = e,
    { WebviewWindow: c } = await n(
      async () => {
        let { WebviewWindow: e } = await import(`./webviewWindow.js`);
        return { WebviewWindow: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
    ),
    l = await c.getByLabel(t);
  if (l) return await xt(l), !0;
  try {
    await F(`open_shell_window`, { label: t, route: r, title: a, size: o, minSize: s });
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
async function St(e) {
  if (!N()) return !1;
  let { WebviewWindow: t } = await n(
      async () => {
        let { WebviewWindow: e } = await import(`./webviewWindow.js`);
        return { WebviewWindow: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
    ),
    r = await t.getByLabel(e);
  return r ? (await xt(r), !0) : !1;
}
var Ct = `downloads-window`,
  wt = 960,
  Tt = 720,
  Et = 760,
  Dt = 480,
  Ot = `/downloads-window?surface=downloads`,
  kt = `downloads-window-open-settings`,
  At = `downloads-window-open-downloads`,
  jt = `downloads-window-open-library`,
  Mt = `downloads-window-open-develop`,
  Nt = `downloads-window-request-completed`,
  Pt = `downloads-window-completed-snapshot`,
  Ft = `downloads-window-recent-change`,
  It =
    typeof window < `u` &&
    new URLSearchParams(window.location.search).get(`surface`) === `downloads`;
function J() {
  return It;
}
async function Lt() {
  return q({
    label: Ct,
    route: Ot,
    title: c.t(`pageTitle`, { ns: `downloads` }),
    defaultSize: { width: wt, height: Tt },
    minSize: { width: Et, height: Dt },
  });
}
async function Rt() {
  return St(Ct);
}
async function zt() {
  if (!N()) return;
  let { WebviewWindow: e } = await n(
      async () => {
        let { WebviewWindow: e } = await import(`./webviewWindow.js`);
        return { WebviewWindow: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
    ),
    t = await e.getByLabel(Ct);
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
async function Bt() {
  if (!N()) {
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
async function Vt() {
  if (!N()) return;
  let { emit: e } = await n(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.p);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await e(kt);
}
async function Ht(e) {
  if (!N()) return null;
  let { listen: t } = await n(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.p);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(kt, () => e());
}
async function Ut() {
  if (!N()) return;
  let { emit: e } = await n(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.p);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await e(At);
}
async function Wt(e) {
  if (!N()) return null;
  let { listen: t } = await n(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.p);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(At, () => e());
}
async function Gt(e) {
  if (!N()) return;
  let { emit: t } = await n(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.p);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await t(jt, { gameKey: e });
}
async function Kt(e) {
  if (!N()) return null;
  let { listen: t } = await n(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.p);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(jt, (t) => {
    let n = t.payload?.gameKey;
    typeof n == `string` && n !== `` && e(n);
  });
}
async function qt(e) {
  if (!N()) return;
  let { emit: t } = await n(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.p);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await t(Mt, { gameKey: e });
}
async function Jt(e) {
  if (!N()) return null;
  let { listen: t } = await n(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.p);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(Mt, (t) => {
    let n = t.payload?.gameKey;
    typeof n == `string` && n !== `` && e(n);
  });
}
async function Yt() {
  if (!N()) return;
  let { emit: e } = await n(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.p);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await e(Nt);
}
async function Xt(e) {
  if (!N()) return null;
  let { listen: t } = await n(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.p);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(Nt, () => e());
}
async function Zt(e) {
  if (!N()) return;
  let { emit: t } = await n(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.p);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await t(Pt, e);
}
async function Qt(e) {
  if (!N()) return null;
  let { listen: t } = await n(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.p);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(Pt, (t) => {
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
var $t = It ? `detached` : `main`;
async function en(e) {
  if (!N()) return;
  let { emit: t } = await n(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.p);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await t(Ft, { ...e, origin: $t });
}
function tn(e) {
  return Array.isArray(e) ? e.filter((e) => typeof e == `string` && e !== ``) : null;
}
async function nn(e) {
  if (!N()) return null;
  let { listen: t } = await n(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.p);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(Ft, (t) => {
    let n = t.payload;
    if (n && n.origin !== $t)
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
          let t = tn(n.keys);
          t && e({ kind: `removed`, keys: t });
          return;
        }
        case `history-cleared`:
          e({ kind: `history-cleared` });
          return;
      }
  });
}
var rn = a(() => ({ currentPlatform: `Windows` }));
function an(e) {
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
async function on() {
  try {
    let { platform: e } = await n(
        async () => {
          let { platform: e } = await import(`./dist-js-Bi_dVJDy.js`).then((e) => e.t);
          return { platform: e };
        },
        __vite__mapDeps([7, 2, 4, 5]),
      ),
      t = await e();
    if (t === `linux`) {
      cn();
      return;
    }
    let r = an(t);
    rn.setState({ currentPlatform: r }), sn(r);
  } catch {}
}
function sn(e) {
  P.getState().hasInitializedPlatformDefault ||
    P.setState({ platformFilters: [e], hasInitializedPlatformDefault: !0 });
}
function cn() {
  P.getState().hasInitializedPlatformDefault ||
    P.setState({ platformFilters: [], hasInitializedPlatformDefault: !0 });
}
var ln = { eaApp: `the EA app`, ubisoftConnect: `Ubisoft Connect` },
  un = 500,
  dn = 0;
function fn() {
  return (0, K.useCallback)(() => {
    let e = performance.now();
    e - dn < un || ((dn = e), F(`prefetch_exchange_code`).catch(() => {}));
  }, []);
}
var pn = new Set([`Update`, `Modify`, `Verify`]);
function mn(e) {
  let t = new Set();
  for (let n of [...e.queued, ...e.awaitingResume]) pn.has(n.kind) && t.add(n.appKey);
  return t;
}
function hn(e, t, n) {
  let r = $e(e, n);
  if (
    (r && r.status !== `uninstalling` && (r.bytesDownloaded > 0 || r.bytesInstalled > 0)) ||
    (r && qe(r) !== null)
  )
    return !0;
  let i = (e) => e.appKey === n && pn.has(e.kind);
  return t.queued.some(i) || t.awaitingResume.some(i);
}
function gn(e, t) {
  let n = [];
  for (let r of e.values()) {
    if (r.status !== `paused`) continue;
    let e = D(r.appId);
    (r.bytesDownloaded > 0 || r.bytesInstalled > 0 || t.has(e)) && n.push(e);
  }
  return n;
}
function _n(e) {
  let t = [];
  for (let n of e.values()) n.status !== `uninstalling` && t.push(D(n.appId));
  return t;
}
var vn = new Set([`updating`, `verifying`, `repairing`]);
function yn(e) {
  return vn.has(e);
}
function bn(e) {
  return e && (yn(e) || e === `queued`) ? e : `installing`;
}
var xn = new Set([...vn, `canResumeInstall`, `repairingPaused`, `installing`, `queued`]);
function Sn(e) {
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
function Cn(e, t, n) {
  let r = new Set((e ?? []).map((e) => D(e.appId))),
    i = new Set(),
    a = new Map();
  for (let [e, n] of t)
    if (yn(n)) a.set(e, n);
    else if (r.has(e)) continue;
    else (n === `canResumeInstall` || n === `repairingPaused`) && i.add(e);
  for (let e of n) !r.has(e) && !a.has(e) && i.add(e);
  return { installedOrResumable: new Set([...r, ...i, ...a.keys()]), resumable: i, busy: a };
}
function wn(e, t, n) {
  if (!e) return t;
  let r = new Set(t.installedOrResumable),
    i = new Map(t.busy);
  for (let t of e.installedOrResumable) {
    let e = n.get(t);
    !r.has(t) && e && (r.add(t), i.set(t, e));
  }
  return { installedOrResumable: r, resumable: t.resumable, busy: i };
}
function Tn(e, t) {
  return new Map(e.map((e) => [e, bn(t.get(e))]));
}
var En = `
`,
  Dn = `	`;
function On(e) {
  let t = [];
  for (let n of new Set([...e.states.keys(), ...e.optimisticOverrides.keys()])) {
    let r = H(e, n);
    r !== `unknown` && xn.has(r) && t.push(n + Dn + r);
  }
  return t.sort().join(En);
}
var kn = new Set([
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
function An(e) {
  let t = [];
  for (let n of new Set([...e.states.keys(), ...e.optimisticOverrides.keys()])) {
    let r = H(e, n);
    r !== `unknown` && kn.has(r) && t.push(n);
  }
  return t.sort().join(En);
}
function jn(e) {
  let t = [];
  for (let n of new Set([...e.states.keys(), ...e.optimisticOverrides.keys()]))
    H(e, n) !== `canInstall` && t.push(n);
  return t.sort().join(En);
}
function Mn(e) {
  let t = new Map();
  if (!e) return t;
  for (let n of e.split(En)) {
    let [e, r] = n.split(Dn);
    e && r && t.set(e, r);
  }
  return t;
}
function Nn(e) {
  return e ? e.split(En) : [];
}
function Pn() {
  let { data: e } = W(),
    t = V(On),
    n = G((e) => gn(e.activeDownloads, mn(e.queueTopology)).join(En)),
    r = G((e) => _n(e.activeDownloads).join(En)),
    i = (0, K.useRef)(void 0);
  return (0, K.useMemo)(() => {
    if (!e) return;
    let a = Mn(t),
      o = wn(i.current, Cn(e, a, Nn(n)), Tn(Nn(r), a));
    return (i.current = o), o;
  }, [e, t, n, r]);
}
function Fn(e, { isVerify: t = !1 } = {}) {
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
function In(e, t) {
  return `downloads:${Fn(e, t)}`;
}
function Ln(e) {
  return Le(e.namespaceId);
}
function Rn(e) {
  let t = e.split(`:`);
  if (t.length !== 3) return null;
  let [n, r, i] = t;
  return !n || !r || !i ? null : { namespaceId: n, itemId: r, appName: i };
}
function zn(e) {
  let t = Rn(e);
  return !t || !Le(t.namespaceId) ? null : t;
}
async function Bn(e) {
  let [{ developPathForAppId: t }, r] = await Promise.all([
    n(
      () => import(`./developPdpPath.js`),
      __vite__mapDeps([
        8, 9, 2, 10, 11, 4, 5, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28,
        29, 30, 31, 32, 33, 34, 35, 7, 36, 37, 38, 39, 1, 3, 6, 40, 41, 42, 43, 44, 45, 46,
      ]),
    ),
    e.namespaceId === `ue` ? Vn() : void 0,
  ]);
  return t(e, r);
}
async function Vn() {
  let { engineKeys: e, listEngineVersions: t } = await n(
    async () => {
      let { engineKeys: e, listEngineVersions: t } = await import(`./useEngines.js`).then(
        (e) => e.c,
      );
      return { engineKeys: e, listEngineVersions: t };
    },
    __vite__mapDeps([28, 2, 4, 5, 17, 18, 22, 13, 12, 14, 23, 24, 25]),
  );
  try {
    return await je.ensureQueryData({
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
var Hn = `open`,
  Un = `game`,
  Wn = `acquired`,
  Gn = [`pin`, `downloads`, `toast`, `deeplink`];
function Kn(e) {
  return Gn.find((t) => t === e) ?? `deeplink`;
}
function qn(e) {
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
function Jn(e) {
  return e.itemId
    ? e.appName
      ? `${e.namespaceId}:${e.itemId}:${e.appName}`
      : `${e.namespaceId}:${e.itemId}`
    : e.namespaceId;
}
function Yn(e) {
  let t = qn(e.get(`open`) ?? e.get(`game`)),
    n = e.get(Wn) === `1`;
  return !t && !n ? null : { target: t, acquisition: n, trigger: Kn(e.get(`src`)) };
}
var Xn = [Hn, Un, Wn, `src`];
function Zn(e, t = {}) {
  let n = new URLSearchParams({ [Hn]: Jn(e) });
  return (
    t.acquisition && n.set(Wn, `1`),
    t.trigger && t.trigger !== `deeplink` && n.set(`src`, t.trigger),
    `/library?${n.toString()}`
  );
}
function Qn(e, t = {}) {
  let n = qn(e);
  return n ? Zn(n, t) : `/library`;
}
async function $n() {
  if (N())
    try {
      await U.toastFocusLauncher();
    } catch (e) {
      i(`debug`, `Toast.MainWindowFocusFailed`, `Failed to focus main window`, {
        ...j(e),
        context: { error: e },
      });
    }
}
async function er() {
  if (N()) {
    try {
      if (await U.socialFocusUndockedPanel()) return;
    } catch (e) {
      i(`debug`, `Toast.SocialPanelFocusFailed`, `social_focus_undocked_panel failed`, {
        ...j(e),
        context: { error: e },
      });
    }
    await $n();
  }
}
async function tr(e) {
  if (e.socialActionQuery) {
    try {
      await F(`social_notification_actioned`, { query: e.socialActionQuery });
    } catch (e) {
      i(`debug`, `Toast.SocialActionReportFailed`, `social_notification_actioned failed`, {
        ...j(e),
        context: { error: e },
      });
    }
    await er();
  } else await $n();
  if (e.targetRoute) {
    let { router: t } = await n(
        async () => {
          let { router: e } = await import(`./main.js`).then((e) => e.t);
          return { router: e };
        },
        __vite__mapDeps([
          9, 2, 10, 11, 4, 5, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28,
          29, 30, 31, 32, 33, 34, 35, 7, 36, 37, 38, 39, 1, 3, 6, 40, 41, 42, 43, 44, 45, 46,
        ]),
      ),
      { pathname: r, search: i } = t.state.location;
    `${r}${i}` !== e.targetRoute && (await t.navigate(e.targetRoute));
  }
}
function nr(e, t, n) {
  let r = t?.find((t) => D(t.appId) === e);
  if (!r) return null;
  let i = n[r.appId.itemId]?.mainGameItem?.id;
  if (!i) return null;
  let a = t?.find((e) => n[e.appId.itemId]?.id === i);
  return a ? D(a.appId) : null;
}
function rr(e, t, n) {
  let r = t?.find((t) => D(t.appId) === e);
  return r && xe(n[r.appId.itemId]) ? e : (nr(e, t, n) ?? e);
}
var ir = (e, t) => (n) => {
  i(k(n) ? `warn` : `error`, e, `failed to ${t} download history`, {
    ...j(n),
    context: { error: A(n) },
  });
};
function ar(e, t) {
  let n = new Set(t.map((e) => e.key));
  return [...t, ...e.filter((e) => !n.has(e.key))];
}
var or = { history: [], accountId: null },
  sr = a()(
    Ee(
      (e, t) => ({
        ...or,
        archive: (n) => {
          n.length !== 0 &&
            (e((e) => ({ history: ar(e.history, n) })),
            Ge(U.archiveDownloadHistory(t().accountId, n)).catch(
              ir(`Download.HistoryArchiveFailed`, `archive`),
            ));
        },
        clearHistory: () => {
          e({ history: [] }),
            Ge(U.clearDownloadHistory(t().accountId)).catch(
              ir(`Download.HistoryClearFailed`, `clear`),
            );
        },
        setAccountId: (t) => e({ accountId: t }),
        setHistory: (t) => e({ history: t }),
        mirrorArchived: (t) => {
          t.length !== 0 && e((e) => ({ history: ar(e.history, t) }));
        },
      }),
      { name: `download-history-store` },
    ),
  );
function cr(e) {
  return {
    key: e.key,
    completedAt: e.completedAt,
    titleCache: e.titleCache ?? void 0,
    imageUrlCache: e.imageUrlCache ?? null,
    source: e.source ?? void 0,
    listingUid: e.listingUid ?? void 0,
  };
}
var lr = 0;
async function ur(e) {
  let t = ++lr;
  sr.setState({ history: [], accountId: e });
  try {
    let n = await U.getDownloadHistory(e);
    if (t !== lr) return;
    sr.setState({ history: n.status === `ok` ? n.data.map(cr) : [], accountId: e });
  } catch {
    if (t !== lr) return;
    i(`debug`, `Download.HistoryLoadFailed`, `Failed to load download history`);
  }
}
function dr() {
  let e = fe((e) => e.accountId);
  (0, K.useEffect)(() => {
    ur(e);
  }, [e]);
}
function fr(e) {
  en(e).catch((t) => {
    i(`warn`, `Download.Window.ListEditBroadcastFailed`, `list edit broadcast failed`, {
      context: { kind: e.kind, error: A(t) },
    });
  });
}
function pr(e) {
  switch (e.kind) {
    case `archived`:
      sr.getState().mirrorArchived(e.entries),
        G.getState().removeCompletedKeys(e.entries.map((e) => e.key));
      return;
    case `removed`:
      G.getState().removeCompletedKeys(e.keys);
      return;
    case `history-cleared`:
      sr.getState().setHistory([]);
      return;
  }
}
function mr() {
  (0, K.useEffect)(() => {
    let e = !1,
      t = null;
    return (
      nn(pr)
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
function hr(e) {
  return e.startsWith(`ue:`);
}
var gr = {
  componentListUnavailable: `COMPONENT_LIST_UNAVAILABLE`,
  importedSelectionUnavailable: `IMPORTED_SELECTION_UNAVAILABLE`,
  driveCorrupt: `INSTALL_DRIVE_CORRUPT`,
  filesStayDamaged: `FILES_STAY_DAMAGED`,
  folderNotWritable: `INSTALL_FOLDER_NOT_WRITABLE`,
};
function _r(e) {
  return de({ code: e, message: `` }, c.getFixedT(null, `errors`));
}
function vr(e) {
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
    default:
      return `generic`;
  }
}
function yr(e, { title: t, isEngine: n, refusedBy: r }) {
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
    case `driveCorrupt`:
    case `filesStayDamaged`:
    case `folderNotWritable`:
      return _r(gr[e]);
    case `componentListUnavailable`:
      return r ? c.t(`games:failure.componentListUnavailableAddon`, { addon: r }) : _r(gr[e]);
    case `importedSelectionUnavailable`:
      return r ? c.t(`games:failure.importedSelectionUnavailableAddon`, { addon: r }) : _r(gr[e]);
    case `generic`:
      return c.t(`games:failure.generic`);
  }
}
function br(e, t) {
  let { title: n } = t;
  switch (e) {
    case `filesInUse`:
    case `driveNotResponding`:
      return {
        message: c.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: yr(e, t) }),
        offersRetry: !0,
      };
    case `location`:
      return {
        message: c.t(`games:toasts.downloadFailedLocationUnavailable`, { title: n }),
        offersRetry: !1,
      };
    case `diskFull`:
      return { message: c.t(`games:toasts.downloadFailedDiskFull`, { title: n }), offersRetry: !1 };
    case `driveCorrupt`:
    case `filesStayDamaged`:
    case `folderNotWritable`:
      return {
        message: c.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: yr(e, t) }),
        offersRetry: !1,
        ...(e === `folderNotWritable` && { offersFolderDialog: !0 }),
      };
    case `componentListUnavailable`:
    case `importedSelectionUnavailable`:
      return {
        message: c.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: yr(e, t) }),
        offersRetry: e === `componentListUnavailable`,
      };
    case `generic`:
      return { message: c.t(`games:toasts.downloadFailed`, { title: n }), offersRetry: !1 };
  }
}
function xr(e, t, n) {
  let r = n
    ? `games:toasts.downloadFailedDataDriveFull`
    : `games:toasts.downloadFailedDataDriveFullAlone`;
  return c.t(r, { title: e, drive: t });
}
function Sr(e) {
  return le(), G((t) => (e && e in t.failed ? vr(t.failed[e].reason) : null));
}
function Cr(e) {
  let t = G((t) => (e && e in t.failed ? t.failed[e].refusedBy : null));
  return z((e) => _e(t, e.catalog));
}
var wr = `unknown`,
  Tr = `Windows|Win64|Win32|Mac|MacOS|Linux|Android|IOS`,
  Er = RegExp(`-(?:${Tr})$`, `i`),
  Dr = RegExp(`^(?:${Tr})$`, `i`),
  Or = /^\+\+[^+]+\+/;
function kr(e) {
  if (!e) return null;
  let t = e.trim();
  if (!t || t.toLowerCase() === wr) return null;
  let n = t.replace(Or, ``).replace(Er, ``);
  return !n || Dr.test(n) ? t : n;
}
var Ar = /^[0-9a-f]{32}$/i,
  jr = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
  Mr = /^\+\+([^+]+)\+/;
function Nr(e) {
  return e ? Ar.test(e) || jr.test(e) : !1;
}
function Pr(e) {
  return !!e?.title && !Nr(e.title);
}
function Fr(e, t) {
  if (!Nr(e.appName)) return null;
  let { libraryItems: n, catalog: r, installedGames: i, liveVersion: a } = t,
    o = D(e),
    s = r[e.itemId],
    c = s?.mainGameItem?.id,
    l = c ? r[c] : void 0,
    u = i?.find((e) => D(e.appId) === o),
    d = a || u?.pendingVersion || u?.version || null,
    f = kr(d);
  if (Pr(s)) return { product: s.title, version: f, imageUrl: Ce(s) ?? Ce(l), ownTitle: !0 };
  let p = Pr(l)
      ? []
      : [
          ...new Set(
            n
              ?.filter((t) => t.appId.namespaceId === e.namespaceId && D(t.appId) !== o)
              .map((e) => r[e.appId.itemId])
              .filter((e) => Pr(e) && !e.mainGameItem),
          ),
        ],
    m = Pr(l) ? l : p.length === 1 ? p[0] : void 0,
    h = d?.match(Mr)?.[1] ?? null;
  return { product: m?.title ?? h, version: f, imageUrl: Ce(m), ownTitle: !1 };
}
function Ir(e, t) {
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
function Lr(e, t) {
  let { version: n, ownTitle: r } = e;
  return r && n ? t(`artifact.buildVersion`, { version: n }) : null;
}
function Rr(e, t, n) {
  let r = t.libraryItems?.find((t) => D(t.appId) === e)?.appId ?? Rn(e);
  if (!r) return null;
  let i = t.catalog[r.itemId]?.title;
  if (i && !Nr(i)) return i;
  let a = Pe(r.namespaceId);
  if (a) return a;
  let o = Fr(r, t);
  return o ? Ir(o, n) : r.appName;
}
var zr = a((e) => ({
    byApp: {},
    set: (t, n) => e((e) => (e.byApp[t] === n ? e : { byApp: { ...e.byApp, [t]: n } })),
  })),
  Br = new Set();
function Vr(e, t) {
  let n = Ce(t ?? void 0);
  if (!n) return;
  let r = D(e);
  Br.has(r) ||
    zr.getState().byApp[r] ||
    (Br.add(r),
    F(`prefetch_hero`, { hero: { url: n, md5: null } })
      .then((e) => {
        e?.localUrl && zr.getState().set(r, e);
      })
      .catch(() => {})
      .finally(() => {
        Br.delete(r);
      }));
}
function Hr(e, t) {
  let n = Ce(t ?? void 0);
  if (!n) return;
  let r = D(e);
  Br.has(r) ||
    zr.getState().byApp[r] ||
    (Br.add(r),
    F(`get_hero`, { hero: { url: n, md5: null } })
      .then((e) => {
        e?.localUrl && zr.getState().set(r, e);
      })
      .catch(() => {})
      .finally(() => {
        Br.delete(r);
      }));
}
function Ur(e) {
  return e?.clientPresent && e.gameInstalled ? `play` : `install`;
}
function Wr(e) {
  return e === `play` ? `launch` : `install`;
}
function Gr(e) {
  return e === `play`
    ? `partner:toasts.acquisitionStartedForPlay`
    : `partner:toasts.acquisitionStarted`;
}
function Kr() {
  let e = ye((e) => e.addToast),
    t = (0, K.useCallback)((e) => {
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
    n = (0, K.useCallback)(
      (t, n) => {
        let r = D(t.appId),
          a = L(r);
        if ((Re.getState().endAwaiting(r), a)) {
          let r = ln[a.provider],
            i = z.getState().catalog[t.appId.itemId];
          e(c.t(`partner:toasts.waitEnded`, { client: r, title: n }), `info`, 6e3, {
            gameName: n,
            imageUrl: ge(i) ?? void 0,
          });
        }
        F(`end_partner_install_wait`, { appId: t.appId })
          .then((e) => {
            e && Re.getState().upsertTitle(r, e);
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
    requestPartnerAction: (0, K.useCallback)(
      (n, r, i) => {
        let a = D(n.appId),
          o = L(a);
        if (!o) return !1;
        let s = ln[o.provider],
          l = z.getState().catalog[n.appId.itemId],
          u = ge(l) ?? void 0;
        if (!o.platformSupported || o.stateUndeterminable) return !0;
        if (o.accountLinkRequired) return qr(o.provider, { addToast: e, client: s }), !0;
        if (o.redemptionRequired)
          return (
            Zr({ addToast: e, appId: n.appId, appIdKey: a, client: s, title: r, imageUrl: u }), !0
          );
        if (!Re.getState().beginRequest(a)) return !0;
        let d = {
          addToast: e,
          client: s,
          title: r,
          imageUrl: u,
          appId: n.appId,
          appIdKey: a,
          intent: i,
          onAcquire: () => {
            F(`begin_partner_client_acquisition`, { appId: n.appId, action: Wr(i) }).catch((e) => {
              ii(e, { ...d, phase: `acquisition` });
            });
          },
        };
        return (
          (async () => {
            try {
              if (!o.clientPresent) {
                try {
                  await F(`begin_partner_client_acquisition`, { appId: n.appId, action: Wr(i) });
                } catch (e) {
                  ii(e, { ...d, phase: `acquisition` });
                  return;
                }
                e(c.t(Gr(i), { client: s, title: r }), `info`, 12e3, {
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
                    await F(`launch_game`, { appId: n.appId, extraLaunchOptionId: null }))
                  : (e(c.t(`partner:toasts.installStarted`, { client: s, title: r }), `info`, 6e3, {
                      gameName: r,
                      imageUrl: u,
                    }),
                    await F(`install_game`, { appId: n.appId, installPath: null }));
            } catch (e) {
              ii(e, { ...d, phase: `handoff` });
            } finally {
              Re.getState().endRequest(a);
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
async function qr(e, t) {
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
function Jr(e, t) {
  (!t.accountLinkRequired || t.accountLinkUndetermined) &&
    Re.getState().upsertTitle(e, { ...t, accountLinkRequired: !0, accountLinkUndetermined: !1 });
}
async function Yr(e) {
  let { addToast: t, appIdKey: n, title: r, imageUrl: i } = e,
    a = L(n);
  (a ||= (await Xe(), L(n))), a && Jr(n, a);
  let o = a?.provider ?? null;
  t(
    o
      ? c.t(`partner:toasts.accountNotLinked`, { client: ln[o] })
      : c.t(`partner:toasts.accountNotLinkedUnknownClient`),
    `error`,
    15e3,
    {
      gameName: r,
      imageUrl: i,
      actionLabel: c.t(`partner:actions.linkAccount`),
      actionHandler: () => {
        Xr(L(n)?.provider ?? o, t);
      },
    },
  );
}
async function Xr(e, t) {
  e
    ? await qr(e, { addToast: t, client: ln[e] })
    : t(c.t(`partner:toasts.accountLinkUnresolved`), `error`, 1e4);
}
async function Zr(e) {
  let { addToast: t, appId: n, appIdKey: r, client: a, title: o, imageUrl: s } = e;
  if (!Re.getState().beginRequest(r)) return;
  let l = { gameName: o, imageUrl: s };
  try {
    let e = await U.redeemPartnerCodes(n);
    e.status === `error`
      ? ti(e.error, { addToast: t, client: a, title: o, toastOptions: l })
      : Qr(e.data, { addToast: t, client: a, title: o, toastOptions: l });
  } catch (e) {
    i(`warn`, `Library.Partner.RedemptionFailed`, `redeem_partner_codes threw`, {
      ...j(e),
      context: { error: A(e) },
    }),
      t(c.t(`partner:toasts.redeemFailedGeneric`, { client: a }), `error`, 1e4, l);
  } finally {
    await Xe(), Re.getState().endRequest(r);
  }
}
function Qr(e, { addToast: t, client: n, toastOptions: r }) {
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
      let i = ei(e.failedItems);
      t(c.t(`partner:toasts.redeemPartial`, { client: n, items: i }), `error`, 12e3, r);
      return;
    }
    default:
      e.outcome, t(c.t(`partner:toasts.redeemFailedGeneric`, { client: n }), `error`, 1e4, r);
  }
}
function $r(e) {
  let t = e.appId.split(`:`)[1];
  return (
    (t ? z.getState().catalog[t]?.title : void 0) ||
    e.title ||
    c.t(`partner:toasts.redeemUnnamedItem`)
  );
}
function ei(e) {
  let t = [...new Set(e.map($r))];
  return new Intl.ListFormat(c.language, { type: `conjunction` }).format(t);
}
function ti(e, { addToast: t, client: n, title: r, toastOptions: a }) {
  let o = k(e) ? e.code : null;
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
function ni(e, t) {
  (!t.redemptionRequired || t.accountLinkRequired || t.accountLinkUndetermined) &&
    Re.getState().upsertTitle(e, {
      ...t,
      redemptionRequired: !0,
      accountLinkRequired: !1,
      accountLinkUndetermined: !1,
    });
}
async function ri(e) {
  let { addToast: t, appId: n, appIdKey: r, title: i, imageUrl: a } = e,
    o = L(r);
  (o ||= (await Xe(), L(r))), o && ni(r, o);
  let s = (e) => ln[e?.provider ?? `ubisoftConnect`];
  t(c.t(`partner:toasts.redemptionRequired`, { client: s(o) }), `error`, 15e3, {
    gameName: i,
    imageUrl: a,
    actionLabel: c.t(`partner:actions.redeem`),
    actionHandler: () => {
      Zr({ addToast: t, appId: n, appIdKey: r, client: s(L(r) ?? o), title: i, imageUrl: a });
    },
  });
}
function ii(e, t) {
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
    f = k(e) ? e.code : null,
    p = { gameName: i, imageUrl: a };
  switch (f) {
    case `PARTNER_CLIENT_MISSING`:
      n(c.t(Gr(u), { client: r, title: i }), `info`, 12e3, {
        ...p,
        actionLabel: c.t(`partner:actions.getClient`, { client: r }),
        actionHandler: o,
      });
      return;
    case `PARTNER_ACCOUNT_NOT_LINKED`:
      Yr({ addToast: n, appIdKey: l, title: i, imageUrl: a });
      return;
    case `PARTNER_REDEMPTION_REQUIRED`:
      ri({ addToast: n, appId: s, appIdKey: l, title: i, imageUrl: a });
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
var ai = new Map(),
  oi = 3e5;
function si(e) {
  let t = D(e),
    { setUpdating: n, clearUpdating: r } = be.getState();
  n(t);
  let i = ai.get(t);
  i && clearTimeout(i),
    ai.set(
      t,
      setTimeout(() => {
        r(t), ai.delete(t);
      }, oi),
    );
}
function ci(e) {
  be.getState().clearUpdating(e);
  let t = ai.get(e);
  t && clearTimeout(t), ai.delete(e);
}
function li() {
  let e = ye((e) => e.addToast),
    t = be((e) => e.updatingGames),
    n = (0, K.useCallback)(
      async (t, r) => {
        let i = D(t),
          { setUpdating: a, clearUpdating: s } = be.getState();
        if (be.getState().updatingGames.has(i)) return;
        a(i), V.getState().setOptimistic(i, `updating`);
        let l = ai.get(i);
        l && clearTimeout(l),
          ai.set(
            i,
            setTimeout(() => {
              s(i), ai.delete(i);
            }, oi),
          );
        try {
          let e = await F(`update_game`, { appId: t });
          o(`User.GameUpdateStarted`, { ...ve(t), operation_id: e ?? null }), e ?? ci(i);
        } catch (a) {
          s(i), V.getState().clearOptimistic(i);
          let o = ai.get(i);
          if (
            (o && clearTimeout(o),
            ai.delete(i),
            pt(a, { appId: t, action: `update`, continue: () => n(t, r) }))
          )
            return;
          let l = k(a)
              ? de(a, c.getFixedT(null, `errors`))
              : a instanceof Error
                ? a.message
                : c.t(`games:toasts.unknownError`),
            u = ge(z.getState().catalog[t.itemId]) ?? void 0;
          e(c.t(`games:toasts.updateFailed`, { title: r, message: l }), `error`, 1e4, {
            gameName: r,
            imageUrl: u,
            userInitiated: !0,
          });
        }
      },
      [e],
    );
  return { updateGame: n, isUpdating: (0, K.useCallback)((e) => t.has(D(e)), [t]) };
}
var ui = a((e) => ({ appId: null, open: (t) => e({ appId: t }), close: () => e({ appId: null }) })),
  di = `fortnite-linux-unavailable`,
  fi = `https://www.epicgames.com/help/fortnite-battle-royale-c-34254770/gameplay-c-33726977/can-i-play-fortnite-on-linux-a22610900`,
  pi = `https://www.easy.ac/support/articles#linux-setup`,
  mi = `fn`;
function hi(e, t, n) {
  return t === `Linux` && n && e.namespaceId === mi;
}
function gi() {
  let e = le(),
    t = ot(di, !0);
  return (0, K.useCallback)((n) => hi(n, e, t), [e, t]);
}
function _i() {
  let e = le(),
    t = ot(di, !0),
    n = ft((e) => e.readiness);
  return (0, K.useCallback)(
    (r, { onContinue: a, final: o = !1 } = {}) => {
      if (hi(r, e, t))
        return (
          i(
            `debug`,
            `Compat.FortniteLinuxInstallIntercepted`,
            `Install of a Fortnite-family item on Linux intercepted; showing the not-available notice`,
            { app_id: D(r) },
          ),
          ui.getState().open(r),
          !0
        );
      if (e === `Linux` && !t && r.namespaceId === mi) {
        if (n === null || n.length === 0) return !1;
        let e = ft.getState();
        if (!a) {
          let t = D(r);
          if (o ? e.takeContinued(t) : e.peekContinued(t)) return !1;
        }
        return (
          i(
            `debug`,
            `Compat.FortniteEacInstallIntercepted`,
            `Install of a Fortnite-family item on Linux intercepted; showing the EAC readiness warning`,
            { app_id: D(r), count: n.length },
          ),
          e.open({ appId: r, action: `install`, failed: n, onContinue: a }),
          !0
        );
      }
      return !1;
    },
    [e, t, n],
  );
}
function vi(e, t) {
  return e && !Le(t.namespaceId);
}
async function yi(e, t) {
  try {
    await F(`create_desktop_shortcut`, { appId: e, title: t });
  } catch (t) {
    i(`warn`, `Install.ShortcutCreateFailed`, `create_desktop_shortcut failed`, {
      ...j(t),
      app_id: D(e),
      context: { error: A(t) },
    });
  }
}
function bi(e) {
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
var xi = (e) => e,
  Si = (e) => e;
function Ci(e, t, n) {
  let r = new Set(t),
    i = n?.baseDownloadSize ?? 0,
    a = n?.baseInstallSize ?? 0;
  for (let t of e)
    r.has(t.uniqueId) &&
      (t.downloadSize != null && (i += t.downloadSize),
      t.installSize != null && (a += t.installSize));
  return { downloadSize: i, installSize: a };
}
function wi(e) {
  return e.requires ?? [];
}
function Ti(e, t) {
  return e.filter((e) => wi(e).includes(t));
}
function Ei(e, t, n) {
  let r = [...n];
  for (; r.length > 0; ) {
    let n = r.pop();
    if (t.has(n)) continue;
    let i = e.get(n);
    i && (t.add(n), r.push(...wi(i)));
  }
}
function Di(e, t) {
  let n = new Map(e.map((e) => [e.uniqueId, e])),
    r = new Set();
  return Ei(n, r, t), r;
}
function Oi(e, t = !1) {
  let n = e.filter((e) => e.isRequired || (!t && e.isDefaultSelected)).map((e) => e.uniqueId);
  return Array.from(Di(e, n), xi);
}
function ki(e, t) {
  let n = new Set(e),
    r = [];
  for (let e of t)
    if (n.has(e.uniqueId))
      for (let t of e.tags) {
        let e = Si(t);
        r.includes(e) || r.push(e);
      }
  return r;
}
var Ai = ``;
function ji(e, t) {
  if (!t || t.length === 0) return null;
  let n = new Set(t.filter((e) => e !== Ai)),
    r = Mi(e),
    i = new Set();
  for (let t of e) {
    let e = t.tags.filter((e) => e !== Ai && !r.has(e)),
      a = e.length > 0 ? e : t.tags;
    (t.isRequired || a.some((e) => n.has(e))) && i.add(t.uniqueId);
  }
  return i;
}
function Mi(e) {
  let t = new Map();
  for (let n of e) for (let e of new Set(n.tags)) e !== Ai && t.set(e, (t.get(e) ?? 0) + 1);
  return new Set([...t].filter(([, e]) => e > 1).map(([e]) => e));
}
function Ni(e, t) {
  return Di(e, t ?? e.filter((e) => e.isRequired).map((e) => e.uniqueId));
}
function Pi(e, t, n) {
  let r = new Set(t),
    i = new Map(e.map((e) => [e.uniqueId, e]));
  if (r.has(n)) {
    let t = [n];
    for (; t.length > 0; ) {
      let n = t.pop();
      if (r.delete(n)) for (let i of Ti(e, n)) r.has(i.uniqueId) && t.push(i.uniqueId);
    }
    return r;
  }
  return Ei(i, r, [n]), r;
}
function Fi(e) {
  return Le(e.namespaceId) ? `requiredOnly` : `game`;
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
  return e.tags.map(Si);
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
  return e.logic?.isGroup === !0 && e.tags.every((e) => e === Ai);
}
function Wi(e, t, n, r) {
  return n?.hasRules && !r ? Ri(n) : ki(Array.from(e), t);
}
function Gi(e, t) {
  return e !== null && t > 0 && e < t;
}
async function Ki(e) {
  try {
    let t = await F(`get_disk_free_space`, { path: e });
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
    let { installSize: e } = Ci(n, r, i);
    return e > 0 ? e : null;
  }
  try {
    let e = await a.fetchQuery({
      queryKey: ze.game(t, null),
      queryFn: () =>
        F(`get_manifest_info`, { appId: t, selectedTags: null, purpose: `quick_install` }),
      staleTime: Ne,
    });
    return e.installSize > 0 ? e.installSize : null;
  } catch {
    return null;
  }
}
var Ji = new Set([`queued`, `updating`]);
function Yi(e) {
  return !e || xe(e) ? !1 : (e.categories ?? []).some((e) => e.path === `applications`);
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
  let t = G.getState();
  return !Zi(V.getState().states.get(D(e))) || it(t, e)
    ? null
    : at(t.queueTopology, Xi(e, z.getState().catalog));
}
function $i(e, t, n, r) {
  if (Zi(t)) return rt(n, Xi(e, r));
}
var ea = { byApp: (e) => [`gameSettings`, e] };
function ta(e) {
  return he({
    queryKey: ea.byApp(e ? D(e) : ``),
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
      : ae,
    staleTime: 3e5,
  });
}
function na(e) {
  return Le(e.appId.namespaceId);
}
async function ra(e, t, n) {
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
  await n.invalidateQueries({ queryKey: ea.byApp(D(e)) });
}
var ia = Symbol(`malformed reply`);
function aa(e, t, n) {
  let r = n === ia;
  i(`warn`, `Install.SelectionResolveFailed`, e, {
    ...(r ? {} : j(n)),
    app_id: t,
    context: { error: r ? `malformed reply` : A(n) },
  });
}
var oa = `resolve_sd_selection failed for quick install`;
async function sa(e, t) {
  let n;
  try {
    n = await t.fetchQuery({
      queryKey: Ie.game(e.appId),
      queryFn: () => F(`get_selective_download_info`, { appId: e.appId, purpose: `quick_install` }),
      staleTime: Ne,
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
  let a = await ca(e);
  if (a)
    return {
      components: r,
      selectedIds: Array.from(Di(r, a.selected)),
      selectedTags: Ri(a),
      hasSelectiveDownload: i,
      sdInfo: n,
      resolvedSizes: Bi(a),
      groupErrors: [...a.groupErrors],
    };
  let o = Oi(r, Le(e.appId.namespaceId));
  return {
    components: r,
    selectedIds: o,
    selectedTags: ki(o, r),
    hasSelectiveDownload: i,
    sdInfo: n,
    resolvedSizes: null,
    groupErrors: Hi(r, o),
  };
}
async function ca(e) {
  try {
    let t = await U.resolveSdSelection(e.appId, null, Fi(e.appId));
    if (t.status === `ok` && Li(t.data)) return t.data;
    aa(oa, D(e.appId), t.status === `error` ? t.error : ia);
  } catch (t) {
    aa(oa, D(e.appId), t);
  }
  return null;
}
function la(e, t, n, r) {
  if (t?.mainGameItem?.id !== n) return !1;
  if (!pe(t)) return !0;
  let i = r.get(D(e.appId));
  return i !== void 0 && i !== `canInstall`;
}
function ua(e, t, n) {
  let r = new Map();
  for (let i of e) {
    let e = t[i.appId.itemId],
      a = e?.mainGameItem?.id;
    if (!a || !la(i, e, a, n)) continue;
    let o = r.get(a);
    o ? o.push(i) : r.set(a, [i]);
  }
  return r;
}
function da(e, t, n, r) {
  let i = n[e.appId.itemId]?.id;
  return i ? t.filter((e) => la(e, n[e.appId.itemId], i, r)) : [];
}
function fa(e, t, n) {
  let r = n[e.appId.itemId]?.mainGameItem?.id;
  return r ? (t.find((e) => n[e.appId.itemId]?.id === r) ?? null) : null;
}
function pa(e, t) {
  let n = new Map();
  if (!e || !t) return n;
  for (let r of e) {
    let e = D(r.appId),
      i = t.get(e);
    i != null && i > 0 && n.set(e, i);
  }
  return n;
}
function ma(e, t, n, r, i) {
  if (!xe(n[e.appId.itemId])) return !1;
  let a = fa(e, t, n);
  if (!a) return !1;
  let o = D(a.appId);
  return !r.has(o) && i(o) === `canInstall`;
}
function ha(e) {
  return (
    e.getQueryData(Ve) !== void 0 && e.getQueryData(B.installed) !== void 0 && V.getState().hydrated
  );
}
function ga(e, t) {
  let n = t.getQueryData(Ve)?.library.items,
    r = t.getQueryData(B.installed);
  if (!n || !r || !V.getState().hydrated) return !1;
  let i = new Set(r.map((e) => D(e.appId)));
  return ma(e, n, z.getState().catalog, i, We);
}
async function _a(e, t) {
  let n = await U.getDlcManifestSizes(e, t);
  if (n.status === `error`) return null;
  let r = n.data,
    i = 0;
  for (let e of t) {
    let t = D(e),
      n = r.find((e) => D(e.appId) === t);
    if (n?.status !== `AVAILABLE` || n.installSize === null) return null;
    i += n.installSize;
  }
  return i;
}
var va = new Map(),
  ya = 3e4;
function ba(e) {
  let t = va.get(e);
  t && (t.replaced = !0);
  let n = { startedAt: performance.now(), replaced: !1 };
  return (
    va.set(e, n),
    {
      isCurrent: () => !n.replaced,
      release: () => {
        va.get(e) === n && va.delete(e);
      },
    }
  );
}
function xa(e) {
  let t = va.get(e);
  if (t) {
    let n = Math.round(performance.now() - t.startedAt);
    if (n < ya)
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
  return ba(e);
}
function Sa(e) {
  return ba(e);
}
function Ca(e, t, n) {
  if (n) return n;
  let r = it(G.getState(), t) ?? Qi(t);
  return r || i(`debug`, e, `No operation holds the app; nothing to act on`, { app_id: D(t) }), r;
}
function wa() {
  let e = Se(),
    t = ye((e) => e.addToast),
    n = G((e) => e.removeActiveDownload),
    r = G((e) => e.removeFromCompleted),
    a = _i(),
    s = (0, K.useCallback)(
      async (e, l, u, d) => {
        let f = z.getState().catalog[e.appId.itemId],
          p = se(e, f),
          m = ge(f) ?? void 0;
        Vr(e.appId, f);
        let h = D(e.appId);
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
        V.getState().setOptimistic(h, `queued`), r(e.appId), fr({ kind: `removed`, keys: [h] });
        try {
          let t = await bi({
            appId: e.appId,
            installPath: l || null,
            selectedTags: u,
            secondaryActions: d?.secondaryActions,
            operationId: d?.operationId,
            surface: d?.surface,
          });
          return (
            o(`User.GameInstallStarted`, {
              ...ve(e.appId),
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
            k(r) && r.code === `FORTNITE_LINUX_UNAVAILABLE`)
          )
            return !1;
          if (k(r) && r.code === `PARTNER_ACCOUNT_NOT_LINKED`)
            return Yr({ addToast: t, appIdKey: h, title: p, imageUrl: m }), !1;
          if (k(r) && r.code === `PARTNER_REDEMPTION_REQUIRED`)
            return ri({ addToast: t, appId: e.appId, appIdKey: h, title: p, imageUrl: m }), !1;
          if (k(r) && r.code === `PARTNER_INSTALLER_ELEVATION_DECLINED`)
            return (
              t(c.t(`partner:toasts.elevationDeclinedUnknownClient`), `info`, 1e4, {
                gameName: p,
                imageUrl: m,
                userInitiated: !0,
              }),
              !1
            );
          if (k(r) && r.code === `ALREADY_INSTALLING`)
            return (
              t(c.t(`games:toasts.alreadyInstalling`, { title: p }), `error`, 1e4, {
                gameName: p,
                imageUrl: m,
                targetRoute: `/downloads`,
                userInitiated: !0,
              }),
              !1
            );
          if (k(r) && r.code === `INSTALL_LOCATION_OCCUPIED`)
            return (
              t(c.t(`games:toasts.installLocationOccupied`, { title: p }), `error`, 1e4, {
                gameName: p,
                imageUrl: m,
                userInitiated: !0,
              }),
              !1
            );
          if (k(r) && r.code === `INSTALL_LOCATION_UNAVAILABLE`)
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
          let i = k(r) ? r.message : String(r),
            a;
          a =
            k(r) && r.code === `INSTALL_FOLDER_NOT_WRITABLE`
              ? c.t(`games:toasts.installLocationNotWritable`, { title: p })
              : /install location is unavailable/i.test(i)
                ? c.t(`games:toasts.installLocationUnavailable`, { title: p })
                : c.t(`games:toasts.installFailed`, {
                    title: p,
                    message: r instanceof Error ? r.message : de(r, c.getFixedT(null, `errors`)),
                  });
          let o =
            k(r) &&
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
              ...me(r),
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
        let l = z.getState().catalog[n.appId.itemId],
          u = se(n, l);
        if (xe(l) && (!ha(e) || ga(n, e)))
          return { status: `needsDialog`, reason: `launchableAddon` };
        let d;
        try {
          d = await F(`get_settings`);
        } catch (e) {
          return (
            t(
              c.t(`games:toasts.installFailed`, {
                title: u,
                message: de(e, c.getFixedT(null, `errors`)),
              }),
              `error`,
              1e4,
              { userInitiated: !0 },
            ),
            { status: `failed` }
          );
        }
        let f = vt(
          n.appId,
          d,
          Le(n.appId.namespaceId) ? await Ke(e) : [],
          ce.getState().installDirDefaults,
        );
        if (Le(n.appId.namespaceId)) {
          let e = await F(`check_install_location_writable`, { path: f }).catch(
            (e) => (
              i(
                `warn`,
                `Install.LocationCheckFailed`,
                `writability check failed; installing anyway`,
                { ...j(e), app_id: D(n.appId), context: { error: e } },
              ),
              null
            ),
          );
          if (e === `notWritable` || e === `unavailable`)
            return { status: `needsDialog`, reason: `locationNotWritable` };
        }
        let p = await sa(n, e);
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
          g = h.length > 0 ? await _a(n.appId, h) : 0;
        if (g === null) return { status: `needsDialog`, reason: `sizeUnavailable` };
        if (Gi(await Ki(f), m + g)) return { status: `needsDialog`, reason: `insufficientSpace` };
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
        na(n) && (await ra(n.appId, { autoUpdate: !1 }, e));
        let _ =
          st.getState().desktopShortcutOnInstall &&
          vi(ce.getState().supportsDesktopShortcut, n.appId);
        if (!o.isCurrent()) return { status: `alreadyRunning` };
        let v = s(n, f, p.selectedTags, {
          createShortcut: _,
          hasSelectiveDownload: p.hasSelectiveDownload,
          secondaryActions: h,
          surface: r?.surface,
        });
        o.release();
        let y = await v;
        return y && _ && (await yi(n.appId, u)), y ? { status: `started` } : { status: `failed` };
      },
      [e, s, t, a],
    ),
    u = (0, K.useCallback)(
      async (e, t) => {
        let n = xa(D(e.appId));
        if (!n) return { status: `alreadyRunning` };
        try {
          let r = await l(e, t, n);
          return n.isCurrent()
            ? r
            : (i(
                `debug`,
                `Install.RequestTakenOver`,
                `A one-click install stood down for a later install request`,
                { app_id: D(e.appId) },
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
        let r = Ca(`Download.PauseFailed`, t, n);
        if (!r) return;
        let a = D(t);
        V.getState().setOptimistic(a, `paused`), o(`User.DownloadPauseRequested`, ve(t));
        try {
          await F(`pause_download`, { operationId: r });
        } catch (t) {
          V.getState().clearOptimistic(a),
            i(`debug`, `Download.PauseFailed`, `Pause failed`, { ...j(t), context: { error: t } }),
            setTimeout(() => {
              e.invalidateQueries({ queryKey: B.installed });
            }, 2e3);
        }
      },
      [e],
    ),
    f = (0, K.useCallback)(
      async (n, r) => {
        let a = Ca(`Download.ResumeFailed`, n, r);
        if (!a) return;
        let s = D(n),
          l = V.getState().states.get(s),
          u = l === `updating` || l === `update` || be.getState().updatingGames.has(s);
        V.getState().setOptimistic(s, u ? `updating` : `installing`),
          o(`User.DownloadResumeRequested`, ve(n));
        try {
          await F(`resume_download`, { operationId: a });
        } catch (r) {
          if (
            (V.getState().clearOptimistic(s),
            i(`debug`, `Download.ResumeFailed`, `Resume failed`, {
              ...j(r),
              context: { error: r },
            }),
            k(r) && r.code !== `FORTNITE_LINUX_UNAVAILABLE`)
          ) {
            let e = z.getState().catalog[n.itemId],
              i = de(r, c.getFixedT(null, `errors`)),
              a = e?.title ?? ``;
            t(
              u
                ? c.t(`games:toasts.updateFailed`, { title: a, message: i })
                : c.t(`games:toasts.installFailed`, { title: a, message: i }),
              `error`,
              1e4,
              { imageUrl: ge(e) ?? void 0, userInitiated: !0 },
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
        let r = D(e),
          i = G.getState().failed[r];
        o(`User.InstallResumeRequested`, {
          ...ve(e),
          cause: i ? vr(i.reason) : null,
          surface: n ?? null,
        }),
          V.getState().states.get(r) !== `canLaunch` && V.getState().setOptimistic(r, `installing`);
        try {
          await F(`resume_incomplete_install`, { appId: e });
        } catch (i) {
          if (
            (V.getState().clearOptimistic(r),
            (k(i) && i.code === `FORTNITE_LINUX_UNAVAILABLE`) ||
              pt(i, { appId: e, action: `resume`, continue: () => p(e, n) }))
          )
            return;
          let a = z.getState().catalog[e.itemId],
            o = k(i) ? i.message : String(i),
            s;
          (s = /install location is unavailable/i.test(o)
            ? c.t(`games:toasts.installLocationUnavailable`, { title: a?.title ?? `` })
            : c.t(`games:toasts.installFailed`, {
                title: a?.title ?? ``,
                message: i instanceof Error ? i.message : de(i, c.getFixedT(null, `errors`)),
              })),
            t(s, `error`, 1e4, { imageUrl: ge(a) ?? void 0, userInitiated: !0 });
        }
      },
      [t],
    ),
    m = (0, K.useCallback)(
      async (e, t, r) => {
        let a = t ? null : Qi(e);
        if (a) {
          try {
            await F(`cancel_download`, { operationId: a, surface: r ?? null });
          } catch (e) {
            i(`debug`, `Download.CancelFailed`, `Cancel of the add-on's operation failed`, {
              ...j(e),
              context: { error: e, operation: a },
            });
          }
          return;
        }
        let o = D(e),
          s = V.getState().states.get(o),
          c = s === `queued` || s === void 0;
        V.getState().setOptimistic(o, c ? `canInstall` : `canResumeInstall`);
        let l = G.getState().activeDownloads,
          u = t ? l.get(t) : $e(l, o);
        n(e, { ended: u !== void 0, operationId: t }), ci(o);
        try {
          let n = r ?? null;
          t
            ? await F(`cancel_download`, { operationId: t, surface: n })
            : await F(`cancel_app_downloads`, { appId: e, surface: n });
        } catch (e) {
          V.getState().clearOptimistic(o),
            u && G.getState().updateProgress(u),
            i(`debug`, `Download.CancelFailed`, `Cancel failed`, {
              ...j(e),
              context: { error: e },
            });
        }
      },
      [n],
    ),
    h = (0, K.useCallback)(async (e, t) => {
      o(`User.DownloadQueueReorderRequested`, { kind: `prioritize`, ...ve(e) });
      let n = Ca(`Download.PrioritizeFailed`, e, t);
      if (n)
        try {
          await F(`prioritize_download`, { operationId: n });
        } catch (e) {
          i(`debug`, `Download.PrioritizeFailed`, `Prioritize failed`, {
            ...j(e),
            context: { error: e },
          });
        }
    }, []),
    g = (0, K.useCallback)(
      async (n, r) => {
        let a = D(n);
        V.getState().setOptimistic(a, `canInstall`);
        try {
          await F(`uninstall_game`, { appId: n }),
            e.invalidateQueries({ queryKey: B.installed }),
            e.invalidateQueries({ queryKey: Ve }),
            e.invalidateQueries({ queryKey: B.recentlyPlayed });
        } catch (e) {
          if (
            (V.getState().clearOptimistic(a),
            i(`debug`, `Install.UninstallFailed`, `Uninstall failed`, {
              ...j(e),
              context: { error: e },
            }),
            pt(e, { appId: n, action: `uninstall`, continue: () => g(n, r) }))
          )
            return;
          let o =
              k(e) && e.code === `FILES_IN_USE`
                ? c.t(`games:toasts.uninstallFilesInUse`, { title: r })
                : c.t(`games:toasts.uninstallFailed`, {
                    title: r,
                    message: de(e, c.getFixedT(null, `errors`)),
                  }),
            s = ge(z.getState().catalog[n.itemId]) ?? void 0;
          t(o, `error`, 1e4, {
            gameName: r,
            imageUrl: s,
            actionLabel: c.t(`common:actions.retry`),
            actionHandler: () => void g(n, r),
            userInitiated: !0,
          });
        }
      },
      [e, t],
    );
  return {
    startInstall: s,
    quickInstall: u,
    pauseDownload: d,
    resumeDownload: f,
    resumeIncompleteInstall: p,
    cancelDownload: m,
    prioritizeDownload: h,
    uninstallGame: g,
    getManifestInfo: (0, K.useCallback)(
      async (e, t, n) => F(`get_manifest_info`, { appId: e, selectedTags: t, purpose: n }),
      [],
    ),
  };
}
function Ta(e, t, n = D(t)) {
  if (e) return Ea(e, n);
}
function Ea(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t) ? e[t] : void 0;
}
var Da = /[\uFE00-\uFE0F\u20E3\u{E0100}-\u{E01EF}]/gu;
function Oa(e) {
  return e
    .replace(/[\uFF00-\uFFEF]+/g, (e) => e.normalize(`NFKC`))
    .normalize(`NFD`)
    .replace(Da, ``)
    .replace(/(\p{Script=Latin})\p{M}+/gu, `$1`)
    .replace(/(^|[^\p{L}\p{N}\p{M}])\p{M}+/gu, `$1`)
    .normalize(`NFC`)
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ``);
}
var ka = /[\s\u0085]+/u,
  Aa = /[\p{L}\p{N}]/u,
  ja = 2e4,
  Ma = new Map();
function Na(e) {
  let t = Ma.get(e);
  if (t === void 0) {
    if (Ma.size >= ja) {
      let e = Ma.keys().next().value;
      e !== void 0 && Ma.delete(e);
    }
    (t = { words: e.split(ka).map(Oa).filter(Boolean).join(` `), literal: e.toLowerCase() }),
      Ma.set(e, t);
  }
  return t;
}
var Pa = { words: [], symbols: [] };
function Fa(e) {
  return e.words.length === 0 && e.symbols.length === 0;
}
var Ia = ``,
  La = Pa;
function Ra(e) {
  if (e === Ia) return La;
  Ia = e;
  let t = e.trim().toLowerCase();
  if (!t) return (La = Pa), La;
  let n = [],
    r = [];
  for (let e of t.split(ka)) {
    if (!e) continue;
    let t = Aa.test(e) ? Oa(e) : ``;
    t ? n.push(t) : r.push(e);
  }
  return (La = { words: n, symbols: r }), La;
}
function za(e, t) {
  return t.words.every((t) => e.words.includes(t)) && t.symbols.every((t) => e.literal.includes(t));
}
var Ba = new Intl.Collator(void 0, { sensitivity: `base` });
function Va(e, t) {
  return e.filter((e) => {
    let n = t[e.appId.itemId];
    return !!n?.title && !pe(n);
  });
}
function Ha(e, t) {
  return e.filter((e) => e.recordType === `SUBSCRIPTION` || !O(t[e.appId.itemId]));
}
function Ua(e) {
  let t = e.trim().toLowerCase();
  return t === `win32` ? `windows` : t;
}
function Wa(e, t, n) {
  if (t.length === 0) return !0;
  let r = new Set(t.map(Ua));
  if (n) {
    for (let e of n) r.delete(Ua(e));
    if (r.size === 0) return !1;
  }
  let i = e?.releaseInfo;
  return i ? i.some((e) => e.platform?.some((e) => r.has(Ua(e)))) : !1;
}
function Ga(e, t) {
  return { item: e, titleKey: Na(t?.title || e.title || ``), serializedAppId: D(e.appId) };
}
var Ka = new Set(),
  qa = [];
function Ja() {
  let e = Oe(Me),
    t = V((e) => e.hydrated),
    n = V(jn),
    r = Re(Ae);
  return (0, K.useMemo)(() => {
    if (!t || !e) return Ka;
    let i = new Set([...Nn(n), ...I(r)]),
      a = De(e).filter((e) => !i.has(e));
    return a.length > 0 ? new Set(a) : Ka;
  }, [t, e, n, r]);
}
function Ya() {
  let e = Pn()?.installedOrResumable,
    t = V(An),
    n = Re(He);
  return (0, K.useMemo)(
    () => (!t && !n ? (e ?? Ka) : new Set([...(e ?? []), ...Nn(t), ...ke(n)])),
    [e, t, n],
  );
}
function Xa(e, t) {
  if (t.length === 0) return !0;
  let n = e.tags;
  return !n || n.length === 0 ? !1 : n.some((e) => t.includes(e.id));
}
function Za(e, t) {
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
      !Le(e.item.appId.namespaceId)
        ? f
        : void 0;
    if (!Wa(n[e.item.appId.itemId], a, t)) return !1;
  }
  return !(
    (!Fa(r) && !za(e.titleKey, r)) ||
    (i && !o.has(e.serializedAppId)) ||
    !Xa(e.item, s) ||
    !Xa(e.item, c)
  );
}
function Qa(e, t) {
  let n = P((e) => e.keywordFilter),
    r = t?.keywordOverride ?? n,
    i = P((e) => e.installedOnly),
    a = P((e) => e.platformFilters),
    o = P((e) => e.genreFilters),
    s = P((e) => e.featureFilters),
    c = P((e) => e.hiddenItems),
    l = P(we),
    u = P((e) => e.hasInitializedPlatformDefault),
    d = P((e) => e.sortOrder),
    f = P((e) => t?.holdForColdCatalog === !0 && e.coldCatalogHold === `holding`),
    p = rn((e) => e.currentPlatform),
    { data: m } = Ye(),
    { data: h = [] } = Je(),
    g = ut(h),
    _ = ut(Fe()),
    v = z((e) => e.catalog),
    y = (0, K.useDeferredValue)(r),
    b = Ya(),
    x = Ja(),
    S = oe(),
    C = b.size,
    ee = (0, K.useMemo)(() => new Set(c), [c]),
    te = (0, K.useMemo)(
      () => (m ? new Map(m.map((e) => [e.artifactId, e.totalTime])) : new Map()),
      [m],
    ),
    ne = (0, K.useMemo)(() => {
      if (!e) return [];
      let n = Va(e, v);
      return t?.skipDlcFilter ? n : Ha(n, v);
    }, [e, v, t?.skipDlcFilter]),
    re = (0, K.useMemo)(() => (ne.length ? ne.map((e) => Ga(e, v[e.appId.itemId])) : []), [ne, v]),
    ie = (0, K.useMemo)(() => {
      if (ee.size === 0) return 0;
      let e = 0;
      for (let t of re) ee.has(t.serializedAppId) && e++;
      return e;
    }, [re, ee]),
    w = (0, K.useMemo)(
      () => ({
        catalog: v,
        keyword: Ra(y),
        installedOnly: i,
        platformFilters: a,
        installedSet: b,
        genreFilters: o,
        featureFilters: s,
        hiddenSet: ee,
        showHiddenItems: l,
        incompatibleOnHost: x,
        hostBuildPlatforms: S,
      }),
      [v, y, i, a, b, o, s, ee, l, x, S],
    ),
    T = (0, K.useMemo)(
      () => no(Te[d], { catalog: v, recentlyPlayed: g, lastPlayed: _, playtimeMap: te }),
      [d, v, g, _, te],
    ),
    E = (0, K.useMemo)(() => {
      let e = re.filter((e) => Za(e, w));
      return T ? e.sort(T) : e;
    }, [re, w, T]),
    D = t?.pendingSource ?? e,
    ae = (0, K.useMemo)(() => {
      if (!f || !D) return qa;
      let e = { ...w, platformFilters: [] },
        t = [];
      for (let n of D) {
        if (v[n.appId.itemId]) continue;
        let r = Ga(n);
        Za(r, e) && t.push(r);
      }
      return t;
    }, [f, D, v, w]),
    se = (0, K.useMemo)(() => (f && T ? oo(E, ae, T) : E), [f, T, E, ae]),
    O = (0, K.useMemo)(() => se.map((e) => e.item), [se]),
    k = E.length - se.length,
    ce = ae.length;
  co(f, se.length, k, ce);
  let le = ne.length,
    ue = E.length,
    de = !u || a.length === 0 || (a.length === 1 && a[0] === p),
    fe = !l && ie > 0,
    A = y.trim().length > 0 || i || !de || o.length > 0 || s.length > 0,
    pe = fe && !A;
  return {
    filteredItems: O,
    totalCount: le,
    filteredCount: ue,
    heldCount: k,
    pendingCount: ce,
    isFiltered: A || fe,
    hasActiveFilters:
      y.trim().length > 0 || i || a.length > 0 || o.length > 0 || s.length > 0 || fe,
    installedSet: b,
    installedCount: C,
    hiddenCount: ie,
    hiddenIsOnlyExclusion: pe,
    deferredKeyword: y,
  };
}
var $a = { genre: new Map(), feature: new Map() };
function eo(e, t, n = []) {
  let r = new Map(),
    i = new Set();
  for (let a of e)
    if (Za(a, t) && !(n.length > 0 && Xa(a.item, n))) {
      i.clear();
      for (let e of a.item.tags ?? [])
        i.has(e.id) || (i.add(e.id), r.set(e.id, (r.get(e.id) ?? 0) + 1));
    }
  return r;
}
function to(e, t) {
  let n = z((e) => e.catalog),
    r = P((e) => e.installedOnly),
    i = P((e) => e.platformFilters),
    a = P((e) => e.genreFilters),
    o = P((e) => e.featureFilters),
    s = P((e) => e.hiddenItems),
    c = P((e) => e.showHiddenItems),
    l = Ya(),
    u = Ja(),
    d = oe(),
    f = (0, K.useMemo)(() => new Set(s), [s]),
    p = (0, K.useMemo)(
      () =>
        t ? e.filter((e) => (e.tags?.length ?? 0) > 0).map((e) => Ga(e, n[e.appId.itemId])) : qa,
      [t, e, n],
    );
  return (0, K.useMemo)(() => {
    if (p.length === 0) return $a;
    let e = {
      catalog: n,
      keyword: Pa,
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
      genre: eo(p, { ...e, genreFilters: [] }, a),
      feature: eo(p, { ...e, featureFilters: [] }, o),
    };
  }, [p, n, r, i, l, a, o, f, c, u, d]);
}
function no(e, t) {
  if (!e) return null;
  let { catalog: n } = t,
    r = (e, t) =>
      Ba.compare(se(e.item, n?.[e.item.appId.itemId]), se(t.item, n?.[t.item.appId.itemId]));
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
        n = ro(t.lastPlayed);
      return (t, i) => {
        let a = e.get(t.serializedAppId),
          o = e.get(i.serializedAppId);
        if (a !== void 0 || o !== void 0) return (a ?? 1 / 0) - (o ?? 1 / 0);
        let s = Ta(n, t.item.appId, t.serializedAppId) ?? -1 / 0,
          c = Ta(n, i.item.appId, i.serializedAppId) ?? -1 / 0;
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
function ro(e) {
  let t = Object.create(null);
  if (!e) return t;
  for (let [n, r] of Object.entries(e)) {
    let e = Date.parse(r);
    Number.isNaN(e) || (t[n] = e);
  }
  return t;
}
function io(e, t) {
  let n = e.map((e) => ({ item: e, serializedAppId: D(e.appId) }));
  return t && n.sort(t), n.map((e) => e.item);
}
function ao(e, t) {
  return io(e, no(Te.recentlyPlayed, t));
}
function oo(e, t, n) {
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
var so = 3e3;
function co(e, t, n, r) {
  let a = (0, K.useRef)(n);
  a.current = n;
  let o = n + r > 0;
  (0, K.useEffect)(() => {
    if (!e || !o) return;
    let n = setTimeout(() => {
      i(`debug`, `Library.ViewVerdictChanged`, `cold-catalog hold released: prefix stalled`, {
        count: t,
        context: { heldCount: a.current, pendingCount: r, stallMs: so },
      }),
        P.getState().releaseColdCatalogHold();
    }, so);
    return () => clearTimeout(n);
  }, [e, o, t, r]);
}
var lo = { root: [`installActivity`], all: (e) => [...lo.root, e ?? ``] };
async function uo(e) {
  let t = await U.getInstallActivity(e);
  return t.status === `error`
    ? (i(`warn`, `Library.InstallActivityReadFailed`, `read failed; feed will be empty`, {
        ...j(t.error),
        context: { err: A(t.error) },
      }),
      [])
    : t.data;
}
var fo = 3e5,
  po = 36e5;
function mo(e) {
  let t = fe((e) => e.accountId);
  return he({
    queryKey: lo.all(t),
    queryFn: () => uo(t),
    enabled: t != null,
    staleTime: fo,
    gcTime: po,
    select: (t) => t.filter((t) => t.key === e),
  });
}
var ho = a((e, t) => ({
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
  go = {
    arm: (e) => ho.getState().arm(e),
    consume: (e) => ho.getState().consume(e),
    clear: (e) => ho.getState().clear(e),
  },
  _o = new Set([`copying`, `finishing`]),
  vo = a()((e) => ({
    progress: {},
    apply: (t) =>
      e((e) => {
        let n = D(t.appId),
          { [n]: r, ...i } = e.progress;
        return { progress: _o.has(t.status) ? { ...i, [n]: t } : i };
      }),
  }));
function yo(e) {
  return vo((t) => t.progress[e] ?? null);
}
function bo(e) {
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
var xo = new Set();
function So(e, t) {
  let n = t ? `suppressed` : `shown`;
  i(`info`, `Download.FailureShown`, `failure toast ${n}: ${e}`, {
    cause: e,
    surface: `toast`,
    result: n,
    context: { gate: t },
  });
}
function Co(e) {
  xo.add(D(e));
}
function wo(e) {
  xo.delete(D(e));
}
function To(e, t = `library`) {
  let n = t === `library`;
  n && Co(e),
    F(`verify_game_files`, { appId: e }).catch((r) => {
      n && wo(e),
        i(
          `warn`,
          n ? `Library.VerifyStartFailed` : `Engines.VerifyStartFailed`,
          `verify_game_files failed`,
          { ...j(r), app_id: D(e), context: { error: A(r) } },
        ),
        pt(r, { appId: e, action: `repair`, continue: () => To(e, t) });
    });
}
var Eo = new Set();
function Do(e) {
  Eo.add(D(e));
}
function Oo(e) {
  Eo.delete(D(e));
}
var ko = { Verify: `repair`, Update: `update`, Modify: `modify` };
function Ao(e) {
  return xo.has(e) ? (xo.delete(e), !0) : !1;
}
function jo(e, t) {
  let n = z.getState().catalog,
    r = rr(e, t, n);
  return Ha(Va(t ?? [], n), n).some((e) => D(e.appId) === r) ? Qn(r, { trigger: `toast` }) : null;
}
function Mo() {
  let e = ye((e) => e.addToast),
    t = Se(),
    { data: a } = mt(),
    o = (0, K.useRef)(a);
  o.current = a;
  let { launchGame: s } = dt(),
    l = (0, K.useRef)(s);
  l.current = s;
  let { launchGame: u } = dt(`library`, { unattended: !0 }),
    d = (0, K.useRef)(u);
  d.current = u;
  let { resumeIncompleteInstall: f } = wa(),
    p = (0, K.useRef)(f);
  p.current = f;
  let { updateGame: m } = li(),
    h = (0, K.useRef)(m);
  h.current = m;
  let g = (0, K.useRef)((e) => o.current?.find((t) => D(t.appId) === e)),
    _ = (0, K.useRef)(new Set()),
    v = (0, K.useRef)({ count: 0, lastTitle: ``, timer: null }),
    y = (0, K.useRef)(new Map()),
    b = (0, K.useRef)(
      (e) =>
        Rr(
          e,
          {
            libraryItems: o.current,
            catalog: z.getState().catalog,
            installedGames: t.getQueryData(B.installed),
          },
          c.getFixedT(null, `downloads`),
        ) ?? c.t(`games:toasts.untitledGame`),
    ),
    x = (0, K.useRef)((e) => {
      let t = o.current?.find((t) => D(t.appId) === e);
      if (!t) return;
      let n = z.getState().catalog[t.appId.itemId];
      return ge(n) ?? void 0;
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
              i = D(n),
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
                o = D(n),
                s = b.current(o),
                c = ct({ prereqName: r, prereqDeclined: i, prereqExitCode: a }, s);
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
              if ((vo.getState().apply(r), !r.mainGame)) return;
              let i = D(r.appId),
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
                : r.status === `failed` && e(c.t(bo(r.failure), { title: a }), `error`, 1e4, o);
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
                  o = a ? D(a) : null,
                  s = o ? y.current.get(o) : void 0;
                if (o && s) {
                  y.current.delete(o),
                    e(xr(s.title, n, r > 0), `error`, 1e4, {
                      gameName: s.title,
                      imageUrl: s.imageUrl,
                      actionLabel: c.t(`downloads:actions.viewDownloads`),
                      actionHandler: () => tr({ targetRoute: `/downloads` }),
                      targetRoute: `/downloads`,
                      quietTimeCategory: `FORCE_SEND`,
                      onNotShown: (e) => So(`dataDriveFull`, e),
                    }) && So(`dataDriveFull`, null);
                  return;
                }
                if (r === 0) return;
                let l = i ? `downloads:toasts.dataDriveFull` : `downloads:toasts.driveFull`;
                e(c.t(l, { drive: n }), `warning`, 1e4, {
                  actionLabel: c.t(`downloads:actions.viewDownloads`),
                  actionHandler: () => tr({ targetRoute: `/downloads` }),
                  targetRoute: `/downloads`,
                  quietTimeCategory: `FORCE_SEND`,
                });
              }),
              r(`folder-update-held-event`, (t) => {
                let { appId: n } = t.payload,
                  r = D(n),
                  i = b.current(r);
                e(c.t(`games:toasts.updateHeldFolderNotWritable`, { title: i }), `warning`, 1e4, {
                  gameName: i,
                  imageUrl: x.current(r),
                  actionLabel: c.t(`games:folderPermission.details`),
                  actionHandler: () =>
                    lt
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
      let n = G.subscribe((n, a) => {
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
            ci(a);
            let f = u?.title ?? s(a),
              p = x.current(a);
            if (Ao(a)) {
              e(c.t(`games:toasts.allFilesVerified`), `success`, 5e3, {
                gameName: f,
                imageUrl: p,
                targetRoute: jo(a, o.current) ?? `/library`,
              }),
                t.invalidateQueries({ queryKey: B.installed }),
                go.clear(a);
              continue;
            }
            t.invalidateQueries({ queryKey: B.installed }),
              t.invalidateQueries({ queryKey: Ve }),
              t.invalidateQueries({ queryKey: lo.root });
            let h = `/downloads`,
              v = rr(a, o.current, z.getState().catalog),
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
                  secondaryActionHandler: () => tr({ targetRoute: h }),
                  targetRoute: h,
                  quietTimeCategory: `FORCE_SEND`,
                }),
              S = go.consume(a),
              C = t.getQueryData(R)?.autoLaunchOnDownloadComplete ?? !1,
              ee = n.completedKinds[a] === `Install`,
              te = !m && (S || (C && ee)) ? g.current(a) : void 0;
            if (!te) b();
            else {
              m = !0;
              let { appId: e } = te;
              (async () => {
                if (!r()) b();
                else
                  try {
                    (await F(`get_installed_games`)).some((e) => D(e.appId) === a) &&
                      (b(),
                      (await F(`deeplink_launch_held`, { appId: e }).catch(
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
          let i = D(r.appId),
            o = $e(n.activeDownloads, i);
          if (
            !n.activeDownloads.has(t) &&
            (!o || (nt(o) && !nt(r))) &&
            !u.has(i) &&
            (ci(i), xo.delete(i), go.clear(i), i in n.failed && !Eo.has(i))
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
                r = n.failed[i],
                o = vr(r.reason);
              if (o === `dataDriveFull`) {
                y.current.set(i, { title: t, imageUrl: x.current(i) });
                continue;
              }
              let {
                  message: l,
                  offersRetry: u,
                  offersFolderDialog: d,
                } = br(o, {
                  title: t,
                  isEngine: hr(i),
                  refusedBy: _e(r.refusedBy, z.getState().catalog),
                }),
                f = a.activeDownloads.get(i),
                m = u || d ? f?.appId : void 0,
                g = (e) => {
                  let n = (f?.operationKind && ko[f.operationKind]) || `resume`,
                    r = V.getState().states.get(D(e)) === `canResumeInstall` ? `resume` : n;
                  lt.getState().open({
                    appId: e,
                    action: n,
                    continue: {
                      repair: () => To(e),
                      update: () => h.current(e, t),
                      resume: () => p.current(e, `toast`),
                    }[r],
                  });
                };
              e(l, `error`, 1e4, {
                gameName: t,
                imageUrl: x.current(i),
                ...(m && d
                  ? {
                      actionLabel: c.t(`games:folderPermission.details`),
                      actionHandler: () => g(m),
                    }
                  : m
                    ? {
                        actionLabel: c.t(`common:actions.retry`),
                        actionHandler: () => p.current(m, `toast`),
                      }
                    : {}),
                targetRoute: `/downloads`,
                quietTimeCategory: `FORCE_SEND`,
                onNotShown: (e) => So(o, e),
              }) && So(o, null);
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
var No = { fraction: null, percent: null };
function Po(e, t) {
  let n = t && e.totalDownloadBytes > 0,
    r = n ? e.bytesDownloaded : e.bytesInstalled,
    i = n ? e.totalDownloadBytes : e.totalInstallBytes;
  return i > 0
    ? { fraction: Math.max(0, Math.min(1, r / i)), percent: Ze(r, i) }
    : { fraction: 0, percent: 0 };
}
function Fo(e) {
  let t = e.operation?.actions;
  if (!t || (t.secondary.length === 0 && t.implicit.length === 0)) return [];
  let n = new Map((e.operation?.actionProgress ?? []).map((e) => [D(e.appId), e])),
    r = new Map((e.operation?.actionSizes ?? []).map((e) => [D(e.appId), e.installBytes])),
    i = Qe(e).phase === `transfer`,
    a = (e, t) => {
      let a = D(e),
        o = n.get(a);
      return {
        appId: e,
        key: a,
        role: t,
        installBytes: o ? o.totalInstallBytes : (r.get(a) ?? null),
        ...(o ? Po(o, i) : No),
      };
    };
  return [
    a(t.primary.appId, `primary`),
    ...t.secondary.map((e) => a(e.appId, `secondary`)),
    ...t.implicit.map((e) => a(e.appId, `implicit`)),
  ];
}
function Io(e) {
  return e.operation?.actions?.primary.appId ?? e.appId;
}
var Lo = new Set([
    `preparing`,
    `downloading`,
    `installing`,
    `verifying`,
    `repairing`,
    `finalizing`,
  ]),
  Ro = new Set([`canLaunch`, `update`]),
  zo = new Set([
    `queued`,
    `installing`,
    `updating`,
    `paused`,
    `verifying`,
    `repairing`,
    `repairingPaused`,
  ]);
function Bo(e, t, n, r) {
  if (!e || !t || D(Io(e)) === n || !tt(e).includes(n) || r === `unknown` || zo.has(r)) return null;
  let i = Lo.has(e.status);
  return (!i && e.status !== `paused`) || (!i && Ro.has(r))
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
function Vo(e) {
  let t = Ue(e);
  return (
    G((n) => {
      let r = e ? Ho(n, e) : void 0;
      return Bo(r, r !== void 0 && n.queueTopology.activeKey === et(r), e, t);
    }) ?? t
  );
}
function Ho(e, t) {
  let { activeKey: n } = e.queueTopology,
    r = n ? e.activeDownloads.get(n) : void 0;
  return r && tt(r).includes(t) ? r : $e(e.activeDownloads, t);
}
function Uo(e, t) {
  let { t: n } = T([`games`]),
    r = ht(),
    i = Oe((e) => e.statuses),
    a = (0, K.useMemo)(() => {
      let t = new Map();
      for (let n of e ?? []) t.set(D(n.appId), n);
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
var Wo = `__ue_core`,
  Go = {
    [Wo]: `unrealEngine:components.core`,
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
function Ko(e) {
  return Go[e] ?? null;
}
var qo = new Set([
  Wo,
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
function Jo() {
  let { t: e } = T([`unrealEngine`]);
  return (0, K.useCallback)(
    (t) =>
      qo.has(t.uniqueId)
        ? e(`unrealEngine:moduleDescriptions.${t.uniqueId}`)
        : e(`unrealEngine:module.descriptionMissing`),
    [e],
  );
}
function Yo(e) {
  return e.startsWith(`platform_`) ? `targetPlatform` : `component`;
}
function Xo() {
  let { t: e } = T([`unrealEngine`]);
  return (0, K.useCallback)(
    (t) => {
      let n = Ko(t.uniqueId);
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
  Zo = {
    tabbed: `SnttRAzB`,
    header: `_7B95iQO6`,
    chevron: `CBtVb1lp`,
    chevronOpen: `twR0W6Cu`,
    title: `_2uexjdYX`,
    summary: `wQadMLtX`,
    body: `k-nz3PhQ`,
  },
  X = l();
function Qo({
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
    className: r ? Zo.tabbed : void 0,
    "data-tabbed": r || void 0,
    "data-testid": a,
    children: [
      (0, X.jsxs)(`button`, {
        type: `button`,
        className: Zo.header,
        onClick: () => s((e) => !e),
        "aria-expanded": o,
        "aria-controls": c,
        "data-testid": a ? `${a}-toggle` : void 0,
        children: [
          (0, X.jsx)(ne, {
            width: 16,
            height: 16,
            className: `${Zo.chevron} ${o ? Zo.chevronOpen : ``}`,
          }),
          (0, X.jsx)(d, { variant: `body-md`, as: `span`, className: Zo.title, children: e }),
          t != null &&
            (0, X.jsx)(d, {
              variant: r ? `body-md` : `body-sm`,
              color: `secondary`,
              as: `span`,
              className: Zo.summary,
              children: t,
            }),
        ],
      }),
      o && (0, X.jsx)(`div`, { id: c, className: Zo.body, children: i }),
    ],
  });
}
function $o(e) {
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
function es(e) {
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
function ts(e, t) {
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
  ns = `clamp(640px, 85vh, 960px)`;
function rs() {
  return [st((e) => e.ueModuleViewMode), st((e) => e.setUeModuleViewMode)];
}
function is({ value: e, onChange: t }) {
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
function as() {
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
function os(e, t) {
  if (t.length === 0) return !1;
  let n = new Set(t);
  return e.tags.some((e) => n.has(e));
}
function ss({ uniqueId: e }) {
  let { t } = T([`unrealEngine`]);
  return (0, X.jsx)(`span`, {
    className: Z.eyebrow,
    children: t(
      Yo(e) === `component`
        ? `unrealEngine:module.categoryComponent`
        : `unrealEngine:module.categoryTargetPlatform`,
    ),
  });
}
function cs({ uniqueId: e, description: t, className: n }) {
  let [r, i] = as();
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
function ls({ title: e }) {
  let [t, n] = as();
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
function us({ uniqueId: e, removing: t }) {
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
function ds({ bytes: e }) {
  let t = ht();
  return e == null || e <= 0
    ? null
    : (0, X.jsx)(d, { variant: `paragraph-sm`, color: `secondary`, as: `span`, children: t(e) });
}
function fs({ comp: e, title: t, selected: n, locked: r, forced: i = !1, onToggle: a }) {
  return (0, X.jsx)(x, {
    checked: r || n,
    onChange: a,
    disabled: r,
    "aria-label": t,
    "data-forced": i,
    "data-testid": s.moduleCard.switch(e.uniqueId),
  });
}
function ps({ uniqueId: e, label: t, className: n }) {
  return t
    ? (0, X.jsx)(`p`, { className: n, "data-testid": s.moduleCard.requires(e), children: t })
    : null;
}
function ms(e) {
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
          (0, X.jsx)(ss, { uniqueId: c }),
          (0, X.jsx)(d, { variant: `heading-sm`, as: `h3`, color: `primary`, children: n }),
          (0, X.jsx)(cs, { uniqueId: c, description: r, className: Z.description }),
          (0, X.jsx)(ps, { uniqueId: c, label: i, className: Z.requires }),
          (a || o) && (0, X.jsx)(us, { uniqueId: c, removing: o }),
        ],
      }),
      (0, X.jsxs)(`div`, {
        className: Z.cardFooter,
        children: [(0, X.jsx)(fs, { ...e }), (0, X.jsx)(ds, { bytes: t.installSize })],
      }),
    ],
  });
}
function hs(e) {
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
              (0, X.jsx)(ls, { title: n }),
              a && (0, X.jsx)(us, { uniqueId: o, removing: !0 }),
            ],
          }),
          (0, X.jsx)(cs, { uniqueId: o, description: r, className: Z.rowDescription }),
        ],
      }),
      (0, X.jsxs)(`div`, {
        className: Z.rowControls,
        children: [
          (0, X.jsxs)(`div`, {
            className: Z.rowMeta,
            children: [(0, X.jsx)(ss, { uniqueId: o }), (0, X.jsx)(ds, { bytes: t.installSize })],
          }),
          (0, X.jsx)(fs, { ...e }),
          (0, X.jsx)(ps, { uniqueId: o, label: i, className: Z.rowRequires }),
        ],
      }),
    ],
  });
}
function gs({ value: e, onChange: t, disabled: n = !1 }) {
  let { t: r } = T([`unrealEngine`]);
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
function _s(e, t) {
  let n = e.filter((e) => os(e, t)).length;
  return n > 0 && n < e.length;
}
function vs({ components: e, installedTags: t, query: n, installFilter: r, resolveTitle: i }) {
  let a = r !== void 0 && _s(e, t),
    o = n.trim().toLowerCase();
  return {
    visible: e.filter((e) => {
      if (o && !i(e).toLowerCase().includes(o)) return !1;
      if (!a || r === `all`) return !0;
      let n = os(e, t);
      return r === `installed` ? n : !n;
    }),
    canPartition: a,
  };
}
function ys({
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
    f = Xo(),
    p = Jo(),
    m = (t) => {
      let n = wi(t)
        .map((t) => e.find((e) => e.uniqueId === t))
        .filter((e) => e !== void 0)
        .map(f);
      return n.length === 0 ? null : d(`unrealEngine:module.requires`, { modules: n.join(`, `) });
    },
    h = l !== void 0,
    g = (0, K.useMemo)(
      () =>
        h ? new Set(e.filter((e) => !e.isRequired && os(e, t)).map((e) => e.uniqueId)) : new Set(),
      [e, t, h],
    ),
    { visible: _ } = vs({
      components: e,
      installedTags: t,
      query: a,
      installFilter: o,
      resolveTitle: f,
    }),
    v = u === `list` ? hs : ms;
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
function bs(e) {
  return k(e) && e.code === `DOWNLOAD_NOT_PERMITTED`;
}
function xs(e, { platformIsFinal: t }) {
  return bs(e)
    ? `refused`
    : k(e)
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
  Ss = {
    c5c30696e4e0482f9c0a170873975230: `fab`,
    "1ce536b653df463bb2492f529d832b71": `quixelBridge`,
  };
function Cs() {
  let { t: e } = T([`unrealEngine`]);
  return (0, K.useCallback)(
    (t) => {
      switch (Ss[t]) {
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
function ws(e, t, n, r) {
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
function Ts({ item: e, busy: t, onToggle: n, onRemove: r, onUpdate: i, layout: a }) {
  let { t: o } = T([`unrealEngine`]);
  return (0, X.jsxs)(`div`, {
    className: Q.controls,
    "data-layout": a,
    children: [
      (0, X.jsx)(Es, { item: e, busy: t, onToggle: n, onRemove: r }),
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
function Es({ item: e, busy: t, onToggle: n, onRemove: r }) {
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
function Ds({ item: e }) {
  return e.update === `available`
    ? (0, X.jsx)(`span`, {
        className: Q.updateDot,
        "aria-hidden": `true`,
        "data-testid": s.pluginCard.updateDot(e.appName),
      })
    : null;
}
function Os({ item: e }) {
  let { t } = T([`unrealEngine`]);
  return (0, X.jsx)(`span`, {
    className: Z.eyebrow,
    children:
      e.kind === `marketplace`
        ? t(`unrealEngine:plugin.categoryFab`)
        : t(`unrealEngine:plugin.categoryIncluded`),
  });
}
function ks({ item: e, mode: t, className: n }) {
  let { t: r } = T([`unrealEngine`]),
    i = ws(r, t, e.status, e.update);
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
function As({ item: e }) {
  let t = ht();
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
function js({ item: e, className: t }) {
  let [n, r] = as();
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
function Ms({ item: e, mode: t, busy: n = !1, onToggle: r, onRemove: i, onUpdate: a }) {
  return (0, X.jsxs)(`section`, {
    className: `${Z.card} ${Q.card}`,
    "data-kind": e.kind,
    "data-mode": t,
    "data-testid": s.pluginCard.card(e.appName),
    children: [
      (0, X.jsxs)(`div`, {
        className: Z.cardBody,
        children: [
          (0, X.jsx)(Os, { item: e }),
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
                  (0, X.jsx)(Ds, { item: e }),
                ],
              }),
              (0, X.jsx)(ks, { item: e, mode: t }),
            ],
          }),
          (0, X.jsx)(js, { item: e, className: `${Z.description} ${Q.description}` }),
        ],
      }),
      (0, X.jsxs)(`div`, {
        className: Z.cardFooter,
        children: [
          (0, X.jsx)(Ts, {
            item: e,
            busy: n,
            onToggle: r,
            onRemove: i,
            onUpdate: a,
            layout: `card`,
          }),
          (0, X.jsx)(As, { item: e }),
        ],
      }),
    ],
  });
}
function Ns({ item: e, mode: t, busy: n = !1, onToggle: r, onRemove: i, onUpdate: a }) {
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
              (0, X.jsx)(Ds, { item: e }),
              (0, X.jsx)(ks, { item: e, mode: t, className: Q.rowStatus }),
            ],
          }),
          (0, X.jsx)(js, { item: e, className: Z.rowDescription }),
        ],
      }),
      (0, X.jsxs)(`div`, {
        className: Z.rowControls,
        children: [
          (0, X.jsxs)(`div`, {
            className: Z.rowMeta,
            children: [(0, X.jsx)(Os, { item: e }), (0, X.jsx)(As, { item: e })],
          }),
          (0, X.jsx)(Ts, {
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
function Ps({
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
      (0, X.jsx)(Fs, { mode: e, plugins: t, onGetMore: c }),
      (0, X.jsx)(Is, {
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
function Fs({ mode: e, plugins: t, onGetMore: n }) {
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
function Is({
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
  let p = c === `list` ? Ns : Ms;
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
function Ls({ query: e, onQueryChange: t, viewMode: n, onViewModeChange: r, "data-testid": i }) {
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
      (0, X.jsx)(is, { value: n, onChange: r }),
    ],
  });
}
var Rs = {
  group: `hMXIenNW`,
  head: `_306IHWFi`,
  headContent: `IUDl4vDQ`,
  expand: `Ak1RZLQb`,
  chevron: `_1jWDJ3my`,
  chevronOpen: `_54TseAZd`,
  error: `NaLrnxdV`,
  children: `dB-hnXX-`,
};
function zs({ comp: e, title: t, row: n, error: r, children: i }) {
  let { t: a } = T([`games`]),
    [o, c] = (0, K.useState)(e.logic?.isDefaultExpanded ?? !1),
    l = (0, K.useId)();
  return (0, X.jsxs)(`div`, {
    className: Rs.group,
    "data-testid": s.selectiveDownload.group(e.uniqueId),
    "data-expanded": o,
    children: [
      (0, X.jsxs)(`div`, {
        className: Rs.head,
        children: [
          (0, X.jsx)(`button`, {
            type: `button`,
            className: Rs.expand,
            onClick: () => c((e) => !e),
            "aria-expanded": o,
            "aria-controls": l,
            "aria-label": a(`games:selectiveInstall.groupExpandAria`, { title: t }),
            "data-testid": s.selectiveDownload.groupExpand(e.uniqueId),
            children: (0, X.jsx)(ne, {
              width: 16,
              height: 16,
              className: `${Rs.chevron} ${o ? Rs.chevronOpen : ``}`,
            }),
          }),
          (0, X.jsx)(`div`, {
            className: Rs.headContent,
            children: n ?? (0, X.jsx)(d, { variant: `body-md`, as: `span`, children: t }),
          }),
        ],
      }),
      r &&
        (0, X.jsx)(d, {
          variant: `body-sm`,
          color: `critical`,
          as: `p`,
          className: Rs.error,
          "data-testid": s.selectiveDownload.groupError(e.uniqueId),
          children: r,
        }),
      o && (0, X.jsx)(`div`, { id: l, className: Rs.children, children: i }),
    ],
  });
}
function Bs(e, t, n) {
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
function Vs({ title: e, row: t, countLine: n, linkLabel: r, testId: i, linkTestId: a }) {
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
function Hs({ modules: e, plugins: t }) {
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
      (0, X.jsx)(Vs, {
        title: n(`unrealEngine:install.tabModules`),
        row: e,
        countLine: r(e),
        linkLabel: n(`unrealEngine:install.summarySelectModules`),
        testId: s.installDialog.summaryModules,
        linkTestId: s.installDialog.summaryModulesLink,
      }),
      t &&
        (0, X.jsx)(Vs, {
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
function Us(e, t, n) {
  let { plugins: r, isLoading: i } = yt(e, t),
    a = (0, K.useMemo)(() => r.map((e) => e.appId), [r]),
    { sizes: o, isLoading: s } = bt(e, a, t),
    c = Cs();
  return {
    plugins: r,
    isLoading: i,
    items: (0, K.useMemo)(() => Ws(r, n, o, c), [r, n, o, c]),
    selectedSizes: (0, K.useMemo)(() => {
      let e = 0,
        t = 0;
      for (let i of r) {
        let r = D(i.appId);
        (n[r] ?? i.defaultSelected) &&
          ((e += o[r]?.installSize ?? 0), (t += o[r]?.downloadSize ?? 0));
      }
      return { install: e, download: t };
    }, [r, n, o]),
    totalsPending: t && (i || s),
  };
}
function Ws(e, t, n, r) {
  return e.map((e) => {
    let i = D(e.appId);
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
function Gs({
  moduleCards: e,
  selectedIds: t,
  formatModuleTotal: n,
  onOpenModules: r,
  plugins: i,
}) {
  let a = ht(),
    o = Xo(),
    s = Jo(),
    c = e.filter((e) => e.isRequired || t.has(e.uniqueId)),
    l = c.reduce((e, t) => e + (t.installSize ?? 0), 0),
    u = i?.items.filter((e) => e.on) ?? [],
    d = u.reduce((e, t) => e + (t.installSize ?? 0), 0);
  return (0, X.jsx)(Hs, {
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
function Ks({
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
              (0, X.jsx)(is, { value: d, onChange: f }),
            ],
          })
        : e === `plugins`
          ? (0, X.jsx)(Ls, {
              query: l,
              onQueryChange: u,
              viewMode: d,
              onViewModeChange: f,
              "data-testid": `install-dialog-plugins-search`,
            })
          : void 0,
  });
}
function qs(e, t, n) {
  let r = new Set((t ?? []).map(D)),
    i = new Set();
  for (let t of e) {
    let e = D(t.appId),
      a = n[t.appId.itemId];
    r.has(e) && a && !xe(a) && i.add(e);
  }
  return i;
}
function Js(e, t, n, r) {
  let i = D(t.appId),
    a = n.length > 0,
    {
      data: o,
      isFetching: s,
      dataUpdatedAt: c,
      errorUpdatedAt: l,
    } = he({
      queryKey: [`dlc-installation-pools`, i, ...n.map((e) => D(e.appId))],
      queryFn: () =>
        F(`get_dlc_installation_pools`, { parentAppId: t.appId, items: n.map((e) => e.appId) }),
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
    (p === void 0 && l < t) || f({ subject: i, key: [...qs(n, p, r)].sort().join(`,`) });
  }, [e, a, s, c, l, o, n, r, i, d]);
  let p = d?.subject === i ? d : null,
    m = p?.key ?? ``;
  return {
    defaultOnKeys: (0, K.useMemo)(() => new Set(m ? m.split(`,`) : []), [m]),
    latchId: p ? `${i}|${m}` : null,
  };
}
function Ys(e, t) {
  F(`prefetch_manifest`, { appId: e, hold: t }).catch((e) =>
    i(`warn`, `Install.ManifestHoldFailed`, `manifest hold failed`, {
      ...j(e),
      context: { hold: t },
    }),
  );
}
function Xs(e, t) {
  let n = D(e),
    r = (0, K.useRef)(e);
  (0, K.useLayoutEffect)(() => {
    r.current = e;
  });
  let i = (0, K.useRef)(null);
  (0, K.useEffect)(() => {
    if (t)
      return (
        (i.current = D(r.current)),
        Ys(r.current, `pin`),
        () => {
          (i.current = null), Ys(r.current, `release`);
        }
      );
  }, [t]),
    (0, K.useEffect)(() => {
      if (!t || i.current === n) return;
      let e = setTimeout(() => {
        (i.current = n), Ys(r.current, `select`);
      }, 300);
      return () => clearTimeout(e);
    }, [t, n]);
}
var Zs = `resolve_sd_selection failed`;
function Qs(e, t, n) {
  let [r, a] = (0, K.useState)(() => new Set(n?.() ?? [])),
    [o, s] = (0, K.useState)(null),
    [c, l] = (0, K.useState)(!1),
    u = (0, K.useRef)(r),
    d = (0, K.useRef)(t),
    f = (0, K.useRef)(0),
    p = (0, K.useCallback)((e) => {
      (u.current = e), a(e);
    }, []),
    m = e ? D(e) : null,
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
            .then(() => U.resolveSdSelection(r, e, Fi(r)))
            .then((a) => {
              if (n !== f.current) return;
              if (a.status === `error` || !Li(a.data)) {
                l(!1), s(null), aa(Zs, D(r), a.status === `error` ? a.error : ia);
                return;
              }
              let o = a.data,
                c = (t ?? []).filter((e) => !o.selected.includes(e));
              c.length > 0
                ? g([...o.selected, ...c])
                : (l(!1),
                  s(o),
                  p(new Set([...o.selected, ...Di(d.current, o.selected)])),
                  i(`debug`, `Install.SelectionResolved`, `selection resolved`, {
                    app_id: D(r),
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
              n === f.current && (l(!1), s(null), aa(Zs, D(r), e));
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
        let t = Pi(d.current, u.current, e);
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
function $s(e, t, n = !1) {
  if (e?.components && e.components.length > 0) {
    let t = Ci(e.components, Oi(e.components, n), e);
    if (t.installSize > 0) return t;
  }
  return t
    ? { downloadSize: t.downloadSize, installSize: t.installSize }
    : { downloadSize: 0, installSize: 0 };
}
function ec(e, t, n) {
  let r = Oi(e, t);
  if (n.length === 0) return r;
  let i = tc(e, n);
  return Array.from(Di(e, [...r, ...i]));
}
function tc(e, t) {
  if (t.length === 0) return [];
  let n = new Set(t.map((e) => e.toLowerCase()));
  return e.filter((e) => e.tags.some((e) => n.has(e.toLowerCase()))).map((e) => e.uniqueId);
}
var nc = `install-dialog-addons-select-all-toggle`,
  rc = (e) => `install-dialog-addon-toggle-${e}`;
function ic(e, t, n, r = new Set()) {
  let i = new Map((t ?? []).map((e) => [D(e.appId), e.shouldBeInstalled])),
    a = {};
  for (let t of e) {
    let e = D(t.appId);
    a[e] = r.has(e) ? !0 : (i.get(e) ?? n.has(e));
  }
  return a;
}
function ac(e) {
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
function oc({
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
  let { t: C } = T([`common`, `games`, `unrealEngine`, `errors`]),
    ne = (0, K.useId)(),
    ie = (0, K.useRef)(a);
  ie.current = a;
  let w = ht(),
    E = Se(),
    ae = E.getQueryData(Ie.game(e.appId)),
    oe = E.getQueryData(ze.game(e.appId)),
    O = Le(e.appId.namespaceId),
    k = O,
    le = e.appId.namespaceId === `ue`,
    de = Xo(),
    fe = (0, K.useCallback)((e) => (O ? de(e) : e.title), [O, de]),
    pe = $s(ae, oe, k),
    me = pe.installSize <= 0,
    ge = ae?.components ?? [],
    [M, _e] = (0, K.useState)(``),
    ye = _t(M),
    be = st((e) => e.desktopShortcutOnInstall),
    xe = st((e) => e.setDesktopShortcutOnInstall),
    Ce = vi(ue(), e.appId),
    we = Ce && be,
    [Te, N] = (0, K.useState)(pe.downloadSize),
    [Ee, P] = (0, K.useState)(pe.installSize),
    [I, L] = (0, K.useState)(me),
    [R, De] = (0, K.useState)(ge),
    [Oe, ke] = (0, K.useState)(ae !== void 0),
    [Ae, je] = (0, K.useState)(() => ({
      baseDownloadSize: ae?.baseDownloadSize,
      baseInstallSize: ae?.baseInstallSize,
    })),
    {
      selected: Me,
      view: Ne,
      pending: Pe,
      locked: Fe,
      groupErrors: Re,
      seed: B,
      toggle: Ve,
    } = Qs(e.appId, R, () => Oi(ge, k)),
    [He, Ue] = (0, K.useState)(!1),
    [H, We] = (0, K.useState)(null),
    [Ge, qe] = (0, K.useState)(null),
    [Je, Ye] = (0, K.useState)(null),
    [W, Xe] = (0, K.useState)(null),
    [Ze, Qe] = (0, K.useState)(`settings`),
    [$e, et] = (0, K.useState)(``),
    [tt, nt] = rs(),
    [rt, it] = (0, K.useState)(``),
    [at, G] = (0, K.useState)(!1),
    [ot, ct] = (0, K.useState)(!1),
    [lt, ut] = (0, K.useState)({}),
    dt = (0, K.useRef)(new Set()),
    ft = (0, K.useRef)(Me);
  (0, K.useEffect)(() => {
    ft.current = Me;
  }, [Me]);
  let { startInstall: pt, getManifestInfo: yt } = wa(),
    bt = Be(e.appId.itemId),
    xt = h || se(e, bt),
    q = D(e.appId),
    St = (0, K.useRef)(q),
    Ct = (0, K.useRef)(null);
  (0, K.useEffect)(() => {
    Qe(`settings`), et(``), it(``), G(!1), ct(!1), ut({}), dt.current.clear();
  }, [t, q]),
    Xs(e.appId, t);
  let wt = (0, K.useMemo)(() => zi(R, Ne), [R, Ne]),
    Tt = (0, K.useMemo)(() => wt.filter((e) => !e.invisible), [wt]),
    Et = (0, K.useCallback)((e) => e.isRequired || Fe.has(e.uniqueId), [Fe]),
    Dt = Bs(R, Re, fe),
    Ot = Dt.size > 0,
    kt = Tt.some((e) => !e.isRequired),
    At = O,
    jt = (0, K.useMemo)(() => {
      let e = Ae.baseInstallSize;
      return !O || e == null || e <= 0
        ? Tt
        : [
            {
              title: Wo,
              titleTranslate: !1,
              description: ``,
              isRequired: !0,
              uniqueId: Wo,
              isDefaultSelected: !0,
              tags: [],
              invisible: !1,
              installSize: e,
              downloadSize: Ae.baseDownloadSize ?? null,
            },
            ...Tt,
          ];
    }, [O, Ae.baseInstallSize, Ae.baseDownloadSize, Tt]),
    Mt = jt.filter((e) => e.isRequired || Me.has(e.uniqueId)).length,
    Nt = (Ze === `modules` && !kt) || (Ze === `plugins` && !le) ? `settings` : Ze,
    Pt = mt().data,
    Ft = z((e) => e.catalog),
    It = V((e) => e.states),
    J = (0, K.useMemo)(() => da(e, Pt ?? [], Ft, It), [e, Pt, Ft, It]),
    Lt = J.length > 0,
    Rt = (u ?? []).map(D).sort().join(`,`),
    zt = (0, K.useMemo)(() => new Set(Rt ? Rt.split(`,`) : []), [Rt]),
    Bt = (0, K.useMemo)(
      () => J.filter((e) => zt.has(D(e.appId))).map((e) => se(e, Ft[e.appId.itemId])),
      [J, zt, Ft],
    ),
    { data: Vt, isLoading: Ht } = he({
      queryKey: [`dlc-manifest-sizes`, q, ...J.map((e) => D(e.appId))],
      queryFn: () =>
        F(`get_dlc_manifest_sizes`, { parentAppId: e.appId, items: J.map((e) => e.appId) }),
      enabled: t && Lt,
      staleTime: 0,
    }),
    {
      plugins: Ut,
      isLoading: Wt,
      items: Gt,
      selectedSizes: Kt,
      totalsPending: qt,
    } = Us(e.appId, t && le, lt),
    Jt = Ut.length > 0,
    { data: Yt, isLoading: Xt } = he({
      queryKey: [`dlc-config`, q],
      queryFn: () => F(`get_app_configuration`, { parentAppId: e.appId }),
      enabled: t && (Lt || le),
      staleTime: 0,
    }),
    Zt = Uo(Vt, Ht),
    { defaultOnKeys: Qt, latchId: $t } = Js(t, e, J, Ft),
    [en, tn] = (0, K.useState)(null),
    nn = Lt && ($t === null || en !== $t),
    rn = (0, K.useMemo)(() => {
      let e = {};
      for (let t of Vt ?? []) e[D(t.appId)] = t.installSize ?? 0;
      return e;
    }, [Vt]),
    an = (0, K.useMemo)(() => {
      let e = {};
      for (let t of Vt ?? []) e[D(t.appId)] = t.downloadSize ?? 0;
      return e;
    }, [Vt]),
    [on, sn] = (0, K.useState)({}),
    cn = (0, K.useRef)(new Set());
  (0, K.useEffect)(() => {
    cn.current = new Set();
  }, [q]),
    (0, K.useEffect)(() => {
      t
        ? (sn((e) => {
            let t = ic(J, Yt, Qt, zt);
            for (let n of cn.current) n in t && n in e && (t[n] = e[n]);
            return t;
          }),
          tn($t))
        : ((cn.current = new Set()), tn(null));
    }, [t, J, Yt, Qt, $t, zt]),
    (0, K.useEffect)(() => {
      if (!t || !Jt) return;
      let e = new Map((Yt ?? []).map((e) => [D(e.appId), e.shouldBeInstalled]));
      ut((t) => {
        let n = {};
        for (let r of Ut) {
          let i = D(r.appId);
          n[i] = dt.current.has(i) ? (t[i] ?? r.defaultSelected) : (e.get(i) ?? r.defaultSelected);
        }
        return n;
      });
    }, [t, Jt, Ut, Yt]);
  let ln = (0, K.useCallback)((e, t) => {
      dt.current.add(e), ut((n) => ({ ...n, [e]: !t }));
    }, []),
    un = (0, K.useCallback)((e) => {
      cn.current.add(e), sn((t) => ({ ...t, [e]: !t[e] }));
    }, []),
    dn = J.map((e) => D(e.appId)).filter((e) => Zt(e).selectable),
    fn = dn.length > 0 && dn.every((e) => on[e]),
    pn = (e) => {
      for (let e of dn) cn.current.add(e);
      sn((t) => ({ ...t, ...Object.fromEntries(dn.map((t) => [t, e])) }));
    },
    mn = m ? (on[D(m.appId)] ?? zt.has(D(m.appId))) : !1,
    hn = (0, K.useMemo)(() => {
      let e = 0;
      for (let t of J) {
        let n = D(t.appId);
        on[n] && (e += rn[n] ?? 0);
      }
      return e;
    }, [J, on, rn]),
    gn = (0, K.useMemo)(() => {
      let e = 0;
      for (let t of J) {
        let n = D(t.appId);
        on[n] && (e += an[n] ?? 0);
      }
      return e;
    }, [J, on, an]),
    _n = (0, K.useCallback)(
      (e) => {
        let t = Ve(e),
          n = Ci(R, Array.from(t), Ae);
        N(n.downloadSize), P(n.installSize);
      },
      [Ve, R, Ae],
    );
  (0, K.useEffect)(() => {
    let e = Bi(Ne);
    !e ||
      e.installSize <= 0 ||
      (N(e.downloadSize),
      P(e.installSize),
      Ue(!1),
      L(!1),
      Xe((e) => (e === `unresolved` ? null : e)));
  }, [Ne]),
    (0, K.useEffect)(() => {
      St.current = q;
      let n = q;
      if (!t) return;
      if ((Xe(null), !M)) {
        let t = O ? Ke(E) : Promise.resolve([]);
        Promise.all([F(`get_settings`), t])
          .then(([t, r]) => {
            if (St.current !== n) return;
            let i = vt(e.appId, t, r, ce.getState().installDirDefaults);
            _e((e) => e || i);
          })
          .catch((e) => {
            i(`warn`, `Install.DefaultDirLoadFailed`, `get_settings failed`, {
              ...j(e),
              context: { error: A(e) },
            });
          });
      }
      let r = (t, r) => {
          let { selectedTags: a, estimate: o } = ac(r),
            s = ze.game(e.appId, a),
            c = (e) => {
              N(e.downloadSize),
                P(e.installSize),
                Ue(o),
                e.installSize <= 0 && Xe(`unresolved`),
                L(!1);
            },
            l = E.getQueryData(s);
          l !== void 0 && l.installSize > 0
            ? c(l)
            : (L(!0),
              yt(e.appId, a, `install_dialog`)
                .then((e) => {
                  e.installSize > 0 && E.setQueryData(s, e), St.current === n && c(e);
                })
                .catch((r) => {
                  i(`warn`, `Install.ManifestFallbackFailed`, `manifest fallback failed`, {
                    ...j(r),
                    reason: t,
                    app_id: D(e.appId),
                    context: { error: r },
                  }),
                    St.current === n && (Xe(xs(r, { platformIsFinal: O }) ?? `unresolved`), L(!1));
                }));
        },
        a = (t) => {
          if ((ke(!0), t?.components && t.components.length > 0)) {
            De(t.components),
              je({ baseDownloadSize: t.baseDownloadSize, baseInstallSize: t.baseInstallSize });
            let n = ec(t.components, k, ie.current);
            B(n, null, tc(t.components, ie.current));
            let a = Ci(t.components, n, t);
            a.installSize > 0
              ? (N(a.downloadSize), P(a.installSize), Ue(!1), L(!1))
              : (i(
                  `warn`,
                  `Install.ComponentSizesMissing`,
                  `SD components have null sizes, falling back to manifest`,
                  { app_id: D(e.appId) },
                ),
                r(`sd-null-sizes`, { kind: `selection`, tags: ki(n, t.components) }));
          } else De([]), r(`no-sd-components`, { kind: `whole-build` });
        },
        o = E.getQueryData(Ie.game(e.appId));
      o === void 0
        ? (L(!0),
          ke(!1),
          F(`get_selective_download_info`, { appId: e.appId, purpose: `install_dialog` })
            .then((e) => {
              St.current === n && a(e);
            })
            .catch((t) => {
              if (
                (i(`warn`, `Install.ComponentInfoFailed`, `SD info unavailable`, {
                  ...j(t),
                  app_id: D(e.appId),
                  context: { error: t },
                }),
                St.current !== n)
              )
                return;
              let r = xs(t, { platformIsFinal: O });
              r === null ? (ke(!0), Xe(`unresolved`), L(!1)) : (Xe(r), L(!1));
            }))
        : a(o);
    }, [t, q, yt, E, O, B]),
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
              if (r || D(e.payload.appId) !== q) return;
              let t = e.payload.info.components;
              if (t.length === 0) return;
              let n = ft.current,
                i = Array.from(
                  Di(
                    t,
                    t.filter((e) => e.isRequired || n.has(e.uniqueId)).map((e) => e.uniqueId),
                  ),
                );
              De(t),
                je({
                  baseDownloadSize: e.payload.info.baseDownloadSize,
                  baseInstallSize: e.payload.info.baseInstallSize,
                }),
                B(i, i);
              let a = Ci(t, i, e.payload.info);
              N(a.downloadSize), P(a.installSize), Xe(a.installSize <= 0 ? `unresolved` : null);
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
    }, [t, q, B]),
    (0, K.useEffect)(() => {
      if (!t || !M) {
        We(null), qe(null);
        return;
      }
      let e = !1,
        n = setTimeout(() => {
          F(`get_disk_free_space`, { path: M })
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
              e || qe(M);
            });
        }, 300);
      return () => {
        (e = !0), clearTimeout(n);
      };
    }, [t, M]),
    (0, K.useEffect)(() => {
      if (!t || !M) {
        Ye(null);
        return;
      }
      Ye(null);
      let e = setTimeout(() => {
        F(`check_install_location_writable`, { path: M })
          .then(Ye)
          .catch(() => Ye(null));
      }, 300);
      return () => clearTimeout(e);
    }, [t, M]);
  let vn = (0, K.useMemo)(() => Wi(Me, R, Ne, Pe), [Me, R, Ne, Pe]),
    yn = R.length > 0 ? vn : null,
    { data: bn } = he({
      queryKey: [`install-path-depth`, q, yn],
      queryFn: () => F(`get_install_path_depth`, { appId: e.appId, selectedTags: yn }),
      enabled: t && !I && Oe && W === null,
      staleTime: 1 / 0,
      retry: !1,
    }),
    xn = ts(M, bn),
    Sn = Ee + hn + Kt.install,
    Cn = Te + gn + Kt.download,
    wn = Gi(H, Sn) && !He,
    Tn = H !== null && Sn > 0 && !wn && Sn > H * 0.9,
    En = t && M !== `` && Ge === M,
    Dn = Je === `notWritable`,
    On = Je === `unavailable`,
    kn = Dn || On,
    An = nn || (Qt.size > 0 && Xt) || (le && Wt) || (Jt && Xt),
    jn = (0, K.useRef)(null),
    Mn = (0, K.useCallback)(() => ((jn.current ??= crypto.randomUUID()), jn.current), []),
    Nn = (0, K.useRef)(!1),
    Pn = (0, K.useRef)(!1),
    Fn = (0, K.useCallback)(() => {
      if (Pn.current || I || W !== null || Ee <= 0) return;
      Pn.current = !0;
      let t = En ? H : null;
      o(`Game.InstallDialogShown`, {
        ...ve(e.appId),
        operation_id: Mn(),
        result: `succeeded`,
        reason: null,
        has_enough_space: t === null ? null : !wn,
        required_bytes: Ee,
        free_bytes: t,
        has_selective_download: R.length > 0,
      });
    }, [I, W, Ee, En, H, wn, R.length, e.appId, Mn]),
    In = (0, K.useCallback)(
      (t, n) => {
        Nn.current ||
          ((Nn.current = !0),
          Fn(),
          o(`User.GameInstallDialogClosed`, {
            ...ve(e.appId),
            operation_id: Mn(),
            result: t,
            reason: n,
          }));
      },
      [e.appId, Mn, Fn],
    ),
    Ln = (0, K.useCallback)(() => {
      In(
        `cancelled`,
        es({
          isLoading: I || An,
          loadError: W,
          installBlocked: v,
          insufficientSpace: wn,
          locationUnavailable: On,
          locationNotWritable: Dn,
        }),
      ),
        r();
    }, [In, I, An, W, v, wn, On, Dn, r]),
    Rn = (0, K.useCallback)(async () => {
      let t = Ct.current,
        n = Mn();
      In(`confirmed`, null), c?.(), r();
      let a = (e) => (on[e] ?? !1) && Zt(e).selectable,
        o = J.filter((e) => a(D(e.appId))).map((e) => e.appId),
        s = () =>
          !t || t.isCurrent()
            ? !1
            : (i(
                `debug`,
                `Install.RequestTakenOver`,
                `An install dialog confirm stood down for a later install request`,
                { app_id: q },
              ),
              l?.(),
              !0);
      if (s()) return;
      if (Lt) {
        let t = J.map((e) => ({ appId: e.appId, shouldBeInstalled: a(D(e.appId)) }));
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
      if (Jt) {
        let t = Ut.map((e) => ({
          appId: e.appId,
          shouldBeInstalled: lt[D(e.appId)] ?? e.defaultSelected,
        }));
        try {
          let n = await U.setAppConfiguration(e.appId, t, !1);
          if (n.status === `error`) throw n.error;
        } catch (e) {
          i(
            `debug`,
            `Install.EnginePluginSelectionSaveFailed`,
            `Failed to persist engine-plugin selection`,
            { ...j(e), context: { error: e } },
          );
        }
      }
      if (s() || (na(e) && (await ra(e.appId, { autoUpdate: ot }, E)), s())) return;
      at && go.arm(q);
      let u = pt(e, M, R.length > 0 ? vn : void 0, {
        createShortcut: we,
        hasSelectiveDownload: R.length > 0,
        operationId: n,
        secondaryActions: o,
        surface: S,
      });
      t?.release();
      let d = await u;
      at && !d && go.clear(q), d || l?.(), d && we && (await yi(e.appId, xt));
    }, [e, M, we, xt, vn, R, pt, r, c, l, Lt, J, on, Zt, Jt, Ut, lt, at, ot, O, q, Mn, In, S]),
    zn = (0, K.useCallback)(async () => {
      let e = Sa(q);
      Ct.current = e;
      try {
        await Rn();
      } finally {
        e.release();
      }
    }, [q, Rn]);
  (0, K.useEffect)(() => {
    t
      ? Pn.current ||
        I ||
        (W === null
          ? En && Fn()
          : ((Pn.current = !0),
            o(`Game.InstallDialogShown`, {
              ...ve(e.appId),
              operation_id: Mn(),
              result: `failed`,
              reason: $o(W),
              has_enough_space: null,
              required_bytes: null,
              free_bytes: null,
              has_selective_download: R.length > 0,
            })))
      : ((Pn.current = !1), (Nn.current = !1), (jn.current = null), Xe(null));
  }, [t, I, W, En, Fn, R.length, e.appId, Mn]);
  let Bn = (0, K.useCallback)(async () => {
      try {
        let e = { directory: !0 };
        M && (e.defaultPath = M);
        let t = await gt(e);
        t && typeof t == `string` && _e(t);
      } catch {}
    }, [M]),
    Vn = (e) =>
      I
        ? C(`games:installDialog.calculating`)
        : W === null
          ? w(e)
          : C(`games:installDialog.unavailable`),
    Hn = (e) => (qt && !I && W === null ? C(`games:installDialog.calculating`) : Vn(e)),
    Un =
      Lt &&
      (0, X.jsxs)(Qo, {
        title: C(`games:installDialog.addonsTitle`),
        tabbed: At,
        defaultOpen: Bt.length > 0,
        summary: hn > 0 ? w(hn) : void 0,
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
                    htmlFor: nc,
                    children: (0, X.jsx)(d, {
                      variant: `body-sm`,
                      as: `span`,
                      children: C(`games:installDialog.addonsSelectAll`),
                    }),
                  }),
                }),
                (0, X.jsx)(`div`, {
                  className: Y.rowControl,
                  children: (0, X.jsx)(ee, {
                    checked: fn,
                    onChange: pn,
                    size: `sm`,
                    id: nc,
                    "aria-label": C(`games:installDialog.addonsSelectAll`),
                    "data-testid": s.installDialog.addonsSelectAll,
                  }),
                }),
              ],
            }),
          (nn ? [] : J).map((e) => {
            let t = D(e.appId),
              n = se(e, Ft[e.appId.itemId]),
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
                          htmlFor: rc(t),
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
                        (0, X.jsx)(ee, {
                          checked: on[t] ?? !1,
                          onChange: () => un(t),
                          size: `sm`,
                          id: rc(t),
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
    Wn =
      Bt.length > 0 &&
      (0, X.jsx)(d, {
        variant: `body-sm`,
        color: `secondary`,
        as: `p`,
        "data-testid": `install-dialog-addon-requires-base`,
        children: C(`games:installDialog.addonRequiresBase`, { addon: Bt.join(`, `), game: xt }),
      }),
    Gn =
      O &&
      (0, X.jsxs)(`div`, {
        className: Y.options,
        children: [
          (0, X.jsx)(f, {
            checked: at,
            onClick: () => G((e) => !e),
            label: C(`unrealEngine:install.autoLaunchLabel`),
            "data-testid": `install-dialog-auto-launch`,
          }),
          (0, X.jsx)(f, {
            checked: ot,
            onClick: () => ct((e) => !e),
            label: C(`unrealEngine:install.autoUpdateLabel`),
            "data-testid": `install-dialog-auto-update`,
          }),
        ],
      }),
    Kn = (0, X.jsx)(Ps, {
      mode: `install`,
      plugins: Gt,
      query: rt,
      viewMode: tt,
      onToggle: (e, t) => ln(e, !t),
      onGetMore: x,
      className: `${Y.panelStack} ${Y.scrollGutter}`,
    }),
    qn =
      At &&
      (0, X.jsx)(Gs, {
        moduleCards: jt,
        selectedIds: Me,
        formatModuleTotal: Vn,
        onOpenModules: kt ? () => Qe(`modules`) : void 0,
        plugins: le ? { items: Gt, onOpen: () => Qe(`plugins`) } : void 0,
      }),
    Jn = (0, X.jsxs)(`div`, {
      className: Y.field,
      children: [
        (0, X.jsxs)(`div`, {
          className: Y.pathRow,
          children: [
            (0, X.jsx)(y, {
              className: Y.pathInput,
              label: C(`games:installDialog.installLocation`),
              value: ye,
              onChange: () => {},
              dir: `ltr`,
              readOnly: !0,
              error: kn,
              "data-testid": `install-dialog-path`,
            }),
            (0, X.jsx)(p, {
              variant: `secondary`,
              size: `md`,
              onClick: () => void Bn(),
              "data-testid": `install-dialog-browse`,
              children: C(`games:actions.browse`),
            }),
          ],
        }),
        Dn &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `critical`,
            as: `p`,
            "data-testid": `install-dialog-location-not-writable`,
            children: C(`games:installDialog.locationNotWritable`),
          }),
        On &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `critical`,
            as: `p`,
            "data-testid": `install-dialog-location-unavailable`,
            children: C(`games:installDialog.locationUnavailable`),
          }),
        !kn &&
          xn &&
          bn?.pathLimit != null &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `warning`,
            as: `p`,
            "data-testid": `install-dialog-location-too-long`,
            children: C(`games:installDialog.locationTooLong`, { limit: bn.pathLimit }),
          }),
      ],
    }),
    Yn =
      Ce &&
      (0, X.jsx)(ee, {
        checked: be,
        onChange: xe,
        label: C(`games:installDialog.createShortcut`),
        "data-testid": `install-dialog-shortcut`,
      }),
    Xn = (e) => {
      let t = fe(e),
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
                    children: w(e.installSize),
                  }),
                (0, X.jsx)(ee, {
                  size: `sm`,
                  checked: n || Me.has(e.uniqueId),
                  disabled: n,
                  onChange: () => _n(e.uniqueId),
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
    Zn = (e) =>
      e.comp.logic?.isGroup
        ? (0, X.jsx)(
            zs,
            {
              comp: e.comp,
              title: fe(e.comp),
              row: Ui(e.comp) ? null : Xn(e.comp),
              error: Dt.get(e.comp.uniqueId) ?? null,
              children: e.children.map(Zn),
            },
            e.comp.uniqueId,
          )
        : Xn(e.comp),
    Qn = Vi(Tt).map(Zn),
    $n =
      kt &&
      (0, X.jsx)(Qo, {
        title: C(`games:installDialog.optionsTitle`),
        defaultOpen: !1,
        summary: !I && W === null && Ee > 0 ? w(Ee) : void 0,
        "data-testid": `install-dialog-options`,
        children: Qn,
      }),
    er = (0, X.jsxs)(`div`, {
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
        (0, X.jsx)(ys, {
          components: jt,
          selectedIds: Me,
          lockedIds: Fe,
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
    tr = (0, X.jsxs)(`div`, {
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
                      children: Hn(Cn),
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
                      children: Hn(Sn),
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
                  onClick: Ln,
                  "data-testid": `install-dialog-cancel`,
                  children: C(`common:actions.cancel`),
                }),
                (0, X.jsx)(p, {
                  variant: `primary`,
                  size: `md`,
                  onClick: () => void zn(),
                  disabled: I || An || W !== null || wn || kn || v || Ot,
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
        !I &&
          W === null &&
          wn &&
          H !== null &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `critical`,
            as: `p`,
            "data-testid": `install-dialog-disk-insufficient`,
            children: C(`games:installDialog.notEnoughSpace`, { required: w(Sn), available: w(H) }),
          }),
        !I &&
          W === null &&
          Tn &&
          H !== null &&
          (0, X.jsx)(d, {
            variant: `body-sm`,
            color: `warning`,
            as: `p`,
            "data-testid": `install-dialog-disk-tight`,
            children: C(`games:installDialog.tightSpace`, { available: w(H) }),
          }),
      ],
    });
  return (0, X.jsx)(_, {
    isOpen: t,
    onClose: Ln,
    title:
      m && mn
        ? C(`games:installDialog.titleWithAddon`, { addon: m.name, title: xt })
        : C(`games:installDialog.title`, { title: xt }),
    size: At ? `xl` : void 0,
    variant: At ? `spacious` : void 0,
    height: At ? ns : void 0,
    bodyScroll: !At,
    footer: tr,
    "data-testid": `install-dialog`,
    children: (0, X.jsx)(`div`, {
      className: Y.body,
      children: At
        ? (0, X.jsx)(Ks, {
            value: Nt,
            onChange: Qe,
            title: xt,
            settings: (0, X.jsxs)(`div`, {
              className: Y.panelStack,
              children: [Wn, g, qn, Jn, Gn, Yn, Un],
            }),
            modules: er,
            modulesDisabled: !kt,
            plugins: le ? Kn : void 0,
            moduleQuery: $e,
            onModuleQueryChange: et,
            pluginQuery: rt,
            onPluginQueryChange: it,
            viewMode: tt,
            onViewModeChange: nt,
          })
        : (0, X.jsxs)(X.Fragment, { children: [Wn, g, Jn, Gn, Yn, $n, Un] }),
    }),
  });
}
var sc = {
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
function cc({
  appId: e,
  components: t,
  installedTags: n,
  base: r,
  installed: i = !1,
  locked: a = !1,
  lockedSelection: o,
}) {
  let s = (0, K.useMemo)(() => ji(t, n), [t, n]),
    c = i && s === null,
    l = (0, K.useMemo)(() => {
      if (i) return Ni(t, s);
      let e = new Set();
      if (s) for (let t of s) e.add(t);
      else for (let n of t) (n.isRequired || n.isDefaultSelected) && e.add(n.uniqueId);
      return Di(t, e);
    }, [t, s, i]),
    {
      selected: u,
      view: d,
      pending: f,
      locked: p,
      groupErrors: m,
      seed: h,
      toggle: g,
    } = Qs(e, t, () => l);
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
    y = Bs(t, m, (e) => e.title),
    b = y.size > 0,
    x = (0, K.useCallback)(() => Wi(u, t, d, f), [u, t, d, f]),
    S = (0, K.useMemo)(() => zi(t, d), [t, d]),
    C = (0, K.useMemo)(() => new Set(t.filter((e) => !e.invisible).map((e) => e.uniqueId)), [t]),
    ee = (0, K.useMemo)(() => {
      if (!s) return !0;
      let e = [...u].filter((e) => C.has(e)),
        t = [...s].filter((e) => C.has(e));
      return e.length !== t.length || e.some((e) => !s.has(e));
    }, [u, s, C]),
    { totalInstallSize: te, totalDownloadSize: ne } = (0, K.useMemo)(() => {
      let e = (a ? null : Bi(d)) ?? Ci(S, Array.from(_), r);
      return { totalInstallSize: e.installSize, totalDownloadSize: e.downloadSize };
    }, [S, _, r, d, a]),
    {
      addDownloadSize: re,
      netDiskChange: ie,
      hasRemovals: w,
      removedIds: T,
    } = (0, K.useMemo)(() => {
      if (!s)
        return { addDownloadSize: 0, netDiskChange: 0, hasRemovals: c, removedIds: new Set() };
      let e = [],
        t = [];
      for (let t of _) C.has(t) && !s.has(t) && e.push(t);
      for (let e of s) C.has(e) && !_.has(e) && t.push(e);
      let n = Ci(S, e),
        r = Ci(S, t);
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
    differsFromInstalled: ee,
    totalInstallSize: te,
    totalDownloadSize: ne,
    addDownloadSize: re,
    netDiskChange: ie,
    hasRemovals: w,
    removedIds: T,
  };
}
function lc({ selection: e, installed: t, removalWarning: n }) {
  let { t: r } = T(`games`),
    i = ht(),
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
        className: sc.footer,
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
      (0, X.jsx)(uc, { text: n, visible: f }),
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
function uc({ text: e, visible: t, className: n }) {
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
var dc = new Set();
function fc({
  components: e,
  selectedIds: t,
  onToggle: n,
  forcedIds: r = dc,
  groupErrorMessages: i,
  flat: a = !1,
  locked: o = !1,
  pendingIds: c,
}) {
  let { t: l } = T(`games`),
    u = ht(),
    f = (e) => {
      let i = e.isRequired || r.has(e.uniqueId);
      return (0, X.jsxs)(
        `div`,
        {
          className: sc.componentRow,
          "data-testid": s.selectiveDownload.component(e.uniqueId),
          children: [
            (0, X.jsxs)(`div`, {
              className: sc.componentTitle,
              children: [
                (0, X.jsxs)(`div`, {
                  className: sc.componentTitleRow,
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
                    className: sc.componentDescription,
                    children: e.description,
                  }),
              ],
            }),
            e.installSize != null &&
              (0, X.jsx)(d, {
                variant: `body-sm`,
                color: `secondary`,
                as: `span`,
                className: sc.componentSize,
                children: u(e.installSize),
              }),
            (0, X.jsx)(`span`, {
              className: sc.spinnerSlot,
              "aria-hidden": !c?.has(e.uniqueId),
              children:
                c?.has(e.uniqueId) &&
                (0, X.jsx)(ie, {
                  className: sc.spinner,
                  width: 14,
                  height: 14,
                  "data-testid": s.selectiveDownload.spinner(e.uniqueId),
                  "aria-label": l(`selectiveInstall.modifyingAria`, { title: e.title }),
                }),
            }),
            (0, X.jsx)(ee, {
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
            zs,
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
  return (0, X.jsx)(`div`, { className: sc.componentList, children: a ? e.map(f) : Vi(e).map(p) });
}
function pc(e) {
  return e == null ? null : k(e) && e.code === `NOT_FOUND` ? `notFound` : `failed`;
}
function mc(e) {
  let t = M({
    mutationKey: [`manageDialog`, `openInstallLocation`],
    mutationFn: () => F(`open_install_location`, { appId: e }),
    meta: { errorReported: !0 },
    onError: (e) => {
      i(`warn`, `Library.Manage.InstallFolderOpenFailed`, `Failed to open install location`, {
        ...j(e),
        context: { error: e },
      });
    },
  });
  return { open: () => t.mutate(), opening: t.isPending, result: pc(t.error), reset: t.reset };
}
export {
  Fi as $,
  Rt as $t,
  mo as A,
  rr as At,
  Na as B,
  Ln as Bt,
  Oo as C,
  hr as Ct,
  To as D,
  mr as Dt,
  Co as E,
  fr as Et,
  Qa as F,
  Zn as Ft,
  pa as G,
  hn as Gt,
  Ta as H,
  Fn as Ht,
  to as I,
  Qn as It,
  ea as J,
  ln as Jt,
  ia as K,
  Pn as Kt,
  Oa as L,
  Yn as Lt,
  Ha as M,
  er as Mt,
  Va as N,
  tr as Nt,
  Mo as O,
  dr as Ot,
  ao as P,
  Xn as Pt,
  Oi as Q,
  zt as Qt,
  Fa as R,
  Rn as Rt,
  Io as S,
  yr as St,
  Do as T,
  Cr as Tt,
  wa as U,
  In as Ut,
  Ra as V,
  Bn as Vt,
  ua as W,
  Sn as Wt,
  $i as X,
  rn as Xt,
  ta as Y,
  on as Yt,
  Ci as Z,
  Bt as Zt,
  _s as _,
  Lr as _t,
  uc as a,
  Kt as an,
  pi as at,
  Vo as b,
  Fr as bt,
  oc as c,
  Zt as cn,
  gi as ct,
  Cs as d,
  Ut as dn,
  si as dt,
  J as en,
  ji as et,
  bs as f,
  Gt as fn,
  li as ft,
  is as g,
  zr as gt,
  gs as h,
  Hr as ht,
  lc as i,
  Wt as in,
  vi as it,
  Ba as j,
  $n as jt,
  yo as k,
  sr as kt,
  Ls as l,
  Yt as ln,
  _i as lt,
  ys as m,
  Kr as mt,
  mc as n,
  Xt as nn,
  Ii as nt,
  cc as o,
  Ht as on,
  fi as ot,
  ns as p,
  Vt as pn,
  Ur as pt,
  aa as q,
  fn as qt,
  fc as r,
  Jt as rn,
  Bi as rt,
  sc as s,
  Lt as sn,
  di as st,
  pc as t,
  Qt as tn,
  Li as tt,
  Ps as u,
  qt as un,
  ui as ut,
  rs as v,
  Ir as vt,
  wo as w,
  Sr as wt,
  Fo as x,
  kr as xt,
  Uo as y,
  Nr as yt,
  za as z,
  zn as zt,
};
//# sourceMappingURL=useOpenInstallLocation.js.map
