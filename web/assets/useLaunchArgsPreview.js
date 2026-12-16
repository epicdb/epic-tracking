import { r as e } from "./rolldown-runtime.js";
import { C as t, i as n, l as r, s as i } from "./global.js";
import { B as a, n as o } from "./EdsViewModeSelect.js";
import {
  Ct as s,
  Dt as c,
  E as l,
  Et as u,
  Ft as d,
  I as f,
  It as p,
  Lt as m,
  M as ee,
  N as h,
  Nt as te,
  Ot as g,
  Pt as ne,
  R as re,
  St as ie,
  _t as _,
  b as ae,
  bt as oe,
  d as se,
  ft as ce,
  gt as le,
  ht as ue,
  jt as de,
  kt as fe,
  pt as pe,
  tt as v,
  vt as me,
  w as he,
  wt as ge,
  xt as _e,
  yt as ve,
} from "./notificationStore.js";
import { T as ye, j as be, k as y, n as b, y as xe } from "./ipc.js";
import { o as Se, u as Ce } from "./productStateStore.js";
import { n as x, r as we } from "./bindings.js";
import { n as S } from "./unwrapResult.js";
function C(e) {
  return {
    onFetch: (t, n) => {
      let r = t.options,
        i = t.fetchOptions?.meta?.fetchMore?.direction,
        a = t.state.data?.pages || [],
        o = t.state.data?.pageParams || [],
        s = { pages: [], pageParams: [] },
        c = 0,
        l = async () => {
          let n = !1,
            l = (e) => {
              me(
                e,
                () => t.signal,
                () => (n = !0),
              );
            },
            u = _e(t.options, t.fetchOptions),
            d = async (e, r, i) => {
              if (n) return Promise.reject();
              if (r == null && e.pages.length) return Promise.resolve(e);
              let a = (() => {
                  let e = {
                    client: t.client,
                    queryKey: t.queryKey,
                    pageParam: r,
                    direction: i ? `backward` : `forward`,
                    meta: t.options.meta,
                  };
                  return l(e), e;
                })(),
                o = await u(a),
                { maxPages: s } = t.options,
                c = i ? oe : ve;
              return { pages: c(e.pages, o, s), pageParams: c(e.pageParams, r, s) };
            };
          if (i && a.length) {
            let e = i === `backward`,
              t = e ? Te : w,
              n = { pages: a, pageParams: o };
            s = await d(n, t(r, n), e);
          } else {
            let t = e ?? a.length;
            do {
              let e = c === 0 ? (o[0] ?? r.initialPageParam) : w(r, s);
              if (c > 0 && e == null) break;
              (s = await d(s, e)), c++;
            } while (c < t);
          }
          return s;
        };
      t.fetchFn = t.options.persister
        ? () =>
            t.options.persister?.(
              l,
              { client: t.client, queryKey: t.queryKey, meta: t.options.meta, signal: t.signal },
              n,
            )
        : l;
    },
  };
}
function w(e, { pages: t, pageParams: n }) {
  let r = t.length - 1;
  return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0;
}
function Te(e, { pages: t, pageParams: n }) {
  return t.length > 0 ? e.getPreviousPageParam?.(t[0], t, n[0], n) : void 0;
}
function Ee(e, t) {
  return t ? w(e, t) != null : !1;
}
function De(e, t) {
  return !t || !e.getPreviousPageParam ? !1 : Te(e, t) != null;
}
var Oe = class extends d {
  constructor(e = {}) {
    super(), (this.config = e), (this.#e = new Set()), (this.#t = new Map()), (this.#n = 0);
  }
  #e;
  #t;
  #n;
  build(e, t, n) {
    let r = new pe({
      client: e,
      mutationCache: this,
      mutationId: ++this.#n,
      options: e.defaultMutationOptions(t),
      state: n,
    });
    return this.add(r), r;
  }
  add(e) {
    this.#e.add(e);
    let t = T(e);
    if (typeof t == `string`) {
      let n = this.#t.get(t);
      n ? n.push(e) : this.#t.set(t, [e]);
    }
    this.notify({ type: `added`, mutation: e });
  }
  remove(e) {
    if (this.#e.delete(e)) {
      let t = T(e);
      if (typeof t == `string`) {
        let n = this.#t.get(t);
        if (n) {
          if (n.length > 1) {
            let t = n.indexOf(e);
            t !== -1 && n.splice(t, 1);
          } else n[0] === e && this.#t.delete(t);
        }
      }
    }
    this.notify({ type: `removed`, mutation: e });
  }
  canRun(e) {
    let t = T(e);
    if (typeof t == `string`) {
      let n = this.#t.get(t)?.find((e) => e.state.status === `pending`);
      return !n || n === e;
    }
    return !0;
  }
  runNext(e) {
    let t = T(e);
    return typeof t == `string`
      ? (this.#t
          .get(t)
          ?.find((t) => t !== e && t.state.isPaused)
          ?.continue() ?? Promise.resolve())
      : Promise.resolve();
  }
  clear() {
    _.batch(() => {
      this.#e.forEach((e) => {
        this.notify({ type: `removed`, mutation: e });
      }),
        this.#e.clear(),
        this.#t.clear();
    });
  }
  getAll() {
    return Array.from(this.#e);
  }
  find(e) {
    let t = { exact: !0, ...e };
    return this.getAll().find((e) => u(t, e));
  }
  findAll(e = {}) {
    return this.getAll().filter((t) => u(e, t));
  }
  notify(e) {
    _.batch(() => {
      this.listeners.forEach((t) => {
        t(e);
      });
    });
  }
  resumePausedMutations() {
    let e = this.getAll().filter((e) => e.state.isPaused);
    return _.batch(() => Promise.all(e.map((e) => e.continue().catch(g))));
  }
};
function T(e) {
  return e.options.scope?.id;
}
var ke = class extends d {
    constructor(e = {}) {
      super(), (this.config = e), (this.#e = new Map());
    }
    #e;
    build(e, t, n) {
      let r = t.queryKey,
        i = t.queryHash ?? ge(r, t),
        a = this.get(i);
      return (
        a ||
          ((a = new ue({
            client: e,
            queryKey: r,
            queryHash: i,
            options: e.defaultQueryOptions(t),
            state: n,
            defaultOptions: e.getQueryDefaults(r),
          })),
          this.add(a)),
        a
      );
    }
    add(e) {
      this.#e.has(e.queryHash) ||
        (this.#e.set(e.queryHash, e), this.notify({ type: `added`, query: e }));
    }
    remove(e) {
      let t = this.#e.get(e.queryHash);
      t &&
        (e.destroy(),
        t === e && this.#e.delete(e.queryHash),
        this.notify({ type: `removed`, query: e }));
    }
    clear() {
      _.batch(() => {
        this.getAll().forEach((e) => {
          this.remove(e);
        });
      });
    }
    get(e) {
      return this.#e.get(e);
    }
    getAll() {
      return [...this.#e.values()];
    }
    find(e) {
      let t = { exact: !0, ...e };
      return this.getAll().find((e) => c(t, e));
    }
    findAll(e = {}) {
      let t = this.getAll();
      return Object.keys(e).length > 0 ? t.filter((t) => c(e, t)) : t;
    }
    notify(e) {
      _.batch(() => {
        this.listeners.forEach((t) => {
          t(e);
        });
      });
    }
    onFocus() {
      _.batch(() => {
        this.getAll().forEach((e) => {
          e.onFocus();
        });
      });
    }
    onOnline() {
      _.batch(() => {
        this.getAll().forEach((e) => {
          e.onOnline();
        });
      });
    }
  },
  Ae = class {
    #e;
    #t;
    #n;
    #r;
    #i;
    #a;
    #o;
    #s;
    constructor(e = {}) {
      (this.#e = e.queryCache || new ke()),
        (this.#t = e.mutationCache || new Oe()),
        (this.#n = e.defaultOptions || {}),
        (this.#r = new Map()),
        (this.#i = new Map()),
        (this.#a = 0);
    }
    mount() {
      this.#a++,
        this.#a === 1 &&
          ((this.#o = ne.subscribe(async (e) => {
            e && (await this.resumePausedMutations(), this.#e.onFocus());
          })),
          (this.#s = le.subscribe(async (e) => {
            e && (await this.resumePausedMutations(), this.#e.onOnline());
          })));
    }
    unmount() {
      this.#a--,
        this.#a === 0 && (this.#o?.(), (this.#o = void 0), this.#s?.(), (this.#s = void 0));
    }
    isFetching(e) {
      return this.#e.findAll({ ...e, fetchStatus: `fetching` }).length;
    }
    isMutating(e) {
      return this.#t.findAll({ ...e, status: `pending` }).length;
    }
    getQueryData(e) {
      let t = this.defaultQueryOptions({ queryKey: e });
      return this.#e.get(t.queryHash)?.state.data;
    }
    ensureQueryData(e) {
      let t = this.defaultQueryOptions(e),
        n = this.#e.build(this, t),
        r = n.state.data;
      return r === void 0
        ? this.fetchQuery(e)
        : (e.revalidateIfStale && n.isStaleByTime(de(t.staleTime, n)) && this.prefetchQuery(t),
          Promise.resolve(r));
    }
    getQueriesData(e) {
      return this.#e.findAll(e).map(({ queryKey: e, state: t }) => [e, t.data]);
    }
    setQueryData(e, t, n) {
      let r = this.defaultQueryOptions({ queryKey: e }),
        i = this.#e.get(r.queryHash)?.state.data,
        a = ie(t, i);
      if (a !== void 0) return this.#e.build(this, r).setData(a, { ...n, manual: !0 });
    }
    setQueriesData(e, t, n) {
      return _.batch(() =>
        this.#e.findAll(e).map(({ queryKey: e }) => [e, this.setQueryData(e, t, n)]),
      );
    }
    getQueryState(e) {
      let t = this.defaultQueryOptions({ queryKey: e });
      return this.#e.get(t.queryHash)?.state;
    }
    removeQueries(e) {
      let t = this.#e;
      _.batch(() => {
        t.findAll(e).forEach((e) => {
          t.remove(e);
        });
      });
    }
    resetQueries(e, t) {
      let n = this.#e;
      return _.batch(
        () => (
          n.findAll(e).forEach((e) => {
            e.reset();
          }),
          this.refetchQueries({ type: `active`, ...e }, t)
        ),
      );
    }
    cancelQueries(e, t = {}) {
      let n = { revert: !0, ...t },
        r = _.batch(() => this.#e.findAll(e).map((e) => e.cancel(n)));
      return Promise.all(r).then(g).catch(g);
    }
    invalidateQueries(e, t = {}) {
      return _.batch(
        () => (
          this.#e.findAll(e).forEach((e) => {
            e.invalidate();
          }),
          e?.refetchType === `none`
            ? Promise.resolve()
            : this.refetchQueries({ ...e, type: e?.refetchType ?? e?.type ?? `active` }, t)
        ),
      );
    }
    refetchQueries(e, t = {}) {
      let n = { ...t, cancelRefetch: t.cancelRefetch ?? !0 },
        r = _.batch(() =>
          this.#e
            .findAll(e)
            .filter((e) => !e.isDisabled() && !e.isStatic())
            .map((e) => {
              let t = e.fetch(void 0, n);
              return (
                n.throwOnError || (t = t.catch(g)),
                e.state.fetchStatus === `paused` ? Promise.resolve() : t
              );
            }),
        );
      return Promise.all(r).then(g);
    }
    fetchQuery(e) {
      let t = this.defaultQueryOptions(e);
      t.retry === void 0 && (t.retry = !1);
      let n = this.#e.build(this, t);
      return n.isStaleByTime(de(t.staleTime, n)) ? n.fetch(t) : Promise.resolve(n.state.data);
    }
    prefetchQuery(e) {
      return this.fetchQuery(e).then(g).catch(g);
    }
    fetchInfiniteQuery(e) {
      return (e.behavior = C(e.pages)), this.fetchQuery(e);
    }
    prefetchInfiniteQuery(e) {
      return this.fetchInfiniteQuery(e).then(g).catch(g);
    }
    ensureInfiniteQueryData(e) {
      return (e.behavior = C(e.pages)), this.ensureQueryData(e);
    }
    resumePausedMutations() {
      return le.isOnline() ? this.#t.resumePausedMutations() : Promise.resolve();
    }
    getQueryCache() {
      return this.#e;
    }
    getMutationCache() {
      return this.#t;
    }
    getDefaultOptions() {
      return this.#n;
    }
    setDefaultOptions(e) {
      this.#n = e;
    }
    setQueryDefaults(e, t) {
      this.#r.set(s(e), { queryKey: e, defaultOptions: t });
    }
    getQueryDefaults(e) {
      let t = [...this.#r.values()],
        n = {};
      return (
        t.forEach((t) => {
          fe(e, t.queryKey) && Object.assign(n, t.defaultOptions);
        }),
        n
      );
    }
    setMutationDefaults(e, t) {
      this.#i.set(s(e), { mutationKey: e, defaultOptions: t });
    }
    getMutationDefaults(e) {
      let t = [...this.#i.values()],
        n = {};
      return (
        t.forEach((t) => {
          fe(e, t.mutationKey) && Object.assign(n, t.defaultOptions);
        }),
        n
      );
    }
    defaultQueryOptions(e) {
      if (e._defaulted) return e;
      let t = { ...this.#n.queries, ...this.getQueryDefaults(e.queryKey), ...e, _defaulted: !0 };
      return (
        (t.queryHash ||= ge(t.queryKey, t)),
        t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== `always`),
        t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
        !t.networkMode && t.persister && (t.networkMode = `offlineFirst`),
        t.queryFn === te && (t.enabled = !1),
        t
      );
    }
    defaultMutationOptions(e) {
      return e?._defaulted
        ? e
        : {
            ...this.#n.mutations,
            ...(e?.mutationKey && this.getMutationDefaults(e.mutationKey)),
            ...e,
            _defaulted: !0,
          };
    }
    clear() {
      this.#e.clear(), this.#t.clear();
    }
  };
function je(e) {
  let t = e?.();
  t instanceof Promise &&
    t.then(void 0, (e) => {
      r(`debug`, `App.EventUnlistenFailed`, `unlisten failed: ${p(e)}`, m(e));
    });
}
async function Me() {
  return S(await x.getExternalLibrary());
}
async function Ne() {
  return S(await x.getExternalSourceStates());
}
async function Pe(e, t) {
  return S(await x.setExternalSourceEnabled(e, t));
}
async function Fe(e) {
  S(await x.launchExternalGame(e));
}
async function Ie(e) {
  return S(await x.hideExternalItem(e));
}
async function Le(e) {
  return S(await x.unhideExternalItem(e));
}
async function Re(e) {
  return S(await x.addManualApplication(e));
}
async function ze(e) {
  S(await x.removeManualApplication(e));
}
var Be = new Map([
  [`MANUAL_APP_NOT_AN_APPLICATION`, `notAnApplication`],
  [`MANUAL_APP_NOT_EXECUTABLE`, `notExecutable`],
  [`MANUAL_APP_UNREADABLE`, `unreadable`],
  [`MANUAL_APP_IS_THE_LAUNCHER`, `isTheLauncher`],
  [`MANUAL_APP_INSTALLED_BY_EPIC`, `installedByEpic`],
  [`MANUAL_APP_NOT_FOUND`, `notFound`],
  [`MANUAL_APP_NEEDS_ELEVATION`, `needsElevation`],
  [`MANUAL_APP_START_FAILED`, `startFailed`],
]);
function Ve(e) {
  return re(e) ? (Be.get(e.code) ?? null) : null;
}
async function He(e, t) {
  return S(await x.getExternalGameMetadata(e, t));
}
function Ue(e) {
  return we.externalLibraryUpdatedEvent.listen(() => e());
}
var E = e(t(), 1),
  D = {
    all: [`externalLibrary`],
    games: [`externalLibrary`, `games`],
    sourceStates: [`externalLibrary`, `sourceStates`],
  };
function We() {
  let e = ce();
  (0, E.useEffect)(() => {
    let t,
      n = !1,
      r = () => {
        e.invalidateQueries({ queryKey: D.all });
      };
    return (
      Ue(r).then((e) => {
        n ? je(e) : ((t = e), r());
      }),
      () => {
        (n = !0), je(t);
      }
    );
  }, [e]);
}
function Ge() {
  return v({ queryKey: D.games, queryFn: Me, staleTime: 1 / 0 });
}
function Ke(e) {
  if (!Array.isArray(e)) return typeof e == `string` ? qe(e) : `<unkeyed>`;
  let t = [];
  for (let n of e) {
    if (typeof n != `string`) break;
    let e = qe(n);
    if (e === ``) break;
    t.push(e);
  }
  let n = e.length - t.length,
    r = t.length > 0 ? t.join(`/`) : `<opaque>`;
  return n > 0 ? `${r} (+${n})` : r;
}
function qe(e) {
  return !/^[a-zA-Z][a-zA-Z0-9_-]{0,39}$/.test(e) || /^[0-9a-f]{16,}$/i.test(e) ? `` : e;
}
function Je(e) {
  return e?.errorReported === !0;
}
function Ye(e, t, n, i) {
  let a = { key: n, error: p(i) };
  re(i)
    ? r(`warn`, e, `${t} failed (backend already reported it)`, { ...m(i), context: a })
    : r(`error`, e, `${t} failed`, { context: a });
}
var O = new Ae({
    queryCache: new ke({
      onError: (e, t) => {
        Je(t.meta) || Ye(`Query.FetchFailed`, `query`, Ke(t.queryKey), e);
      },
    }),
    mutationCache: new Oe({
      onError: (e, t, n, r) => {
        Je(r.meta) || Ye(`Query.MutationFailed`, `mutation`, Ke(r.options.mutationKey), e);
      },
    }),
    defaultOptions: {
      queries: { staleTime: 0, gcTime: 864e5, retry: 2, refetchOnWindowFocus: !0 },
    },
  }),
  Xe = { poodle: `Twinmotion`, ecc92c9d225843f5827847052fb9f5f3: `RealityScan` };
function Ze(e) {
  return e in Xe;
}
function Qe(e) {
  return Xe[e] ?? null;
}
function k(e) {
  return e === `ue` || Ze(e);
}
var A = n((e) => ({
  catalog: {},
  outOfBand: {},
  setCatalog: (t, n) =>
    e((e) => {
      if (n?.partial) return { catalog: { ...e.catalog, ...t } };
      let r = {};
      for (let t in e.catalog) {
        let n = e.catalog[t];
        n && k(n.namespace) && (r[t] = n);
      }
      return { catalog: { ...e.outOfBand, ...t, ...r } };
    }),
  addOutOfBandItem: (t, n) =>
    e((e) => ({ outOfBand: { ...e.outOfBand, [t]: n }, catalog: { ...e.catalog, [t]: n } })),
  clearOutOfBand: () =>
    e((e) => {
      let t = e.catalog;
      for (let n in e.outOfBand) n in t && (t === e.catalog && (t = { ...e.catalog }), delete t[n]);
      return { outOfBand: {}, catalog: t };
    }),
}));
function $e() {
  return v({ ..._n, select: (e) => e.catalog });
}
function et(e, t, n, r) {
  let i = Object.keys(e);
  if (i.length !== Object.keys(t).length) return !1;
  for (let a of i) if (e[a] !== t[a] && (a !== n || !r(e[n], t[n]))) return !1;
  return !0;
}
var tt = () => !0;
function nt(e, t) {
  return e.length === t.length && e.every((e, n) => et(e, t[n], `localUrl`, tt));
}
function rt(e, t) {
  let n = 0;
  for (let r in t) {
    n++;
    let i = e[r],
      a = t[r];
    if (i !== a && (!i || !a || !et(i, a, `keyImages`, nt))) return !1;
  }
  for (let t in e) n--;
  return n === 0;
}
function it() {
  let e = (0, E.useRef)(null),
    t = (0, E.useRef)(null);
  return A((n) => {
    let r = n.catalog;
    return (
      (r === e.current && t.current) ||
        ((e.current = r), (t.current && rt(t.current, r)) || (t.current = r)),
      t.current
    );
  });
}
function at(e) {
  return A((t) => t.catalog[e]);
}
var ot = [`librarySettings`],
  j = !1,
  st = 0,
  M = new Map();
function ct() {
  return j;
}
function lt() {
  (j = !1), M.clear();
}
function ut(e, t) {
  e(t), O.setQueryData(ot, (e) => e && { ...e, hiddenItems: t });
}
function dt(e, t) {
  f.getState().accountId === e.account &&
    ((j = !0),
    (e.inFlight.confirmed = t.includes(e.appId)),
    e.seq === st && ut(e.setHiddenItems, t));
}
function ft(e) {
  if (f.getState().accountId !== e.account) return;
  let t = y.getState().hiddenItems;
  if (
    (ut(
      e.setHiddenItems,
      e.inFlight.confirmed
        ? t.includes(e.appId)
          ? t
          : [...t, e.appId]
        : t.filter((t) => t !== e.appId),
    ),
    e.inFlight.latestSeq !== e.seq)
  )
    return;
  let n = l(e.game, A.getState().catalog[e.game.appId.itemId]);
  e.addToast(
    e.wasHidden
      ? e.t(`hidden.errors.unhideFailed`, { title: n })
      : e.t(`hidden.errors.hideFailed`, { title: n }),
    `error`,
  );
}
function pt(e) {
  e.inFlight.pending--,
    e.inFlight.pending === 0 && M.get(e.appId) === e.inFlight && M.delete(e.appId);
}
function mt() {
  let { t: e } = a(`library`),
    t = se((e) => e.addToast);
  return (0, E.useCallback)(
    (n, r) => {
      let i = h(n.appId);
      r && y.getState().endHiddenReveal();
      let { hiddenItems: a, setHiddenItems: o } = y.getState(),
        s = !r;
      ut(o, r ? (a.includes(i) ? a : [...a, i]) : a.filter((e) => e !== i));
      let c = ++st,
        l = f.getState().accountId,
        u = M.get(i),
        d =
          u !== void 0 && u.account === l
            ? u
            : { account: l, pending: 0, latestSeq: c, confirmed: s };
      M.set(i, d), d.pending++, (d.latestSeq = c);
      let p = {
        appId: i,
        game: n,
        wasHidden: s,
        seq: c,
        account: l,
        inFlight: d,
        setHiddenItems: o,
        addToast: t,
        t: e,
      };
      b(`set_library_item_hidden`, { hidden: r, appId: i })
        .then((e) => dt(p, e))
        .catch(() => ft(p))
        .finally(() => pt(p));
    },
    [t, e],
  );
}
function ht() {
  let e = mt();
  return (0, E.useCallback)(
    (t) => {
      let n = h(t.appId);
      e(t, !y.getState().hiddenItems.includes(n));
    },
    [e],
  );
}
function gt() {
  return (
    (0, E.useEffect)(() => () => y.getState().endHiddenReveal(), []),
    y((e) => e.revealHiddenForSearch)
  );
}
var _t = 500;
function vt(e) {
  return e in ye;
}
async function yt() {
  try {
    return { ok: !0, settings: Ct(await b(`get_library_settings`)) };
  } catch (e) {
    return (
      r(`warn`, `Library.SettingsLoadFailed`, `get_library_settings failed`, {
        ...m(e),
        context: { error: p(e) },
      }),
      { ok: !1 }
    );
  }
}
function bt(e) {
  return {
    installedOnly: e.installedOnly,
    keywordFilter: ``,
    sortOrder: e.sortOrder,
    viewMode: e.viewMode,
    platformFilters: e.platformFilters,
    genreFilters: e.genreFilters,
    featureFilters: e.featureFilters,
    showHiddenItems: e.showHiddenItems,
  };
}
function xt(e, t) {
  return (
    e.librarySettingsHydrated !== t.librarySettingsHydrated ||
    JSON.stringify(bt(e)) !== JSON.stringify(bt(t))
  );
}
async function St(e) {
  let t = bt(e);
  try {
    await b(`set_library_settings`, {
      settings: t,
      userInitiated: e.lastChangeOrigin !== `launcher`,
    });
  } catch (e) {
    r(`warn`, `Library.SettingsSaveFailed`, `set_library_settings failed`, {
      ...m(e),
      context: { error: p(e) },
    });
  }
}
function Ct(e) {
  let t = {};
  return (
    o(e.viewMode) && (t.viewMode = e.viewMode),
    vt(e.sortOrder) && (t.sortOrder = e.sortOrder),
    typeof e.installedOnly == `boolean` && (t.installedOnly = e.installedOnly),
    Array.isArray(e.platformFilters) &&
      e.platformFilters.every((e) => typeof e == `string`) &&
      ((t.platformFilters = e.platformFilters), (t.hasInitializedPlatformDefault = !0)),
    Array.isArray(e.genreFilters) &&
      e.genreFilters.every((e) => typeof e == `string`) &&
      (t.genreFilters = e.genreFilters),
    Array.isArray(e.featureFilters) &&
      e.featureFilters.every((e) => typeof e == `string`) &&
      (t.featureFilters = e.featureFilters),
    !ct() &&
      Array.isArray(e.hiddenItems) &&
      e.hiddenItems.every((e) => typeof e == `string`) &&
      (t.hiddenItems = e.hiddenItems),
    Array.isArray(e.hiddenExternalItems) &&
      e.hiddenExternalItems.every((e) => typeof e == `string`) &&
      (t.hiddenExternalItems = e.hiddenExternalItems),
    typeof e.showHiddenItems == `boolean` && (t.showHiddenItems = e.showHiddenItems),
    t
  );
}
function wt() {
  let e = f((e) => e.accountId),
    t = (0, E.useRef)(null),
    n = (0, E.useRef)(null),
    r = (0, E.useRef)(!1);
  (0, E.useEffect)(() => {
    lt(),
      y.getState().librarySettingsHydrated ||
        ((r.current = !0),
        yt().then((e) => {
          e.ok && y.setState({ ...e.settings, librarySettingsHydrated: !0 }), (r.current = !1);
        }));
  }, [e]),
    (0, E.useEffect)(() => {
      let i = y.subscribe((e, i) => {
        xt(e, i) &&
          (t.current && (clearTimeout(t.current), (t.current = null), (n.current = null)),
          r.current ||
            (e.librarySettingsHydrated &&
              ((n.current = e),
              (t.current = setTimeout(() => {
                (t.current = null), (n.current = null), St(e);
              }, _t)))));
      });
      return () => {
        i(), (t.current &&= (clearTimeout(t.current), null));
        let r = n.current;
        (n.current = null), r && f.getState().accountId === e && St(r);
      };
    }, [e]);
}
var N = {
    installed: [`bridge`, `installed`],
    recentlyPlayed: [`bridge`, `recentlyPlayed`],
    running: [`bridge`, `running`],
    diskSizes: [`bridge`, `diskSizes`],
  },
  P = { all: [`lastPlayed`] };
function Tt() {
  return new Promise((e) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => e());
    });
  });
}
function Et() {
  let { data: e } = v({
    queryKey: P.all,
    queryFn: async () => (await Tt(), b(`get_last_played`)),
    staleTime: 3e5,
    gcTime: 36e5,
  });
  return e;
}
var Dt = 21e3,
  Ot = 15e3,
  kt = 1,
  F = { request: null, phase: `idle`, resolvedRelationshipId: null, dismissed: !1 };
function I(e) {
  return {
    namespace: e.target.namespaceId,
    item: e.target.itemId ?? null,
    offer: e.target.offerId ?? null,
    acquisition: e.acquisition,
  };
}
var At = n((e, t) => ({
  ...F,
  filterSnapshot: null,
  requestFocus: (n) => {
    let i = t();
    i.request &&
      (i.phase === `pending` || i.phase === `timedOut`) &&
      r(`debug`, `Library.Focus.Cancelled`, `focus request replaced by a newer one`, {
        reason: `replaced`,
        trigger: i.request.trigger,
        context: I(i.request),
      });
    let a = Date.now(),
      o = {
        id: kt++,
        target: n.target,
        preview: n.preview ?? null,
        trigger: n.trigger,
        acquisition: n.acquisition,
        requestedAt: a,
        deadline: a + (n.acquisition ? Dt : Ot),
      };
    return (
      e({ request: o, phase: `pending`, resolvedRelationshipId: null, dismissed: !1 }),
      r(`debug`, `Library.Focus.Requested`, `library focus requested`, {
        trigger: o.trigger,
        context: { ...I(o), hasPreview: o.preview !== null },
      }),
      o.id
    );
  },
  resolve: (n, i) => {
    let { request: a, phase: o, resolvedRelationshipId: s, dismissed: c } = t();
    if (!a || a.id !== n || o === `idle` || (o === `resolved` && s === i)) return;
    let l = o === `timedOut`;
    e({ phase: `resolved`, resolvedRelationshipId: i }),
      r(`info`, `Library.Focus.Resolved`, `library focus resolved`, {
        trigger: a.trigger,
        duration_ms: Date.now() - a.requestedAt,
        result: l ? `late` : `ok`,
        context: { ...I(a), relationshipId: i, dismissed: c },
      });
  },
  timeout: (n) => {
    let { request: i, phase: a, dismissed: o } = t();
    if (!i || i.id !== n || a !== `pending`) return;
    let s = Date.now() - i.requestedAt;
    i.acquisition && o
      ? (e(F),
        r(`warn`, `Library.Focus.NotFound`, `acquired game did not arrive; giving up`, {
          trigger: i.trigger,
          duration_ms: s,
          reason: `no_arrival`,
          context: { ...I(i), dismissed: o },
        }))
      : i.acquisition
        ? (e({ phase: `timedOut` }),
          r(`warn`, `Library.Focus.TimedOut`, `acquired game not in the library yet`, {
            trigger: i.trigger,
            duration_ms: s,
            context: I(i),
          }))
        : (e(F),
          r(`warn`, `Library.Focus.NotFound`, `focused game not found in the library`, {
            trigger: i.trigger,
            duration_ms: s,
            reason: `deadline`,
            context: I(i),
          }));
  },
  cancel: (n) => {
    let { request: i, phase: a, dismissed: o } = t();
    i &&
      ((a !== `pending` && a !== `timedOut`) ||
        o ||
        r(`debug`, `Library.Focus.Cancelled`, `library focus cancelled`, {
          reason: n,
          trigger: i.trigger,
          duration_ms: Date.now() - i.requestedAt,
          context: { ...I(i), phase: a },
        }),
      e(F));
  },
  dismiss: (n) => {
    let { request: i, phase: a, dismissed: o } = t();
    !i?.acquisition || a !== `pending`
      ? t().cancel(n)
      : o ||
        (e({ dismissed: !0 }),
        r(`debug`, `Library.Focus.Cancelled`, `library focus dismissed; the game still lands`, {
          reason: n,
          trigger: i.trigger,
          duration_ms: Date.now() - i.requestedAt,
          context: { ...I(i), phase: a, dismissed: !0 },
        }));
  },
  clear: () => {
    t().request && e(F);
  },
  notShown: (n) => {
    let { request: i, resolvedRelationshipId: a } = t();
    i &&
      i.id === n &&
      (e(F),
      r(`warn`, `Library.Focus.NotFound`, `focused game has no row in the list; giving up`, {
        trigger: i.trigger,
        duration_ms: Date.now() - i.requestedAt,
        reason: `no_row`,
        context: { ...I(i), relationshipId: a },
      }));
  },
  recordFilterSnapshot: (t) => e((e) => ({ filterSnapshot: { ...e.filterSnapshot, ...t } })),
  takeFilterSnapshot: () => {
    let n = t().filterSnapshot;
    return n && e({ filterSnapshot: null }), n;
  },
  resetForAccountChange: () => {
    t().cancel(`account_changed`), t().filterSnapshot && e({ filterSnapshot: null });
  },
}));
function jt(e) {
  return e === `pending` || e === `timedOut`;
}
var L = Dt;
function Mt(e, t, n) {
  r(`warn`, `Library.Focus.OptimisticDropped`, `authoritative library lacks the bought game`, {
    reason: t,
    duration_ms: n - e.insertedAt,
    context: { relationshipId: e.item.relationshipId },
  });
}
var Nt = n((e, t) => ({
  entries: [],
  lastReconciled: null,
  insert: (n) => {
    n.baseline?.items.some((e) => e.relationshipId === n.item.relationshipId) ||
      (e((e) => ({
        entries: [
          ...e.entries.filter((e) => e.item.relationshipId !== n.item.relationshipId),
          { ...n, insertedAt: Date.now(), heldAbsent: !1 },
        ],
      })),
      setTimeout(() => t().settleHeld(), L),
      r(`debug`, `Library.Focus.OptimisticInserted`, `optimistic library entry inserted`, {
        context: { relationshipId: n.item.relationshipId },
      }));
  },
  reconcile: (n, i, a = Date.now()) => {
    let { entries: o, lastReconciled: s } = t();
    if (n === s || (e({ lastReconciled: n }), o.length === 0)) return;
    let c = new Set(n.items.map((e) => e.relationshipId)),
      l = [];
    for (let e of o) {
      if (e.accountId !== i) continue;
      if (n.fromCache || n === e.baseline) {
        l.push(e);
        continue;
      }
      let t = e.item.relationshipId;
      if (c.has(t)) continue;
      let o = a - e.insertedAt;
      o < L
        ? (r(`debug`, `Library.Focus.OptimisticHeld`, `refresh lacks the bought game; held`, {
            reason: `within_hold_window`,
            duration_ms: o,
            context: { relationshipId: t },
          }),
          l.push(e.heldAbsent ? e : { ...e, heldAbsent: !0 }))
        : Mt(e, `absent_from_refresh`, a);
    }
    (l.length !== o.length || l.some((e, t) => e !== o[t])) && e({ entries: l });
  },
  settleHeld: (n = Date.now()) => {
    let { entries: r } = t(),
      i = r.filter(
        (e) => !e.heldAbsent || n - e.insertedAt < L || (Mt(e, `absent_through_window`, n), !1),
      );
    i.length !== r.length && e({ entries: i });
  },
  clear: () => {
    (t().entries.length > 0 || t().lastReconciled) && e({ entries: [], lastReconciled: null });
  },
}));
function Pt(e, t, n) {
  let r = null;
  for (let i of n) {
    if (i.accountId !== t) continue;
    let n = i.item.relationshipId;
    (r ?? e).some((e) => e.relationshipId === n) || (r = [...(r ?? e), i.item]);
  }
  return r ?? e;
}
var R = [`globalAppSettings`];
function Ft() {
  return v({ queryKey: R, queryFn: () => b(`get_settings`), staleTime: 1 / 0, gcTime: 1 / 0 });
}
function It() {
  let e = ce();
  (0, E.useEffect)(() => {
    let t = null,
      n = !1,
      i = () => void e.invalidateQueries({ queryKey: R });
    return (
      (async () => {
        try {
          let e = await we.globalSettingsChangedEvent.listen(() => {
            r(`debug`, `Settings.SavedReread`, `settings saved, re-reading`), i();
          });
          if (n) {
            e();
            return;
          }
          (t = e), i();
        } catch (e) {
          r(`warn`, `Settings.ChangedListenerUnavailable`, `settings change listener unavailable`, {
            ...m(e),
          });
        }
      })(),
      () => {
        (n = !0), t?.();
      }
    );
  }, [e]);
}
var z = n()(
  be(
    (e, t) => ({
      titles: new Map(),
      busy: new Set(),
      awaiting: new Set(),
      hydrated: !1,
      setTitles: (t) => e({ titles: new Map(Object.entries(t)), hydrated: !0 }),
      upsertTitle: (t, n) =>
        e((e) => {
          let r = new Map(e.titles);
          return r.set(t, n), { titles: r };
        }),
      beginRequest: (n) => {
        let { busy: r, awaiting: i } = t();
        return r.has(n) || i.has(n)
          ? !1
          : (e((e) => {
              let t = new Set(e.busy);
              return t.add(n), { busy: t };
            }),
            !0);
      },
      endRequest: (t) =>
        e((e) => {
          if (!e.busy.has(t)) return e;
          let n = new Set(e.busy);
          return n.delete(t), { busy: n };
        }),
      beginAwaiting: (t) =>
        e((e) => {
          if (e.awaiting.has(t)) return e;
          let n = new Set(e.awaiting);
          return n.add(t), { awaiting: n };
        }),
      endAwaiting: (t) =>
        e((e) => {
          if (!e.awaiting.has(t)) return e;
          let n = new Set(e.awaiting);
          return n.delete(t), { awaiting: n };
        }),
      reset: () => e({ titles: new Map(), busy: new Set(), awaiting: new Set(), hydrated: !1 }),
    }),
    { name: `partner-title-store` },
  ),
);
function Lt(e) {
  return z((t) => t.titles.get(e));
}
function Rt(e) {
  return z((t) => t.busy.has(e));
}
function zt(e) {
  return z((t) => t.awaiting.has(e));
}
function Bt() {
  return z((e) => e.awaiting.size > 0);
}
function Vt() {
  return z((e) => {
    for (let t of e.titles.values()) if (t.accountLinkRequired) return !0;
    return !1;
  });
}
function Ht(e) {
  return z.getState().titles.get(e);
}
function Ut() {
  return [...z.getState().awaiting];
}
function Wt(e) {
  return e.platformSupported && !e.stateUndeterminable && e.clientPresent && e.gameInstalled;
}
var B = `
`;
function Gt(e) {
  let t = [];
  for (let [n, r] of e.titles) Wt(r) && t.push(n);
  return t.sort().join(B);
}
function Kt(e) {
  return [...e.titles.keys()].sort().join(B);
}
function qt(e) {
  return e ? e.split(B) : [];
}
function Jt(e) {
  return qt(e);
}
function Yt(e) {
  return qt(e);
}
var Xt = [`refused`, `unauthorized`];
function Zt(e) {
  return Xt.includes(e);
}
var V = n()(
    be(
      (e) => ({
        statuses: new Map(),
        failureReasons: new Map(),
        pending: new Set(),
        mergeEntries: (t) =>
          e((e) => {
            if (t.length === 0) return e;
            let n = new Map(e.statuses),
              r = new Map(e.failureReasons),
              i = new Set(e.pending);
            for (let e of t) {
              let t = h(e.appId);
              n.set(t, e.status),
                e.status === `notEstablished` && e.reason !== null
                  ? r.set(t, e.reason)
                  : r.delete(t),
                i.delete(t);
            }
            return { statuses: n, failureReasons: r, pending: i };
          }),
        setIncompatibleIds: (t) =>
          e((e) => {
            if (t.length === 0) return e;
            let n = new Map(e.statuses);
            for (let e of t) n.set(e, `incompatible`);
            return { statuses: n };
          }),
        setAvailabilityFailures: (t) =>
          e((e) => {
            if (t.length === 0) return e;
            let n = new Map(e.statuses),
              r = new Map(e.failureReasons);
            for (let { key: e, reason: i } of t)
              n.get(e) !== `incompatible` && (n.set(e, `notEstablished`), r.set(e, i));
            return { statuses: n, failureReasons: r };
          }),
        setPending: (t) =>
          e((e) => {
            let n = new Set(t);
            if (!t.some((t) => e.statuses.has(t) || e.failureReasons.has(t))) return { pending: n };
            let r = new Map(e.statuses),
              i = new Map(e.failureReasons);
            for (let e of t) r.delete(e), i.delete(e);
            return { pending: n, statuses: r, failureReasons: i };
          }),
        reset: () => e({ statuses: new Map(), failureReasons: new Map(), pending: new Set() }),
      }),
      { name: `platform-availability-store` },
    ),
  ),
  Qt = `
`;
function $t(e) {
  let t = [];
  for (let [n, r] of e.statuses) r === `incompatible` && t.push(n);
  return t.sort().join(Qt);
}
function en(e) {
  return e ? e.split(Qt) : [];
}
function tn(e) {
  return V((t) => {
    if (t.statuses.get(e) === `incompatible`) return `incompatible`;
    let n = t.failureReasons.get(e);
    return n === void 0 ? (t.pending.has(e) ? `pending` : `none`) : Zt(n) ? n : `unresolved`;
  });
}
var H = !1,
  U = !1;
function nn() {
  H = !1;
}
function rn() {
  U = !1;
}
var W = () => H || U;
function an(e, t) {
  W() &&
    t(() => {
      W() && e.refetchQueries({ queryKey: G, exact: !0 });
    });
}
function on(e, t) {
  let n = e.getQueryState(G);
  n?.status !== `error` || n.data !== void 0 || n.fetchStatus === `fetching`
    ? r(`debug`, `Library.RecoveryRefetchSkipped`, `library bundle recovery refetch skipped`, {
        context: {
          trigger: t,
          status: n?.status ?? `missing`,
          hasData: n?.data !== void 0,
          fetchStatus: n?.fetchStatus ?? `idle`,
        },
      })
    : (r(
        `info`,
        `Library.RecoveryRefetchTriggered`,
        `library bundle recovery refetch triggered after slow restore`,
        { context: { trigger: t } },
      ),
      e.refetchQueries({ queryKey: G, exact: !0 }));
}
var G = [`library-bundle`],
  sn = () => b(`get_installed_games`),
  cn = new WeakSet();
function ln(e) {
  cn.has(e) ||
    (cn.add(e),
    e.setQueryDefaults(G, { queryFn: hn }),
    e.setQueryDefaults(N.installed, { queryFn: sn }));
}
function un(e, t) {
  if (!e || e.accountId !== t.accountId) return t.library.items;
  let n = e.library.items,
    r = t.library.items;
  return n.length === 0 ? r : r.length < n.length ? n : r;
}
function dn(e) {
  let { catalog: t, outOfBand: n } = A.getState(),
    r = {};
  for (let { appId: i } of e) {
    let e = t[i.itemId];
    e && !(i.itemId in n) && !k(e.namespace) && (r[i.itemId] = e);
  }
  return r;
}
function fn(e, t, n, r, i) {
  return !i.toLowerCase().startsWith(`en`) ||
    (e !== void 0 && e.accountId === t.accountId && e.library.items.length !== 0) ||
    t.library.fromCache === !0 ||
    n.length === 0
    ? !1
    : n.some((e) => !r[e.appId.itemId]);
}
var pn;
function mn(e, t) {
  ln(e), (window.__BOOTSTRAP_PROMISE__ = void 0);
  let n = e.getQueryData(G);
  n !== void 0 &&
    n.accountId !== t.accountId &&
    (y.getState().setLibraryAuthoritativeReceived(!1),
    y.getState().setLibraryRefreshFailed(!1),
    y.getState().setCatalogAuthoritativeReceived(!1),
    y.getState().resetColdCatalogHold(),
    z.getState().reset());
  let r = un(n, t),
    a = n !== void 0 && r === n.library.items,
    o = a
      ? H && !t.catalogIsSlim
        ? { ...n.catalog, ...t.catalog }
        : { ...t.catalog, ...n.catalog }
      : n === void 0
        ? { ...dn(t.library.items), ...t.catalog }
        : t.catalog;
  t.catalogIsSlim
    ? ((H = !0), (U = !0))
    : (Object.keys(t.catalog).length > 0 && (H = !1), a || (U = !1));
  let s = a
    ? { ...t, library: { ...n.library }, catalog: o }
    : o === t.catalog
      ? t
      : { ...t, catalog: o };
  a || Nt.getState().reconcile(t.library, t.accountId), e.setQueryData(G, s);
  let c = e.getQueryData(G)?.catalog ?? o;
  A.getState().setCatalog(c), Se.getState().setAllProductStates(t.productStates);
  let l = V.getState();
  if (
    (t.accountId !== pn && (l.reset(), (pn = t.accountId)),
    l.setPending((t.pendingOnPlatform ?? []).map(h)),
    l.setIncompatibleIds((t.incompatibleOnPlatform ?? []).map(h)),
    l.setAvailabilityFailures(
      (t.availabilityFailures ?? []).map(({ appId: e, reason: t }) => ({ key: h(e), reason: t })),
    ),
    !y.getState().librarySettingsHydrated)
  ) {
    let e = Ct(t.librarySettings);
    y.setState({ ...e, librarySettingsHydrated: !0 });
  }
  t.collections.length > 0 && e.setQueryData(Ce.all(t.accountId), t.collections),
    t.externalGames?.length &&
      e.getQueryData(D.games) === void 0 &&
      (e.setQueryData(D.games, t.externalGames),
      e.invalidateQueries({ queryKey: D.games, exact: !0 })),
    e.setQueryData(N.installed, t.installedGames),
    e.getQueryData(R) === void 0 && e.setQueryData(R, t.globalAppSettings);
  let u = n === void 0 || n.accountId !== t.accountId;
  return (
    u && xe(`library-data-loaded`),
    u && t.recentlyPlayed && e.setQueryData(N.recentlyPlayed, t.recentlyPlayed),
    u && t.lastPlayed && e.setQueryData(P.all, t.lastPlayed),
    fn(n, t, r, o, i.language ?? ``) && y.getState().armColdCatalogHold(),
    s
  );
}
async function hn() {
  let e = window,
    t = e.__BOOTSTRAP_PROMISE__,
    n;
  if (t) {
    e.__BOOTSTRAP_PROMISE__ = void 0;
    try {
      n = await t;
    } catch {
      n = await b(`get_library_full_bundle`);
    }
  } else n = await b(`get_library_full_bundle`);
  return mn(O, n);
}
var gn = 18e5,
  _n = {
    queryKey: G,
    queryFn: hn,
    staleTime: 3e5,
    gcTime: 36e5,
    networkMode: `offlineFirst`,
    refetchOnWindowFocus: (e) => W() || Date.now() - e.state.dataUpdatedAt > gn,
  },
  vn = `4fe75bbc5a674f4f9b356b5c90567da5`,
  yn = `egs.library.internal_backend`;
function K(e) {
  return he(e, yn)?.toLowerCase() === `false`;
}
function q(e, t) {
  return e.namespaceId !== `fn` ||
    e.itemId === `4fe75bbc5a674f4f9b356b5c90567da5` ||
    !t ||
    t.entitlementType !== `EXECUTABLE`
    ? !1
    : t.categories.some((e) => e.path === `games`) && !K(t);
}
function bn(e, t) {
  return !t || !ee(e) ? !1 : q({ namespaceId: t.namespace, itemId: t.id, appName: `` }, t);
}
function xn(e, t) {
  return q(e, t[e.itemId]);
}
function Sn(e, t) {
  return xn(e.appId, t);
}
var Cn = {
  prod: `product-framework-admin-website-prod.ol.epicgames.net`,
  gamedev: `product-framework-admin-website-gd.ol.epicgames.net`,
  ci: `product-framework-admin-website-ci.ol.epicgames.net`,
};
function wn(e, t, n) {
  let r = new URL(`https://${Cn[e]}`);
  return (
    (r.pathname = `/store/all/product/all/sandbox/${encodeURIComponent(t)}/items/${encodeURIComponent(n)}`),
    r.toString()
  );
}
var J = {
    all: [`selectiveDownload`],
    game: (e) => [`selectiveDownload`, e.namespaceId, e.itemId, e.appName],
  },
  Y = {
    all: [`manifestInfo`],
    game: (e, t) =>
      t && t.length > 0
        ? [`manifestInfo`, e.namespaceId, e.itemId, e.appName, JSON.stringify([...t].sort())]
        : [`manifestInfo`, e.namespaceId, e.itemId, e.appName],
  },
  X = 18e5,
  Tn = 36e5;
function En(e, t) {
  let { purpose: n } = t;
  return v({
    queryKey: J.game(e),
    queryFn: () => b(`get_selective_download_info`, { appId: e, purpose: n }),
    staleTime: X,
    gcTime: Tn,
    networkMode: `offlineFirst`,
    enabled: t.enabled ?? !0,
    retry: Z,
  });
}
var Z = !1;
function Dn(e, t) {
  let { selectedTags: n, purpose: r } = t;
  return v({
    queryKey: Y.game(e, n),
    queryFn: () =>
      b(`get_manifest_info`, {
        appId: e,
        selectedTags: n && n.length > 0 ? [...n] : null,
        purpose: r,
      }),
    staleTime: X,
    gcTime: Tn,
    networkMode: `offlineFirst`,
    enabled: t.enabled ?? !0,
    retry: Z,
  });
}
var Q = new Set();
function On(e, t, n) {
  let r = h(t);
  if (Q.has(r)) return;
  let i = An(e, J.game(t), () => b(`get_selective_download_info`, { appId: t, purpose: n }));
  i !== null &&
    (Q.add(r),
    e
      .prefetchQuery({ queryKey: J.game(t), queryFn: i.queryFn, staleTime: X, retry: Z })
      .then(() => {
        if (i.failed()) {
          Q.delete(r);
          return;
        }
        let a = e.getQueryData(J.game(t));
        (a?.components && a.components.length !== 0) || kn(e, t, n);
      }));
}
var $ = new Set();
function kn(e, t, n) {
  let r = h(t);
  if ($.has(r)) return;
  let i = An(e, Y.game(t), () =>
    b(`get_manifest_info`, { appId: t, selectedTags: null, purpose: n }),
  );
  i !== null &&
    ($.add(r),
    e
      .prefetchQuery({ queryKey: Y.game(t), queryFn: i.queryFn, staleTime: X, retry: Z })
      .then(() => {
        i.failed() && $.delete(r);
      }));
}
function An(e, t, n) {
  if (e.getQueryCache().find({ queryKey: t, exact: !0 })?.isActive()) return null;
  let r = !1;
  return {
    queryFn: () => ((r = !0), n()),
    failed: () =>
      e.getQueryState(t)?.status === `error` &&
      (r && e.refetchQueries({ queryKey: t, exact: !0, type: `active` }), !0),
  };
}
function jn() {
  Q.clear(), $.clear();
}
var Mn = new Map(),
  Nn = new Set();
function Pn(e, t) {
  let n = Mn.get(e) ?? t ?? null;
  return {
    sourceUrl: e,
    localUrl: n?.localUrl ?? null,
    palette: n?.palette.length ? n.palette : null,
  };
}
function Fn(e, t, n) {
  let r = t?.namespace ?? e.namespaceId;
  if (r !== `fn` || e.itemId === `4fe75bbc5a674f4f9b356b5c90567da5`) return r;
  if (!t || q(e, t) || K(t)) return null;
  if (!ee(t)) return r;
  let i = t.mainGameItem?.id;
  return !i || i === `4fe75bbc5a674f4f9b356b5c90567da5` ? r : !n || bn(t, n) || K(n) ? null : r;
}
function In(e, t, n) {
  let r = ae(e);
  if (r && (r.width ?? 0) >= 1920) return Pn(r.url, r.heroCopy);
  if (!n)
    return t?.landscapeUrl
      ? Pn(t.landscapeUrl, t.landscapeHeroCopy)
      : r
        ? Pn(r.url, r.heroCopy)
        : null;
}
function Ln(e) {
  Mn.has(e) ||
    Nn.has(e) ||
    (Nn.add(e),
    x
      .cacheDetailHero(e)
      .then((t) => {
        t.status === `ok`
          ? Mn.set(e, t.data)
          : r(`debug`, `Library.DetailHeroStoreFailed`, `detail hero store failed`, {
              ...m(t.error),
              context: { error: p(t.error) },
            });
      })
      .catch((e) =>
        r(`debug`, `Library.DetailHeroStoreFailed`, `detail hero store failed`, {
          ...m(e),
          context: { error: p(e) },
        }),
      )
      .finally(() => Nn.delete(e)));
}
function Rn(e) {
  let t = !1,
    n = new Image();
  return (
    (n.decoding = `async`),
    (n.onload = () => {
      t || Ln(e);
    }),
    (n.src = e),
    () => {
      (t = !0), (n.onload = null);
    }
  );
}
var zn = { all: [`storeProductArt`], namespace: (e, t) => [`storeProductArt`, e, t] },
  Bn = 6048e5;
function Vn(e, t) {
  return {
    queryKey: zn.namespace(e, t ?? ``),
    queryFn: async () => {
      let e = await x.getStoreProductArt(t);
      return e.status === `error`
        ? (r(`warn`, `Library.StoreArtReadFailed`, `read failed; art will be omitted`, {
            ...m(e.error),
            context: { err: p(e.error) },
          }),
          null)
        : e.data;
    },
    staleTime: Bn,
    gcTime: Bn,
    retry: !1,
    networkMode: `offlineFirst`,
  };
}
function Hn(e) {
  let { i18n: t } = a();
  return v({ ...Vn(t.language, e), enabled: !!e });
}
async function Un(e, t, n, r, i) {
  let a = Fn(n, r, i),
    o = In(r, a ? await e.fetchQuery(Vn(t, a)).catch(() => null) : null, !1);
  o && !o.localUrl && Ln(o.sourceUrl);
}
var Wn = { all: [`launchArgsPreview`] };
function Gn(e, t, n) {
  return v({
    queryKey: [...Wn.all, h(e), ...t],
    queryFn: async () => {
      let t = await x.previewLaunchArgs(e);
      return t.status === `error`
        ? (r(`warn`, `Library.LaunchArgsPreviewFailed`, `preview failed; hiding it`, {
            ...m(t.error),
            context: { err: p(t.error) },
          }),
          null)
        : t.data;
    },
    enabled: n,
  });
}
export {
  jt as $,
  mn as A,
  Ee as At,
  Yt as B,
  sn as C,
  Ie as Ct,
  rn as D,
  Pe as Dt,
  nn as E,
  ze as Et,
  Ut as F,
  Rt as G,
  Bt as H,
  Ht as I,
  R as J,
  Lt as K,
  Wt as L,
  en as M,
  C as Mt,
  tn as N,
  on as O,
  Le as Ot,
  V as P,
  Nt as Q,
  Jt as R,
  W as S,
  Ne as St,
  _n as T,
  Ve as Tt,
  Vt as U,
  Kt as V,
  zt as W,
  It as X,
  Ft as Y,
  Pt as Z,
  Sn as _,
  D as _t,
  Hn as a,
  ot as at,
  q as b,
  Re as bt,
  Rn as c,
  ht as ct,
  On as d,
  it as dt,
  At as et,
  jn as f,
  A as ft,
  vn as g,
  O as gt,
  En as h,
  Qe as ht,
  zn as i,
  wt as it,
  $t as j,
  De as jt,
  an as k,
  je as kt,
  X as l,
  $e as lt,
  Dn as m,
  k as mt,
  Gn as n,
  Et as nt,
  In as o,
  gt as ot,
  J as p,
  Ze as pt,
  z as q,
  Un as r,
  N as rt,
  Fn as s,
  mt as st,
  Wn as t,
  P as tt,
  Y as u,
  at as ut,
  bn as v,
  Ge as vt,
  G as w,
  Fe as wt,
  wn as x,
  He as xt,
  xn as y,
  We as yt,
  Gt as z,
};
//# sourceMappingURL=useLaunchArgsPreview.js.map
