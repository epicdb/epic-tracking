import { r as e } from "./rolldown-runtime.js";
import {
  B as t,
  E as n,
  L as r,
  Lt as i,
  N as a,
  O as o,
  R as s,
  d as c,
  ft as l,
} from "./notificationStore.js";
import { C as u, i as d, l as f, s as p } from "./global.js";
import "./useBridge.js";
import { I as ee, ft as m, rt as h, tt as g, w as _, y as v } from "./useLaunchArgsPreview.js";
import "./EdsViewModeSelect.js";
import { n as y } from "./ipc.js";
import { o as b } from "./productStateStore.js";
import { r as te } from "./bindings.js";
var x = e(u(), 1),
  S = 1e4,
  C = 1e4,
  ne = 6e4,
  w = new Map(),
  T = d(() => ({ keys: new Set() }));
function E() {
  T.setState({ keys: new Set(w.keys()) });
}
function D(e) {
  return a(e);
}
function O(e) {
  return `local-engine:${e}`;
}
function k(e) {
  return `ue-project:${e}`;
}
function A(e) {
  return w.has(e);
}
function j(e, t, n = S) {
  if (w.has(e)) return !1;
  let r = { timer: setTimeout(() => N(e), n), unwatch: null };
  if ((w.set(e, r), E(), t)) {
    let n = t(() => N(e));
    w.get(e) === r ? (r.unwatch = n) : n();
  }
  return !0;
}
function M(e, t, n = S) {
  let r = w.get(e);
  if (!r) return;
  clearTimeout(r.timer);
  let i = () => {
    w.get(e) === r && (r.timer = setTimeout(() => N(e), n));
  };
  t.then(i, i);
}
function N(e) {
  let t = w.get(e);
  t && (w.delete(e), clearTimeout(t.timer), t.unwatch?.(), E());
}
function P(e) {
  return T((t) => (e ? t.keys.has(e) : !1));
}
var F = d((e) => ({
  request: null,
  open: (t) => e({ request: t }),
  close: (t) => e((e) => (t && e.request !== t ? e : { request: null })),
}));
function I(e, t) {
  return !s(e) || e.code !== `INSTALL_FOLDER_NOT_WRITABLE` ? !1 : (F.getState().open(t), !0);
}
var L = 6e5,
  R = 3e4,
  re = 15e3,
  z = d((e, t) => ({
    request: null,
    readiness: null,
    open: (t) => e({ request: t }),
    close: () => e({ request: null }),
    setReadiness: (t) => e({ readiness: t }),
    continuedFor: null,
    markContinued: (t) => e({ continuedFor: { key: t, at: Date.now(), spentAt: null } }),
    peekContinued: (e) => {
      let n = t().continuedFor;
      if (n === null || n.key !== e) return !1;
      let r = Date.now();
      return n.spentAt === null ? r - n.at < L : r - n.spentAt < R;
    },
    takeContinued: (n) => {
      let r = t().continuedFor;
      if (r === null || r.key !== n) return !1;
      let i = Date.now();
      return r.spentAt === null
        ? i - r.at >= L
          ? (e({ continuedFor: null }), !1)
          : (e({ continuedFor: { ...r, spentAt: i } }), !0)
        : i - r.spentAt < R || (e({ continuedFor: null }), !1);
    },
    uiLaunch: null,
    noteUiLaunch: (t) => e({ uiLaunch: { key: t, at: Date.now() } }),
    clearUiLaunch: (n) => {
      t().uiLaunch?.key === n && e({ uiLaunch: null });
    },
    takeUiLaunch: (n) => {
      let r = t().uiLaunch;
      return e({ uiLaunch: null }), r !== null && r.key === n && Date.now() - r.at < re;
    },
  }));
function B(e, t) {
  let n = e.prereqName;
  return n
    ? e.prereqDeclined
      ? p.t(`games:toasts.prereqDeclined`, { title: t, name: n })
      : typeof e.prereqExitCode == `number`
        ? p.t(`games:toasts.prereqFailedCode`, { title: t, name: n, code: e.prereqExitCode })
        : p.t(`games:toasts.prereqFailed`, { title: t, name: n })
    : e.prereqDeclined
      ? p.t(`games:toasts.prereqDeclinedGeneric`, { title: t })
      : p.t(`games:toasts.prereqFailedGeneric`, { title: t });
}
var ie = 5e3,
  V = !1,
  H,
  U = new Set();
