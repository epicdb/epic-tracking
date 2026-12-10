import { r as e } from "./rolldown-runtime.js";
import {
  Fr as t,
  Ir as n,
  Lr as r,
  Mr as i,
  Qr as a,
  Rr as o,
  Tr as s,
  cr as c,
  ei as l,
  jr as ee,
  ri as u,
  ti as d,
  tt as f,
} from "./main.js";
import { L as p, M as m, N as h, b as g, j as _ } from "./eds.js";
import { Gt as te } from "./icons.js";
import { t as ne } from "./useByteFormatters.js";
import { t as re } from "./useFeatureFlag.js";
import { S as ie, c as v, n as y, x as b } from "./global.js";
import { F as x, L as S, Nt as C, Pt as w, Q as T, Z as E, lt as D } from "./notificationStore.js";
import { n as O } from "./ipc.js";
import { B as k } from "./EdsViewModeSelect.js";
import { n as A } from "./bindings.js";
import { n as ae, r as j } from "./SettingsModal.js";
import { r as M } from "./unwrapResult.js";
var N = e(ie(), 1),
  P = {
    versionLine: `_5kYS1ZeC`,
    updateAvailable: `DHw5w61b`,
    cacheControl: `iFyl7s-U`,
    cacheSize: `Qt1TKOdW`,
    copyable: `k2K35gTl`,
  };
