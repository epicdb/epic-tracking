const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/dist-js-BLD1JNE6.js",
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
  Ai as n,
  Dr as r,
  Fr as i,
  Mi as a,
  Sr as o,
  ii as s,
  li as c,
  ri as l,
  rr as u,
} from "./main.js";
import { A as d, L as f, _ as p, b as m, c as h, g, h as _ } from "./eds.js";
import {
  J as v,
  K as y,
  Kt as ee,
  Lt as b,
  Pt as x,
  Q as te,
  S as ne,
  Vt as re,
  i as ie,
  zt as ae,
} from "./icons.js";
import { S, a as C, c as w, n as T, o as E, x as D } from "./global.js";
import {
  F as O,
  H as k,
  Nt as oe,
  P as A,
  Pt as j,
  X as M,
  d as N,
  lt as P,
  z as F,
} from "./notificationStore.js";
import { B as I, D as L, L as se, O as ce, k as le, r as ue } from "./EdsViewModeSelect.js";
import { n as de } from "./ipc.js";
import { J as R, Y as fe } from "./useLaunchArgsPreview.js";
import { n as pe } from "./useNonCabinedAccess.js";
var z = e(S(), 1);
function B(e) {
  let { data: t } = fe(),
    n = P(),
    r = (0, z.useCallback)(
      async (t) => {
        let r = n.getQueryData(R);
        if (!r) return !1;
        let i = { ...r, [e]: t };
        n.setQueryData(R, i);
        try {
          return await de(`patch_settings`, { patch: { [e]: t } }), !0;
        } catch (t) {
          return (
            w(
              O(t) ? `warn` : `error`,
              `Settings.SaveFailed`,
              `failed to persist a global setting`,
              { ...j(t), setting_key: String(e), context: { error: oe(t) } },
            ),
            n.setQueryData(R, r),
            N.getState().addToast(E.t(`settings:errors.saveFailed`), `error`, void 0, { ...A(t) }),
            !1
          );
        }
      },
      [e, n],
    );
  return { value: t?.[e], setValue: r, isPending: t === void 0 };
}
function me() {
  let [e, t] = (0, z.useState)(!1);
  return (
    (0, z.useEffect)(() => {
      let e = !1;
      return (
        (async () => {
          try {
            let { platform: n } = await C(
                async () => {
                  let { platform: e } = await import(`./dist-js-BLD1JNE6.js`).then((e) => e.t);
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
  return e ? le : ce;
}
var V = { trigger: `_3ADN9lqc`, wide: `Pq9yuueh`, label: `dSDpdO-9`, chevron: `pzVwQvUs` },
  H = D();
function U({ label: e, wide: t }) {
  return (0, H.jsxs)(`div`, {
    className: t ? `${V.trigger} ${V.wide}` : V.trigger,
    "data-component": `SettingsDropdownTrigger`,
    children: [
      (0, H.jsx)(f, { as: `span`, variant: `ui-md`, className: V.label, children: e }),
      (0, H.jsx)(b, { width: 12, height: 12, className: V.chevron }),
    ],
  });
}
var W = {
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
function G({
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
    m = (0, z.useId)(),
    g = `${m}-label`,
    _ = n ?? t,
    v = _ ? `${m}-description` : void 0,
    y = typeof a == `function` ? a({ labelId: g, descriptionId: v }) : a;
  return (0, H.jsxs)(o, {
    className: [
      W.row,
      s === `stacked` ? W.rowStacked : ``,
      o === `button` ? W.rowButton : ``,
      c ? W.interactive : ``,
      l ?? ``,
    ]
      .filter(Boolean)
      .join(` `),
    "data-component": `SettingsRow`,
    "data-has-description": _ ? `true` : void 0,
    "data-testid": u,
    ...d,
    children: [
      (0, H.jsxs)(`span`, {
        className: W.text,
        children: [
          r || i
            ? (0, H.jsxs)(`span`, {
                className: W.labelLine,
                children: [
                  (0, H.jsx)(f, {
                    as: `span`,
                    variant: `ui-md`,
                    color: `primary`,
                    id: g,
                    children: e,
                  }),
                  i &&
                    (0, H.jsx)(`span`, {
                      className: W.labelIcon,
                      "aria-hidden": `true`,
                      children: i,
                    }),
                  r &&
                    (0, H.jsx)(h, {
                      content: r,
                      children: (0, H.jsx)(`button`, {
                        type: `button`,
                        className: W.infoIcon,
                        "aria-label": p(`info.moreInfo`),
                        children: (0, H.jsx)(te, { width: 20, height: 20 }),
                      }),
                    }),
                ],
              })
            : (0, H.jsx)(f, { as: `span`, variant: `ui-md`, color: `primary`, id: g, children: e }),
          n
            ? (0, H.jsx)(`span`, { id: v, children: n })
            : t &&
              (0, H.jsx)(f, {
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
        (0, H.jsx)(`span`, { className: W.control, "data-slot": `control`, children: y }),
    ],
  });
}
var K = { section: `-W9ttXqr`, heading: `X0ipFPeB`, item: `_3QFsNsoB`, divider: `Y1CnOcLd` };
function ge({
  heading: e,
  headingStyle: t = `eyebrow`,
  children: n,
  className: r,
  "data-testid": i,
}) {
  let a = z.Children.toArray(n).filter(Boolean);
  return (0, H.jsxs)(`div`, {
    className: [K.section, r ?? ``].filter(Boolean).join(` `),
    "data-component": `SettingsSection`,
    "data-testid": i,
    children: [
      e &&
        (0, H.jsx)(f, {
          as: `h3`,
          variant: t === `heading` ? `heading-sm` : `eyebrow-sm`,
          color: t === `heading` ? `primary` : `secondary`,
          className: K.heading,
          children: e,
        }),
      a.map((e, t) =>
        (0, H.jsxs)(
          `div`,
          { className: K.item, children: [t > 0 && (0, H.jsx)(d, { className: K.divider }), e] },
          `row-${t}`,
        ),
      ),
    ],
  });
}
function _e() {
  let e = k(),
    t = M();
  return (
    (0, z.useEffect)(() => {
      t === null && F();
    }, [t]),
    t !== !1 || (e !== `Windows` && e !== `Linux`)
  );
}
var ve = `default`,
  ye = [ve, `store`, `library`, `develop`, `fab`],
  be = ye.filter((e) => e === "default" || o(e)),
  xe = `store`;
function Se(e) {
  return e === "default" ? null : s(e);
}
function Ce(e) {
  return l(e) ?? `default`;
}
function we() {
  let { t: e } = I([`settings`, `app`]);
  return (0, z.useCallback)(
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
    [a, o] = (0, z.useState)(() => le.find((e) => e === t.language) ?? `en`),
    s = (0, z.useCallback)(
      (e) => {
        let t = i.find((t) => t === e);
        t && (o(t), se(t));
      },
      [i],
    ),
    c = B(`defaultMainTab`),
    l = pe(),
    d = l === `allowed` ? ye : be,
    f = B(`startOnBoot`),
    p = B(`minimizeToTray`),
    m = _e(),
    h = u(null),
    g = B(`verboseLogs`),
    v = (0, z.useCallback)(
      async (e) => {
        if (await p.setValue(e))
          try {
            await de(`set_minimize_to_tray`, { enabled: e });
          } catch (e) {
            w(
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
    ee = d.includes(y) ? y : ve;
  return (0, H.jsxs)(ge, {
    heading: e(`nav.general`),
    "data-testid": `settings-general-section`,
    children: [
      (0, H.jsx)(G, {
        id: `language`,
        label: e(`language.title`),
        "data-testid": T.settingsPage.languageDropdown,
        children: ({ labelId: e }) =>
          (0, H.jsx)(ue, {
            trigger: (0, H.jsx)(U, { label: L[a] }),
            matchTriggerWidth: !0,
            items: i.map((e) => ({ value: e, label: L[e] })),
            onSelect: s,
            "aria-labelledby": e,
          }),
      }),
      (0, H.jsx)(G, {
        id: `startup-tab`,
        label: e(`general.startUpLocation`),
        description: e(`general.startUpLocationDescription`),
        "data-testid": T.settingsPage.startUpLocationDropdown,
        children: ({ labelId: e, descriptionId: t }) =>
          l === `unknown`
            ? null
            : (0, H.jsx)(ue, {
                trigger: (0, H.jsx)(U, { label: r(ee) }),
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
      (0, H.jsx)(G, {
        id: `run-on-startup`,
        label: e(`general.launchOnStartup`),
        description: e(`general.launchOnStartupDescription`),
        "data-testid": T.settingsPage.launchOnStartupToggle,
        children: ({ labelId: e, descriptionId: t }) =>
          (0, H.jsx)(_, {
            size: `lg`,
            checked: f.value ?? !1,
            onChange: (e) => void f.setValue(e),
            disabled: f.isPending,
            "aria-labelledby": e,
            "aria-describedby": t,
          }),
      }),
      m
        ? (0, H.jsx)(G, {
            id: `keep-running`,
            label: e(`general.minimizeToTray`),
            description: e(
              n ? `general.minimizeToTrayDescriptionMac` : `general.minimizeToTrayDescription`,
            ),
            "data-testid": T.settingsPage.minimizeToTrayToggle,
            children: ({ labelId: e, descriptionId: t }) =>
              (0, H.jsx)(_, {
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
        ? (0, H.jsx)(G, {
            id: `cloud-saves`,
            label: e(`general.cloudSaves`),
            description: e(`general.cloudSavesDescription`),
            "data-testid": T.settingsPage.cloudSavesToggle,
            children: ({ labelId: e, descriptionId: t }) =>
              (0, H.jsx)(_, {
                size: `lg`,
                checked: h.globalEnabled,
                onChange: h.setGlobal,
                disabled: h.isPending,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          })
        : null,
      (0, H.jsx)(G, {
        id: `verbose-logs`,
        label: e(`general.verboseLogs`),
        description: e(`general.verboseLogsDescription`),
        "data-testid": T.settingsPage.verboseLogsToggle,
        children: ({ labelId: e, descriptionId: t }) =>
          (0, H.jsx)(_, {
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
var Ee = r(() =>
    C(
      () => import(`./settingsPaneNavigation.js`).then((e) => e.t),
      __vite__mapDeps([
        4, 1, 5, 2, 3, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 54,
      ]),
    ),
  ),
  De = r(() =>
    C(
      () => import(`./settingsPaneNotifications.js`),
      __vite__mapDeps([55, 1, 5, 2, 3, 6, 7, 8, 9, 10, 13, 14]),
    ),
  ),
  Oe = r(() =>
    C(
      () => import(`./settingsPaneLibrary.js`),
      __vite__mapDeps([
        56, 1, 5, 2, 3, 6, 7, 8, 9, 10, 13, 14, 18, 19, 20, 21, 11, 12, 15, 16, 17, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 57, 58,
      ]),
    ),
  ),
  ke = r(() =>
    C(
      () => import(`./settingsPaneDownloads.js`),
      __vite__mapDeps([
        59, 1, 5, 2, 3, 6, 7, 8, 9, 10, 38, 13, 14, 25, 18, 19, 20, 21, 40, 60, 39, 11, 12, 15, 16,
        17, 22, 23, 24, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 41, 42, 0, 43, 44, 45, 46,
        47, 48, 49, 50, 51, 52, 53, 61,
      ]),
    ),
  ),
  Ae = r(() =>
    C(
      () => import(`./settingsPaneSystem.js`),
      __vite__mapDeps([
        62, 1, 5, 2, 3, 6, 7, 8, 9, 10, 13, 14, 11, 12, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53,
      ]),
    ),
  ),
  je = r(() =>
    C(
      () => import(`./settingsPaneAbout.js`),
      __vite__mapDeps([
        63, 1, 11, 12, 5, 2, 3, 6, 7, 8, 9, 10, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 64,
      ]),
    ),
  ),
  Me = r(() =>
    C(
      () => import(`./settingsPaneEgStaff.js`),
      __vite__mapDeps([
        65, 1, 5, 2, 3, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 66, 67,
      ]),
    ),
  ),
  Ne = r(() =>
    C(
      () => import(`./settingsPaneLdFlags.js`),
      __vite__mapDeps([68, 1, 5, 2, 3, 6, 7, 8, 9, 10, 13, 14, 37, 20, 21, 69]),
    ),
  ),
  Pe = r(() =>
    C(
      () => import(`./settingsPaneAdvancedPerformance.js`),
      __vite__mapDeps([
        70, 1, 18, 2, 3, 7, 6, 8, 13, 14, 19, 20, 21, 5, 9, 10, 11, 12, 15, 16, 17, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 71,
      ]),
    ),
  ),
  Fe = r(() =>
    C(
      () => import(`./settingsPaneV1Migration.js`),
      __vite__mapDeps([
        72, 1, 11, 12, 5, 2, 3, 6, 7, 8, 9, 10, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 57, 73,
      ]),
    ),
  ),
  Ie = r(() =>
    C(
      () => import(`./settingsPaneReleaseNotes.js`),
      __vite__mapDeps([
        74, 11, 1, 12, 5, 2, 3, 6, 7, 8, 9, 10, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53,
      ]),
    ),
  ),
  Le = r(() =>
    C(
      () => import(`./settingsPaneFeedbackHistory.js`),
      __vite__mapDeps([
        75, 1, 11, 12, 5, 2, 3, 6, 7, 8, 9, 10, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 76,
      ]),
    ),
  ),
  Re = [
    [`navigation`, Ee],
    [`notifications`, De],
    [`library`, Oe],
    [`downloads`, ke],
    [`system`, Ae],
    [`about`, je],
    [`egStaff`, Me],
    [`ldFlags`, Ne],
    [`advancedPerf`, Pe],
    [`v1Migration`, Fe],
    [`releaseNotes`, Ie],
    [`feedbackHistory`, Le],
  ];
function ze() {
  for (let [e, t] of Re)
    t.preload().catch((t) => {
      w(`warn`, `Settings.PanePreloadFailed`, `settings pane preload failed: ${e}`, {
        ...j(t),
        context: { pane: e, error: t },
      });
    });
}
function Be() {
  return k() === `Linux`;
}
function q() {
  return Be();
}
function Ve({ onNavigate: e }) {
  let { t } = I([`settings`, `whatsNew`, `feedback`, `importScan`]),
    [n, r] = (0, z.useState)(``),
    [a, o] = (0, z.useState)(-1),
    [s, l] = (0, z.useState)(null),
    u = t,
    { eligible: d } = c(),
    f = q(),
    p = _e(),
    m = (0, z.useMemo)(() => {
      let e = new Set();
      return (
        d || e.add(`egStaff`),
        f || e.add(`system`),
        i(n, u).filter((t) => !e.has(t.pane) && (p || t.id !== `keep-running`))
      );
    }, [n, u, d, f, p]),
    h = n.trim().length > 0;
  (0, z.useEffect)(() => o(-1), [n]);
  let g = (0, z.useRef)(null);
  (0, z.useEffect)(() => {
    if (!h) return;
    let e = (e) => {
      g.current?.contains(e.target) || r(``);
    };
    return (
      document.addEventListener(`pointerdown`, e),
      () => document.removeEventListener(`pointerdown`, e)
    );
  }, [h]);
  let _ = (0, z.useCallback)(
    (t) => {
      e(t.pane), r(``), l(t.id);
    },
    [e],
  );
  return {
    containerRef: g,
    query: n,
    setQuery: r,
    results: m,
    isOpen: h,
    activeIndex: a,
    setActiveIndex: o,
    onKeyDown: (0, z.useCallback)(
      (e) => {
        if (h) {
          if (e.key === `ArrowDown` || e.key === `ArrowUp`) {
            if ((e.preventDefault(), m.length === 0)) return;
            let t = e.key === `ArrowDown` ? 1 : -1;
            o((e) => (e < 0 ? (t > 0 ? 0 : m.length - 1) : (e + t + m.length) % m.length));
          } else if (e.key === `Enter`) {
            let t = m[a] ?? (m.length === 1 ? m[0] : void 0);
            t && (e.preventDefault(), _(t));
          } else e.key === `Escape` && (e.preventDefault(), e.stopPropagation(), r(``));
        }
      },
      [h, m, a, _],
    ),
    jumpTo: _,
    pendingTarget: s,
    clearPendingTarget: (0, z.useCallback)(() => l(null), []),
  };
}
var J = { layout: `gmxeNcSt`, rail: `TNRxUXz3`, panel: `ZWqi88Yf MElDGyMm` },
  Y = {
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
    ? (0, H.jsx)(`div`, {
        className: Y.results,
        "data-testid": T.settingsPage.searchResults,
        children: (0, H.jsx)(`p`, {
          className: Y.empty,
          role: `status`,
          "data-testid": T.settingsPage.searchNoResults,
          children: (0, H.jsx)(f, {
            as: `span`,
            variant: `ui-md`,
            color: `secondary`,
            children: i(`search.noResults`),
          }),
        }),
      })
    : (0, H.jsx)(`div`, {
        className: Y.results,
        role: `listbox`,
        id: `settings-search-results`,
        "aria-label": i(`search.label`),
        "data-testid": T.settingsPage.searchResults,
        children: e.map((e, i) =>
          (0, H.jsxs)(
            `div`,
            {
              id: `settings-search-result-${i}`,
              role: `option`,
              "data-setting-id": e.id,
              "aria-selected": i === t,
              className: [Y.result, i === t ? Y.active : ``].filter(Boolean).join(` `),
              onMouseDown: (t) => {
                t.preventDefault(), n(e);
              },
              onMouseEnter: () => r(i),
              children: [
                (0, H.jsx)(f, {
                  as: `span`,
                  variant: `ui-md`,
                  color: `primary`,
                  className: Y.label,
                  children: e.label,
                }),
                (0, H.jsx)(f, {
                  as: `span`,
                  variant: `ui-sm`,
                  color: `secondary`,
                  className: Y.pane,
                  children: e.paneLabel,
                }),
              ],
            },
            `${e.pane}-${e.id}`,
          ),
        ),
      });
}
var X = { nav: `pYXSo04i`, item: `yG2uH9Jq`, icon: `b15WQsLm`, label: `oq0PfwR5` };
function Ue({ items: e, active: t, onSelect: n, className: r }) {
  let i = (0, z.useRef)(null),
    a = (t, r) => {
      let a = t.key === `ArrowDown` ? 1 : t.key === `ArrowUp` ? -1 : 0;
      if (a === 0) return;
      t.preventDefault();
      let o = (r + a + e.length) % e.length,
        s = e[o];
      s && (i.current?.querySelectorAll(`[role="tab"]`)[o]?.focus(), n(s.id));
    };
  return (0, H.jsx)(`div`, {
    ref: i,
    className: [X.nav, r ?? ``].filter(Boolean).join(` `),
    role: `tablist`,
    "aria-orientation": `vertical`,
    children: e.map(({ id: e, label: r, Icon: i }, o) => {
      let s = e === t;
      return (0, H.jsxs)(
        g,
        {
          as: `button`,
          type: `button`,
          size: `sm`,
          selected: s,
          className: X.item,
          role: `tab`,
          id: `settings-tab-${e}`,
          "aria-selected": s,
          "aria-controls": `settings-panel-${e}`,
          tabIndex: s ? 0 : -1,
          onClick: () => n(e),
          onKeyDown: (e) => a(e, o),
          children: [
            (0, H.jsx)(i, { className: X.icon }),
            (0, H.jsx)(f, { as: `span`, variant: `ui-md`, className: X.label, children: r }),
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
  return (0, H.jsxs)(`div`, {
    className: [We.sidebar, f ?? ``].filter(Boolean).join(` `),
    children: [
      (0, H.jsxs)(`div`, {
        className: We.searchArea,
        ref: d,
        children: [
          (0, H.jsx)(p, {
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
            "data-testid": T.settingsPage.search,
          }),
          o && (0, H.jsx)(He, { results: a, activeIndex: s, onSelect: l, onHover: u }),
        ],
      }),
      (0, H.jsx)(Ue, { items: e, active: t, onSelect: n }),
    ],
  });
}
var Z = {
  subView: `lc3p9Inr`,
  header: `_6jio6Cp5`,
  back: `UVK54mkl`,
  chevron: `_6plGBvCC`,
  title: `w-dLLY7M`,
  content: `uFBeeV74`,
};
function Q({ title: e, onBack: t, children: n }) {
  let { t: r } = I(`common`),
    i = (0, z.useRef)(null);
  return (
    (0, z.useEffect)(() => {
      i.current?.focus({ preventScroll: !0 });
    }, []),
    (0, H.jsxs)(`div`, {
      className: Z.subView,
      "data-component": `SettingsSubView`,
      children: [
        (0, H.jsx)(`div`, {
          className: Z.header,
          children: (0, H.jsxs)(`button`, {
            ref: i,
            type: `button`,
            className: Z.back,
            onClick: t,
            "data-testid": T.settingsPage.subviewBack,
            children: [
              (0, H.jsx)(x, { width: 12, height: 12, className: Z.chevron }),
              (0, H.jsx)(f, {
                as: `span`,
                variant: `ui-md`,
                color: `primary`,
                children: r(`actions.back`),
              }),
            ],
          }),
        }),
        (0, H.jsx)(f, {
          as: `h3`,
          variant: `eyebrow-sm`,
          color: `secondary`,
          className: Z.title,
          children: e,
        }),
        (0, H.jsx)(`div`, { className: Z.content, children: n }),
      ],
    })
  );
}
var $ = 120,
  Ke = {
    releaseNotes: `release-notes`,
    feedbackHistory: `feedback-history`,
    ldFlags: `launchdarkly-configs`,
    advancedPerformance: `advanced-performance`,
    v1Migration: `v1-migration`,
  },
  qe = `[data-slot="control"] button`;
function Je({
  isOpen: e,
  onClose: r,
  initialPane: i = `general`,
  initialTarget: o = null,
  onPaneChange: s,
}) {
  let { t: l } = I([`settings`, `whatsNew`, `feedback`]),
    [u, d] = (0, z.useState)(i),
    f = (0, z.useCallback)(
      (e) => {
        d(e), s?.(e);
      },
      [s],
    ),
    p = (0, z.useRef)(null),
    [h, g] = (0, z.useState)(null),
    _ = k(),
    b = _ !== null && _ !== `Windows`;
  (0, z.useEffect)(() => {
    b && g((e) => (e === `advancedPerformance` ? null : e));
  }, [b]);
  let x = Ve({
      onNavigate: (e) => {
        g(null), f(e);
      },
    }),
    S = (0, z.useCallback)((e) => p.current?.querySelector(`#${CSS.escape(e)}`) ?? null, []),
    C = (0, z.useCallback)(
      (e) => {
        let t = S(e);
        t &&
          (t.scrollIntoView({ block: `center`, behavior: `smooth` }),
          t.classList.remove(W.flash),
          t.offsetWidth,
          t.classList.add(W.flash));
      },
      [S],
    ),
    T = (0, z.useCallback)(
      (e, t) => {
        let n = 0,
          r = 0,
          i = () => {
            (n += 1),
              S(e)
                ? t()
                : n >= $
                  ? (w(
                      `warn`,
                      `Settings.RowWaitTimedOut`,
                      `settings row ${e} never rendered within ${$} frames`,
                      { context: { row_id: e, frames: n } },
                    ),
                    t())
                  : (r = requestAnimationFrame(i));
          };
        return (r = requestAnimationFrame(i)), () => cancelAnimationFrame(r);
      },
      [S],
    ),
    E = (0, z.useRef)(null),
    D = (0, z.useCallback)(() => {
      (E.current = h), g(null);
    }, [h]);
  (0, z.useEffect)(() => {
    if (!x.pendingTarget) return;
    let e = x.pendingTarget;
    return T(e, () => {
      x.clearPendingTarget(), C(e);
    });
  }, [x.pendingTarget, x.clearPendingTarget, C, T]),
    (0, z.useEffect)(() => {
      if (e && o) return T(o, () => C(o));
    }, [e, o, C, T]),
    (0, z.useEffect)(() => {
      if (e) return n(ze);
    }, [e]);
  let { eligible: O, settled: oe } = c(),
    A = q(),
    j = O || (u === `egStaff` && !oe),
    M = u === `egStaff` && !j ? `general` : u,
    N = O || (h !== `ldFlags` && h !== `advancedPerformance` && h !== `v1Migration`) ? h : null;
  (0, z.useEffect)(() => {
    if (h === N) return;
    g(null);
    let e = document.activeElement;
    (e === document.body || p.current?.contains(e)) &&
      p.current
        ?.closest(`[role="dialog"]`)
        ?.querySelector(`[role="tab"][aria-selected="true"]`)
        ?.focus();
  }, [h, N]),
    (0, z.useEffect)(() => {
      p.current && (p.current.scrollTop = 0);
    }, [M, N]),
    (0, z.useEffect)(() => {
      let e = E.current;
      (E.current = null),
        h === null &&
          e !== null &&
          (
            S(Ke[e])?.querySelector(qe) ??
            p.current
              ?.closest(`[role="dialog"]`)
              ?.querySelector(`[role="tab"][aria-selected="true"]`)
          )?.focus();
    }, [h, S]);
  let { entries: P, ready: F } = t(`history`, null),
    L = [
      { id: `general`, label: l(`settings:nav.general`), Icon: ne },
      { id: `navigation`, label: l(`settings:nav.navigation`), Icon: v },
      { id: `notifications`, label: l(`settings:nav.notifications`), Icon: re },
      { id: `library`, label: l(`settings:nav.library`), Icon: y },
      { id: `downloads`, label: l(`settings:nav.downloads`), Icon: ee },
      ...(A ? [{ id: `system`, label: l(`settings:nav.system`), Icon: ie }] : []),
      { id: `about`, label: l(`settings:nav.about`), Icon: te },
      ...(j ? [{ id: `egStaff`, label: l(`settings:nav.debug`), Icon: ae }] : []),
    ];
  return (0, H.jsx)(m, {
    isOpen: e,
    onClose: r,
    title: l(`settings:title`),
    size: `xl`,
    variant: `spacious`,
    "data-testid": `settings-modal`,
    children: (0, H.jsxs)(`div`, {
      className: J.layout,
      children: [
        (0, H.jsx)(Ge, {
          items: L,
          active: M,
          onSelect: (e) => {
            g(null), f(e);
          },
          searchAreaRef: x.containerRef,
          search: x.query,
          onSearchChange: x.setQuery,
          searchResults: x.results,
          searchOpen: x.isOpen,
          activeIndex: x.activeIndex,
          onSearchKeyDown: x.onKeyDown,
          onResultSelect: x.jumpTo,
          onResultHover: x.setActiveIndex,
          className: J.rail,
        }),
        (0, H.jsx)(`div`, {
          ref: p,
          className: J.panel,
          role: `tabpanel`,
          id: `settings-panel-${M}`,
          "aria-labelledby": `settings-tab-${M}`,
          children: (0, H.jsx)(
            a,
            {
              children: (0, H.jsxs)(z.Suspense, {
                fallback: null,
                children: [
                  N === `releaseNotes` &&
                    (0, H.jsx)(Q, {
                      title: l(`whatsNew:releaseNotes`),
                      onBack: D,
                      children: (0, H.jsx)(Ie, { entries: P, loading: !F, embedded: !0 }),
                    }),
                  N === `feedbackHistory` &&
                    (0, H.jsx)(Q, {
                      title: l(`feedback:history.settingLabel`),
                      onBack: D,
                      children: (0, H.jsx)(Le, { onClose: D, embedded: !0 }),
                    }),
                  N === `ldFlags` &&
                    (0, H.jsx)(Q, {
                      title: l(`settings:developer.launchDarklyConfigs`),
                      onBack: D,
                      children: (0, H.jsx)(Ne, {}),
                    }),
                  N === `advancedPerformance` &&
                    (0, H.jsx)(Q, {
                      title: l(`settings:performanceProfile.advancedOptions.modalTitle`),
                      onBack: D,
                      children: (0, H.jsx)(Pe, {}),
                    }),
                  N === `v1Migration` &&
                    (0, H.jsx)(Q, {
                      title: l(`settings:developer.v1Migration.heading`),
                      onBack: D,
                      children: (0, H.jsx)(Fe, {}),
                    }),
                  N === null &&
                    (0, H.jsxs)(H.Fragment, {
                      children: [
                        M === `general` && (0, H.jsx)(Te, {}),
                        M === `navigation` && (0, H.jsx)(Ee, {}),
                        M === `notifications` && (0, H.jsx)(De, {}),
                        M === `library` && (0, H.jsx)(Oe, {}),
                        M === `downloads` && (0, H.jsx)(ke, {}),
                        M === `system` && A && (0, H.jsx)(Ae, {}),
                        M === `egStaff` &&
                          O &&
                          (0, H.jsx)(Me, {
                            onViewLdFlags: () => g(`ldFlags`),
                            onViewAdvancedPerformance: () => g(`advancedPerformance`),
                            onViewV1Migration: () => g(`v1Migration`),
                          }),
                        M === `about` &&
                          (0, H.jsx)(je, {
                            onViewReleaseNotes: () => g(`releaseNotes`),
                            onViewFeedbackHistory: () => g(`feedbackHistory`),
                          }),
                      ],
                    }),
                ],
              }),
            },
            `${M}:${N ?? ``}`,
          ),
        }),
      ],
    }),
  });
}
export { Je as SettingsModal, B as a, U as i, ge as n, G as r, Be as t };
//# sourceMappingURL=SettingsModal.js.map
