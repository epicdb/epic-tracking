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
      "assets/curtainTiming.js",
      "assets/toolGateStore.js",
      "assets/useOpenInstallLocation.js",
      "assets/useFeatureFlag.js",
      "assets/uiStore.js",
      "assets/useGameLaunch.js",
      "assets/useLibrary.js",
      "assets/linux-unavailable-apps.js",
      "assets/useByteFormatters.js",
      "assets/nativeDialog.js",
      "assets/engineInstallRoot.js",
      "assets/useEnginePlugins.js",
      "assets/useOpenInstallLocation.css",
      "assets/dist-js-DPbj9lVv.js",
      "assets/components.js",
      "assets/hooks.js",
      "assets/ContentCurtain.js",
      "assets/ContentCurtain.css",
      "assets/useNonCabinedAccess.js",
      "assets/webview.js",
      "assets/window.js",
      "assets/image.js",
      "assets/Trans.js",
      "assets/contentGutter.js",
      "assets/main.css",
    ]),
) => i.map((i) => d[i]);
import { n as e, r as t } from "./rolldown-runtime.js";
import { L as n, N as r, h as i } from "./eds.js";
import {
  Oi as a,
  Si as o,
  Ti as s,
  _i as c,
  bi as l,
  dr as u,
  fr as d,
  gi as f,
  ki as p,
  mi as m,
  mr as h,
  or as g,
  sr as _,
  vi as v,
  wi as y,
  wr as b,
  yi as x,
} from "./main.js";
import { n as S } from "./useNonCabinedAccess.js";
import { r as C } from "./uiStore.js";
import { S as w, a as ee, n as T, x as E } from "./global.js";
import { B as D } from "./EdsViewModeSelect.js";
import { n as O, r as k } from "./SettingsModal.js";
import {
  Bt as A,
  R as j,
  S as M,
  a as N,
  at as P,
  f as F,
  it as I,
  mt as L,
  o as R,
  ot as z,
  q as B,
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
    store: F,
    library: B,
    develop: z,
    engines: N,
    projects: A,
    fab: L,
    news: j,
    learn: I,
    settings: M,
  },
  W = { communities: R };
function G(e) {
  return s(e) ? U[e] : y(e) ? W[e] : e === `game` ? P : null;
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
  q = [...x, ...v, ...c, f],
  J = E(),
  Y = (0, V.lazy)(() =>
    ee(
      () => import(`./TopBarEditor.js`).then((e) => ({ default: e.TopBarEditor })),
      __vite__mapDeps([
        0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
        25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53,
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
    r = a((e) => e.preset),
    i = a((e) => e.applyPreset),
    o = r === e,
    { allowed: s } = u();
  return (0, J.jsxs)(`button`, {
    type: `button`,
    className: o ? `${H.presetCard} ${H.presetCardSelected}` : H.presetCard,
    "aria-pressed": o,
    onClick: () => i(e),
    "data-testid": T.settingsPage.navPresetCard(e),
    children: [
      (0, J.jsx)(n, {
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
        children: h(p[e], s)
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
    t = a((e) => e.preset),
    r = a((e) => e.selectCustom),
    i = a((e) => e.items),
    { allowed: o } = u(),
    s = i.filter((e) => G(e.id) !== null && d(e.id, o)),
    c = s.slice(0, Z),
    l = s.length - c.length,
    f = t === `custom`;
  return (0, J.jsxs)(`button`, {
    type: `button`,
    className: f ? `${H.presetCard} ${H.presetCardSelected}` : H.presetCard,
    "aria-pressed": f,
    onClick: r,
    "data-testid": T.settingsPage.navPresetCard(`custom`),
    children: [
      (0, J.jsx)(n, {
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
          c.map((e) => {
            let t = G(e.id);
            return t ? (0, J.jsx)(t, { width: 16, height: 16 }, e.key) : null;
          }),
          l > 0 &&
            (0, J.jsx)(`span`, {
              className: H.presetIconsOverflow,
              children: e(`settings:navigation.presets.customOverflow`, { count: l }),
            }),
        ],
      }),
    ],
  });
}
function re() {
  let { t: e } = D([`settings`]),
    t = a((e) => e.preset),
    i = a((e) => e.resetToDefault),
    s = a(l),
    c = a(o),
    [u, d] = (0, V.useState)(!1),
    f = S(),
    m = f === `allowed`,
    h = (0, V.useMemo)(() => (m ? X : X.filter((e) => b(p[e]))), [m]);
  return (0, J.jsxs)(`div`, {
    className: H.presetsBlock,
    children: [
      (0, J.jsxs)(`div`, {
        className: H.presetsHeader,
        children: [
          (0, J.jsxs)(`span`, {
            className: H.presetsLabelGroup,
            children: [
              (0, J.jsx)(n, {
                as: `span`,
                variant: `ui-md`,
                color: `primary`,
                children: e(`settings:navigation.setupTitle`),
              }),
              (0, J.jsx)(n, {
                as: `span`,
                variant: `ui-sm`,
                color: `secondary`,
                children: e(`settings:navigation.setupDescription`),
              }),
            ],
          }),
          (0, J.jsx)(r, {
            type: `button`,
            variant: `secondary`,
            size: `md`,
            className: H.resetButton,
            disabled: c,
            onClick: s ? () => d(!0) : i,
            "data-testid": T.settingsPage.navResetToDefault,
            children: e(`settings:navigation.resetToDefault`),
          }),
        ],
      }),
      f !== `unknown` &&
        (0, J.jsxs)(`div`, {
          className: H.presetGrid,
          children: [h.map((e) => (0, J.jsx)(te, { name: e }, e)), (0, J.jsx)(ne, {})],
        }),
      t === `custom` && (0, J.jsx)(V.Suspense, { fallback: null, children: (0, J.jsx)(Y, {}) }),
      (0, J.jsx)(g, {
        isOpen: u,
        onCancel: () => d(!1),
        onConfirm: () => {
          d(!1), i();
        },
      }),
    ],
  });
}
function $() {
  let { t: e } = D([`settings`]),
    { markSeen: t } = _();
  (0, V.useEffect)(t, [t]);
  let n = a((e) => e.hideLabels),
    r = a((e) => e.setHideLabels),
    o = m(),
    s = C((e) => e.clipsShown),
    c = C((e) => e.setClipsShown);
  return (0, J.jsxs)(O, {
    heading: e(`settings:sections.navigation`),
    "data-testid": T.settingsPage.navigationSection,
    children: [
      (0, J.jsx)(k, {
        id: `hide-nav-labels`,
        label: e(`settings:navigation.hideLabels`),
        description: e(`settings:navigation.hideLabelsDescription`),
        children: ({ labelId: e }) =>
          (0, J.jsx)(i, {
            size: `lg`,
            checked: n,
            onChange: r,
            "aria-labelledby": e,
            "data-testid": T.settingsPage.hideNavLabelsToggle,
          }),
      }),
      o &&
        (0, J.jsx)(k, {
          id: `show-clips`,
          label: e(`settings:navigation.showClips`),
          description: e(`settings:navigation.showClipsDescription`),
          children: ({ labelId: e }) =>
            (0, J.jsx)(i, {
              size: `lg`,
              checked: s,
              onChange: c,
              "aria-labelledby": e,
              "data-testid": T.settingsPage.showClipsToggle,
            }),
        }),
      (0, J.jsx)(re, {}),
    ],
  });
}
var ie = e({ default: () => $ });
export { H as a, $ as default, G as i, q as n, K as r, ie as t };
//# sourceMappingURL=settingsPaneNavigation.js.map