function F(e) {
  return `\u2068${e}\u2069`;
}
var oe = `prod`;
function se(e, t) {
  switch (t.kind) {
    case `sessionToken`:
      return t.environment === oe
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
      return e(`about.removeLauncherData.content.compatPrefix`, { title: F(t.title) });
    case `orphanCompatPrefix`:
      return e(`about.removeLauncherData.content.orphanCompatPrefix`, { folder: F(t.title) });
    case `game`:
    case `engine`:
    case `app`:
      return t.title;
  }
}
function R(e, t) {
  switch (t.kind) {
    case `gameRunning`:
      return e(`about.removeLauncherData.refusal.gameRunning`, { title: F(t.title) });
    case `editorRunning`:
      return e(`about.removeLauncherData.refusal.editorRunning`, { title: F(t.title) });
    case `savesSyncing`:
      return e(`about.removeLauncherData.refusal.savesSyncing`, { title: F(t.title) });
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
  B = b();
function V({ children: e }) {
  return (0, B.jsx)(c, { dir: `ltr`, className: z.machineText, children: e });
}
function H({ packageRemoval: e, testId: t }) {
  let { t: n } = k(`settings`);
  return (0, B.jsxs)(`div`, {
    className: z.block,
    "data-testid": t,
    "data-kind": e.kind,
    children: [
      (0, B.jsx)(p, {
        as: `p`,
        variant: `body-md`,
        color: `secondary`,
        className: z.text,
        children:
          e.kind === `debCommand`
            ? n(`about.removeLauncherData.packageRemoval.deb`)
            : n(`about.removeLauncherData.packageRemoval.appImage`),
      }),
      (0, B.jsx)(p, {
        as: `p`,
        variant: `code`,
        className: z.text,
        children: (0, B.jsx)(V, { children: e.kind === `debCommand` ? e.command : e.path }),
      }),
    ],
  });
}
var U = y.settingsPage;
function W({ error: e }) {
  let { t } = k(`errors`);
  return (0, B.jsx)(p, {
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
  let { t } = k(`settings`),
    n = e.path ?? e.entryName;
  return (0, B.jsxs)(B.Fragment, {
    children: [
      (0, B.jsx)(p, { as: `span`, variant: `body-md`, children: I(t, e.kind) }),
      n !== null &&
        (0, B.jsx)(p, {
          as: `span`,
          variant: `body-sm`,
          color: `secondary`,
          children: (0, B.jsx)(V, { children: n }),
        }),
    ],
  });
}
function ue({ state: e }) {
  let { t } = k([`settings`, `app`, `common`]),
    { t: n } = k(`settings`),
    r = ne(),
    i = (0, N.useId)(),
    a = (0, N.useId)(),
    { isOpen: o, pending: s, preview: c } = e;
  (0, N.useEffect)(() => {
    if (!o) return;
    let e = setTimeout(() => document.getElementById(a)?.focus(), 0);
    return () => clearTimeout(e);
  }, [o, a]),
    (0, N.useEffect)(() => {
      s && document.getElementById(i)?.closest(`[role="dialog"]`)?.focus();
    }, [s, i]);
  let l = c?.content ?? [];
  return (0, B.jsx)(g, {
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
    footer: (0, B.jsxs)(_, {
      children: [
        (0, B.jsx)(h, {
          type: `button`,
          variant: `secondary`,
          id: a,
          disabled: s,
          onClick: e.cancel,
          "data-testid": U.removeLauncherDataCancel,
          children: t(`common:actions.cancel`),
        }),
        (0, B.jsx)(h, {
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
        (0, B.jsx)(p, {
          as: `p`,
          variant: `body-md`,
          color: `secondary`,
          id: i,
          className: z.text,
          children: t(`settings:about.removeLauncherData.dialog.intro`),
        }),
        e.previewLoading &&
          (0, B.jsx)(p, {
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
                  children: (0, B.jsx)(p, {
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
              (0, B.jsx)(p, {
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
              (0, B.jsx)(p, {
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
                        (0, B.jsx)(p, {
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
              (0, B.jsx)(p, {
                as: `h3`,
                variant: `ui-md`,
                weight: `bold`,
                id: `${i}-content`,
                className: z.text,
                children: t(`settings:about.removeLauncherData.dialog.contentHeading`),
              }),
              (0, B.jsx)(m, {
                checked: e.deleteContent,
                onClick: () => e.setDeleteContent(!e.deleteContent),
                label: t(`settings:about.removeLauncherData.removeContent`),
                buttonProps: { disabled: s },
                "data-testid": U.removeLauncherDataContentCheckbox,
              }),
              !e.deleteContent &&
                (0, B.jsx)(p, {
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
                            (0, B.jsx)(p, {
                              as: `span`,
                              variant: `body-md`,
                              className: z.itemTitle,
                              children: L(n, e),
                            }),
                            e.sizeBytes !== null &&
                              (0, B.jsx)(p, {
                                as: `span`,
                                variant: `body-sm`,
                                color: `secondary`,
                                className: z.itemSize,
                                children: r(e.sizeBytes),
                              }),
                          ],
                        }),
                        (0, B.jsx)(p, {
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
  let e = D(),
    [t, n] = (0, N.useState)(!1),
    [r, i] = (0, N.useState)(!1),
    a = T({
      queryKey: K,
      queryFn: async () => {
        try {
          let e = await M(A.getLauncherDataRemovalPreview());
          return (
            v(`debug`, `Settings.LauncherDataPreviewRead`, `remove launcher data preview read`, {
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
            (v(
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
    o = E({
      mutationFn: (e) => M(A.removeLauncherData(e, `remove_launcher_data`)),
      meta: { errorReported: !0 },
      onError: (t, n) => {
        v(`warn`, `Settings.LauncherDataRemovalFailed`, `remove launcher data failed`, {
          ...w(t),
          context: { error: C(t), deleteContent: n },
        }),
          q(t) === `LAUNCHER_DATA_REMOVAL_REFUSED` && e.invalidateQueries({ queryKey: K });
      },
    }),
    { reset: s, mutate: c } = o,
    l = o.isPending || o.isSuccess,
    ee = (0, N.useCallback)(() => {
      e.removeQueries({ queryKey: K }), s(), i(!1), n(!0);
    }, [e, s]),
    u = (0, N.useCallback)(() => {
      l || n(!1);
    }, [l]),
    d = a.data,
    f = d !== void 0 && d.refusals.length === 0 && !l,
    p = r && (d?.content.length ?? 0) > 0,
    m = (0, N.useCallback)(() => {
      f && c(p);
    }, [f, c, p]),
    h = o.error !== null && q(o.error) !== `LAUNCHER_DATA_REMOVAL_REFUSED` ? o.error : null;
  return {
    isOpen: t,
    phase: o.isSuccess
      ? `ending`
      : o.isPending
        ? `running`
        : d === void 0
          ? `loading`
          : d.refusals.length > 0
            ? `refused`
            : `ready`,
    open: ee,
    cancel: u,
    preview: d,
    previewLoading: t && d === void 0 && a.isFetching,
    previewError: a.error,
    deleteContent: p,
    setDeleteContent: i,
    canConfirm: f,
    confirm: m,
    pending: l,
    removalError: h,
  };
}
function pe() {
  let { t: e } = k(`settings`),
    t = fe();
  return (0, B.jsxs)(B.Fragment, {
    children: [
      (0, B.jsx)(j, {
        id: `remove-launcher-data`,
        label: e(`about.removeLauncherData.title`),
        description: e(`about.removeLauncherData.description`),
        children: ({ labelId: n, descriptionId: r }) => {
          let i = `${n}-action`;
          return (0, B.jsx)(h, {
            variant: `secondary`,
            size: `md`,
            id: i,
            "aria-labelledby": `${n} ${i}`,
            "aria-describedby": r,
            "aria-haspopup": `dialog`,
            onClick: t.open,
            "data-testid": y.settingsPage.removeLauncherDataButton,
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
  let e = D(),
    t = T({
      queryKey: J,
      queryFn: () => O(`get_cache_size`),
      staleTime: 0,
      gcTime: 0,
      refetchOnWindowFocus: !1,
      retry: !1,
    }),
    [n, r] = (0, N.useState)(`idle`),
    i = (0, N.useCallback)(async () => {
      r(`clearing`);
      try {
        await O(`clear_caches`);
      } catch (t) {
        v(`warn`, `Settings.CacheClearFailed`, `Clearing the caches failed`, {
          ...w(t),
          context: { error: t },
        }),
          r(`error`),
          e.invalidateQueries({ queryKey: J });
        return;
      }
      try {
        await u();
      } catch (t) {
        v(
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
  O(`open_logs_folder`).catch((e) => {
    v(`warn`, `Settings.LogsFolderOpenFailed`, `open_logs_folder failed`, {
      ...w(e),
      context: { error: C(e) },
    });
  });
}
function Y({ labelId: e, descriptionId: t }) {
  let n = `${e}-action`;
  return { id: n, "aria-labelledby": `${e} ${n}`, "aria-describedby": t };
}
function X({ onViewReleaseNotes: e, onViewFeedbackHistory: u }) {
  let { t: m } = k([`settings`, `whatsNew`, `feedback`, `app`, `common`]),
    g = t((e) => e.decision),
    _ = t((e) => e.targetVersion),
    ie = t((e) => e.lazyDownloadStatus),
    v = t(n),
    b = t(r),
    x = t((e) => e.forcedDownloadStatus),
    S = t((e) => e.forcedFailReason),
    C = t((e) => e.lazyProgress),
    w = t((e) => e.forcedProgress),
    E = t((e) => e.forcedPhase),
    D = t((e) => e.ldReady),
    M = t((e) => e.flagsLive),
    F = t((e) => e.retryLazyDownload),
    oe = t((e) => e.retryForcedDownload),
    se = t((e) => e.updateNow),
    I = t((e) => e.installRequested),
    ce = t((e) => e.lazyInstallInProgress),
    L = t((e) => e.selfUpdateDeferred),
    R = t((e) => e.manualCheckRunning),
    le = t((e) => e.checkForUpdateNow),
    z = me(),
    V = ne(),
    H = re(l, !1),
    U = d(),
    W = H && U,
    [G, ue] = (0, N.useState)(!1),
    K = async () => {
      let e = await A.openThirdPartyNotices();
      ue(e.status === `error`);
    },
    [de, q] = (0, N.useState)(`0.0.0`);
  (0, N.useEffect)(() => {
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
      queryFn: () => O(`get_eos_sdk_version`),
      staleTime: 1 / 0,
      gcTime: 1 / 0,
    }),
    J = g !== `none` && _ !== ``,
    X = s(_),
    Z = /^\d+\.\d+\.\d+$/.test(X) ? X : null,
    Q = g === `forced` ? x : g === `lazy` ? ie : null,
    ge = g === `forced` && Q === `dismissed` && o(S),
    $ = J && (Q === `failed` || ge),
    _e = b || (g === `forced` && S === `write`),
    ve = J && !L && !$ && Q !== `dismissed`,
    ye = (I || (g === `forced` ? E === `downloading` : Q === `checking`)) && Q !== `downloaded`,
    be = a((g === `forced` ? w : g === `lazy` ? C : null) ?? null),
    xe = !L && g === `none`;
  return (0, B.jsxs)(ae, {
    heading: m(`settings:nav.about`),
    "data-testid": `settings-about-section`,
    children: [
      (0, B.jsx)(j, {
        id: `version`,
        label: m(`settings:about.version`),
        descriptionNode: (0, B.jsxs)(`span`, {
          className: P.versionLine,
          children: [
            (0, B.jsx)(p, {
              as: `span`,
              variant: `ui-sm`,
              color: `secondary`,
              className: P.copyable,
              "data-testid": y.settingsPage.versionLabel,
              children: (0, B.jsx)(c, { dir: `ltr`, children: s(de) }),
            }),
            $
              ? (0, B.jsx)(p, {
                  as: `span`,
                  variant: `ui-sm`,
                  color: `secondary`,
                  "data-testid": y.settingsPage.updateStatus,
                  "data-state": _e ? `notWritable` : `downloadFailed`,
                  children: m(
                    _e
                      ? `settings:about.updateStatus.notWritable`
                      : v
                        ? `settings:about.updateStatus.downloadBlocked`
                        : `settings:about.updateStatus.downloadFailed`,
                  ),
                })
              : J && L
                ? (0, B.jsx)(p, {
                    as: `span`,
                    variant: `ui-sm`,
                    color: `secondary`,
                    "data-testid": y.settingsPage.updateStatus,
                    "data-state": `deferred`,
                    children: m(`settings:about.updateStatus.restartToUpdate`),
                  })
                : R
                  ? (0, B.jsx)(p, {
                      as: `span`,
                      variant: `ui-sm`,
                      color: `secondary`,
                      "data-testid": y.settingsPage.updateStatus,
                      "data-state": `checking`,
                      children: m(`settings:about.checking`),
                    })
                  : J
                    ? (0, B.jsx)(p, {
                        as: `span`,
                        variant: `ui-sm`,
                        className: P.updateAvailable,
                        "data-testid": y.settingsPage.updateStatus,
                        "data-state": `updateAvailable`,
                        children: Z
                          ? m(`settings:about.newVersionAvailable`, { version: `\u2066${Z}\u2069` })
                          : m(`settings:about.updateAvailable`),
                      })
                    : D &&
                      M &&
                      (0, B.jsx)(p, {
                        as: `span`,
                        variant: `ui-sm`,
                        color: `secondary`,
                        "data-testid": y.settingsPage.updateStatus,
                        "data-state": `upToDate`,
                        children: m(`settings:about.upToDate`),
                      }),
          ],
        }),
        children: (e) =>
          (0, B.jsxs)(B.Fragment, {
            children: [
              ve &&
                ye &&
                (0, B.jsx)(h, {
                  variant: `primary`,
                  size: `md`,
                  disabled: !0,
                  leftIcon: (0, B.jsx)(ee, { size: 20 }),
                  "data-testid": y.settingsPage.updateDownloading,
                  ...Y(e),
                  children: (0, B.jsx)(i, { percent: be }),
                }),
              ve &&
                !ye &&
                (0, B.jsx)(h, {
                  variant: `primary`,
                  size: `md`,
                  onClick: () => void se(),
                  loading: I || ce,
                  leftIcon: (0, B.jsx)(te, { width: 20, height: 20 }),
                  "data-testid": y.settingsPage.updateRestart,
                  ...Y(e),
                  children: m(`app:update.restartToUpdate`),
                }),
              $ &&
                (0, B.jsx)(h, {
                  variant: `secondary`,
                  size: `md`,
                  onClick: () => void (g === `forced` ? oe() : F()),
                  "data-testid": y.settingsPage.updateRetry,
                  ...Y(e),
                  children: m(`settings:about.retry`),
                }),
              xe &&
                (0, B.jsx)(h, {
                  variant: `secondary`,
                  size: `md`,
                  onClick: () => void le(),
                  loading: R,
                  "data-testid": y.settingsPage.checkNowButton,
                  ...Y(e),
                  children: m(`settings:about.checkNow`),
                }),
            ],
          }),
      }),
      (0, B.jsx)(j, {
        id: `eos-sdk-version`,
        label: m(`settings:about.eosSdkVersion`),
        descriptionNode: (0, B.jsx)(p, {
          as: `span`,
          variant: `ui-sm`,
          color: `secondary`,
          className: P.copyable,
          "data-testid": y.settingsPage.eosSdkVersionLabel,
          children: (0, B.jsx)(c, { dir: `ltr`, children: fe ?? `—` }),
        }),
      }),
      (0, B.jsx)(j, {
        id: `release-notes`,
        label: m(`whatsNew:releaseNotes`),
        description: m(`settings:about.releaseNotesDescription`),
        children: (t) =>
          (0, B.jsx)(h, {
            variant: `secondary`,
            size: `md`,
            onClick: e,
            "data-testid": y.settingsPage.releaseNotesButton,
            ...Y(t),
            children: m(`common:actions.view`),
          }),
      }),
      (0, B.jsx)(j, {
        id: `attributions`,
        label: m(`settings:about.attributions.label`),
        description: m(`settings:about.attributions.description`),
        descriptionNode: G
          ? (0, B.jsxs)(`span`, {
              className: P.versionLine,
              children: [
                (0, B.jsx)(p, {
                  as: `span`,
                  variant: `ui-sm`,
                  color: `secondary`,
                  children: m(`settings:about.attributions.description`),
                }),
                (0, B.jsx)(p, {
                  as: `span`,
                  variant: `ui-sm`,
                  color: `secondary`,
                  children: m(`settings:about.attributions.openFailed`),
                }),
              ],
            })
          : void 0,
        children: (e) =>
          (0, B.jsx)(h, {
            variant: `secondary`,
            size: `md`,
            onClick: () => void K(),
            "data-testid": y.settingsPage.thirdPartyNoticesButton,
            ...Y(e),
            children: m(`common:actions.open`),
          }),
      }),
      (0, B.jsx)(j, {
        id: `logs`,
        label: m(`settings:about.logs`),
        description: m(`settings:about.logsDescription`),
        children: (e) =>
          (0, B.jsx)(h, {
            variant: `secondary`,
            size: `md`,
            onClick: he,
            "data-testid": y.settingsPage.openLogsFolderButton,
            ...Y(e),
            children: m(`settings:about.openLogsFolder`),
          }),
      }),
      (0, B.jsx)(j, {
        id: `clear-caches`,
        label: m(`settings:about.cachedData.title`),
        description: z.status === `error` ? void 0 : m(`settings:about.cachedData.description`),
        descriptionNode:
          z.status === `error`
            ? (0, B.jsx)(p, {
                as: `span`,
                variant: `ui-sm`,
                color: `critical`,
                role: `alert`,
                children: m(`settings:about.cachedData.error`),
              })
            : void 0,
        children: ({ labelId: e, descriptionId: t }) =>
          (0, B.jsxs)(`div`, {
            className: P.cacheControl,
            children: [
              (0, B.jsx)(p, {
                as: `span`,
                variant: `ui-md`,
                color: `secondary`,
                className: P.cacheSize,
                "data-testid": y.settingsPage.cacheSize,
                children:
                  z.bytes === void 0
                    ? z.measuring
                      ? m(`settings:about.cachedData.measuring`)
                      : null
                    : V(z.bytes),
              }),
              (0, B.jsx)(h, {
                variant: `secondary`,
                size: `md`,
                onClick: () => void z.clear(),
                "data-testid": y.settingsPage.clearCachesButton,
                disabled: z.disabled,
                loading: z.status === `clearing`,
                "aria-describedby": [e, t].filter(Boolean).join(` `),
                children: m(`settings:about.cachedData.action`),
              }),
            ],
          }),
      }),
      (0, B.jsx)(pe, {}),
      W &&
        (0, B.jsx)(j, {
          id: `feedback-history`,
          label: m(`feedback:history.settingLabel`),
          description: m(`settings:about.feedbackHistoryDescription`),
          children: (e) =>
            (0, B.jsx)(h, {
              variant: `secondary`,
              size: `md`,
              onClick: u,
              "data-testid": y.settingsPage.feedbackHistoryButton,
              ...Y(e),
              children: m(`common:actions.view`),
            }),
        }),
    ],
  });
}
export { X as default };
//# sourceMappingURL=settingsPaneAbout.js.map
