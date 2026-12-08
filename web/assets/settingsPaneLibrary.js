import { r as e } from "./rolldown-runtime.js";
import { F as t, N as n, h as r } from "./eds.js";
import {
  A as i,
  C as a,
  F as o,
  Nt as s,
  Pt as c,
  Q as l,
  Z as u,
  d,
  lt as f,
} from "./notificationStore.js";
import { Ct as p, at as m, bt as h, dt as g, gt as _, st as v } from "./useLaunchArgsPreview.js";
import { N as y, h as b, m as x } from "./main.js";
import { n as S, r as C } from "./SettingsModal.js";
import { B as w } from "./EdsViewModeSelect.js";
import { S as T, c as E, n as D, x as O } from "./global.js";
import { It as k, xt as A } from "./icons.js";
import { n as j, t as M } from "./useInstallScanEntryPoint.js";
import { a as N, m as P, t as F } from "./useLibrary.js";
import { k as I } from "./ipc.js";
import { n as L } from "./bindings.js";
function R() {
  return l({ queryKey: _.sourceStates, queryFn: h, staleTime: 1 / 0 });
}
function z() {
  let e = f();
  return u({
    mutationFn: ({ source: e, enabled: t }) => p(e, t),
    onSuccess: () => {
      e.invalidateQueries({ queryKey: _.all });
    },
  });
}
var B = { sourceRow: `_0ZEAVl2G`, result: `Moc6-pEf`, error: `jMgLGFQK` },
  V = O();
function H({ state: e }) {
  let { t } = w(`externalLibrary`),
    n = y[e.source],
    i = b[e.source],
    a = z(),
    o = a.isPending,
    s = e.lastOutcome,
    c = s?.kind === `completed` ? t(`settings.result.found`, { count: s.gameCount }) : null,
    l =
      s?.kind === `failed`
        ? t(`settings.error.${s.reason}`, { store: n })
        : a.isError
          ? t(`settings.error.generic`, { store: n })
          : null;
  return (0, V.jsxs)(`div`, {
    id: `external-source-${e.source}`,
    className: B.sourceRow,
    "data-testid": D.settingsPage.externalSourceRow(e.source),
    children: [
      (0, V.jsx)(C, {
        label: t(`settings.title`, { store: n }),
        description: t(`settings.description`, { store: n }),
        labelIcon: (0, V.jsx)(i, { width: 20, height: 20 }),
        children: ({ labelId: t, descriptionId: n }) =>
          (0, V.jsx)(r, {
            size: `lg`,
            checked: e.enabled,
            disabled: o,
            onChange: (t) => a.mutate({ source: e.source, enabled: t }),
            "aria-labelledby": t,
            "aria-describedby": n,
            "data-testid": D.settingsPage.externalSourceToggle(e.source),
          }),
      }),
      l === null
        ? c !== null &&
          (0, V.jsx)(`span`, {
            className: B.result,
            role: `status`,
            "data-testid": D.settingsPage.externalSourceResult(e.source),
            children: c,
          })
        : (0, V.jsx)(`span`, {
            className: B.error,
            role: `status`,
            "data-testid": D.settingsPage.externalSourceError(e.source),
            children: l,
          }),
    ],
  });
}
var U = e(T(), 1),
  W = { thumbnail: `Lr2LjC6M`, image: `AOqSxGCz`, placeholder: `DG-8xrN1` };
