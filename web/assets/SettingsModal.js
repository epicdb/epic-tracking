const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/settingsPaneNavigation.js",
      "assets/rolldown-runtime.js",
      "assets/eds.js",
      "assets/global.js",
      "assets/global.css",
      "assets/icons.js",
      "assets/EdsViewModeSelect.js",
      "assets/EdsViewModeSelect.css",
      "assets/useOverlayRegion.js",
      "assets/eds.css",
      "assets/main.js",
      "assets/modulepreload-polyfill.js",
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
      "assets/useOpenInstallLocation.js",
      "assets/useFeatureFlag.js",
      "assets/uiStore.js",
      "assets/game-launch.js",
      "assets/useGameLaunch.js",
      "assets/useLibrary.js",
      "assets/linux-unavailable-apps.js",
      "assets/useByteFormatters.js",
      "assets/nativeDialog.js",
      "assets/engineInstallRoot.js",
      "assets/useEnginePlugins.js",
      "assets/useOpenInstallLocation.css",
      "assets/dist-js-BnJI2btA.js",
      "assets/components.js",
      "assets/hooks.js",
      "assets/ContentCurtain.js",
      "assets/ContentCurtain.css",
      "assets/useNonCabinedAccess.js",
      "assets/ContextMenu.js",
      "assets/webview.js",
      "assets/window.js",
      "assets/image.js",
      "assets/ContextMenu.css",
      "assets/busyButtonProps.js",
      "assets/Trans.js",
      "assets/settingsUiStore.js",
      "assets/useControllerSettingsGate.js",
      "assets/contentGutter.js",
      "assets/main.css",
      "assets/settingsPaneNavigation.css",
      "assets/settingsPaneNotifications.js",
      "assets/settingsPaneLibrary.js",
      "assets/useInstallScanEntryPoint.js",
      "assets/LibraryCoverThumbnail.js",
      "assets/LibraryCoverThumbnail.css",
      "assets/settingsPaneLibrary.css",
      "assets/settingsPaneControllers.js",
      "assets/GameCover.js",
      "assets/settingsPaneControllers.css",
      "assets/settingsPaneControllerSetup.js",
      "assets/settingsPaneControllerTest.js",
      "assets/useGamepad.js",
      "assets/applyEdit.js",
      "assets/settingsPaneControllerGame.js",
      "assets/bindingLabels.js",
      "assets/fadingTrail.module.js",
      "assets/fadingTrail.css",
      "assets/Toast.js",
      "assets/Toast.css",
      "assets/settingsPaneControllerGame.css",
      "assets/settingsPaneDownloads.js",
      "assets/useChangeInstallDir.js",
      "assets/settingsPaneDownloads.css",
      "assets/settingsPaneSystem.js",
      "assets/settingsPaneSystem.css",
      "assets/settingsPaneAbout.js",
      "assets/settingsPaneAbout.css",
      "assets/settingsPaneEgStaff.js",
      "assets/usePostpartyAuth.js",
      "assets/settingsPaneEgStaff.css",
      "assets/settingsPaneLdFlags.js",
      "assets/settingsPaneLdFlags.css",
      "assets/settingsPaneAdvancedPerformance.js",
      "assets/settingsPaneAdvancedPerformance.css",
      "assets/settingsPaneV1Migration.js",
      "assets/settingsPaneV1Migration.css",
      "assets/settingsPaneReleaseNotes.js",
      "assets/settingsPaneFeedbackHistory.js",
      "assets/settingsPaneFeedbackHistory.css",
    ]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import {
  $i as t,
  Br as n,
  Gr as r,
  Oi as i,
  Ti as a,
  Yi as o,
  Zr as s,
  at as c,
  ct as l,
  hr as u,
  wi as d,
} from "./main.js";
import {
  M as f,
  P as p,
  R as m,
  _ as h,
  b as g,
  c as _,
  g as v,
  h as y,
  j as b,
  v as x,
} from "./eds.js";
import {
  $ as ee,
  Bt as S,
  C as te,
  Ft as ne,
  Ht as re,
  Rt as ie,
  Y as ae,
  a as oe,
  ot as se,
  q as ce,
  qt as le,
} from "./icons.js";
import { l as ue, s as de } from "./useControllerSettingsGate.js";
import { C, S as w, l as T, n as E, o as D, r as fe, s as pe } from "./global.js";
import {
  $ as me,
  G as he,
  H as ge,
  I as O,
  L as k,
  Lt as A,
  R as _e,
  Rt as j,
  d as ve,
  et as ye,
  pt as M,
  tt as N,
} from "./notificationStore.js";
import { B as P, D as F, L as I, O as be, k as L, r as R } from "./EdsViewModeSelect.js";
import { n as z } from "./bindings.js";
import { r as B } from "./unwrapResult.js";
import { t as xe } from "./applyEdit.js";
import { n as Se } from "./ipc.js";
import { Q as Ce, X as V } from "./useLaunchArgsPreview.js";
import { n as H } from "./useNonCabinedAccess.js";
import { t as we } from "./useFeatureFlag.js";
var U = e(C(), 1),
  Te = fe(),
  Ee = { content: `oW-yG5rE`, loading: `_4M-uNQ3X`, loadingIn: `-EnqPf4U` },
  W = w(),
  De = { height: 704, "--modal-body-block-end": `0px` },
  Oe = (0, U.createContext)(null);
function G({ title: e, onCancel: t, footer: n, children: r, "data-testid": i }) {
  let a = (0, U.useContext)(Oe),
    o = (0, U.useRef)(t);
  (o.current = t),
    (0, U.useLayoutEffect)(() => {
      a && (a.setTitle(e), (a.cancelRef.current = () => o.current()));
    }, [a, e]),
    (0, U.useLayoutEffect)(() => {
      if (a)
        return () => {
          a.setTitle(null), (a.cancelRef.current = null);
        };
    }, [a]);
  let s = (0, W.jsx)(`div`, { className: Ee.content, "data-testid": i, children: r });
  return a
    ? (0, W.jsxs)(W.Fragment, {
        children: [
          a.body && (0, Te.createPortal)(s, a.body),
          a.footer && n && (0, Te.createPortal)(n, a.footer),
        ],
      })
    : (0, W.jsx)(g, {
        isOpen: !0,
        onClose: t,
        title: e,
        size: `xl`,
        variant: `spacious`,
        footer: n,
        style: De,
        children: s,
      });
}
function ke({ "data-testid": e }) {
  let { t } = P(`common`);
  return (0, W.jsxs)(`div`, {
    className: Ee.loading,
    role: `status`,
    "data-testid": e,
    children: [
      (0, W.jsx)(x, { "aria-hidden": !0 }),
      (0, W.jsx)(m, {
        as: `p`,
        variant: `ui-md`,
        color: `secondary`,
        children: t(`states.loading`),
      }),
    ],
  });
}
var K = {
    all: [`controllerSettings`],
    file: [`controllerSettings`, `file`],
    status: (e) => [`controllerSettings`, `status`, e],
    devices: [`controllerSettings`, `devices`],
  },
  Ae = 2e3,
  je = `controller-settings-edit`;
