import { r as e } from "./rolldown-runtime.js";
import {
  B as t,
  E as n,
  L as r,
  N as i,
  O as a,
  R as o,
  Rt as s,
  d as c,
  pt as l,
} from "./notificationStore.js";
import { C as u, i as d, l as f, s as p } from "./global.js";
import "./useBridge.js";
import { E as ee, R as te, b as m, gt as h, it as ne, st as g } from "./useLaunchArgsPreview.js";
import "./EdsViewModeSelect.js";
import { n as _ } from "./ipc.js";
import { o as v } from "./productStateStore.js";
import { r as re } from "./bindings.js";
var y = e(u(), 1),
  b = 1e4,
  x = 1e4,
  ie = 6e4,
  S = new Map(),
  C = d(() => ({ keys: new Set() }));
function w() {
  C.setState({ keys: new Set(S.keys()) });
}
function T(e) {
  return i(e);
}
function E(e) {
  return `local-engine:${e}`;
}
function D(e) {
  return `ue-project:${e}`;
}
function O(e) {
  return S.has(e);
}
function k(e, t, n = b) {
  if (S.has(e)) return !1;
  let r = { timer: setTimeout(() => j(e), n), unwatch: null };
  if ((S.set(e, r), w(), t)) {
    let n = t(() => j(e));
    S.get(e) === r ? (r.unwatch = n) : n();
  }
  return !0;
}
function A(e, t, n = b) {
  let r = S.get(e);
  if (!r) return;
  clearTimeout(r.timer);
  let i = () => {
    S.get(e) === r && (r.timer = setTimeout(() => j(e), n));
  };
  t.then(i, i);
}
function j(e) {
  let t = S.get(e);
  t && (S.delete(e), clearTimeout(t.timer), t.unwatch?.(), w());
}
function M(e) {
  return C((t) => (e ? t.keys.has(e) : !1));
}
var N = d((e) => ({
  request: null,
  open: (t) => e({ request: t }),
  close: (t) => e((e) => (t && e.request !== t ? e : { request: null })),
}));
function P(e, t) {
  return !o(e) || e.code !== `INSTALL_FOLDER_NOT_WRITABLE` ? !1 : (N.getState().open(t), !0);
}
var F = 6e5,
  I = 3e4,
  L = 15e3,
  R = d((e, t) => ({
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
      return n.spentAt === null ? r - n.at < F : r - n.spentAt < I;
    },
    takeContinued: (n) => {
      let r = t().continuedFor;
      if (r === null || r.key !== n) return !1;
      let i = Date.now();
      return r.spentAt === null
        ? i - r.at >= F
          ? (e({ continuedFor: null }), !1)
          : (e({ continuedFor: { ...r, spentAt: i } }), !0)
        : i - r.spentAt < I || (e({ continuedFor: null }), !1);
    },
    uiLaunch: null,
    noteUiLaunch: (t) => e({ uiLaunch: { key: t, at: Date.now() } }),
    clearUiLaunch: (n) => {
      t().uiLaunch?.key === n && e({ uiLaunch: null });
    },
    takeUiLaunch: (n) => {
      let r = t().uiLaunch;
      return e({ uiLaunch: null }), r !== null && r.key === n && Date.now() - r.at < L;
    },
  }));
