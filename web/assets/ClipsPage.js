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
import {
  Jr as f,
  M as p,
  Q as m,
  Yr as h,
  ct as g,
  dt as _,
  ft as v,
  lt as y,
  qr as b,
  ut as x,
} from "./main.js";
import { S, c as C, n as w, x as ee } from "./global.js";
import { B as T, r as te } from "./EdsViewModeSelect.js";
import {
  $ as E,
  N as ne,
  Pt as D,
  Q as re,
  Z as O,
  bt as k,
  d as ie,
  dt as ae,
  lt as A,
} from "./notificationStore.js";
import { a as j, i as M, n as oe, r as N, t as P } from "./usePostpartyAuth.js";
import {
  a as se,
  d as ce,
  f as le,
  h as ue,
  i as de,
  l as fe,
  m as pe,
  n as me,
  o as F,
  p as he,
  u as ge,
} from "./clipsQueryKeys.js";
import { Dt as _e, Et as ve, Ot as ye } from "./useLaunchArgsPreview.js";
import {
  A as be,
  Ct as xe,
  F as Se,
  Lt as Ce,
  Mt as we,
  P as Te,
  Pt as Ee,
  Rt as De,
  Tt as Oe,
  d as ke,
  dt as Ae,
  jt as je,
  n as Me,
  v as Ne,
  wt as Pe,
  y as Fe,
} from "./icons.js";
import { n as Ie } from "./bindings.js";
import { n as Le } from "./unwrapResult.js";
import { t as Re } from "./clipsBanNotice.js";
import { n as ze } from "./nativeDialog.js";
import { r as Be } from "./uiStore.js";
var Ve = class extends ae {
  constructor(e, t) {
    super(e, t);
  }
  bindMethods() {
    super.bindMethods(),
      (this.fetchNextPage = this.fetchNextPage.bind(this)),
      (this.fetchPreviousPage = this.fetchPreviousPage.bind(this));
  }
  setOptions(e) {
    super.setOptions({ ...e, behavior: ye() });
  }
  getOptimisticResult(e) {
    return (e.behavior = ye()), super.getOptimisticResult(e);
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
      hasNextPage: ve(t, n.data),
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
function He(e, t) {
  return E(e, Ve, t);
}
var I = e(S(), 1),
  Ue = `/assets/fortnite_logo.png`,
  We = `/assets/rocket_league_logo.png`,
  Ge = { optionText: `AQTxiAPh`, oneColumn: `nmxLb-j5`, gameLogo: `fkHIEr-u`, count: `_0U8PWwyV` },
  Ke = `e6bcca5b37d0457ca881aec508205542`,
  qe = `prod-fn`,
  Je = [`fortnite`, `rocketLeague`],
  Ye = { favorites: !1, unseen: !1, reels: !1, games: [] },
  Xe = (e) => (e.games.length === Je.length ? [] : e.games),
  Ze = (e) => [e.favorites, e.unseen, e.reels].filter(Boolean).length + e.games.length,
  Qe = (e) => [e.favorites, e.unseen, e.reels].filter(Boolean).length + Xe(e).length,
  $e = (e) => Qe(e) > 0;
function et(e, t) {
  let n = e.games.includes(t)
    ? e.games.filter((e) => e !== t)
    : Je.filter((n) => n === t || e.games.includes(n));
  return { ...e, games: n };
}
var tt = (e) => e.state === `ready` && !e.viewed && e.kind !== `composite`;
function nt(e) {
  let t = Xe(e);
  return {
    favorite: e.favorites,
    unseen: e.unseen,
    productId: t.length === 1 && t[0] === `rocketLeague` ? Ke : null,
    reels: e.reels,
  };
}
function rt(e, t) {
  return e === `fortnite` ? t === `` || t === qe : t === Ke;
}
function it(e, t) {
  let n = Xe(e);
  return (
    (!e.favorites || t.favorite) &&
    (!e.unseen || (!t.viewed && t.kind !== `composite`)) &&
    (!e.reels || t.kind === `composite`) &&
    (n.length === 0 || n.some((e) => rt(e, t.productId)))
  );
}
function at(e) {
  return $e(e)
    ? Qe(e) > 1
      ? `combined`
      : e.unseen
        ? `unseen`
        : e.favorites
          ? `favorites`
          : e.reels
            ? `reels`
            : (Xe(e)[0] ?? `none`)
    : `none`;
}
var ot = (e) => (e > 9 ? `9+` : String(e)),
  L = ee(),
  st = { fortnite: `clips.gameFortnite`, rocketLeague: `clips.gameRocketLeague` },
  ct = { fortnite: Ue, rocketLeague: We };
function lt({ isOpen: e, onClose: t, filter: n, unseenCount: r, onChange: i }) {
  let { t: a } = T(`app`),
    [o, s] = (0, I.useState)(() => new Set()),
    c = (0, I.useRef)(null),
    l = (0, I.useRef)(null),
    u = x({ isOpen: e, closeRef: l, panelRef: c }),
    d = (e) => {
      u(e), t();
    };
  y({ isOpen: e, onClose: d, panelRef: c });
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
          testId: w.clips.filterFavorites,
        },
        {
          key: `unseen`,
          label: (0, L.jsxs)(L.Fragment, {
            children: [
              a(`clips.filterUnseen`),
              (0, L.jsx)(`span`, {
                className: Ge.count,
                "data-testid": w.clips.filterUnseenCount,
                children: ot(r),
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
      options: Je.map((e) => ({
        key: e,
        game: e,
        label: (0, L.jsxs)(L.Fragment, {
          children: [
            (0, L.jsx)(`span`, {
              className: Ge.gameLogo,
              style: { "--game-logo": `url(${ct[e]})` },
              "data-testid": w.clips.filterGameLogo,
              "aria-hidden": !0,
            }),
            a(st[e]),
          ],
        }),
        checked: n.games.includes(e),
        onChange: () => i(et(n, e)),
        testId: w.clips.filterGame,
      })),
    },
  ];
  return (0, L.jsxs)(`aside`, {
    ref: c,
    className: `${p.panel} ${e ? p.panelOpen : ``}`,
    "aria-label": a(`clips.filterPanel`),
    "aria-hidden": !e,
    inert: !e,
    "data-testid": w.clips.filterPanel,
    children: [
      (0, L.jsxs)(`div`, {
        className: p.header,
        children: [
          (0, L.jsx)(`span`, { className: p.headerTitle, children: a(`clips.filters`) }),
          (0, L.jsxs)(`div`, {
            className: p.headerActions,
            children: [
              (0, L.jsx)(`button`, {
                type: `button`,
                className: p.clearButton,
                "data-testid": w.clips.filterClear,
                disabled: Ze(n) === 0,
                onClick: () => i(Ye),
                children: a(`clips.filterClear`),
              }),
              (0, L.jsx)(`button`, {
                type: `button`,
                ref: l,
                className: p.closeButton,
                "data-testid": w.clips.filterClose,
                "aria-label": a(`clips.filterClose`),
                onClick: () => d(`close`),
                children: (0, L.jsx)(Me, { width: 16, height: 16, "aria-hidden": `true` }),
              }),
            ],
          }),
        ],
      }),
      (0, L.jsx)(`div`, { className: p.divider }),
      f.map((e) => {
        let t = !o.has(e.id);
        return (0, L.jsxs)(
          `div`,
          {
            children: [
              (0, L.jsxs)(`button`, {
                type: `button`,
                className: p.sectionHeader,
                "aria-expanded": t,
                onClick: () =>
                  s((t) => {
                    let n = new Set(t);
                    return n.delete(e.id) || n.add(e.id), n;
                  }),
                children: [
                  (0, L.jsx)(`span`, { className: p.sectionLabel, children: e.title }),
                  (0, L.jsx)(je, {
                    width: 20,
                    height: 20,
                    className: `${p.sectionChevron} ${t ? `` : p.sectionChevronCollapsed}`,
                  }),
                ],
              }),
              (0, L.jsx)(`div`, {
                className: `${p.sectionContent} ${t ? p.sectionContentOpen : ``}`,
                children: (0, L.jsx)(`div`, {
                  className: p.sectionContentInner,
                  children: (0, L.jsx)(`div`, {
                    className: `${p.optionsGrid} ${t ? p.optionsGridVisible : ``} ${e.id === `game` ? Ge.oneColumn : ``}`,
                    children: e.options.map((e) =>
                      (0, L.jsxs)(
                        `label`,
                        {
                          className: p.checkboxLabel,
                          children: [
                            (0, L.jsx)(`input`, {
                              type: `checkbox`,
                              className: p.checkbox,
                              checked: e.checked,
                              onChange: e.onChange,
                              "data-testid": e.testId,
                              "data-game": e.game,
                            }),
                            (0, L.jsx)(`span`, {
                              className: `${p.checkboxText} ${Ge.optionText}`,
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
              (0, L.jsx)(`div`, { className: p.divider }),
            ],
          },
          e.id,
        );
      }),
    ],
  });
}
var ut = [
    { kind: `xbox`, displayName: `MockXboxPlayer` },
    { kind: `playStation`, displayName: `MockPSNPlayer` },
    { kind: `nintendo`, displayName: null },
  ],
  dt = (e) => [...de, e];
function ft(e, t) {
  return re({
    queryKey: dt(e),
    enabled: t && e !== null,
    staleTime: 1 / 0,
    retry: !1,
    refetchOnWindowFocus: !1,
    meta: { errorReported: !0 },
    queryFn: async () => {
      let e = await P({ kind: `onboarding` });
      if (e.kind !== `onboarding`) throw Error(`postparty onboarding answered ${e.kind}`);
      if (e.info.platforms === null) throw Error(`the linked consoles could not be read`);
      return e.info;
    },
  });
}
function pt({ accountId: e, shown: t, complete: n, filter: r }) {
  let i = t === 0 && n && at(r) === `none`,
    a = j((e) => e.consoles),
    o = ft(e, i && !a),
    s = a ? ut : (o.data?.platforms ?? null);
  return i ? s : null;
}
function mt(e, t) {
  let n = A();
  return () => (n.invalidateQueries({ queryKey: dt(e) }), t());
}
var ht = (e) => e.kind !== `composite` && e.state === `ready`;
function gt(e, t) {
  return e.includes(t.id)
    ? e.filter((e) => e !== t.id)
    : !ht(t) || e.length >= 5
      ? e
      : [...e, t.id];
}
function _t(e, t, n) {
  if (t === n || t < 0 || n < 0 || t >= e.length || n >= e.length) return e;
  let r = [...e],
    [i] = r.splice(t, 1);
  return r.splice(n, 0, i), r;
}
var vt = (e) => e.filter(ht).length >= 2,
  yt = (e) => e.length >= 2 && e.length <= 5;
function bt(e) {
  let [t, n] = (0, I.useState)(null),
    r = j((e) => e.ban),
    i = t !== null && (t.accountId !== e || r);
  i && n(null);
  let a = (0, I.useCallback)(
      (t) => {
        e !== null && n({ accountId: e, clip: t });
      },
      [e],
    ),
    o = (0, I.useCallback)(() => n(null), []);
  return { clip: i ? null : (t?.clip ?? null), open: a, close: o };
}
function xt(e, t) {
  return e.flatMap(({ clips: e }) =>
    e.flatMap((e) => (e.originId === t && e.id !== t ? [e.id] : [])),
  );
}
function St(e, t) {
  let n = new Set([t, ...xt(e, t)]);
  return e.flatMap(({ clips: e }) =>
    e.flatMap((e) => (e.kind === `composite` && e.subEntryIds.some((e) => n.has(e)) ? [e.id] : [])),
  );
}
var Ct = (e, t) => ({ editIds: xt(e, t), reelIds: St(e, t) }),
  wt = new WeakMap();
function Tt(e, t) {
  return wt.get(e)?.get(t);
}
function Et(e, t, n) {
  let r = ue(wt, { queryClient: e, accountId: t, create: () => new Set() });
  for (let e of n) r.add(e);
}
var Dt = (e, t, n) => Tt(e, t)?.has(n) ?? !1,
  Ot = (e, t) => (Tt(e, t)?.size ?? 0) > 0,
  R = (e) => [...me, e];
function kt(e, t, n) {
  for (let r of e.getQueryCache().findAll({ queryKey: R(t) })) {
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
function At(e, t, n) {
  kt(e, t, (e) => e.map(n));
}
function jt(e, t, n) {
  Mt(e, t, [n]);
}
function Mt(e, t, n) {
  let r = new Set(n);
  kt(e, t, (e) => e.filter((e) => !r.has(e.originId)));
}
function Nt(e) {
  return (0, I.useCallback)((t) => Ct(e, t), [e]);
}
function Pt(e, t) {
  let n = A();
  (0, I.useEffect)(() => {
    if (e === null || !Ot(n, e)) return;
    let r = (t) => Dt(n, e, t),
      i = new Set();
    for (let { clips: e } of t) for (let t of e) (r(t.originId) || r(t.id)) && i.add(t.originId);
    for (let t of i) jt(n, e, t);
  }, [e, t, n]);
}
function Ft(e, t) {
  let n = A();
  (0, I.useEffect)(() => {
    if (e === null) return;
    let r = ce(n, e);
    if (r.size === 0) return;
    let i = (e) => {
      let t = r.get(e.originId);
      return t !== void 0 && t !== e.favorite;
    };
    t.some(({ clips: e }) => e.some(i)) &&
      At(n, e, (e) => {
        let t = r.get(e.originId);
        return t === void 0 ? e : { ...e, favorite: t };
      });
  }, [e, t, n]);
}
var z = class extends Error {
  kind;
  constructor(e) {
    super(`postparty answered ${e}`), (this.kind = e);
  }
};
function B({ category: e, message: t, toast: n }, r, i) {
  C(`warn`, e, t, { ...(i === void 0 ? {} : D(i)), context: { reason: r } }),
    ie.getState().addToast(n, `error`);
}
function V(e) {
  return e instanceof z ? `answered ${e.kind}` : `ipc`;
}
async function It(e, t) {
  let n = await P({
    kind: `updateClip`,
    originId: e,
    favorite: t,
    viewed: null,
    removeExpiration: null,
  });
  if (n.kind !== `update`) throw new z(n.kind);
  return n.result;
}
function Lt() {
  let e = A(),
    { t } = T(`app`),
    n = {
      category: `Clips.FavoriteFailed`,
      message: `changing a clip's favorite failed`,
      toast: t(`clips.favoriteFailed`),
    };
  return O({
    mutationFn: ({ originId: e, favorite: t }) => It(e, t),
    onSuccess: (t, r) => {
      switch (t.kind) {
        case `signedOut`:
          return F(e);
        case `failed`:
          return B(n, t.reason);
        case `updated`:
          return Rt(e, r);
        default:
          return t;
      }
    },
    onError: (e) => B(n, V(e), e),
  });
}
function Rt(e, t) {
  let { accountId: n, originId: r, favorite: i } = t;
  M(r) || pe(e, t), At(e, n, (e) => (e.originId === r ? { ...e, favorite: i } : e));
}
async function zt({ originId: e, editIds: t, reelIds: n }) {
  let r = await P({ kind: `deleteClip`, originId: e, editIds: t, reelIds: n });
  if (r.kind !== `delete`) throw new z(r.kind);
  return r.result;
}
function Bt(e, { accountId: t, originId: n, reelIds: r }, i) {
  let a = new Set(i),
    o = [n, ...r.filter((e) => !a.has(e))];
  Et(
    e,
    t,
    o.filter((e) => !M(e)),
  );
  for (let n of o) jt(e, t, n);
}
function Vt() {
  let e = A(),
    { t } = T(`app`),
    n = {
      category: `Clips.DeleteFailed`,
      message: `deleting a clip failed`,
      toast: t(`clips.deleteFailed`),
    };
  return O({
    mutationFn: zt,
    onSuccess: (t, r) => {
      switch (t.kind) {
        case `signedOut`:
          return F(e);
        case `failed`:
          return B(n, t.reason);
        case `deleted`:
          return Bt(e, r, t.failedReelIds);
        default:
          return t;
      }
    },
    onError: (e) => B(n, V(e), e),
  });
}
async function Ht({ groups: e }) {
  let t = await P({ kind: `deleteClips`, groups: e });
  if (t.kind !== `deleteMany`) throw new z(t.kind);
  return t.result;
}
function Ut(e, { accountId: t, groups: n }) {
  let r = [...new Set(n.flatMap(({ originId: e, reelIds: t }) => [e, ...t]))];
  Et(
    e,
    t,
    r.filter((e) => !M(e)),
  ),
    Mt(e, t, r);
}
function Wt() {
  let e = A(),
    { t } = T(`app`),
    n = {
      category: `Clips.BulkDeleteFailed`,
      message: `deleting clips together failed`,
      toast: t(`clips.deleteManyFailed`),
    };
  return O({
    mutationFn: Ht,
    onSuccess: (t, r) => {
      switch (t.kind) {
        case `signedOut`:
          return F(e);
        case `failed`:
          return B(n, t.reason);
        case `deleted`:
          return Ut(e, r);
        default:
          return t;
      }
    },
    onError: (e) => B(n, V(e), e),
  });
}
var Gt = new WeakMap(),
  Kt = (e, t) => ue(Gt, { queryClient: e, accountId: t, create: () => new Set() }),
  qt = (e) => !e.viewed || e.expiresAt !== null;
function Jt(e) {
  let t = A(),
    n = (0, I.useCallback)(
      (n) => {
        if (e === null || !qt(n)) return;
        let r = n.originId;
        M(r) || Kt(t, e).add(r),
          M(r)
            ? j.getState().patchMockClip(r, { viewed: !0, expiresAt: null })
            : At(t, e, (e) => (e.originId === r ? { ...e, viewed: !0, expiresAt: null } : e));
        let i = (e, t) =>
          C(`warn`, `Clips.MarkViewedFailed`, `marking a clip viewed failed`, {
            ...(t === void 0 ? {} : D(t)),
            context: { reason: e },
          });
        P({ kind: `updateClip`, originId: r, favorite: null, viewed: !0, removeExpiration: !0 })
          .then((e) => {
            if (e.kind !== `update`) return i(`answered ${e.kind}`);
            e.result.kind === `signedOut` ? F(t) : e.result.kind === `failed` && i(e.result.reason);
          })
          .catch((e) => i(`ipc`, e));
      },
      [e, t],
    );
  return {
    markViewed: n,
    reconcile: (0, I.useCallback)(
      (r) => {
        if (e === null) return;
        let i = Kt(t, e);
        for (let e of r) i.has(e.originId) && qt(e) && n(e);
      },
      [e, n, t],
    ),
  };
}
async function Yt({ entryIds: e }) {
  let t = await P({ kind: `createReel`, entryIds: e });
  if (t.kind !== `reelCreated`) throw new z(t.kind);
  return t.result;
}
function Xt(e) {
  let t = A(),
    { t: n } = T(`app`),
    r = {
      category: `Clips.ReelCreateFailed`,
      message: `creating a highlight reel failed`,
      toast: n(`clips.reelCreateFailed`),
    };
  return O({
    mutationFn: Yt,
    onSuccess: (n, i) => {
      switch (n.kind) {
        case `signedOut`:
          return F(t);
        case `failed`:
          return B(r, n.reason);
        case `created`:
          return e(n.reelId, i);
        default:
          return n;
      }
    },
    onError: (e) => B(r, V(e), e),
  });
}
function Zt(e) {
  let [t, n] = (0, I.useState)(!1),
    [r, i] = (0, I.useState)(null),
    [a, o] = (0, I.useState)(e),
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
function Qt({ panels: e, tiles: t, refresh: n }) {
  let [r, i] = (0, I.useState)(() => new Set()),
    { markViewed: a } = Jt(e.accountId),
    o = (0, I.useRef)({ tiles: t, accountId: e.accountId });
  (0, I.useLayoutEffect)(() => {
    o.current = { tiles: t, accountId: e.accountId };
  }, [t, e.accountId]);
  let s = Xt((t, r) => {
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
    c = (0, I.useRef)(null),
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
    u = (0, I.useCallback)(
      (e) =>
        i((t) => {
          let n = new Set(t);
          return n.delete(e), n;
        }),
      [],
    ),
    { setOpen: d } = e,
    f = (0, I.useCallback)((e, t) => d({ id: e.id, src: t }), [d]),
    p = (0, I.useMemo)(() => ({ autoCompose: r, onAutoComposed: u, onOpen: f }), [r, u, f]),
    m = $t(e.open, t);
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
function $t(e, t) {
  let n = e ? t.find((t) => t.id === e.id) : void 0;
  return e && n ? { ...n, state: `ready`, videoUrl: e.src } : null;
}
var en = (e) => e.kind === `composite`,
  tn = (e) => (en(e) ? e.id : e.originId);
function nn(e, t) {
  let n = tn(t),
    r = new Set(e);
  return r.delete(n) || r.add(n), r;
}
function rn(e, t) {
  return t.filter((t) => e.has(tn(t)));
}
function an(e, t) {
  return e.map((e) =>
    en(e)
      ? { originId: e.id, editIds: [], reelIds: [] }
      : { originId: e.originId, ...t(e.originId) },
  );
}
function on(e, t) {
  let n = new Set(e.filter(en).map((e) => e.id));
  return [...new Set(e.filter((e) => !en(e)).flatMap((e) => t(e.originId).reelIds))].filter(
    (e) => !n.has(e),
  ).length;
}
function sn(e, t, n) {
  return n === null || e.length === 0
    ? null
    : {
        accountId: n,
        groups: an(e, t),
        count: e.length,
        reelCount: on(e, t),
        token: Symbol(`batch`),
      };
}
var cn = (e) => ({ accountId: e, selecting: !1, picked: new Set(), asked: null });
function ln({ accountId: e, visible: t, familyOf: n, view: r }) {
  let [i, a] = un(e),
    o = dn(i.asked, a),
    s = i.asked !== null,
    c = (0, I.useMemo)(() => rn(i.picked, t), [i.picked, t]),
    l = (0, I.useCallback)(() => a((e) => cn(e.accountId)), [a]),
    u = (0, I.useCallback)((e) => a((t) => ({ ...t, picked: nn(t.picked, e) })), [a]);
  fn(i.selecting && !s, l);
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
      let t = sn(c, n, e);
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
function un(e) {
  let [t, n] = (0, I.useState)(() => cn(e));
  if (t.accountId !== e) {
    let t = cn(e);
    return n(t), [t, n];
  }
  return [t, n];
}
function dn(e, t) {
  let n = Wt(),
    [r, i] = (0, I.useState)(null),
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
                    ? cn(t.accountId)
                    : { ...t, asked: null }
                  : t,
              ),
          },
        ));
    },
  };
}
function fn(e, t) {
  (0, I.useEffect)(() => {
    if (!e) return;
    let n = (e) => {
      e.key !== `Escape` || e.defaultPrevented || v() || (e.preventDefault(), t());
    };
    return (
      document.addEventListener(`keydown`, n), () => document.removeEventListener(`keydown`, n)
    );
  }, [e, t]);
}
var pn = (e, t) => (e.createdAt === t.createdAt ? e.id > t.id : e.createdAt > t.createdAt);
function mn(e) {
  let t = new Map(),
    n = new Map(),
    r = new Map();
  for (let i of e)
    for (let e of i.clips) {
      r.set(e.id, e), e.id === e.originId && t.set(e.id, { clip: e, expiresAt: i.mediaExpiresAt });
      let a = n.get(e.originId);
      (!a || pn(e, a)) && n.set(e.originId, e);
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
  i.sort((e, t) => (pn(e, t) ? -1 : 1));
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
var hn = 6e4,
  gn = 60 * hn,
  H = 24 * gn,
  _n = [`queued`, `processing`, `pendingModeration`, `blocked`, `unknown`],
  vn = (e) =>
    e.kind === `simple` &&
    e.id === e.originId &&
    e.state === `ready` &&
    e.videoUrl !== null &&
    e.thumbnailUrl !== null;
function yn(e) {
  let t = null;
  for (let n of e) {
    let e = n.clips[0];
    e && vn(e) && (!t || e.createdAt > (t.clips[0]?.createdAt ?? 0)) && (t = n);
  }
  return t;
}
var bn = (e) => e?.split(`?`)[0] ?? null;
function xn(e, t) {
  let n = e.clips[0];
  if (!n) return [];
  let r = (e, t) => ({
      ...n,
      id: `${N}${e}`,
      originId: `${N}${e}`,
      viewed: !1,
      favorite: !1,
      stickersIntact: !0,
      ...t,
    }),
    i = (e) => t - e * hn,
    a = Math.min(5e3, n.originDurationMs ?? 5e3);
  return [
    r(`basic`, { createdAt: t }),
    ...[`new`, `ready`, `fails`].map((e, i) =>
      r(`reel-${e}`, {
        kind: `composite`,
        subEntryIds: [n.id, `${N}unseen`, `${N}favorite`],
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
    ..._n.map((e, t) =>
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
      thumbnailUrl: bn(n.thumbnailUrl),
      videoUrl: bn(n.videoUrl),
      createdAt: i(8),
    }),
    r(`unseen`, { expiresAt: t + 30 * H, createdAt: i(9) }),
    r(`favorite`, { viewed: !0, favorite: !0, createdAt: i(10) }),
    r(`edited`, { viewed: !0, createdAt: i(11) }),
    r(`edited-edit`, {
      originId: `${N}edited`,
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
    r(`expiry-warning`, { createdAt: i(15), expiresAt: t + 4 * H }),
    r(`expiry-urgent`, { createdAt: i(16), expiresAt: t + H }),
    r(`expiry-today`, { createdAt: i(17), expiresAt: t + 2 * gn }),
  ].map((t) => ({ clips: [t], nextCursor: null, mediaExpiresAt: e.mediaExpiresAt }));
}
function Sn(e, t) {
  return e.flatMap((e) => {
    let n = e.clips[0],
      r = n && t[n.id];
    if (!n || !r) return [e];
    if (r.deleted) return [];
    let { deleted: i, ...a } = r;
    return [{ ...e, clips: [{ ...n, ...a }] }];
  });
}
var Cn = {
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
  wn = { "expiry-warning": 10 * H, "expiry-urgent": 10 * H, "expiry-today": 8712e5 };
function Tn(e) {
  let t = e.id.startsWith(`mock-`) ? wn[e.id.slice(N.length)] : void 0;
  return t === void 0 || e.expiresAt === null ? e : { ...e, createdAt: e.expiresAt - t };
}
function En(e) {
  if (!e.originId.startsWith(`mock-`)) return null;
  let t = e.originId.slice(N.length);
  return t in Cn ? Cn[t] : null;
}
function Dn(e) {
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
var On = (e, t) => [...R(e), t],
  kn = { favorite: !1, unseen: !1, productId: null, reels: !1 },
  An = { ...kn, unseen: !0 };
function jn(e, t) {
  let n = e.getQueryState(t)?.dataUpdatedAt;
  e.setQueryData(
    t,
    (e) => e && { pages: e.pages.slice(0, 1), pageParams: e.pageParams.slice(0, 1) },
    { updatedAt: n },
  );
}
var Mn = class extends Error {
  reason;
  constructor(e) {
    super(`postparty listClips failed: ${e}`), (this.reason = e);
  }
};
async function Nn(e, t) {
  let n = await P({ kind: `listClips`, cursor: e, filter: t });
  if (n.kind !== `clips`)
    throw (
      (C(`error`, `Clips.UnexpectedReply`, `postparty listClips answered ${n.kind}`),
      Error(`postparty listClips answered ${n.kind}`))
    );
  if (n.result.kind === `failed`) throw new Mn(n.result.reason);
  return n.result;
}
async function Pn({ client: e, accountId: t, cursor: n, filter: r }) {
  let i = le(),
    a = await Nn(n, r);
  if (t !== null && a.kind === `loaded`) {
    let n = new Set(a.page.clips.map((e) => e.originId));
    he(e, { accountId: t, mark: i, originIds: n });
  }
  return a;
}
function Fn(e, t) {
  return {
    queryKey: On(e ?? ``, t),
    queryFn: ({ pageParam: n, client: r }) => Pn({ client: r, accountId: e, cursor: n, filter: t }),
    initialPageParam: null,
    getNextPageParam: (e) => (e.kind === `loaded` ? (e.page.nextCursor ?? void 0) : void 0),
    enabled: e !== null,
    staleTime: 1 / 0,
    refetchOnWindowFocus: !1,
    retry: !1,
    meta: { errorReported: !0 },
  };
}
async function In({ queryClient: e, shown: t, refetch: n, setRefreshFailed: r }) {
  let { accountId: i, key: a, sideKey: o } = t.current,
    s = k(a),
    c = k(o),
    l = e.getQueryData(a),
    u = e.getQueryState(a)?.dataUpdatedAt;
  r(null), jn(e, a);
  let [d] = await Promise.all([
    n(),
    c === s
      ? null
      : (async () => {
          jn(e, o), await e.refetchQueries({ queryKey: o, exact: !0 });
          let t = e.getQueryState(o)?.error;
          t &&
            C(`debug`, `Query.FetchFailed`, `the Unseen list's refresh failed`, {
              ...D(t),
              context: { list: `unseen`, reason: t instanceof Mn ? t.reason : `other` },
            });
        })(),
  ]);
  if (d.isError)
    return r({ key: s, error: d.error }), l && e.setQueryData(a, l, { updatedAt: u }), !1;
  let f = new Set([s, c, k(t.current.key), k(t.current.sideKey)]);
  return e.removeQueries({ queryKey: R(i ?? ``), predicate: (e) => !f.has(e.queryHash) }), !0;
}
function Ln(e) {
  let t = A(),
    n = (0, I.useRef)({ datas: [], entries: { pages: [], refreshAt: null } }),
    r = (0, I.useRef)(new Map()),
    i = (0, I.useCallback)(
      (n) => {
        let r = k(R(e ?? ``)).slice(0, -1);
        return t.getQueryCache().subscribe((e) => {
          e.query.queryHash.startsWith(r) && n();
        });
      },
      [t, e],
    ),
    a = (0, I.useCallback)(() => {
      let i = t
          .getQueryCache()
          .findAll({ queryKey: R(e ?? ``) })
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
  return (0, I.useSyncExternalStore)(i, a);
}
function Rn(e) {
  let t = j((e) => e.clips),
    n = j((e) => e.clipsOnAt),
    r = j((e) => e.mockClipState),
    i = (0, I.useMemo)(() => (t ? yn(e) : null), [t, e]),
    a = (0, I.useMemo)(() => (i ? xn(i, n) : []), [i, n]),
    o = i?.clips[0]?.videoUrl ?? null;
  return (
    (0, I.useEffect)(() => j.setState({ reelVideoUrl: o }), [o]),
    (0, I.useMemo)(() => (a.length > 0 ? [...Sn(a, r), ...e] : e), [a, r, e])
  );
}
function zn({ refresh: e, failed: t, refreshAt: n, keyHash: r, viewerOpen: i, isFetching: a }) {
  let o = (0, I.useRef)(a);
  o.current = a;
  let s = (0, I.useRef)(e);
  s.current = e;
  let c = (0, I.useRef)(t);
  c.current = t;
  let l = (0, I.useRef)(n);
  l.current = n;
  let u = (0, I.useRef)(r);
  u.current = r;
  let d = (0, I.useRef)(i);
  d.current = i;
  let f = (0, I.useRef)(null);
  (0, I.useEffect)(() => {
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
    (0, I.useEffect)(() => {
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
function Bn(e, t = kn, n = !1) {
  let r = A(),
    i = On(e ?? ``, t),
    a = He(Fn(e, t)),
    o = He(Fn(e, An)),
    s = [a.data, o.data].some((e) => e?.pages.some((e) => e.kind === `signedOut`) ?? !1);
  (0, I.useEffect)(() => {
    s && F(r);
  }, [s, r]);
  let { pages: c, refreshAt: l } = Ln(e);
  Pt(e, c), Ft(e, c);
  let u = Rn(c),
    d = fe((e) => e.byId),
    f = (0, I.useMemo)(() => mn(ge(u, d)), [u, d]),
    p = (0, I.useMemo)(() => f.tiles.filter(tt).length, [f]),
    { refetch: m, isFetching: h } = a,
    g = k(i),
    _ = On(e ?? ``, An),
    v = (0, I.useRef)({ accountId: e, key: i, sideKey: _ });
  v.current = { accountId: e, key: i, sideKey: _ };
  let [y, b] = (0, I.useState)(null),
    x = (0, I.useRef)(() => In({ queryClient: r, shown: v, refetch: m, setRefreshFailed: b }));
  (0, I.useLayoutEffect)(() => {
    x.current = () => In({ queryClient: r, shown: v, refetch: m, setRefreshFailed: b });
  }, [r, m]);
  let [S] = (0, I.useState)(() => Dn(() => x.current())),
    C = y?.key === g ? y.error : null;
  zn({ refresh: S, failed: C, refreshAt: l, keyHash: g, viewerOpen: n, isFetching: h });
  let { hasNextPage: w } = a,
    ee = (0, I.useMemo)(() => {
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
    listed: ee,
    reelThumbnails: f.reelThumbnails,
    unseenCount: p,
    refresh: S,
    refreshFailed: C,
    familyOf: Nt(u),
  };
}
function Vn() {
  let e = A();
  return (0, I.useCallback)(
    async (t) => {
      let n = await P({ kind: `getClip`, originId: t.originId });
      if (n.kind !== `clip`) throw Error(`postparty getClip answered ${n.kind}`);
      return (
        n.result.kind === `signedOut` && F(e), n.result.kind === `loaded` ? n.result.video : null
      );
    },
    [e],
  );
}
function Hn(e) {
  let [t, n] = (0, I.useState)(() => ({ accountId: e, filter: Ye, open: !1 })),
    r = t;
  r.accountId !== e && ((r = { accountId: e, filter: Ye, open: !1 }), n(r));
  let { filter: i, open: a } = r;
  return {
    filter: i,
    setFilter: (e) => n((t) => ({ ...t, filter: e })),
    filtersOpen: a,
    setFiltersOpen: (e) => n((t) => ({ ...t, open: e })),
    query: (0, I.useMemo)(() => nt(i), [i]),
    activeFilters: Ze(i),
  };
}
function Un({ accountId: e, openId: t, setOpenId: n, tiles: r, listed: i, filter: a, clips: o }) {
  let s = (0, I.useCallback)((e) => n(e.id), [n]),
    c = t === null ? null : (r.find((e) => e.id === t) ?? null);
  t !== null && c === null && n(null);
  let l = Wn(e, c, r),
    u = (0, I.useMemo)(
      () =>
        i.filter(
          (e) => e.state === `ready` && e.kind !== `composite` && (it(a, e) || l.has(e.originId)),
        ),
      [i, a, l],
    ),
    d = t === null ? -1 : u.findIndex((e) => e.id === t),
    f = d > 0 ? u[d - 1] : null,
    {
      onNext: p,
      advancing: m,
      cancelAdvance: h,
    } = Gn({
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
function Wn(e, t, n) {
  let [r, i] = (0, I.useState)(() => new Set()),
    { markViewed: a, reconcile: o } = Jt(e),
    s = (0, I.useRef)(t);
  s.current = t;
  let c = t?.originId;
  return (
    (0, I.useEffect)(() => {
      c !== void 0 && s.current && a(s.current),
        i((e) =>
          c === void 0 ? (e.size === 0 ? e : new Set()) : e.has(c) ? e : new Set(e).add(c),
        );
    }, [c, a]),
    (0, I.useEffect)(() => o(n), [n, o]),
    r
  );
}
function Gn({ openId: e, setOpenId: t, at: n, next: r, clips: i }) {
  let { fetchNextPage: a } = i,
    [o, s] = (0, I.useState)(null),
    c = o !== null && o === e,
    l = (0, I.useRef)(!1);
  (0, I.useEffect)(() => {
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
var Kn = 96,
  qn = 0.5;
function Jn(e, t, n) {
  let [r, i] = (0, I.useState)(0),
    a = (0, I.useRef)(t);
  return (
    (a.current = t),
    (0, I.useEffect)(() => {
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
              (t = Math.min(Kn, Math.max(0, t - n.deltaY * qn))),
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
function U({ viewBox: e, paths: t, evenOdd: n = !1, ...r }) {
  return (0, L.jsx)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: e,
    "aria-hidden": `true`,
    fill: `currentColor`,
    ...r,
    children: t.map((e) => (0, L.jsx)(`path`, { d: e, fillRule: n ? `evenodd` : void 0 }, e)),
  });
}
var Yn = (e) =>
    (0, L.jsx)(U, {
      viewBox: `0 0 20 19`,
      evenOdd: !0,
      paths: [
        `M2.234,1.51C2.037,1.51 1.851,1.587 1.717,1.719C1.583,1.85 1.51,2.025 1.51,2.205V2.899H2.958V1.51H2.234ZM3.713,0H2.234C1.647,0 1.08,0.229 0.66,0.64C0.239,1.053 0,1.615 0,2.205V3.654V6.554V9.453V10.903C0,11.493 0.239,12.055 0.66,12.467C1.08,12.879 1.647,13.108 2.234,13.108H3.713H5.193V11.597H4.468V9.453V7.309H5.193V6.675C5.193,6.37 5.238,6.076 5.322,5.799H4.468V3.654V1.51H8.875V3.654V3.654H13.344V3.654V2.205C13.344,1.615 13.104,1.053 12.684,0.64C12.264,0.229 11.697,0 11.109,0H9.63H3.713ZM11.833,2.899V2.205C11.833,2.025 11.761,1.85 11.627,1.719C11.492,1.587 11.306,1.51 11.109,1.51H10.385V2.899H11.833ZM1.51,10.208V10.903C1.51,11.082 1.583,11.257 1.717,11.389C1.851,11.521 2.037,11.597 2.234,11.597H2.958V10.208H1.51ZM1.51,7.309V8.698H2.958V7.309H1.51ZM1.51,4.409V5.799H2.958V4.409H1.51ZM8.373,6.794C8.507,6.662 8.693,6.585 8.89,6.585H9.614V7.974H8.166V7.279C8.166,7.1 8.239,6.925 8.373,6.794ZM8.89,5.075H10.369H16.286H17.765C18.353,5.075 18.92,5.303 19.34,5.715C19.76,6.127 20,6.69 20,7.279V8.729V11.628V14.528V15.977C20,16.567 19.76,17.129 19.34,17.542C18.92,17.954 18.353,18.182 17.765,18.182H16.286H10.369H8.89C8.303,18.182 7.736,17.954 7.316,17.542C6.895,17.129 6.656,16.567 6.656,15.977V14.528V11.628V8.729V7.279C6.656,6.69 6.895,6.127 7.316,5.715C7.736,5.303 8.303,5.075 8.89,5.075ZM11.125,8.729V6.585H15.531V8.729V10.873H11.125V8.729ZM18.49,7.974H17.041V6.585H17.765C17.962,6.585 18.148,6.662 18.283,6.794C18.417,6.925 18.49,7.1 18.49,7.279V7.974ZM17.041,9.484H18.49V10.873H17.041V9.484ZM17.041,12.383H18.49V13.773H17.041V12.383ZM17.041,15.283H18.49V15.977C18.49,16.157 18.417,16.332 18.283,16.463C18.148,16.595 17.962,16.672 17.765,16.672H17.041V15.283ZM15.531,14.528V16.672H11.125V14.528V12.383H15.531V14.528ZM9.614,15.283V16.672H8.89C8.693,16.672 8.507,16.595 8.373,16.463C8.239,16.332 8.166,16.157 8.166,15.977V15.283H9.614ZM9.614,12.383V13.773H8.166V12.383H9.614ZM9.614,9.484V10.873H8.166V9.484H9.614Z`,
      ],
      ...e,
    }),
  Xn = (e) =>
    (0, L.jsx)(U, {
      viewBox: `0 0 24 24`,
      paths: [
        `M3,17.25V21h3.75L17.81,9.94l-3.75,-3.75L3,17.25zM20.71,7.04c0.39,-0.39 0.39,-1.02 0,-1.41l-2.34,-2.34c-0.39,-0.39 -1.02,-0.39 -1.41,0l-1.83,1.83 3.75,3.75 1.83,-1.83z`,
      ],
      ...e,
    }),
  Zn = (e) =>
    (0, L.jsx)(U, {
      viewBox: `0 0 24 24`,
      paths: [
        `M12,8c-2.21,0 -4,1.79 -4,4s1.79,4 4,4 4,-1.79 4,-4 -1.79,-4 -4,-4zM20.94,11c-0.46,-4.17 -3.77,-7.48 -7.94,-7.94L13,1h-2v2.06C6.83,3.52 3.52,6.83 3.06,11L1,11v2h2.06c0.46,4.17 3.77,7.48 7.94,7.94L11,23h2v-2.06c4.17,-0.46 7.48,-3.77 7.94,-7.94L23,13v-2h-2.06zM12,19c-3.87,0 -7,-3.13 -7,-7s3.13,-7 7,-7 7,3.13 7,7 -3.13,7 -7,7z`,
      ],
      ...e,
    }),
  Qn = (e) =>
    (0, L.jsx)(U, { viewBox: `0 0 24 24`, paths: [`M14.4,6L14,4H5v17h2v-7h5.6l0.4,2h7V6z`], ...e }),
  $n = (e) =>
    (0, L.jsx)(U, {
      viewBox: `0 0 24 24`,
      paths: [
        `M19,5h-2V3H7v2H5C3.9,5 3,5.9 3,7v1c0,2.55 1.92,4.63 4.39,4.94c0.63,1.5 1.98,2.63 3.61,2.96V19H7v2h10v-2h-4v-3.1c1.63,-0.33 2.98,-1.46 3.61,-2.96C19.08,12.63 21,10.55 21,8V7C21,5.9 20.1,5 19,5zM5,8V7h2v3.82C5.84,10.4 5,9.3 5,8zM19,8c0,1.3 -0.84,2.4 -2,2.82V7h2V8z`,
      ],
      ...e,
    }),
  er = (e) =>
    (0, L.jsx)(U, {
      viewBox: `0 0 30 20`,
      evenOdd: !0,
      paths: [
        `M26,2H4C2.895,2 2,2.895 2,4V16C2,17.105 2.895,18 4,18H26C27.105,18 28,17.105 28,16V4C28,2.895 27.105,2 26,2ZM4,0C1.791,0 0,1.791 0,4V16C0,18.209 1.791,20 4,20H26C28.209,20 30,18.209 30,16V4C30,1.791 28.209,0 26,0H4Z`,
        `M9.589,6.411C9.915,6.736 9.915,7.264 9.589,7.589L8.012,9.167L13,9.167C13.46,9.167 13.833,9.54 13.833,10C13.833,10.46 13.46,10.833 13,10.833L8.012,10.833L9.589,12.411C9.915,12.736 9.915,13.264 9.589,13.589C9.264,13.915 8.736,13.915 8.411,13.589L5.411,10.589C5.085,10.264 5.085,9.736 5.411,9.411L8.411,6.411C8.736,6.085 9.264,6.085 9.589,6.411ZM20.411,6.411C20.736,6.085 21.264,6.085 21.589,6.411L24.589,9.411C24.915,9.736 24.915,10.264 24.589,10.589L21.589,13.589C21.264,13.915 20.736,13.915 20.411,13.589C20.085,13.264 20.085,12.736 20.411,12.411L21.988,10.833L17,10.833C16.54,10.833 16.167,10.46 16.167,10C16.167,9.54 16.54,9.167 17,9.167L21.988,9.167L20.411,7.589C20.085,7.264 20.085,6.736 20.411,6.411Z`,
      ],
      ...e,
    }),
  tr = (e) =>
    (0, L.jsx)(U, {
      viewBox: `0 0 20 30`,
      evenOdd: !0,
      paths: [
        `M18,26L18,4C18,2.895 17.105,2 16,2L4,2C2.895,2 2,2.895 2,4L2,26C2,27.105 2.895,28 4,28L16,28C17.105,28 18,27.105 18,26ZM20,4C20,1.791 18.209,0 16,0L4,0C1.791,0 0,1.791 0,4L0,26C0,28.209 1.791,30 4,30L16,30C18.209,30 20,28.209 20,26L20,4Z`,
        `M13.589,9.589C13.264,9.915 12.736,9.915 12.411,9.589L10.833,8.012L10.833,13C10.833,13.46 10.46,13.833 10,13.833C9.54,13.833 9.167,13.46 9.167,13L9.167,8.012L7.589,9.589C7.264,9.915 6.736,9.915 6.411,9.589C6.085,9.264 6.085,8.736 6.411,8.411L9.411,5.411C9.736,5.085 10.264,5.085 10.589,5.411L13.589,8.411C13.915,8.736 13.915,9.264 13.589,9.589ZM13.589,20.411C13.915,20.736 13.915,21.264 13.589,21.589L10.589,24.589C10.264,24.915 9.736,24.915 9.411,24.589L6.411,21.589C6.085,21.264 6.085,20.736 6.411,20.411C6.736,20.085 7.264,20.085 7.589,20.411L9.167,21.988L9.167,17C9.167,16.54 9.54,16.167 10,16.167C10.46,16.167 10.833,16.54 10.833,17L10.833,21.988L12.411,20.411C12.736,20.085 13.264,20.085 13.589,20.411Z`,
      ],
      ...e,
    }),
  nr = (e) =>
    (0, L.jsx)(U, {
      viewBox: `0 0 17 17`,
      paths: [
        `M6,4C6,3.724 6.224,3.5 6.5,3.5H10.5C10.776,3.5 11,3.724 11,4V8.217C11,8.393 10.908,8.555 10.757,8.646L8.757,9.846C8.599,9.941 8.401,9.941 8.243,9.846L6.243,8.646C6.092,8.555 6,8.393 6,8.217V4Z`,
        `M5.5,14.75C5.086,14.75 4.75,15.086 4.75,15.5C4.75,15.914 5.086,16.25 5.5,16.25V14.75ZM11.5,16.25C11.914,16.25 12.25,15.914 12.25,15.5C12.25,15.086 11.914,14.75 11.5,14.75V16.25ZM9.25,12.389C9.25,11.975 8.914,11.639 8.5,11.639C8.086,11.639 7.75,11.975 7.75,12.389H9.25ZM7.75,15.5C7.75,15.914 8.086,16.25 8.5,16.25C8.914,16.25 9.25,15.914 9.25,15.5H7.75ZM2.5,2.25H14.5V0.75H2.5V2.25ZM1.75,3.056C1.75,2.585 2.111,2.25 2.5,2.25V0.75C1.232,0.75 0.25,1.808 0.25,3.056H1.75ZM1.75,10.833V3.056H0.25V10.833H1.75ZM2.5,11.639C2.111,11.639 1.75,11.304 1.75,10.833H0.25C0.25,12.081 1.232,13.139 2.5,13.139V11.639ZM14.5,11.639H2.5V13.139H14.5V11.639ZM15.25,10.833C15.25,11.304 14.889,11.639 14.5,11.639V13.139C15.768,13.139 16.75,12.081 16.75,10.833H15.25ZM15.25,3.056V10.833H16.75V3.056H15.25ZM14.5,2.25C14.889,2.25 15.25,2.585 15.25,3.056H16.75C16.75,1.808 15.768,0.75 14.5,0.75V2.25ZM5.5,16.25H11.5V14.75H5.5V16.25ZM7.75,12.389V15.5H9.25V12.389H7.75Z`,
      ],
      ...e,
    }),
  W = {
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
function rr({ selection: e, cancelRef: t }) {
  let { t: n } = T(`app`),
    { count: a, held: o } = e;
  return (0, L.jsxs)(`div`, {
    className: W.selectBar,
    "data-testid": w.clips.selectBar,
    children: [
      (0, L.jsx)(r, {
        as: `span`,
        "data-testid": w.clips.selectedCount,
        children: n(`clips.selectedCount`, { count: a }),
      }),
      (0, L.jsx)(i, {
        type: `button`,
        variant: `danger`,
        size: `md`,
        "data-testid": w.clips.deleteSelected,
        disabled: a === 0 || o,
        onClick: e.ask,
        children: n(`clips.deleteSelected`),
      }),
      (0, L.jsx)(i, {
        type: `button`,
        variant: `secondary`,
        size: `md`,
        ref: t,
        "data-testid": w.clips.selectCancel,
        disabled: o,
        onClick: e.stop,
        children: n(`clips.selectCancel`),
      }),
    ],
  });
}
function ir({
  view: { filtersOpen: e, setFiltersOpen: t, activeFilters: n },
  selection: r,
  fetching: o,
  onRefresh: s,
  reelBuild: c,
  hidden: l,
}) {
  let { t: u } = T(`app`),
    d = or(r.selecting);
  return (
    sr(l, d.selectRef),
    l
      ? null
      : r.selecting
        ? (0, L.jsx)(`div`, {
            className: W.actions,
            "data-testid": w.clips.signedIn,
            children: (0, L.jsx)(rr, { selection: r, cancelRef: d.cancelRef }),
          })
        : (0, L.jsxs)(`div`, {
            className: W.actions,
            "data-testid": w.clips.signedIn,
            children: [
              (0, L.jsx)(i, {
                type: `button`,
                variant: `primary`,
                size: `md`,
                leftIcon: (0, L.jsx)(Yn, { width: 20, height: 19 }),
                "data-testid": w.clips.reelBuild,
                disabled: !c.canStart,
                onClick: c.start,
                children: u(`clips.reelBuild`),
              }),
              (0, L.jsx)(i, {
                type: `button`,
                variant: `secondary`,
                size: `md`,
                ref: d.selectRef,
                "data-testid": w.clips.select,
                disabled: !r.canStart,
                onClick: r.start,
                children: u(`clips.select`),
              }),
              (0, L.jsxs)(`button`, {
                type: `button`,
                ...g,
                className: `${W.pill} ${e ? W.pillActive : ``}`,
                "aria-expanded": e,
                "data-testid": w.clips.filterToggle,
                onClick: () => t(!e),
                children: [
                  (0, L.jsx)(Ae, { width: 20, height: 20 }),
                  (0, L.jsx)(`span`, { className: W.pillLabel, children: u(`clips.filters`) }),
                  n > 0 &&
                    (0, L.jsx)(a, {
                      count: n,
                      variant: `accent`,
                      size: `sm`,
                      className: W.pillCounter,
                      "data-testid": w.clips.filterCount,
                    }),
                ],
              }),
              (0, L.jsx)(ar, { fetching: o, onRefresh: s }),
            ],
          })
  );
}
function ar({ fetching: e, onRefresh: t }) {
  let { t: n } = T(`app`);
  return (0, L.jsx)(te, {
    align: `end`,
    "aria-label": n(`clips.more`),
    items: [{ label: n(`clips.refresh`), value: `refresh`, disabled: e, testId: w.clips.refresh }],
    onSelect: (e) => {
      e === `refresh` && t();
    },
    trigger: (0, L.jsx)(`span`, {
      className: W.morePill,
      "data-testid": w.clips.more,
      children: (0, L.jsx)(xe, { width: 20, height: 20 }),
    }),
  });
}
function or(e) {
  let t = (0, I.useRef)(null),
    n = (0, I.useRef)(null),
    r = (0, I.useRef)(e);
  return (
    (0, I.useEffect)(() => {
      if (r.current === e) return;
      r.current = e;
      let i = e ? n : t;
      _() && i.current?.focus();
    }, [e]),
    { selectRef: t, cancelRef: n }
  );
}
function sr(e, t) {
  let n = (0, I.useRef)(e);
  (0, I.useEffect)(() => {
    n.current !== e && ((n.current = e), !e && _() && t.current?.focus());
  }, [e, t]);
}
var cr = () => {},
  lr = {
    one: { title: `clips.deleteTitle`, body: `clips.deleteBody` },
    oneWithReels: { title: `clips.deleteWithReelsTitle`, body: `clips.deleteWithReelsBody` },
    many: { title: `clips.deleteManyTitle`, body: `clips.deleteManyBody` },
    manyWithReels: {
      title: `clips.deleteManyWithReelsTitle`,
      body: `clips.deleteManyWithReelsBody`,
    },
  };
function ur(e, t) {
  return e > 1 ? (t ? lr.manyWithReels : lr.many) : t ? lr.oneWithReels : lr.one;
}
function dr({ count: e = 1, reelCount: t, deleting: n, onCancel: a, onConfirm: c }) {
  let { t: l } = T(`app`),
    u = (0, I.useId)(),
    d = t > 0,
    f = ur(e, d);
  return (0, L.jsxs)(o, {
    isOpen: !0,
    onClose: n ? cr : a,
    title: l(f.title, { count: e }),
    showCloseButton: !1,
    "aria-describedby": u,
    "data-testid": w.clips.deleteConfirm,
    "data-reels": t,
    "data-count": e,
    variant: `v2`,
    titleGap: `sm`,
    size: `w472`,
    footer: (0, L.jsxs)(s, {
      children: [
        (0, L.jsx)(i, {
          type: `button`,
          variant: `secondary`,
          disabled: n,
          onClick: a,
          "data-testid": w.clips.deleteCancel,
          children: l(`clips.deleteCancel`),
        }),
        (0, L.jsx)(i, {
          type: `button`,
          variant: `danger`,
          loading: n,
          disabled: n,
          onClick: c,
          "data-testid": w.clips.deleteAccept,
          children: l(`clips.deleteAccept`),
        }),
      ],
    }),
    children: [
      (0, L.jsx)(r, {
        as: `p`,
        variant: `body-md`,
        color: `secondary`,
        id: u,
        children: l(f.body),
      }),
      d &&
        (0, L.jsx)(r, {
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
function fr({ onKeep: e, onDiscard: t }) {
  let { t: n } = T(`app`);
  return (0, L.jsx)(o, {
    isOpen: !0,
    onClose: e,
    title: n(`clips.editorDiscardTitle`),
    showCloseButton: !1,
    variant: `v2`,
    titleGap: `sm`,
    size: `w472`,
    "data-testid": w.clips.editorDiscardConfirm,
    footer: (0, L.jsxs)(s, {
      children: [
        (0, L.jsx)(i, {
          type: `button`,
          variant: `secondary`,
          "data-testid": w.clips.editorKeep,
          onClick: e,
          children: n(`clips.editorKeep`),
        }),
        (0, L.jsx)(i, {
          type: `button`,
          variant: `danger`,
          "data-testid": w.clips.editorDiscard,
          onClick: t,
          children: n(`clips.editorDiscard`),
        }),
      ],
    }),
    children: (0, L.jsx)(r, {
      as: `p`,
      variant: `body-md`,
      color: `secondary`,
      children: n(`clips.editorDiscardBody`),
    }),
  });
}
var pr = (e) => Math.min(e.w, e.h);
function mr(e) {
  return e.width && e.height ? { w: e.width, h: e.height } : null;
}
function hr(e, t) {
  let n = Math.min(t.w / e.w, t.h / e.h),
    r = e.w * n,
    i = e.h * n;
  return { x: (t.w - r) / 2, y: (t.h - i) / 2, w: r, h: i };
}
function gr(e, t) {
  let n = Math.max(t.w / e.w, t.h / e.h),
    r = e.w * n,
    i = e.h * n;
  return { x: (t.w - r) / 2, y: (t.h - i) / 2, w: r, h: i };
}
function _r(e, t, n) {
  let r = n.w / t.w;
  return {
    centerX: n.x + e.x * r,
    centerY: n.y + e.y * r,
    width: e.width * r,
    height: e.height * r,
    rotationDegrees: e.rotationDegrees,
  };
}
function vr(e, t) {
  let n = (0.1 * Math.max(t.w, t.h)) / pr(e);
  return { w: e.w * n, h: e.h * n };
}
function yr(e, t) {
  let n = pr(e),
    r = Math.min(Math.max(t, 0.5 * n), 3 * n) / n;
  return { w: e.w * r, h: e.h * r };
}
function br(e) {
  let t = ((e % 360) + 360) % 360;
  return t >= 360 ? 0 : t;
}
var xr = 3e3,
  Sr = (e, t, n) => Math.min(Math.max(e, t), Math.max(t, n));
function Cr(e, t, n) {
  let r = Sr(t, 0, n),
    i = Sr(e, 0, r - xr);
  return { startMs: i, endMs: Math.max(r, Math.min(i + xr, n)) };
}
function wr(e) {
  let t = Math.max(e.originDurationMs ?? e.durationMs ?? 0, e.trimEndMs ?? 0),
    n = Cr(e.trimStartMs ?? 0, e.trimEndMs ?? t, t);
  return {
    ...n,
    opened: { ...n, stickers: e.annotations },
    durationMs: t,
    stickers: e.annotations,
    selectedId: null,
    sourceSize: mr(e),
    dirty: !1,
  };
}
function Tr({ trim: e, stickers: t, opened: n }) {
  return e.startMs !== n.startMs || e.endMs !== n.endMs || t !== n.stickers;
}
function Er(e, t) {
  return t.startMs === e.startMs && t.endMs === e.endMs
    ? e
    : { ...e, ...t, dirty: Tr({ trim: t, stickers: e.stickers, opened: e.opened }) };
}
function Dr(e, t) {
  let n = t.some((t) => t.id === e.selectedId) ? e.selectedId : null;
  return {
    ...e,
    stickers: t,
    selectedId: n,
    dirty: Tr({ trim: e, stickers: t, opened: e.opened }),
  };
}
var Or = (e, t) => Object.keys(e).every((n) => e[n] === t[n]);
function kr(e, t, n) {
  let r = e.stickers.findIndex((e) => e.id === t),
    i = e.stickers[r];
  if (!i) return e;
  let a = n(i);
  return Or(i, a)
    ? e
    : Dr(
        e,
        e.stickers.map((e, t) => (t === r ? a : e)),
      );
}
function Ar(e, t) {
  return e.stickers.some((e) => e.id === t)
    ? Dr(
        e,
        e.stickers.filter((e) => e.id !== t),
      )
    : e;
}
function jr(e, t) {
  let n = e.stickers.find((e) => e.id === t);
  return !n || e.stickers[e.stickers.length - 1] === n
    ? e
    : Dr(e, [...e.stickers.filter((e) => e.id !== t), n]);
}
var Mr = (e, t) => !(t.x >= 0 && t.y >= 0 && t.x <= e.w && t.y <= e.h);
function Nr(e, t, n) {
  let r = t.at ?? { x: 0.5 * n.w, y: 0.3 * n.h };
  if (e.stickers.length >= 64 || Mr(n, r)) return e;
  let i = vr(t.image, n),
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
  return { ...Dr(e, [...e.stickers, a]), selectedId: a.id };
}
var Pr = (e, t, n) => {
  if (!(Math.min(e.width, e.height) > 0)) return e;
  let r = yr(vr({ w: e.width, h: e.height }, n), t);
  return { ...e, width: r.w, height: r.h };
};
function Fr(e, t, n) {
  switch (t.kind) {
    case `add`:
      return Nr(e, t, n);
    case `move`:
      return kr(e, t.id, (e) => ({ ...e, x: t.x, y: t.y }));
    case `dropAt`:
      return Mr(n, t) ? Ar(e, t.id) : kr(e, t.id, (e) => ({ ...e, x: t.x, y: t.y }));
    case `resize`:
      return kr(e, t.id, (e) => Pr(e, t.shortSide, n));
    case `rotate`:
      return kr(e, t.id, (e) => ({ ...e, rotationDegrees: br(t.degrees) }));
    case `bringToFront`:
      return jr(e, t.id);
    case `remove`:
      return Ar(e, t.id);
    default:
      return t;
  }
}
function Ir(e) {
  return {
    startMax: Math.max(0, Math.min(e.durationMs, e.endMs) - xr),
    endMin: Math.min(e.startMs + xr, e.durationMs),
  };
}
function Lr(e, t) {
  switch (t.kind) {
    case `trimStart`:
      return Er(e, { startMs: Sr(t.ms, 0, Ir(e).startMax), endMs: e.endMs });
    case `trimEnd`:
      return Er(e, { startMs: e.startMs, endMs: Sr(t.ms, Ir(e).endMin, e.durationMs) });
    case `select`:
      return e.selectedId === t.id ? e : { ...e, selectedId: t.id };
    default:
      return e.sourceSize ? Fr(e, t, e.sourceSize) : e;
  }
}
var Rr = 100;
function zr(e) {
  let t = Math.round(e / 100);
  return `${Math.floor(t / 600)}:${((t % 600) / 10).toFixed(1).padStart(4, `0`)}`;
}
function Br({ startMs: e, endMs: t, durationMs: n, onStart: r, onEnd: i, startRef: a }) {
  let { t: o } = T(`app`),
    s = (0, I.useRef)(null),
    c = (e) => (n > 0 ? (e / n) * 100 : 0),
    l = { track: s, durationMs: n, pct: c },
    { startMax: u, endMin: d } = Ir({ startMs: e, endMs: t, durationMs: n });
  return (0, L.jsx)(`div`, {
    className: G.trim,
    children: (0, L.jsxs)(`div`, {
      ref: s,
      className: G.trimTrack,
      children: [
        (0, L.jsx)(`div`, {
          className: G.trimRange,
          style: { insetInlineStart: `${c(e)}%`, width: `${c(t) - c(e)}%` },
        }),
        (0, L.jsx)(Ur, {
          ...l,
          ref: a,
          testId: w.clips.trimStart,
          label: o(`clips.trimStartLabel`),
          range: { min: 0, max: u },
          value: e,
          onChange: r,
        }),
        (0, L.jsx)(Ur, {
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
var Vr = [`pointerup`, `pointercancel`, `lostpointercapture`];
function Hr(e, t) {
  let n = (e) => t(e.clientX),
    r = () => {
      e.removeEventListener(`pointermove`, n);
      for (let t of Vr) e.removeEventListener(t, r);
    };
  e.addEventListener(`pointermove`, n);
  for (let t of Vr) e.addEventListener(t, r);
}
function Ur(e) {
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
  return (0, L.jsx)(`div`, {
    ref: l,
    role: `slider`,
    tabIndex: 0,
    "aria-label": a,
    "aria-valuemin": Math.round(o.min),
    "aria-valuemax": Math.round(o.max),
    "aria-valuenow": Math.round(s),
    "aria-valuetext": zr(s),
    className: G.trimHandle,
    style: { insetInlineStart: `${r(s)}%` },
    "data-testid": i,
    onPointerDown: (e) => {
      let r = t.current?.getBoundingClientRect();
      r &&
        r.width !== 0 &&
        (e.currentTarget.setPointerCapture?.(e.pointerId),
        Hr(e.currentTarget, (e) => c(((e - r.left) / r.width) * n)));
    },
    onKeyDown: (e) => {
      let t = (e.shiftKey ? 10 : 1) * Rr;
      if (e.key === `ArrowLeft` || e.key === `ArrowDown`) c(s - t);
      else if (e.key === `ArrowRight` || e.key === `ArrowUp`) c(s + t);
      else return;
      e.preventDefault();
    },
  });
}
function Wr(e) {
  let { startMs: t, endMs: n, sticker: a, canSave: o, saving: s, onCancel: c, onSave: l } = e,
    { t: u, i18n: d } = T(`app`),
    f = (0, I.useMemo)(
      () =>
        new Intl.NumberFormat(d.language, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
      [d.language],
    );
  return (0, L.jsxs)(`div`, {
    className: G.footer,
    children: [
      (0, L.jsx)(r, {
        as: `span`,
        className: G.time,
        children: u(`clips.trimRange`, {
          start: zr(t),
          end: zr(n),
          length: f.format((n - t) / 1e3),
        }),
      }),
      a && !s && (0, L.jsx)(Gr, { sticker: a }),
      (0, L.jsx)(`div`, { className: G.spacer }),
      (0, L.jsx)(i, {
        size: `sm`,
        variant: `secondary`,
        disabled: s,
        "data-testid": w.clips.editorCancel,
        onClick: c,
        children: u(`clips.editorCancel`),
      }),
      (0, L.jsx)(i, {
        size: `sm`,
        disabled: !o || s,
        loading: s,
        "data-testid": w.clips.editorSave,
        onClick: l,
        children: u(`clips.editorSave`),
      }),
    ],
  });
}
function Gr({ sticker: e }) {
  let { t: n } = T(`app`);
  return (0, L.jsxs)(L.Fragment, {
    children: [
      (0, L.jsx)(i, {
        size: `sm`,
        variant: `secondary`,
        "data-testid": w.clips.bringToFront,
        onClick: e.bringToFront,
        children: n(`clips.bringToFront`),
      }),
      (0, L.jsx)(t, {
        "aria-label": n(`clips.removeSticker`),
        title: n(`clips.removeSticker`),
        "data-testid": w.clips.removeSticker,
        icon: (0, L.jsx)(ke, { width: 18, height: 18 }),
        onClick: e.remove,
      }),
    ],
  });
}
var Kr = `application/x-egl-clip-sticker`;
function qr({ library: e, full: t, onPick: n }) {
  let { t: i } = T(`app`),
    a = e.stickers.filter((e) => e.source === `custom`),
    o = (e) => (0, L.jsx)(Yr, { sticker: e, off: t, onPick: n }, `${e.source}:${e.resourceId}`);
  return (0, L.jsxs)(`div`, {
    className: G.panel,
    "data-testid": w.clips.stickerPanel,
    "data-full": t,
    children: [
      t &&
        (0, L.jsx)(r, {
          as: `p`,
          variant: `body-sm`,
          color: `secondary`,
          "data-testid": w.clips.stickerLimit,
          children: i(`clips.stickerLimit`, { count: 64 }),
        }),
      a.length > 0 &&
        (0, L.jsxs)(L.Fragment, {
          children: [
            (0, L.jsx)(r, { as: `h3`, variant: `body-sm`, children: i(`clips.stickersCustom`) }),
            (0, L.jsx)(`div`, { className: G.customRow, children: a.map(o) }),
          ],
        }),
      (0, L.jsx)(r, { as: `h3`, variant: `body-sm`, children: i(`clips.stickersAll`) }),
      (0, L.jsx)(Jr, { library: e, option: o }),
    ],
  });
}
function Jr({ library: e, option: t }) {
  let { t: n } = T(`app`);
  if (e.failed)
    return (0, L.jsxs)(`div`, {
      className: G.stickerNote,
      "data-testid": w.clips.stickersFailed,
      children: [
        (0, L.jsx)(r, {
          as: `p`,
          variant: `body-sm`,
          color: `secondary`,
          children: n(`clips.stickersFailed`),
        }),
        (0, L.jsx)(i, {
          size: `sm`,
          variant: `secondary`,
          onClick: e.retry,
          "data-testid": w.clips.stickersRetry,
          children: n(`clips.retry`),
        }),
      ],
    });
  if (!e.isLoading && e.stickers.length === 0)
    return (0, L.jsx)(r, {
      as: `p`,
      variant: `body-sm`,
      color: `secondary`,
      "data-testid": w.clips.stickersEmpty,
      children: n(`clips.stickersEmpty`),
    });
  let a = e.stickers.filter((e) => e.source !== `custom`);
  return (0, L.jsx)(`div`, { className: G.stickerGrid, children: a.map(t) });
}
function Yr({ sticker: e, off: t, onPick: n }) {
  let { t: r } = T(`app`),
    i = { source: e.source, resourceId: e.resourceId };
  return (0, L.jsx)(`button`, {
    type: `button`,
    className: G.stickerOption,
    disabled: t,
    draggable: !t,
    "data-testid": w.clips.stickerOption,
    "data-resource-id": e.resourceId,
    "data-sticker-option": ``,
    "aria-label": r(`clips.addSticker`),
    onClick: () => n(e),
    onDragStart: (e) => {
      e.dataTransfer.setData(Kr, JSON.stringify(i)), (e.dataTransfer.effectAllowed = `copy`);
    },
    children: (0, L.jsx)(`img`, { src: e.src, alt: ``, draggable: !1 }),
  });
}
function Xr(e, t) {
  try {
    let { source: n, resourceId: r } = JSON.parse(e);
    return t.find((e) => e.source === n && e.resourceId === r) ?? null;
  } catch {
    return null;
  }
}
function Zr({ offered: e, scale: t, dispatch: n }) {
  return {
    onDragOver: (e) => {
      e.dataTransfer.types.includes(`application/x-egl-clip-sticker`) &&
        (e.preventDefault(), (e.dataTransfer.dropEffect = `copy`));
    },
    onDrop: (r) => {
      let i = Xr(r.dataTransfer.getData(Kr), e);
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
var Qr = [`pointerup`, `pointercancel`, `lostpointercapture`];
function $r(e, { onMove: t, onUp: n }) {
  e.preventDefault(), e.stopPropagation();
  let r = e.currentTarget;
  r.setPointerCapture?.(e.pointerId);
  let i = (e) => {
    r.removeEventListener(`pointermove`, t);
    for (let e of Qr) r.removeEventListener(e, i);
    e.type === `pointerup` && n?.(e);
  };
  r.addEventListener(`pointermove`, t);
  for (let e of Qr) r.addEventListener(e, i);
}
function ei({ layerRef: e, scale: t, dispatch: n }) {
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
      $r(e, {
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
      $r(e, {
        onMove: (e) => n({ kind: `resize`, id: t.id, shortSide: (t.shortSide * a(e)) / o }),
      });
    },
    startRotate: (e, t) => {
      let i = r(t);
      $r(e, {
        onMove: (e) => {
          let r = Math.atan2(e.clientY - i.y, e.clientX - i.x);
          n({ kind: `rotate`, id: t.id, degrees: (r * 180) / Math.PI + 90 });
        },
      });
    },
  };
}
var ti = [`nw`, `ne`, `sw`, `se`];
function ni({ state: e, sourceSize: t, frame: n, library: r, dispatch: i }) {
  let a = (0, I.useRef)(null),
    o = n.w / t.w,
    s = ei({ layerRef: a, scale: o, dispatch: i }),
    c = Zr({ offered: r.stickers, scale: o, dispatch: i }),
    l = { x: 0, y: 0, w: n.w, h: n.h },
    u = e.stickers.flatMap((e) => {
      let n = r.images.get(e.resourceId);
      return !n && r.isLoading ? [] : [{ sticker: e, box: { ..._r(e, t, l), src: n } }];
    }),
    d = u.find((t) => t.sticker.id === e.selectedId);
  return (0, L.jsxs)(`div`, {
    ref: a,
    className: G.layer,
    "data-testid": w.clips.editorStickerLayer,
    style: { left: n.x, top: n.y, width: n.w, height: n.h },
    onPointerDown: () => i({ kind: `select`, id: null }),
    ...c,
    children: [
      (0, L.jsx)(`div`, {
        className: G.stickerClip,
        children: u.map(({ sticker: t, box: n }) =>
          (0, L.jsx)(
            ai,
            { sticker: t, box: n, selected: t.id === e.selectedId, gestures: s },
            t.id,
          ),
        ),
      }),
      d && (0, L.jsx)(oi, { ...d, gestures: s }),
    ],
  });
}
var ri = (e) => ({
    left: e.centerX - e.width / 2,
    top: e.centerY - e.height / 2,
    width: e.width,
    height: e.height,
    transform: `rotate(${e.rotationDegrees}deg)`,
  }),
  ii = (e, t) => ({
    id: e.id,
    centre: { x: t.centerX, y: t.centerY },
    shortSide: Math.min(e.width, e.height),
  });
function ai({ sticker: e, box: t, selected: n, gestures: r }) {
  return (0, L.jsx)(`div`, {
    className: G.editorSticker,
    "data-testid": w.clips.editorSticker,
    "data-sticker-id": e.id,
    "data-selected": n,
    "data-unknown": !t.src,
    tabIndex: -1,
    style: ri(t),
    onPointerDown: (n) => r.startMove(n, ii(e, t)),
    children: t.src && (0, L.jsx)(`img`, { src: t.src, alt: ``, draggable: !1 }),
  });
}
function oi({ sticker: e, box: t, gestures: n }) {
  let r = ii(e, t);
  return (0, L.jsxs)(`div`, {
    className: G.selection,
    "data-testid": w.clips.stickerSelection,
    style: ri(t),
    children: [
      ti.map((e) =>
        (0, L.jsx)(
          `span`,
          {
            className: G.resizeHandle,
            "data-corner": e,
            onPointerDown: (e) => n.startResize(e, r),
          },
          e,
        ),
      ),
      (0, L.jsx)(`span`, { className: G.rotateHandle, onPointerDown: (e) => n.startRotate(e, r) }),
    ],
  });
}
function si(e, t) {
  let [n, r] = (0, I.useReducer)(Lr, e, wr),
    i = (0, I.useRef)(t);
  return (
    (0, I.useLayoutEffect)(() => {
      i.current = t;
    }, [t]),
    {
      s: n,
      dispatch: (0, I.useCallback)((e) => {
        i.current || r(e);
      }, []),
    }
  );
}
function ci() {
  let [e, t] = (0, I.useState)(!1);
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
function li({ dirty: e, onClose: t }) {
  let [n, r] = (0, I.useState)(!1);
  return { asking: n, cancel: () => (e ? r(!0) : t()), keep: () => r(!1) };
}
function ui() {
  let e = (0, I.useRef)(null);
  return (
    (0, I.useEffect)(() => {
      _() && e.current?.focus();
    }, []),
    e
  );
}
function di() {
  let [e, t] = (0, I.useState)(null),
    [n, r] = (0, I.useState)(null);
  return (
    (0, I.useEffect)(() => {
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
var fi = `input, textarea, select, [contenteditable="true"], [role="slider"], button, a[href]`;
function pi(e) {
  if (!(e instanceof Element)) return !1;
  let t = e.closest(fi);
  return t !== null && !t.matches(`[data-sticker-option]`);
}
function mi({ selectedId: e, held: t, dispatch: n }) {
  (0, I.useEffect)(() => {
    if (t || !e) return;
    let r = (t) => {
      (t.key !== `Delete` && t.key !== `Backspace`) ||
        t.defaultPrevented ||
        pi(t.target) ||
        (t.preventDefault(), n({ kind: `remove`, id: e }));
    };
    return window.addEventListener(`keydown`, r), () => window.removeEventListener(`keydown`, r);
  }, [e, t, n]);
}
var hi = 6e5,
  gi = [];
function _i(e, t) {
  C(`warn`, `Clips.StickersLoadFailed`, `loading the sticker list failed`, {
    ...(t === void 0 ? {} : D(t)),
    context: { reason: e },
  });
}
async function vi(e, t) {
  try {
    let n = await P({ kind: `listStickers`, originId: e, gameName: t });
    if (n.kind !== `stickers`) throw new z(n.kind);
    return n.result.kind === `failed` && _i(n.result.reason), n.result;
  } catch (e) {
    throw (_i(V(e), e), e);
  }
}
function yi(e) {
  let t = new Map();
  for (let n of e) n.source === `custom` && t.set(n.resourceId, n.src);
  for (let n of e) n.source !== `custom` && t.set(n.resourceId, n.src);
  return t;
}
function bi({ originId: e, gameName: t, enabled: n }) {
  let r = A(),
    i = re({
      queryKey: [...se, e],
      queryFn: () => vi(e, t),
      staleTime: hi,
      enabled: n && e !== ``,
      retry: !1,
      meta: { errorReported: !0 },
    }),
    a = i.data?.kind === `signedOut`;
  (0, I.useEffect)(() => {
    a && F(r);
  }, [a, r]);
  let o = i.data?.kind === `loaded` ? i.data.stickers : gi;
  return {
    stickers: (0, I.useMemo)(
      () => o.filter((e) => e.source !== `otherGame` && e.width > 0 && e.height > 0),
      [o],
    ),
    images: (0, I.useMemo)(() => yi(o), [o]),
    isLoading: i.isLoading,
    failed: i.data?.kind === `failed` || i.isError,
    retry: () => void i.refetch(),
  };
}
var xi = 0.5;
function Si(e, t) {
  let n = Number.isFinite(t) ? t : 0;
  if (e.trimStartMs === null || e.trimEndMs === null) return { start: 0, end: n };
  let r = Math.min(e.trimStartMs / 1e3, n),
    i = Math.min(e.trimEndMs / 1e3, n || 1 / 0);
  return { start: r, end: Math.max(i, r) };
}
function Ci(e, t, n, r = !1) {
  let i = Math.min(xi, (t.end - t.start) / 2);
  if (!(e >= (r ? t.end - i : t.end))) return { kind: `continue` };
  let a = n + 1;
  return a >= 10
    ? { kind: `stop`, seekTo: t.start, loops: a }
    : { kind: `loop`, seekTo: t.start, loops: a };
}
var wi = (e) => e.expiresAt !== null && Date.now() >= e.expiresAt;
function Ti(e, t) {
  if (!e.videoUrl) return null;
  let n = { url: e.videoUrl, expiresAt: t };
  return wi(n) ? null : n;
}
function Ei(e, t, n) {
  let [r, i] = (0, I.useState)(() => Ti(e, t)),
    [a, o] = (0, I.useState)(!1),
    s = (0, I.useRef)(0),
    c = (0, I.useCallback)(async () => {
      let t = s.current,
        r = await n(e).catch(() => null);
      t === s.current &&
        (r?.videoUrl ? i({ url: r.videoUrl, expiresAt: r.mediaExpiresAt }) : o(!0));
    }, [e, n]);
  return (
    (0, I.useEffect)(() => {
      (s.current += 1), o(!1);
      let n = Ti(e, t);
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
function Di(e, t) {
  return e && t > e.start ? t : null;
}
function Oi(e, t, n) {
  let r = (0, I.useRef)(null),
    i = (0, I.useRef)(0),
    [a, o] = (0, I.useState)(null),
    [s, c] = (0, I.useState)(0),
    [l, u] = (0, I.useState)(!1),
    [d, f] = (0, I.useState)(!1),
    { source: p, failed: m, setFailed: h, refresh: g } = Ei(e, t, n),
    _ = j((e) => e.playFailure),
    v = (0, I.useRef)(!1),
    y = (0, I.useRef)(0),
    b = (0, I.useRef)(null),
    x = _ ? void 0 : (p?.url ?? void 0);
  (0, I.useEffect)(() => {
    x || r.current?.load();
  }, [x]),
    (0, I.useEffect)(() => {
      (v.current = !1),
        (y.current = 0),
        (b.current = null),
        (i.current = 0),
        o(null),
        c(0),
        u(!1),
        f(!1);
    }, [e.id]);
  let S = () => {
      let t = r.current;
      if (!t) return;
      v.current = !1;
      let n = Si(e, t.duration);
      o(n), (t.currentTime = b.current ?? n.start), (b.current = null), K(t);
    },
    w = () => {
      let e = r.current?.error?.code ?? null,
        t = e !== 3 && !v.current && y.current < 3;
      C(`warn`, `Clips.PlaybackFailed`, `a clip failed to play`, {
        context: { code: e, retry: t },
      }),
        t
          ? ((v.current = !0),
            (y.current += 1),
            (b.current = Di(a, r.current?.currentTime ?? 0)),
            g())
          : h(!0);
    },
    ee = (e) => {
      p && wi(p) ? ((b.current = Di(a, r.current?.currentTime ?? 0)), g()) : e();
    },
    T = (e) => {
      let t = r.current;
      if (!t || !a) return;
      let n = Ci(t.currentTime, a, i.current, e);
      n.kind === `continue`
        ? c(t.currentTime - a.start)
        : ((i.current = n.loops),
          (t.currentTime = n.seekTo),
          c(0),
          n.kind === `loop` ? K(t) : (t.pause(), f(!0)));
    },
    te = () => {
      let e = r.current;
      e &&
        a &&
        ((i.current = 0),
        f(!1),
        ee(() => {
          (e.currentTime = a.start), K(e);
        }));
    },
    E = () => {
      let e = r.current;
      e && (d ? te() : e.paused ? ee(() => K(e)) : e.pause());
    };
  return {
    videoRef: r,
    src: x,
    failed: m || _,
    range: a,
    length: a ? a.end - a.start : 0,
    position: s,
    playing: l,
    stopped: d,
    toggle: E,
    replay: te,
    seek: (e) => {
      let t = r.current;
      t && a && ((i.current = 0), f(!1), (t.currentTime = a.start + e), c(e));
    },
    videoEvents: {
      onLoadedMetadata: S,
      onTimeUpdate: () => T(!1),
      onEnded: () => T(!0),
      onPlay: () => u(!0),
      onPause: () => u(!1),
      onError: w,
      onClick: E,
    },
  };
}
function ki({ clip: e, mediaExpiresAt: t, resign: n, startMs: r, endMs: i }) {
  let a = (0, I.useRef)(null),
    { source: o, failed: s, refresh: c } = Ei(e, t, n),
    l = (0, I.useRef)(!1),
    u = (0, I.useRef)(!1),
    d = (e) => {
      u.current ||
        ((u.current = !0),
        C(`warn`, `Clips.PlaybackFailed`, `a clip failed to play`, {
          context: { code: e, retry: !1 },
        }));
    };
  (0, I.useEffect)(() => {
    s && d(null);
  }, [s]),
    (0, I.useEffect)(() => {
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
function Ai({ clip: e, mediaExpiresAt: t, resign: n, onClose: r, onSave: i, saving: a }) {
  let { s: o, dispatch: s } = si(e, a),
    c = li({ dirty: o.dirty, onClose: r }),
    l = ci(),
    u = ui(),
    d = ki({ clip: e, mediaExpiresAt: t, resign: n, startMs: o.startMs, endMs: o.endMs }),
    f = ji({ clip: e, s: o, held: c.asking || a, dispatch: s });
  return (0, L.jsxs)(`div`, {
    className: G.editor,
    "data-testid": w.clips.editor,
    "data-dirty": o.dirty,
    "data-saving": a,
    "data-stickers": o.sourceSize !== null,
    children: [
      (0, L.jsxs)(`div`, {
        className: G.main,
        children: [
          (0, L.jsxs)(`div`, {
            className: G.dragArea,
            onPointerDownCapture: l.onPointerDownCapture,
            children: [
              (0, L.jsxs)(`div`, {
                ref: f.stageRef,
                className: G.stage,
                children: [
                  (0, L.jsx)(`video`, {
                    ref: d.videoRef,
                    className: G.video,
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
                    (0, L.jsx)(ni, {
                      state: o,
                      sourceSize: o.sourceSize,
                      frame: f.frame,
                      library: f.library,
                      dispatch: s,
                    }),
                ],
              }),
              (0, L.jsx)(Br, {
                startMs: o.startMs,
                endMs: o.endMs,
                durationMs: o.durationMs,
                onStart: (e) => s({ kind: `trimStart`, ms: e }),
                onEnd: (e) => s({ kind: `trimEnd`, ms: e }),
                startRef: u,
              }),
            ],
          }),
          (0, L.jsx)(Wr, {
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
        (0, L.jsx)(qr, { library: f.library, full: o.stickers.length >= 64, onPick: f.add }),
      c.asking && (0, L.jsx)(fr, { onKeep: c.keep, onDiscard: r }),
    ],
  });
}
function ji({ clip: e, s: t, held: n, dispatch: r }) {
  let i = bi({ originId: e.originId, gameName: e.gameName, enabled: t.sourceSize !== null }),
    a = di();
  mi({ selectedId: t.selectedId, held: n, dispatch: r });
  let o = t.sourceSize && a.size ? hr(t.sourceSize, a.size) : null,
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
var Mi = {
    favorite: `P-ce4MK-`,
    icon: `y4PlXBrp`,
    heartPop: `d7sxjU-C`,
    heartDeflate: `EP7vKwKf`,
    onTile: `Ro2roZls`,
  },
  Ni = `M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z`,
  Pi = `M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z`;
function Fi({ filled: e, ...t }) {
  return (0, L.jsx)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: `0 0 24 24`,
    fill: `currentColor`,
    "aria-hidden": `true`,
    ...t,
    children: (0, L.jsx)(`path`, { d: e ? Pi : Ni }),
  });
}
function Ii({ clip: e, accountId: t, placement: n }) {
  let { t: r } = T(`app`),
    i = Lt(),
    [a, o] = (0, I.useState)(null),
    s = e.favorite ? `clips.unfavoriteAria` : `clips.favoriteAria`;
  return (0, L.jsx)(`button`, {
    type: `button`,
    className: `${Mi.favorite} ${n === `tile` ? Mi.onTile : ``}`,
    "aria-label": r(s, { game: e.gameName }),
    "aria-pressed": e.favorite,
    "data-testid": n === `tile` ? w.clips.tileFavorite : w.clips.favorite,
    "data-favorite": e.favorite,
    "data-anim": a ?? void 0,
    disabled: i.isPending,
    onClick: () => {
      o(e.favorite ? `deflate` : `burst`),
        i.mutate({ accountId: t, originId: e.originId, favorite: !e.favorite });
    },
    onAnimationEnd: () => o(null),
    children: (0, L.jsx)(Fi, { filled: e.favorite, className: Mi.icon }),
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
  reelOverlay: `p1Kkl2pb`,
  reelIcon: `v46kguBq`,
};
function Li({ on: e }) {
  return (0, L.jsx)(`span`, {
    className: `${q.pick} ${e ? q.pickOn : ``}`,
    "data-testid": w.clips.tileCheck,
    "data-checked": e,
    "aria-hidden": !0,
    children: e && (0, L.jsx)(De, { width: 14, height: 14, strokeWidth: 3 }),
  });
}
var Ri = 864e5;
function zi(e, t) {
  if (e.viewed || e.expiresAt === null) return null;
  let n = e.expiresAt,
    r = Math.floor((n - e.createdAt) / Ri) >= 30 ? n - 30 * Ri : e.createdAt,
    i = n - r,
    a = i > 0 ? Math.min(1, Math.max(0, (t - r) / i)) : 1;
  return {
    progress: a,
    level: a >= 0.85 ? `urgent` : a >= 0.5 ? `warning` : `nonUrgent`,
    daysLeft: Math.max(0, Math.floor((n - t) / Ri)),
  };
}
function Bi(e) {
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
var Vi = 18,
  Hi = 4;
function Ui({ expiry: e }) {
  let { t } = T(`app`),
    n = 2 * Math.PI * 7;
  return (0, L.jsxs)(`svg`, {
    className: q.ring,
    width: Vi,
    height: Vi,
    viewBox: `0 0 ${Vi} ${Vi}`,
    role: `img`,
    "aria-label": t(`clips.expiresIn`, { count: e.daysLeft }),
    "data-testid": w.clips.expiryRing,
    "data-level": e.level,
    children: [
      (0, L.jsx)(`circle`, { className: q.ringTrack, cx: `50%`, cy: `50%`, r: 7, strokeWidth: Hi }),
      (0, L.jsx)(`circle`, {
        className: q.ringArc,
        "data-level": e.level,
        cx: `50%`,
        cy: `50%`,
        r: 7,
        strokeWidth: Hi,
        strokeDasharray: n,
        strokeDashoffset: n * e.progress,
      }),
    ],
  });
}
var Wi = {
  elimination: [Zn, `clips.eventElimination`],
  goal: [Qn, `clips.eventGoal`],
  victoryRoyale: [$n, `clips.eventVictoryRoyale`],
};
function Gi({ event: e }) {
  let { t } = T(`app`),
    [n, r] = Wi[e];
  return (0, L.jsx)(n, {
    className: q.mark,
    role: `img`,
    "aria-hidden": !1,
    "aria-label": t(r),
    "data-testid": w.clips.eventMark,
    "data-event": e,
  });
}
function Ki({ clip: e }) {
  let { t } = T(`app`);
  if (e.state !== `ready` || e.viewed) return null;
  let n = zi(Tn(e), Date.now());
  return (0, L.jsxs)(`span`, {
    className: q.unseenSpot,
    children: [
      (0, L.jsx)(`span`, {
        className: q.newTag,
        "data-testid": w.clips.unseen,
        children: t(`clips.newTag`),
      }),
      n &&
        n.level !== `nonUrgent` &&
        (0, L.jsx)(`span`, { className: q.ringDisc, children: (0, L.jsx)(Ui, { expiry: n }) }),
    ],
  });
}
function qi({ clip: e }) {
  let { t } = T(`app`),
    n = e.trimStartMs !== null,
    r = Bi(e.eventType);
  return e.state !== `ready` || (!n && !r)
    ? null
    : (0, L.jsxs)(`span`, {
        className: q.marks,
        children: [
          n &&
            (0, L.jsx)(Xn, {
              className: q.mark,
              role: `img`,
              "aria-hidden": !1,
              "aria-label": t(`clips.edited`),
              "data-testid": w.clips.editedMark,
            }),
          r && (0, L.jsx)(Gi, { event: r }),
        ],
      });
}
function Ji({ clip: e, className: t = q.image }) {
  let [n, r] = (0, I.useState)(null),
    i = e.localThumbnailUrl,
    a = i !== null && i !== n ? i : e.thumbnailUrl;
  return a
    ? (0, L.jsx)(`img`, {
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
var Yi = (e) => String(e).padStart(2, `0`);
function Xi(e) {
  let t = new Date(e);
  return `${t.getFullYear()}-${Yi(t.getMonth() + 1)}-${Yi(t.getDate())}`;
}
function Zi(e) {
  let t = new Map();
  for (let n of e) {
    let e = Xi(n.createdAt),
      r = t.get(e);
    r ? r.clips.push(n) : t.set(e, { key: e, at: n.createdAt, clips: [n] });
  }
  return [...t.values()];
}
async function Qi(e) {
  let t = await P({ kind: `reelFile`, reelId: e });
  if (t.kind !== `reelFile`) throw new z(t.kind);
  return t.url;
}
async function $i(e, t) {
  let n = await P({ kind: `renderReel`, reelId: e, jobId: t });
  if (n.kind !== `reel`) throw new z(n.kind);
  return n.result;
}
var ea = (e) => (e.kind === `gallery` ? `gallery ${e.reason}` : e.kind);
async function ta(e) {
  let { put: t, drop: n } = h.getState(),
    r = (n) => t(e.jobId, { kind: `compose`, percent: n, cancel: e.cancel });
  r(0);
  let i;
  try {
    return (
      (i = await b(e.jobId, ({ fraction: e }) => r(f(e)))),
      e.wanted() ? await $i(e.reelId, e.jobId) : null
    );
  } finally {
    i?.(), n(e.jobId);
  }
}
function na(e, { failure: t, onAccessLost: n }) {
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
        B(t, ea(e.reason));
        return;
      case `unsupported`:
        B(t, `unsupported`);
        return;
    }
}
var ra = (e) => ({
  category: `Clips.ReelRenderFailed`,
  message: `composing a highlight reel failed`,
  toast: e(`clips.reelFailed`),
});
function ia(e) {
  let [t, n] = (0, I.useState)(`checking`),
    [r, i] = (0, I.useState)(null);
  return (
    (0, I.useEffect)(() => {
      let t = !0;
      return (
        Qi(e)
          .then((e) => {
            t && (i(e), n(e ? `ready` : `notComposed`));
          })
          .catch((e) => {
            C(`warn`, `Clips.ReelFileFailed`, `reel cache not read`, D(e)), t && n(`notComposed`);
          }),
        () => {
          t = !1;
        }
      );
    }, [e]),
    { status: t, setStatus: n, src: r, setSrc: i }
  );
}
function aa(e) {
  let t = A(),
    { t: n } = T(`app`),
    r = ia(e),
    { setStatus: i, setSrc: a } = r,
    o = (0, I.useRef)(null),
    s = (0, I.useRef)(!1),
    c = (0, I.useRef)(!1),
    l = (0, I.useCallback)((e) => {
      o.current === e && (c.current = !0),
        P({ kind: `cancelVideoJob`, jobId: e }).catch((e) =>
          C(`warn`, `Clips.ReelCancelFailed`, `reel compose cancel not delivered`, D(e)),
        );
    }, []);
  (0, I.useEffect)(
    () => (
      (s.current = !0),
      () => {
        (s.current = !1), o.current && l(o.current);
      }
    ),
    [l],
  );
  let u = (0, I.useCallback)(
      (e) => {
        s.current &&
          (e?.kind === `rendered` && a(e.url), i(e?.kind === `rendered` ? `ready` : `notComposed`)),
          na(e, { failure: ra(n), onAccessLost: () => F(t) });
      },
      [t, n, i, a],
    ),
    d = (0, I.useCallback)(async () => {
      if (o.current) return;
      let t = crypto.randomUUID();
      (o.current = t), (c.current = !1), i(`composing`);
      let r = () => s.current && !c.current;
      try {
        u(await ta({ reelId: e, jobId: t, cancel: () => l(t), wanted: r }));
      } catch (e) {
        s.current && i(`notComposed`), B(ra(n), V(e), e);
      } finally {
        o.current = null;
      }
    }, [e, n, l, i, u]);
  return { status: r.status, src: r.src, start: d };
}
var oa = 4,
  sa = (e, t) => e.length === t.length && e.every((e, n) => e === t[n]);
function ca(e, t) {
  for (let n of Object.keys(t))
    if (n === `thumbnails`) {
      if (!sa(e.thumbnails, t.thumbnails)) return !1;
    } else if (!Object.is(e[n], t[n])) return !1;
  return Object.keys(e).length === Object.keys(t).length;
}
var la = (0, I.memo)(function ({
  clip: e,
  accountId: t,
  thumbnails: n,
  autoStart: i,
  onAutoStarted: a,
  onOpenReel: o,
  selecting: s,
  picked: c,
  onToggle: l,
}) {
  let { t: u } = T(`app`),
    d = En(e),
    f = aa(e.id),
    { status: p, start: m } = f,
    h = (0, I.useRef)(!1);
  (0, I.useEffect)(() => {
    i && p === `notComposed` && !h.current && ((h.current = !0), a(e.id), m());
  }, [i, p, e.id, a, m]);
  let g = (0, L.jsx)(pa, { thumbnails: n });
  return (0, L.jsxs)(`li`, {
    className: `${q.tile} ${c ? q.picked : ``}`,
    "data-testid": w.clips.reelTile,
    "data-clip-id": e.id,
    "data-status": p,
    "data-selected": c || void 0,
    children: [
      s
        ? (0, L.jsx)(ma, { clip: e, picked: c, onToggle: l, children: g })
        : (0, L.jsx)(ua, { clip: e, accountId: t, reel: f, onOpen: o, children: g }),
      (0, L.jsx)(r, {
        as: `p`,
        className: q.caption,
        children: (0, L.jsx)(`span`, {
          className: q.captionText,
          "data-testid": w.clips.tileCaption,
          children: d
            ? u(`clips.staff.mockTile.caption`, { what: u(`clips.staff.mockTile.${d}`) })
            : u(`clips.reel`),
        }),
      }),
    ],
  });
}, ca);
function ua({ clip: e, accountId: t, reel: n, onOpen: r, children: i }) {
  let { t: a } = T(`app`),
    o = n.status === `ready` ? n.src : null;
  return (0, L.jsxs)(`div`, {
    className: q.media,
    children: [
      (0, L.jsx)(`button`, {
        type: `button`,
        className: q.open,
        disabled: o === null,
        "aria-label": a(`clips.reel`),
        "data-testid": w.clips.reelOpen,
        onClick: () => o && r(e, o),
        children: (0, L.jsxs)(`span`, {
          className: q.thumb,
          children: [
            o && e.localThumbnailUrl ? (0, L.jsx)(Ji, { clip: e }) : i,
            o && (0, L.jsx)(da, {}),
          ],
        }),
      }),
      o === null &&
        n.status !== `checking` &&
        (0, L.jsx)(fa, { composing: n.status === `composing`, onStart: n.start }),
      o && (0, L.jsx)(Ii, { clip: e, accountId: t, placement: `tile` }),
    ],
  });
}
function da() {
  let { t: e } = T(`app`);
  return (0, L.jsx)(`span`, {
    className: q.marks,
    children: (0, L.jsx)(Yn, {
      className: q.reelIcon,
      role: `img`,
      "aria-hidden": !1,
      "aria-label": e(`clips.reel`),
      "data-testid": w.clips.reelMark,
    }),
  });
}
function fa({ composing: e, onStart: t }) {
  let { t: n } = T(`app`);
  return (0, L.jsx)(`div`, {
    className: q.reelOverlay,
    children: (0, L.jsx)(i, {
      size: `sm`,
      loading: e,
      disabled: e,
      "data-testid": w.clips.reelCreate,
      onClick: () => void t(),
      children: n(`clips.reelCreate`),
    }),
  });
}
var pa = (0, I.memo)(
  function ({ thumbnails: e }) {
    return (0, L.jsx)(`span`, {
      className: q.reelThumbs,
      "data-testid": w.clips.reelThumbnails,
      children: e
        .slice(0, oa)
        .map((e, t) =>
          (0, L.jsx)(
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
  (e, t) => sa(e.thumbnails, t.thumbnails),
);
function ma({ clip: e, picked: t, onToggle: n, children: r }) {
  let { t: i } = T(`app`);
  return (0, L.jsx)(`button`, {
    type: `button`,
    className: q.open,
    "aria-pressed": t,
    "aria-label": i(`clips.reel`),
    "data-testid": w.clips.reelPick,
    onClick: () => n(e),
    children: (0, L.jsxs)(`span`, { className: q.thumb, children: [r, (0, L.jsx)(Li, { on: t })] }),
  });
}
function J(e) {
  let t = Math.max(0, Math.round(e / 1e3));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, `0`)}`;
}
var ha = new Map(),
  ga = [],
  _a = (e) => {},
  va = { autoCompose: new Set(), onAutoComposed: () => {}, onOpen: () => {} };
function ya({
  clips: e,
  accountId: t,
  onOpen: n,
  reelThumbnails: i = ha,
  selection: a = null,
  reels: o = va,
}) {
  let { i18n: s } = T(`app`),
    c = (0, I.useMemo)(() => Zi(e), [e]);
  return (0, L.jsx)(`div`, {
    className: q.days,
    "data-testid": w.clips.grid,
    children: c.map((e) =>
      (0, L.jsxs)(
        `section`,
        {
          className: q.day,
          "data-testid": w.clips.day,
          "data-day": e.key,
          children: [
            (0, L.jsxs)(`div`, {
              className: q.dayTitle,
              children: [
                (0, L.jsx)(r, {
                  as: `h2`,
                  className: q.dayHeader,
                  "data-testid": w.clips.dayHeader,
                  children: m(e.at, s.language),
                }),
                (0, L.jsx)(ba, { clips: e.clips }),
              ],
            }),
            (0, L.jsx)(`ul`, {
              className: q.grid,
              children: e.clips.map((e) => {
                let r = {
                  selecting: a !== null,
                  picked: a?.picked.has(tn(e)) ?? !1,
                  onToggle: a?.toggle ?? _a,
                };
                return e.kind === `composite`
                  ? (0, L.jsx)(
                      la,
                      {
                        clip: e,
                        accountId: t,
                        thumbnails: i.get(e.id) ?? ga,
                        autoStart: o.autoCompose.has(e.id),
                        onAutoStarted: o.onAutoComposed,
                        onOpenReel: o.onOpen,
                        ...r,
                      },
                      e.originId,
                    )
                  : (0, L.jsx)(Ca, { clip: e, accountId: t, onOpen: n, ...r }, e.originId);
              }),
            }),
          ],
        },
        e.key,
      ),
    ),
  });
}
function ba({ clips: e }) {
  let { t } = T(`app`),
    n = e.filter(tt).length;
  return n === 0
    ? null
    : (0, L.jsx)(`span`, {
        className: q.unseenDot,
        role: `img`,
        "aria-label": n > 9 ? t(`clips.newCountMany`) : t(`clips.newCount`, { count: n }),
        "data-testid": w.clips.dayUnseen,
      });
}
var xa = {
  initialized: `clips.uploadStatus.processing`,
  queued: `clips.uploadStatus.queued`,
  processing: `clips.uploadStatus.processing`,
  pendingModeration: `clips.uploadStatus.pendingModeration`,
  blocked: `clips.uploadStatus.blocked`,
  completed: `clips.uploadStatus.processing`,
  error: `clips.uploadStatus.unknown`,
  unknown: `clips.uploadStatus.unknown`,
};
function Sa({ clip: e }) {
  let { t } = T(`app`),
    n = t(xa[e.uploadStatus]);
  return (0, L.jsxs)(`span`, {
    className: q.processing,
    role: `progressbar`,
    "aria-label": n,
    children: [
      (0, L.jsx)(`span`, {
        className: q.uploadStatus,
        "data-testid": w.clips.uploadStatus,
        "data-status": e.uploadStatus,
        "aria-hidden": !0,
        children: n,
      }),
      (0, L.jsx)(`span`, { className: q.processingBar }),
    ],
  });
}
var Ca = (0, I.memo)(function ({
    clip: e,
    accountId: t,
    onOpen: n,
    selecting: i,
    picked: a,
    onToggle: o,
  }) {
    let { t: s } = T(`app`),
      c = En(e),
      l = e.state === `ready`;
    return (0, L.jsxs)(`li`, {
      className: `${q.tile} ${a ? q.picked : ``}`,
      "data-testid": w.clips.tile,
      "data-clip-id": e.id,
      "data-state": e.state,
      "data-selected": a || void 0,
      children: [
        (0, L.jsxs)(`div`, {
          className: q.media,
          children: [
            (0, L.jsx)(`button`, {
              type: `button`,
              className: q.open,
              disabled: !i && !l,
              "aria-pressed": i ? a : void 0,
              "data-testid": w.clips.tileOpen,
              onClick: () => (i ? o(e) : n(e)),
              children: (0, L.jsxs)(`span`, {
                className: q.thumb,
                children: [
                  (0, L.jsx)(Ji, { clip: e }),
                  i ? (0, L.jsx)(Li, { on: a }) : (0, L.jsx)(Ki, { clip: e }),
                  (0, L.jsx)(qi, { clip: e }),
                  !l && (0, L.jsx)(Sa, { clip: e }),
                  e.durationMs !== null &&
                    (0, L.jsx)(`span`, { className: q.duration, children: J(e.durationMs) }),
                ],
              }),
            }),
            l && !i && (0, L.jsx)(Ii, { clip: e, accountId: t, placement: `tile` }),
          ],
        }),
        (0, L.jsxs)(r, {
          as: `p`,
          className: q.caption,
          "data-seen": l ? (e.viewed ? `seen` : `unseen`) : void 0,
          children: [
            l && !e.viewed && (0, L.jsx)(`span`, { className: q.captionDot, "aria-hidden": !0 }),
            (0, L.jsx)(`span`, {
              className: q.captionText,
              "data-testid": w.clips.tileCaption,
              children: c
                ? s(`clips.staff.mockTile.caption`, { what: s(`clips.staff.mockTile.${c}`) })
                : e.gameName,
            }),
          ],
        }),
      ],
    });
  }),
  wa = `https://www.epicgames.com/help/contact-us`;
function Ta(e) {
  return e === `` || e === `.` || e === `..`
    ? null
    : `https://www.fortnite.com/creative/island-codes/${encodeURIComponent(e)}`;
}
async function Ea(e) {
  try {
    Le(await Ie.openUrl(e));
  } catch (e) {
    C(`warn`, `Clips.LinkOpenFailed`, `a Clips link did not open`, D(e));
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
function Da({ mock: e = !1 }) {
  let { t } = T(`app`);
  return (0, L.jsxs)(`div`, {
    className: Y.banned,
    "data-testid": w.clips.accountBanned,
    "data-mock": e ? `true` : void 0,
    children: [
      (0, L.jsx)(c, { title: t(`clips.accountBanned`), description: t(`clips.accountBannedBody`) }),
      (0, L.jsx)(i, {
        size: `sm`,
        variant: `secondary`,
        "data-testid": w.clips.accountBannedSupport,
        onClick: () => void Ea(wa),
        children: t(`clips.accountBannedSupport`),
      }),
    ],
  });
}
function Oa() {
  let e = ne((e) => e.accountId),
    t = Re((t) => e !== null && t.pending === e),
    [n, r] = (0, I.useState)(t ? e : null);
  return (
    t && n !== e && r(e),
    (0, I.useEffect)(() => {
      n !== null && Re.getState().markShown(n);
    }, [n]),
    n !== null && n === e
  );
}
var ka = `clip`,
  Aa = 103,
  ja = 150,
  Ma = /[\p{Cc}<>:"/\\|?*]+/gu,
  Na = /\p{Cf}/gu,
  Pa = /^(con|prn|aux|nul|conin\$|conout\$|com[0-9¹²³]|lpt[0-9¹²³])$/i,
  Fa = new TextEncoder();
function Ia(e, { units: t, bytes: n }) {
  let r = ``,
    i = 0;
  for (let a of e) {
    let e = Fa.encode(a).length;
    if (r.length + a.length > t || i + e > n) break;
    (r += a), (i += e);
  }
  return r;
}
function La(e) {
  let t = e.replace(Na, ``).replace(/\s+/g, ` `).replace(Ma, `_`).replace(/_+/g, `_`),
    n = (e) => e.replace(/^[\s._]+|[\s._]+$/g, ``),
    r = n(t);
  if (r === ``) return ka;
  let i = Pa.test((r.split(`.`)[0] ?? ``).trimEnd()),
    a = +!!i,
    o = n(Ia(r, { units: Aa - a, bytes: ja - a }));
  return i ? `_${o}` : o;
}
var Ra = (e) => String(e).padStart(2, `0`);
function za(e, t = new Date()) {
  let n = `${t.getFullYear()}-${Ra(t.getMonth() + 1)}-${Ra(t.getDate())}`,
    r = `${Ra(t.getHours())}-${Ra(t.getMinutes())}`;
  return `${La(e.gameName)}_${n}_${r}.mp4`;
}
var X = { kind: `idle` },
  Ba = { kind: `running` };
async function Va({ clipId: e, path: t, jobId: n }) {
  let r = await P({ kind: `exportClip`, id: e, destPath: t, jobId: n });
  if (r.kind !== `export`) throw new z(r.kind);
  return r.result;
}
var Ha = (e) => (e.kind === `gallery` ? `gallery ${e.reason}` : e.kind),
  Ua = (e) => (/\.mp4$/i.test(e) ? e : `${e}.mp4`);
async function Wa(e, t) {
  try {
    let t = await ze({ defaultPath: za(e), filters: [{ name: `MP4`, extensions: [`mp4`] }] });
    return t && Ua(t);
  } catch (e) {
    return B(t, `dialog`, e), null;
  }
}
function Ga(e, { path: t, onAccessLost: n, failure: r }) {
  switch (e.kind) {
    case `exported`:
      return { kind: `done`, path: t };
    case `signedOut`:
      return n(), X;
    case `unsupported`:
      return B(r, `unsupported`), X;
    case `failed`:
      return B(r, Ha(e.reason)), X;
    case `cancelled`:
      return X;
    default:
      return e;
  }
}
function Ka(e) {
  P({ kind: `revealExport`, path: e }).catch((e) =>
    C(`warn`, `Clips.ExportRevealFailed`, `exported clip not shown`, D(e)),
  );
}
function qa() {
  let e = A(),
    { t } = T(`app`),
    [n, r] = (0, I.useState)(X),
    i = (0, I.useRef)(null),
    a = (0, I.useRef)(!1),
    o = (0, I.useRef)(!1),
    s = (0, I.useRef)(!1),
    c = {
      category: `Clips.ExportFailed`,
      message: `exporting a clip failed`,
      toast: t(`clips.exportFailed`),
    },
    l = (0, I.useCallback)((e) => {
      i.current === e && (s.current = !0),
        P({ kind: `cancelVideoJob`, jobId: e }).catch((e) =>
          C(`warn`, `Clips.ExportCancelFailed`, `export cancel not delivered`, D(e)),
        );
    }, []),
    u = (0, I.useCallback)(() => {
      i.current && l(i.current);
    }, [l]);
  (0, I.useEffect)(
    () => (
      (o.current = !0),
      () => {
        (o.current = !1), u();
      }
    ),
    [u],
  );
  let d = async (e) => {
    (i.current = e.jobId), (s.current = !1), r(Ba);
    let { put: t, drop: n } = h.getState(),
      a = () => l(e.jobId),
      u = (n) => t(e.jobId, { kind: `export`, percent: n, cancel: a });
    u(0);
    let d;
    try {
      return (
        (d = await b(e.jobId, ({ fraction: e }) => u(f(e)))),
        !o.current || s.current ? null : await Va(e)
      );
    } catch (e) {
      return B(c, V(e), e), null;
    } finally {
      d?.(), (i.current = null), n(e.jobId);
    }
  };
  return {
    start: async (t) => {
      if (!a.current) {
        a.current = !0;
        try {
          let n = await Wa(t, c);
          if (!n || !o.current) return;
          let i = await d({ clipId: t.id, path: n, jobId: crypto.randomUUID() }),
            a = i ? Ga(i, { path: n, onAccessLost: () => F(e), failure: c }) : X;
          o.current && r(a);
        } finally {
          a.current = !1;
        }
      }
    },
    cancel: u,
    reveal: Ka,
    state: n,
  };
}
function Ja({ onCancel: e, focusRef: t }) {
  let { t: n } = T(`app`);
  return (0, L.jsx)(i, {
    size: `sm`,
    variant: `secondary`,
    ref: t,
    "data-testid": w.clips.exportCancel,
    onClick: e,
    children: n(`clips.exportCancel`),
  });
}
function Ya({ onReveal: e, focusRef: t }) {
  let { t: n } = T(`app`);
  return (0, L.jsxs)(L.Fragment, {
    children: [
      (0, L.jsx)(r, {
        as: `span`,
        role: `status`,
        "data-testid": w.clips.exportDone,
        children: n(`clips.exported`),
      }),
      (0, L.jsx)(i, {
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
function Xa({ clip: e, disabled: t }) {
  let { t: n } = T(`app`),
    { start: r, cancel: a, reveal: o, state: s } = qa(),
    c = (0, I.useRef)(null),
    l = (0, I.useRef)(s.kind);
  return (
    (0, I.useEffect)(() => {
      l.current !== s.kind &&
        ((l.current = s.kind),
        (document.activeElement === null || document.activeElement === document.body) &&
          c.current?.focus());
    }, [s.kind]),
    s.kind === `running`
      ? (0, L.jsx)(Ja, { onCancel: a, focusRef: c })
      : s.kind === `done`
        ? (0, L.jsx)(Ya, { onReveal: () => o(s.path), focusRef: c })
        : (0, L.jsx)(i, {
            size: `sm`,
            variant: `secondary`,
            leftIcon: (0, L.jsx)(Oe, { width: 18, height: 18 }),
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
function Za({
  muted: e,
  onMute: n,
  playing: i,
  onToggle: a,
  position: o,
  length: s,
  ready: c,
  onSeek: l,
}) {
  let { t: u } = T(`app`),
    d = e ? Ne : Fe,
    f = i ? Se : be;
  return (0, L.jsxs)(`div`, {
    className: Z.controls,
    children: [
      (0, L.jsx)(t, {
        "aria-label": u(e ? `clips.unmute` : `clips.mute`),
        "aria-pressed": e,
        "data-testid": w.clips.mute,
        icon: (0, L.jsx)(d, { width: 20, height: 20 }),
        onClick: n,
      }),
      (0, L.jsx)(t, {
        "aria-label": u(i ? `clips.pause` : `clips.play`),
        "data-testid": w.clips.playPause,
        icon: (0, L.jsx)(f, { width: 20, height: 20 }),
        onClick: a,
      }),
      (0, L.jsx)(`input`, {
        className: Z.scrubber,
        type: `range`,
        min: 0,
        max: s,
        step: 0.05,
        value: Math.min(o, s),
        "aria-label": u(`clips.seek`),
        "data-testid": w.clips.scrubber,
        onChange: (e) => l(Number(e.currentTarget.value)),
        disabled: !c,
      }),
      (0, L.jsx)(r, { as: `span`, className: Z.time, children: `${J(o * 1e3)} / ${J(s * 1e3)}` }),
    ],
  });
}
var Qa = { overlay: `k2eIFK8w`, layer: `rG82YPvI`, sticker: `JoSUIPJr` };
function $a({ annotations: e, stickerImages: t, sourceSize: n, frame: r }) {
  let i = { x: 0, y: 0, w: r.w, h: r.h };
  return (0, L.jsx)(`div`, {
    className: Qa.layer,
    style: { left: r.x, top: r.y, width: r.w, height: r.h },
    "data-testid": w.clips.stickerLayer,
    children: e.map((e) => {
      let r = t.get(e.resourceId);
      if (!r) return null;
      let a = _r(e, n, i);
      return (0, L.jsx)(
        `img`,
        {
          className: Qa.sticker,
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
function eo({ clip: e, fill: t, stickerImages: n }) {
  let r = di(),
    i = mr(e);
  if (!i || e.annotations.length === 0) return null;
  let a = r.size && (t ? gr : hr)(i, r.size);
  return (0, L.jsx)(`div`, {
    ref: r.ref,
    className: Qa.overlay,
    children:
      a &&
      (0, L.jsx)($a, { annotations: e.annotations, stickerImages: n, sourceSize: i, frame: a }),
  });
}
var to = new WeakMap();
function no() {
  let e = A(),
    [t, n] = (0, I.useState)(() => to.get(e) ?? !1);
  return [
    t,
    (0, I.useCallback)(
      (t) => {
        to.set(e, t), n(t);
      },
      [e],
    ),
  ];
}
var ro = 24,
  io = new Map();
function ao(e) {
  return (
    e instanceof HTMLElement &&
    (e.isContentEditable || [`INPUT`, `SELECT`, `TEXTAREA`].includes(e.tagName))
  );
}
var oo = (e) => ao(e) && !(e instanceof HTMLInputElement && e.type === `range`);
function so({ muted: e, setMuted: t, steps: n, held: r }) {
  let i = n?.onPrevious,
    a = n?.onNext;
  (0, I.useEffect)(() => {
    if (r) return;
    let n = (n) => {
      if (n.repeat || n.defaultPrevented || n.altKey || n.ctrlKey || n.metaKey || n.shiftKey)
        return;
      if (n.key === `m` || n.key === `M`) {
        if (oo(n.target)) return;
        n.preventDefault(), t(!e);
        return;
      }
      if (ao(n.target)) return;
      let r = n.key === `ArrowLeft` ? i : n.key === `ArrowRight` ? a : void 0;
      r && (n.preventDefault(), r());
    };
    return window.addEventListener(`keydown`, n), () => window.removeEventListener(`keydown`, n);
  }, [i, a, e, t, r]);
}
function co({
  clip: e,
  mediaExpiresAt: t,
  resign: n,
  onClose: a,
  steps: s,
  actions: c,
  onDelete: l,
  held: u = !1,
  stickerImages: d = io,
}) {
  let { t: f } = T(`app`),
    p = Oi(e, t, n),
    { videoRef: m, range: h, stopped: g } = p,
    [_, v] = no(),
    [y, b] = (0, I.useState)(!1);
  (0, I.useEffect)(() => {
    m.current && (m.current.muted = _);
  }, [_, e.id]),
    so({ muted: _, setMuted: v, steps: s, held: u });
  let x = y ? `fill` : `fit`;
  return (0, L.jsxs)(o, {
    isOpen: !0,
    onClose: a,
    title: e.gameName,
    size: `xl`,
    "data-testid": w.clips.viewer,
    headerActions: (0, L.jsxs)(L.Fragment, {
      children: [(0, L.jsx)(lo, { fill: y, onToggle: () => b(!y) }), c],
    }),
    children: [
      (0, L.jsx)(`div`, {
        className: Z.frame,
        children: (0, L.jsxs)(`div`, {
          className: Z.stage,
          "data-mode": x,
          children: [
            !y &&
              e.thumbnailUrl &&
              (0, L.jsx)(`img`, {
                className: Z.backdrop,
                src: e.thumbnailUrl,
                alt: ``,
                "aria-hidden": `true`,
                draggable: !1,
                "data-testid": w.clips.backdrop,
              }),
            (0, L.jsx)(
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
            (0, L.jsx)(eo, { clip: e, fill: y, stickerImages: d }),
            g &&
              (0, L.jsx)(`div`, {
                className: Z.overlay,
                children: (0, L.jsx)(i, {
                  "data-testid": w.clips.replay,
                  onClick: p.replay,
                  children: f(`clips.replay`),
                }),
              }),
          ],
        }),
      }),
      p.failed
        ? (0, L.jsx)(r, {
            as: `p`,
            color: `critical`,
            className: Z.playError,
            "data-testid": w.clips.playError,
            children: f(`clips.playFailed`),
          })
        : (0, L.jsx)(Za, {
            muted: _,
            onMute: () => v(!_),
            playing: p.playing,
            onToggle: p.toggle,
            position: p.position,
            length: p.length,
            ready: h !== null,
            onSeek: p.seek,
          }),
      e.islandCode && (0, L.jsx)(uo, { code: e.islandCode }),
      (0, L.jsx)(fo, { onDelete: l, steps: s }),
    ],
  });
}
function lo({ fill: e, onToggle: n }) {
  let { t: r } = T(`app`),
    i = e ? er : tr;
  return (0, L.jsx)(t, {
    "aria-label": r(`clips.displayMode`),
    "data-testid": w.clips.displayMode,
    "data-mode": e ? `fill` : `fit`,
    icon: (0, L.jsx)(i, { width: ro, height: ro }),
    onClick: n,
  });
}
function uo({ code: e }) {
  let { t } = T(`app`),
    n = Ta(e);
  return n
    ? (0, L.jsxs)(r, {
        as: `p`,
        className: Z.island,
        children: [
          t(`clips.island.label`),
          ` `,
          (0, L.jsx)(`button`, {
            type: `button`,
            className: Z.islandLink,
            "data-testid": w.clips.islandLink,
            onClick: () => void Ea(n),
            children: e,
          }),
        ],
      })
    : null;
}
function fo({ onDelete: e, steps: n }) {
  let { t: r } = T(`app`);
  return (0, L.jsxs)(`div`, {
    className: Z.actions,
    children: [
      e &&
        (0, L.jsx)(t, {
          className: Z.delete,
          "aria-label": r(`clips.delete`),
          title: r(`clips.delete`),
          "data-testid": w.clips.delete,
          icon: (0, L.jsx)(ke, { width: 20, height: 20 }),
          onClick: e,
        }),
      (0, L.jsx)(`span`, { className: Z.spacer }),
      n && (0, L.jsx)(po, { steps: n }),
    ],
  });
}
function po({ steps: { onPrevious: e, onNext: t, nextLoading: n } }) {
  let { t: r } = T(`app`);
  return (0, L.jsxs)(L.Fragment, {
    children: [
      (0, L.jsx)(i, {
        size: `sm`,
        variant: `secondary`,
        leftIcon: (0, L.jsx)(Ee, {}),
        "data-testid": w.clips.previous,
        disabled: !e,
        onClick: e,
        children: r(`clips.previous`),
      }),
      (0, L.jsx)(i, {
        size: `sm`,
        variant: `secondary`,
        rightIcon: (0, L.jsx)(we, {}),
        "data-testid": w.clips.next,
        disabled: !t,
        loading: n,
        onClick: t,
        children: r(`clips.next`),
      }),
    ],
  });
}
function mo({ accountId: e, clip: t, familyOf: n, onAsk: r, onDeleted: i }) {
  let [a, o] = (0, I.useState)(null),
    s = Vt();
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
function ho(e) {
  return e.nav.open ? (0, L.jsx)(go, { ...e, clip: e.nav.open }) : null;
}
function go({ nav: e, clip: t, accountId: n, familyOf: r, videoExpiresAt: i, onEdit: a }) {
  let o = Vn(),
    s = mo({ accountId: n, clip: t, familyOf: r, onAsk: e.cancelAdvance, onDeleted: e.close }),
    c = s.confirming,
    l = bi({
      originId: t.originId,
      gameName: t.gameName,
      enabled: t.annotations.length > 0 && mr(t) !== null,
    });
  return (0, L.jsxs)(L.Fragment, {
    children: [
      (0, L.jsx)(co, {
        clip: t,
        mediaExpiresAt: i.get(t.id) ?? null,
        resign: o,
        onClose: e.close,
        steps: {
          onPrevious: c ? void 0 : e.onPrevious,
          onNext: c ? void 0 : e.onNext,
          nextLoading: e.advancing,
        },
        actions: (0, L.jsxs)(L.Fragment, {
          children: [
            (0, L.jsx)(Ii, { clip: t, accountId: n, placement: `viewer` }, t.id),
            _o(t) &&
              (0, L.jsx)(yo, {
                disabled: c,
                onClick: () => {
                  a(t), e.close();
                },
              }),
            vo(t) && (0, L.jsx)(Xa, { clip: t, disabled: c }, `export-${t.id}`),
          ],
        }),
        onDelete: s.ask,
        held: c,
        stickerImages: l.images,
      }),
      s.confirming &&
        (0, L.jsx)(dr, {
          reelCount: s.reelCount,
          deleting: s.deleting,
          onCancel: s.cancel,
          onConfirm: s.confirm,
        }),
    ],
  });
}
var _o = (e) =>
    e.kind === `simple` &&
    e.state === `ready` &&
    e.stickersIntact &&
    (e.originDurationMs ?? e.durationMs ?? 0) > 0,
  vo = (e) => e.kind === `simple` && e.state === `ready`;
function yo({ disabled: e, onClick: t }) {
  let { t: n } = T(`app`);
  return (0, L.jsx)(i, {
    size: `sm`,
    variant: `secondary`,
    leftIcon: (0, L.jsx)(Te, { width: 18, height: 18 }),
    disabled: e,
    "data-testid": w.clips.editButton,
    onClick: t,
    children: n(`clips.edit`),
  });
}
var bo = () => Promise.resolve(null),
  xo = () => {};
function So(e) {
  return e.reel ? (0, L.jsx)(Co, { ...e, reel: e.reel }, e.reel.id) : null;
}
function Co({ reel: e, accountId: t, familyOf: n, onClose: r }) {
  let i = mo({ accountId: t, clip: e, familyOf: n, onAsk: xo, onDeleted: r });
  return (0, L.jsxs)(L.Fragment, {
    children: [
      (0, L.jsx)(co, {
        clip: e,
        mediaExpiresAt: null,
        resign: bo,
        onClose: r,
        actions: (0, L.jsx)(Ii, { clip: e, accountId: t, placement: `viewer` }),
        onDelete: i.ask,
        held: i.confirming,
      }),
      i.confirming &&
        (0, L.jsx)(dr, {
          reelCount: i.reelCount,
          deleting: i.deleting,
          onCancel: i.cancel,
          onConfirm: i.confirm,
        }),
    ],
  });
}
var wo = {
    xbox: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAPmSURBVHgBvVhdSFNRHD/bMrFFaoIvfuRLoL34ECTRQ4IJ0luEFFn0YQ17KqJPIR2FEFKEqwgfKnqSfPCtB4uQpCgJw3Joi8lWE91kX25ufmzu9Duy1fV6du+5c+sH427n/r/O7/9xz66OaITT6aypqKhoopQ26PX6PVgyrq6uFhsMBn08Hg/j6sO6KxqNvsXvd4WFhSMkB9DNzc2djcViH6lGQOdnOBxu6+/v3yniyCAi5PP5WgsKCnZj51vgIx9XIeNgLpBIJNgmjNXV1SV1dXU/+vr6YiTbsNlstUhJDxw5OKQElpaWusHMQfK/YTabGWNnWGBgw4dPB74XkWwC6SnHDkfxmVhcXGyFU72gqk5NwGQy5a2srJxGGoeT7FYpKlit1u1QmJClwDE5ObmfbBLMOdL4QW5bMSjcfMjrFOyIIh23SYZAlx1ntcWzjdEwxFVyuVyHqQpQyPeIRoCVDqqOyxsUl5eXbQKKFLu19Pb25okEA/FOEZvIAGPvXzOAtlNUEKFQ6AERBBrjqqhd1qFSdt6IKCFl34hGQOeViG10tGdNYXp6ulxEAbUwS9XalAPoFFH+AOWhXm80Gg+JGNbpdLfwcRKNgE4QlyOok7iaLEZOI6P0iVrYYMeiZMhut5eqsYdm6FLzg9L5zCgdUpFzKDkLBoN7kzIJv9/fohQUCndUyRGay8vmhEdJyOv1Hk3nAIV4EkYiMpXOdPKwtY8FruSPUOWIX6YzHolE2hVU0waFtHRlGhDbSRXPKOruOlUHNyisFyF1/rQBobKDvBtI5R2ewYWFhWtUEOuG3Xp2L6QNCBR+ki+iRZ2Dg4OlckOY0ueoRoDNm3I7zc3NBtTfiFwWJEQZQ4/lN9A5N+RG3G53HQKN0QyAlr/IYbpRLgdGv7LnTZt0EYXsGRgYKJHlvYqKT1su2IZkMekQlFUqg1gekbGxsTJElpBE+UKqhVPets0Gw4DSmJ2ZmdkltY0ALkllkMaGtRtIxfvUosfjqZUqQeg5zRLA/rCMedZxoeRth7RY2UGdsfNLFkwLzTJgs13qg/2ZZOuY8t1/F9FRRnSDE7S+Tq2hE7bSLKSKgwB79qX8oLPus5METqxl6ypsfn6+CQzdTf1mnUZzBMyhZ5LsXEFxb+jqNYyPjzdK8uugOQKrG2y4OLnxY0QNSN8BmmMgIyd4vrl/AnGo2kJyDLwlqRQWtlgs+RgFdpojIGW/qdbjMNJWKXpA1wJ01Beci2pIpsDcOE+zU+AB9vRnD1ayWUxNTRUiMFMmgbG3IriYabbfiqQAw/V4Bj1lL6IwZQOcANxIy3dce9izCW9Tdmix/wcmhNz3RLMpZAAAAABJRU5ErkJggg==`,
    playStation: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAAkCAYAAAAdFbNSAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAARWSURBVHgB7ZhdaFxFFMcnySbZJJvtbgIbMWmIiHkISpUIyhprQlH8wjcV9KF98KVCLCIiCMIKomAVWnwQEdSCQetDKKjFUGHTLyg0oaQNoc1u0k2bD5JssrtJyNcme/ub7W67vbk3mZs06X3oH4a5986Zuf9z5syZOSPEFhGLxX5JJpNnZ2dnj2qa1kzxCLtjbm7uLy0HKJBcXl4+FY1GPxofH39c2BF60nqgwzVkvh8dHW0UdsFGpHOxuro6SLWfbnliC8gXO4j8/PzHqH6D+CDKvic2iW0lLa1LdZQS0TXVlZWVtdEcEA8C67nHysrKMSlDhPHwGjOSmZ+f/1RYxLZauqCg4LqsvV5vHOU6jWRKSkq+DYVCDcICdsynXS5Xwqyturr6oLCAHV2IZnA6ne9bkbcF6by8PG9vb+8jqvK2IC2B3ytv/7YhXVxcvFtV1jakidspVVnbkOaUOK0qaxvS/f39YVVZW5BmY+xsamqaVZW3BelwOPydFXk7kP6yvr7+XysdHMIiMunUfg5DbxYWFr6s2o8N5MDIyEi7z+drdjgcXj4lFhcX2zl7nBHbAUl0amrqXYj+n3OCS8q2DZKAgNmYra2txbTXZcvQ0NCjQjE5MLV0Y2NjYVdX1wscKz/g9Y2KiopNJ6zT09O7sO5TZC77SktLny0qKnqSZ7ltO7MytbW1gtRsiccQszKeSCROciY5TfzunpiYEOXl5fJEaPyDmZmZF9H8SCqViq1jQWVL9/T0+MzO0iogSb46OTn58cLCgpyRe8mOjY0dROCi4lhBtD+gQlq7Pf2mIAmQeeMRNpdDzMiH1D9gkEkD0euUp9NkIboHqw5qGwC5c0zfF5ruXmMzpHGNGP2+YZ08r5/pYDDoWlpa+ttoML7/J2UcRIAT1HVGrsLgE2QfP+LXp/Dp87ltkjy+FxfqiEPyeGVl5Z+M2alvxCB7iSbvkCzIs7Xh+qHfzezPzXK33/WdAoGAMx6PvyKti9ZpwgqW9jDtr9N3zZ7Ahc5zjPMVxpnS1kcKt/kJpd3pjpFIxI8P3dRLoXmU6tfMjwMo0Zar4GZDXkdHx24s+gnjXdA2IMo/5lDqJM8vrTE7H+uGh4c/x7cvaYqwQpragzVbqYOy3zryKVlAkPoQs+o1cpN0nMY3I1Rfy9LX1/cEu5afGPkMMXIPC7CCuOrOUXCVbzd4vCwUIA0C4Sv4o0u+UxuKoUwYsm3d3d3H/X7/1WwDxpRZjbyGEDU1NXdJ56KhoSFEJcsxcZ+QJawnSoljgJ8h+w8bx9k1AsRltv63eZSz2iV1kN/vx4Hpolh7g2QKrD4P0T+w7L6WlhYfadZnRoQzaMYLdrGHyFSsJfvR8oFJD0LUYarD7FhysbwKqdekW+nEtIw/txFi29nSlUIlrlHq8XiKkF9xu913uG7p9tIMAwMD9VVVVW9BPsrrifSPrMX0NLh5cnNpuRfDJFln1zJr7yF2DLcAKP1Os+UbIRcAAAAASUVORK5CYII=`,
    nintendo: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAQCAYAAAAS7Y8mAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAFaSURBVHgBlZQxT8MwEIUvKBA1KCETWbMyMyIhOrOws7DQFUZWZhhgQGzALyiqYG/FgPgFICY6sAQJkm6JhAjPwpHcy5G6T/pk+2y/Xlz7iJiqqkrAAGTVtPp6/s6ITcC12sN9XG6KZgi+wBH41FP7YImaCsEe2MLeruM4Y5KEyRvwBjosfgXuhYxNDcw9C8x7B5yCDhaegUsQYfxDs7VpDlw2uZKm6Xscxz30D3TsFXzTbEXUknGtF6OfkV3GU3KlIP4EdSs2lCH6T0VRrHueR/Pov4yV+aMyVf2yLKWMz0EXXJBtxlxhGPIzzvGjh7o/wtftkuUZc/GMl+tHoduIb7DKmJq3YhEMYTpCuy1taBj7vi99hXTGCf29OlHcJA+CYFVYZ3OPJ23GD6DHn7Slbs0BPwr12lQReob5CdoPHV+jdo3BcesKXTZVMcpZkamLUN+IZbrEJtznF8Ma5NyNyqB8AAAAAElFTkSuQmCC`,
  },
  To = {
    xbox: `clips.banner.xbox`,
    playStation: `clips.banner.playStation`,
    nintendo: `clips.banner.nintendo`,
  };
function Eo({ platforms: e, epicDisplayName: t }) {
  let { t: n } = T(`app`),
    i = n(`clips.banner.connectedAccount`);
  return (0, L.jsxs)(`section`, {
    className: Y.banner,
    "data-testid": w.clips.clippingBanner,
    children: [
      (0, L.jsx)(r, { as: `h3`, className: Y.bannerTitle, children: n(`clips.banner.title`) }),
      e.length === 0 &&
        (0, L.jsx)(r, {
          as: `p`,
          className: Y.bannerText,
          "data-testid": w.clips.clippingBannerNoLinks,
          children: n(`clips.banner.noLinks`),
        }),
      (0, L.jsx)(r, {
        as: `p`,
        className: Y.bannerText,
        "data-testid": w.clips.clippingBannerCrossPlatform,
        children: n(`clips.banner.crossPlatform`),
      }),
      (0, L.jsxs)(`ul`, {
        className: Y.platforms,
        children: [
          e.map((e, t) =>
            (0, L.jsxs)(
              `li`,
              {
                className: Y.platform,
                "data-testid": w.clips.clippingBannerPlatform,
                "data-platform": e.kind,
                children: [
                  (0, L.jsx)(`img`, {
                    className: Y.platformIcon,
                    src: wo[e.kind],
                    alt: n(To[e.kind]),
                  }),
                  (0, L.jsx)(`span`, { children: e.displayName ?? i }),
                ],
              },
              t,
            ),
          ),
          (0, L.jsxs)(`li`, {
            className: Y.platform,
            "data-testid": w.clips.clippingBannerPlatform,
            "data-platform": `pc`,
            children: [
              (0, L.jsx)(nr, {
                className: Y.platformIcon,
                "aria-hidden": !1,
                "aria-label": n(`clips.banner.pc`),
                role: `img`,
              }),
              (0, L.jsx)(`span`, { children: t ?? i }),
            ],
          }),
        ],
      }),
      (0, L.jsx)(r, { as: `span`, className: Y.hint, children: n(`clips.banner.hint`) }),
    ],
  });
}
var Do = 3e3,
  Oo = 30;
function ko({ alreadyShown: e, onShown: t }) {
  let { t: n } = T(`app`),
    [a, c] = (0, I.useState)(!1);
  return (
    (0, I.useEffect)(() => {
      if (e) return;
      let n = setTimeout(() => {
        c(!0), t();
      }, Do);
      return () => clearTimeout(n);
    }, [e, t]),
    (0, L.jsx)(o, {
      isOpen: a,
      onClose: () => {},
      title: n(`clips.expiry.title`),
      showCloseButton: !1,
      variant: `v2`,
      titleGap: `sm`,
      size: `w472`,
      "data-testid": w.clips.expiryReminder,
      footer: (0, L.jsx)(s, {
        children: (0, L.jsx)(i, {
          type: `button`,
          variant: `primary`,
          onClick: () => c(!1),
          "data-testid": w.clips.expiryReminderOk,
          children: n(`clips.expiry.ok`),
        }),
      }),
      children: (0, L.jsx)(r, { as: `p`, children: n(`clips.expiry.body`, { count: Oo }) }),
    })
  );
}
function Ao({ count: e }) {
  let { t } = T(`app`);
  return e <= 0
    ? null
    : (0, L.jsxs)(`section`, {
        className: Y.processing,
        "data-testid": w.clips.processingBanner,
        children: [
          (0, L.jsx)(r, {
            as: `h3`,
            className: Y.bannerTitle,
            children: t(`clips.processingBanner.title`, { count: e }),
          }),
          (0, L.jsx)(r, {
            as: `p`,
            color: `secondary`,
            children: t(`clips.processingBanner.description`),
          }),
        ],
      });
}
var Q = {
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
function jo() {
  let { i18n: e } = T(`app`);
  return (t) => `${m(t.createdAt, e.language)} · ${t.gameName}`;
}
function Mo({ builder: e, creating: t }) {
  let { t: n } = T(`app`),
    i = jo();
  return (0, L.jsxs)(`div`, {
    className: Q.pick,
    children: [
      (0, L.jsx)(r, {
        as: `p`,
        className: Q.hint,
        children: n(`clips.reelHint`, { min: 2, max: 5 }),
      }),
      (0, L.jsx)(`ul`, {
        className: Q.grid,
        children: e.pickable.map((r) => {
          let a = e.sel.indexOf(r.id),
            o = a < 0 && e.sel.length >= 5;
          return (0, L.jsx)(
            `li`,
            {
              children: (0, L.jsxs)(`button`, {
                type: `button`,
                className: Q.tile,
                "aria-pressed": a >= 0,
                "aria-label":
                  a >= 0 ? n(`clips.reelPickedClip`, { clip: i(r), position: a + 1 }) : i(r),
                disabled: o || t,
                "data-testid": w.clips.reelBuilderTile,
                "data-clip-id": r.id,
                "data-position": a >= 0 ? a + 1 : void 0,
                onClick: () => e.toggle(r),
                children: [
                  (0, L.jsx)(Ji, { clip: r, className: Q.image }),
                  a >= 0 && (0, L.jsx)(`span`, { className: Q.badge, children: a + 1 }),
                  r.durationMs !== null &&
                    (0, L.jsx)(`span`, { className: Q.duration, children: J(r.durationMs) }),
                ],
              }),
            },
            r.id,
          );
        }),
      }),
    ],
  });
}
function No({ builder: e, creating: t }) {
  return (0, L.jsx)(`ol`, {
    className: Q.list,
    children: e.picked.map((n, r) =>
      (0, L.jsx)(
        `li`,
        {
          className: `${Q.item} ${e.dragFrom === r ? Q.dragging : ``}`,
          draggable: !t,
          "data-testid": w.clips.reelBuilderItem,
          "data-clip-id": n.id,
          onDragStart: () => e.startDrag(r),
          onDragOver: (t) => {
            e.dragFrom !== null && t.preventDefault();
          },
          onDrop: () => e.dropAt(r),
          onDragEnd: e.endDrag,
          children: (0, L.jsx)(Po, { clip: n, at: r, builder: e, creating: t }),
        },
        n.id,
      ),
    ),
  });
}
function Po({ clip: e, at: t, builder: n, creating: r }) {
  let i = jo();
  return (0, L.jsxs)(L.Fragment, {
    children: [
      (0, L.jsx)(Pe, { className: Q.grip, width: 16, height: 16, "aria-hidden": !0 }),
      (0, L.jsx)(`span`, { className: Q.badge, "aria-hidden": !0, children: t + 1 }),
      (0, L.jsx)(`span`, {
        className: Q.itemThumb,
        children: (0, L.jsx)(Ji, { clip: e, className: Q.image }),
      }),
      (0, L.jsx)(`span`, { className: Q.itemLabel, children: i(e) }),
      e.durationMs !== null &&
        (0, L.jsx)(`span`, { className: Q.itemDuration, children: J(e.durationMs) }),
      (0, L.jsx)(Fo, { clip: e, at: t, builder: n, creating: r }),
    ],
  });
}
function Fo({ clip: e, at: t, builder: n, creating: r }) {
  let { t: i } = T(`app`),
    a = n.picked.length - 1;
  return (0, L.jsxs)(`span`, {
    className: Q.itemActions,
    children: [
      (0, L.jsx)(`button`, {
        type: `button`,
        className: Q.iconButton,
        "aria-label": i(`clips.reelMoveUp`),
        disabled: r || t === 0,
        "data-testid": w.clips.reelBuilderMoveUp,
        onClick: () => n.move(t, t - 1),
        children: (0, L.jsx)(je, { width: 16, height: 16, "aria-hidden": !0 }),
      }),
      (0, L.jsx)(`button`, {
        type: `button`,
        className: Q.iconButton,
        "aria-label": i(`clips.reelMoveDown`),
        disabled: r || t === a,
        "data-testid": w.clips.reelBuilderMoveDown,
        onClick: () => n.move(t, t + 1),
        children: (0, L.jsx)(Ce, { width: 16, height: 16, "aria-hidden": !0 }),
      }),
      (0, L.jsx)(`button`, {
        type: `button`,
        className: Q.iconButton,
        "aria-label": i(`clips.reelRemove`),
        disabled: r,
        "data-testid": w.clips.reelBuilderRemove,
        onClick: () => n.remove(e.id),
        children: (0, L.jsx)(Me, { width: 16, height: 16, "aria-hidden": !0 }),
      }),
    ],
  });
}
function Io({ clips: e, media: t }) {
  let { t: n } = T(`app`),
    [i, a] = (0, I.useState)(0),
    [o, s] = (0, I.useState)(0),
    c = e.map((e) => e.id).join(`,`),
    [l, u] = (0, I.useState)(c);
  if ((c !== l && (u(c), a(0), s(0)), e.length === 0))
    return (0, L.jsx)(`div`, {
      className: Q.preview,
      "data-testid": w.clips.reelPreview,
      children: (0, L.jsx)(r, {
        as: `p`,
        className: Q.previewEmpty,
        children: n(`clips.reelPreviewEmpty`),
      }),
    });
  let d = Math.min(i, e.length - 1),
    f = (e) => {
      s((e) => e + 1), a(e);
    };
  return (0, L.jsxs)(`div`, {
    className: Q.previewBlock,
    children: [
      (0, L.jsx)(
        Vo,
        {
          clip: e[d],
          media: t,
          playRequest: o,
          onEnded: () => {
            d + 1 < e.length && f(d + 1);
          },
        },
        e[d].id,
      ),
      (0, L.jsx)(Lo, { clips: e, at: d, onPlay: f }),
    ],
  });
}
function Lo({ clips: e, at: t, onPlay: n }) {
  let { t: r } = T(`app`);
  return (0, L.jsx)(`ol`, {
    className: Q.segments,
    children: e.map((i, a) =>
      (0, L.jsx)(
        `li`,
        {
          children: (0, L.jsx)(`button`, {
            type: `button`,
            className: Q.segment,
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
function Ro(e, t) {
  let n = (e) => {
    t.done.current || ((t.done.current = !0), e.pause(), t.onEnded());
  };
  return {
    onLoadedMetadata: (n) => {
      let r = Si(e, n.currentTarget.duration);
      (t.range.current = r),
        (t.done.current = !1),
        t.setLength(r.end - r.start),
        t.setPlaying(!n.currentTarget.paused),
        (n.currentTarget.currentTime = r.start),
        t.wanted.current && K(n.currentTarget);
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
function zo(e, t) {
  let n = (0, I.useRef)(null),
    r = (0, I.useRef)(null),
    i = (0, I.useRef)(!1),
    a = (0, I.useRef)(!1),
    [o, s] = (0, I.useState)(!1),
    [c, l] = (0, I.useState)(0),
    [u, d] = (0, I.useState)(0),
    [f, p] = (0, I.useState)(!1),
    m = (0, I.useCallback)(() => {
      (a.current = !0), n.current && K(n.current);
    }, []);
  return {
    videoRef: n,
    shown: o,
    ask: m,
    events: Ro(e, {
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
function Bo(e, t) {
  let { source: n, failed: r, setFailed: i, refresh: a } = Ei(e, t.expiresAt(e.id), t.resign),
    o = (0, I.useRef)(!1);
  return {
    source: n,
    failed: r,
    onError: () => {
      o.current
        ? (C(`warn`, `Clips.PlaybackFailed`, `a reel preview clip failed to play`), i(!0))
        : ((o.current = !0),
          C(
            `debug`,
            `Clips.ReelPreviewResigned`,
            `reel preview clip failed; signing its link again`,
          ),
          a());
    },
  };
}
function Vo({ clip: e, media: t, playRequest: n, onEnded: i }) {
  let { t: a } = T(`app`),
    { source: o, failed: s, onError: c } = Bo(e, t),
    l = zo(e, i),
    { ask: u } = l;
  (0, I.useEffect)(() => {
    n > 0 && u();
  }, [n, u]);
  let [d, f] = no();
  (0, I.useEffect)(() => {
    l.videoRef.current && (l.videoRef.current.muted = d);
  }, [d, l.videoRef]);
  let p = bi({
    originId: e.originId,
    gameName: e.gameName,
    enabled: e.annotations.length > 0 && mr(e) !== null,
  });
  return s
    ? (0, L.jsx)(`div`, {
        className: Q.preview,
        "data-testid": w.clips.reelPreview,
        children: (0, L.jsx)(r, {
          as: `p`,
          color: `critical`,
          className: Q.previewEmpty,
          children: a(`clips.playFailed`),
        }),
      })
    : (0, L.jsxs)(`div`, {
        children: [
          (0, L.jsxs)(`div`, {
            className: Q.preview,
            "data-testid": w.clips.reelPreview,
            children: [
              (0, L.jsx)(`video`, {
                ref: l.videoRef,
                className: Q.previewVideo,
                src: o?.url,
                ...l.events,
                onError: c,
                "data-testid": w.clips.reelPreviewVideo,
                "data-clip-id": e.id,
              }),
              l.shown
                ? (0, L.jsx)(eo, { clip: e, fill: !1, stickerImages: p.images })
                : (0, L.jsx)(Ho, { clip: e }),
            ],
          }),
          (0, L.jsx)(Za, { muted: d, onMute: () => f(!d), ...l.controls }),
        ],
      });
}
function Ho({ clip: e }) {
  let t = e.trimStartMs !== null || e.annotations.length > 0 ? e.localThumbnailUrl : e.thumbnailUrl;
  return t
    ? (0, L.jsx)(`img`, {
        className: Q.previewPoster,
        src: t,
        alt: ``,
        draggable: !1,
        "data-testid": w.clips.reelPreviewPoster,
      })
    : null;
}
function Uo({ clips: e, frozen: t }) {
  let [n, r] = (0, I.useState)([]),
    [i, a] = (0, I.useState)(null),
    o = (0, I.useRef)(t);
  (0, I.useLayoutEffect)(() => {
    o.current = t;
  }, [t]);
  let s = e.filter(ht),
    c = new Map(s.map((e) => [e.id, e])),
    l = n.filter((e) => c.has(e)),
    u = (e) => e.filter((e) => c.has(e)),
    d = (0, I.useCallback)((e) => {
      o.current || r(e);
    }, []),
    f = l.flatMap((e) => c.get(e) ?? []);
  return {
    sel: l,
    pickable: s,
    picked: f,
    totalMs: f.reduce((e, t) => e + (t.durationMs ?? 0), 0),
    dragFrom: i,
    toggle: (e) => d((t) => gt(u(t), e)),
    move: (e, t) => d((n) => _t(u(n), e, t)),
    remove: (e) => d((t) => u(t).filter((t) => t !== e)),
    startDrag: a,
    dropAt: (e) => {
      i !== null && d((t) => _t(u(t), i, e)), a(null);
    },
    endDrag: () => a(null),
  };
}
function Wo({ clips: e, creating: t, onCancel: n, onCreate: a, media: o }) {
  let { t: s } = T(`app`),
    c = Uo({ clips: e, frozen: t });
  return (0, L.jsxs)(`div`, {
    className: Q.builder,
    "data-testid": w.clips.reelBuilder,
    children: [
      (0, L.jsx)(Mo, { builder: c, creating: t }),
      (0, L.jsxs)(`section`, {
        className: Q.order,
        children: [
          (0, L.jsxs)(`div`, {
            className: Q.orderHeader,
            children: [
              (0, L.jsx)(r, { as: `h2`, className: Q.orderTitle, children: s(`clips.reelOrder`) }),
              (0, L.jsx)(r, {
                as: `span`,
                className: Q.total,
                "data-testid": w.clips.reelBuilderTotal,
                children: s(`clips.reelSummary`, {
                  picked: c.picked.length,
                  max: 5,
                  duration: J(c.totalMs),
                }),
              }),
            ],
          }),
          (0, L.jsx)(Io, { clips: c.picked, media: o }),
          (0, L.jsx)(No, { builder: c, creating: t }),
          (0, L.jsxs)(`div`, {
            className: Q.actions,
            children: [
              (0, L.jsx)(i, {
                size: `sm`,
                variant: `secondary`,
                disabled: t,
                "data-testid": w.clips.reelBuilderCancel,
                onClick: n,
                children: s(`clips.selectCancel`),
              }),
              (0, L.jsx)(i, {
                size: `sm`,
                disabled: !yt(c.sel) || t,
                loading: t,
                "data-testid": w.clips.reelBuilderCreate,
                onClick: () => a([...c.sel]),
                children: s(`clips.reelCreateAction`),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
async function Go({ originId: e, editor: t }) {
  let n = await P({
    kind: `saveEdit`,
    originId: e,
    startMs: t.startMs,
    endMs: t.endMs,
    annotations: t.stickers,
  });
  if (n.kind !== `edit`) throw new z(n.kind);
  return n.result;
}
function Ko() {
  let e = A(),
    { t } = T(`app`),
    n = {
      category: `Clips.EditSaveFailed`,
      message: `saving a clip edit failed`,
      toast: t(`clips.editorSaveFailed`),
    };
  return O({
    mutationFn: Go,
    onSuccess: (t, r) => {
      switch (t.kind) {
        case `signedOut`:
          return F(e);
        case `failed`:
          return B(n, t.reason);
        case `saved`:
          e.invalidateQueries({ queryKey: R(r.accountId) });
          return;
        default:
          return t;
      }
    },
    onError: (e) => B(n, V(e), e),
  });
}
var qo = (e, t) => ($(e) === `forbidden` ? `clips.forbidden` : t),
  $ = (e) => (e instanceof Mn ? e.reason : void 0);
function Jo({
  className: e,
  title: t,
  reason: r,
  testId: a,
  retryTestId: o,
  disabled: s,
  onRetry: c,
}) {
  let { t: l } = T(`app`);
  return (0, L.jsx)(n, {
    className: e,
    status: `warning`,
    title: t,
    "data-testid": a,
    "data-reason": r,
    children: (0, L.jsx)(i, {
      size: `sm`,
      variant: `secondary`,
      "data-testid": o,
      disabled: s,
      onClick: c,
      children: l(`clips.retry`),
    }),
  });
}
var Yo = {
  none: [`clips.empty`, `clips.emptyDescription`],
  unseen: [`clips.emptyUnseen`, `clips.emptyUnseenDescription`],
  favorites: [`clips.emptyFavorites`, `clips.emptyFavoritesDescription`],
  reels: [`clips.emptyReels`, `clips.emptyReelsDescription`],
  fortnite: [`clips.emptyFortnite`, `clips.emptyFortniteDescription`],
  rocketLeague: [`clips.emptyRocketLeague`, `clips.emptyRocketLeagueDescription`],
  combined: [`clips.emptyCombined`, `clips.emptyCombinedDescription`],
};
function Xo({ kind: e, onClear: t }) {
  let { t: n } = T(`app`),
    [a, o] = Yo[e];
  return (0, L.jsxs)(`div`, {
    className: W.empty,
    "data-testid": w.clips.empty,
    "data-kind": e,
    children: [
      (0, L.jsx)(c, { title: n(a), description: n(o) }),
      e === `none` &&
        (0, L.jsx)(r, {
          as: `p`,
          className: W.emptyHint,
          "data-testid": w.clips.recordHint,
          children: n(`clips.recordHint`),
        }),
      e !== `none` &&
        (0, L.jsx)(i, {
          size: `sm`,
          variant: `secondary`,
          "data-testid": w.clips.clearFilters,
          onClick: t,
          children: n(`clips.clearFilters`),
        }),
    ],
  });
}
function Zo({ root: e, active: t, pages: n, onVisible: r }) {
  let [i, a] = (0, I.useState)(null),
    o = (0, I.useRef)(r);
  return (
    (o.current = r),
    (0, I.useEffect)(() => {
      if (!i || !e || !t) return;
      let n = new IntersectionObserver(
        (e) => {
          e.some((e) => e.isIntersecting) && o.current();
        },
        { root: e, rootMargin: `400px` },
      );
      return n.observe(i), () => n.disconnect();
    }, [i, e, t, n]),
    (0, L.jsx)(`div`, { ref: a, className: W.sentinel, "aria-hidden": !0 })
  );
}
var Qo = () => {};
function $o(e) {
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
    u = j((e) => e.ban),
    { clips: d, refreshFailed: f, refresh: p } = i;
  return u
    ? (0, L.jsx)(Da, { mock: !0 })
    : s.clip
      ? (0, L.jsx)(
          es,
          { accountId: t, clip: s.clip, onClose: s.close, videoExpiresAt: i.videoExpiresAt },
          s.clip.id,
        )
      : (0, L.jsxs)(L.Fragment, {
          children: [
            f &&
              (0, L.jsx)(Jo, {
                className: W.refreshNotice,
                title: l(qo(f, `clips.refreshFailed`)),
                reason: $(f),
                testId: w.clips.refreshError,
                retryTestId: w.clips.refreshRetry,
                disabled: d.isFetching,
                onRetry: () => void p(),
              }),
            c.building
              ? (0, L.jsx)(ts, { list: i, reels: c })
              : (0, L.jsxs)(L.Fragment, {
                  children: [
                    (0, L.jsx)(is, { accountId: t, list: i, filter: a.filter }),
                    (0, L.jsx)(Ao, { count: i.processingCount }),
                    (0, L.jsx)(ns, {
                      accountId: t,
                      list: i,
                      filter: a,
                      onOpen: r.openClip,
                      selection: o.grid,
                      reels: c.grid,
                    }),
                    (0, L.jsx)(rs, { list: i, scrollEl: n }),
                  ],
                }),
            (0, L.jsx)(as, { accountId: t }),
            (0, L.jsx)(ho, {
              nav: r,
              accountId: t,
              familyOf: i.familyOf,
              videoExpiresAt: i.videoExpiresAt,
              onEdit: s.open,
            }),
            (0, L.jsx)(So, {
              reel: c.openReel,
              accountId: t,
              familyOf: i.familyOf,
              onClose: c.closeReel,
            }),
            o.dialog &&
              (0, L.jsx)(dr, {
                count: o.dialog.count,
                reelCount: o.dialog.reelCount,
                deleting: o.dialog.deleting,
                onCancel: o.dialog.cancel,
                onConfirm: o.dialog.confirm,
              }),
          ],
        });
}
function es({ accountId: e, clip: t, onClose: n, videoExpiresAt: r }) {
  let i = Vn(),
    a = Ko();
  return (0, L.jsx)(Ai, {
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
function ts({ list: e, reels: t }) {
  let n = Vn(),
    { videoExpiresAt: r } = e,
    i = (0, I.useMemo)(() => ({ expiresAt: (e) => r.get(e) ?? null, resign: n }), [r, n]);
  return (0, L.jsx)(Wo, {
    clips: e.visible,
    creating: t.creating,
    onCancel: t.stopBuilding,
    onCreate: t.create,
    media: i,
  });
}
function ns({
  accountId: e,
  list: { clips: t, visible: n, loaded: r, reelThumbnails: i },
  filter: { filter: a, setFilter: o },
  onOpen: s,
  selection: c,
  reels: l,
}) {
  let { t: d } = T(`app`);
  if (j((e) => e.listLoading))
    return (0, L.jsx)(u, { sizeVar: `135px`, "data-testid": w.clips.loading });
  let f = !r && t.isError;
  return n.length === 0 && f
    ? (0, L.jsx)(`div`, {
        className: W.pageError,
        children: (0, L.jsx)(Jo, {
          title: d(qo(t.error, `clips.listFailed`)),
          reason: $(t.error),
          testId: w.clips.listError,
          retryTestId: w.clips.listRetry,
          onRetry: () => void t.refetch(),
        }),
      })
    : n.length === 0
      ? t.isPending
        ? (0, L.jsx)(u, { sizeVar: `135px`, "data-testid": w.clips.loading })
        : !r || t.hasNextPage
          ? null
          : (0, L.jsx)(Xo, { kind: at(a), onClear: () => o(Ye) })
      : (0, L.jsxs)(L.Fragment, {
          children: [
            f &&
              (0, L.jsx)(Jo, {
                className: W.refreshNotice,
                title: d(qo(t.error, `clips.listFailed`)),
                reason: $(t.error),
                testId: w.clips.listErrorInline,
                retryTestId: w.clips.listErrorInlineRetry,
                disabled: t.isFetching,
                onRetry: () => void t.refetch(),
              }),
            (0, L.jsx)(ya, {
              clips: n,
              accountId: e,
              onOpen: s,
              reelThumbnails: i,
              selection: c,
              reels: l,
            }),
          ],
        });
}
function rs({ list: { clips: e, loaded: t, loadMore: n }, scrollEl: r }) {
  let { t: i } = T(`app`),
    a = j((e) => e.listLoading),
    { fetchNextPage: o } = e;
  return (0, L.jsxs)(L.Fragment, {
    children: [
      t &&
        e.hasNextPage &&
        !a &&
        (0, L.jsx)(Zo, {
          root: r,
          active: n,
          pages: e.data?.pages.length ?? 0,
          onVisible: () => void o(),
        }),
      e.isFetchingNextPage &&
        (0, L.jsx)(`div`, {
          className: W.loadingMore,
          "data-testid": w.clips.loadingMore,
          children: (0, L.jsx)(l, {
            className: W.pullIndicator,
            "aria-label": i(`clips.loadingMore`),
          }),
        }),
      e.isFetchNextPageError &&
        (0, L.jsx)(Jo, {
          className: W.loadMoreNotice,
          title: i(`clips.loadMoreFailed`),
          reason: $(e.error),
          testId: w.clips.loadMoreError,
          retryTestId: w.clips.loadMoreRetry,
          onRetry: () => void o(),
        }),
    ],
  });
}
function is({ accountId: e, list: { clips: t, visible: n, loaded: r }, filter: i }) {
  let a = ne((e) => e.displayName),
    o = r && !t.isError && !t.hasNextPage,
    s = pt({ accountId: e, shown: n.length, complete: o, filter: i });
  return s ? (0, L.jsx)(Eo, { platforms: s, epicDisplayName: a }) : null;
}
function as({ accountId: e }) {
  let [t] = (0, I.useState)(() => j.getState().expiryReminder),
    n = Be((e) => e.clipsExpiryReminderShown),
    r = Be((e) => e.markClipsExpiryReminderShown);
  return Be((e) => e.preferencesAccountId) === e
    ? (0, L.jsx)(ko, { alreadyShown: n && !t, onShown: t ? Qo : r }, e)
    : null;
}
function os(e) {
  let t = e.data?.kind;
  return t === `refused` || t === `unavailable` ? t : !e.data && e.isError ? `unavailable` : null;
}
function ss({ status: e }) {
  let { t } = T(`app`);
  if (Oa()) return (0, L.jsx)(Da, {});
  if (e.isPending) return (0, L.jsx)(u, { sizeVar: `135px`, "data-testid": w.clips.loading });
  let n = os(e);
  return n
    ? (0, L.jsxs)(`div`, {
        className: W.signIn,
        children: [
          (0, L.jsx)(r, {
            as: `p`,
            "data-testid": w.clips.unavailable,
            "data-reason": n,
            children: t(n === `refused` ? `clips.unavailableRefused` : `clips.unavailable`),
          }),
          n === `unavailable` &&
            (0, L.jsx)(i, {
              size: `sm`,
              variant: `secondary`,
              "data-testid": w.clips.retryStatus,
              loading: e.isFetching,
              disabled: e.isFetching,
              onClick: () => void e.refetch(),
              children: t(`clips.retry`),
            }),
        ],
      })
    : null;
}
function cs() {
  let { t: e } = T(`app`),
    { status: t } = oe(),
    n = t.data?.kind === `signedIn` ? t.data : null,
    r = n?.accountId ?? null,
    i = Hn(r),
    { filter: a, setFilter: o, filtersOpen: s, setFiltersOpen: c } = i,
    [l, u] = (0, I.useState)(null),
    f = bt(r),
    p = f.clip !== null,
    m = Zt(r),
    h = p || m.building,
    {
      query: g,
      signedOut: _,
      tiles: v,
      listed: y,
      videoExpiresAt: b,
      reelThumbnails: x,
      unseenCount: S,
      refresh: C,
      refreshFailed: ee,
      familyOf: te,
    } = Bn(r, i.query, l !== null || h || m.open !== null),
    E = mt(r, C),
    ne = Qt({ panels: m, tiles: v, refresh: E }),
    D = (0, I.useMemo)(() => y.filter((e) => it(a, e)), [y, a]),
    re = g.data !== void 0 && !_,
    O = ln({ accountId: r, visible: D, familyOf: te, view: i }),
    k = Un({ accountId: r, openId: l, setOpenId: u, tiles: v, listed: y, filter: a, clips: g }),
    ie = (0, I.useMemo)(
      () => v.filter((e) => e.state === `processing` && e.kind !== `composite`).length,
      [v],
    ),
    ae = g.hasNextPage && !g.isFetching && !g.isFetchNextPageError,
    [A, j] = (0, I.useState)(null),
    M = {
      clips: g,
      visible: D,
      loaded: re,
      refreshFailed: ee,
      refresh: E,
      loadMore: ae,
      processingCount: ie,
      reelThumbnails: x,
      videoExpiresAt: b,
      familyOf: te,
    };
  return (0, L.jsxs)(`div`, {
    className: W.clipsShell,
    children: [
      (0, L.jsxs)(`div`, {
        ref: j,
        className: W.clipsPage,
        "data-testid": w.clips.page,
        children: [
          (0, L.jsx)(d, {
            title: e(`clips.title`),
            rightSlot:
              n &&
              (0, L.jsx)(ir, {
                view: i,
                selection: O,
                fetching: g.isFetching,
                onRefresh: () => void E(),
                reelBuild: { canStart: vt(D), start: ne.startBuilding },
                hidden: h,
              }),
          }),
          (0, L.jsx)(ls, { scrollEl: A, onRefresh: E, enabled: n !== null && !g.isFetching && !h }),
          n
            ? (0, L.jsx)($o, {
                accountId: n.accountId,
                scrollEl: A,
                nav: k,
                list: M,
                filter: { filter: a, setFilter: o },
                selection: O,
                editing: f,
                reels: ne,
              })
            : (0, L.jsx)(ss, { status: t }),
        ],
      }),
      n &&
        (0, L.jsx)(lt, {
          isOpen: s && !h,
          onClose: () => c(!1),
          filter: a,
          unseenCount: S,
          onChange: o,
        }),
    ],
  });
}
function ls({ scrollEl: e, onRefresh: t, enabled: n }) {
  let { t: r } = T(`app`),
    [i, a] = (0, I.useState)(!1),
    o = Jn(
      e,
      () => {
        a(!0), t().finally(() => a(!1));
      },
      n,
    );
  return o === 0 && !i
    ? null
    : (0, L.jsx)(`div`, {
        className: W.pull,
        style: { height: i ? 64 : o },
        "data-testid": w.clips.pullRefresh,
        "data-state": i ? `refreshing` : o >= 64 ? `ready` : `pulling`,
        children: (0, L.jsx)(l, {
          className: W.pullIndicator,
          value: i ? void 0 : Math.min(100, (o / 64) * 100),
          "aria-label": r(`clips.refresh`),
        }),
      });
}
export { cs as ClipsPage };
//# sourceMappingURL=ClipsPage.js.map
