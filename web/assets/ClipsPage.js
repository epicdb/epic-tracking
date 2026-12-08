import { r as e } from "./rolldown-runtime.js";
import {
  D as t,
  F as n,
  L as r,
  N as i,
  P as a,
  b as o,
  j as s,
  k as c,
  v as l,
  z as u,
} from "./eds.js";
import { t as d } from "./PageHeader.js";
import { Jr as f, M as p, Q as m, ct as h, dt as g, ft as _, lt as v, ut as y } from "./main.js";
import { S as b, c as x, n as S, x as C } from "./global.js";
import { B as w, r as T } from "./EdsViewModeSelect.js";
import {
  $ as E,
  N as D,
  Pt as O,
  Q as ee,
  Z as k,
  bt as A,
  d as te,
  dt as ne,
  lt as j,
} from "./notificationStore.js";
import { a as M, i as N, n as re, r as P, t as F } from "./usePostpartyAuth.js";
import {
  a as ie,
  d as ae,
  f as oe,
  h as se,
  i as ce,
  l as le,
  m as ue,
  n as de,
  o as I,
  p as fe,
  u as pe,
} from "./clipsQueryKeys.js";
import { Dt as me, Et as he, Ot as ge } from "./useLaunchArgsPreview.js";
import {
  A as _e,
  Ct as ve,
  F as ye,
  Mt as be,
  P as xe,
  Pt as Se,
  Rt as Ce,
  Tt as we,
  d as Te,
  dt as Ee,
  jt as De,
  n as Oe,
  v as ke,
  y as Ae,
} from "./icons.js";
import { n as je, r as Me } from "./bindings.js";
import { n as Ne } from "./unwrapResult.js";
import { t as Pe } from "./clipsBanNotice.js";
import { n as Fe } from "./nativeDialog.js";
import { r as Ie } from "./uiStore.js";
var Le = class extends ne {
  constructor(e, t) {
    super(e, t);
  }
  bindMethods() {
    super.bindMethods(),
      (this.fetchNextPage = this.fetchNextPage.bind(this)),
      (this.fetchPreviousPage = this.fetchPreviousPage.bind(this));
  }
  setOptions(e) {
    super.setOptions({ ...e, behavior: ge() });
  }
  getOptimisticResult(e) {
    return (e.behavior = ge()), super.getOptimisticResult(e);
  }
  fetchNextPage(e) {
    return this.fetch({ ...e, meta: { fetchMore: { direction: `forward` } } });
  }
  fetchPreviousPage(e) {
    return this.fetch({ ...e, meta: { fetchMore: { direction: `backward` } } });
  }
  createResult(e, t) {
    let { state: n } = e,
      r = super.createResult(e, t),
      { isFetching: i, isRefetching: a, isError: o, isRefetchError: s } = r,
      c = n.fetchMeta?.fetchMore?.direction,
      l = o && c === `forward`,
      u = i && c === `forward`,
      d = o && c === `backward`,
      f = i && c === `backward`;
    return {
      ...r,
      fetchNextPage: this.fetchNextPage,
      fetchPreviousPage: this.fetchPreviousPage,
      hasNextPage: he(t, n.data),
      hasPreviousPage: me(t, n.data),
      isFetchNextPageError: l,
      isFetchingNextPage: u,
      isFetchPreviousPageError: d,
      isFetchingPreviousPage: f,
      isRefetchError: s && !l && !d,
      isRefetching: a && !u && !f,
    };
  }
};
function Re(e, t) {
  return E(e, Le, t);
}
var L = e(b(), 1),
  ze = `/assets/fortnite_logo.png`,
  Be = `/assets/rocket_league_logo.png`,
  Ve = { optionText: `AQTxiAPh`, oneColumn: `nmxLb-j5`, gameLogo: `fkHIEr-u`, count: `_0U8PWwyV` },
  He = `e6bcca5b37d0457ca881aec508205542`,
  Ue = `prod-fn`,
  We = [`fortnite`, `rocketLeague`],
  Ge = { favorites: !1, unseen: !1, reels: !1, games: [] },
  Ke = (e) => (e.games.length === We.length ? [] : e.games),
  qe = (e) => [e.favorites, e.unseen, e.reels].filter(Boolean).length + e.games.length,
  Je = (e) => [e.favorites, e.unseen, e.reels].filter(Boolean).length + Ke(e).length,
  Ye = (e) => Je(e) > 0;
function Xe(e, t) {
  let n = e.games.includes(t)
    ? e.games.filter((e) => e !== t)
    : We.filter((n) => n === t || e.games.includes(n));
  return { ...e, games: n };
}
var Ze = (e) => e.state === `ready` && !e.viewed && e.kind !== `composite`;
function Qe(e) {
  let t = Ke(e);
  return {
    favorite: e.favorites,
    unseen: e.unseen,
    productId: t.length === 1 && t[0] === `rocketLeague` ? He : null,
    reels: e.reels,
  };
}
function $e(e, t) {
  return e === `fortnite` ? t === `` || t === Ue : t === He;
}
function et(e, t) {
  let n = Ke(e);
  return (
    (!e.favorites || t.favorite) &&
    (!e.unseen || (!t.viewed && t.kind !== `composite`)) &&
    (!e.reels || t.kind === `composite`) &&
    (n.length === 0 || n.some((e) => $e(e, t.productId)))
  );
}
function tt(e) {
  return Ye(e)
    ? Je(e) > 1
      ? `combined`
      : e.unseen
        ? `unseen`
        : e.favorites
          ? `favorites`
          : e.reels
            ? `reels`
            : (Ke(e)[0] ?? `none`)
    : `none`;
}
var nt = (e) => (e > 9 ? `9+` : String(e)),
  R = C(),
  rt = { fortnite: `clips.gameFortnite`, rocketLeague: `clips.gameRocketLeague` },
  it = { fortnite: ze, rocketLeague: Be };
function at({ isOpen: e, onClose: t, filter: n, unseenCount: r, onChange: i }) {
  let { t: a } = w(`app`),
    [o, s] = (0, L.useState)(() => new Set()),
    c = (0, L.useRef)(null),
    l = (0, L.useRef)(null),
    u = y({ isOpen: e, closeRef: l, panelRef: c }),
    d = (e) => {
      u(e), t();
    };
  v({ isOpen: e, onClose: d, panelRef: c });
  let f = [
    {
      id: `show`,
      title: a(`clips.filterShow`),
      options: [
        {
          key: `favorites`,
          label: a(`clips.filterFavorites`),
          checked: n.favorites,
          onChange: () => i({ ...n, favorites: !n.favorites }),
          testId: S.clips.filterFavorites,
        },
        {
          key: `unseen`,
          label: (0, R.jsxs)(R.Fragment, {
            children: [
              a(`clips.filterUnseen`),
              (0, R.jsx)(`span`, {
                className: Ve.count,
                "data-testid": S.clips.filterUnseenCount,
                children: nt(r),
              }),
            ],
          }),
          checked: n.unseen,
          onChange: () => i({ ...n, unseen: !n.unseen }),
          testId: S.clips.filterUnseen,
        },
        {
          key: `reels`,
          label: a(`clips.filterReels`),
          checked: n.reels,
          onChange: () => i({ ...n, reels: !n.reels }),
          testId: S.clips.filterReels,
        },
      ],
    },
    {
      id: `game`,
      title: a(`clips.filterGame`),
      options: We.map((e) => ({
        key: e,
        game: e,
        label: (0, R.jsxs)(R.Fragment, {
          children: [
            (0, R.jsx)(`span`, {
              className: Ve.gameLogo,
              style: { "--game-logo": `url(${it[e]})` },
              "data-testid": S.clips.filterGameLogo,
              "aria-hidden": !0,
            }),
            a(rt[e]),
          ],
        }),
        checked: n.games.includes(e),
        onChange: () => i(Xe(n, e)),
        testId: S.clips.filterGame,
      })),
    },
  ];
  return (0, R.jsxs)(`aside`, {
    ref: c,
    className: `${p.panel} ${e ? p.panelOpen : ``}`,
    "aria-label": a(`clips.filterPanel`),
    "aria-hidden": !e,
    inert: !e,
    "data-testid": S.clips.filterPanel,
    children: [
      (0, R.jsxs)(`div`, {
        className: p.header,
        children: [
          (0, R.jsx)(`span`, { className: p.headerTitle, children: a(`clips.filters`) }),
          (0, R.jsxs)(`div`, {
            className: p.headerActions,
            children: [
              (0, R.jsx)(`button`, {
                type: `button`,
                className: p.clearButton,
                "data-testid": S.clips.filterClear,
                disabled: qe(n) === 0,
                onClick: () => i(Ge),
                children: a(`clips.filterClear`),
              }),
              (0, R.jsx)(`button`, {
                type: `button`,
                ref: l,
                className: p.closeButton,
                "data-testid": S.clips.filterClose,
                "aria-label": a(`clips.filterClose`),
                onClick: () => d(`close`),
                children: (0, R.jsx)(Oe, { width: 16, height: 16, "aria-hidden": `true` }),
              }),
            ],
          }),
        ],
      }),
      (0, R.jsx)(`div`, { className: p.divider }),
      f.map((e) => {
        let t = !o.has(e.id);
        return (0, R.jsxs)(
          `div`,
          {
            children: [
              (0, R.jsxs)(`button`, {
                type: `button`,
                className: p.sectionHeader,
                "aria-expanded": t,
                onClick: () =>
                  s((t) => {
                    let n = new Set(t);
                    return n.delete(e.id) || n.add(e.id), n;
                  }),
                children: [
                  (0, R.jsx)(`span`, { className: p.sectionLabel, children: e.title }),
                  (0, R.jsx)(De, {
                    width: 20,
                    height: 20,
                    className: `${p.sectionChevron} ${t ? `` : p.sectionChevronCollapsed}`,
                  }),
                ],
              }),
              (0, R.jsx)(`div`, {
                className: `${p.sectionContent} ${t ? p.sectionContentOpen : ``}`,
                children: (0, R.jsx)(`div`, {
                  className: p.sectionContentInner,
                  children: (0, R.jsx)(`div`, {
                    className: `${p.optionsGrid} ${t ? p.optionsGridVisible : ``} ${e.id === `game` ? Ve.oneColumn : ``}`,
                    children: e.options.map((e) =>
                      (0, R.jsxs)(
                        `label`,
                        {
                          className: p.checkboxLabel,
                          children: [
                            (0, R.jsx)(`input`, {
                              type: `checkbox`,
                              className: p.checkbox,
                              checked: e.checked,
                              onChange: e.onChange,
                              "data-testid": e.testId,
                              "data-game": e.game,
                            }),
                            (0, R.jsx)(`span`, {
                              className: `${p.checkboxText} ${Ve.optionText}`,
                              children: e.label,
                            }),
                          ],
                        },
                        e.key,
                      ),
                    ),
                  }),
                }),
              }),
              (0, R.jsx)(`div`, { className: p.divider }),
            ],
          },
          e.id,
        );
      }),
    ],
  });
}
var ot = [
    { kind: `xbox`, displayName: `MockXboxPlayer` },
    { kind: `playStation`, displayName: `MockPSNPlayer` },
    { kind: `nintendo`, displayName: null },
  ],
  st = (e) => [...ce, e];
function ct(e, t) {
  return ee({
    queryKey: st(e),
    enabled: t && e !== null,
    staleTime: 1 / 0,
    retry: !1,
    refetchOnWindowFocus: !1,
    meta: { errorReported: !0 },
    queryFn: async () => {
      let e = await F({ kind: `onboarding` });
      if (e.kind !== `onboarding`) throw Error(`postparty onboarding answered ${e.kind}`);
      if (e.info.platforms === null) throw Error(`the linked consoles could not be read`);
      return e.info;
    },
  });
}
function lt({ accountId: e, shown: t, complete: n, filter: r }) {
  let i = t === 0 && n && tt(r) === `none`,
    a = M((e) => e.consoles),
    o = ct(e, i && !a),
    s = a ? ot : (o.data?.platforms ?? null);
  return i ? s : null;
}
function ut(e, t) {
  let n = j();
  return () => (n.invalidateQueries({ queryKey: st(e) }), t());
}
function dt(e) {
  let [t, n] = (0, L.useState)(null),
    r = M((e) => e.ban),
    i = t !== null && (t.accountId !== e || r);
  i && n(null);
  let a = (0, L.useCallback)(
      (t) => {
        e !== null && n({ accountId: e, clip: t });
      },
      [e],
    ),
    o = (0, L.useCallback)(() => n(null), []);
  return { clip: i ? null : (t?.clip ?? null), open: a, close: o };
}
var ft = (e) => e.kind === `composite`,
  pt = (e) => (ft(e) ? e.id : e.originId);
function mt(e, t) {
  let n = pt(t),
    r = new Set(e);
  return r.delete(n) || r.add(n), r;
}
function ht(e, t) {
  return t.filter((t) => e.has(pt(t)));
}
function gt(e, t) {
  return e.map((e) =>
    ft(e)
      ? { originId: e.id, editIds: [], reelIds: [] }
      : { originId: e.originId, ...t(e.originId) },
  );
}
function _t(e, t) {
  let n = new Set(e.filter(ft).map((e) => e.id));
  return [...new Set(e.filter((e) => !ft(e)).flatMap((e) => t(e.originId).reelIds))].filter(
    (e) => !n.has(e),
  ).length;
}
function vt(e, t, n) {
  return n === null || e.length === 0
    ? null
    : {
        accountId: n,
        groups: gt(e, t),
        count: e.length,
        reelCount: _t(e, t),
        token: Symbol(`batch`),
      };
}
function yt(e, t) {
  return e.flatMap(({ clips: e }) =>
    e.flatMap((e) => (e.originId === t && e.id !== t ? [e.id] : [])),
  );
}
function bt(e, t) {
  let n = new Set([t, ...yt(e, t)]);
  return e.flatMap(({ clips: e }) =>
    e.flatMap((e) => (e.kind === `composite` && e.subEntryIds.some((e) => n.has(e)) ? [e.id] : [])),
  );
}
var xt = (e, t) => ({ editIds: yt(e, t), reelIds: bt(e, t) }),
  St = new WeakMap();
function Ct(e, t) {
  return St.get(e)?.get(t);
}
function wt(e, t, n) {
  let r = se(St, { queryClient: e, accountId: t, create: () => new Set() });
  for (let e of n) r.add(e);
}
var Tt = (e, t, n) => Ct(e, t)?.has(n) ?? !1,
  Et = (e, t) => (Ct(e, t)?.size ?? 0) > 0,
  z = (e) => [...de, e];
function Dt(e, t, n) {
  for (let r of e.getQueryCache().findAll({ queryKey: z(t) })) {
    let t = r.state.data;
    t &&
      e.setQueryData(
        r.queryKey,
        {
          ...t,
          pages: t.pages.map((e) =>
            e.kind === `loaded` ? { ...e, page: { ...e.page, clips: n(e.page.clips) } } : e,
          ),
        },
        { updatedAt: r.state.dataUpdatedAt },
      );
  }
}
function Ot(e, t, n) {
  Dt(e, t, (e) => e.map(n));
}
function kt(e, t, n) {
  At(e, t, [n]);
}
function At(e, t, n) {
  let r = new Set(n);
  Dt(e, t, (e) => e.filter((e) => !r.has(e.originId)));
}
function jt(e) {
  return (0, L.useCallback)((t) => xt(e, t), [e]);
}
function Mt(e, t) {
  let n = j();
  (0, L.useEffect)(() => {
    if (e === null || !Et(n, e)) return;
    let r = (t) => Tt(n, e, t),
      i = new Set();
    for (let { clips: e } of t) for (let t of e) (r(t.originId) || r(t.id)) && i.add(t.originId);
    for (let t of i) kt(n, e, t);
  }, [e, t, n]);
}
function Nt(e, t) {
  let n = j();
  (0, L.useEffect)(() => {
    if (e === null) return;
    let r = ae(n, e);
    if (r.size === 0) return;
    let i = (e) => {
      let t = r.get(e.originId);
      return t !== void 0 && t !== e.favorite;
    };
    t.some(({ clips: e }) => e.some(i)) &&
      Ot(n, e, (e) => {
        let t = r.get(e.originId);
        return t === void 0 ? e : { ...e, favorite: t };
      });
  }, [e, t, n]);
}
var B = class extends Error {
  kind;
  constructor(e) {
    super(`postparty answered ${e}`), (this.kind = e);
  }
};
function V({ category: e, message: t, toast: n }, r, i) {
  x(`warn`, e, t, { ...(i === void 0 ? {} : O(i)), context: { reason: r } }),
    te.getState().addToast(n, `error`);
}
function H(e) {
  return e instanceof B ? `answered ${e.kind}` : `ipc`;
}
async function Pt(e, t) {
  let n = await F({
    kind: `updateClip`,
    originId: e,
    favorite: t,
    viewed: null,
    removeExpiration: null,
  });
  if (n.kind !== `update`) throw new B(n.kind);
  return n.result;
}
function Ft() {
  let e = j(),
    { t } = w(`app`),
    n = {
      category: `Clips.FavoriteFailed`,
      message: `changing a clip's favorite failed`,
      toast: t(`clips.favoriteFailed`),
    };
  return k({
    mutationFn: ({ originId: e, favorite: t }) => Pt(e, t),
    onSuccess: (t, r) => {
      switch (t.kind) {
        case `signedOut`:
          return I(e);
        case `failed`:
          return V(n, t.reason);
        case `updated`:
          return It(e, r);
        default:
          return t;
      }
    },
    onError: (e) => V(n, H(e), e),
  });
}
function It(e, t) {
  let { accountId: n, originId: r, favorite: i } = t;
  N(r) || ue(e, t), Ot(e, n, (e) => (e.originId === r ? { ...e, favorite: i } : e));
}
async function Lt({ originId: e, editIds: t, reelIds: n }) {
  let r = await F({ kind: `deleteClip`, originId: e, editIds: t, reelIds: n });
  if (r.kind !== `delete`) throw new B(r.kind);
  return r.result;
}
function Rt(e, { accountId: t, originId: n, reelIds: r }, i) {
  let a = new Set(i),
    o = [n, ...r.filter((e) => !a.has(e))];
  wt(
    e,
    t,
    o.filter((e) => !N(e)),
  );
  for (let n of o) kt(e, t, n);
}
function zt() {
  let e = j(),
    { t } = w(`app`),
    n = {
      category: `Clips.DeleteFailed`,
      message: `deleting a clip failed`,
      toast: t(`clips.deleteFailed`),
    };
  return k({
    mutationFn: Lt,
    onSuccess: (t, r) => {
      switch (t.kind) {
        case `signedOut`:
          return I(e);
        case `failed`:
          return V(n, t.reason);
        case `deleted`:
          return Rt(e, r, t.failedReelIds);
        default:
          return t;
      }
    },
    onError: (e) => V(n, H(e), e),
  });
}
async function Bt({ groups: e }) {
  let t = await F({ kind: `deleteClips`, groups: e });
  if (t.kind !== `deleteMany`) throw new B(t.kind);
  return t.result;
}
function Vt(e, { accountId: t, groups: n }) {
  let r = [...new Set(n.flatMap(({ originId: e, reelIds: t }) => [e, ...t]))];
  wt(
    e,
    t,
    r.filter((e) => !N(e)),
  ),
    At(e, t, r);
}
function Ht() {
  let e = j(),
    { t } = w(`app`),
    n = {
      category: `Clips.BulkDeleteFailed`,
      message: `deleting clips together failed`,
      toast: t(`clips.deleteManyFailed`),
    };
  return k({
    mutationFn: Bt,
    onSuccess: (t, r) => {
      switch (t.kind) {
        case `signedOut`:
          return I(e);
        case `failed`:
          return V(n, t.reason);
        case `deleted`:
          return Vt(e, r);
        default:
          return t;
      }
    },
    onError: (e) => V(n, H(e), e),
  });
}
var Ut = new WeakMap(),
  Wt = (e, t) => se(Ut, { queryClient: e, accountId: t, create: () => new Set() }),
  Gt = (e) => !e.viewed || e.expiresAt !== null;