function z(e, t) {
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
var ae = 5e3,
  B = !1,
  V,
  H = new Set();
function U() {
  for (let e of H) e();
}
function W() {
  clearTimeout(V), (V = setTimeout(J, ae));
}
function G() {
  B && W();
}
function K() {
  document.visibilityState === `hidden` && J();
}
function q() {
  typeof window < `u` &&
    (W(),
    B ||
      ((B = !0),
      window.addEventListener(`blur`, J),
      window.addEventListener(`pointerdown`, G, !0),
      document.addEventListener(`visibilitychange`, K),
      U()));
}
function J() {
  clearTimeout(V),
    (V = void 0),
    B &&
      ((B = !1),
      window.removeEventListener(`blur`, J),
      window.removeEventListener(`pointerdown`, G, !0),
      document.removeEventListener(`visibilitychange`, K),
      U());
}
function oe(e) {
  return H.add(e), () => H.delete(e);
}
function Y() {
  return B;
}
function se() {
  return (0, y.useSyncExternalStore)(oe, Y, Y);
}
function ce(e) {
  let t = se(),
    n = (0, y.useRef)(e);
  return (
    (0, y.useEffect)(() => {
      t || (n.current = e);
    }),
    t ? n.current : e
  );
}
var le = 4e3;
async function ue(e, t) {
  let n,
    r = new Promise((e) => {
      n = setTimeout(() => e(`timeout`), le);
    }),
    i = _(`refresh_catalog_item`, { appId: t }).then(
      () => (e.invalidateQueries({ queryKey: ee }), `ok`),
      (e) => (
        f(
          `debug`,
          `Library.Launch.CatalogRefreshFailed`,
          `Pre-launch catalog item refresh failed`,
          { ...s(e), context: { error: e } },
        ),
        `error`
      ),
    );
  try {
    let e = await Promise.race([i, r]);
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
function X(e) {
  return o(e) ? e.code : null;
}
function Z(e) {
  return a(h.getState().catalog[e.itemId]) ?? void 0;
}
function Q(e, t, n, r) {
  t === `waitingForUpdate`
    ? e(p.t(`games:toasts.launchNeedsUpdate`, { title: r }), `info`, 8e3, {
        gameName: r,
        imageUrl: Z(n),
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
  let { spawnCause: n, osErrorCode: r } = o(e) ? e : { spawnCause: void 0, osErrorCode: void 0 };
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
function $(e, n, a, s, c) {
  let l = X(n);
  if (
    l === `CABINED_LAUNCH_BLOCKED` ||
    l === `PROTON_RUNTIME_MISSING` ||
    l === `FORTNITE_LINUX_UNAVAILABLE` ||
    l === `LAUNCH_AUTH_UNAVAILABLE` ||
    l === `GAME_NOT_OWNED` ||
    l === `OWNERSHIP_UNVERIFIED` ||
    l === `CLOUD_SAVE_DECISION_REQUIRED`
  )
    return;
  let u = v.getState().states.get(i(a));
  if (
    P(n, {
      appId: a,
      action: u === `canResumeInstall` || u === `canResumeUpdate` ? `resume` : `update`,
      continue: c && (() => c()),
    })
  )
    return;
  let d = Z(a);
  if (l === `LAUNCH_ELEVATION_DECLINED`) {
    e(p.t(`games:toasts.launchNeedsElevation`, { title: s }), `info`, 1e4, {
      gameName: s,
      imageUrl: d,
      quietTimeCategory: `FORCE_SEND`,
      userInitiated: !0,
      ...(c ? { actionLabel: p.t(`common:actions.retry`), actionHandler: () => c() } : {}),
    });
    return;
  }
  if (l === `PREREQ_INSTALL_FAILED`) {
    e(z(o(n) ? n : {}, s), `error`, 1e4, {
      gameName: s,
      imageUrl: d,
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
    e(de(n, s), `error`, 1e4, {
      gameName: s,
      imageUrl: d,
      quietTimeCategory: `FORCE_SEND`,
      userInitiated: !0,
    });
    return;
  }
  if (l === `OWNERSHIP_TOKEN_UNWRITABLE`) {
    e(p.t(`games:toasts.launchOwnershipTokenUnwritable`, { title: s }), `error`, 1e4, {
      gameName: s,
      imageUrl: d,
      quietTimeCategory: `FORCE_SEND`,
      userInitiated: !0,
    });
    return;
  }
  if (l === `UPDATE_REQUIRED`) {
    e(p.t(`games:toasts.launchNeedsUpdate`, { title: s }), `info`, 8e3, {
      gameName: s,
      imageUrl: d,
      quietTimeCategory: `FORCE_SEND`,
    });
    return;
  }
  if (l === `INSTALL_FOLDER_REMOVED`) {
    e(p.t(`games:toasts.launchFolderRemoved`, { title: s }), `error`, 1e4, {
      gameName: s,
      imageUrl: d,
      quietTimeCategory: `FORCE_SEND`,
    });
    return;
  }
  if (l === `NOT_FOUND`) {
    e(p.t(`games:toasts.launchCorrupted`, { title: s }), `error`, 1e4, {
      gameName: s,
      imageUrl: d,
      quietTimeCategory: `FORCE_SEND`,
    });
    return;
  }
  let f = t(n, p.getFixedT(null, `errors`));
  if (l === `DOWNLOAD_ERROR`) {
    let t = o(n) ? n.message : String(n);
    e(
      /install location is unavailable/i.test(t)
        ? p.t(`games:toasts.installLocationUnavailable`, { title: s })
        : p.t(`games:toasts.installFailed`, { title: s, message: f }),
      `error`,
      1e4,
      { gameName: s, imageUrl: d, ...r(n), quietTimeCategory: `FORCE_SEND` },
    );
  } else
    e(p.t(`games:toasts.launchFailed`, { title: s, message: f }), `error`, 1e4, {
      gameName: s,
      imageUrl: d,
      ...r(n),
      quietTimeCategory: `FORCE_SEND`,
    });
}
function fe() {
  let e = c((e) => e.addToast);
  (0, y.useEffect)(() => {
    let t = !1,
      r = null;
    return (
      (async () => {
        try {
          let i = await re.deferredLaunchFailedEvent.listen((r) => {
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
              f = h.getState().catalog[i.itemId],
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
            { ...s(e) },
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
    v.subscribe((n, r) => {
      n.states.get(e) === `running` && r.states.get(e) !== `running` && t();
    });
}
function me(e, t) {
  let n = !1,
    r = v.subscribe((r, i) => {
      let a = r.states.get(e),
        o = i.states.get(e);
      a !== o &&
        (a === `installingPrereqs`
          ? v.getState().clearOptimistic(e)
          : o === `installingPrereqs` &&
            queueMicrotask(() => {
              let r = v.getState();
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
  return M(e ? T(e) : null);
}
function ge(e = `library`, { unattended: t = !1 } = {}) {
  let n = l(),
    r = c((e) => e.addToast),
    a = (0, y.useCallback)(
      async (o, s, c, l) => {
        let u = i(o),
          d = T(o);
        if (te(u))
          return (
            f(
              `debug`,
              `Library.Launch.PartnerTitleRefused`,
              `Refusing to launch a partner-managed title through the Epic path; route it through usePartnerActions.`,
              { app_id: u },
            ),
            !1
          );
        if (!k(d, pe(u))) return !1;
        q(), v.getState().setOptimistic(u, `running`);
        let p = `skipped`;
        try {
          m(o, h.getState().catalog) && (p = await ue(n, o)),
            !c && !l && R.getState().noteUiLaunch(u);
          let t = l?.uefnProjectPath
              ? _(`launch_uefn_project`, {
                  appId: o,
                  descriptorPath: l.uefnProjectPath,
                  source: e,
                  catalogRefresh: p,
                  prereqChoice: l.prereqChoice ?? null,
                })
              : _(`launch_game`, {
                  appId: o,
                  extraLaunchOptionId: c ?? null,
                  source: e,
                  catalogRefresh: p,
                  prereqChoice: l?.prereqChoice ?? null,
                  playOffline: l?.playOffline ?? null,
                }),
            i = () => R.getState().clearUiLaunch(u);
          t.then(i, i), A(d, t), v.getState().holdOptimistic(u, t);
          let a = me(u, t),
            f;
          try {
            f = await t;
          } finally {
            a();
          }
          return f && f !== `launched`
            ? (j(d), v.getState().clearOptimistic(u), Q(r, f, o, s), !1)
            : (document.hasFocus() && q(),
              n.invalidateQueries({ queryKey: g.recentlyPlayed }),
              n.invalidateQueries({ queryKey: ne.all }),
              !0);
        } catch (e) {
          return (
            j(d),
            v.getState().clearOptimistic(u),
            t && X(e) === `ADDON_NOT_READY`
              ? (f(
                  `debug`,
                  `Library.Launch.AutoLaunchAddonNotReady`,
                  `Skipped launch on completion: an add-on of this game is not ready`,
                  { app_id: u },
                ),
                !1)
              : ($(r, e, o, s, (e) => void a(o, s, c, e ? { ...l, prereqChoice: e } : l)), !1)
          );
        }
      },
      [n, r, e, t],
    );
  return {
    launchGame: (0, y.useCallback)(
      async (e, t, n) => {
        await a(e, t, n);
      },
      [a],
    ),
    startLaunch: a,
  };
}
export {
  D as _,
  ce as a,
  P as c,
  ie as d,
  k as f,
  E as g,
  O as h,
  he as i,
  N as l,
  A as m,
  fe as n,
  z as o,
  T as p,
  ge as r,
  R as s,
  $ as t,
  x as u,
  j as v,
  M as y,
};
//# sourceMappingURL=useGameLaunch.js.map