function W() {
  for (let e of U) e();
}
function G() {
  clearTimeout(H), (H = setTimeout(Y, ie));
}
function K() {
  V && G();
}
function q() {
  document.visibilityState === `hidden` && Y();
}
function J() {
  typeof window < `u` &&
    (G(),
    V ||
      ((V = !0),
      window.addEventListener(`blur`, Y),
      window.addEventListener(`pointerdown`, K, !0),
      document.addEventListener(`visibilitychange`, q),
      W()));
}
function Y() {
  clearTimeout(H),
    (H = void 0),
    V &&
      ((V = !1),
      window.removeEventListener(`blur`, Y),
      window.removeEventListener(`pointerdown`, K, !0),
      document.removeEventListener(`visibilitychange`, q),
      W());
}
function ae(e) {
  return U.add(e), () => U.delete(e);
}
function X() {
  return V;
}
function oe() {
  return (0, x.useSyncExternalStore)(ae, X, X);
}
function se(e) {
  let t = oe(),
    n = (0, x.useRef)(e);
  return (
    (0, x.useEffect)(() => {
      t || (n.current = e);
    }),
    t ? n.current : e
  );
}
var ce = 4e3;
async function le(e, t) {
  let n,
    r = new Promise((e) => {
      n = setTimeout(() => e(`timeout`), ce);
    }),
    a = y(`refresh_catalog_item`, { appId: t }).then(
      () => (e.invalidateQueries({ queryKey: _ }), `ok`),
      (e) => (
        f(
          `debug`,
          `Library.Launch.CatalogRefreshFailed`,
          `Pre-launch catalog item refresh failed`,
          { ...i(e), context: { error: e } },
        ),
        `error`
      ),
    );
  try {
    let e = await Promise.race([a, r]);
    return (
      e === `timeout` &&
        f(
          `debug`,
          `Library.Launch.CatalogRefreshTimedOut`,
          `Pre-launch catalog refresh timed out; launching anyway`,
        ),
      e
    );
  } finally {
    clearTimeout(n);
  }
}
function Z(e) {
  return s(e) ? e.code : null;
}
function Q(e) {
  return o(m.getState().catalog[e.itemId]) ?? void 0;
}
function ue(e, t, n, r) {
  t === `waitingForUpdate`
    ? e(p.t(`games:toasts.launchNeedsUpdate`, { title: r }), `info`, 8e3, {
        gameName: r,
        imageUrl: Q(n),
        quietTimeCategory: `FORCE_SEND`,
      })
    : t === `waitingForOperation` &&
      e(p.t(`games:toasts.launchWhenReady`, { title: r }), `info`, 5e3, {
        gameName: r,
        targetRoute: `/downloads`,
        quietTimeCategory: `FORCE_SEND`,
      });
}
function de(e, t) {
  let { spawnCause: n, osErrorCode: r } = s(e) ? e : { spawnCause: void 0, osErrorCode: void 0 };
  switch (n) {
    case `blocked_by_app_control`:
      return p.t(`games:toasts.launchBlockedByAppControl`, { title: t });
    case `invalid_executable`:
    case `exe_missing`:
      return p.t(`games:toasts.launchCorrupted`, { title: t });
    case `access_denied`:
      return p.t(`games:toasts.launchAccessDenied`, { title: t });
    case `blocked_by_antivirus`:
      return p.t(`games:toasts.launchBlockedByAntivirus`, { title: t });
    case `blocked_by_policy`:
      return p.t(`games:toasts.launchBlockedByPolicy`, { title: t });
    default:
      return typeof r == `number`
        ? p.t(`games:toasts.launchCouldNotStartCode`, { title: t, code: r })
        : p.t(`games:toasts.launchCouldNotStart`, { title: t });
  }
}
function $(e, n, i, o, c) {
  let l = Z(n);
  if (
    l === `CABINED_LAUNCH_BLOCKED` ||
    l === `PROTON_RUNTIME_MISSING` ||
    l === `FORTNITE_LINUX_UNAVAILABLE` ||
    l === `LAUNCH_AUTH_UNAVAILABLE` ||
    l === `CLOUD_SAVE_DECISION_REQUIRED` ||
    I(n, {
      appId: i,
      action: b.getState().states.get(a(i)) === `canResumeInstall` ? `resume` : `update`,
      continue: c && (() => c()),
    })
  )
    return;
  let u = Q(i);
  if (l === `LAUNCH_ELEVATION_DECLINED`) {
    e(p.t(`games:toasts.launchNeedsElevation`, { title: o }), `info`, 1e4, {
      gameName: o,
      imageUrl: u,
      quietTimeCategory: `FORCE_SEND`,
      userInitiated: !0,
      ...(c ? { actionLabel: p.t(`common:actions.retry`), actionHandler: () => c() } : {}),
    });
    return;
  }
  if (l === `PREREQ_INSTALL_FAILED`) {
    e(B(s(n) ? n : {}, o), `error`, 1e4, {
      gameName: o,
      imageUrl: u,
      quietTimeCategory: `FORCE_SEND`,
      userInitiated: !0,
      ...(c
        ? {
            actionLabel: p.t(`games:prereqFailure.tryAgain`),
            actionHandler: () => c(`run`),
            secondaryActionLabel: p.t(`games:prereqFailure.launchAnyway`),
            secondaryActionHandler: () => c(`skip`),
          }
        : {}),
    });
    return;
  }
  if (l === `LAUNCH_SPAWN_FAILED`) {
    e(de(n, o), `error`, 1e4, {
      gameName: o,
      imageUrl: u,
      quietTimeCategory: `FORCE_SEND`,
      userInitiated: !0,
    });
    return;
  }
  if (l === `OWNERSHIP_TOKEN_UNWRITABLE`) {
    e(p.t(`games:toasts.launchOwnershipTokenUnwritable`, { title: o }), `error`, 1e4, {
      gameName: o,
      imageUrl: u,
      quietTimeCategory: `FORCE_SEND`,
      userInitiated: !0,
    });
    return;
  }
  if (l === `UPDATE_REQUIRED`) {
    e(p.t(`games:toasts.launchNeedsUpdate`, { title: o }), `info`, 8e3, {
      gameName: o,
      imageUrl: u,
      quietTimeCategory: `FORCE_SEND`,
    });
    return;
  }
  if (l === `INSTALL_FOLDER_REMOVED`) {
    e(p.t(`games:toasts.launchFolderRemoved`, { title: o }), `error`, 1e4, {
      gameName: o,
      imageUrl: u,
      quietTimeCategory: `FORCE_SEND`,
    });
    return;
  }
  if (l === `NOT_FOUND`) {
    e(p.t(`games:toasts.launchCorrupted`, { title: o }), `error`, 1e4, {
      gameName: o,
      imageUrl: u,
      quietTimeCategory: `FORCE_SEND`,
    });
    return;
  }
  let d = t(n, p.getFixedT(null, `errors`));
  if (l === `DOWNLOAD_ERROR`) {
    let t = s(n) ? n.message : String(n);
    e(
      /install location is unavailable/i.test(t)
        ? p.t(`games:toasts.installLocationUnavailable`, { title: o })
        : p.t(`games:toasts.installFailed`, { title: o, message: d }),
      `error`,
      1e4,
      { gameName: o, imageUrl: u, ...r(n), quietTimeCategory: `FORCE_SEND` },
    );
  } else
    e(p.t(`games:toasts.launchFailed`, { title: o, message: d }), `error`, 1e4, {
      gameName: o,
      imageUrl: u,
      ...r(n),
      quietTimeCategory: `FORCE_SEND`,
    });
}
function fe() {
  let e = c((e) => e.addToast);
  (0, x.useEffect)(() => {
    let t = !1,
      r = null;
    return (
      (async () => {
        try {
          let i = await te.deferredLaunchFailedEvent.listen((r) => {
            if (t) return;
            let {
                appId: i,
                code: a,
                message: o,
                spawnCause: s,
                osErrorCode: c,
                prereqName: l,
                prereqExitCode: u,
                prereqDeclined: d,
              } = r.payload,
              f = m.getState().catalog[i.itemId],
              p = f ? n({ appId: i }, f) : i.appName;
            $(
              e,
              {
                code: a,
                message: o,
                spawnCause: s ?? void 0,
                osErrorCode: c,
                prereqName: l ?? void 0,
                prereqExitCode: u,
                prereqDeclined: d ?? void 0,
              },
              i,
              p,
            );
          });
          if (t) {
            i();
            return;
          }
          r = i;
        } catch (e) {
          f(
            `error`,
            `Library.Launch.DeferredFailureSubscribeFailed`,
            `Failed to subscribe to deferred launch failures`,
            { ...i(e) },
          );
        }
      })(),
      () => {
        (t = !0), r?.();
      }
    );
  }, [e]);
}
function pe(e) {
  return (t) =>
    b.subscribe((n, r) => {
      n.states.get(e) === `running` && r.states.get(e) !== `running` && t();
    });
}
function me(e, t) {
  let n = !1,
    r = b.subscribe((r, i) => {
      let a = r.states.get(e),
        o = i.states.get(e);
      a !== o &&
        (a === `installingPrereqs`
          ? b.getState().clearOptimistic(e)
          : o === `installingPrereqs` &&
            queueMicrotask(() => {
              let r = b.getState();
              n ||
                r.states.get(e) === `running` ||
                (r.setOptimistic(e, `running`), r.holdOptimistic(e, t));
            }));
    });
  return () => {
    (n = !0), r();
  };
}
function he(e) {
  return P(e ? D(e) : null);
}
function ge(e = `library`, { unattended: t = !1 } = {}) {
  let n = l(),
    r = c((e) => e.addToast),
    i = (0, x.useCallback)(
      async (o, s, c, l) => {
        let u = a(o),
          d = D(o);
        if (ee(u))
          return (
            f(
              `debug`,
              `Library.Launch.PartnerTitleRefused`,
              `Refusing to launch a partner-managed title through the Epic path; route it through usePartnerActions.`,
              { app_id: u },
            ),
            !1
          );
        if (!j(d, pe(u))) return !1;
        J(), b.getState().setOptimistic(u, `running`);
        let p = `skipped`;
        try {
          v(o, m.getState().catalog) && (p = await le(n, o)),
            !c && !l && z.getState().noteUiLaunch(u);
          let t = l?.uefnProjectPath
              ? y(`launch_uefn_project`, {
                  appId: o,
                  descriptorPath: l.uefnProjectPath,
                  source: e,
                  catalogRefresh: p,
                  prereqChoice: l.prereqChoice ?? null,
                })
              : y(`launch_game`, {
                  appId: o,
                  extraLaunchOptionId: c ?? null,
                  source: e,
                  catalogRefresh: p,
                  prereqChoice: l?.prereqChoice ?? null,
                  playOffline: l?.playOffline ?? null,
                }),
            i = () => z.getState().clearUiLaunch(u);
          t.then(i, i), M(d, t), b.getState().holdOptimistic(u, t);
          let a = me(u, t),
            f;
          try {
            f = await t;
          } finally {
            a();
          }
          return f && f !== `launched`
            ? (N(d), b.getState().clearOptimistic(u), ue(r, f, o, s), !1)
            : (document.hasFocus() && J(),
              n.invalidateQueries({ queryKey: h.recentlyPlayed }),
              n.invalidateQueries({ queryKey: g.all }),
              !0);
        } catch (e) {
          return (
            N(d),
            b.getState().clearOptimistic(u),
            t && Z(e) === `ADDON_NOT_READY`
              ? (f(
                  `debug`,
                  `Library.Launch.AutoLaunchAddonNotReady`,
                  `Skipped launch on completion: an add-on of this game is not ready`,
                  { app_id: u },
                ),
                !1)
              : ($(r, e, o, s, (e) => void i(o, s, c, e ? { ...l, prereqChoice: e } : l)), !1)
          );
        }
      },
      [n, r, e, t],
    );
  return {
    launchGame: (0, x.useCallback)(
      async (e, t, n) => {
        await i(e, t, n);
      },
      [i],
    ),
    startLaunch: i,
  };
}
export {
  N as _,
  B as a,
  F as c,
  j as d,
  D as f,
  k as g,
  O as h,
  se as i,
  C as l,
  A as m,
  ge as n,
  z as o,
  M as p,
  he as r,
  I as s,
  fe as t,
  ne as u,
  P as v,
};
//# sourceMappingURL=useGameLaunch.js.map
