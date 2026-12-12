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
  o as te,
  s as ne,
  ui as re,
  v as ie,
  w as ae,
  x as oe,
  y as se,
} from "./main.js";
import { t as ce } from "./PageHeader.js";
import {
  Ft as le,
  P as ue,
  Pt as de,
  d as fe,
  j as v,
  ut as pe,
  w as me,
} from "./notificationStore.js";
import { _ as y, t as he } from "./useLibrary.js";
import {
  D as ge,
  F as _e,
  M as ve,
  N as ye,
  U as be,
  W as xe,
  c as Se,
  dt as Ce,
  ft as we,
  pt as Te,
} from "./useOpenInstallLocation.js";
import { n as Ee } from "./useGameLaunch.js";
import { o as De } from "./useBridge.js";
import {
  C as Oe,
  S as ke,
  b as Ae,
  c as je,
  d as Me,
  f as Ne,
  h as Pe,
  m as Fe,
  o as Ie,
  p as Le,
  v as Re,
  y as b,
} from "./productStateStore.js";
import { O as ze, k as x, n as Be } from "./ipc.js";
import { S, c as Ve, x as C } from "./global.js";
import {
  I as He,
  K as w,
  W as T,
  _ as E,
  ct as Ue,
  dt as We,
  lt as Ge,
  ot as Ke,
  ut as D,
} from "./useLaunchArgsPreview.js";
import { a as O, x as k } from "./downloadStore.js";
import { B as qe } from "./EdsViewModeSelect.js";
import { l as Je, p as Ye } from "./hooks.js";
var A = e(S(), 1),
  j = {
    page: `ah9-MzJu`,
    scrollArea: `Nbxs6E65 ZTxQNQTI MElDGyMm BDLuQZWJ`,
    emptyMessage: `xRiNgTgG`,
    emptyStateViewport: `qCMQAXlc`,
  },
  M = C();
