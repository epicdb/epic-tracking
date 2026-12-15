import { r as e } from "./rolldown-runtime.js";
import { S as t, c as n, i as r, o as i } from "./global.js";
import { B as a, n as o } from "./EdsViewModeSelect.js";
import {
  At as s,
  C as c,
  Ct as l,
  Dt as u,
  Et as d,
  F as f,
  Ft as p,
  It as m,
  L as ee,
  M as h,
  Mt as te,
  Nt as ne,
  Ot as re,
  Pt as ie,
  St as ae,
  T as oe,
  Tt as se,
  _t as ce,
  bt as le,
  d as ue,
  dt as de,
  et as g,
  ft as fe,
  gt as _,
  ht as pe,
  j as me,
  mt as he,
  vt as ge,
  xt as _e,
  y as ve,
  yt as ye,
} from "./notificationStore.js";
import { T as be, j as xe, k as v, n as y, y as Se } from "./ipc.js";
import { o as Ce, u as we } from "./productStateStore.js";
import { n as b, r as Te } from "./bindings.js";
import { n as x } from "./unwrapResult.js";
function S(e) {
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
              ce(
                e,
                () => t.signal,
                () => (n = !0),
              );
            },
            u = le(t.options, t.fetchOptions),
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
                c = i ? ye : ge;
              return { pages: c(e.pages, o, s), pageParams: c(e.pageParams, r, s) };
            };
          if (i && a.length) {
            let e = i === `backward`,
              t = e ? Ee : C,
              n = { pages: a, pageParams: o };
            s = await d(n, t(r, n), e);
          } else {
            let t = e ?? a.length;
            do {
              let e = c === 0 ? (o[0] ?? r.initialPageParam) : C(r, s);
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
function C(e, { pages: t, pageParams: n }) {
  let r = t.length - 1;
  return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0;
}
function Ee(e, { pages: t, pageParams: n }) {
  return t.length > 0 ? e.getPreviousPageParam?.(t[0], t, n[0], n) : void 0;
}
function De(e, t) {
  return t ? C(e, t) != null : !1;
}
function Oe(e, t) {
  return !t || !e.getPreviousPageParam ? !1 : Ee(e, t) != null;
}
var ke = class extends ie {
  constructor(e = {}) {
    super(), (this.config = e), (this.#e = new Set()), (this.#t = new Map()), (this.#n = 0);
  }
  #e;
  #t;
  #n;
  build(e, t, n) {
    let r = new fe({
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
    let t = w(e);
    if (typeof t == `string`) {
      let n = this.#t.get(t);
      n ? n.push(e) : this.#t.set(t, [e]);
    }
    this.notify({ type: `added`, mutation: e });
  }
  remove(e) {
    if (this.#e.delete(e)) {
      let t = w(e);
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
    let t = w(e);
    if (typeof t == `string`) {
      let n = this.#t.get(t)?.find((e) => e.state.status === `pending`);
      return !n || n === e;
    }
    return !0;
  }
  runNext(e) {
    let t = w(e);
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
    return this.getAll().find((e) => se(t, e));
  }
  findAll(e = {}) {
    return this.getAll().filter((t) => se(e, t));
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
    return _.batch(() => Promise.all(e.map((e) => e.continue().catch(u))));
  }
};
function w(e) {
  return e.options.scope?.id;
}
var Ae = class extends ie {
    constructor(e = {}) {
      super(), (this.config = e), (this.#e = new Map());
    }
    #e;
    build(e, t, n) {
      let r = t.queryKey,
        i = t.queryHash ?? l(r, t),
        a = this.get(i);
      return (
        a ||
          ((a = new he({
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
      return this.getAll().find((e) => d(t, e));
    }
    findAll(e = {}) {
      let t = this.getAll();
      return Object.keys(e).length > 0 ? t.filter((t) => d(e, t)) : t;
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
  je = class {
    #e;
    #t;
    #n;
    #r;
    #i;
    #a;
    #o;
    #s;
    constructor(e = {}) {
      (this.#e = e.queryCache || new Ae()),
        (this.#t = e.mutationCache || new ke()),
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
          (this.#s = pe.subscribe(async (e) => {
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
        : (e.revalidateIfStale && n.isStaleByTime(s(t.staleTime, n)) && this.prefetchQuery(t),
          Promise.resolve(r));
    }
    getQueriesData(e) {
      return this.#e.findAll(e).map(({ queryKey: e, state: t }) => [e, t.data]);
    }
    setQueryData(e, t, n) {
      let r = this.defaultQueryOptions({ queryKey: e }),
        i = this.#e.get(r.queryHash)?.state.data,
        a = _e(t, i);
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
      return Promise.all(r).then(u).catch(u);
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
                n.throwOnError || (t = t.catch(u)),
                e.state.fetchStatus === `paused` ? Promise.resolve() : t
              );
            }),
        );
      return Promise.all(r).then(u);
    }
    fetchQuery(e) {
      let t = this.defaultQueryOptions(e);
      t.retry === void 0 && (t.retry = !1);
      let n = this.#e.build(this, t);
      return n.isStaleByTime(s(t.staleTime, n)) ? n.fetch(t) : Promise.resolve(n.state.data);
    }
    prefetchQuery(e) {
      return this.fetchQuery(e).then(u).catch(u);
    }
    fetchInfiniteQuery(e) {
      return (e.behavior = S(e.pages)), this.fetchQuery(e);
    }
    prefetchInfiniteQuery(e) {
      return this.fetchInfiniteQuery(e).then(u).catch(u);
    }
    ensureInfiniteQueryData(e) {
      return (e.behavior = S(e.pages)), this.ensureQueryData(e);
    }
    resumePausedMutations() {
      return pe.isOnline() ? this.#t.resumePausedMutations() : Promise.resolve();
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
      this.#r.set(ae(e), { queryKey: e, defaultOptions: t });
    }
    getQueryDefaults(e) {
      let t = [...this.#r.values()],
        n = {};
      return (
        t.forEach((t) => {
          re(e, t.queryKey) && Object.assign(n, t.defaultOptions);
        }),
        n
      );
    }
    setMutationDefaults(e, t) {
      this.#i.set(ae(e), { mutationKey: e, defaultOptions: t });
    }
    getMutationDefaults(e) {
      let t = [...this.#i.values()],
        n = {};
      return (
        t.forEach((t) => {
          re(e, t.mutationKey) && Object.assign(n, t.defaultOptions);
        }),
        n
      );
    }
    defaultQueryOptions(e) {
      if (e._defaulted) return e;
      let t = { ...this.#n.queries, ...this.getQueryDefaults(e.queryKey), ...e, _defaulted: !0 };
      return (
        (t.queryHash ||= l(t.queryKey, t)),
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
function T(e) {
  let t = e?.();
  t instanceof Promise &&
    t.then(void 0, (e) => {
      n(`debug`, `App.EventUnlistenFailed`, `unlisten failed: ${p(e)}`, m(e));
    });
}
async function Me() {
  return x(await b.getExternalLibrary());
}
async function Ne() {
  return x(await b.getExternalSourceStates());
}
async function Pe(e, t) {
  return x(await b.setExternalSourceEnabled(e, t));
}
async function Fe(e) {
  x(await b.launchExternalGame(e));
}
async function Ie(e) {
  return x(await b.hideExternalItem(e));
}
async function Le(e) {
  return x(await b.unhideExternalItem(e));
}
async function Re(e) {
  return x(await b.addManualApplication(e));
}
async function ze(e) {
  x(await b.removeManualApplication(e));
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
  return ee(e) ? (Be.get(e.code) ?? null) : null;
}
async function He(e, t) {
  return x(await b.getExternalGameMetadata(e, t));
}
function Ue(e) {
  return Te.externalLibraryUpdatedEvent.listen(() => e());
}
var E = e(t(), 1),
  D = {
    all: [`externalLibrary`],
    games: [`externalLibrary`, `games`],
    sourceStates: [`externalLibrary`, `sourceStates`],
  };
function We() {
  let e = de();
  (0, E.useEffect)(() => {
    let t,
      n = !1,
      r = () => {
        e.invalidateQueries({ queryKey: D.all });
      };
    return (
      Ue(r).then((e) => {
        n ? T(e) : ((t = e), r());
      }),
      () => {
        (n = !0), T(t);
      }
    );
  }, [e]);
}
function Ge() {
  return g({ queryKey: D.games, queryFn: Me, staleTime: 1 / 0 });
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
function Ye(e, t, r, i) {
  let a = { key: r, error: p(i) };
  ee(i)
    ? n(`warn`, e, `${t} failed (backend already reported it)`, { ...m(i), context: a })
    : n(`error`, e, `${t} failed`, { context: a });
}
var Xe = new je({
    queryCache: new Ae({
      onError: (e, t) => {
        Je(t.meta) || Ye(`Query.FetchFailed`, `query`, Ke(t.queryKey), e);
      },
    }),
    mutationCache: new ke({
      onError: (e, t, n, r) => {
        Je(r.meta) || Ye(`Query.MutationFailed`, `mutation`, Ke(r.options.mutationKey), e);
      },
    }),
    defaultOptions: {
      queries: { staleTime: 0, gcTime: 864e5, retry: 2, refetchOnWindowFocus: !0 },
    },
  }),
  Ze = { poodle: `Twinmotion`, ecc92c9d225843f5827847052fb9f5f3: `RealityScan` };
function Qe(e) {
  return e in Ze;
}
function $e(e) {
  return Ze[e] ?? null;
}
function et(e) {
  return e === `ue` || Qe(e);
}
var O = r((e) => ({
  catalog: {},
  outOfBand: {},
  setCatalog: (t, n) =>
    e((e) => {
      if (n?.partial) return { catalog: { ...e.catalog, ...t } };
      let r = {};
      for (let t in e.catalog) {
        let n = e.catalog[t];
        n && et(n.namespace) && (r[t] = n);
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
function tt() {
  return g({ ..._n, select: (e) => e.catalog });
}
function nt(e, t, n, r) {
  let i = Object.keys(e);
  if (i.length !== Object.keys(t).length) return !1;
  for (let a of i) if (e[a] !== t[a] && (a !== n || !r(e[n], t[n]))) return !1;
  return !0;
}
var rt = () => !0;
function it(e, t) {
  return e.length === t.length && e.every((e, n) => nt(e, t[n], `localUrl`, rt));
}
function at(e, t) {
  let n = 0;
  for (let r in t) {
    n++;
    let i = e[r],
      a = t[r];
    if (i !== a && (!i || !a || !nt(i, a, `keyImages`, it))) return !1;
  }
  for (let t in e) n--;
  return n === 0;
}
function ot() {
  let e = (0, E.useRef)(null),
    t = (0, E.useRef)(null);
  return O((n) => {
    let r = n.catalog;
    return (
      (r === e.current && t.current) ||
        ((e.current = r), (t.current && at(t.current, r)) || (t.current = r)),
      t.current
    );
  });
}
function st(e) {
  return O((t) => t.catalog[e]);
}
var ct = [`librarySettings`],
  k = !1,
  lt = 0,
  A = new Map();
function ut() {
  return k;
}
function dt() {
  (k = !1), A.clear();
}
function j(e, t) {
  e(t), Xe.setQueryData(ct, (e) => e && { ...e, hiddenItems: t });
}
function ft(e, t) {
  f.getState().accountId === e.account &&
    ((k = !0),
    (e.inFlight.confirmed = t.includes(e.appId)),
    e.seq === lt && j(e.setHiddenItems, t));
}
function pt(e) {
  if (f.getState().accountId !== e.account) return;
  let t = v.getState().hiddenItems;
  if (
    (j(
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
  let n = oe(e.game, O.getState().catalog[e.game.appId.itemId]);
  e.addToast(
    e.wasHidden
      ? e.t(`hidden.errors.unhideFailed`, { title: n })
      : e.t(`hidden.errors.hideFailed`, { title: n }),
    `error`,
  );
}
function mt(e) {
  e.inFlight.pending--,
    e.inFlight.pending === 0 && A.get(e.appId) === e.inFlight && A.delete(e.appId);
}
function ht() {
  let { t: e } = a(`library`),
    t = ue((e) => e.addToast);
  return (0, E.useCallback)(
    (n, r) => {
      let i = h(n.appId);
      r && v.getState().endHiddenReveal();
      let { hiddenItems: a, setHiddenItems: o } = v.getState(),
        s = !r;
      j(o, r ? (a.includes(i) ? a : [...a, i]) : a.filter((e) => e !== i));
      let c = ++lt,
        l = f.getState().accountId,
        u = A.get(i),
        d =
          u !== void 0 && u.account === l
            ? u
            : { account: l, pending: 0, latestSeq: c, confirmed: s };
      A.set(i, d), d.pending++, (d.latestSeq = c);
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
      y(`set_library_item_hidden`, { hidden: r, appId: i })
        .then((e) => ft(p, e))
        .catch(() => pt(p))
        .finally(() => mt(p));
    },
    [t, e],
  );
}
function gt() {
  let e = ht();
  return (0, E.useCallback)(
    (t) => {
      let n = h(t.appId);
      e(t, !v.getState().hiddenItems.includes(n));
    },
    [e],
  );
}
function _t() {
  return (
    (0, E.useEffect)(() => () => v.getState().endHiddenReveal(), []),
    v((e) => e.revealHiddenForSearch)
  );
}
var vt = 500;
function yt(e) {
  return e in be;
}
async function bt() {
  try {
    return { ok: !0, settings: Ct(await y(`get_library_settings`)) };
  } catch (e) {
    return (
      n(`warn`, `Library.SettingsLoadFailed`, `get_library_settings failed`, {
        ...m(e),
        context: { error: p(e) },
      }),
      { ok: !1 }
    );
  }
}
function M(e) {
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
    JSON.stringify(M(e)) !== JSON.stringify(M(t))
  );
}
async function St(e) {
  let t = M(e);
  try {
    await y(`set_library_settings`, {
      settings: t,
      userInitiated: e.lastChangeOrigin !== `launcher`,
    });
  } catch (e) {
    n(`warn`, `Library.SettingsSaveFailed`, `set_library_settings failed`, {
      ...m(e),
      context: { error: p(e) },
    });
  }
}
function Ct(e) {
  let t = {};
  return (
    o(e.viewMode) && (t.viewMode = e.viewMode),
    yt(e.sortOrder) && (t.sortOrder = e.sortOrder),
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
    !ut() &&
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
    dt(),
      v.getState().librarySettingsHydrated ||
        ((r.current = !0),
        bt().then((e) => {
          e.ok && v.setState({ ...e.settings, librarySettingsHydrated: !0 }), (r.current = !1);
        }));
  }, [e]),
    (0, E.useEffect)(() => {
      let i = v.subscribe((e, i) => {
        xt(e, i) &&
          (t.current && (clearTimeout(t.current), (t.current = null), (n.current = null)),
          r.current ||
            (e.librarySettingsHydrated &&
              ((n.current = e),
              (t.current = setTimeout(() => {
                (t.current = null), (n.current = null), St(e);
              }, vt)))));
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
  let { data: e } = g({
    queryKey: P.all,
    queryFn: async () => (await Tt(), y(`get_last_played`)),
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
var At = r((e, t) => ({
  ...F,
  filterSnapshot: null,
  requestFocus: (r) => {
    let i = t();
    i.request &&
      (i.phase === `pending` || i.phase === `timedOut`) &&
      n(`debug`, `Library.Focus.Cancelled`, `focus request replaced by a newer one`, {
        reason: `replaced`,
        trigger: i.request.trigger,
        context: I(i.request),
      });
    let a = Date.now(),
      o = {
        id: kt++,
        target: r.target,
        preview: r.preview ?? null,
        trigger: r.trigger,
        acquisition: r.acquisition,
        requestedAt: a,
        deadline: a + (r.acquisition ? Dt : Ot),
      };
    return (
      e({ request: o, phase: `pending`, resolvedRelationshipId: null, dismissed: !1 }),
      n(`debug`, `Library.Focus.Requested`, `library focus requested`, {
        trigger: o.trigger,
        context: { ...I(o), hasPreview: o.preview !== null },
      }),
      o.id
    );
  },
  resolve: (r, i) => {
    let { request: a, phase: o, resolvedRelationshipId: s, dismissed: c } = t();
    if (!a || a.id !== r || o === `idle` || (o === `resolved` && s === i)) return;
    let l = o === `timedOut`;
    e({ phase: `resolved`, resolvedRelationshipId: i }),
      n(`info`, `Library.Focus.Resolved`, `library focus resolved`, {
        trigger: a.trigger,
        duration_ms: Date.now() - a.requestedAt,
        result: l ? `late` : `ok`,
        context: { ...I(a), relationshipId: i, dismissed: c },
      });
  },
  timeout: (r) => {
    let { request: i, phase: a, dismissed: o } = t();
    if (!i || i.id !== r || a !== `pending`) return;
    let s = Date.now() - i.requestedAt;
    i.acquisition && o
      ? (e(F),
        n(`warn`, `Library.Focus.NotFound`, `acquired game did not arrive; giving up`, {
          trigger: i.trigger,
          duration_ms: s,
          reason: `no_arrival`,
          context: { ...I(i), dismissed: o },
        }))
      : i.acquisition
        ? (e({ phase: `timedOut` }),
          n(`warn`, `Library.Focus.TimedOut`, `acquired game not in the library yet`, {
            trigger: i.trigger,
            duration_ms: s,
            context: I(i),
          }))
        : (e(F),
          n(`warn`, `Library.Focus.NotFound`, `focused game not found in the library`, {
            trigger: i.trigger,
            duration_ms: s,
            reason: `deadline`,
            context: I(i),
          }));
  },
  cancel: (r) => {
    let { request: i, phase: a, dismissed: o } = t();
    i &&
      ((a !== `pending` && a !== `timedOut`) ||
        o ||
        n(`debug`, `Library.Focus.Cancelled`, `library focus cancelled`, {
          reason: r,
          trigger: i.trigger,
          duration_ms: Date.now() - i.requestedAt,
          context: { ...I(i), phase: a },
        }),
      e(F));
  },
  dismiss: (r) => {
    let { request: i, phase: a, dismissed: o } = t();
    !i?.acquisition || a !== `pending`
      ? t().cancel(r)
      : o ||
        (e({ dismissed: !0 }),
        n(`debug`, `Library.Focus.Cancelled`, `library focus dismissed; the game still lands`, {
          reason: r,
          trigger: i.trigger,
          duration_ms: Date.now() - i.requestedAt,
          context: { ...I(i), phase: a, dismissed: !0 },
        }));
  },
  clear: () => {
    t().request && e(F);
  },
  notShown: (r) => {
    let { request: i, resolvedRelationshipId: a } = t();
    i &&
      i.id === r &&
      (e(F),
      n(`warn`, `Library.Focus.NotFound`, `focused game has no row in the list; giving up`, {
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
function Mt(e, t, r) {
  n(`warn`, `Library.Focus.OptimisticDropped`, `authoritative library lacks the bought game`, {
    reason: t,
    duration_ms: r - e.insertedAt,
    context: { relationshipId: e.item.relationshipId },
  });
}
var Nt = r((e, t) => ({
  entries: [],
  lastReconciled: null,
  insert: (r) => {
    r.baseline?.items.some((e) => e.relationshipId === r.item.relationshipId) ||
      (e((e) => ({
        entries: [
          ...e.entries.filter((e) => e.item.relationshipId !== r.item.relationshipId),
          { ...r, insertedAt: Date.now(), heldAbsent: !1 },
        ],
      })),
      setTimeout(() => t().settleHeld(), L),
      n(`debug`, `Library.Focus.OptimisticInserted`, `optimistic library entry inserted`, {
        context: { relationshipId: r.item.relationshipId },
      }));
  },
  reconcile: (r, i, a = Date.now()) => {
    let { entries: o, lastReconciled: s } = t();
    if (r === s || (e({ lastReconciled: r }), o.length === 0)) return;
    let c = new Set(r.items.map((e) => e.relationshipId)),
      l = [];
    for (let e of o) {
      if (e.accountId !== i) continue;
      if (r.fromCache || r === e.baseline) {
        l.push(e);
        continue;
      }
      let t = e.item.relationshipId;
      if (c.has(t)) continue;
      let o = a - e.insertedAt;
      o < L
        ? (n(`debug`, `Library.Focus.OptimisticHeld`, `refresh lacks the bought game; held`, {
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
  return g({ queryKey: R, queryFn: () => y(`get_settings`), staleTime: 1 / 0, gcTime: 1 / 0 });
}
function It() {
  let e = de();
  (0, E.useEffect)(() => {
    let t = null,
      r = !1,
      i = () => void e.invalidateQueries({ queryKey: R });
    return (
      (async () => {
        try {
          let e = await Te.globalSettingsChangedEvent.listen(() => {
            n(`debug`, `Settings.SavedReread`, `settings saved, re-reading`), i();
          });
          if (r) {
            e();
            return;
          }
          (t = e), i();
        } catch (e) {
          n(`warn`, `Settings.ChangedListenerUnavailable`, `settings change listener unavailable`, {
            ...m(e),
          });
        }
      })(),
      () => {
        (r = !0), t?.();
      }
    );
  }, [e]);
}
var z = r()(
  xe(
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
var V = r()(
    xe(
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
  let r = e.getQueryState(G);
  r?.status !== `error` || r.data !== void 0 || r.fetchStatus === `fetching`
    ? n(`debug`, `Library.RecoveryRefetchSkipped`, `library bundle recovery refetch skipped`, {
        context: {
          trigger: t,
          status: r?.status ?? `missing`,
          hasData: r?.data !== void 0,
          fetchStatus: r?.fetchStatus ?? `idle`,
        },
      })
    : (n(
        `info`,
        `Library.RecoveryRefetchTriggered`,
        `library bundle recovery refetch triggered after slow restore`,
        { context: { trigger: t } },
      ),
      e.refetchQueries({ queryKey: G, exact: !0 }));
}
var G = [`library-bundle`],
  sn = () => y(`get_installed_games`),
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
  let { catalog: t, outOfBand: n } = O.getState(),
    r = {};
  for (let { appId: i } of e) {
    let e = t[i.itemId];
    e && !(i.itemId in n) && !et(e.namespace) && (r[i.itemId] = e);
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
    (v.getState().setLibraryAuthoritativeReceived(!1),
    v.getState().setLibraryRefreshFailed(!1),
    v.getState().setCatalogAuthoritativeReceived(!1),
    v.getState().resetColdCatalogHold(),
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
  O.getState().setCatalog(c), Ce.getState().setAllProductStates(t.productStates);
  let l = V.getState();
  if (
    (t.accountId !== pn && (l.reset(), (pn = t.accountId)),
    l.setPending((t.pendingOnPlatform ?? []).map(h)),
    l.setIncompatibleIds((t.incompatibleOnPlatform ?? []).map(h)),
    l.setAvailabilityFailures(
      (t.availabilityFailures ?? []).map(({ appId: e, reason: t }) => ({ key: h(e), reason: t })),
    ),
    !v.getState().librarySettingsHydrated)
  ) {
    let e = Ct(t.librarySettings);
    v.setState({ ...e, librarySettingsHydrated: !0 });
  }
  t.collections.length > 0 && e.setQueryData(we.all(t.accountId), t.collections),
    t.externalGames?.length &&
      e.getQueryData(D.games) === void 0 &&
      (e.setQueryData(D.games, t.externalGames),
      e.invalidateQueries({ queryKey: D.games, exact: !0 })),
    e.setQueryData(N.installed, t.installedGames),
    e.getQueryData(R) === void 0 && e.setQueryData(R, t.globalAppSettings);
  let u = n === void 0 || n.accountId !== t.accountId;
  return (
    u && Se(`library-data-loaded`),
    u && t.recentlyPlayed && e.setQueryData(N.recentlyPlayed, t.recentlyPlayed),
    u && t.lastPlayed && e.setQueryData(P.all, t.lastPlayed),
    fn(n, t, r, o, i.language ?? ``) && v.getState().armColdCatalogHold(),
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
      n = await y(`get_library_full_bundle`);
    }
  } else n = await y(`get_library_full_bundle`);
  return mn(Xe, n);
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
  return c(e, yn)?.toLowerCase() === `false`;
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
  return !t || !me(e) ? !1 : q({ namespaceId: t.namespace, itemId: t.id, appName: `` }, t);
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
  return g({
    queryKey: J.game(e),
    queryFn: () => y(`get_selective_download_info`, { appId: e, purpose: n }),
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
  return g({
    queryKey: Y.game(e, n),
    queryFn: () =>
      y(`get_manifest_info`, {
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
  let i = An(e, J.game(t), () => y(`get_selective_download_info`, { appId: t, purpose: n }));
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
    y(`get_manifest_info`, { appId: t, selectedTags: null, purpose: n }),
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
  if (!me(t)) return r;
  let i = t.mainGameItem?.id;
  return !i || i === `4fe75bbc5a674f4f9b356b5c90567da5` ? r : !n || bn(t, n) || K(n) ? null : r;
}
function In(e, t, n) {
  let r = ve(e);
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
    b
      .cacheDetailHero(e)
      .then((t) => {
        t.status === `ok`
          ? Mn.set(e, t.data)
          : n(`debug`, `Library.DetailHeroStoreFailed`, `detail hero store failed`, {
              ...m(t.error),
              context: { error: p(t.error) },
            });
      })
      .catch((e) =>
        n(`debug`, `Library.DetailHeroStoreFailed`, `detail hero store failed`, {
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
      let e = await b.getStoreProductArt(t);
      return e.status === `error`
        ? (n(`warn`, `Library.StoreArtReadFailed`, `read failed; art will be omitted`, {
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
  return g({ ...Vn(t.language, e), enabled: !!e });
}
async function Un(e, t, n, r, i) {
  let a = Fn(n, r, i),
    o = In(r, a ? await e.fetchQuery(Vn(t, a)).catch(() => null) : null, !1);
  o && !o.localUrl && Ln(o.sourceUrl);
}
var Wn = { all: [`launchArgsPreview`] };
function Gn(e, t, r) {
  return g({
    queryKey: [...Wn.all, h(e), ...t],
    queryFn: async () => {
      let t = await b.previewLaunchArgs(e);
      return t.status === `error`
        ? (n(`warn`, `Library.LaunchArgsPreviewFailed`, `preview failed; hiding it`, {
            ...m(t.error),
            context: { err: p(t.error) },
          }),
          null)
        : t.data;
    },
    enabled: r,
  });
}
export {
  jt as $,
  mn as A,
  De as At,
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
  S as Mt,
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
  ct as at,
  q as b,
  Re as bt,
  Rn as c,
  gt as ct,
  On as d,
  ot as dt,
  At as et,
  jn as f,
  O as ft,
  vn as g,
  Xe as gt,
  En as h,
  $e as ht,
  zn as i,
  wt as it,
  $t as j,
  Oe as jt,
  an as k,
  T as kt,
  X as l,
  tt as lt,
  Dn as m,
  et as mt,
  Gn as n,
  Et as nt,
  In as o,
  _t as ot,
  J as p,
  Qe as pt,
  z as q,
  Un as r,
  N as rt,
  Fn as s,
  ht as st,
  Wn as t,
  P as tt,
  Y as u,
  st as ut,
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
