import { r as e } from "./rolldown-runtime.js";
import { S as t, c as n, i as r, o as i } from "./global.js";
import { B as a, n as o } from "./EdsViewModeSelect.js";
import {
  $ as s,
  A as c,
  Dt as l,
  Et as u,
  Ft as d,
  I as f,
  Mt as ee,
  Nt as te,
  P as p,
  Pt as m,
  S as ne,
  St as re,
  Tt as ie,
  _t as ae,
  bt as oe,
  d as se,
  dt as ce,
  gt as le,
  ht as h,
  j as g,
  jt as ue,
  kt as de,
  mt as fe,
  pt as pe,
  ut as me,
  v as he,
  vt as ge,
  w as _e,
  wt as ve,
  xt as ye,
  yt as be,
} from "./notificationStore.js";
import { T as xe, j as Se, k as _, n as v, y as Ce } from "./ipc.js";
import { o as we, u as Te } from "./productStateStore.js";
import { n as y, r as Ee } from "./bindings.js";
import { n as b } from "./unwrapResult.js";
function x(e) {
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
              le(
                e,
                () => t.signal,
                () => (n = !0),
              );
            },
            u = be(t.options, t.fetchOptions),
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
                c = i ? ge : ae;
              return { pages: c(e.pages, o, s), pageParams: c(e.pageParams, r, s) };
            };
          if (i && a.length) {
            let e = i === `backward`,
              t = e ? De : S,
              n = { pages: a, pageParams: o };
            s = await d(n, t(r, n), e);
          } else {
            let t = e ?? a.length;
            do {
              let e = c === 0 ? (o[0] ?? r.initialPageParam) : S(r, s);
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
function S(e, { pages: t, pageParams: n }) {
  let r = t.length - 1;
  return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0;
}
function De(e, { pages: t, pageParams: n }) {
  return t.length > 0 ? e.getPreviousPageParam?.(t[0], t, n[0], n) : void 0;
}
function Oe(e, t) {
  return t ? S(e, t) != null : !1;
}
function ke(e, t) {
  return !t || !e.getPreviousPageParam ? !1 : De(e, t) != null;
}
var Ae = class extends te {
  constructor(e = {}) {
    super(), (this.config = e), (this.#e = new Set()), (this.#t = new Map()), (this.#n = 0);
  }
  #e;
  #t;
  #n;
  build(e, t, n) {
    let r = new ce({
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
    let t = C(e);
    if (typeof t == `string`) {
      let n = this.#t.get(t);
      n ? n.push(e) : this.#t.set(t, [e]);
    }
    this.notify({ type: `added`, mutation: e });
  }
  remove(e) {
    if (this.#e.delete(e)) {
      let t = C(e);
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
    let t = C(e);
    if (typeof t == `string`) {
      let n = this.#t.get(t)?.find((e) => e.state.status === `pending`);
      return !n || n === e;
    }
    return !0;
  }
  runNext(e) {
    let t = C(e);
    return typeof t == `string`
      ? (this.#t
          .get(t)
          ?.find((t) => t !== e && t.state.isPaused)
          ?.continue() ?? Promise.resolve())
      : Promise.resolve();
  }
  clear() {
    h.batch(() => {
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
    return this.getAll().find((e) => ve(t, e));
  }
  findAll(e = {}) {
    return this.getAll().filter((t) => ve(e, t));
  }
  notify(e) {
    h.batch(() => {
      this.listeners.forEach((t) => {
        t(e);
      });
    });
  }
  resumePausedMutations() {
    let e = this.getAll().filter((e) => e.state.isPaused);
    return h.batch(() => Promise.all(e.map((e) => e.continue().catch(u))));
  }
};
function C(e) {
  return e.options.scope?.id;
}
var je = class extends te {
    constructor(e = {}) {
      super(), (this.config = e), (this.#e = new Map());
    }
    #e;
    build(e, t, n) {
      let r = t.queryKey,
        i = t.queryHash ?? re(r, t),
        a = this.get(i);
      return (
        a ||
          ((a = new pe({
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
      h.batch(() => {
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
      return this.getAll().find((e) => ie(t, e));
    }
    findAll(e = {}) {
      let t = this.getAll();
      return Object.keys(e).length > 0 ? t.filter((t) => ie(e, t)) : t;
    }
    notify(e) {
      h.batch(() => {
        this.listeners.forEach((t) => {
          t(e);
        });
      });
    }
    onFocus() {
      h.batch(() => {
        this.getAll().forEach((e) => {
          e.onFocus();
        });
      });
    }
    onOnline() {
      h.batch(() => {
        this.getAll().forEach((e) => {
          e.onOnline();
        });
      });
    }
  },
  Me = class {
    #e;
    #t;
    #n;
    #r;
    #i;
    #a;
    #o;
    #s;
    constructor(e = {}) {
      (this.#e = e.queryCache || new je()),
        (this.#t = e.mutationCache || new Ae()),
        (this.#n = e.defaultOptions || {}),
        (this.#r = new Map()),
        (this.#i = new Map()),
        (this.#a = 0);
    }
    mount() {
      this.#a++,
        this.#a === 1 &&
          ((this.#o = ee.subscribe(async (e) => {
            e && (await this.resumePausedMutations(), this.#e.onFocus());
          })),
          (this.#s = fe.subscribe(async (e) => {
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
        a = oe(t, i);
      if (a !== void 0) return this.#e.build(this, r).setData(a, { ...n, manual: !0 });
    }
    setQueriesData(e, t, n) {
      return h.batch(() =>
        this.#e.findAll(e).map(({ queryKey: e }) => [e, this.setQueryData(e, t, n)]),
      );
    }
    getQueryState(e) {
      let t = this.defaultQueryOptions({ queryKey: e });
      return this.#e.get(t.queryHash)?.state;
    }
    removeQueries(e) {
      let t = this.#e;
      h.batch(() => {
        t.findAll(e).forEach((e) => {
          t.remove(e);
        });
      });
    }
    resetQueries(e, t) {
      let n = this.#e;
      return h.batch(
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
        r = h.batch(() => this.#e.findAll(e).map((e) => e.cancel(n)));
      return Promise.all(r).then(u).catch(u);
    }
    invalidateQueries(e, t = {}) {
      return h.batch(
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
        r = h.batch(() =>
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
      return n.isStaleByTime(de(t.staleTime, n)) ? n.fetch(t) : Promise.resolve(n.state.data);
    }
    prefetchQuery(e) {
      return this.fetchQuery(e).then(u).catch(u);
    }
    fetchInfiniteQuery(e) {
      return (e.behavior = x(e.pages)), this.fetchQuery(e);
    }
    prefetchInfiniteQuery(e) {
      return this.fetchInfiniteQuery(e).then(u).catch(u);
    }
    ensureInfiniteQueryData(e) {
      return (e.behavior = x(e.pages)), this.ensureQueryData(e);
    }
    resumePausedMutations() {
      return fe.isOnline() ? this.#t.resumePausedMutations() : Promise.resolve();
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
      this.#r.set(ye(e), { queryKey: e, defaultOptions: t });
    }
    getQueryDefaults(e) {
      let t = [...this.#r.values()],
        n = {};
      return (
        t.forEach((t) => {
          l(e, t.queryKey) && Object.assign(n, t.defaultOptions);
        }),
        n
      );
    }
    setMutationDefaults(e, t) {
      this.#i.set(ye(e), { mutationKey: e, defaultOptions: t });
    }
    getMutationDefaults(e) {
      let t = [...this.#i.values()],
        n = {};
      return (
        t.forEach((t) => {
          l(e, t.mutationKey) && Object.assign(n, t.defaultOptions);
        }),
        n
      );
    }
    defaultQueryOptions(e) {
      if (e._defaulted) return e;
      let t = { ...this.#n.queries, ...this.getQueryDefaults(e.queryKey), ...e, _defaulted: !0 };
      return (
        (t.queryHash ||= re(t.queryKey, t)),
        t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== `always`),
        t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
        !t.networkMode && t.persister && (t.networkMode = `offlineFirst`),
        t.queryFn === ue && (t.enabled = !1),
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
function w(e) {
  let t = e?.();
  t instanceof Promise &&
    t.then(void 0, (e) => {
      n(`debug`, `App.EventUnlistenFailed`, `unlisten failed: ${m(e)}`, d(e));
    });
}
async function Ne() {
  return b(await y.getExternalLibrary());
}
async function Pe() {
  return b(await y.getExternalSourceStates());
}
async function Fe(e, t) {
  return b(await y.setExternalSourceEnabled(e, t));
}
async function Ie(e) {
  b(await y.launchExternalGame(e));
}
async function Le(e) {
  return b(await y.hideExternalItem(e));
}
async function Re(e) {
  return b(await y.unhideExternalItem(e));
}
async function ze(e) {
  return b(await y.addManualApplication(e));
}
async function Be(e) {
  b(await y.removeManualApplication(e));
}
var Ve = new Map([
  [`MANUAL_APP_NOT_AN_APPLICATION`, `notAnApplication`],
  [`MANUAL_APP_NOT_EXECUTABLE`, `notExecutable`],
  [`MANUAL_APP_UNREADABLE`, `unreadable`],
  [`MANUAL_APP_IS_THE_LAUNCHER`, `isTheLauncher`],
  [`MANUAL_APP_INSTALLED_BY_EPIC`, `installedByEpic`],
  [`MANUAL_APP_NOT_FOUND`, `notFound`],
  [`MANUAL_APP_NEEDS_ELEVATION`, `needsElevation`],
  [`MANUAL_APP_START_FAILED`, `startFailed`],
]);
function He(e) {
  return f(e) ? (Ve.get(e.code) ?? null) : null;
}
async function Ue(e, t) {
  return b(await y.getExternalGameMetadata(e, t));
}
function We(e) {
  return Ee.externalLibraryUpdatedEvent.listen(() => e());
}
var T = e(t(), 1),
  E = {
    all: [`externalLibrary`],
    games: [`externalLibrary`, `games`],
    sourceStates: [`externalLibrary`, `sourceStates`],
  };
function Ge() {
  let e = me();
  (0, T.useEffect)(() => {
    let t,
      n = !1,
      r = () => {
        e.invalidateQueries({ queryKey: E.all });
      };
    return (
      We(r).then((e) => {
        n ? w(e) : ((t = e), r());
      }),
      () => {
        (n = !0), w(t);
      }
    );
  }, [e]);
}
function Ke() {
  return s({ queryKey: E.games, queryFn: Ne, staleTime: 1 / 0 });
}
function qe(e) {
  if (!Array.isArray(e)) return typeof e == `string` ? Je(e) : `<unkeyed>`;
  let t = [];
  for (let n of e) {
    if (typeof n != `string`) break;
    let e = Je(n);
    if (e === ``) break;
    t.push(e);
  }
  let n = e.length - t.length,
    r = t.length > 0 ? t.join(`/`) : `<opaque>`;
  return n > 0 ? `${r} (+${n})` : r;
}
function Je(e) {
  return !/^[a-zA-Z][a-zA-Z0-9_-]{0,39}$/.test(e) || /^[0-9a-f]{16,}$/i.test(e) ? `` : e;
}
function Ye(e) {
  return e?.errorReported === !0;
}
function Xe(e, t, r, i) {
  let a = { key: r, error: m(i) };
  f(i)
    ? n(`warn`, e, `${t} failed (backend already reported it)`, { ...d(i), context: a })
    : n(`error`, e, `${t} failed`, { context: a });
}
var D = new Me({
    queryCache: new je({
      onError: (e, t) => {
        Ye(t.meta) || Xe(`Query.FetchFailed`, `query`, qe(t.queryKey), e);
      },
    }),
    mutationCache: new Ae({
      onError: (e, t, n, r) => {
        Ye(r.meta) || Xe(`Query.MutationFailed`, `mutation`, qe(r.options.mutationKey), e);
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
function O(e) {
  return e === `ue` || Qe(e);
}
var k = r((e) => ({
  catalog: {},
  outOfBand: {},
  setCatalog: (t, n) =>
    e((e) => {
      if (n?.partial) return { catalog: { ...e.catalog, ...t } };
      let r = {};
      for (let t in e.catalog) {
        let n = e.catalog[t];
        n && O(n.namespace) && (r[t] = n);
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
function et() {
  return s({ ...fn, select: (e) => e.catalog });
}
function tt(e) {
  return k((t) => t.catalog[e]);
}
var nt = [`librarySettings`],
  A = !1,
  rt = 0,
  j = new Map();
function it() {
  return A;
}
function at() {
  (A = !1), j.clear();
}
function M(e, t) {
  e(t), D.setQueryData(nt, (e) => e && { ...e, hiddenItems: t });
}
function ot(e, t) {
  p.getState().accountId === e.account &&
    ((A = !0),
    (e.inFlight.confirmed = t.includes(e.appId)),
    e.seq === rt && M(e.setHiddenItems, t));
}
function st(e) {
  if (p.getState().accountId !== e.account) return;
  let t = _.getState().hiddenItems;
  if (
    (M(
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
  let n = _e(e.game, k.getState().catalog[e.game.appId.itemId]);
  e.addToast(
    e.wasHidden
      ? e.t(`hidden.errors.unhideFailed`, { title: n })
      : e.t(`hidden.errors.hideFailed`, { title: n }),
    `error`,
  );
}
function ct(e) {
  e.inFlight.pending--,
    e.inFlight.pending === 0 && j.get(e.appId) === e.inFlight && j.delete(e.appId);
}
function lt() {
  let { t: e } = a(`library`),
    t = se((e) => e.addToast);
  return (0, T.useCallback)(
    (n, r) => {
      let i = g(n.appId);
      r && _.getState().endHiddenReveal();
      let { hiddenItems: a, setHiddenItems: o } = _.getState(),
        s = !r;
      M(o, r ? (a.includes(i) ? a : [...a, i]) : a.filter((e) => e !== i));
      let c = ++rt,
        l = p.getState().accountId,
        u = j.get(i),
        d =
          u !== void 0 && u.account === l
            ? u
            : { account: l, pending: 0, latestSeq: c, confirmed: s };
      j.set(i, d), d.pending++, (d.latestSeq = c);
      let f = {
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
      v(`set_library_item_hidden`, { hidden: r, appId: i })
        .then((e) => ot(f, e))
        .catch(() => st(f))
        .finally(() => ct(f));
    },
    [t, e],
  );
}
function ut() {
  let e = lt();
  return (0, T.useCallback)(
    (t) => {
      let n = g(t.appId);
      e(t, !_.getState().hiddenItems.includes(n));
    },
    [e],
  );
}
function dt() {
  return (
    (0, T.useEffect)(() => () => _.getState().endHiddenReveal(), []),
    _((e) => e.revealHiddenForSearch)
  );
}
var ft = 500;
function pt(e) {
  return e in xe;
}
async function mt() {
  try {
    return { ok: !0, settings: _t(await v(`get_library_settings`)) };
  } catch (e) {
    return (
      n(`warn`, `Library.SettingsLoadFailed`, `get_library_settings failed`, {
        ...d(e),
        context: { error: m(e) },
      }),
      { ok: !1 }
    );
  }
}
function N(e) {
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
function ht(e, t) {
  return (
    e.librarySettingsHydrated !== t.librarySettingsHydrated ||
    JSON.stringify(N(e)) !== JSON.stringify(N(t))
  );
}
async function gt(e) {
  let t = N(e);
  try {
    await v(`set_library_settings`, {
      settings: t,
      userInitiated: e.lastChangeOrigin !== `launcher`,
    });
  } catch (e) {
    n(`warn`, `Library.SettingsSaveFailed`, `set_library_settings failed`, {
      ...d(e),
      context: { error: m(e) },
    });
  }
}
function _t(e) {
  let t = {};
  return (
    o(e.viewMode) && (t.viewMode = e.viewMode),
    pt(e.sortOrder) && (t.sortOrder = e.sortOrder),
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
    !it() &&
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
function vt() {
  let e = p((e) => e.accountId),
    t = (0, T.useRef)(null),
    n = (0, T.useRef)(null),
    r = (0, T.useRef)(!1);
  (0, T.useEffect)(() => {
    at(),
      _.getState().librarySettingsHydrated ||
        ((r.current = !0),
        mt().then((e) => {
          e.ok && _.setState({ ...e.settings, librarySettingsHydrated: !0 }), (r.current = !1);
        }));
  }, [e]),
    (0, T.useEffect)(() => {
      let i = _.subscribe((e, i) => {
        ht(e, i) &&
          (t.current && (clearTimeout(t.current), (t.current = null), (n.current = null)),
          r.current ||
            (e.librarySettingsHydrated &&
              ((n.current = e),
              (t.current = setTimeout(() => {
                (t.current = null), (n.current = null), gt(e);
              }, ft)))));
      });
      return () => {
        i(), (t.current &&= (clearTimeout(t.current), null));
        let r = n.current;
        (n.current = null), r && p.getState().accountId === e && gt(r);
      };
    }, [e]);
}
var P = {
    installed: [`bridge`, `installed`],
    recentlyPlayed: [`bridge`, `recentlyPlayed`],
    running: [`bridge`, `running`],
    diskSizes: [`bridge`, `diskSizes`],
  },
  F = { all: [`lastPlayed`] };
function yt() {
  return new Promise((e) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => e());
    });
  });
}
function bt() {
  let { data: e } = s({
    queryKey: F.all,
    queryFn: async () => (await yt(), v(`get_last_played`)),
    staleTime: 3e5,
    gcTime: 36e5,
  });
  return e;
}
var xt = 21e3,
  St = 15e3,
  Ct = 1,
  I = { request: null, phase: `idle`, resolvedRelationshipId: null, dismissed: !1 };
function L(e) {
  return {
    namespace: e.target.namespaceId,
    item: e.target.itemId ?? null,
    offer: e.target.offerId ?? null,
    acquisition: e.acquisition,
  };
}
var wt = r((e, t) => ({
  ...I,
  filterSnapshot: null,
  requestFocus: (r) => {
    let i = t();
    i.request &&
      (i.phase === `pending` || i.phase === `timedOut`) &&
      n(`debug`, `Library.Focus.Cancelled`, `focus request replaced by a newer one`, {
        reason: `replaced`,
        trigger: i.request.trigger,
        context: L(i.request),
      });
    let a = Date.now(),
      o = {
        id: Ct++,
        target: r.target,
        preview: r.preview ?? null,
        trigger: r.trigger,
        acquisition: r.acquisition,
        requestedAt: a,
        deadline: a + (r.acquisition ? xt : St),
      };
    return (
      e({ request: o, phase: `pending`, resolvedRelationshipId: null, dismissed: !1 }),
      n(`debug`, `Library.Focus.Requested`, `library focus requested`, {
        trigger: o.trigger,
        context: { ...L(o), hasPreview: o.preview !== null },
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
        context: { ...L(a), relationshipId: i, dismissed: c },
      });
  },
  timeout: (r) => {
    let { request: i, phase: a, dismissed: o } = t();
    if (!i || i.id !== r || a !== `pending`) return;
    let s = Date.now() - i.requestedAt;
    i.acquisition && o
      ? (e(I),
        n(`warn`, `Library.Focus.NotFound`, `acquired game did not arrive; giving up`, {
          trigger: i.trigger,
          duration_ms: s,
          reason: `no_arrival`,
          context: { ...L(i), dismissed: o },
        }))
      : i.acquisition
        ? (e({ phase: `timedOut` }),
          n(`warn`, `Library.Focus.TimedOut`, `acquired game not in the library yet`, {
            trigger: i.trigger,
            duration_ms: s,
            context: L(i),
          }))
        : (e(I),
          n(`warn`, `Library.Focus.NotFound`, `focused game not found in the library`, {
            trigger: i.trigger,
            duration_ms: s,
            reason: `deadline`,
            context: L(i),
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
          context: { ...L(i), phase: a },
        }),
      e(I));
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
          context: { ...L(i), phase: a, dismissed: !0 },
        }));
  },
  clear: () => {
    t().request && e(I);
  },
  notShown: (r) => {
    let { request: i, resolvedRelationshipId: a } = t();
    i &&
      i.id === r &&
      (e(I),
      n(`warn`, `Library.Focus.NotFound`, `focused game has no row in the list; giving up`, {
        trigger: i.trigger,
        duration_ms: Date.now() - i.requestedAt,
        reason: `no_row`,
        context: { ...L(i), relationshipId: a },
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
function Tt(e) {
  return e === `pending` || e === `timedOut`;
}
var R = xt;
function Et(e, t, r) {
  n(`warn`, `Library.Focus.OptimisticDropped`, `authoritative library lacks the bought game`, {
    reason: t,
    duration_ms: r - e.insertedAt,
    context: { relationshipId: e.item.relationshipId },
  });
}
var Dt = r((e, t) => ({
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
      setTimeout(() => t().settleHeld(), R),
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
      o < R
        ? (n(`debug`, `Library.Focus.OptimisticHeld`, `refresh lacks the bought game; held`, {
            reason: `within_hold_window`,
            duration_ms: o,
            context: { relationshipId: t },
          }),
          l.push(e.heldAbsent ? e : { ...e, heldAbsent: !0 }))
        : Et(e, `absent_from_refresh`, a);
    }
    (l.length !== o.length || l.some((e, t) => e !== o[t])) && e({ entries: l });
  },
  settleHeld: (n = Date.now()) => {
    let { entries: r } = t(),
      i = r.filter(
        (e) => !e.heldAbsent || n - e.insertedAt < R || (Et(e, `absent_through_window`, n), !1),
      );
    i.length !== r.length && e({ entries: i });
  },
  clear: () => {
    (t().entries.length > 0 || t().lastReconciled) && e({ entries: [], lastReconciled: null });
  },
}));
function Ot(e, t, n) {
  let r = null;
  for (let i of n) {
    if (i.accountId !== t) continue;
    let n = i.item.relationshipId;
    (r ?? e).some((e) => e.relationshipId === n) || (r = [...(r ?? e), i.item]);
  }
  return r ?? e;
}
var z = [`globalAppSettings`];
function kt() {
  return s({ queryKey: z, queryFn: () => v(`get_settings`), staleTime: 1 / 0, gcTime: 1 / 0 });
}
function At() {
  let e = me();
  (0, T.useEffect)(() => {
    let t = null,
      r = !1,
      i = () => void e.invalidateQueries({ queryKey: z });
    return (
      (async () => {
        try {
          let e = await Ee.globalSettingsChangedEvent.listen(() => {
            n(`debug`, `Settings.SavedReread`, `settings saved, re-reading`), i();
          });
          if (r) {
            e();
            return;
          }
          (t = e), i();
        } catch (e) {
          n(`warn`, `Settings.ChangedListenerUnavailable`, `settings change listener unavailable`, {
            ...d(e),
          });
        }
      })(),
      () => {
        (r = !0), t?.();
      }
    );
  }, [e]);
}
var B = r()(
  Se(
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
function jt(e) {
  return B((t) => t.titles.get(e));
}
function Mt(e) {
  return B((t) => t.busy.has(e));
}
function Nt(e) {
  return B((t) => t.awaiting.has(e));
}
function Pt() {
  return B((e) => e.awaiting.size > 0);
}
function Ft() {
  return B((e) => {
    for (let t of e.titles.values()) if (t.accountLinkRequired) return !0;
    return !1;
  });
}
function It(e) {
  return B.getState().titles.get(e);
}
function Lt() {
  return [...B.getState().awaiting];
}
function Rt(e) {
  return e.platformSupported && !e.stateUndeterminable && e.clientPresent && e.gameInstalled;
}
var zt = `
`;
function Bt(e) {
  let t = [];
  for (let [n, r] of e.titles) Rt(r) && t.push(n);
  return t.sort().join(zt);
}
function Vt(e) {
  return [...e.titles.keys()].sort().join(zt);
}
function Ht(e) {
  return e ? e.split(zt) : [];
}
function Ut(e) {
  return Ht(e);
}
function Wt(e) {
  return Ht(e);
}
var Gt = [`refused`, `unauthorized`];
function Kt(e) {
  return Gt.includes(e);
}
var qt = r()(
    Se(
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
              let t = g(e.appId);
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
        setPending: (t) => e({ pending: new Set(t) }),
        reset: () => e({ statuses: new Map(), failureReasons: new Map(), pending: new Set() }),
      }),
      { name: `platform-availability-store` },
    ),
  ),
  Jt = `
`;
function Yt(e) {
  let t = [];
  for (let [n, r] of e.statuses) r === `incompatible` && t.push(n);
  return t.sort().join(Jt);
}
function Xt(e) {
  return e ? e.split(Jt) : [];
}
function Zt(e) {
  return qt((t) => {
    if (t.statuses.get(e) === `incompatible`) return `incompatible`;
    let n = t.failureReasons.get(e);
    return n === void 0 ? (t.pending.has(e) ? `pending` : `none`) : Kt(n) ? n : `unresolved`;
  });
}
var V = !1,
  H = !1;
function Qt() {
  V = !1;
}
function $t() {
  H = !1;
}
var U = () => V || H;
function en(e, t) {
  U() &&
    t(() => {
      U() && e.refetchQueries({ queryKey: W, exact: !0 });
    });
}
function tn(e, t) {
  let r = e.getQueryState(W);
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
      e.refetchQueries({ queryKey: W, exact: !0 }));
}
var W = [`library-bundle`],
  nn = () => v(`get_installed_games`),
  rn = new WeakSet();
function an(e) {
  rn.has(e) ||
    (rn.add(e),
    e.setQueryDefaults(W, { queryFn: un }),
    e.setQueryDefaults(P.installed, { queryFn: nn }));
}
function on(e, t) {
  if (!e || e.accountId !== t.accountId) return t.library.items;
  let n = e.library.items,
    r = t.library.items;
  return n.length === 0 ? r : r.length < n.length ? n : r;
}
function sn(e) {
  let { catalog: t, outOfBand: n } = k.getState(),
    r = {};
  for (let { appId: i } of e) {
    let e = t[i.itemId];
    e && !(i.itemId in n) && !O(e.namespace) && (r[i.itemId] = e);
  }
  return r;
}
function cn(e, t, n, r, i) {
  return !i.toLowerCase().startsWith(`en`) ||
    (e !== void 0 && e.accountId === t.accountId && e.library.items.length !== 0) ||
    t.library.fromCache === !0 ||
    n.length === 0
    ? !1
    : n.some((e) => !r[e.appId.itemId]);
}
function ln(e, t) {
  an(e), (window.__BOOTSTRAP_PROMISE__ = void 0);
  let n = e.getQueryData(W);
  n !== void 0 &&
    n.accountId !== t.accountId &&
    (_.getState().setLibraryAuthoritativeReceived(!1),
    _.getState().setLibraryRefreshFailed(!1),
    _.getState().setCatalogAuthoritativeReceived(!1),
    _.getState().resetColdCatalogHold(),
    B.getState().reset());
  let r = on(n, t),
    a = n !== void 0 && r === n.library.items,
    o = a
      ? V && !t.catalogIsSlim
        ? { ...n.catalog, ...t.catalog }
        : { ...t.catalog, ...n.catalog }
      : n === void 0
        ? { ...sn(t.library.items), ...t.catalog }
        : t.catalog;
  t.catalogIsSlim
    ? ((V = !0), (H = !0))
    : (Object.keys(t.catalog).length > 0 && (V = !1), a || (H = !1));
  let s = a
    ? { ...t, library: { ...n.library }, catalog: o }
    : o === t.catalog
      ? t
      : { ...t, catalog: o };
  a || Dt.getState().reconcile(t.library, t.accountId),
    e.setQueryData(W, s),
    k.getState().setCatalog(o),
    we.getState().setAllProductStates(t.productStates);
  let c = qt.getState();
  if (
    (c.reset(),
    c.setIncompatibleIds((t.incompatibleOnPlatform ?? []).map(g)),
    c.setAvailabilityFailures(
      (t.availabilityFailures ?? []).map(({ appId: e, reason: t }) => ({ key: g(e), reason: t })),
    ),
    c.setPending((t.pendingOnPlatform ?? []).map(g)),
    !_.getState().librarySettingsHydrated)
  ) {
    let e = _t(t.librarySettings);
    _.setState({ ...e, librarySettingsHydrated: !0 });
  }
  t.collections.length > 0 && e.setQueryData(Te.all(t.accountId), t.collections),
    t.externalGames?.length &&
      e.getQueryData(E.games) === void 0 &&
      (e.setQueryData(E.games, t.externalGames),
      e.invalidateQueries({ queryKey: E.games, exact: !0 })),
    e.setQueryData(P.installed, t.installedGames),
    e.getQueryData(z) === void 0 && e.setQueryData(z, t.globalAppSettings);
  let l = n === void 0 || n.accountId !== t.accountId;
  return (
    l && Ce(`library-data-loaded`),
    l && t.recentlyPlayed && e.setQueryData(P.recentlyPlayed, t.recentlyPlayed),
    l && t.lastPlayed && e.setQueryData(F.all, t.lastPlayed),
    cn(n, t, r, o, i.language ?? ``) && _.getState().armColdCatalogHold(),
    s
  );
}
async function un() {
  let e = window,
    t = e.__BOOTSTRAP_PROMISE__,
    n;
  if (t) {
    e.__BOOTSTRAP_PROMISE__ = void 0;
    try {
      n = await t;
    } catch {
      n = await v(`get_library_full_bundle`);
    }
  } else n = await v(`get_library_full_bundle`);
  return ln(D, n);
}
var dn = 18e5,
  fn = {
    queryKey: W,
    queryFn: un,
    staleTime: 3e5,
    gcTime: 36e5,
    networkMode: `offlineFirst`,
    refetchOnWindowFocus: (e) => U() || Date.now() - e.state.dataUpdatedAt > dn,
  },
  pn = `4fe75bbc5a674f4f9b356b5c90567da5`,
  mn = `egs.library.internal_backend`;
function hn(e) {
  return ne(e, mn)?.toLowerCase() === `false`;
}
function G(e, t) {
  return e.namespaceId !== `fn` ||
    e.itemId === `4fe75bbc5a674f4f9b356b5c90567da5` ||
    !t ||
    t.entitlementType !== `EXECUTABLE`
    ? !1
    : t.categories.some((e) => e.path === `games`) && !hn(t);
}
function gn(e, t) {
  return !t || !c(e) ? !1 : G({ namespaceId: t.namespace, itemId: t.id, appName: `` }, t);
}
function _n(e, t) {
  return G(e, t[e.itemId]);
}
function vn(e, t) {
  return _n(e.appId, t);
}
var yn = {
  prod: `product-framework-admin-website-prod.ol.epicgames.net`,
  gamedev: `product-framework-admin-website-gd.ol.epicgames.net`,
  ci: `product-framework-admin-website-ci.ol.epicgames.net`,
};
function bn(e, t, n) {
  let r = new URL(`https://${yn[e]}`);
  return (
    (r.pathname = `/store/all/product/all/sandbox/${encodeURIComponent(t)}/items/${encodeURIComponent(n)}`),
    r.toString()
  );
}
var K = {
    all: [`selectiveDownload`],
    game: (e) => [`selectiveDownload`, e.namespaceId, e.itemId, e.appName],
  },
  q = {
    all: [`manifestInfo`],
    game: (e, t) =>
      t && t.length > 0
        ? [`manifestInfo`, e.namespaceId, e.itemId, e.appName, JSON.stringify([...t].sort())]
        : [`manifestInfo`, e.namespaceId, e.itemId, e.appName],
  },
  J = 18e5,
  xn = 36e5;
function Sn(e, t) {
  let { purpose: n } = t;
  return s({
    queryKey: K.game(e),
    queryFn: () => v(`get_selective_download_info`, { appId: e, purpose: n }),
    staleTime: J,
    gcTime: xn,
    networkMode: `offlineFirst`,
    enabled: t.enabled ?? !0,
    retry: Y,
  });
}
var Y = !1;
function Cn(e, t) {
  let { selectedTags: n, purpose: r } = t;
  return s({
    queryKey: q.game(e, n),
    queryFn: () =>
      v(`get_manifest_info`, {
        appId: e,
        selectedTags: n && n.length > 0 ? [...n] : null,
        purpose: r,
      }),
    staleTime: J,
    gcTime: xn,
    networkMode: `offlineFirst`,
    enabled: t.enabled ?? !0,
    retry: Y,
  });
}
var X = new Set();
function wn(e, t, n) {
  let r = g(t);
  if (X.has(r)) return;
  let i = En(e, K.game(t), () => v(`get_selective_download_info`, { appId: t, purpose: n }));
  i !== null &&
    (X.add(r),
    e
      .prefetchQuery({ queryKey: K.game(t), queryFn: i.queryFn, staleTime: J, retry: Y })
      .then(() => {
        if (i.failed()) {
          X.delete(r);
          return;
        }
        let a = e.getQueryData(K.game(t));
        (a?.components && a.components.length !== 0) || Tn(e, t, n);
      }));
}
var Z = new Set();
function Tn(e, t, n) {
  let r = g(t);
  if (Z.has(r)) return;
  let i = En(e, q.game(t), () =>
    v(`get_manifest_info`, { appId: t, selectedTags: null, purpose: n }),
  );
  i !== null &&
    (Z.add(r),
    e
      .prefetchQuery({ queryKey: q.game(t), queryFn: i.queryFn, staleTime: J, retry: Y })
      .then(() => {
        i.failed() && Z.delete(r);
      }));
}
function En(e, t, n) {
  if (e.getQueryCache().find({ queryKey: t, exact: !0 })?.isActive()) return null;
  let r = !1;
  return {
    queryFn: () => ((r = !0), n()),
    failed: () =>
      e.getQueryState(t)?.status === `error` &&
      (r && e.refetchQueries({ queryKey: t, exact: !0, type: `active` }), !0),
  };
}
function Dn() {
  X.clear(), Z.clear();
}
var Q = new Map(),
  On = new Set();
function $(e, t) {
  let n = Q.get(e) ?? t ?? null;
  return {
    sourceUrl: e,
    localUrl: n?.localUrl ?? null,
    palette: n?.palette.length ? n.palette : null,
  };
}
function kn(e, t, n) {
  let r = t?.namespace ?? e.namespaceId;
  if (r !== `fn` || e.itemId === `4fe75bbc5a674f4f9b356b5c90567da5`) return r;
  if (!t || G(e, t) || hn(t)) return null;
  if (!c(t)) return r;
  let i = t.mainGameItem?.id;
  return !i || i === `4fe75bbc5a674f4f9b356b5c90567da5` ? r : !n || gn(t, n) || hn(n) ? null : r;
}
function An(e, t, n) {
  let r = he(e);
  if (r && (r.width ?? 0) >= 1920) return $(r.url, r.heroCopy);
  if (!n)
    return t?.landscapeUrl
      ? $(t.landscapeUrl, t.landscapeHeroCopy)
      : r
        ? $(r.url, r.heroCopy)
        : null;
}
function jn(e) {
  Q.has(e) ||
    On.has(e) ||
    (On.add(e),
    y
      .cacheDetailHero(e)
      .then((t) => {
        t.status === `ok`
          ? Q.set(e, t.data)
          : n(`debug`, `Library.DetailHeroStoreFailed`, `detail hero store failed`, {
              ...d(t.error),
              context: { error: m(t.error) },
            });
      })
      .catch((e) =>
        n(`debug`, `Library.DetailHeroStoreFailed`, `detail hero store failed`, {
          ...d(e),
          context: { error: m(e) },
        }),
      )
      .finally(() => On.delete(e)));
}
function Mn(e) {
  let t = !1,
    n = new Image();
  return (
    (n.decoding = `async`),
    (n.onload = () => {
      t || jn(e);
    }),
    (n.src = e),
    () => {
      (t = !0), (n.onload = null);
    }
  );
}
var Nn = { all: [`storeProductArt`], namespace: (e, t) => [`storeProductArt`, e, t] },
  Pn = 6048e5;
function Fn(e, t) {
  return {
    queryKey: Nn.namespace(e, t ?? ``),
    queryFn: async () => {
      let e = await y.getStoreProductArt(t);
      return e.status === `error`
        ? (n(`warn`, `Library.StoreArtReadFailed`, `read failed; art will be omitted`, {
            ...d(e.error),
            context: { err: m(e.error) },
          }),
          null)
        : e.data;
    },
    staleTime: Pn,
    gcTime: Pn,
    retry: !1,
    networkMode: `offlineFirst`,
  };
}
function In(e) {
  let { i18n: t } = a();
  return s({ ...Fn(t.language, e), enabled: !!e });
}
async function Ln(e, t, n, r, i) {
  let a = kn(n, r, i),
    o = An(r, a ? await e.fetchQuery(Fn(t, a)).catch(() => null) : null, !1);
  o && !o.localUrl && jn(o.sourceUrl);
}
var Rn = { all: [`launchArgsPreview`] };
function zn(e, t, r) {
  return s({
    queryKey: [...Rn.all, g(e), ...t],
    queryFn: async () => {
      let t = await y.previewLaunchArgs(e);
      return t.status === `error`
        ? (n(`warn`, `Library.LaunchArgsPreviewFailed`, `preview failed; hiding it`, {
            ...d(t.error),
            context: { err: m(t.error) },
          }),
          null)
        : t.data;
    },
    enabled: r,
  });
}
export {
  Tt as $,
  ln as A,
  ke as At,
  Wt as B,
  nn as C,
  Ie as Ct,
  $t as D,
  Re as Dt,
  Qt as E,
  Fe as Et,
  Lt as F,
  Mt as G,
  Pt as H,
  It as I,
  z as J,
  jt as K,
  Rt as L,
  Xt as M,
  Zt as N,
  tn as O,
  w as Ot,
  qt as P,
  Dt as Q,
  Ut as R,
  U as S,
  Le as St,
  fn as T,
  Be as Tt,
  Ft as U,
  Vt as V,
  Nt as W,
  At as X,
  kt as Y,
  Ot as Z,
  vn as _,
  Ke as _t,
  In as a,
  nt as at,
  G as b,
  Ue as bt,
  Mn as c,
  ut as ct,
  wn as d,
  k as dt,
  wt as et,
  Dn as f,
  Qe as ft,
  pn as g,
  E as gt,
  Sn as h,
  D as ht,
  Nn as i,
  vt as it,
  Yt as j,
  x as jt,
  en as k,
  Oe as kt,
  J as l,
  et as lt,
  Cn as m,
  $e as mt,
  zn as n,
  bt as nt,
  An as o,
  dt as ot,
  K as p,
  O as pt,
  B as q,
  Ln as r,
  P as rt,
  kn as s,
  lt as st,
  Rn as t,
  F as tt,
  q as u,
  tt as ut,
  gn as v,
  Ge as vt,
  W as w,
  He as wt,
  bn as x,
  Pe as xt,
  _n as y,
  ze as yt,
  Bt as z,
};
//# sourceMappingURL=useLaunchArgsPreview.js.map
