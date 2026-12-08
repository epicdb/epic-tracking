import { r as e } from "./rolldown-runtime.js";
import {
  $r as t,
  Er as n,
  Ir as r,
  Lr as i,
  Mr as a,
  Nr as o,
  Rr as s,
  Zr as c,
  ei as l,
  lr as u,
  ni as d,
  tt as f,
  zr as p,
} from "./main.js";
import { L as m, M as h, N as g, b as _, j as v } from "./eds.js";
import { Gt as ee } from "./icons.js";
import { t as te } from "./useByteFormatters.js";
import { t as ne } from "./useFeatureFlag.js";
import { S as re, c as y, n as b, x as ie } from "./global.js";
import { F as x, L as S, Nt as C, Pt as w, Q as T, Z as ae, lt as E } from "./notificationStore.js";
import { n as D } from "./ipc.js";
import { B as O } from "./EdsViewModeSelect.js";
import { n as k } from "./bindings.js";
import { n as oe, r as A } from "./SettingsModal.js";
import { r as j } from "./unwrapResult.js";
var M = e(re(), 1),
  N = {
    versionLine: `_5kYS1ZeC`,
    updateAvailable: `DHw5w61b`,
    cacheControl: `iFyl7s-U`,
    cacheSize: `Qt1TKOdW`,
    copyable: `k2K35gTl`,
  };
function P(e) {
  return `\u2068${e}\u2069`;
}
var F = `prod`;
function se(e, t) {
  switch (t.kind) {
    case `sessionToken`:
      return t.environment === F
        ? e(`about.removeLauncherData.removed.sessionToken`)
        : e(`about.removeLauncherData.removed.sessionTokenEnvironment`, {
            environment: `\u2066${t.environment}\u2069`,
          });
    case `proofOfPossessionKey`:
      return e(`about.removeLauncherData.removed.proofOfPossessionKey`);
  }
}
function I(e, t) {
  switch (t.kind) {
    case `dataRoot`:
      return e(`about.removeLauncherData.removed.dataRoot`);
    case `artCaches`:
      return e(`about.removeLauncherData.removed.artCaches`);
    case `browserData`:
      return e(`about.removeLauncherData.removed.browserData`);
    case `appPreferences`:
      return e(`about.removeLauncherData.removed.appPreferences`);
    case `fabLibrary`:
      return e(`about.removeLauncherData.removed.fabLibrary`);
    case `autostartEntry`:
      return e(`about.removeLauncherData.removed.autostartEntry`);
    case `credential`:
      return se(e, t.credential);
  }
}
function ce(e, t) {
  switch (t) {
    case `isolatedRun`:
      return e(`about.removeLauncherData.kept.isolatedRun`);
    case `outsideDataRoot`:
      return e(`about.removeLauncherData.kept.outsideDataRoot`);
  }
}
function L(e, t) {
  switch (t.kind) {
    case `fabLibrary`:
      return e(`about.removeLauncherData.content.fabLibrary`);
    case `compatPrefix`:
      return e(`about.removeLauncherData.content.compatPrefix`, { title: P(t.title) });
    case `orphanCompatPrefix`:
      return e(`about.removeLauncherData.content.orphanCompatPrefix`, { folder: P(t.title) });
    case `game`:
    case `engine`:
    case `app`:
      return t.title;
  }
}
function R(e, t) {
  switch (t.kind) {
    case `gameRunning`:
      return e(`about.removeLauncherData.refusal.gameRunning`, { title: P(t.title) });
    case `editorRunning`:
      return e(`about.removeLauncherData.refusal.editorRunning`, { title: P(t.title) });
    case `savesSyncing`:
      return e(`about.removeLauncherData.refusal.savesSyncing`, { title: P(t.title) });
    case `isolatedOnDefaultRoot`:
      return e(`about.removeLauncherData.refusal.isolatedOnDefaultRoot`);
    case `sweepRunning`:
      return e(`about.removeLauncherData.refusal.sweepRunning`);
  }
}
function le(e) {
  if (e.kind === `isolatedOnDefaultRoot` || e.kind === `sweepRunning`) return e.kind;
  let { namespaceId: t, itemId: n, appName: r } = e.appId;
  return `${e.kind}:${t}:${n}:${r}`;
}
var z = {
    body: `r4UdFNv8`,
    block: `nzFUZhTs`,
    text: `r2B4soI0`,
    list: `ftQndHdQ`,
    keptContent: `_0YzAJcDC`,
    item: `WQUOfqbQ`,
    itemHeader: `_7niINHt2`,
    itemTitle: `OnHnBoji`,
    itemSize: `VsdZwVAZ`,
    machineText: `-Zy4VER4`,
  },
  B = ie();