function Me(e, t) {
  return e && { ...e, file: xe(e.file, t) };
}
function Ne(e, t, n, r = !1, i = e?.productId ?? null) {
  return { file: t, titles: { ...e?.titles, ...n }, projectionFailed: r, productId: i };
}
function Pe(e) {
  let t = M(),
    n = N({
      queryKey: [...K.file, e?.appName ?? null],
      queryFn: async () => {
        let t = await B(z.controllerSettings({ action: `get`, game: e }));
        return Ne(void 0, t.file, t.titles, t.projectionFailed, t.productId);
      },
    }),
    r = e ? (n.data?.productId ?? null) : null,
    i = (0, U.useRef)(new Map()),
    a = ye({
      scope: { id: je },
      mutationFn: async (e) => B(z.controllerSettings({ action: `edit`, edit: e })),
      onMutate: (e) => {
        t.setQueriesData({ queryKey: K.file }, (t) => Me(t, e));
      },
      onSuccess: (e) => {
        i.current.size > 0 ||
          t.isMutating({ predicate: (e) => e.options.scope?.id === `controller-settings-edit` }) >
            1 ||
          t.setQueriesData({ queryKey: K.file }, (t) =>
            Ne(t, e.file, e.titles, e.projectionFailed),
          );
      },
      onError: (e, n) => {
        T(`warn`, `Controller.SettingsSaveFailed`, `controller settings edit failed`, {
          ...j(e),
          context: { action: n.action },
        }),
          t.invalidateQueries({ queryKey: K.file });
      },
    }),
    { mutate: o } = a,
    s = (0, U.useRef)(new Map());
  (0, U.useEffect)(() => {
    let e = i.current,
      t = s.current;
    return () => {
      for (let t of e.values()) clearTimeout(t);
      e.clear();
      for (let e of t.values()) o(e);
      t.clear();
    };
  }, [o]);
  let c = (0, U.useCallback)(
      (e, n) => {
        t.setQueriesData({ queryKey: K.file }, (e) => Me(e, n));
        let r = i.current,
          a = r.get(e);
        a && clearTimeout(a),
          s.current.set(e, n),
          r.set(
            e,
            setTimeout(() => {
              r.delete(e), s.current.delete(e), o(n);
            }, 120),
          );
      },
      [t, o],
    ),
    l = (0, U.useCallback)(
      (e) => {
        let t = i.current,
          n = t.get(e),
          r = s.current.get(e);
        n && clearTimeout(n), t.delete(e), s.current.delete(e), r && o(r);
      },
      [o],
    );
  return {
    file: n.data?.file,
    titles: n.data?.titles,
    projectionFailed: n.data?.projectionFailed === !0,
    productId: r,
    game: r ? n.data?.file.games[r] : void 0,
    isLoading: n.isPending,
    isError: n.isError,
    retry: () => void n.refetch(),
    edit: o,
    editAsync: a.mutateAsync,
    editSoon: c,
    flush: l,
    isSaving: a.isPending,
  };
}
function Fe(e) {
  let t = (0, U.useRef)(!1);
  return N({
    queryKey: K.status(e ?? ``),
    enabled: !!e,
    refetchInterval: Ae,
    queryFn: async () => {
      try {
        let n = await B(z.controllerPoll({ action: `status`, productId: e ?? `` }));
        return (t.current = !1), n?.action === `status` ? n.status : [];
      } catch (e) {
        throw (
          (t.current ||
            ((t.current = !0),
            T(`warn`, `Controller.PollFailed`, `controller status poll failed`, {
              ...j(e),
              context: { action: `status` },
            })),
          e)
        );
      }
    },
  });
}
var Ie = 2e3;
function Le(e) {
  return e.setup ? (e.calibration ? `calibrated` : `needs-recalibrating`) : `not-calibrated`;
}
function Re(e) {
  return e.controllerType === `xbox` ? `microsoftXbox` : e.kind;
}
var ze = /\b[0-9a-f]{12}\b/i,
  Be = /^Bluetooth LE Device [0-9a-f]{12}$/i;
