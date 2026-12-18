import { r as e } from "./rolldown-runtime.js";
import {
  A as t,
  B as n,
  F as r,
  I as i,
  M as a,
  O as o,
  P as s,
  R as c,
  b as l,
  v as u,
} from "./eds.js";
import { t as d } from "./PageHeader.js";
import {
  B as f,
  _t as p,
  bt as m,
  di as h,
  fi as g,
  pi as _,
  st as v,
  vt as y,
  xt as b,
  yt as x,
} from "./main.js";
import { C as S, S as ee, l as C, n as w, u as te } from "./global.js";
import { B as T, r as E } from "./EdsViewModeSelect.js";
import {
  I as D,
  Rt as O,
  d as ne,
  et as k,
  ht as re,
  nt as ie,
  pt as A,
  tt as ae,
  wt as j,
} from "./notificationStore.js";
import { a as M, i as N, n as oe, r as P, t as F } from "./usePostpartyAuth.js";
import {
  a as se,
  d as ce,
  f as le,
  h as ue,
  i as de,
  l as fe,
  m as pe,
  n as me,
  o as I,
  p as he,
  u as ge,
} from "./clipsQueryKeys.js";
import { Ft as _e, It as ve, Pt as ye } from "./useLaunchArgsPreview.js";
import { n as be } from "./bindings.js";
import { n as xe, r as Se } from "./unwrapResult.js";
import {
  Et as Ce,
  F as we,
  Ft as Te,
  I as Ee,
  Mt as De,
  Nt as Oe,
  Rt as ke,
  Tt as Ae,
  b as je,
  f as Me,
  ft as Ne,
  j as Pe,
  n as Fe,
  wt as Ie,
  y as Le,
  zt as Re,
} from "./icons.js";
import { t as ze } from "./busyButtonProps.js";
import { t as Be } from "./clipsBanNotice.js";
import { n as Ve } from "./nativeDialog.js";
import { r as He } from "./uiStore.js";
var Ue = class extends re {
  constructor(e, t) {
    super(e, t);
  }
  bindMethods() {
    super.bindMethods(),
      (this.fetchNextPage = this.fetchNextPage.bind(this)),
      (this.fetchPreviousPage = this.fetchPreviousPage.bind(this));
  }
  setOptions(e) {
    super.setOptions({ ...e, behavior: ve() });
  }
  getOptimisticResult(e) {
    return (e.behavior = ve()), super.getOptimisticResult(e);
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
      hasNextPage: ye(t, n.data),
      hasPreviousPage: _e(t, n.data),
      isFetchNextPageError: l,
      isFetchingNextPage: u,
      isFetchPreviousPageError: d,
      isFetchingPreviousPage: f,
      isRefetchError: s && !l && !d,
      isRefetching: a && !u && !f,
    };
  }
};
function We(e, t) {
  return ie(e, Ue, t);
}
var L = e(S(), 1),
  Ge = `/assets/fortnite_logo.png`,
  Ke = `/assets/rocket_league_logo.png`,
  qe = { optionText: `AQTxiAPh`, oneColumn: `nmxLb-j5`, gameLogo: `fkHIEr-u`, count: `_0U8PWwyV` },
  Je = `e6bcca5b37d0457ca881aec508205542`,
  Ye = `prod-fn`,
  Xe = [`fortnite`, `rocketLeague`],
  Ze = { favorites: !1, unseen: !1, reels: !1, games: [] },
  Qe = (e) => (e.games.length === Xe.length ? [] : e.games),
  $e = (e) => [e.favorites, e.unseen, e.reels].filter(Boolean).length + e.games.length,
  et = (e) => [e.favorites, e.unseen, e.reels].filter(Boolean).length + Qe(e).length,
  tt = (e) => et(e) > 0;
function nt(e, t) {
  let n = e.games.includes(t)
    ? e.games.filter((e) => e !== t)
    : Xe.filter((n) => n === t || e.games.includes(n));
  return { ...e, games: n };
}
var rt = (e) => e.state === `ready` && !e.viewed && e.kind !== `composite`;
function it(e) {
  let t = Qe(e);
  return {
    favorite: e.favorites,
    unseen: e.unseen,
    productId: t.length === 1 && t[0] === `rocketLeague` ? Je : null,
    reels: e.reels,
  };
}
function at(e, t) {
  return e === `fortnite` ? t === `` || t === Ye : t === Je;
}
function ot(e, t) {
  let n = Qe(e);
  return (
    (!e.favorites || t.favorite) &&
    (!e.unseen || (!t.viewed && t.kind !== `composite`)) &&
    (!e.reels || t.kind === `composite`) &&
    (n.length === 0 || n.some((e) => at(e, t.productId)))
  );
}
function st(e) {
  return tt(e)
    ? et(e) > 1
      ? `combined`
      : e.unseen
        ? `unseen`
        : e.favorites
          ? `favorites`
          : e.reels
            ? `reels`
            : (Qe(e)[0] ?? `none`)
    : `none`;
}
var ct = (e) => (e > 9 ? `9+` : String(e)),
  R = ee(),
  lt = { fortnite: `clips.gameFortnite`, rocketLeague: `clips.gameRocketLeague` },
  ut = { fortnite: Ge, rocketLeague: Ke };
