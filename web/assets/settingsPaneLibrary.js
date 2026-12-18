import { r as e } from "./rolldown-runtime.js";
import { I as t, P as n, R as r, h as i } from "./eds.js";
import { H as a, I as o, L as s, v as c } from "./main.js";
import { a as l, i as u } from "./SettingsModal.js";
import { B as d } from "./EdsViewModeSelect.js";
import { C as f, S as p, l as m, n as h } from "./global.js";
import { Lt as g, St as _ } from "./icons.js";
import {
  E as v,
  G as y,
  I as b,
  Lt as x,
  N as S,
  R as C,
  Rt as w,
  d as T,
  et as E,
  pt as D,
  tt as O,
} from "./notificationStore.js";
import { n as k, t as A } from "./useInstallScanEntryPoint.js";
import { t as j } from "./LibraryCoverThumbnail.js";
import { dt as M, gt as N, kt as P, lt as F, wt as I, xt as L } from "./useLaunchArgsPreview.js";
import { t as R } from "./nativeDialog.js";
import { n as z } from "./useLibrary.js";
import { A as B } from "./ipc.js";
import { n as V } from "./bindings.js";
var H = { sourceRow: `_0ZEAVl2G`, result: `Moc6-pEf`, error: `jMgLGFQK` },
  U = p();
function W({ state: e }) {
  let { t } = d([`externalLibrary`]),
    n = a(e.source, t),
    r = c[e.source],
    o = s(),
    u = o.isPending,
    f = e.lastOutcome,
    p = f?.kind === `completed` ? t(`settings.result.found`, { count: f.gameCount }) : null,
    m =
      f?.kind === `failed`
        ? t(`settings.error.${f.reason}`, { store: n })
        : o.isError
          ? t(`settings.error.generic`, { store: n })
          : null;
  return (0, U.jsxs)(`div`, {
    id: `external-source-${e.source}`,
    className: H.sourceRow,
    "data-testid": h.settingsPage.externalSourceRow(e.source),
    children: [
      (0, U.jsx)(l, {
        label: t(`settings.title`, { store: n }),
        description: t(`settings.description`, { store: n }),
        labelIcon: (0, U.jsx)(r, { width: 20, height: 20 }),
        children: ({ labelId: t, descriptionId: n }) =>
          (0, U.jsx)(i, {
            size: `lg`,
            checked: e.enabled,
            loading: u,
            onChange: (t) => o.mutate({ source: e.source, enabled: t }),
            "aria-labelledby": t,
            "aria-describedby": n,
            "data-testid": h.settingsPage.externalSourceToggle(e.source),
          }),
      }),
      m === null
        ? p !== null &&
          (0, U.jsx)(`span`, {
            className: H.result,
            role: `status`,
            "data-testid": h.settingsPage.externalSourceResult(e.source),
            children: p,
          })
        : (0, U.jsx)(`span`, {
            className: H.error,
            role: `status`,
            "data-testid": h.settingsPage.externalSourceError(e.source),
            children: m,
          }),
    ],
  });
}
var G = e(f(), 1),
  K = { hiddenList: `rr0AviHp`, hiddenRow: `Uf-EnY0j`, hiddenTitle: `Vp6rY9fs` };
function q({ items: e, onUnhide: t, focusAfterLast: r }) {
  let { t: i } = d(`games`),
    a = N((e) => e.catalog),
    o = (0, G.useRef)(new Map()),
    s = (n) => {
      let i = e[n + 1] ?? e[n - 1],
        a = i && o.current.get(S(i.appId));
      a ? a.focus() : r(), t(e[n]);
    },
    c = (e) => {
      e.key === `Enter` && e.repeat && e.preventDefault();
    };
  return (0, U.jsx)(`ul`, {
    id: `library-hidden-items-list`,
    className: K.hiddenList,
    children: e.map((e, t) => {
      let r = S(e.appId),
        l = v(e, a[e.appId.itemId]);
      return (0, U.jsxs)(
        `li`,
        {
          className: K.hiddenRow,
          children: [
            (0, U.jsx)(j, { catalogItem: a[e.appId.itemId] }),
            (0, U.jsx)(`span`, { className: K.hiddenTitle, title: l, children: l }),
            (0, U.jsx)(n, {
              variant: `secondary`,
              size: `sm`,
              ref: (e) => (
                e && o.current.set(r, e),
                () => {
                  o.current.delete(r);
                }
              ),
              onClick: () => s(t),
              onKeyDown: c,
              "data-testid": h.settingsPage.unhideItemButton(r),
              "aria-label": `${i(`actions.unhide`)} ${l}`,
              children: i(`actions.unhide`),
            }),
          ],
        },
        r,
      );
    }),
  });
}
var J = {
    disclosure: `Fwokeewn`,
    externalDisclaimer: `cphctdOb`,
    chevron: `Kb0cNHoG`,
    chevronOpen: `xQMl6man`,
  },
  Y = { block: `WnmnKId8`, status: `_1wE-8Dxv` },
  X = new Set([
    `notAnApplication`,
    `notExecutable`,
    `unreadable`,
    `isTheLauncher`,
    `installedByEpic`,
  ]);