function V({ children: e }) {
  return (0, B.jsx)(u, { dir: `ltr`, className: z.machineText, children: e });
}
function H({ packageRemoval: e, testId: t }) {
  let { t: n } = O(`settings`);
  return (0, B.jsxs)(`div`, {
    className: z.block,
    "data-testid": t,
    "data-kind": e.kind,
    children: [
      (0, B.jsx)(m, {
        as: `p`,
        variant: `body-md`,
        color: `secondary`,
        className: z.text,
        children:
          e.kind === `debCommand`
            ? n(`about.removeLauncherData.packageRemoval.deb`)
            : n(`about.removeLauncherData.packageRemoval.appImage`),
      }),
      (0, B.jsx)(m, {
        as: `p`,
        variant: `code`,
        className: z.text,
        children: (0, B.jsx)(V, { children: e.kind === `debCommand` ? e.command : e.path }),
      }),
    ],
  });
}
var U = b.settingsPage;
function W({ error: e }) {
  let { t } = O(`errors`);
  return (0, B.jsx)(m, {
    as: `p`,
    variant: `body-md`,
    color: `critical`,
    role: `alert`,
    className: z.text,
    "data-testid": U.removeLauncherDataError,
    "data-error-code": x(e) ? e.code : void 0,
    children: S(e, t),
  });
}
function G({ item: e }) {
  let { t } = O(`settings`),
    n = e.path ?? e.entryName;
  return (0, B.jsxs)(B.Fragment, {
    children: [
      (0, B.jsx)(m, { as: `span`, variant: `body-md`, children: I(t, e.kind) }),
      n !== null &&
        (0, B.jsx)(m, {
          as: `span`,
          variant: `body-sm`,
          color: `secondary`,
          children: (0, B.jsx)(V, { children: n }),
        }),
    ],
  });
}
function ue({ state: e }) {
  let { t } = O([`settings`, `app`, `common`]),
    { t: n } = O(`settings`),
    r = te(),
    i = (0, M.useId)(),
    a = (0, M.useId)(),
    { isOpen: o, pending: s, preview: c } = e;
  (0, M.useEffect)(() => {
    if (!o) return;
    let e = setTimeout(() => document.getElementById(a)?.focus(), 0);
    return () => clearTimeout(e);
  }, [o, a]),
    (0, M.useEffect)(() => {
      s && document.getElementById(i)?.closest(`[role="dialog"]`)?.focus();
    }, [s, i]);
  let l = c?.content ?? [];
  return (0, B.jsx)(_, {
    isOpen: o,
    onClose: e.cancel,
    title: t(`settings:about.removeLauncherData.dialog.title`),
    showCloseButton: !1,
    "aria-describedby": i,
    "data-testid": U.removeLauncherDataDialog,
    "data-state": e.phase,
    variant: `v2`,
    titleGap: `sm`,
    size: `md`,
    footer: (0, B.jsxs)(v, {
      children: [
        (0, B.jsx)(g, {
          type: `button`,
          variant: `secondary`,
          id: a,
          disabled: s,
          onClick: e.cancel,
          "data-testid": U.removeLauncherDataCancel,
          children: t(`common:actions.cancel`),
        }),
        (0, B.jsx)(g, {
          type: `button`,
          variant: `danger`,
          loading: s,
          disabled: !e.canConfirm,
          onClick: e.confirm,
          "data-testid": U.removeLauncherDataQuit,
          children: t(`settings:about.removeLauncherData.dialog.confirmExit`),
        }),
      ],
    }),
    children: (0, B.jsxs)(`div`, {
      className: z.body,
      children: [
        (0, B.jsx)(m, {
          as: `p`,
          variant: `body-md`,
          color: `secondary`,
          id: i,
          className: z.text,
          children: t(`settings:about.removeLauncherData.dialog.intro`),
        }),
        e.previewLoading &&
          (0, B.jsx)(m, {
            as: `p`,
            variant: `body-md`,
            color: `secondary`,
            role: `status`,
            className: z.text,
            "data-testid": U.removeLauncherDataLoading,
            children: t(`settings:about.removeLauncherData.loading`),
          }),
        e.previewError !== null && (0, B.jsx)(W, { error: e.previewError }),
        c &&
          c.refusals.length > 0 &&
          (0, B.jsx)(`ul`, {
            className: z.list,
            role: `alert`,
            children: c.refusals.map((e) =>
              (0, B.jsx)(
                `li`,
                {
                  "data-testid": U.removeLauncherDataRefusal,
                  "data-refusal": e.kind,
                  children: (0, B.jsx)(m, {
                    as: `span`,
                    variant: `body-md`,
                    color: `warning`,
                    children: R(n, e),
                  }),
                },
                le(e),
              ),
            ),
          }),
        c &&
          (0, B.jsxs)(`section`, {
            className: z.block,
            "aria-labelledby": `${i}-removed`,
            children: [
              (0, B.jsx)(m, {
                as: `h3`,
                variant: `ui-md`,
                weight: `bold`,
                id: `${i}-removed`,
                className: z.text,
                children: t(`settings:about.removeLauncherData.dialog.removedHeading`),
              }),
              (0, B.jsx)(`ul`, {
                className: z.list,
                "data-testid": U.removeLauncherDataRemovedList,
                children: c.removed.map((e, t) =>
                  (0, B.jsx)(
                    `li`,
                    {
                      className: z.item,
                      "data-kind": e.kind.kind,
                      children: (0, B.jsx)(G, { item: e }),
                    },
                    t,
                  ),
                ),
              }),
            ],
          }),
        c &&
          c.kept.length > 0 &&
          (0, B.jsxs)(`section`, {
            className: z.block,
            "aria-labelledby": `${i}-kept`,
            children: [
              (0, B.jsx)(m, {
                as: `h3`,
                variant: `ui-md`,
                weight: `bold`,
                id: `${i}-kept`,
                className: z.text,
                children: t(`settings:about.removeLauncherData.dialog.keptHeading`),
              }),
              (0, B.jsx)(`ul`, {
                className: z.list,
                "data-testid": U.removeLauncherDataKeptList,
                children: c.kept.map((e, t) =>
                  (0, B.jsxs)(
                    `li`,
                    {
                      className: z.item,
                      "data-kind": e.item.kind.kind,
                      "data-reason": e.reason,
                      children: [
                        (0, B.jsx)(G, { item: e.item }),
                        (0, B.jsx)(m, {
                          as: `span`,
                          variant: `body-sm`,
                          color: `secondary`,
                          children: ce(n, e.reason),
                        }),
                      ],
                    },
                    t,
                  ),
                ),
              }),
            ],
          }),
        l.length > 0 &&
          (0, B.jsxs)(`section`, {
            className: z.block,
            "aria-labelledby": `${i}-content`,
            children: [
              (0, B.jsx)(m, {
                as: `h3`,
                variant: `ui-md`,
                weight: `bold`,
                id: `${i}-content`,
                className: z.text,
                children: t(`settings:about.removeLauncherData.dialog.contentHeading`),
              }),
              (0, B.jsx)(h, {
                checked: e.deleteContent,
                onClick: () => e.setDeleteContent(!e.deleteContent),
                label: t(`settings:about.removeLauncherData.removeContent`),
                buttonProps: { disabled: s },
                "data-testid": U.removeLauncherDataContentCheckbox,
              }),
              !e.deleteContent &&
                (0, B.jsx)(m, {
                  as: `p`,
                  variant: `body-md`,
                  color: `secondary`,
                  className: z.text,
                  "data-testid": U.removeLauncherDataKeptNote,
                  children: t(`settings:about.removeLauncherData.keptNote`, {
                    appName: t(`app:brand.launcher`),
                  }),
                }),
              (0, B.jsx)(`ul`, {
                className: e.deleteContent ? z.list : `${z.list} ${z.keptContent}`,
                "data-testid": U.removeLauncherDataContentList,
                "data-state": e.deleteContent ? `deleted` : `kept`,
                children: l.map((e) =>
                  (0, B.jsxs)(
                    `li`,
                    {
                      className: z.item,
                      "data-kind": e.kind,
                      children: [
                        (0, B.jsxs)(`span`, {
                          className: z.itemHeader,
                          children: [
                            (0, B.jsx)(m, {
                              as: `span`,
                              variant: `body-md`,
                              className: z.itemTitle,
                              children: L(n, e),
                            }),
                            e.sizeBytes !== null &&
                              (0, B.jsx)(m, {
                                as: `span`,
                                variant: `body-sm`,
                                color: `secondary`,
                                className: z.itemSize,
                                children: r(e.sizeBytes),
                              }),
                          ],
                        }),
                        (0, B.jsx)(m, {
                          as: `span`,
                          variant: `body-sm`,
                          color: `secondary`,
                          children: (0, B.jsx)(V, { children: e.path }),
                        }),
                      ],
                    },
                    e.path,
                  ),
                ),
              }),
            ],
          }),
        c?.packageRemoval &&
          (0, B.jsx)(H, {
            packageRemoval: c.packageRemoval,
            testId: U.removeLauncherDataPackageLine,
          }),
        e.removalError !== null && (0, B.jsx)(W, { error: e.removalError }),
      ],
    }),
  });
}
var K = [`launcherDataRemovalPreview`],
  de = 2e3;
