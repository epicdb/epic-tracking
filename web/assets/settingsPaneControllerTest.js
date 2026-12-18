const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/ControllerInputView.js",
      "assets/rolldown-runtime.js",
      "assets/eds.js",
      "assets/global.js",
      "assets/global.css",
      "assets/icons.js",
      "assets/EdsViewModeSelect.js",
      "assets/EdsViewModeSelect.css",
      "assets/useOverlayRegion.js",
      "assets/eds.css",
      "assets/fadingTrail.module.js",
      "assets/applyEdit.js",
      "assets/useGamepad.js",
      "assets/notificationStore.js",
      "assets/ipc.js",
      "assets/bindings.js",
      "assets/unwrapResult.js",
      "assets/SettingsModal.js",
      "assets/main.js",
      "assets/modulepreload-polyfill.js",
      "assets/useBuildBranch.js",
      "assets/ErrorState.js",
      "assets/ErrorState.css",
      "assets/useLaunchArgsPreview.js",
      "assets/productStateStore.js",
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
      "assets/SettingsModal.css",
      "assets/fadingTrail.css",
      "assets/ControllerInputView.css",
    ]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import { I as t } from "./eds.js";
import { b as n, c as r, f as i, l as a } from "./SettingsModal.js";
import { a as o, c as s, s as c } from "./useGamepad.js";
import { f as l } from "./applyEdit.js";
import { C as u, S as d, n as f, o as p } from "./global.js";
import { B as m } from "./EdsViewModeSelect.js";
var h = e(u(), 1),
  g = d(),
  _ = (0, h.lazy)(() =>
    p(
      () => import(`./ControllerInputView.js`).then((e) => e.n),
      __vite__mapDeps([
        0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
        25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65,
      ]),
    ),
  );
function v({ device: e }) {
  let { t: u } = m(`controllerPane`),
    d = f.controllerSettings.testView;
  i();
  let { forget: p } = c(),
    v = o({ match: { vendorId: e.vendorId, productId: e.productId, kind: e.kind } }),
    y = e.setup?.labelStyle ?? l(e.kind),
    b = a(e, u);
  return (0, g.jsx)(`div`, {
    className: r.fill,
    "data-testid": d.root,
    children: v
      ? (0, g.jsx)(h.Suspense, {
          fallback: (0, g.jsx)(n, {}),
          children: (0, g.jsx)(_, {
            pad: v,
            name: b,
            playStation: y === `playstation`,
            vendorId: e.vendorId,
            onForgetLayout: () => {
              let e = s(v.id);
              e && p.mutate(e);
            },
          }),
        })
      : (0, g.jsx)(t, {
          status: `info`,
          title: u(`testView.pressAnyButton`, { name: b }),
          "data-testid": d.pressAnyButton,
          children: null,
        }),
  });
}
export { v as default };
//# sourceMappingURL=settingsPaneControllerTest.js.map
