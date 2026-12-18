import { r as e } from "./rolldown-runtime.js";
import {
  A as t,
  D as n,
  Di as r,
  E as i,
  F as a,
  Kn as o,
  M as s,
  N as c,
  O as l,
  P as u,
  R as d,
  V as f,
  b as p,
  d as m,
  h,
  j as ee,
  k as g,
  s as te,
  u as ne,
  w as _,
  z as re,
} from "./main.js";
import {
  E as v,
  I as ie,
  Lt as ae,
  N as y,
  Rt as oe,
  _ as se,
  d as ce,
  pt as le,
} from "./notificationStore.js";
import { a as ue, n as de, s as b, t as x } from "./useControllerSettingsGate.js";
import { g as fe, n as pe, p as me, t as he } from "./ContextMenu.js";
import { v as ge } from "./useLibrary.js";
import {
  D as _e,
  G as ve,
  J as ye,
  L as be,
  Y as xe,
  _t as Se,
  c as Ce,
  gt as we,
  ht as Te,
} from "./useOpenInstallLocation.js";
import { r as Ee } from "./useGameLaunch.js";
import { o as De } from "./useBridge.js";
import {
  C as Oe,
  S as ke,
  b as Ae,
  c as je,
  d as Me,
  m as Ne,
  o as Pe,
  p as Fe,
  v as Ie,
  y as S,
} from "./productStateStore.js";
import { A as Le, k as Re, n as ze } from "./ipc.js";
import { C as Be, S as Ve, l as He } from "./global.js";
import {
  J as Ue,
  K as C,
  R as We,
  S as w,
  ft as Ge,
  gt as Ke,
  ht as qe,
  mt as T,
  pt as Je,
  ut as Ye,
  v as E,
} from "./useLaunchArgsPreview.js";
import { S as D, a as O } from "./downloadStore.js";
import { t as Xe } from "./settingsUiStore.js";
import { B as Ze } from "./EdsViewModeSelect.js";
var k = e(Be(), 1),
  A = {
    page: `DUzabnAV`,
    scrollArea: `nf1TuQYC ZTxQNQTI MElDGyMm BDLuQZWJ`,
    emptyMessage: `v-M5qmxP`,
    emptyStateViewport: `_7neve4ai`,
  },
  j = Ve();
function Qe({
  targetAppId: e,
  items: t,
  position: n,
  onAction: r,
  onClose: i,
  dlcIndex: a,
  collections: o,
  currentCollection: s,
  collectionsAtMaximum: c,
  isHidden: l,
}) {
  let u = Ke((e) => e.catalog),
    d = t.find((t) => y(t.appId) === e);
  if (!d) return null;
  let f = u[d.appId.itemId],
    p = f?.id ? (a.get(f.id)?.length ?? 0) > 0 : !1;
  return (0, j.jsx)(M, {
    game: d,
    position: n,
    onAction: r,
    onClose: i,
    hasDlc: p,
    collections: o,
    currentCollection: s,
    collectionsAtMaximum: c,
    isHidden: l,
    isFnBackendItem: E(d, u),
  });
}
function M({
  game: e,
  position: t,
  onAction: n,
  onClose: r,
  hasDlc: i,
  collections: o,
  currentCollection: u,
  collectionsAtMaximum: d,
  isHidden: f,
  isFnBackendItem: p,
}) {
  Ze(`library`);
  let m = T(e.appId.itemId),
    h = Ue(y(e.appId)),
    ee = C(y(e.appId)),
    g = l(e, m, { partnerManaged: h }),
    te = Ie(je, e),
    ne = S(e),
    _ = se(m),
    { data: re } = ge(e.appId, { enabled: me(g, _) }),
    v = s(e.appId),
    ie = c(e.appId),
    ae = b(e.productId),
    oe = D((t) => O(t.activeDownloads, y(e.appId))?.status === `verifying`),
    ce = {
      hasDlc: i,
      extraLaunchOptions: re ?? [],
      allowMultipleInstances: _,
      isFavorited: te,
      hasAchievements: !1,
      noStorePage: w(m),
      collections: o.map((e) => ({ ...e, containsItem: ne.has(e.id) })),
      collectionsAtMaximum: d,
      isHidden: f,
      isFnBackend: p,
      installedVersion: v,
      filesOnDisk: ie,
      tailVerify: oe,
      inCurrentCollection: u != null,
      offerControllerSettings: x(ae, !0, h != null),
    },
    le = a({
      variant: `full`,
      state: g,
      options: ce,
      partnerManaged: h != null,
      awaitingProvider: ee ? (h?.provider ?? null) : null,
    });
  return (0, j.jsx)(pe, { items: le, position: t, onAction: n, onClose: r });
}
var $e = () => {},
  et = () => {};
