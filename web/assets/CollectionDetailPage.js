import { r as e } from "./rolldown-runtime.js";
import {
  A as t,
  C as n,
  Cr as r,
  D as i,
  E as a,
  N as o,
  O as s,
  S as c,
  T as l,
  _ as u,
  b as d,
  c as f,
  d as p,
  di as m,
  fi as h,
  i as ee,
  j as te,
  k as ne,
  mi as g,
  o as re,
  pi as _,
  s as v,
  v as ie,
  w as ae,
  x as oe,
  y as se,
} from "./main.js";
import { t as ce } from "./PageHeader.js";
import {
  F as le,
  Ft as ue,
  It as de,
  M as y,
  T as fe,
  _ as pe,
  d as me,
  dt as he,
} from "./notificationStore.js";
import { g as b, t as ge } from "./useLibrary.js";
import {
  D as _e,
  F as ve,
  M as ye,
  N as be,
  U as xe,
  W as Se,
  c as Ce,
  dt as we,
  ft as Te,
  pt as Ee,
} from "./useOpenInstallLocation.js";
import { n as De } from "./useGameLaunch.js";
import { o as Oe } from "./useBridge.js";
import {
  C as ke,
  S as Ae,
  b as je,
  c as Me,
  d as Ne,
  f as Pe,
  h as Fe,
  m as Ie,
  o as Le,
  p as Re,
  v as x,
  y as S,
} from "./productStateStore.js";
import { O as ze, k as C, n as Be } from "./ipc.js";
import { S as w, c as Ve, x as He } from "./global.js";
import {
  I as Ue,
  K as T,
  W as E,
  _ as D,
  ct as We,
  dt as Ge,
  ft as Ke,
  lt as qe,
  ot as Je,
  ut as O,
} from "./useLaunchArgsPreview.js";
import { a as Ye, x as k } from "./downloadStore.js";
import { B as Xe } from "./EdsViewModeSelect.js";
import { l as Ze, p as Qe } from "./hooks.js";
var A = e(w(), 1),
  j = {
    page: `ah9-MzJu`,
    scrollArea: `Nbxs6E65 ZTxQNQTI MElDGyMm BDLuQZWJ`,
    emptyMessage: `xRiNgTgG`,
    emptyStateViewport: `qCMQAXlc`,
  },
  M = He();
