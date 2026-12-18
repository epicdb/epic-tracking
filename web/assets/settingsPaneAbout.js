import { r as e } from "./rolldown-runtime.js";
import {
  $r as t,
  Ci as n,
  Jr as r,
  Qr as i,
  Wr as a,
  Yr as o,
  bi as s,
  ei as c,
  gi as l,
  ti as ee,
  ut as te,
  wr as u,
  xi as d,
} from "./main.js";
import { M as f, N as p, P as m, R as h, b as g } from "./eds.js";
import { Kt as ne } from "./icons.js";
import { t as re } from "./useByteFormatters.js";
import { t as ie } from "./useFeatureFlag.js";
import { C as ae, S as _, l as v, n as y } from "./global.js";
import {
  B as b,
  Lt as x,
  R as S,
  Rt as C,
  et as oe,
  pt as w,
  tt as T,
} from "./notificationStore.js";
import { n as E } from "./ipc.js";
import { B as D } from "./EdsViewModeSelect.js";
import { n as O } from "./bindings.js";
import { a as k, i as se } from "./SettingsModal.js";
import { r as A } from "./unwrapResult.js";
var j = e(ae(), 1),
  M = {
    versionLine: `_5kYS1ZeC`,
    updateAvailable: `DHw5w61b`,
    cacheControl: `iFyl7s-U`,
    cacheSize: `Qt1TKOdW`,
    copyable: `k2K35gTl`,
  };
