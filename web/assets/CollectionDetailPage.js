import { r as e } from "./rolldown-runtime.js";
import {
  A as t,
  C as n,
  D as r,
  E as i,
  N as a,
  O as o,
  S as s,
  Sr as c,
  T as l,
  _ as u,
  b as d,
  c as f,
  d as p,
  di as m,
  fi as h,
  i as ee,
  j as g,
  k as _,
  mi as v,
  o as te,
  pi as y,
  s as b,
  v as ne,
  w as re,
  x as ie,
  y as ae,
} from "./main.js";
import { t as oe } from "./PageHeader.js";
import {
  E as x,
  I as se,
  It as ce,
  Lt as le,
  N as S,
  _ as ue,
  d as de,
  ft as fe,
} from "./notificationStore.js";
import { _ as C, t as pe } from "./useLibrary.js";
import {
  D as me,
  F as he,
  M as ge,
  N as _e,
  U as ve,
  W as ye,
  c as be,
  dt as xe,
  ft as Se,
  pt as Ce,
} from "./useOpenInstallLocation.js";
import { n as we } from "./useGameLaunch.js";
import { o as Te } from "./useBridge.js";
import {
  C as Ee,
  S as De,
  b as Oe,
  c as ke,
  d as Ae,
  f as je,
  h as Me,
  m as Ne,
  o as Pe,
  p as Fe,
  v as w,
  y as T,
} from "./productStateStore.js";
import { O as Ie, k as E, n as Le } from "./ipc.js";
import { C as D, S as O, l as Re } from "./global.js";
import {
  I as ze,
  K as Be,
  W as Ve,
  _ as k,
  ct as He,
  dt as Ue,
  ft as We,
  lt as Ge,
  ot as Ke,
  ut as A,
} from "./useLaunchArgsPreview.js";
import { a as qe, x as j } from "./downloadStore.js";
import { B as Je } from "./EdsViewModeSelect.js";
import { l as Ye, p as Xe } from "./hooks.js";
var M = e(D(), 1),
  N = {
    page: `ah9-MzJu`,
    scrollArea: `Nbxs6E65 ZTxQNQTI MElDGyMm BDLuQZWJ`,
    emptyMessage: `xRiNgTgG`,
    emptyStateViewport: `qCMQAXlc`,
  },
  P = O();