function $e({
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
  return (0, M.jsx)(N, {
    game: d,
    position: n,
    onAction: r,
    onClose: i,
    hasDlc: p,
    collections: o,
    currentCollection: s,
    collectionsAtMaximum: c,
    isHidden: l,
    isFnBackendItem: D(d, u),
  });
}
function N({
  game: e,
  position: t,
  onAction: n,
  onClose: r,
  hasDlc: o,
  collections: s,
  currentCollection: l,
  collectionsAtMaximum: u,
  isHidden: d,
  isFnBackendItem: f,
}) {
  Xe(`library`);
  let p = O(e.appId.itemId),
    m = T(y(e.appId)),
    ee = E(y(e.appId)),
    te = c(e, p, { partnerManaged: m }),
    g = x(Me, e),
    re = S(e),
    v = pe(p),
    { data: ie } = b(e.appId, { enabled: _(te, v) }),
    ae = a(e.appId),
    oe = i(e.appId),
    se = k((t) => Ye(t.activeDownloads, y(e.appId))?.status === `verifying`),
    ce = {
      hasDlc: o,
      extraLaunchOptions: ie ?? [],
      allowMultipleInstances: v,
      isFavorited: g,
      hasAchievements: !1,
      collections: s.map((e) => ({ ...e, containsItem: re.has(e.id) })),
      collectionsAtMaximum: u,
      isHidden: d,
      isFnBackend: f,
      installedVersion: ae,
      filesOnDisk: oe,
      tailVerify: se,
      inCurrentCollection: l != null,
    },
    le = ne({
      variant: `full`,
      state: te,
      options: ce,
      partnerManaged: m != null,
      awaitingProvider: ee ? (m?.provider ?? null) : null,
    });
  return (0, M.jsx)(h, { items: le, position: t, onAction: n, onClose: r });
}
var et = () => {},
  tt = () => {};
function P() {
  let { t: e } = Xe(`library`),
    i = Ze(),
    a = he(),
    c = re(),
    h = le((e) => e.accountId) ?? ``,
    { id: ne } = Qe(),
    _ = C((e) => e.setActiveCollection),
    { isSuccess: pe } = Fe(),
    b = ke(),
    x = Pe(b, ne),
    S = x?.collectionId ?? ne,
    { data: w } = Ie(S),
    { data: He } = Ie(Me),
    T = (0, A.useMemo)(() => {
      let e = new Set();
      for (let t of He ?? []) e.add(`${t.sandbox}:${t.catalogId}`);
      return e;
    }, [He]),
    { mutate: E } = Re(),
    { mutate: D } = je(),
    O = me((e) => e.addToast),
    Ye = b.length >= 11,
    { data: k } = ge();
  qe();
  let N = Ke((e) => e.catalog),
    P = Ge(),
    nt = (0, A.useMemo)(() => ye(be(k ?? [], P), P), [k, P]),
    rt = (0, A.useMemo)(() => (!x || !w ? [] : ee(w, nt)), [x, w, nt]),
    {
      filteredItems: F,
      filteredCount: it,
      isFiltered: at,
      hiddenCount: ot,
      hiddenIsOnlyExclusion: st,
    } = ve(rt),
    ct = C((e) => e.viewMode),
    lt = C((e) => e.resetFilters),
    ut = (0, A.useCallback)(() => lt(), [lt]),
    I = Ae(),
    L = v(),
    dt = C((e) => e.hiddenItems),
    ft = C(ze),
    pt = (0, A.useMemo)(() => new Set(dt), [dt]),
    mt = We(),
    ht = Je(),
    [gt, _t] = (0, A.useState)(24),
    vt = (0, A.useRef)(F);
  (0, A.useEffect)(() => {
    F !== vt.current && (_t(24), (vt.current = F));
  }, [F]);
  let yt = F.slice(0, gt),
    bt = gt < F.length,
    xt = (0, A.useCallback)(
      (e = 0) => {
        _t((t) => Math.min(Math.max(t + 24, e), F.length));
      },
      [F.length],
    ),
    { launchGame: R } = De(`collection`),
    { requestPartnerAction: z, endPartnerInstallWait: B } = Ee(),
    { updateGame: V } = we(),
    {
      pauseDownload: H,
      resumeDownload: U,
      resumeIncompleteInstall: W,
      cancelDownload: St,
      prioritizeDownload: Ct,
    } = xe(),
    { refreshBuildCatalogInfo: wt, showFortniteLogs: Tt } = s(),
    { game: Et, open: G, close: Dt } = ae(),
    [K, Ot] = (0, A.useState)(null),
    [kt, At] = (0, A.useState)(!1),
    { data: jt } = Oe(),
    [q, J] = (0, A.useState)(null),
    [Mt, Y] = (0, A.useState)(!1),
    [Nt, Pt] = (0, A.useState)(!1),
    {
      openManage: X,
      requestUninstall: Ft,
      requestMove: It,
      cancelMove: Lt,
      manageDialog: Rt,
    } = oe(),
    { menuState: Z, openMenu: zt, closeMenu: Q, getOpener: Bt } = m(),
    Vt = Le((e) => e.states),
    $ = (0, A.useMemo)(() => Se(k ?? [], P, Vt), [k, P, Vt]),
    [Ht, Ut] = (0, A.useState)(!1),
    Wt = d(k, O),
    { capture: Gt } = Wt,
    Kt = (0, A.useRef)(null),
    qt = (0, A.useCallback)(() => {
      _(`collections`), i(`/library?view=collections`);
    }, [i, _]),
    Jt = x && x.collectionId !== x.name ? x.collectionId : null;
  (0, A.useEffect)(() => {
    ct === `list` && Jt && i(r(Jt), { replace: !0 });
  }, [ct, Jt, i]);
  let Yt = (0, A.useCallback)(() => {
      _(`games`), i(`/library`);
    }, [i, _]),
    Xt = (0, A.useCallback)(
      (e, t) => {
        let n = N[e.appId.itemId],
          r = fe(e, n),
          i = e.appId;
        switch (t) {
          case `CanLaunch`:
            if (z(e, r, `play`)) break;
            R(i, r);
            break;
          case `CanInstall`:
          case `Install`:
          case `Preload`:
            if (z(e, r, `install`)) break;
            G(e);
            break;
          case `PartnerAccountLink`:
          case `PartnerRedeem`:
            z(e, r, Te(Ue(y(i))));
            break;
          case `CanResumeInstall`:
          case `PreloadPaused`:
            W(i, `collection`);
            break;
          case `Installing`:
          case `Preloading`:
          case `Updating`:
          case `Repairing`:
            H(i);
            break;
          case `InstallingPaused`:
          case `RepairingPaused`:
            U(i);
            break;
          case `Update`:
            V(i, r);
            break;
          case g:
            B(e, r);
        }
      },
      [R, V, H, U, W, z, B, N, G],
    ),
    Zt = (0, A.useCallback)(
      (e, t) => {
        zt(e, y(t.appId));
      },
      [zt],
    ),
    Qt = (0, A.useCallback)(
      (t) => {
        let n = Z.targetAppId;
        if (!n) return;
        Q(), Bt()?.focus({ preventScroll: !0 });
        let r = k?.find((e) => y(e.appId) === n),
          i = r ? N[r.appId.itemId] : void 0,
          o = r ? fe(r, i) : (n.split(`:`).pop() ?? n);
        if (t.startsWith(`launch-extra:`)) {
          if (r) {
            let e = t.slice(13);
            R(r.appId, o, e);
          }
        } else
          switch (t) {
            case `launch`:
              if (r) {
                if (z(r, o, `play`)) break;
                R(r.appId, o);
              }
              break;
            case `install`:
              if (r) {
                if (z(r, o, `install`)) break;
                G(r);
              }
              break;
            case g:
              r && B(r, o);
              break;
            case `resume-install`:
              r && W(r.appId, `context_menu`);
              break;
            case `pause`:
              r && H(r.appId);
              break;
            case `resume`:
              r && U(r.appId);
              break;
            case `cancel`:
              r && St(r.appId, void 0, `tile`);
              break;
            case `repair`:
              r && _e(r.appId);
              break;
            case `cancel-verify`:
              r &&
                Be(`cancel_verify`, { appId: r.appId }).catch((e) => {
                  Ve(`warn`, `Download.VerifyCancelFailed`, `cancel_verify failed`, {
                    ...de(e),
                    app_id: y(r.appId),
                    context: { error: ue(e) },
                  });
                });
              break;
            case `uninstall`:
              r && Ft(r);
              break;
            case `move`:
              r && It(r);
              break;
            case `cancel-move`:
              r && Lt(r);
              break;
            case `debug-info`:
              r && (Ot(r), At(!0));
              break;
            case `refresh-build-catalog-info`:
              r && wt(r, N, o);
              break;
            case `show-fortnite-logs`:
              r && Tt(r, N);
              break;
            case `manage`:
              r && X(r);
              break;
            case `go-to-store-page`:
              r && c(r, i);
              break;
            case `toggle-favorites`:
              r && I(r);
              break;
            case `toggle-hidden`:
              r && mt(r);
              break;
            case `game-achievements`:
              break;
            case `manage-addons`:
              r && (Pt(!1), J(r), Y(!0));
              break;
            case `see-available-addons`:
              r && (Pt(!0), J(r), Y(!0));
              break;
            case `update`:
              r && V(r.appId, o);
              break;
            case `prioritize`:
              r && Ct(r.appId);
              break;
            case `create-collection`:
              Gt(r, n), Ut(!0);
              break;
            case `remove-from-current-collection`:
              r &&
                S &&
                D(
                  { collectionId: S, item: r },
                  {
                    onError: () => {
                      O(e(`collections.errors.removeItemFailed`, { name: x?.name ?? `` }), `error`);
                    },
                  },
                );
              break;
            default:
              if (t.startsWith(`add-to-collection:`)) {
                let n = t.slice(18);
                if (r) {
                  let t = b.find((e) => e.collectionId === n);
                  Ne(a, h, n, r)
                    ? D(
                        { collectionId: n, item: r },
                        {
                          onError: () => {
                            O(
                              e(`collections.errors.removeItemFailed`, { name: t?.name ?? `` }),
                              `error`,
                            );
                          },
                        },
                      )
                    : E(
                        { collectionId: n, item: r },
                        {
                          onError: () => {
                            O(
                              e(`collections.errors.addItemFailed`, { name: t?.name ?? `` }),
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
        Z.targetAppId,
        Q,
        k,
        R,
        z,
        B,
        G,
        H,
        U,
        W,
        St,
        Ct,
        Ft,
        It,
        Lt,
        N,
        a,
        V,
        I,
        mt,
        X,
        h,
        E,
        D,
        S,
        Gt,
        Bt,
        O,
        x,
        b,
        e,
        wt,
        Tt,
        c,
      ],
    );
  if (!x)
    return (0, M.jsx)(`div`, {
      className: j.page,
      children: (0, M.jsxs)(`div`, {
        className: j.scrollArea,
        children: [
          (0, M.jsx)(ce, {
            title: ``,
            backButton: { onClick: qt, ariaLabel: e(`collectionDetail.backAria`) },
          }),
          pe &&
            (0, M.jsx)(`div`, {
              className: j.emptyMessage,
              children: (0, M.jsx)(`span`, { children: e(`collectionDetail.notFound`) }),
            }),
        ],
      }),
    });
  let $t = it === 0 && at;
  return (0, M.jsxs)(`div`, {
    className: j.page,
    "data-component": `CollectionDetailPage`,
    children: [
      (0, M.jsxs)(`div`, {
        ref: Kt,
        className: j.scrollArea,
        children: [
          (0, M.jsx)(t, {
            controlsOnly: !0,
            title: x?.name ?? ``,
            backButton: { onClick: qt, ariaLabel: e(`collectionDetail.backAria`) },
            searchPlaceholder: e(`collections.searchItemsPlaceholder`),
            searchAria: e(`collections.searchItemsAria`),
          }),
          (w?.length ?? 0) === 0 &&
            !at &&
            (0, M.jsx)(`div`, {
              className: j.emptyStateViewport,
              children: (0, M.jsx)(ie, { onBrowseLibrary: Yt }),
            }),
          $t &&
            (0, M.jsx)(`div`, {
              className: j.emptyStateViewport,
              children: (0, M.jsx)(se, {
                onResetFilters: ut,
                hiddenCount: ft ? 0 : ot,
                hiddenIsOnlyExclusion: st,
                onShowHidden: ht,
              }),
            }),
          it > 0 &&
            (0, M.jsx)(p, {
              items: yt.map(o),
              viewMode: `grid`,
              onAction: Xt,
              onContextMenu: Zt,
              onOpenDetails: L.open,
              onLaunchExternal: et,
              onContextMenuExternal: tt,
              scrollContainerRef: Kt,
              onLoadMore: xt,
              hasMore: bt,
              dlcIndex: $,
              menuOpenForId: Z.isOpen ? Z.targetAppId : null,
              favoriteKeys: T,
              onToggleFavorite: I,
              hiddenKeys: pt,
              contentPaddingTop: 0,
            }),
        ],
      }),
      (0, M.jsx)(te, {}),
      Z.isOpen &&
        Z.targetAppId &&
        k &&
        (0, M.jsx)($e, {
          targetAppId: Z.targetAppId,
          items: k,
          position: Z.position,
          onAction: Qt,
          onClose: Q,
          dlcIndex: $,
          collections: b.map((e) => ({ id: e.collectionId, name: e.name })),
          currentCollection: x ? { id: x.collectionId, name: x.name } : null,
          collectionsAtMaximum: Ye,
          isHidden: pt.has(Z.targetAppId),
        }),
      Et && (0, M.jsx)(Ce, { game: Et, isOpen: !0, onClose: Dt, surface: `collection` }),
      q &&
        (0, M.jsx)(n, {
          isOpen: Mt,
          onClose: () => {
            Y(!1), J(null);
          },
          parentGame: q,
          readOnly: Nt,
          dlcItems: N[q.appId.itemId]?.id ? ($.get(N[q.appId.itemId].id) ?? []) : [],
        }),
      Rt,
      K &&
        (0, M.jsx)(l, {
          libraryItem: K,
          installedGame: jt?.find((e) => y(e.appId) === y(K.appId)) ?? null,
          isOpen: kt,
          onClose: () => {
            At(!1), Ot(null);
          },
        }),
      (0, M.jsx)(f, {
        entry: L.entry,
        onClose: L.close,
        catalog: N,
        favoriteKeys: T,
        onAction: Xt,
        onToggleFavorite: I,
        onContextMenu: Zt,
        onOpenManage: X,
        dlcIndex: $,
      }),
      (0, M.jsx)(u, {
        isOpen: Ht,
        onClose: () => {
          Ut(!1), Wt.clear();
        },
        onConfirm: Wt.confirm,
      }),
    ],
  });
}
export { P as CollectionDetailPage };
//# sourceMappingURL=CollectionDetailPage.js.map
