const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/dist-js-CG_FzqL8.js",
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
  Ar as t,
  Ii as n,
  Ri as r,
  Rr as i,
  Tr as a,
  Z as o,
  ci as s,
  et as c,
  hi as l,
  li as u,
  or as d,
} from "./main.js";
import { A as f, L as p, _ as m, b as h, c as g, g as _, h as v } from "./eds.js";
import {
  J as y,
  K as b,
  Kt as ee,
  Lt as x,
  Pt as S,
  Q as te,
  S as ne,
  Vt as re,
  i as ie,
  zt as ae,
} from "./icons.js";
import { S as C, a as w, c as T, n as E, o as D, x as O } from "./global.js";
import {
  F as oe,
  Ft as k,
  I as A,
  It as j,
  L as M,
  Q as se,
  V as ce,
  W as N,
  d as le,
  dt as ue,
} from "./notificationStore.js";
import { B as P, D as F, L as de, O as fe, k as I, r as pe } from "./EdsViewModeSelect.js";
import { n as me } from "./ipc.js";
import { J as L, Y as he } from "./useLaunchArgsPreview.js";
import { n as ge } from "./useNonCabinedAccess.js";
import { t as _e } from "./useFeatureFlag.js";
var R = e(C(), 1),
  ve = new WeakMap();