function Ve(e, t) {
  let n = e.setup?.name.trim() ?? ``;
  if (n !== `` && !Be.test(n)) return n;
  let r = e.name.trim();
  return r !== `` && !ze.test(r) ? r : t(`connected.genericName.${Re(e)}`);
}
function He(e = !0) {
  let t = (0, U.useRef)(!1);
  return N({
    queryKey: K.devices,
    enabled: e,
    refetchInterval: Ie,
    queryFn: async () => {
      try {
        let e = await B(z.controllerPoll({ action: `devices` }));
        return (
          (t.current = !1),
          e?.action === `devices`
            ? { devices: e.devices, listFailed: e.listFailed }
            : { devices: [], listFailed: !1 }
        );
      } catch (e) {
        throw (
          (t.current ||
            ((t.current = !0),
            T(`warn`, `Controller.PollFailed`, `controller device poll failed`, {
              ...j(e),
              context: { action: `devices` },
            })),
          e)
        );
      }
    },
  });
}
function Ue() {
  let e = M();
  return ye({
    mutationFn: async (e) => B(z.controllerSettings({ action: `saveSetup`, setup: e })),
    onSuccess: () => {
      e.invalidateQueries({ queryKey: K.devices });
    },
    onError: (e, t) => {
      T(`warn`, `Controller.SetupSaveFailed`, `controller setup save failed`, {
        ...j(e),
        context: { action: `saveSetup`, kind: t.kind },
      });
    },
  });
}
function We() {
  let e = M();
  return ye({
    mutationFn: async ({ identity: e, name: t }) =>
      B(z.controllerSettings({ action: `renameController`, identity: e, name: t })),
    onSuccess: () => {
      e.invalidateQueries({ queryKey: K.devices });
    },
    onError: (e) => {
      T(`warn`, `Controller.SetupSaveFailed`, `controller rename failed`, {
        ...j(e),
        context: { action: `renameController` },
      });
    },
  });
}
var Ge = r(() =>
    D(
      () => import(`./settingsPaneNavigation.js`).then((e) => e.t),
      __vite__mapDeps([
        0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
        25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59,
      ]),
    ),
  ),
  Ke = r(() =>
    D(
      () => import(`./settingsPaneNotifications.js`),
      __vite__mapDeps([
        60, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
        25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58,
      ]),
    ),
  ),
  qe = r(() =>
    D(
      () => import(`./settingsPaneLibrary.js`),
      __vite__mapDeps([
        61, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
        25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 62, 63, 64, 65,
      ]),
    ),
  ),
  Je = r(() =>
    D(
      () => import(`./settingsPaneControllers.js`),
      __vite__mapDeps([
        66, 1, 6, 3, 4, 5, 7, 2, 8, 9, 48, 33, 13, 34, 12, 27, 28, 17, 18, 19, 20, 49, 50, 51, 52,
        67, 35, 31, 36, 63, 10, 11, 14, 15, 16, 21, 22, 23, 24, 25, 26, 29, 30, 32, 37, 38, 39, 40,
        41, 42, 43, 44, 45, 46, 47, 53, 54, 55, 56, 57, 58, 64, 68,
      ]),
    ),
  ),
  Ye = r(() => D(() => import(`./settingsPaneControllerSetup.js`), __vite__mapDeps([69, 1, 3, 4]))),
  Xe = r(() =>
    D(
      () => import(`./settingsPaneControllerTest.js`),
      __vite__mapDeps([70, 1, 2, 3, 4, 5, 6, 7, 8, 9, 71, 12, 13, 19, 20, 72]),
    ),
  ),
  Ze = r(() =>
    D(
      () => import(`./settingsPaneControllerGame.js`),
      __vite__mapDeps([
        73, 1, 2, 3, 4, 5, 6, 7, 8, 9, 72, 74, 12, 13, 19, 20, 71, 75, 76, 77, 10, 11, 14, 15, 16,
        17, 18, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41,
        42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 78, 67, 63, 64, 79,
      ]),
    ),
  ),
  Qe = r(() =>
    D(
      () => import(`./settingsPaneDownloads.js`),
      __vite__mapDeps([
        80, 1, 2, 3, 4, 5, 6, 7, 8, 9, 37, 12, 13, 24, 17, 18, 19, 20, 39, 81, 38, 10, 11, 14, 15,
        16, 21, 22, 23, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 40, 41, 42, 43, 44, 45, 46,
        47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 82,
      ]),
    ),
  ),
  $e = r(() =>
    D(
      () => import(`./settingsPaneSystem.js`),
      __vite__mapDeps([
        83, 1, 2, 3, 4, 5, 6, 7, 8, 9, 17, 12, 13, 18, 19, 20, 10, 11, 14, 15, 16, 21, 22, 23, 24,
        25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 84,
      ]),
    ),
  ),
  et = r(() =>
    D(
      () => import(`./settingsPaneAbout.js`),
      __vite__mapDeps([
        85, 1, 10, 11, 2, 3, 4, 5, 6, 7, 8, 9, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
        25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 86,
      ]),
    ),
  ),
  tt = r(() =>
    D(
      () => import(`./settingsPaneEgStaff.js`),
      __vite__mapDeps([
        87, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
        25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 88, 89,
      ]),
    ),
  ),
  nt = r(() =>
    D(
      () => import(`./settingsPaneLdFlags.js`),
      __vite__mapDeps([90, 1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 13, 36, 19, 20, 91]),
    ),
  ),
  rt = r(() =>
    D(
      () => import(`./settingsPaneAdvancedPerformance.js`),
      __vite__mapDeps([
        92, 1, 17, 3, 4, 6, 5, 7, 12, 13, 18, 19, 20, 2, 8, 9, 10, 11, 14, 15, 16, 21, 22, 23, 24,
        25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 93,
      ]),
    ),
  ),
  it = r(() =>
    D(
      () => import(`./settingsPaneV1Migration.js`),
      __vite__mapDeps([
        94, 1, 10, 11, 2, 3, 4, 5, 6, 7, 8, 9, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
        25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 62, 95,
      ]),
    ),
  ),
  at = r(() =>
    D(
      () => import(`./settingsPaneReleaseNotes.js`),
      __vite__mapDeps([
        96, 10, 1, 11, 2, 3, 4, 5, 6, 7, 8, 9, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
        25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58,
      ]),
    ),
  ),
  ot = r(() =>
    D(
      () => import(`./settingsPaneFeedbackHistory.js`),
      __vite__mapDeps([
        97, 1, 10, 11, 2, 3, 4, 5, 6, 7, 8, 9, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
        25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 98,
      ]),
    ),
  ),
  st = [
    [`navigation`, Ge],
    [`notifications`, Ke],
    [`library`, qe],
    [`controllers`, Je],
    [`controllerSetup`, Ye],
    [`controllerTest`, Xe],
    [`controllerGame`, Ze],
    [`downloads`, Qe],
    [`system`, $e],
    [`about`, et],
    [`egStaff`, tt],
    [`ldFlags`, nt],
    [`advancedPerf`, rt],
    [`v1Migration`, it],
    [`releaseNotes`, at],
    [`feedbackHistory`, ot],
  ];
function ct() {
  for (let [e, t] of st)
    t.preload().catch((t) => {
      T(`warn`, `Settings.PanePreloadFailed`, `settings pane preload failed: ${e}`, {
        ...j(t),
        context: { pane: e, error: t },
      });
    });
}
var lt = { fill: `_0HomSnrV` },
  ut = (0, W.jsx)(ke, {});
