import { r as e } from "./rolldown-runtime.js";
import {
  A as t,
  C as n,
  D as r,
  E as i,
  N as a,
  O as o,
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
  li as _,
  o as te,
  s as ne,
  ui as v,
  v as re,
  w as ie,
  x as ae,
  y as oe,
} from "./main.js";
import { t as se } from "./PageHeader.js";
import {
  Ft as ce,
  P as le,
  Pt as ue,
  d as de,
  j as y,
  ut as fe,
  w as pe,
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
    d = t.find((t) => y(t.appId) === e);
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
    m = T(y(e.appId)),
    ee = E(y(e.appId)),
    h = s(e, p, { partnerManaged: m }),
    te = Le(Ae, e),
    ne = x(e),
    v = h === `CanLaunch` || h === `Update`,
    { data: re } = b(e.appId, { enabled: v }),
    ie = i(e.appId),
    ae = r(e.appId),
    oe = A((t) => k(t.activeDownloads, y(e.appId))?.status === `verifying`),
    se = {
      hasDlc: o,
      extraLaunchOptions: re ?? [],
      isFavorited: te,
      hasAchievements: !1,
      collections: c.map((e) => ({ ...e, containsItem: ne.has(e.id) })),
      collectionsAtMaximum: u,
      isHidden: d,
      isFnBackend: f,
      installedVersion: ie,
      filesOnDisk: ae,
      tailVerify: oe,
      inCurrentCollection: l != null,
    },
    ce = g({
      variant: `full`,
      state: h,
      options: se,
      partnerManaged: m != null,
      awaitingProvider: ee ? (m?.provider ?? null) : null,
    });
  return (0, N.jsx)(_, { items: ce, position: t, onAction: n, onClose: a });
}
var Ze = () => {},
  Qe = () => {};
