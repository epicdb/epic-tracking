import { r as e } from "./rolldown-runtime.js";
import { F as t, L as n, N as r, h as i } from "./eds.js";
import {
  E as a,
  G as o,
  I as s,
  It as c,
  Lt as l,
  N as u,
  R as d,
  d as f,
  et as p,
  ft as m,
  tt as h,
} from "./notificationStore.js";
import {
  Dt as g,
  St as _,
  Tt as v,
  _t as y,
  at as b,
  bt as x,
  ft as S,
  st as C,
} from "./useLaunchArgsPreview.js";
import { P as w, h as T, m as ee } from "./main.js";
import { n as E, r as D } from "./SettingsModal.js";
import { B as O } from "./EdsViewModeSelect.js";
import { C as k, S as A, l as j, n as M } from "./global.js";
import { It as te, xt as ne } from "./icons.js";
import { n as N, t as P } from "./useInstallScanEntryPoint.js";
import { a as F, m as I, t as L } from "./useLibrary.js";
import { t as R } from "./nativeDialog.js";
import { k as z } from "./ipc.js";
import { n as B } from "./bindings.js";
function V() {
  return h({ queryKey: y.sourceStates, queryFn: _, staleTime: 1 / 0 });
}
function H() {
  let e = m();
  return p({
    mutationFn: ({ source: e, enabled: t }) => g(e, t),
    onSuccess: () => {
      e.invalidateQueries({ queryKey: y.all });
    },
  });
}
var U = { sourceRow: `_0ZEAVl2G`, result: `Moc6-pEf`, error: `jMgLGFQK` },
  W = A();
function G({ state: e }) {
  let { t } = O([`externalLibrary`]),
    n = w(e.source, t),
    r = T[e.source],
    a = H(),
    o = a.isPending,
    s = e.lastOutcome,
    c = s?.kind === `completed` ? t(`settings.result.found`, { count: s.gameCount }) : null,
    l =
      s?.kind === `failed`
        ? t(`settings.error.${s.reason}`, { store: n })
        : a.isError
          ? t(`settings.error.generic`, { store: n })
          : null;
  return (0, W.jsxs)(`div`, {
    id: `external-source-${e.source}`,
    className: U.sourceRow,
    "data-testid": M.settingsPage.externalSourceRow(e.source),
    children: [
      (0, W.jsx)(D, {
        label: t(`settings.title`, { store: n }),
        description: t(`settings.description`, { store: n }),
        labelIcon: (0, W.jsx)(r, { width: 20, height: 20 }),
        children: ({ labelId: t, descriptionId: n }) =>
          (0, W.jsx)(i, {
            size: `lg`,
            checked: e.enabled,
            disabled: o,
            onChange: (t) => a.mutate({ source: e.source, enabled: t }),
            "aria-labelledby": t,
            "aria-describedby": n,
            "data-testid": M.settingsPage.externalSourceToggle(e.source),
          }),
      }),
      l === null
        ? c !== null &&
          (0, W.jsx)(`span`, {
            className: U.result,
            role: `status`,
            "data-testid": M.settingsPage.externalSourceResult(e.source),
            children: c,
          })
        : (0, W.jsx)(`span`, {
            className: U.error,
            role: `status`,
            "data-testid": M.settingsPage.externalSourceError(e.source),
            children: l,
          }),
    ],
  });
}
var K = e(k(), 1),
  q = { thumbnail: `Lr2LjC6M`, image: `AOqSxGCz`, placeholder: `DG-8xrN1` };
