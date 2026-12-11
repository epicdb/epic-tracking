const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/dist-js-DPbj9lVv.js",
      "assets/rolldown-runtime.js",
      "assets/global.js",
      "assets/global.css",
      "assets/settingsPaneNavigation.js",
      "assets/eds.js",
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
      "assets/settingsPaneNavigation.css",
      "assets/settingsPaneNotifications.js",
      "assets/settingsPaneLibrary.js",
      "assets/useInstallScanEntryPoint.js",
      "assets/settingsPaneLibrary.css",
      "assets/settingsPaneDownloads.js",
      "assets/useChangeInstallDir.js",
      "assets/settingsPaneDownloads.css",
      "assets/settingsPaneSystem.js",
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
  $ as t,
  Dr as n,
  Fr as r,
  Mi as i,
  Pi as a,
  Sr as o,
  ai as s,
  di as c,
  oi as l,
  rr as u,
} from "./main.js";
import { A as d, L as f, _ as p, b as m, c as h, g, h as _ } from "./eds.js";
import {
  J as v,
  K as y,
  Kt as b,
  Lt as x,
  Pt as S,
  Q as ee,
  S as te,
  Vt as ne,
  i as re,
  zt as ie,
} from "./icons.js";
import { S as C, a as w, c as T, n as E, o as D, x as O } from "./global.js";
import {
  B as k,
  F as A,
  Ft as j,
  I as M,
  P as N,
  Pt as P,
  U as F,
  Z as ae,
  d as oe,
  ut as se,
} from "./notificationStore.js";
import { B as I, D as ce, L as le, O as ue, k as L, r as R } from "./EdsViewModeSelect.js";
import { n as de } from "./ipc.js";
import { J as z, Y as fe } from "./useLaunchArgsPreview.js";
import { n as pe } from "./useNonCabinedAccess.js";
var B = e(C(), 1);
function V(e) {
  let { data: t } = fe(),
    n = se(),
    r = (0, B.useCallback)(
      async (t) => {
        let r = n.getQueryData(z);
        if (!r) return !1;
        let i = { ...r, [e]: t };
        n.setQueryData(z, i);
        try {
          return await de(`patch_settings`, { patch: { [e]: t } }), !0;
        } catch (t) {
          return (
            T(
              M(t) ? `warn` : `error`,
              `Settings.SaveFailed`,
              `failed to persist a global setting`,
              { ...j(t), setting_key: String(e), context: { error: P(t) } },
            ),
            n.setQueryData(z, r),
            oe.getState().addToast(D.t(`settings:errors.saveFailed`), `error`, void 0, { ...A(t) }),
            !1
          );
        }
      },
      [e, n],
    );
  return { value: t?.[e], setValue: r, isPending: t === void 0 };
}
function me() {
  let [e, t] = (0, B.useState)(!1);
  return (
    (0, B.useEffect)(() => {
      let e = !1;
      return (
        (async () => {
          try {
            let { platform: n } = await w(
                async () => {
                  let { platform: e } = await import(`./dist-js-DPbj9lVv.js`).then((e) => e.t);
                  return { platform: e };
                },
                __vite__mapDeps([0, 1, 2, 3]),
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
function he() {
  let { active: e } = c();
  return e ? L : ue;
}
var H = { trigger: `_3ADN9lqc`, wide: `Pq9yuueh`, label: `dSDpdO-9`, chevron: `pzVwQvUs` },
  U = O();
function W({ label: e, wide: t }) {
  return (0, U.jsxs)(`div`, {
    className: t ? `${H.trigger} ${H.wide}` : H.trigger,
    "data-component": `SettingsDropdownTrigger`,
    children: [
      (0, U.jsx)(f, { as: `span`, variant: `ui-md`, className: H.label, children: e }),
      (0, U.jsx)(x, { width: 12, height: 12, className: H.chevron }),
    ],
  });
}
var G = {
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
};
function K({
  label: e,
  description: t,
  descriptionNode: n,
  info: r,
  labelIcon: i,
  children: a,
  as: o = `div`,
  layout: s = `inline`,
  interactive: c = !1,
  className: l,
  "data-testid": u,
  ...d
}) {
  let { t: p } = I(`settings`),
    m = (0, B.useId)(),
    g = `${m}-label`,
    _ = n ?? t,
    v = _ ? `${m}-description` : void 0,
    y = typeof a == `function` ? a({ labelId: g, descriptionId: v }) : a;
  return (0, U.jsxs)(o, {
    className: [
      G.row,
      s === `stacked` ? G.rowStacked : ``,
      o === `button` ? G.rowButton : ``,
      c ? G.interactive : ``,
      l ?? ``,
    ]
      .filter(Boolean)
      .join(` `),
    "data-component": `SettingsRow`,
    "data-has-description": _ ? `true` : void 0,
    "data-testid": u,
    ...d,
    children: [
      (0, U.jsxs)(`span`, {
        className: G.text,
        children: [
          r || i
            ? (0, U.jsxs)(`span`, {
                className: G.labelLine,
                children: [
                  (0, U.jsx)(f, {
                    as: `span`,
                    variant: `ui-md`,
                    color: `primary`,
                    id: g,
                    children: e,
                  }),
                  i &&
                    (0, U.jsx)(`span`, {
                      className: G.labelIcon,
                      "aria-hidden": `true`,
                      children: i,
                    }),
                  r &&
                    (0, U.jsx)(h, {
                      content: r,
                      children: (0, U.jsx)(`button`, {
                        type: `button`,
                        className: G.infoIcon,
                        "aria-label": p(`info.moreInfo`),
                        children: (0, U.jsx)(ee, { width: 20, height: 20 }),
                      }),
                    }),
                ],
              })
            : (0, U.jsx)(f, { as: `span`, variant: `ui-md`, color: `primary`, id: g, children: e }),
          n
            ? (0, U.jsx)(`span`, { id: v, children: n })
            : t &&
              (0, U.jsx)(f, {
                as: `span`,
                variant: `ui-sm`,
                color: `secondary`,
                id: v,
                children: t,
              }),
        ],
      }),
      y !== void 0 &&
        y !== !1 &&
        (0, U.jsx)(`span`, { className: G.control, "data-slot": `control`, children: y }),
    ],
  });
}
var q = { section: `-W9ttXqr`, heading: `X0ipFPeB`, item: `_3QFsNsoB`, divider: `Y1CnOcLd` };
function ge({
  heading: e,
  headingStyle: t = `eyebrow`,
  children: n,
  className: r,
  "data-testid": i,
}) {
  let a = B.Children.toArray(n).filter(Boolean);
  return (0, U.jsxs)(`div`, {
    className: [q.section, r ?? ``].filter(Boolean).join(` `),
    "data-component": `SettingsSection`,
    "data-testid": i,
    children: [
      e &&
        (0, U.jsx)(f, {
          as: `h3`,
          variant: t === `heading` ? `heading-sm` : `eyebrow-sm`,
          color: t === `heading` ? `primary` : `secondary`,
          className: q.heading,
          children: e,
        }),
      a.map((e, t) =>
        (0, U.jsxs)(
          `div`,
          { className: q.item, children: [t > 0 && (0, U.jsx)(d, { className: q.divider }), e] },
          `row-${t}`,
        ),
      ),
    ],
  });
}
function _e() {
  let e = F(),
    t = ae();
  return (
    (0, B.useEffect)(() => {
      k();
    }, []),
    t !== !1 || (e !== `Windows` && e !== `Linux`)
  );
}
var ve = `default`,
  ye = [ve, `store`, `library`, `develop`, `fab`],
  be = ye.filter((e) => e === "default" || o(e)),
  xe = `store`;
function Se(e) {
  return e === "default" ? null : l(e);
}
function Ce(e) {
  return s(e) ?? `default`;
}
function we() {
  let { t: e } = I([`settings`, `app`]);
  return (0, B.useCallback)(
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
function Te() {
  let { t: e, i18n: t } = I(`settings`),
    n = me(),
    r = we(),
    i = he(),
    [a, o] = (0, B.useState)(() => L.find((e) => e === t.language) ?? `en`),
    s = (0, B.useCallback)(
      (e) => {
        let t = i.find((t) => t === e);
        t && (o(t), le(t));
      },
      [i],
    ),
    c = V(`defaultMainTab`),
    l = pe(),
    d = l === `allowed` ? ye : be,
    f = V(`startOnBoot`),
    p = V(`minimizeToTray`),
    m = _e(),
    h = u(null),
    g = V(`verboseLogs`),
    v = (0, B.useCallback)(
      async (e) => {
        if (await p.setValue(e))
          try {
            await de(`set_minimize_to_tray`, { enabled: e });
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
    y = Ce(c.value),
    b = d.includes(y) ? y : ve;
  return (0, U.jsxs)(ge, {
    heading: e(`nav.general`),
    "data-testid": `settings-general-section`,
    children: [
      (0, U.jsx)(K, {
        id: `language`,
        label: e(`language.title`),
        "data-testid": E.settingsPage.languageDropdown,
        children: ({ labelId: e }) =>
          (0, U.jsx)(R, {
            trigger: (0, U.jsx)(W, { label: ce[a] }),
            matchTriggerWidth: !0,
            items: i.map((e) => ({ value: e, label: ce[e] })),
            onSelect: s,
            "aria-labelledby": e,
          }),
      }),
      (0, U.jsx)(K, {
        id: `startup-tab`,
        label: e(`general.startUpLocation`),
        description: e(`general.startUpLocationDescription`),
        "data-testid": E.settingsPage.startUpLocationDropdown,
        children: ({ labelId: e, descriptionId: t }) =>
          l === `unknown`
            ? null
            : (0, U.jsx)(R, {
                trigger: (0, U.jsx)(W, { label: r(b) }),
                matchTriggerWidth: !0,
                items: d.map((e) => ({ value: e, label: r(e), dividerBefore: e === xe })),
                onSelect: (e) => {
                  let t = d.find((t) => t === e);
                  t && c.setValue(Se(t));
                },
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
      }),
      (0, U.jsx)(K, {
        id: `run-on-startup`,
        label: e(`general.launchOnStartup`),
        description: e(`general.launchOnStartupDescription`),
        "data-testid": E.settingsPage.launchOnStartupToggle,
        children: ({ labelId: e, descriptionId: t }) =>
          (0, U.jsx)(_, {
            size: `lg`,
            checked: f.value ?? !1,
            onChange: (e) => void f.setValue(e),
            disabled: f.isPending,
            "aria-labelledby": e,
            "aria-describedby": t,
          }),
      }),
      m
        ? (0, U.jsx)(K, {
            id: `keep-running`,
            label: e(`general.minimizeToTray`),
            description: e(
              n ? `general.minimizeToTrayDescriptionMac` : `general.minimizeToTrayDescription`,
            ),
            "data-testid": E.settingsPage.minimizeToTrayToggle,
            children: ({ labelId: e, descriptionId: t }) =>
              (0, U.jsx)(_, {
                size: `lg`,
                checked: p.value ?? !1,
                onChange: (e) => void v(e),
                disabled: p.isPending,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          })
        : null,
      h.available
        ? (0, U.jsx)(K, {
            id: `cloud-saves`,
            label: e(`general.cloudSaves`),
            description: e(`general.cloudSavesDescription`),
            "data-testid": E.settingsPage.cloudSavesToggle,
            children: ({ labelId: e, descriptionId: t }) =>
              (0, U.jsx)(_, {
                size: `lg`,
                checked: h.globalEnabled,
                onChange: h.setGlobal,
                disabled: h.isPending,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          })
        : null,
      (0, U.jsx)(K, {
        id: `verbose-logs`,
        label: e(`general.verboseLogs`),
        description: e(`general.verboseLogsDescription`),
        "data-testid": E.settingsPage.verboseLogsToggle,
        children: ({ labelId: e, descriptionId: t }) =>
          (0, U.jsx)(_, {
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
var Ee = n(() =>
    w(
      () => import(`./settingsPaneNavigation.js`).then((e) => e.t),
      __vite__mapDeps([
        4, 1, 5, 2, 3, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 54,
      ]),
    ),
  ),
  De = n(() =>
    w(
      () => import(`./settingsPaneNotifications.js`),
      __vite__mapDeps([55, 1, 5, 2, 3, 6, 7, 8, 9, 10, 13, 14]),
    ),
  ),
  J = n(() =>
    w(
      () => import(`./settingsPaneLibrary.js`),
      __vite__mapDeps([
        56, 1, 5, 2, 3, 6, 7, 8, 9, 10, 13, 14, 18, 19, 20, 21, 11, 12, 15, 16, 17, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 57, 58,
      ]),
    ),
  ),
  Oe = n(() =>
    w(
      () => import(`./settingsPaneDownloads.js`),
      __vite__mapDeps([
        59, 1, 5, 2, 3, 6, 7, 8, 9, 10, 38, 13, 14, 25, 18, 19, 20, 21, 40, 60, 39, 11, 12, 15, 16,
        17, 22, 23, 24, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 41, 42, 0, 43, 44, 45, 46,
        47, 48, 49, 50, 51, 52, 53, 61,
      ]),
    ),
  ),
  ke = n(() =>
    w(
      () => import(`./settingsPaneSystem.js`),
      __vite__mapDeps([
        62, 1, 5, 2, 3, 6, 7, 8, 9, 10, 13, 14, 11, 12, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53,
      ]),
    ),
  ),
  Ae = n(() =>
    w(
      () => import(`./settingsPaneAbout.js`),
      __vite__mapDeps([
        63, 1, 11, 12, 5, 2, 3, 6, 7, 8, 9, 10, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 64,
      ]),
    ),
  ),
  je = n(() =>
    w(
      () => import(`./settingsPaneEgStaff.js`),
      __vite__mapDeps([
        65, 1, 5, 2, 3, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 66, 67,
      ]),
    ),
  ),
  Me = n(() =>
    w(
      () => import(`./settingsPaneLdFlags.js`),
      __vite__mapDeps([68, 1, 5, 2, 3, 6, 7, 8, 9, 10, 13, 14, 37, 20, 21, 69]),
    ),
  ),
  Ne = n(() =>
    w(
      () => import(`./settingsPaneAdvancedPerformance.js`),
      __vite__mapDeps([
        70, 1, 18, 2, 3, 7, 6, 8, 13, 14, 19, 20, 21, 5, 9, 10, 11, 12, 15, 16, 17, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 71,
      ]),
    ),
  ),
  Pe = n(() =>
    w(
      () => import(`./settingsPaneV1Migration.js`),
      __vite__mapDeps([
        72, 1, 11, 12, 5, 2, 3, 6, 7, 8, 9, 10, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 57, 73,
      ]),
    ),
  ),
  Fe = n(() =>
    w(
      () => import(`./settingsPaneReleaseNotes.js`),
      __vite__mapDeps([
        74, 11, 1, 12, 5, 2, 3, 6, 7, 8, 9, 10, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53,
      ]),
    ),
  ),
  Ie = n(() =>
    w(
      () => import(`./settingsPaneFeedbackHistory.js`),
      __vite__mapDeps([
        75, 1, 11, 12, 5, 2, 3, 6, 7, 8, 9, 10, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 76,
      ]),
    ),
  ),
  Le = [
    [`navigation`, Ee],
    [`notifications`, De],
    [`library`, J],
    [`downloads`, Oe],
    [`system`, ke],
    [`about`, Ae],
    [`egStaff`, je],
    [`ldFlags`, Me],
    [`advancedPerf`, Ne],
    [`v1Migration`, Pe],
    [`releaseNotes`, Fe],
    [`feedbackHistory`, Ie],
  ];
function Re() {
  for (let [e, t] of Le)
    t.preload().catch((t) => {
      T(`warn`, `Settings.PanePreloadFailed`, `settings pane preload failed: ${e}`, {
        ...j(t),
        context: { pane: e, error: t },
      });
    });
}
function ze() {
  return F() === `Linux`;
}
function Be() {
  return ze();
}
function Ve({ onNavigate: e }) {
  let { t } = I([`settings`, `whatsNew`, `feedback`, `importScan`, `externalLibrary`]),
    [n, i] = (0, B.useState)(``),
    [a, o] = (0, B.useState)(-1),
    [s, l] = (0, B.useState)(null),
    u = t,
    { eligible: d } = c(),
    f = Be(),
    p = _e(),
    m = N((e) => e.phase === `authenticated`),
    h = (0, B.useMemo)(() => {
      let e = new Set();
      return (
        d || e.add(`egStaff`),
        f || e.add(`system`),
        r(n, u).filter(
          (t) =>
            !e.has(t.pane) &&
            (p || t.id !== `keep-running`) &&
            (m || t.id !== `manual-applications`),
        )
      );
    }, [n, u, d, f, p, m]),
    g = n.trim().length > 0;
  (0, B.useEffect)(() => o(-1), [n]);
  let _ = (0, B.useRef)(null);
  (0, B.useEffect)(() => {
    if (!g) return;
    let e = (e) => {
      _.current?.contains(e.target) || i(``);
    };
    return (
      document.addEventListener(`pointerdown`, e),
      () => document.removeEventListener(`pointerdown`, e)
    );
  }, [g]);
  let v = (0, B.useCallback)(
    (t) => {
      e(t.pane), i(``), l(t.id);
    },
    [e],
  );
  return {
    containerRef: _,
    query: n,
    setQuery: i,
    results: h,
    isOpen: g,
    activeIndex: a,
    setActiveIndex: o,
    onKeyDown: (0, B.useCallback)(
      (e) => {
        if (g) {
          if (e.key === `ArrowDown` || e.key === `ArrowUp`) {
            if ((e.preventDefault(), h.length === 0)) return;
            let t = e.key === `ArrowDown` ? 1 : -1;
            o((e) => (e < 0 ? (t > 0 ? 0 : h.length - 1) : (e + t + h.length) % h.length));
          } else if (e.key === `Enter`) {
            let t = h[a] ?? (h.length === 1 ? h[0] : void 0);
            t && (e.preventDefault(), v(t));
          } else e.key === `Escape` && (e.preventDefault(), e.stopPropagation(), i(``));
        }
      },
      [g, h, a, v],
    ),
    jumpTo: v,
    pendingTarget: s,
    clearPendingTarget: (0, B.useCallback)(() => l(null), []),
  };
}
var Y = { layout: `gmxeNcSt`, rail: `TNRxUXz3`, panel: `ZWqi88Yf MElDGyMm` },
  X = {
    results: `_2zIM-Ebk`,
    result: `_8de--J8S`,
    active: `nuaLnncy`,
    label: `bd0DYgia`,
    pane: `lmvc4pZW`,
    empty: `SbOrqMRY`,
  };
function He({ results: e, activeIndex: t, onSelect: n, onHover: r }) {
  let { t: i } = I(`settings`);
  return e.length === 0
    ? (0, U.jsx)(`div`, {
        className: X.results,
        "data-testid": E.settingsPage.searchResults,
        children: (0, U.jsx)(`p`, {
          className: X.empty,
          role: `status`,
          "data-testid": E.settingsPage.searchNoResults,
          children: (0, U.jsx)(f, {
            as: `span`,
            variant: `ui-md`,
            color: `secondary`,
            children: i(`search.noResults`),
          }),
        }),
      })
    : (0, U.jsx)(`div`, {
        className: X.results,
        role: `listbox`,
        id: `settings-search-results`,
        "aria-label": i(`search.label`),
        "data-testid": E.settingsPage.searchResults,
        children: e.map((e, i) =>
          (0, U.jsxs)(
            `div`,
            {
              id: `settings-search-result-${i}`,
              role: `option`,
              "data-setting-id": e.id,
              "aria-selected": i === t,
              className: [X.result, i === t ? X.active : ``].filter(Boolean).join(` `),
              onMouseDown: (t) => {
                t.preventDefault(), n(e);
              },
              onMouseEnter: () => r(i),
              children: [
                (0, U.jsx)(f, {
                  as: `span`,
                  variant: `ui-md`,
                  color: `primary`,
                  className: X.label,
                  children: e.label,
                }),
                (0, U.jsx)(f, {
                  as: `span`,
                  variant: `ui-sm`,
                  color: `secondary`,
                  className: X.pane,
                  children: e.paneLabel,
                }),
              ],
            },
            `${e.pane}-${e.id}`,
          ),
        ),
      });
}
var Z = { nav: `pYXSo04i`, item: `yG2uH9Jq`, icon: `b15WQsLm`, label: `oq0PfwR5` };
function Ue({ items: e, active: t, onSelect: n, className: r }) {
  let i = (0, B.useRef)(null),
    a = (t, r) => {
      let a = t.key === `ArrowDown` ? 1 : t.key === `ArrowUp` ? -1 : 0;
      if (a === 0) return;
      t.preventDefault();
      let o = (r + a + e.length) % e.length,
        s = e[o];
      s && (i.current?.querySelectorAll(`[role="tab"]`)[o]?.focus(), n(s.id));
    };
  return (0, U.jsx)(`div`, {
    ref: i,
    className: [Z.nav, r ?? ``].filter(Boolean).join(` `),
    role: `tablist`,
    "aria-orientation": `vertical`,
    children: e.map(({ id: e, label: r, Icon: i }, o) => {
      let s = e === t;
      return (0, U.jsxs)(
        g,
        {
          as: `button`,
          type: `button`,
          size: `sm`,
          selected: s,
          className: Z.item,
          role: `tab`,
          id: `settings-tab-${e}`,
          "aria-selected": s,
          "aria-controls": `settings-panel-${e}`,
          tabIndex: s ? 0 : -1,
          onClick: () => n(e),
          onKeyDown: (e) => a(e, o),
          children: [
            (0, U.jsx)(i, { className: Z.icon }),
            (0, U.jsx)(f, { as: `span`, variant: `ui-md`, className: Z.label, children: r }),
          ],
        },
        e,
      );
    }),
  });
}
var We = { sidebar: `VszBkpUZ`, searchArea: `Chat2ASC` };
function Ge({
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
  let { t: m } = I(`settings`);
  return (0, U.jsxs)(`div`, {
    className: [We.sidebar, f ?? ``].filter(Boolean).join(` `),
    children: [
      (0, U.jsxs)(`div`, {
        className: We.searchArea,
        ref: d,
        children: [
          (0, U.jsx)(p, {
            size: `md`,
            value: r,
            onChange: i,
            onKeyDown: c,
            placeholder: m(`search.placeholder`),
            "aria-label": m(`search.label`),
            role: `combobox`,
            "aria-expanded": o,
            "aria-controls": `settings-search-results`,
            "aria-activedescendant": s >= 0 ? `settings-search-result-${s}` : void 0,
            "aria-autocomplete": `list`,
            "data-testid": E.settingsPage.search,
          }),
          o && (0, U.jsx)(He, { results: a, activeIndex: s, onSelect: l, onHover: u }),
        ],
      }),
      (0, U.jsx)(Ue, { items: e, active: t, onSelect: n }),
    ],
  });
}
var Q = {
  subView: `lc3p9Inr`,
  header: `_6jio6Cp5`,
  back: `UVK54mkl`,
  chevron: `_6plGBvCC`,
  title: `w-dLLY7M`,
  content: `uFBeeV74`,
};
function $({ title: e, onBack: t, children: n }) {
  let { t: r } = I(`common`),
    i = (0, B.useRef)(null);
  return (
    (0, B.useEffect)(() => {
      i.current?.focus({ preventScroll: !0 });
    }, []),
    (0, U.jsxs)(`div`, {
      className: Q.subView,
      "data-component": `SettingsSubView`,
      children: [
        (0, U.jsx)(`div`, {
          className: Q.header,
          children: (0, U.jsxs)(`button`, {
            ref: i,
            type: `button`,
            className: Q.back,
            onClick: t,
            "data-testid": E.settingsPage.subviewBack,
            children: [
              (0, U.jsx)(S, { width: 12, height: 12, className: Q.chevron }),
              (0, U.jsx)(f, {
                as: `span`,
                variant: `ui-md`,
                color: `primary`,
                children: r(`actions.back`),
              }),
            ],
          }),
        }),
        (0, U.jsx)(f, {
          as: `h3`,
          variant: `eyebrow-sm`,
          color: `secondary`,
          className: Q.title,
          children: e,
        }),
        (0, U.jsx)(`div`, { className: Q.content, children: n }),
      ],
    })
  );
}
var Ke = 120,
  qe = {
    releaseNotes: `release-notes`,
    feedbackHistory: `feedback-history`,
    ldFlags: `launchdarkly-configs`,
    advancedPerformance: `advanced-performance`,
    v1Migration: `v1-migration`,
  },
  Je = `[data-slot="control"] button`;
function Ye({
  isOpen: e,
  onClose: n,
  initialPane: r = `general`,
  initialTarget: o = null,
  onPaneChange: s,
}) {
  let { t: l } = I([`settings`, `whatsNew`, `feedback`]),
    [u, d] = (0, B.useState)(r),
    f = (0, B.useCallback)(
      (e) => {
        d(e), s?.(e);
      },
      [s],
    ),
    p = (0, B.useRef)(null),
    [h, g] = (0, B.useState)(null),
    _ = F(),
    x = _ !== null && _ !== `Windows`;
  (0, B.useEffect)(() => {
    x && g((e) => (e === `advancedPerformance` ? null : e));
  }, [x]);
  let S = Ve({
      onNavigate: (e) => {
        g(null), f(e);
      },
    }),
    C = (0, B.useCallback)((e) => p.current?.querySelector(`#${CSS.escape(e)}`) ?? null, []),
    w = (0, B.useCallback)(
      (e) => {
        let t = C(e);
        t &&
          (t.scrollIntoView({ block: `center`, behavior: `smooth` }),
          t.classList.remove(G.flash),
          t.offsetWidth,
          t.classList.add(G.flash));
      },
      [C],
    ),
    E = (0, B.useCallback)(
      (e, t) => {
        let n = 0,
          r = 0,
          i = () => {
            (n += 1),
              C(e)
                ? t()
                : n >= Ke
                  ? (T(
                      `warn`,
                      `Settings.RowWaitTimedOut`,
                      `settings row ${e} never rendered within ${Ke} frames`,
                      { context: { row_id: e, frames: n } },
                    ),
                    t())
                  : (r = requestAnimationFrame(i));
          };
        return (r = requestAnimationFrame(i)), () => cancelAnimationFrame(r);
      },
      [C],
    ),
    D = (0, B.useRef)(null),
    O = (0, B.useCallback)(() => {
      (D.current = h), g(null);
    }, [h]);
  (0, B.useEffect)(() => {
    if (!S.pendingTarget) return;
    let e = S.pendingTarget;
    return E(e, () => {
      S.clearPendingTarget(), w(e);
    });
  }, [S.pendingTarget, S.clearPendingTarget, w, E]),
    (0, B.useEffect)(() => {
      if (e && o) return E(o, () => w(o));
    }, [e, o, w, E]),
    (0, B.useEffect)(() => {
      if (e) return i(Re);
    }, [e]);
  let { eligible: k, settled: A } = c(),
    j = Be(),
    M = k || (u === `egStaff` && !A),
    N = u === `egStaff` && !M ? `general` : u,
    P = k || (h !== `ldFlags` && h !== `advancedPerformance` && h !== `v1Migration`) ? h : null;
  (0, B.useEffect)(() => {
    if (h === P) return;
    g(null);
    let e = document.activeElement;
    (e === document.body || p.current?.contains(e)) &&
      p.current
        ?.closest(`[role="dialog"]`)
        ?.querySelector(`[role="tab"][aria-selected="true"]`)
        ?.focus();
  }, [h, P]),
    (0, B.useEffect)(() => {
      p.current && (p.current.scrollTop = 0);
    }, [N, P]),
    (0, B.useEffect)(() => {
      let e = D.current;
      (D.current = null),
        h === null &&
          e !== null &&
          (
            C(qe[e])?.querySelector(Je) ??
            p.current
              ?.closest(`[role="dialog"]`)
              ?.querySelector(`[role="tab"][aria-selected="true"]`)
          )?.focus();
    }, [h, C]);
  let { entries: ae, ready: oe } = t(`history`, null),
    se = [
      { id: `general`, label: l(`settings:nav.general`), Icon: te },
      { id: `navigation`, label: l(`settings:nav.navigation`), Icon: v },
      { id: `notifications`, label: l(`settings:nav.notifications`), Icon: ne },
      { id: `library`, label: l(`settings:nav.library`), Icon: y },
      { id: `downloads`, label: l(`settings:nav.downloads`), Icon: b },
      ...(j ? [{ id: `system`, label: l(`settings:nav.system`), Icon: re }] : []),
      { id: `about`, label: l(`settings:nav.about`), Icon: ee },
      ...(M ? [{ id: `egStaff`, label: l(`settings:nav.debug`), Icon: ie }] : []),
    ];
  return (0, U.jsx)(m, {
    isOpen: e,
    onClose: n,
    title: l(`settings:title`),
    size: `xl`,
    variant: `spacious`,
    "data-testid": `settings-modal`,
    children: (0, U.jsxs)(`div`, {
      className: Y.layout,
      children: [
        (0, U.jsx)(Ge, {
          items: se,
          active: N,
          onSelect: (e) => {
            g(null), f(e);
          },
          searchAreaRef: S.containerRef,
          search: S.query,
          onSearchChange: S.setQuery,
          searchResults: S.results,
          searchOpen: S.isOpen,
          activeIndex: S.activeIndex,
          onSearchKeyDown: S.onKeyDown,
          onResultSelect: S.jumpTo,
          onResultHover: S.setActiveIndex,
          className: Y.rail,
        }),
        (0, U.jsx)(`div`, {
          ref: p,
          className: Y.panel,
          role: `tabpanel`,
          id: `settings-panel-${N}`,
          "aria-labelledby": `settings-tab-${N}`,
          children: (0, U.jsx)(
            a,
            {
              children: (0, U.jsxs)(B.Suspense, {
                fallback: null,
                children: [
                  P === `releaseNotes` &&
                    (0, U.jsx)($, {
                      title: l(`whatsNew:releaseNotes`),
                      onBack: O,
                      children: (0, U.jsx)(Fe, { entries: ae, loading: !oe, embedded: !0 }),
                    }),
                  P === `feedbackHistory` &&
                    (0, U.jsx)($, {
                      title: l(`feedback:history.settingLabel`),
                      onBack: O,
                      children: (0, U.jsx)(Ie, { onClose: O, embedded: !0 }),
                    }),
                  P === `ldFlags` &&
                    (0, U.jsx)($, {
                      title: l(`settings:developer.launchDarklyConfigs`),
                      onBack: O,
                      children: (0, U.jsx)(Me, {}),
                    }),
                  P === `advancedPerformance` &&
                    (0, U.jsx)($, {
                      title: l(`settings:performanceProfile.advancedOptions.modalTitle`),
                      onBack: O,
                      children: (0, U.jsx)(Ne, {}),
                    }),
                  P === `v1Migration` &&
                    (0, U.jsx)($, {
                      title: l(`settings:developer.v1Migration.heading`),
                      onBack: O,
                      children: (0, U.jsx)(Pe, {}),
                    }),
                  P === null &&
                    (0, U.jsxs)(U.Fragment, {
                      children: [
                        N === `general` && (0, U.jsx)(Te, {}),
                        N === `navigation` && (0, U.jsx)(Ee, {}),
                        N === `notifications` && (0, U.jsx)(De, {}),
                        N === `library` && (0, U.jsx)(J, {}),
                        N === `downloads` && (0, U.jsx)(Oe, {}),
                        N === `system` && j && (0, U.jsx)(ke, {}),
                        N === `egStaff` &&
                          k &&
                          (0, U.jsx)(je, {
                            onViewLdFlags: () => g(`ldFlags`),
                            onViewAdvancedPerformance: () => g(`advancedPerformance`),
                            onViewV1Migration: () => g(`v1Migration`),
                          }),
                        N === `about` &&
                          (0, U.jsx)(Ae, {
                            onViewReleaseNotes: () => g(`releaseNotes`),
                            onViewFeedbackHistory: () => g(`feedbackHistory`),
                          }),
                      ],
                    }),
                ],
              }),
            },
            `${N}:${P ?? ``}`,
          ),
        }),
      ],
    }),
  });
}
export { Ye as SettingsModal, V as a, W as i, ge as n, K as r, ze as t };
//# sourceMappingURL=SettingsModal.js.map