function Kt(e) {
  let t = j(),
    n = (0, L.useCallback)(
      (n) => {
        if (e === null || !Gt(n)) return;
        let r = n.originId;
        N(r) || Wt(t, e).add(r),
          N(r)
            ? M.getState().patchMockClip(r, { viewed: !0, expiresAt: null })
            : Ot(t, e, (e) => (e.originId === r ? { ...e, viewed: !0, expiresAt: null } : e));
        let i = (e, t) =>
          x(`warn`, `Clips.MarkViewedFailed`, `marking a clip viewed failed`, {
            ...(t === void 0 ? {} : O(t)),
            context: { reason: e },
          });
        F({ kind: `updateClip`, originId: r, favorite: null, viewed: !0, removeExpiration: !0 })
          .then((e) => {
            if (e.kind !== `update`) return i(`answered ${e.kind}`);
            e.result.kind === `signedOut` ? I(t) : e.result.kind === `failed` && i(e.result.reason);
          })
          .catch((e) => i(`ipc`, e));
      },
      [e, t],
    );
  return {
    markViewed: n,
    reconcile: (0, L.useCallback)(
      (r) => {
        if (e === null) return;
        let i = Wt(t, e);
        for (let e of r) i.has(e.originId) && Gt(e) && n(e);
      },
      [e, n, t],
    ),
  };
}
var qt = (e) => ({ accountId: e, selecting: !1, picked: new Set(), asked: null });
function Jt({ accountId: e, visible: t, familyOf: n, view: r }) {
  let [i, a] = Yt(e),
    o = Xt(i.asked, a),
    s = i.asked !== null,
    c = (0, L.useMemo)(() => ht(i.picked, t), [i.picked, t]),
    l = (0, L.useCallback)(() => a((e) => qt(e.accountId)), [a]),
    u = (0, L.useCallback)((e) => a((t) => ({ ...t, picked: mt(t.picked, e) })), [a]);
  Zt(i.selecting && !s, l);
  let { asked: d } = i;
  return {
    selecting: i.selecting,
    canStart: t.length > 0,
    count: c.length,
    held: s,
    grid: i.selecting ? { picked: i.picked, toggle: u } : null,
    start: () => {
      r.setFiltersOpen(!1), a((e) => ({ ...e, selecting: !0 }));
    },
    stop: l,
    ask: () => {
      let t = vt(c, n, e);
      t && a((e) => ({ ...e, asked: t }));
    },
    dialog: d && {
      count: d.count,
      reelCount: d.reelCount,
      deleting: o.running,
      cancel: () => a((e) => ({ ...e, asked: null })),
      confirm: () => o.confirm(d),
    },
  };
}
function Yt(e) {
  let [t, n] = (0, L.useState)(() => qt(e));
  if (t.accountId !== e) {
    let t = qt(e);
    return n(t), [t, n];
  }
  return [t, n];
}
function Xt(e, t) {
  let n = Ht(),
    [r, i] = (0, L.useState)(null),
    a = n.isPending && e !== null && r === e.token;
  return {
    running: a,
    confirm: (e) => {
      a ||
        (i(e.token),
        n.mutate(
          { accountId: e.accountId, groups: e.groups },
          {
            onSettled: (n) =>
              t((t) =>
                t.asked?.token === e.token
                  ? n?.kind === `deleted`
                    ? qt(t.accountId)
                    : { ...t, asked: null }
                  : t,
              ),
          },
        ));
    },
  };
}
function Zt(e, t) {
  (0, L.useEffect)(() => {
    if (!e) return;
    let n = (e) => {
      e.key !== `Escape` || e.defaultPrevented || _() || (e.preventDefault(), t());
    };
    return (
      document.addEventListener(`keydown`, n), () => document.removeEventListener(`keydown`, n)
    );
  }, [e, t]);
}
var Qt = (e, t) => (e.createdAt === t.createdAt ? e.id > t.id : e.createdAt > t.createdAt);
function $t(e) {
  let t = new Map(),
    n = new Map(),
    r = new Map();
  for (let i of e)
    for (let e of i.clips) {
      r.set(e.id, e), e.id === e.originId && t.set(e.id, { clip: e, expiresAt: i.mediaExpiresAt });
      let a = n.get(e.originId);
      (!a || Qt(e, a)) && n.set(e.originId, e);
    }
  let i = [],
    a = new Map();
  for (let [e, r] of n) {
    let n = t.get(e);
    if (!n) continue;
    let o = n.clip,
      s =
        r === o
          ? o
          : {
              ...r,
              createdAt: o.createdAt,
              eventType: o.eventType,
              state: o.state,
              uploadStatus: o.uploadStatus,
              thumbnailUrl: r.thumbnailUrl ?? o.thumbnailUrl,
              videoUrl: o.videoUrl,
              width: o.width,
              originDurationMs: o.originDurationMs,
              height: o.height,
              viewed: o.viewed,
              favorite: o.favorite,
              expiresAt: o.expiresAt,
              islandCode: r.islandCode ?? o.islandCode,
            };
    i.push(s), a.set(s.id, n.expiresAt);
  }
  i.sort((e, t) => (Qt(e, t) ? -1 : 1));
  let o = new Map();
  for (let e of i) {
    if (e.kind !== `composite`) continue;
    let t = e.subEntryIds.flatMap((e) => {
      let t = r.get(e),
        n = t?.thumbnailUrl ?? (t && r.get(t.originId)?.thumbnailUrl);
      return n ? [n] : [];
    });
    o.set(e.id, t);
  }
  return { tiles: i, videoExpiresAt: a, reelThumbnails: o };
}
var en = 6e4,
  tn = 60 * en,
  U = 24 * tn,
  nn = [`queued`, `processing`, `pendingModeration`, `blocked`, `unknown`],
  rn = (e) =>
    e.kind === `simple` &&
    e.id === e.originId &&
    e.state === `ready` &&
    e.videoUrl !== null &&
    e.thumbnailUrl !== null;
function an(e) {
  let t = null;
  for (let n of e) {
    let e = n.clips[0];
    e && rn(e) && (!t || e.createdAt > (t.clips[0]?.createdAt ?? 0)) && (t = n);
  }
  return t;
}
var on = (e) => e?.split(`?`)[0] ?? null;
function sn(e, t) {
  let n = e.clips[0];
  if (!n) return [];
  let r = (e, t) => ({
      ...n,
      id: `${P}${e}`,
      originId: `${P}${e}`,
      viewed: !1,
      favorite: !1,
      stickersIntact: !0,
      ...t,
    }),
    i = (e) => t - e * en,
    a = Math.min(5e3, n.originDurationMs ?? 5e3);
  return [
    r(`basic`, { createdAt: t }),
    r(`reel`, {
      kind: `composite`,
      subEntryIds: [n.id, `${P}unseen`, `${P}favorite`],
      state: `processing`,
      thumbnailUrl: null,
      videoUrl: null,
      durationMs: null,
      originDurationMs: null,
      eventType: null,
      expiresAt: null,
      createdAt: t - 1e4,
    }),
    ...nn.map((e, t) =>
      r(`status-${e}`, {
        state: `processing`,
        uploadStatus: e,
        thumbnailUrl: null,
        videoUrl: null,
        createdAt: i(t + 1),
      }),
    ),
    r(`broken`, {
      uploadStatus: `completed`,
      thumbnailUrl: on(n.thumbnailUrl),
      videoUrl: on(n.videoUrl),
      createdAt: i(8),
    }),
    r(`unseen`, { expiresAt: t + 30 * U, createdAt: i(9) }),
    r(`favorite`, { viewed: !0, favorite: !0, createdAt: i(10) }),
    r(`edited`, { viewed: !0, createdAt: i(11) }),
    r(`edited-edit`, {
      originId: `${P}edited`,
      viewed: !0,
      createdAt: i(10.5),
      trimStartMs: 0,
      trimEndMs: a,
      durationMs: a,
      originDurationMs: null,
      videoUrl: null,
    }),
    r(`elimination`, { eventType: `elimination`, viewed: !0, createdAt: i(12) }),
    r(`goal`, { eventType: `goalreplay`, viewed: !0, createdAt: i(13) }),
    r(`victory`, { eventType: `victory_royale`, viewed: !0, createdAt: i(14) }),
    r(`expiry-warning`, { createdAt: i(15), expiresAt: t + 4 * U }),
    r(`expiry-urgent`, { createdAt: i(16), expiresAt: t + U }),
    r(`expiry-today`, { createdAt: i(17), expiresAt: t + 2 * tn }),
  ].map((t) => ({ clips: [t], nextCursor: null, mediaExpiresAt: e.mediaExpiresAt }));
}
function cn(e, t) {
  return e.flatMap((e) => {
    let n = e.clips[0],
      r = n && t[n.id];
    if (!n || !r) return [e];
    if (r.deleted) return [];
    let { deleted: i, ...a } = r;
    return [{ ...e, clips: [{ ...n, ...a }] }];
  });
}
var ln = {
    basic: `basic`,
    reel: `reel`,
    "status-queued": `statusQueued`,
    "status-processing": `statusProcessing`,
    "status-pendingModeration": `statusPendingModeration`,
    "status-blocked": `statusBlocked`,
    "status-unknown": `statusUnknown`,
    broken: `broken`,
    unseen: `unseen`,
    favorite: `favorite`,
    edited: `edited`,
    elimination: `elimination`,
    goal: `goal`,
    victory: `victory`,
    "expiry-warning": `expiryWarning`,
    "expiry-urgent": `expiryUrgent`,
    "expiry-today": `expiryToday`,
  },
  un = { "expiry-warning": 10 * U, "expiry-urgent": 10 * U, "expiry-today": 8712e5 };
function dn(e) {
  let t = e.id.startsWith(`mock-`) ? un[e.id.slice(P.length)] : void 0;
  return t === void 0 || e.expiresAt === null ? e : { ...e, createdAt: e.expiresAt - t };
}
function fn(e) {
  if (!e.originId.startsWith(`mock-`)) return null;
  let t = e.originId.slice(P.length);
  return t in ln ? ln[t] : null;
}
var pn = (e, t) => [...z(e), t],
  mn = { favorite: !1, unseen: !1, productId: null, reels: !1 },
  hn = { ...mn, unseen: !0 };
function gn(e, t) {
  let n = e.getQueryState(t)?.dataUpdatedAt;
  e.setQueryData(
    t,
    (e) => e && { pages: e.pages.slice(0, 1), pageParams: e.pageParams.slice(0, 1) },
    { updatedAt: n },
  );
}
var _n = class extends Error {
  reason;
  constructor(e) {
    super(`postparty listClips failed: ${e}`), (this.reason = e);
  }
};
async function vn(e, t) {
  let n = await F({ kind: `listClips`, cursor: e, filter: t });
  if (n.kind !== `clips`)
    throw (
      (x(`error`, `Clips.UnexpectedReply`, `postparty listClips answered ${n.kind}`),
      Error(`postparty listClips answered ${n.kind}`))
    );
  if (n.result.kind === `failed`) throw new _n(n.result.reason);
  return n.result;
}
async function yn({ client: e, accountId: t, cursor: n, filter: r }) {
  let i = oe(),
    a = await vn(n, r);
  if (t !== null && a.kind === `loaded`) {
    let n = new Set(a.page.clips.map((e) => e.originId));
    fe(e, { accountId: t, mark: i, originIds: n });
  }
  return a;
}
function bn(e, t) {
  return {
    queryKey: pn(e ?? ``, t),
    queryFn: ({ pageParam: n, client: r }) => yn({ client: r, accountId: e, cursor: n, filter: t }),
    initialPageParam: null,
    getNextPageParam: (e) => (e.kind === `loaded` ? (e.page.nextCursor ?? void 0) : void 0),
    enabled: e !== null,
    staleTime: 1 / 0,
    refetchOnWindowFocus: !1,
    retry: !1,
    meta: { errorReported: !0 },
  };
}
async function xn({ queryClient: e, shown: t, refetch: n, setRefreshFailed: r }) {
  let { accountId: i, key: a, sideKey: o } = t.current,
    s = A(a),
    c = A(o),
    l = e.getQueryData(a),
    u = e.getQueryState(a)?.dataUpdatedAt;
  r(null), gn(e, a);
  let [d] = await Promise.all([
    n(),
    c === s
      ? null
      : (async () => {
          gn(e, o), await e.refetchQueries({ queryKey: o, exact: !0 });
          let t = e.getQueryState(o)?.error;
          t &&
            x(`debug`, `Query.FetchFailed`, `the Unseen list's refresh failed`, {
              ...O(t),
              context: { list: `unseen`, reason: t instanceof _n ? t.reason : `other` },
            });
        })(),
  ]);
  if (d.isError) {
    r({ key: s, error: d.error }), l && e.setQueryData(a, l, { updatedAt: u });
    return;
  }
  let f = new Set([s, c, A(t.current.key), A(t.current.sideKey)]);
  e.removeQueries({ queryKey: z(i ?? ``), predicate: (e) => !f.has(e.queryHash) });
}
function Sn(e) {
  let t = j(),
    n = (0, L.useRef)({ datas: [], entries: { pages: [], refreshAt: null } }),
    r = (0, L.useRef)(new Map()),
    i = (0, L.useCallback)(
      (n) => {
        let r = A(z(e ?? ``)).slice(0, -1);
        return t.getQueryCache().subscribe((e) => {
          e.query.queryHash.startsWith(r) && n();
        });
      },
      [t, e],
    ),
    a = (0, L.useCallback)(() => {
      let i = t
          .getQueryCache()
          .findAll({ queryKey: z(e ?? ``) })
          .filter((e) => e.state.data !== void 0)
          .sort((e, t) => e.state.dataUpdatedAt - t.state.dataUpdatedAt),
        a = i.map((e) => e.state.data),
        o = n.current;
      if (a.length === o.datas.length && a.every((e, t) => e === o.datas[t])) return o.entries;
      let s = r.current,
        c = new Set(i.map((e) => e.queryHash));
      for (let e of s.keys()) c.has(e) || s.delete(e);
      let l = new Map(),
        u = null;
      for (let e of i) {
        let t = e.state.data;
        e.state.fetchStatus === `idle` &&
          t.pages.length === 1 &&
          s.set(e.queryHash, e.state.dataUpdatedAt);
        let n = null;
        for (let e of t.pages) {
          if (e.kind !== `loaded`) continue;
          let t = e.page.mediaExpiresAt;
          t !== null && (n === null || t < n) && (n = t);
          for (let t of e.page.clips)
            l.set(t.id, { clips: [t], nextCursor: null, mediaExpiresAt: e.page.mediaExpiresAt });
        }
        n === null || (s.get(e.queryHash) ?? 0) >= n || ((u === null || n < u) && (u = n));
      }
      return (
        (n.current = { datas: a, entries: { pages: [...l.values()], refreshAt: u } }),
        n.current.entries
      );
    }, [t, e]);
  return (0, L.useSyncExternalStore)(i, a);
}
function Cn(e) {
  let t = M((e) => e.clips),
    n = M((e) => e.clipsOnAt),
    r = M((e) => e.mockClipState),
    i = (0, L.useMemo)(() => (t ? an(e) : null), [t, e]),
    a = (0, L.useMemo)(() => (i ? sn(i, n) : []), [i, n]);
  return (0, L.useMemo)(() => (a.length > 0 ? [...cn(a, r), ...e] : e), [a, r, e]);
}
function wn({ refresh: e, failed: t, refreshAt: n, keyHash: r, viewerOpen: i, isFetching: a }) {
  let o = (0, L.useRef)(a);
  o.current = a;
  let s = (0, L.useRef)(e);
  s.current = e;
  let c = (0, L.useRef)(t);
  c.current = t;
  let l = (0, L.useRef)(n);
  l.current = n;
  let u = (0, L.useRef)(r);
  u.current = r;
  let d = (0, L.useRef)(i);
  d.current = i;
  let f = (0, L.useRef)(null);
  (0, L.useEffect)(() => {
    if (n === null || i) return;
    let e = () => {
      Date.now() < n ||
        (o.current ? (f.current = { refreshAt: n, keyHash: u.current }) : s.current());
    };
    return (
      c.current || e(),
      window.addEventListener(`focus`, e),
      () => {
        window.removeEventListener(`focus`, e), (f.current = null);
      }
    );
  }, [n, i]),
    (0, L.useEffect)(() => {
      if (a) return;
      let e = f.current;
      (f.current = null),
        e === null ||
          e.refreshAt !== l.current ||
          e.keyHash !== u.current ||
          Date.now() < e.refreshAt ||
          d.current ||
          c.current ||
          s.current();
    }, [a]);
}
function Tn(e, t = mn, n = !1) {
  let r = j(),
    i = pn(e ?? ``, t),
    a = Re(bn(e, t)),
    o = Re(bn(e, hn)),
    s = [a.data, o.data].some((e) => e?.pages.some((e) => e.kind === `signedOut`) ?? !1);
  (0, L.useEffect)(() => {
    s && I(r);
  }, [s, r]);
  let { pages: c, refreshAt: l } = Sn(e);
  Mt(e, c), Nt(e, c);
  let u = Cn(c),
    d = le((e) => e.byId),
    f = (0, L.useMemo)(() => $t(pe(u, d)), [u, d]),
    p = (0, L.useMemo)(() => f.tiles.filter(Ze).length, [f]),
    { refetch: m, isFetching: h } = a,
    g = A(i),
    _ = pn(e ?? ``, hn),
    v = (0, L.useRef)({ accountId: e, key: i, sideKey: _ });
  v.current = { accountId: e, key: i, sideKey: _ };
  let [y, b] = (0, L.useState)(null),
    x = (0, L.useRef)(!1),
    S = (0, L.useCallback)(async () => {
      if (!x.current) {
        x.current = !0;
        try {
          await xn({ queryClient: r, shown: v, refetch: m, setRefreshFailed: b });
        } finally {
          x.current = !1;
        }
      }
    }, [r, m]),
    C = y?.key === g ? y.error : null;
  wn({ refresh: S, failed: C, refreshAt: l, keyHash: g, viewerOpen: n, isFetching: h });
  let { hasNextPage: w } = a,
    T = (0, L.useMemo)(() => {
      if (!w || !a.data) return f.tiles;
      let e = 1 / 0;
      for (let t of a.data.pages)
        if (t.kind === `loaded`) for (let n of t.page.clips) n.createdAt < e && (e = n.createdAt);
      return f.tiles.filter((t) => t.createdAt >= e);
    }, [w, a.data, f]);
  return {
    query: a,
    signedOut: s,
    tiles: f.tiles,
    videoExpiresAt: f.videoExpiresAt,
    listed: T,
    reelThumbnails: f.reelThumbnails,
    unseenCount: p,
    refresh: S,
    refreshFailed: C,
    familyOf: jt(u),
  };
}
function En() {
  let e = j();
  return (0, L.useCallback)(
    async (t) => {
      let n = await F({ kind: `getClip`, originId: t.originId });
      if (n.kind !== `clip`) throw Error(`postparty getClip answered ${n.kind}`);
      return (
        n.result.kind === `signedOut` && I(e), n.result.kind === `loaded` ? n.result.video : null
      );
    },
    [e],
  );
}
function Dn(e) {
  let [t, n] = (0, L.useState)(() => ({ accountId: e, filter: Ge, open: !1 })),
    r = t;
  r.accountId !== e && ((r = { accountId: e, filter: Ge, open: !1 }), n(r));
  let { filter: i, open: a } = r;
  return {
    filter: i,
    setFilter: (e) => n((t) => ({ ...t, filter: e })),
    filtersOpen: a,
    setFiltersOpen: (e) => n((t) => ({ ...t, open: e })),
    query: (0, L.useMemo)(() => Qe(i), [i]),
    activeFilters: qe(i),
  };
}
function On({ accountId: e, openId: t, setOpenId: n, tiles: r, listed: i, filter: a, clips: o }) {
  let s = (0, L.useCallback)((e) => n(e.id), [n]),
    c = t === null ? null : (r.find((e) => e.id === t) ?? null);
  t !== null && c === null && n(null);
  let l = kn(e, c, r),
    u = (0, L.useMemo)(
      () =>
        i.filter(
          (e) => e.state === `ready` && e.kind !== `composite` && (et(a, e) || l.has(e.originId)),
        ),
      [i, a, l],
    ),
    d = t === null ? -1 : u.findIndex((e) => e.id === t),
    f = d > 0 ? u[d - 1] : null,
    {
      onNext: p,
      advancing: m,
      cancelAdvance: h,
    } = An({
      openId: t,
      setOpenId: n,
      at: d,
      next: d >= 0 && d < u.length - 1 ? u[d + 1] : null,
      clips: o,
    });
  return {
    open: c,
    openClip: s,
    close: () => n(null),
    onPrevious: f ? () => n(f.id) : void 0,
    onNext: p,
    advancing: m,
    cancelAdvance: h,
  };
}
function kn(e, t, n) {
  let [r, i] = (0, L.useState)(() => new Set()),
    { markViewed: a, reconcile: o } = Kt(e),
    s = (0, L.useRef)(t);
  s.current = t;
  let c = t?.originId;
  return (
    (0, L.useEffect)(() => {
      c !== void 0 && s.current && a(s.current),
        i((e) =>
          c === void 0 ? (e.size === 0 ? e : new Set()) : e.has(c) ? e : new Set(e).add(c),
        );
    }, [c, a]),
    (0, L.useEffect)(() => o(n), [n, o]),
    r
  );
}
function An({ openId: e, setOpenId: t, at: n, next: r, clips: i }) {
  let { fetchNextPage: a } = i,
    [o, s] = (0, L.useState)(null),
    c = o !== null && o === e,
    l = (0, L.useRef)(!1);
  (0, L.useEffect)(() => {
    o !== null &&
      (o === e
        ? r
          ? (s(null), t(r.id))
          : i.hasNextPage
            ? i.isFetching ||
              (l.current && i.isFetchNextPageError ? s(null) : ((l.current = !0), a()))
            : s(null)
        : s(null));
  }, [o, r, e, t, i.hasNextPage, i.isFetching, i.isFetchNextPageError, a]);
  let u = () => {
      (l.current = !1), s(e);
    },
    d;
  return (
    r ? (d = () => t(r.id)) : n >= 0 && i.hasNextPage && (d = u),
    { onNext: d, advancing: c, cancelAdvance: () => s(null) }
  );
}
var jn = 96,
  Mn = 0.5;