function q(e) {
  return x(e) ? e.code : void 0;
}
function fe() {
  let e = E(),
    [t, n] = (0, M.useState)(!1),
    [r, i] = (0, M.useState)(!1),
    a = T({
      queryKey: K,
      queryFn: async () => {
        try {
          let e = await j(k.getLauncherDataRemovalPreview());
          return (
            y(`debug`, `Settings.LauncherDataPreviewRead`, `remove launcher data preview read`, {
              context: {
                refusals: e.refusals.map((e) => e.kind).join(`,`),
                removed: e.removed.length,
                content: e.content.length,
              },
            }),
            e
          );
        } catch (e) {
          throw (
            (y(
              `warn`,
              `Settings.LauncherDataPreviewFailed`,
              `remove launcher data preview failed`,
              { ...w(e), context: { error: C(e) } },
            ),
            e)
          );
        }
      },
      enabled: t,
      staleTime: 0,
      gcTime: 0,
      retry: !1,
      refetchOnWindowFocus: !1,
      refetchInterval: (e) => (t && (e.state.data?.refusals.length ?? 0) > 0 ? de : !1),
      meta: { errorReported: !0 },
    }),
    o = ae({
      mutationFn: (e) => j(k.removeLauncherData(e, `remove_launcher_data`)),
      meta: { errorReported: !0 },
      onError: (t, n) => {
        y(`warn`, `Settings.LauncherDataRemovalFailed`, `remove launcher data failed`, {
          ...w(t),
          context: { error: C(t), deleteContent: n },
        }),
          q(t) === `LAUNCHER_DATA_REMOVAL_REFUSED` && e.invalidateQueries({ queryKey: K });
      },
    }),
    { reset: s, mutate: c } = o,
    l = o.isPending || o.isSuccess,
    u = (0, M.useCallback)(() => {
      e.removeQueries({ queryKey: K }), s(), i(!1), n(!0);
    }, [e, s]),
    d = (0, M.useCallback)(() => {
      l || n(!1);
    }, [l]),
    f = a.data,
    p = f !== void 0 && f.refusals.length === 0 && !l,
    m = r && (f?.content.length ?? 0) > 0,
    h = (0, M.useCallback)(() => {
      p && c(m);
    }, [p, c, m]),
    g = o.error !== null && q(o.error) !== `LAUNCHER_DATA_REMOVAL_REFUSED` ? o.error : null;
  return {
    isOpen: t,
    phase: o.isSuccess
      ? `ending`
      : o.isPending
        ? `running`
        : f === void 0
          ? `loading`
          : f.refusals.length > 0
            ? `refused`
            : `ready`,
    open: u,
    cancel: d,
    preview: f,
    previewLoading: t && f === void 0 && a.isFetching,
    previewError: a.error,
    deleteContent: m,
    setDeleteContent: i,
    canConfirm: p,
    confirm: h,
    pending: l,
    removalError: g,
  };
}
function pe() {
  let { t: e } = O(`settings`),
    t = fe();
  return (0, B.jsxs)(B.Fragment, {
    children: [
      (0, B.jsx)(A, {
        id: `remove-launcher-data`,
        label: e(`about.removeLauncherData.title`),
        description: e(`about.removeLauncherData.description`),
        children: ({ labelId: n, descriptionId: r }) => {
          let i = `${n}-action`;
          return (0, B.jsx)(g, {
            variant: `secondary`,
            size: `md`,
            id: i,
            "aria-labelledby": `${n} ${i}`,
            "aria-describedby": r,
            "aria-haspopup": `dialog`,
            onClick: t.open,
            "data-testid": b.settingsPage.removeLauncherDataButton,
            children: e(`about.removeLauncherData.action`),
          });
        },
      }),
      (0, B.jsx)(ue, { state: t }),
    ],
  });
}
var J = [`cache-size`];
function me() {
  let e = E(),
    t = T({
      queryKey: J,
      queryFn: () => D(`get_cache_size`),
      staleTime: 0,
      gcTime: 0,
      refetchOnWindowFocus: !1,
      retry: !1,
    }),
    [n, r] = (0, M.useState)(`idle`),
    i = (0, M.useCallback)(async () => {
      r(`clearing`);
      try {
        await D(`clear_caches`);
      } catch (t) {
        y(`warn`, `Settings.CacheClearFailed`, `Clearing the caches failed`, {
          ...w(t),
          context: { error: t },
        }),
          r(`error`),
          e.invalidateQueries({ queryKey: J });
        return;
      }
      try {
        await d();
      } catch (t) {
        y(
          `warn`,
          `Settings.CacheClearRelaunchFailed`,
          `Failed to relaunch after clearing the caches`,
          { ...w(t), context: { error: t } },
        ),
          r(`error`),
          e.invalidateQueries({ queryKey: J });
      }
    }, [e]);
  return {
    bytes: typeof t.data == `number` ? t.data : void 0,
    measuring: t.isPending,
    clear: i,
    status: n,
    disabled: n === `clearing` || t.isFetching,
  };
}
function he() {
  D(`open_logs_folder`).catch((e) => {
    y(`warn`, `Settings.LogsFolderOpenFailed`, `open_logs_folder failed`, {
      ...w(e),
      context: { error: C(e) },
    });
  });
}
function Y({ labelId: e, descriptionId: t }) {
  let n = `${e}-action`;
  return { id: n, "aria-labelledby": `${e} ${n}`, "aria-describedby": t };
}
function X({ onViewReleaseNotes: e, onViewFeedbackHistory: d }) {
  let { t: h } = O([`settings`, `whatsNew`, `feedback`, `app`, `common`]),
    _ = r((e) => e.decision),
    v = r((e) => e.targetVersion),
    re = r((e) => e.lazyDownloadStatus),
    y = r(i),
    ie = r(s),
    x = r((e) => e.forcedDownloadStatus),
    S = r((e) => e.forcedFailReason),
    C = r((e) => e.lazyProgress),
    w = r((e) => e.forcedProgress),
    ae = r((e) => e.forcedPhase),
    E = r((e) => e.ldReady),
    j = r((e) => e.flagsLive),
    P = r((e) => e.retryLazyDownload),
    F = r((e) => e.retryForcedDownload),
    se = r((e) => e.updateNow),
    I = r((e) => e.installRequested),
    ce = r((e) => e.lazyInstallInProgress),
    L = r((e) => e.selfUpdateDeferred),
    R = r((e) => e.manualCheckRunning),
    le = r((e) => e.checkForUpdateNow),
    z = me(),
    V = te(),
    H = ne(t, !1),
    U = l(),
    W = H && U,
    [G, ue] = (0, M.useState)(!1),
    K = async () => {
      let e = await k.openThirdPartyNotices();
      ue(e.status === `error`);
    },
    [de, q] = (0, M.useState)(`0.0.0`);
  (0, M.useEffect)(() => {
    let e = !1;
    return (
      (async () => {
        try {
          let t = await f();
          e || q(t);
        } catch {}
      })(),
      () => {
        e = !0;
      }
    );
  }, []);
  let { data: fe } = T({
      queryKey: [`eos-sdk-version`],
      queryFn: () => D(`get_eos_sdk_version`),
      staleTime: 1 / 0,
      gcTime: 1 / 0,
    }),
    J = _ !== `none` && v !== ``,
    X = n(v),
    Z = /^\d+\.\d+\.\d+$/.test(X) ? X : null,
    Q = _ === `forced` ? x : _ === `lazy` ? re : null,
    ge = _ === `forced` && Q === `dismissed` && p(S),
    $ = J && (Q === `failed` || ge),
    _e = ie || (_ === `forced` && S === `write`),
    ve = J && !L && !$ && Q !== `dismissed`,
    ye = (I || (_ === `forced` ? ae === `downloading` : Q === `checking`)) && Q !== `downloaded`,
    be = c((_ === `forced` ? w : _ === `lazy` ? C : null) ?? null),
    xe = !L && _ === `none`;
  return (0, B.jsxs)(oe, {
    heading: h(`settings:nav.about`),
    "data-testid": `settings-about-section`,
    children: [
      (0, B.jsx)(A, {
        id: `version`,
        label: h(`settings:about.version`),
        descriptionNode: (0, B.jsxs)(`span`, {
          className: N.versionLine,
          children: [
            (0, B.jsx)(m, {
              as: `span`,
              variant: `ui-sm`,
              color: `secondary`,
              className: N.copyable,
              "data-testid": b.settingsPage.versionLabel,
              children: (0, B.jsx)(u, { dir: `ltr`, children: n(de) }),
            }),
            $
              ? (0, B.jsx)(m, {
                  as: `span`,
                  variant: `ui-sm`,
                  color: `secondary`,
                  "data-testid": b.settingsPage.updateStatus,
                  "data-state": _e ? `notWritable` : `downloadFailed`,
                  children: h(
                    _e
                      ? `settings:about.updateStatus.notWritable`
                      : y
                        ? `settings:about.updateStatus.downloadBlocked`
                        : `settings:about.updateStatus.downloadFailed`,
                  ),
                })
              : J && L
                ? (0, B.jsx)(m, {
                    as: `span`,
                    variant: `ui-sm`,
                    color: `secondary`,
                    "data-testid": b.settingsPage.updateStatus,
                    "data-state": `deferred`,
                    children: h(`settings:about.updateStatus.restartToUpdate`),
                  })
                : R
                  ? (0, B.jsx)(m, {
                      as: `span`,
                      variant: `ui-sm`,
                      color: `secondary`,
                      "data-testid": b.settingsPage.updateStatus,
                      "data-state": `checking`,
                      children: h(`settings:about.checking`),
                    })
                  : J
                    ? (0, B.jsx)(m, {
                        as: `span`,
                        variant: `ui-sm`,
                        className: N.updateAvailable,
                        "data-testid": b.settingsPage.updateStatus,
                        "data-state": `updateAvailable`,
                        children: Z
                          ? h(`settings:about.newVersionAvailable`, { version: `\u2066${Z}\u2069` })
                          : h(`settings:about.updateAvailable`),
                      })
                    : E &&
                      j &&
                      (0, B.jsx)(m, {
                        as: `span`,
                        variant: `ui-sm`,
                        color: `secondary`,
                        "data-testid": b.settingsPage.updateStatus,
                        "data-state": `upToDate`,
                        children: h(`settings:about.upToDate`),
                      }),
          ],
        }),
        children: (e) =>
          (0, B.jsxs)(B.Fragment, {
            children: [
              ve &&
                ye &&
                (0, B.jsx)(g, {
                  variant: `primary`,
                  size: `md`,
                  disabled: !0,
                  leftIcon: (0, B.jsx)(a, { size: 20 }),
                  "data-testid": b.settingsPage.updateDownloading,
                  ...Y(e),
                  children: (0, B.jsx)(o, { percent: be }),
                }),
              ve &&
                !ye &&
                (0, B.jsx)(g, {
                  variant: `primary`,
                  size: `md`,
                  onClick: () => void se(),
                  loading: I || ce,
                  leftIcon: (0, B.jsx)(ee, { width: 20, height: 20 }),
                  "data-testid": b.settingsPage.updateRestart,
                  ...Y(e),
                  children: h(`app:update.restartToUpdate`),
                }),
              $ &&
                (0, B.jsx)(g, {
                  variant: `secondary`,
                  size: `md`,
                  onClick: () => void (_ === `forced` ? F() : P()),
                  "data-testid": b.settingsPage.updateRetry,
                  ...Y(e),
                  children: h(`settings:about.retry`),
                }),
              xe &&
                (0, B.jsx)(g, {
                  variant: `secondary`,
                  size: `md`,
                  onClick: () => void le(),
                  loading: R,
                  "data-testid": b.settingsPage.checkNowButton,
                  ...Y(e),
                  children: h(`settings:about.checkNow`),
                }),
            ],
          }),
      }),
      (0, B.jsx)(A, {
        id: `eos-sdk-version`,
        label: h(`settings:about.eosSdkVersion`),
        descriptionNode: (0, B.jsx)(m, {
          as: `span`,
          variant: `ui-sm`,
          color: `secondary`,
          className: N.copyable,
          "data-testid": b.settingsPage.eosSdkVersionLabel,
          children: (0, B.jsx)(u, { dir: `ltr`, children: fe ?? `—` }),
        }),
      }),
      (0, B.jsx)(A, {
        id: `release-notes`,
        label: h(`whatsNew:releaseNotes`),
        description: h(`settings:about.releaseNotesDescription`),
        children: (t) =>
          (0, B.jsx)(g, {
            variant: `secondary`,
            size: `md`,
            onClick: e,
            "data-testid": b.settingsPage.releaseNotesButton,
            ...Y(t),
            children: h(`common:actions.view`),
          }),
      }),
      (0, B.jsx)(A, {
        id: `attributions`,
        label: h(`settings:about.attributions.label`),
        description: h(`settings:about.attributions.description`),
        descriptionNode: G
          ? (0, B.jsxs)(`span`, {
              className: N.versionLine,
              children: [
                (0, B.jsx)(m, {
                  as: `span`,
                  variant: `ui-sm`,
                  color: `secondary`,
                  children: h(`settings:about.attributions.description`),
                }),
                (0, B.jsx)(m, {
                  as: `span`,
                  variant: `ui-sm`,
                  color: `secondary`,
                  children: h(`settings:about.attributions.openFailed`),
                }),
              ],
            })
          : void 0,
        children: (e) =>
          (0, B.jsx)(g, {
            variant: `secondary`,
            size: `md`,
            onClick: () => void K(),
            "data-testid": b.settingsPage.thirdPartyNoticesButton,
            ...Y(e),
            children: h(`common:actions.open`),
          }),
      }),
      (0, B.jsx)(A, {
        id: `logs`,
        label: h(`settings:about.logs`),
        description: h(`settings:about.logsDescription`),
        children: (e) =>
          (0, B.jsx)(g, {
            variant: `secondary`,
            size: `md`,
            onClick: he,
            "data-testid": b.settingsPage.openLogsFolderButton,
            ...Y(e),
            children: h(`settings:about.openLogsFolder`),
          }),
      }),
      (0, B.jsx)(A, {
        id: `clear-caches`,
        label: h(`settings:about.cachedData.title`),
        description: z.status === `error` ? void 0 : h(`settings:about.cachedData.description`),
        descriptionNode:
          z.status === `error`
            ? (0, B.jsx)(m, {
                as: `span`,
                variant: `ui-sm`,
                color: `critical`,
                role: `alert`,
                children: h(`settings:about.cachedData.error`),
              })
            : void 0,
        children: ({ labelId: e, descriptionId: t }) =>
          (0, B.jsxs)(`div`, {
            className: N.cacheControl,
            children: [
              (0, B.jsx)(m, {
                as: `span`,
                variant: `ui-md`,
                color: `secondary`,
                className: N.cacheSize,
                "data-testid": b.settingsPage.cacheSize,
                children:
                  z.bytes === void 0
                    ? z.measuring
                      ? h(`settings:about.cachedData.measuring`)
                      : null
                    : V(z.bytes),
              }),
              (0, B.jsx)(g, {
                variant: `secondary`,
                size: `md`,
                onClick: () => void z.clear(),
                "data-testid": b.settingsPage.clearCachesButton,
                disabled: z.disabled,
                loading: z.status === `clearing`,
                "aria-describedby": [e, t].filter(Boolean).join(` `),
                children: h(`settings:about.cachedData.action`),
              }),
            ],
          }),
      }),
      (0, B.jsx)(pe, {}),
      W &&
        (0, B.jsx)(A, {
          id: `feedback-history`,
          label: h(`feedback:history.settingLabel`),
          description: h(`settings:about.feedbackHistoryDescription`),
          children: (e) =>
            (0, B.jsx)(g, {
              variant: `secondary`,
              size: `md`,
              onClick: d,
              "data-testid": b.settingsPage.feedbackHistoryButton,
              ...Y(e),
              children: h(`common:actions.view`),
            }),
        }),
    ],
  });
}
export { X as default };
//# sourceMappingURL=settingsPaneAbout.js.map
