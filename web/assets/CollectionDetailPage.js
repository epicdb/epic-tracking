import { r as e } from "./rolldown-runtime.js";
import {
  A as t,
  C as n,
  D as r,
  E as i,
  O as a,
  P as o,
  S as s,
  T as c,
  _ as l,
  b as u,
  br as d,
  c as f,
  ci as p,
  d as m,
  i as ee,
  j as h,
  k as g,
  o as te,
  oi as ne,
  s as re,
  si as _,
  v as ie,
  w as ae,
  x as oe,
  y as se,
} from "./main.js";
import { t as ce } from "./PageHeader.js";
import {
  A as v,
  C as y,
  N as le,
  Nt as ue,
  Pt as de,
  d as fe,
  lt as pe,
} from "./notificationStore.js";
import { _ as b, t as me } from "./useLibrary.js";
import {
  D as he,
  F as ge,
  M as _e,
  N as ve,
  U as ye,
  W as be,
  c as xe,
  dt as Se,
  ft as Ce,
  pt as we,
} from "./useOpenInstallLocation.js";
import { n as Te } from "./useGameLaunch.js";
import { o as Ee } from "./useBridge.js";
import {
  C as De,
  S as Oe,
  b as ke,
  c as Ae,
  d as je,
  f as Me,
  h as Ne,
  m as Pe,
  o as Fe,
  p as Ie,
  v as Le,
  y as x,
} from "./productStateStore.js";
import { O as Re, k as S, n as ze } from "./ipc.js";
import { S as C, c as Be, x as w } from "./global.js";
import {
  I as Ve,
  K as T,
  W as E,
  _ as D,
  ct as He,
  dt as Ue,
  lt as We,
  ot as Ge,
  ut as O,
} from "./useLaunchArgsPreview.js";
import { a as k, x as A } from "./downloadStore.js";
import { B as Ke } from "./EdsViewModeSelect.js";
import { l as qe, p as Je } from "./hooks.js";
var j = e(C(), 1),
  M = {
    page: `ah9-MzJu`,
    scrollArea: `Nbxs6E65 ZTxQNQTI MElDGyMm BDLuQZWJ`,
    emptyMessage: `xRiNgTgG`,
    emptyStateViewport: `qCMQAXlc`,
  },
  N = w();