function N({
  items: e,
  title: a,
  titleRef: s,
  back: c,
  searchPlaceholder: l,
  searchAria: se,
  emptyState: b,
  currentCollection: x = null,
  installedToggle: pe = !0,
  viewToggle: me = !0,
  onRefresh: ge,
  isRefreshing: Ie,
  surface: S,
  componentName: Be,
  testId: Ve,
  rootData: Ue,
}) {
  let { t: C } = Ze(`library`),
    w = le(),
    T = te(),
    E = ie((e) => e.accountId) ?? ``,
    D = x?.id,
    O = Oe(),
    M = ue(),
    { data: N } = Ne(je),
    tt = (0, k.useMemo)(() => {
      let e = new Set();
      for (let t of N ?? []) e.add(`${t.sandbox}:${t.catalogId}`);
      return e;
    }, [N]),
    { mutate: nt } = Fe(),
    { mutate: P } = Ae(),
    F = ce((e) => e.addToast),
    rt = O.length >= 11,
    I = o();
  Je();
  let L = Ke((e) => e.catalog),
    it = qe(),
    {
      filteredItems: R,
      filteredCount: at,
      isFiltered: ot,
      hiddenCount: st,
      hiddenIsOnlyExclusion: ct,
    } = be(e),
    lt = ve((e) => e.resetFilters),
    ut = (0, k.useCallback)(() => lt(), [lt]),
    z = ke(),
    B = ne(),
    dt = Le((e) => e.hiddenItems),
    ft = Le(Re),
    pt = (0, k.useMemo)(() => new Set(dt), [dt]),
    mt = Ge(),
    ht = Ye(),
    [gt, _t] = (0, k.useState)(24),
    vt = (0, k.useRef)(R);
  (0, k.useEffect)(() => {
    R !== vt.current && (_t(24), (vt.current = R));
  }, [R]);
  let yt = R.slice(0, gt),
    bt = gt < R.length,
    xt = (0, k.useCallback)(
      (e = 0) => {
        _t((t) => Math.min(Math.max(t + 24, e), R.length));
      },
      [R.length],
    ),
    { launchGame: V } = Ee(S),
    { requestPartnerAction: H, endPartnerInstallWait: U } = Se(),
    { updateGame: W } = Te(),
    {
      pauseDownload: G,
      resumeDownload: K,
      resumeIncompleteInstall: q,
      cancelDownload: St,
      prioritizeDownload: Ct,
    } = ye(),
    { refreshBuildCatalogInfo: wt, showFortniteLogs: Tt } = u(),
    { game: Et, open: J, close: Dt } = t(),
    [Y, Ot] = (0, k.useState)(null),
    [kt, At] = (0, k.useState)(!1),
    { data: jt } = De(),
    [X, Z] = (0, k.useState)(null),
    [Mt, Nt] = (0, k.useState)(!1),
    [Pt, Ft] = (0, k.useState)(!1),
    {
      openManage: It,
      requestUninstall: Lt,
      requestMove: Rt,
      cancelMove: zt,
      manageDialog: Bt,
    } = n(),
    { menuState: Q, openMenu: Vt, closeMenu: Ht, getOpener: Ut } = r(),
    Wt = Pe((e) => e.states),
    Gt = (0, k.useMemo)(() => xe(I ?? [], it, Wt), [I, it, Wt]),
    [Kt, qt] = (0, k.useState)(!1),
    $ = i(I, F),
    { capture: Jt } = $,
    Yt = (0, k.useRef)(null),
    Xt = (0, k.useCallback)(
      (e, t) => {
        let n = L[e.appId.itemId],
          r = v(e, n),
          i = e.appId;
        switch (t) {
          case `CanLaunch`:
            if (H(e, r, `play`)) break;
            V(i, r);
            break;
          case `CanInstall`:
          case `Install`:
          case `Preload`:
            if (H(e, r, `install`)) break;
            J(e);
            break;
          case `PartnerAccountLink`:
          case `PartnerRedeem`:
            H(e, r, we(We(y(i))));
            break;
          case `CanResumeInstall`:
          case `CanResumeUpdate`:
          case `PreloadPaused`:
            q(i, S);
            break;
          case `Installing`:
          case `Preloading`:
          case `Updating`:
          case `Repairing`:
            G(i);
            break;
          case `InstallingPaused`:
          case `RepairingPaused`:
            K(i);
            break;
          case `Update`:
            W(i, r);
            break;
          case fe:
            U(e, r);
        }
      },
      [V, W, G, K, q, H, U, L, J, S],
    ),
    Zt = (0, k.useCallback)(
      (e, t) => {
        Vt(e, y(t.appId));
      },
      [Vt],
    ),
    Qt = (0, k.useCallback)(
      (e) => {
        let t = Q.targetAppId;
        if (!t) return;
        Ht(), Ut()?.focus({ preventScroll: !0 });
        let n = I?.find((e) => y(e.appId) === t),
          r = n ? L[n.appId.itemId] : void 0,
          i = n ? v(n, r) : (t.split(`:`).pop() ?? t);
        if (e.startsWith(`launch-extra:`)) {
          if (n) {
            let t = e.slice(13);
            V(n.appId, i, t);
          }
        } else
          switch (e) {
            case `launch`:
              if (n) {
                if (H(n, i, `play`)) break;
                V(n.appId, i);
              }
              break;
            case `install`:
              if (n) {
                if (H(n, i, `install`)) break;
                J(n);
              }
              break;
            case fe:
              n && U(n, i);
              break;
            case `resume-install`:
              n && q(n.appId, `context_menu`);
              break;
            case `pause`:
              n && G(n.appId);
              break;
            case `resume`:
              n && K(n.appId);
              break;
            case `cancel`:
              n && St(n.appId, void 0, `tile`);
              break;
            case `repair`:
              n && _e(n.appId);
              break;
            case `cancel-verify`:
              n &&
                ze(`cancel_verify`, { appId: n.appId }).catch((e) => {
                  He(`warn`, `Download.VerifyCancelFailed`, `cancel_verify failed`, {
                    ...oe(e),
                    app_id: y(n.appId),
                    context: { error: ae(e) },
                  });
                });
              break;
            case `uninstall`:
              n && Lt(n);
              break;
            case `move`:
              n && Rt(n);
              break;
            case `cancel-move`:
              n && zt(n);
              break;
            case `debug-info`:
              n && (Ot(n), At(!0));
              break;
            case `refresh-build-catalog-info`:
              n && wt(n, L, i);
              break;
            case `show-fortnite-logs`:
              n && Tt(n, L);
              break;
            case `manage`:
              n && It(n);
              break;
            case he:
              n &&
                de(M, n.productId) &&
                Xe({
                  pane: `controllers`,
                  game: {
                    appName: n.appId.appName,
                    productId: n.productId,
                    displayName: i,
                    surface: `tile`,
                  },
                });
              break;
            case `go-to-store-page`:
              n && T(n, r);
              break;
            case `toggle-favorites`:
              n && z(n);
              break;
            case `toggle-hidden`:
              n && mt(n);
              break;
            case `game-achievements`:
              break;
            case `manage-addons`:
              n && (Ft(!1), Z(n), Nt(!0));
              break;
            case `see-available-addons`:
              n && (Ft(!0), Z(n), Nt(!0));
              break;
            case `update`:
              n && W(n.appId, i);
              break;
            case `prioritize`:
              n && Ct(n.appId);
              break;
            case `create-collection`:
              Jt(n, t), qt(!0);
              break;
            case `remove-from-current-collection`:
              n &&
                D &&
                P(
                  { collectionId: D, item: n },
                  {
                    onError: () => {
                      F(C(`collections.errors.removeItemFailed`, { name: x?.name ?? `` }), `error`);
                    },
                  },
                );
              break;
            default:
              if (e.startsWith(`add-to-collection:`)) {
                let t = e.slice(18);
                if (n) {
                  let e = O.find((e) => e.collectionId === t);
                  Me(w, E, t, n)
                    ? P(
                        { collectionId: t, item: n },
                        {
                          onError: () => {
                            F(
                              C(`collections.errors.removeItemFailed`, { name: e?.name ?? `` }),
                              `error`,
                            );
                          },
                        },
                      )
                    : nt(
                        { collectionId: t, item: n },
                        {
                          onError: () => {
                            F(
                              C(`collections.errors.addItemFailed`, { name: e?.name ?? `` }),
                              `error`,
                            );
                          },
                        },
                      );
                }
              }
          }
      },
      [
        Q.targetAppId,
        Ht,
        I,
        V,
        H,
        U,
        J,
        G,
        K,
        q,
        St,
        Ct,
        Lt,
        Rt,
        zt,
        L,
        w,
        W,
        z,
        mt,
        It,
        E,
        nt,
        P,
        D,
        Jt,
        Ut,
        F,
        x,
        O,
        C,
        wt,
        Tt,
        T,
        M,
      ],
    ),
    $t = at === 0 && ot;
  return (0, j.jsxs)(`div`, {
    className: A.page,
    "data-component": Be,
    "data-testid": Ve,
    ...Ue,
    children: [
      (0, j.jsxs)(`div`, {
        ref: Yt,
        className: A.scrollArea,
        children: [
          (0, j.jsx)(d, {
            controlsOnly: !0,
            titleRef: s,
            title: a,
            backButton: c,
            searchPlaceholder: l,
            searchAria: se,
            installedToggle: pe,
            viewToggle: me,
            onRefresh: ge,
            isRefreshing: Ie,
          }),
          e.length === 0 &&
            !ot &&
            b &&
            (0, j.jsx)(`div`, { className: A.emptyStateViewport, children: b }),
          $t &&
            (0, j.jsx)(`div`, {
              className: A.emptyStateViewport,
              children: (0, j.jsx)(_, {
                onResetFilters: ut,
                hiddenCount: ft ? 0 : st,
                hiddenIsOnlyExclusion: ct,
                onShowHidden: ht,
              }),
            }),
          at > 0 &&
            (0, j.jsx)(h, {
              items: yt.map(f),
              onAction: Xt,
              onContextMenu: Zt,
              onOpenDetails: B.open,
              onLaunchExternal: $e,
              onContextMenuExternal: et,
              scrollContainerRef: Yt,
              onLoadMore: xt,
              hasMore: bt,
              menuOpenForId: Q.isOpen ? Q.targetAppId : null,
              favoriteKeys: tt,
              onToggleFavorite: z,
              hiddenKeys: pt,
              contentPaddingTop: 0,
            }),
        ],
      }),
      (0, j.jsx)(re, {}),
      Q.isOpen &&
        Q.targetAppId &&
        I &&
        (0, j.jsx)(Qe, {
          targetAppId: Q.targetAppId,
          items: I,
          position: Q.position,
          onAction: Qt,
          onClose: Ht,
          dlcIndex: Gt,
          collections: O.map((e) => ({ id: e.collectionId, name: e.name })),
          currentCollection: x,
          collectionsAtMaximum: rt,
          isHidden: pt.has(Q.targetAppId),
        }),
      Et && (0, j.jsx)(Ce, { game: Et, isOpen: !0, onClose: Dt, surface: S }),
      X &&
        (0, j.jsx)(g, {
          isOpen: Mt,
          onClose: () => {
            Nt(!1), Z(null);
          },
          parentGame: X,
          readOnly: Pt,
          dlcItems: L[X.appId.itemId]?.id ? (Gt.get(L[X.appId.itemId].id) ?? []) : [],
        }),
      Bt,
      Y &&
        (0, j.jsx)(ee, {
          libraryItem: Y,
          installedGame: jt?.find((e) => y(e.appId) === y(Y.appId)) ?? null,
          isOpen: kt,
          onClose: () => {
            At(!1), Ot(null);
          },
        }),
      (0, j.jsx)(m, {
        entry: B.entry,
        onClose: B.close,
        catalog: L,
        favoriteKeys: tt,
        onAction: Xt,
        onToggleFavorite: z,
        onContextMenu: Zt,
        onOpenManage: It,
        dlcIndex: Gt,
      }),
      (0, j.jsx)(p, {
        isOpen: Kt,
        onClose: () => {
          qt(!1), $.clear();
        },
        onConfirm: $.confirm,
      }),
    ],
  });
}
export { A as n, N as t };
//# sourceMappingURL=LibraryItemsPage.js.map