function J({ catalogItem: e, className: t }) {
  let n = I(e),
    r = F(),
    i = (0, K.useCallback)(() => {
      n?.cdnUrl && r(n.md5 ?? null, n.cdnUrl);
    }, [r, n?.cdnUrl, n?.md5]),
    {
      src: a,
      errored: o,
      onLoad: s,
      onError: c,
    } = ee(n?.cdnUrl ?? null, n?.localUrl ?? null, { onLocalError: i });
  return (0, W.jsx)(`div`, {
    className: [q.thumbnail, t ?? ``].filter(Boolean).join(` `),
    children:
      a && !o
        ? (0, W.jsx)(`img`, {
            className: q.image,
            src: a,
            alt: ``,
            width: 24,
            height: 32,
            onLoad: s,
            onError: c,
          })
        : (0, W.jsx)(`div`, { className: q.placeholder, "aria-hidden": `true` }),
  });
}
var Y = { hiddenList: `rr0AviHp`, hiddenRow: `Uf-EnY0j`, hiddenTitle: `Vp6rY9fs` };
function X({ items: e, onUnhide: t, focusAfterLast: n }) {
  let { t: i } = O(`games`),
    o = S((e) => e.catalog),
    s = (0, K.useRef)(new Map()),
    c = (r) => {
      let i = e[r + 1] ?? e[r - 1],
        a = i && s.current.get(u(i.appId));
      a ? a.focus() : n(), t(e[r]);
    },
    l = (e) => {
      e.key === `Enter` && e.repeat && e.preventDefault();
    };
  return (0, W.jsx)(`ul`, {
    id: `library-hidden-items-list`,
    className: Y.hiddenList,
    children: e.map((e, t) => {
      let n = u(e.appId),
        d = a(e, o[e.appId.itemId]);
      return (0, W.jsxs)(
        `li`,
        {
          className: Y.hiddenRow,
          children: [
            (0, W.jsx)(J, { catalogItem: o[e.appId.itemId] }),
            (0, W.jsx)(`span`, { className: Y.hiddenTitle, title: d, children: d }),
            (0, W.jsx)(r, {
              variant: `secondary`,
              size: `sm`,
              ref: (e) => (
                e && s.current.set(n, e),
                () => {
                  s.current.delete(n);
                }
              ),
              onClick: () => c(t),
              onKeyDown: l,
              "data-testid": M.settingsPage.unhideItemButton(n),
              "aria-label": `${i(`actions.unhide`)} ${d}`,
              children: i(`actions.unhide`),
            }),
          ],
        },
        n,
      );
    }),
  });
}
var Z = {
    disclosure: `Fwokeewn`,
    externalDisclaimer: `cphctdOb`,
    chevron: `Kb0cNHoG`,
    chevronOpen: `xQMl6man`,
  },
  Q = { block: `WnmnKId8`, status: `_1wE-8Dxv` },
  re = new Set([
    `notAnApplication`,
    `notExecutable`,
    `unreadable`,
    `isTheLauncher`,
    `installedByEpic`,
  ]);
