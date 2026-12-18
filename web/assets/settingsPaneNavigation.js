const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/TopBarEditor.js",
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
    ]),
) => i.map((i) => d[i]);
import { n as e, r as t } from "./rolldown-runtime.js";
import { P as n, R as r, h as i } from "./eds.js";
import {
  Dr as a,
  Er as o,
  Fi as s,
  Gi as c,
  Hi as l,
  Hr as u,
  Ii as d,
  Ki as f,
  Li as p,
  Ni as m,
  Pi as h,
  Vi as g,
  br as _,
  ji as v,
  kr as y,
  yr as b,
  zi as x,
} from "./main.js";
import { n as S } from "./useNonCabinedAccess.js";
import { r as C } from "./uiStore.js";
import { C as w, S as T, n as E, o as ee } from "./global.js";
import { B as D } from "./EdsViewModeSelect.js";
import { a as O, i as k } from "./SettingsModal.js";
import {
  C as A,
  J as j,
  Vt as M,
  at as N,
  ht as P,
  o as F,
  ot as I,
  p as L,
  s as R,
  st as z,
  z as B,
} from "./icons.js";
var V = t(w(), 1),
  H = {
    presetsBlock: `HRHHtWA9`,
    presetsLabelGroup: `l9BcaSBu`,
    presetsHeader: `_68v--IKb`,
    resetButton: `zCJfOZzE`,
    presetGrid: `_7eu-Q8nu`,
    presetCard: `fFabM4Sq`,
    presetCardSelected: `JVVXfX6Q`,
    presetIcons: `WEnaB2eo`,
    presetIconsOverflow: `TpjGJYX6`,
    presetName: `ie0gkDa-`,
    presetDescription: `g1YcUNAg`,
    editor: `_4tusLipR`,
    editorSection: `NZ19H87m`,
    editorSectionHeader: `YendP9Qb`,
    editorBar: `V5qjpVSF`,
    editorBarActive: `eZiLEbOU`,
    editorItem: `pnFcviLT`,
    editorItemLayout: `rDOJIpe4`,
    layoutGlyphRule: `OFEpeSaL`,
    editorItemDragging: `yVValM0p`,
    editorItemDropBefore: `_3xs1Tzg4`,
    editorItemDropAfter: `-ZojQvxg`,
    removeButton: `PwI1JW2R`,
    pool: `-dmeRjXm`,
    poolItemUsed: `dihyuCrI`,
    limitNotice: `s1KJOcZf`,
    editorGameArt: `nb5STEPZ`,
    gamePicker: `HT45vHrl`,
    gameList: `LVqk7dkP`,
    gameRow: `UYOfxgwc`,
    gameRowPinned: `bwSI-7Us`,
    gameRowArt: `ipu8k-AT`,
    gameRowTitle: `VKzewdmw`,
    gameListEmpty: `M-Lgr6M7`,
  },
  U = {
    store: L,
    library: j,
    develop: z,
    engines: F,
    projects: M,
    fab: P,
    news: B,
    learn: N,
    settings: A,
  },
  W = { communities: R };
function G(e) {
  return l(e) ? U[e] : g(e) ? W[e] : e === `game` ? I : null;
}
var K = {
    store: `app:navigation.store`,
    library: `app:navigation.library`,
    develop: `app:navigation.develop`,
    engines: `app:navigation.engines`,
    projects: `app:navigation.projects`,
    fab: `app:navigation.fab`,
    news: `app:navigation.developerNews`,
    learn: `app:navigation.learn`,
    settings: `app:navigation.settings`,
    communities: `app:navigation.communities`,
    game: `settings:navigation.items.game`,
    divider: `settings:navigation.items.divider`,
  },
  q = [...d, ...s, ...h, m],
  J = T(),
  Y = (0, V.lazy)(() =>
    ee(
      () => import(`./TopBarEditor.js`).then((e) => ({ default: e.TopBarEditor })),
      __vite__mapDeps([
        0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
        25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58,
      ]),
    ),
  ),
  X = [`both`, `player`, `developer`],
  Z = 4,
  Q = {
    player: {
      title: `settings:navigation.presets.player`,
      description: `settings:navigation.presets.playerDescription`,
    },
    developer: {
      title: `settings:navigation.presets.developer`,
      description: `settings:navigation.presets.developerDescription`,
    },
    both: {
      title: `settings:navigation.presets.both`,
      description: `settings:navigation.presets.bothDescription`,
    },
  };