function Ye({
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
  let u = Ue((e) => e.catalog),
    d = t.find((t) => v(t.appId) === e);
  if (!d) return null;
  let f = u[d.appId.itemId],
    p = f?.id ? (a.get(f.id)?.length ?? 0) > 0 : !1;
  return (0, N.jsx)(Xe, {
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
function Xe({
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
  Ke(`library`);
  let p = O(e.appId.itemId),
    m = T(v(e.appId)),
    ee = E(v(e.appId)),
    h = s(e, p, { partnerManaged: m }),
    te = Le(Ae, e),
    ne = x(e),
    re = h === `CanLaunch` || h === `Update`,
    { data: ie } = b(e.appId, { enabled: re }),
    ae = i(e.appId),
    oe = r(e.appId),
    se = A((t) => k(t.activeDownloads, v(e.appId))?.status === `verifying`),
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
    y = g({
      variant: `full`,
      state: h,
      options: ce,
      partnerManaged: m != null,
      awaitingProvider: ee ? (m?.provider ?? null) : null,
    });
  return (0, N.jsx)(_, { items: y, position: t, onAction: n, onClose: a });
}
var Ze = () => {},
  Qe = () => {};
function P() {
  let { t: e } = Ke(`library`),
    r = qe(),
    i = pe(),
    s = te(),
    g = le((e) => e.accountId) ?? ``,
    { id: _ } = Je(),
    b = S((e) => e.setActiveCollection),
    { isSuccess: Le } = Ne(),
    x = De(),
    C = Me(x, _),
    w = C?.collectionId ?? _,
    { data: T } = Pe(w),
    { data: E } = Pe(Ae),
    D = (0, j.useMemo)(() => {
      let e = new Set();
      for (let t of E ?? []) e.add(`${t.sandbox}:${t.catalogId}`);
      return e;
    }, [E]),
    { mutate: O } = Ie(),
    { mutate: k } = ke(),
    A = fe((e) => e.addToast),
    Xe = x.length >= 11,
    { data: P } = me();
  We();
  let F = Ue((e) => e.catalog),
    $e = (0, j.useMemo)(() => _e(ve(P ?? [], F), F), [P, F]),
    et = (0, j.useMemo)(() => (!C || !T ? [] : ee(T, $e)), [C, T, $e]),
    {
      filteredItems: I,
      filteredCount: tt,
      isFiltered: nt,
      hiddenCount: rt,
      hiddenIsOnlyExclusion: it,
    } = ge(et),
    at = S((e) => e.viewMode),
    ot = S((e) => e.resetFilters),
    st = (0, j.useCallback)(() => ot(), [ot]),
    L = Oe(),
    R = re(),
    ct = S((e) => e.hiddenItems),
    lt = S(Re),
    ut = (0, j.useMemo)(() => new Set(ct), [ct]),
    dt = He(),
    ft = Ge(),
    [pt, mt] = (0, j.useState)(24),
    ht = (0, j.useRef)(I);
  (0, j.useEffect)(() => {
    I !== ht.current && (mt(24), (ht.current = I));
  }, [I]);
  let gt = I.slice(0, pt),
    _t = pt < I.length,
    vt = (0, j.useCallback)(
      (e = 0) => {
        mt((t) => Math.min(Math.max(t + 24, e), I.length));
      },
      [I.length],
    ),
    { launchGame: z } = Te(`collection`),
    { requestPartnerAction: B, endPartnerInstallWait: V } = we(),
    { updateGame: H } = Se(),
    {
      pauseDownload: U,
      resumeDownload: W,
      resumeIncompleteInstall: G,
      cancelDownload: yt,
      prioritizeDownload: bt,
    } = ye(),
    { refreshBuildCatalogInfo: xt, showFortniteLogs: St } = a(),
    { game: Ct, open: K, close: wt } = ae(),
    [q, Tt] = (0, j.useState)(null),
    [Et, Dt] = (0, j.useState)(!1),
    { data: Ot } = Ee(),
    [J, Y] = (0, j.useState)(null),
    [kt, X] = (0, j.useState)(!1),
    [At, jt] = (0, j.useState)(!1),
    {
      openManage: Z,
      requestUninstall: Mt,
      requestMove: Nt,
      cancelMove: Pt,
      manageDialog: Ft,
    } = oe(),
    { menuState: Q, openMenu: It, closeMenu: Lt, getOpener: Rt } = ne(),
    zt = Fe((e) => e.states),
    $ = (0, j.useMemo)(() => be(P ?? [], F, zt), [P, F, zt]),
    [Bt, Vt] = (0, j.useState)(!1),
    Ht = u(P, A),
    { capture: Ut } = Ht,
    Wt = (0, j.useRef)(null),
    Gt = (0, j.useCallback)(() => {
      b(`collections`), r(`/library?view=collections`);
    }, [r, b]),
    Kt = C && C.collectionId !== C.name ? C.collectionId : null;
  (0, j.useEffect)(() => {
    at === `list` && Kt && r(d(Kt), { replace: !0 });
  }, [at, Kt, r]);
  let qt = (0, j.useCallback)(() => {
      b(`games`), r(`/library`);
    }, [r, b]),
    Jt = (0, j.useCallback)(
      (e, t) => {
        let n = F[e.appId.itemId],
          r = y(e, n),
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
            B(e, r, Ce(Ve(v(i))));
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
          case p:
            V(e, r);
        }
      },
      [z, H, U, W, G, B, V, F, K],
    ),
    Yt = (0, j.useCallback)(
      (e, t) => {
        It(e, v(t.appId));
      },
      [It],
    ),
    Xt = (0, j.useCallback)(
      (t) => {
        let n = Q.targetAppId;
        if (!n) return;
        Lt(), Rt()?.focus({ preventScroll: !0 });
        let r = P?.find((e) => v(e.appId) === n),
          a = r ? F[r.appId.itemId] : void 0,
          o = r ? y(r, a) : (n.split(`:`).pop() ?? n);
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
            case p:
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
              r && yt(r.appId, void 0, `tile`);
              break;
            case `repair`:
              r && he(r.appId);
              break;
            case `cancel-verify`:
              r &&
                ze(`cancel_verify`, { appId: r.appId }).catch((e) => {
                  Be(`warn`, `Download.VerifyCancelFailed`, `cancel_verify failed`, {
                    ...de(e),
                    app_id: v(r.appId),
                    context: { error: ue(e) },
                  });
                });
              break;
            case `uninstall`:
              r && Mt(r);
              break;
            case `move`:
              r && Nt(r);
              break;
            case `cancel-move`:
              r && Pt(r);
              break;
            case `debug-info`:
              r && (Tt(r), Dt(!0));
              break;
            case `refresh-build-catalog-info`:
              r && xt(r, F, o);
              break;
            case `show-fortnite-logs`:
              r && St(r, F);
              break;
            case `manage`:
              r && Z(r);
              break;
            case `go-to-store-page`:
              r && s(r, a);
              break;
            case `toggle-favorites`:
              r && L(r);
              break;
            case `toggle-hidden`:
              r && dt(r);
              break;
            case `game-achievements`:
              break;
            case `manage-addons`:
              r && (jt(!1), Y(r), X(!0));
              break;
            case `see-available-addons`:
              r && (jt(!0), Y(r), X(!0));
              break;
            case `update`:
              r && H(r.appId, o);
              break;
            case `prioritize`:
              r && bt(r.appId);
              break;
            case `create-collection`:
              Ut(r, n), Vt(!0);
              break;
            case `remove-from-current-collection`:
              r &&
                w &&
                k(
                  { collectionId: w, item: r },
                  {
                    onError: () => {
                      A(e(`collections.errors.removeItemFailed`, { name: C?.name ?? `` }), `error`);
                    },
                  },
                );
              break;
            default:
              if (t.startsWith(`add-to-collection:`)) {
                let n = t.slice(18);
                if (r) {
                  let t = x.find((e) => e.collectionId === n);
                  je(i, g, n, r)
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
                    : O(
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
        Lt,
        P,
        z,
        B,
        V,
        K,
        U,
        W,
        G,
        yt,
        bt,
        Mt,
        Nt,
        Pt,
        F,
        i,
        H,
        L,
        dt,
        Z,
        g,
        O,
        k,
        w,
        Ut,
        Rt,
        A,
        C,
        x,
        e,
        xt,
        St,
        s,
      ],
    );
  if (!C)
    return (0, N.jsx)(`div`, {
      className: M.page,
      children: (0, N.jsxs)(`div`, {
        className: M.scrollArea,
        children: [
          (0, N.jsx)(ce, {
            title: ``,
            backButton: { onClick: Gt, ariaLabel: e(`collectionDetail.backAria`) },
          }),
          Le &&
            (0, N.jsx)(`div`, {
              className: M.emptyMessage,
              children: (0, N.jsx)(`span`, { children: e(`collectionDetail.notFound`) }),
            }),
        ],
      }),
    });
  let Zt = tt === 0 && nt;
  return (0, N.jsxs)(`div`, {
    className: M.page,
    "data-component": `CollectionDetailPage`,
    children: [
      (0, N.jsxs)(`div`, {
        ref: Wt,
        className: M.scrollArea,
        children: [
          (0, N.jsx)(t, {
            controlsOnly: !0,
            title: C?.name ?? ``,
            backButton: { onClick: Gt, ariaLabel: e(`collectionDetail.backAria`) },
            searchPlaceholder: e(`collections.searchItemsPlaceholder`),
            searchAria: e(`collections.searchItemsAria`),
          }),
          (T?.length ?? 0) === 0 &&
            !nt &&
            (0, N.jsx)(`div`, {
              className: M.emptyStateViewport,
              children: (0, N.jsx)(ie, { onBrowseLibrary: qt }),
            }),
          Zt &&
            (0, N.jsx)(`div`, {
              className: M.emptyStateViewport,
              children: (0, N.jsx)(se, {
                onResetFilters: st,
                hiddenCount: lt ? 0 : rt,
                hiddenIsOnlyExclusion: it,
                onShowHidden: ft,
              }),
            }),
          tt > 0 &&
            (0, N.jsx)(m, {
              items: gt.map(o),
              viewMode: `grid`,
              onAction: Jt,
              onContextMenu: Yt,
              onOpenDetails: R.open,
              onLaunchExternal: Ze,
              onContextMenuExternal: Qe,
              scrollContainerRef: Wt,
              onLoadMore: vt,
              hasMore: _t,
              dlcIndex: $,
              menuOpenForId: Q.isOpen ? Q.targetAppId : null,
              favoriteKeys: D,
              onToggleFavorite: L,
              hiddenKeys: ut,
              contentPaddingTop: 0,
            }),
        ],
      }),
      (0, N.jsx)(h, {}),
      Q.isOpen &&
        Q.targetAppId &&
        P &&
        (0, N.jsx)(Ye, {
          targetAppId: Q.targetAppId,
          items: P,
          position: Q.position,
          onAction: Xt,
          onClose: Lt,
          dlcIndex: $,
          collections: x.map((e) => ({ id: e.collectionId, name: e.name })),
          currentCollection: C ? { id: C.collectionId, name: C.name } : null,
          collectionsAtMaximum: Xe,
          isHidden: ut.has(Q.targetAppId),
        }),
      Ct && (0, N.jsx)(xe, { game: Ct, isOpen: !0, onClose: wt, surface: `collection` }),
      J &&
        (0, N.jsx)(n, {
          isOpen: kt,
          onClose: () => {
            X(!1), Y(null);
          },
          parentGame: J,
          readOnly: At,
          dlcItems: F[J.appId.itemId]?.id ? ($.get(F[J.appId.itemId].id) ?? []) : [],
        }),
      Ft,
      q &&
        (0, N.jsx)(c, {
          libraryItem: q,
          installedGame: Ot?.find((e) => v(e.appId) === v(q.appId)) ?? null,
          isOpen: Et,
          onClose: () => {
            Dt(!1), Tt(null);
          },
        }),
      (0, N.jsx)(f, {
        entry: R.entry,
        onClose: R.close,
        catalog: F,
        favoriteKeys: D,
        onAction: Jt,
        onToggleFavorite: L,
        onContextMenu: Yt,
        onOpenManage: Z,
        dlcIndex: $,
      }),
      (0, N.jsx)(l, {
        isOpen: Bt,
        onClose: () => {
          Vt(!1), Ht.clear();
        },
        onConfirm: Ht.confirm,
      }),
    ],
  });
}
export { P as CollectionDetailPage };
//# sourceMappingURL=CollectionDetailPage.js.map