function Nn(e, t, n) {
  let [r, i] = (0, L.useState)(0),
    a = (0, L.useRef)(t);
  return (
    (a.current = t),
    (0, L.useEffect)(() => {
      if ((i(0), !e || !n)) return;
      let t = 0,
        r = !1,
        o = -1 / 0,
        s,
        c = () => {
          (s = void 0), t >= 64 && a.current(), (t = 0), (r = !1), i(0);
        },
        l = (n) => {
          let a = performance.now(),
            l = a - o < 180;
          if (((o = a), e.scrollTop > 0)) r = !1;
          else {
            if (!r) {
              if (l || n.deltaY >= 0) return;
              r = !0;
            }
            (t === 0 && n.deltaY >= 0) ||
              (n.preventDefault(),
              (t = Math.min(jn, Math.max(0, t - n.deltaY * Mn))),
              i(t),
              clearTimeout(s),
              (s = setTimeout(c, 180)));
          }
        };
      return (
        e.addEventListener(`wheel`, l, { passive: !1 }),
        () => {
          e.removeEventListener(`wheel`, l), clearTimeout(s);
        }
      );
    }, [e, n]),
    r
  );
}
var W = {
  clipsShell: `PFgHqvNA`,
  clipsPage: `sdT-dMod`,
  signIn: `HIMqTz-f`,
  actions: `VJ4e5Zbw`,
  selectBar: `Jua-C6J-`,
  pill: `R6AiQhq6`,
  pillActive: `xuM-zPJm`,
  pillLabel: `EB-3XrWB`,
  pillCounter: `hDJO-vP7`,
  morePill: `KFlV3anD R6AiQhq6`,
  pull: `SVJZsLoN`,
  pullIndicator: `w0jPaUJg`,
  loadingMore: `UWXLoAMb`,
  sentinel: `gfDyq8P9`,
  empty: `iiQMJ9C9`,
  emptyHint: `_74YDEN9D`,
  refreshNotice: `jIRwyM3N`,
  loadMoreNotice: `pvPnjM6W`,
  pageError: `ZjfCXPvg`,
};
function Pn({ selection: e, cancelRef: t }) {
  let { t: n } = w(`app`),
    { count: a, held: o } = e;
  return (0, R.jsxs)(`div`, {
    className: W.selectBar,
    "data-testid": S.clips.selectBar,
    children: [
      (0, R.jsx)(r, {
        as: `span`,
        "data-testid": S.clips.selectedCount,
        children: n(`clips.selectedCount`, { count: a }),
      }),
      (0, R.jsx)(i, {
        type: `button`,
        variant: `danger`,
        size: `md`,
        "data-testid": S.clips.deleteSelected,
        disabled: a === 0 || o,
        onClick: e.ask,
        children: n(`clips.deleteSelected`),
      }),
      (0, R.jsx)(i, {
        type: `button`,
        variant: `secondary`,
        size: `md`,
        ref: t,
        "data-testid": S.clips.selectCancel,
        disabled: o,
        onClick: e.stop,
        children: n(`clips.selectCancel`),
      }),
    ],
  });
}
function Fn({
  view: { filtersOpen: e, setFiltersOpen: t, activeFilters: n },
  selection: r,
  fetching: o,
  onRefresh: s,
  hidden: c,
}) {
  let { t: l } = w(`app`),
    u = Ln(r.selecting);
  return (
    Rn(c, u.selectRef),
    c
      ? null
      : r.selecting
        ? (0, R.jsx)(`div`, {
            className: W.actions,
            "data-testid": S.clips.signedIn,
            children: (0, R.jsx)(Pn, { selection: r, cancelRef: u.cancelRef }),
          })
        : (0, R.jsxs)(`div`, {
            className: W.actions,
            "data-testid": S.clips.signedIn,
            children: [
              (0, R.jsx)(i, {
                type: `button`,
                variant: `secondary`,
                size: `md`,
                ref: u.selectRef,
                "data-testid": S.clips.select,
                disabled: !r.canStart,
                onClick: r.start,
                children: l(`clips.select`),
              }),
              (0, R.jsxs)(`button`, {
                type: `button`,
                ...h,
                className: `${W.pill} ${e ? W.pillActive : ``}`,
                "aria-expanded": e,
                "data-testid": S.clips.filterToggle,
                onClick: () => t(!e),
                children: [
                  (0, R.jsx)(Ee, { width: 20, height: 20 }),
                  (0, R.jsx)(`span`, { className: W.pillLabel, children: l(`clips.filters`) }),
                  n > 0 &&
                    (0, R.jsx)(a, {
                      count: n,
                      variant: `accent`,
                      size: `sm`,
                      className: W.pillCounter,
                      "data-testid": S.clips.filterCount,
                    }),
                ],
              }),
              (0, R.jsx)(In, { fetching: o, onRefresh: s }),
            ],
          })
  );
}
function In({ fetching: e, onRefresh: t }) {
  let { t: n } = w(`app`);
  return (0, R.jsx)(T, {
    align: `end`,
    "aria-label": n(`clips.more`),
    items: [{ label: n(`clips.refresh`), value: `refresh`, disabled: e, testId: S.clips.refresh }],
    onSelect: (e) => {
      e === `refresh` && t();
    },
    trigger: (0, R.jsx)(`span`, {
      className: W.morePill,
      "data-testid": S.clips.more,
      children: (0, R.jsx)(ve, { width: 20, height: 20 }),
    }),
  });
}
function Ln(e) {
  let t = (0, L.useRef)(null),
    n = (0, L.useRef)(null),
    r = (0, L.useRef)(e);
  return (
    (0, L.useEffect)(() => {
      if (r.current === e) return;
      r.current = e;
      let i = e ? n : t;
      g() && i.current?.focus();
    }, [e]),
    { selectRef: t, cancelRef: n }
  );
}
function Rn(e, t) {
  let n = (0, L.useRef)(e);
  (0, L.useEffect)(() => {
    n.current !== e && ((n.current = e), !e && g() && t.current?.focus());
  }, [e, t]);
}
var zn = () => {},
  Bn = {
    one: { title: `clips.deleteTitle`, body: `clips.deleteBody` },
    oneWithReels: { title: `clips.deleteWithReelsTitle`, body: `clips.deleteWithReelsBody` },
    many: { title: `clips.deleteManyTitle`, body: `clips.deleteManyBody` },
    manyWithReels: {
      title: `clips.deleteManyWithReelsTitle`,
      body: `clips.deleteManyWithReelsBody`,
    },
  };
function Vn(e, t) {
  return e > 1 ? (t ? Bn.manyWithReels : Bn.many) : t ? Bn.oneWithReels : Bn.one;
}
function Hn({ count: e = 1, reelCount: t, deleting: n, onCancel: a, onConfirm: c }) {
  let { t: l } = w(`app`),
    u = (0, L.useId)(),
    d = t > 0,
    f = Vn(e, d);
  return (0, R.jsxs)(o, {
    isOpen: !0,
    onClose: n ? zn : a,
    title: l(f.title, { count: e }),
    showCloseButton: !1,
    "aria-describedby": u,
    "data-testid": S.clips.deleteConfirm,
    "data-reels": t,
    "data-count": e,
    variant: `v2`,
    titleGap: `sm`,
    size: `w472`,
    footer: (0, R.jsxs)(s, {
      children: [
        (0, R.jsx)(i, {
          type: `button`,
          variant: `secondary`,
          disabled: n,
          onClick: a,
          "data-testid": S.clips.deleteCancel,
          children: l(`clips.deleteCancel`),
        }),
        (0, R.jsx)(i, {
          type: `button`,
          variant: `danger`,
          loading: n,
          disabled: n,
          onClick: c,
          "data-testid": S.clips.deleteAccept,
          children: l(`clips.deleteAccept`),
        }),
      ],
    }),
    children: [
      (0, R.jsx)(r, {
        as: `p`,
        variant: `body-md`,
        color: `secondary`,
        id: u,
        children: l(f.body),
      }),
      d &&
        (0, R.jsx)(r, {
          as: `p`,
          variant: `body-md`,
          color: `secondary`,
          children: l(`clips.deleteWithReelsCount`, { count: t }),
        }),
    ],
  });
}
var G = {
  editor: `JSHAdhvt`,
  main: `lpxaCsl0`,
  dragArea: `by-BAPO4`,
  stage: `S7KE142x`,
  video: `QfMvga4i`,
  layer: `hcHfaGjk`,
  stickerClip: `rFpJ-rrv`,
  editorSticker: `BNH4I0DU`,
  selection: `CjX5Wi9h`,
  resizeHandle: `WoReS-lQ`,
  rotateHandle: `_0NNWShVM`,
  trim: `E5uvHxfC`,
  trimTrack: `elOPb0C5`,
  trimRange: `EcIrOjds`,
  trimHandle: `L1HWy8y6`,
  footer: `wlkRUXzk`,
  time: `m5zrk2Uu`,
  spacer: `_4mO31Bbu`,
  panel: `o3j5-WAm`,
  customRow: `GADS6QBQ`,
  stickerGrid: `YwJFAJw3`,
  stickerOption: `M0a3LVm0`,
  stickerNote: `pqouj7o7`,
};
function Un({ onKeep: e, onDiscard: t }) {
  let { t: n } = w(`app`);
  return (0, R.jsx)(o, {
    isOpen: !0,
    onClose: e,
    title: n(`clips.editorDiscardTitle`),
    showCloseButton: !1,
    variant: `v2`,
    titleGap: `sm`,
    size: `w472`,
    "data-testid": S.clips.editorDiscardConfirm,
    footer: (0, R.jsxs)(s, {
      children: [
        (0, R.jsx)(i, {
          type: `button`,
          variant: `secondary`,
          "data-testid": S.clips.editorKeep,
          onClick: e,
          children: n(`clips.editorKeep`),
        }),
        (0, R.jsx)(i, {
          type: `button`,
          variant: `danger`,
          "data-testid": S.clips.editorDiscard,
          onClick: t,
          children: n(`clips.editorDiscard`),
        }),
      ],
    }),
    children: (0, R.jsx)(r, {
      as: `p`,
      variant: `body-md`,
      color: `secondary`,
      children: n(`clips.editorDiscardBody`),
    }),
  });
}
var Wn = (e) => Math.min(e.w, e.h);
function Gn(e) {
  return e.width && e.height ? { w: e.width, h: e.height } : null;
}
function Kn(e, t) {
  let n = Math.min(t.w / e.w, t.h / e.h),
    r = e.w * n,
    i = e.h * n;
  return { x: (t.w - r) / 2, y: (t.h - i) / 2, w: r, h: i };
}
function qn(e, t) {
  let n = Math.max(t.w / e.w, t.h / e.h),
    r = e.w * n,
    i = e.h * n;
  return { x: (t.w - r) / 2, y: (t.h - i) / 2, w: r, h: i };
}
function Jn(e, t, n) {
  let r = n.w / t.w;
  return {
    centerX: n.x + e.x * r,
    centerY: n.y + e.y * r,
    width: e.width * r,
    height: e.height * r,
    rotationDegrees: e.rotationDegrees,
  };
}
function Yn(e, t) {
  let n = (0.1 * Math.max(t.w, t.h)) / Wn(e);
  return { w: e.w * n, h: e.h * n };
}
function Xn(e, t) {
  let n = Wn(e),
    r = Math.min(Math.max(t, 0.5 * n), 3 * n) / n;
  return { w: e.w * r, h: e.h * r };
}
function Zn(e) {
  let t = ((e % 360) + 360) % 360;
  return t >= 360 ? 0 : t;
}
var Qn = 3e3,
  $n = (e, t, n) => Math.min(Math.max(e, t), Math.max(t, n));