function G({ catalogItem: e, className: t }) {
  let n = P(e),
    r = N(),
    i = (0, U.useCallback)(() => {
      n?.cdnUrl && r(n.md5 ?? null, n.cdnUrl);
    }, [r, n?.cdnUrl, n?.md5]),
    {
      src: a,
      errored: o,
      onLoad: s,
      onError: c,
    } = x(n?.cdnUrl ?? null, n?.localUrl ?? null, { onLocalError: i });
  return (0, V.jsx)(`div`, {
    className: [W.thumbnail, t ?? ``].filter(Boolean).join(` `),
    children:
      a && !o
        ? (0, V.jsx)(`img`, {
            className: W.image,
            src: a,
            alt: ``,
            width: 24,
            height: 32,
            onLoad: s,
            onError: c,
          })
        : (0, V.jsx)(`div`, { className: W.placeholder, "aria-hidden": `true` }),
  });
}
var K = { hiddenList: `rr0AviHp`, hiddenRow: `Uf-EnY0j`, hiddenTitle: `Vp6rY9fs` };
function q({ items: e, onUnhide: t, focusAfterLast: r }) {
  let { t: o } = w(`games`),
    s = g((e) => e.catalog),
    c = (0, U.useRef)(new Map()),
    l = (n) => {
      let a = e[n + 1] ?? e[n - 1],
        o = a && c.current.get(i(a.appId));
      o ? o.focus() : r(), t(e[n]);
    },
    u = (e) => {
      e.key === `Enter` && e.repeat && e.preventDefault();
    };
  return (0, V.jsx)(`ul`, {
    id: `library-hidden-items-list`,
    className: K.hiddenList,
    children: e.map((e, t) => {
      let r = i(e.appId),
        d = a(e, s[e.appId.itemId]);
      return (0, V.jsxs)(
        `li`,
        {
          className: K.hiddenRow,
          children: [
            (0, V.jsx)(G, { catalogItem: s[e.appId.itemId] }),
            (0, V.jsx)(`span`, { className: K.hiddenTitle, title: d, children: d }),
            (0, V.jsx)(n, {
              variant: `secondary`,
              size: `sm`,
              ref: (e) => (
                e && c.current.set(r, e),
                () => {
                  c.current.delete(r);
                }
              ),
              onClick: () => l(t),
              onKeyDown: u,
              "data-testid": D.settingsPage.unhideItemButton(r),
              "aria-label": `${o(`actions.unhide`)} ${d}`,
              children: o(`actions.unhide`),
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
};
function Y() {
  let { t: e } = w(`settings`),
    t = f(),
    [n, r] = (0, U.useState)(!1),
    a = l({
      queryKey: m,
      queryFn: async () => {
        let e = await L.getLibrarySettings();
        if (e.status === `error`) throw e.error;
        return e.data;
      },
    }),
    { data: p } = F(),
    h = I((e) => e.setShowHiddenItems),
    g = v(),
    _ = d((e) => e.addToast),
    y = a.data,
    b = y?.showHiddenItems ?? !1,
    x = (0, U.useMemo)(() => new Set(y?.hiddenItems ?? []), [y?.hiddenItems]),
    S = (0, U.useMemo)(() => (p ?? []).filter((e) => x.has(i(e.appId))), [p, x]),
    C = S.length;
  (0, U.useEffect)(() => {
    C === 0 && r(!1);
  }, [C]);
  let T = u({
    meta: { errorReported: !0 },
    mutationFn: async (e) => {
      let t = await L.patchSettings({ showHiddenItems: e });
      if (t.status === `error`) throw t.error;
    },
    onError: (t) => {
      E(
        o(t) ? `warn` : `error`,
        `Settings.Library.HiddenItemsSaveFailed`,
        `failed to persist show-hidden-items`,
        { ...c(t), context: { error: s(t) } },
      ),
        _(e(`library.showHiddenItemsFailed`), `error`);
    },
    onSuccess: (e, n) => {
      h(n), t.invalidateQueries({ queryKey: m });
    },
  });
  return {
    showHiddenItems: b,
    setShowHiddenItems: (e) => T.mutate(e),
    hiddenOwnedItems: S,
    hiddenCount: C,
    listOpen: n && C > 0,
    toggleList: () => r((e) => !e),
    unhide: (e) => g(e, !1),
    busy: a.isPending || T.isPending,
  };
}
function X() {
  let { t: e } = w([`settings`, `importScan`]),
    { t: n, i18n: i } = w(`externalLibrary`),
    a = Y(),
    o = j(),
    { data: s } = R(),
    c = Z(s ?? [], i.language),
    l = (0, U.useRef)(null);
  return (0, V.jsxs)(S, {
    heading: e(`settings:nav.library`),
    "data-testid": D.settingsPage.librarySection,
    children: [
      (0, V.jsx)(C, {
        id: `show-hidden-items`,
        label: e(`settings:library.showHiddenItems`),
        labelIcon: (0, V.jsx)(A, { width: 20, height: 20 }),
        children: ({ labelId: e }) =>
          (0, V.jsx)(r, {
            size: `lg`,
            checked: a.showHiddenItems,
            ref: l,
            onChange: a.setShowHiddenItems,
            disabled: a.busy,
            "aria-labelledby": e,
            "data-testid": D.settingsPage.showHiddenItemsToggle,
          }),
      }),
      a.hiddenCount > 0 &&
        (0, V.jsxs)(`div`, {
          className: J.disclosure,
          children: [
            (0, V.jsx)(C, {
              as: `button`,
              type: `button`,
              id: `manage-hidden-items`,
              onClick: a.toggleList,
              "aria-expanded": a.listOpen,
              "aria-controls": `library-hidden-items-list`,
              "data-testid": D.settingsPage.manageHiddenItemsTrigger,
              label: e(`settings:library.manageHiddenItems`, { count: a.hiddenCount }),
              children: (0, V.jsx)(k, {
                width: 24,
                height: 24,
                className: a.listOpen ? J.chevronOpen : J.chevron,
              }),
            }),
            a.listOpen &&
              (0, V.jsx)(q, {
                items: a.hiddenOwnedItems,
                onUnhide: a.unhide,
                focusAfterLast: () => l.current?.focus(),
              }),
          ],
        }),
      o.offered && (0, V.jsx)(Q, {}),
      (s ?? []).map((e, r) =>
        (0, V.jsxs)(
          U.Fragment,
          {
            children: [
              r === 0 &&
                (0, V.jsx)(t, {
                  status: `info`,
                  title: n(`settings.storesDisclaimerTitle`, { stores: c.and }),
                  className: J.externalDisclaimer,
                  "data-testid": D.settingsPage.externalSourcesDisclaimer,
                  children: n(`settings.storesDisclaimer`, { stores: c.and, storesOr: c.or }),
                }),
              (0, V.jsx)(H, { state: e }),
            ],
          },
          e.source,
        ),
      ),
    ],
  });
}
function Z(e, t) {
  let n = e.map((e) => y[e.source]);
  return {
    and: new Intl.ListFormat(t, { type: `conjunction` }).format(n),
    or: new Intl.ListFormat(t, { type: `disjunction` }).format(n),
  };
}
function Q() {
  let { t: e } = w(`importScan`),
    { isRunning: t, busy: r, start: i } = M();
  return (0, V.jsx)(C, {
    id: `install-scan`,
    label: e(`settings.title`),
    description: e(`settings.description`),
    "data-testid": D.settingsPage.installScanRow,
    children: (0, V.jsx)(n, {
      variant: `secondary`,
      size: `md`,
      disabled: r,
      onClick: i,
      "aria-label": t ? e(`settings.busyAria`) : void 0,
      "data-testid": D.settingsPage.installScanButton,
      children: e(t ? `settings.busy` : `settings.action`),
    }),
  });
}
export { X as default };
//# sourceMappingURL=settingsPaneLibrary.js.map
