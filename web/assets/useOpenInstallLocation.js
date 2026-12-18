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
      "assets/dist-js-BnJI2btA.js",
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
      "assets/toolGateStore.js",
      "assets/useFeatureFlag.js",
      "assets/components.js",
      "assets/hooks.js",
      "assets/uiStore.js",
      "assets/ContentCurtain.js",
      "assets/ContentCurtain.css",
      "assets/useNonCabinedAccess.js",
      "assets/ContextMenu.js",
      "assets/game-launch.js",
      "assets/useGameLaunch.js",
      "assets/ContextMenu.css",
      "assets/useLibrary.js",
      "assets/linux-unavailable-apps.js",
      "assets/busyButtonProps.js",
      "assets/Trans.js",
      "assets/settingsUiStore.js",
      "assets/useControllerSettingsGate.js",
      "assets/contentGutter.js",
      "assets/useByteFormatters.js",
      "assets/nativeDialog.js",
      "assets/engineInstallRoot.js",
      "assets/main.css",
    ]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import {
  C as t,
  S as n,
  a as r,
  i,
  l as a,
  n as o,
  o as s,
  s as c,
  u as l,
  x as u,
} from "./global.js";
import {
  E as d,
  N as f,
  O as p,
  P as m,
  R as h,
  _ as g,
  b as _,
  c as v,
  d as y,
  f as b,
  h as x,
  k as ee,
  l as S,
  p as C,
  u as te,
  y as ne,
} from "./eds.js";
import { Rt as re, _ as w, qt as ie, vt as ae, yt as oe } from "./icons.js";
import { B as T, t as se } from "./EdsViewModeSelect.js";
import {
  A as ce,
  B as E,
  D as le,
  E as ue,
  G as de,
  I as D,
  J as fe,
  L as pe,
  Lt as O,
  M as me,
  N as k,
  O as A,
  Pt as he,
  R as j,
  Rt as M,
  S as ge,
  U as _e,
  Y as ve,
  d as ye,
  et as be,
  g as xe,
  j as N,
  pt as Se,
  tt as Ce,
  v as we,
} from "./notificationStore.js";
import { A as Te, D as Ee, M as De, T as Oe, i as P, k as ke, n as F } from "./ipc.js";
import {
  B as Ae,
  E as je,
  H as Me,
  I,
  N as Ne,
  P as L,
  R,
  U as Pe,
  V as Fe,
  X as Ie,
  Y as Le,
  at as Re,
  bt as ze,
  gt as z,
  ht as Be,
  l as Ve,
  mt as He,
  p as Ue,
  st as We,
  u as Ge,
  vt as Ke,
  yt as qe,
} from "./useLaunchArgsPreview.js";
import { a as Je, o as B, r as Ye, t as Xe } from "./productStateStore.js";
import { n as V } from "./bindings.js";
import { r as H } from "./unwrapResult.js";
import { n as Ze } from "./useEngines.js";
import { S as Qe, f as $e, g as et, o as tt, t as nt, w as U, y as rt } from "./useBridge.js";
import {
  S as W,
  a as it,
  c as at,
  n as ot,
  o as st,
  r as ct,
  s as lt,
  t as ut,
  x as dt,
} from "./downloadStore.js";
import { t as ft } from "./useFeatureFlag.js";
import { r as pt } from "./uiStore.js";
import { n as mt } from "./game-launch.js";
import { a as ht, c as gt, l as _t, o as vt, r as yt, s as bt } from "./useGameLaunch.js";
import { m as xt, n as St } from "./useLibrary.js";
import { t as Ct } from "./useByteFormatters.js";
import { t as wt } from "./nativeDialog.js";
import { i as Tt, t as Et } from "./engineInstallRoot.js";
import { i as Dt, n as Ot } from "./useEnginePlugins.js";
var G = e(t(), 1);
async function K(e) {
  await e.unminimize(),
    await e.show(),
    await new Promise((e) => setTimeout(e, 0)),
    await e.setFocus();
}
async function kt(e) {
  if (!P()) return !1;
  let { label: t, route: n, title: r, defaultSize: i, minSize: o } = e,
    { WebviewWindow: c } = await s(
      async () => {
        let { WebviewWindow: e } = await import(`./webviewWindow.js`);
        return { WebviewWindow: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
    ),
    l = await c.getByLabel(t);
  if (l) return await K(l), !0;
  try {
    await F(`open_shell_window`, { label: t, route: n, title: r, size: i, minSize: o });
  } catch (e) {
    return (
      a(`warn`, `App.DetachedWindow.CreateFailed`, `open_shell_window failed`, {
        ...M(e),
        context: { label: t, error: e },
      }),
      !1
    );
  }
  return !0;
}
async function At(e) {
  if (!P()) return !1;
  let { WebviewWindow: t } = await s(
      async () => {
        let { WebviewWindow: e } = await import(`./webviewWindow.js`);
        return { WebviewWindow: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
    ),
    n = await t.getByLabel(e);
  return n ? (await K(n), !0) : !1;
}
var jt = `downloads-window`,
  Mt = 960,
  Nt = 720,
  Pt = 760,
  Ft = 480,
  It = `/downloads-window?surface=downloads`,
  Lt = `downloads-window-open-settings`,
  Rt = `downloads-window-open-downloads`,
  zt = `downloads-window-open-library`,
  Bt = `downloads-window-open-develop`,
  Vt = `downloads-window-request-completed`,
  Ht = `downloads-window-completed-snapshot`,
  Ut = `downloads-window-recent-change`,
  q =
    typeof window < `u` &&
    new URLSearchParams(window.location.search).get(`surface`) === `downloads`;
function Wt() {
  return q;
}
async function Gt() {
  return kt({
    label: jt,
    route: It,
    title: c.t(`pageTitle`, { ns: `downloads` }),
    defaultSize: { width: Mt, height: Nt },
    minSize: { width: Pt, height: Ft },
  });
}
async function Kt() {
  return At(jt);
}
async function qt() {
  if (!P()) return;
  let { WebviewWindow: e } = await s(
      async () => {
        let { WebviewWindow: e } = await import(`./webviewWindow.js`);
        return { WebviewWindow: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
    ),
    t = await e.getByLabel(jt);
  if (t)
    try {
      await t.destroy();
    } catch (e) {
      a(`warn`, `Download.Window.DestroyFailed`, `destroy failed, falling back to close`, {
        ...M(e),
        context: { error: e },
      });
      try {
        await t.close();
      } catch (e) {
        a(`warn`, `Download.Window.CloseFailed`, `close fallback also failed`, {
          ...M(e),
          context: { error: e },
        });
      }
    }
}
async function Jt() {
  if (!P()) {
    a(`warn`, `Download.Window.CloseSkipped`, `close skipped — not in Tauri`);
    return;
  }
  let { getCurrentWebviewWindow: e } = await s(
      async () => {
        let { getCurrentWebviewWindow: e } = await import(`./webviewWindow.js`);
        return { getCurrentWebviewWindow: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
    ),
    t = e();
  a(`info`, `Download.Window.DestroyRequested`, `destroying current window`, {
    context: { label: t.label },
  });
  try {
    await t.destroy();
  } catch (e) {
    a(`warn`, `Download.Window.DestroyFailed`, `destroy failed, falling back to close`, {
      ...M(e),
      context: { error: e },
    });
    try {
      await t.close();
    } catch (e) {
      a(`warn`, `Download.Window.CloseFailed`, `close fallback also failed`, {
        ...M(e),
        context: { error: e },
      });
    }
  }
}
async function Yt() {
  if (!P()) return;
  let { emit: e } = await s(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.m);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await e(Lt);
}
async function Xt(e) {
  if (!P()) return null;
  let { listen: t } = await s(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.m);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(Lt, () => e());
}
async function Zt() {
  if (!P()) return;
  let { emit: e } = await s(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.m);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await e(Rt);
}
async function Qt(e) {
  if (!P()) return null;
  let { listen: t } = await s(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.m);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(Rt, () => e());
}
async function $t(e) {
  if (!P()) return;
  let { emit: t } = await s(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.m);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await t(zt, { gameKey: e });
}
async function en(e) {
  if (!P()) return null;
  let { listen: t } = await s(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.m);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(zt, (t) => {
    let n = t.payload?.gameKey;
    typeof n == `string` && n !== `` && e(n);
  });
}
async function tn(e) {
  if (!P()) return;
  let { emit: t } = await s(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.m);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await t(Bt, { gameKey: e });
}
async function nn(e) {
  if (!P()) return null;
  let { listen: t } = await s(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.m);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(Bt, (t) => {
    let n = t.payload?.gameKey;
    typeof n == `string` && n !== `` && e(n);
  });
}
async function rn() {
  if (!P()) return;
  let { emit: e } = await s(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.m);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await e(Vt);
}
async function an(e) {
  if (!P()) return null;
  let { listen: t } = await s(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.m);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(Vt, () => e());
}
async function on(e) {
  if (!P()) return;
  let { emit: t } = await s(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.m);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await t(Ht, e);
}
async function sn(e) {
  if (!P()) return null;
  let { listen: t } = await s(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.m);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(Ht, (t) => {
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
var cn = q ? `detached` : `main`;
async function ln(e) {
  if (!P()) return;
  let { emit: t } = await s(
    async () => {
      let { emit: e } = await import(`./global.js`).then((e) => e.m);
      return { emit: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  await t(Ut, { ...e, origin: cn });
}
function un(e) {
  return Array.isArray(e) ? e.filter((e) => typeof e == `string` && e !== ``) : null;
}
async function dn(e) {
  if (!P()) return null;
  let { listen: t } = await s(
    async () => {
      let { listen: e } = await import(`./global.js`).then((e) => e.m);
      return { listen: e };
    },
    __vite__mapDeps([4, 2, 5]),
  );
  return t(Ut, (t) => {
    let n = t.payload;
    if (n && n.origin !== cn)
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
          let t = un(n.keys);
          t && e({ kind: `removed`, keys: t });
          return;
        }
        case `history-cleared`:
          e({ kind: `history-cleared` });
          return;
      }
  });
}
var J = n(),
  fn = i(() => ({ currentPlatform: `Windows` }));
function pn(e) {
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
async function mn() {
  try {
    let { platform: e } = await s(
        async () => {
          let { platform: e } = await import(`./dist-js-BnJI2btA.js`).then((e) => e.t);
          return { platform: e };
        },
        __vite__mapDeps([7, 2, 4, 5]),
      ),
      t = await e();
    if (t === `linux`) {
      gn();
      return;
    }
    let n = pn(t);
    fn.setState({ currentPlatform: n }), hn(n);
  } catch {}
}
function hn(e) {
  Te.getState().hasInitializedPlatformDefault ||
    Te.setState({ platformFilters: [e], hasInitializedPlatformDefault: !0 });
}
function gn() {
  Te.getState().hasInitializedPlatformDefault ||
    Te.setState({ platformFilters: [], hasInitializedPlatformDefault: !0 });
}
var _n = new Set([`Update`, `Modify`, `Verify`]);
function vn(e) {
  let t = new Set();
  for (let n of [...e.queued, ...e.awaitingResume]) _n.has(n.kind) && t.add(n.appKey);
  return t;
}
function yn(e, t, n) {
  let r = it(e, n);
  if (
    (r && r.status !== `uninstalling` && (r.bytesDownloaded > 0 || r.bytesInstalled > 0)) ||
    (r && Qe(r) !== null)
  )
    return !0;
  let i = (e) => e.appKey === n && _n.has(e.kind);
  return t.queued.some(i) || t.awaitingResume.some(i);
}
function bn(e, t) {
  let n = [];
  for (let r of e.values()) {
    if (r.status !== `paused`) continue;
    let e = k(r.appId);
    (r.bytesDownloaded > 0 || r.bytesInstalled > 0 || t.has(e)) && n.push(e);
  }
  return n;
}
function xn(e) {
  let t = [];
  for (let n of e.values()) n.status !== `uninstalling` && t.push(k(n.appId));
  return t;
}
var Sn = new Set([`updating`, `verifying`, `repairing`]);
function Cn(e) {
  return Sn.has(e);
}
function wn(e) {
  return e && (Cn(e) || e === `queued`) ? e : `installing`;
}
var Tn = new Set([
  ...Sn,
  `canResumeInstall`,
  `canResumeUpdate`,
  `repairingPaused`,
  `installing`,
  `queued`,
  `uninstalling`,
]);
function En(e) {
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
function Dn(e, t, n) {
  let r = new Set((e ?? []).map((e) => k(e.appId))),
    i = new Set(),
    a = new Map();
  for (let [e, n] of t)
    if (Cn(n) || n === `uninstalling`) a.set(e, n);
    else if (r.has(e)) continue;
    else
      (n === `canResumeInstall` || n === `canResumeUpdate` || n === `repairingPaused`) && i.add(e);
  for (let e of n) !r.has(e) && !a.has(e) && i.add(e);
  return { installedOrResumable: new Set([...r, ...i, ...a.keys()]), resumable: i, busy: a };
}
function On(e, t, n) {
  if (!e) return t;
  let r = new Set(t.installedOrResumable),
    i = new Map(t.busy);
  for (let t of e.installedOrResumable) {
    let e = n.get(t);
    !r.has(t) && e && (r.add(t), i.set(t, e));
  }
  return { installedOrResumable: r, resumable: t.resumable, busy: i };
}
function kn(e, t) {
  return new Map(e.map((e) => [e, wn(t.get(e))]));
}
var An = `
`,
  jn = `	`;
function Mn(e) {
  let t = [];
  for (let n of new Set([...e.states.keys(), ...e.optimisticOverrides.keys()])) {
    let r = Ye(e, n);
    r !== `unknown` && Tn.has(r) && t.push(n + jn + r);
  }
  return t.sort().join(An);
}
var Nn = new Set([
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
function Pn(e) {
  let t = [];
  for (let n of new Set([...e.states.keys(), ...e.optimisticOverrides.keys()])) {
    let r = Ye(e, n);
    r !== `unknown` && Nn.has(r) && t.push(n);
  }
  return t.sort().join(An);
}
function Fn(e) {
  let t = [];
  for (let n of new Set([...e.states.keys(), ...e.optimisticOverrides.keys()]))
    Ye(e, n) !== `canInstall` && t.push(n);
  return t.sort().join(An);
}
function In(e) {
  let t = new Map();
  if (!e) return t;
  for (let n of e.split(An)) {
    let [e, r] = n.split(jn);
    e && r && t.set(e, r);
  }
  return t;
}
function Ln(e) {
  return e ? e.split(An) : [];
}
function Rn() {
  let { data: e } = tt(),
    t = B(Mn),
    n = W((e) => bn(e.activeDownloads, vn(e.queueTopology)).join(An)),
    r = W((e) => xn(e.activeDownloads).join(An)),
    i = (0, G.useRef)(void 0);
  return (0, G.useMemo)(() => {
    if (!e) return;
    let a = In(t),
      o = On(i.current, Dn(e, a, Ln(n)), kn(Ln(r), a));
    return (i.current = o), o;
  }, [e, t, n, r]);
}
function zn(e, { isVerify: t = !1 } = {}) {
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
function Bn(e, t) {
  return `downloads:${zn(e, t)}`;
}
function Vn(e) {
  return Ke(e.namespaceId);
}
function Hn(e) {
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
function Un(e) {
  let t = Hn(e);
  return !t || !Ke(t.namespaceId) ? null : t;
}
async function Wn(e) {
  let [{ developPathForAppId: t }, n] = await Promise.all([
    s(
      () => import(`./developPdpPath.js`),
      __vite__mapDeps([
        8, 9, 2, 10, 11, 4, 5, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28,
        29, 30, 31, 32, 33, 34, 35, 7, 36, 37, 38, 39, 40, 41, 42, 43, 44, 1, 3, 6, 45, 46, 47, 48,
        49, 50, 51, 52, 53, 54, 55, 56,
      ]),
    ),
    e.namespaceId === `ue` ? Gn() : void 0,
  ]);
  return t(e, n);
}
async function Gn() {
  let { engineKeys: e, listEngineVersions: t } = await s(
    async () => {
      let { engineKeys: e, listEngineVersions: t } = await import(`./useEngines.js`).then(
        (e) => e.c,
      );
      return { engineKeys: e, listEngineVersions: t };
    },
    __vite__mapDeps([29, 2, 4, 5, 17, 18, 22, 13, 12, 14, 23, 24, 25]),
  );
  try {
    return await ze.ensureQueryData({
      queryKey: e.all,
      queryFn: t,
      retry: !1,
      meta: { errorReported: !0 },
    });
  } catch (e) {
    a(`warn`, `Engines.EngineListUnavailable`, `engine list unavailable for a Develop route`, {
      ...M(e),
    });
    return;
  }
}
var Kn = `open`,
  qn = `game`,
  Jn = `acquired`,
  Yn = [`pin`, `downloads`, `toast`, `deeplink`];
function Xn(e) {
  return Yn.find((t) => t === e) ?? `deeplink`;
}
function Zn(e) {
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
function Qn(e) {
  return e.itemId
    ? e.appName
      ? `${e.namespaceId}:${e.itemId}:${e.appName}`
      : `${e.namespaceId}:${e.itemId}`
    : e.namespaceId;
}
function $n(e) {
  let t = Zn(e.get(`open`) ?? e.get(`game`)),
    n = e.get(Jn) === `1`;
  return !t && !n ? null : { target: t, acquisition: n, trigger: Xn(e.get(`src`)) };
}
var er = [Kn, qn, Jn, `src`];
function tr(e, t = {}) {
  let n = new URLSearchParams({ [Kn]: Qn(e) });
  return (
    t.acquisition && n.set(Jn, `1`),
    t.trigger && t.trigger !== `deeplink` && n.set(`src`, t.trigger),
    `/library?${n.toString()}`
  );
}
function nr(e, t = {}) {
  let n = Zn(e);
  return n ? tr(n, t) : `/library`;
}
async function rr() {
  if (P())
    try {
      await V.toastFocusLauncher();
    } catch (e) {
      a(`debug`, `Toast.MainWindowFocusFailed`, `Failed to focus main window`, {
        ...M(e),
        context: { error: e },
      });
    }
}
async function ir() {
  if (P()) {
    try {
      if (await V.socialFocusUndockedPanel()) return;
    } catch (e) {
      a(`debug`, `Toast.SocialPanelFocusFailed`, `social_focus_undocked_panel failed`, {
        ...M(e),
        context: { error: e },
      });
    }
    await rr();
  }
}
async function ar(e) {
  if (e.socialActionQuery) {
    try {
      await F(`social_notification_actioned`, { query: e.socialActionQuery });
    } catch (e) {
      a(`debug`, `Toast.SocialActionReportFailed`, `social_notification_actioned failed`, {
        ...M(e),
        context: { error: e },
      });
    }
    await ir();
  } else await rr();
  if (e.targetRoute) {
    let { router: t } = await s(
        async () => {
          let { router: e } = await import(`./main.js`).then((e) => e.t);
          return { router: e };
        },
        __vite__mapDeps([
          9, 2, 10, 11, 4, 5, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28,
          29, 30, 31, 32, 33, 34, 35, 7, 36, 37, 38, 39, 40, 41, 42, 43, 44, 1, 3, 6, 45, 46, 47,
          48, 49, 50, 51, 52, 53, 54, 55, 56,
        ]),
      ),
      { pathname: n, search: r } = t.state.location;
    `${n}${r}` !== e.targetRoute && (await t.navigate(e.targetRoute));
  }
}
function or(e, t, n) {
  let r = t?.find((t) => k(t.appId) === e);
  if (!r) return null;
  let i = n[r.appId.itemId]?.mainGameItem?.id;
  if (!i) return null;
  let a = t?.find((e) => n[e.appId.itemId]?.id === i);
  return a ? k(a.appId) : null;
}
function sr(e, t, n) {
  let r = t?.find((t) => k(t.appId) === e);
  return r && me(n[r.appId.itemId]) ? e : (or(e, t, n) ?? e);
}
var cr = (e, t) => (n) => {
  a(j(n) ? `warn` : `error`, e, `failed to ${t} download history`, {
    ...M(n),
    context: { error: O(n) },
  });
};
function lr(e, t) {
  let n = new Set(t.map((e) => e.key));
  return [...t, ...e.filter((e) => !n.has(e.key))];
}
var ur = { history: [], accountId: null },
  dr = i()(
    De(
      (e, t) => ({
        ...ur,
        archive: (n) => {
          n.length !== 0 &&
            (e((e) => ({ history: lr(e.history, n) })),
            H(V.archiveDownloadHistory(t().accountId, n)).catch(
              cr(`Download.HistoryArchiveFailed`, `archive`),
            ));
        },
        clearHistory: () => {
          e({ history: [] }),
            H(V.clearDownloadHistory(t().accountId)).catch(
              cr(`Download.HistoryClearFailed`, `clear`),
            );
        },
        setAccountId: (t) => e({ accountId: t }),
        setHistory: (t) => e({ history: t }),
        mirrorArchived: (t) => {
          t.length !== 0 && e((e) => ({ history: lr(e.history, t) }));
        },
      }),
      { name: `download-history-store` },
    ),
  );
function fr(e) {
  return {
    key: e.key,
    completedAt: e.completedAt,
    titleCache: e.titleCache ?? void 0,
    imageUrlCache: e.imageUrlCache ?? null,
    source: e.source ?? void 0,
    listingUid: e.listingUid ?? void 0,
  };
}
var pr = 0;
async function mr(e) {
  let t = ++pr;
  dr.setState({ history: [], accountId: e });
  try {
    let n = await V.getDownloadHistory(e);
    if (t !== pr) return;
    dr.setState({ history: n.status === `ok` ? n.data.map(fr) : [], accountId: e });
  } catch {
    if (t !== pr) return;
    a(`debug`, `Download.HistoryLoadFailed`, `Failed to load download history`);
  }
}
function hr() {
  let e = D((e) => e.accountId);
  (0, G.useEffect)(() => {
    mr(e);
  }, [e]);
}
function gr(e) {
  ln(e).catch((t) => {
    a(`warn`, `Download.Window.ListEditBroadcastFailed`, `list edit broadcast failed`, {
      context: { kind: e.kind, error: O(t) },
    });
  });
}
function _r(e) {
  switch (e.kind) {
    case `archived`:
      dr.getState().mirrorArchived(e.entries),
        W.getState().removeCompletedKeys(e.entries.map((e) => e.key));
      return;
    case `removed`:
      W.getState().removeCompletedKeys(e.keys);
      return;
    case `history-cleared`:
      dr.getState().setHistory([]);
      return;
  }
}
function vr() {
  (0, G.useEffect)(() => {
    let e = !1,
      t = null;
    return (
      dn(_r)
        .then((n) => {
          e ? n?.() : (t = n);
        })
        .catch((e) => {
          a(
            `error`,
            `Download.Window.ListEditMirrorFailed`,
            `failed to mirror the other window's list edits`,
            { context: { error: O(e) } },
          );
        }),
      () => {
        (e = !0), t?.();
      }
    );
  }, []);
}
function yr(e) {
  return e.startsWith(`ue:`);
}
var br = {
  componentListUnavailable: `COMPONENT_LIST_UNAVAILABLE`,
  importedSelectionUnavailable: `IMPORTED_SELECTION_UNAVAILABLE`,
  driveCorrupt: `INSTALL_DRIVE_CORRUPT`,
  driveNoSymlinks: `INSTALL_DRIVE_NO_SYMLINKS`,
  filesStayDamaged: `FILES_STAY_DAMAGED`,
  folderNotWritable: `INSTALL_FOLDER_NOT_WRITABLE`,
  installPathIsLink: `INSTALL_PATH_IS_LINK`,
  buildNeedsNewerLauncher: `BUILD_NEEDS_NEWER_LAUNCHER`,
  buildTooOld: `BUILD_TOO_OLD`,
};
function xr(e) {
  return E({ code: e, message: `` }, c.getFixedT(null, `errors`));
}
function Sr(e) {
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
    case `installDriveNoSymlinks`:
      return `driveNoSymlinks`;
    case `filesStayDamaged`:
      return `filesStayDamaged`;
    case `componentListUnavailable`:
      return `componentListUnavailable`;
    case `importedSelectionUnavailable`:
      return `importedSelectionUnavailable`;
    case `installFolderNotWritable`:
      return `folderNotWritable`;
    case `installPathIsLink`:
      return `installPathIsLink`;
    case `notEntitled`:
      return `notEntitled`;
    case `buildNeedsNewerLauncher`:
      return `buildNeedsNewerLauncher`;
    case `buildTooOld`:
      return `buildTooOld`;
    default:
      return `generic`;
  }
}
function Cr(e, { title: t, isEngine: n, refusedBy: r }) {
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
    case `driveNoSymlinks`:
    case `filesStayDamaged`:
    case `folderNotWritable`:
    case `installPathIsLink`:
    case `buildNeedsNewerLauncher`:
    case `buildTooOld`:
      return xr(br[e]);
    case `componentListUnavailable`:
      return r ? c.t(`games:failure.componentListUnavailableAddon`, { addon: r }) : xr(br[e]);
    case `importedSelectionUnavailable`:
      return r ? c.t(`games:failure.importedSelectionUnavailableAddon`, { addon: r }) : xr(br[e]);
    case `notEntitled`:
      return c.t(`games:failure.notEntitled`);
    case `generic`:
      return c.t(`games:failure.generic`);
  }
}
function wr(e, t) {
  let { title: n } = t;
  switch (e) {
    case `filesInUse`:
    case `driveNotResponding`:
      return {
        message: c.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: Cr(e, t) }),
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
        message: c.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: Cr(e, t) }),
        offersRetry: e === `launcherDataWriteFailed`,
      };
    case `driveCorrupt`:
    case `driveNoSymlinks`:
    case `filesStayDamaged`:
    case `folderNotWritable`:
    case `installPathIsLink`:
    case `buildNeedsNewerLauncher`:
    case `buildTooOld`:
      return {
        message: c.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: Cr(e, t) }),
        offersRetry: !1,
        ...(e === `folderNotWritable` && { offersFolderDialog: !0 }),
      };
    case `componentListUnavailable`:
    case `importedSelectionUnavailable`:
      return {
        message: c.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: Cr(e, t) }),
        offersRetry: e === `componentListUnavailable`,
      };
    case `notEntitled`:
      return {
        message: c.t(`games:toasts.downloadFailedWithCause`, { title: n, cause: Cr(e, t) }),
        offersRetry: !0,
      };
    case `generic`:
      return { message: c.t(`games:toasts.downloadFailed`, { title: n }), offersRetry: !1 };
  }
}
function Tr(e, t, n) {
  let r = n
    ? `games:toasts.downloadFailedDataDriveFull`
    : `games:toasts.downloadFailedDataDriveFullAlone`;
  return c.t(r, { title: e, drive: t });
}
function Er(e) {
  return de(), W((t) => (e && e in t.failed ? Sr(t.failed[e].reason) : null));
}
function Dr(e) {
  let t = W((t) => (e && e in t.failed ? t.failed[e].refusedBy : null));
  return z((e) => we(t, e.catalog));
}
var Or = `unknown`,
  kr = `Windows|Win64|Win32|Mac|MacOS|Linux|Android|IOS`,
  Ar = RegExp(`-(?:${kr})$`, `i`),
  jr = RegExp(`^(?:${kr})$`, `i`),
  Mr = /^\+\+[^+]+\+/;
function Nr(e) {
  if (!e) return null;
  let t = e.trim();
  if (!t || t.toLowerCase() === Or) return null;
  let n = t.replace(Mr, ``).replace(Ar, ``);
  return !n || jr.test(n) ? t : n;
}
var Pr = /^[0-9a-f]{32}$/i,
  Fr = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
  Ir = /^\+\+([^+]+)\+/;
function Lr(e) {
  return e ? Pr.test(e) || Fr.test(e) : !1;
}
function Rr(e) {
  return !!e?.title && !Lr(e.title);
}
function zr(e, t) {
  if (!Lr(e.appName)) return null;
  let { libraryItems: n, catalog: r, installedGames: i, liveVersion: a } = t,
    o = k(e),
    s = r[e.itemId],
    c = s?.mainGameItem?.id,
    l = c ? r[c] : void 0,
    u = i?.find((e) => k(e.appId) === o),
    d = a || u?.pendingVersion || u?.version || null,
    f = Nr(d);
  if (Rr(s)) return { product: s.title, version: f, imageUrl: le(s) ?? le(l), ownTitle: !0 };
  let p = Rr(l)
      ? []
      : [
          ...new Set(
            n
              ?.filter((t) => t.appId.namespaceId === e.namespaceId && k(t.appId) !== o)
              .map((e) => r[e.appId.itemId])
              .filter((e) => Rr(e) && !e.mainGameItem),
          ),
        ],
    m = Rr(l) ? l : p.length === 1 ? p[0] : void 0,
    h = d?.match(Ir)?.[1] ?? null;
  return { product: m?.title ?? h, version: f, imageUrl: le(m), ownTitle: !1 };
}
function Br(e, t) {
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
function Vr(e, t) {
  let { version: n, ownTitle: r } = e;
  return r && n ? t(`artifact.buildVersion`, { version: n }) : null;
}
function Hr(e, t, n) {
  let r = t.libraryItems?.find((t) => k(t.appId) === e)?.appId ?? Hn(e);
  if (!r) return null;
  let i = t.catalog[r.itemId]?.title;
  if (i && !Lr(i)) return i;
  let a = qe(r.namespaceId);
  if (a) return a;
  let o = zr(r, t);
  return o ? Br(o, n) : r.appName;
}
var Ur = i((e) => ({
    byApp: {},
    set: (t, n) => e((e) => (e.byApp[t] === n ? e : { byApp: { ...e.byApp, [t]: n } })),
  })),
  Wr = new Set();
function Gr(e, t) {
  let n = le(t ?? void 0);
  if (!n) return;
  let r = k(e);
  Wr.has(r) ||
    Ur.getState().byApp[r] ||
    (Wr.add(r),
    F(`prefetch_hero`, { hero: { url: n, md5: null } })
      .then((e) => {
        e?.localUrl && Ur.getState().set(r, e);
      })
      .catch(() => {})
      .finally(() => {
        Wr.delete(r);
      }));
}
function Kr(e, t) {
  let n = le(t ?? void 0);
  if (!n) return;
  let r = k(e);
  Wr.has(r) ||
    Ur.getState().byApp[r] ||
    (Wr.add(r),
    F(`get_hero`, { hero: { url: n, md5: null } })
      .then((e) => {
        e?.localUrl && Ur.getState().set(r, e);
      })
      .catch(() => {})
      .finally(() => {
        Wr.delete(r);
      }));
}
function qr(e) {
  return e?.clientPresent && e.gameInstalled ? `play` : `install`;
}
function Jr(e) {
  return e === `play` ? `launch` : `install`;
}
function Yr(e) {
  return e === `play`
    ? `partner:toasts.acquisitionStartedForPlay`
    : `partner:toasts.acquisitionStarted`;
}
function Xr() {
  let e = ye((e) => e.addToast),
    t = (0, G.useCallback)((e) => {
      V.cancelPartnerClientAcquisition(e)
        .then((e) => {
          e.status === `error` &&
            a(
              `warn`,
              `Library.Partner.AcquisitionCancelFailed`,
              `cancel_partner_client_acquisition failed`,
              { ...M(e.error), context: { error: e.error } },
            );
        })
        .catch((e) => {
          a(
            `warn`,
            `Library.Partner.AcquisitionCancelFailed`,
            `cancel_partner_client_acquisition threw`,
            { ...M(e), context: { error: e } },
          );
        });
    }, []),
    n = (0, G.useCallback)(
      (t, n) => {
        let r = k(t.appId),
          i = R(r);
        if ((Le.getState().endAwaiting(r), i)) {
          let r = mt[i.provider],
            a = z.getState().catalog[t.appId.itemId];
          e(c.t(`partner:toasts.waitEnded`, { client: r, title: n }), `info`, 6e3, {
            gameName: n,
            imageUrl: A(a) ?? void 0,
          });
        }
        F(`end_partner_install_wait`, { appId: t.appId, reason: `user` })
          .then((e) => {
            e && Le.getState().upsertTitle(r, e);
          })
          .catch((e) => {
            a(`warn`, `Library.Partner.PostWaitReadFailed`, `end_partner_install_wait failed`, {
              ...M(e),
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
          o = R(a);
        if (!o) return !1;
        let s = mt[o.provider],
          l = z.getState().catalog[n.appId.itemId],
          u = A(l) ?? void 0;
        if (!o.platformSupported || o.stateUndeterminable) return !0;
        if (o.accountLinkRequired) return Zr(o.provider, { addToast: e, client: s }), !0;
        if (o.redemptionRequired)
          return (
            ti({ addToast: e, appId: n.appId, appIdKey: a, client: s, title: r, imageUrl: u }), !0
          );
        if (!Le.getState().beginRequest(a)) return !0;
        let d = {
          addToast: e,
          client: s,
          title: r,
          imageUrl: u,
          appId: n.appId,
          appIdKey: a,
          intent: i,
          onAcquire: () => {
            F(`begin_partner_client_acquisition`, { appId: n.appId, action: Jr(i) }).catch((e) => {
              ci(e, { ...d, phase: `acquisition` });
            });
          },
        };
        return (
          (async () => {
            try {
              if (!o.clientPresent) {
                try {
                  await F(`begin_partner_client_acquisition`, { appId: n.appId, action: Jr(i) });
                } catch (e) {
                  ci(e, { ...d, phase: `acquisition` });
                  return;
                }
                e(c.t(Yr(i), { client: s, title: r }), `info`, 12e3, {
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
              ci(e, { ...d, phase: `handoff` });
            } finally {
              Le.getState().endRequest(a);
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
async function Zr(e, t) {
  let n = await V.openPartnerAccountLink(e, {
    lang: c.language,
    successHeading: c.t(`partner:browserPage.successTitle`),
    successBody: c.t(`partner:browserPage.successBody`),
    errorHeading: c.t(`partner:browserPage.errorTitle`),
    errorBody: c.t(`partner:browserPage.errorBody`),
  });
  n.status === `error` &&
    (a(
      `warn`,
      `Library.Partner.AccountLinkOpenFailed`,
      `Failed to open the partner account-linking page`,
      { ...M(n.error), provider: e, context: { error: O(n.error) } },
    ),
    t.addToast(c.t(`partner:toasts.accountLinkOpenFailed`, { client: t.client }), `error`));
}
function Qr(e, t) {
  (!t.accountLinkRequired || t.accountLinkUndetermined) &&
    Le.getState().upsertTitle(e, { ...t, accountLinkRequired: !0, accountLinkUndetermined: !1 });
}
async function $r(e) {
  let { addToast: t, appIdKey: n, title: r, imageUrl: i } = e,
    a = R(n);
  (a ||= (await nt(), R(n))), a && Qr(n, a);
  let o = a?.provider ?? null;
  t(
    o
      ? c.t(`partner:toasts.accountNotLinked`, { client: mt[o] })
      : c.t(`partner:toasts.accountNotLinkedUnknownClient`),
    `error`,
    15e3,
    {
      gameName: r,
      imageUrl: i,
      actionLabel: c.t(`partner:actions.linkAccount`),
      actionHandler: () => {
        ei(R(n)?.provider ?? o, t);
      },
    },
  );
}
async function ei(e, t) {
  e
    ? await Zr(e, { addToast: t, client: mt[e] })
    : t(c.t(`partner:toasts.accountLinkUnresolved`), `error`, 1e4);
}
async function ti(e) {
  let { addToast: t, appId: n, appIdKey: r, client: i, title: o, imageUrl: s } = e;
  if (!Le.getState().beginRequest(r)) return;
  let l = { gameName: o, imageUrl: s };
  try {
    let e = await V.redeemPartnerCodes(n);
    e.status === `error`
      ? ai(e.error, { addToast: t, client: i, title: o, toastOptions: l })
      : ni(e.data, { addToast: t, client: i, title: o, toastOptions: l });
  } catch (e) {
    a(`warn`, `Library.Partner.RedemptionFailed`, `redeem_partner_codes threw`, {
      ...M(e),
      context: { error: O(e) },
    }),
      t(c.t(`partner:toasts.redeemFailedGeneric`, { client: i }), `error`, 1e4, l);
  } finally {
    await nt(), Le.getState().endRequest(r);
  }
}
function ni(e, { addToast: t, client: n, toastOptions: r }) {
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
      let i = ii(e.failedItems);
      t(c.t(`partner:toasts.redeemPartial`, { client: n, items: i }), `error`, 12e3, r);
      return;
    }
    default:
      e.outcome, t(c.t(`partner:toasts.redeemFailedGeneric`, { client: n }), `error`, 1e4, r);
  }
}
function ri(e) {
  let t = e.appId.split(`:`)[1];
  return (
    (t ? z.getState().catalog[t]?.title : void 0) ||
    e.title ||
    c.t(`partner:toasts.redeemUnnamedItem`)
  );
}
function ii(e) {
  let t = [...new Set(e.map(ri))];
  return new Intl.ListFormat(c.language, { type: `conjunction` }).format(t);
}
function ai(e, { addToast: t, client: n, title: r, toastOptions: i }) {
  let o = j(e) ? e.code : null;
  o === `AUTH_ERROR`
    ? t(c.t(`partner:toasts.signInRequired`, { client: n, title: r }), `error`, 1e4, i)
    : (o !== `PARTNER_REDEMPTION_FAILED` &&
        a(
          `warn`,
          `Library.Partner.RedemptionFailed`,
          `redeem_partner_codes returned an unexpected error`,
          { ...M(e), context: { error: O(e) } },
        ),
      t(c.t(`partner:toasts.redeemFailedGeneric`, { client: n }), `error`, 1e4, i));
}
function oi(e, t) {
  (!t.redemptionRequired || t.accountLinkRequired || t.accountLinkUndetermined) &&
    Le.getState().upsertTitle(e, {
      ...t,
      redemptionRequired: !0,
      accountLinkRequired: !1,
      accountLinkUndetermined: !1,
    });
}
async function si(e) {
  let { addToast: t, appId: n, appIdKey: r, title: i, imageUrl: a } = e,
    o = R(r);
  (o ||= (await nt(), R(r))), o && oi(r, o);
  let s = (e) => mt[e?.provider ?? `ubisoftConnect`];
  t(c.t(`partner:toasts.redemptionRequired`, { client: s(o) }), `error`, 15e3, {
    gameName: i,
    imageUrl: a,
    actionLabel: c.t(`partner:actions.redeem`),
    actionHandler: () => {
      ti({ addToast: t, appId: n, appIdKey: r, client: s(R(r) ?? o), title: i, imageUrl: a });
    },
  });
}
function ci(e, t) {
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
    f = j(e) ? e.code : null,
    p = { gameName: i, imageUrl: a };
  switch (f) {
    case `PARTNER_CLIENT_MISSING`:
      n(c.t(Yr(u), { client: r, title: i }), `info`, 12e3, {
        ...p,
        actionLabel: c.t(`partner:actions.getClient`, { client: r }),
        actionHandler: o,
      });
      return;
    case `PARTNER_ACCOUNT_NOT_LINKED`:
      $r({ addToast: n, appIdKey: l, title: i, imageUrl: a });
      return;
    case `PARTNER_REDEMPTION_REQUIRED`:
      si({ addToast: n, appId: s, appIdKey: l, title: i, imageUrl: a });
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
    case `GAME_NOT_OWNED`:
    case `OWNERSHIP_UNVERIFIED`:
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
var li = new Map(),
  ui = 3e5;
function di(e) {
  let t = k(e),
    { setUpdating: n, clearUpdating: r } = xe.getState();
  n(t);
  let i = li.get(t);
  i && clearTimeout(i),
    li.set(
      t,
      setTimeout(() => {
        r(t), li.delete(t);
      }, ui),
    );
}
function fi(e) {
  xe.getState().clearUpdating(e);
  let t = li.get(e);
  t && clearTimeout(t), li.delete(e);
}
function pi() {
  let e = ye((e) => e.addToast),
    t = xe((e) => e.updatingGames),
    n = (0, G.useCallback)(
      async (t, r) => {
        let i = k(t),
          { setUpdating: a, clearUpdating: o } = xe.getState();
        if (xe.getState().updatingGames.has(i)) return;
        a(i), B.getState().setOptimistic(i, `updating`);
        let s = li.get(i);
        s && clearTimeout(s),
          li.set(
            i,
            setTimeout(() => {
              o(i), li.delete(i);
            }, ui),
          );
        try {
          let e = await F(`update_game`, { appId: t });
          l(`User.GameUpdateStarted`, { ...ge(t), operation_id: e ?? null }), e ?? fi(i);
        } catch (a) {
          o(i), B.getState().clearOptimistic(i);
          let s = li.get(i);
          if (
            (s && clearTimeout(s),
            li.delete(i),
            gt(a, { appId: t, action: `update`, continue: () => n(t, r) }))
          )
            return;
          let l = j(a)
              ? E(a, c.getFixedT(null, `errors`))
              : a instanceof Error
                ? a.message
                : c.t(`games:toasts.unknownError`),
            u = A(z.getState().catalog[t.itemId]) ?? void 0;
          e(c.t(`games:toasts.updateFailed`, { title: r, message: l }), `error`, 1e4, {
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
var mi = i((e) => ({ appId: null, open: (t) => e({ appId: t }), close: () => e({ appId: null }) })),
  hi = `fortnite-linux-unavailable`,
  gi = `https://www.epicgames.com/help/fortnite-battle-royale-c-34254770/gameplay-c-33726977/can-i-play-fortnite-on-linux-a22610900`,
  _i = `https://www.easy.ac/support/articles#linux-setup`,
  vi = `fn`;
function yi(e, t, n, r) {
  return t === `Linux` && e.namespaceId === vi && (n || r.has(k(e)));
}
function bi() {
  let e = de(),
    t = ft(hi, !0),
    n = xt();
  return (0, G.useCallback)((r) => yi(r, e, t, n), [e, t, n]);
}
function xi() {
  let e = de(),
    t = ft(hi, !0),
    n = xt(),
    r = bt((e) => e.readiness);
  return (0, G.useCallback)(
    (i, { onContinue: o, final: s = !1 } = {}) => {
      if (yi(i, e, t, n))
        return (
          a(
            `debug`,
            `Compat.FortniteLinuxInstallIntercepted`,
            `Install of a Fortnite-family item on Linux intercepted; showing the not-available notice`,
            { app_id: k(i) },
          ),
          mi.getState().open(i),
          !0
        );
      if (e === `Linux` && !t && i.namespaceId === vi) {
        if (r === null || r.length === 0) return !1;
        let e = bt.getState();
        if (!o) {
          let t = k(i);
          if (s ? e.takeContinued(t) : e.peekContinued(t)) return !1;
        }
        return (
          a(
            `debug`,
            `Compat.FortniteEacInstallIntercepted`,
            `Install of a Fortnite-family item on Linux intercepted; showing the EAC readiness warning`,
            { app_id: k(i), count: r.length },
          ),
          e.open({ appId: i, action: `install`, failed: r, onContinue: o }),
          !0
        );
      }
      return !1;
    },
    [e, t, n, r],
  );
}
function Si(e, t) {
  return e && !Ke(t.namespaceId);
}
async function Ci(e, t) {
  try {
    await F(`create_desktop_shortcut`, { appId: e, title: t });
  } catch (t) {
    a(`warn`, `Install.ShortcutCreateFailed`, `create_desktop_shortcut failed`, {
      ...M(t),
      app_id: k(e),
      context: { error: O(t) },
    });
  }
}
function wi(e) {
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
var Ti = (e) => e,
  Ei = (e) => e;
function Di(e, t, n) {
  let r = new Set(t),
    i = n?.baseDownloadSize ?? 0,
    a = n?.baseInstallSize ?? 0;
  for (let t of e)
    r.has(t.uniqueId) &&
      (t.downloadSize != null && (i += t.downloadSize),
      t.installSize != null && (a += t.installSize));
  return { downloadSize: i, installSize: a };
}
function Oi(e) {
  return e.requires ?? [];
}
function ki(e, t) {
  return e.filter((e) => Oi(e).includes(t));
}
function Ai(e, t, n) {
  let r = [...n];
  for (; r.length > 0; ) {
    let n = r.pop();
    if (t.has(n)) continue;
    let i = e.get(n);
    i && (t.add(n), r.push(...Oi(i)));
  }
}
function ji(e, t) {
  let n = new Map(e.map((e) => [e.uniqueId, e])),
    r = new Set();
  return Ai(n, r, t), r;
}
function Mi(e) {
  let t = e.filter((e) => e.isRequired || e.isDefaultSelected).map((e) => e.uniqueId);
  return Array.from(ji(e, t), Ti);
}
function Ni(e, t) {
  let n = new Set(e),
    r = [];
  for (let e of t)
    if (n.has(e.uniqueId))
      for (let t of e.tags) {
        let e = Ei(t);
        r.includes(e) || r.push(e);
      }
  return r;
}
var Pi = ``;
function Fi(e, t) {
  if (!t || t.length === 0) return null;
  let n = new Set(t.filter((e) => e !== Pi)),
    r = Ii(e),
    i = new Set();
  for (let t of e) {
    let e = t.tags.filter((e) => e !== Pi && !r.has(e)),
      a = e.length > 0 ? e : t.tags;
    (t.isRequired || a.some((e) => n.has(e))) && i.add(t.uniqueId);
  }
  return i;
}
function Ii(e) {
  let t = new Map();
  for (let n of e) for (let e of new Set(n.tags)) e !== Pi && t.set(e, (t.get(e) ?? 0) + 1);
  return new Set([...t].filter(([, e]) => e > 1).map(([e]) => e));
}
function Li(e, t) {
  return ji(e, t ?? e.filter((e) => e.isRequired).map((e) => e.uniqueId));
}
function Ri(e, t, n) {
  let r = new Set(t),
    i = new Map(e.map((e) => [e.uniqueId, e]));
  if (r.has(n)) {
    let t = [n];
    for (; t.length > 0; ) {
      let n = t.pop();
      if (r.delete(n)) for (let i of ki(e, n)) r.has(i.uniqueId) && t.push(i.uniqueId);
    }
    return r;
  }
  return Ai(i, r, [n]), r;
}
function zi(e) {
  return e.some(
    (e) =>
      e.logic?.requiredRule != null ||
      e.logic?.invisibleSelectedExpression != null ||
      e.logic?.defaultSelectedExpression != null ||
      (e.invisible && (e.logic?.contentErrors.length ?? 0) > 0),
  );
}
function Bi(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return Array.isArray(t.selected) && Array.isArray(t.locked) && Array.isArray(t.tags);
}
function Vi(e) {
  return e.tags.map(Ei);
}
function Hi(e, t) {
  if (!t?.hasRules) return e;
  let n = new Map(t.rowSizes.map((e) => [e.componentId, e]));
  return e.map((e) => {
    if (e.invisible) return { ...e, installSize: null, downloadSize: null };
    let t = n.get(e.uniqueId);
    return t ? { ...e, installSize: t.installSize, downloadSize: t.downloadSize } : e;
  });
}
function Ui(e) {
  return !e?.hasRules || e.installSize == null || e.downloadSize == null
    ? null
    : { downloadSize: e.downloadSize, installSize: e.installSize };
}
function Wi(e) {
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
function Gi(e, t) {
  let n = new Set(t);
  return e
    .filter((e) => e.logic?.isGroup && e.isRequired)
    .filter((t) => !e.some((e) => e.logic?.parentId === t.uniqueId && n.has(e.uniqueId)))
    .map((e) => e.uniqueId);
}
function Ki(e) {
  return e.logic?.isGroup === !0 && e.tags.every((e) => e === Pi);
}
function qi(e, t, n, r) {
  return n?.hasRules && !r ? Vi(n) : Ni(Array.from(e), t);
}
function Ji(e, t) {
  return e !== null && t > 0 && e < t;
}
async function Yi(e) {
  try {
    let t = await F(`get_disk_free_space`, { path: e });
    return typeof t == `number` && Number.isFinite(t) ? t : null;
  } catch {
    return null;
  }
}
async function Xi(e) {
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
    let { installSize: e } = Di(n, r, i);
    return e > 0 ? e : null;
  }
  try {
    let e = await a.fetchQuery({
      queryKey: Ge.game(t, null),
      queryFn: () =>
        F(`get_manifest_info`, { appId: t, selectedTags: null, purpose: `quick_install` }),
      staleTime: Ve,
    });
    return e.installSize > 0 ? e.installSize : null;
  } catch {
    return null;
  }
}
function Zi(e) {
  let t,
    n = new Promise((e) => {
      t = setTimeout(() => {
        $i(`timeout`), e(0);
      }, Qi);
    });
  return Promise.race([ea(e), n]).finally(() => clearTimeout(t));
}
var Qi = 3e3;
function $i(e, t) {
  a(`warn`, `Install.PluginSpaceUnchecked`, `engine plugin sizes not counted in space check`, {
    ...(t === void 0 ? {} : M(t)),
    context: { reason: e },
  });
}
async function ea(e) {
  try {
    let t = await V.listEnginePlugins(e);
    if (t.status !== `ok`) return $i(`listFailed`), 0;
    let n = t.data.filter((e) => e.kind === `seeded`);
    if (n.length === 0) return 0;
    let [r, i] = await Promise.all([
      H(V.getAppConfiguration(e)).catch(() => null),
      V.getDlcManifestSizes(
        e,
        n.map((e) => e.appId),
      ),
    ]);
    if (i.status !== `ok`) return $i(`sizesFailed`), 0;
    let a = new Map((r ?? []).map((e) => [k(e.appId), e.shouldBeInstalled])),
      o = new Map(i.data.map((e) => [k(e.appId), e])),
      s = 0,
      c = !1;
    for (let e of n) {
      let t = k(e.appId);
      if (!(a.get(t) ?? e.defaultSelected)) continue;
      let n = o.get(t);
      n?.status === `AVAILABLE` && n.installSize ? (s += n.installSize) : (c = !0);
    }
    return c && $i(`sizeUnavailable`), s;
  } catch (e) {
    return $i(`lookupThrew`, e), 0;
  }
}
var ta = new Set([`queued`, `updating`]);
function na(e) {
  return !e || me(e) ? !1 : (e.categories ?? []).some((e) => e.path === `applications`);
}
function ra(e, t) {
  return (n) => {
    let r = t[n.itemId];
    return (
      n.namespaceId === e.namespaceId &&
      n.itemId !== e.itemId &&
      r?.mainGameItem?.id === e.itemId &&
      na(r)
    );
  };
}
function ia(e) {
  return e !== void 0 && ta.has(e);
}
function aa(e) {
  let t = W.getState();
  return !ia(B.getState().states.get(k(e))) || lt(t, e)
    ? null
    : ut(t.queueTopology, ra(e, z.getState().catalog));
}
function oa(e, t, n, r) {
  if (ia(t)) return ct(n, ra(e, r));
}
var sa = new Map();
function ca(e, t) {
  let n = sa.get(e);
  if (n) {
    let r = n.inFlightSince !== null && t - n.inFlightSince < 3e4;
    if (r || t - n.lastPressAt < 1e3)
      return (
        (n.lastPressAt = t),
        n.ignoring ||
          ((n.ignoring = !0),
          a(
            `debug`,
            `Download.ControlPressIgnored`,
            `Ignoring Pause/Resume presses that come faster than the last one settles`,
            { app_id: e, context: { inFlight: r } },
          )),
        null
      );
  }
  let r = { inFlightSince: t, lastPressAt: t, ignoring: !1 };
  return sa.set(e, r), r;
}
async function la(e, t) {
  let n = ca(e, performance.now());
  if (n)
    try {
      await t();
    } finally {
      n.inFlightSince = null;
    }
}
var ua = { byApp: (e) => [`gameSettings`, e] };
function da(e) {
  return Ce({
    queryKey: ua.byApp(e ? k(e) : ``),
    queryFn: e
      ? async () => {
          let t = await V.getGameSettings(e);
          return t.status === `error`
            ? (a(`warn`, `Library.GameSettingsReadFailed`, `read failed; treating as unset`, {
                ...M(t.error),
                context: { err: O(t.error) },
              }),
              null)
            : (t.data ?? null);
        }
      : he,
    staleTime: 3e5,
  });
}
function fa(e) {
  return Ke(e.appId.namespaceId);
}
async function pa(e, t, n) {
  try {
    let n = await V.setGameSettings(e, {
      autoUpdate: t.autoUpdate,
      priorityDownload: !1,
      additionalCommandsEnabled: !1,
      additionalCommands: ``,
    });
    if (n.status === `error`) throw n.error;
  } catch (e) {
    a(`debug`, `Install.GameSettingsSaveFailed`, `Failed to persist per-game settings`, {
      ...M(e),
      context: { error: e },
    });
    return;
  }
  await n.invalidateQueries({ queryKey: ua.byApp(k(e)) });
}
var ma = Symbol(`malformed reply`);
function ha(e, t, n) {
  let r = n === ma;
  a(`warn`, `Install.SelectionResolveFailed`, e, {
    ...(r ? {} : M(n)),
    app_id: t,
    context: { error: r ? `malformed reply` : O(n) },
  });
}
var ga = `resolve_sd_selection failed for quick install`;
async function _a(e, t) {
  let n;
  try {
    n = await t.fetchQuery({
      queryKey: Ue.game(e.appId),
      queryFn: () => F(`get_selective_download_info`, { appId: e.appId, purpose: `quick_install` }),
      staleTime: Ve,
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
  let a = await va(e);
  if (a)
    return {
      components: r,
      selectedIds: Array.from(ji(r, a.selected)),
      selectedTags: Vi(a),
      hasSelectiveDownload: i,
      sdInfo: n,
      resolvedSizes: Ui(a),
      groupErrors: [...a.groupErrors],
    };
  let o = Mi(r);
  return {
    components: r,
    selectedIds: o,
    selectedTags: Ni(o, r),
    hasSelectiveDownload: i,
    sdInfo: n,
    resolvedSizes: null,
    groupErrors: Gi(r, o),
  };
}
async function va(e) {
  try {
    let t = await V.resolveSdSelection(e.appId, null);
    if (t.status === `ok` && Bi(t.data)) return t.data;
    ha(ga, k(e.appId), t.status === `error` ? t.error : ma);
  } catch (t) {
    ha(ga, k(e.appId), t);
  }
  return null;
}
function ya(e, t, n, r) {
  if (t?.mainGameItem?.id !== n) return !1;
  if (!N(t)) return !0;
  let i = r.get(k(e.appId));
  return i !== void 0 && i !== `canInstall`;
}
function ba(e, t, n) {
  let r = new Map();
  for (let i of e) {
    let e = t[i.appId.itemId],
      a = e?.mainGameItem?.id;
    if (!a || !ya(i, e, a, n)) continue;
    let o = r.get(a);
    o ? o.push(i) : r.set(a, [i]);
  }
  return r;
}
function xa(e, t, n, r) {
  let i = n[e.appId.itemId]?.id;
  return i ? t.filter((e) => ya(e, n[e.appId.itemId], i, r)) : [];
}
function Sa(e, t, n) {
  let r = n[e.appId.itemId]?.mainGameItem?.id;
  return r ? (t.find((e) => n[e.appId.itemId]?.id === r) ?? null) : null;
}
function Ca(e, t, n, r, i) {
  if (!me(n[e.appId.itemId])) return !1;
  let a = Sa(e, t, n);
  if (!a) return !1;
  let o = k(a.appId);
  return !r.has(o) && i(o) === `canInstall`;
}
function wa(e) {
  return (
    e.getQueryData(je) !== void 0 &&
    e.getQueryData(We.installed) !== void 0 &&
    B.getState().hydrated
  );
}
function Ta(e, t) {
  let n = t.getQueryData(je)?.library.items,
    r = t.getQueryData(We.installed);
  if (!n || !r || !B.getState().hydrated) return !1;
  let i = new Set(r.map((e) => k(e.appId)));
  return Ca(e, n, z.getState().catalog, i, Xe);
}
function Ea(e, t) {
  return j(e) && e.code === `PROCESS_RUNNING_FROM_FOLDER` && e.processName
    ? c.t(`games:toasts.uninstallProgramRunning`, { title: t, process: e.processName })
    : j(e) && e.code === `FILES_IN_USE`
      ? c.t(`games:toasts.uninstallFilesInUse`, { title: t })
      : c.t(`games:toasts.uninstallFailed`, {
          title: t,
          message: E(e, c.getFixedT(null, `errors`)),
        });
}
async function Da(e, t) {
  let n = await V.getDlcManifestSizes(e, t);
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
var Oa = new Map(),
  ka = 3e4;
function Aa(e) {
  let t = Oa.get(e);
  t && (t.replaced = !0);
  let n = { startedAt: performance.now(), replaced: !1 };
  return (
    Oa.set(e, n),
    {
      isCurrent: () => !n.replaced,
      release: () => {
        Oa.get(e) === n && Oa.delete(e);
      },
    }
  );
}
function ja(e) {
  let t = Oa.get(e);
  if (t) {
    let n = Math.round(performance.now() - t.startedAt);
    if (n < ka)
      return (
        a(
          `debug`,
          `Install.QuickInstallAlreadyRunning`,
          `Ignoring a one-click install press while an earlier request has not reached the queue`,
          { app_id: e },
        ),
        null
      );
    a(
      `warn`,
      `Install.QuickInstallStuck`,
      `An earlier install request never reached the queue; letting this press through`,
      { app_id: e, duration_ms: n },
    );
  }
  return Aa(e);
}
function Ma(e) {
  return Aa(e);
}
function Na(e, t, n) {
  if (n) return n;
  let r = lt(W.getState(), t) ?? aa(t);
  return r || a(`debug`, e, `No operation holds the app; nothing to act on`, { app_id: k(t) }), r;
}
function Pa({ addToast: e, appId: t, title: n, kept: r }) {
  let i = A(z.getState().catalog[t.itemId]) ?? void 0;
  e(c.t(`games:toasts.uninstallKeptFiles`, { title: n, count: r.fileCount }), `info`, 1e4, {
    gameName: n,
    imageUrl: i,
    actionLabel: c.t(`games:toasts.uninstallKeptFilesAction`),
    actionHandler: () => {
      F(`open_ue_engine_dir`, { path: r.folder }).catch((e) => {
        a(`warn`, `Engines.FolderOpenFailed`, `open_ue_engine_dir failed`, M(e));
      });
    },
    userInitiated: !0,
  });
}
function Fa() {
  let e = Se(),
    t = ye((e) => e.addToast),
    n = W((e) => e.removeActiveDownload),
    r = W((e) => e.removeFromCompleted),
    i = xi(),
    o = (0, G.useCallback)(
      async (e, s, u, d) => {
        let f = z.getState().catalog[e.appId.itemId],
          p = ue(e, f),
          m = A(f) ?? void 0;
        Gr(e.appId, f);
        let h = k(e.appId);
        if (R(h))
          return (
            a(
              `debug`,
              `Install.PartnerTitleRefused`,
              `Refusing to install a partner-managed title through the Epic path; route it through usePartnerActions.`,
              { app_id: h },
            ),
            !1
          );
        if (i(e.appId, { final: !0 })) return !1;
        B.getState().setOptimistic(h, `queued`), r(e.appId), gr({ kind: `removed`, keys: [h] });
        try {
          let t = await wi({
            appId: e.appId,
            installPath: s || null,
            selectedTags: u,
            secondaryActions: d?.secondaryActions,
            operationId: d?.operationId,
            surface: d?.surface,
          });
          return (
            l(`User.GameInstallStarted`, {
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
            (B.getState().clearOptimistic(h),
            n(e.appId),
            j(r) && r.code === `FORTNITE_LINUX_UNAVAILABLE`)
          )
            return !1;
          if (j(r) && r.code === `PARTNER_ACCOUNT_NOT_LINKED`)
            return $r({ addToast: t, appIdKey: h, title: p, imageUrl: m }), !1;
          if (j(r) && r.code === `PARTNER_REDEMPTION_REQUIRED`)
            return si({ addToast: t, appId: e.appId, appIdKey: h, title: p, imageUrl: m }), !1;
          if (j(r) && r.code === `PARTNER_INSTALLER_ELEVATION_DECLINED`)
            return (
              t(c.t(`partner:toasts.elevationDeclinedUnknownClient`), `info`, 1e4, {
                gameName: p,
                imageUrl: m,
                userInitiated: !0,
              }),
              !1
            );
          if (j(r) && r.code === `ALREADY_INSTALLING`)
            return (
              t(c.t(`games:toasts.alreadyInstalling`, { title: p }), `error`, 1e4, {
                gameName: p,
                imageUrl: m,
                targetRoute: `/downloads`,
                userInitiated: !0,
              }),
              !1
            );
          if (j(r) && r.code === `INSTALL_LOCATION_OCCUPIED`)
            return (
              t(c.t(`games:toasts.installLocationOccupied`, { title: p }), `error`, 1e4, {
                gameName: p,
                imageUrl: m,
                userInitiated: !0,
              }),
              !1
            );
          if (j(r) && r.code === `INSTALL_LOCATION_UNAVAILABLE`)
            return (
              t(c.t(`games:toasts.installLocationUnavailable`, { title: p }), `error`, 1e4, {
                gameName: p,
                imageUrl: m,
                userInitiated: !0,
                actionLabel: c.t(`common:actions.retry`),
                actionHandler: () =>
                  void o(e, s, u, { secondaryActions: d?.secondaryActions, surface: d?.surface }),
              }),
              !1
            );
          let i = j(r) ? r.message : String(r),
            a;
          a =
            j(r) && r.code === `INSTALL_FOLDER_NOT_WRITABLE`
              ? c.t(`games:toasts.installLocationNotWritable`, { title: p })
              : /install location is unavailable/i.test(i)
                ? c.t(`games:toasts.installLocationUnavailable`, { title: p })
                : c.t(`games:toasts.installFailed`, {
                    title: p,
                    message: r instanceof Error ? r.message : E(r, c.getFixedT(null, `errors`)),
                  });
          let l =
            j(r) &&
            (r.code === `INSTALL_SELECTION_MATCHED_NOTHING` || r.code === `ARTIFACT_NOT_RELEASED`);
          return (
            t(a, `error`, 1e4, {
              gameName: p,
              imageUrl: m,
              userInitiated: !0,
              ...(l
                ? {}
                : {
                    actionLabel: c.t(`common:actions.retry`),
                    actionHandler: () =>
                      void o(e, s, u, {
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
      [n, r, t, i],
    ),
    s = (0, G.useCallback)(
      async (n, r, s) => {
        if (i(n.appId)) return { status: `failed` };
        let l = z.getState().catalog[n.appId.itemId],
          u = ue(n, l);
        if (me(l) && (!wa(e) || Ta(n, e)))
          return { status: `needsDialog`, reason: `launchableAddon` };
        let d;
        try {
          d = await F(`get_settings`);
        } catch (e) {
          return (
            t(
              c.t(`games:toasts.installFailed`, {
                title: u,
                message: E(e, c.getFixedT(null, `errors`)),
              }),
              `error`,
              1e4,
              { userInitiated: !0 },
            ),
            { status: `failed` }
          );
        }
        let f = Et(
          n.appId,
          d,
          Ke(n.appId.namespaceId) ? await Ze(e) : [],
          fe.getState().installDirDefaults,
        );
        if (Ke(n.appId.namespaceId)) {
          let e = await F(`check_install_location_writable`, { path: f }).catch(
            (e) => (
              a(
                `warn`,
                `Install.LocationCheckFailed`,
                `writability check failed; installing anyway`,
                { ...M(e), app_id: k(n.appId), context: { error: e } },
              ),
              null
            ),
          );
          if (e === `notWritable` || e === `unavailable`)
            return { status: `needsDialog`, reason: `locationNotWritable` };
        }
        let p = await _a(n, e);
        if (!p) return { status: `needsDialog`, reason: `componentsUnavailable` };
        if (p.groupErrors.length > 0)
          return { status: `needsDialog`, reason: `requiredGroupEmpty` };
        let m = n.appId.namespaceId === `ue` ? Zi(n.appId) : Promise.resolve(0),
          h = await Xi({
            appId: n.appId,
            components: p.components,
            selectedIds: p.selectedIds,
            sdInfo: p.sdInfo,
            resolvedInstallSize: p.resolvedSizes?.installSize,
            queryClient: e,
          });
        if (h === null) return { status: `needsDialog`, reason: `sizeUnavailable` };
        let g = r?.withAddons ?? [],
          _ = g.length > 0 ? await Da(n.appId, g) : 0;
        if (_ === null) return { status: `needsDialog`, reason: `sizeUnavailable` };
        let v = await m;
        if (Ji(await Yi(f), h + _ + v))
          return { status: `needsDialog`, reason: `insufficientSpace` };
        if (!s.isCurrent()) return { status: `alreadyRunning` };
        if (g.length > 0) {
          let e = await V.setAppConfiguration(
            n.appId,
            g.map((e) => ({ appId: e, shouldBeInstalled: !0 })),
            !1,
          );
          e.status === `error` &&
            a(
              `warn`,
              `Install.AddonSelectionSaveFailed`,
              `Failed to save add-ons for quick install`,
              { ...M(e.error), context: { error: e.error } },
            );
        }
        if (!s.isCurrent()) return { status: `alreadyRunning` };
        fa(n) && (await pa(n.appId, { autoUpdate: !1 }, e));
        let y =
          pt.getState().desktopShortcutOnInstall &&
          Si(fe.getState().supportsDesktopShortcut, n.appId);
        if (!s.isCurrent()) return { status: `alreadyRunning` };
        let b = o(n, f, p.selectedTags, {
          createShortcut: y,
          hasSelectiveDownload: p.hasSelectiveDownload,
          secondaryActions: g,
          surface: r?.surface,
        });
        s.release();
        let x = await b;
        return x && y && (await Ci(n.appId, u)), x ? { status: `started` } : { status: `failed` };
      },
      [e, o, t, i],
    ),
    u = (0, G.useCallback)(
      async (e, t) => {
        let n = ja(k(e.appId));
        if (!n) return { status: `alreadyRunning` };
        try {
          let r = await s(e, t, n);
          return n.isCurrent()
            ? r
            : (a(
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
      [s],
    ),
    d = (0, G.useCallback)(
      async (t, n) => {
        let r = Na(`Download.PauseFailed`, t, n);
        if (!r) return;
        let i = k(t);
        B.getState().setOptimistic(i, `paused`), l(`User.DownloadPauseRequested`, ge(t));
        try {
          await F(`pause_download`, { operationId: r });
        } catch (t) {
          B.getState().clearOptimistic(i),
            a(`debug`, `Download.PauseFailed`, `Pause failed`, { ...M(t), context: { error: t } }),
            setTimeout(() => {
              e.invalidateQueries({ queryKey: We.installed });
            }, 2e3);
        }
      },
      [e],
    ),
    f = (0, G.useCallback)(
      async (n, r) => {
        let i = Na(`Download.ResumeFailed`, n, r);
        if (!i) return;
        let o = k(n),
          s = B.getState().states.get(o),
          u = s === `updating` || s === `update` || xe.getState().updatingGames.has(o);
        B.getState().setOptimistic(o, u ? `updating` : `installing`),
          l(`User.DownloadResumeRequested`, ge(n));
        try {
          await F(`resume_download`, { operationId: i });
        } catch (r) {
          if (
            (B.getState().clearOptimistic(o),
            a(`debug`, `Download.ResumeFailed`, `Resume failed`, {
              ...M(r),
              context: { error: r },
            }),
            j(r) && r.code !== `FORTNITE_LINUX_UNAVAILABLE`)
          ) {
            let e = z.getState().catalog[n.itemId],
              i = E(r, c.getFixedT(null, `errors`)),
              a = e?.title ?? ``;
            t(
              u
                ? c.t(`games:toasts.updateFailed`, { title: a, message: i })
                : c.t(`games:toasts.installFailed`, { title: a, message: i }),
              `error`,
              1e4,
              { imageUrl: A(e) ?? void 0, userInitiated: !0 },
            );
          }
          setTimeout(() => {
            e.invalidateQueries({ queryKey: We.installed });
          }, 2e3);
        }
      },
      [t, e],
    ),
    p = (0, G.useCallback)(
      async (e, n) => {
        let r = k(e),
          i = W.getState().failed[r];
        l(`User.InstallResumeRequested`, {
          ...ge(e),
          cause: i ? Sr(i.reason) : null,
          surface: n ?? null,
        }),
          B.getState().states.get(r) !== `canLaunch` && B.getState().setOptimistic(r, `installing`);
        try {
          await F(`resume_incomplete_install`, { appId: e });
        } catch (i) {
          if (
            (B.getState().clearOptimistic(r),
            (j(i) && i.code === `FORTNITE_LINUX_UNAVAILABLE`) ||
              gt(i, { appId: e, action: `resume`, continue: () => p(e, n) }))
          )
            return;
          let a = z.getState().catalog[e.itemId],
            o = j(i) ? i.message : String(i),
            s;
          (s = /install location is unavailable/i.test(o)
            ? c.t(`games:toasts.installLocationUnavailable`, { title: a?.title ?? `` })
            : c.t(`games:toasts.installFailed`, {
                title: a?.title ?? ``,
                message: i instanceof Error ? i.message : E(i, c.getFixedT(null, `errors`)),
              })),
            t(s, `error`, 1e4, { imageUrl: A(a) ?? void 0, userInitiated: !0 });
        }
      },
      [t],
    ),
    m = (0, G.useCallback)((e, t) => la(k(e), () => d(e, t)), [d]),
    h = (0, G.useCallback)((e, t) => la(k(e), () => f(e, t)), [f]),
    g = (0, G.useCallback)((e, t) => la(k(e), () => p(e, t)), [p]),
    _ = (0, G.useCallback)(
      async (e, t, r) => {
        let i = t ? null : aa(e);
        if (i) {
          try {
            await F(`cancel_download`, { operationId: i, surface: r ?? null });
          } catch (e) {
            a(`debug`, `Download.CancelFailed`, `Cancel of the add-on's operation failed`, {
              ...M(e),
              context: { error: e, operation: i },
            });
          }
          return;
        }
        let o = k(e),
          s = B.getState().states.get(o),
          c = s === `queued` || s === void 0,
          l =
            s === `updating` || dt(W.getState().queueTopology, o)?.kind === `Update`
              ? `canResumeUpdate`
              : `canResumeInstall`;
        B.getState().setOptimistic(o, c ? `canInstall` : l);
        let u = W.getState().activeDownloads,
          d = t ? u.get(t) : it(u, o);
        n(e, { ended: d !== void 0, operationId: t }), fi(o);
        try {
          let n = r ?? null;
          t
            ? await F(`cancel_download`, { operationId: t, surface: n })
            : await F(`cancel_app_downloads`, { appId: e, surface: n });
        } catch (e) {
          B.getState().clearOptimistic(o),
            d && W.getState().updateProgress(d),
            a(`debug`, `Download.CancelFailed`, `Cancel failed`, {
              ...M(e),
              context: { error: e },
            });
        }
      },
      [n],
    ),
    v = (0, G.useCallback)(async (e, t) => {
      l(`User.DownloadQueueReorderRequested`, { kind: `prioritize`, ...ge(e) });
      let n = Na(`Download.PrioritizeFailed`, e, t);
      if (n)
        try {
          await F(`prioritize_download`, { operationId: n });
        } catch (e) {
          a(`debug`, `Download.PrioritizeFailed`, `Prioritize failed`, {
            ...M(e),
            context: { error: e },
          });
        }
    }, []),
    y = (0, G.useCallback)(
      async (n, r, i) => {
        let o = k(n);
        B.getState().setOptimistic(o, `uninstalling`);
        try {
          let a = await F(`uninstall_game`, {
            appId: n,
            deleteCompatData: i?.deleteCompatData ?? !1,
          });
          B.getState().setOptimistic(o, `canInstall`),
            a && Pa({ addToast: t, appId: n, title: r, kept: a }),
            e.invalidateQueries({ queryKey: We.installed }),
            e.invalidateQueries({ queryKey: je }),
            e.invalidateQueries({ queryKey: We.recentlyPlayed });
        } catch (e) {
          if (
            (B.getState().clearOptimistic(o),
            a(`debug`, `Install.UninstallFailed`, `Uninstall failed`, {
              ...M(e),
              context: { error: e },
            }),
            gt(e, { appId: n, action: `uninstall`, continue: () => y(n, r, i) }))
          )
            return;
          let s = Ea(e, r),
            l = A(z.getState().catalog[n.itemId]) ?? void 0;
          t(s, `error`, 1e4, {
            gameName: r,
            imageUrl: l,
            actionLabel: c.t(`common:actions.retry`),
            actionHandler: () => void y(n, r, i),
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
function Ia(e, t, n = k(t)) {
  if (e) return La(e, n);
}
function La(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t) ? e[t] : void 0;
}
var Ra = (0, G.createContext)(null);
function za({ children: e }) {
  let [t] = (0, G.useState)(() =>
    Ee(
      { keepItemOrder: !0, platformFilters: [], hasInitializedPlatformDefault: !0 },
      `library-view-scope`,
    ),
  );
  return (0, J.jsx)(Ra.Provider, { value: t, children: e });
}
function Ba() {
  return (0, G.useContext)(Ra) ?? Te;
}
function Y(e) {
  return r(Ba(), e);
}
var Va = /[\uFE00-\uFE0F\u20E3\u{E0100}-\u{E01EF}]/gu;
function Ha(e) {
  return e
    .replace(/[\uFF00-\uFFEF]+/g, (e) => e.normalize(`NFKC`))
    .normalize(`NFD`)
    .replace(Va, ``)
    .replace(/(\p{Script=Latin})\p{M}+/gu, `$1`)
    .replace(/(^|[^\p{L}\p{N}\p{M}])\p{M}+/gu, `$1`)
    .normalize(`NFC`)
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ``);
}
var Ua = /[\s\u0085]+/u,
  Wa = /[\p{L}\p{N}]/u,
  Ga = 2e4,
  Ka = new Map();
function qa(e) {
  let t = Ka.get(e);
  if (t === void 0) {
    if (Ka.size >= Ga) {
      let e = Ka.keys().next().value;
      e !== void 0 && Ka.delete(e);
    }
    (t = { words: e.split(Ua).map(Ha).filter(Boolean).join(` `), literal: e.toLowerCase() }),
      Ka.set(e, t);
  }
  return t;
}
var Ja = { words: [], symbols: [] };
function Ya(e) {
  return e.words.length === 0 && e.symbols.length === 0;
}
var Xa = ``,
  Za = Ja;
function Qa(e) {
  if (e === Xa) return Za;
  Xa = e;
  let t = e.trim().toLowerCase();
  if (!t) return (Za = Ja), Za;
  let n = [],
    r = [];
  for (let e of t.split(Ua)) {
    if (!e) continue;
    let t = Wa.test(e) ? Ha(e) : ``;
    t ? n.push(t) : r.push(e);
  }
  return (Za = { words: n, symbols: r }), Za;
}
function $a(e, t) {
  return t.words.every((t) => e.words.includes(t)) && t.symbols.every((t) => e.literal.includes(t));
}
var eo = new Intl.Collator(void 0, { sensitivity: `base` });
function to(e, t) {
  return e.filter((e) => {
    let n = t[e.appId.itemId];
    return !!n?.title && !N(n);
  });
}
function no(e, t) {
  return e.filter((e) => e.recordType === `SUBSCRIPTION` || !ce(t[e.appId.itemId]));
}
function ro(e) {
  let t = e.trim().toLowerCase();
  return t === `win32` ? `windows` : t;
}
function io(e, t, n) {
  if (t.length === 0) return !0;
  let r = new Set(t.map(ro));
  if (n) {
    for (let e of n) r.delete(ro(e));
    if (r.size === 0) return !1;
  }
  let i = e?.releaseInfo;
  return i ? i.some((e) => e.platform?.some((e) => r.has(ro(e)))) : !1;
}
function ao(e, t) {
  return { item: e, titleKey: qa(t?.title || e.title || ``), serializedAppId: k(e.appId) };
}
var oo = new Set(),
  so = [];
function co() {
  let e = I(Ne),
    t = B((e) => e.hydrated),
    n = B(Fn),
    r = Le(Pe);
  return (0, G.useMemo)(() => {
    if (!t || !e) return oo;
    let i = new Set([...Ln(n), ...Me(r)]),
      a = L(e).filter((e) => !i.has(e));
    return a.length > 0 ? new Set(a) : oo;
  }, [t, e, n, r]);
}
function lo() {
  let e = Rn()?.installedOrResumable,
    t = B(Pn),
    n = Le(Fe);
  return (0, G.useMemo)(
    () => (!t && !n ? (e ?? oo) : new Set([...(e ?? []), ...Ln(t), ...Ae(n)])),
    [e, t, n],
  );
}
function uo(e, t) {
  if (t.length === 0) return !0;
  let n = e.tags;
  return !n || n.length === 0 ? !1 : n.some((e) => t.includes(e.id));
}
function fo(e, t) {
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
      !Ke(e.item.appId.namespaceId)
        ? f
        : void 0;
    if (!io(n[e.item.appId.itemId], a, t)) return !1;
  }
  return !(
    (!Ya(r) && !$a(e.titleKey, r)) ||
    (i && !o.has(e.serializedAppId)) ||
    !uo(e.item, s) ||
    !uo(e.item, c)
  );
}
function po(e, t) {
  let n = Y((e) => e.keywordFilter),
    r = t?.keywordOverride ?? n,
    i = Y((e) => e.installedOnly),
    a = Y((e) => e.platformFilters),
    o = Y((e) => e.genreFilters),
    s = Y((e) => e.featureFilters),
    c = Te((e) => e.hiddenItems),
    l = Te(ke),
    u = Y((e) => e.hasInitializedPlatformDefault),
    d = Y((e) => e.sortOrder),
    f = Y((e) => e.keepItemOrder),
    p = Te((e) => t?.holdForColdCatalog === !0 && e.coldCatalogHold === `holding`),
    m = fn((e) => e.currentPlatform),
    { data: h } = et(),
    { data: g = [] } = $e(),
    _ = ht(g),
    v = ht(Re()),
    y = Be(),
    b = (0, G.useDeferredValue)(r),
    x = lo(),
    ee = co(),
    S = _e(),
    C = x.size,
    te = (0, G.useMemo)(() => new Set(c), [c]),
    ne = (0, G.useMemo)(
      () => (h ? new Map(h.map((e) => [e.artifactId, e.totalTime])) : new Map()),
      [h],
    ),
    re = (0, G.useMemo)(() => {
      if (!e) return [];
      let n = to(e, y);
      return t?.skipDlcFilter ? n : no(n, y);
    }, [e, y, t?.skipDlcFilter]),
    w = (0, G.useMemo)(() => (re.length ? re.map((e) => ao(e, y[e.appId.itemId])) : []), [re, y]),
    ie = (0, G.useMemo)(() => {
      if (te.size === 0) return 0;
      let e = 0;
      for (let t of w) te.has(t.serializedAppId) && e++;
      return e;
    }, [w, te]),
    ae = (0, G.useMemo)(
      () => ({
        catalog: y,
        keyword: Qa(b),
        installedOnly: i,
        platformFilters: a,
        installedSet: x,
        genreFilters: o,
        featureFilters: s,
        hiddenSet: te,
        showHiddenItems: l,
        incompatibleOnHost: ee,
        hostBuildPlatforms: S,
      }),
      [y, b, i, a, x, o, s, te, l, ee, S],
    ),
    oe = (0, G.useMemo)(
      () =>
        f ? null : _o(Oe[d], { catalog: y, recentlyPlayed: _, lastPlayed: v, playtimeMap: ne }),
      [f, d, y, _, v, ne],
    ),
    T = (0, G.useMemo)(() => {
      let e = w.filter((e) => fo(e, ae));
      return oe ? e.sort(oe) : e;
    }, [w, ae, oe]),
    se = t?.pendingSource ?? e,
    ce = (0, G.useMemo)(() => {
      if (!p || !se) return so;
      let e = { ...ae, platformFilters: [] },
        t = [];
      for (let n of se) {
        if (y[n.appId.itemId]) continue;
        let r = ao(n);
        fo(r, e) && t.push(r);
      }
      return t;
    }, [p, se, y, ae]),
    E = (0, G.useMemo)(() => (p && oe ? xo(T, ce, oe) : T), [p, oe, T, ce]),
    le = (0, G.useMemo)(() => E.map((e) => e.item), [E]),
    ue = T.length - E.length,
    de = ce.length;
  Co(p, E.length, ue, de);
  let D = re.length,
    fe = T.length,
    pe = !u || a.length === 0 || (a.length === 1 && a[0] === m),
    O = !l && ie > 0,
    me = b.trim().length > 0 || i || !pe || o.length > 0 || s.length > 0,
    k = O && !me;
  return {
    filteredItems: le,
    totalCount: D,
    filteredCount: fe,
    heldCount: ue,
    pendingCount: de,
    isFiltered: me || O,
    hasActiveFilters: b.trim().length > 0 || i || a.length > 0 || o.length > 0 || s.length > 0 || O,
    installedSet: x,
    installedCount: C,
    hiddenCount: ie,
    hiddenIsOnlyExclusion: k,
    deferredKeyword: b,
  };
}
var mo = { genre: new Map(), feature: new Map() };
function ho(e, t, n = []) {
  let r = new Map(),
    i = new Set();
  for (let a of e)
    if (fo(a, t) && !(n.length > 0 && uo(a.item, n))) {
      i.clear();
      for (let e of a.item.tags ?? [])
        i.has(e.id) || (i.add(e.id), r.set(e.id, (r.get(e.id) ?? 0) + 1));
    }
  return r;
}
function go(e, t) {
  let n = Be(),
    r = Y((e) => e.installedOnly),
    i = Y((e) => e.platformFilters),
    a = Y((e) => e.genreFilters),
    o = Y((e) => e.featureFilters),
    s = Te((e) => e.hiddenItems),
    c = Te((e) => e.showHiddenItems),
    l = lo(),
    u = co(),
    d = _e(),
    f = (0, G.useMemo)(() => new Set(s), [s]),
    p = (0, G.useMemo)(
      () =>
        t ? e.filter((e) => (e.tags?.length ?? 0) > 0).map((e) => ao(e, n[e.appId.itemId])) : so,
      [t, e, n],
    );
  return (0, G.useMemo)(() => {
    if (p.length === 0) return mo;
    let e = {
      catalog: n,
      keyword: Ja,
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
      genre: ho(p, { ...e, genreFilters: [] }, a),
      feature: ho(p, { ...e, featureFilters: [] }, o),
    };
  }, [p, n, r, i, l, a, o, f, c, u, d]);
}
function _o(e, t) {
  if (!e) return null;
  let { catalog: n } = t,
    r = (e, t) =>
      eo.compare(ue(e.item, n?.[e.item.appId.itemId]), ue(t.item, n?.[t.item.appId.itemId]));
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
        n = vo(t.lastPlayed);
      return (t, i) => {
        let a = e.get(t.serializedAppId),
          o = e.get(i.serializedAppId);
        if (a !== void 0 || o !== void 0) return (a ?? 1 / 0) - (o ?? 1 / 0);
        let s = Ia(n, t.item.appId, t.serializedAppId) ?? -1 / 0,
          c = Ia(n, i.item.appId, i.serializedAppId) ?? -1 / 0;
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
function vo(e) {
  let t = Object.create(null);
  if (!e) return t;
  for (let [n, r] of Object.entries(e)) {
    let e = Date.parse(r);
    Number.isNaN(e) || (t[n] = e);
  }
  return t;
}
function yo(e, t) {
  let n = e.map((e) => ({ item: e, serializedAppId: k(e.appId) }));
  return t && n.sort(t), n.map((e) => e.item);
}
function bo(e, t) {
  return yo(e, _o(Oe.recentlyPlayed, t));
}
function xo(e, t, n) {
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
var So = 3e3;
function Co(e, t, n, r) {
  let i = (0, G.useRef)(n);
  i.current = n;
  let o = n + r > 0;
  (0, G.useEffect)(() => {
    if (!e || !o) return;
    let n = setTimeout(() => {
      a(`debug`, `Library.ViewVerdictChanged`, `cold-catalog hold released: prefix stalled`, {
        count: t,
        context: { heldCount: i.current, pendingCount: r, stallMs: So },
      }),
        Te.getState().releaseColdCatalogHold();
    }, So);
    return () => clearTimeout(n);
  }, [e, o, t, r]);
}
var wo = { root: [`installActivity`], all: (e) => [...wo.root, e ?? ``] };
async function To(e) {
  let t = await V.getInstallActivity(e);
  return t.status === `error`
    ? (a(`warn`, `Library.InstallActivityReadFailed`, `read failed; feed will be empty`, {
        ...M(t.error),
        context: { err: O(t.error) },
      }),
      [])
    : t.data;
}
var Eo = 3e5,
  Do = 36e5;
function Oo(e) {
  let t = D((e) => e.accountId);
  return Ce({
    queryKey: wo.all(t),
    queryFn: () => To(t),
    enabled: t != null,
    staleTime: Eo,
    gcTime: Do,
    select: (t) => t.filter((t) => t.key === e),
  });
}
var ko = new Map();
function Ao(e) {
  let t = new Map();
  for (let n of e) {
    if (n.kind !== `updated`) continue;
    let e = t.get(n.key);
    (e === void 0 || n.at > e) && t.set(n.key, n.at);
  }
  return t;
}
function jo() {
  let e = D((e) => e.accountId),
    { data: t } = Ce({
      queryKey: wo.all(e),
      queryFn: () => To(e),
      enabled: e != null,
      staleTime: Eo,
      gcTime: Do,
      select: Ao,
    });
  return t ?? ko;
}
var Mo = i((e, t) => ({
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
  No = {
    arm: (e) => Mo.getState().arm(e),
    consume: (e) => Mo.getState().consume(e),
    clear: (e) => Mo.getState().clear(e),
  },
  Po = new Set([`copying`, `finishing`]),
  Fo = i()((e) => ({
    progress: {},
    apply: (t) =>
      e((e) => {
        let n = k(t.appId),
          { [n]: r, ...i } = e.progress;
        return { progress: Po.has(t.status) ? { ...i, [n]: t } : i };
      }),
  }));
function Io(e) {
  return Fo((t) => t.progress[e] ?? null);
}
function Lo(e) {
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
var Ro = new Set();
function zo(e, t) {
  let n = t ? `suppressed` : `shown`;
  a(`info`, `Download.FailureShown`, `failure toast ${n}: ${e}`, {
    cause: e,
    surface: `toast`,
    result: n,
    context: { gate: t },
  });
}
function Bo(e) {
  Ro.add(k(e));
}
function Vo(e) {
  Ro.delete(k(e));
}
function Ho(e, t = `library`) {
  let n = t === `library`;
  n && Bo(e),
    F(`verify_game_files`, { appId: e }).catch((r) => {
      n && Vo(e),
        a(
          `warn`,
          n ? `Library.VerifyStartFailed` : `Engines.VerifyStartFailed`,
          `verify_game_files failed`,
          { ...M(r), app_id: k(e), context: { error: O(r) } },
        ),
        gt(r, { appId: e, action: `repair`, continue: () => Ho(e, t) });
    });
}
var Uo = new Set();
function Wo(e) {
  Uo.add(k(e));
}
function Go(e) {
  Uo.delete(k(e));
}
var Ko = { Verify: `repair`, Update: `update`, Modify: `modify` };
function qo(e) {
  return Ro.has(e) ? (Ro.delete(e), !0) : !1;
}
function Jo(e, t) {
  let n = z.getState().catalog,
    r = sr(e, t, n);
  return no(to(t ?? [], n), n).some((e) => k(e.appId) === r) ? nr(r, { trigger: `toast` }) : null;
}
function Yo() {
  let e = ye((e) => e.addToast),
    t = Se(),
    { data: n } = St(),
    r = (0, G.useRef)(n);
  r.current = n;
  let { launchGame: i } = yt(),
    o = (0, G.useRef)(i);
  o.current = i;
  let { launchGame: l } = yt(`library`, { unattended: !0 }),
    d = (0, G.useRef)(l);
  d.current = l;
  let { resumeIncompleteInstall: f } = Fa(),
    p = (0, G.useRef)(f);
  p.current = f;
  let { updateGame: m } = pi(),
    h = (0, G.useRef)(m);
  h.current = m;
  let g = (0, G.useRef)((e) => r.current?.find((t) => k(t.appId) === e)),
    _ = (0, G.useRef)(new Set()),
    v = (0, G.useRef)({ count: 0, lastTitle: ``, timer: null }),
    y = (0, G.useRef)(new Map()),
    b = (0, G.useRef)(
      (e) =>
        Hr(
          e,
          {
            libraryItems: r.current,
            catalog: z.getState().catalog,
            installedGames: t.getQueryData(We.installed),
          },
          c.getFixedT(null, `downloads`),
        ) ?? c.t(`games:toasts.untitledGame`),
    ),
    x = (0, G.useRef)((e) => {
      let t = r.current?.find((t) => k(t.appId) === e);
      if (!t) return;
      let n = z.getState().catalog[t.appId.itemId];
      return A(n) ?? void 0;
    });
  (0, G.useEffect)(() => {
    if (!u()) return;
    let t,
      n = !1;
    return (
      (async () => {
        let { listen: r } = await s(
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
            e(c.t(`games:toasts.verifyRepairStarted`, { count: r, title: a }), `warning`, 1e4, {
              gameName: a,
              imageUrl: x.current(i),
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
      if (!u()) return;
      let t,
        n = !1;
      return (
        (async () => {
          let { listen: r } = await s(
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
                c = vt({ prereqName: r, prereqDeclined: i, prereqExitCode: a }, s);
              e(c, `error`, 1e4, {
                gameName: s,
                imageUrl: x.current(o),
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
      if (!u()) return;
      let n,
        r = !1;
      return (
        (async () => {
          let { listen: i } = await s(
              async () => {
                let { listen: e } = await import(`./global.js`).then((e) => e.m);
                return { listen: e };
              },
              __vite__mapDeps([4, 2, 5]),
            ),
            a = await i(`game-move-progress-event`, (n) => {
              let r = n.payload;
              if ((Fo.getState().apply(r), !r.mainGame)) return;
              let i = k(r.appId),
                a = b.current(i),
                o = { gameName: a, imageUrl: x.current(i) };
              r.status === `moved`
                ? (t.invalidateQueries({ queryKey: We.installed }),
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
                : r.status === `failed` && e(c.t(Lo(r.failure), { title: a }), `error`, 1e4, o);
            });
          r ? a() : (n = a);
        })(),
        () => {
          (r = !0), n?.();
        }
      );
    }, [e, t]),
    (0, G.useEffect)(() => {
      if (!u()) return;
      let t = [],
        n = !1;
      return (
        (async () => {
          let { listen: r } = await s(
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
                  s = o ? y.current.get(o) : void 0;
                if (o && s) {
                  y.current.delete(o),
                    e(Tr(s.title, n, r > 0), `error`, 1e4, {
                      gameName: s.title,
                      imageUrl: s.imageUrl,
                      actionLabel: c.t(`downloads:actions.viewDownloads`),
                      actionHandler: () => ar({ targetRoute: `/downloads` }),
                      targetRoute: `/downloads`,
                      quietTimeCategory: `FORCE_SEND`,
                      onNotShown: (e) => zo(`dataDriveFull`, e),
                    }) && zo(`dataDriveFull`, null);
                  return;
                }
                if (r === 0) return;
                let l = i ? `downloads:toasts.dataDriveFull` : `downloads:toasts.driveFull`;
                e(c.t(l, { drive: n }), `warning`, 1e4, {
                  actionLabel: c.t(`downloads:actions.viewDownloads`),
                  actionHandler: () => ar({ targetRoute: `/downloads` }),
                  targetRoute: `/downloads`,
                  quietTimeCategory: `FORCE_SEND`,
                });
              }),
              r(`folder-update-held-event`, (t) => {
                let { appId: n } = t.payload,
                  r = k(n),
                  i = b.current(r);
                e(c.t(`games:toasts.updateHeldFolderNotWritable`, { title: i }), `warning`, 1e4, {
                  gameName: i,
                  imageUrl: x.current(r),
                  actionLabel: c.t(`games:folderPermission.details`),
                  actionHandler: () =>
                    _t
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
      let n = W.subscribe((n, i) => {
        if (
          n.activeDownloads === i.activeDownloads &&
          n.completedDownloads === i.completedDownloads
        )
          return;
        let s = b.current,
          l = new Set(n.completedDownloads),
          f = new Set(i.completedDownloads);
        for (let e of f) l.has(e) || _.current.delete(e);
        let m = !1;
        for (let i of l)
          if (!f.has(i) && !_.current.has(i)) {
            _.current.add(i);
            let l = n.completedDisplay[i] ?? n.fabDisplay[i];
            if (l && l.source !== `game`) continue;
            fi(i);
            let f = l?.title ?? s(i),
              p = x.current(i);
            if (qo(i)) {
              e(c.t(`games:toasts.allFilesVerified`), `success`, 5e3, {
                gameName: f,
                imageUrl: p,
                targetRoute: Jo(i, r.current) ?? `/library`,
              }),
                t.invalidateQueries({ queryKey: We.installed }),
                No.clear(i);
              continue;
            }
            t.invalidateQueries({ queryKey: We.installed }),
              t.invalidateQueries({ queryKey: je }),
              t.invalidateQueries({ queryKey: wo.root });
            let h = `/downloads`,
              v = sr(i, r.current, z.getState().catalog),
              y = g.current(v),
              b = () =>
                e(c.t(`games:toasts.installFinished`, { title: f }), `success`, void 0, {
                  gameName: f,
                  imageUrl: p,
                  ...(y
                    ? {
                        actionLabel: c.t(`games:actions.launch`),
                        actionHandler: () => o.current(y.appId, s(v)),
                      }
                    : {}),
                  secondaryActionLabel: c.t(`games:actions.view`),
                  secondaryActionHandler: () => ar({ targetRoute: h }),
                  targetRoute: h,
                  quietTimeCategory: `FORCE_SEND`,
                }),
              ee = No.consume(i),
              S = t.getQueryData(Ie)?.autoLaunchOnDownloadComplete ?? !1,
              C = n.completedKinds[i] === `Install`,
              te = !m && (ee || (S && C)) ? g.current(i) : void 0;
            if (!te) b();
            else {
              m = !0;
              let { appId: e } = te;
              (async () => {
                if (!u()) b();
                else
                  try {
                    (await F(`get_installed_games`)).some((e) => k(e.appId) === i) &&
                      (b(),
                      (await F(`deeplink_launch_held`, { appId: e }).catch(
                        (e) => (
                          a(
                            `warn`,
                            `Download.AutoLaunchHoldReadFailed`,
                            `held-launch read failed; launching on completion`,
                            { app_id: i, ...M(e) },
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
        for (let [t, r] of i.activeDownloads) {
          if (n.activeDownloads.has(t)) continue;
          let a = k(r.appId),
            o = it(n.activeDownloads, a);
          if (
            (!o || (st(o) && !st(r))) &&
            !l.has(a) &&
            (fi(a), Ro.delete(a), No.clear(a), a in n.failed && !Uo.has(a))
          ) {
            let t = i.fabDisplay[a]?.title ?? i.completedDisplay[a]?.title;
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
              let t = s(a),
                i = n.failed[a],
                o = Sr(i.reason);
              if (o === `dataDriveFull`) {
                y.current.set(a, { title: t, imageUrl: x.current(a) });
                continue;
              }
              let {
                  message: l,
                  offersRetry: u,
                  offersFolderDialog: d,
                } = wr(o, {
                  title: t,
                  isEngine: yr(a),
                  refusedBy: we(i.refusedBy, z.getState().catalog),
                }),
                f = u || d ? r.appId : void 0,
                m = (r.operationKind && Ko[r.operationKind]) || `resume`,
                g = (e) => {
                  let n = B.getState().states.get(k(e));
                  return {
                    repair: () => Ho(e, yr(a) ? `engine` : `library`),
                    update: () => h.current(e, t),
                    resume: () => p.current(e, `toast`),
                  }[n === `canResumeInstall` || n === `canResumeUpdate` ? `resume` : m];
                },
                _ = (e) => {
                  _t.getState().open({ appId: e, action: m, continue: g(e) });
                };
              e(l, `error`, 1e4, {
                gameName: t,
                imageUrl: x.current(a),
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
                onNotShown: (e) => zo(o, e),
              }) && zo(o, null);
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
var Xo = { fraction: null, percent: null };
function Zo(e, t) {
  let n = t && e.totalDownloadBytes > 0,
    r = n ? e.bytesDownloaded : e.bytesInstalled,
    i = n ? e.totalDownloadBytes : e.totalInstallBytes;
  return i > 0
    ? { fraction: Math.max(0, Math.min(1, r / i)), percent: U(r, i) }
    : { fraction: 0, percent: 0 };
}
function Qo(e) {
  let t = e.operation?.actions;
  if (!t) return [];
  let n = t.remove ?? [];
  if (t.secondary.length === 0 && t.implicit.length === 0 && n.length === 0) return [];
  let r = new Map((e.operation?.actionProgress ?? []).map((e) => [k(e.appId), e])),
    i = new Map((e.operation?.actionSizes ?? []).map((e) => [k(e.appId), e])),
    a = rt(e).phase === `transfer`,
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
        ...(o ? Zo(o, a) : Xo),
      };
    };
  return [
    o(t.primary.appId, `primary`),
    ...t.secondary.map((e) => o(e.appId, `secondary`)),
    ...t.implicit.map((e) => o(e.appId, `implicit`)),
    ...n.map((e) => o(e.appId, `remove`)),
  ];
}
function $o(e) {
  return e.operation?.actions?.primary.appId ?? e.appId;
}
var es = new Set([
    `preparing`,
    `downloading`,
    `installing`,
    `verifying`,
    `repairing`,
    `finalizing`,
  ]),
  ts = new Set([`canLaunch`, `update`]),
  ns = new Set([
    `queued`,
    `installing`,
    `updating`,
    `paused`,
    `verifying`,
    `repairing`,
    `repairingPaused`,
  ]);
function rs(e, t, n, r) {
  if (!e || !t || k($o(e)) === n || !ot(e).includes(n) || r === `unknown` || ns.has(r)) return null;
  let i = es.has(e.status);
  return (!i && e.status !== `paused`) || (!i && ts.has(r))
    ? null
    : r === `canInstall`
      ? i
        ? `installing`
        : `paused`
      : r === `canLaunch` || r === `update` || r === `canResumeInstall` || r === `canResumeUpdate`
        ? i
          ? `updating`
          : `paused`
        : null;
}
function is(e) {
  let t = Je(e);
  return (
    W((n) => {
      let r = e ? as(n, e) : void 0;
      return rs(r, r !== void 0 && n.queueTopology.activeKey === at(r), e, t);
    }) ?? t
  );
}
function as(e, t) {
  let { activeKey: n } = e.queueTopology,
    r = n ? e.activeDownloads.get(n) : void 0;
  return r && ot(r).includes(t) ? r : it(e.activeDownloads, t);
}
function os(e, t) {
  let { t: n } = T([`games`]),
    r = Ct(),
    i = I((e) => e.statuses),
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
var ss = `__ue_core`,
  cs = {
    [ss]: `unrealEngine:components.core`,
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
function ls(e) {
  return cs[e] ?? null;
}
var us = new Set([
  ss,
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
function ds() {
  let { t: e } = T([`unrealEngine`]);
  return (0, G.useCallback)(
    (t) =>
      us.has(t.uniqueId)
        ? e(`unrealEngine:moduleDescriptions.${t.uniqueId}`)
        : e(`unrealEngine:module.descriptionMissing`),
    [e],
  );
}
function fs(e) {
  return e.startsWith(`platform_`) ? `targetPlatform` : `component`;
}
function ps() {
  let { t: e } = T([`unrealEngine`]);
  return (0, G.useCallback)(
    (t) => {
      let n = ls(t.uniqueId);
      return n ? e(n) : t.title;
    },
    [e],
  );
}
var X = {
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
  ms = {
    tabbed: `SnttRAzB`,
    header: `_7B95iQO6`,
    chevron: `CBtVb1lp`,
    chevronOpen: `twR0W6Cu`,
    title: `_2uexjdYX`,
    summary: `wQadMLtX`,
    body: `k-nz3PhQ`,
  };
function hs({
  title: e,
  summary: t,
  defaultOpen: n = !0,
  tabbed: r = !1,
  children: i,
  "data-testid": a,
}) {
  let [o, s] = (0, G.useState)(n),
    c = (0, G.useId)();
  return (0, J.jsxs)(`section`, {
    className: r ? ms.tabbed : void 0,
    "data-tabbed": r || void 0,
    "data-testid": a,
    children: [
      (0, J.jsxs)(`button`, {
        type: `button`,
        className: ms.header,
        onClick: () => s((e) => !e),
        "aria-expanded": o,
        "aria-controls": c,
        "data-testid": a ? `${a}-toggle` : void 0,
        children: [
          (0, J.jsx)(re, {
            width: 16,
            height: 16,
            className: `${ms.chevron} ${o ? ms.chevronOpen : ``}`,
          }),
          (0, J.jsx)(h, { variant: `body-md`, as: `span`, className: ms.title, children: e }),
          t != null &&
            (0, J.jsx)(h, {
              variant: r ? `body-md` : `body-sm`,
              color: `secondary`,
              as: `span`,
              className: ms.summary,
              children: t,
            }),
        ],
      }),
      o && (0, J.jsx)(`div`, { id: c, className: ms.body, children: i }),
    ],
  });
}
function gs(e) {
  switch (e) {
    case `refused`:
      return `not_permitted`;
    case `notReleased`:
      return `not_released`;
    case `platformUnavailable`:
      return `platform_unavailable`;
    case `serverUnavailable`:
    case `unresolved`:
      return `size_unavailable`;
  }
}
function _s(e) {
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
function vs(e, t) {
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
  ys = `clamp(640px, 85vh, 960px)`;
function bs() {
  return [pt((e) => e.ueModuleViewMode), pt((e) => e.setUeModuleViewMode)];
}
function xs({ value: e, onChange: t }) {
  return (0, J.jsx)(se, {
    value: e,
    onChange: t,
    testIds: {
      trigger: o.moduleCard.viewModeTrigger,
      grid: o.moduleCard.viewModeGrid,
      list: o.moduleCard.viewModeList,
    },
  });
}
function Ss() {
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
function Cs(e, t) {
  if (t.length === 0) return !1;
  let n = new Set(t);
  return e.tags.some((e) => n.has(e));
}
function ws({ uniqueId: e }) {
  let { t } = T([`unrealEngine`]);
  return (0, J.jsx)(`span`, {
    className: Z.eyebrow,
    children: t(
      fs(e) === `component`
        ? `unrealEngine:module.categoryComponent`
        : `unrealEngine:module.categoryTargetPlatform`,
    ),
  });
}
function Ts({ uniqueId: e, description: t, className: n }) {
  let [r, i] = Ss();
  return (0, J.jsx)(v, {
    content: t,
    disabled: !i,
    placement: `top`,
    className: Z.descriptionWrap,
    children: (0, J.jsx)(`p`, {
      ref: r,
      className: n,
      "data-testid": o.moduleCard.description(e),
      children: t,
    }),
  });
}
function Es({ title: e }) {
  let [t, n] = Ss();
  return (0, J.jsx)(v, {
    content: e,
    disabled: !n,
    placement: `top`,
    className: Z.rowTitleWrap,
    children: (0, J.jsx)(h, {
      ref: t,
      variant: `heading-sm`,
      as: `h3`,
      color: `primary`,
      className: Z.rowTitle,
      children: e,
    }),
  });
}
function Ds({ uniqueId: e, removing: t }) {
  let { t: n } = T([`unrealEngine`]);
  return (0, J.jsxs)(h, {
    variant: `paragraph-sm`,
    color: `warning`,
    as: `span`,
    className: Z.removeWarning,
    "data-reserved": !t || void 0,
    "data-testid": t ? o.moduleCard.removeWarning(e) : void 0,
    children: [
      (0, J.jsx)(oe, { width: 14, height: 14, "aria-hidden": `true` }),
      n(`unrealEngine:module.removeWarning`),
    ],
  });
}
function Os({ bytes: e }) {
  let t = Ct();
  return e == null || e <= 0
    ? null
    : (0, J.jsx)(h, { variant: `paragraph-sm`, color: `secondary`, as: `span`, children: t(e) });
}
function ks({ comp: e, title: t, selected: n, locked: r, forced: i = !1, onToggle: a }) {
  return (0, J.jsx)(x, {
    checked: r || n,
    onChange: a,
    disabled: r,
    "aria-label": t,
    "data-forced": i,
    "data-testid": o.moduleCard.switch(e.uniqueId),
  });
}
function As({ uniqueId: e, label: t, className: n }) {
  return t
    ? (0, J.jsx)(`p`, { className: n, "data-testid": o.moduleCard.requires(e), children: t })
    : null;
}
function js(e) {
  let {
      comp: t,
      title: n,
      description: r,
      requiresLabel: i,
      removable: a = !1,
      removing: s = !1,
    } = e,
    c = t.uniqueId;
  return (0, J.jsxs)(`section`, {
    className: Z.card,
    "data-testid": o.moduleCard.card(c),
    children: [
      (0, J.jsxs)(`div`, {
        className: Z.cardBody,
        children: [
          (0, J.jsx)(ws, { uniqueId: c }),
          (0, J.jsx)(h, { variant: `heading-sm`, as: `h3`, color: `primary`, children: n }),
          (0, J.jsx)(Ts, { uniqueId: c, description: r, className: Z.description }),
          (0, J.jsx)(As, { uniqueId: c, label: i, className: Z.requires }),
          (a || s) && (0, J.jsx)(Ds, { uniqueId: c, removing: s }),
        ],
      }),
      (0, J.jsxs)(`div`, {
        className: Z.cardFooter,
        children: [(0, J.jsx)(ks, { ...e }), (0, J.jsx)(Os, { bytes: t.installSize })],
      }),
    ],
  });
}
function Ms(e) {
  let { comp: t, title: n, description: r, requiresLabel: i, removing: a = !1 } = e,
    s = t.uniqueId;
  return (0, J.jsxs)(`section`, {
    className: Z.row,
    "data-testid": o.moduleCard.card(s),
    children: [
      (0, J.jsxs)(`div`, {
        className: Z.rowText,
        children: [
          (0, J.jsxs)(`div`, {
            className: Z.rowHead,
            children: [
              (0, J.jsx)(Es, { title: n }),
              a && (0, J.jsx)(Ds, { uniqueId: s, removing: !0 }),
            ],
          }),
          (0, J.jsx)(Ts, { uniqueId: s, description: r, className: Z.rowDescription }),
        ],
      }),
      (0, J.jsxs)(`div`, {
        className: Z.rowControls,
        children: [
          (0, J.jsxs)(`div`, {
            className: Z.rowMeta,
            children: [(0, J.jsx)(ws, { uniqueId: s }), (0, J.jsx)(Os, { bytes: t.installSize })],
          }),
          (0, J.jsx)(ks, { ...e }),
          (0, J.jsx)(As, { uniqueId: s, label: i, className: Z.rowRequires }),
        ],
      }),
    ],
  });
}
function Ns({ value: e, onChange: t, disabled: n = !1 }) {
  let { t: r } = T([`unrealEngine`]);
  return (0, J.jsx)(S, {
    variant: `outline`,
    items: [
      { id: `all`, label: r(`unrealEngine:module.filterAll`), disabled: n },
      { id: `installed`, label: r(`unrealEngine:module.filterInstalled`), disabled: n },
      { id: `notInstalled`, label: r(`unrealEngine:module.filterNotInstalled`), disabled: n },
    ],
    value: e,
    onChange: t,
    ariaLabel: r(`unrealEngine:module.filterAria`),
    testIdPrefix: o.moduleCard.filterPrefix,
  });
}
function Ps(e, t) {
  let n = e.filter((e) => Cs(e, t)).length;
  return n > 0 && n < e.length;
}
function Fs({ components: e, installedTags: t, query: n, installFilter: r, resolveTitle: i }) {
  let a = r !== void 0 && Ps(e, t),
    o = n.trim().toLowerCase();
  return {
    visible: e.filter((e) => {
      if (o && !i(e).toLowerCase().includes(o)) return !1;
      if (!a || r === `all`) return !0;
      let n = Cs(e, t);
      return r === `installed` ? n : !n;
    }),
    canPartition: a,
  };
}
function Is({
  components: e,
  installedTags: t = [],
  selectedIds: n,
  lockedIds: r,
  onToggle: i,
  query: a = ``,
  installFilter: s,
  emptyMessage: c,
  removingIds: l,
  viewMode: u = `grid`,
}) {
  let { t: d } = T([`unrealEngine`]),
    f = ps(),
    p = ds(),
    m = (t) => {
      let n = Oi(t)
        .map((t) => e.find((e) => e.uniqueId === t))
        .filter((e) => e !== void 0)
        .map(f);
      return n.length === 0 ? null : d(`unrealEngine:module.requires`, { modules: n.join(`, `) });
    },
    h = l !== void 0,
    g = (0, G.useMemo)(
      () =>
        h ? new Set(e.filter((e) => !e.isRequired && Cs(e, t)).map((e) => e.uniqueId)) : new Set(),
      [e, t, h],
    ),
    { visible: _ } = Fs({
      components: e,
      installedTags: t,
      query: a,
      installFilter: s,
      resolveTitle: f,
    }),
    v = u === `list` ? Ms : js;
  return (0, J.jsx)(J.Fragment, {
    children:
      _.length === 0
        ? c
        : (0, J.jsx)(`div`, {
            className: u === `list` ? Z.list : Z.grid,
            "data-testid": o.moduleCard.list,
            "data-view-mode": u,
            children: _.map((e) =>
              (0, J.jsx)(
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
function Ls(e) {
  return j(e) && e.code === `DOWNLOAD_NOT_PERMITTED`;
}
function Rs(e) {
  return e === `serverUnavailable` || e === `unresolved`;
}
function zs(e) {
  return j(e) && e.code === `SERVER_ERROR` ? `serverUnavailable` : `unresolved`;
}
function Bs(e, { platformIsFinal: t }) {
  return Ls(e)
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
  Vs = {
    c5c30696e4e0482f9c0a170873975230: `fab`,
    "1ce536b653df463bb2492f529d832b71": `quixelBridge`,
  };
function Hs() {
  let { t: e } = T([`unrealEngine`]);
  return (0, G.useCallback)(
    (t) => {
      switch (Vs[t]) {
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
function Us(e, t, n, r) {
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
function Ws({ item: e, busy: t, onToggle: n, onRemove: r, onUpdate: i, layout: a }) {
  let { t: s } = T([`unrealEngine`]);
  return (0, J.jsxs)(`div`, {
    className: Q.controls,
    "data-layout": a,
    children: [
      (0, J.jsx)(Gs, { item: e, busy: t, onToggle: n, onRemove: r }),
      e.update === `available` &&
        (0, J.jsx)(v, {
          content: s(`unrealEngine:plugin.updateTooltip`),
          placement: `top`,
          children: (0, J.jsx)(p, {
            size: `sm`,
            icon: (0, J.jsx)(ee, { name: `download`, size: `sm`, color: `accent` }),
            onClick: i,
            "aria-label": s(`unrealEngine:plugin.updateAria`, { plugin: e.title }),
            "data-testid": o.pluginCard.update(e.appName),
          }),
        }),
    ],
  });
}
function Gs({ item: e, busy: t, onToggle: n, onRemove: r }) {
  let { t: i } = T([`unrealEngine`]);
  return e.kind === `marketplace`
    ? (0, J.jsx)(m, {
        variant: `secondary`,
        size: `sm`,
        loading: t,
        onClick: r,
        "aria-label": i(`unrealEngine:plugin.removeAria`, { plugin: e.title }),
        "data-testid": o.pluginCard.remove(e.appName),
        children: i(`unrealEngine:plugin.remove`),
      })
    : (0, J.jsx)(x, {
        checked: e.on,
        onChange: n,
        loading: t,
        "aria-label": e.title,
        "data-testid": o.pluginCard.switch(e.appName),
      });
}
function Ks({ item: e }) {
  return e.update === `available`
    ? (0, J.jsx)(`span`, {
        className: Q.updateDot,
        "aria-hidden": `true`,
        "data-testid": o.pluginCard.updateDot(e.appName),
      })
    : null;
}
function qs({ item: e }) {
  let { t } = T([`unrealEngine`]);
  return (0, J.jsx)(`span`, {
    className: Z.eyebrow,
    children:
      e.kind === `marketplace`
        ? t(`unrealEngine:plugin.categoryFab`)
        : t(`unrealEngine:plugin.categoryIncluded`),
  });
}
function Js({ item: e, mode: t, className: n }) {
  let { t: r } = T([`unrealEngine`]),
    i = Us(r, t, e.status, e.update);
  return i
    ? (0, J.jsx)(h, {
        variant: `paragraph-sm`,
        color: `secondary`,
        as: `span`,
        className: n,
        "data-status": e.status,
        "data-testid": o.pluginCard.status(e.appName),
        children: i,
      })
    : null;
}
function Ys({ item: e }) {
  let t = Ct();
  return e.installSize == null || e.installSize <= 0
    ? null
    : (0, J.jsx)(h, {
        variant: `paragraph-sm`,
        color: `secondary`,
        as: `span`,
        "data-testid": o.pluginCard.size(e.appName),
        children: t(e.installSize),
      });
}
function Xs({ item: e, className: t }) {
  let [n, r] = Ss();
  return e.description
    ? (0, J.jsx)(v, {
        content: e.description,
        disabled: !r,
        placement: `top`,
        className: Z.descriptionWrap,
        children: (0, J.jsx)(`p`, { ref: n, className: t, children: e.description }),
      })
    : null;
}
function Zs({ item: e, mode: t, busy: n = !1, onToggle: r, onRemove: i, onUpdate: a }) {
  return (0, J.jsxs)(`section`, {
    className: `${Z.card} ${Q.card}`,
    "data-kind": e.kind,
    "data-mode": t,
    "data-testid": o.pluginCard.card(e.appName),
    children: [
      (0, J.jsxs)(`div`, {
        className: Z.cardBody,
        children: [
          (0, J.jsx)(qs, { item: e }),
          (0, J.jsxs)(`div`, {
            className: Q.titleGroup,
            children: [
              (0, J.jsxs)(`div`, {
                className: Q.titleLine,
                children: [
                  (0, J.jsx)(h, {
                    variant: `heading-sm`,
                    as: `h3`,
                    color: `primary`,
                    children: e.title,
                  }),
                  (0, J.jsx)(Ks, { item: e }),
                ],
              }),
              (0, J.jsx)(Js, { item: e, mode: t }),
            ],
          }),
          (0, J.jsx)(Xs, { item: e, className: `${Z.description} ${Q.description}` }),
        ],
      }),
      (0, J.jsxs)(`div`, {
        className: Z.cardFooter,
        children: [
          (0, J.jsx)(Ws, {
            item: e,
            busy: n,
            onToggle: r,
            onRemove: i,
            onUpdate: a,
            layout: `card`,
          }),
          (0, J.jsx)(Ys, { item: e }),
        ],
      }),
    ],
  });
}
function Qs({ item: e, mode: t, busy: n = !1, onToggle: r, onRemove: i, onUpdate: a }) {
  return (0, J.jsxs)(`section`, {
    className: Z.row,
    "data-kind": e.kind,
    "data-mode": t,
    "data-testid": o.pluginCard.card(e.appName),
    children: [
      (0, J.jsxs)(`div`, {
        className: Z.rowText,
        children: [
          (0, J.jsxs)(`div`, {
            className: Z.rowHead,
            children: [
              (0, J.jsx)(h, {
                variant: `heading-sm`,
                as: `h3`,
                color: `primary`,
                className: Z.rowTitle,
                children: e.title,
              }),
              (0, J.jsx)(Ks, { item: e }),
              (0, J.jsx)(Js, { item: e, mode: t, className: Q.rowStatus }),
            ],
          }),
          (0, J.jsx)(Xs, { item: e, className: Z.rowDescription }),
        ],
      }),
      (0, J.jsxs)(`div`, {
        className: Z.rowControls,
        children: [
          (0, J.jsxs)(`div`, {
            className: Z.rowMeta,
            children: [(0, J.jsx)(qs, { item: e }), (0, J.jsx)(Ys, { item: e })],
          }),
          (0, J.jsx)(Ws, {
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
function $s({
  mode: e,
  plugins: t,
  query: n = ``,
  pendingKeys: r,
  onToggle: i,
  onRemove: a,
  onUpdate: s,
  onGetMore: c,
  viewMode: l = `grid`,
  className: u,
}) {
  return (0, J.jsxs)(`div`, {
    className: [Q.panel, u].filter(Boolean).join(` `),
    "data-testid": o.pluginsPanel.root,
    children: [
      (0, J.jsx)(ec, { mode: e, plugins: t, onGetMore: c }),
      (0, J.jsx)(tc, {
        mode: e,
        plugins: t,
        query: n,
        pendingKeys: r,
        onToggle: i,
        onRemove: a,
        onUpdate: s,
        viewMode: l,
      }),
    ],
  });
}
function ec({ mode: e, plugins: t, onGetMore: n }) {
  let { t: r } = T([`unrealEngine`]),
    i = t.filter((t) => (e === `manage` && t.status ? t.status === `installed` : t.on)).length;
  return (0, J.jsxs)(`div`, {
    className: Q.header,
    children: [
      (0, J.jsx)(h, {
        variant: `paragraph-sm`,
        as: `p`,
        children: r(
          e === `install` ? `unrealEngine:plugin.hintInstall` : `unrealEngine:plugin.hintManage`,
        ),
      }),
      (0, J.jsxs)(`span`, {
        className: Q.headerMeta,
        children: [
          t.length > 0 &&
            (0, J.jsx)(h, {
              variant: `body-sm`,
              color: `secondary`,
              as: `span`,
              className: Q.count,
              "data-testid": o.pluginsPanel.count,
              children:
                e === `install`
                  ? r(`unrealEngine:install.modulesSelected`, { selected: i, total: t.length })
                  : r(`unrealEngine:plugin.installedCount`, { installed: i, total: t.length }),
            }),
          n &&
            (0, J.jsx)(d, {
              href: `#`,
              onClick: (e) => {
                e.preventDefault(), n();
              },
              className: Q.getMore,
              "data-testid": o.pluginsPanel.getMore,
              children: r(`unrealEngine:plugin.getMore`),
            }),
        ],
      }),
    ],
  });
}
function tc({
  mode: e,
  plugins: t,
  query: n,
  pendingKeys: r,
  onToggle: i,
  onRemove: a,
  onUpdate: s,
  viewMode: c,
}) {
  let { t: l } = T([`unrealEngine`]),
    u = n.trim().toLowerCase(),
    d = u ? t.filter((e) => e.title.toLowerCase().includes(u)) : t;
  if (t.length === 0)
    return (0, J.jsx)(h, {
      variant: `body-sm`,
      color: `secondary`,
      as: `p`,
      "data-testid": o.pluginsPanel.empty,
      children: l(
        e === `install` ? `unrealEngine:plugin.emptyInstall` : `unrealEngine:plugin.emptyManage`,
      ),
    });
  if (d.length === 0)
    return (0, J.jsx)(h, {
      variant: `body-sm`,
      color: `secondary`,
      as: `p`,
      "data-testid": o.pluginsPanel.noMatch,
      children: l(`unrealEngine:plugin.noMatch`, { query: n.trim() }),
    });
  let f = c === `list` ? Qs : Zs;
  return (0, J.jsx)(`div`, {
    className: c === `list` ? Z.list : Z.grid,
    "data-view-mode": c,
    children: d.map((t) =>
      (0, J.jsx)(
        f,
        {
          item: t,
          mode: e,
          busy: r?.has(t.key) ?? !1,
          onToggle: (e) => i(t.key, e),
          onRemove: () => a?.(t.key),
          onUpdate: () => s?.(t.key),
        },
        t.key,
      ),
    ),
  });
}
function nc({ query: e, onQueryChange: t, viewMode: n, onViewModeChange: r, "data-testid": i }) {
  let { t: a } = T([`unrealEngine`]);
  return (0, J.jsxs)(`div`, {
    className: Q.searchBar,
    children: [
      (0, J.jsx)(g, {
        size: `md`,
        variant: `highEmphasis`,
        value: e,
        onChange: t,
        placeholder: a(`unrealEngine:plugin.searchLabel`),
        "aria-label": a(`unrealEngine:plugin.searchLabel`),
        "data-testid": i,
        className: Q.searchField,
      }),
      (0, J.jsx)(xs, { value: n, onChange: r }),
    ],
  });
}
var rc = {
  group: `hMXIenNW`,
  head: `_306IHWFi`,
  headContent: `IUDl4vDQ`,
  expand: `Ak1RZLQb`,
  chevron: `_1jWDJ3my`,
  chevronOpen: `_54TseAZd`,
  error: `NaLrnxdV`,
  children: `dB-hnXX-`,
};
function ic({ comp: e, title: t, row: n, error: r, children: i }) {
  let { t: a } = T([`games`]),
    [s, c] = (0, G.useState)(e.logic?.isDefaultExpanded ?? !1),
    l = (0, G.useId)();
  return (0, J.jsxs)(`div`, {
    className: rc.group,
    "data-testid": o.selectiveDownload.group(e.uniqueId),
    "data-expanded": s,
    children: [
      (0, J.jsxs)(`div`, {
        className: rc.head,
        children: [
          (0, J.jsx)(`button`, {
            type: `button`,
            className: rc.expand,
            onClick: () => c((e) => !e),
            "aria-expanded": s,
            "aria-controls": l,
            "aria-label": a(`games:selectiveInstall.groupExpandAria`, { title: t }),
            "data-testid": o.selectiveDownload.groupExpand(e.uniqueId),
            children: (0, J.jsx)(re, {
              width: 16,
              height: 16,
              className: `${rc.chevron} ${s ? rc.chevronOpen : ``}`,
            }),
          }),
          (0, J.jsx)(`div`, {
            className: rc.headContent,
            children: n ?? (0, J.jsx)(h, { variant: `body-md`, as: `span`, children: t }),
          }),
        ],
      }),
      r &&
        (0, J.jsx)(h, {
          variant: `body-sm`,
          color: `critical`,
          as: `p`,
          className: rc.error,
          "data-testid": o.selectiveDownload.groupError(e.uniqueId),
          children: r,
        }),
      s && (0, J.jsx)(`div`, { id: l, className: rc.children, children: i }),
    ],
  });
}
function ac(e, t, n) {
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
function oc({ title: e, row: t, countLine: n, linkLabel: r, testId: i, linkTestId: a }) {
  let { t: o } = T([`unrealEngine`, `games`]),
    [s, c] = (0, G.useState)(!1),
    l = (0, G.useId)();
  return (0, J.jsxs)(`div`, {
    className: $.row,
    "data-open": s,
    "data-testid": i,
    children: [
      (0, J.jsxs)(`div`, {
        className: $.header,
        children: [
          (0, J.jsxs)(`button`, {
            type: `button`,
            className: $.toggle,
            onClick: () => c((e) => !e),
            "aria-expanded": s,
            "aria-controls": l,
            "data-testid": `${i}-toggle`,
            children: [
              (0, J.jsx)(`span`, {
                className: $.chevronSlot,
                "aria-hidden": `true`,
                children: (0, J.jsx)(re, {
                  width: 16,
                  height: 16,
                  className: `${$.chevron} ${s ? $.chevronOpen : ``}`,
                }),
              }),
              (0, J.jsxs)(`span`, {
                className: $.text,
                children: [
                  (0, J.jsx)(h, { variant: `ui-md`, as: `span`, children: e }),
                  (0, J.jsx)(h, {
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
            (0, J.jsx)(d, {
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
        (0, J.jsx)(`div`, {
          id: l,
          className: $.body,
          children:
            t.items.length === 0
              ? (0, J.jsx)(h, {
                  variant: `body-sm`,
                  color: `secondary`,
                  as: `p`,
                  className: $.none,
                  children: o(`unrealEngine:install.summaryNoPlugins`),
                })
              : (0, J.jsx)(`ul`, {
                  className: $.items,
                  children: t.items.map((e) =>
                    (0, J.jsxs)(
                      `li`,
                      {
                        className: $.item,
                        children: [
                          (0, J.jsxs)(`div`, {
                            className: $.itemText,
                            children: [
                              (0, J.jsxs)(`span`, {
                                className: $.name,
                                children: [
                                  (0, J.jsx)(h, {
                                    variant: `body-sm`,
                                    as: `span`,
                                    children: e.name,
                                  }),
                                  e.required &&
                                    (0, J.jsx)(b, {
                                      label: o(`games:installDialog.requiredTag`),
                                      size: `sm`,
                                    }),
                                ],
                              }),
                              e.description &&
                                (0, J.jsx)(h, {
                                  variant: `body-sm`,
                                  color: `secondary`,
                                  as: `p`,
                                  className: $.description,
                                  children: e.description,
                                }),
                            ],
                          }),
                          e.size &&
                            (0, J.jsx)(h, {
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
function sc({ modules: e, plugins: t }) {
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
  return (0, J.jsxs)(`div`, {
    className: $.summary,
    "data-testid": o.installDialog.summary,
    children: [
      (0, J.jsx)(h, {
        variant: `ui-md`,
        color: `secondary`,
        as: `h3`,
        className: $.heading,
        children: n(`unrealEngine:install.summaryHeading`),
      }),
      (0, J.jsx)(oc, {
        title: n(`unrealEngine:install.tabModules`),
        row: e,
        countLine: r(e),
        linkLabel: n(`unrealEngine:install.summarySelectModules`),
        testId: o.installDialog.summaryModules,
        linkTestId: o.installDialog.summaryModulesLink,
      }),
      t &&
        (0, J.jsx)(oc, {
          title: n(`unrealEngine:install.tabPlugins`),
          row: t,
          countLine: r(t),
          linkLabel:
            t.total === 0
              ? n(`unrealEngine:install.summaryViewPlugins`)
              : n(`unrealEngine:install.summarySelectPlugins`),
          testId: o.installDialog.summaryPlugins,
          linkTestId: o.installDialog.summaryPluginsLink,
        }),
    ],
  });
}
function cc(e, t, n) {
  let { plugins: r, isLoading: i } = Dt(e, t),
    a = (0, G.useMemo)(() => r.map((e) => e.appId), [r]),
    { sizes: o, isLoading: s } = Ot(e, a, t),
    c = Hs();
  return {
    plugins: r,
    isLoading: i,
    items: (0, G.useMemo)(() => lc(r, n, o, c), [r, n, o, c]),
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
function lc(e, t, n, r) {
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
function uc({
  moduleCards: e,
  selectedIds: t,
  formatModuleTotal: n,
  onOpenModules: r,
  plugins: i,
}) {
  let a = Ct(),
    o = ps(),
    s = ds(),
    c = e.filter((e) => e.isRequired || t.has(e.uniqueId)),
    l = c.reduce((e, t) => e + (t.installSize ?? 0), 0),
    u = i?.items.filter((e) => e.on) ?? [],
    d = u.reduce((e, t) => e + (t.installSize ?? 0), 0);
  return (0, J.jsx)(sc, {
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
function dc({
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
  let { t: m } = T([`unrealEngine`]);
  return (0, J.jsx)(C, {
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
        ? (0, J.jsxs)(`div`, {
            className: X.modulesToolbar,
            children: [
              (0, J.jsx)(g, {
                size: `md`,
                variant: `highEmphasis`,
                value: c,
                onChange: l,
                placeholder: m(`unrealEngine:install.modulesSearchLabel`),
                "aria-label": m(`unrealEngine:install.modulesSearchLabel`),
                "data-testid": `install-dialog-modules-search`,
                className: X.modulesSearch,
              }),
              (0, J.jsx)(xs, { value: f, onChange: p }),
            ],
          })
        : e === `plugins`
          ? (0, J.jsx)(nc, {
              query: u,
              onQueryChange: d,
              viewMode: f,
              onViewModeChange: p,
              "data-testid": `install-dialog-plugins-search`,
            })
          : void 0,
  });
}
function fc(e, t, n) {
  let r = new Set((t ?? []).map(k)),
    i = new Set();
  for (let t of e) {
    let e = k(t.appId),
      a = n[t.appId.itemId];
    r.has(e) && a && !me(a) && i.add(e);
  }
  return i;
}
function pc(e, t, n, r) {
  let i = k(t.appId),
    a = n.length > 0,
    {
      data: o,
      isFetching: s,
      dataUpdatedAt: c,
      errorUpdatedAt: l,
    } = Ce({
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
    (p === void 0 && l < t) || f({ subject: i, key: [...fc(n, p, r)].sort().join(`,`) });
  }, [e, a, s, c, l, o, n, r, i, d]);
  let p = d?.subject === i ? d : null,
    m = p?.key ?? ``;
  return {
    defaultOnKeys: (0, G.useMemo)(() => new Set(m ? m.split(`,`) : []), [m]),
    latchId: p ? `${i}|${m}` : null,
  };
}
function mc(e, t) {
  F(`prefetch_manifest`, { appId: e, hold: t }).catch((e) =>
    a(`warn`, `Install.ManifestHoldFailed`, `manifest hold failed`, {
      ...M(e),
      context: { hold: t },
    }),
  );
}
function hc(e, t) {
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
        mc(r.current, `pin`),
        () => {
          (i.current = null), mc(r.current, `release`);
        }
      );
  }, [t]),
    (0, G.useEffect)(() => {
      if (!t || i.current === n) return;
      let e = setTimeout(() => {
        (i.current = n), mc(r.current, `select`);
      }, 300);
      return () => clearTimeout(e);
    }, [t, n]);
}
var gc = `resolve_sd_selection failed`;
function _c(e, t, n) {
  let [r, i] = (0, G.useState)(() => new Set(n?.() ?? [])),
    [o, s] = (0, G.useState)(null),
    [c, l] = (0, G.useState)(!1),
    u = (0, G.useRef)(r),
    d = (0, G.useRef)(t),
    f = (0, G.useRef)(0),
    p = (0, G.useCallback)((e) => {
      (u.current = e), i(e);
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
            .then(() => V.resolveSdSelection(r, e))
            .then((i) => {
              if (n !== f.current) return;
              if (i.status === `error` || !Bi(i.data)) {
                l(!1), s(null), ha(gc, k(r), i.status === `error` ? i.error : ma);
                return;
              }
              let o = i.data,
                c = (t ?? []).filter((e) => !o.selected.includes(e));
              c.length > 0
                ? g([...o.selected, ...c])
                : (l(!1),
                  s(o),
                  p(new Set([...o.selected, ...ji(d.current, o.selected)])),
                  a(`debug`, `Install.SelectionResolved`, `selection resolved`, {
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
              n === f.current && (l(!1), s(null), ha(gc, k(r), e));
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
        let t = Ri(d.current, u.current, e);
        return p(t), g(Array.from(t)), t;
      },
      [g, p],
    );
  return {
    selected: r,
    view: o,
    pending: c,
    locked: (0, G.useMemo)(() => new Set(o?.locked ?? []), [o]),
    groupErrors: (0, G.useMemo)(() => (o && !c ? o.groupErrors : Gi(d.current, r)), [o, c, r]),
    seed: _,
    toggle: v,
  };
}
function vc(e, t) {
  if (e?.components && e.components.length > 0) {
    let t = Di(e.components, Mi(e.components), e);
    if (t.installSize > 0) return t;
  }
  return t
    ? { downloadSize: t.downloadSize, installSize: t.installSize }
    : { downloadSize: 0, installSize: 0 };
}
function yc(e, t) {
  let n = Mi(e);
  if (t.length === 0) return n;
  let r = bc(e, t);
  return Array.from(ji(e, [...n, ...r]));
}
function bc(e, t) {
  if (t.length === 0) return [];
  let n = new Set(t.map((e) => e.toLowerCase()));
  return e.filter((e) => e.tags.some((e) => n.has(e.toLowerCase()))).map((e) => e.uniqueId);
}
var xc = `install-dialog-addons-select-all-toggle`,
  Sc = (e) => `install-dialog-addon-toggle-${e}`;
function Cc(e, t, n, r = new Set()) {
  let i = new Map((t ?? []).map((e) => [k(e.appId), e.shouldBeInstalled])),
    a = {};
  for (let t of e) {
    let e = k(t.appId);
    a[e] = r.has(e) ? !0 : (i.get(e) ?? n.has(e));
  }
  return a;
}
function wc(e) {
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
function Tc({
  game: e,
  isOpen: t,
  onClose: n,
  initialSelectedTags: r = [],
  onInstallStart: i,
  onInstallNotStarted: c,
  preselectAddonIds: u,
  titleAddon: d,
  titleOverride: p,
  subjectCard: g,
  installBlocked: v = !1,
  onGetMorePlugins: x,
  surface: ee,
  entitlement: S,
}) {
  let { t: C } = T([`common`, `games`, `unrealEngine`, `errors`]),
    re = (0, G.useId)(),
    w = S?.owned === !1,
    oe = t && !w,
    [se, ce] = (0, G.useState)(!1),
    E = (0, G.useRef)(0),
    le = (0, G.useRef)(r);
  le.current = r;
  let de = Ct(),
    D = Se(),
    pe = D.getQueryData(Ue.game(e.appId)),
    me = D.getQueryData(Ge.game(e.appId)),
    A = Ke(e.appId.namespaceId),
    he = e.appId.namespaceId === `ue`,
    j = ps(),
    _e = (0, G.useCallback)((e) => (A ? j(e) : e.title), [A, j]),
    ye = vc(pe, me),
    be = ye.installSize <= 0,
    xe = pe?.components ?? [],
    [N, we] = (0, G.useState)(``),
    Te = Tt(N),
    Ee = pt((e) => e.desktopShortcutOnInstall),
    De = pt((e) => e.setDesktopShortcutOnInstall),
    Oe = Si(ve(), e.appId),
    P = Oe && Ee,
    [ke, Ae] = (0, G.useState)(ye.downloadSize),
    [je, Me] = (0, G.useState)(ye.installSize),
    [I, Ne] = (0, G.useState)(be && !w),
    [L, R] = (0, G.useState)(xe),
    [Pe, Fe] = (0, G.useState)(pe !== void 0),
    [Ie, Le] = (0, G.useState)(() => ({
      baseDownloadSize: pe?.baseDownloadSize,
      baseInstallSize: pe?.baseInstallSize,
    })),
    {
      selected: Re,
      view: ze,
      pending: Be,
      locked: Ve,
      groupErrors: We,
      seed: qe,
      toggle: Je,
    } = _c(e.appId, L, () => Mi(xe)),
    [Ye, Xe] = (0, G.useState)(!1),
    [H, Qe] = (0, G.useState)(null),
    [$e, et] = (0, G.useState)(null),
    [tt, nt] = (0, G.useState)(null),
    [U, rt] = (0, G.useState)(null),
    [W, it] = (0, G.useState)(`settings`),
    [at, ot] = (0, G.useState)(``),
    [st, ct] = bs(),
    [lt, ut] = (0, G.useState)(``),
    [dt, ft] = (0, G.useState)(!1),
    [mt, ht] = (0, G.useState)(!1),
    [gt, _t] = (0, G.useState)({}),
    vt = (0, G.useRef)(new Set()),
    yt = (0, G.useRef)(Re);
  (0, G.useEffect)(() => {
    yt.current = Re;
  }, [Re]);
  let { startInstall: bt, getManifestInfo: xt } = Fa(),
    Dt = He(e.appId.itemId),
    Ot = p || ue(e, Dt),
    K = k(e.appId),
    kt = (0, G.useRef)(K),
    At = (0, G.useRef)(null);
  (0, G.useEffect)(
    () => (
      it(`settings`),
      ot(``),
      ut(``),
      ft(!1),
      ht(!1),
      _t({}),
      vt.current.clear(),
      () => {
        E.current += 1;
      }
    ),
    [t, K],
  ),
    hc(e.appId, oe);
  let jt = (0, G.useMemo)(() => Hi(L, ze), [L, ze]),
    Mt = (0, G.useMemo)(() => jt.filter((e) => !e.invisible), [jt]),
    Nt = (0, G.useCallback)((e) => e.isRequired || Ve.has(e.uniqueId), [Ve]),
    Pt = ac(L, We, _e),
    Ft = Pt.size > 0,
    It = Mt.some((e) => !e.isRequired),
    Lt = A,
    Rt = (0, G.useMemo)(() => {
      let e = Ie.baseInstallSize;
      return !A || e == null || e <= 0
        ? Mt
        : [
            {
              title: ss,
              titleTranslate: !1,
              description: ``,
              isRequired: !0,
              uniqueId: ss,
              isDefaultSelected: !0,
              tags: [],
              invisible: !1,
              installSize: e,
              downloadSize: Ie.baseDownloadSize ?? null,
            },
            ...Mt,
          ];
    }, [A, Ie.baseInstallSize, Ie.baseDownloadSize, Mt]),
    zt = Rt.filter((e) => e.isRequired || Re.has(e.uniqueId)).length,
    Bt = (W === `modules` && !It) || (W === `plugins` && (!he || w)) ? `settings` : W,
    Vt = St().data,
    Ht = z((e) => e.catalog),
    Ut = B((e) => e.states),
    q = (0, G.useMemo)(() => xa(e, Vt ?? [], Ht, Ut), [e, Vt, Ht, Ut]),
    Wt = q.length > 0,
    Gt = (u ?? []).map(k).sort().join(`,`),
    Kt = (0, G.useMemo)(() => new Set(Gt ? Gt.split(`,`) : []), [Gt]),
    qt = (0, G.useMemo)(
      () => q.filter((e) => Kt.has(k(e.appId))).map((e) => ue(e, Ht[e.appId.itemId])),
      [q, Kt, Ht],
    ),
    { data: Jt, isLoading: Yt } = Ce({
      queryKey: [`dlc-manifest-sizes`, K, ...q.map((e) => k(e.appId))],
      queryFn: () =>
        F(`get_dlc_manifest_sizes`, { parentAppId: e.appId, items: q.map((e) => e.appId) }),
      enabled: oe && Wt,
      staleTime: 0,
    }),
    {
      plugins: Xt,
      isLoading: Zt,
      items: Qt,
      selectedSizes: $t,
      totalsPending: en,
    } = cc(e.appId, oe && he, gt),
    tn = Xt.length > 0,
    { data: nn, isLoading: rn } = Ce({
      queryKey: [`dlc-config`, K],
      queryFn: () => F(`get_app_configuration`, { parentAppId: e.appId }),
      enabled: oe && (Wt || he),
      staleTime: 0,
    }),
    an = os(Jt, Yt),
    { defaultOnKeys: on, latchId: sn } = pc(oe, e, q, Ht),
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
    [pn, mn] = (0, G.useState)({}),
    hn = (0, G.useRef)(new Set());
  (0, G.useEffect)(() => {
    hn.current = new Set();
  }, [K]),
    (0, G.useEffect)(() => {
      t
        ? (mn((e) => {
            let t = Cc(q, nn, on, Kt);
            for (let n of hn.current) n in t && n in e && (t[n] = e[n]);
            return t;
          }),
          ln(sn))
        : ((hn.current = new Set()), ln(null));
    }, [t, q, nn, on, sn, Kt]),
    (0, G.useEffect)(() => {
      if (!t || !tn) return;
      let e = new Map((nn ?? []).map((e) => [k(e.appId), e.shouldBeInstalled]));
      _t((t) => {
        let n = {};
        for (let r of Xt) {
          let i = k(r.appId);
          n[i] = vt.current.has(i) ? (t[i] ?? r.defaultSelected) : (e.get(i) ?? r.defaultSelected);
        }
        return n;
      });
    }, [t, tn, Xt, nn]);
  let gn = (0, G.useCallback)((e, t) => {
      vt.current.add(e), _t((n) => ({ ...n, [e]: !t }));
    }, []),
    _n = (0, G.useCallback)((e) => {
      hn.current.add(e), mn((t) => ({ ...t, [e]: !t[e] }));
    }, []),
    vn = q.map((e) => k(e.appId)).filter((e) => an(e).selectable),
    yn = vn.length > 0 && vn.every((e) => pn[e]),
    bn = (e) => {
      for (let e of vn) hn.current.add(e);
      mn((t) => ({ ...t, ...Object.fromEntries(vn.map((t) => [t, e])) }));
    },
    xn = d ? (pn[k(d.appId)] ?? Kt.has(k(d.appId))) : !1,
    Sn = (0, G.useMemo)(() => {
      let e = 0;
      for (let t of q) {
        let n = k(t.appId);
        pn[n] && (e += dn[n] ?? 0);
      }
      return e;
    }, [q, pn, dn]),
    Cn = (0, G.useMemo)(() => {
      let e = 0;
      for (let t of q) {
        let n = k(t.appId);
        pn[n] && (e += fn[n] ?? 0);
      }
      return e;
    }, [q, pn, fn]),
    wn = (0, G.useCallback)(
      (e) => {
        let t = Je(e),
          n = Di(L, Array.from(t), Ie);
        Ae(n.downloadSize), Me(n.installSize);
      },
      [Je, L, Ie],
    );
  (0, G.useEffect)(() => {
    let e = Ui(ze);
    !e ||
      e.installSize <= 0 ||
      (Ae(e.downloadSize), Me(e.installSize), Xe(!1), Ne(!1), rt((e) => (Rs(e) ? null : e)));
  }, [ze]);
  let Tn = (0, G.useCallback)(
      (t, n, r) => {
        let { selectedTags: i, estimate: o } = wc(r),
          s = Ge.game(e.appId, i),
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
            xt(e.appId, i, `install_dialog`)
              .then((e) => {
                e.installSize > 0 && D.setQueryData(s, e), kt.current === t && c(e);
              })
              .catch((r) => {
                a(`warn`, `Install.ManifestFallbackFailed`, `manifest fallback failed`, {
                  ...M(r),
                  reason: n,
                  app_id: k(e.appId),
                  context: { error: r },
                }),
                  kt.current === t && (rt(Bs(r, { platformIsFinal: A }) ?? zs(r)), Ne(!1));
              }));
      },
      [K, xt, D, A],
    ),
    En = (0, G.useCallback)(
      (t) => {
        let n = (n) => {
            if ((Fe(!0), n?.components && n.components.length > 0)) {
              R(n.components),
                Le({ baseDownloadSize: n.baseDownloadSize, baseInstallSize: n.baseInstallSize });
              let r = yc(n.components, le.current);
              qe(r, null, bc(n.components, le.current));
              let i = Di(n.components, r, n);
              i.installSize > 0
                ? (Ae(i.downloadSize), Me(i.installSize), Xe(!1), Ne(!1))
                : (a(
                    `warn`,
                    `Install.ComponentSizesMissing`,
                    `SD components have null sizes, falling back to manifest`,
                    { app_id: k(e.appId) },
                  ),
                  Tn(t, `sd-null-sizes`, { kind: `selection`, tags: Ni(r, n.components) }));
            } else R([]), Tn(t, `no-sd-components`, { kind: `whole-build` });
          },
          r = D.getQueryData(Ue.game(e.appId));
        r === void 0
          ? (Ne(!0),
            Fe(!1),
            F(`get_selective_download_info`, { appId: e.appId, purpose: `install_dialog` })
              .then((e) => {
                kt.current === t && n(e);
              })
              .catch((n) => {
                if (
                  (a(`warn`, `Install.ComponentInfoFailed`, `SD info unavailable`, {
                    ...M(n),
                    app_id: k(e.appId),
                    context: { error: n },
                  }),
                  kt.current !== t)
                )
                  return;
                let r = Bs(n, { platformIsFinal: A });
                r === null ? (Fe(!0), rt(zs(n)), Ne(!1)) : (rt(r), Ne(!1));
              }))
          : n(r);
      },
      [K, Tn, D, A, qe],
    );
  (0, G.useEffect)(() => {
    kt.current = K;
    let n = K;
    if (t) {
      if ((rt(null), !N)) {
        let t = A ? Ze(D) : Promise.resolve([]);
        Promise.all([F(`get_settings`), t])
          .then(([t, r]) => {
            if (kt.current !== n) return;
            let i = Et(e.appId, t, r, fe.getState().installDirDefaults);
            we((e) => e || i);
          })
          .catch((e) => {
            a(`warn`, `Install.DefaultDirLoadFailed`, `get_settings failed`, {
              ...M(e),
              context: { error: O(e) },
            });
          });
      }
      w ? (R([]), Le({}), Fe(!1), Ae(0), Me(0), Ne(!1)) : En(n);
    }
  }, [t, K, D, A, En, w]);
  let Dn = (0, G.useCallback)(() => {
    rt(null),
      D.removeQueries({ queryKey: Ue.game(e.appId) }),
      D.removeQueries({ queryKey: Ge.game(e.appId) }),
      En(kt.current);
  }, [K, D, En]);
  (0, G.useEffect)(() => {
    if (!t) return;
    let e = null,
      n = !1;
    return (
      (async () => {
        try {
          let { listen: t } = await s(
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
            let r = yt.current,
              i = Array.from(
                ji(
                  t,
                  t.filter((e) => e.isRequired || r.has(e.uniqueId)).map((e) => e.uniqueId),
                ),
              );
            R(t),
              Le({
                baseDownloadSize: e.payload.info.baseDownloadSize,
                baseInstallSize: e.payload.info.baseInstallSize,
              }),
              qe(i, i);
            let a = Di(t, i, e.payload.info);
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
  }, [t, K, qe]),
    (0, G.useEffect)(() => {
      if (!t || !N) {
        Qe(null), et(null);
        return;
      }
      let e = !1,
        n = setTimeout(() => {
          F(`get_disk_free_space`, { path: N })
            .then((t) => {
              e || Qe(t);
            })
            .catch((t) => {
              a(`warn`, `Install.FreeSpaceQueryFailed`, `get_disk_free_space failed`, {
                ...M(t),
                context: { error: O(t) },
              }),
                e || Qe(null);
            })
            .finally(() => {
              e || et(N);
            });
        }, 300);
      return () => {
        (e = !0), clearTimeout(n);
      };
    }, [t, N]),
    (0, G.useEffect)(() => {
      if (!t || !N) {
        nt(null);
        return;
      }
      nt(null);
      let e = setTimeout(() => {
        F(`check_install_location_writable`, { path: N })
          .then(nt)
          .catch(() => nt(null));
      }, 300);
      return () => clearTimeout(e);
    }, [t, N]);
  let On = (0, G.useMemo)(() => qi(Re, L, ze, Be), [Re, L, ze, Be]),
    kn = L.length > 0 ? On : null,
    { data: An } = Ce({
      queryKey: [`install-path-depth`, K, kn],
      queryFn: () => F(`get_install_path_depth`, { appId: e.appId, selectedTags: kn }),
      enabled: oe && !I && Pe && U === null,
      staleTime: 1 / 0,
      retry: !1,
    }),
    jn = vs(N, An),
    Mn = je + Sn + $t.install,
    Nn = ke + Cn + $t.download,
    Pn = Ji(H, Mn) && !Ye,
    Fn = H !== null && Mn > 0 && !Pn && Mn > H * 0.9,
    In = t && N !== `` && $e === N,
    Ln = In && H !== null,
    Rn = tt === `notWritable`,
    zn = tt === `unavailable`,
    Bn = Rn || zn,
    Vn = un || (on.size > 0 && rn) || (he && Zt) || (tn && rn),
    Hn = (0, G.useRef)(null),
    Un = (0, G.useCallback)(() => ((Hn.current ??= crypto.randomUUID()), Hn.current), []),
    Wn = (0, G.useRef)(!1),
    Gn = (0, G.useRef)(!1),
    Kn = (0, G.useCallback)(() => {
      if (Gn.current || I || U !== null || je <= 0) return;
      Gn.current = !0;
      let t = In ? H : null;
      l(`Game.InstallDialogShown`, {
        ...ge(e.appId),
        operation_id: Un(),
        result: `succeeded`,
        reason: null,
        has_enough_space: t === null ? null : !Pn,
        required_bytes: je,
        free_bytes: t,
        has_selective_download: L.length > 0,
      });
    }, [I, U, je, In, H, Pn, L.length, e.appId, Un]),
    qn = (0, G.useCallback)(
      (t, n) => {
        Wn.current ||
          ((Wn.current = !0),
          Kn(),
          l(`User.GameInstallDialogClosed`, {
            ...ge(e.appId),
            operation_id: Un(),
            result: t,
            reason: n,
          }));
      },
      [e.appId, Un, Kn],
    ),
    Jn = (0, G.useCallback)(() => {
      (E.current += 1),
        qn(
          `cancelled`,
          _s({
            isLoading: I || Vn,
            loadError: U,
            installBlocked: v,
            insufficientSpace: Pn,
            locationUnavailable: zn,
            locationNotWritable: Rn,
          }),
        ),
        n();
    }, [qn, I, Vn, U, v, Pn, zn, Rn, n]),
    Yn = (0, G.useCallback)(async () => {
      let t = At.current,
        r = Un();
      qn(`confirmed`, null), i?.(), n();
      let o = (e) => (pn[e] ?? !1) && an(e).selectable,
        s = q.filter((e) => o(k(e.appId))).map((e) => e.appId),
        l = () =>
          !t || t.isCurrent()
            ? !1
            : (a(
                `debug`,
                `Install.RequestTakenOver`,
                `An install dialog confirm stood down for a later install request`,
                { app_id: K },
              ),
              c?.(),
              !0);
      if (l()) return;
      if (Wt) {
        let t = q.map((e) => ({ appId: e.appId, shouldBeInstalled: o(k(e.appId)) }));
        try {
          let n = await V.setAppConfiguration(e.appId, t, !1);
          if (n.status === `error`) throw n.error;
        } catch (e) {
          a(`debug`, `Install.AddonSelectionSaveFailed`, `Failed to persist add-on selection`, {
            ...M(e),
            context: { error: e },
          });
        }
      }
      if (l()) return;
      let u = Xt.filter((e) => vt.current.has(k(e.appId))).map((e) => ({
        appId: e.appId,
        shouldBeInstalled: gt[k(e.appId)] ?? e.defaultSelected,
      }));
      if (u.length > 0)
        try {
          let t = await V.setAppConfiguration(e.appId, u, !1);
          if (t.status === `error`) throw t.error;
        } catch (e) {
          a(
            `debug`,
            `Install.EnginePluginSelectionSaveFailed`,
            `Failed to persist engine-plugin selection`,
            { ...M(e), context: { error: e } },
          );
        }
      if (l() || (fa(e) && (await pa(e.appId, { autoUpdate: mt }, D)), l())) return;
      dt && No.arm(K);
      let d = bt(e, N, L.length > 0 ? On : void 0, {
        createShortcut: P,
        hasSelectiveDownload: L.length > 0,
        operationId: r,
        secondaryActions: s,
        surface: ee,
      });
      t?.release();
      let f = await d;
      dt && !f && No.clear(K), f || c?.(), f && P && (await Ci(e.appId, Ot));
    }, [e, N, P, Ot, On, L, bt, n, i, c, Wt, q, pn, an, tn, Xt, gt, dt, mt, A, K, Un, qn, ee]),
    Xn = (0, G.useCallback)(async () => {
      let e = w,
        t = E.current;
      if (S) {
        ce(!0);
        let n = await S.ensure(() => E.current === t);
        if ((ce(!1), !n || e || E.current !== t)) return;
      }
      let n = Ma(K);
      At.current = n;
      try {
        await Yn();
      } finally {
        n.release();
      }
    }, [K, Yn, w, S]);
  (0, G.useEffect)(() => {
    t
      ? Gn.current ||
        I ||
        (U === null
          ? In && Kn()
          : ((Gn.current = !0),
            l(`Game.InstallDialogShown`, {
              ...ge(e.appId),
              operation_id: Un(),
              result: `failed`,
              reason: gs(U),
              has_enough_space: null,
              required_bytes: null,
              free_bytes: null,
              has_selective_download: L.length > 0,
            })))
      : ((Gn.current = !1), (Wn.current = !1), (Hn.current = null), rt(null));
  }, [t, I, U, In, Kn, L.length, e.appId, Un]);
  let Zn = (0, G.useCallback)(async () => {
      try {
        let e = { directory: !0 };
        N && (e.defaultPath = N);
        let t = await wt(e);
        t && typeof t == `string` && we(t);
      } catch {}
    }, [N]),
    Qn = (e) =>
      I
        ? C(`games:installDialog.calculating`)
        : U === null
          ? de(e)
          : C(`games:installDialog.unavailable`),
    $n = I || (en && U === null),
    er = (e) => ($n ? C(`games:installDialog.calculating`) : Qn(e)),
    tr =
      Wt &&
      (0, J.jsxs)(hs, {
        title: C(`games:installDialog.addonsTitle`),
        tabbed: Lt,
        defaultOpen: qt.length > 0,
        summary: Sn > 0 ? de(Sn) : void 0,
        "data-testid": `install-dialog-addons`,
        children: [
          qt.length === 0 &&
            (0, J.jsx)(h, {
              variant: `body-sm`,
              color: `secondary`,
              as: `p`,
              children: C(`games:installDialog.addonsChooseHint`),
            }),
          un &&
            (0, J.jsx)(h, {
              variant: `body-sm`,
              color: `secondary`,
              as: `p`,
              "data-testid": o.installDialog.addonsLoading,
              children: C(`games:installDialog.addonsLoading`),
            }),
          !un &&
            vn.length > 1 &&
            (0, J.jsxs)(`div`, {
              className: `${X.row} ${X.selectAllRow}`,
              children: [
                (0, J.jsx)(`div`, {
                  className: X.rowText,
                  children: (0, J.jsx)(`label`, {
                    className: X.rowLabel,
                    htmlFor: xc,
                    children: (0, J.jsx)(h, {
                      variant: `body-sm`,
                      as: `span`,
                      children: C(`games:installDialog.addonsSelectAll`),
                    }),
                  }),
                }),
                (0, J.jsx)(`div`, {
                  className: X.rowControl,
                  children: (0, J.jsx)(te, {
                    checked: yn,
                    onChange: bn,
                    size: `sm`,
                    id: xc,
                    "aria-label": C(`games:installDialog.addonsSelectAll`),
                    "data-testid": o.installDialog.addonsSelectAll,
                  }),
                }),
              ],
            }),
          (un ? [] : q).map((e) => {
            let t = k(e.appId),
              n = ue(e, Ht[e.appId.itemId]),
              r = an(t);
            return (0, J.jsxs)(
              `div`,
              {
                className: X.row,
                "data-testid": `addon-${t}`,
                children: [
                  (0, J.jsx)(`div`, {
                    className: X.rowText,
                    children: r.selectable
                      ? (0, J.jsx)(`label`, {
                          className: X.rowLabel,
                          htmlFor: Sc(t),
                          children: (0, J.jsx)(h, { variant: `body-sm`, as: `span`, children: n }),
                        })
                      : (0, J.jsx)(h, { variant: `body-sm`, as: `span`, children: n }),
                  }),
                  (0, J.jsxs)(`div`, {
                    className: X.rowControl,
                    children: [
                      (0, J.jsx)(h, {
                        variant: `body-sm`,
                        color: `secondary`,
                        as: `span`,
                        className: X.rowSize,
                        children: r.label,
                      }),
                      r.selectable &&
                        (0, J.jsx)(te, {
                          checked: pn[t] ?? !1,
                          onChange: () => _n(t),
                          size: `sm`,
                          id: Sc(t),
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
    nr =
      qt.length > 0 &&
      (0, J.jsx)(h, {
        variant: `body-sm`,
        color: `secondary`,
        as: `p`,
        "data-testid": `install-dialog-addon-requires-base`,
        children: C(`games:installDialog.addonRequiresBase`, { addon: qt.join(`, `), game: Ot }),
      }),
    rr =
      A &&
      (0, J.jsxs)(`div`, {
        className: X.options,
        children: [
          (0, J.jsx)(f, {
            checked: dt,
            onClick: () => ft((e) => !e),
            label: C(`unrealEngine:install.autoLaunchLabel`),
            "data-testid": `install-dialog-auto-launch`,
          }),
          (0, J.jsx)(f, {
            checked: mt,
            onClick: () => ht((e) => !e),
            label: C(`unrealEngine:install.autoUpdateLabel`),
            "data-testid": `install-dialog-auto-update`,
          }),
        ],
      }),
    ir = (0, J.jsx)($s, {
      mode: `install`,
      plugins: Qt,
      query: lt,
      viewMode: st,
      onToggle: (e, t) => gn(e, !t),
      onGetMore: x,
      className: `${X.panelStack} ${X.scrollGutter}`,
    }),
    ar =
      Lt &&
      !w &&
      (0, J.jsx)(uc, {
        moduleCards: Rt,
        selectedIds: Re,
        formatModuleTotal: Qn,
        onOpenModules: It ? () => it(`modules`) : void 0,
        plugins: he ? { items: Qt, onOpen: () => it(`plugins`) } : void 0,
      }),
    or = (0, J.jsxs)(`div`, {
      className: X.field,
      children: [
        (0, J.jsxs)(`div`, {
          className: X.pathRow,
          children: [
            (0, J.jsx)(y, {
              className: X.pathInput,
              label: C(`games:installDialog.installLocation`),
              value: Te,
              onChange: () => {},
              dir: `ltr`,
              readOnly: !0,
              error: Bn,
              "data-location-status": tt ?? `pending`,
              "data-testid": `install-dialog-path`,
            }),
            (0, J.jsx)(m, {
              variant: `secondary`,
              size: `md`,
              onClick: () => void Zn(),
              "data-testid": `install-dialog-browse`,
              children: C(`games:actions.browse`),
            }),
          ],
        }),
        Rn &&
          (0, J.jsx)(h, {
            variant: `body-sm`,
            color: `critical`,
            as: `p`,
            "data-testid": `install-dialog-location-not-writable`,
            children: C(`games:installDialog.locationNotWritable`),
          }),
        zn &&
          (0, J.jsx)(h, {
            variant: `body-sm`,
            color: `critical`,
            as: `p`,
            "data-testid": `install-dialog-location-unavailable`,
            children: C(`games:installDialog.locationUnavailable`),
          }),
        !Bn &&
          jn &&
          An?.pathLimit != null &&
          (0, J.jsx)(h, {
            variant: `body-sm`,
            color: `warning`,
            as: `p`,
            "data-testid": `install-dialog-location-too-long`,
            children: C(`games:installDialog.locationTooLong`, { limit: An.pathLimit }),
          }),
      ],
    }),
    sr =
      Oe &&
      (0, J.jsx)(te, {
        checked: Ee,
        onChange: De,
        label: C(`games:installDialog.createShortcut`),
        "data-testid": `install-dialog-shortcut`,
      }),
    cr = (e) => {
      let t = _e(e),
        n = Nt(e);
      return (0, J.jsxs)(
        `div`,
        {
          className: X.row,
          "data-testid": o.selectiveDownload.option(e.uniqueId),
          children: [
            (0, J.jsxs)(`div`, {
              className: X.rowText,
              children: [
                (0, J.jsxs)(`div`, {
                  className: X.rowTitleLine,
                  children: [
                    (0, J.jsx)(h, { variant: `body-sm`, as: `span`, children: t }),
                    n && (0, J.jsx)(b, { label: C(`games:installDialog.requiredTag`), size: `sm` }),
                  ],
                }),
                e.description &&
                  (0, J.jsx)(h, {
                    variant: `body-sm`,
                    color: `secondary`,
                    as: `span`,
                    children: e.description,
                  }),
              ],
            }),
            (0, J.jsxs)(`div`, {
              className: X.rowControl,
              children: [
                e.installSize != null &&
                  (0, J.jsx)(h, {
                    variant: `body-sm`,
                    color: `secondary`,
                    as: `span`,
                    className: X.rowSize,
                    children: de(e.installSize),
                  }),
                (0, J.jsx)(te, {
                  size: `sm`,
                  checked: n || Re.has(e.uniqueId),
                  disabled: n,
                  onChange: () => wn(e.uniqueId),
                  "aria-label": C(
                    n
                      ? `games:selectiveInstall.requiredAria`
                      : `games:selectiveInstall.componentAria`,
                    { title: t },
                  ),
                  "data-forced": !e.isRequired && Ve.has(e.uniqueId),
                  "data-testid": o.selectiveDownload.toggle(e.uniqueId),
                }),
              ],
            }),
          ],
        },
        e.uniqueId,
      );
    },
    lr = (e) =>
      e.comp.logic?.isGroup
        ? (0, J.jsx)(
            ic,
            {
              comp: e.comp,
              title: _e(e.comp),
              row: Ki(e.comp) ? null : cr(e.comp),
              error: Pt.get(e.comp.uniqueId) ?? null,
              children: e.children.map(lr),
            },
            e.comp.uniqueId,
          )
        : cr(e.comp),
    ur = Wi(Mt).map(lr),
    dr =
      It &&
      (0, J.jsx)(hs, {
        title: C(`games:installDialog.optionsTitle`),
        defaultOpen: !1,
        summary: !I && U === null && je > 0 ? de(je) : void 0,
        "data-testid": `install-dialog-options`,
        children: ur,
      }),
    fr = (0, J.jsxs)(`div`, {
      className: `${X.panelStack} ${X.scrollGutter}`,
      children: [
        (0, J.jsxs)(`div`, {
          className: X.modulesHeader,
          children: [
            (0, J.jsx)(h, {
              variant: `paragraph-sm`,
              as: `p`,
              children: C(`unrealEngine:install.modulesHint`),
            }),
            (0, J.jsx)(h, {
              variant: `body-sm`,
              color: `secondary`,
              as: `span`,
              className: X.modulesCount,
              "data-testid": `install-dialog-modules-count`,
              children: C(`unrealEngine:install.modulesSelected`, {
                selected: zt,
                total: Rt.length,
              }),
            }),
          ],
        }),
        (0, J.jsx)(Is, {
          components: Rt,
          selectedIds: Re,
          lockedIds: Ve,
          onToggle: wn,
          query: at,
          installFilter: void 0,
          viewMode: st,
          emptyMessage: (0, J.jsx)(h, {
            variant: `body-sm`,
            color: `secondary`,
            as: `p`,
            "data-testid": `install-dialog-modules-no-match`,
            children: C(`unrealEngine:install.modulesNoMatch`, { query: at.trim() }),
          }),
        }),
      ],
    }),
    pr = (0, J.jsxs)(`div`, {
      className: X.footer,
      children: [
        (0, J.jsxs)(`div`, {
          className: X.footerRow,
          children: [
            w
              ? (0, J.jsx)(h, {
                  variant: `body-sm`,
                  color: `secondary`,
                  as: `p`,
                  className: X.sizes,
                  "data-testid": o.installDialog.licenseHint,
                  children: C(`unrealEngine:install.licenseHint`),
                })
              : (0, J.jsxs)(`div`, {
                  className: X.sizes,
                  children: [
                    (0, J.jsxs)(`div`, {
                      className: X.sizeLine,
                      children: [
                        A && (0, J.jsx)(ie, { width: 20, height: 20, className: X.sizeIcon }),
                        (0, J.jsx)(h, {
                          variant: A ? `ui-md` : `body-sm`,
                          color: `secondary`,
                          as: `span`,
                          children: C(`games:installDialog.downloadSize`),
                        }),
                        (0, J.jsx)(h, {
                          variant: A ? `ui-md` : `body-sm`,
                          as: `span`,
                          "data-testid": `install-dialog-download-size`,
                          children: er(Nn),
                        }),
                      ],
                    }),
                    (0, J.jsxs)(`div`, {
                      className: X.sizeLine,
                      children: [
                        A && (0, J.jsx)(ae, { width: 20, height: 20, className: X.sizeIcon }),
                        (0, J.jsx)(h, {
                          variant: A ? `ui-md` : `body-sm`,
                          color: `secondary`,
                          as: `span`,
                          children: C(`games:installDialog.requiredSpace`),
                        }),
                        (0, J.jsx)(h, {
                          variant: A ? `ui-md` : `body-sm`,
                          as: `span`,
                          "data-testid": `install-dialog-required-size`,
                          children: er(Mn),
                        }),
                      ],
                    }),
                    !A &&
                      (0, J.jsxs)(`div`, {
                        className: `${X.sizeLine} ${Ln ? `` : X.sizeLinePending}`,
                        "aria-hidden": !Ln || void 0,
                        "data-testid": o.installDialog.availableSpaceRow,
                        children: [
                          (0, J.jsx)(h, {
                            variant: `body-sm`,
                            color: `secondary`,
                            as: `span`,
                            children: C(`games:installDialog.availableSpace`),
                          }),
                          (0, J.jsx)(h, {
                            variant: `body-sm`,
                            as: `span`,
                            "data-testid": o.installDialog.availableSpace,
                            children: Ln ? de(H) : ``,
                          }),
                        ],
                      }),
                  ],
                }),
            (0, J.jsx)(`div`, {
              className: X.sizingStatus,
              children:
                $n &&
                (0, J.jsx)(ne, {
                  indeterminate: !0,
                  size: `sm`,
                  className: X.sizingProgress,
                  "aria-label": C(`games:installDialog.calculating`),
                  "data-testid": o.installDialog.sizingProgress,
                }),
            }),
            (0, J.jsxs)(`div`, {
              className: X.actions,
              children: [
                (0, J.jsx)(m, {
                  variant: `ghost`,
                  size: `md`,
                  onClick: Jn,
                  "data-testid": `install-dialog-cancel`,
                  children: C(`common:actions.cancel`),
                }),
                (0, J.jsx)(m, {
                  variant: `primary`,
                  size: `md`,
                  onClick: () => void Xn(),
                  loading: se,
                  disabled: I || Vn || U !== null || Pn || Bn || v || Ft,
                  "aria-describedby": v ? re : void 0,
                  "data-testid": `install-dialog-confirm`,
                  "data-requires-claim": S ? w : void 0,
                  children: C(w ? `unrealEngine:install.reviewLicense` : `games:actions.install`),
                }),
              ],
            }),
          ],
        }),
        v &&
          (0, J.jsx)(h, {
            variant: `body-sm`,
            color: `secondary`,
            as: `p`,
            id: re,
            "data-testid": o.installDialog.installBlocked,
            children: C(`games:installDialog.alreadyInstalledOrInstalling`),
          }),
        Ft &&
          (0, J.jsx)(h, {
            variant: `body-sm`,
            color: `critical`,
            as: `p`,
            "data-testid": o.selectiveDownload.selectionError,
            children: Array.from(Pt.values()).join(` `),
          }),
        !I &&
          U !== null &&
          (0, J.jsxs)(`div`, {
            className: X.sizingError,
            children: [
              (0, J.jsx)(h, {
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
                        : U === `serverUnavailable`
                          ? `games:installDialog.serversUnavailable`
                          : `games:installDialog.downloadInfoError`,
                ),
              }),
              Rs(U) &&
                (0, J.jsx)(m, {
                  variant: `secondary`,
                  size: `sm`,
                  onClick: Dn,
                  "data-testid": o.installDialog.sizingRetry,
                  children: C(`common:actions.retry`),
                }),
            ],
          }),
        !I &&
          U === null &&
          Pn &&
          H !== null &&
          (0, J.jsx)(h, {
            variant: `body-sm`,
            color: `critical`,
            as: `p`,
            "data-testid": `install-dialog-disk-insufficient`,
            children: C(`games:installDialog.notEnoughSpace`, {
              required: de(Mn),
              available: de(H),
            }),
          }),
        !I &&
          U === null &&
          Fn &&
          H !== null &&
          (0, J.jsx)(h, {
            variant: `body-sm`,
            color: `warning`,
            as: `p`,
            "data-testid": `install-dialog-disk-tight`,
            children: C(`games:installDialog.tightSpace`, { available: de(H) }),
          }),
      ],
    });
  return (0, J.jsx)(_, {
    isOpen: t,
    onClose: Jn,
    title:
      d && xn
        ? C(`games:installDialog.titleWithAddon`, { addon: d.name, title: Ot })
        : C(`games:installDialog.title`, { title: Ot }),
    size: Lt ? `xl` : void 0,
    variant: Lt ? `spacious` : void 0,
    height: Lt ? ys : void 0,
    bodyScroll: !Lt,
    footer: pr,
    "data-testid": `install-dialog`,
    children: (0, J.jsx)(`div`, {
      className: X.body,
      children: Lt
        ? (0, J.jsx)(dc, {
            value: Bt,
            onChange: it,
            title: Ot,
            settings: (0, J.jsxs)(`div`, {
              className: X.panelStack,
              children: [nr, g, ar, or, rr, sr, tr],
            }),
            modules: fr,
            modulesDisabled: !It,
            plugins: he ? ir : void 0,
            pluginsDisabled: w,
            moduleQuery: at,
            onModuleQueryChange: ot,
            pluginQuery: lt,
            onPluginQueryChange: ut,
            viewMode: st,
            onViewModeChange: ct,
          })
        : (0, J.jsxs)(J.Fragment, { children: [nr, g, or, rr, sr, dr, tr] }),
    }),
  });
}
var Ec = {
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
function Dc({
  appId: e,
  components: t,
  installedTags: n,
  base: r,
  installed: i = !1,
  locked: a = !1,
  lockedSelection: o,
}) {
  let s = (0, G.useMemo)(() => Fi(t, n), [t, n]),
    c = i && s === null,
    l = (0, G.useMemo)(() => {
      if (i) return Li(t, s);
      let e = new Set();
      if (s) for (let t of s) e.add(t);
      else for (let n of t) (n.isRequired || n.isDefaultSelected) && e.add(n.uniqueId);
      return ji(t, e);
    }, [t, s, i]),
    {
      selected: u,
      view: d,
      pending: f,
      locked: p,
      groupErrors: m,
      seed: h,
      toggle: g,
    } = _c(e, t, () => l);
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
    y = ac(t, m, (e) => e.title),
    b = y.size > 0,
    x = (0, G.useCallback)(() => qi(u, t, d, f), [u, t, d, f]),
    ee = (0, G.useMemo)(() => Hi(t, d), [t, d]),
    S = (0, G.useMemo)(() => new Set(t.filter((e) => !e.invisible).map((e) => e.uniqueId)), [t]),
    C = (0, G.useMemo)(() => {
      if (!s) return !0;
      let e = [...u].filter((e) => S.has(e)),
        t = [...s].filter((e) => S.has(e));
      return e.length !== t.length || e.some((e) => !s.has(e));
    }, [u, s, S]),
    { totalInstallSize: te, totalDownloadSize: ne } = (0, G.useMemo)(() => {
      let e = (a ? null : Ui(d)) ?? Di(ee, Array.from(_), r);
      return { totalInstallSize: e.installSize, totalDownloadSize: e.downloadSize };
    }, [ee, _, r, d, a]),
    {
      addDownloadSize: re,
      netDiskChange: w,
      hasRemovals: ie,
      removedIds: ae,
    } = (0, G.useMemo)(() => {
      if (!s)
        return { addDownloadSize: 0, netDiskChange: 0, hasRemovals: c, removedIds: new Set() };
      let e = [],
        t = [];
      for (let t of _) S.has(t) && !s.has(t) && e.push(t);
      for (let e of s) S.has(e) && !_.has(e) && t.push(e);
      let n = Di(ee, e),
        r = Di(ee, t);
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
    netDiskChange: w,
    hasRemovals: ie,
    removedIds: ae,
  };
}
function Oc({ selection: e, installed: t, removalWarning: n }) {
  let { t: r } = T(`games`),
    i = Ct(),
    {
      baselineUnknown: a,
      addDownloadSize: s,
      netDiskChange: c,
      totalDownloadSize: l,
      totalInstallSize: u,
      hasRemovals: d,
      groupErrorMessages: f,
      hasGroupErrors: p,
    } = e;
  return (0, J.jsxs)(J.Fragment, {
    children: [
      a &&
        (0, J.jsx)(h, {
          variant: `body-sm`,
          color: `secondary`,
          as: `p`,
          "data-testid": `selective-install-baseline-unknown`,
          children: r(`selectiveInstall.baselineUnknown`),
        }),
      (0, J.jsx)(`div`, {
        className: Ec.footer,
        children:
          t && !a
            ? (0, J.jsxs)(J.Fragment, {
                children: [
                  s > 0 &&
                    (0, J.jsx)(h, {
                      variant: `body-sm`,
                      color: `secondary`,
                      as: `span`,
                      children: r(`selectiveInstall.downloadSize`, { size: i(s) }),
                    }),
                  (0, J.jsx)(h, {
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
            : (0, J.jsxs)(J.Fragment, {
                children: [
                  l > 0 &&
                    (0, J.jsx)(h, {
                      variant: `body-sm`,
                      color: `secondary`,
                      as: `span`,
                      children: r(`selectiveInstall.downloadSize`, { size: i(l) }),
                    }),
                  (0, J.jsx)(h, {
                    variant: `body-sm`,
                    color: `secondary`,
                    as: `span`,
                    children: r(`selectiveInstall.requiredStorage`, { size: i(u) }),
                  }),
                ],
              }),
      }),
      (0, J.jsx)(kc, { text: n, visible: d }),
      p &&
        (0, J.jsx)(h, {
          variant: `body-sm`,
          color: `critical`,
          as: `p`,
          "data-testid": o.selectiveDownload.selectionError,
          children: Array.from(f.values()).join(` `),
        }),
    ],
  });
}
function kc({ text: e, visible: t, className: n }) {
  return !e || !t
    ? null
    : (0, J.jsx)(h, {
        variant: `body-sm`,
        color: `warning`,
        as: `p`,
        className: n,
        "data-testid": `selective-install-removal-warning`,
        children: e,
      });
}
var Ac = new Set();
function jc({
  components: e,
  selectedIds: t,
  onToggle: n,
  forcedIds: r = Ac,
  groupErrorMessages: i,
  flat: a = !1,
  locked: s = !1,
  pendingIds: c,
}) {
  let { t: l } = T(`games`),
    u = Ct(),
    d = (e) => {
      let i = e.isRequired || r.has(e.uniqueId);
      return (0, J.jsxs)(
        `div`,
        {
          className: Ec.componentRow,
          "data-testid": o.selectiveDownload.component(e.uniqueId),
          children: [
            (0, J.jsxs)(`div`, {
              className: Ec.componentTitle,
              children: [
                (0, J.jsxs)(`div`, {
                  className: Ec.componentTitleRow,
                  children: [
                    (0, J.jsx)(h, { variant: `body-md`, as: `span`, children: e.title }),
                    i &&
                      (0, J.jsx)(h, {
                        variant: `body-sm`,
                        color: `secondary`,
                        as: `span`,
                        children: l(`selectiveInstall.required`),
                      }),
                  ],
                }),
                e.description &&
                  (0, J.jsx)(h, {
                    variant: `body-sm`,
                    color: `secondary`,
                    as: `p`,
                    className: Ec.componentDescription,
                    children: e.description,
                  }),
              ],
            }),
            e.installSize != null &&
              (0, J.jsx)(h, {
                variant: `body-sm`,
                color: `secondary`,
                as: `span`,
                className: Ec.componentSize,
                children: u(e.installSize),
              }),
            (0, J.jsx)(`span`, {
              className: Ec.spinnerSlot,
              "aria-hidden": !c?.has(e.uniqueId),
              children:
                c?.has(e.uniqueId) &&
                (0, J.jsx)(w, {
                  className: Ec.spinner,
                  width: 14,
                  height: 14,
                  "data-testid": o.selectiveDownload.spinner(e.uniqueId),
                  "aria-label": l(`selectiveInstall.modifyingAria`, { title: e.title }),
                }),
            }),
            (0, J.jsx)(te, {
              size: `sm`,
              checked: i || t.has(e.uniqueId),
              disabled: i || s,
              onChange: () => n(e.uniqueId),
              "aria-label": l(
                i ? `selectiveInstall.requiredAria` : `selectiveInstall.componentAria`,
                { title: e.title },
              ),
              "data-forced": !e.isRequired && r.has(e.uniqueId),
              "data-testid": o.selectiveDownload.checkbox(e.uniqueId),
            }),
          ],
        },
        e.uniqueId,
      );
    },
    f = (e) =>
      e.comp.logic?.isGroup
        ? (0, J.jsx)(
            ic,
            {
              comp: e.comp,
              title: e.comp.title,
              row: Ki(e.comp) ? null : d(e.comp),
              error: i?.get(e.comp.uniqueId) ?? null,
              children: e.children.map(f),
            },
            e.comp.uniqueId,
          )
        : d(e.comp);
  return (0, J.jsx)(`div`, { className: Ec.componentList, children: a ? e.map(d) : Wi(e).map(f) });
}
function Mc(e) {
  return e == null ? null : j(e) && e.code === `NOT_FOUND` ? `notFound` : `failed`;
}
function Nc(e) {
  let t = be({
    mutationKey: [`manageDialog`, `openInstallLocation`],
    mutationFn: () => F(`open_install_location`, { appId: e }),
    meta: { errorReported: !0 },
    onError: (e) => {
      a(`warn`, `Library.Manage.InstallFolderOpenFailed`, `Failed to open install location`, {
        ...M(e),
        context: { error: e },
      });
    },
  });
  return { open: () => t.mutate(), opening: t.isPending, result: Mc(t.error), reset: t.reset };
}
export {
  da as $,
  qt as $t,
  Oo as A,
  vr as At,
  Ya as B,
  $n as Bt,
  Go as C,
  zr as Ct,
  Ho as D,
  Er as Dt,
  Bo as E,
  yr as Et,
  _o as F,
  ir as Ft,
  Y as G,
  zn as Gt,
  qa as H,
  Un as Ht,
  bo as I,
  ar as It,
  Fa as J,
  yn as Jt,
  Ba as K,
  Bn as Kt,
  po as L,
  er as Lt,
  eo as M,
  dr as Mt,
  no as N,
  sr as Nt,
  Yo as O,
  Dr as Ot,
  to as P,
  rr as Pt,
  ua as Q,
  Jt as Qt,
  go as R,
  tr as Rt,
  $o as S,
  Lr as St,
  Wo as T,
  Cr as Tt,
  Qa as U,
  Vn as Ut,
  $a as V,
  Hn as Vt,
  za as W,
  Wn as Wt,
  ma as X,
  mn as Xt,
  ba as Y,
  Rn as Yt,
  ha as Z,
  fn as Zt,
  Ps as _,
  Xr as _t,
  kc as a,
  Qt as an,
  zi as at,
  is as b,
  Vr as bt,
  Tc as c,
  Gt as cn,
  _i as ct,
  Hs as d,
  tn as dn,
  bi as dt,
  Kt as en,
  oa as et,
  Ls as f,
  Zt as fn,
  xi as ft,
  xs as g,
  qr as gt,
  Ns as h,
  pi as ht,
  Oc as i,
  nn as in,
  Bi as it,
  jo as j,
  hr as jt,
  Io as k,
  gr as kt,
  nc as l,
  on as ln,
  gi as lt,
  Is as m,
  Yt as mn,
  di as mt,
  Nc as n,
  sn as nn,
  Mi as nt,
  Dc as o,
  en as on,
  Ui as ot,
  ys as p,
  $t as pn,
  mi as pt,
  Ia as q,
  En as qt,
  jc as r,
  an as rn,
  Fi as rt,
  Ec as s,
  Xt as sn,
  Si as st,
  Mc as t,
  Wt as tn,
  Di as tt,
  $s as u,
  rn as un,
  hi as ut,
  bs as v,
  Kr as vt,
  Vo as w,
  Nr as wt,
  Qo as x,
  Br as xt,
  os as y,
  Ur as yt,
  Ha as z,
  nr as zt,
};
//# sourceMappingURL=useOpenInstallLocation.js.map