function er(e, t, n) {
  let r = $n(t, 0, n),
    i = $n(e, 0, r - Qn);
  return { startMs: i, endMs: Math.max(r, Math.min(i + Qn, n)) };
}
function tr(e) {
  let t = Math.max(e.originDurationMs ?? e.durationMs ?? 0, e.trimEndMs ?? 0),
    n = er(e.trimStartMs ?? 0, e.trimEndMs ?? t, t);
  return {
    ...n,
    opened: { ...n, stickers: e.annotations },
    durationMs: t,
    stickers: e.annotations,
    selectedId: null,
    sourceSize: Gn(e),
    dirty: !1,
  };
}
function nr({ trim: e, stickers: t, opened: n }) {
  return e.startMs !== n.startMs || e.endMs !== n.endMs || t !== n.stickers;
}
function rr(e, t) {
  return t.startMs === e.startMs && t.endMs === e.endMs
    ? e
    : { ...e, ...t, dirty: nr({ trim: t, stickers: e.stickers, opened: e.opened }) };
}
function ir(e, t) {
  let n = t.some((t) => t.id === e.selectedId) ? e.selectedId : null;
  return {
    ...e,
    stickers: t,
    selectedId: n,
    dirty: nr({ trim: e, stickers: t, opened: e.opened }),
  };
}
var ar = (e, t) => Object.keys(e).every((n) => e[n] === t[n]);
function or(e, t, n) {
  let r = e.stickers.findIndex((e) => e.id === t),
    i = e.stickers[r];
  if (!i) return e;
  let a = n(i);
  return ar(i, a)
    ? e
    : ir(
        e,
        e.stickers.map((e, t) => (t === r ? a : e)),
      );
}
function sr(e, t) {
  return e.stickers.some((e) => e.id === t)
    ? ir(
        e,
        e.stickers.filter((e) => e.id !== t),
      )
    : e;
}
function cr(e, t) {
  let n = e.stickers.find((e) => e.id === t);
  return !n || e.stickers[e.stickers.length - 1] === n
    ? e
    : ir(e, [...e.stickers.filter((e) => e.id !== t), n]);
}
var lr = (e, t) => !(t.x >= 0 && t.y >= 0 && t.x <= e.w && t.y <= e.h);
function ur(e, t, n) {
  let r = t.at ?? { x: 0.5 * n.w, y: 0.3 * n.h };
  if (e.stickers.length >= 64 || lr(n, r)) return e;
  let i = Yn(t.image, n),
    a = {
      id: crypto.randomUUID(),
      resourceId: t.resourceId,
      x: r.x,
      y: r.y,
      width: i.w,
      height: i.h,
      zOrder: e.stickers.length,
      rotationDegrees: 0,
      startMs: 0,
      endMs: e.durationMs,
    };
  return { ...ir(e, [...e.stickers, a]), selectedId: a.id };
}
var dr = (e, t, n) => {
  if (!(Math.min(e.width, e.height) > 0)) return e;
  let r = Xn(Yn({ w: e.width, h: e.height }, n), t);
  return { ...e, width: r.w, height: r.h };
};
function fr(e, t, n) {
  switch (t.kind) {
    case `add`:
      return ur(e, t, n);
    case `move`:
      return or(e, t.id, (e) => ({ ...e, x: t.x, y: t.y }));
    case `dropAt`:
      return lr(n, t) ? sr(e, t.id) : or(e, t.id, (e) => ({ ...e, x: t.x, y: t.y }));
    case `resize`:
      return or(e, t.id, (e) => dr(e, t.shortSide, n));
    case `rotate`:
      return or(e, t.id, (e) => ({ ...e, rotationDegrees: Zn(t.degrees) }));
    case `bringToFront`:
      return cr(e, t.id);
    case `remove`:
      return sr(e, t.id);
    default:
      return t;
  }
}
function pr(e) {
  return {
    startMax: Math.max(0, Math.min(e.durationMs, e.endMs) - Qn),
    endMin: Math.min(e.startMs + Qn, e.durationMs),
  };
}
function mr(e, t) {
  switch (t.kind) {
    case `trimStart`:
      return rr(e, { startMs: $n(t.ms, 0, pr(e).startMax), endMs: e.endMs });
    case `trimEnd`:
      return rr(e, { startMs: e.startMs, endMs: $n(t.ms, pr(e).endMin, e.durationMs) });
    case `select`:
      return e.selectedId === t.id ? e : { ...e, selectedId: t.id };
    default:
      return e.sourceSize ? fr(e, t, e.sourceSize) : e;
  }
}
var hr = 100;
function gr(e) {
  let t = Math.round(e / 100);
  return `${Math.floor(t / 600)}:${((t % 600) / 10).toFixed(1).padStart(4, `0`)}`;
}
function _r({ startMs: e, endMs: t, durationMs: n, onStart: r, onEnd: i, startRef: a }) {
  let { t: o } = w(`app`),
    s = (0, L.useRef)(null),
    c = (e) => (n > 0 ? (e / n) * 100 : 0),
    l = { track: s, durationMs: n, pct: c },
    { startMax: u, endMin: d } = pr({ startMs: e, endMs: t, durationMs: n });
  return (0, R.jsx)(`div`, {
    className: G.trim,
    children: (0, R.jsxs)(`div`, {
      ref: s,
      className: G.trimTrack,
      children: [
        (0, R.jsx)(`div`, {
          className: G.trimRange,
          style: { insetInlineStart: `${c(e)}%`, width: `${c(t) - c(e)}%` },
        }),
        (0, R.jsx)(br, {
          ...l,
          ref: a,
          testId: S.clips.trimStart,
          label: o(`clips.trimStartLabel`),
          range: { min: 0, max: u },
          value: e,
          onChange: r,
        }),
        (0, R.jsx)(br, {
          ...l,
          testId: S.clips.trimEnd,
          label: o(`clips.trimEndLabel`),
          range: { min: d, max: n },
          value: t,
          onChange: i,
        }),
      ],
    }),
  });
}
var vr = [`pointerup`, `pointercancel`, `lostpointercapture`];
function yr(e, t) {
  let n = (e) => t(e.clientX),
    r = () => {
      e.removeEventListener(`pointermove`, n);
      for (let t of vr) e.removeEventListener(t, r);
    };
  e.addEventListener(`pointermove`, n);
  for (let t of vr) e.addEventListener(t, r);
}
function br(e) {
  let {
    track: t,
    durationMs: n,
    pct: r,
    testId: i,
    label: a,
    range: o,
    value: s,
    onChange: c,
    ref: l,
  } = e;
  return (0, R.jsx)(`div`, {
    ref: l,
    role: `slider`,
    tabIndex: 0,
    "aria-label": a,
    "aria-valuemin": Math.round(o.min),
    "aria-valuemax": Math.round(o.max),
    "aria-valuenow": Math.round(s),
    "aria-valuetext": gr(s),
    className: G.trimHandle,
    style: { insetInlineStart: `${r(s)}%` },
    "data-testid": i,
    onPointerDown: (e) => {
      let r = t.current?.getBoundingClientRect();
      r &&
        r.width !== 0 &&
        (e.currentTarget.setPointerCapture?.(e.pointerId),
        yr(e.currentTarget, (e) => c(((e - r.left) / r.width) * n)));
    },
    onKeyDown: (e) => {
      let t = (e.shiftKey ? 10 : 1) * hr;
      if (e.key === `ArrowLeft` || e.key === `ArrowDown`) c(s - t);
      else if (e.key === `ArrowRight` || e.key === `ArrowUp`) c(s + t);
      else return;
      e.preventDefault();
    },
  });
}
function xr(e) {
  let { startMs: t, endMs: n, sticker: a, canSave: o, saving: s, onCancel: c, onSave: l } = e,
    { t: u, i18n: d } = w(`app`),
    f = (0, L.useMemo)(
      () =>
        new Intl.NumberFormat(d.language, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
      [d.language],
    );
  return (0, R.jsxs)(`div`, {
    className: G.footer,
    children: [
      (0, R.jsx)(r, {
        as: `span`,
        className: G.time,
        children: u(`clips.trimRange`, {
          start: gr(t),
          end: gr(n),
          length: f.format((n - t) / 1e3),
        }),
      }),
      a && !s && (0, R.jsx)(Sr, { sticker: a }),
      (0, R.jsx)(`div`, { className: G.spacer }),
      (0, R.jsx)(i, {
        size: `sm`,
        variant: `secondary`,
        disabled: s,
        "data-testid": S.clips.editorCancel,
        onClick: c,
        children: u(`clips.editorCancel`),
      }),
      (0, R.jsx)(i, {
        size: `sm`,
        disabled: !o || s,
        loading: s,
        "data-testid": S.clips.editorSave,
        onClick: l,
        children: u(`clips.editorSave`),
      }),
    ],
  });
}
function Sr({ sticker: e }) {
  let { t: n } = w(`app`);
  return (0, R.jsxs)(R.Fragment, {
    children: [
      (0, R.jsx)(i, {
        size: `sm`,
        variant: `secondary`,
        "data-testid": S.clips.bringToFront,
        onClick: e.bringToFront,
        children: n(`clips.bringToFront`),
      }),
      (0, R.jsx)(t, {
        "aria-label": n(`clips.removeSticker`),
        title: n(`clips.removeSticker`),
        "data-testid": S.clips.removeSticker,
        icon: (0, R.jsx)(Te, { width: 18, height: 18 }),
        onClick: e.remove,
      }),
    ],
  });
}
var Cr = `application/x-egl-clip-sticker`;
function wr({ library: e, full: t, onPick: n }) {
  let { t: i } = w(`app`),
    a = e.stickers.filter((e) => e.source === `custom`),
    o = (e) => (0, R.jsx)(Er, { sticker: e, off: t, onPick: n }, `${e.source}:${e.resourceId}`);
  return (0, R.jsxs)(`div`, {
    className: G.panel,
    "data-testid": S.clips.stickerPanel,
    "data-full": t,
    children: [
      t &&
        (0, R.jsx)(r, {
          as: `p`,
          variant: `body-sm`,
          color: `secondary`,
          "data-testid": S.clips.stickerLimit,
          children: i(`clips.stickerLimit`, { count: 64 }),
        }),
      a.length > 0 &&
        (0, R.jsxs)(R.Fragment, {
          children: [
            (0, R.jsx)(r, { as: `h3`, variant: `body-sm`, children: i(`clips.stickersCustom`) }),
            (0, R.jsx)(`div`, { className: G.customRow, children: a.map(o) }),
          ],
        }),
      (0, R.jsx)(r, { as: `h3`, variant: `body-sm`, children: i(`clips.stickersAll`) }),
      (0, R.jsx)(Tr, { library: e, option: o }),
    ],
  });
}
function Tr({ library: e, option: t }) {
  let { t: n } = w(`app`);
  if (e.failed)
    return (0, R.jsxs)(`div`, {
      className: G.stickerNote,
      "data-testid": S.clips.stickersFailed,
      children: [
        (0, R.jsx)(r, {
          as: `p`,
          variant: `body-sm`,
          color: `secondary`,
          children: n(`clips.stickersFailed`),
        }),
        (0, R.jsx)(i, {
          size: `sm`,
          variant: `secondary`,
          onClick: e.retry,
          "data-testid": S.clips.stickersRetry,
          children: n(`clips.retry`),
        }),
      ],
    });
  if (!e.isLoading && e.stickers.length === 0)
    return (0, R.jsx)(r, {
      as: `p`,
      variant: `body-sm`,
      color: `secondary`,
      "data-testid": S.clips.stickersEmpty,
      children: n(`clips.stickersEmpty`),
    });
  let a = e.stickers.filter((e) => e.source !== `custom`);
  return (0, R.jsx)(`div`, { className: G.stickerGrid, children: a.map(t) });
}
function Er({ sticker: e, off: t, onPick: n }) {
  let { t: r } = w(`app`),
    i = { source: e.source, resourceId: e.resourceId };
  return (0, R.jsx)(`button`, {
    type: `button`,
    className: G.stickerOption,
    disabled: t,
    draggable: !t,
    "data-testid": S.clips.stickerOption,
    "data-resource-id": e.resourceId,
    "data-sticker-option": ``,
    "aria-label": r(`clips.addSticker`),
    onClick: () => n(e),
    onDragStart: (e) => {
      e.dataTransfer.setData(Cr, JSON.stringify(i)), (e.dataTransfer.effectAllowed = `copy`);
    },
    children: (0, R.jsx)(`img`, { src: e.src, alt: ``, draggable: !1 }),
  });
}
function Dr(e, t) {
  try {
    let { source: n, resourceId: r } = JSON.parse(e);
    return t.find((e) => e.source === n && e.resourceId === r) ?? null;
  } catch {
    return null;
  }
}
function Or({ offered: e, scale: t, dispatch: n }) {
  return {
    onDragOver: (e) => {
      e.dataTransfer.types.includes(`application/x-egl-clip-sticker`) &&
        (e.preventDefault(), (e.dataTransfer.dropEffect = `copy`));
    },
    onDrop: (r) => {
      let i = Dr(r.dataTransfer.getData(Cr), e);
      if (!i) return;
      r.preventDefault();
      let a = r.currentTarget.getBoundingClientRect();
      n({
        kind: `add`,
        resourceId: i.resourceId,
        image: { w: i.width, h: i.height },
        at: { x: (r.clientX - a.left) / t, y: (r.clientY - a.top) / t },
      });
    },
  };
}
var kr = [`pointerup`, `pointercancel`, `lostpointercapture`];
function Ar(e, { onMove: t, onUp: n }) {
  e.preventDefault(), e.stopPropagation();
  let r = e.currentTarget;
  r.setPointerCapture?.(e.pointerId);
  let i = (e) => {
    r.removeEventListener(`pointermove`, t);
    for (let e of kr) r.removeEventListener(e, i);
    e.type === `pointerup` && n?.(e);
  };
  r.addEventListener(`pointermove`, t);
  for (let e of kr) r.addEventListener(e, i);
}
function jr({ layerRef: e, scale: t, dispatch: n }) {
  let r = (t) => {
    let n = e.current?.getBoundingClientRect();
    return { x: (n?.left ?? 0) + t.centre.x, y: (n?.top ?? 0) + t.centre.y };
  };
  return {
    startMove: (e, r) => {
      let { id: i } = r;
      n({ kind: `select`, id: i }), e.currentTarget.focus({ preventScroll: !0 });
      let a = { x: e.clientX, y: e.clientY },
        o = !1,
        s = (e) => ({
          x: (r.centre.x + e.clientX - a.x) / t,
          y: (r.centre.y + e.clientY - a.y) / t,
        });
      Ar(e, {
        onMove: (e) => {
          (o ||= e.clientX !== a.x || e.clientY !== a.y), o && n({ kind: `move`, id: i, ...s(e) });
        },
        onUp: (e) => {
          o && n({ kind: `dropAt`, id: i, ...s(e) });
        },
      });
    },
    startResize: (e, t) => {
      let i = r(t),
        a = (e) => Math.hypot(e.clientX - i.x, e.clientY - i.y) || 1,
        o = a(e);
      Ar(e, {
        onMove: (e) => n({ kind: `resize`, id: t.id, shortSide: (t.shortSide * a(e)) / o }),
      });
    },
    startRotate: (e, t) => {
      let i = r(t);
      Ar(e, {
        onMove: (e) => {
          let r = Math.atan2(e.clientY - i.y, e.clientX - i.x);
          n({ kind: `rotate`, id: t.id, degrees: (r * 180) / Math.PI + 90 });
        },
      });
    },
  };
}
var Mr = [`nw`, `ne`, `sw`, `se`];
function Nr({ state: e, sourceSize: t, frame: n, library: r, dispatch: i }) {
  let a = (0, L.useRef)(null),
    o = n.w / t.w,
    s = jr({ layerRef: a, scale: o, dispatch: i }),
    c = Or({ offered: r.stickers, scale: o, dispatch: i }),
    l = { x: 0, y: 0, w: n.w, h: n.h },
    u = e.stickers.flatMap((e) => {
      let n = r.images.get(e.resourceId);
      return !n && r.isLoading ? [] : [{ sticker: e, box: { ...Jn(e, t, l), src: n } }];
    }),
    d = u.find((t) => t.sticker.id === e.selectedId);
  return (0, R.jsxs)(`div`, {
    ref: a,
    className: G.layer,
    "data-testid": S.clips.editorStickerLayer,
    style: { left: n.x, top: n.y, width: n.w, height: n.h },
    onPointerDown: () => i({ kind: `select`, id: null }),
    ...c,
    children: [
      (0, R.jsx)(`div`, {
        className: G.stickerClip,
        children: u.map(({ sticker: t, box: n }) =>
          (0, R.jsx)(
            Ir,
            { sticker: t, box: n, selected: t.id === e.selectedId, gestures: s },
            t.id,
          ),
        ),
      }),
      d && (0, R.jsx)(Lr, { ...d, gestures: s }),
    ],
  });
}
var Pr = (e) => ({
    left: e.centerX - e.width / 2,
    top: e.centerY - e.height / 2,
    width: e.width,
    height: e.height,
    transform: `rotate(${e.rotationDegrees}deg)`,
  }),
  Fr = (e, t) => ({
    id: e.id,
    centre: { x: t.centerX, y: t.centerY },
    shortSide: Math.min(e.width, e.height),
  });
function Ir({ sticker: e, box: t, selected: n, gestures: r }) {
  return (0, R.jsx)(`div`, {
    className: G.editorSticker,
    "data-testid": S.clips.editorSticker,
    "data-sticker-id": e.id,
    "data-selected": n,
    "data-unknown": !t.src,
    tabIndex: -1,
    style: Pr(t),
    onPointerDown: (n) => r.startMove(n, Fr(e, t)),
    children: t.src && (0, R.jsx)(`img`, { src: t.src, alt: ``, draggable: !1 }),
  });
}
function Lr({ sticker: e, box: t, gestures: n }) {
  let r = Fr(e, t);
  return (0, R.jsxs)(`div`, {
    className: G.selection,
    "data-testid": S.clips.stickerSelection,
    style: Pr(t),
    children: [
      Mr.map((e) =>
        (0, R.jsx)(
          `span`,
          {
            className: G.resizeHandle,
            "data-corner": e,
            onPointerDown: (e) => n.startResize(e, r),
          },
          e,
        ),
      ),
      (0, R.jsx)(`span`, { className: G.rotateHandle, onPointerDown: (e) => n.startRotate(e, r) }),
    ],
  });
}
function Rr(e, t) {
  let [n, r] = (0, L.useReducer)(mr, e, tr),
    i = (0, L.useRef)(t);
  return (
    (0, L.useLayoutEffect)(() => {
      i.current = t;
    }, [t]),
    {
      s: n,
      dispatch: (0, L.useCallback)((e) => {
        i.current || r(e);
      }, []),
    }
  );
}
function zr() {
  let [e, t] = (0, L.useState)(!1);
  return {
    underWay: e,
    onPointerDownCapture: () => {
      t(!0);
      let e = () => {
        t(!1),
          window.removeEventListener(`pointerup`, e),
          window.removeEventListener(`pointercancel`, e);
      };
      window.addEventListener(`pointerup`, e), window.addEventListener(`pointercancel`, e);
    },
  };
}
function Br({ dirty: e, onClose: t }) {
  let [n, r] = (0, L.useState)(!1);
  return { asking: n, cancel: () => (e ? r(!0) : t()), keep: () => r(!1) };
}
function Vr() {
  let e = (0, L.useRef)(null);
  return (
    (0, L.useEffect)(() => {
      g() && e.current?.focus();
    }, []),
    e
  );
}
function Hr() {
  let [e, t] = (0, L.useState)(null),
    [n, r] = (0, L.useState)(null);
  return (
    (0, L.useEffect)(() => {
      if (!e) return;
      let t = new ResizeObserver(([e]) => {
        if (!e) return;
        let { width: t, height: n } = e.contentRect;
        r((e) => (e && e.w === t && e.h === n ? e : { w: t, h: n }));
      });
      return t.observe(e), () => t.disconnect();
    }, [e]),
    { ref: t, size: n }
  );
}
var Ur = `input, textarea, select, [contenteditable="true"], [role="slider"], button, a[href]`;
function Wr(e) {
  if (!(e instanceof Element)) return !1;
  let t = e.closest(Ur);
  return t !== null && !t.matches(`[data-sticker-option]`);
}
function Gr({ selectedId: e, held: t, dispatch: n }) {
  (0, L.useEffect)(() => {
    if (t || !e) return;
    let r = (t) => {
      (t.key !== `Delete` && t.key !== `Backspace`) ||
        t.defaultPrevented ||
        Wr(t.target) ||
        (t.preventDefault(), n({ kind: `remove`, id: e }));
    };
    return window.addEventListener(`keydown`, r), () => window.removeEventListener(`keydown`, r);
  }, [e, t, n]);
}
var Kr = 6e5,
  qr = [];
function Jr(e, t) {
  x(`warn`, `Clips.StickersLoadFailed`, `loading the sticker list failed`, {
    ...(t === void 0 ? {} : O(t)),
    context: { reason: e },
  });
}
async function Yr(e, t) {
  try {
    let n = await F({ kind: `listStickers`, originId: e, gameName: t });
    if (n.kind !== `stickers`) throw new B(n.kind);
    return n.result.kind === `failed` && Jr(n.result.reason), n.result;
  } catch (e) {
    throw (Jr(H(e), e), e);
  }
}
function Xr(e) {
  let t = new Map();
  for (let n of e) n.source === `custom` && t.set(n.resourceId, n.src);
  for (let n of e) n.source !== `custom` && t.set(n.resourceId, n.src);
  return t;
}
function Zr({ originId: e, gameName: t, enabled: n }) {
  let r = j(),
    i = ee({
      queryKey: [...ie, e],
      queryFn: () => Yr(e, t),
      staleTime: Kr,
      enabled: n && e !== ``,
      retry: !1,
      meta: { errorReported: !0 },
    }),
    a = i.data?.kind === `signedOut`;
  (0, L.useEffect)(() => {
    a && I(r);
  }, [a, r]);
  let o = i.data?.kind === `loaded` ? i.data.stickers : qr;
  return {
    stickers: (0, L.useMemo)(
      () => o.filter((e) => e.source !== `otherGame` && e.width > 0 && e.height > 0),
      [o],
    ),
    images: (0, L.useMemo)(() => Xr(o), [o]),
    isLoading: i.isLoading,
    failed: i.data?.kind === `failed` || i.isError,
    retry: () => void i.refetch(),
  };
}
var Qr = 0.5;
function $r(e, t) {
  let n = Number.isFinite(t) ? t : 0;
  if (e.trimStartMs === null || e.trimEndMs === null) return { start: 0, end: n };
  let r = Math.min(e.trimStartMs / 1e3, n),
    i = Math.min(e.trimEndMs / 1e3, n || 1 / 0);
  return { start: r, end: Math.max(i, r) };
}
function ei(e, t, n, r = !1) {
  let i = Math.min(Qr, (t.end - t.start) / 2);
  if (!(e >= (r ? t.end - i : t.end))) return { kind: `continue` };
  let a = n + 1;
  return a >= 10
    ? { kind: `stop`, seekTo: t.start, loops: a }
    : { kind: `loop`, seekTo: t.start, loops: a };
}
var ti = (e) => e.expiresAt !== null && Date.now() >= e.expiresAt;
function ni(e, t) {
  if (!e.videoUrl) return null;
  let n = { url: e.videoUrl, expiresAt: t };
  return ti(n) ? null : n;
}
function ri(e, t, n) {
  let [r, i] = (0, L.useState)(() => ni(e, t)),
    [a, o] = (0, L.useState)(!1),
    s = (0, L.useRef)(0),
    c = (0, L.useCallback)(async () => {
      let t = s.current,
        r = await n(e).catch(() => null);
      t === s.current &&
        (r?.videoUrl ? i({ url: r.videoUrl, expiresAt: r.mediaExpiresAt }) : o(!0));
    }, [e, n]);
  return (
    (0, L.useEffect)(() => {
      (s.current += 1), o(!1);
      let n = ni(e, t);
      i(n), n || c();
    }, [e.id]),
    { source: r, failed: a, setFailed: o, refresh: c }
  );
}
function K(e) {
  try {
    e.play()?.catch(() => {});
  } catch {}
}
function ii(e, t) {
  return e && t > e.start ? t : null;
}
function ai(e, t, n) {
  let r = (0, L.useRef)(null),
    i = (0, L.useRef)(0),
    [a, o] = (0, L.useState)(null),
    [s, c] = (0, L.useState)(0),
    [l, u] = (0, L.useState)(!1),
    [d, f] = (0, L.useState)(!1),
    { source: p, failed: m, setFailed: h, refresh: g } = ri(e, t, n),
    _ = M((e) => e.playFailure),
    v = (0, L.useRef)(!1),
    y = (0, L.useRef)(0),
    b = (0, L.useRef)(null),
    S = _ ? void 0 : (p?.url ?? void 0);
  (0, L.useEffect)(() => {
    S || r.current?.load();
  }, [S]),
    (0, L.useEffect)(() => {
      (v.current = !1),
        (y.current = 0),
        (b.current = null),
        (i.current = 0),
        o(null),
        c(0),
        u(!1),
        f(!1);
    }, [e.id]);
  let C = () => {
      let t = r.current;
      if (!t) return;
      v.current = !1;
      let n = $r(e, t.duration);
      o(n), (t.currentTime = b.current ?? n.start), (b.current = null), K(t);
    },
    w = () => {
      let e = r.current?.error?.code ?? null,
        t = e !== 3 && !v.current && y.current < 3;
      x(`warn`, `Clips.PlaybackFailed`, `a clip failed to play`, {
        context: { code: e, retry: t },
      }),
        t
          ? ((v.current = !0),
            (y.current += 1),
            (b.current = ii(a, r.current?.currentTime ?? 0)),
            g())
          : h(!0);
    },
    T = (e) => {
      p && ti(p) ? ((b.current = ii(a, r.current?.currentTime ?? 0)), g()) : e();
    },
    E = (e) => {
      let t = r.current;
      if (!t || !a) return;
      let n = ei(t.currentTime, a, i.current, e);
      n.kind === `continue`
        ? c(t.currentTime - a.start)
        : ((i.current = n.loops),
          (t.currentTime = n.seekTo),
          c(0),
          n.kind === `loop` ? K(t) : (t.pause(), f(!0)));
    },
    D = () => {
      let e = r.current;
      e &&
        a &&
        ((i.current = 0),
        f(!1),
        T(() => {
          (e.currentTime = a.start), K(e);
        }));
    },
    O = () => {
      let e = r.current;
      e && (d ? D() : e.paused ? T(() => K(e)) : e.pause());
    };
  return {
    videoRef: r,
    src: S,
    failed: m || _,
    range: a,
    length: a ? a.end - a.start : 0,
    position: s,
    playing: l,
    stopped: d,
    toggle: O,
    replay: D,
    seek: (e) => {
      let t = r.current;
      t && a && ((i.current = 0), f(!1), (t.currentTime = a.start + e), c(e));
    },
    videoEvents: {
      onLoadedMetadata: C,
      onTimeUpdate: () => E(!1),
      onEnded: () => E(!0),
      onPlay: () => u(!0),
      onPause: () => u(!1),
      onError: w,
      onClick: O,
    },
  };
}
function oi({ clip: e, mediaExpiresAt: t, resign: n, startMs: r, endMs: i }) {
  let a = (0, L.useRef)(null),
    { source: o, failed: s, refresh: c } = ri(e, t, n),
    l = (0, L.useRef)(!1),
    u = (0, L.useRef)(!1),
    d = (e) => {
      u.current ||
        ((u.current = !0),
        x(`warn`, `Clips.PlaybackFailed`, `a clip failed to play`, {
          context: { code: e, retry: !1 },
        }));
    };
  (0, L.useEffect)(() => {
    s && d(null);
  }, [s]),
    (0, L.useEffect)(() => {
      let e = window.setTimeout(() => {
        let e = a.current;
        e && e.readyState > 0 && (e.currentTime = r / 1e3);
      }, 200);
      return () => window.clearTimeout(e);
    }, [r]);
  let f = () => {
      let e = a.current?.error?.code ?? null;
      e === 3 || l.current ? d(e) : ((l.current = !0), c());
    },
    p = () => {
      a.current && (a.current.currentTime = r / 1e3);
    },
    m = () => {
      let e = a.current;
      e && ((e.currentTime = r / 1e3), K(e));
    };
  return {
    videoRef: a,
    src: o?.url,
    videoEvents: {
      onLoadedMetadata: p,
      onTimeUpdate: () => {
        let e = a.current;
        e && e.currentTime * 1e3 >= i && m();
      },
      onEnded: m,
      onError: f,
    },
  };
}
function si({ clip: e, mediaExpiresAt: t, resign: n, onClose: r, onSave: i, saving: a }) {
  let { s: o, dispatch: s } = Rr(e, a),
    c = Br({ dirty: o.dirty, onClose: r }),
    l = zr(),
    u = Vr(),
    d = oi({ clip: e, mediaExpiresAt: t, resign: n, startMs: o.startMs, endMs: o.endMs }),
    f = ci({ clip: e, s: o, held: c.asking || a, dispatch: s });
  return (0, R.jsxs)(`div`, {
    className: G.editor,
    "data-testid": S.clips.editor,
    "data-dirty": o.dirty,
    "data-saving": a,
    "data-stickers": o.sourceSize !== null,
    children: [
      (0, R.jsxs)(`div`, {
        className: G.main,
        children: [
          (0, R.jsxs)(`div`, {
            className: G.dragArea,
            onPointerDownCapture: l.onPointerDownCapture,
            children: [
              (0, R.jsxs)(`div`, {
                ref: f.stageRef,
                className: G.stage,
                children: [
                  (0, R.jsx)(`video`, {
                    ref: d.videoRef,
                    className: G.video,
                    src: d.src,
                    "data-testid": S.clips.editorVideo,
                    playsInline: !0,
                    muted: !0,
                    autoPlay: !0,
                    preload: `auto`,
                    ...d.videoEvents,
                  }),
                  o.sourceSize &&
                    f.frame &&
                    (0, R.jsx)(Nr, {
                      state: o,
                      sourceSize: o.sourceSize,
                      frame: f.frame,
                      library: f.library,
                      dispatch: s,
                    }),
                ],
              }),
              (0, R.jsx)(_r, {
                startMs: o.startMs,
                endMs: o.endMs,
                durationMs: o.durationMs,
                onStart: (e) => s({ kind: `trimStart`, ms: e }),
                onEnd: (e) => s({ kind: `trimEnd`, ms: e }),
                startRef: u,
              }),
            ],
          }),
          (0, R.jsx)(xr, {
            startMs: o.startMs,
            endMs: o.endMs,
            sticker: f.selected,
            canSave: o.dirty && !l.underWay,
            saving: a,
            onCancel: c.cancel,
            onSave: () => i(o),
          }),
        ],
      }),
      o.sourceSize &&
        (0, R.jsx)(wr, { library: f.library, full: o.stickers.length >= 64, onPick: f.add }),
      c.asking && (0, R.jsx)(Un, { onKeep: c.keep, onDiscard: r }),
    ],
  });
}
function ci({ clip: e, s: t, held: n, dispatch: r }) {
  let i = Zr({ originId: e.originId, gameName: e.gameName, enabled: t.sourceSize !== null }),
    a = Hr();
  Gr({ selectedId: t.selectedId, held: n, dispatch: r });
  let o = t.sourceSize && a.size ? Kn(t.sourceSize, a.size) : null,
    s = t.selectedId,
    c = s
      ? {
          bringToFront: () => r({ kind: `bringToFront`, id: s }),
          remove: () => r({ kind: `remove`, id: s }),
        }
      : null;
  return {
    library: i,
    stageRef: a.ref,
    frame: o,
    selected: c,
    add: (e) => r({ kind: `add`, resourceId: e.resourceId, image: { w: e.width, h: e.height } }),
  };
}
var li = {
    favorite: `P-ce4MK-`,
    icon: `y4PlXBrp`,
    heartPop: `d7sxjU-C`,
    heartDeflate: `EP7vKwKf`,
    onTile: `Ro2roZls`,
  },
  ui = `M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z`,
  di = `M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z`;
function fi({ filled: e, ...t }) {
  return (0, R.jsx)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: `0 0 24 24`,
    fill: `currentColor`,
    "aria-hidden": `true`,
    ...t,
    children: (0, R.jsx)(`path`, { d: e ? di : ui }),
  });
}
function pi({ clip: e, accountId: t, placement: n }) {
  let { t: r } = w(`app`),
    i = Ft(),
    [a, o] = (0, L.useState)(null),
    s = e.favorite ? `clips.unfavoriteAria` : `clips.favoriteAria`;
  return (0, R.jsx)(`button`, {
    type: `button`,
    className: `${li.favorite} ${n === `tile` ? li.onTile : ``}`,
    "aria-label": r(s, { game: e.gameName }),
    "aria-pressed": e.favorite,
    "data-testid": n === `tile` ? S.clips.tileFavorite : S.clips.favorite,
    "data-favorite": e.favorite,
    "data-anim": a ?? void 0,
    disabled: i.isPending,
    onClick: () => {
      o(e.favorite ? `deflate` : `burst`),
        i.mutate({ accountId: t, originId: e.originId, favorite: !e.favorite });
    },
    onAnimationEnd: () => o(null),
    children: (0, R.jsx)(fi, { filled: e.favorite, className: li.icon }),
  });
}
var q = {
  days: `KnrRGQoJ`,
  day: `_6h1OGVQX`,
  dayTitle: `Aeu0tV-m`,
  dayHeader: `hhRD-xzD`,
  grid: `HhMDyOji`,
  tile: `K8SaBHxh`,
  media: `_3mnZoAkF`,
  open: `_0eLcifIB`,
  thumb: `zJoEQnZH`,
  reelThumbs: `HW5-R4L-`,
  reelThumb: `c6TX3zDd`,
  image: `hqfs2Q-k`,
  duration: `WO8yfX-b`,
  processing: `m8tHjcv3`,
  processingBar: `_6zvd-MVW`,
  caption: `_6DAaVh4R`,
  captionText: `_5AtbL6E1`,
  captionDot: `narSogvo`,
  unseenDot: `g-4XZdJH`,
  unseenSpot: `_4P-8vXm-`,
  newTag: `zwxGORqV`,
  ringDisc: `SaRqEi3c`,
  marks: `Tuwhyl8M`,
  mark: `_1g0EQh1A`,
  ring: `hVjBpc6W`,
  ringTrack: `hfeJ3JW-`,
  ringArc: `-repmDGJ`,
  uploadStatus: `ej4M68ab`,
  picked: `R7mHNzn-`,
  pick: `d1anX3yp`,
  pickOn: `VvlBMEea`,
};
function mi({ on: e }) {
  return (0, R.jsx)(`span`, {
    className: `${q.pick} ${e ? q.pickOn : ``}`,
    "data-testid": S.clips.tileCheck,
    "data-checked": e,
    "aria-hidden": !0,
    children: e && (0, R.jsx)(Ce, { width: 14, height: 14, strokeWidth: 3 }),
  });
}
function J({ viewBox: e, paths: t, evenOdd: n = !1, ...r }) {
  return (0, R.jsx)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: e,
    "aria-hidden": `true`,
    fill: `currentColor`,
    ...r,
    children: t.map((e) => (0, R.jsx)(`path`, { d: e, fillRule: n ? `evenodd` : void 0 }, e)),
  });
}
var hi = (e) =>
    (0, R.jsx)(J, {
      viewBox: `0 0 24 24`,
      paths: [
        `M3,17.25V21h3.75L17.81,9.94l-3.75,-3.75L3,17.25zM20.71,7.04c0.39,-0.39 0.39,-1.02 0,-1.41l-2.34,-2.34c-0.39,-0.39 -1.02,-0.39 -1.41,0l-1.83,1.83 3.75,3.75 1.83,-1.83z`,
      ],
      ...e,
    }),
  gi = (e) =>
    (0, R.jsx)(J, {
      viewBox: `0 0 24 24`,
      paths: [
        `M12,8c-2.21,0 -4,1.79 -4,4s1.79,4 4,4 4,-1.79 4,-4 -1.79,-4 -4,-4zM20.94,11c-0.46,-4.17 -3.77,-7.48 -7.94,-7.94L13,1h-2v2.06C6.83,3.52 3.52,6.83 3.06,11L1,11v2h2.06c0.46,4.17 3.77,7.48 7.94,7.94L11,23h2v-2.06c4.17,-0.46 7.48,-3.77 7.94,-7.94L23,13v-2h-2.06zM12,19c-3.87,0 -7,-3.13 -7,-7s3.13,-7 7,-7 7,3.13 7,7 -3.13,7 -7,7z`,
      ],
      ...e,
    }),
  _i = (e) =>
    (0, R.jsx)(J, { viewBox: `0 0 24 24`, paths: [`M14.4,6L14,4H5v17h2v-7h5.6l0.4,2h7V6z`], ...e }),
  vi = (e) =>
    (0, R.jsx)(J, {
      viewBox: `0 0 24 24`,
      paths: [
        `M19,5h-2V3H7v2H5C3.9,5 3,5.9 3,7v1c0,2.55 1.92,4.63 4.39,4.94c0.63,1.5 1.98,2.63 3.61,2.96V19H7v2h10v-2h-4v-3.1c1.63,-0.33 2.98,-1.46 3.61,-2.96C19.08,12.63 21,10.55 21,8V7C21,5.9 20.1,5 19,5zM5,8V7h2v3.82C5.84,10.4 5,9.3 5,8zM19,8c0,1.3 -0.84,2.4 -2,2.82V7h2V8z`,
      ],
      ...e,
    }),
  yi = (e) =>
    (0, R.jsx)(J, {
      viewBox: `0 0 30 20`,
      evenOdd: !0,
      paths: [
        `M26,2H4C2.895,2 2,2.895 2,4V16C2,17.105 2.895,18 4,18H26C27.105,18 28,17.105 28,16V4C28,2.895 27.105,2 26,2ZM4,0C1.791,0 0,1.791 0,4V16C0,18.209 1.791,20 4,20H26C28.209,20 30,18.209 30,16V4C30,1.791 28.209,0 26,0H4Z`,
        `M9.589,6.411C9.915,6.736 9.915,7.264 9.589,7.589L8.012,9.167L13,9.167C13.46,9.167 13.833,9.54 13.833,10C13.833,10.46 13.46,10.833 13,10.833L8.012,10.833L9.589,12.411C9.915,12.736 9.915,13.264 9.589,13.589C9.264,13.915 8.736,13.915 8.411,13.589L5.411,10.589C5.085,10.264 5.085,9.736 5.411,9.411L8.411,6.411C8.736,6.085 9.264,6.085 9.589,6.411ZM20.411,6.411C20.736,6.085 21.264,6.085 21.589,6.411L24.589,9.411C24.915,9.736 24.915,10.264 24.589,10.589L21.589,13.589C21.264,13.915 20.736,13.915 20.411,13.589C20.085,13.264 20.085,12.736 20.411,12.411L21.988,10.833L17,10.833C16.54,10.833 16.167,10.46 16.167,10C16.167,9.54 16.54,9.167 17,9.167L21.988,9.167L20.411,7.589C20.085,7.264 20.085,6.736 20.411,6.411Z`,
      ],
      ...e,
    }),
  bi = (e) =>
    (0, R.jsx)(J, {
      viewBox: `0 0 20 30`,
      evenOdd: !0,
      paths: [
        `M18,26L18,4C18,2.895 17.105,2 16,2L4,2C2.895,2 2,2.895 2,4L2,26C2,27.105 2.895,28 4,28L16,28C17.105,28 18,27.105 18,26ZM20,4C20,1.791 18.209,0 16,0L4,0C1.791,0 0,1.791 0,4L0,26C0,28.209 1.791,30 4,30L16,30C18.209,30 20,28.209 20,26L20,4Z`,
        `M13.589,9.589C13.264,9.915 12.736,9.915 12.411,9.589L10.833,8.012L10.833,13C10.833,13.46 10.46,13.833 10,13.833C9.54,13.833 9.167,13.46 9.167,13L9.167,8.012L7.589,9.589C7.264,9.915 6.736,9.915 6.411,9.589C6.085,9.264 6.085,8.736 6.411,8.411L9.411,5.411C9.736,5.085 10.264,5.085 10.589,5.411L13.589,8.411C13.915,8.736 13.915,9.264 13.589,9.589ZM13.589,20.411C13.915,20.736 13.915,21.264 13.589,21.589L10.589,24.589C10.264,24.915 9.736,24.915 9.411,24.589L6.411,21.589C6.085,21.264 6.085,20.736 6.411,20.411C6.736,20.085 7.264,20.085 7.589,20.411L9.167,21.988L9.167,17C9.167,16.54 9.54,16.167 10,16.167C10.46,16.167 10.833,16.54 10.833,17L10.833,21.988L12.411,20.411C12.736,20.085 13.264,20.085 13.589,20.411Z`,
      ],
      ...e,
    }),
  xi = (e) =>
    (0, R.jsx)(J, {
      viewBox: `0 0 17 17`,
      paths: [
        `M6,4C6,3.724 6.224,3.5 6.5,3.5H10.5C10.776,3.5 11,3.724 11,4V8.217C11,8.393 10.908,8.555 10.757,8.646L8.757,9.846C8.599,9.941 8.401,9.941 8.243,9.846L6.243,8.646C6.092,8.555 6,8.393 6,8.217V4Z`,
        `M5.5,14.75C5.086,14.75 4.75,15.086 4.75,15.5C4.75,15.914 5.086,16.25 5.5,16.25V14.75ZM11.5,16.25C11.914,16.25 12.25,15.914 12.25,15.5C12.25,15.086 11.914,14.75 11.5,14.75V16.25ZM9.25,12.389C9.25,11.975 8.914,11.639 8.5,11.639C8.086,11.639 7.75,11.975 7.75,12.389H9.25ZM7.75,15.5C7.75,15.914 8.086,16.25 8.5,16.25C8.914,16.25 9.25,15.914 9.25,15.5H7.75ZM2.5,2.25H14.5V0.75H2.5V2.25ZM1.75,3.056C1.75,2.585 2.111,2.25 2.5,2.25V0.75C1.232,0.75 0.25,1.808 0.25,3.056H1.75ZM1.75,10.833V3.056H0.25V10.833H1.75ZM2.5,11.639C2.111,11.639 1.75,11.304 1.75,10.833H0.25C0.25,12.081 1.232,13.139 2.5,13.139V11.639ZM14.5,11.639H2.5V13.139H14.5V11.639ZM15.25,10.833C15.25,11.304 14.889,11.639 14.5,11.639V13.139C15.768,13.139 16.75,12.081 16.75,10.833H15.25ZM15.25,3.056V10.833H16.75V3.056H15.25ZM14.5,2.25C14.889,2.25 15.25,2.585 15.25,3.056H16.75C16.75,1.808 15.768,0.75 14.5,0.75V2.25ZM5.5,16.25H11.5V14.75H5.5V16.25ZM7.75,12.389V15.5H9.25V12.389H7.75Z`,
      ],
      ...e,
    }),
  Si = 864e5;
