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
      "assets/dist-js-DI1cNxG7.js",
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
  Ci as a,
  Ei as o,
  Er as s,
  Mi as c,
  Ni as l,
  Oi as u,
  Si as d,
  bi as f,
  cr as p,
  gr as m,
  ki as h,
  lr as g,
  mr as _,
  pr as v,
  vi as y,
  wi as b,
  xi as x,
} from "./main.js";
import { n as S } from "./useNonCabinedAccess.js";
import { r as C } from "./uiStore.js";
import { C as w, S as T, n as E, o as D } from "./global.js";
import { B as O } from "./EdsViewModeSelect.js";
import { n as ee, r as k } from "./SettingsModal.js";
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
  return h(e) ? U[e] : u(e) ? W[e] : e === `game` ? P : null;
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
  q = [...a, ...d, ...x, f],
  J = T(),
  Y = (0, V.lazy)(() =>
    D(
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
  let { t } = O([`settings`]),
    r = c((e) => e.preset),
    i = c((e) => e.applyPreset),
    a = r === e,
    { allowed: o } = v();
  return (0, J.jsxs)(`button`, {
    type: `button`,
    className: a ? `${H.presetCard} ${H.presetCardSelected}` : H.presetCard,
    "aria-pressed": a,
    onClick: () => i(e),
    "data-testid": E.settingsPage.navPresetCard(e),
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
        children: m(l[e], o)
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
  let { t: e } = O([`settings`]),
    t = c((e) => e.preset),
    r = c((e) => e.selectCustom),
    i = c((e) => e.items),
    { allowed: a } = v(),
    o = i.filter((e) => G(e.id) !== null && _(e.id, a)),
    s = o.slice(0, Z),
    l = o.length - s.length,
    u = t === `custom`;
  return (0, J.jsxs)(`button`, {
    type: `button`,
    className: u ? `${H.presetCard} ${H.presetCardSelected}` : H.presetCard,
    "aria-pressed": u,
    onClick: r,
    "data-testid": E.settingsPage.navPresetCard(`custom`),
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
          s.map((e) => {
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
  let { t: e } = O([`settings`]),
    t = c((e) => e.preset),
    i = c((e) => e.resetToDefault),
    a = c(b),
    u = c(o),
    [d, f] = (0, V.useState)(!1),
    m = S(),
    h = m === `allowed`,
    g = (0, V.useMemo)(() => (h ? X : X.filter((e) => s(l[e]))), [h]);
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
            disabled: u,
            onClick: a ? () => f(!0) : i,
            "data-testid": E.settingsPage.navResetToDefault,
            children: e(`settings:navigation.resetToDefault`),
          }),
        ],
      }),
      m !== `unknown` &&
        (0, J.jsxs)(`div`, {
          className: H.presetGrid,
          children: [g.map((e) => (0, J.jsx)(te, { name: e }, e)), (0, J.jsx)(ne, {})],
        }),
      t === `custom` && (0, J.jsx)(V.Suspense, { fallback: null, children: (0, J.jsx)(Y, {}) }),
      (0, J.jsx)(p, {
        isOpen: d,
        onCancel: () => f(!1),
        onConfirm: () => {
          f(!1), i();
        },
      }),
    ],
  });
}
function $() {
  let { t: e } = O([`settings`]),
    { markSeen: t } = g();
  (0, V.useEffect)(t, [t]);
  let n = c((e) => e.hideLabels),
    r = c((e) => e.setHideLabels),
    a = y(),
    o = C((e) => e.clipsShown),
    s = C((e) => e.setClipsShown);
  return (0, J.jsxs)(ee, {
    heading: e(`settings:sections.navigation`),
    "data-testid": E.settingsPage.navigationSection,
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
            "data-testid": E.settingsPage.hideNavLabelsToggle,
          }),
      }),
      a &&
        (0, J.jsx)(k, {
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