function Z(e) {
  return e !== null && X.has(e);
}
function Q(e) {
  let t = P(e);
  return Z(t) ? t : `failed`;
}
function $(e, t) {
  return e === `Windows`
    ? { multiple: !1, directory: !1, filters: [{ name: t, extensions: [`exe`] }] }
    : { multiple: !1, directory: !1 };
}
function ee(e) {
  let t = y(),
    n = D(),
    [r, i] = (0, G.useState)({ state: `idle` });
  return {
    status: r,
    browse: (0, G.useCallback)(async () => {
      let r = null;
      try {
        let n = await R($(t, e));
        r = typeof n == `string` ? n : null;
      } catch (e) {
        m(`debug`, `Library.ManualAppAddFailed`, `file dialog unavailable`, {
          context: { error: x(e) },
        });
        return;
      }
      if (r) {
        i({ state: `adding` });
        try {
          let e = await I(r);
          i({ state: `added`, title: e.title });
        } catch (e) {
          m(`warn`, `Library.ManualAppAddFailed`, `add_manual_application refused`, {
            ...w(e),
            context: { error: x(e) },
          }),
            i({ state: `rejected`, reason: Q(e) });
        } finally {
          await n.invalidateQueries({ queryKey: L.games });
        }
      }
    }, [t, e, n]),
  };
}
function te() {
  let { t: e } = d([`externalLibrary`]),
    { status: t, browse: i } = ee(e(`externalLibrary:manual.settingsRow.dialogFilterName`)),
    a = ne(t, e);
  return (0, U.jsxs)(`div`, {
    className: Y.block,
    children: [
      (0, U.jsx)(l, {
        id: `manual-applications`,
        label: e(`externalLibrary:manual.settingsRow.title`),
        description: e(`externalLibrary:manual.settingsRow.description`),
        "data-testid": h.settingsPage.manualAppRow,
        children: (0, U.jsx)(n, {
          variant: `secondary`,
          size: `md`,
          loading: t.state === `adding`,
          onClick: () => void i(),
          "data-testid": h.settingsPage.manualAppBrowse,
          children: e(`externalLibrary:manual.settingsRow.browse`),
        }),
      }),
      (0, U.jsx)(`div`, {
        "aria-live": `polite`,
        children:
          a !== null &&
          (0, U.jsx)(r, {
            as: `p`,
            variant: `ui-sm`,
            color: t.state === `rejected` ? `critical` : `secondary`,
            className: Y.status,
            "data-testid": h.settingsPage.manualAppStatus,
            "data-state": t.state,
            "data-reason": t.state === `rejected` ? t.reason : void 0,
            children: a,
          }),
      }),
    ],
  });
}
function ne(e, t) {
  switch (e.state) {
    case `idle`:
    case `adding`:
      return null;
    case `added`:
      return t(`externalLibrary:manual.settingsRow.added`, { title: e.title });
    case `rejected`:
      return e.reason === `failed`
        ? t(`externalLibrary:manual.settingsRow.failed`)
        : t(`externalLibrary:manual.settingsRow.rejected.${e.reason}`);
  }
}
function re() {
  let { t: e } = d(`settings`),
    t = D(),
    [n, r] = (0, G.useState)(!1),
    i = O({
      queryKey: F,
      queryFn: async () => {
        let e = await V.getLibrarySettings();
        if (e.status === `error`) throw e.error;
        return e.data;
      },
    }),
    { data: a } = z(),
    o = B((e) => e.setShowHiddenItems),
    s = M(),
    c = T((e) => e.addToast),
    l = i.data,
    u = l?.showHiddenItems ?? !1,
    f = (0, G.useMemo)(() => new Set(l?.hiddenItems ?? []), [l?.hiddenItems]),
    p = (0, G.useMemo)(() => (a ?? []).filter((e) => f.has(S(e.appId))), [a, f]),
    h = p.length;
  (0, G.useEffect)(() => {
    h === 0 && r(!1);
  }, [h]);
  let g = E({
    meta: { errorReported: !0 },
    mutationFn: async (e) => {
      let t = await V.patchSettings({ showHiddenItems: e });
      if (t.status === `error`) throw t.error;
    },
    onError: (t) => {
      m(
        C(t) ? `warn` : `error`,
        `Settings.Library.HiddenItemsSaveFailed`,
        `failed to persist show-hidden-items`,
        { ...w(t), context: { error: x(t) } },
      ),
        c(e(`library.showHiddenItemsFailed`), `error`);
    },
    onSuccess: (e, n) => {
      o(n), t.invalidateQueries({ queryKey: F });
    },
  });
  return {
    showHiddenItems: u,
    setShowHiddenItems: (e) => g.mutate(e),
    hiddenOwnedItems: p,
    hiddenCount: h,
    listOpen: n && h > 0,
    toggleList: () => r((e) => !e),
    unhide: (e) => s(e, !1),
    settingsLoading: i.isPending,
    saving: g.isPending,
  };
}
function ie() {
  let { t: e } = d([`settings`, `importScan`]),
    { t: n, i18n: r } = d([`externalLibrary`]),
    s = re(),
    c = k(),
    { data: f } = o(),
    p = b((e) => e.phase === `authenticated`),
    m = ae(
      (f ?? []).map((e) => a(e.source, n)),
      r.language,
    ),
    v = (0, G.useRef)(null);
  return (0, U.jsxs)(u, {
    heading: e(`settings:nav.library`),
    "data-testid": h.settingsPage.librarySection,
    children: [
      (0, U.jsx)(l, {
        id: `show-hidden-items`,
        label: e(`settings:library.showHiddenItems`),
        labelIcon: (0, U.jsx)(_, { width: 20, height: 20 }),
        children: ({ labelId: e }) =>
          (0, U.jsx)(i, {
            size: `lg`,
            checked: s.showHiddenItems,
            ref: v,
            onChange: s.setShowHiddenItems,
            disabled: s.settingsLoading,
            loading: s.saving,
            "aria-labelledby": e,
            "data-testid": h.settingsPage.showHiddenItemsToggle,
          }),
      }),
      s.hiddenCount > 0 &&
        (0, U.jsxs)(`div`, {
          className: J.disclosure,
          children: [
            (0, U.jsx)(l, {
              as: `button`,
              type: `button`,
              id: `manage-hidden-items`,
              onClick: s.toggleList,
              "aria-expanded": s.listOpen,
              "aria-controls": `library-hidden-items-list`,
              "data-testid": h.settingsPage.manageHiddenItemsTrigger,
              label: e(`settings:library.manageHiddenItems`, { count: s.hiddenCount }),
              children: (0, U.jsx)(g, {
                width: 24,
                height: 24,
                className: s.listOpen ? J.chevronOpen : J.chevron,
              }),
            }),
            s.listOpen &&
              (0, U.jsx)(q, {
                items: s.hiddenOwnedItems,
                onUnhide: s.unhide,
                focusAfterLast: () => v.current?.focus(),
              }),
          ],
        }),
      c.offered && (0, U.jsx)(oe, {}),
      p && (0, U.jsx)(te, {}),
      (f ?? []).map((e, r) =>
        (0, U.jsxs)(
          G.Fragment,
          {
            children: [
              r === 0 &&
                (0, U.jsx)(t, {
                  status: `info`,
                  title: n(`externalLibrary:settings.storesDisclaimerTitle`, { stores: m.and }),
                  className: J.externalDisclaimer,
                  "data-testid": h.settingsPage.externalSourcesDisclaimer,
                  children: n(`externalLibrary:settings.storesDisclaimer`, {
                    stores: m.and,
                    storesOr: m.or,
                  }),
                }),
              (0, U.jsx)(W, { state: e }),
            ],
          },
          e.source,
        ),
      ),
    ],
  });
}
function ae(e, t) {
  return {
    and: new Intl.ListFormat(t, { type: `conjunction` }).format(e),
    or: new Intl.ListFormat(t, { type: `disjunction` }).format(e),
  };
}
function oe() {
  let { t: e } = d(`importScan`),
    { isRunning: t, busy: r, start: i } = A();
  return (0, U.jsx)(l, {
    id: `install-scan`,
    label: e(`settings.title`),
    description: e(`settings.description`),
    "data-testid": h.settingsPage.installScanRow,
    children: (0, U.jsx)(n, {
      variant: `secondary`,
      size: `md`,
      "aria-disabled": r || void 0,
      "aria-busy": t || void 0,
      onClick: () => {
        r || i();
      },
      "aria-label": t ? e(`settings.busyAria`) : void 0,
      "data-testid": h.settingsPage.installScanButton,
      children: e(t ? `settings.busy` : `settings.action`),
    }),
  });
}
export { ie as default };
//# sourceMappingURL=settingsPaneLibrary.js.map