function Ci(e, t) {
  if (e.viewed || e.expiresAt === null) return null;
  let n = e.expiresAt,
    r = Math.floor((n - e.createdAt) / Si) >= 30 ? n - 30 * Si : e.createdAt,
    i = n - r,
    a = i > 0 ? Math.min(1, Math.max(0, (t - r) / i)) : 1;
  return {
    progress: a,
    level: a >= 0.85 ? `urgent` : a >= 0.5 ? `warning` : `nonUrgent`,
    daysLeft: Math.max(0, Math.floor((n - t) / Si)),
  };
}
function wi(e) {
  switch (e) {
    case `elimination`:
      return `elimination`;
    case `goalreplay`:
      return `goal`;
    case `victory_royale`:
      return `victoryRoyale`;
    default:
      return null;
  }
}
var Ti = 18,
  Ei = 4;
function Di({ expiry: e }) {
  let { t } = w(`app`),
    n = 2 * Math.PI * 7;
  return (0, R.jsxs)(`svg`, {
    className: q.ring,
    width: Ti,
    height: Ti,
    viewBox: `0 0 ${Ti} ${Ti}`,
    role: `img`,
    "aria-label": t(`clips.expiresIn`, { count: e.daysLeft }),
    "data-testid": S.clips.expiryRing,
    "data-level": e.level,
    children: [
      (0, R.jsx)(`circle`, { className: q.ringTrack, cx: `50%`, cy: `50%`, r: 7, strokeWidth: Ei }),
      (0, R.jsx)(`circle`, {
        className: q.ringArc,
        "data-level": e.level,
        cx: `50%`,
        cy: `50%`,
        r: 7,
        strokeWidth: Ei,
        strokeDasharray: n,
        strokeDashoffset: n * e.progress,
      }),
    ],
  });
}
var Oi = {
  elimination: [gi, `clips.eventElimination`],
  goal: [_i, `clips.eventGoal`],
  victoryRoyale: [vi, `clips.eventVictoryRoyale`],
};
function ki({ event: e }) {
  let { t } = w(`app`),
    [n, r] = Oi[e];
  return (0, R.jsx)(n, {
    className: q.mark,
    role: `img`,
    "aria-hidden": !1,
    "aria-label": t(r),
    "data-testid": S.clips.eventMark,
    "data-event": e,
  });
}
function Ai({ clip: e }) {
  let { t } = w(`app`);
  if (e.state !== `ready` || e.viewed) return null;
  let n = Ci(dn(e), Date.now());
  return (0, R.jsxs)(`span`, {
    className: q.unseenSpot,
    children: [
      (0, R.jsx)(`span`, {
        className: q.newTag,
        "data-testid": S.clips.unseen,
        children: t(`clips.newTag`),
      }),
      n &&
        n.level !== `nonUrgent` &&
        (0, R.jsx)(`span`, { className: q.ringDisc, children: (0, R.jsx)(Di, { expiry: n }) }),
    ],
  });
}
function ji({ clip: e }) {
  let { t } = w(`app`),
    n = e.trimStartMs !== null,
    r = wi(e.eventType);
  return e.state !== `ready` || (!n && !r)
    ? null
    : (0, R.jsxs)(`span`, {
        className: q.marks,
        children: [
          n &&
            (0, R.jsx)(hi, {
              className: q.mark,
              role: `img`,
              "aria-hidden": !1,
              "aria-label": t(`clips.edited`),
              "data-testid": S.clips.editedMark,
            }),
          r && (0, R.jsx)(ki, { event: r }),
        ],
      });
}
var Mi = (e) => String(e).padStart(2, `0`);
function Ni(e) {
  let t = new Date(e);
  return `${t.getFullYear()}-${Mi(t.getMonth() + 1)}-${Mi(t.getDate())}`;
}
function Pi(e) {
  let t = new Map();
  for (let n of e) {
    let e = Ni(n.createdAt),
      r = t.get(e);
    r ? r.clips.push(n) : t.set(e, { key: e, at: n.createdAt, clips: [n] });
  }
  return [...t.values()];
}
function Fi(e) {
  let t = Math.max(0, Math.round(e / 1e3));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, `0`)}`;
}
var Ii = new Map(),
  Li = [],
  Ri = (e) => {};
function zi({ clips: e, accountId: t, onOpen: n, reelThumbnails: i = Ii, selection: a = null }) {
  let { i18n: o } = w(`app`),
    s = (0, L.useMemo)(() => Pi(e), [e]);
  return (0, R.jsx)(`div`, {
    className: q.days,
    "data-testid": S.clips.grid,
    children: s.map((e) =>
      (0, R.jsxs)(
        `section`,
        {
          className: q.day,
          "data-testid": S.clips.day,
          "data-day": e.key,
          children: [
            (0, R.jsxs)(`div`, {
              className: q.dayTitle,
              children: [
                (0, R.jsx)(r, {
                  as: `h2`,
                  className: q.dayHeader,
                  "data-testid": S.clips.dayHeader,
                  children: m(e.at, o.language),
                }),
                (0, R.jsx)(Bi, { clips: e.clips }),
              ],
            }),
            (0, R.jsx)(`ul`, {
              className: q.grid,
              children: e.clips.map((e) => {
                let r = {
                  selecting: a !== null,
                  picked: a?.picked.has(pt(e)) ?? !1,
                  onToggle: a?.toggle ?? Ri,
                };
                return e.kind === `composite`
                  ? (0, R.jsx)(qi, { clip: e, thumbnails: i.get(e.id) ?? Li, ...r }, e.originId)
                  : (0, R.jsx)(Wi, { clip: e, accountId: t, onOpen: n, ...r }, e.originId);
              }),
            }),
          ],
        },
        e.key,
      ),
    ),
  });
}
function Bi({ clips: e }) {
  let { t } = w(`app`),
    n = e.filter(Ze).length;
  return n === 0
    ? null
    : (0, R.jsx)(`span`, {
        className: q.unseenDot,
        role: `img`,
        "aria-label": n > 9 ? t(`clips.newCountMany`) : t(`clips.newCount`, { count: n }),
        "data-testid": S.clips.dayUnseen,
      });
}
var Vi = {
  initialized: `clips.uploadStatus.processing`,
  queued: `clips.uploadStatus.queued`,
  processing: `clips.uploadStatus.processing`,
  pendingModeration: `clips.uploadStatus.pendingModeration`,
  blocked: `clips.uploadStatus.blocked`,
  completed: `clips.uploadStatus.processing`,
  error: `clips.uploadStatus.unknown`,
  unknown: `clips.uploadStatus.unknown`,
};
function Hi({ clip: e }) {
  let { t } = w(`app`),
    n = t(Vi[e.uploadStatus]);
  return (0, R.jsxs)(`span`, {
    className: q.processing,
    role: `progressbar`,
    "aria-label": n,
    children: [
      (0, R.jsx)(`span`, {
        className: q.uploadStatus,
        "data-testid": S.clips.uploadStatus,
        "data-status": e.uploadStatus,
        "aria-hidden": !0,
        children: n,
      }),
      (0, R.jsx)(`span`, { className: q.processingBar }),
    ],
  });
}
function Ui({ clip: e }) {
  let [t, n] = (0, L.useState)(null),
    r = e.localThumbnailUrl,
    i = r !== null && r !== t ? r : e.thumbnailUrl;
  return i
    ? (0, R.jsx)(`img`, {
        className: q.image,
        src: i,
        alt: ``,
        loading: `lazy`,
        decoding: `async`,
        draggable: !1,
        onError: () => {
          i === r && n(r);
        },
      })
    : null;
}
var Wi = (0, L.memo)(function ({
    clip: e,
    accountId: t,
    onOpen: n,
    selecting: i,
    picked: a,
    onToggle: o,
  }) {
    let { t: s } = w(`app`),
      c = fn(e),
      l = e.state === `ready`;
    return (0, R.jsxs)(`li`, {
      className: `${q.tile} ${a ? q.picked : ``}`,
      "data-testid": S.clips.tile,
      "data-clip-id": e.id,
      "data-state": e.state,
      "data-selected": a || void 0,
      children: [
        (0, R.jsxs)(`div`, {
          className: q.media,
          children: [
            (0, R.jsx)(`button`, {
              type: `button`,
              className: q.open,
              disabled: !i && !l,
              "aria-pressed": i ? a : void 0,
              "data-testid": S.clips.tileOpen,
              onClick: () => (i ? o(e) : n(e)),
              children: (0, R.jsxs)(`span`, {
                className: q.thumb,
                children: [
                  (0, R.jsx)(Ui, { clip: e }),
                  i ? (0, R.jsx)(mi, { on: a }) : (0, R.jsx)(Ai, { clip: e }),
                  (0, R.jsx)(ji, { clip: e }),
                  !l && (0, R.jsx)(Hi, { clip: e }),
                  e.durationMs !== null &&
                    (0, R.jsx)(`span`, { className: q.duration, children: Fi(e.durationMs) }),
                ],
              }),
            }),
            l && !i && (0, R.jsx)(pi, { clip: e, accountId: t, placement: `tile` }),
          ],
        }),
        (0, R.jsxs)(r, {
          as: `p`,
          className: q.caption,
          "data-seen": l ? (e.viewed ? `seen` : `unseen`) : void 0,
          children: [
            l && !e.viewed && (0, R.jsx)(`span`, { className: q.captionDot, "aria-hidden": !0 }),
            (0, R.jsx)(`span`, {
              className: q.captionText,
              "data-testid": S.clips.tileCaption,
              children: c
                ? s(`clips.staff.mockTile.caption`, { what: s(`clips.staff.mockTile.${c}`) })
                : e.gameName,
            }),
          ],
        }),
      ],
    });
  }),
  Gi = (e, t) => e.length === t.length && e.every((e, n) => e === t[n]);
function Ki(e, t) {
  for (let n of Object.keys(t))
    if (n === `thumbnails`) {
      if (!Gi(e.thumbnails, t.thumbnails)) return !1;
    } else if (!Object.is(e[n], t[n])) return !1;
  return Object.keys(e).length === Object.keys(t).length;
}
var qi = (0, L.memo)(function ({ clip: e, thumbnails: t, selecting: n, picked: i, onToggle: a }) {
    let { t: o } = w(`app`),
      s = fn(e),
      c = (0, R.jsx)(Ji, { thumbnails: t });
    return (0, R.jsxs)(`li`, {
      className: `${q.tile} ${i ? q.picked : ``}`,
      "data-testid": S.clips.reelTile,
      "data-clip-id": e.id,
      "data-selected": i || void 0,
      children: [
        n
          ? (0, R.jsx)(Yi, { clip: e, picked: i, onToggle: a, children: c })
          : (0, R.jsx)(`div`, { className: q.thumb, children: c }),
        (0, R.jsx)(r, {
          as: `p`,
          className: q.caption,
          children: (0, R.jsx)(`span`, {
            className: q.captionText,
            "data-testid": S.clips.tileCaption,
            children: s
              ? o(`clips.staff.mockTile.caption`, { what: o(`clips.staff.mockTile.${s}`) })
              : o(`clips.reel`),
          }),
        }),
      ],
    });
  }, Ki),
  Ji = (0, L.memo)(
    function ({ thumbnails: e }) {
      return (0, R.jsx)(`span`, {
        className: q.reelThumbs,
        "data-testid": S.clips.reelThumbnails,
        children: e
          .slice(0, 4)
          .map((e, t) =>
            (0, R.jsx)(
              `img`,
              {
                className: q.reelThumb,
                src: e,
                alt: ``,
                loading: `lazy`,
                decoding: `async`,
                draggable: !1,
              },
              t,
            ),
          ),
      });
    },
    (e, t) => Gi(e.thumbnails, t.thumbnails),
  );
function Yi({ clip: e, picked: t, onToggle: n, children: r }) {
  let { t: i } = w(`app`);
  return (0, R.jsx)(`button`, {
    type: `button`,
    className: q.open,
    "aria-pressed": t,
    "aria-label": i(`clips.reel`),
    "data-testid": S.clips.reelPick,
    onClick: () => n(e),
    children: (0, R.jsxs)(`span`, { className: q.thumb, children: [r, (0, R.jsx)(mi, { on: t })] }),
  });
}
var Xi = `https://www.epicgames.com/help/contact-us`;
function Zi(e) {
  return e === `` || e === `.` || e === `..`
    ? null
    : `https://www.fortnite.com/creative/island-codes/${encodeURIComponent(e)}`;
}
async function Qi(e) {
  try {
    Ne(await je.openUrl(e));
  } catch (e) {
    x(`warn`, `Clips.LinkOpenFailed`, `a Clips link did not open`, O(e));
  }
}
var Y = {
  bannerTitle: `vP45Jnlv`,
  processing: `_5jSTcC5g`,
  banner: `iyUKf-lW`,
  bannerText: `_2ZFx-WDC`,
  hint: `jm1rfdvK`,
  platforms: `ka4K-DmB`,
  platform: `ePzfyXje`,
  platformIcon: `USQWTmGe`,
  banned: `ZsJ1u923`,
};
function $i({ mock: e = !1 }) {
  let { t } = w(`app`);
  return (0, R.jsxs)(`div`, {
    className: Y.banned,
    "data-testid": S.clips.accountBanned,
    "data-mock": e ? `true` : void 0,
    children: [
      (0, R.jsx)(c, { title: t(`clips.accountBanned`), description: t(`clips.accountBannedBody`) }),
      (0, R.jsx)(i, {
        size: `sm`,
        variant: `secondary`,
        "data-testid": S.clips.accountBannedSupport,
        onClick: () => void Qi(Xi),
        children: t(`clips.accountBannedSupport`),
      }),
    ],
  });
}
function ea() {
  let e = D((e) => e.accountId),
    t = Pe((t) => e !== null && t.pending === e),
    [n, r] = (0, L.useState)(t ? e : null);
  return (
    t && n !== e && r(e),
    (0, L.useEffect)(() => {
      n !== null && Pe.getState().markShown(n);
    }, [n]),
    n !== null && n === e
  );
}
var ta = `clip`,
  na = 103,
  ra = 150,
  ia = /[\p{Cc}<>:"/\\|?*]+/gu,
  aa = /\p{Cf}/gu,
  oa = /^(con|prn|aux|nul|conin\$|conout\$|com[0-9¹²³]|lpt[0-9¹²³])$/i,
  sa = new TextEncoder();
function ca(e, { units: t, bytes: n }) {
  let r = ``,
    i = 0;
  for (let a of e) {
    let e = sa.encode(a).length;
    if (r.length + a.length > t || i + e > n) break;
    (r += a), (i += e);
  }
  return r;
}
function la(e) {
  let t = e.replace(aa, ``).replace(/\s+/g, ` `).replace(ia, `_`).replace(/_+/g, `_`),
    n = (e) => e.replace(/^[\s._]+|[\s._]+$/g, ``),
    r = n(t);
  if (r === ``) return ta;
  let i = oa.test((r.split(`.`)[0] ?? ``).trimEnd()),
    a = +!!i,
    o = n(ca(r, { units: na - a, bytes: ra - a }));
  return i ? `_${o}` : o;
}
var ua = (e) => String(e).padStart(2, `0`);
function da(e, t = new Date()) {
  let n = `${t.getFullYear()}-${ua(t.getMonth() + 1)}-${ua(t.getDate())}`,
    r = `${ua(t.getHours())}-${ua(t.getMinutes())}`;
  return `${la(e.gameName)}_${n}_${r}.mp4`;
}
var X = { kind: `idle` },
  fa = { kind: `running` };
async function pa({ clipId: e, path: t, jobId: n }) {
  let r = await F({ kind: `exportClip`, id: e, destPath: t, jobId: n });
  if (r.kind !== `export`) throw new B(r.kind);
  return r.result;
}
function ma(e, t) {
  return Me.postpartyVideoProgress.listen(({ payload: n }) => {
    n.jobId === e && t(n);
  });
}
var ha = (e) => Math.min(100, Math.max(0, Math.round(e * 100))),
  ga = (e) => (e.kind === `gallery` ? `gallery ${e.reason}` : e.kind),
  _a = (e) => (/\.mp4$/i.test(e) ? e : `${e}.mp4`);
async function va(e, t) {
  try {
    let t = await Fe({ defaultPath: da(e), filters: [{ name: `MP4`, extensions: [`mp4`] }] });
    return t && _a(t);
  } catch (e) {
    return V(t, `dialog`, e), null;
  }
}
function ya(e, { path: t, onAccessLost: n, failure: r }) {
  switch (e.kind) {
    case `exported`:
      return { kind: `done`, path: t };
    case `signedOut`:
      return n(), X;
    case `unsupported`:
      return V(r, `unsupported`), X;
    case `failed`:
      return V(r, ga(e.reason)), X;
    case `cancelled`:
      return X;
    default:
      return e;
  }
}
function ba(e) {
  F({ kind: `revealExport`, path: e }).catch((e) =>
    x(`warn`, `Clips.ExportRevealFailed`, `exported clip not shown`, O(e)),
  );
}
function xa() {
  let e = j(),
    { t } = w(`app`),
    [n, r] = (0, L.useState)(X),
    i = (0, L.useRef)(null),
    a = (0, L.useRef)(!1),
    o = (0, L.useRef)(!1),
    s = (0, L.useRef)(!1),
    c = {
      category: `Clips.ExportFailed`,
      message: `exporting a clip failed`,
      toast: t(`clips.exportFailed`),
    },
    l = (0, L.useCallback)((e) => {
      i.current === e && (s.current = !0),
        F({ kind: `cancelVideoJob`, jobId: e }).catch((e) =>
          x(`warn`, `Clips.ExportCancelFailed`, `export cancel not delivered`, O(e)),
        );
    }, []),
    u = (0, L.useCallback)(() => {
      i.current && l(i.current);
    }, [l]);
  (0, L.useEffect)(
    () => (
      (o.current = !0),
      () => {
        (o.current = !1), u();
      }
    ),
    [u],
  );
  let d = async (e) => {
    (i.current = e.jobId), (s.current = !1), r(fa);
    let { put: t, drop: n } = f.getState(),
      a = () => l(e.jobId),
      u = (n) => t(e.jobId, { kind: `export`, percent: n, cancel: a });
    u(0);
    let d;
    try {
      return (
        (d = await ma(e.jobId, ({ fraction: e }) => u(ha(e)))),
        !o.current || s.current ? null : await pa(e)
      );
    } catch (e) {
      return V(c, H(e), e), null;
    } finally {
      d?.(), (i.current = null), n(e.jobId);
    }
  };
  return {
    start: async (t) => {
      if (!a.current) {
        a.current = !0;
        try {
          let n = await va(t, c);
          if (!n || !o.current) return;
          let i = await d({ clipId: t.id, path: n, jobId: crypto.randomUUID() }),
            a = i ? ya(i, { path: n, onAccessLost: () => I(e), failure: c }) : X;
          o.current && r(a);
        } finally {
          a.current = !1;
        }
      }
    },
    cancel: u,
    reveal: ba,
    state: n,
  };
}
function Sa({ onCancel: e, focusRef: t }) {
  let { t: n } = w(`app`);
  return (0, R.jsx)(i, {
    size: `sm`,
    variant: `secondary`,
    ref: t,
    "data-testid": S.clips.exportCancel,
    onClick: e,
    children: n(`clips.exportCancel`),
  });
}
function Ca({ onReveal: e, focusRef: t }) {
  let { t: n } = w(`app`);
  return (0, R.jsxs)(R.Fragment, {
    children: [
      (0, R.jsx)(r, {
        as: `span`,
        role: `status`,
        "data-testid": S.clips.exportDone,
        children: n(`clips.exported`),
      }),
      (0, R.jsx)(i, {
        size: `sm`,
        variant: `secondary`,
        ref: t,
        "data-testid": S.clips.showInFolder,
        onClick: e,
        children: n(`clips.showInFolder`),
      }),
    ],
  });
}
function wa({ clip: e, disabled: t }) {
  let { t: n } = w(`app`),
    { start: r, cancel: a, reveal: o, state: s } = xa(),
    c = (0, L.useRef)(null),
    l = (0, L.useRef)(s.kind);
  return (
    (0, L.useEffect)(() => {
      l.current !== s.kind &&
        ((l.current = s.kind),
        (document.activeElement === null || document.activeElement === document.body) &&
          c.current?.focus());
    }, [s.kind]),
    s.kind === `running`
      ? (0, R.jsx)(Sa, { onCancel: a, focusRef: c })
      : s.kind === `done`
        ? (0, R.jsx)(Ca, { onReveal: () => o(s.path), focusRef: c })
        : (0, R.jsx)(i, {
            size: `sm`,
            variant: `secondary`,
            leftIcon: (0, R.jsx)(we, { width: 18, height: 18 }),
            disabled: t,
            ref: c,
            "data-testid": S.clips.exportButton,
            onClick: () => void r(e),
            children: n(`clips.export`),
          })
  );
}
var Ta = { overlay: `k2eIFK8w`, layer: `rG82YPvI`, sticker: `JoSUIPJr` };
function Ea({ annotations: e, stickerImages: t, sourceSize: n, frame: r }) {
  let i = { x: 0, y: 0, w: r.w, h: r.h };
  return (0, R.jsx)(`div`, {
    className: Ta.layer,
    style: { left: r.x, top: r.y, width: r.w, height: r.h },
    "data-testid": S.clips.stickerLayer,
    children: e.map((e) => {
      let r = t.get(e.resourceId);
      if (!r) return null;
      let a = Jn(e, n, i);
      return (0, R.jsx)(
        `img`,
        {
          className: Ta.sticker,
          src: r,
          alt: ``,
          draggable: !1,
          "data-testid": S.clips.sticker,
          style: {
            left: `${a.centerX - a.width / 2}px`,
            top: `${a.centerY - a.height / 2}px`,
            width: `${a.width}px`,
            height: `${a.height}px`,
            transform: `rotate(${a.rotationDegrees}deg)`,
          },
        },
        e.id,
      );
    }),
  });
}
function Da({ clip: e, fill: t, stickerImages: n }) {
  let r = Hr(),
    i = Gn(e);
  if (!i || e.annotations.length === 0) return null;
  let a = r.size && (t ? qn : Kn)(i, r.size);
  return (0, R.jsx)(`div`, {
    ref: r.ref,
    className: Ta.overlay,
    children:
      a &&
      (0, R.jsx)(Ea, { annotations: e.annotations, stickerImages: n, sourceSize: i, frame: a }),
  });
}
var Z = {
    frame: `XGc5Y3Ei`,
    stage: `CKAAcyCD`,
    video: `UE5i1MKY`,
    backdrop: `YaAZRm4i`,
    overlay: `L8KerjQa`,
    controls: `E7REm7E0`,
    playError: `JXt5bChS`,
    scrubber: `afXEWRmv`,
    time: `_4dIgDbkw`,
    actions: `iFfJt-b7`,
    spacer: `_7ikSuwkR`,
    delete: `OjrVXn-4`,
    island: `g1SwpuyJ`,
    islandLink: `_7i0fLglD`,
  },
  Oa = new WeakMap();
function ka() {
  let e = j(),
    [t, n] = (0, L.useState)(() => Oa.get(e) ?? !1);
  return [
    t,
    (0, L.useCallback)(
      (t) => {
        Oa.set(e, t), n(t);
      },
      [e],
    ),
  ];
}
var Q = 20,
  Aa = 24,
  ja = new Map();
function Ma(e) {
  return (
    e instanceof HTMLElement &&
    (e.isContentEditable || [`INPUT`, `SELECT`, `TEXTAREA`].includes(e.tagName))
  );
}
var Na = (e) => Ma(e) && !(e instanceof HTMLInputElement && e.type === `range`);
function Pa({ muted: e, setMuted: t, onPrevious: n, onNext: r, held: i }) {
  (0, L.useEffect)(() => {
    if (i) return;
    let a = (i) => {
      if (i.repeat || i.defaultPrevented || i.altKey || i.ctrlKey || i.metaKey || i.shiftKey)
        return;
      if (i.key === `m` || i.key === `M`) {
        if (Na(i.target)) return;
        i.preventDefault(), t(!e);
        return;
      }
      if (Ma(i.target)) return;
      let a = i.key === `ArrowLeft` ? n : i.key === `ArrowRight` ? r : void 0;
      a && (i.preventDefault(), a());
    };
    return window.addEventListener(`keydown`, a), () => window.removeEventListener(`keydown`, a);
  }, [n, r, e, t, i]);
}
function Fa({
  clip: e,
  mediaExpiresAt: t,
  resign: n,
  onClose: a,
  onPrevious: s,
  onNext: c,
  nextLoading: l = !1,
  actions: u,
  onDelete: d,
  held: f = !1,
  stickerImages: p = ja,
}) {
  let { t: m } = w(`app`),
    h = ai(e, t, n),
    { videoRef: g, range: _, stopped: v } = h,
    [y, b] = ka(),
    [x, C] = (0, L.useState)(!1);
  (0, L.useEffect)(() => {
    g.current && (g.current.muted = y);
  }, [y, e.id]),
    Pa({ muted: y, setMuted: b, onPrevious: s, onNext: c, held: f });
  let T = x ? `fill` : `fit`;
  return (0, R.jsxs)(o, {
    isOpen: !0,
    onClose: a,
    title: e.gameName,
    size: `xl`,
    "data-testid": S.clips.viewer,
    headerActions: (0, R.jsxs)(R.Fragment, {
      children: [(0, R.jsx)(Ia, { fill: x, onToggle: () => C(!x) }), u],
    }),
    children: [
      (0, R.jsx)(`div`, {
        className: Z.frame,
        children: (0, R.jsxs)(`div`, {
          className: Z.stage,
          "data-mode": T,
          children: [
            !x &&
              e.thumbnailUrl &&
              (0, R.jsx)(`img`, {
                className: Z.backdrop,
                src: e.thumbnailUrl,
                alt: ``,
                "aria-hidden": `true`,
                draggable: !1,
                "data-testid": S.clips.backdrop,
              }),
            (0, R.jsx)(
              `video`,
              {
                ref: g,
                className: Z.video,
                "data-mode": T,
                src: h.src,
                playsInline: !0,
                preload: `auto`,
                "data-testid": S.clips.video,
                ...h.videoEvents,
              },
              e.id,
            ),
            (0, R.jsx)(Da, { clip: e, fill: x, stickerImages: p }),
            v &&
              (0, R.jsx)(`div`, {
                className: Z.overlay,
                children: (0, R.jsx)(i, {
                  "data-testid": S.clips.replay,
                  onClick: h.replay,
                  children: m(`clips.replay`),
                }),
              }),
          ],
        }),
      }),
      h.failed
        ? (0, R.jsx)(r, {
            as: `p`,
            color: `critical`,
            className: Z.playError,
            "data-testid": S.clips.playError,
            children: m(`clips.playFailed`),
          })
        : (0, R.jsx)(La, {
            muted: y,
            onMute: () => b(!y),
            playing: h.playing,
            onToggle: h.toggle,
            position: h.position,
            length: h.length,
            ready: _ !== null,
            onSeek: h.seek,
          }),
      e.islandCode && (0, R.jsx)(Ra, { code: e.islandCode }),
      (0, R.jsx)(za, { onDelete: d, onPrevious: s, onNext: c, nextLoading: l }),
    ],
  });
}
function Ia({ fill: e, onToggle: n }) {
  let { t: r } = w(`app`),
    i = e ? yi : bi;
  return (0, R.jsx)(t, {
    "aria-label": r(`clips.displayMode`),
    "data-testid": S.clips.displayMode,
    "data-mode": e ? `fill` : `fit`,
    icon: (0, R.jsx)(i, { width: Aa, height: Aa }),
    onClick: n,
  });
}
function La({
  muted: e,
  onMute: n,
  playing: i,
  onToggle: a,
  position: o,
  length: s,
  ready: c,
  onSeek: l,
}) {
  let { t: u } = w(`app`),
    d = e ? ke : Ae,
    f = i ? ye : _e;
  return (0, R.jsxs)(`div`, {
    className: Z.controls,
    children: [
      (0, R.jsx)(t, {
        "aria-label": u(e ? `clips.unmute` : `clips.mute`),
        "aria-pressed": e,
        "data-testid": S.clips.mute,
        icon: (0, R.jsx)(d, { width: Q, height: Q }),
        onClick: n,
      }),
      (0, R.jsx)(t, {
        "aria-label": u(i ? `clips.pause` : `clips.play`),
        "data-testid": S.clips.playPause,
        icon: (0, R.jsx)(f, { width: Q, height: Q }),
        onClick: a,
      }),
      (0, R.jsx)(`input`, {
        className: Z.scrubber,
        type: `range`,
        min: 0,
        max: s,
        step: 0.05,
        value: Math.min(o, s),
        "aria-label": u(`clips.seek`),
        "data-testid": S.clips.scrubber,
        onChange: (e) => l(Number(e.currentTarget.value)),
        disabled: !c,
      }),
      (0, R.jsx)(r, { as: `span`, className: Z.time, children: `${Fi(o * 1e3)} / ${Fi(s * 1e3)}` }),
    ],
  });
}
function Ra({ code: e }) {
  let { t } = w(`app`),
    n = Zi(e);
  return n
    ? (0, R.jsxs)(r, {
        as: `p`,
        className: Z.island,
        children: [
          t(`clips.island.label`),
          ` `,
          (0, R.jsx)(`button`, {
            type: `button`,
            className: Z.islandLink,
            "data-testid": S.clips.islandLink,
            onClick: () => void Qi(n),
            children: e,
          }),
        ],
      })
    : null;
}
function za({ onDelete: e, onPrevious: n, onNext: r, nextLoading: a }) {
  let { t: o } = w(`app`);
  return (0, R.jsxs)(`div`, {
    className: Z.actions,
    children: [
      e &&
        (0, R.jsx)(t, {
          className: Z.delete,
          "aria-label": o(`clips.delete`),
          title: o(`clips.delete`),
          "data-testid": S.clips.delete,
          icon: (0, R.jsx)(Te, { width: Q, height: Q }),
          onClick: e,
        }),
      (0, R.jsx)(`span`, { className: Z.spacer }),
      (0, R.jsx)(i, {
        size: `sm`,
        variant: `secondary`,
        leftIcon: (0, R.jsx)(Se, {}),
        "data-testid": S.clips.previous,
        disabled: !n,
        onClick: n,
        children: o(`clips.previous`),
      }),
      (0, R.jsx)(i, {
        size: `sm`,
        variant: `secondary`,
        rightIcon: (0, R.jsx)(be, {}),
        "data-testid": S.clips.next,
        disabled: !r,
        loading: a,
        onClick: r,
        children: o(`clips.next`),
      }),
    ],
  });
}
function Ba({ accountId: e, clip: t, familyOf: n, onAsk: r, onDeleted: i }) {
  let [a, o] = (0, L.useState)(null),
    s = zt();
  return {
    confirming: a !== null,
    deleting: s.isPending,
    reelCount: a?.reelIds.length ?? 0,
    ask: () => {
      r(), o({ accountId: e, originId: t.originId, ...n(t.originId) });
    },
    cancel: () => o(null),
    confirm: () => {
      a &&
        s.mutate(a, {
          onSettled: (e) => {
            o(null), e?.kind === `deleted` && i();
          },
        });
    },
  };
}
function Va(e) {
  return e.nav.open ? (0, R.jsx)(Ha, { ...e, clip: e.nav.open }) : null;
}
function Ha({ nav: e, clip: t, accountId: n, familyOf: r, videoExpiresAt: i, onEdit: a }) {
  let o = En(),
    s = Ba({ accountId: n, clip: t, familyOf: r, onAsk: e.cancelAdvance, onDeleted: e.close }),
    c = s.confirming,
    l = Zr({
      originId: t.originId,
      gameName: t.gameName,
      enabled: t.annotations.length > 0 && Gn(t) !== null,
    });
  return (0, R.jsxs)(R.Fragment, {
    children: [
      (0, R.jsx)(Fa, {
        clip: t,
        mediaExpiresAt: i.get(t.id) ?? null,
        resign: o,
        onClose: e.close,
        onPrevious: c ? void 0 : e.onPrevious,
        onNext: c ? void 0 : e.onNext,
        nextLoading: e.advancing,
        actions: (0, R.jsxs)(R.Fragment, {
          children: [
            (0, R.jsx)(pi, { clip: t, accountId: n, placement: `viewer` }, t.id),
            Ua(t) &&
              (0, R.jsx)(Ga, {
                disabled: c,
                onClick: () => {
                  a(t), e.close();
                },
              }),
            Wa(t) && (0, R.jsx)(wa, { clip: t, disabled: c }, `export-${t.id}`),
          ],
        }),
        onDelete: s.ask,
        held: c,
        stickerImages: l.images,
      }),
      s.confirming &&
        (0, R.jsx)(Hn, {
          reelCount: s.reelCount,
          deleting: s.deleting,
          onCancel: s.cancel,
          onConfirm: s.confirm,
        }),
    ],
  });
}
var Ua = (e) =>
    e.kind === `simple` &&
    e.state === `ready` &&
    e.stickersIntact &&
    (e.originDurationMs ?? e.durationMs ?? 0) > 0,
  Wa = (e) => e.kind === `simple` && e.state === `ready`;
function Ga({ disabled: e, onClick: t }) {
  let { t: n } = w(`app`);
  return (0, R.jsx)(i, {
    size: `sm`,
    variant: `secondary`,
    leftIcon: (0, R.jsx)(xe, { width: 18, height: 18 }),
    disabled: e,
    "data-testid": S.clips.editButton,
    onClick: t,
    children: n(`clips.edit`),
  });
}
var Ka = {
    xbox: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAPmSURBVHgBvVhdSFNRHD/bMrFFaoIvfuRLoL34ECTRQ4IJ0luEFFn0YQ17KqJPIR2FEFKEqwgfKnqSfPCtB4uQpCgJw3Joi8lWE91kX25ufmzu9Duy1fV6du+5c+sH427n/r/O7/9xz66OaITT6aypqKhoopQ26PX6PVgyrq6uFhsMBn08Hg/j6sO6KxqNvsXvd4WFhSMkB9DNzc2djcViH6lGQOdnOBxu6+/v3yniyCAi5PP5WgsKCnZj51vgIx9XIeNgLpBIJNgmjNXV1SV1dXU/+vr6YiTbsNlstUhJDxw5OKQElpaWusHMQfK/YTabGWNnWGBgw4dPB74XkWwC6SnHDkfxmVhcXGyFU72gqk5NwGQy5a2srJxGGoeT7FYpKlit1u1QmJClwDE5ObmfbBLMOdL4QW5bMSjcfMjrFOyIIh23SYZAlx1ntcWzjdEwxFVyuVyHqQpQyPeIRoCVDqqOyxsUl5eXbQKKFLu19Pb25okEA/FOEZvIAGPvXzOAtlNUEKFQ6AERBBrjqqhd1qFSdt6IKCFl34hGQOeViG10tGdNYXp6ulxEAbUwS9XalAPoFFH+AOWhXm80Gg+JGNbpdLfwcRKNgE4QlyOok7iaLEZOI6P0iVrYYMeiZMhut5eqsYdm6FLzg9L5zCgdUpFzKDkLBoN7kzIJv9/fohQUCndUyRGay8vmhEdJyOv1Hk3nAIV4EkYiMpXOdPKwtY8FruSPUOWIX6YzHolE2hVU0waFtHRlGhDbSRXPKOruOlUHNyisFyF1/rQBobKDvBtI5R2ewYWFhWtUEOuG3Xp2L6QNCBR+ki+iRZ2Dg4OlckOY0ueoRoDNm3I7zc3NBtTfiFwWJEQZQ4/lN9A5N+RG3G53HQKN0QyAlr/IYbpRLgdGv7LnTZt0EYXsGRgYKJHlvYqKT1su2IZkMekQlFUqg1gekbGxsTJElpBE+UKqhVPets0Gw4DSmJ2ZmdkltY0ALkllkMaGtRtIxfvUosfjqZUqQeg5zRLA/rCMedZxoeRth7RY2UGdsfNLFkwLzTJgs13qg/2ZZOuY8t1/F9FRRnSDE7S+Tq2hE7bSLKSKgwB79qX8oLPus5METqxl6ypsfn6+CQzdTf1mnUZzBMyhZ5LsXEFxb+jqNYyPjzdK8uugOQKrG2y4OLnxY0QNSN8BmmMgIyd4vrl/AnGo2kJyDLwlqRQWtlgs+RgFdpojIGW/qdbjMNJWKXpA1wJ01Beci2pIpsDcOE+zU+AB9vRnD1ayWUxNTRUiMFMmgbG3IriYabbfiqQAw/V4Bj1lL6IwZQOcANxIy3dce9izCW9Tdmix/wcmhNz3RLMpZAAAAABJRU5ErkJggg==`,
    playStation: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAAkCAYAAAAdFbNSAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAARWSURBVHgB7ZhdaFxFFMcnySbZJJvtbgIbMWmIiHkISpUIyhprQlH8wjcV9KF98KVCLCIiCMIKomAVWnwQEdSCQetDKKjFUGHTLyg0oaQNoc1u0k2bD5JssrtJyNcme/ub7W67vbk3mZs06X3oH4a5986Zuf9z5syZOSPEFhGLxX5JJpNnZ2dnj2qa1kzxCLtjbm7uLy0HKJBcXl4+FY1GPxofH39c2BF60nqgwzVkvh8dHW0UdsFGpHOxuro6SLWfbnliC8gXO4j8/PzHqH6D+CDKvic2iW0lLa1LdZQS0TXVlZWVtdEcEA8C67nHysrKMSlDhPHwGjOSmZ+f/1RYxLZauqCg4LqsvV5vHOU6jWRKSkq+DYVCDcICdsynXS5Xwqyturr6oLCAHV2IZnA6ne9bkbcF6by8PG9vb+8jqvK2IC2B3ytv/7YhXVxcvFtV1jakidspVVnbkOaUOK0qaxvS/f39YVVZW5BmY+xsamqaVZW3BelwOPydFXk7kP6yvr7+XysdHMIiMunUfg5DbxYWFr6s2o8N5MDIyEi7z+drdjgcXj4lFhcX2zl7nBHbAUl0amrqXYj+n3OCS8q2DZKAgNmYra2txbTXZcvQ0NCjQjE5MLV0Y2NjYVdX1wscKz/g9Y2KiopNJ6zT09O7sO5TZC77SktLny0qKnqSZ7ltO7MytbW1gtRsiccQszKeSCROciY5TfzunpiYEOXl5fJEaPyDmZmZF9H8SCqViq1jQWVL9/T0+MzO0iogSb46OTn58cLCgpyRe8mOjY0dROCi4lhBtD+gQlq7Pf2mIAmQeeMRNpdDzMiH1D9gkEkD0euUp9NkIboHqw5qGwC5c0zfF5ruXmMzpHGNGP2+YZ08r5/pYDDoWlpa+ttoML7/J2UcRIAT1HVGrsLgE2QfP+LXp/Dp87ltkjy+FxfqiEPyeGVl5Z+M2alvxCB7iSbvkCzIs7Xh+qHfzezPzXK33/WdAoGAMx6PvyKti9ZpwgqW9jDtr9N3zZ7Ahc5zjPMVxpnS1kcKt/kJpd3pjpFIxI8P3dRLoXmU6tfMjwMo0Zar4GZDXkdHx24s+gnjXdA2IMo/5lDqJM8vrTE7H+uGh4c/x7cvaYqwQpragzVbqYOy3zryKVlAkPoQs+o1cpN0nMY3I1Rfy9LX1/cEu5afGPkMMXIPC7CCuOrOUXCVbzd4vCwUIA0C4Sv4o0u+UxuKoUwYsm3d3d3H/X7/1WwDxpRZjbyGEDU1NXdJ56KhoSFEJcsxcZ+QJawnSoljgJ8h+w8bx9k1AsRltv63eZSz2iV1kN/vx4Hpolh7g2QKrD4P0T+w7L6WlhYfadZnRoQzaMYLdrGHyFSsJfvR8oFJD0LUYarD7FhysbwKqdekW+nEtIw/txFi29nSlUIlrlHq8XiKkF9xu913uG7p9tIMAwMD9VVVVW9BPsrrifSPrMX0NLh5cnNpuRfDJFln1zJr7yF2DLcAKP1Os+UbIRcAAAAASUVORK5CYII=`,
    nintendo: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAQCAYAAAAS7Y8mAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAFaSURBVHgBlZQxT8MwEIUvKBA1KCETWbMyMyIhOrOws7DQFUZWZhhgQGzALyiqYG/FgPgFICY6sAQJkm6JhAjPwpHcy5G6T/pk+2y/Xlz7iJiqqkrAAGTVtPp6/s6ITcC12sN9XG6KZgi+wBH41FP7YImaCsEe2MLeruM4Y5KEyRvwBjosfgXuhYxNDcw9C8x7B5yCDhaegUsQYfxDs7VpDlw2uZKm6Xscxz30D3TsFXzTbEXUknGtF6OfkV3GU3KlIP4EdSs2lCH6T0VRrHueR/Pov4yV+aMyVf2yLKWMz0EXXJBtxlxhGPIzzvGjh7o/wtftkuUZc/GMl+tHoduIb7DKmJq3YhEMYTpCuy1taBj7vi99hXTGCf29OlHcJA+CYFVYZ3OPJ23GD6DHn7Slbs0BPwr12lQReob5CdoPHV+jdo3BcesKXTZVMcpZkamLUN+IZbrEJtznF8Ma5NyNyqB8AAAAAElFTkSuQmCC`,
  },
  qa = {
    xbox: `clips.banner.xbox`,
    playStation: `clips.banner.playStation`,
    nintendo: `clips.banner.nintendo`,
  };
function Ja({ platforms: e, epicDisplayName: t }) {
  let { t: n } = w(`app`),
    i = n(`clips.banner.connectedAccount`);
  return (0, R.jsxs)(`section`, {
    className: Y.banner,
    "data-testid": S.clips.clippingBanner,
    children: [
      (0, R.jsx)(r, { as: `h3`, className: Y.bannerTitle, children: n(`clips.banner.title`) }),
      e.length === 0 &&
        (0, R.jsx)(r, { as: `p`, className: Y.bannerText, children: n(`clips.banner.noLinks`) }),
      (0, R.jsx)(r, {
        as: `p`,
        className: Y.bannerText,
        "data-testid": S.clips.clippingBannerCrossPlatform,
        children: n(`clips.banner.crossPlatform`),
      }),
      (0, R.jsxs)(`ul`, {
        className: Y.platforms,
        children: [
          e.map((e, t) =>
            (0, R.jsxs)(
              `li`,
              {
                className: Y.platform,
                "data-testid": S.clips.clippingBannerPlatform,
                "data-platform": e.kind,
                children: [
                  (0, R.jsx)(`img`, {
                    className: Y.platformIcon,
                    src: Ka[e.kind],
                    alt: n(qa[e.kind]),
                  }),
                  (0, R.jsx)(`span`, { children: e.displayName ?? i }),
                ],
              },
              t,
            ),
          ),
          (0, R.jsxs)(`li`, {
            className: Y.platform,
            "data-testid": S.clips.clippingBannerPlatform,
            "data-platform": `pc`,
            children: [
              (0, R.jsx)(xi, {
                className: Y.platformIcon,
                "aria-hidden": !1,
                "aria-label": n(`clips.banner.pc`),
                role: `img`,
              }),
              (0, R.jsx)(`span`, { children: t ?? i }),
            ],
          }),
        ],
      }),
      (0, R.jsx)(r, { as: `span`, className: Y.hint, children: n(`clips.banner.hint`) }),
    ],
  });
}
var Ya = 3e3,
  Xa = 30;
function Za({ alreadyShown: e, onShown: t }) {
  let { t: n } = w(`app`),
    [a, c] = (0, L.useState)(!1);
  return (
    (0, L.useEffect)(() => {
      if (e) return;
      let n = setTimeout(() => {
        c(!0), t();
      }, Ya);
      return () => clearTimeout(n);
    }, [e, t]),
    (0, R.jsx)(o, {
      isOpen: a,
      onClose: () => {},
      title: n(`clips.expiry.title`),
      showCloseButton: !1,
      variant: `v2`,
      titleGap: `sm`,
      size: `w472`,
      "data-testid": S.clips.expiryReminder,
      footer: (0, R.jsx)(s, {
        children: (0, R.jsx)(i, {
          type: `button`,
          variant: `primary`,
          onClick: () => c(!1),
          "data-testid": S.clips.expiryReminderOk,
          children: n(`clips.expiry.ok`),
        }),
      }),
      children: (0, R.jsx)(r, { as: `p`, children: n(`clips.expiry.body`, { count: Xa }) }),
    })
  );
}
function Qa({ count: e }) {
  let { t } = w(`app`);
  return e <= 0
    ? null
    : (0, R.jsxs)(`section`, {
        className: Y.processing,
        "data-testid": S.clips.processingBanner,
        children: [
          (0, R.jsx)(r, {
            as: `h3`,
            className: Y.bannerTitle,
            children: t(`clips.processingBanner.title`, { count: e }),
          }),
          (0, R.jsx)(r, {
            as: `p`,
            color: `secondary`,
            children: t(`clips.processingBanner.description`),
          }),
        ],
      });
}
async function $a({ originId: e, editor: t }) {
  let n = await F({
    kind: `saveEdit`,
    originId: e,
    startMs: t.startMs,
    endMs: t.endMs,
    annotations: t.stickers,
  });
  if (n.kind !== `edit`) throw new B(n.kind);
  return n.result;
}
function eo() {
  let e = j(),
    { t } = w(`app`),
    n = {
      category: `Clips.EditSaveFailed`,
      message: `saving a clip edit failed`,
      toast: t(`clips.editorSaveFailed`),
    };
  return k({
    mutationFn: $a,
    onSuccess: (t, r) => {
      switch (t.kind) {
        case `signedOut`:
          return I(e);
        case `failed`:
          return V(n, t.reason);
        case `saved`:
          e.invalidateQueries({ queryKey: z(r.accountId) });
          return;
        default:
          return t;
      }
    },
    onError: (e) => V(n, H(e), e),
  });
}
var to = (e, t) => ($(e) === `forbidden` ? `clips.forbidden` : t),
  $ = (e) => (e instanceof _n ? e.reason : void 0);
function no({
  className: e,
  title: t,
  reason: r,
  testId: a,
  retryTestId: o,
  disabled: s,
  onRetry: c,
}) {
  let { t: l } = w(`app`);
  return (0, R.jsx)(n, {
    className: e,
    status: `warning`,
    title: t,
    "data-testid": a,
    "data-reason": r,
    children: (0, R.jsx)(i, {
      size: `sm`,
      variant: `secondary`,
      "data-testid": o,
      disabled: s,
      onClick: c,
      children: l(`clips.retry`),
    }),
  });
}
var ro = {
  none: [`clips.empty`, `clips.emptyDescription`],
  unseen: [`clips.emptyUnseen`, `clips.emptyUnseenDescription`],
  favorites: [`clips.emptyFavorites`, `clips.emptyFavoritesDescription`],
  reels: [`clips.emptyReels`, `clips.emptyReelsDescription`],
  fortnite: [`clips.emptyFortnite`, `clips.emptyFortniteDescription`],
  rocketLeague: [`clips.emptyRocketLeague`, `clips.emptyRocketLeagueDescription`],
  combined: [`clips.emptyCombined`, `clips.emptyCombinedDescription`],
};
function io({ kind: e, onClear: t }) {
  let { t: n } = w(`app`),
    [a, o] = ro[e];
  return (0, R.jsxs)(`div`, {
    className: W.empty,
    "data-testid": S.clips.empty,
    "data-kind": e,
    children: [
      (0, R.jsx)(c, { title: n(a), description: n(o) }),
      e === `none` &&
        (0, R.jsx)(r, {
          as: `p`,
          className: W.emptyHint,
          "data-testid": S.clips.recordHint,
          children: n(`clips.recordHint`),
        }),
      e !== `none` &&
        (0, R.jsx)(i, {
          size: `sm`,
          variant: `secondary`,
          "data-testid": S.clips.clearFilters,
          onClick: t,
          children: n(`clips.clearFilters`),
        }),
    ],
  });
}
function ao({ root: e, active: t, pages: n, onVisible: r }) {
  let [i, a] = (0, L.useState)(null),
    o = (0, L.useRef)(r);
  return (
    (o.current = r),
    (0, L.useEffect)(() => {
      if (!i || !e || !t) return;
      let n = new IntersectionObserver(
        (e) => {
          e.some((e) => e.isIntersecting) && o.current();
        },
        { root: e, rootMargin: `400px` },
      );
      return n.observe(i), () => n.disconnect();
    }, [i, e, t, n]),
    (0, R.jsx)(`div`, { ref: a, className: W.sentinel, "aria-hidden": !0 })
  );
}
var oo = () => {};
function so(e) {
  let { accountId: t, scrollEl: n, nav: r, list: i, filter: a, selection: o, editing: s } = e,
    { t: c } = w(`app`),
    l = M((e) => e.ban),
    { clips: u, refreshFailed: d, refresh: f } = i;
  return l
    ? (0, R.jsx)($i, { mock: !0 })
    : s.clip
      ? (0, R.jsx)(
          co,
          { accountId: t, clip: s.clip, onClose: s.close, videoExpiresAt: i.videoExpiresAt },
          s.clip.id,
        )
      : (0, R.jsxs)(R.Fragment, {
          children: [
            d &&
              (0, R.jsx)(no, {
                className: W.refreshNotice,
                title: c(to(d, `clips.refreshFailed`)),
                reason: $(d),
                testId: S.clips.refreshError,
                retryTestId: S.clips.refreshRetry,
                disabled: u.isFetching,
                onRetry: () => void f(),
              }),
            (0, R.jsx)(fo, { accountId: t, list: i, filter: a.filter }),
            (0, R.jsx)(Qa, { count: i.processingCount }),
            (0, R.jsx)(lo, {
              accountId: t,
              list: i,
              filter: a,
              onOpen: r.openClip,
              selection: o.grid,
            }),
            (0, R.jsx)(uo, { list: i, scrollEl: n }),
            (0, R.jsx)(po, { accountId: t }),
            (0, R.jsx)(Va, {
              nav: r,
              accountId: t,
              familyOf: i.familyOf,
              videoExpiresAt: i.videoExpiresAt,
              onEdit: s.open,
            }),
            o.dialog &&
              (0, R.jsx)(Hn, {
                count: o.dialog.count,
                reelCount: o.dialog.reelCount,
                deleting: o.dialog.deleting,
                onCancel: o.dialog.cancel,
                onConfirm: o.dialog.confirm,
              }),
          ],
        });
}
function co({ accountId: e, clip: t, onClose: n, videoExpiresAt: r }) {
  let i = En(),
    a = eo();
  return (0, R.jsx)(si, {
    clip: t,
    mediaExpiresAt: r.get(t.id) ?? null,
    resign: i,
    onClose: n,
    saving: a.isPending,
    onSave: (r) =>
      a.mutate(
        { accountId: e, originId: t.originId, editor: r },
        {
          onSuccess: (e) => {
            e.kind === `saved` && n();
          },
        },
      ),
  });
}
function lo({
  accountId: e,
  list: { clips: t, visible: n, loaded: r, reelThumbnails: i },
  filter: { filter: a, setFilter: o },
  onOpen: s,
  selection: c,
}) {
  let { t: l } = w(`app`);
  if (M((e) => e.listLoading))
    return (0, R.jsx)(u, { sizeVar: `135px`, "data-testid": S.clips.loading });
  let d = !r && t.isError;
  return n.length === 0 && d
    ? (0, R.jsx)(`div`, {
        className: W.pageError,
        children: (0, R.jsx)(no, {
          title: l(to(t.error, `clips.listFailed`)),
          reason: $(t.error),
          testId: S.clips.listError,
          retryTestId: S.clips.listRetry,
          onRetry: () => void t.refetch(),
        }),
      })
    : n.length === 0
      ? t.isPending
        ? (0, R.jsx)(u, { sizeVar: `135px`, "data-testid": S.clips.loading })
        : !r || t.hasNextPage
          ? null
          : (0, R.jsx)(io, { kind: tt(a), onClear: () => o(Ge) })
      : (0, R.jsxs)(R.Fragment, {
          children: [
            d &&
              (0, R.jsx)(no, {
                className: W.refreshNotice,
                title: l(to(t.error, `clips.listFailed`)),
                reason: $(t.error),
                testId: S.clips.listErrorInline,
                retryTestId: S.clips.listErrorInlineRetry,
                disabled: t.isFetching,
                onRetry: () => void t.refetch(),
              }),
            (0, R.jsx)(zi, { clips: n, accountId: e, onOpen: s, reelThumbnails: i, selection: c }),
          ],
        });
}
function uo({ list: { clips: e, loaded: t, loadMore: n }, scrollEl: r }) {
  let { t: i } = w(`app`),
    a = M((e) => e.listLoading),
    { fetchNextPage: o } = e;
  return (0, R.jsxs)(R.Fragment, {
    children: [
      t &&
        e.hasNextPage &&
        !a &&
        (0, R.jsx)(ao, {
          root: r,
          active: n,
          pages: e.data?.pages.length ?? 0,
          onVisible: () => void o(),
        }),
      e.isFetchingNextPage &&
        (0, R.jsx)(`div`, {
          className: W.loadingMore,
          "data-testid": S.clips.loadingMore,
          children: (0, R.jsx)(l, {
            className: W.pullIndicator,
            "aria-label": i(`clips.loadingMore`),
          }),
        }),
      e.isFetchNextPageError &&
        (0, R.jsx)(no, {
          className: W.loadMoreNotice,
          title: i(`clips.loadMoreFailed`),
          reason: $(e.error),
          testId: S.clips.loadMoreError,
          retryTestId: S.clips.loadMoreRetry,
          onRetry: () => void o(),
        }),
    ],
  });
}
function fo({ accountId: e, list: { clips: t, visible: n, loaded: r }, filter: i }) {
  let a = D((e) => e.displayName),
    o = r && !t.isError && !t.hasNextPage,
    s = lt({ accountId: e, shown: n.length, complete: o, filter: i });
  return s ? (0, R.jsx)(Ja, { platforms: s, epicDisplayName: a }) : null;
}
function po({ accountId: e }) {
  let [t] = (0, L.useState)(() => M.getState().expiryReminder),
    n = Ie((e) => e.clipsExpiryReminderShown),
    r = Ie((e) => e.markClipsExpiryReminderShown);
  return Ie((e) => e.preferencesAccountId) === e
    ? (0, R.jsx)(Za, { alreadyShown: n && !t, onShown: t ? oo : r }, e)
    : null;
}
function mo(e) {
  let t = e.data?.kind;
  return t === `refused` || t === `unavailable` ? t : !e.data && e.isError ? `unavailable` : null;
}
function ho({ status: e }) {
  let { t } = w(`app`);
  if (ea()) return (0, R.jsx)($i, {});
  if (e.isPending) return (0, R.jsx)(u, { sizeVar: `135px`, "data-testid": S.clips.loading });
  let n = mo(e);
  return n
    ? (0, R.jsxs)(`div`, {
        className: W.signIn,
        children: [
          (0, R.jsx)(r, {
            as: `p`,
            "data-testid": S.clips.unavailable,
            "data-reason": n,
            children: t(n === `refused` ? `clips.unavailableRefused` : `clips.unavailable`),
          }),
          n === `unavailable` &&
            (0, R.jsx)(i, {
              size: `sm`,
              variant: `secondary`,
              "data-testid": S.clips.retryStatus,
              loading: e.isFetching,
              disabled: e.isFetching,
              onClick: () => void e.refetch(),
              children: t(`clips.retry`),
            }),
        ],
      })
    : null;
}
function go() {
  let { t: e } = w(`app`),
    { status: t } = re(),
    n = t.data?.kind === `signedIn` ? t.data : null,
    r = n?.accountId ?? null,
    i = Dn(r),
    { filter: a, setFilter: o, filtersOpen: s, setFiltersOpen: c } = i,
    [l, u] = (0, L.useState)(null),
    f = dt(r),
    p = f.clip !== null,
    {
      query: m,
      signedOut: h,
      tiles: g,
      listed: _,
      videoExpiresAt: v,
      reelThumbnails: y,
      unseenCount: b,
      refresh: x,
      refreshFailed: C,
      familyOf: T,
    } = Tn(r, i.query, l !== null || p),
    E = ut(r, x),
    D = (0, L.useMemo)(() => _.filter((e) => et(a, e)), [_, a]),
    O = m.data !== void 0 && !h,
    ee = Jt({ accountId: r, visible: D, familyOf: T, view: i }),
    k = On({ accountId: r, openId: l, setOpenId: u, tiles: g, listed: _, filter: a, clips: m }),
    A = (0, L.useMemo)(
      () => g.filter((e) => e.state === `processing` && e.kind !== `composite`).length,
      [g],
    ),
    te = m.hasNextPage && !m.isFetching && !m.isFetchNextPageError,
    [ne, j] = (0, L.useState)(null),
    M = {
      clips: m,
      visible: D,
      loaded: O,
      refreshFailed: C,
      refresh: E,
      loadMore: te,
      processingCount: A,
      reelThumbnails: y,
      videoExpiresAt: v,
      familyOf: T,
    };
  return (0, R.jsxs)(`div`, {
    className: W.clipsShell,
    children: [
      (0, R.jsxs)(`div`, {
        ref: j,
        className: W.clipsPage,
        "data-testid": S.clips.page,
        children: [
          (0, R.jsx)(d, {
            title: e(`clips.title`),
            rightSlot:
              n &&
              (0, R.jsx)(Fn, {
                view: i,
                selection: ee,
                fetching: m.isFetching,
                onRefresh: () => void E(),
                hidden: p,
              }),
          }),
          (0, R.jsx)(_o, {
            scrollEl: ne,
            onRefresh: E,
            enabled: n !== null && !m.isFetching && !p,
          }),
          n
            ? (0, R.jsx)(so, {
                accountId: n.accountId,
                scrollEl: ne,
                nav: k,
                list: M,
                filter: { filter: a, setFilter: o },
                selection: ee,
                editing: f,
              })
            : (0, R.jsx)(ho, { status: t }),
        ],
      }),
      n &&
        (0, R.jsx)(at, {
          isOpen: s && !p,
          onClose: () => c(!1),
          filter: a,
          unseenCount: b,
          onChange: o,
        }),
    ],
  });
}
function _o({ scrollEl: e, onRefresh: t, enabled: n }) {
  let { t: r } = w(`app`),
    [i, a] = (0, L.useState)(!1),
    o = Nn(
      e,
      () => {
        a(!0), t().finally(() => a(!1));
      },
      n,
    );
  return o === 0 && !i
    ? null
    : (0, R.jsx)(`div`, {
        className: W.pull,
        style: { height: i ? 64 : o },
        "data-testid": S.clips.pullRefresh,
        "data-state": i ? `refreshing` : o >= 64 ? `ready` : `pulling`,
        children: (0, R.jsx)(l, {
          className: W.pullIndicator,
          value: i ? void 0 : Math.min(100, (o / 64) * 100),
          "aria-label": r(`clips.refresh`),
        }),
      });
}
export { go as ClipsPage };
//# sourceMappingURL=ClipsPage.js.map
