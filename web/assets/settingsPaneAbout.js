import { r as e } from "./rolldown-runtime.js";
import {
  Br as t,
  Fr as n,
  Or as r,
  Pr as i,
  Rr as a,
  Vr as o,
  ai as s,
  dr as c,
  ii as l,
  ni as ee,
  nt as te,
  si as u,
  zr as d,
} from "./main.js";
import { L as f, M as p, N as m, b as h, j as g } from "./eds.js";
import { Gt as ne } from "./icons.js";
import { t as _ } from "./useByteFormatters.js";
import { t as re } from "./useFeatureFlag.js";
import { C as ie, S as ae, l as v, n as y } from "./global.js";
import {
  B as b,
  It as x,
  Lt as S,
  R as C,
  et as w,
  ft as T,
  tt as E,
} from "./notificationStore.js";
import { n as D } from "./ipc.js";
import { B as O } from "./EdsViewModeSelect.js";
import { n as k } from "./bindings.js";
import { n as oe, r as A } from "./SettingsModal.js";
import { r as j } from "./unwrapResult.js";
var M = e(ie(), 1),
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
var se = `prod`;
function ce(e, t) {
  switch (t.kind) {
    case `sessionToken`:
      return t.environment === se
        ? e(`about.removeLauncherData.removed.sessionToken`)
        : e(`about.removeLauncherData.removed.sessionTokenEnvironment`, {
            environment: `\u2066${t.environment}\u2069`,
          });
    case `proofOfPossessionKey`:
      return e(`about.removeLauncherData.removed.proofOfPossessionKey`);
  }
}
function F(e, t) {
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
      return ce(e, t.credential);
  }
}
function le(e, t) {
  switch (t) {
    case `isolatedRun`:
      return e(`about.removeLauncherData.kept.isolatedRun`);
    case `outsideDataRoot`:
      return e(`about.removeLauncherData.kept.outsideDataRoot`);
  }
}
function I(e, t) {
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
function L(e, t) {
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
function ue(e) {
  if (e.kind === `isolatedOnDefaultRoot` || e.kind === `sweepRunning`) return e.kind;
  let { namespaceId: t, itemId: n, appName: r } = e.appId;
  return `${e.kind}:${t}:${n}:${r}`;
}
var R = {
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
  z = ae();
function B({ children: e }) {
  return (0, z.jsx)(c, { dir: `ltr`, className: R.machineText, children: e });
}
function V({ packageRemoval: e, testId: t }) {
  let { t: n } = O(`settings`);
  return (0, z.jsxs)(`div`, {
    className: R.block,
    "data-testid": t,
    "data-kind": e.kind,
    children: [
      (0, z.jsx)(f, {
        as: `p`,
        variant: `body-md`,
        color: `secondary`,
        className: R.text,
        children:
          e.kind === `debCommand`
            ? n(`about.removeLauncherData.packageRemoval.deb`)
            : n(`about.removeLauncherData.packageRemoval.appImage`),
      }),
      (0, z.jsx)(f, {
        as: `p`,
        variant: `code`,
        className: R.text,
        children: (0, z.jsx)(B, { children: e.kind === `debCommand` ? e.command : e.path }),
      }),
    ],
  });
}
var H = y.settingsPage;
function U({ error: e }) {
  let { t } = O(`errors`);
  return (0, z.jsx)(f, {
    as: `p`,
    variant: `body-md`,
    color: `critical`,
    role: `alert`,
    className: R.text,
    "data-testid": H.removeLauncherDataError,
    "data-error-code": C(e) ? e.code : void 0,
    children: b(e, t),
  });
}
function W({ item: e }) {
  let { t } = O(`settings`),
    n = e.path ?? e.entryName;
  return (0, z.jsxs)(z.Fragment, {
    children: [
      (0, z.jsx)(f, { as: `span`, variant: `body-md`, children: F(t, e.kind) }),
      n !== null &&
        (0, z.jsx)(f, {
          as: `span`,
          variant: `body-sm`,
          color: `secondary`,
          children: (0, z.jsx)(B, { children: n }),
        }),
    ],
  });
}
function G({ state: e }) {
  let { t } = O([`settings`, `app`, `common`]),
    { t: n } = O(`settings`),
    r = _(),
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
  return (0, z.jsx)(h, {
    isOpen: o,
    onClose: e.cancel,
    title: t(`settings:about.removeLauncherData.dialog.title`),
    showCloseButton: !1,
    "aria-describedby": i,
    "data-testid": H.removeLauncherDataDialog,
    "data-state": e.phase,
    variant: `v2`,
    titleGap: `sm`,
    size: `md`,
    footer: (0, z.jsxs)(g, {
      children: [
        (0, z.jsx)(m, {
          type: `button`,
          variant: `secondary`,
          id: a,
          disabled: s,
          onClick: e.cancel,
          "data-testid": H.removeLauncherDataCancel,
          children: t(`common:actions.cancel`),
        }),
        (0, z.jsx)(m, {
          type: `button`,
          variant: `danger`,
          loading: s,
          disabled: !e.canConfirm,
          onClick: e.confirm,
          "data-testid": H.removeLauncherDataQuit,
          children: t(`settings:about.removeLauncherData.dialog.confirmExit`),
        }),
      ],
    }),
    children: (0, z.jsxs)(`div`, {
      className: R.body,
      children: [
        (0, z.jsx)(f, {
          as: `p`,
          variant: `body-md`,
          color: `secondary`,
          id: i,
          className: R.text,
          children: t(`settings:about.removeLauncherData.dialog.intro`),
        }),
        e.previewLoading &&
          (0, z.jsx)(f, {
            as: `p`,
            variant: `body-md`,
            color: `secondary`,
            role: `status`,
            className: R.text,
            "data-testid": H.removeLauncherDataLoading,
            children: t(`settings:about.removeLauncherData.loading`),
          }),
        e.previewError !== null && (0, z.jsx)(U, { error: e.previewError }),
        c &&
          c.refusals.length > 0 &&
          (0, z.jsx)(`ul`, {
            className: R.list,
            role: `alert`,
            children: c.refusals.map((e) =>
              (0, z.jsx)(
                `li`,
                {
                  "data-testid": H.removeLauncherDataRefusal,
                  "data-refusal": e.kind,
                  children: (0, z.jsx)(f, {
                    as: `span`,
                    variant: `body-md`,
                    color: `warning`,
                    children: L(n, e),
                  }),
                },
                ue(e),
              ),
            ),
          }),
        c &&
          (0, z.jsxs)(`section`, {
            className: R.block,
            "aria-labelledby": `${i}-removed`,
            children: [
              (0, z.jsx)(f, {
                as: `h3`,
                variant: `ui-md`,
                weight: `bold`,
                id: `${i}-removed`,
                className: R.text,
                children: t(`settings:about.removeLauncherData.dialog.removedHeading`),
              }),
              (0, z.jsx)(`ul`, {
                className: R.list,
                "data-testid": H.removeLauncherDataRemovedList,
                children: c.removed.map((e, t) =>
                  (0, z.jsx)(
                    `li`,
                    {
                      className: R.item,
                      "data-kind": e.kind.kind,
                      children: (0, z.jsx)(W, { item: e }),
                    },
                    t,
                  ),
                ),
              }),
            ],
          }),
        c &&
          c.kept.length > 0 &&
          (0, z.jsxs)(`section`, {
            className: R.block,
            "aria-labelledby": `${i}-kept`,
            children: [
              (0, z.jsx)(f, {
                as: `h3`,
                variant: `ui-md`,
                weight: `bold`,
                id: `${i}-kept`,
                className: R.text,
                children: t(`settings:about.removeLauncherData.dialog.keptHeading`),
              }),
              (0, z.jsx)(`ul`, {
                className: R.list,
                "data-testid": H.removeLauncherDataKeptList,
                children: c.kept.map((e, t) =>
                  (0, z.jsxs)(
                    `li`,
                    {
                      className: R.item,
                      "data-kind": e.item.kind.kind,
                      "data-reason": e.reason,
                      children: [
                        (0, z.jsx)(W, { item: e.item }),
                        (0, z.jsx)(f, {
                          as: `span`,
                          variant: `body-sm`,
                          color: `secondary`,
                          children: le(n, e.reason),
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
          (0, z.jsxs)(`section`, {
            className: R.block,
            "aria-labelledby": `${i}-content`,
            children: [
              (0, z.jsx)(f, {
                as: `h3`,
                variant: `ui-md`,
                weight: `bold`,
                id: `${i}-content`,
                className: R.text,
                children: t(`settings:about.removeLauncherData.dialog.contentHeading`),
              }),
              (0, z.jsx)(p, {
                checked: e.deleteContent,
                onClick: () => e.setDeleteContent(!e.deleteContent),
                label: t(`settings:about.removeLauncherData.removeContent`),
                buttonProps: { disabled: s },
                "data-testid": H.removeLauncherDataContentCheckbox,
              }),
              !e.deleteContent &&
                (0, z.jsx)(f, {
                  as: `p`,
                  variant: `body-md`,
                  color: `secondary`,
                  className: R.text,
                  "data-testid": H.removeLauncherDataKeptNote,
                  children: t(`settings:about.removeLauncherData.keptNote`, {
                    appName: t(`app:brand.launcher`),
                  }),
                }),
              (0, z.jsx)(`ul`, {
                className: e.deleteContent ? R.list : `${R.list} ${R.keptContent}`,
                "data-testid": H.removeLauncherDataContentList,
                "data-state": e.deleteContent ? `deleted` : `kept`,
                children: l.map((e) =>
                  (0, z.jsxs)(
                    `li`,
                    {
                      className: R.item,
                      "data-kind": e.kind,
                      children: [
                        (0, z.jsxs)(`span`, {
                          className: R.itemHeader,
                          children: [
                            (0, z.jsx)(f, {
                              as: `span`,
                              variant: `body-md`,
                              className: R.itemTitle,
                              children: I(n, e),
                            }),
                            e.sizeBytes !== null &&
                              (0, z.jsx)(f, {
                                as: `span`,
                                variant: `body-sm`,
                                color: `secondary`,
                                className: R.itemSize,
                                children: r(e.sizeBytes),
                              }),
                          ],
                        }),
                        (0, z.jsx)(f, {
                          as: `span`,
                          variant: `body-sm`,
                          color: `secondary`,
                          children: (0, z.jsx)(B, { children: e.path }),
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
          (0, z.jsx)(V, {
            packageRemoval: c.packageRemoval,
            testId: H.removeLauncherDataPackageLine,
          }),
        e.removalError !== null && (0, z.jsx)(U, { error: e.removalError }),
      ],
    }),
  });
}
var K = [`launcherDataRemovalPreview`],
  de = 2e3;
function q(e) {
  return C(e) ? e.code : void 0;
}
function fe() {
  let e = T(),
    [t, n] = (0, M.useState)(!1),
    [r, i] = (0, M.useState)(!1),
    a = E({
      queryKey: K,
      queryFn: async () => {
        try {
          let e = await j(k.getLauncherDataRemovalPreview());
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
              { ...S(e), context: { error: x(e) } },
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
    o = w({
      mutationFn: (e) => j(k.removeLauncherData(e, `remove_launcher_data`)),
      meta: { errorReported: !0 },
      onError: (t, n) => {
        v(`warn`, `Settings.LauncherDataRemovalFailed`, `remove launcher data failed`, {
          ...S(t),
          context: { error: x(t), deleteContent: n },
        }),
          q(t) === `LAUNCHER_DATA_REMOVAL_REFUSED` && e.invalidateQueries({ queryKey: K });
      },
    }),
    { reset: s, mutate: c } = o,
    l = o.isPending || o.isSuccess,
    ee = (0, M.useCallback)(() => {
      e.removeQueries({ queryKey: K }), s(), i(!1), n(!0);
    }, [e, s]),
    te = (0, M.useCallback)(() => {
      l || n(!1);
    }, [l]),
    u = a.data,
    d = u !== void 0 && u.refusals.length === 0 && !l,
    f = r && (u?.content.length ?? 0) > 0,
    p = (0, M.useCallback)(() => {
      d && c(f);
    }, [d, c, f]),
    m = o.error !== null && q(o.error) !== `LAUNCHER_DATA_REMOVAL_REFUSED` ? o.error : null;
  return {
    isOpen: t,
    phase: o.isSuccess
      ? `ending`
      : o.isPending
        ? `running`
        : u === void 0
          ? `loading`
          : u.refusals.length > 0
            ? `refused`
            : `ready`,
    open: ee,
    cancel: te,
    preview: u,
    previewLoading: t && u === void 0 && a.isFetching,
    previewError: a.error,
    deleteContent: f,
    setDeleteContent: i,
    canConfirm: d,
    confirm: p,
    pending: l,
    removalError: m,
  };
}
function pe() {
  let { t: e } = O(`settings`),
    t = fe();
  return (0, z.jsxs)(z.Fragment, {
    children: [
      (0, z.jsx)(A, {
        id: `remove-launcher-data`,
        label: e(`about.removeLauncherData.title`),
        description: e(`about.removeLauncherData.description`),
        children: ({ labelId: n, descriptionId: r }) => {
          let i = `${n}-action`;
          return (0, z.jsx)(m, {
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
      (0, z.jsx)(G, { state: t }),
    ],
  });
}
var J = [`cache-size`];
function me() {
  let e = T(),
    t = E({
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
        v(`warn`, `Settings.CacheClearFailed`, `Clearing the caches failed`, {
          ...S(t),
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
          { ...S(t), context: { error: t } },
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
    v(`warn`, `Settings.LogsFolderOpenFailed`, `open_logs_folder failed`, {
      ...S(e),
      context: { error: x(e) },
    });
  });
}
function Y({ labelId: e, descriptionId: t }) {
  let n = `${e}-action`;
  return { id: n, "aria-labelledby": `${e} ${n}`, "aria-describedby": t };
}
function X({ onViewReleaseNotes: e, onViewFeedbackHistory: u }) {
  let { t: p } = O([`settings`, `whatsNew`, `feedback`, `app`, `common`]),
    h = a((e) => e.decision),
    g = a((e) => e.targetVersion),
    ie = a((e) => e.lazyDownloadStatus),
    ae = a(d),
    v = a(t),
    b = a((e) => e.forcedDownloadStatus),
    x = a((e) => e.forcedFailReason),
    S = a((e) => e.lazyProgress),
    C = a((e) => e.forcedProgress),
    w = a((e) => e.forcedPhase),
    T = a((e) => e.ldReady),
    j = a((e) => e.flagsLive),
    P = a((e) => e.retryLazyDownload),
    se = a((e) => e.retryForcedDownload),
    ce = a((e) => e.updateNow),
    F = a((e) => e.installRequested),
    le = a((e) => e.lazyInstallInProgress),
    I = a((e) => e.selfUpdateDeferred),
    L = a((e) => e.manualCheckRunning),
    ue = a((e) => e.checkForUpdateNow),
    R = me(),
    B = _(),
    V = re(l, !1),
    H = s(),
    U = V && H,
    [W, G] = (0, M.useState)(!1),
    K = async () => {
      let e = await k.openThirdPartyNotices();
      G(e.status === `error`);
    },
    [de, q] = (0, M.useState)(`0.0.0`);
  (0, M.useEffect)(() => {
    let e = !1;
    return (
      (async () => {
        try {
          let t = await te();
          e || q(t);
        } catch {}
      })(),
      () => {
        e = !0;
      }
    );
  }, []);
  let { data: fe } = E({
      queryKey: [`eos-sdk-version`],
      queryFn: () => D(`get_eos_sdk_version`),
      staleTime: 1 / 0,
      gcTime: 1 / 0,
    }),
    J = h !== `none` && g !== ``,
    X = r(g),
    Z = /^\d+\.\d+\.\d+$/.test(X) ? X : null,
    Q = h === `forced` ? b : h === `lazy` ? ie : null,
    ge = h === `forced` && Q === `dismissed` && o(x),
    $ = J && (Q === `failed` || ge),
    _e = v || (h === `forced` && x === `write`),
    ve = J && !I && !$ && Q !== `dismissed`,
    ye = (F || (h === `forced` ? w === `downloading` : Q === `checking`)) && Q !== `downloaded`,
    be = ee((h === `forced` ? C : h === `lazy` ? S : null) ?? null),
    xe = !I && h === `none`;
  return (0, z.jsxs)(oe, {
    heading: p(`settings:nav.about`),
    "data-testid": `settings-about-section`,
    children: [
      (0, z.jsx)(A, {
        id: `version`,
        label: p(`settings:about.version`),
        descriptionNode: (0, z.jsxs)(`span`, {
          className: N.versionLine,
          children: [
            (0, z.jsx)(f, {
              as: `span`,
              variant: `ui-sm`,
              color: `secondary`,
              className: N.copyable,
              "data-testid": y.settingsPage.versionLabel,
              children: (0, z.jsx)(c, { dir: `ltr`, children: r(de) }),
            }),
            $
              ? (0, z.jsx)(f, {
                  as: `span`,
                  variant: `ui-sm`,
                  color: `secondary`,
                  "data-testid": y.settingsPage.updateStatus,
                  "data-state": _e ? `notWritable` : `downloadFailed`,
                  children: p(
                    _e
                      ? `settings:about.updateStatus.notWritable`
                      : ae
                        ? `settings:about.updateStatus.downloadBlocked`
                        : `settings:about.updateStatus.downloadFailed`,
                  ),
                })
              : J && I
                ? (0, z.jsx)(f, {
                    as: `span`,
                    variant: `ui-sm`,
                    color: `secondary`,
                    "data-testid": y.settingsPage.updateStatus,
                    "data-state": `deferred`,
                    children: p(`settings:about.updateStatus.restartToUpdate`),
                  })
                : L
                  ? (0, z.jsx)(f, {
                      as: `span`,
                      variant: `ui-sm`,
                      color: `secondary`,
                      "data-testid": y.settingsPage.updateStatus,
                      "data-state": `checking`,
                      children: p(`settings:about.checking`),
                    })
                  : J
                    ? (0, z.jsx)(f, {
                        as: `span`,
                        variant: `ui-sm`,
                        className: N.updateAvailable,
                        "data-testid": y.settingsPage.updateStatus,
                        "data-state": `updateAvailable`,
                        children: Z
                          ? p(`settings:about.newVersionAvailable`, { version: `\u2066${Z}\u2069` })
                          : p(`settings:about.updateAvailable`),
                      })
                    : T &&
                      j &&
                      (0, z.jsx)(f, {
                        as: `span`,
                        variant: `ui-sm`,
                        color: `secondary`,
                        "data-testid": y.settingsPage.updateStatus,
                        "data-state": `upToDate`,
                        children: p(`settings:about.upToDate`),
                      }),
          ],
        }),
        children: (e) =>
          (0, z.jsxs)(z.Fragment, {
            children: [
              ve &&
                ye &&
                (0, z.jsx)(m, {
                  variant: `primary`,
                  size: `md`,
                  disabled: !0,
                  leftIcon: (0, z.jsx)(i, { size: 20 }),
                  "data-testid": y.settingsPage.updateDownloading,
                  ...Y(e),
                  children: (0, z.jsx)(n, { percent: be }),
                }),
              ve &&
                !ye &&
                (0, z.jsx)(m, {
                  variant: `primary`,
                  size: `md`,
                  onClick: () => void ce(),
                  loading: F || le,
                  leftIcon: (0, z.jsx)(ne, { width: 20, height: 20 }),
                  "data-testid": y.settingsPage.updateRestart,
                  ...Y(e),
                  children: p(`app:update.restartToUpdate`),
                }),
              $ &&
                (0, z.jsx)(m, {
                  variant: `secondary`,
                  size: `md`,
                  onClick: () => void (h === `forced` ? se() : P()),
                  "data-testid": y.settingsPage.updateRetry,
                  ...Y(e),
                  children: p(`settings:about.retry`),
                }),
              xe &&
                (0, z.jsx)(m, {
                  variant: `secondary`,
                  size: `md`,
                  onClick: () => void ue(),
                  loading: L,
                  "data-testid": y.settingsPage.checkNowButton,
                  ...Y(e),
                  children: p(`settings:about.checkNow`),
                }),
            ],
          }),
      }),
      (0, z.jsx)(A, {
        id: `eos-sdk-version`,
        label: p(`settings:about.eosSdkVersion`),
        descriptionNode: (0, z.jsx)(f, {
          as: `span`,
          variant: `ui-sm`,
          color: `secondary`,
          className: N.copyable,
          "data-testid": y.settingsPage.eosSdkVersionLabel,
          children: (0, z.jsx)(c, { dir: `ltr`, children: fe ?? `—` }),
        }),
      }),
      (0, z.jsx)(A, {
        id: `release-notes`,
        label: p(`whatsNew:releaseNotes`),
        description: p(`settings:about.releaseNotesDescription`),
        children: (t) =>
          (0, z.jsx)(m, {
            variant: `secondary`,
            size: `md`,
            onClick: e,
            "data-testid": y.settingsPage.releaseNotesButton,
            ...Y(t),
            children: p(`common:actions.view`),
          }),
      }),
      (0, z.jsx)(A, {
        id: `attributions`,
        label: p(`settings:about.attributions.label`),
        description: p(`settings:about.attributions.description`),
        descriptionNode: W
          ? (0, z.jsxs)(`span`, {
              className: N.versionLine,
              children: [
                (0, z.jsx)(f, {
                  as: `span`,
                  variant: `ui-sm`,
                  color: `secondary`,
                  children: p(`settings:about.attributions.description`),
                }),
                (0, z.jsx)(f, {
                  as: `span`,
                  variant: `ui-sm`,
                  color: `secondary`,
                  children: p(`settings:about.attributions.openFailed`),
                }),
              ],
            })
          : void 0,
        children: (e) =>
          (0, z.jsx)(m, {
            variant: `secondary`,
            size: `md`,
            onClick: () => void K(),
            "data-testid": y.settingsPage.thirdPartyNoticesButton,
            ...Y(e),
            children: p(`common:actions.open`),
          }),
      }),
      (0, z.jsx)(A, {
        id: `logs`,
        label: p(`settings:about.logs`),
        description: p(`settings:about.logsDescription`),
        children: (e) =>
          (0, z.jsx)(m, {
            variant: `secondary`,
            size: `md`,
            onClick: he,
            "data-testid": y.settingsPage.openLogsFolderButton,
            ...Y(e),
            children: p(`settings:about.openLogsFolder`),
          }),
      }),
      (0, z.jsx)(A, {
        id: `clear-caches`,
        label: p(`settings:about.cachedData.title`),
        description: R.status === `error` ? void 0 : p(`settings:about.cachedData.description`),
        descriptionNode:
          R.status === `error`
            ? (0, z.jsx)(f, {
                as: `span`,
                variant: `ui-sm`,
                color: `critical`,
                role: `alert`,
                children: p(`settings:about.cachedData.error`),
              })
            : void 0,
        children: ({ labelId: e, descriptionId: t }) =>
          (0, z.jsxs)(`div`, {
            className: N.cacheControl,
            children: [
              (0, z.jsx)(f, {
                as: `span`,
                variant: `ui-md`,
                color: `secondary`,
                className: N.cacheSize,
                "data-testid": y.settingsPage.cacheSize,
                children:
                  R.bytes === void 0
                    ? R.measuring
                      ? p(`settings:about.cachedData.measuring`)
                      : null
                    : B(R.bytes),
              }),
              (0, z.jsx)(m, {
                variant: `secondary`,
                size: `md`,
                onClick: () => void R.clear(),
                "data-testid": y.settingsPage.clearCachesButton,
                disabled: R.disabled,
                loading: R.status === `clearing`,
                "aria-describedby": [e, t].filter(Boolean).join(` `),
                children: p(`settings:about.cachedData.action`),
              }),
            ],
          }),
      }),
      (0, z.jsx)(pe, {}),
      U &&
        (0, z.jsx)(A, {
          id: `feedback-history`,
          label: p(`feedback:history.settingLabel`),
          description: p(`settings:about.feedbackHistoryDescription`),
          children: (e) =>
            (0, z.jsx)(m, {
              variant: `secondary`,
              size: `md`,
              onClick: u,
              "data-testid": y.settingsPage.feedbackHistoryButton,
              ...Y(e),
              children: p(`common:actions.view`),
            }),
        }),
    ],
  });
}
export { X as default };
//# sourceMappingURL=settingsPaneAbout.js.map