function ie(e) {
  return e !== null && re.has(e);
}
function ae(e) {
  let t = v(e);
  return ie(t) ? t : `failed`;
}
function oe(e, t) {
  return e === `Windows`
    ? { multiple: !1, directory: !1, filters: [{ name: t, extensions: [`exe`] }] }
    : { multiple: !1, directory: !1 };
}
function $(e) {
  let t = o(),
    n = m(),
    [r, i] = (0, K.useState)({ state: `idle` });
  return {
    status: r,
    browse: (0, K.useCallback)(async () => {
      let r = null;
      try {
        let n = await R(oe(t, e));
        r = typeof n == `string` ? n : null;
      } catch (e) {
        j(`debug`, `Library.ManualAppAddFailed`, `file dialog unavailable`, {
          context: { error: c(e) },
        });
        return;
      }
      if (r) {
        i({ state: `adding` });
        try {
          let e = await x(r);
          i({ state: `added`, title: e.title });
        } catch (e) {
          j(`warn`, `Library.ManualAppAddFailed`, `add_manual_application refused`, {
            ...l(e),
            context: { error: c(e) },
          }),
            i({ state: `rejected`, reason: ae(e) });
        } finally {
          await n.invalidateQueries({ queryKey: y.games });
        }
      }
    }, [t, e, n]),
  };
}
function se() {
  let { t: e } = O([`externalLibrary`]),
    { status: t, browse: i } = $(e(`externalLibrary:manual.settingsRow.dialogFilterName`)),
    a = ce(t, e);
  return (0, W.jsxs)(`div`, {
    className: Q.block,
    children: [
      (0, W.jsx)(D, {
        id: `manual-applications`,
        label: e(`externalLibrary:manual.settingsRow.title`),
        description: e(`externalLibrary:manual.settingsRow.description`),
        "data-testid": M.settingsPage.manualAppRow,
        children: (0, W.jsx)(r, {
          variant: `secondary`,
          size: `md`,
          loading: t.state === `adding`,
          onClick: () => void i(),
          "data-testid": M.settingsPage.manualAppBrowse,
          children: e(`externalLibrary:manual.settingsRow.browse`),
        }),
      }),
      (0, W.jsx)(`div`, {
        "aria-live": `polite`,
        children:
          a !== null &&
          (0, W.jsx)(n, {
            as: `p`,
            variant: `ui-sm`,
            color: t.state === `rejected` ? `critical` : `secondary`,
            className: Q.status,
            "data-testid": M.settingsPage.manualAppStatus,
            "data-state": t.state,
            "data-reason": t.state === `rejected` ? t.reason : void 0,
            children: a,
          }),
      }),
    ],
  });
}
function ce(e, t) {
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
function le() {
  let { t: e } = O(`settings`),
    t = m(),
    [n, r] = (0, K.useState)(!1),
    i = h({
      queryKey: b,
      queryFn: async () => {
        let e = await B.getLibrarySettings();
        if (e.status === `error`) throw e.error;
        return e.data;
      },
    }),
    { data: a } = L(),
    o = z((e) => e.setShowHiddenItems),
    s = C(),
    g = f((e) => e.addToast),
    _ = i.data,
    v = _?.showHiddenItems ?? !1,
    y = (0, K.useMemo)(() => new Set(_?.hiddenItems ?? []), [_?.hiddenItems]),
    x = (0, K.useMemo)(() => (a ?? []).filter((e) => y.has(u(e.appId))), [a, y]),
    S = x.length;
  (0, K.useEffect)(() => {
    S === 0 && r(!1);
  }, [S]);
  let w = p({
    meta: { errorReported: !0 },
    mutationFn: async (e) => {
      let t = await B.patchSettings({ showHiddenItems: e });
      if (t.status === `error`) throw t.error;
    },
    onError: (t) => {
      j(
        d(t) ? `warn` : `error`,
        `Settings.Library.HiddenItemsSaveFailed`,
        `failed to persist show-hidden-items`,
        { ...l(t), context: { error: c(t) } },
      ),
        g(e(`library.showHiddenItemsFailed`), `error`);
    },
    onSuccess: (e, n) => {
      o(n), t.invalidateQueries({ queryKey: b });
    },
  });
  return {
    showHiddenItems: v,
    setShowHiddenItems: (e) => w.mutate(e),
    hiddenOwnedItems: x,
    hiddenCount: S,
    listOpen: n && S > 0,
    toggleList: () => r((e) => !e),
    unhide: (e) => s(e, !1),
    busy: i.isPending || w.isPending,
  };
}
function ue() {
  let { t: e } = O([`settings`, `importScan`]),
    { t: n, i18n: r } = O([`externalLibrary`]),
    a = le(),
    o = N(),
    { data: c } = V(),
    l = s((e) => e.phase === `authenticated`),
    u = de(
      (c ?? []).map((e) => w(e.source, n)),
      r.language,
    ),
    d = (0, K.useRef)(null);
  return (0, W.jsxs)(E, {
    heading: e(`settings:nav.library`),
    "data-testid": M.settingsPage.librarySection,
    children: [
      (0, W.jsx)(D, {
        id: `show-hidden-items`,
        label: e(`settings:library.showHiddenItems`),
        labelIcon: (0, W.jsx)(ne, { width: 20, height: 20 }),
        children: ({ labelId: e }) =>
          (0, W.jsx)(i, {
            size: `lg`,
            checked: a.showHiddenItems,
            ref: d,
            onChange: a.setShowHiddenItems,
            disabled: a.busy,
            "aria-labelledby": e,
            "data-testid": M.settingsPage.showHiddenItemsToggle,
          }),
      }),
      a.hiddenCount > 0 &&
        (0, W.jsxs)(`div`, {
          className: Z.disclosure,
          children: [
            (0, W.jsx)(D, {
              as: `button`,
              type: `button`,
              id: `manage-hidden-items`,
              onClick: a.toggleList,
              "aria-expanded": a.listOpen,
              "aria-controls": `library-hidden-items-list`,
              "data-testid": M.settingsPage.manageHiddenItemsTrigger,
              label: e(`settings:library.manageHiddenItems`, { count: a.hiddenCount }),
              children: (0, W.jsx)(te, {
                width: 24,
                height: 24,
                className: a.listOpen ? Z.chevronOpen : Z.chevron,
              }),
            }),
            a.listOpen &&
              (0, W.jsx)(X, {
                items: a.hiddenOwnedItems,
                onUnhide: a.unhide,
                focusAfterLast: () => d.current?.focus(),
              }),
          ],
        }),
      o.offered && (0, W.jsx)(fe, {}),
      l && (0, W.jsx)(se, {}),
      (c ?? []).map((e, r) =>
        (0, W.jsxs)(
          K.Fragment,
          {
            children: [
              r === 0 &&
                (0, W.jsx)(t, {
                  status: `info`,
                  title: n(`externalLibrary:settings.storesDisclaimerTitle`, { stores: u.and }),
                  className: Z.externalDisclaimer,
                  "data-testid": M.settingsPage.externalSourcesDisclaimer,
                  children: n(`externalLibrary:settings.storesDisclaimer`, {
                    stores: u.and,
                    storesOr: u.or,
                  }),
                }),
              (0, W.jsx)(G, { state: e }),
            ],
          },
          e.source,
        ),
      ),
    ],
  });
}
function de(e, t) {
  return {
    and: new Intl.ListFormat(t, { type: `conjunction` }).format(e),
    or: new Intl.ListFormat(t, { type: `disjunction` }).format(e),
  };
}
function fe() {
  let { t: e } = O(`importScan`),
    { isRunning: t, busy: n, start: i } = P();
  return (0, W.jsx)(D, {
    id: `install-scan`,
    label: e(`settings.title`),
    description: e(`settings.description`),
    "data-testid": M.settingsPage.installScanRow,
    children: (0, W.jsx)(r, {
      variant: `secondary`,
      size: `md`,
      disabled: n,
      onClick: i,
      "aria-label": t ? e(`settings.busyAria`) : void 0,
      "data-testid": M.settingsPage.installScanButton,
      children: e(t ? `settings.busy` : `settings.action`),
    }),
  });
}
export { ue as default };
//# sourceMappingURL=settingsPaneLibrary.js.map