function N(e) {
  return `\u2068${e}\u2069`;
}
var ce = `prod`;
function P(e, t) {
  switch (t.kind) {
    case `sessionToken`:
      return t.environment === ce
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
      return P(e, t.credential);
  }
}
function I(e, t) {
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
      return e(`about.removeLauncherData.content.compatPrefix`, { title: N(t.title) });
    case `orphanCompatPrefix`:
      return e(`about.removeLauncherData.content.orphanCompatPrefix`, { folder: N(t.title) });
    case `game`:
    case `engine`:
    case `app`:
      return t.title;
  }
}
function R(e, t) {
  switch (t.kind) {
    case `gameRunning`:
      return e(`about.removeLauncherData.refusal.gameRunning`, { title: N(t.title) });
    case `editorRunning`:
      return e(`about.removeLauncherData.refusal.editorRunning`, { title: N(t.title) });
    case `savesSyncing`:
      return e(`about.removeLauncherData.refusal.savesSyncing`, { title: N(t.title) });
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
  B = _();
function V({ children: e }) {
  return (0, B.jsx)(u, { dir: `ltr`, className: z.machineText, children: e });
}
function H({ packageRemoval: e, testId: t }) {
  let { t: n } = D(`settings`);
  return (0, B.jsxs)(`div`, {
    className: z.block,
    "data-testid": t,
    "data-kind": e.kind,
    children: [
      (0, B.jsx)(h, {
        as: `p`,
        variant: `body-md`,
        color: `secondary`,
        className: z.text,
        children:
          e.kind === `debCommand`
            ? n(`about.removeLauncherData.packageRemoval.deb`)
            : n(`about.removeLauncherData.packageRemoval.appImage`),
      }),
      (0, B.jsx)(h, {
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
  let { t } = D(`errors`);
  return (0, B.jsx)(h, {
    as: `p`,
    variant: `body-md`,
    color: `critical`,
    role: `alert`,
    className: z.text,
    "data-testid": U.removeLauncherDataError,
    "data-error-code": S(e) ? e.code : void 0,
    children: b(e, t),
  });
}
function G({ item: e }) {
  let { t } = D(`settings`),
    n = e.path ?? e.entryName;
  return (0, B.jsxs)(B.Fragment, {
    children: [
      (0, B.jsx)(h, { as: `span`, variant: `body-md`, children: F(t, e.kind) }),
      n !== null &&
        (0, B.jsx)(h, {
          as: `span`,
          variant: `body-sm`,
          color: `secondary`,
          children: (0, B.jsx)(V, { children: n }),
        }),
    ],
  });
}
function K({ state: e }) {
  let { t } = D([`settings`, `app`, `common`]),
    { t: n } = D(`settings`),
    r = re(),
    i = (0, j.useId)(),
    a = (0, j.useId)(),
    { isOpen: o, pending: s, preview: c } = e;
  (0, j.useEffect)(() => {
    if (!o) return;
    let e = setTimeout(() => document.getElementById(a)?.focus(), 0);
    return () => clearTimeout(e);
  }, [o, a]),
    (0, j.useEffect)(() => {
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
    footer: (0, B.jsxs)(f, {
      children: [
        (0, B.jsx)(m, {
          type: `button`,
          variant: `secondary`,
          id: a,
          disabled: s,
          onClick: e.cancel,
          "data-testid": U.removeLauncherDataCancel,
          children: t(`common:actions.cancel`),
        }),
        (0, B.jsx)(m, {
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
        (0, B.jsx)(h, {
          as: `p`,
          variant: `body-md`,
          color: `secondary`,
          id: i,
          className: z.text,
          children: t(`settings:about.removeLauncherData.dialog.intro`),
        }),
        e.previewLoading &&
          (0, B.jsx)(h, {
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
                  children: (0, B.jsx)(h, {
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
              (0, B.jsx)(h, {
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
              (0, B.jsx)(h, {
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
                        (0, B.jsx)(h, {
                          as: `span`,
                          variant: `body-sm`,
                          color: `secondary`,
                          children: I(n, e.reason),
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
              (0, B.jsx)(h, {
                as: `h3`,
                variant: `ui-md`,
                weight: `bold`,
                id: `${i}-content`,
                className: z.text,
                children: t(`settings:about.removeLauncherData.dialog.contentHeading`),
              }),
              (0, B.jsx)(p, {
                checked: e.deleteContent,
                onClick: () => e.setDeleteContent(!e.deleteContent),
                label: t(`settings:about.removeLauncherData.removeContent`),
                buttonProps: { disabled: s },
                "data-testid": U.removeLauncherDataContentCheckbox,
              }),
              !e.deleteContent &&
                (0, B.jsx)(h, {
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
                            (0, B.jsx)(h, {
                              as: `span`,
                              variant: `body-md`,
                              className: z.itemTitle,
                              children: L(n, e),
                            }),
                            e.sizeBytes !== null &&
                              (0, B.jsx)(h, {
                                as: `span`,
                                variant: `body-sm`,
                                color: `secondary`,
                                className: z.itemSize,
                                children: r(e.sizeBytes),
                              }),
                          ],
                        }),
                        (0, B.jsx)(h, {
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
var q = [`launcherDataRemovalPreview`],
  ue = 2e3;
function J(e) {
  return S(e) ? e.code : void 0;
}
function de() {
  let e = w(),
    [t, n] = (0, j.useState)(!1),
    [r, i] = (0, j.useState)(!1),
    a = T({
      queryKey: q,
      queryFn: async () => {
        try {
          let e = await A(O.getLauncherDataRemovalPreview());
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
              { ...C(e), context: { error: x(e) } },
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
      refetchInterval: (e) => (t && (e.state.data?.refusals.length ?? 0) > 0 ? ue : !1),
      meta: { errorReported: !0 },
    }),
    o = oe({
      mutationFn: (e) => A(O.removeLauncherData(e, `remove_launcher_data`)),
      meta: { errorReported: !0 },
      onError: (t, n) => {
        v(`warn`, `Settings.LauncherDataRemovalFailed`, `remove launcher data failed`, {
          ...C(t),
          context: { error: x(t), deleteContent: n },
        }),
          J(t) === `LAUNCHER_DATA_REMOVAL_REFUSED` && e.invalidateQueries({ queryKey: q });
      },
    }),
    { reset: s, mutate: c } = o,
    l = o.isPending || o.isSuccess,
    ee = (0, j.useCallback)(() => {
      e.removeQueries({ queryKey: q }), s(), i(!1), n(!0);
    }, [e, s]),
    te = (0, j.useCallback)(() => {
      l || n(!1);
    }, [l]),
    u = a.data,
    d = u !== void 0 && u.refusals.length === 0 && !l,
    f = r && (u?.content.length ?? 0) > 0,
    p = (0, j.useCallback)(() => {
      d && c(f);
    }, [d, c, f]),
    m = o.error !== null && J(o.error) !== `LAUNCHER_DATA_REMOVAL_REFUSED` ? o.error : null;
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
function fe() {
  let { t: e } = D(`settings`),
    t = de();
  return (0, B.jsxs)(B.Fragment, {
    children: [
      (0, B.jsx)(k, {
        id: `remove-launcher-data`,
        label: e(`about.removeLauncherData.title`),
        description: e(`about.removeLauncherData.description`),
        children: ({ labelId: n, descriptionId: r }) => {
          let i = `${n}-action`;
          return (0, B.jsx)(m, {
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
      (0, B.jsx)(K, { state: t }),
    ],
  });
}
var Y = [`cache-size`];
function pe() {
  let e = w(),
    t = T({
      queryKey: Y,
      queryFn: () => E(`get_cache_size`),
      staleTime: 0,
      gcTime: 0,
      refetchOnWindowFocus: !1,
      retry: !1,
    }),
    [r, i] = (0, j.useState)(`idle`),
    a = (0, j.useCallback)(async () => {
      i(`clearing`);
      try {
        await E(`clear_caches`);
      } catch (t) {
        v(`warn`, `Settings.CacheClearFailed`, `Clearing the caches failed`, {
          ...C(t),
          context: { error: t },
        }),
          i(`error`),
          e.invalidateQueries({ queryKey: Y });
        return;
      }
      try {
        await n();
      } catch (t) {
        v(
          `warn`,
          `Settings.CacheClearRelaunchFailed`,
          `Failed to relaunch after clearing the caches`,
          { ...C(t), context: { error: t } },
        ),
          i(`error`),
          e.invalidateQueries({ queryKey: Y });
      }
    }, [e]);
  return {
    bytes: typeof t.data == `number` ? t.data : void 0,
    measuring: t.isPending,
    clear: a,
    status: r,
    disabled: r === `clearing` || t.isFetching,
  };
}
function me() {
  E(`open_logs_folder`).catch((e) => {
    v(`warn`, `Settings.LogsFolderOpenFailed`, `open_logs_folder failed`, {
      ...C(e),
      context: { error: x(e) },
    });
  });
}
function X({ labelId: e, descriptionId: t }) {
  let n = `${e}-action`;
  return { id: n, "aria-labelledby": `${e} ${n}`, "aria-describedby": t };
}
function Z({ onViewReleaseNotes: e, onViewFeedbackHistory: n }) {
  let { t: f } = D([`settings`, `whatsNew`, `feedback`, `app`, `common`]),
    p = i((e) => e.decision),
    g = i((e) => e.targetVersion),
    ae = i((e) => e.lazyDownloadStatus),
    _ = i(t),
    v = i(c),
    b = i((e) => e.forcedDownloadStatus),
    x = i((e) => e.forcedFailReason),
    S = i((e) => e.lazyProgress),
    C = i((e) => e.forcedProgress),
    oe = i((e) => e.forcedPhase),
    w = i((e) => e.ldReady),
    A = i((e) => e.flagsLive),
    N = i((e) => e.retryLazyDownload),
    ce = i((e) => e.retryForcedDownload),
    P = i((e) => e.updateNow),
    F = i((e) => e.installRequested),
    I = i((e) => e.lazyInstallInProgress),
    L = i((e) => e.selfUpdateDeferred),
    R = i((e) => e.manualCheckRunning),
    le = i((e) => e.checkForUpdateNow),
    z = pe(),
    V = re(),
    H = ie(s, !1),
    U = d(),
    W = H && U,
    [G, K] = (0, j.useState)(!1),
    q = async () => {
      let e = await O.openThirdPartyNotices();
      K(e.status === `error`);
    },
    [ue, J] = (0, j.useState)(`0.0.0`);
  (0, j.useEffect)(() => {
    let e = !1;
    return (
      (async () => {
        try {
          let t = await te();
          e || J(t);
        } catch {}
      })(),
      () => {
        e = !0;
      }
    );
  }, []);
  let { data: de } = T({
      queryKey: [`eos-sdk-version`],
      queryFn: () => E(`get_eos_sdk_version`),
      staleTime: 1 / 0,
      gcTime: 1 / 0,
    }),
    Y = p !== `none` && g !== ``,
    Z = a(g),
    he = /^\d+\.\d+\.\d+$/.test(Z) ? Z : null,
    Q = p === `forced` ? b : p === `lazy` ? ae : null,
    ge = p === `forced` && Q === `dismissed` && ee(x),
    $ = Y && (Q === `failed` || ge),
    _e = v || (p === `forced` && x === `write`),
    ve = Y && !L && !$ && Q !== `dismissed`,
    ye = (F || (p === `forced` ? oe === `downloading` : Q === `checking`)) && Q !== `downloaded`,
    be = l((p === `forced` ? C : p === `lazy` ? S : null) ?? null),
    xe = !L && p === `none`;
  return (0, B.jsxs)(se, {
    heading: f(`settings:nav.about`),
    "data-testid": `settings-about-section`,
    children: [
      (0, B.jsx)(k, {
        id: `version`,
        label: f(`settings:about.version`),
        descriptionNode: (0, B.jsxs)(`span`, {
          className: M.versionLine,
          children: [
            (0, B.jsx)(h, {
              as: `span`,
              variant: `ui-sm`,
              color: `secondary`,
              className: M.copyable,
              "data-testid": y.settingsPage.versionLabel,
              children: (0, B.jsx)(u, { dir: `ltr`, children: a(ue) }),
            }),
            $
              ? (0, B.jsx)(h, {
                  as: `span`,
                  variant: `ui-sm`,
                  color: `secondary`,
                  "data-testid": y.settingsPage.updateStatus,
                  "data-state": _e ? `notWritable` : `downloadFailed`,
                  children: f(
                    _e
                      ? `settings:about.updateStatus.notWritable`
                      : _
                        ? `settings:about.updateStatus.downloadBlocked`
                        : `settings:about.updateStatus.downloadFailed`,
                  ),
                })
              : Y && L
                ? (0, B.jsx)(h, {
                    as: `span`,
                    variant: `ui-sm`,
                    color: `secondary`,
                    "data-testid": y.settingsPage.updateStatus,
                    "data-state": `deferred`,
                    children: f(`settings:about.updateStatus.restartToUpdate`),
                  })
                : R
                  ? (0, B.jsx)(h, {
                      as: `span`,
                      variant: `ui-sm`,
                      color: `secondary`,
                      "data-testid": y.settingsPage.updateStatus,
                      "data-state": `checking`,
                      children: f(`settings:about.checking`),
                    })
                  : Y
                    ? (0, B.jsx)(h, {
                        as: `span`,
                        variant: `ui-sm`,
                        className: M.updateAvailable,
                        "data-testid": y.settingsPage.updateStatus,
                        "data-state": `updateAvailable`,
                        children: he
                          ? f(`settings:about.newVersionAvailable`, {
                              version: `\u2066${he}\u2069`,
                            })
                          : f(`settings:about.updateAvailable`),
                      })
                    : w &&
                      A &&
                      (0, B.jsx)(h, {
                        as: `span`,
                        variant: `ui-sm`,
                        color: `secondary`,
                        "data-testid": y.settingsPage.updateStatus,
                        "data-state": `upToDate`,
                        children: f(`settings:about.upToDate`),
                      }),
          ],
        }),
        children: (e) =>
          (0, B.jsxs)(B.Fragment, {
            children: [
              ve &&
                ye &&
                (0, B.jsx)(m, {
                  variant: `primary`,
                  size: `md`,
                  disabled: !0,
                  leftIcon: (0, B.jsx)(r, { size: 20 }),
                  "data-testid": y.settingsPage.updateDownloading,
                  ...X(e),
                  children: (0, B.jsx)(o, { percent: be }),
                }),
              ve &&
                !ye &&
                (0, B.jsx)(m, {
                  variant: `primary`,
                  size: `md`,
                  onClick: () => void P(),
                  loading: F || I,
                  leftIcon: (0, B.jsx)(ne, { width: 20, height: 20 }),
                  "data-testid": y.settingsPage.updateRestart,
                  ...X(e),
                  children: f(`app:update.restartToUpdate`),
                }),
              $ &&
                (0, B.jsx)(m, {
                  variant: `secondary`,
                  size: `md`,
                  onClick: () => void (p === `forced` ? ce() : N()),
                  "data-testid": y.settingsPage.updateRetry,
                  ...X(e),
                  children: f(`settings:about.retry`),
                }),
              xe &&
                (0, B.jsx)(m, {
                  variant: `secondary`,
                  size: `md`,
                  onClick: () => void le(),
                  loading: R,
                  "data-testid": y.settingsPage.checkNowButton,
                  ...X(e),
                  children: f(`settings:about.checkNow`),
                }),
            ],
          }),
      }),
      (0, B.jsx)(k, {
        id: `eos-sdk-version`,
        label: f(`settings:about.eosSdkVersion`),
        descriptionNode: (0, B.jsx)(h, {
          as: `span`,
          variant: `ui-sm`,
          color: `secondary`,
          className: M.copyable,
          "data-testid": y.settingsPage.eosSdkVersionLabel,
          children: (0, B.jsx)(u, { dir: `ltr`, children: de ?? `—` }),
        }),
      }),
      (0, B.jsx)(k, {
        id: `release-notes`,
        label: f(`whatsNew:releaseNotes`),
        description: f(`settings:about.releaseNotesDescription`),
        children: (t) =>
          (0, B.jsx)(m, {
            variant: `secondary`,
            size: `md`,
            onClick: e,
            "data-testid": y.settingsPage.releaseNotesButton,
            ...X(t),
            children: f(`common:actions.view`),
          }),
      }),
      (0, B.jsx)(k, {
        id: `attributions`,
        label: f(`settings:about.attributions.label`),
        description: f(`settings:about.attributions.description`),
        descriptionNode: G
          ? (0, B.jsxs)(`span`, {
              className: M.versionLine,
              children: [
                (0, B.jsx)(h, {
                  as: `span`,
                  variant: `ui-sm`,
                  color: `secondary`,
                  children: f(`settings:about.attributions.description`),
                }),
                (0, B.jsx)(h, {
                  as: `span`,
                  variant: `ui-sm`,
                  color: `secondary`,
                  children: f(`settings:about.attributions.openFailed`),
                }),
              ],
            })
          : void 0,
        children: (e) =>
          (0, B.jsx)(m, {
            variant: `secondary`,
            size: `md`,
            onClick: () => void q(),
            "data-testid": y.settingsPage.thirdPartyNoticesButton,
            ...X(e),
            children: f(`common:actions.open`),
          }),
      }),
      (0, B.jsx)(k, {
        id: `logs`,
        label: f(`settings:about.logs`),
        description: f(`settings:about.logsDescription`),
        children: (e) =>
          (0, B.jsx)(m, {
            variant: `secondary`,
            size: `md`,
            onClick: me,
            "data-testid": y.settingsPage.openLogsFolderButton,
            ...X(e),
            children: f(`settings:about.openLogsFolder`),
          }),
      }),
      (0, B.jsx)(k, {
        id: `clear-caches`,
        label: f(`settings:about.cachedData.title`),
        description: z.status === `error` ? void 0 : f(`settings:about.cachedData.description`),
        descriptionNode:
          z.status === `error`
            ? (0, B.jsx)(h, {
                as: `span`,
                variant: `ui-sm`,
                color: `critical`,
                role: `alert`,
                children: f(`settings:about.cachedData.error`),
              })
            : void 0,
        children: ({ labelId: e, descriptionId: t }) =>
          (0, B.jsxs)(`div`, {
            className: M.cacheControl,
            children: [
              (0, B.jsx)(h, {
                as: `span`,
                variant: `ui-md`,
                color: `secondary`,
                className: M.cacheSize,
                "data-testid": y.settingsPage.cacheSize,
                children:
                  z.bytes === void 0
                    ? z.measuring
                      ? f(`settings:about.cachedData.measuring`)
                      : null
                    : V(z.bytes),
              }),
              (0, B.jsx)(m, {
                variant: `secondary`,
                size: `md`,
                onClick: () => void z.clear(),
                "data-testid": y.settingsPage.clearCachesButton,
                disabled: z.disabled,
                loading: z.status === `clearing`,
                "aria-describedby": [e, t].filter(Boolean).join(` `),
                children: f(`settings:about.cachedData.action`),
              }),
            ],
          }),
      }),
      (0, B.jsx)(fe, {}),
      W &&
        (0, B.jsx)(k, {
          id: `feedback-history`,
          label: f(`feedback:history.settingLabel`),
          description: f(`settings:about.feedbackHistoryDescription`),
          children: (e) =>
            (0, B.jsx)(m, {
              variant: `secondary`,
              size: `md`,
              onClick: n,
              "data-testid": y.settingsPage.feedbackHistoryButton,
              ...X(e),
              children: f(`common:actions.view`),
            }),
        }),
    ],
  });
}
export { Z as default };
//# sourceMappingURL=settingsPaneAbout.js.map