function dt({ isOpen: e, onClose: t, filter: n, unseenCount: r, onChange: i }) {
  let { t: a } = T(`app`),
    [o, s] = (0, L.useState)(() => new Set()),
    c = (0, L.useRef)(null),
    l = (0, L.useRef)(null),
    u = x({ isOpen: e, closeRef: l, panelRef: c }),
    d = (e) => {
      u(e), t();
    };
  y({ isOpen: e, onClose: d, panelRef: c });
  let p = [
    {
      id: `show`,
      title: a(`clips.filterShow`),
      options: [
        {
          key: `favorites`,
          label: a(`clips.filterFavorites`),
          checked: n.favorites,
          onChange: () => i({ ...n, favorites: !n.favorites }),
          testId: w.clips.filterFavorites,
        },
        {
          key: `unseen`,
          label: (0, R.jsxs)(R.Fragment, {
            children: [
              a(`clips.filterUnseen`),
              (0, R.jsx)(`span`, {
                className: qe.count,
                "data-testid": w.clips.filterUnseenCount,
                children: ct(r),
              }),
            ],
          }),
          checked: n.unseen,
          onChange: () => i({ ...n, unseen: !n.unseen }),
          testId: w.clips.filterUnseen,
        },
        {
          key: `reels`,
          label: a(`clips.filterReels`),
          checked: n.reels,
          onChange: () => i({ ...n, reels: !n.reels }),
          testId: w.clips.filterReels,
        },
      ],
    },
    {
      id: `game`,
      title: a(`clips.filterGame`),
      options: Xe.map((e) => ({
        key: e,
        game: e,
        label: (0, R.jsxs)(R.Fragment, {
          children: [
            (0, R.jsx)(`span`, {
              className: qe.gameLogo,
              style: { "--game-logo": `url(${ut[e]})` },
              "data-testid": w.clips.filterGameLogo,
              "aria-hidden": !0,
            }),
            a(lt[e]),
          ],
        }),
        checked: n.games.includes(e),
        onChange: () => i(nt(n, e)),
        testId: w.clips.filterGame,
      })),
    },
  ];
  return (0, R.jsxs)(`aside`, {
    ref: c,
    className: `${f.panel} ${e ? f.panelOpen : ``}`,
    "aria-label": a(`clips.filterPanel`),
    "aria-hidden": !e,
    inert: !e,
    "data-testid": w.clips.filterPanel,
    children: [
      (0, R.jsxs)(`div`, {
        className: f.header,
        children: [
          (0, R.jsx)(`span`, { className: f.headerTitle, children: a(`clips.filters`) }),
          (0, R.jsxs)(`div`, {
            className: f.headerActions,
            children: [
              (0, R.jsx)(`button`, {
                type: `button`,
                className: f.clearButton,
                "data-testid": w.clips.filterClear,
                disabled: $e(n) === 0,
                onClick: () => i(Ze),
                children: a(`clips.filterClear`),
              }),
              (0, R.jsx)(`button`, {
                type: `button`,
                ref: l,
                className: f.closeButton,
                "data-testid": w.clips.filterClose,
                "aria-label": a(`clips.filterClose`),
                onClick: () => d(`close`),
                children: (0, R.jsx)(Fe, { width: 16, height: 16, "aria-hidden": `true` }),
              }),
            ],
          }),
        ],
      }),
      (0, R.jsx)(`div`, { className: f.divider }),
      p.map((e) => {
        let t = !o.has(e.id);
        return (0, R.jsxs)(
          `div`,
          {
            children: [
              (0, R.jsxs)(`button`, {
                type: `button`,
                className: f.sectionHeader,
                "aria-expanded": t,
                onClick: () =>
                  s((t) => {
                    let n = new Set(t);
                    return n.delete(e.id) || n.add(e.id), n;
                  }),
                children: [
                  (0, R.jsx)(`span`, { className: f.sectionLabel, children: e.title }),
                  (0, R.jsx)(De, {
                    width: 20,
                    height: 20,
                    className: `${f.sectionChevron} ${t ? `` : f.sectionChevronCollapsed}`,
                  }),
                ],
              }),
              (0, R.jsx)(`div`, {
                className: `${f.sectionContent} ${t ? f.sectionContentOpen : ``}`,
                children: (0, R.jsx)(`div`, {
                  className: f.sectionContentInner,
                  children: (0, R.jsx)(`div`, {
                    className: `${f.optionsGrid} ${t ? f.optionsGridVisible : ``} ${e.id === `game` ? qe.oneColumn : ``}`,
                    children: e.options.map((e) =>
                      (0, R.jsxs)(
                        `label`,
                        {
                          className: f.checkboxLabel,
                          children: [
                            (0, R.jsx)(`input`, {
                              type: `checkbox`,
                              className: f.checkbox,
                              checked: e.checked,
                              onChange: e.onChange,
                              "data-testid": e.testId,
                              "data-game": e.game,
                            }),
                            (0, R.jsx)(`span`, {
                              className: `${f.checkboxText} ${qe.optionText}`,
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
              (0, R.jsx)(`div`, { className: f.divider }),
            ],
          },
          e.id,
        );
      }),
    ],
  });
}
var ft = [
    { kind: `xbox`, displayName: `MockXboxPlayer` },
    { kind: `playStation`, displayName: `MockPSNPlayer` },
    { kind: `nintendo`, displayName: null },
  ],
  pt = (e) => [...de, e];
function mt(e, t) {
  return ae({
    queryKey: pt(e),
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
function ht({ accountId: e, shown: t, complete: n, filter: r }) {
  let i = t === 0 && n && st(r) === `none`,
    a = M((e) => e.consoles),
    o = mt(e, i && !a),
    s = a ? ft : (o.data?.platforms ?? null);
  return i ? s : null;
}
function gt(e, t) {
  let n = A();
  return () => (n.invalidateQueries({ queryKey: pt(e) }), t());
}
var _t = (e) => e.kind !== `composite` && e.state === `ready`;
function vt(e, t) {
  return e.includes(t.id)
    ? e.filter((e) => e !== t.id)
    : !_t(t) || e.length >= 5
      ? e
      : [...e, t.id];
}
function yt(e, t, n) {
  if (t === n || t < 0 || n < 0 || t >= e.length || n >= e.length) return e;
  let r = [...e],
    [i] = r.splice(t, 1);
  return r.splice(n, 0, i), r;
}
var bt = (e) => e.filter(_t).length >= 2,
  xt = (e) => e.length >= 2 && e.length <= 5;
function St(e) {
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
function Ct(e, t) {
  return e.flatMap(({ clips: e }) =>
    e.flatMap((e) => (e.originId === t && e.id !== t ? [e.id] : [])),
  );
}
function wt(e, t) {
  let n = new Set([t, ...Ct(e, t)]);
  return e.flatMap(({ clips: e }) =>
    e.flatMap((e) => (e.kind === `composite` && e.subEntryIds.some((e) => n.has(e)) ? [e.id] : [])),
  );
}
var Tt = (e, t) => ({ editIds: Ct(e, t), reelIds: wt(e, t) }),
  Et = new WeakMap();
function Dt(e, t) {
  return Et.get(e)?.get(t);
}
function Ot(e, t, n) {
  let r = ue(Et, { queryClient: e, accountId: t, create: () => new Set() });
  for (let e of n) r.add(e);
}
var kt = (e, t, n) => Dt(e, t)?.has(n) ?? !1,
  At = (e, t) => (Dt(e, t)?.size ?? 0) > 0,
  z = (e) => [...me, e];
function jt(e, t, n) {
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
function Mt(e, t, n) {
  jt(e, t, (e) => e.map(n));
}
function Nt(e, t, n) {
  Pt(e, t, [n]);
}
function Pt(e, t, n) {
  let r = new Set(n);
  jt(e, t, (e) => e.filter((e) => !r.has(e.originId)));
}
function Ft(e) {
  return (0, L.useCallback)((t) => Tt(e, t), [e]);
}
function It(e, t) {
  let n = A();
  (0, L.useEffect)(() => {
    if (e === null || !At(n, e)) return;
    let r = (t) => kt(n, e, t),
      i = new Set();
    for (let { clips: e } of t) for (let t of e) (r(t.originId) || r(t.id)) && i.add(t.originId);
    for (let t of i) Nt(n, e, t);
  }, [e, t, n]);
}
function Lt(e, t) {
  let n = A();
  (0, L.useEffect)(() => {
    if (e === null) return;
    let r = ce(n, e);
    if (r.size === 0) return;
    let i = (e) => {
      let t = r.get(e.originId);
      return t !== void 0 && t !== e.favorite;
    };
    t.some(({ clips: e }) => e.some(i)) &&
      Mt(n, e, (e) => {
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
  C(`warn`, e, t, { ...(i === void 0 ? {} : O(i)), context: { reason: r } }),
    ne.getState().addToast(n, `error`);
}
function H(e) {
  return e instanceof B ? `answered ${e.kind}` : `ipc`;
}
async function Rt({ originId: e, favorite: t, meta: n }) {
  let r = await F({
    kind: `updateClip`,
    originId: e,
    favorite: t,
    viewed: null,
    removeExpiration: null,
    meta: n,
  });
  if (r.kind !== `update`) throw new B(r.kind);
  return r.result;
}
function zt() {
  let e = A(),
    { t } = T(`app`),
    n = {
      category: `Clips.FavoriteFailed`,
      message: `changing a clip's favorite failed`,
      toast: t(`clips.favoriteFailed`),
    };
  return k({
    mutationFn: Rt,
    onSuccess: (t, r) => {
      switch (t.kind) {
        case `signedOut`:
          return I(e);
        case `failed`:
          return V(n, t.reason);
        case `updated`:
          return Bt(e, r);
        default:
          return t;
      }
    },
    onError: (e) => V(n, H(e), e),
  });
}
function Bt(e, t) {
  let { accountId: n, originId: r, favorite: i } = t;
  N(r) || pe(e, t), Mt(e, n, (e) => (e.originId === r ? { ...e, favorite: i } : e));
}
async function Vt({ originId: e, editIds: t, reelIds: n, meta: r }) {
  let i = await F({ kind: `deleteClip`, originId: e, editIds: t, reelIds: n, meta: r });
  if (i.kind !== `delete`) throw new B(i.kind);
  return i.result;
}
function Ht(e, { accountId: t, originId: n, reelIds: r }, i) {
  let a = new Set(i),
    o = [n, ...r.filter((e) => !a.has(e))];
  Ot(
    e,
    t,
    o.filter((e) => !N(e)),
  );
  for (let n of o) Nt(e, t, n);
}
function Ut() {
  let e = A(),
    { t } = T(`app`),
    n = {
      category: `Clips.DeleteFailed`,
      message: `deleting a clip failed`,
      toast: t(`clips.deleteFailed`),
    };
  return k({
    mutationFn: Vt,
    onSuccess: (t, r) => {
      switch (t.kind) {
        case `signedOut`:
          return I(e);
        case `failed`:
          return V(n, t.reason);
        case `deleted`:
          return Ht(e, r, t.failedReelIds);
        default:
          return t;
      }
    },
    onError: (e) => V(n, H(e), e),
  });
}
async function Wt({ groups: e }) {
  let t = await F({ kind: `deleteClips`, groups: e });
  if (t.kind !== `deleteMany`) throw new B(t.kind);
  return t.result;
}
function Gt(e, { accountId: t, groups: n }) {
  let r = [...new Set(n.flatMap(({ originId: e, reelIds: t }) => [e, ...t]))];
  Ot(
    e,
    t,
    r.filter((e) => !N(e)),
  ),
    Pt(e, t, r);
}
function Kt() {
  let e = A(),
    { t } = T(`app`),
    n = {
      category: `Clips.BulkDeleteFailed`,
      message: `deleting clips together failed`,
      toast: t(`clips.deleteManyFailed`),
    };
  return k({
    mutationFn: Wt,
    onSuccess: (t, r) => {
      switch (t.kind) {
        case `signedOut`:
          return I(e);
        case `failed`:
          return V(n, t.reason);
        case `deleted`:
          return Gt(e, r);
        default:
          return t;
      }
    },
    onError: (e) => V(n, H(e), e),
  });
}
var qt = new WeakMap(),
  Jt = (e, t) => ue(qt, { queryClient: e, accountId: t, create: () => new Set() }),
  Yt = (e) => !e.viewed || e.expiresAt !== null;
function Xt(e) {
  let t = A(),
    n = (0, L.useCallback)(
      (n) => {
        if (e === null || !Yt(n)) return;
        let r = n.originId;
        N(r) || Jt(t, e).add(r),
          N(r)
            ? M.getState().patchMockClip(r, { viewed: !0, expiresAt: null })
            : Mt(t, e, (e) => (e.originId === r ? { ...e, viewed: !0, expiresAt: null } : e));
        let i = (e, t) =>
          C(`warn`, `Clips.MarkViewedFailed`, `marking a clip viewed failed`, {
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
        let i = Jt(t, e);
        for (let e of r) i.has(e.originId) && Yt(e) && n(e);
      },
      [e, n, t],
    ),
  };
}
async function Zt({ entryIds: e }) {
  let t = await F({ kind: `createReel`, entryIds: e });
  if (t.kind !== `reelCreated`) throw new B(t.kind);
  return t.result;
}
function Qt(e) {
  let t = A(),
    { t: n } = T(`app`),
    r = {
      category: `Clips.ReelCreateFailed`,
      message: `creating a highlight reel failed`,
      toast: n(`clips.reelCreateFailed`),
    };
  return k({
    mutationFn: Zt,
    onSuccess: (n, i) => {
      switch (n.kind) {
        case `signedOut`:
          return I(t);
        case `failed`:
          return V(r, n.reason);
        case `created`:
          return e(n.reelId, i);
        default:
          return n;
      }
    },
    onError: (e) => V(r, H(e), e),
  });
}
function $t(e) {
  let [t, n] = (0, L.useState)(!1),
    [r, i] = (0, L.useState)(null),
    [a, o] = (0, L.useState)(e),
    s = a !== e;
  return (
    s && (o(e), n(!1), i(null)),
    {
      accountId: e,
      building: !s && t,
      startBuilding: () => n(!0),
      stopBuilding: () => n(!1),
      open: s ? null : r,
      setOpen: i,
    }
  );
}
function en({ panels: e, tiles: t, refresh: n }) {
  let [r, i] = (0, L.useState)(() => new Set()),
    { markViewed: a } = Xt(e.accountId),
    o = (0, L.useRef)({ tiles: t, accountId: e.accountId });
  (0, L.useLayoutEffect)(() => {
    o.current = { tiles: t, accountId: e.accountId };
  }, [t, e.accountId]);
  let s = Qt((t, r) => {
      if (r.accountId !== o.current.accountId)
        C(
          `debug`,
          `Clips.ReelCreatedForOtherAccount`,
          `reel created for an account no longer shown`,
        );
      else {
        for (let e of r.entryIds) {
          let t = o.current.tiles.find((t) => t.id === e);
          t && a(t);
        }
        i((e) => new Set(e).add(t)), e.stopBuilding(), n();
      }
    }),
    c = (0, L.useRef)(null),
    l = (t) => {
      let { accountId: n } = e;
      if (n === null || c.current === n) return;
      c.current = n;
      let r = { accountId: n, entryIds: t };
      s.mutate(r, {
        onSettled: () => {
          c.current = null;
        },
      });
    },
    u = (0, L.useCallback)(
      (e) =>
        i((t) => {
          let n = new Set(t);
          return n.delete(e), n;
        }),
      [],
    ),
    { setOpen: d } = e,
    f = (0, L.useCallback)((e, t) => d({ id: e.id, src: t }), [d]),
    p = (0, L.useMemo)(() => ({ autoCompose: r, onAutoComposed: u, onOpen: f }), [r, u, f]),
    m = tn(e.open, t);
  return (
    e.open !== null && m === null && d(null),
    {
      ...e,
      creating: s.isPending && s.variables?.accountId === e.accountId,
      create: l,
      grid: p,
      openReel: m,
      closeReel: () => d(null),
    }
  );
}
function tn(e, t) {
  let n = e ? t.find((t) => t.id === e.id) : void 0;
  return e && n ? { ...n, state: `ready`, videoUrl: e.src } : null;
}
var U = (e) => ({ productId: e.productId, gamePlatform: e.gamePlatform }),
  nn = (e) => e.kind === `composite`,
  rn = (e) => (nn(e) ? e.id : e.originId);
function an(e, t) {
  let n = rn(t),
    r = new Set(e);
  return r.delete(n) || r.add(n), r;
}
function on(e, t) {
  return t.filter((t) => e.has(rn(t)));
}
function sn(e, t) {
  return e.map((e) =>
    nn(e)
      ? { originId: e.id, editIds: [], reelIds: [], meta: U(e) }
      : { originId: e.originId, ...t(e.originId), meta: U(e) },
  );
}
function cn(e, t) {
  let n = new Set(e.filter(nn).map((e) => e.id));
  return [...new Set(e.filter((e) => !nn(e)).flatMap((e) => t(e.originId).reelIds))].filter(
    (e) => !n.has(e),
  ).length;
}
function ln(e, t, n) {
  return n === null || e.length === 0
    ? null
    : {
        accountId: n,
        groups: sn(e, t),
        count: e.length,
        reelCount: cn(e, t),
        token: Symbol(`batch`),
      };
}
var un = (e) => ({ accountId: e, selecting: !1, picked: new Set(), asked: null });
function dn({ accountId: e, visible: t, familyOf: n, view: r }) {
  let [i, a] = fn(e),
    o = pn(i.asked, a),
    s = i.asked !== null,
    c = (0, L.useMemo)(() => on(i.picked, t), [i.picked, t]),
    l = (0, L.useCallback)(() => a((e) => un(e.accountId)), [a]),
    u = (0, L.useCallback)((e) => a((t) => ({ ...t, picked: an(t.picked, e) })), [a]);
  mn(i.selecting && !s, l);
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
      let t = ln(c, n, e);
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
function fn(e) {
  let [t, n] = (0, L.useState)(() => un(e));
  if (t.accountId !== e) {
    let t = un(e);
    return n(t), [t, n];
  }
  return [t, n];
}
function pn(e, t) {
  let n = Kt(),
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
                    ? un(t.accountId)
                    : { ...t, asked: null }
                  : t,
              ),
          },
        ));
    },
  };
}
function mn(e, t) {
  (0, L.useEffect)(() => {
    if (!e) return;
    let n = (e) => {
      e.key !== `Escape` || e.defaultPrevented || b() || (e.preventDefault(), t());
    };
    return (
      document.addEventListener(`keydown`, n), () => document.removeEventListener(`keydown`, n)
    );
  }, [e, t]);
}
var hn = (e, t) => (e.createdAt === t.createdAt ? e.id > t.id : e.createdAt > t.createdAt);
function gn(e) {
  let t = new Map(),
    n = new Map(),
    r = new Map();
  for (let i of e)
    for (let e of i.clips) {
      r.set(e.id, e), e.id === e.originId && t.set(e.id, { clip: e, expiresAt: i.mediaExpiresAt });
      let a = n.get(e.originId);
      (!a || hn(e, a)) && n.set(e.originId, e);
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
              productId: r.productId || o.productId,
              gamePlatform: r.gamePlatform || o.gamePlatform,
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
  i.sort((e, t) => (hn(e, t) ? -1 : 1));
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
var _n = 6e4,
  vn = 60 * _n,
  yn = 24 * vn,
  bn = [`queued`, `processing`, `pendingModeration`, `blocked`, `unknown`],
  xn = (e) =>
    e.kind === `simple` &&
    e.id === e.originId &&
    e.state === `ready` &&
    e.videoUrl !== null &&
    e.thumbnailUrl !== null;
function Sn(e) {
  let t = null;
  for (let n of e) {
    let e = n.clips[0];
    e && xn(e) && (!t || e.createdAt > (t.clips[0]?.createdAt ?? 0)) && (t = n);
  }
  return t;
}
var Cn = (e) => e?.split(`?`)[0] ?? null;
function wn(e, t) {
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
    i = (e) => t - e * _n,
    a = Math.min(5e3, n.originDurationMs ?? 5e3);
  return [
    r(`basic`, { createdAt: t }),
    ...[`new`, `ready`, `fails`].map((e, i) =>
      r(`reel-${e}`, {
        kind: `composite`,
        subEntryIds: [n.id, `${P}unseen`, `${P}favorite`],
        state: `processing`,
        thumbnailUrl: null,
        videoUrl: null,
        durationMs: null,
        originDurationMs: null,
        eventType: null,
        expiresAt: null,
        createdAt: t - (i + 1) * 1e4,
        localThumbnailUrl: e === `ready` ? n.thumbnailUrl : null,
      }),
    ),
    ...bn.map((e, t) =>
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
      thumbnailUrl: Cn(n.thumbnailUrl),
      videoUrl: Cn(n.videoUrl),
      createdAt: i(8),
    }),
    r(`unseen`, { expiresAt: t + 30 * yn, createdAt: i(9) }),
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
    r(`expiry-warning`, { createdAt: i(15), expiresAt: t + 4 * yn }),
    r(`expiry-urgent`, { createdAt: i(16), expiresAt: t + yn }),
    r(`expiry-today`, { createdAt: i(17), expiresAt: t + 2 * vn }),
  ].map((t) => ({ clips: [t], nextCursor: null, mediaExpiresAt: e.mediaExpiresAt }));
}
function Tn(e, t) {
  return e.flatMap((e) => {
    let n = e.clips[0],
      r = n && t[n.id];
    if (!n || !r) return [e];
    if (r.deleted) return [];
    let { deleted: i, ...a } = r;
    return [{ ...e, clips: [{ ...n, ...a }] }];
  });
}
var En = {
    basic: `basic`,
    "reel-new": `reelNew`,
    "reel-ready": `reelReady`,
    "reel-fails": `reelFails`,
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
  Dn = { "expiry-warning": 10 * yn, "expiry-urgent": 10 * yn, "expiry-today": 8712e5 };
function On(e) {
  let t = e.id.startsWith(`mock-`) ? Dn[e.id.slice(P.length)] : void 0;
  return t === void 0 || e.expiresAt === null ? e : { ...e, createdAt: e.expiresAt - t };
}
function kn(e) {
  if (!e.originId.startsWith(`mock-`)) return null;
  let t = e.originId.slice(P.length);
  return t in En ? En[t] : null;
}
function An(e) {
  let t = null,
    n = null,
    r = async () => {
      let n = e();
      t = n;
      try {
        await n;
      } finally {
        t === n && (t = null);
      }
    };
  return () =>
    n || (t ? ((n = t.catch(() => !1).then((e) => ((n = null), e ? r() : void 0))), n) : r());
}
var jn = (e, t) => [...z(e), t],
  Mn = { favorite: !1, unseen: !1, productId: null, reels: !1 },
  Nn = { ...Mn, unseen: !0 };
function Pn(e, t) {
  let n = e.getQueryState(t)?.dataUpdatedAt;
  e.setQueryData(
    t,
    (e) => e && { pages: e.pages.slice(0, 1), pageParams: e.pageParams.slice(0, 1) },
    { updatedAt: n },
  );
}
var Fn = class extends Error {
  reason;
  constructor(e) {
    super(`postparty listClips failed: ${e}`), (this.reason = e);
  }
};
async function In(e, t) {
  let n = await F({ kind: `listClips`, cursor: e, filter: t });
  if (n.kind !== `clips`)
    throw (
      (C(`error`, `Clips.UnexpectedReply`, `postparty listClips answered ${n.kind}`),
      Error(`postparty listClips answered ${n.kind}`))
    );
  if (n.result.kind === `failed`) throw new Fn(n.result.reason);
  return n.result;
}
async function Ln({ client: e, accountId: t, cursor: n, filter: r }) {
  let i = le(),
    a = await In(n, r);
  if (t !== null && a.kind === `loaded`) {
    let n = new Set(a.page.clips.map((e) => e.originId));
    he(e, { accountId: t, mark: i, originIds: n });
  }
  return a;
}
function Rn(e, t) {
  return {
    queryKey: jn(e ?? ``, t),
    queryFn: ({ pageParam: n, client: r }) => Ln({ client: r, accountId: e, cursor: n, filter: t }),
    initialPageParam: null,
    getNextPageParam: (e) => (e.kind === `loaded` ? (e.page.nextCursor ?? void 0) : void 0),
    enabled: e !== null,
    staleTime: 1 / 0,
    refetchOnWindowFocus: !1,
    retry: !1,
    meta: { errorReported: !0 },
  };
}
async function zn({ queryClient: e, shown: t, refetch: n, setRefreshFailed: r }) {
  let { accountId: i, key: a, sideKey: o } = t.current,
    s = j(a),
    c = j(o),
    l = e.getQueryData(a),
    u = e.getQueryState(a)?.dataUpdatedAt;
  r(null), Pn(e, a);
  let [d] = await Promise.all([
    n(),
    c === s
      ? null
      : (async () => {
          Pn(e, o), await e.refetchQueries({ queryKey: o, exact: !0 });
          let t = e.getQueryState(o)?.error;
          t &&
            C(`debug`, `Query.FetchFailed`, `the Unseen list's refresh failed`, {
              ...O(t),
              context: { list: `unseen`, reason: t instanceof Fn ? t.reason : `other` },
            });
        })(),
  ]);
  if (d.isError)
    return r({ key: s, error: d.error }), l && e.setQueryData(a, l, { updatedAt: u }), !1;
  let f = new Set([s, c, j(t.current.key), j(t.current.sideKey)]);
  return e.removeQueries({ queryKey: z(i ?? ``), predicate: (e) => !f.has(e.queryHash) }), !0;
}
function Bn(e) {
  let t = A(),
    n = (0, L.useRef)({ datas: [], entries: { pages: [], refreshAt: null } }),
    r = (0, L.useRef)(new Map()),
    i = (0, L.useCallback)(
      (n) => {
        let r = j(z(e ?? ``)).slice(0, -1);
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
function Vn(e) {
  let t = M((e) => e.clips),
    n = M((e) => e.clipsOnAt),
    r = M((e) => e.mockClipState),
    i = (0, L.useMemo)(() => (t ? Sn(e) : null), [t, e]),
    a = (0, L.useMemo)(() => (i ? wn(i, n) : []), [i, n]),
    o = i?.clips[0]?.videoUrl ?? null;
  return (
    (0, L.useEffect)(() => M.setState({ reelVideoUrl: o }), [o]),
    (0, L.useMemo)(() => (a.length > 0 ? [...Tn(a, r), ...e] : e), [a, r, e])
  );
}
function Hn({ refresh: e, failed: t, refreshAt: n, keyHash: r, viewerOpen: i, isFetching: a }) {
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
function Un(e, t = Mn, n = !1) {
  let r = A(),
    i = jn(e ?? ``, t),
    a = We(Rn(e, t)),
    o = We(Rn(e, Nn)),
    s = [a.data, o.data].some((e) => e?.pages.some((e) => e.kind === `signedOut`) ?? !1);
  (0, L.useEffect)(() => {
    s && I(r);
  }, [s, r]);
  let { pages: c, refreshAt: l } = Bn(e);
  It(e, c), Lt(e, c);
  let u = Vn(c),
    d = fe((e) => e.byId),
    f = (0, L.useMemo)(() => gn(ge(u, d)), [u, d]),
    p = (0, L.useMemo)(() => f.tiles.filter(rt).length, [f]),
    { refetch: m, isFetching: h } = a,
    g = j(i),
    _ = jn(e ?? ``, Nn),
    v = (0, L.useRef)({ accountId: e, key: i, sideKey: _ });
  v.current = { accountId: e, key: i, sideKey: _ };
  let [y, b] = (0, L.useState)(null),
    x = (0, L.useRef)(() => zn({ queryClient: r, shown: v, refetch: m, setRefreshFailed: b }));
  (0, L.useLayoutEffect)(() => {
    x.current = () => zn({ queryClient: r, shown: v, refetch: m, setRefreshFailed: b });
  }, [r, m]);
  let [S] = (0, L.useState)(() => An(() => x.current())),
    ee = y?.key === g ? y.error : null;
  Hn({ refresh: S, failed: ee, refreshAt: l, keyHash: g, viewerOpen: n, isFetching: h });
  let { hasNextPage: C } = a,
    w = (0, L.useMemo)(() => {
      if (!C || !a.data) return f.tiles;
      let e = 1 / 0;
      for (let t of a.data.pages)
        if (t.kind === `loaded`) for (let n of t.page.clips) n.createdAt < e && (e = n.createdAt);
      return f.tiles.filter((t) => t.createdAt >= e);
    }, [C, a.data, f]);
  return {
    query: a,
    signedOut: s,
    tiles: f.tiles,
    videoExpiresAt: f.videoExpiresAt,
    listed: w,
    reelThumbnails: f.reelThumbnails,
    unseenCount: p,
    refresh: S,
    refreshFailed: ee,
    familyOf: Ft(u),
  };
}
function Wn() {
  let e = A();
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
function Gn(e) {
  let [t, n] = (0, L.useState)(() => ({ accountId: e, filter: Ze, open: !1 })),
    r = t;
  r.accountId !== e && ((r = { accountId: e, filter: Ze, open: !1 }), n(r));
  let { filter: i, open: a } = r;
  return {
    filter: i,
    setFilter: (e) => n((t) => ({ ...t, filter: e })),
    filtersOpen: a,
    setFiltersOpen: (e) => n((t) => ({ ...t, open: e })),
    query: (0, L.useMemo)(() => it(i), [i]),
    activeFilters: $e(i),
  };
}
var Kn = null,
  qn = 0;
function Jn() {
  return Kn;
}
var Yn = new Set();
function Xn() {
  let e = () => {},
    t = new Promise((t) => {
      e = t;
    });
  return Yn.add(t), t.then(() => Yn.delete(t)), e;
}
function Zn() {
  (0, L.useEffect)(() => {
    qn += 1;
    let e = Qn(qn);
    return () => void e.then($n);
  }, []);
}
async function Qn(e) {
  try {
    let t = await Se(be.postparty({ kind: `visitStarted` }));
    if (t.kind === `visit`) return e === qn && (Kn = t.id), t.id;
    C(`error`, `Clips.UnexpectedReply`, `postparty visitStarted answered ${t.kind}`);
  } catch (e) {
    C(`warn`, `Clips.VisitCallFailed`, `opening a Clips visit failed`, O(e));
  }
  return null;
}
async function $n(e) {
  if (e !== null) {
    Kn === e && (Kn = null), await Promise.all(Yn);
    try {
      await Se(be.postparty({ kind: `visitEnded`, id: e }));
    } catch (e) {
      C(`warn`, `Clips.VisitCallFailed`, `ending a Clips visit failed`, O(e));
    }
  }
}
function er({ accountId: e, openId: t, setOpenId: n, tiles: r, listed: i, filter: a, clips: o }) {
  let s = (0, L.useCallback)((e) => n(e.id), [n]),
    c = t === null ? null : (r.find((e) => e.id === t) ?? null);
  t !== null && c === null && n(null);
  let l = tr(e, c, r),
    u = (0, L.useMemo)(
      () =>
        i.filter(
          (e) => e.state === `ready` && e.kind !== `composite` && (ot(a, e) || l.has(e.originId)),
        ),
      [i, a, l],
    ),
    d = t === null ? -1 : u.findIndex((e) => e.id === t),
    f = d > 0 ? u[d - 1] : null,
    {
      onNext: p,
      advancing: m,
      cancelAdvance: h,
    } = nr({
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
function tr(e, t, n) {
  let [r, i] = (0, L.useState)(() => new Set()),
    { markViewed: a, reconcile: o } = Xt(e),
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
function nr({ openId: e, setOpenId: t, at: n, next: r, clips: i }) {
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
var rr = 96,
  ir = 0.5;
function ar(e, t, n) {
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
              (t = Math.min(rr, Math.max(0, t - n.deltaY * ir))),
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
function W({ viewBox: e, paths: t, evenOdd: n = !1, ...r }) {
  return (0, R.jsx)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: e,
    "aria-hidden": `true`,
    fill: `currentColor`,
    ...r,
    children: t.map((e) => (0, R.jsx)(`path`, { d: e, fillRule: n ? `evenodd` : void 0 }, e)),
  });
}
var or = (e) =>
    (0, R.jsx)(W, {
      viewBox: `0 0 20 19`,
      evenOdd: !0,
      paths: [
        `M2.234,1.51C2.037,1.51 1.851,1.587 1.717,1.719C1.583,1.85 1.51,2.025 1.51,2.205V2.899H2.958V1.51H2.234ZM3.713,0H2.234C1.647,0 1.08,0.229 0.66,0.64C0.239,1.053 0,1.615 0,2.205V3.654V6.554V9.453V10.903C0,11.493 0.239,12.055 0.66,12.467C1.08,12.879 1.647,13.108 2.234,13.108H3.713H5.193V11.597H4.468V9.453V7.309H5.193V6.675C5.193,6.37 5.238,6.076 5.322,5.799H4.468V3.654V1.51H8.875V3.654V3.654H13.344V3.654V2.205C13.344,1.615 13.104,1.053 12.684,0.64C12.264,0.229 11.697,0 11.109,0H9.63H3.713ZM11.833,2.899V2.205C11.833,2.025 11.761,1.85 11.627,1.719C11.492,1.587 11.306,1.51 11.109,1.51H10.385V2.899H11.833ZM1.51,10.208V10.903C1.51,11.082 1.583,11.257 1.717,11.389C1.851,11.521 2.037,11.597 2.234,11.597H2.958V10.208H1.51ZM1.51,7.309V8.698H2.958V7.309H1.51ZM1.51,4.409V5.799H2.958V4.409H1.51ZM8.373,6.794C8.507,6.662 8.693,6.585 8.89,6.585H9.614V7.974H8.166V7.279C8.166,7.1 8.239,6.925 8.373,6.794ZM8.89,5.075H10.369H16.286H17.765C18.353,5.075 18.92,5.303 19.34,5.715C19.76,6.127 20,6.69 20,7.279V8.729V11.628V14.528V15.977C20,16.567 19.76,17.129 19.34,17.542C18.92,17.954 18.353,18.182 17.765,18.182H16.286H10.369H8.89C8.303,18.182 7.736,17.954 7.316,17.542C6.895,17.129 6.656,16.567 6.656,15.977V14.528V11.628V8.729V7.279C6.656,6.69 6.895,6.127 7.316,5.715C7.736,5.303 8.303,5.075 8.89,5.075ZM11.125,8.729V6.585H15.531V8.729V10.873H11.125V8.729ZM18.49,7.974H17.041V6.585H17.765C17.962,6.585 18.148,6.662 18.283,6.794C18.417,6.925 18.49,7.1 18.49,7.279V7.974ZM17.041,9.484H18.49V10.873H17.041V9.484ZM17.041,12.383H18.49V13.773H17.041V12.383ZM17.041,15.283H18.49V15.977C18.49,16.157 18.417,16.332 18.283,16.463C18.148,16.595 17.962,16.672 17.765,16.672H17.041V15.283ZM15.531,14.528V16.672H11.125V14.528V12.383H15.531V14.528ZM9.614,15.283V16.672H8.89C8.693,16.672 8.507,16.595 8.373,16.463C8.239,16.332 8.166,16.157 8.166,15.977V15.283H9.614ZM9.614,12.383V13.773H8.166V12.383H9.614ZM9.614,9.484V10.873H8.166V9.484H9.614Z`,
      ],
      ...e,
    }),
  sr = (e) =>
    (0, R.jsx)(W, {
      viewBox: `0 0 24 24`,
      paths: [
        `M3,17.25V21h3.75L17.81,9.94l-3.75,-3.75L3,17.25zM20.71,7.04c0.39,-0.39 0.39,-1.02 0,-1.41l-2.34,-2.34c-0.39,-0.39 -1.02,-0.39 -1.41,0l-1.83,1.83 3.75,3.75 1.83,-1.83z`,
      ],
      ...e,
    }),
  cr = (e) =>
    (0, R.jsx)(W, {
      viewBox: `0 0 24 24`,
      paths: [
        `M12,8c-2.21,0 -4,1.79 -4,4s1.79,4 4,4 4,-1.79 4,-4 -1.79,-4 -4,-4zM20.94,11c-0.46,-4.17 -3.77,-7.48 -7.94,-7.94L13,1h-2v2.06C6.83,3.52 3.52,6.83 3.06,11L1,11v2h2.06c0.46,4.17 3.77,7.48 7.94,7.94L11,23h2v-2.06c4.17,-0.46 7.48,-3.77 7.94,-7.94L23,13v-2h-2.06zM12,19c-3.87,0 -7,-3.13 -7,-7s3.13,-7 7,-7 7,3.13 7,7 -3.13,7 -7,7z`,
      ],
      ...e,
    }),
  lr = (e) =>
    (0, R.jsx)(W, { viewBox: `0 0 24 24`, paths: [`M14.4,6L14,4H5v17h2v-7h5.6l0.4,2h7V6z`], ...e }),
  ur = (e) =>
    (0, R.jsx)(W, {
      viewBox: `0 0 24 24`,
      paths: [
        `M19,5h-2V3H7v2H5C3.9,5 3,5.9 3,7v1c0,2.55 1.92,4.63 4.39,4.94c0.63,1.5 1.98,2.63 3.61,2.96V19H7v2h10v-2h-4v-3.1c1.63,-0.33 2.98,-1.46 3.61,-2.96C19.08,12.63 21,10.55 21,8V7C21,5.9 20.1,5 19,5zM5,8V7h2v3.82C5.84,10.4 5,9.3 5,8zM19,8c0,1.3 -0.84,2.4 -2,2.82V7h2V8z`,
      ],
      ...e,
    }),
  dr = (e) =>
    (0, R.jsx)(W, {
      viewBox: `0 0 30 20`,
      evenOdd: !0,
      paths: [
        `M26,2H4C2.895,2 2,2.895 2,4V16C2,17.105 2.895,18 4,18H26C27.105,18 28,17.105 28,16V4C28,2.895 27.105,2 26,2ZM4,0C1.791,0 0,1.791 0,4V16C0,18.209 1.791,20 4,20H26C28.209,20 30,18.209 30,16V4C30,1.791 28.209,0 26,0H4Z`,
        `M9.589,6.411C9.915,6.736 9.915,7.264 9.589,7.589L8.012,9.167L13,9.167C13.46,9.167 13.833,9.54 13.833,10C13.833,10.46 13.46,10.833 13,10.833L8.012,10.833L9.589,12.411C9.915,12.736 9.915,13.264 9.589,13.589C9.264,13.915 8.736,13.915 8.411,13.589L5.411,10.589C5.085,10.264 5.085,9.736 5.411,9.411L8.411,6.411C8.736,6.085 9.264,6.085 9.589,6.411ZM20.411,6.411C20.736,6.085 21.264,6.085 21.589,6.411L24.589,9.411C24.915,9.736 24.915,10.264 24.589,10.589L21.589,13.589C21.264,13.915 20.736,13.915 20.411,13.589C20.085,13.264 20.085,12.736 20.411,12.411L21.988,10.833L17,10.833C16.54,10.833 16.167,10.46 16.167,10C16.167,9.54 16.54,9.167 17,9.167L21.988,9.167L20.411,7.589C20.085,7.264 20.085,6.736 20.411,6.411Z`,
      ],
      ...e,
    }),
  fr = (e) =>
    (0, R.jsx)(W, {
      viewBox: `0 0 20 30`,
      evenOdd: !0,
      paths: [
        `M18,26L18,4C18,2.895 17.105,2 16,2L4,2C2.895,2 2,2.895 2,4L2,26C2,27.105 2.895,28 4,28L16,28C17.105,28 18,27.105 18,26ZM20,4C20,1.791 18.209,0 16,0L4,0C1.791,0 0,1.791 0,4L0,26C0,28.209 1.791,30 4,30L16,30C18.209,30 20,28.209 20,26L20,4Z`,
        `M13.589,9.589C13.264,9.915 12.736,9.915 12.411,9.589L10.833,8.012L10.833,13C10.833,13.46 10.46,13.833 10,13.833C9.54,13.833 9.167,13.46 9.167,13L9.167,8.012L7.589,9.589C7.264,9.915 6.736,9.915 6.411,9.589C6.085,9.264 6.085,8.736 6.411,8.411L9.411,5.411C9.736,5.085 10.264,5.085 10.589,5.411L13.589,8.411C13.915,8.736 13.915,9.264 13.589,9.589ZM13.589,20.411C13.915,20.736 13.915,21.264 13.589,21.589L10.589,24.589C10.264,24.915 9.736,24.915 9.411,24.589L6.411,21.589C6.085,21.264 6.085,20.736 6.411,20.411C6.736,20.085 7.264,20.085 7.589,20.411L9.167,21.988L9.167,17C9.167,16.54 9.54,16.167 10,16.167C10.46,16.167 10.833,16.54 10.833,17L10.833,21.988L12.411,20.411C12.736,20.085 13.264,20.085 13.589,20.411Z`,
      ],
      ...e,
    }),
  pr = (e) =>
    (0, R.jsx)(W, {
      viewBox: `0 0 17 17`,
      paths: [
        `M6,4C6,3.724 6.224,3.5 6.5,3.5H10.5C10.776,3.5 11,3.724 11,4V8.217C11,8.393 10.908,8.555 10.757,8.646L8.757,9.846C8.599,9.941 8.401,9.941 8.243,9.846L6.243,8.646C6.092,8.555 6,8.393 6,8.217V4Z`,
        `M5.5,14.75C5.086,14.75 4.75,15.086 4.75,15.5C4.75,15.914 5.086,16.25 5.5,16.25V14.75ZM11.5,16.25C11.914,16.25 12.25,15.914 12.25,15.5C12.25,15.086 11.914,14.75 11.5,14.75V16.25ZM9.25,12.389C9.25,11.975 8.914,11.639 8.5,11.639C8.086,11.639 7.75,11.975 7.75,12.389H9.25ZM7.75,15.5C7.75,15.914 8.086,16.25 8.5,16.25C8.914,16.25 9.25,15.914 9.25,15.5H7.75ZM2.5,2.25H14.5V0.75H2.5V2.25ZM1.75,3.056C1.75,2.585 2.111,2.25 2.5,2.25V0.75C1.232,0.75 0.25,1.808 0.25,3.056H1.75ZM1.75,10.833V3.056H0.25V10.833H1.75ZM2.5,11.639C2.111,11.639 1.75,11.304 1.75,10.833H0.25C0.25,12.081 1.232,13.139 2.5,13.139V11.639ZM14.5,11.639H2.5V13.139H14.5V11.639ZM15.25,10.833C15.25,11.304 14.889,11.639 14.5,11.639V13.139C15.768,13.139 16.75,12.081 16.75,10.833H15.25ZM15.25,3.056V10.833H16.75V3.056H15.25ZM14.5,2.25C14.889,2.25 15.25,2.585 15.25,3.056H16.75C16.75,1.808 15.768,0.75 14.5,0.75V2.25ZM5.5,16.25H11.5V14.75H5.5V16.25ZM7.75,12.389V15.5H9.25V12.389H7.75Z`,
      ],
      ...e,
    }),
  G = {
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
function mr({ selection: e, cancelRef: t }) {
  let { t: n } = T(`app`),
    { count: r, held: i } = e;
  return (0, R.jsxs)(`div`, {
    className: G.selectBar,
    "data-testid": w.clips.selectBar,
    children: [
      (0, R.jsx)(c, {
        as: `span`,
        "data-testid": w.clips.selectedCount,
        children: n(`clips.selectedCount`, { count: r }),
      }),
      (0, R.jsx)(s, {
        type: `button`,
        variant: `danger`,
        size: `md`,
        "data-testid": w.clips.deleteSelected,
        disabled: r === 0 || i,
        onClick: e.ask,
        children: n(`clips.deleteSelected`),
      }),
      (0, R.jsx)(s, {
        type: `button`,
        variant: `secondary`,
        size: `md`,
        ref: t,
        "data-testid": w.clips.selectCancel,
        disabled: i,
        onClick: e.stop,
        children: n(`clips.selectCancel`),
      }),
    ],
  });
}
function hr({
  view: { filtersOpen: e, setFiltersOpen: t, activeFilters: n },
  selection: i,
  fetching: a,
  onRefresh: o,
  reelBuild: c,
  hidden: l,
}) {
  let { t: u } = T(`app`),
    d = _r(i.selecting);
  return (
    vr(l, d.selectRef),
    l
      ? null
      : i.selecting
        ? (0, R.jsx)(`div`, {
            className: G.actions,
            "data-testid": w.clips.signedIn,
            children: (0, R.jsx)(mr, { selection: i, cancelRef: d.cancelRef }),
          })
        : (0, R.jsxs)(`div`, {
            className: G.actions,
            "data-testid": w.clips.signedIn,
            children: [
              (0, R.jsx)(s, {
                type: `button`,
                variant: `primary`,
                size: `md`,
                leftIcon: (0, R.jsx)(or, { width: 20, height: 19 }),
                "data-testid": w.clips.reelBuild,
                disabled: !c.canStart,
                onClick: c.start,
                children: u(`clips.reelBuild`),
              }),
              (0, R.jsx)(s, {
                type: `button`,
                variant: `secondary`,
                size: `md`,
                ref: d.selectRef,
                "data-testid": w.clips.select,
                disabled: !i.canStart,
                onClick: i.start,
                children: u(`clips.select`),
              }),
              (0, R.jsxs)(`button`, {
                type: `button`,
                ...p,
                className: `${G.pill} ${e ? G.pillActive : ``}`,
                "aria-expanded": e,
                "data-testid": w.clips.filterToggle,
                onClick: () => t(!e),
                children: [
                  (0, R.jsx)(Ne, { width: 20, height: 20 }),
                  (0, R.jsx)(`span`, { className: G.pillLabel, children: u(`clips.filters`) }),
                  n > 0 &&
                    (0, R.jsx)(r, {
                      count: n,
                      variant: `accent`,
                      size: `sm`,
                      className: G.pillCounter,
                      "data-testid": w.clips.filterCount,
                    }),
                ],
              }),
              (0, R.jsx)(gr, { fetching: a, onRefresh: o }),
            ],
          })
  );
}
function gr({ fetching: e, onRefresh: t }) {
  let { t: n } = T(`app`);
  return (0, R.jsx)(E, {
    align: `end`,
    "aria-label": n(`clips.more`),
    items: [{ label: n(`clips.refresh`), value: `refresh`, disabled: e, testId: w.clips.refresh }],
    onSelect: (e) => {
      e === `refresh` && t();
    },
    trigger: (0, R.jsx)(`span`, {
      className: G.morePill,
      "data-testid": w.clips.more,
      children: (0, R.jsx)(Ie, { width: 20, height: 20 }),
    }),
  });
}
function _r(e) {
  let t = (0, L.useRef)(null),
    n = (0, L.useRef)(null),
    r = (0, L.useRef)(e);
  return (
    (0, L.useEffect)(() => {
      if (r.current === e) return;
      r.current = e;
      let i = e ? n : t;
      m() && i.current?.focus();
    }, [e]),
    { selectRef: t, cancelRef: n }
  );
}
function vr(e, t) {
  let n = (0, L.useRef)(e);
  (0, L.useEffect)(() => {
    n.current !== e && ((n.current = e), !e && m() && t.current?.focus());
  }, [e, t]);
}
var yr = () => {},
  br = {
    one: { title: `clips.deleteTitle`, body: `clips.deleteBody` },
    oneWithReels: { title: `clips.deleteWithReelsTitle`, body: `clips.deleteWithReelsBody` },
    many: { title: `clips.deleteManyTitle`, body: `clips.deleteManyBody` },
    manyWithReels: {
      title: `clips.deleteManyWithReelsTitle`,
      body: `clips.deleteManyWithReelsBody`,
    },
  };
function xr(e, t) {
  return e > 1 ? (t ? br.manyWithReels : br.many) : t ? br.oneWithReels : br.one;
}
function Sr({ count: e = 1, reelCount: t, deleting: n, onCancel: r, onConfirm: i }) {
  let { t: o } = T(`app`),
    u = (0, L.useId)(),
    d = t > 0,
    f = xr(e, d);
  return (0, R.jsxs)(l, {
    isOpen: !0,
    onClose: n ? yr : r,
    title: o(f.title, { count: e }),
    showCloseButton: !1,
    "aria-describedby": u,
    "data-testid": w.clips.deleteConfirm,
    "data-reels": t,
    "data-count": e,
    variant: `v2`,
    titleGap: `sm`,
    size: `w472`,
    footer: (0, R.jsxs)(a, {
      children: [
        (0, R.jsx)(s, {
          type: `button`,
          variant: `secondary`,
          disabled: n,
          onClick: r,
          "data-testid": w.clips.deleteCancel,
          children: o(`clips.deleteCancel`),
        }),
        (0, R.jsx)(s, {
          type: `button`,
          variant: `danger`,
          loading: n,
          onClick: i,
          "data-testid": w.clips.deleteAccept,
          children: o(`clips.deleteAccept`),
        }),
      ],
    }),
    children: [
      (0, R.jsx)(c, {
        as: `p`,
        variant: `body-md`,
        color: `secondary`,
        id: u,
        children: o(f.body),
      }),
      d &&
        (0, R.jsx)(c, {
          as: `p`,
          variant: `body-md`,
          color: `secondary`,
          children: o(`clips.deleteWithReelsCount`, { count: t }),
        }),
    ],
  });
}
var K = {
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
function Cr({ onKeep: e, onDiscard: t }) {
  let { t: n } = T(`app`);
  return (0, R.jsx)(l, {
    isOpen: !0,
    onClose: e,
    title: n(`clips.editorDiscardTitle`),
    showCloseButton: !1,
    variant: `v2`,
    titleGap: `sm`,
    size: `w472`,
    "data-testid": w.clips.editorDiscardConfirm,
    footer: (0, R.jsxs)(a, {
      children: [
        (0, R.jsx)(s, {
          type: `button`,
          variant: `secondary`,
          "data-testid": w.clips.editorKeep,
          onClick: e,
          children: n(`clips.editorKeep`),
        }),
        (0, R.jsx)(s, {
          type: `button`,
          variant: `danger`,
          "data-testid": w.clips.editorDiscard,
          onClick: t,
          children: n(`clips.editorDiscard`),
        }),
      ],
    }),
    children: (0, R.jsx)(c, {
      as: `p`,
      variant: `body-md`,
      color: `secondary`,
      children: n(`clips.editorDiscardBody`),
    }),
  });
}
var wr = (e) => Math.min(e.w, e.h);
function Tr(e) {
  return e.width && e.height ? { w: e.width, h: e.height } : null;
}
function Er(e, t) {
  let n = Math.min(t.w / e.w, t.h / e.h),
    r = e.w * n,
    i = e.h * n;
  return { x: (t.w - r) / 2, y: (t.h - i) / 2, w: r, h: i };
}
function Dr(e, t) {
  let n = Math.max(t.w / e.w, t.h / e.h),
    r = e.w * n,
    i = e.h * n;
  return { x: (t.w - r) / 2, y: (t.h - i) / 2, w: r, h: i };
}
function Or(e, t, n) {
  let r = n.w / t.w;
  return {
    centerX: n.x + e.x * r,
    centerY: n.y + e.y * r,
    width: e.width * r,
    height: e.height * r,
    rotationDegrees: e.rotationDegrees,
  };
}
function kr(e, t) {
  let n = (0.1 * Math.max(t.w, t.h)) / wr(e);
  return { w: e.w * n, h: e.h * n };
}
function Ar(e, t) {
  let n = wr(e),
    r = Math.min(Math.max(t, 0.5 * n), 3 * n) / n;
  return { w: e.w * r, h: e.h * r };
}
function jr(e) {
  let t = ((e % 360) + 360) % 360;
  return t >= 360 ? 0 : t;
}
var Mr = 3e3,
  Nr = (e, t, n) => Math.min(Math.max(e, t), Math.max(t, n));
function Pr(e, t, n) {
  let r = Nr(t, 0, n),
    i = Nr(e, 0, r - Mr);
  return { startMs: i, endMs: Math.max(r, Math.min(i + Mr, n)) };
}
function Fr(e) {
  let t = Math.max(e.originDurationMs ?? e.durationMs ?? 0, e.trimEndMs ?? 0),
    n = Pr(e.trimStartMs ?? 0, e.trimEndMs ?? t, t);
  return {
    ...n,
    opened: { ...n, stickers: e.annotations },
    durationMs: t,
    stickers: e.annotations,
    selectedId: null,
    sourceSize: Tr(e),
    dirty: !1,
  };
}
function Ir({ trim: e, stickers: t, opened: n }) {
  return e.startMs !== n.startMs || e.endMs !== n.endMs || t !== n.stickers;
}
function Lr(e, t) {
  return t.startMs === e.startMs && t.endMs === e.endMs
    ? e
    : { ...e, ...t, dirty: Ir({ trim: t, stickers: e.stickers, opened: e.opened }) };
}
function Rr(e, t) {
  let n = t.some((t) => t.id === e.selectedId) ? e.selectedId : null;
  return {
    ...e,
    stickers: t,
    selectedId: n,
    dirty: Ir({ trim: e, stickers: t, opened: e.opened }),
  };
}
var zr = (e, t) => Object.keys(e).every((n) => e[n] === t[n]);
function Br(e, t, n) {
  let r = e.stickers.findIndex((e) => e.id === t),
    i = e.stickers[r];
  if (!i) return e;
  let a = n(i);
  return zr(i, a)
    ? e
    : Rr(
        e,
        e.stickers.map((e, t) => (t === r ? a : e)),
      );
}
function Vr(e, t) {
  return e.stickers.some((e) => e.id === t)
    ? Rr(
        e,
        e.stickers.filter((e) => e.id !== t),
      )
    : e;
}
function Hr(e, t) {
  let n = e.stickers.find((e) => e.id === t);
  return !n || e.stickers[e.stickers.length - 1] === n
    ? e
    : Rr(e, [...e.stickers.filter((e) => e.id !== t), n]);
}
var Ur = (e, t) => !(t.x >= 0 && t.y >= 0 && t.x <= e.w && t.y <= e.h);
function Wr(e, t, n) {
  let r = t.at ?? { x: 0.5 * n.w, y: 0.3 * n.h };
  if (e.stickers.length >= 64 || Ur(n, r)) return e;
  let i = kr(t.image, n),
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
  return { ...Rr(e, [...e.stickers, a]), selectedId: a.id };
}
var Gr = (e, t, n) => {
  if (!(Math.min(e.width, e.height) > 0)) return e;
  let r = Ar(kr({ w: e.width, h: e.height }, n), t);
  return { ...e, width: r.w, height: r.h };
};
function Kr(e, t, n) {
  switch (t.kind) {
    case `add`:
      return Wr(e, t, n);
    case `move`:
      return Br(e, t.id, (e) => ({ ...e, x: t.x, y: t.y }));
    case `dropAt`:
      return Ur(n, t) ? Vr(e, t.id) : Br(e, t.id, (e) => ({ ...e, x: t.x, y: t.y }));
    case `resize`:
      return Br(e, t.id, (e) => Gr(e, t.shortSide, n));
    case `rotate`:
      return Br(e, t.id, (e) => ({ ...e, rotationDegrees: jr(t.degrees) }));
    case `bringToFront`:
      return Hr(e, t.id);
    case `remove`:
      return Vr(e, t.id);
    default:
      return t;
  }
}
function qr(e) {
  return {
    startMax: Math.max(0, Math.min(e.durationMs, e.endMs) - Mr),
    endMin: Math.min(e.startMs + Mr, e.durationMs),
  };
}
function Jr(e, t) {
  switch (t.kind) {
    case `trimStart`:
      return Lr(e, { startMs: Nr(t.ms, 0, qr(e).startMax), endMs: e.endMs });
    case `trimEnd`:
      return Lr(e, { startMs: e.startMs, endMs: Nr(t.ms, qr(e).endMin, e.durationMs) });
    case `select`:
      return e.selectedId === t.id ? e : { ...e, selectedId: t.id };
    default:
      return e.sourceSize ? Kr(e, t, e.sourceSize) : e;
  }
}
var Yr = 100;
function Xr(e) {
  let t = Math.round(e / 100);
  return `${Math.floor(t / 600)}:${((t % 600) / 10).toFixed(1).padStart(4, `0`)}`;
}
function Zr({ startMs: e, endMs: t, durationMs: n, onStart: r, onEnd: i, startRef: a }) {
  let { t: o } = T(`app`),
    s = (0, L.useRef)(null),
    c = (e) => (n > 0 ? (e / n) * 100 : 0),
    l = { track: s, durationMs: n, pct: c },
    { startMax: u, endMin: d } = qr({ startMs: e, endMs: t, durationMs: n });
  return (0, R.jsx)(`div`, {
    className: K.trim,
    children: (0, R.jsxs)(`div`, {
      ref: s,
      className: K.trimTrack,
      children: [
        (0, R.jsx)(`div`, {
          className: K.trimRange,
          style: { insetInlineStart: `${c(e)}%`, width: `${c(t) - c(e)}%` },
        }),
        (0, R.jsx)(ei, {
          ...l,
          ref: a,
          testId: w.clips.trimStart,
          label: o(`clips.trimStartLabel`),
          range: { min: 0, max: u },
          value: e,
          onChange: r,
        }),
        (0, R.jsx)(ei, {
          ...l,
          testId: w.clips.trimEnd,
          label: o(`clips.trimEndLabel`),
          range: { min: d, max: n },
          value: t,
          onChange: i,
        }),
      ],
    }),
  });
}
var Qr = [`pointerup`, `pointercancel`, `lostpointercapture`];
function $r(e, t) {
  let n = (e) => t(e.clientX),
    r = () => {
      e.removeEventListener(`pointermove`, n);
      for (let t of Qr) e.removeEventListener(t, r);
    };
  e.addEventListener(`pointermove`, n);
  for (let t of Qr) e.addEventListener(t, r);
}
function ei(e) {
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
    "aria-valuetext": Xr(s),
    className: K.trimHandle,
    style: { insetInlineStart: `${r(s)}%` },
    "data-testid": i,
    onPointerDown: (e) => {
      let r = t.current?.getBoundingClientRect();
      r &&
        r.width !== 0 &&
        (e.currentTarget.setPointerCapture?.(e.pointerId),
        $r(e.currentTarget, (e) => c(((e - r.left) / r.width) * n)));
    },
    onKeyDown: (e) => {
      let t = (e.shiftKey ? 10 : 1) * Yr;
      if (e.key === `ArrowLeft` || e.key === `ArrowDown`) c(s - t);
      else if (e.key === `ArrowRight` || e.key === `ArrowUp`) c(s + t);
      else return;
      e.preventDefault();
    },
  });
}
function ti(e) {
  let { startMs: t, endMs: n, sticker: r, canSave: i, saving: a, onCancel: o, onSave: l } = e,
    { t: u, i18n: d } = T(`app`),
    f = (0, L.useMemo)(
      () =>
        new Intl.NumberFormat(d.language, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
      [d.language],
    );
  return (0, R.jsxs)(`div`, {
    className: K.footer,
    children: [
      (0, R.jsx)(c, {
        as: `span`,
        className: K.time,
        children: u(`clips.trimRange`, {
          start: Xr(t),
          end: Xr(n),
          length: f.format((n - t) / 1e3),
        }),
      }),
      r && !a && (0, R.jsx)(ni, { sticker: r }),
      (0, R.jsx)(`div`, { className: K.spacer }),
      (0, R.jsx)(s, {
        size: `sm`,
        variant: `secondary`,
        disabled: a,
        "data-testid": w.clips.editorCancel,
        onClick: o,
        children: u(`clips.editorCancel`),
      }),
      (0, R.jsx)(s, {
        size: `sm`,
        disabled: !i,
        loading: a,
        "data-testid": w.clips.editorSave,
        onClick: l,
        children: u(`clips.editorSave`),
      }),
    ],
  });
}
function ni({ sticker: e }) {
  let { t } = T(`app`);
  return (0, R.jsxs)(R.Fragment, {
    children: [
      (0, R.jsx)(s, {
        size: `sm`,
        variant: `secondary`,
        "data-testid": w.clips.bringToFront,
        onClick: e.bringToFront,
        children: t(`clips.bringToFront`),
      }),
      (0, R.jsx)(o, {
        "aria-label": t(`clips.removeSticker`),
        title: t(`clips.removeSticker`),
        "data-testid": w.clips.removeSticker,
        icon: (0, R.jsx)(Me, { width: 18, height: 18 }),
        onClick: e.remove,
      }),
    ],
  });
}
var ri = `application/x-egl-clip-sticker`;
function ii({ library: e, full: t, onPick: n }) {
  let { t: r } = T(`app`),
    i = e.stickers.filter((e) => e.source === `custom`),
    a = (e) => (0, R.jsx)(oi, { sticker: e, off: t, onPick: n }, `${e.source}:${e.resourceId}`);
  return (0, R.jsxs)(`div`, {
    className: K.panel,
    "data-testid": w.clips.stickerPanel,
    "data-full": t,
    children: [
      t &&
        (0, R.jsx)(c, {
          as: `p`,
          variant: `body-sm`,
          color: `secondary`,
          "data-testid": w.clips.stickerLimit,
          children: r(`clips.stickerLimit`, { count: 64 }),
        }),
      i.length > 0 &&
        (0, R.jsxs)(R.Fragment, {
          children: [
            (0, R.jsx)(c, { as: `h3`, variant: `body-sm`, children: r(`clips.stickersCustom`) }),
            (0, R.jsx)(`div`, { className: K.customRow, children: i.map(a) }),
          ],
        }),
      (0, R.jsx)(c, { as: `h3`, variant: `body-sm`, children: r(`clips.stickersAll`) }),
      (0, R.jsx)(ai, { library: e, option: a }),
    ],
  });
}
function ai({ library: e, option: t }) {
  let { t: n } = T(`app`);
  if (e.failed)
    return (0, R.jsxs)(`div`, {
      className: K.stickerNote,
      "data-testid": w.clips.stickersFailed,
      children: [
        (0, R.jsx)(c, {
          as: `p`,
          variant: `body-sm`,
          color: `secondary`,
          children: n(`clips.stickersFailed`),
        }),
        (0, R.jsx)(s, {
          size: `sm`,
          variant: `secondary`,
          onClick: e.retry,
          "data-testid": w.clips.stickersRetry,
          children: n(`clips.retry`),
        }),
      ],
    });
  if (!e.isLoading && e.stickers.length === 0)
    return (0, R.jsx)(c, {
      as: `p`,
      variant: `body-sm`,
      color: `secondary`,
      "data-testid": w.clips.stickersEmpty,
      children: n(`clips.stickersEmpty`),
    });
  let r = e.stickers.filter((e) => e.source !== `custom`);
  return (0, R.jsx)(`div`, { className: K.stickerGrid, children: r.map(t) });
}
function oi({ sticker: e, off: t, onPick: n }) {
  let { t: r } = T(`app`),
    i = { source: e.source, resourceId: e.resourceId };
  return (0, R.jsx)(`button`, {
    type: `button`,
    className: K.stickerOption,
    disabled: t,
    draggable: !t,
    "data-testid": w.clips.stickerOption,
    "data-resource-id": e.resourceId,
    "data-sticker-option": ``,
    "aria-label": r(`clips.addSticker`),
    onClick: () => n(e),
    onDragStart: (e) => {
      e.dataTransfer.setData(ri, JSON.stringify(i)), (e.dataTransfer.effectAllowed = `copy`);
    },
    children: (0, R.jsx)(`img`, { src: e.src, alt: ``, draggable: !1 }),
  });
}
function si(e, t) {
  try {
    let { source: n, resourceId: r } = JSON.parse(e);
    return t.find((e) => e.source === n && e.resourceId === r) ?? null;
  } catch {
    return null;
  }
}
function ci({ offered: e, scale: t, dispatch: n }) {
  return {
    onDragOver: (e) => {
      e.dataTransfer.types.includes(`application/x-egl-clip-sticker`) &&
        (e.preventDefault(), (e.dataTransfer.dropEffect = `copy`));
    },
    onDrop: (r) => {
      let i = si(r.dataTransfer.getData(ri), e);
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
var li = [`pointerup`, `pointercancel`, `lostpointercapture`];
function ui(e, { onMove: t, onUp: n }) {
  e.preventDefault(), e.stopPropagation();
  let r = e.currentTarget;
  r.setPointerCapture?.(e.pointerId);
  let i = (e) => {
    r.removeEventListener(`pointermove`, t);
    for (let e of li) r.removeEventListener(e, i);
    e.type === `pointerup` && n?.(e);
  };
  r.addEventListener(`pointermove`, t);
  for (let e of li) r.addEventListener(e, i);
}
function di({ layerRef: e, scale: t, dispatch: n }) {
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
      ui(e, {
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
      ui(e, {
        onMove: (e) => n({ kind: `resize`, id: t.id, shortSide: (t.shortSide * a(e)) / o }),
      });
    },
    startRotate: (e, t) => {
      let i = r(t);
      ui(e, {
        onMove: (e) => {
          let r = Math.atan2(e.clientY - i.y, e.clientX - i.x);
          n({ kind: `rotate`, id: t.id, degrees: (r * 180) / Math.PI + 90 });
        },
      });
    },
  };
}
var fi = [`nw`, `ne`, `sw`, `se`];
function pi({ state: e, sourceSize: t, frame: n, library: r, dispatch: i }) {
  let a = (0, L.useRef)(null),
    o = n.w / t.w,
    s = di({ layerRef: a, scale: o, dispatch: i }),
    c = ci({ offered: r.stickers, scale: o, dispatch: i }),
    l = { x: 0, y: 0, w: n.w, h: n.h },
    u = e.stickers.flatMap((e) => {
      let n = r.images.get(e.resourceId);
      return !n && r.isLoading ? [] : [{ sticker: e, box: { ...Or(e, t, l), src: n } }];
    }),
    d = u.find((t) => t.sticker.id === e.selectedId);
  return (0, R.jsxs)(`div`, {
    ref: a,
    className: K.layer,
    "data-testid": w.clips.editorStickerLayer,
    style: { left: n.x, top: n.y, width: n.w, height: n.h },
    onPointerDown: () => i({ kind: `select`, id: null }),
    ...c,
    children: [
      (0, R.jsx)(`div`, {
        className: K.stickerClip,
        children: u.map(({ sticker: t, box: n }) =>
          (0, R.jsx)(
            gi,
            { sticker: t, box: n, selected: t.id === e.selectedId, gestures: s },
            t.id,
          ),
        ),
      }),
      d && (0, R.jsx)(_i, { ...d, gestures: s }),
    ],
  });
}
var mi = (e) => ({
    left: e.centerX - e.width / 2,
    top: e.centerY - e.height / 2,
    width: e.width,
    height: e.height,
    transform: `rotate(${e.rotationDegrees}deg)`,
  }),
  hi = (e, t) => ({
    id: e.id,
    centre: { x: t.centerX, y: t.centerY },
    shortSide: Math.min(e.width, e.height),
  });
function gi({ sticker: e, box: t, selected: n, gestures: r }) {
  return (0, R.jsx)(`div`, {
    className: K.editorSticker,
    "data-testid": w.clips.editorSticker,
    "data-sticker-id": e.id,
    "data-selected": n,
    "data-unknown": !t.src,
    tabIndex: -1,
    style: mi(t),
    onPointerDown: (n) => r.startMove(n, hi(e, t)),
    children: t.src && (0, R.jsx)(`img`, { src: t.src, alt: ``, draggable: !1 }),
  });
}
function _i({ sticker: e, box: t, gestures: n }) {
  let r = hi(e, t);
  return (0, R.jsxs)(`div`, {
    className: K.selection,
    "data-testid": w.clips.stickerSelection,
    style: mi(t),
    children: [
      fi.map((e) =>
        (0, R.jsx)(
          `span`,
          {
            className: K.resizeHandle,
            "data-corner": e,
            onPointerDown: (e) => n.startResize(e, r),
          },
          e,
        ),
      ),
      (0, R.jsx)(`span`, { className: K.rotateHandle, onPointerDown: (e) => n.startRotate(e, r) }),
    ],
  });
}
function vi(e, t) {
  let [n, r] = (0, L.useReducer)(Jr, e, Fr),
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
function yi() {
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
function bi({ dirty: e, onClose: t }) {
  let [n, r] = (0, L.useState)(!1);
  return { asking: n, cancel: () => (e ? r(!0) : t()), keep: () => r(!1) };
}
function xi() {
  let e = (0, L.useRef)(null);
  return (
    (0, L.useEffect)(() => {
      m() && e.current?.focus();
    }, []),
    e
  );
}
function Si() {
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
var Ci = `input, textarea, select, [contenteditable="true"], [role="slider"], button, a[href]`;
function wi(e) {
  if (!(e instanceof Element)) return !1;
  let t = e.closest(Ci);
  return t !== null && !t.matches(`[data-sticker-option]`);
}
function Ti({ selectedId: e, held: t, dispatch: n }) {
  (0, L.useEffect)(() => {
    if (t || !e) return;
    let r = (t) => {
      (t.key !== `Delete` && t.key !== `Backspace`) ||
        t.defaultPrevented ||
        wi(t.target) ||
        (t.preventDefault(), n({ kind: `remove`, id: e }));
    };
    return window.addEventListener(`keydown`, r), () => window.removeEventListener(`keydown`, r);
  }, [e, t, n]);
}
var Ei = 6e5,
  Di = [];
function Oi(e, t) {
  C(`warn`, `Clips.StickersLoadFailed`, `loading the sticker list failed`, {
    ...(t === void 0 ? {} : O(t)),
    context: { reason: e },
  });
}
async function ki(e, t) {
  try {
    let n = await F({ kind: `listStickers`, originId: e, gameName: t });
    if (n.kind !== `stickers`) throw new B(n.kind);
    return n.result.kind === `failed` && Oi(n.result.reason), n.result;
  } catch (e) {
    throw (Oi(H(e), e), e);
  }
}
function Ai(e) {
  let t = new Map();
  for (let n of e) n.source === `custom` && t.set(n.resourceId, n.src);
  for (let n of e) n.source !== `custom` && t.set(n.resourceId, n.src);
  return t;
}
function ji({ originId: e, gameName: t, enabled: n }) {
  let r = A(),
    i = ae({
      queryKey: [...se, e],
      queryFn: () => ki(e, t),
      staleTime: Ei,
      enabled: n && e !== ``,
      retry: !1,
      meta: { errorReported: !0 },
    }),
    a = i.data?.kind === `signedOut`;
  (0, L.useEffect)(() => {
    a && I(r);
  }, [a, r]);
  let o = i.data?.kind === `loaded` ? i.data.stickers : Di;
  return {
    stickers: (0, L.useMemo)(
      () => o.filter((e) => e.source !== `otherGame` && e.width > 0 && e.height > 0),
      [o],
    ),
    images: (0, L.useMemo)(() => Ai(o), [o]),
    isLoading: i.isLoading,
    failed: i.data?.kind === `failed` || i.isError,
    retry: () => void i.refetch(),
  };
}
var Mi = 0.5;
function Ni(e, t) {
  let n = Number.isFinite(t) ? t : 0;
  if (e.trimStartMs === null || e.trimEndMs === null) return { start: 0, end: n };
  let r = Math.min(e.trimStartMs / 1e3, n),
    i = Math.min(e.trimEndMs / 1e3, n || 1 / 0);
  return { start: r, end: Math.max(i, r) };
}
function Pi(e, t, n, r = !1) {
  let i = Math.min(Mi, (t.end - t.start) / 2);
  if (!(e >= (r ? t.end - i : t.end))) return { kind: `continue` };
  let a = n + 1;
  return a >= 10
    ? { kind: `stop`, seekTo: t.start, loops: a }
    : { kind: `loop`, seekTo: t.start, loops: a };
}
var Fi = (e) => e.expiresAt !== null && Date.now() >= e.expiresAt;
function Ii(e, t) {
  if (!e.videoUrl) return null;
  let n = { url: e.videoUrl, expiresAt: t };
  return Fi(n) ? null : n;
}
function Li(e, t, n) {
  let [r, i] = (0, L.useState)(() => Ii(e, t)),
    [a, o] = (0, L.useState)(!1),
    s = (0, L.useRef)(0),
    c = (0, L.useCallback)(async () => {
      let t = s.current,
        r = await n(e).catch(() => null);
      if (t !== s.current) return null;
      if (!r?.videoUrl) return o(!0), null;
      let a = { url: r.videoUrl, expiresAt: r.mediaExpiresAt };
      return i(a), a;
    }, [e, n]),
    l = (0, L.useCallback)(
      async (e) => {
        let t = e?.getAttribute(`src`),
          n = await c();
        n &&
          e?.isConnected &&
          n.url === t &&
          (C(
            `debug`,
            `Clips.ResignedSameLink`,
            `the link signed afresh is unchanged; loading it again`,
          ),
          e.load());
      },
      [c],
    );
  return (
    (0, L.useEffect)(() => {
      (s.current += 1), o(!1);
      let n = Ii(e, t);
      i(n), n || c();
    }, [e.id]),
    { source: r, failed: a, setFailed: o, refresh: c, retry: l }
  );
}
function q(e) {
  try {
    e.play()?.catch(() => {});
  } catch {}
}
function Ri(e, t) {
  return e && t > e.start ? t : null;
}
function zi(e, t, n) {
  let r = (0, L.useRef)(null),
    i = (0, L.useRef)(0),
    [a, o] = (0, L.useState)(null),
    [s, c] = (0, L.useState)(0),
    [l, u] = (0, L.useState)(!1),
    [d, f] = (0, L.useState)(!1),
    { source: p, failed: m, setFailed: h, refresh: g, retry: _ } = Li(e, t, n),
    v = M((e) => e.playFailure),
    y = (0, L.useRef)(!1),
    b = (0, L.useRef)(0),
    x = (0, L.useRef)(null),
    S = v ? void 0 : (p?.url ?? void 0);
  (0, L.useEffect)(() => {
    S || r.current?.load();
  }, [S]),
    (0, L.useEffect)(() => {
      (y.current = !1),
        (b.current = 0),
        (x.current = null),
        (i.current = 0),
        o(null),
        c(0),
        u(!1),
        f(!1);
    }, [e.id]);
  let ee = () => {
      let t = r.current;
      if (!t) return;
      y.current = !1;
      let n = Ni(e, t.duration);
      o(n), (t.currentTime = x.current ?? n.start), (x.current = null), q(t);
    },
    w = () => {
      let e = r.current?.error?.code ?? null,
        t = e !== 3 && !y.current && b.current < 3;
      C(`warn`, `Clips.PlaybackFailed`, `a clip failed to play`, {
        context: { code: e, retry: t },
      }),
        t
          ? ((y.current = !0),
            (b.current += 1),
            (x.current = Ri(a, r.current?.currentTime ?? 0)),
            _(r.current))
          : h(!0);
    },
    te = (e) => {
      p && Fi(p) ? ((x.current = Ri(a, r.current?.currentTime ?? 0)), g()) : e();
    },
    T = (e) => {
      let t = r.current;
      if (!t || !a) return;
      let n = Pi(t.currentTime, a, i.current, e);
      n.kind === `continue`
        ? c(t.currentTime - a.start)
        : ((i.current = n.loops),
          (t.currentTime = n.seekTo),
          c(0),
          n.kind === `loop` ? q(t) : (t.pause(), f(!0)));
    },
    E = () => {
      let e = r.current;
      e &&
        a &&
        ((i.current = 0),
        f(!1),
        te(() => {
          (e.currentTime = a.start), q(e);
        }));
    },
    D = () => {
      let e = r.current;
      e && (d ? E() : e.paused ? te(() => q(e)) : e.pause());
    };
  return {
    videoRef: r,
    src: S,
    failed: m || v,
    range: a,
    length: a ? a.end - a.start : 0,
    position: s,
    playing: l,
    stopped: d,
    toggle: D,
    replay: E,
    seek: (e) => {
      let t = r.current;
      t && a && ((i.current = 0), f(!1), (t.currentTime = a.start + e), c(e));
    },
    videoEvents: {
      onLoadedMetadata: ee,
      onTimeUpdate: () => T(!1),
      onEnded: () => T(!0),
      onPlay: () => u(!0),
      onPause: () => u(!1),
      onError: w,
      onClick: D,
    },
  };
}
function Bi({ clip: e, mediaExpiresAt: t, resign: n, startMs: r, endMs: i }) {
  let a = (0, L.useRef)(null),
    { source: o, failed: s, retry: c } = Li(e, t, n),
    l = (0, L.useRef)(!1),
    u = (0, L.useRef)(!1),
    d = (e) => {
      u.current ||
        ((u.current = !0),
        C(`warn`, `Clips.PlaybackFailed`, `a clip failed to play`, {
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
      e === 3 || l.current ? d(e) : ((l.current = !0), c(a.current));
    },
    p = () => {
      a.current && (a.current.currentTime = r / 1e3);
    },
    m = () => {
      let e = a.current;
      e && ((e.currentTime = r / 1e3), q(e));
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
function Vi({ clip: e, mediaExpiresAt: t, resign: n, onClose: r, onSave: i, saving: a }) {
  let { s: o, dispatch: s } = vi(e, a),
    c = bi({ dirty: o.dirty, onClose: r }),
    l = yi(),
    u = xi(),
    d = Bi({ clip: e, mediaExpiresAt: t, resign: n, startMs: o.startMs, endMs: o.endMs }),
    f = Hi({ clip: e, s: o, held: c.asking || a, dispatch: s });
  return (0, R.jsxs)(`div`, {
    className: K.editor,
    "data-testid": w.clips.editor,
    "data-dirty": o.dirty,
    "data-saving": a,
    "data-stickers": o.sourceSize !== null,
    children: [
      (0, R.jsxs)(`div`, {
        className: K.main,
        children: [
          (0, R.jsxs)(`div`, {
            className: K.dragArea,
            onPointerDownCapture: l.onPointerDownCapture,
            children: [
              (0, R.jsxs)(`div`, {
                ref: f.stageRef,
                className: K.stage,
                children: [
                  (0, R.jsx)(`video`, {
                    ref: d.videoRef,
                    className: K.video,
                    src: d.src,
                    "data-testid": w.clips.editorVideo,
                    playsInline: !0,
                    muted: !0,
                    autoPlay: !0,
                    preload: `auto`,
                    ...d.videoEvents,
                  }),
                  o.sourceSize &&
                    f.frame &&
                    (0, R.jsx)(pi, {
                      state: o,
                      sourceSize: o.sourceSize,
                      frame: f.frame,
                      library: f.library,
                      dispatch: s,
                    }),
                ],
              }),
              (0, R.jsx)(Zr, {
                startMs: o.startMs,
                endMs: o.endMs,
                durationMs: o.durationMs,
                onStart: (e) => s({ kind: `trimStart`, ms: e }),
                onEnd: (e) => s({ kind: `trimEnd`, ms: e }),
                startRef: u,
              }),
            ],
          }),
          (0, R.jsx)(ti, {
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
        (0, R.jsx)(ii, { library: f.library, full: o.stickers.length >= 64, onPick: f.add }),
      c.asking && (0, R.jsx)(Cr, { onKeep: c.keep, onDiscard: r }),
    ],
  });
}
function Hi({ clip: e, s: t, held: n, dispatch: r }) {
  let i = ji({ originId: e.originId, gameName: e.gameName, enabled: t.sourceSize !== null }),
    a = Si();
  Ti({ selectedId: t.selectedId, held: n, dispatch: r });
  let o = t.sourceSize && a.size ? Er(t.sourceSize, a.size) : null,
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
var Ui = {
    favorite: `P-ce4MK-`,
    icon: `y4PlXBrp`,
    heartPop: `d7sxjU-C`,
    heartDeflate: `EP7vKwKf`,
    onTile: `Ro2roZls`,
  },
  Wi = `M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z`,
  Gi = `M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z`;
function Ki({ filled: e, ...t }) {
  return (0, R.jsx)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: `0 0 24 24`,
    fill: `currentColor`,
    "aria-hidden": `true`,
    ...t,
    children: (0, R.jsx)(`path`, { d: e ? Gi : Wi }),
  });
}
function qi({ clip: e, accountId: t, placement: n }) {
  let { t: r } = T(`app`),
    i = zt(),
    [a, o] = (0, L.useState)(null),
    s = e.favorite ? `clips.unfavoriteAria` : `clips.favoriteAria`;
  return (0, R.jsx)(`button`, {
    type: `button`,
    className: `${Ui.favorite} ${n === `tile` ? Ui.onTile : ``}`,
    "aria-label": r(s, { game: e.gameName }),
    "aria-pressed": e.favorite,
    "data-testid": n === `tile` ? w.clips.tileFavorite : w.clips.favorite,
    "data-favorite": e.favorite,
    "data-anim": a ?? void 0,
    ...ze(i.isPending, () => {
      o(e.favorite ? `deflate` : `burst`),
        i.mutate({ accountId: t, originId: e.originId, favorite: !e.favorite, meta: U(e) });
    }),
    onAnimationEnd: () => o(null),
    children: (0, R.jsx)(Ki, { filled: e.favorite, className: Ui.icon }),
  });
}
var J = {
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
  reelOverlay: `p1Kkl2pb`,
  reelIcon: `v46kguBq`,
};
function Ji({ on: e }) {
  return (0, R.jsx)(`span`, {
    className: `${J.pick} ${e ? J.pickOn : ``}`,
    "data-testid": w.clips.tileCheck,
    "data-checked": e,
    "aria-hidden": !0,
    children: e && (0, R.jsx)(Re, { width: 14, height: 14, strokeWidth: 3 }),
  });
}
var Yi = 864e5;
function Xi(e, t) {
  if (e.viewed || e.expiresAt === null) return null;
  let n = e.expiresAt,
    r = Math.floor((n - e.createdAt) / Yi) >= 30 ? n - 30 * Yi : e.createdAt,
    i = n - r,
    a = i > 0 ? Math.min(1, Math.max(0, (t - r) / i)) : 1;
  return {
    progress: a,
    level: a >= 0.85 ? `urgent` : a >= 0.5 ? `warning` : `nonUrgent`,
    daysLeft: Math.max(0, Math.floor((n - t) / Yi)),
  };
}
function Zi(e) {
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
var Qi = 18,
  $i = 4;
function ea({ expiry: e }) {
  let { t } = T(`app`),
    n = 2 * Math.PI * 7;
  return (0, R.jsxs)(`svg`, {
    className: J.ring,
    width: Qi,
    height: Qi,
    viewBox: `0 0 ${Qi} ${Qi}`,
    role: `img`,
    "aria-label": t(`clips.expiresIn`, { count: e.daysLeft }),
    "data-testid": w.clips.expiryRing,
    "data-level": e.level,
    children: [
      (0, R.jsx)(`circle`, { className: J.ringTrack, cx: `50%`, cy: `50%`, r: 7, strokeWidth: $i }),
      (0, R.jsx)(`circle`, {
        className: J.ringArc,
        "data-level": e.level,
        cx: `50%`,
        cy: `50%`,
        r: 7,
        strokeWidth: $i,
        strokeDasharray: n,
        strokeDashoffset: n * e.progress,
      }),
    ],
  });
}
var ta = {
  elimination: [cr, `clips.eventElimination`],
  goal: [lr, `clips.eventGoal`],
  victoryRoyale: [ur, `clips.eventVictoryRoyale`],
};
function na({ event: e }) {
  let { t } = T(`app`),
    [n, r] = ta[e];
  return (0, R.jsx)(n, {
    className: J.mark,
    role: `img`,
    "aria-hidden": !1,
    "aria-label": t(r),
    "data-testid": w.clips.eventMark,
    "data-event": e,
  });
}
function ra({ clip: e }) {
  let { t } = T(`app`);
  if (e.state !== `ready` || e.viewed) return null;
  let n = Xi(On(e), Date.now());
  return (0, R.jsxs)(`span`, {
    className: J.unseenSpot,
    children: [
      (0, R.jsx)(`span`, {
        className: J.newTag,
        "data-testid": w.clips.unseen,
        children: t(`clips.newTag`),
      }),
      n &&
        n.level !== `nonUrgent` &&
        (0, R.jsx)(`span`, { className: J.ringDisc, children: (0, R.jsx)(ea, { expiry: n }) }),
    ],
  });
}
function ia({ clip: e }) {
  let { t } = T(`app`),
    n = e.trimStartMs !== null,
    r = Zi(e.eventType);
  return e.state !== `ready` || (!n && !r)
    ? null
    : (0, R.jsxs)(`span`, {
        className: J.marks,
        children: [
          n &&
            (0, R.jsx)(sr, {
              className: J.mark,
              role: `img`,
              "aria-hidden": !1,
              "aria-label": t(`clips.edited`),
              "data-testid": w.clips.editedMark,
            }),
          r && (0, R.jsx)(na, { event: r }),
        ],
      });
}
function aa({ clip: e, className: t = J.image }) {
  let [n, r] = (0, L.useState)(null),
    i = e.localThumbnailUrl,
    a = i !== null && i !== n ? i : e.thumbnailUrl;
  return a
    ? (0, R.jsx)(`img`, {
        className: t,
        src: a,
        alt: ``,
        loading: `lazy`,
        decoding: `async`,
        draggable: !1,
        onError: () => {
          a === i && r(i);
        },
      })
    : null;
}
var oa = (e) => String(e).padStart(2, `0`);
function sa(e) {
  let t = new Date(e);
  return `${t.getFullYear()}-${oa(t.getMonth() + 1)}-${oa(t.getDate())}`;
}
function ca(e) {
  let t = new Map();
  for (let n of e) {
    let e = sa(n.createdAt),
      r = t.get(e);
    r ? r.clips.push(n) : t.set(e, { key: e, at: n.createdAt, clips: [n] });
  }
  return [...t.values()];
}
async function la(e) {
  let t = await F({ kind: `reelFile`, reelId: e });
  if (t.kind !== `reelFile`) throw new B(t.kind);
  return t.url;
}
async function ua(e, t) {
  let n = await F({ kind: `renderReel`, reelId: e, jobId: t });
  if (n.kind !== `reel`) throw new B(n.kind);
  return n.result;
}
var da = (e) => (e.kind === `gallery` ? `gallery ${e.reason}` : e.kind);
async function fa(e) {
  let { put: t, drop: n } = _.getState(),
    r = (n) => t(e.jobId, { kind: `compose`, percent: n, cancel: e.cancel });
  r(0);
  let i;
  try {
    return (
      (i = await h(e.jobId, ({ fraction: e }) => r(g(e)))),
      e.wanted() ? await ua(e.reelId, e.jobId) : null
    );
  } finally {
    i?.(), n(e.jobId);
  }
}
function pa(e, { failure: t, onAccessLost: n }) {
  if (e === null)
    C(`debug`, `Clips.ReelComposeNotSent`, `reel compose not sent: cancelled or its tile left`);
  else
    switch (e.kind) {
      case `rendered`:
        return;
      case `cancelled`:
        C(`debug`, `Clips.ReelComposeCancelled`, `reel compose cancelled`);
        return;
      case `signedOut`:
        n();
        return;
      case `failed`:
        V(t, da(e.reason));
        return;
      case `unsupported`:
        V(t, `unsupported`);
        return;
    }
}
var ma = (e) => ({
  category: `Clips.ReelRenderFailed`,
  message: `composing a highlight reel failed`,
  toast: e(`clips.reelFailed`),
});
function ha(e) {
  let [t, n] = (0, L.useState)(`checking`),
    [r, i] = (0, L.useState)(null);
  return (
    (0, L.useEffect)(() => {
      let t = !0;
      return (
        la(e)
          .then((e) => {
            t && (i(e), n(e ? `ready` : `notComposed`));
          })
          .catch((e) => {
            C(`warn`, `Clips.ReelFileFailed`, `reel cache not read`, O(e)), t && n(`notComposed`);
          }),
        () => {
          t = !1;
        }
      );
    }, [e]),
    { status: t, setStatus: n, src: r, setSrc: i }
  );
}
function ga(e) {
  let t = A(),
    { t: n } = T(`app`),
    r = ha(e),
    { setStatus: i, setSrc: a } = r,
    o = (0, L.useRef)(null),
    s = (0, L.useRef)(!1),
    c = (0, L.useRef)(!1),
    l = (0, L.useCallback)((e) => {
      o.current === e && (c.current = !0),
        F({ kind: `cancelVideoJob`, jobId: e }).catch((e) =>
          C(`warn`, `Clips.ReelCancelFailed`, `reel compose cancel not delivered`, O(e)),
        );
    }, []);
  (0, L.useEffect)(
    () => (
      (s.current = !0),
      () => {
        (s.current = !1), o.current && l(o.current);
      }
    ),
    [l],
  );
  let u = (0, L.useCallback)(
      (e) => {
        s.current &&
          (e?.kind === `rendered` && a(e.url), i(e?.kind === `rendered` ? `ready` : `notComposed`)),
          pa(e, { failure: ma(n), onAccessLost: () => I(t) });
      },
      [t, n, i, a],
    ),
    d = (0, L.useCallback)(async () => {
      if (o.current) return;
      let t = crypto.randomUUID();
      (o.current = t), (c.current = !1), i(`composing`);
      let r = () => s.current && !c.current;
      try {
        u(await fa({ reelId: e, jobId: t, cancel: () => l(t), wanted: r }));
      } catch (e) {
        s.current && i(`notComposed`), V(ma(n), H(e), e);
      } finally {
        o.current = null;
      }
    }, [e, n, l, i, u]);
  return { status: r.status, src: r.src, start: d };
}
var _a = 4,
  va = (e, t) => e.length === t.length && e.every((e, n) => e === t[n]);
function ya(e, t) {
  for (let n of Object.keys(t))
    if (n === `thumbnails`) {
      if (!va(e.thumbnails, t.thumbnails)) return !1;
    } else if (!Object.is(e[n], t[n])) return !1;
  return Object.keys(e).length === Object.keys(t).length;
}
var ba = (0, L.memo)(function ({
  clip: e,
  accountId: t,
  thumbnails: n,
  autoStart: r,
  onAutoStarted: i,
  onOpenReel: a,
  selecting: o,
  picked: s,
  onToggle: l,
}) {
  let { t: u } = T(`app`),
    d = kn(e),
    f = ga(e.id),
    { status: p, start: m } = f,
    h = (0, L.useRef)(!1);
  (0, L.useEffect)(() => {
    r && p === `notComposed` && !h.current && ((h.current = !0), i(e.id), m());
  }, [r, p, e.id, i, m]);
  let g = (0, R.jsx)(wa, { thumbnails: n });
  return (0, R.jsxs)(`li`, {
    className: `${J.tile} ${s ? J.picked : ``}`,
    "data-testid": w.clips.reelTile,
    "data-clip-id": e.id,
    "data-status": p,
    "data-selected": s || void 0,
    children: [
      o
        ? (0, R.jsx)(Ta, { clip: e, picked: s, onToggle: l, children: g })
        : (0, R.jsx)(xa, { clip: e, accountId: t, reel: f, onOpen: a, children: g }),
      (0, R.jsx)(c, {
        as: `p`,
        className: J.caption,
        children: (0, R.jsx)(`span`, {
          className: J.captionText,
          "data-testid": w.clips.tileCaption,
          children: d
            ? u(`clips.staff.mockTile.caption`, { what: u(`clips.staff.mockTile.${d}`) })
            : u(`clips.reel`),
        }),
      }),
    ],
  });
}, ya);
function xa({ clip: e, accountId: t, reel: n, onOpen: r, children: i }) {
  let { t: a } = T(`app`),
    o = n.status === `ready` ? n.src : null;
  return (0, R.jsxs)(`div`, {
    className: J.media,
    children: [
      (0, R.jsx)(`button`, {
        type: `button`,
        className: J.open,
        disabled: o === null,
        "aria-label": a(`clips.reel`),
        "data-testid": w.clips.reelOpen,
        onClick: () => o && r(e, o),
        children: (0, R.jsxs)(`span`, {
          className: J.thumb,
          children: [
            o && e.localThumbnailUrl ? (0, R.jsx)(aa, { clip: e }) : i,
            o && (0, R.jsx)(Sa, {}),
          ],
        }),
      }),
      o === null &&
        n.status !== `checking` &&
        (0, R.jsx)(Ca, { composing: n.status === `composing`, onStart: n.start }),
      o && (0, R.jsx)(qi, { clip: e, accountId: t, placement: `tile` }),
    ],
  });
}
function Sa() {
  let { t: e } = T(`app`);
  return (0, R.jsx)(`span`, {
    className: J.marks,
    children: (0, R.jsx)(or, {
      className: J.reelIcon,
      role: `img`,
      "aria-hidden": !1,
      "aria-label": e(`clips.reel`),
      "data-testid": w.clips.reelMark,
    }),
  });
}
function Ca({ composing: e, onStart: t }) {
  let { t: n } = T(`app`);
  return (0, R.jsx)(`div`, {
    className: J.reelOverlay,
    children: (0, R.jsx)(s, {
      size: `sm`,
      loading: e,
      "data-testid": w.clips.reelCreate,
      onClick: () => void t(),
      children: n(`clips.reelCreate`),
    }),
  });
}
var wa = (0, L.memo)(
  function ({ thumbnails: e }) {
    return (0, R.jsx)(`span`, {
      className: J.reelThumbs,
      "data-testid": w.clips.reelThumbnails,
      children: e
        .slice(0, _a)
        .map((e, t) =>
          (0, R.jsx)(
            `img`,
            {
              className: J.reelThumb,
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
  (e, t) => va(e.thumbnails, t.thumbnails),
);
function Ta({ clip: e, picked: t, onToggle: n, children: r }) {
  let { t: i } = T(`app`);
  return (0, R.jsx)(`button`, {
    type: `button`,
    className: J.open,
    "aria-pressed": t,
    "aria-label": i(`clips.reel`),
    "data-testid": w.clips.reelPick,
    onClick: () => n(e),
    children: (0, R.jsxs)(`span`, { className: J.thumb, children: [r, (0, R.jsx)(Ji, { on: t })] }),
  });
}
var Ea = `\0`;
function Da(e) {
  return (
    e.kind !== `composite` &&
    e.id !== e.originId &&
    e.state === `ready` &&
    e.stickersIntact &&
    e.localThumbnailUrl === null &&
    !N(e.id)
  );
}
function Oa(e, t, n) {
  F({ kind: `wantThumbnails`, accountId: e, clipIds: t }).catch((e) => {
    n(), C(`warn`, `Clips.ThumbnailsWantFailed`, `edit thumbnails were not asked for`, { ...O(e) });
  });
}
function ka(e, { root: t, wanted: n }, r) {
  let i = new Set(),
    a,
    o = () => {
      clearTimeout(a), (a = setTimeout(() => r([...i]), 300));
    },
    s = new IntersectionObserver(
      (e) => {
        for (let t of e) {
          let e = t.target.dataset.clipId;
          e && (t.isIntersecting ? i.add(e) : i.delete(e));
        }
        o();
      },
      { root: t },
    ),
    c = [...e.querySelectorAll(`li[data-clip-id]`)].filter((e) => n.has(e.dataset.clipId ?? ``));
  for (let e of c) s.observe(e);
  return (
    c.length === 0 && o(),
    () => {
      s.disconnect(), clearTimeout(a);
    }
  );
}
function Aa({ grid: e, root: t, clips: n, accountId: r }) {
  let i = (0, L.useMemo)(
      () =>
        n
          .filter(Da)
          .map((e) => e.id)
          .join(` `),
      [n],
    ),
    a = (0, L.useRef)(``);
  (0, L.useEffect)(() => {
    if (e)
      return ka(e, { root: t, wanted: new Set(i ? i.split(` `) : []) }, (e) => {
        let t = e.length === 0 ? `` : `${r} ${e.join(` `)}`;
        t !== a.current &&
          ((a.current = t),
          Oa(r, e, () => {
            a.current === t && (a.current = Ea);
          }));
      });
  }, [e, t, i, r]),
    (0, L.useEffect)(
      () => () => {
        a.current && Oa(``, [], () => {}), (a.current = ``);
      },
      [],
    );
}
function Y(e) {
  let t = Math.max(0, Math.round(e / 1e3));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, `0`)}`;
}
var ja = new Map(),
  Ma = [],
  Na = (e) => {},
  Pa = { autoCompose: new Set(), onAutoComposed: () => {}, onOpen: () => {} };
function Fa({
  clips: e,
  accountId: t,
  scrollRoot: n = null,
  onOpen: r,
  reelThumbnails: i = ja,
  selection: a = null,
  reels: o = Pa,
}) {
  let { i18n: s } = T(`app`),
    l = (0, L.useMemo)(() => ca(e), [e]),
    [u, d] = (0, L.useState)(null);
  return (
    Aa({ grid: u, root: n, clips: e, accountId: t }),
    (0, R.jsx)(`div`, {
      ref: d,
      className: J.days,
      "data-testid": w.clips.grid,
      children: l.map((e) =>
        (0, R.jsxs)(
          `section`,
          {
            className: J.day,
            "data-testid": w.clips.day,
            "data-day": e.key,
            children: [
              (0, R.jsxs)(`div`, {
                className: J.dayTitle,
                children: [
                  (0, R.jsx)(c, {
                    as: `h2`,
                    className: J.dayHeader,
                    "data-testid": w.clips.dayHeader,
                    children: v(e.at, s.language),
                  }),
                  (0, R.jsx)(Ia, { clips: e.clips }),
                ],
              }),
              (0, R.jsx)(`ul`, {
                className: J.grid,
                children: e.clips.map((e) => {
                  let n = {
                    selecting: a !== null,
                    picked: a?.picked.has(rn(e)) ?? !1,
                    onToggle: a?.toggle ?? Na,
                  };
                  return e.kind === `composite`
                    ? (0, R.jsx)(
                        ba,
                        {
                          clip: e,
                          accountId: t,
                          thumbnails: i.get(e.id) ?? Ma,
                          autoStart: o.autoCompose.has(e.id),
                          onAutoStarted: o.onAutoComposed,
                          onOpenReel: o.onOpen,
                          ...n,
                        },
                        e.originId,
                      )
                    : (0, R.jsx)(za, { clip: e, accountId: t, onOpen: r, ...n }, e.originId);
                }),
              }),
            ],
          },
          e.key,
        ),
      ),
    })
  );
}
function Ia({ clips: e }) {
  let { t } = T(`app`),
    n = e.filter(rt).length;
  return n === 0
    ? null
    : (0, R.jsx)(`span`, {
        className: J.unseenDot,
        role: `img`,
        "aria-label": n > 9 ? t(`clips.newCountMany`) : t(`clips.newCount`, { count: n }),
        "data-testid": w.clips.dayUnseen,
      });
}
var La = {
  initialized: `clips.uploadStatus.processing`,
  queued: `clips.uploadStatus.queued`,
  processing: `clips.uploadStatus.processing`,
  pendingModeration: `clips.uploadStatus.pendingModeration`,
  blocked: `clips.uploadStatus.blocked`,
  completed: `clips.uploadStatus.processing`,
  error: `clips.uploadStatus.unknown`,
  unknown: `clips.uploadStatus.unknown`,
};
function Ra({ clip: e }) {
  let { t } = T(`app`),
    n = t(La[e.uploadStatus]);
  return (0, R.jsxs)(`span`, {
    className: J.processing,
    role: `progressbar`,
    "aria-label": n,
    children: [
      (0, R.jsx)(`span`, {
        className: J.uploadStatus,
        "data-testid": w.clips.uploadStatus,
        "data-status": e.uploadStatus,
        "aria-hidden": !0,
        children: n,
      }),
      (0, R.jsx)(`span`, { className: J.processingBar }),
    ],
  });
}
var za = (0, L.memo)(function ({
    clip: e,
    accountId: t,
    onOpen: n,
    selecting: r,
    picked: i,
    onToggle: a,
  }) {
    let { t: o } = T(`app`),
      s = kn(e),
      l = e.state === `ready`;
    return (0, R.jsxs)(`li`, {
      className: `${J.tile} ${i ? J.picked : ``}`,
      "data-testid": w.clips.tile,
      "data-clip-id": e.id,
      "data-state": e.state,
      "data-selected": i || void 0,
      children: [
        (0, R.jsxs)(`div`, {
          className: J.media,
          children: [
            (0, R.jsx)(`button`, {
              type: `button`,
              className: J.open,
              disabled: !r && !l,
              "aria-pressed": r ? i : void 0,
              "data-testid": w.clips.tileOpen,
              onClick: () => (r ? a(e) : n(e)),
              children: (0, R.jsxs)(`span`, {
                className: J.thumb,
                children: [
                  (0, R.jsx)(aa, { clip: e }),
                  r ? (0, R.jsx)(Ji, { on: i }) : (0, R.jsx)(ra, { clip: e }),
                  (0, R.jsx)(ia, { clip: e }),
                  !l && (0, R.jsx)(Ra, { clip: e }),
                  e.durationMs !== null &&
                    (0, R.jsx)(`span`, { className: J.duration, children: Y(e.durationMs) }),
                ],
              }),
            }),
            l && !r && (0, R.jsx)(qi, { clip: e, accountId: t, placement: `tile` }),
          ],
        }),
        (0, R.jsxs)(c, {
          as: `p`,
          className: J.caption,
          "data-seen": l ? (e.viewed ? `seen` : `unseen`) : void 0,
          children: [
            l && !e.viewed && (0, R.jsx)(`span`, { className: J.captionDot, "aria-hidden": !0 }),
            (0, R.jsx)(`span`, {
              className: J.captionText,
              "data-testid": w.clips.tileCaption,
              children: s
                ? o(`clips.staff.mockTile.caption`, { what: o(`clips.staff.mockTile.${s}`) })
                : e.gameName,
            }),
          ],
        }),
      ],
    });
  }),
  Ba = `https://www.epicgames.com/help/contact-us`;
function Va(e) {
  return e === `` || e === `.` || e === `..`
    ? null
    : `https://www.fortnite.com/creative/island-codes/${encodeURIComponent(e)}`;
}
function Ha(e) {
  te(`User.ClipsLinkOpened`, { link: e, clips_session_id: Jn() });
}
async function Ua(e) {
  try {
    xe(await be.openUrl(e));
  } catch (e) {
    C(`warn`, `Clips.LinkOpenFailed`, `a Clips link did not open`, O(e));
  }
}
var X = {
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
function Wa({ mock: e = !1 }) {
  let { t: n } = T(`app`);
  return (0, R.jsxs)(`div`, {
    className: X.banned,
    "data-testid": w.clips.accountBanned,
    "data-mock": e ? `true` : void 0,
    children: [
      (0, R.jsx)(t, { title: n(`clips.accountBanned`), description: n(`clips.accountBannedBody`) }),
      (0, R.jsx)(s, {
        size: `sm`,
        variant: `secondary`,
        "data-testid": w.clips.accountBannedSupport,
        onClick: () => {
          e || Ha(`support`), Ua(Ba);
        },
        children: n(`clips.accountBannedSupport`),
      }),
    ],
  });
}
function Ga() {
  let e = D((e) => e.accountId),
    t = Be((t) => e !== null && t.pending === e),
    [n, r] = (0, L.useState)(t ? e : null);
  return (
    t && n !== e && r(e),
    (0, L.useEffect)(() => {
      n !== null && Be.getState().markShown(n);
    }, [n]),
    n !== null && n === e
  );
}
var Ka = `clip`,
  qa = 103,
  Ja = 150,
  Ya = /[\p{Cc}<>:"/\\|?*]+/gu,
  Xa = /\p{Cf}/gu,
  Za = /^(con|prn|aux|nul|conin\$|conout\$|com[0-9¹²³]|lpt[0-9¹²³])$/i,
  Qa = new TextEncoder();
function $a(e, { units: t, bytes: n }) {
  let r = ``,
    i = 0;
  for (let a of e) {
    let e = Qa.encode(a).length;
    if (r.length + a.length > t || i + e > n) break;
    (r += a), (i += e);
  }
  return r;
}
function eo(e) {
  let t = e.replace(Xa, ``).replace(/\s+/g, ` `).replace(Ya, `_`).replace(/_+/g, `_`),
    n = (e) => e.replace(/^[\s._]+|[\s._]+$/g, ``),
    r = n(t);
  if (r === ``) return Ka;
  let i = Za.test((r.split(`.`)[0] ?? ``).trimEnd()),
    a = +!!i,
    o = n($a(r, { units: qa - a, bytes: Ja - a }));
  return i ? `_${o}` : o;
}
var to = (e) => String(e).padStart(2, `0`);
function no(e, t = new Date()) {
  let n = `${t.getFullYear()}-${to(t.getMonth() + 1)}-${to(t.getDate())}`,
    r = `${to(t.getHours())}-${to(t.getMinutes())}`;
  return `${eo(e.gameName)}_${n}_${r}.mp4`;
}
var ro = { kind: `idle` },
  io = { kind: `running` };
async function ao({ clipId: e, path: t, jobId: n }) {
  let r = await F({ kind: `exportClip`, id: e, destPath: t, jobId: n });
  if (r.kind !== `export`) throw new B(r.kind);
  return r.result;
}
var oo = (e) => (e.kind === `gallery` ? `gallery ${e.reason}` : e.kind),
  so = (e) => (/\.mp4$/i.test(e) ? e : `${e}.mp4`);
async function co(e, t) {
  try {
    let t = await Ve({ defaultPath: no(e), filters: [{ name: `MP4`, extensions: [`mp4`] }] });
    return t && so(t);
  } catch (e) {
    return V(t, `dialog`, e), null;
  }
}
function lo(e, { path: t, onAccessLost: n, failure: r }) {
  switch (e.kind) {
    case `exported`:
      return { kind: `done`, path: t };
    case `signedOut`:
      return n(), ro;
    case `unsupported`:
      return V(r, `unsupported`), ro;
    case `failed`:
      return V(r, oo(e.reason)), ro;
    case `cancelled`:
      return ro;
    default:
      return e;
  }
}
function uo(e) {
  F({ kind: `revealExport`, path: e }).catch((e) =>
    C(`warn`, `Clips.ExportRevealFailed`, `exported clip not shown`, O(e)),
  );
}
function fo() {
  let e = A(),
    { t } = T(`app`),
    [n, r] = (0, L.useState)(ro),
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
          C(`warn`, `Clips.ExportCancelFailed`, `export cancel not delivered`, O(e)),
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
    (i.current = e.jobId), (s.current = !1), r(io);
    let { put: t, drop: n } = _.getState(),
      a = () => l(e.jobId),
      u = (n) => t(e.jobId, { kind: `export`, percent: n, cancel: a });
    u(0);
    let d;
    try {
      return (
        (d = await h(e.jobId, ({ fraction: e }) => u(g(e)))),
        !o.current || s.current ? null : await ao(e)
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
          let n = await co(t, c);
          if (!n || !o.current) return;
          let i = await d({ clipId: t.id, path: n, jobId: crypto.randomUUID() }),
            a = i ? lo(i, { path: n, onAccessLost: () => I(e), failure: c }) : ro;
          o.current && r(a);
        } finally {
          a.current = !1;
        }
      }
    },
    cancel: u,
    reveal: uo,
    state: n,
  };
}
function po({ onCancel: e, focusRef: t }) {
  let { t: n } = T(`app`);
  return (0, R.jsx)(s, {
    size: `sm`,
    variant: `secondary`,
    ref: t,
    "data-testid": w.clips.exportCancel,
    onClick: e,
    children: n(`clips.exportCancel`),
  });
}
function mo({ onReveal: e, focusRef: t }) {
  let { t: n } = T(`app`);
  return (0, R.jsxs)(R.Fragment, {
    children: [
      (0, R.jsx)(c, {
        as: `span`,
        role: `status`,
        "data-testid": w.clips.exportDone,
        children: n(`clips.exported`),
      }),
      (0, R.jsx)(s, {
        size: `sm`,
        variant: `secondary`,
        ref: t,
        "data-testid": w.clips.showInFolder,
        onClick: e,
        children: n(`clips.showInFolder`),
      }),
    ],
  });
}
function ho({ clip: e, disabled: t }) {
  let { t: n } = T(`app`),
    { start: r, cancel: i, reveal: a, state: o } = fo(),
    c = (0, L.useRef)(null),
    l = (0, L.useRef)(o.kind);
  return (
    (0, L.useEffect)(() => {
      l.current !== o.kind &&
        ((l.current = o.kind),
        (document.activeElement === null || document.activeElement === document.body) &&
          c.current?.focus());
    }, [o.kind]),
    o.kind === `running`
      ? (0, R.jsx)(po, { onCancel: i, focusRef: c })
      : o.kind === `done`
        ? (0, R.jsx)(mo, { onReveal: () => a(o.path), focusRef: c })
        : (0, R.jsx)(s, {
            size: `sm`,
            variant: `secondary`,
            leftIcon: (0, R.jsx)(Ce, { width: 18, height: 18 }),
            disabled: t,
            ref: c,
            "data-testid": w.clips.exportButton,
            onClick: () => void r(e),
            children: n(`clips.export`),
          })
  );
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
};
function go({
  muted: e,
  onMute: t,
  playing: n,
  onToggle: r,
  position: i,
  length: a,
  ready: s,
  onSeek: l,
}) {
  let { t: u } = T(`app`),
    d = e ? Le : je,
    f = n ? Ee : Pe;
  return (0, R.jsxs)(`div`, {
    className: Z.controls,
    children: [
      (0, R.jsx)(o, {
        "aria-label": u(e ? `clips.unmute` : `clips.mute`),
        "aria-pressed": e,
        "data-testid": w.clips.mute,
        icon: (0, R.jsx)(d, { width: 20, height: 20 }),
        onClick: t,
      }),
      (0, R.jsx)(o, {
        "aria-label": u(n ? `clips.pause` : `clips.play`),
        "data-testid": w.clips.playPause,
        icon: (0, R.jsx)(f, { width: 20, height: 20 }),
        onClick: r,
      }),
      (0, R.jsx)(`input`, {
        className: Z.scrubber,
        type: `range`,
        min: 0,
        max: a,
        step: 0.05,
        value: Math.min(i, a),
        "aria-label": u(`clips.seek`),
        "data-testid": w.clips.scrubber,
        onChange: (e) => l(Number(e.currentTarget.value)),
        disabled: !s,
      }),
      (0, R.jsx)(c, { as: `span`, className: Z.time, children: `${Y(i * 1e3)} / ${Y(a * 1e3)}` }),
    ],
  });
}
var _o = { overlay: `k2eIFK8w`, layer: `rG82YPvI`, sticker: `JoSUIPJr` };
function vo({ annotations: e, stickerImages: t, sourceSize: n, frame: r }) {
  let i = { x: 0, y: 0, w: r.w, h: r.h };
  return (0, R.jsx)(`div`, {
    className: _o.layer,
    style: { left: r.x, top: r.y, width: r.w, height: r.h },
    "data-testid": w.clips.stickerLayer,
    children: e.map((e) => {
      let r = t.get(e.resourceId);
      if (!r) return null;
      let a = Or(e, n, i);
      return (0, R.jsx)(
        `img`,
        {
          className: _o.sticker,
          src: r,
          alt: ``,
          draggable: !1,
          "data-testid": w.clips.sticker,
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
function yo({ clip: e, fill: t, stickerImages: n }) {
  let r = Si(),
    i = Tr(e);
  if (!i || e.annotations.length === 0) return null;
  let a = r.size && (t ? Dr : Er)(i, r.size);
  return (0, R.jsx)(`div`, {
    ref: r.ref,
    className: _o.overlay,
    children:
      a &&
      (0, R.jsx)(vo, { annotations: e.annotations, stickerImages: n, sourceSize: i, frame: a }),
  });
}
var bo = new WeakMap();
function xo() {
  let e = A(),
    [t, n] = (0, L.useState)(() => bo.get(e) ?? !1);
  return [
    t,
    (0, L.useCallback)(
      (t) => {
        bo.set(e, t), n(t);
      },
      [e],
    ),
  ];
}
async function So(e) {
  if (await Co(e)) return `island_game`;
  let t = Va(e);
  return t && (await Ua(t)), `island`;
}
async function Co(e) {
  try {
    let t = await F({ kind: `playIsland`, code: e });
    if (t.kind !== `island`) throw Error(`postparty playIsland answered ${t.kind}`);
    return t.played;
  } catch (e) {
    return (
      C(`warn`, `Clips.IslandPlayFailed`, `the island could not be played; opening its page`, O(e)),
      !1
    );
  }
}
var wo = {
    1: `mediaErrAborted`,
    2: `mediaErrNetwork`,
    3: `mediaErrDecode`,
    4: `mediaErrSrcNotSupported`,
  },
  To = () => ({
    openedAt: performance.now(),
    startMs: null,
    playingSince: null,
    watchMs: 0,
    stalls: 0,
  });
function Q(e) {
  e.playingSince !== null &&
    ((e.watchMs += performance.now() - e.playingSince), (e.playingSince = null));
}
function Eo(e, t) {
  let n = {
    playing: () => {
      let e = performance.now();
      (t.startMs ??= e - t.openedAt), (t.playingSince ??= e);
    },
    waiting: () => {
      t.startMs !== null && !e.seeking && (t.stalls += 1), Q(t);
    },
    pause: () => Q(t),
    ended: () => Q(t),
    error: () => Q(t),
    emptied: () => Q(t),
  };
  for (let [t, r] of Object.entries(n)) e.addEventListener(t, r);
  return () => {
    for (let [t, r] of Object.entries(n)) e.removeEventListener(t, r);
  };
}
function Do(e) {
  let t = e?.error?.code;
  return (t && wo[t]) || `sourceFailed`;
}
function Oo(e, t, n) {
  let r = {
    createdAt: e.createdAt,
    kind: e.kind,
    watchMs: t.watchMs,
    startMs: t.startMs,
    stallCount: t.stalls,
    error: n,
  };
  return F({ kind: `reportViewed`, originId: e.originId, meta: U(e), view: r }).catch((e) =>
    C(`warn`, `Clips.ViewReportFailed`, `reporting a clip view failed`, O(e)),
  );
}
function ko(e, t) {
  let n = e.current;
  return n?.clipId === t ? (clearTimeout(n.timer), n.release(), (e.current = null), n.watch) : To();
}
function Ao({ videoRef: e, clip: t, failed: n }) {
  let r = (0, L.useRef)(n);
  (0, L.useEffect)(() => {
    r.current = n;
  }, [n]);
  let i = (0, L.useRef)(null);
  (0, L.useEffect)(() => {
    let n = e.current,
      a = ko(i, t.id),
      o = n ? Eo(n, a) : () => {};
    return () => {
      if ((o(), Q(a), M.getState().playFailure)) return;
      let e = r.current ? Do(n) : null,
        s = Xn(),
        c = setTimeout(() => {
          i.current?.timer === c && (i.current = null), Oo(t, a, e).finally(s);
        }, 0);
      i.current = { clipId: t.id, watch: a, timer: c, release: s };
    };
  }, [t.id]);
}
var jo = 24,
  Mo = new Map();
function No(e) {
  return (
    e instanceof HTMLElement &&
    (e.isContentEditable || [`INPUT`, `SELECT`, `TEXTAREA`].includes(e.tagName))
  );
}
var Po = (e) => No(e) && !(e instanceof HTMLInputElement && e.type === `range`);
function Fo({ muted: e, setMuted: t, steps: n, held: r }) {
  let i = n?.onPrevious,
    a = n?.onNext;
  (0, L.useEffect)(() => {
    if (r) return;
    let n = (n) => {
      if (n.repeat || n.defaultPrevented || n.altKey || n.ctrlKey || n.metaKey || n.shiftKey)
        return;
      if (n.key === `m` || n.key === `M`) {
        if (Po(n.target)) return;
        n.preventDefault(), t(!e);
        return;
      }
      if (No(n.target)) return;
      let r = n.key === `ArrowLeft` ? i : n.key === `ArrowRight` ? a : void 0;
      r && (n.preventDefault(), r());
    };
    return window.addEventListener(`keydown`, n), () => window.removeEventListener(`keydown`, n);
  }, [i, a, e, t, r]);
}
function Io({
  clip: e,
  mediaExpiresAt: t,
  resign: n,
  onClose: r,
  steps: i,
  actions: a,
  onDelete: o,
  held: u = !1,
  stickerImages: d = Mo,
}) {
  let { t: f } = T(`app`),
    p = zi(e, t, n),
    { videoRef: m, range: h, stopped: g } = p;
  Ao({ videoRef: m, clip: e, failed: p.failed });
  let [_, v] = xo(),
    [y, b] = (0, L.useState)(!1);
  (0, L.useEffect)(() => {
    m.current && (m.current.muted = _);
  }, [_, e.id]),
    Fo({ muted: _, setMuted: v, steps: i, held: u });
  let x = y ? `fill` : `fit`;
  return (0, R.jsxs)(l, {
    isOpen: !0,
    onClose: r,
    title: e.gameName,
    size: `xl`,
    "data-testid": w.clips.viewer,
    headerActions: (0, R.jsxs)(R.Fragment, {
      children: [(0, R.jsx)(Lo, { fill: y, onToggle: () => b(!y) }), a],
    }),
    children: [
      (0, R.jsx)(`div`, {
        className: Z.frame,
        children: (0, R.jsxs)(`div`, {
          className: Z.stage,
          "data-mode": x,
          children: [
            !y &&
              e.thumbnailUrl &&
              (0, R.jsx)(`img`, {
                className: Z.backdrop,
                src: e.thumbnailUrl,
                alt: ``,
                "aria-hidden": `true`,
                draggable: !1,
                "data-testid": w.clips.backdrop,
              }),
            (0, R.jsx)(
              `video`,
              {
                ref: m,
                className: Z.video,
                "data-mode": x,
                src: p.src,
                playsInline: !0,
                preload: `auto`,
                "data-testid": w.clips.video,
                ...p.videoEvents,
              },
              e.id,
            ),
            (0, R.jsx)(yo, { clip: e, fill: y, stickerImages: d }),
            g &&
              (0, R.jsx)(`div`, {
                className: Z.overlay,
                children: (0, R.jsx)(s, {
                  "data-testid": w.clips.replay,
                  onClick: p.replay,
                  children: f(`clips.replay`),
                }),
              }),
          ],
        }),
      }),
      p.failed
        ? (0, R.jsx)(c, {
            as: `p`,
            color: `critical`,
            className: Z.playError,
            "data-testid": w.clips.playError,
            children: f(`clips.playFailed`),
          })
        : (0, R.jsx)(go, {
            muted: _,
            onMute: () => v(!_),
            playing: p.playing,
            onToggle: p.toggle,
            position: p.position,
            length: p.length,
            ready: h !== null,
            onSeek: p.seek,
          }),
      e.islandCode && (0, R.jsx)(Ro, { code: e.islandCode, mock: N(e.originId) }),
      (0, R.jsx)(zo, { onDelete: o, steps: i }),
    ],
  });
}
function Lo({ fill: e, onToggle: t }) {
  let { t: n } = T(`app`),
    r = e ? dr : fr;
  return (0, R.jsx)(o, {
    "aria-label": n(`clips.displayMode`),
    "data-testid": w.clips.displayMode,
    "data-mode": e ? `fill` : `fit`,
    icon: (0, R.jsx)(r, { width: jo, height: jo }),
    onClick: t,
  });
}
function Ro({ code: e, mock: t }) {
  let { t: n } = T(`app`),
    r = (0, L.useRef)(!1);
  return Va(e)
    ? (0, R.jsxs)(c, {
        as: `p`,
        className: Z.island,
        children: [
          n(`clips.island.label`),
          ` `,
          (0, R.jsx)(`button`, {
            type: `button`,
            className: Z.islandLink,
            "data-testid": w.clips.islandLink,
            onClick: () => {
              r.current ||
                ((r.current = !0),
                So(e)
                  .then((e) => {
                    t || Ha(e);
                  })
                  .finally(() => {
                    r.current = !1;
                  }));
            },
            children: e,
          }),
        ],
      })
    : null;
}
function zo({ onDelete: e, steps: t }) {
  let { t: n } = T(`app`);
  return (0, R.jsxs)(`div`, {
    className: Z.actions,
    children: [
      e &&
        (0, R.jsx)(o, {
          className: Z.delete,
          "aria-label": n(`clips.delete`),
          title: n(`clips.delete`),
          "data-testid": w.clips.delete,
          icon: (0, R.jsx)(Me, { width: 20, height: 20 }),
          onClick: e,
        }),
      (0, R.jsx)(`span`, { className: Z.spacer }),
      t && (0, R.jsx)(Bo, { steps: t }),
    ],
  });
}
function Bo({ steps: { onPrevious: e, onNext: t, nextLoading: n } }) {
  let { t: r } = T(`app`);
  return (0, R.jsxs)(R.Fragment, {
    children: [
      (0, R.jsx)(s, {
        size: `sm`,
        variant: `secondary`,
        leftIcon: (0, R.jsx)(Te, {}),
        "data-testid": w.clips.previous,
        disabled: !e,
        onClick: e,
        children: r(`clips.previous`),
      }),
      (0, R.jsx)(s, {
        size: `sm`,
        variant: `secondary`,
        rightIcon: (0, R.jsx)(Oe, {}),
        "data-testid": w.clips.next,
        disabled: !t,
        loading: n,
        onClick: t,
        children: r(`clips.next`),
      }),
    ],
  });
}
function Vo({ accountId: e, clip: t, familyOf: n, onAsk: r, onDeleted: i }) {
  let [a, o] = (0, L.useState)(null),
    s = Ut();
  return {
    confirming: a !== null,
    deleting: s.isPending,
    reelCount: a?.reelIds.length ?? 0,
    ask: () => {
      r(), o({ accountId: e, originId: t.originId, meta: U(t), ...n(t.originId) });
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
function Ho(e) {
  return e.nav.open ? (0, R.jsx)(Uo, { ...e, clip: e.nav.open }) : null;
}
function Uo({ nav: e, clip: t, accountId: n, familyOf: r, videoExpiresAt: i, onEdit: a }) {
  let o = Wn(),
    s = Vo({ accountId: n, clip: t, familyOf: r, onAsk: e.cancelAdvance, onDeleted: e.close }),
    c = s.confirming,
    l = ji({
      originId: t.originId,
      gameName: t.gameName,
      enabled: t.annotations.length > 0 && Tr(t) !== null,
    });
  return (0, R.jsxs)(R.Fragment, {
    children: [
      (0, R.jsx)(Io, {
        clip: t,
        mediaExpiresAt: i.get(t.id) ?? null,
        resign: o,
        onClose: e.close,
        steps: {
          onPrevious: c ? void 0 : e.onPrevious,
          onNext: c ? void 0 : e.onNext,
          nextLoading: e.advancing,
        },
        actions: (0, R.jsxs)(R.Fragment, {
          children: [
            (0, R.jsx)(qi, { clip: t, accountId: n, placement: `viewer` }, t.id),
            Wo(t) &&
              (0, R.jsx)(Ko, {
                disabled: c,
                onClick: () => {
                  a(t), e.close();
                },
              }),
            Go(t) && (0, R.jsx)(ho, { clip: t, disabled: c }, `export-${t.id}`),
          ],
        }),
        onDelete: s.ask,
        held: c,
        stickerImages: l.images,
      }),
      s.confirming &&
        (0, R.jsx)(Sr, {
          reelCount: s.reelCount,
          deleting: s.deleting,
          onCancel: s.cancel,
          onConfirm: s.confirm,
        }),
    ],
  });
}
var Wo = (e) =>
    e.kind === `simple` &&
    e.state === `ready` &&
    e.stickersIntact &&
    (e.originDurationMs ?? e.durationMs ?? 0) > 0,
  Go = (e) => e.kind === `simple` && e.state === `ready`;
function Ko({ disabled: e, onClick: t }) {
  let { t: n } = T(`app`);
  return (0, R.jsx)(s, {
    size: `sm`,
    variant: `secondary`,
    leftIcon: (0, R.jsx)(we, { width: 18, height: 18 }),
    disabled: e,
    "data-testid": w.clips.editButton,
    onClick: t,
    children: n(`clips.edit`),
  });
}
var qo = () => Promise.resolve(null),
  Jo = () => {};
function Yo(e) {
  return e.reel ? (0, R.jsx)(Xo, { ...e, reel: e.reel }, e.reel.id) : null;
}
function Xo({ reel: e, accountId: t, familyOf: n, onClose: r }) {
  let i = Vo({ accountId: t, clip: e, familyOf: n, onAsk: Jo, onDeleted: r });
  return (0, R.jsxs)(R.Fragment, {
    children: [
      (0, R.jsx)(Io, {
        clip: e,
        mediaExpiresAt: null,
        resign: qo,
        onClose: r,
        actions: (0, R.jsx)(qi, { clip: e, accountId: t, placement: `viewer` }),
        onDelete: i.ask,
        held: i.confirming,
      }),
      i.confirming &&
        (0, R.jsx)(Sr, {
          reelCount: i.reelCount,
          deleting: i.deleting,
          onCancel: i.cancel,
          onConfirm: i.confirm,
        }),
    ],
  });
}
var Zo = {
    xbox: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAPmSURBVHgBvVhdSFNRHD/bMrFFaoIvfuRLoL34ECTRQ4IJ0luEFFn0YQ17KqJPIR2FEFKEqwgfKnqSfPCtB4uQpCgJw3Joi8lWE91kX25ufmzu9Duy1fV6du+5c+sH427n/r/O7/9xz66OaITT6aypqKhoopQ26PX6PVgyrq6uFhsMBn08Hg/j6sO6KxqNvsXvd4WFhSMkB9DNzc2djcViH6lGQOdnOBxu6+/v3yniyCAi5PP5WgsKCnZj51vgIx9XIeNgLpBIJNgmjNXV1SV1dXU/+vr6YiTbsNlstUhJDxw5OKQElpaWusHMQfK/YTabGWNnWGBgw4dPB74XkWwC6SnHDkfxmVhcXGyFU72gqk5NwGQy5a2srJxGGoeT7FYpKlit1u1QmJClwDE5ObmfbBLMOdL4QW5bMSjcfMjrFOyIIh23SYZAlx1ntcWzjdEwxFVyuVyHqQpQyPeIRoCVDqqOyxsUl5eXbQKKFLu19Pb25okEA/FOEZvIAGPvXzOAtlNUEKFQ6AERBBrjqqhd1qFSdt6IKCFl34hGQOeViG10tGdNYXp6ulxEAbUwS9XalAPoFFH+AOWhXm80Gg+JGNbpdLfwcRKNgE4QlyOok7iaLEZOI6P0iVrYYMeiZMhut5eqsYdm6FLzg9L5zCgdUpFzKDkLBoN7kzIJv9/fohQUCndUyRGay8vmhEdJyOv1Hk3nAIV4EkYiMpXOdPKwtY8FruSPUOWIX6YzHolE2hVU0waFtHRlGhDbSRXPKOruOlUHNyisFyF1/rQBobKDvBtI5R2ewYWFhWtUEOuG3Xp2L6QNCBR+ki+iRZ2Dg4OlckOY0ueoRoDNm3I7zc3NBtTfiFwWJEQZQ4/lN9A5N+RG3G53HQKN0QyAlr/IYbpRLgdGv7LnTZt0EYXsGRgYKJHlvYqKT1su2IZkMekQlFUqg1gekbGxsTJElpBE+UKqhVPets0Gw4DSmJ2ZmdkltY0ALkllkMaGtRtIxfvUosfjqZUqQeg5zRLA/rCMedZxoeRth7RY2UGdsfNLFkwLzTJgs13qg/2ZZOuY8t1/F9FRRnSDE7S+Tq2hE7bSLKSKgwB79qX8oLPus5METqxl6ypsfn6+CQzdTf1mnUZzBMyhZ5LsXEFxb+jqNYyPjzdK8uugOQKrG2y4OLnxY0QNSN8BmmMgIyd4vrl/AnGo2kJyDLwlqRQWtlgs+RgFdpojIGW/qdbjMNJWKXpA1wJ01Beci2pIpsDcOE+zU+AB9vRnD1ayWUxNTRUiMFMmgbG3IriYabbfiqQAw/V4Bj1lL6IwZQOcANxIy3dce9izCW9Tdmix/wcmhNz3RLMpZAAAAABJRU5ErkJggg==`,
    playStation: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAAkCAYAAAAdFbNSAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAARWSURBVHgB7ZhdaFxFFMcnySbZJJvtbgIbMWmIiHkISpUIyhprQlH8wjcV9KF98KVCLCIiCMIKomAVWnwQEdSCQetDKKjFUGHTLyg0oaQNoc1u0k2bD5JssrtJyNcme/ub7W67vbk3mZs06X3oH4a5986Zuf9z5syZOSPEFhGLxX5JJpNnZ2dnj2qa1kzxCLtjbm7uLy0HKJBcXl4+FY1GPxofH39c2BF60nqgwzVkvh8dHW0UdsFGpHOxuro6SLWfbnliC8gXO4j8/PzHqH6D+CDKvic2iW0lLa1LdZQS0TXVlZWVtdEcEA8C67nHysrKMSlDhPHwGjOSmZ+f/1RYxLZauqCg4LqsvV5vHOU6jWRKSkq+DYVCDcICdsynXS5Xwqyturr6oLCAHV2IZnA6ne9bkbcF6by8PG9vb+8jqvK2IC2B3ytv/7YhXVxcvFtV1jakidspVVnbkOaUOK0qaxvS/f39YVVZW5BmY+xsamqaVZW3BelwOPydFXk7kP6yvr7+XysdHMIiMunUfg5DbxYWFr6s2o8N5MDIyEi7z+drdjgcXj4lFhcX2zl7nBHbAUl0amrqXYj+n3OCS8q2DZKAgNmYra2txbTXZcvQ0NCjQjE5MLV0Y2NjYVdX1wscKz/g9Y2KiopNJ6zT09O7sO5TZC77SktLny0qKnqSZ7ltO7MytbW1gtRsiccQszKeSCROciY5TfzunpiYEOXl5fJEaPyDmZmZF9H8SCqViq1jQWVL9/T0+MzO0iogSb46OTn58cLCgpyRe8mOjY0dROCi4lhBtD+gQlq7Pf2mIAmQeeMRNpdDzMiH1D9gkEkD0euUp9NkIboHqw5qGwC5c0zfF5ruXmMzpHGNGP2+YZ08r5/pYDDoWlpa+ttoML7/J2UcRIAT1HVGrsLgE2QfP+LXp/Dp87ltkjy+FxfqiEPyeGVl5Z+M2alvxCB7iSbvkCzIs7Xh+qHfzezPzXK33/WdAoGAMx6PvyKti9ZpwgqW9jDtr9N3zZ7Ahc5zjPMVxpnS1kcKt/kJpd3pjpFIxI8P3dRLoXmU6tfMjwMo0Zar4GZDXkdHx24s+gnjXdA2IMo/5lDqJM8vrTE7H+uGh4c/x7cvaYqwQpragzVbqYOy3zryKVlAkPoQs+o1cpN0nMY3I1Rfy9LX1/cEu5afGPkMMXIPC7CCuOrOUXCVbzd4vCwUIA0C4Sv4o0u+UxuKoUwYsm3d3d3H/X7/1WwDxpRZjbyGEDU1NXdJ56KhoSFEJcsxcZ+QJawnSoljgJ8h+w8bx9k1AsRltv63eZSz2iV1kN/vx4Hpolh7g2QKrD4P0T+w7L6WlhYfadZnRoQzaMYLdrGHyFSsJfvR8oFJD0LUYarD7FhysbwKqdekW+nEtIw/txFi29nSlUIlrlHq8XiKkF9xu913uG7p9tIMAwMD9VVVVW9BPsrrifSPrMX0NLh5cnNpuRfDJFln1zJr7yF2DLcAKP1Os+UbIRcAAAAASUVORK5CYII=`,
    nintendo: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAQCAYAAAAS7Y8mAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAFaSURBVHgBlZQxT8MwEIUvKBA1KCETWbMyMyIhOrOws7DQFUZWZhhgQGzALyiqYG/FgPgFICY6sAQJkm6JhAjPwpHcy5G6T/pk+2y/Xlz7iJiqqkrAAGTVtPp6/s6ITcC12sN9XG6KZgi+wBH41FP7YImaCsEe2MLeruM4Y5KEyRvwBjosfgXuhYxNDcw9C8x7B5yCDhaegUsQYfxDs7VpDlw2uZKm6Xscxz30D3TsFXzTbEXUknGtF6OfkV3GU3KlIP4EdSs2lCH6T0VRrHueR/Pov4yV+aMyVf2yLKWMz0EXXJBtxlxhGPIzzvGjh7o/wtftkuUZc/GMl+tHoduIb7DKmJq3YhEMYTpCuy1taBj7vi99hXTGCf29OlHcJA+CYFVYZ3OPJ23GD6DHn7Slbs0BPwr12lQReob5CdoPHV+jdo3BcesKXTZVMcpZkamLUN+IZbrEJtznF8Ma5NyNyqB8AAAAAElFTkSuQmCC`,
  },
  Qo = {
    xbox: `clips.banner.xbox`,
    playStation: `clips.banner.playStation`,
    nintendo: `clips.banner.nintendo`,
  };
function $o({ platforms: e, epicDisplayName: t }) {
  let { t: n } = T(`app`),
    r = n(`clips.banner.connectedAccount`);
  return (0, R.jsxs)(`section`, {
    className: X.banner,
    "data-testid": w.clips.clippingBanner,
    children: [
      (0, R.jsx)(c, { as: `h3`, className: X.bannerTitle, children: n(`clips.banner.title`) }),
      e.length === 0 &&
        (0, R.jsx)(c, {
          as: `p`,
          className: X.bannerText,
          "data-testid": w.clips.clippingBannerNoLinks,
          children: n(`clips.banner.noLinks`),
        }),
      (0, R.jsx)(c, {
        as: `p`,
        className: X.bannerText,
        "data-testid": w.clips.clippingBannerCrossPlatform,
        children: n(`clips.banner.crossPlatform`),
      }),
      (0, R.jsxs)(`ul`, {
        className: X.platforms,
        children: [
          e.map((e, t) =>
            (0, R.jsxs)(
              `li`,
              {
                className: X.platform,
                "data-testid": w.clips.clippingBannerPlatform,
                "data-platform": e.kind,
                children: [
                  (0, R.jsx)(`img`, {
                    className: X.platformIcon,
                    src: Zo[e.kind],
                    alt: n(Qo[e.kind]),
                  }),
                  (0, R.jsx)(`span`, { children: e.displayName ?? r }),
                ],
              },
              t,
            ),
          ),
          (0, R.jsxs)(`li`, {
            className: X.platform,
            "data-testid": w.clips.clippingBannerPlatform,
            "data-platform": `pc`,
            children: [
              (0, R.jsx)(pr, {
                className: X.platformIcon,
                "aria-hidden": !1,
                "aria-label": n(`clips.banner.pc`),
                role: `img`,
              }),
              (0, R.jsx)(`span`, { children: t ?? r }),
            ],
          }),
        ],
      }),
      (0, R.jsx)(c, { as: `span`, className: X.hint, children: n(`clips.banner.hint`) }),
    ],
  });
}
var es = 3e3,
  ts = 30;
function ns({ alreadyShown: e, onShown: t }) {
  let { t: n } = T(`app`),
    [r, i] = (0, L.useState)(!1);
  return (
    (0, L.useEffect)(() => {
      if (e) return;
      let n = setTimeout(() => {
        i(!0), t();
      }, es);
      return () => clearTimeout(n);
    }, [e, t]),
    (0, R.jsx)(l, {
      isOpen: r,
      onClose: () => {},
      title: n(`clips.expiry.title`),
      showCloseButton: !1,
      variant: `v2`,
      titleGap: `sm`,
      size: `w472`,
      "data-testid": w.clips.expiryReminder,
      footer: (0, R.jsx)(a, {
        children: (0, R.jsx)(s, {
          type: `button`,
          variant: `primary`,
          onClick: () => i(!1),
          "data-testid": w.clips.expiryReminderOk,
          children: n(`clips.expiry.ok`),
        }),
      }),
      children: (0, R.jsx)(c, { as: `p`, children: n(`clips.expiry.body`, { count: ts }) }),
    })
  );
}
function rs({ count: e }) {
  let { t } = T(`app`);
  return e <= 0
    ? null
    : (0, R.jsxs)(`section`, {
        className: X.processing,
        "data-testid": w.clips.processingBanner,
        children: [
          (0, R.jsx)(c, {
            as: `h3`,
            className: X.bannerTitle,
            children: t(`clips.processingBanner.title`, { count: e }),
          }),
          (0, R.jsx)(c, {
            as: `p`,
            color: `secondary`,
            children: t(`clips.processingBanner.description`),
          }),
        ],
      });
}
var $ = {
  builder: `RJnoyt83`,
  pick: `WUYZaDhe`,
  hint: `ilN-FaAh`,
  grid: `qsiZ5A2a`,
  tile: `SOlo-VYx`,
  image: `F-gp82Nj`,
  badge: `k-0bY-pZ`,
  duration: `zQO9cuD-`,
  order: `QxLMWgTQ`,
  orderHeader: `PGsfUYAq`,
  orderTitle: `HMDpkS53`,
  total: `GQAU-n5-`,
  previewBlock: `Rao7brSa`,
  preview: `WFWskvym`,
  previewVideo: `UH-E-TRG`,
  previewPoster: `UuTkVnxR`,
  previewEmpty: `QFNI6u2f`,
  segments: `i3xKkiVU`,
  segment: `KjLI6ZhL`,
  list: `cCwzIMQ-`,
  item: `cjhW0kNm`,
  dragging: `SYclAK5U`,
  grip: `Fkd-r-Oh`,
  itemThumb: `N680vE0F`,
  itemLabel: `k-qI9x0F`,
  itemDuration: `wPqRepZR`,
  itemActions: `xO1FGbUM`,
  iconButton: `g08koNup`,
  actions: `TZxFa1I6`,
};
function is() {
  let { i18n: e } = T(`app`);
  return (t) => `${v(t.createdAt, e.language)} · ${t.gameName}`;
}
function as({ builder: e, creating: t }) {
  let { t: n } = T(`app`),
    r = is();
  return (0, R.jsxs)(`div`, {
    className: $.pick,
    children: [
      (0, R.jsx)(c, {
        as: `p`,
        className: $.hint,
        children: n(`clips.reelHint`, { min: 2, max: 5 }),
      }),
      (0, R.jsx)(`ul`, {
        className: $.grid,
        children: e.pickable.map((i) => {
          let a = e.sel.indexOf(i.id),
            o = a < 0 && e.sel.length >= 5;
          return (0, R.jsx)(
            `li`,
            {
              children: (0, R.jsxs)(`button`, {
                type: `button`,
                className: $.tile,
                "aria-pressed": a >= 0,
                "aria-label":
                  a >= 0 ? n(`clips.reelPickedClip`, { clip: r(i), position: a + 1 }) : r(i),
                disabled: o || t,
                "data-testid": w.clips.reelBuilderTile,
                "data-clip-id": i.id,
                "data-position": a >= 0 ? a + 1 : void 0,
                onClick: () => e.toggle(i),
                children: [
                  (0, R.jsx)(aa, { clip: i, className: $.image }),
                  a >= 0 && (0, R.jsx)(`span`, { className: $.badge, children: a + 1 }),
                  i.durationMs !== null &&
                    (0, R.jsx)(`span`, { className: $.duration, children: Y(i.durationMs) }),
                ],
              }),
            },
            i.id,
          );
        }),
      }),
    ],
  });
}
function os({ builder: e, creating: t }) {
  return (0, R.jsx)(`ol`, {
    className: $.list,
    children: e.picked.map((n, r) =>
      (0, R.jsx)(
        `li`,
        {
          className: `${$.item} ${e.dragFrom === r ? $.dragging : ``}`,
          draggable: !t,
          "data-testid": w.clips.reelBuilderItem,
          "data-clip-id": n.id,
          onDragStart: () => e.startDrag(r),
          onDragOver: (t) => {
            e.dragFrom !== null && t.preventDefault();
          },
          onDrop: () => e.dropAt(r),
          onDragEnd: e.endDrag,
          children: (0, R.jsx)(ss, { clip: n, at: r, builder: e, creating: t }),
        },
        n.id,
      ),
    ),
  });
}
function ss({ clip: e, at: t, builder: n, creating: r }) {
  let i = is();
  return (0, R.jsxs)(R.Fragment, {
    children: [
      (0, R.jsx)(Ae, { className: $.grip, width: 16, height: 16, "aria-hidden": !0 }),
      (0, R.jsx)(`span`, { className: $.badge, "aria-hidden": !0, children: t + 1 }),
      (0, R.jsx)(`span`, {
        className: $.itemThumb,
        children: (0, R.jsx)(aa, { clip: e, className: $.image }),
      }),
      (0, R.jsx)(`span`, { className: $.itemLabel, children: i(e) }),
      e.durationMs !== null &&
        (0, R.jsx)(`span`, { className: $.itemDuration, children: Y(e.durationMs) }),
      (0, R.jsx)(cs, { clip: e, at: t, builder: n, creating: r }),
    ],
  });
}
function cs({ clip: e, at: t, builder: n, creating: r }) {
  let { t: i } = T(`app`),
    a = n.picked.length - 1;
  return (0, R.jsxs)(`span`, {
    className: $.itemActions,
    children: [
      (0, R.jsx)(`button`, {
        type: `button`,
        className: $.iconButton,
        "aria-label": i(`clips.reelMoveUp`),
        disabled: r || t === 0,
        "data-testid": w.clips.reelBuilderMoveUp,
        onClick: () => n.move(t, t - 1),
        children: (0, R.jsx)(De, { width: 16, height: 16, "aria-hidden": !0 }),
      }),
      (0, R.jsx)(`button`, {
        type: `button`,
        className: $.iconButton,
        "aria-label": i(`clips.reelMoveDown`),
        disabled: r || t === a,
        "data-testid": w.clips.reelBuilderMoveDown,
        onClick: () => n.move(t, t + 1),
        children: (0, R.jsx)(ke, { width: 16, height: 16, "aria-hidden": !0 }),
      }),
      (0, R.jsx)(`button`, {
        type: `button`,
        className: $.iconButton,
        "aria-label": i(`clips.reelRemove`),
        disabled: r,
        "data-testid": w.clips.reelBuilderRemove,
        onClick: () => n.remove(e.id),
        children: (0, R.jsx)(Fe, { width: 16, height: 16, "aria-hidden": !0 }),
      }),
    ],
  });
}
function ls({ clips: e, media: t }) {
  let { t: n } = T(`app`),
    [r, i] = (0, L.useState)(0),
    [a, o] = (0, L.useState)(0),
    s = e.map((e) => e.id).join(`,`),
    [l, u] = (0, L.useState)(s);
  if ((s !== l && (u(s), i(0), o(0)), e.length === 0))
    return (0, R.jsx)(`div`, {
      className: $.preview,
      "data-testid": w.clips.reelPreview,
      children: (0, R.jsx)(c, {
        as: `p`,
        className: $.previewEmpty,
        children: n(`clips.reelPreviewEmpty`),
      }),
    });
  let d = Math.min(r, e.length - 1),
    f = (e) => {
      o((e) => e + 1), i(e);
    };
  return (0, R.jsxs)(`div`, {
    className: $.previewBlock,
    children: [
      (0, R.jsx)(
        ms,
        {
          clip: e[d],
          media: t,
          playRequest: a,
          onEnded: () => {
            d + 1 < e.length && f(d + 1);
          },
        },
        e[d].id,
      ),
      (0, R.jsx)(us, { clips: e, at: d, onPlay: f }),
    ],
  });
}
function us({ clips: e, at: t, onPlay: n }) {
  let { t: r } = T(`app`);
  return (0, R.jsx)(`ol`, {
    className: $.segments,
    children: e.map((i, a) =>
      (0, R.jsx)(
        `li`,
        {
          children: (0, R.jsx)(`button`, {
            type: `button`,
            className: $.segment,
            "aria-current": a === t,
            "aria-label": r(`clips.reelPreviewClip`, { index: a + 1, count: e.length }),
            "data-testid": w.clips.reelPreviewSegment,
            onClick: () => n(a),
            children: a + 1,
          }),
        },
        i.id,
      ),
    ),
  });
}
function ds(e, t) {
  let n = (e) => {
    t.done.current || ((t.done.current = !0), e.pause(), t.onEnded());
  };
  return {
    onLoadedMetadata: (n) => {
      let r = Ni(e, n.currentTarget.duration);
      (t.range.current = r),
        (t.done.current = !1),
        t.setLength(r.end - r.start),
        t.setPlaying(!n.currentTarget.paused),
        (n.currentTarget.currentTime = r.start),
        t.wanted.current && q(n.currentTarget);
    },
    onSeeked: () => t.setShown(!0),
    onPlaying: () => t.setShown(!0),
    onPlay: (e) => {
      t.setPlaying(!0);
      let n = t.range.current;
      n &&
        (t.done.current || e.currentTarget.currentTime >= n.end) &&
        ((t.done.current = !1), (e.currentTarget.currentTime = n.start));
    },
    onPause: () => {
      (t.wanted.current = !1), t.setPlaying(!1);
    },
    onTimeUpdate: (e) => {
      let r = t.range.current;
      if (!r) return;
      let i = e.currentTarget;
      t.setPosition(Math.max(0, i.currentTime - r.start)),
        !i.paused && r.end > r.start && i.currentTime >= r.end && n(i);
    },
    onEnded: (e) => n(e.currentTarget),
  };
}
function fs(e, t) {
  let n = (0, L.useRef)(null),
    r = (0, L.useRef)(null),
    i = (0, L.useRef)(!1),
    a = (0, L.useRef)(!1),
    [o, s] = (0, L.useState)(!1),
    [c, l] = (0, L.useState)(0),
    [u, d] = (0, L.useState)(0),
    [f, p] = (0, L.useState)(!1),
    m = (0, L.useCallback)(() => {
      (a.current = !0), n.current && q(n.current);
    }, []);
  return {
    videoRef: n,
    shown: o,
    ask: m,
    events: ds(e, {
      range: r,
      done: i,
      wanted: a,
      setShown: s,
      setLength: l,
      setPosition: d,
      setPlaying: p,
      onEnded: t,
    }),
    controls: {
      playing: f,
      position: u,
      length: c,
      ready: c > 0,
      onToggle: () => {
        let e = n.current;
        e && (e.paused ? m() : e.pause());
      },
      onSeek: (e) => {
        let t = n.current;
        t && r.current && ((i.current = !1), (t.currentTime = r.current.start + e), d(e));
      },
    },
  };
}
function ps(e, t) {
  let { source: n, failed: r, setFailed: i, retry: a } = Li(e, t.expiresAt(e.id), t.resign),
    o = (0, L.useRef)(!1);
  return {
    source: n,
    failed: r,
    onError: (e) => {
      o.current
        ? (C(`warn`, `Clips.PlaybackFailed`, `a reel preview clip failed to play`), i(!0))
        : ((o.current = !0),
          C(
            `debug`,
            `Clips.ReelPreviewResigned`,
            `reel preview clip failed; signing its link again`,
          ),
          a(e.currentTarget));
    },
  };
}
function ms({ clip: e, media: t, playRequest: n, onEnded: r }) {
  let { t: i } = T(`app`),
    { source: a, failed: o, onError: s } = ps(e, t),
    l = fs(e, r),
    { ask: u } = l;
  (0, L.useEffect)(() => {
    n > 0 && u();
  }, [n, u]);
  let [d, f] = xo();
  (0, L.useEffect)(() => {
    l.videoRef.current && (l.videoRef.current.muted = d);
  }, [d, l.videoRef]);
  let p = ji({
    originId: e.originId,
    gameName: e.gameName,
    enabled: e.annotations.length > 0 && Tr(e) !== null,
  });
  return o
    ? (0, R.jsx)(`div`, {
        className: $.preview,
        "data-testid": w.clips.reelPreview,
        children: (0, R.jsx)(c, {
          as: `p`,
          color: `critical`,
          className: $.previewEmpty,
          children: i(`clips.playFailed`),
        }),
      })
    : (0, R.jsxs)(`div`, {
        children: [
          (0, R.jsxs)(`div`, {
            className: $.preview,
            "data-testid": w.clips.reelPreview,
            children: [
              (0, R.jsx)(`video`, {
                ref: l.videoRef,
                className: $.previewVideo,
                src: a?.url,
                ...l.events,
                onError: s,
                "data-testid": w.clips.reelPreviewVideo,
                "data-clip-id": e.id,
              }),
              l.shown
                ? (0, R.jsx)(yo, { clip: e, fill: !1, stickerImages: p.images })
                : (0, R.jsx)(hs, { clip: e }),
            ],
          }),
          (0, R.jsx)(go, { muted: d, onMute: () => f(!d), ...l.controls }),
        ],
      });
}
function hs({ clip: e }) {
  let t = e.trimStartMs !== null || e.annotations.length > 0 ? e.localThumbnailUrl : e.thumbnailUrl;
  return t
    ? (0, R.jsx)(`img`, {
        className: $.previewPoster,
        src: t,
        alt: ``,
        draggable: !1,
        "data-testid": w.clips.reelPreviewPoster,
      })
    : null;
}
function gs({ clips: e, frozen: t }) {
  let [n, r] = (0, L.useState)([]),
    [i, a] = (0, L.useState)(null),
    o = (0, L.useRef)(t);
  (0, L.useLayoutEffect)(() => {
    o.current = t;
  }, [t]);
  let s = e.filter(_t),
    c = new Map(s.map((e) => [e.id, e])),
    l = n.filter((e) => c.has(e)),
    u = (e) => e.filter((e) => c.has(e)),
    d = (0, L.useCallback)((e) => {
      o.current || r(e);
    }, []),
    f = l.flatMap((e) => c.get(e) ?? []);
  return {
    sel: l,
    pickable: s,
    picked: f,
    totalMs: f.reduce((e, t) => e + (t.durationMs ?? 0), 0),
    dragFrom: i,
    toggle: (e) => d((t) => vt(u(t), e)),
    move: (e, t) => d((n) => yt(u(n), e, t)),
    remove: (e) => d((t) => u(t).filter((t) => t !== e)),
    startDrag: a,
    dropAt: (e) => {
      i !== null && d((t) => yt(u(t), i, e)), a(null);
    },
    endDrag: () => a(null),
  };
}
function _s({ clips: e, creating: t, onCancel: n, onCreate: r, media: i }) {
  let { t: a } = T(`app`),
    o = gs({ clips: e, frozen: t });
  return (0, R.jsxs)(`div`, {
    className: $.builder,
    "data-testid": w.clips.reelBuilder,
    children: [
      (0, R.jsx)(as, { builder: o, creating: t }),
      (0, R.jsxs)(`section`, {
        className: $.order,
        children: [
          (0, R.jsxs)(`div`, {
            className: $.orderHeader,
            children: [
              (0, R.jsx)(c, { as: `h2`, className: $.orderTitle, children: a(`clips.reelOrder`) }),
              (0, R.jsx)(c, {
                as: `span`,
                className: $.total,
                "data-testid": w.clips.reelBuilderTotal,
                children: a(`clips.reelSummary`, {
                  picked: o.picked.length,
                  max: 5,
                  duration: Y(o.totalMs),
                }),
              }),
            ],
          }),
          (0, R.jsx)(ls, { clips: o.picked, media: i }),
          (0, R.jsx)(os, { builder: o, creating: t }),
          (0, R.jsxs)(`div`, {
            className: $.actions,
            children: [
              (0, R.jsx)(s, {
                size: `sm`,
                variant: `secondary`,
                disabled: t,
                "data-testid": w.clips.reelBuilderCancel,
                onClick: n,
                children: a(`clips.selectCancel`),
              }),
              (0, R.jsx)(s, {
                size: `sm`,
                disabled: !xt(o.sel),
                loading: t,
                "data-testid": w.clips.reelBuilderCreate,
                onClick: () => r([...o.sel]),
                children: a(`clips.reelCreateAction`),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
async function vs({ clip: e, editor: t }) {
  let n = await F({
    kind: `saveEdit`,
    originId: e.originId,
    startMs: t.startMs,
    endMs: t.endMs,
    annotations: t.stickers,
    meta: U(e),
    originDurationMs: t.durationMs,
  });
  if (n.kind !== `edit`) throw new B(n.kind);
  return n.result;
}
function ys() {
  let e = A(),
    { t } = T(`app`),
    n = {
      category: `Clips.EditSaveFailed`,
      message: `saving a clip edit failed`,
      toast: t(`clips.editorSaveFailed`),
    };
  return k({
    mutationFn: vs,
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
var bs = (e, t) => (xs(e) === `forbidden` ? `clips.forbidden` : t),
  xs = (e) => (e instanceof Fn ? e.reason : void 0);
function Ss({ className: e, title: t, reason: n, testId: r, retryTestId: a, busy: o, onRetry: c }) {
  let { t: l } = T(`app`);
  return (0, R.jsx)(i, {
    className: e,
    status: `warning`,
    title: t,
    "data-testid": r,
    "data-reason": n,
    children: (0, R.jsx)(s, {
      size: `sm`,
      variant: `secondary`,
      "data-testid": a,
      busy: o,
      onClick: c,
      children: l(`clips.retry`),
    }),
  });
}
var Cs = {
  none: [`clips.empty`, `clips.emptyDescription`],
  unseen: [`clips.emptyUnseen`, `clips.emptyUnseenDescription`],
  favorites: [`clips.emptyFavorites`, `clips.emptyFavoritesDescription`],
  reels: [`clips.emptyReels`, `clips.emptyReelsDescription`],
  fortnite: [`clips.emptyFortnite`, `clips.emptyFortniteDescription`],
  rocketLeague: [`clips.emptyRocketLeague`, `clips.emptyRocketLeagueDescription`],
  combined: [`clips.emptyCombined`, `clips.emptyCombinedDescription`],
};
function ws({ kind: e, onClear: n }) {
  let { t: r } = T(`app`),
    [i, a] = Cs[e];
  return (0, R.jsxs)(`div`, {
    className: G.empty,
    "data-testid": w.clips.empty,
    "data-kind": e,
    children: [
      (0, R.jsx)(t, { title: r(i), description: r(a) }),
      e === `none` &&
        (0, R.jsx)(c, {
          as: `p`,
          className: G.emptyHint,
          "data-testid": w.clips.recordHint,
          children: r(`clips.recordHint`),
        }),
      e !== `none` &&
        (0, R.jsx)(s, {
          size: `sm`,
          variant: `secondary`,
          "data-testid": w.clips.clearFilters,
          onClick: n,
          children: r(`clips.clearFilters`),
        }),
    ],
  });
}
function Ts({ root: e, active: t, pages: n, onVisible: r }) {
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
    (0, R.jsx)(`div`, { ref: a, className: G.sentinel, "aria-hidden": !0 })
  );
}
var Es = () => {};
function Ds(e) {
  let {
      accountId: t,
      scrollEl: n,
      nav: r,
      list: i,
      filter: a,
      selection: o,
      editing: s,
      reels: c,
    } = e,
    { t: l } = T(`app`),
    u = M((e) => e.ban),
    { clips: d, refreshFailed: f, refresh: p } = i;
  return u
    ? (0, R.jsx)(Wa, { mock: !0 })
    : s.clip
      ? (0, R.jsx)(
          Os,
          { accountId: t, clip: s.clip, onClose: s.close, videoExpiresAt: i.videoExpiresAt },
          s.clip.id,
        )
      : (0, R.jsxs)(R.Fragment, {
          children: [
            f &&
              (0, R.jsx)(Ss, {
                className: G.refreshNotice,
                title: l(bs(f, `clips.refreshFailed`)),
                reason: xs(f),
                testId: w.clips.refreshError,
                retryTestId: w.clips.refreshRetry,
                busy: d.isFetching,
                onRetry: () => void p(),
              }),
            c.building
              ? (0, R.jsx)(ks, { list: i, reels: c })
              : (0, R.jsxs)(R.Fragment, {
                  children: [
                    (0, R.jsx)(Ms, { accountId: t, list: i, filter: a.filter }),
                    (0, R.jsx)(rs, { count: i.processingCount }),
                    (0, R.jsx)(As, {
                      accountId: t,
                      scrollEl: n,
                      list: i,
                      filter: a,
                      onOpen: r.openClip,
                      selection: o.grid,
                      reels: c.grid,
                    }),
                    (0, R.jsx)(js, { list: i, scrollEl: n }),
                  ],
                }),
            (0, R.jsx)(Ns, { accountId: t }),
            (0, R.jsx)(Ho, {
              nav: r,
              accountId: t,
              familyOf: i.familyOf,
              videoExpiresAt: i.videoExpiresAt,
              onEdit: s.open,
            }),
            (0, R.jsx)(Yo, {
              reel: c.openReel,
              accountId: t,
              familyOf: i.familyOf,
              onClose: c.closeReel,
            }),
            o.dialog &&
              (0, R.jsx)(Sr, {
                count: o.dialog.count,
                reelCount: o.dialog.reelCount,
                deleting: o.dialog.deleting,
                onCancel: o.dialog.cancel,
                onConfirm: o.dialog.confirm,
              }),
          ],
        });
}
function Os({ accountId: e, clip: t, onClose: n, videoExpiresAt: r }) {
  let i = Wn(),
    a = ys();
  return (0, R.jsx)(Vi, {
    clip: t,
    mediaExpiresAt: r.get(t.id) ?? null,
    resign: i,
    onClose: n,
    saving: a.isPending,
    onSave: (r) =>
      a.mutate(
        { accountId: e, clip: t, editor: r },
        {
          onSuccess: (e) => {
            e.kind === `saved` && n();
          },
        },
      ),
  });
}
function ks({ list: e, reels: t }) {
  let n = Wn(),
    { videoExpiresAt: r } = e,
    i = (0, L.useMemo)(() => ({ expiresAt: (e) => r.get(e) ?? null, resign: n }), [r, n]);
  return (0, R.jsx)(_s, {
    clips: e.visible,
    creating: t.creating,
    onCancel: t.stopBuilding,
    onCreate: t.create,
    media: i,
  });
}
function As({
  accountId: e,
  scrollEl: t,
  list: { clips: r, visible: i, loaded: a, reelThumbnails: o },
  filter: { filter: s, setFilter: c },
  onOpen: l,
  selection: u,
  reels: d,
}) {
  let { t: f } = T(`app`);
  if (M((e) => e.listLoading))
    return (0, R.jsx)(n, { sizeVar: `135px`, "data-testid": w.clips.loading });
  let p = !a && r.isError;
  return i.length === 0 && p
    ? (0, R.jsx)(`div`, {
        className: G.pageError,
        children: (0, R.jsx)(Ss, {
          title: f(bs(r.error, `clips.listFailed`)),
          reason: xs(r.error),
          testId: w.clips.listError,
          retryTestId: w.clips.listRetry,
          onRetry: () => void r.refetch(),
        }),
      })
    : i.length === 0
      ? r.isPending
        ? (0, R.jsx)(n, { sizeVar: `135px`, "data-testid": w.clips.loading })
        : !a || r.hasNextPage
          ? null
          : (0, R.jsx)(ws, { kind: st(s), onClear: () => c(Ze) })
      : (0, R.jsxs)(R.Fragment, {
          children: [
            p &&
              (0, R.jsx)(Ss, {
                className: G.refreshNotice,
                title: f(bs(r.error, `clips.listFailed`)),
                reason: xs(r.error),
                testId: w.clips.listErrorInline,
                retryTestId: w.clips.listErrorInlineRetry,
                busy: r.isFetching,
                onRetry: () => void r.refetch(),
              }),
            (0, R.jsx)(Fa, {
              clips: i,
              accountId: e,
              scrollRoot: t,
              onOpen: l,
              reelThumbnails: o,
              selection: u,
              reels: d,
            }),
          ],
        });
}
function js({ list: { clips: e, loaded: t, loadMore: n }, scrollEl: r }) {
  let { t: i } = T(`app`),
    a = M((e) => e.listLoading),
    { fetchNextPage: o } = e;
  return (0, R.jsxs)(R.Fragment, {
    children: [
      t &&
        e.hasNextPage &&
        !a &&
        (0, R.jsx)(Ts, {
          root: r,
          active: n,
          pages: e.data?.pages.length ?? 0,
          onVisible: () => void o(),
        }),
      e.isFetchingNextPage &&
        (0, R.jsx)(`div`, {
          className: G.loadingMore,
          "data-testid": w.clips.loadingMore,
          children: (0, R.jsx)(u, {
            className: G.pullIndicator,
            "aria-label": i(`clips.loadingMore`),
          }),
        }),
      e.isFetchNextPageError &&
        (0, R.jsx)(Ss, {
          className: G.loadMoreNotice,
          title: i(`clips.loadMoreFailed`),
          reason: xs(e.error),
          testId: w.clips.loadMoreError,
          retryTestId: w.clips.loadMoreRetry,
          onRetry: () => void o(),
        }),
    ],
  });
}
function Ms({ accountId: e, list: { clips: t, visible: n, loaded: r }, filter: i }) {
  let a = D((e) => e.displayName),
    o = r && !t.isError && !t.hasNextPage,
    s = ht({ accountId: e, shown: n.length, complete: o, filter: i });
  return s ? (0, R.jsx)($o, { platforms: s, epicDisplayName: a }) : null;
}
function Ns({ accountId: e }) {
  let [t] = (0, L.useState)(() => M.getState().expiryReminder),
    n = He((e) => e.clipsExpiryReminderShown),
    r = He((e) => e.markClipsExpiryReminderShown);
  return He((e) => e.preferencesAccountId) === e
    ? (0, R.jsx)(ns, { alreadyShown: n && !t, onShown: t ? Es : r }, e)
    : null;
}
function Ps(e) {
  let t = e.data?.kind;
  return t === `refused` || t === `unavailable` ? t : !e.data && e.isError ? `unavailable` : null;
}
function Fs({ status: e }) {
  let { t } = T(`app`);
  if (Ga()) return (0, R.jsx)(Wa, {});
  if (e.isPending) return (0, R.jsx)(n, { sizeVar: `135px`, "data-testid": w.clips.loading });
  let r = Ps(e);
  return r
    ? (0, R.jsxs)(`div`, {
        className: G.signIn,
        children: [
          (0, R.jsx)(c, {
            as: `p`,
            "data-testid": w.clips.unavailable,
            "data-reason": r,
            children: t(r === `refused` ? `clips.unavailableRefused` : `clips.unavailable`),
          }),
          r === `unavailable` &&
            (0, R.jsx)(s, {
              size: `sm`,
              variant: `secondary`,
              "data-testid": w.clips.retryStatus,
              loading: e.isFetching,
              onClick: () => void e.refetch(),
              children: t(`clips.retry`),
            }),
        ],
      })
    : null;
}
function Is() {
  let { t: e } = T(`app`);
  Zn();
  let { status: t } = oe(),
    n = t.data?.kind === `signedIn` ? t.data : null,
    r = n?.accountId ?? null,
    i = Gn(r),
    { filter: a, setFilter: o, filtersOpen: s, setFiltersOpen: c } = i,
    [l, u] = (0, L.useState)(null),
    f = St(r),
    p = f.clip !== null,
    m = $t(r),
    h = p || m.building,
    {
      query: g,
      signedOut: _,
      tiles: v,
      listed: y,
      videoExpiresAt: b,
      reelThumbnails: x,
      unseenCount: S,
      refresh: ee,
      refreshFailed: C,
      familyOf: te,
    } = Un(r, i.query, l !== null || h || m.open !== null),
    E = gt(r, ee),
    D = en({ panels: m, tiles: v, refresh: E }),
    O = (0, L.useMemo)(() => y.filter((e) => ot(a, e)), [y, a]),
    ne = g.data !== void 0 && !_,
    k = dn({ accountId: r, visible: O, familyOf: te, view: i }),
    re = er({ accountId: r, openId: l, setOpenId: u, tiles: v, listed: y, filter: a, clips: g }),
    ie = (0, L.useMemo)(
      () => v.filter((e) => e.state === `processing` && e.kind !== `composite`).length,
      [v],
    ),
    A = g.hasNextPage && !g.isFetching && !g.isFetchNextPageError,
    [ae, j] = (0, L.useState)(null),
    M = {
      clips: g,
      visible: O,
      loaded: ne,
      refreshFailed: C,
      refresh: E,
      loadMore: A,
      processingCount: ie,
      reelThumbnails: x,
      videoExpiresAt: b,
      familyOf: te,
    };
  return (0, R.jsxs)(`div`, {
    className: G.clipsShell,
    children: [
      (0, R.jsxs)(`div`, {
        ref: j,
        className: G.clipsPage,
        "data-testid": w.clips.page,
        children: [
          (0, R.jsx)(d, {
            title: e(`clips.title`),
            rightSlot:
              n &&
              (0, R.jsx)(hr, {
                view: i,
                selection: k,
                fetching: g.isFetching,
                onRefresh: () => void E(),
                reelBuild: { canStart: bt(O), start: D.startBuilding },
                hidden: h,
              }),
          }),
          (0, R.jsx)(Ls, {
            scrollEl: ae,
            onRefresh: E,
            enabled: n !== null && !g.isFetching && !h,
          }),
          n
            ? (0, R.jsx)(Ds, {
                accountId: n.accountId,
                scrollEl: ae,
                nav: re,
                list: M,
                filter: { filter: a, setFilter: o },
                selection: k,
                editing: f,
                reels: D,
              })
            : (0, R.jsx)(Fs, { status: t }),
        ],
      }),
      n &&
        (0, R.jsx)(dt, {
          isOpen: s && !h,
          onClose: () => c(!1),
          filter: a,
          unseenCount: S,
          onChange: o,
        }),
    ],
  });
}
function Ls({ scrollEl: e, onRefresh: t, enabled: n }) {
  let { t: r } = T(`app`),
    [i, a] = (0, L.useState)(!1),
    o = ar(
      e,
      () => {
        a(!0), t().finally(() => a(!1));
      },
      n,
    );
  return o === 0 && !i
    ? null
    : (0, R.jsx)(`div`, {
        className: G.pull,
        style: { height: i ? 64 : o },
        "data-testid": w.clips.pullRefresh,
        "data-state": i ? `refreshing` : o >= 64 ? `ready` : `pulling`,
        children: (0, R.jsx)(u, {
          className: G.pullIndicator,
          value: i ? void 0 : Math.min(100, (o / 64) * 100),
          "aria-label": r(`clips.refresh`),
        }),
      });
}
export { Is as ClipsPage };
//# sourceMappingURL=ClipsPage.js.map