function Ze({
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
  let u = We((e) => e.catalog),
    d = t.find((t) => S(t.appId) === e);
  if (!d) return null;
  let f = u[d.appId.itemId],
    p = f?.id ? (a.get(f.id)?.length ?? 0) > 0 : !1;
  return (0, P.jsx)(F, {
    game: d,
    position: n,
    onAction: r,
    onClose: i,
    hasDlc: p,
    collections: o,
    currentCollection: s,
    collectionsAtMaximum: c,
    isHidden: l,
    isFnBackendItem: k(d, u),
  });
}
function F({
  game: e,
  position: t,
  onAction: n,
  onClose: a,
  hasDlc: o,
  collections: c,
  currentCollection: l,
  collectionsAtMaximum: u,
  isHidden: d,
  isFnBackendItem: f,
}) {
  Je(`library`);
  let p = A(e.appId.itemId),
    m = Be(S(e.appId)),
    ee = Ve(S(e.appId)),
    g = s(e, p, { partnerManaged: m }),
    v = w(ke, e),
    te = T(e),
    b = ue(p),
    { data: ne } = C(e.appId, { enabled: y(g, b) }),
    re = i(e.appId),
    ie = r(e.appId),
    ae = j((t) => qe(t.activeDownloads, S(e.appId))?.status === `verifying`),
    oe = {
      hasDlc: o,
      extraLaunchOptions: ne ?? [],
      allowMultipleInstances: b,
      isFavorited: v,
      hasAchievements: !1,
      collections: c.map((e) => ({ ...e, containsItem: te.has(e.id) })),
      collectionsAtMaximum: u,
      isHidden: d,
      isFnBackend: f,
      installedVersion: re,
      filesOnDisk: ie,
      tailVerify: ae,
      inCurrentCollection: l != null,
    },
    x = _({
      variant: `full`,
      state: g,
      options: oe,
      partnerManaged: m != null,
      awaitingProvider: ee ? (m?.provider ?? null) : null,
    });
  return (0, P.jsx)(h, { items: x, position: t, onAction: n, onClose: a });
}
var Qe = () => {},
  $e = () => {};
function I() {
  let { t: e } = Je(`library`),
    r = Ye(),
    i = fe(),
    s = te(),
    h = se((e) => e.accountId) ?? ``,
    { id: _ } = Xe(),
    y = E((e) => e.setActiveCollection),
    { isSuccess: ue } = Me(),
    C = Ee(),
    w = je(C, _),
    T = w?.collectionId ?? _,
    { data: D } = Ne(T),
    { data: O } = Ne(ke),
    Be = (0, M.useMemo)(() => {
      let e = new Set();
      for (let t of O ?? []) e.add(`${t.sandbox}:${t.catalogId}`);
      return e;
    }, [O]),
    { mutate: Ve } = Fe(),
    { mutate: k } = Oe(),
    A = de((e) => e.addToast),
    qe = C.length >= 11,
    { data: j } = pe();
  Ge();
  let F = We((e) => e.catalog),
    I = Ue(),
    et = (0, M.useMemo)(() => ge(_e(j ?? [], I), I), [j, I]),
    tt = (0, M.useMemo)(() => (!w || !D ? [] : ee(D, et)), [w, D, et]),
    {
      filteredItems: L,
      filteredCount: nt,
      isFiltered: rt,
      hiddenCount: it,
      hiddenIsOnlyExclusion: at,
    } = he(tt),
    ot = E((e) => e.viewMode),
    st = E((e) => e.resetFilters),
    ct = (0, M.useCallback)(() => st(), [st]),
    R = De(),
    lt = b(),
    ut = E((e) => e.hiddenItems),
    dt = E(Ie),
    ft = (0, M.useMemo)(() => new Set(ut), [ut]),
    pt = He(),
    mt = Ke(),
    [ht, gt] = (0, M.useState)(24),
    _t = (0, M.useRef)(L);
  (0, M.useEffect)(() => {
    L !== _t.current && (gt(24), (_t.current = L));
  }, [L]);
  let vt = L.slice(0, ht),
    yt = ht < L.length,
    bt = (0, M.useCallback)(
      (e = 0) => {
        gt((t) => Math.min(Math.max(t + 24, e), L.length));
      },
      [L.length],
    ),
    { launchGame: z } = we(`collection`),
    { requestPartnerAction: B, endPartnerInstallWait: V } = Ce(),
    { updateGame: H } = xe(),
    {
      pauseDownload: U,
      resumeDownload: W,
      resumeIncompleteInstall: G,
      cancelDownload: xt,
      prioritizeDownload: St,
    } = ve(),
    { refreshBuildCatalogInfo: Ct, showFortniteLogs: wt } = o(),
    { game: Tt, open: K, close: Et } = re(),
    [q, Dt] = (0, M.useState)(null),
    [Ot, kt] = (0, M.useState)(!1),
    { data: At } = Te(),
    [J, Y] = (0, M.useState)(null),
    [jt, X] = (0, M.useState)(!1),
    [Mt, Nt] = (0, M.useState)(!1),
    {
      openManage: Z,
      requestUninstall: Pt,
      requestMove: Ft,
      cancelMove: It,
      manageDialog: Lt,
    } = ie(),
    { menuState: Q, openMenu: Rt, closeMenu: zt, getOpener: Bt } = m(),
    Vt = Pe((e) => e.states),
    $ = (0, M.useMemo)(() => ye(j ?? [], I, Vt), [j, I, Vt]),
    [Ht, Ut] = (0, M.useState)(!1),
    Wt = d(j, A),
    { capture: Gt } = Wt,
    Kt = (0, M.useRef)(null),
    qt = (0, M.useCallback)(() => {
      y(`collections`), r(`/library?view=collections`);
    }, [r, y]),
    Jt = w && w.collectionId !== w.name ? w.collectionId : null;
  (0, M.useEffect)(() => {
    ot === `list` && Jt && r(c(Jt), { replace: !0 });
  }, [ot, Jt, r]);
  let Yt = (0, M.useCallback)(() => {
      y(`games`), r(`/library`);
    }, [r, y]),
    Xt = (0, M.useCallback)(
      (e, t) => {
        let n = F[e.appId.itemId],
          r = x(e, n),
          i = e.appId;
        switch (t) {
          case `CanLaunch`:
            if (B(e, r, `play`)) break;
            z(i, r);
            break;
          case `CanInstall`:
          case `Install`:
          case `Preload`:
            if (B(e, r, `install`)) break;
            K(e);
            break;
          case `PartnerAccountLink`:
          case `PartnerRedeem`:
            B(e, r, Se(ze(S(i))));
            break;
          case `CanResumeInstall`:
          case `PreloadPaused`:
            G(i, `collection`);
            break;
          case `Installing`:
          case `Preloading`:
          case `Updating`:
          case `Repairing`:
            U(i);
            break;
          case `InstallingPaused`:
          case `RepairingPaused`:
            W(i);
            break;
          case `Update`:
            H(i, r);
            break;
          case v:
            V(e, r);
        }
      },
      [z, H, U, W, G, B, V, F, K],
    ),
    Zt = (0, M.useCallback)(
      (e, t) => {
        Rt(e, S(t.appId));
      },
      [Rt],
    ),
    Qt = (0, M.useCallback)(
      (t) => {
        let n = Q.targetAppId;
        if (!n) return;
        zt(), Bt()?.focus({ preventScroll: !0 });
        let r = j?.find((e) => S(e.appId) === n),
          a = r ? F[r.appId.itemId] : void 0,
          o = r ? x(r, a) : (n.split(`:`).pop() ?? n);
        if (t.startsWith(`launch-extra:`)) {
          if (r) {
            let e = t.slice(13);
            z(r.appId, o, e);
          }
        } else
          switch (t) {
            case `launch`:
              if (r) {
                if (B(r, o, `play`)) break;
                z(r.appId, o);
              }
              break;
            case `install`:
              if (r) {
                if (B(r, o, `install`)) break;
                K(r);
              }
              break;
            case v:
              r && V(r, o);
              break;
            case `resume-install`:
              r && G(r.appId, `context_menu`);
              break;
            case `pause`:
              r && U(r.appId);
              break;
            case `resume`:
              r && W(r.appId);
              break;
            case `cancel`:
              r && xt(r.appId, void 0, `tile`);
              break;
            case `repair`:
              r && me(r.appId);
              break;
            case `cancel-verify`:
              r &&
                Le(`cancel_verify`, { appId: r.appId }).catch((e) => {
                  Re(`warn`, `Download.VerifyCancelFailed`, `cancel_verify failed`, {
                    ...le(e),
                    app_id: S(r.appId),
                    context: { error: ce(e) },
                  });
                });
              break;
            case `uninstall`:
              r && Pt(r);
              break;
            case `move`:
              r && Ft(r);
              break;
            case `cancel-move`:
              r && It(r);
              break;
            case `debug-info`:
              r && (Dt(r), kt(!0));
              break;
            case `refresh-build-catalog-info`:
              r && Ct(r, F, o);
              break;
            case `show-fortnite-logs`:
              r && wt(r, F);
              break;
            case `manage`:
              r && Z(r);
              break;
            case `go-to-store-page`:
              r && s(r, a);
              break;
            case `toggle-favorites`:
              r && R(r);
              break;
            case `toggle-hidden`:
              r && pt(r);
              break;
            case `game-achievements`:
              break;
            case `manage-addons`:
              r && (Nt(!1), Y(r), X(!0));
              break;
            case `see-available-addons`:
              r && (Nt(!0), Y(r), X(!0));
              break;
            case `update`:
              r && H(r.appId, o);
              break;
            case `prioritize`:
              r && St(r.appId);
              break;
            case `create-collection`:
              Gt(r, n), Ut(!0);
              break;
            case `remove-from-current-collection`:
              r &&
                T &&
                k(
                  { collectionId: T, item: r },
                  {
                    onError: () => {
                      A(e(`collections.errors.removeItemFailed`, { name: w?.name ?? `` }), `error`);
                    },
                  },
                );
              break;
            default:
              if (t.startsWith(`add-to-collection:`)) {
                let n = t.slice(18);
                if (r) {
                  let t = C.find((e) => e.collectionId === n);
                  Ae(i, h, n, r)
                    ? k(
                        { collectionId: n, item: r },
                        {
                          onError: () => {
                            A(
                              e(`collections.errors.removeItemFailed`, { name: t?.name ?? `` }),
                              `error`,
                            );
                          },
                        },
                      )
                    : Ve(
                        { collectionId: n, item: r },
                        {
                          onError: () => {
                            A(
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
        Q.targetAppId,
        zt,
        j,
        z,
        B,
        V,
        K,
        U,
        W,
        G,
        xt,
        St,
        Pt,
        Ft,
        It,
        F,
        i,
        H,
        R,
        pt,
        Z,
        h,
        Ve,
        k,
        T,
        Gt,
        Bt,
        A,
        w,
        C,
        e,
        Ct,
        wt,
        s,
      ],
    );
  if (!w)
    return (0, P.jsx)(`div`, {
      className: N.page,
      children: (0, P.jsxs)(`div`, {
        className: N.scrollArea,
        children: [
          (0, P.jsx)(oe, {
            title: ``,
            backButton: { onClick: qt, ariaLabel: e(`collectionDetail.backAria`) },
          }),
          ue &&
            (0, P.jsx)(`div`, {
              className: N.emptyMessage,
              children: (0, P.jsx)(`span`, { children: e(`collectionDetail.notFound`) }),
            }),
        ],
      }),
    });
  let $t = nt === 0 && rt;
  return (0, P.jsxs)(`div`, {
    className: N.page,
    "data-component": `CollectionDetailPage`,
    children: [
      (0, P.jsxs)(`div`, {
        ref: Kt,
        className: N.scrollArea,
        children: [
          (0, P.jsx)(t, {
            controlsOnly: !0,
            title: w?.name ?? ``,
            backButton: { onClick: qt, ariaLabel: e(`collectionDetail.backAria`) },
            searchPlaceholder: e(`collections.searchItemsPlaceholder`),
            searchAria: e(`collections.searchItemsAria`),
          }),
          (D?.length ?? 0) === 0 &&
            !rt &&
            (0, P.jsx)(`div`, {
              className: N.emptyStateViewport,
              children: (0, P.jsx)(ne, { onBrowseLibrary: Yt }),
            }),
          $t &&
            (0, P.jsx)(`div`, {
              className: N.emptyStateViewport,
              children: (0, P.jsx)(ae, {
                onResetFilters: ct,
                hiddenCount: dt ? 0 : it,
                hiddenIsOnlyExclusion: at,
                onShowHidden: mt,
              }),
            }),
          nt > 0 &&
            (0, P.jsx)(p, {
              items: vt.map(a),
              viewMode: `grid`,
              onAction: Xt,
              onContextMenu: Zt,
              onOpenDetails: lt.open,
              onLaunchExternal: Qe,
              onContextMenuExternal: $e,
              scrollContainerRef: Kt,
              onLoadMore: bt,
              hasMore: yt,
              dlcIndex: $,
              menuOpenForId: Q.isOpen ? Q.targetAppId : null,
              favoriteKeys: Be,
              onToggleFavorite: R,
              hiddenKeys: ft,
              contentPaddingTop: 0,
            }),
        ],
      }),
      (0, P.jsx)(g, {}),
      Q.isOpen &&
        Q.targetAppId &&
        j &&
        (0, P.jsx)(Ze, {
          targetAppId: Q.targetAppId,
          items: j,
          position: Q.position,
          onAction: Qt,
          onClose: zt,
          dlcIndex: $,
          collections: C.map((e) => ({ id: e.collectionId, name: e.name })),
          currentCollection: w ? { id: w.collectionId, name: w.name } : null,
          collectionsAtMaximum: qe,
          isHidden: ft.has(Q.targetAppId),
        }),
      Tt && (0, P.jsx)(be, { game: Tt, isOpen: !0, onClose: Et, surface: `collection` }),
      J &&
        (0, P.jsx)(n, {
          isOpen: jt,
          onClose: () => {
            X(!1), Y(null);
          },
          parentGame: J,
          readOnly: Mt,
          dlcItems: F[J.appId.itemId]?.id ? ($.get(F[J.appId.itemId].id) ?? []) : [],
        }),
      Lt,
      q &&
        (0, P.jsx)(l, {
          libraryItem: q,
          installedGame: At?.find((e) => S(e.appId) === S(q.appId)) ?? null,
          isOpen: Ot,
          onClose: () => {
            kt(!1), Dt(null);
          },
        }),
      (0, P.jsx)(f, {
        entry: lt.entry,
        onClose: lt.close,
        catalog: F,
        favoriteKeys: Be,
        onAction: Xt,
        onToggleFavorite: R,
        onContextMenu: Zt,
        onOpenManage: Z,
        dlcIndex: $,
      }),
      (0, P.jsx)(u, {
        isOpen: Ht,
        onClose: () => {
          Ut(!1), Wt.clear();
        },
        onConfirm: Wt.confirm,
      }),
    ],
  });
}
export { I as CollectionDetailPage };
//# sourceMappingURL=CollectionDetailPage.js.map