function te({ name: e }) {
  let { t } = D([`settings`]),
    n = c((e) => e.preset),
    i = c((e) => e.applyPreset),
    a = n === e,
    { allowed: s } = o();
  return (0, J.jsxs)(`button`, {
    type: `button`,
    className: a ? `${H.presetCard} ${H.presetCardSelected}` : H.presetCard,
    "aria-pressed": a,
    onClick: () => i(e),
    "data-testid": E.settingsPage.navPresetCard(e),
    children: [
      (0, J.jsx)(r, {
        as: `span`,
        variant: `ui-md`,
        color: `primary`,
        className: H.presetName,
        children: t(Q[e].title),
      }),
      (0, J.jsx)(`span`, { className: H.presetDescription, children: t(Q[e].description) }),
      (0, J.jsx)(`span`, {
        className: H.presetIcons,
        "aria-hidden": `true`,
        children: y(f[e], s)
          .filter((e) => G(e) !== null)
          .map((e) => {
            let t = G(e);
            return t ? (0, J.jsx)(t, { width: 16, height: 16 }, e) : null;
          }),
      }),
    ],
  });
}
function ne() {
  let { t: e } = D([`settings`]),
    t = c((e) => e.preset),
    n = c((e) => e.selectCustom),
    i = c((e) => e.items),
    { allowed: s } = o(),
    l = i.filter((e) => G(e.id) !== null && a(e.id, s)),
    u = l.slice(0, Z),
    d = l.length - u.length,
    f = t === `custom`;
  return (0, J.jsxs)(`button`, {
    type: `button`,
    className: f ? `${H.presetCard} ${H.presetCardSelected}` : H.presetCard,
    "aria-pressed": f,
    onClick: n,
    "data-testid": E.settingsPage.navPresetCard(`custom`),
    children: [
      (0, J.jsx)(r, {
        as: `span`,
        variant: `ui-md`,
        color: `primary`,
        className: H.presetName,
        children: e(`settings:navigation.presets.custom`),
      }),
      (0, J.jsx)(`span`, {
        className: H.presetDescription,
        children: e(`settings:navigation.presets.customDescription`),
      }),
      (0, J.jsxs)(`span`, {
        className: H.presetIcons,
        "aria-hidden": `true`,
        children: [
          u.map((e) => {
            let t = G(e.id);
            return t ? (0, J.jsx)(t, { width: 16, height: 16 }, e.key) : null;
          }),
          d > 0 &&
            (0, J.jsx)(`span`, {
              className: H.presetIconsOverflow,
              children: e(`settings:navigation.presets.customOverflow`, { count: d }),
            }),
        ],
      }),
    ],
  });
}
function re() {
  let { t: e } = D([`settings`]),
    t = c((e) => e.preset),
    i = c((e) => e.resetToDefault),
    a = c(p),
    o = c(x),
    [s, l] = (0, V.useState)(!1),
    d = S(),
    m = d === `allowed`,
    h = (0, V.useMemo)(() => (m ? X : X.filter((e) => u(f[e]))), [m]);
  return (0, J.jsxs)(`div`, {
    className: H.presetsBlock,
    children: [
      (0, J.jsxs)(`div`, {
        className: H.presetsHeader,
        children: [
          (0, J.jsxs)(`span`, {
            className: H.presetsLabelGroup,
            children: [
              (0, J.jsx)(r, {
                as: `span`,
                variant: `ui-md`,
                color: `primary`,
                children: e(`settings:navigation.setupTitle`),
              }),
              (0, J.jsx)(r, {
                as: `span`,
                variant: `ui-sm`,
                color: `secondary`,
                children: e(`settings:navigation.setupDescription`),
              }),
            ],
          }),
          (0, J.jsx)(n, {
            type: `button`,
            variant: `secondary`,
            size: `md`,
            className: H.resetButton,
            disabled: o,
            onClick: a ? () => l(!0) : i,
            "data-testid": E.settingsPage.navResetToDefault,
            children: e(`settings:navigation.resetToDefault`),
          }),
        ],
      }),
      d !== `unknown` &&
        (0, J.jsxs)(`div`, {
          className: H.presetGrid,
          children: [h.map((e) => (0, J.jsx)(te, { name: e }, e)), (0, J.jsx)(ne, {})],
        }),
      t === `custom` && (0, J.jsx)(V.Suspense, { fallback: null, children: (0, J.jsx)(Y, {}) }),
      (0, J.jsx)(b, {
        isOpen: s,
        onCancel: () => l(!1),
        onConfirm: () => {
          l(!1), i();
        },
      }),
    ],
  });
}
function $() {
  let { t: e } = D([`settings`]),
    { markSeen: t } = _();
  (0, V.useEffect)(t, [t]);
  let n = c((e) => e.hideLabels),
    r = c((e) => e.setHideLabels),
    a = v(),
    o = C((e) => e.clipsShown),
    s = C((e) => e.setClipsShown);
  return (0, J.jsxs)(k, {
    heading: e(`settings:sections.navigation`),
    "data-testid": E.settingsPage.navigationSection,
    children: [
      (0, J.jsx)(O, {
        id: `hide-nav-labels`,
        label: e(`settings:navigation.hideLabels`),
        description: e(`settings:navigation.hideLabelsDescription`),
        children: ({ labelId: e }) =>
          (0, J.jsx)(i, {
            size: `lg`,
            checked: n,
            onChange: r,
            "aria-labelledby": e,
            "data-testid": E.settingsPage.hideNavLabelsToggle,
          }),
      }),
      a &&
        (0, J.jsx)(O, {
          id: `show-clips`,
          label: e(`settings:navigation.showClips`),
          description: e(`settings:navigation.showClipsDescription`),
          children: ({ labelId: e }) =>
            (0, J.jsx)(i, {
              size: `lg`,
              checked: o,
              onChange: s,
              "aria-labelledby": e,
              "data-testid": E.settingsPage.showClipsToggle,
            }),
        }),
      (0, J.jsx)(re, {}),
    ],
  });
}
var ie = e({ default: () => $ });
export { H as a, $ as default, G as i, q as n, K as r, ie as t };
//# sourceMappingURL=settingsPaneNavigation.js.map