function dt({ device: e, onClose: t }) {
  let { t: n } = P(`controllerPane`),
    { t: r } = P(`common`),
    i = E.controllerSettings.testTakeover;
  return e
    ? (0, W.jsx)(G, {
        title: n(`testView.title`, { name: Ve(e, n) }),
        onCancel: t,
        footer: (0, W.jsx)(f, {
          children: (0, W.jsx)(p, {
            variant: `secondary`,
            size: `md`,
            onClick: t,
            "data-testid": i.close,
            children: r(`actions.close`),
          }),
        }),
        children: (0, W.jsx)(`div`, {
          className: lt.fill,
          "data-testid": i.root,
          "data-identity": e.identity,
          children: (0, W.jsx)(U.Suspense, {
            fallback: ut,
            children: (0, W.jsx)(Xe, { device: e }),
          }),
        }),
      })
    : null;
}
function ft({ device: e, onClose: t }) {
  let { t: n } = P(`controllerPane`),
    { t: r } = P(`controller`);
  if (!e) return null;
  let i = (0, W.jsx)(G, {
    title: n(`wizard.title`, { name: Ve(e, n) }),
    onCancel: t,
    footer: (0, W.jsxs)(f, {
      children: [
        (0, W.jsx)(p, {
          variant: `secondary`,
          size: `md`,
          disabled: !0,
          children: r(`calibration.back`),
        }),
        (0, W.jsx)(p, {
          variant: `primary`,
          size: `md`,
          disabled: !0,
          children: r(`calibration.next`),
        }),
      ],
    }),
    children: ut,
  });
  return (0, W.jsx)(U.Suspense, {
    fallback: i,
    children: (0, W.jsx)(Ye, { device: e, onClose: t, fallback: i }),
  });
}
var pt = new WeakMap();
function mt(e, t) {
  let n = pt.get(e);
  n || ((n = new Map()), pt.set(e, n));
  let r = n.get(t);
  return (
    r ||
      ((r = { before: void 0, lastShown: void 0, writes: [], listeners: new Set() }), n.set(t, r)),
    r
  );
}
var ht = (e) => e.writes.some((e) => e.status === `open`);
function gt(e) {
  for (let t of e.listeners) t();
}
function _t(e) {
  for (let t = e.writes.length - 1; t >= 0; t--)
    if (e.writes[t].status !== `failed`) return e.writes[t].value;
  return e.before;
}
function q(e) {
  let { data: t } = Ce(),
    n = M(),
    r = mt(n, e),
    i = (0, U.useCallback)(
      (e) => (
        r.listeners.add(e),
        () => {
          r.listeners.delete(e);
        }
      ),
      [r],
    ),
    a = (0, U.useSyncExternalStore)(i, () => ht(r)),
    o = (0, U.useCallback)(
      async (t) => {
        let i = n.getQueryData(V);
        if (!i) return !1;
        r.writes.length === 0 && (r.before = i[e]);
        let a = { value: t, status: `open` };
        r.writes.push(a), (r.lastShown = t), gt(r);
        let o = { ...i, [e]: t };
        n.setQueryData(V, o);
        try {
          return await Se(`patch_settings`, { patch: { [e]: t } }), (a.status = `saved`), !0;
        } catch (t) {
          a.status = `failed`;
          let i = _t(r),
            o = n.getQueryData(V);
          return (
            o &&
              Object.is(o[e], r.lastShown) &&
              (n.setQueryData(V, { ...o, [e]: i }), (r.lastShown = i)),
            T(
              _e(t) ? `warn` : `error`,
              `Settings.SaveFailed`,
              `failed to persist a global setting`,
              { ...j(t), setting_key: String(e), context: { error: A(t) } },
            ),
            ve
              .getState()
              .addToast(pe.t(`settings:errors.saveFailed`), `error`, void 0, { ...k(t) }),
            !1
          );
        } finally {
          ht(r) || (r.writes = []), gt(r);
        }
      },
      [e, r, n],
    );
  return { value: t?.[e], setValue: o, isPending: t === void 0, isSaving: a };
}
function vt() {
  let [e, t] = (0, U.useState)(!1);
  return (
    (0, U.useEffect)(() => {
      let e = !1;
      return (
        (async () => {
          try {
            let { platform: n } = await D(
                async () => {
                  let { platform: e } = await import(`./dist-js-BnJI2btA.js`).then((e) => e.t);
                  return { platform: e };
                },
                __vite__mapDeps([42, 1, 3, 4]),
              ),
              r = await n();
            e || t(r === `macos`);
          } catch {}
        })(),
        () => {
          e = !0;
        }
      );
    }, []),
    e
  );
}
function yt() {
  let { active: e } = i();
  return e ? L : be;
}
var J = {
  trigger: `_3ADN9lqc`,
  wide: `Pq9yuueh`,
  fit: `_119XMuoo`,
  label: `dSDpdO-9`,
  chevron: `pzVwQvUs`,
  sized: `W8mjRISm`,
  sizer: `eTWr5n4V`,
};
function bt({ label: e, wide: t, fit: n, sizeTo: r }) {
  return (0, W.jsxs)(`div`, {
    className: [J.trigger, t && J.wide, (n || r) && J.fit].filter(Boolean).join(` `),
    "data-component": `SettingsDropdownTrigger`,
    children: [
      (0, W.jsx)(m, {
        as: `span`,
        variant: `ui-md`,
        className: J.label,
        children: r
          ? (0, W.jsxs)(`span`, {
              className: J.sized,
              children: [
                (0, W.jsx)(`span`, { children: e }),
                r.map((e) =>
                  (0, W.jsx)(`span`, { className: J.sizer, "aria-hidden": `true`, children: e }, e),
                ),
              ],
            })
          : e,
      }),
      (0, W.jsx)(ie, { width: 12, height: 12, className: J.chevron }),
    ],
  });
}
var Y = {
  row: `NWnV3Azd`,
  text: `Xgg0P-zY`,
  control: `BILZnnWg`,
  rowStacked: `dlZZG8fj`,
  rowButton: `XiWKQCzd`,
  interactive: `_0I0TAGGB`,
  flash: `_5EwYyqIi`,
  settingsRowFlash: `O6Xhi9IN`,
  labelLine: `pDVBddiB`,
  labelIcon: `KHbikw-f`,
  infoIcon: `XE-ZU8Y9`,
  lead: `-D-u5HX6`,
  leading: `jIV5rxki`,
  truncate: `LuUG-q1T`,
};
function X({
  label: e,
  description: t,
  descriptionNode: n,
  info: r,
  infoPlacement: i,
  labelIcon: a,
  leading: o,
  truncateLabel: s = !1,
  children: c,
  as: l = `div`,
  layout: u = `inline`,
  interactive: d = !1,
  className: f,
  "data-testid": p,
  ...h
}) {
  let { t: g } = P(`settings`),
    v = (0, U.useId)(),
    y = `${v}-label`,
    b = n ?? t,
    x = b ? `${v}-description` : void 0,
    [S, te] = (0, U.useState)(null),
    ne = xt(S, s && typeof e == `string` ? e : void 0),
    re = typeof c == `function` ? c({ labelId: y, descriptionId: x }) : c,
    ie = (0, W.jsx)(m, {
      as: `span`,
      variant: `ui-md`,
      color: `primary`,
      id: y,
      ref: s ? te : void 0,
      className: s ? Y.truncate : void 0,
      title: ne,
      children: e,
    }),
    ae = (0, W.jsxs)(`span`, {
      className: Y.text,
      children: [
        r || a
          ? (0, W.jsxs)(`span`, {
              className: Y.labelLine,
              children: [
                ie,
                a &&
                  (0, W.jsx)(`span`, {
                    className: Y.labelIcon,
                    "aria-hidden": `true`,
                    children: a,
                  }),
                r &&
                  (0, W.jsx)(_, {
                    content: r,
                    placement: i,
                    children: (0, W.jsx)(`button`, {
                      type: `button`,
                      className: Y.infoIcon,
                      "aria-label": g(`info.moreInfo`),
                      children: (0, W.jsx)(ee, { width: 20, height: 20 }),
                    }),
                  }),
              ],
            })
          : ie,
        n
          ? (0, W.jsx)(`span`, { id: x, children: n })
          : t &&
            (0, W.jsx)(m, { as: `span`, variant: `ui-sm`, color: `secondary`, id: x, children: t }),
      ],
    });
  return (0, W.jsxs)(l, {
    className: [
      Y.row,
      u === `stacked` ? Y.rowStacked : ``,
      l === `button` ? Y.rowButton : ``,
      d ? Y.interactive : ``,
      f ?? ``,
    ]
      .filter(Boolean)
      .join(` `),
    "data-component": `SettingsRow`,
    "data-has-description": b ? `true` : void 0,
    "data-testid": p,
    ...h,
    children: [
      o
        ? (0, W.jsxs)(`span`, {
            className: Y.lead,
            children: [
              (0, W.jsx)(`span`, { className: Y.leading, "aria-hidden": `true`, children: o }),
              ae,
            ],
          })
        : ae,
      re !== void 0 &&
        re !== !1 &&
        (0, W.jsx)(`span`, { className: Y.control, "data-slot": `control`, children: re }),
    ],
  });
}
function xt(e, t) {
  let [n, r] = (0, U.useState)(!1);
  return (
    (0, U.useEffect)(() => {
      if (!e || t === void 0) {
        r(!1);
        return;
      }
      let n = () => r(e.scrollWidth > e.clientWidth + 1);
      n();
      let i = new ResizeObserver(n);
      return i.observe(e), () => i.disconnect();
    }, [e, t]),
    n ? t : void 0
  );
}
var St = { section: `-W9ttXqr`, heading: `X0ipFPeB`, item: `_3QFsNsoB`, divider: `Y1CnOcLd` };
function Ct({
  heading: e,
  headingStyle: t = `eyebrow`,
  children: n,
  className: r,
  "data-testid": i,
}) {
  let a = U.Children.toArray(n).filter(Boolean);
  return (0, W.jsxs)(`div`, {
    className: [St.section, r ?? ``].filter(Boolean).join(` `),
    "data-component": `SettingsSection`,
    "data-testid": i,
    children: [
      e &&
        (0, W.jsx)(m, {
          as: `h3`,
          variant: t === `heading` ? `heading-sm` : `eyebrow-sm`,
          color: t === `heading` ? `primary` : `secondary`,
          className: St.heading,
          children: e,
        }),
      a.map((e, t) =>
        (0, W.jsxs)(
          `div`,
          { className: St.item, children: [t > 0 && (0, W.jsx)(b, { className: St.divider }), e] },
          `row-${t}`,
        ),
      ),
    ],
  });
}
function wt() {
  let e = he(),
    t = me();
  return (
    (0, U.useEffect)(() => {
      ge();
    }, []),
    t !== !1 || (e !== `Windows` && e !== `Linux`)
  );
}
var Tt = `default`,
  Et = [Tt, `store`, `library`, `develop`, `fab`],
  Dt = Et.filter((e) => e === "default" || n(e)),
  Ot = `store`;