function P() {
  let { t: e } = Ke(`library`),
    r = qe(),
    i = fe(),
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
    A = de((e) => e.addToast),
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
    R = ne(),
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
    { refreshBuildCatalogInfo: xt, showFortniteLogs: St } = o(),
    { game: Ct, open: K, close: wt } = ie(),
    [q, Tt] = (0, j.useState)(null),
    [Et, Dt] = (0, j.useState)(!1),
    { data: Ot } = Ee(),
    [J, Y] = (0, j.useState)(null),
    [kt, X] = (0, j.useState)(!1),
    [At, jt] = (0, j.useState)(!1),
    {
      openManage: Mt,
      requestUninstall: Nt,
      requestMove: Pt,
      cancelMove: Ft,
      manageDialog: It,
    } = ae(),
    { menuState: Z, openMenu: Lt, closeMenu: Rt, getOpener: zt } = p(),
    Bt = Fe((e) => e.states),
    Q = (0, j.useMemo)(() => be(P ?? [], F, Bt), [P, F, Bt]),
    [Vt, Ht] = (0, j.useState)(!1),
    Ut = u(P, A),
    { capture: Wt } = Ut,
    Gt = (0, j.useRef)(null),
    Kt = (0, j.useCallback)(() => {
      b(`collections`), r(`/library?view=collections`);
    }, [r, b]),
    $ = C && C.collectionId !== C.name ? C.collectionId : null;
  (0, j.useEffect)(() => {
    at === `list` && $ && r(d($), { replace: !0 });
  }, [at, $, r]);
  let qt = (0, j.useCallback)(() => {
      b(`games`), r(`/library`);
    }, [r, b]),
    Jt = (0, j.useCallback)(
      (e, t) => {
        let n = F[e.appId.itemId],
          r = pe(e, n),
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
            B(e, r, Ce(Ve(y(i))));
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
    Yt = (0, j.useCallback)(
      (e, t) => {
        Lt(e, y(t.appId));
      },
      [Lt],
    ),
    Xt = (0, j.useCallback)(
      (t) => {
        let n = Z.targetAppId;
        if (!n) return;
        Rt(), zt()?.focus({ preventScroll: !0 });
        let r = P?.find((e) => y(e.appId) === n),
          a = r ? F[r.appId.itemId] : void 0,
          o = r ? pe(r, a) : (n.split(`:`).pop() ?? n);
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
              r && yt(r.appId, void 0, `tile`);
              break;
            case `repair`:
              r && he(r.appId);
              break;
            case `cancel-verify`:
              r &&
                ze(`cancel_verify`, { appId: r.appId }).catch((e) => {
                  Be(`warn`, `Download.VerifyCancelFailed`, `cancel_verify failed`, {
                    ...ce(e),
                    app_id: y(r.appId),
                    context: { error: ue(e) },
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
              r && (Tt(r), Dt(!0));
              break;
            case `refresh-build-catalog-info`:
              r && xt(r, F, o);
              break;
            case `show-fortnite-logs`:
              r && St(r, F);
              break;
            case `manage`:
              r && Mt(r);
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
              Wt(r, n), Ht(!0);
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
        Z.targetAppId,
        Rt,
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
        Nt,
        Pt,
        Ft,
        F,
        i,
        H,
        L,
        dt,
        Mt,
        g,
        O,
        k,
        w,
        Wt,
        zt,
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
          (0, N.jsx)(se, {
            title: ``,
            backButton: { onClick: Kt, ariaLabel: e(`collectionDetail.backAria`) },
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
        ref: Gt,
        className: M.scrollArea,
        children: [
          (0, N.jsx)(t, {
            controlsOnly: !0,
            title: C?.name ?? ``,
            backButton: { onClick: Kt, ariaLabel: e(`collectionDetail.backAria`) },
            searchPlaceholder: e(`collections.searchItemsPlaceholder`),
            searchAria: e(`collections.searchItemsAria`),
          }),
          (T?.length ?? 0) === 0 &&
            !nt &&
            (0, N.jsx)(`div`, {
              className: M.emptyStateViewport,
              children: (0, N.jsx)(re, { onBrowseLibrary: qt }),
            }),
          Zt &&
            (0, N.jsx)(`div`, {
              className: M.emptyStateViewport,
              children: (0, N.jsx)(oe, {
                onResetFilters: st,
                hiddenCount: lt ? 0 : rt,
                hiddenIsOnlyExclusion: it,
                onShowHidden: ft,
              }),
            }),
          tt > 0 &&
            (0, N.jsx)(m, {
              items: gt.map(a),
              viewMode: `grid`,
              onAction: Jt,
              onContextMenu: Yt,
              onOpenDetails: R.open,
              onLaunchExternal: Ze,
              onContextMenuExternal: Qe,
              scrollContainerRef: Gt,
              onLoadMore: vt,
              hasMore: _t,
              dlcIndex: Q,
              menuOpenForId: Z.isOpen ? Z.targetAppId : null,
              favoriteKeys: D,
              onToggleFavorite: L,
              hiddenKeys: ut,
              contentPaddingTop: 0,
            }),
        ],
      }),
      (0, N.jsx)(h, {}),
      Z.isOpen &&
        Z.targetAppId &&
        P &&
        (0, N.jsx)(Ye, {
          targetAppId: Z.targetAppId,
          items: P,
          position: Z.position,
          onAction: Xt,
          onClose: Rt,
          dlcIndex: Q,
          collections: x.map((e) => ({ id: e.collectionId, name: e.name })),
          currentCollection: C ? { id: C.collectionId, name: C.name } : null,
          collectionsAtMaximum: Xe,
          isHidden: ut.has(Z.targetAppId),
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
          dlcItems: F[J.appId.itemId]?.id ? (Q.get(F[J.appId.itemId].id) ?? []) : [],
        }),
      It,
      q &&
        (0, N.jsx)(c, {
          libraryItem: q,
          installedGame: Ot?.find((e) => y(e.appId) === y(q.appId)) ?? null,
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
        onOpenManage: Mt,
        dlcIndex: Q,
      }),
      (0, N.jsx)(l, {
        isOpen: Vt,
        onClose: () => {
          Ht(!1), Ut.clear();
        },
        onConfirm: Ut.confirm,
      }),
    ],
  });
}
export { P as CollectionDetailPage };
//# sourceMappingURL=CollectionDetailPage.js.map