function Xe({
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
    d = t.find((t) => v(t.appId) === e);
  if (!d) return null;
  let f = u[d.appId.itemId],
    p = f?.id ? (a.get(f.id)?.length ?? 0) > 0 : !1;
  return (0, M.jsx)(Ze, {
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
function Ze({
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
  qe(`library`);
  let p = D(e.appId.itemId),
    h = w(v(e.appId)),
    ee = T(v(e.appId)),
    g = s(e, p, { partnerManaged: h }),
    te = Re(je, e),
    ne = b(e),
    re = g === `CanLaunch` || g === `Update`,
    { data: ie } = y(e.appId, { enabled: re }),
    ae = i(e.appId),
    oe = r(e.appId),
    se = k((t) => O(t.activeDownloads, v(e.appId))?.status === `verifying`),
    ce = {
      hasDlc: o,
      extraLaunchOptions: ie ?? [],
      isFavorited: te,
      hasAchievements: !1,
      collections: c.map((e) => ({ ...e, containsItem: ne.has(e.id) })),
      collectionsAtMaximum: u,
      isHidden: d,
      isFnBackend: f,
      installedVersion: ae,
      filesOnDisk: oe,
      tailVerify: se,
      inCurrentCollection: l != null,
    },
    le = _({
      variant: `full`,
      state: g,
      options: ce,
      partnerManaged: h != null,
      awaitingProvider: ee ? (h?.provider ?? null) : null,
    });
  return (0, M.jsx)(m, { items: le, position: t, onAction: n, onClose: a });
}
var Qe = () => {},
  $e = () => {};
function N() {
  let { t: e } = qe(`library`),
    r = Je(),
    i = pe(),
    s = te(),
    m = ue((e) => e.accountId) ?? ``,
    { id: _ } = Ye(),
    y = x((e) => e.setActiveCollection),
    { isSuccess: Re } = Pe(),
    b = Oe(),
    S = Ne(b, _),
    C = S?.collectionId ?? _,
    { data: w } = Fe(C),
    { data: T } = Fe(je),
    E = (0, A.useMemo)(() => {
      let e = new Set();
      for (let t of T ?? []) e.add(`${t.sandbox}:${t.catalogId}`);
      return e;
    }, [T]),
    { mutate: D } = Le(),
    { mutate: O } = Ae(),
    k = fe((e) => e.addToast),
    Ze = b.length >= 11,
    { data: N } = he();
  Ge();
  let P = We((e) => e.catalog),
    et = (0, A.useMemo)(() => ve(ye(N ?? [], P), P), [N, P]),
    tt = (0, A.useMemo)(() => (!S || !w ? [] : ee(w, et)), [S, w, et]),
    {
      filteredItems: F,
      filteredCount: nt,
      isFiltered: rt,
      hiddenCount: it,
      hiddenIsOnlyExclusion: at,
    } = _e(tt),
    ot = x((e) => e.viewMode),
    st = x((e) => e.resetFilters),
    ct = (0, A.useCallback)(() => st(), [st]),
    I = ke(),
    L = ne(),
    lt = x((e) => e.hiddenItems),
    ut = x(ze),
    dt = (0, A.useMemo)(() => new Set(lt), [lt]),
    ft = Ue(),
    pt = Ke(),
    [mt, ht] = (0, A.useState)(24),
    gt = (0, A.useRef)(F);
  (0, A.useEffect)(() => {
    F !== gt.current && (ht(24), (gt.current = F));
  }, [F]);
  let _t = F.slice(0, mt),
    vt = mt < F.length,
    yt = (0, A.useCallback)(
      (e = 0) => {
        ht((t) => Math.min(Math.max(t + 24, e), F.length));
      },
      [F.length],
    ),
    { launchGame: R } = Ee(`collection`),
    { requestPartnerAction: z, endPartnerInstallWait: B } = Te(),
    { updateGame: V } = Ce(),
    {
      pauseDownload: H,
      resumeDownload: U,
      resumeIncompleteInstall: W,
      cancelDownload: bt,
      prioritizeDownload: xt,
    } = be(),
    { refreshBuildCatalogInfo: St, showFortniteLogs: Ct } = o(),
    { game: wt, open: G, close: Tt } = ae(),
    [K, Et] = (0, A.useState)(null),
    [Dt, Ot] = (0, A.useState)(!1),
    { data: kt } = De(),
    [q, J] = (0, A.useState)(null),
    [At, Y] = (0, A.useState)(!1),
    [jt, Mt] = (0, A.useState)(!1),
    {
      openManage: X,
      requestUninstall: Nt,
      requestMove: Pt,
      cancelMove: Ft,
      manageDialog: It,
    } = oe(),
    { menuState: Z, openMenu: Lt, closeMenu: Rt, getOpener: zt } = re(),
    Bt = Ie((e) => e.states),
    Q = (0, A.useMemo)(() => xe(N ?? [], P, Bt), [N, P, Bt]),
    [Vt, Ht] = (0, A.useState)(!1),
    Ut = d(N, k),
    { capture: Wt } = Ut,
    Gt = (0, A.useRef)(null),
    Kt = (0, A.useCallback)(() => {
      y(`collections`), r(`/library?view=collections`);
    }, [r, y]),
    $ = S && S.collectionId !== S.name ? S.collectionId : null;
  (0, A.useEffect)(() => {
    ot === `list` && $ && r(c($), { replace: !0 });
  }, [ot, $, r]);
  let qt = (0, A.useCallback)(() => {
      y(`games`), r(`/library`);
    }, [r, y]),
    Jt = (0, A.useCallback)(
      (e, t) => {
        let n = P[e.appId.itemId],
          r = me(e, n),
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
            z(e, r, we(He(v(i))));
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
          case h:
            B(e, r);
        }
      },
      [R, V, H, U, W, z, B, P, G],
    ),
    Yt = (0, A.useCallback)(
      (e, t) => {
        Lt(e, v(t.appId));
      },
      [Lt],
    ),
    Xt = (0, A.useCallback)(
      (t) => {
        let n = Z.targetAppId;
        if (!n) return;
        Rt(), zt()?.focus({ preventScroll: !0 });
        let r = N?.find((e) => v(e.appId) === n),
          a = r ? P[r.appId.itemId] : void 0,
          o = r ? me(r, a) : (n.split(`:`).pop() ?? n);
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
            case h:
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
              r && bt(r.appId, void 0, `tile`);
              break;
            case `repair`:
              r && ge(r.appId);
              break;
            case `cancel-verify`:
              r &&
                Be(`cancel_verify`, { appId: r.appId }).catch((e) => {
                  Ve(`warn`, `Download.VerifyCancelFailed`, `cancel_verify failed`, {
                    ...le(e),
                    app_id: v(r.appId),
                    context: { error: de(e) },
                  });
                });
              break;
            case `uninstall`:
              r && Nt(r);
              break;
            case `move`:
              r && Pt(r);
              break;
            case `cancel-move`:
              r && Ft(r);
              break;
            case `debug-info`:
              r && (Et(r), Ot(!0));
              break;
            case `refresh-build-catalog-info`:
              r && St(r, P, o);
              break;
            case `show-fortnite-logs`:
              r && Ct(r, P);
              break;
            case `manage`:
              r && X(r);
              break;
            case `go-to-store-page`:
              r && s(r, a);
              break;
            case `toggle-favorites`:
              r && I(r);
              break;
            case `toggle-hidden`:
              r && ft(r);
              break;
            case `game-achievements`:
              break;
            case `manage-addons`:
              r && (Mt(!1), J(r), Y(!0));
              break;
            case `see-available-addons`:
              r && (Mt(!0), J(r), Y(!0));
              break;
            case `update`:
              r && V(r.appId, o);
              break;
            case `prioritize`:
              r && xt(r.appId);
              break;
            case `create-collection`:
              Wt(r, n), Ht(!0);
              break;
            case `remove-from-current-collection`:
              r &&
                C &&
                O(
                  { collectionId: C, item: r },
                  {
                    onError: () => {
                      k(e(`collections.errors.removeItemFailed`, { name: S?.name ?? `` }), `error`);
                    },
                  },
                );
              break;
            default:
              if (t.startsWith(`add-to-collection:`)) {
                let n = t.slice(18);
                if (r) {
                  let t = b.find((e) => e.collectionId === n);
                  Me(i, m, n, r)
                    ? O(
                        { collectionId: n, item: r },
                        {
                          onError: () => {
                            k(
                              e(`collections.errors.removeItemFailed`, { name: t?.name ?? `` }),
                              `error`,
                            );
                          },
                        },
                      )
                    : D(
                        { collectionId: n, item: r },
                        {
                          onError: () => {
                            k(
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
        Rt,
        N,
        R,
        z,
        B,
        G,
        H,
        U,
        W,
        bt,
        xt,
        Nt,
        Pt,
        Ft,
        P,
        i,
        V,
        I,
        ft,
        X,
        m,
        D,
        O,
        C,
        Wt,
        zt,
        k,
        S,
        b,
        e,
        St,
        Ct,
        s,
      ],
    );
  if (!S)
    return (0, M.jsx)(`div`, {
      className: j.page,
      children: (0, M.jsxs)(`div`, {
        className: j.scrollArea,
        children: [
          (0, M.jsx)(ce, {
            title: ``,
            backButton: { onClick: Kt, ariaLabel: e(`collectionDetail.backAria`) },
          }),
          Re &&
            (0, M.jsx)(`div`, {
              className: j.emptyMessage,
              children: (0, M.jsx)(`span`, { children: e(`collectionDetail.notFound`) }),
            }),
        ],
      }),
    });
  let Zt = nt === 0 && rt;
  return (0, M.jsxs)(`div`, {
    className: j.page,
    "data-component": `CollectionDetailPage`,
    children: [
      (0, M.jsxs)(`div`, {
        ref: Gt,
        className: j.scrollArea,
        children: [
          (0, M.jsx)(t, {
            controlsOnly: !0,
            title: S?.name ?? ``,
            backButton: { onClick: Kt, ariaLabel: e(`collectionDetail.backAria`) },
            searchPlaceholder: e(`collections.searchItemsPlaceholder`),
            searchAria: e(`collections.searchItemsAria`),
          }),
          (w?.length ?? 0) === 0 &&
            !rt &&
            (0, M.jsx)(`div`, {
              className: j.emptyStateViewport,
              children: (0, M.jsx)(ie, { onBrowseLibrary: qt }),
            }),
          Zt &&
            (0, M.jsx)(`div`, {
              className: j.emptyStateViewport,
              children: (0, M.jsx)(se, {
                onResetFilters: ct,
                hiddenCount: ut ? 0 : it,
                hiddenIsOnlyExclusion: at,
                onShowHidden: pt,
              }),
            }),
          nt > 0 &&
            (0, M.jsx)(p, {
              items: _t.map(a),
              viewMode: `grid`,
              onAction: Jt,
              onContextMenu: Yt,
              onOpenDetails: L.open,
              onLaunchExternal: Qe,
              onContextMenuExternal: $e,
              scrollContainerRef: Gt,
              onLoadMore: yt,
              hasMore: vt,
              dlcIndex: Q,
              menuOpenForId: Z.isOpen ? Z.targetAppId : null,
              favoriteKeys: E,
              onToggleFavorite: I,
              hiddenKeys: dt,
              contentPaddingTop: 0,
            }),
        ],
      }),
      (0, M.jsx)(g, {}),
      Z.isOpen &&
        Z.targetAppId &&
        N &&
        (0, M.jsx)(Xe, {
          targetAppId: Z.targetAppId,
          items: N,
          position: Z.position,
          onAction: Xt,
          onClose: Rt,
          dlcIndex: Q,
          collections: b.map((e) => ({ id: e.collectionId, name: e.name })),
          currentCollection: S ? { id: S.collectionId, name: S.name } : null,
          collectionsAtMaximum: Ze,
          isHidden: dt.has(Z.targetAppId),
        }),
      wt && (0, M.jsx)(Se, { game: wt, isOpen: !0, onClose: Tt, surface: `collection` }),
      q &&
        (0, M.jsx)(n, {
          isOpen: At,
          onClose: () => {
            Y(!1), J(null);
          },
          parentGame: q,
          readOnly: jt,
          dlcItems: P[q.appId.itemId]?.id ? (Q.get(P[q.appId.itemId].id) ?? []) : [],
        }),
      It,
      K &&
        (0, M.jsx)(l, {
          libraryItem: K,
          installedGame: kt?.find((e) => v(e.appId) === v(K.appId)) ?? null,
          isOpen: Dt,
          onClose: () => {
            Ot(!1), Et(null);
          },
        }),
      (0, M.jsx)(f, {
        entry: L.entry,
        onClose: L.close,
        catalog: P,
        favoriteKeys: E,
        onAction: Jt,
        onToggleFavorite: I,
        onContextMenu: Yt,
        onOpenManage: X,
        dlcIndex: Q,
      }),
      (0, M.jsx)(u, {
        isOpen: Vt,
        onClose: () => {
          Ht(!1), Ut.clear();
        },
        onConfirm: Ut.confirm,
      }),
    ],
  });
}
export { N as CollectionDetailPage };
//# sourceMappingURL=CollectionDetailPage.js.map