function kt(e) {
  return e === "default" ? null : a(e);
}
function At(e) {
  return d(e) ?? `default`;
}
function jt() {
  let { t: e } = P([`settings`, `app`]);
  return (0, U.useCallback)(
    (t) => {
      switch (t) {
        case `default`:
          return e(`settings:general.startUpLocationDefault`);
        case `library`:
          return e(`app:navigation.library`);
        case `store`:
          return e(`app:navigation.store`);
        case `develop`:
          return e(`app:navigation.develop`);
        case `unreal-engine`:
          return e(`app:navigation.develop`);
        case `fab`:
          return e(`app:navigation.fab`);
      }
    },
    [e],
  );
}
function Mt() {
  let { t: e, i18n: t } = P(`settings`),
    n = vt(),
    r = jt(),
    i = yt(),
    [a, o] = (0, U.useState)(() => L.find((e) => e === t.language) ?? `en`),
    s = (0, U.useCallback)(
      (e) => {
        let t = i.find((t) => t === e);
        t && (o(t), I(t));
      },
      [i],
    ),
    c = q(`defaultMainTab`),
    l = H(),
    d = l === `allowed` ? Et : Dt,
    f = q(`startOnBoot`),
    p = q(`minimizeToTray`),
    m = wt(),
    h = u(null),
    g = q(`verboseLogs`),
    _ = (0, U.useCallback)(
      async (e) => {
        if (await p.setValue(e))
          try {
            await Se(`set_minimize_to_tray`, { enabled: e });
          } catch (e) {
            T(
              `warn`,
              `Settings.MinimizeToTrayApplyFailed`,
              `Failed to apply minimize-to-tray live`,
              { ...j(e), context: { error: e } },
            );
          }
      },
      [p],
    ),
    v = At(c.value),
    b = d.includes(v) ? v : Tt;
  return (0, W.jsxs)(Ct, {
    heading: e(`nav.general`),
    "data-testid": `settings-general-section`,
    children: [
      (0, W.jsx)(X, {
        id: `language`,
        label: e(`language.title`),
        "data-testid": E.settingsPage.languageDropdown,
        children: ({ labelId: e }) =>
          (0, W.jsx)(R, {
            trigger: (0, W.jsx)(bt, { label: F[a] }),
            matchTriggerWidth: !0,
            items: i.map((e) => ({ value: e, label: F[e] })),
            onSelect: s,
            "aria-labelledby": e,
          }),
      }),
      (0, W.jsx)(X, {
        id: `startup-tab`,
        label: e(`general.startUpLocation`),
        description: e(`general.startUpLocationDescription`),
        "data-testid": E.settingsPage.startUpLocationDropdown,
        children: ({ labelId: e, descriptionId: t }) =>
          l === `unknown`
            ? null
            : (0, W.jsx)(R, {
                trigger: (0, W.jsx)(bt, { label: r(b) }),
                matchTriggerWidth: !0,
                items: d.map((e) => ({ value: e, label: r(e), dividerBefore: e === Ot })),
                onSelect: (e) => {
                  let t = d.find((t) => t === e);
                  t && c.setValue(kt(t));
                },
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
      }),
      (0, W.jsx)(X, {
        id: `run-on-startup`,
        label: e(`general.launchOnStartup`),
        description: e(`general.launchOnStartupDescription`),
        "data-testid": E.settingsPage.launchOnStartupToggle,
        children: ({ labelId: e, descriptionId: t }) =>
          (0, W.jsx)(y, {
            size: `lg`,
            checked: f.value ?? !1,
            onChange: (e) => void f.setValue(e),
            disabled: f.isPending,
            loading: f.isSaving,
            "aria-labelledby": e,
            "aria-describedby": t,
          }),
      }),
      m
        ? (0, W.jsx)(X, {
            id: `keep-running`,
            label: e(`general.minimizeToTray`),
            description: e(
              n ? `general.minimizeToTrayDescriptionMac` : `general.minimizeToTrayDescription`,
            ),
            "data-testid": E.settingsPage.minimizeToTrayToggle,
            children: ({ labelId: e, descriptionId: t }) =>
              (0, W.jsx)(y, {
                size: `lg`,
                checked: p.value ?? !1,
                onChange: (e) => void _(e),
                disabled: p.isPending,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          })
        : null,
      h.available
        ? (0, W.jsx)(X, {
            id: `cloud-saves`,
            label: e(`general.cloudSaves`),
            description: e(`general.cloudSavesDescription`),
            "data-testid": E.settingsPage.cloudSavesToggle,
            children: ({ labelId: e, descriptionId: t }) =>
              (0, W.jsx)(y, {
                size: `lg`,
                checked: h.globalEnabled,
                onChange: h.setGlobal,
                disabled: h.isLoading,
                loading: h.isSaving,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          })
        : null,
      (0, W.jsx)(X, {
        id: `verbose-logs`,
        label: e(`general.verboseLogs`),
        description: e(`general.verboseLogsDescription`),
        "data-testid": E.settingsPage.verboseLogsToggle,
        children: ({ labelId: e, descriptionId: t }) =>
          (0, W.jsx)(y, {
            size: `lg`,
            checked: g.value ?? !0,
            onChange: (e) => void g.setValue(e),
            disabled: g.isPending,
            "aria-labelledby": e,
            "aria-describedby": t,
          }),
      }),
    ],
  });
}
function Nt() {
  return he() === `Linux`;
}
function Pt() {
  return he() === `Windows`;
}
function Ft() {
  let e = Nt(),
    t = Pt();
  return e || t;
}
function It({ onNavigate: e }) {
  let { t } = P([`settings`, `whatsNew`, `feedback`, `importScan`, `externalLibrary`]),
    [n, r] = (0, U.useState)(``),
    [a, o] = (0, U.useState)(-1),
    [l, u] = (0, U.useState)(null),
    d = t,
    { eligible: f } = i(),
    p = Pt(),
    m = Nt(),
    h = ue(),
    g = wt(),
    _ = he() === `Windows`,
    v = O((e) => e.phase === `authenticated`),
    y = we(c, !1),
    b = (0, U.useMemo)(() => {
      let e = new Set();
      return (
        f || e.add(`egStaff`),
        h || e.add(`controllers`),
        s(n, d).filter(
          (t) =>
            !e.has(t.pane) &&
            (p || t.id !== `proxy`) &&
            (m || t.id !== `cpu-rendering`) &&
            (g || t.id !== `keep-running`) &&
            (_ || (t.id !== `controller-support` && t.id !== `controller-all-games`)) &&
            (v || t.id !== `manual-applications`) &&
            (y || t.id !== `whats-new`),
        )
      );
    }, [n, d, f, p, m, h, g, _, v, y]),
    x = n.trim().length > 0;
  (0, U.useEffect)(() => o(-1), [n]);
  let ee = (0, U.useRef)(null);
  (0, U.useEffect)(() => {
    if (!x) return;
    let e = (e) => {
      ee.current?.contains(e.target) || r(``);
    };
    return (
      document.addEventListener(`pointerdown`, e),
      () => document.removeEventListener(`pointerdown`, e)
    );
  }, [x]);
  let S = (0, U.useCallback)(
    (t) => {
      e(t.pane), r(``), u(t.id);
    },
    [e],
  );
  return {
    containerRef: ee,
    query: n,
    setQuery: r,
    results: b,
    isOpen: x,
    activeIndex: a,
    setActiveIndex: o,
    onKeyDown: (0, U.useCallback)(
      (e) => {
        if (x) {
          if (e.key === `ArrowDown` || e.key === `ArrowUp`) {
            if ((e.preventDefault(), b.length === 0)) return;
            let t = e.key === `ArrowDown` ? 1 : -1;
            o((e) => (e < 0 ? (t > 0 ? 0 : b.length - 1) : (e + t + b.length) % b.length));
          } else if (e.key === `Enter`) {
            let t = b[a] ?? (b.length === 1 ? b[0] : void 0);
            t && (e.preventDefault(), S(t));
          } else e.key === `Escape` && (e.preventDefault(), e.stopPropagation(), r(``));
        }
      },
      [x, b, a, S],
    ),
    jumpTo: S,
    pendingTarget: l,
    clearPendingTarget: (0, U.useCallback)(() => u(null), []),
  };
}
var Lt = {
    layout: `gmxeNcSt`,
    rail: `TNRxUXz3`,
    panel: `ZWqi88Yf MElDGyMm`,
    layoutHidden: `Gp--bEJT`,
    takeoverBody: `ZljaGlHE`,
  },
  Z = {
    results: `_2zIM-Ebk`,
    result: `_8de--J8S`,
    active: `nuaLnncy`,
    label: `bd0DYgia`,
    pane: `lmvc4pZW`,
    empty: `SbOrqMRY`,
  };
function Rt({ results: e, activeIndex: t, onSelect: n, onHover: r }) {
  let { t: i } = P(`settings`);
  return e.length === 0
    ? (0, W.jsx)(`div`, {
        className: Z.results,
        "data-testid": E.settingsPage.searchResults,
        children: (0, W.jsx)(`p`, {
          className: Z.empty,
          role: `status`,
          "data-testid": E.settingsPage.searchNoResults,
          children: (0, W.jsx)(m, {
            as: `span`,
            variant: `ui-md`,
            color: `secondary`,
            children: i(`search.noResults`),
          }),
        }),
      })
    : (0, W.jsx)(`div`, {
        className: Z.results,
        role: `listbox`,
        id: `settings-search-results`,
        "aria-label": i(`search.label`),
        "data-testid": E.settingsPage.searchResults,
        children: e.map((e, i) =>
          (0, W.jsxs)(
            `div`,
            {
              id: `settings-search-result-${i}`,
              role: `option`,
              "data-setting-id": e.id,
              "aria-selected": i === t,
              "data-pane": e.pane,
              className: [Z.result, i === t ? Z.active : ``].filter(Boolean).join(` `),
              onMouseDown: (t) => {
                t.preventDefault(), n(e);
              },
              onMouseEnter: () => r(i),
              children: [
                (0, W.jsx)(m, {
                  as: `span`,
                  variant: `ui-md`,
                  color: `primary`,
                  className: Z.label,
                  children: e.label,
                }),
                (0, W.jsx)(m, {
                  as: `span`,
                  variant: `ui-sm`,
                  color: `secondary`,
                  className: Z.pane,
                  children: e.paneLabel,
                }),
              ],
            },
            `${e.pane}-${e.id}`,
          ),
        ),
      });
}
var zt = { nav: `pYXSo04i`, item: `yG2uH9Jq`, icon: `b15WQsLm`, label: `oq0PfwR5` };
function Bt({ items: e, active: t, onSelect: n, className: r }) {
  let i = (0, U.useRef)(null),
    a = (t, r) => {
      let a = t.key === `ArrowDown` ? 1 : t.key === `ArrowUp` ? -1 : 0;
      if (a === 0) return;
      t.preventDefault();
      let o = (r + a + e.length) % e.length,
        s = e[o];
      s && (i.current?.querySelectorAll(`[role="tab"]`)[o]?.focus(), n(s.id));
    };
  return (0, W.jsx)(`div`, {
    ref: i,
    className: [zt.nav, r ?? ``].filter(Boolean).join(` `),
    role: `tablist`,
    "aria-orientation": `vertical`,
    children: e.map(({ id: e, label: r, Icon: i }, o) => {
      let s = e === t;
      return (0, W.jsxs)(
        v,
        {
          as: `button`,
          type: `button`,
          size: `sm`,
          selected: s,
          className: zt.item,
          role: `tab`,
          id: `settings-tab-${e}`,
          "aria-selected": s,
          "aria-controls": `settings-panel-${e}`,
          tabIndex: s ? 0 : -1,
          onClick: () => n(e),
          onKeyDown: (e) => a(e, o),
          children: [
            (0, W.jsx)(i, { className: zt.icon }),
            (0, W.jsx)(m, { as: `span`, variant: `ui-md`, className: zt.label, children: r }),
          ],
        },
        e,
      );
    }),
  });
}
var Vt = { sidebar: `VszBkpUZ`, searchArea: `Chat2ASC` };
function Ht({
  items: e,
  active: t,
  onSelect: n,
  search: r,
  onSearchChange: i,
  searchResults: a,
  searchOpen: o,
  activeIndex: s,
  onSearchKeyDown: c,
  onResultSelect: l,
  onResultHover: u,
  searchAreaRef: d,
  className: f,
}) {
  let { t: p } = P(`settings`);
  return (0, W.jsxs)(`div`, {
    className: [Vt.sidebar, f ?? ``].filter(Boolean).join(` `),
    children: [
      (0, W.jsxs)(`div`, {
        className: Vt.searchArea,
        ref: d,
        children: [
          (0, W.jsx)(h, {
            size: `md`,
            value: r,
            onChange: i,
            onKeyDown: c,
            placeholder: p(`search.placeholder`),
            "aria-label": p(`search.label`),
            role: `combobox`,
            "aria-expanded": o,
            "aria-controls": `settings-search-results`,
            "aria-activedescendant": s >= 0 ? `settings-search-result-${s}` : void 0,
            "aria-autocomplete": `list`,
            "data-testid": E.settingsPage.search,
          }),
          o && (0, W.jsx)(Rt, { results: a, activeIndex: s, onSelect: l, onHover: u }),
        ],
      }),
      (0, W.jsx)(Bt, { items: e, active: t, onSelect: n }),
    ],
  });
}
var Q = {
  subView: `lc3p9Inr`,
  header: `_6jio6Cp5`,
  back: `UVK54mkl`,
  backFace: `FAnKgvwP`,
  title: `w-dLLY7M`,
  status: `YLpjqeiz`,
  content: `uFBeeV74`,
};
function $({ title: e, parentLabel: t, onBack: n, leading: r, status: i, children: a }) {
  let { t: o } = P(`common`),
    s = (0, U.useRef)(null);
  return (
    (0, U.useEffect)(() => {
      s.current?.focus({ preventScroll: !0 });
    }, []),
    (0, W.jsxs)(`div`, {
      className: Q.subView,
      "data-component": `SettingsSubView`,
      children: [
        (0, W.jsxs)(`div`, {
          className: Q.header,
          children: [
            (0, W.jsx)(`button`, {
              ref: s,
              type: `button`,
              className: Q.back,
              onClick: n,
              "aria-label": o(`actions.backTo`, { parent: t }),
              "data-testid": E.settingsPage.subviewBack,
              children: (0, W.jsx)(`span`, {
                className: Q.backFace,
                children: (0, W.jsx)(ne, { width: 16, height: 16 }),
              }),
            }),
            r,
            (0, W.jsx)(m, {
              as: `h3`,
              variant: `ui-md`,
              weight: `medium`,
              color: `primary`,
              className: Q.title,
              children: e,
            }),
            i && (0, W.jsx)(`div`, { className: Q.status, children: i }),
          ],
        }),
        (0, W.jsx)(`div`, { className: Q.content, children: a }),
      ],
    })
  );
}
var Ut = 120,
  Wt = {
    releaseNotes: `release-notes`,
    feedbackHistory: `feedback-history`,
    ldFlags: `launchdarkly-configs`,
    advancedPerformance: `advanced-performance`,
    v1Migration: `v1-migration`,
  },
  Gt = `[data-slot="control"] button`;
function Kt({
  isOpen: e,
  onClose: n,
  initialPane: r = `general`,
  initialTarget: a = null,
  initialGame: s = null,
  onPaneChange: c,
}) {
  let { t: u } = P([`settings`, `whatsNew`, `feedback`, `controllerPane`]),
    [d, f] = (0, U.useState)(r),
    p = (0, U.useCallback)(
      (e, t) => {
        f(e), c?.(e, t);
      },
      [c],
    ),
    m = (0, U.useRef)(null),
    [h, _] = (0, U.useState)(null),
    v = (0, U.useRef)(null),
    [y, b] = (0, U.useState)(null),
    [x, ne] = (0, U.useState)(null),
    ie = (0, U.useMemo)(() => ({ setTitle: _, cancelRef: v, body: y, footer: x }), [y, x]),
    C = h !== null,
    [w, D] = (0, U.useState)(null),
    [fe, pe] = (0, U.useState)(null),
    [me, ge] = (0, U.useState)(null),
    [O, k] = (0, U.useState)(s),
    A = ue(),
    _e = d === `controllers` || fe !== null || me !== null;
  (0, U.useEffect)(() => {
    !A && _e && (pe(null), ge(null), k(null), d === `controllers` && p(`general`));
  }, [A, _e, d, p]);
  let j = de(O?.productId);
  (0, U.useEffect)(() => {
    O !== null && !j && k(null);
  }, [O, j]);
  let ve = he(),
    ye = ve !== null && ve !== `Windows`;
  (0, U.useEffect)(() => {
    ye && D((e) => (e === `advancedPerformance` ? null : e));
  }, [ye]);
  let M = It({
      onNavigate: (e) => {
        D(null), k(null), p(e, `settings_search`);
      },
    }),
    N = (0, U.useCallback)((e) => m.current?.querySelector(`#${CSS.escape(e)}`) ?? null, []),
    F = (0, U.useCallback)(
      (e) => {
        let t = N(e);
        t &&
          (t.scrollIntoView({ block: `center`, behavior: `smooth` }),
          t.classList.remove(Y.flash),
          t.offsetWidth,
          t.classList.add(Y.flash));
      },
      [N],
    ),
    I = (0, U.useCallback)(
      (e, t) => {
        let n = 0,
          r = 0,
          i = () => {
            (n += 1),
              N(e)
                ? t()
                : n >= Ut
                  ? (T(
                      `warn`,
                      `Settings.RowWaitTimedOut`,
                      `settings row ${e} never rendered within ${Ut} frames`,
                      { context: { row_id: e, frames: n } },
                    ),
                    t())
                  : (r = requestAnimationFrame(i));
          };
        return (r = requestAnimationFrame(i)), () => cancelAnimationFrame(r);
      },
      [N],
    ),
    be = (0, U.useRef)(null),
    L = (0, U.useCallback)(() => {
      (be.current = w), D(null);
    }, [w]),
    R = (0, U.useRef)(null),
    z = (0, U.useCallback)(() => {
      (R.current = O?.appName ?? null), k(null);
    }, [O]);
  (0, U.useEffect)(() => {
    if (!M.pendingTarget) return;
    let e = M.pendingTarget;
    return I(e, () => {
      M.clearPendingTarget(), F(e);
    });
  }, [M.pendingTarget, M.clearPendingTarget, F, I]),
    (0, U.useEffect)(() => {
      if (e && a) return I(a, () => F(a));
    }, [e, a, F, I]),
    (0, U.useEffect)(() => {
      if (e) return o(ct);
    }, [e]);
  let { eligible: B, settled: xe } = i(),
    Se = Ft(),
    Ce = B || (d === `egStaff` && !xe),
    V = d === `egStaff` && !Ce ? `general` : d,
    H = B || (w !== `ldFlags` && w !== `advancedPerformance` && w !== `v1Migration`) ? w : null;
  (0, U.useEffect)(() => {
    if (w === H) return;
    D(null);
    let e = document.activeElement;
    (e === document.body || m.current?.contains(e)) &&
      m.current
        ?.closest(`[role="dialog"]`)
        ?.querySelector(`[role="tab"][aria-selected="true"]`)
        ?.focus();
  }, [w, H]),
    (0, U.useEffect)(() => {
      m.current && (m.current.scrollTop = 0);
    }, [V, H, O]),
    (0, U.useEffect)(() => {
      let e = be.current;
      (be.current = null),
        w === null &&
          e !== null &&
          (
            N(Wt[e])?.querySelector(Gt) ??
            m.current
              ?.closest(`[role="dialog"]`)
              ?.querySelector(`[role="tab"][aria-selected="true"]`)
          )?.focus();
    }, [w, N]),
    (0, U.useEffect)(() => {
      let e = R.current;
      if (((R.current = null), O !== null || e === null)) return;
      let t = `[data-testid="${E.controllerSettings.gameOpen}"][data-app-names~="${CSS.escape(e)}"]`,
        n = 0,
        r = 0,
        i = () => {
          n += 1;
          let e = m.current?.querySelector(t);
          e
            ? e.focus()
            : n >= Ut
              ? m.current
                  ?.closest(`[role="dialog"]`)
                  ?.querySelector(`[role="tab"][aria-selected="true"]`)
                  ?.focus()
              : (r = requestAnimationFrame(i));
        };
      return i(), () => cancelAnimationFrame(r);
    }, [O]);
  let { entries: we, ready: Te } = l(`history`, null),
    Ee = [
      { id: `general`, label: u(`settings:nav.general`), Icon: te },
      { id: `navigation`, label: u(`settings:nav.navigation`), Icon: ae },
      { id: `notifications`, label: u(`settings:nav.notifications`), Icon: re },
      { id: `library`, label: u(`settings:nav.library`), Icon: ce },
      ...(A ? [{ id: `controllers`, label: u(`settings:nav.controllers`), Icon: se }] : []),
      { id: `downloads`, label: u(`settings:nav.downloads`), Icon: le },
      ...(Se ? [{ id: `system`, label: u(`settings:nav.system`), Icon: oe }] : []),
      { id: `about`, label: u(`settings:nav.about`), Icon: ee },
      ...(Ce ? [{ id: `egStaff`, label: u(`settings:nav.debug`), Icon: S }] : []),
    ],
    G = Ee.find((e) => e.id === V)?.label ?? ``;
  return (0, W.jsx)(g, {
    isOpen: e,
    onClose: C ? () => v.current?.() : n,
    title: h ?? u(`settings:title`),
    size: `xl`,
    variant: `spacious`,
    "data-testid": `settings-modal`,
    footer: C ? (0, W.jsx)(`div`, { ref: ne }) : void 0,
    ...(C && { style: De }),
    children: (0, W.jsxs)(Oe.Provider, {
      value: ie,
      children: [
        (0, W.jsx)(`div`, {
          ref: b,
          className: Lt.takeoverBody,
          hidden: !C,
          "data-testid": `settings-takeover`,
        }),
        (0, W.jsxs)(`div`, {
          className: [Lt.layout, C ? Lt.layoutHidden : ``].join(` `),
          inert: C,
          children: [
            (0, W.jsx)(Ht, {
              items: Ee,
              active: V,
              onSelect: (e) => {
                D(null), k(null), p(e, `settings_rail`);
              },
              searchAreaRef: M.containerRef,
              search: M.query,
              onSearchChange: M.setQuery,
              searchResults: M.results,
              searchOpen: M.isOpen,
              activeIndex: M.activeIndex,
              onSearchKeyDown: M.onKeyDown,
              onResultSelect: M.jumpTo,
              onResultHover: M.setActiveIndex,
              className: Lt.rail,
            }),
            (0, W.jsx)(`div`, {
              ref: m,
              className: Lt.panel,
              role: `tabpanel`,
              id: `settings-panel-${V}`,
              "aria-labelledby": `settings-tab-${V}`,
              children: (0, W.jsx)(
                t,
                {
                  children: (0, W.jsxs)(U.Suspense, {
                    fallback: null,
                    children: [
                      H === `releaseNotes` &&
                        (0, W.jsx)($, {
                          parentLabel: G,
                          title: u(`whatsNew:releaseNotes`),
                          onBack: L,
                          children: (0, W.jsx)(at, { entries: we, loading: !Te, embedded: !0 }),
                        }),
                      H === `feedbackHistory` &&
                        (0, W.jsx)($, {
                          parentLabel: G,
                          title: u(`feedback:history.settingLabel`),
                          onBack: L,
                          children: (0, W.jsx)(ot, { onClose: L, embedded: !0 }),
                        }),
                      H === `ldFlags` &&
                        (0, W.jsx)($, {
                          parentLabel: G,
                          title: u(`settings:developer.launchDarklyConfigs`),
                          onBack: L,
                          children: (0, W.jsx)(nt, {}),
                        }),
                      H === `advancedPerformance` &&
                        (0, W.jsx)($, {
                          parentLabel: G,
                          title: u(`settings:performanceProfile.advancedOptions.modalTitle`),
                          onBack: L,
                          children: (0, W.jsx)(rt, {}),
                        }),
                      H === `v1Migration` &&
                        (0, W.jsx)($, {
                          parentLabel: G,
                          title: u(`settings:developer.v1Migration.heading`),
                          onBack: L,
                          children: (0, W.jsx)(it, {}),
                        }),
                      H === null &&
                        (0, W.jsxs)(W.Fragment, {
                          children: [
                            V === `general` && (0, W.jsx)(Mt, {}),
                            V === `navigation` && (0, W.jsx)(Ge, {}),
                            V === `notifications` && (0, W.jsx)(Ke, {}),
                            V === `library` && (0, W.jsx)(qe, {}),
                            V === `controllers` &&
                              A &&
                              (O && j
                                ? (0, W.jsx)(
                                    Ze,
                                    { target: O, parentLabel: G, onBack: z },
                                    O.appName,
                                  )
                                : (0, W.jsx)(Je, { onCalibrate: pe, onTest: ge, onOpenGame: k })),
                            V === `downloads` && (0, W.jsx)(Qe, {}),
                            V === `system` && Se && (0, W.jsx)($e, {}),
                            V === `egStaff` &&
                              B &&
                              (0, W.jsx)(tt, {
                                onViewLdFlags: () => D(`ldFlags`),
                                onViewAdvancedPerformance: () => D(`advancedPerformance`),
                                onViewV1Migration: () => D(`v1Migration`),
                              }),
                            V === `about` &&
                              (0, W.jsx)(et, {
                                onViewReleaseNotes: () => D(`releaseNotes`),
                                onViewFeedbackHistory: () => D(`feedbackHistory`),
                              }),
                          ],
                        }),
                    ],
                  }),
                },
                `${V}:${H ?? ``}:${O?.appName ?? ``}`,
              ),
            }),
          ],
        }),
        (0, W.jsx)(ft, { device: A ? fe : null, onClose: () => pe(null) }),
        (0, W.jsx)(dt, { device: A ? me : null, onClose: () => ge(null) }),
      ],
    }),
  });
}
export {
  Kt as SettingsModal,
  Pe as _,
  X as a,
  ke as b,
  lt as c,
  Le as d,
  He as f,
  Fe as g,
  K as h,
  Ct as i,
  Ve as l,
  Ue as m,
  Nt as n,
  bt as o,
  We as p,
  Pt as r,
  q as s,
  $ as t,
  Re as u,
  Ne as v,
  G as y,
};
//# sourceMappingURL=SettingsModal.js.map