function ye(e, t) {
  let n = ve.get(e);
  n || ((n = new Map()), ve.set(e, n));
  let r = n.get(t);
  return (
    r ||
      ((r = { before: void 0, lastShown: void 0, writes: [], listeners: new Set() }), n.set(t, r)),
    r
  );
}
var z = (e) => e.writes.some((e) => e.status === `open`);
function B(e) {
  for (let t of e.listeners) t();
}
function be(e) {
  for (let t = e.writes.length - 1; t >= 0; t--)
    if (e.writes[t].status !== `failed`) return e.writes[t].value;
  return e.before;
}
function V(e) {
  let { data: t } = he(),
    n = ue(),
    r = ye(n, e),
    i = (0, R.useCallback)(
      (e) => (
        r.listeners.add(e),
        () => {
          r.listeners.delete(e);
        }
      ),
      [r],
    ),
    a = (0, R.useSyncExternalStore)(i, () => z(r)),
    o = (0, R.useCallback)(
      async (t) => {
        let i = n.getQueryData(L);
        if (!i) return !1;
        r.writes.length === 0 && (r.before = i[e]);
        let a = { value: t, status: `open` };
        r.writes.push(a), (r.lastShown = t), B(r);
        let o = { ...i, [e]: t };
        n.setQueryData(L, o);
        try {
          return await me(`patch_settings`, { patch: { [e]: t } }), (a.status = `saved`), !0;
        } catch (t) {
          a.status = `failed`;
          let i = be(r),
            o = n.getQueryData(L);
          return (
            o &&
              Object.is(o[e], r.lastShown) &&
              (n.setQueryData(L, { ...o, [e]: i }), (r.lastShown = i)),
            T(
              M(t) ? `warn` : `error`,
              `Settings.SaveFailed`,
              `failed to persist a global setting`,
              { ...j(t), setting_key: String(e), context: { error: k(t) } },
            ),
            le.getState().addToast(D.t(`settings:errors.saveFailed`), `error`, void 0, { ...A(t) }),
            !1
          );
        } finally {
          z(r) || (r.writes = []), B(r);
        }
      },
      [e, r, n],
    );
  return { value: t?.[e], setValue: o, isPending: t === void 0, isSaving: a };
}
function xe() {
  let [e, t] = (0, R.useState)(!1);
  return (
    (0, R.useEffect)(() => {
      let e = !1;
      return (
        (async () => {
          try {
            let { platform: n } = await w(
                async () => {
                  let { platform: e } = await import(`./dist-js-CG_FzqL8.js`).then((e) => e.t);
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
function Se() {
  let { active: e } = l();
  return e ? I : fe;
}
var H = { trigger: `_3ADN9lqc`, wide: `Pq9yuueh`, label: `dSDpdO-9`, chevron: `pzVwQvUs` },
  U = O();
function W({ label: e, wide: t }) {
  return (0, U.jsxs)(`div`, {
    className: t ? `${H.trigger} ${H.wide}` : H.trigger,
    "data-component": `SettingsDropdownTrigger`,
    children: [
      (0, U.jsx)(p, { as: `span`, variant: `ui-md`, className: H.label, children: e }),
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
  let { t: f } = P(`settings`),
    m = (0, R.useId)(),
    h = `${m}-label`,
    _ = n ?? t,
    v = _ ? `${m}-description` : void 0,
    y = typeof a == `function` ? a({ labelId: h, descriptionId: v }) : a;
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
                  (0, U.jsx)(p, {
                    as: `span`,
                    variant: `ui-md`,
                    color: `primary`,
                    id: h,
                    children: e,
                  }),
                  i &&
                    (0, U.jsx)(`span`, {
                      className: G.labelIcon,
                      "aria-hidden": `true`,
                      children: i,
                    }),
                  r &&
                    (0, U.jsx)(g, {
                      content: r,
                      children: (0, U.jsx)(`button`, {
                        type: `button`,
                        className: G.infoIcon,
                        "aria-label": f(`info.moreInfo`),
                        children: (0, U.jsx)(te, { width: 20, height: 20 }),
                      }),
                    }),
                ],
              })
            : (0, U.jsx)(p, { as: `span`, variant: `ui-md`, color: `primary`, id: h, children: e }),
          n
            ? (0, U.jsx)(`span`, { id: v, children: n })
            : t &&
              (0, U.jsx)(p, {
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
function Ce({
  heading: e,
  headingStyle: t = `eyebrow`,
  children: n,
  className: r,
  "data-testid": i,
}) {
  let a = R.Children.toArray(n).filter(Boolean);
  return (0, U.jsxs)(`div`, {
    className: [q.section, r ?? ``].filter(Boolean).join(` `),
    "data-component": `SettingsSection`,
    "data-testid": i,
    children: [
      e &&
        (0, U.jsx)(p, {
          as: `h3`,
          variant: t === `heading` ? `heading-sm` : `eyebrow-sm`,
          color: t === `heading` ? `primary` : `secondary`,
          className: q.heading,
          children: e,
        }),
      a.map((e, t) =>
        (0, U.jsxs)(
          `div`,
          { className: q.item, children: [t > 0 && (0, U.jsx)(f, { className: q.divider }), e] },
          `row-${t}`,
        ),
      ),
    ],
  });
}
function we() {
  let e = N(),
    t = se();
  return (
    (0, R.useEffect)(() => {
      ce();
    }, []),
    t !== !1 || (e !== `Windows` && e !== `Linux`)
  );
}
var Te = `default`,
  J = [Te, `store`, `library`, `develop`, `fab`],
  Ee = J.filter((e) => e === "default" || a(e)),
  De = `store`;
function Oe(e) {
  return e === "default" ? null : u(e);
}
function ke(e) {
  return s(e) ?? `default`;
}
function Ae() {
  let { t: e } = P([`settings`, `app`]);
  return (0, R.useCallback)(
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
function je() {
  let { t: e, i18n: t } = P(`settings`),
    n = xe(),
    r = Ae(),
    i = Se(),
    [a, o] = (0, R.useState)(() => I.find((e) => e === t.language) ?? `en`),
    s = (0, R.useCallback)(
      (e) => {
        let t = i.find((t) => t === e);
        t && (o(t), de(t));
      },
      [i],
    ),
    c = V(`defaultMainTab`),
    l = ge(),
    u = l === `allowed` ? J : Ee,
    f = V(`startOnBoot`),
    p = V(`minimizeToTray`),
    m = we(),
    h = d(null),
    g = V(`verboseLogs`),
    _ = (0, R.useCallback)(
      async (e) => {
        if (await p.setValue(e))
          try {
            await me(`set_minimize_to_tray`, { enabled: e });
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
    y = ke(c.value),
    b = u.includes(y) ? y : Te;
  return (0, U.jsxs)(Ce, {
    heading: e(`nav.general`),
    "data-testid": `settings-general-section`,
    children: [
      (0, U.jsx)(K, {
        id: `language`,
        label: e(`language.title`),
        "data-testid": E.settingsPage.languageDropdown,
        children: ({ labelId: e }) =>
          (0, U.jsx)(pe, {
            trigger: (0, U.jsx)(W, { label: F[a] }),
            matchTriggerWidth: !0,
            items: i.map((e) => ({ value: e, label: F[e] })),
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
            : (0, U.jsx)(pe, {
                trigger: (0, U.jsx)(W, { label: r(b) }),
                matchTriggerWidth: !0,
                items: u.map((e) => ({ value: e, label: r(e), dividerBefore: e === De })),
                onSelect: (e) => {
                  let t = u.find((t) => t === e);
                  t && c.setValue(Oe(t));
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
          (0, U.jsx)(v, {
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
        ? (0, U.jsx)(K, {
            id: `keep-running`,
            label: e(`general.minimizeToTray`),
            description: e(
              n ? `general.minimizeToTrayDescriptionMac` : `general.minimizeToTrayDescription`,
            ),
            "data-testid": E.settingsPage.minimizeToTrayToggle,
            children: ({ labelId: e, descriptionId: t }) =>
              (0, U.jsx)(v, {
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
        ? (0, U.jsx)(K, {
            id: `cloud-saves`,
            label: e(`general.cloudSaves`),
            description: e(`general.cloudSavesDescription`),
            "data-testid": E.settingsPage.cloudSavesToggle,
            children: ({ labelId: e, descriptionId: t }) =>
              (0, U.jsx)(v, {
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
          (0, U.jsx)(v, {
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
var Me = t(() =>
    w(
      () => import(`./settingsPaneNavigation.js`).then((e) => e.t),
      __vite__mapDeps([
        4, 1, 5, 2, 3, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 54,
      ]),
    ),
  ),
  Ne = t(() =>
    w(
      () => import(`./settingsPaneNotifications.js`),
      __vite__mapDeps([
        55, 1, 5, 2, 3, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53,
      ]),
    ),
  ),
  Pe = t(() =>
    w(
      () => import(`./settingsPaneLibrary.js`),
      __vite__mapDeps([
        56, 1, 5, 2, 3, 6, 7, 8, 9, 10, 13, 14, 18, 19, 20, 21, 11, 12, 15, 16, 17, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 57, 58,
      ]),
    ),
  ),
  Fe = t(() =>
    w(
      () => import(`./settingsPaneDownloads.js`),
      __vite__mapDeps([
        59, 1, 5, 2, 3, 6, 7, 8, 9, 10, 38, 13, 14, 25, 18, 19, 20, 21, 40, 60, 39, 11, 12, 15, 16,
        17, 22, 23, 24, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 41, 42, 0, 43, 44, 45, 46,
        47, 48, 49, 50, 51, 52, 53, 61,
      ]),
    ),
  ),
  Ie = t(() =>
    w(
      () => import(`./settingsPaneSystem.js`),
      __vite__mapDeps([
        62, 1, 5, 2, 3, 6, 7, 8, 9, 10, 13, 14, 11, 12, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53,
      ]),
    ),
  ),
  Le = t(() =>
    w(
      () => import(`./settingsPaneAbout.js`),
      __vite__mapDeps([
        63, 1, 11, 12, 5, 2, 3, 6, 7, 8, 9, 10, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 64,
      ]),
    ),
  ),
  Re = t(() =>
    w(
      () => import(`./settingsPaneEgStaff.js`),
      __vite__mapDeps([
        65, 1, 5, 2, 3, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 66, 67,
      ]),
    ),
  ),
  ze = t(() =>
    w(
      () => import(`./settingsPaneLdFlags.js`),
      __vite__mapDeps([68, 1, 5, 2, 3, 6, 7, 8, 9, 10, 13, 14, 37, 20, 21, 69]),
    ),
  ),
  Be = t(() =>
    w(
      () => import(`./settingsPaneAdvancedPerformance.js`),
      __vite__mapDeps([
        70, 1, 18, 2, 3, 7, 6, 8, 13, 14, 19, 20, 21, 5, 9, 10, 11, 12, 15, 16, 17, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 71,
      ]),
    ),
  ),
  Ve = t(() =>
    w(
      () => import(`./settingsPaneV1Migration.js`),
      __vite__mapDeps([
        72, 1, 11, 12, 5, 2, 3, 6, 7, 8, 9, 10, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 57, 73,
      ]),
    ),
  ),
  He = t(() =>
    w(
      () => import(`./settingsPaneReleaseNotes.js`),
      __vite__mapDeps([
        74, 11, 1, 12, 5, 2, 3, 6, 7, 8, 9, 10, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53,
      ]),
    ),
  ),
  Ue = t(() =>
    w(
      () => import(`./settingsPaneFeedbackHistory.js`),
      __vite__mapDeps([
        75, 1, 11, 12, 5, 2, 3, 6, 7, 8, 9, 10, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 0, 43, 44, 45, 46, 47,
        48, 49, 50, 51, 52, 53, 76,
      ]),
    ),
  ),
  We = [
    [`navigation`, Me],
    [`notifications`, Ne],
    [`library`, Pe],
    [`downloads`, Fe],
    [`system`, Ie],
    [`about`, Le],
    [`egStaff`, Re],
    [`ldFlags`, ze],
    [`advancedPerf`, Be],
    [`v1Migration`, Ve],
    [`releaseNotes`, He],
    [`feedbackHistory`, Ue],
  ];
function Ge() {
  for (let [e, t] of We)
    t.preload().catch((t) => {
      T(`warn`, `Settings.PanePreloadFailed`, `settings pane preload failed: ${e}`, {
        ...j(t),
        context: { pane: e, error: t },
      });
    });
}
function Ke() {
  return N() === `Linux`;
}
function qe() {
  return Ke();
}
function Je({ onNavigate: e }) {
  let { t } = P([`settings`, `whatsNew`, `feedback`, `importScan`, `externalLibrary`]),
    [n, r] = (0, R.useState)(``),
    [a, s] = (0, R.useState)(-1),
    [c, u] = (0, R.useState)(null),
    d = t,
    { eligible: f } = l(),
    p = qe(),
    m = we(),
    h = oe((e) => e.phase === `authenticated`),
    g = _e(o, !1),
    _ = (0, R.useMemo)(() => {
      let e = new Set();
      return (
        f || e.add(`egStaff`),
        p || e.add(`system`),
        i(n, d).filter(
          (t) =>
            !e.has(t.pane) &&
            (m || t.id !== `keep-running`) &&
            (h || t.id !== `manual-applications`) &&
            (g || t.id !== `whats-new`),
        )
      );
    }, [n, d, f, p, m, h, g]),
    v = n.trim().length > 0;
  (0, R.useEffect)(() => s(-1), [n]);
  let y = (0, R.useRef)(null);
  (0, R.useEffect)(() => {
    if (!v) return;
    let e = (e) => {
      y.current?.contains(e.target) || r(``);
    };
    return (
      document.addEventListener(`pointerdown`, e),
      () => document.removeEventListener(`pointerdown`, e)
    );
  }, [v]);
  let b = (0, R.useCallback)(
    (t) => {
      e(t.pane), r(``), u(t.id);
    },
    [e],
  );
  return {
    containerRef: y,
    query: n,
    setQuery: r,
    results: _,
    isOpen: v,
    activeIndex: a,
    setActiveIndex: s,
    onKeyDown: (0, R.useCallback)(
      (e) => {
        if (v) {
          if (e.key === `ArrowDown` || e.key === `ArrowUp`) {
            if ((e.preventDefault(), _.length === 0)) return;
            let t = e.key === `ArrowDown` ? 1 : -1;
            s((e) => (e < 0 ? (t > 0 ? 0 : _.length - 1) : (e + t + _.length) % _.length));
          } else if (e.key === `Enter`) {
            let t = _[a] ?? (_.length === 1 ? _[0] : void 0);
            t && (e.preventDefault(), b(t));
          } else e.key === `Escape` && (e.preventDefault(), e.stopPropagation(), r(``));
        }
      },
      [v, _, a, b],
    ),
    jumpTo: b,
    pendingTarget: c,
    clearPendingTarget: (0, R.useCallback)(() => u(null), []),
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
function Ye({ results: e, activeIndex: t, onSelect: n, onHover: r }) {
  let { t: i } = P(`settings`);
  return e.length === 0
    ? (0, U.jsx)(`div`, {
        className: X.results,
        "data-testid": E.settingsPage.searchResults,
        children: (0, U.jsx)(`p`, {
          className: X.empty,
          role: `status`,
          "data-testid": E.settingsPage.searchNoResults,
          children: (0, U.jsx)(p, {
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
                (0, U.jsx)(p, {
                  as: `span`,
                  variant: `ui-md`,
                  color: `primary`,
                  className: X.label,
                  children: e.label,
                }),
                (0, U.jsx)(p, {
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
function Xe({ items: e, active: t, onSelect: n, className: r }) {
  let i = (0, R.useRef)(null),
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
        _,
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
            (0, U.jsx)(p, { as: `span`, variant: `ui-md`, className: Z.label, children: r }),
          ],
        },
        e,
      );
    }),
  });
}
var Ze = { sidebar: `VszBkpUZ`, searchArea: `Chat2ASC` };
function Qe({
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
  return (0, U.jsxs)(`div`, {
    className: [Ze.sidebar, f ?? ``].filter(Boolean).join(` `),
    children: [
      (0, U.jsxs)(`div`, {
        className: Ze.searchArea,
        ref: d,
        children: [
          (0, U.jsx)(m, {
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
          o && (0, U.jsx)(Ye, { results: a, activeIndex: s, onSelect: l, onHover: u }),
        ],
      }),
      (0, U.jsx)(Xe, { items: e, active: t, onSelect: n }),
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
  let { t: r } = P(`common`),
    i = (0, R.useRef)(null);
  return (
    (0, R.useEffect)(() => {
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
              (0, U.jsx)(p, {
                as: `span`,
                variant: `ui-md`,
                color: `primary`,
                children: r(`actions.back`),
              }),
            ],
          }),
        }),
        (0, U.jsx)(p, {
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
var $e = 120,
  et = {
    releaseNotes: `release-notes`,
    feedbackHistory: `feedback-history`,
    ldFlags: `launchdarkly-configs`,
    advancedPerformance: `advanced-performance`,
    v1Migration: `v1-migration`,
  },
  tt = `[data-slot="control"] button`;
function nt({
  isOpen: e,
  onClose: t,
  initialPane: i = `general`,
  initialTarget: a = null,
  onPaneChange: o,
}) {
  let { t: s } = P([`settings`, `whatsNew`, `feedback`]),
    [u, d] = (0, R.useState)(i),
    f = (0, R.useCallback)(
      (e) => {
        d(e), o?.(e);
      },
      [o],
    ),
    p = (0, R.useRef)(null),
    [m, g] = (0, R.useState)(null),
    _ = N(),
    v = _ !== null && _ !== `Windows`;
  (0, R.useEffect)(() => {
    v && g((e) => (e === `advancedPerformance` ? null : e));
  }, [v]);
  let x = Je({
      onNavigate: (e) => {
        g(null), f(e);
      },
    }),
    S = (0, R.useCallback)((e) => p.current?.querySelector(`#${CSS.escape(e)}`) ?? null, []),
    C = (0, R.useCallback)(
      (e) => {
        let t = S(e);
        t &&
          (t.scrollIntoView({ block: `center`, behavior: `smooth` }),
          t.classList.remove(G.flash),
          t.offsetWidth,
          t.classList.add(G.flash));
      },
      [S],
    ),
    w = (0, R.useCallback)(
      (e, t) => {
        let n = 0,
          r = 0,
          i = () => {
            (n += 1),
              S(e)
                ? t()
                : n >= $e
                  ? (T(
                      `warn`,
                      `Settings.RowWaitTimedOut`,
                      `settings row ${e} never rendered within ${$e} frames`,
                      { context: { row_id: e, frames: n } },
                    ),
                    t())
                  : (r = requestAnimationFrame(i));
          };
        return (r = requestAnimationFrame(i)), () => cancelAnimationFrame(r);
      },
      [S],
    ),
    E = (0, R.useRef)(null),
    D = (0, R.useCallback)(() => {
      (E.current = m), g(null);
    }, [m]);
  (0, R.useEffect)(() => {
    if (!x.pendingTarget) return;
    let e = x.pendingTarget;
    return w(e, () => {
      x.clearPendingTarget(), C(e);
    });
  }, [x.pendingTarget, x.clearPendingTarget, C, w]),
    (0, R.useEffect)(() => {
      if (e && a) return w(a, () => C(a));
    }, [e, a, C, w]),
    (0, R.useEffect)(() => {
      if (e) return n(Ge);
    }, [e]);
  let { eligible: O, settled: oe } = l(),
    k = qe(),
    A = O || (u === `egStaff` && !oe),
    j = u === `egStaff` && !A ? `general` : u,
    M = O || (m !== `ldFlags` && m !== `advancedPerformance` && m !== `v1Migration`) ? m : null;
  (0, R.useEffect)(() => {
    if (m === M) return;
    g(null);
    let e = document.activeElement;
    (e === document.body || p.current?.contains(e)) &&
      p.current
        ?.closest(`[role="dialog"]`)
        ?.querySelector(`[role="tab"][aria-selected="true"]`)
        ?.focus();
  }, [m, M]),
    (0, R.useEffect)(() => {
      p.current && (p.current.scrollTop = 0);
    }, [j, M]),
    (0, R.useEffect)(() => {
      let e = E.current;
      (E.current = null),
        m === null &&
          e !== null &&
          (
            S(et[e])?.querySelector(tt) ??
            p.current
              ?.closest(`[role="dialog"]`)
              ?.querySelector(`[role="tab"][aria-selected="true"]`)
          )?.focus();
    }, [m, S]);
  let { entries: se, ready: ce } = c(`history`, null),
    le = [
      { id: `general`, label: s(`settings:nav.general`), Icon: ne },
      { id: `navigation`, label: s(`settings:nav.navigation`), Icon: y },
      { id: `notifications`, label: s(`settings:nav.notifications`), Icon: re },
      { id: `library`, label: s(`settings:nav.library`), Icon: b },
      { id: `downloads`, label: s(`settings:nav.downloads`), Icon: ee },
      ...(k ? [{ id: `system`, label: s(`settings:nav.system`), Icon: ie }] : []),
      { id: `about`, label: s(`settings:nav.about`), Icon: te },
      ...(A ? [{ id: `egStaff`, label: s(`settings:nav.debug`), Icon: ae }] : []),
    ];
  return (0, U.jsx)(h, {
    isOpen: e,
    onClose: t,
    title: s(`settings:title`),
    size: `xl`,
    variant: `spacious`,
    "data-testid": `settings-modal`,
    children: (0, U.jsxs)(`div`, {
      className: Y.layout,
      children: [
        (0, U.jsx)(Qe, {
          items: le,
          active: j,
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
          className: Y.rail,
        }),
        (0, U.jsx)(`div`, {
          ref: p,
          className: Y.panel,
          role: `tabpanel`,
          id: `settings-panel-${j}`,
          "aria-labelledby": `settings-tab-${j}`,
          children: (0, U.jsx)(
            r,
            {
              children: (0, U.jsxs)(R.Suspense, {
                fallback: null,
                children: [
                  M === `releaseNotes` &&
                    (0, U.jsx)($, {
                      title: s(`whatsNew:releaseNotes`),
                      onBack: D,
                      children: (0, U.jsx)(He, { entries: se, loading: !ce, embedded: !0 }),
                    }),
                  M === `feedbackHistory` &&
                    (0, U.jsx)($, {
                      title: s(`feedback:history.settingLabel`),
                      onBack: D,
                      children: (0, U.jsx)(Ue, { onClose: D, embedded: !0 }),
                    }),
                  M === `ldFlags` &&
                    (0, U.jsx)($, {
                      title: s(`settings:developer.launchDarklyConfigs`),
                      onBack: D,
                      children: (0, U.jsx)(ze, {}),
                    }),
                  M === `advancedPerformance` &&
                    (0, U.jsx)($, {
                      title: s(`settings:performanceProfile.advancedOptions.modalTitle`),
                      onBack: D,
                      children: (0, U.jsx)(Be, {}),
                    }),
                  M === `v1Migration` &&
                    (0, U.jsx)($, {
                      title: s(`settings:developer.v1Migration.heading`),
                      onBack: D,
                      children: (0, U.jsx)(Ve, {}),
                    }),
                  M === null &&
                    (0, U.jsxs)(U.Fragment, {
                      children: [
                        j === `general` && (0, U.jsx)(je, {}),
                        j === `navigation` && (0, U.jsx)(Me, {}),
                        j === `notifications` && (0, U.jsx)(Ne, {}),
                        j === `library` && (0, U.jsx)(Pe, {}),
                        j === `downloads` && (0, U.jsx)(Fe, {}),
                        j === `system` && k && (0, U.jsx)(Ie, {}),
                        j === `egStaff` &&
                          O &&
                          (0, U.jsx)(Re, {
                            onViewLdFlags: () => g(`ldFlags`),
                            onViewAdvancedPerformance: () => g(`advancedPerformance`),
                            onViewV1Migration: () => g(`v1Migration`),
                          }),
                        j === `about` &&
                          (0, U.jsx)(Le, {
                            onViewReleaseNotes: () => g(`releaseNotes`),
                            onViewFeedbackHistory: () => g(`feedbackHistory`),
                          }),
                      ],
                    }),
                ],
              }),
            },
            `${j}:${M ?? ``}`,
          ),
        }),
      ],
    }),
  });
}
export { nt as SettingsModal, V as a, W as i, Ce as n, K as r, Ke as t };
//# sourceMappingURL=SettingsModal.js.map
