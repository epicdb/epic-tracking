import { r as e } from "./rolldown-runtime.js";
import { S as t, c as n, i as r, o as i } from "./global.js";
import { I as a, n as o } from "./EdsViewModeSelect.js";
import {
  A as s,
  At as c,
  C as l,
  Ct as u,
  Et as d,
  F as f,
  Mt as p,
  N as m,
  Nt as h,
  Ot as ee,
  Pt as g,
  Q as _,
  Tt as v,
  _t as te,
  bt as ne,
  d as re,
  ft as ie,
  gt as ae,
  ht as oe,
  jt as se,
  k as ce,
  lt as le,
  mt as y,
  pt as ue,
  ut as de,
  v as fe,
  vt as pe,
  wt as me,
  xt as he,
  yt as ge,
} from "./notificationStore.js";
import { T as _e, j as ve, k as b, n as x, y as ye } from "./ipc.js";
import { o as be, u as xe } from "./productStateStore.js";
import { n as S, r as Se } from "./bindings.js";
import { n as C } from "./unwrapResult.js";
function Ce(e) {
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
              oe(
                e,
                () => t.signal,
                () => (n = !0),
              );
            },
            u = pe(t.options, t.fetchOptions),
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
                c = i ? te : ae;
              return { pages: c(e.pages, o, s), pageParams: c(e.pageParams, r, s) };
            };
          if (i && a.length) {
            let e = i === `backward`,
              t = e ? we : w,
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
function we(e, { pages: t, pageParams: n }) {
  return t.length > 0 ? e.getPreviousPageParam?.(t[0], t, n[0], n) : void 0;
}
function Te(e, t) {
  return t ? w(e, t) != null : !1;
}
function Ee(e, t) {
  return !t || !e.getPreviousPageParam ? !1 : we(e, t) != null;
}
var De = class extends p {
  constructor(e = {}) {
    super(), (this.config = e), (this.#e = new Set()), (this.#t = new Map()), (this.#n = 0);
  }
  #e;
  #t;
  #n;
  build(e, t, n) {
    let r = new de({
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
    y.batch(() => {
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
    y.batch(() => {
      this.listeners.forEach((t) => {
        t(e);
      });
    });
  }
  resumePausedMutations() {
    let e = this.getAll().filter((e) => e.state.isPaused);
    return y.batch(() => Promise.all(e.map((e) => e.continue().catch(v))));
  }
};
function T(e) {
  return e.options.scope?.id;
}
var Oe = class extends p {
    constructor(e = {}) {
      super(), (this.config = e), (this.#e = new Map());
    }
    #e;
    build(e, t, n) {
      let r = t.queryKey,
        i = t.queryHash ?? he(r, t),
        a = this.get(i);
      return (
        a ||
          ((a = new ie({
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
      y.batch(() => {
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
      return this.getAll().find((e) => me(t, e));
    }
    findAll(e = {}) {
      let t = this.getAll();
      return Object.keys(e).length > 0 ? t.filter((t) => me(e, t)) : t;
    }
    notify(e) {
      y.batch(() => {
        this.listeners.forEach((t) => {
          t(e);
        });
      });
    }
    onFocus() {
      y.batch(() => {
        this.getAll().forEach((e) => {
          e.onFocus();
        });
      });
    }
    onOnline() {
      y.batch(() => {
        this.getAll().forEach((e) => {
          e.onOnline();
        });
      });
    }
  },
  ke = class {
    #e;
    #t;
    #n;
    #r;
    #i;
    #a;
    #o;
    #s;
    constructor(e = {}) {
      (this.#e = e.queryCache || new Oe()),
        (this.#t = e.mutationCache || new De()),
        (this.#n = e.defaultOptions || {}),
        (this.#r = new Map()),
        (this.#i = new Map()),
        (this.#a = 0);
    }
    mount() {
      this.#a++,
        this.#a === 1 &&
          ((this.#o = se.subscribe(async (e) => {
            e && (await this.resumePausedMutations(), this.#e.onFocus());
          })),
          (this.#s = ue.subscribe(async (e) => {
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
        : (e.revalidateIfStale && n.isStaleByTime(ee(t.staleTime, n)) && this.prefetchQuery(t),
          Promise.resolve(r));
    }
    getQueriesData(e) {
      return this.#e.findAll(e).map(({ queryKey: e, state: t }) => [e, t.data]);
    }
    setQueryData(e, t, n) {
      let r = this.defaultQueryOptions({ queryKey: e }),
        i = this.#e.get(r.queryHash)?.state.data,
        a = ge(t, i);
      if (a !== void 0) return this.#e.build(this, r).setData(a, { ...n, manual: !0 });
    }
    setQueriesData(e, t, n) {
      return y.batch(() =>
        this.#e.findAll(e).map(({ queryKey: e }) => [e, this.setQueryData(e, t, n)]),
      );
    }
    getQueryState(e) {
      let t = this.defaultQueryOptions({ queryKey: e });
      return this.#e.get(t.queryHash)?.state;
    }
    removeQueries(e) {
      let t = this.#e;
      y.batch(() => {
        t.findAll(e).forEach((e) => {
          t.remove(e);
        });
      });
    }
    resetQueries(e, t) {
      let n = this.#e;
      return y.batch(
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
        r = y.batch(() => this.#e.findAll(e).map((e) => e.cancel(n)));
      return Promise.all(r).then(v).catch(v);
    }
    invalidateQueries(e, t = {}) {
      return y.batch(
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
        r = y.batch(() =>
          this.#e
            .findAll(e)
            .filter((e) => !e.isDisabled() && !e.isStatic())
            .map((e) => {
              let t = e.fetch(void 0, n);
              return (
                n.throwOnError || (t = t.catch(v)),
                e.state.fetchStatus === `paused` ? Promise.resolve() : t
              );
            }),
        );
      return Promise.all(r).then(v);
    }
    fetchQuery(e) {
      let t = this.defaultQueryOptions(e);
      t.retry === void 0 && (t.retry = !1);
      let n = this.#e.build(this, t);
      return n.isStaleByTime(ee(t.staleTime, n)) ? n.fetch(t) : Promise.resolve(n.state.data);
    }
    prefetchQuery(e) {
      return this.fetchQuery(e).then(v).catch(v);
    }
    fetchInfiniteQuery(e) {
      return (e.behavior = Ce(e.pages)), this.fetchQuery(e);
    }
    prefetchInfiniteQuery(e) {
      return this.fetchInfiniteQuery(e).then(v).catch(v);
    }
    ensureInfiniteQueryData(e) {
      return (e.behavior = Ce(e.pages)), this.ensureQueryData(e);
    }
    resumePausedMutations() {
      return ue.isOnline() ? this.#t.resumePausedMutations() : Promise.resolve();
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
      this.#r.set(ne(e), { queryKey: e, defaultOptions: t });
    }
    getQueryDefaults(e) {
      let t = [...this.#r.values()],
        n = {};
      return (
        t.forEach((t) => {
          d(e, t.queryKey) && Object.assign(n, t.defaultOptions);
        }),
        n
      );
    }
    setMutationDefaults(e, t) {
      this.#i.set(ne(e), { mutationKey: e, defaultOptions: t });
    }
    getMutationDefaults(e) {
      let t = [...this.#i.values()],
        n = {};
      return (
        t.forEach((t) => {
          d(e, t.mutationKey) && Object.assign(n, t.defaultOptions);
        }),
        n
      );
    }
    defaultQueryOptions(e) {
      if (e._defaulted) return e;
      let t = { ...this.#n.queries, ...this.getQueryDefaults(e.queryKey), ...e, _defaulted: !0 };
      return (
        (t.queryHash ||= he(t.queryKey, t)),
        t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== `always`),
        t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
        !t.networkMode && t.persister && (t.networkMode = `offlineFirst`),
        t.queryFn === c && (t.enabled = !1),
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
function E(e) {
  let t = e?.();
  t instanceof Promise &&
    t.then(void 0, (e) => {
      n(`debug`, `App.EventUnlistenFailed`, `unlisten failed: ${h(e)}`, g(e));
    });
}
async function Ae() {
  return C(await S.getExternalLibrary());
}
async function je() {
  return C(await S.getExternalSourceStates());
}
async function Me(e, t) {
  return C(await S.setExternalSourceEnabled(e, t));
}
async function Ne(e) {
  C(await S.launchExternalGame(e));
}
async function Pe(e) {
  return C(await S.hideExternalItem(e));
}
async function Fe(e) {
  return C(await S.unhideExternalItem(e));
}
async function Ie(e, t) {
  return C(await S.getExternalGameMetadata(e, t));
}
function Le(e) {
  return Se.externalLibraryUpdatedEvent.listen(() => e());
}
var D = e(t(), 1),
  O = {
    all: [`externalLibrary`],
    games: [`externalLibrary`, `games`],
    sourceStates: [`externalLibrary`, `sourceStates`],
  };
function Re() {
  let e = le();
  (0, D.useEffect)(() => {
    let t,
      n = !1,
      r = () => {
        e.invalidateQueries({ queryKey: O.all });
      };
    return (
      Le(r).then((e) => {
        n ? E(e) : ((t = e), r());
      }),
      () => {
        (n = !0), E(t);
      }
    );
  }, [e]);
}
function ze() {
  return _({ queryKey: O.games, queryFn: Ae, staleTime: 1 / 0 });
}
function Be(e) {
  if (!Array.isArray(e)) return typeof e == `string` ? Ve(e) : `<unkeyed>`;
  let t = [];
  for (let n of e) {
    if (typeof n != `string`) break;
    let e = Ve(n);
    if (e === ``) break;
    t.push(e);
  }
  let n = e.length - t.length,
    r = t.length > 0 ? t.join(`/`) : `<opaque>`;
  return n > 0 ? `${r} (+${n})` : r;
}
function Ve(e) {
  return !/^[a-zA-Z][a-zA-Z0-9_-]{0,39}$/.test(e) || /^[0-9a-f]{16,}$/i.test(e) ? `` : e;
}
function He(e) {
  return e?.errorReported === !0;
}
function Ue(e, t, r, i) {
  let a = { key: r, error: h(i) };
  f(i)
    ? n(`warn`, e, `${t} failed (backend already reported it)`, { ...g(i), context: a })
    : n(`error`, e, `${t} failed`, { context: a });
}
var k = new ke({
    queryCache: new Oe({
      onError: (e, t) => {
        He(t.meta) || Ue(`Query.FetchFailed`, `query`, Be(t.queryKey), e);
      },
    }),
    mutationCache: new De({
      onError: (e, t, n, r) => {
        He(r.meta) || Ue(`Query.MutationFailed`, `mutation`, Be(r.options.mutationKey), e);
      },
    }),
    defaultOptions: {
      queries: { staleTime: 0, gcTime: 864e5, retry: 2, refetchOnWindowFocus: !0 },
    },
  }),
  We = { poodle: `Twinmotion`, ecc92c9d225843f5827847052fb9f5f3: `RealityScan` };
function Ge(e) {
  return e in We;
}
function Ke(e) {
  return We[e] ?? null;
}
function A(e) {
  return e === `ue` || Ge(e);
}
var j = r((e) => ({
  catalog: {},
  outOfBand: {},
  setCatalog: (t, n) =>
    e((e) => {
      if (n?.partial) return { catalog: { ...e.catalog, ...t } };
      let r = {};
      for (let t in e.catalog) {
        let n = e.catalog[t];
        n && A(n.namespace) && (r[t] = n);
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
function qe() {
  return _({ ...on, select: (e) => e.catalog });
}
function Je(e) {
  return j((t) => t.catalog[e]);
}
var Ye = [`librarySettings`],
  M = !1,
  Xe = 0,
  N = new Map();
function Ze() {
  return M;
}
function Qe() {
  (M = !1), N.clear();
}
function P(e, t) {
  e(t), k.setQueryData(Ye, (e) => e && { ...e, hiddenItems: t });
}
function $e(e, t) {
  m.getState().accountId === e.account &&
    ((M = !0),
    (e.inFlight.confirmed = t.includes(e.appId)),
    e.seq === Xe && P(e.setHiddenItems, t));
}
function et(e) {
  if (m.getState().accountId !== e.account) return;
  let t = b.getState().hiddenItems;
  if (
    (P(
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
  let n = l(e.game, j.getState().catalog[e.game.appId.itemId]);
  e.addToast(
    e.wasHidden
      ? e.t(`hidden.errors.unhideFailed`, { title: n })
      : e.t(`hidden.errors.hideFailed`, { title: n }),
    `error`,
  );
}
function tt(e) {
  e.inFlight.pending--,
    e.inFlight.pending === 0 && N.get(e.appId) === e.inFlight && N.delete(e.appId);
}
function nt() {
  let { t: e } = a(`library`),
    t = re((e) => e.addToast);
  return (0, D.useCallback)(
    (n, r) => {
      let i = s(n.appId);
      r && b.getState().endHiddenReveal();
      let { hiddenItems: a, setHiddenItems: o } = b.getState(),
        c = !r;
      P(o, r ? (a.includes(i) ? a : [...a, i]) : a.filter((e) => e !== i));
      let l = ++Xe,
        u = m.getState().accountId,
        d = N.get(i),
        f =
          d !== void 0 && d.account === u
            ? d
            : { account: u, pending: 0, latestSeq: l, confirmed: c };
      N.set(i, f), f.pending++, (f.latestSeq = l);
      let p = {
        appId: i,
        game: n,
        wasHidden: c,
        seq: l,
        account: u,
        inFlight: f,
        setHiddenItems: o,
        addToast: t,
        t: e,
      };
      x(`set_library_item_hidden`, { hidden: r, appId: i })
        .then((e) => $e(p, e))
        .catch(() => et(p))
        .finally(() => tt(p));
    },
    [t, e],
  );
}
function rt() {
  let e = nt();
  return (0, D.useCallback)(
    (t) => {
      let n = s(t.appId);
      e(t, !b.getState().hiddenItems.includes(n));
    },
    [e],
  );
}
function it() {
  return (
    (0, D.useEffect)(() => () => b.getState().endHiddenReveal(), []),
    b((e) => e.revealHiddenForSearch)
  );
}
var at = 500;
function ot(e) {
  return e in _e;
}
async function st() {
  try {
    return { ok: !0, settings: ut(await x(`get_library_settings`)) };
  } catch (e) {
    return (
      n(`warn`, `Library.SettingsLoadFailed`, `get_library_settings failed`, {
        ...g(e),
        context: { error: h(e) },
      }),
      { ok: !1 }
    );
  }
}
function F(e) {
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
function ct(e, t) {
  return (
    e.librarySettingsHydrated !== t.librarySettingsHydrated ||
    JSON.stringify(F(e)) !== JSON.stringify(F(t))
  );
}
async function lt(e) {
  let t = F(e);
  try {
    await x(`set_library_settings`, {
      settings: t,
      userInitiated: e.lastChangeOrigin !== `launcher`,
    });
  } catch (e) {
    n(`warn`, `Library.SettingsSaveFailed`, `set_library_settings failed`, {
      ...g(e),
      context: { error: h(e) },
    });
  }
}
function ut(e) {
  let t = {};
  return (
    o(e.viewMode) && (t.viewMode = e.viewMode),
    ot(e.sortOrder) && (t.sortOrder = e.sortOrder),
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
    !Ze() &&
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
function dt() {
  let e = m((e) => e.accountId),
    t = (0, D.useRef)(null),
    n = (0, D.useRef)(null),
    r = (0, D.useRef)(!1);
  (0, D.useEffect)(() => {
    Qe(),
      b.getState().librarySettingsHydrated ||
        ((r.current = !0),
        st().then((e) => {
          e.ok && b.setState({ ...e.settings, librarySettingsHydrated: !0 }), (r.current = !1);
        }));
  }, [e]),
    (0, D.useEffect)(() => {
      let i = b.subscribe((e, i) => {
        ct(e, i) &&
          (t.current && (clearTimeout(t.current), (t.current = null), (n.current = null)),
          r.current ||
            (e.librarySettingsHydrated &&
              ((n.current = e),
              (t.current = setTimeout(() => {
                (t.current = null), (n.current = null), lt(e);
              }, at)))));
      });
      return () => {
        i(), (t.current &&= (clearTimeout(t.current), null));
        let r = n.current;
        (n.current = null), r && m.getState().accountId === e && lt(r);
      };
    }, [e]);
}
var I = {
    installed: [`bridge`, `installed`],
    recentlyPlayed: [`bridge`, `recentlyPlayed`],
    running: [`bridge`, `running`],
    diskSizes: [`bridge`, `diskSizes`],
  },
  L = { all: [`lastPlayed`] };
function ft() {
  return new Promise((e) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => e());
    });
  });
}
function pt() {
  let { data: e } = _({
    queryKey: L.all,
    queryFn: async () => (await ft(), x(`get_last_played`)),
    staleTime: 3e5,
    gcTime: 36e5,
  });
  return e;
}
var mt = 21e3,
  ht = 15e3,
  gt = 1,
  R = { request: null, phase: `idle`, resolvedRelationshipId: null, dismissed: !1 };
function z(e) {
  return {
    namespace: e.target?.namespaceId ?? null,
    item: e.target?.itemId ?? null,
    offer: e.target?.offerId ?? null,
    acquisition: e.acquisition,
  };
}
var _t = r((e, t) => ({
  ...R,
  filterSnapshot: null,
  requestFocus: (r) => {
    let i = t();
    i.request &&
      (i.phase === `pending` || i.phase === `timedOut`) &&
      n(`debug`, `Library.Focus.Cancelled`, `focus request replaced by a newer one`, {
        reason: `replaced`,
        trigger: i.request.trigger,
        context: z(i.request),
      });
    let a = Date.now(),
      o = {
        id: gt++,
        target: r.target,
        preview: r.preview ?? null,
        trigger: r.trigger,
        acquisition: r.acquisition,
        requestedAt: a,
        deadline: a + (r.acquisition ? mt : ht),
      };
    return (
      e({ request: o, phase: `pending`, resolvedRelationshipId: null, dismissed: !1 }),
      n(`debug`, `Library.Focus.Requested`, `library focus requested`, {
        trigger: o.trigger,
        context: { ...z(o), hasPreview: o.preview !== null },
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
        context: { ...z(a), relationshipId: i, dismissed: c },
      });
  },
  timeout: (r) => {
    let { request: i, phase: a, dismissed: o } = t();
    if (!i || i.id !== r || a !== `pending`) return;
    let s = Date.now() - i.requestedAt;
    i.acquisition && (!i.target || o)
      ? (e(R),
        n(`warn`, `Library.Focus.NotFound`, `acquired game did not arrive; giving up`, {
          trigger: i.trigger,
          duration_ms: s,
          reason: `no_arrival`,
          context: { ...z(i), dismissed: o },
        }))
      : i.acquisition
        ? (e({ phase: `timedOut` }),
          n(`warn`, `Library.Focus.TimedOut`, `acquired game not in the library yet`, {
            trigger: i.trigger,
            duration_ms: s,
            context: z(i),
          }))
        : (e(R),
          n(`warn`, `Library.Focus.NotFound`, `focused game not found in the library`, {
            trigger: i.trigger,
            duration_ms: s,
            reason: `deadline`,
            context: z(i),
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
          context: { ...z(i), phase: a },
        }),
      e(R));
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
          context: { ...z(i), phase: a, dismissed: !0 },
        }));
  },
  clear: () => {
    t().request && e(R);
  },
  notShown: (r) => {
    let { request: i, resolvedRelationshipId: a } = t();
    i &&
      i.id === r &&
      (e(R),
      n(`warn`, `Library.Focus.NotFound`, `focused game has no row in the list; giving up`, {
        trigger: i.trigger,
        duration_ms: Date.now() - i.requestedAt,
        reason: `no_row`,
        context: { ...z(i), relationshipId: a },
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
function vt(e) {
  return e === `pending` || e === `timedOut`;
}
var yt = mt;
function bt(e, t, r) {
  n(`warn`, `Library.Focus.OptimisticDropped`, `authoritative library lacks the bought game`, {
    reason: t,
    duration_ms: r - e.insertedAt,
    context: { relationshipId: e.item.relationshipId },
  });
}
var xt = r((e, t) => ({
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
      setTimeout(() => t().settleHeld(), yt),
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
      o < yt
        ? (n(`debug`, `Library.Focus.OptimisticHeld`, `refresh lacks the bought game; held`, {
            reason: `within_hold_window`,
            duration_ms: o,
            context: { relationshipId: t },
          }),
          l.push(e.heldAbsent ? e : { ...e, heldAbsent: !0 }))
        : bt(e, `absent_from_refresh`, a);
    }
    (l.length !== o.length || l.some((e, t) => e !== o[t])) && e({ entries: l });
  },
  settleHeld: (n = Date.now()) => {
    let { entries: r } = t(),
      i = r.filter(
        (e) => !e.heldAbsent || n - e.insertedAt < yt || (bt(e, `absent_through_window`, n), !1),
      );
    i.length !== r.length && e({ entries: i });
  },
  clear: () => {
    (t().entries.length > 0 || t().lastReconciled) && e({ entries: [], lastReconciled: null });
  },
}));
function St(e, t, n) {
  let r = null;
  for (let i of n) {
    if (i.accountId !== t) continue;
    let n = i.item.relationshipId;
    (r ?? e).some((e) => e.relationshipId === n) || (r = [...(r ?? e), i.item]);
  }
  return r ?? e;
}
var B = [`globalAppSettings`];
function Ct() {
  return _({ queryKey: B, queryFn: () => x(`get_settings`), staleTime: 1 / 0, gcTime: 1 / 0 });
}
function wt() {
  let e = le();
  (0, D.useEffect)(() => {
    let t = null,
      r = !1,
      i = () => void e.invalidateQueries({ queryKey: B });
    return (
      (async () => {
        try {
          let e = await Se.globalSettingsChangedEvent.listen(() => {
            n(`debug`, `Settings.SavedReread`, `settings saved, re-reading`), i();
          });
          if (r) {
            e();
            return;
          }
          (t = e), i();
        } catch (e) {
          n(`warn`, `Settings.ChangedListenerUnavailable`, `settings change listener unavailable`, {
            ...g(e),
          });
        }
      })(),
      () => {
        (r = !0), t?.();
      }
    );
  }, [e]);
}
var V = r()(
  ve(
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
function Tt(e) {
  return V((t) => t.titles.get(e));
}
function Et(e) {
  return V((t) => t.busy.has(e));
}
function Dt(e) {
  return V((t) => t.awaiting.has(e));
}
function Ot() {
  return V((e) => e.awaiting.size > 0);
}
function kt() {
  return V((e) => {
    for (let t of e.titles.values()) if (t.accountLinkRequired) return !0;
    return !1;
  });
}
function At(e) {
  return V.getState().titles.get(e);
}
function jt() {
  return [...V.getState().awaiting];
}
function Mt(e) {
  return e.platformSupported && !e.stateUndeterminable && e.clientPresent && e.gameInstalled;
}
var Nt = `
`;
function Pt(e) {
  let t = [];
  for (let [n, r] of e.titles) Mt(r) && t.push(n);
  return t.sort().join(Nt);
}
function Ft(e) {
  return [...e.titles.keys()].sort().join(Nt);
}
function It(e) {
  return e ? e.split(Nt) : [];
}
function Lt(e) {
  return It(e);
}
function Rt(e) {
  return It(e);
}
var zt = [`refused`, `unauthorized`];
function Bt(e) {
  return zt.includes(e);
}
var Vt = r()(
    ve(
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
              let t = s(e.appId);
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
  Ht = `
`;
function Ut(e) {
  let t = [];
  for (let [n, r] of e.statuses) r === `incompatible` && t.push(n);
  return t.sort().join(Ht);
}
function Wt(e) {
  return e ? e.split(Ht) : [];
}
function Gt(e) {
  return Vt((t) => {
    if (t.statuses.get(e) === `incompatible`) return `incompatible`;
    let n = t.failureReasons.get(e);
    return n === void 0 ? (t.pending.has(e) ? `pending` : `none`) : Bt(n) ? n : `unresolved`;
  });
}
var H = !1,
  U = !1;
function Kt() {
  H = !1;
}
function qt() {
  U = !1;
}
var W = () => H || U;
function Jt(e, t) {
  W() &&
    t(() => {
      W() && e.refetchQueries({ queryKey: G, exact: !0 });
    });
}
function Yt(e, t) {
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
  Xt = () => x(`get_installed_games`),
  Zt = new WeakSet();
function Qt(e) {
  Zt.has(e) ||
    (Zt.add(e),
    e.setQueryDefaults(G, { queryFn: rn }),
    e.setQueryDefaults(I.installed, { queryFn: Xt }));
}
function $t(e, t) {
  if (!e || e.accountId !== t.accountId) return t.library.items;
  let n = e.library.items,
    r = t.library.items;
  return n.length === 0 ? r : r.length < n.length ? n : r;
}
function en(e) {
  let { catalog: t, outOfBand: n } = j.getState(),
    r = {};
  for (let { appId: i } of e) {
    let e = t[i.itemId];
    e && !(i.itemId in n) && !A(e.namespace) && (r[i.itemId] = e);
  }
  return r;
}
function tn(e, t, n, r, i) {
  return !i.toLowerCase().startsWith(`en`) ||
    (e !== void 0 && e.accountId === t.accountId && e.library.items.length !== 0) ||
    t.library.fromCache === !0 ||
    n.length === 0
    ? !1
    : n.some((e) => !r[e.appId.itemId]);
}
function nn(e, t) {
  Qt(e), (window.__BOOTSTRAP_PROMISE__ = void 0);
  let n = e.getQueryData(G);
  n !== void 0 &&
    n.accountId !== t.accountId &&
    (b.getState().setLibraryAuthoritativeReceived(!1),
    b.getState().setLibraryRefreshFailed(!1),
    b.getState().setCatalogAuthoritativeReceived(!1),
    b.getState().resetColdCatalogHold(),
    V.getState().reset());
  let r = $t(n, t),
    a = n !== void 0 && r === n.library.items,
    o = a
      ? H && !t.catalogIsSlim
        ? { ...n.catalog, ...t.catalog }
        : { ...t.catalog, ...n.catalog }
      : n === void 0
        ? { ...en(t.library.items), ...t.catalog }
        : t.catalog;
  t.catalogIsSlim
    ? ((H = !0), (U = !0))
    : (Object.keys(t.catalog).length > 0 && (H = !1), a || (U = !1));
  let c = a
    ? { ...t, library: { ...n.library }, catalog: o }
    : o === t.catalog
      ? t
      : { ...t, catalog: o };
  a || xt.getState().reconcile(t.library, t.accountId),
    e.setQueryData(G, c),
    j.getState().setCatalog(o),
    be.getState().setAllProductStates(t.productStates);
  let l = Vt.getState();
  if (
    (l.reset(),
    l.setIncompatibleIds((t.incompatibleOnPlatform ?? []).map(s)),
    l.setAvailabilityFailures(
      (t.availabilityFailures ?? []).map(({ appId: e, reason: t }) => ({ key: s(e), reason: t })),
    ),
    l.setPending((t.pendingOnPlatform ?? []).map(s)),
    !b.getState().librarySettingsHydrated)
  ) {
    let e = ut(t.librarySettings);
    b.setState({ ...e, librarySettingsHydrated: !0 });
  }
  t.collections.length > 0 && e.setQueryData(xe.all(t.accountId), t.collections),
    t.externalGames?.length &&
      e.getQueryData(O.games) === void 0 &&
      (e.setQueryData(O.games, t.externalGames),
      e.invalidateQueries({ queryKey: O.games, exact: !0 })),
    e.setQueryData(I.installed, t.installedGames),
    e.getQueryData(B) === void 0 && e.setQueryData(B, t.globalAppSettings);
  let u = n === void 0 || n.accountId !== t.accountId;
  return (
    u && ye(`library-data-loaded`),
    u && t.recentlyPlayed && e.setQueryData(I.recentlyPlayed, t.recentlyPlayed),
    u && t.lastPlayed && e.setQueryData(L.all, t.lastPlayed),
    tn(n, t, r, o, i.language ?? ``) && b.getState().armColdCatalogHold(),
    c
  );
}
async function rn() {
  let e = window,
    t = e.__BOOTSTRAP_PROMISE__,
    n;
  if (t) {
    e.__BOOTSTRAP_PROMISE__ = void 0;
    try {
      n = await t;
    } catch {
      n = await x(`get_library_full_bundle`);
    }
  } else n = await x(`get_library_full_bundle`);
  return nn(k, n);
}
var an = 18e5,
  on = {
    queryKey: G,
    queryFn: rn,
    staleTime: 3e5,
    gcTime: 36e5,
    networkMode: `offlineFirst`,
    refetchOnWindowFocus: (e) => W() || Date.now() - e.state.dataUpdatedAt > an,
  },
  sn = `4fe75bbc5a674f4f9b356b5c90567da5`;
function K(e, t) {
  return e.namespaceId !== `fn` ||
    e.itemId === `4fe75bbc5a674f4f9b356b5c90567da5` ||
    !t ||
    t.entitlementType !== `EXECUTABLE`
    ? !1
    : t.categories.some((e) => e.path === `games`);
}
function cn(e, t) {
  return !t || !ce(e) ? !1 : K({ namespaceId: t.namespace, itemId: t.id, appName: `` }, t);
}
function ln(e, t) {
  return K(e, t[e.itemId]);
}
function un(e, t) {
  return ln(e.appId, t);
}
var dn = {
  prod: `product-framework-admin-website-prod.ol.epicgames.net`,
  gamedev: `product-framework-admin-website-gd.ol.epicgames.net`,
  ci: `product-framework-admin-website-ci.ol.epicgames.net`,
};
function fn(e, t, n) {
  let r = new URL(`https://${dn[e]}`);
  return (
    (r.pathname = `/store/all/product/all/sandbox/${encodeURIComponent(t)}/items/${encodeURIComponent(n)}`),
    r.toString()
  );
}
var q = {
    all: [`selectiveDownload`],
    game: (e) => [`selectiveDownload`, e.namespaceId, e.itemId, e.appName],
  },
  J = {
    all: [`manifestInfo`],
    game: (e, t) =>
      t && t.length > 0
        ? [`manifestInfo`, e.namespaceId, e.itemId, e.appName, JSON.stringify([...t].sort())]
        : [`manifestInfo`, e.namespaceId, e.itemId, e.appName],
  },
  Y = 18e5,
  pn = 36e5;
function mn(e, t) {
  let { purpose: n } = t;
  return _({
    queryKey: q.game(e),
    queryFn: () => x(`get_selective_download_info`, { appId: e, purpose: n }),
    staleTime: Y,
    gcTime: pn,
    networkMode: `offlineFirst`,
    enabled: t.enabled ?? !0,
    retry: X,
  });
}
var X = !1;
function hn(e, t) {
  let { selectedTags: n, purpose: r } = t;
  return _({
    queryKey: J.game(e, n),
    queryFn: () =>
      x(`get_manifest_info`, {
        appId: e,
        selectedTags: n && n.length > 0 ? [...n] : null,
        purpose: r,
      }),
    staleTime: Y,
    gcTime: pn,
    networkMode: `offlineFirst`,
    enabled: t.enabled ?? !0,
    retry: X,
  });
}
var Z = new Set();
function gn(e, t, n) {
  let r = s(t);
  if (Z.has(r)) return;
  let i = vn(e, q.game(t), () => x(`get_selective_download_info`, { appId: t, purpose: n }));
  i !== null &&
    (Z.add(r),
    e
      .prefetchQuery({ queryKey: q.game(t), queryFn: i.queryFn, staleTime: Y, retry: X })
      .then(() => {
        if (i.failed()) {
          Z.delete(r);
          return;
        }
        let a = e.getQueryData(q.game(t));
        (a?.components && a.components.length !== 0) || _n(e, t, n);
      }));
}
var Q = new Set();
function _n(e, t, n) {
  let r = s(t);
  if (Q.has(r)) return;
  let i = vn(e, J.game(t), () =>
    x(`get_manifest_info`, { appId: t, selectedTags: null, purpose: n }),
  );
  i !== null &&
    (Q.add(r),
    e
      .prefetchQuery({ queryKey: J.game(t), queryFn: i.queryFn, staleTime: Y, retry: X })
      .then(() => {
        i.failed() && Q.delete(r);
      }));
}
function vn(e, t, n) {
  if (e.getQueryCache().find({ queryKey: t, exact: !0 })?.isActive()) return null;
  let r = !1;
  return {
    queryFn: () => ((r = !0), n()),
    failed: () =>
      e.getQueryState(t)?.status === `error` &&
      (r && e.refetchQueries({ queryKey: t, exact: !0, type: `active` }), !0),
  };
}
function yn() {
  Z.clear(), Q.clear();
}
var $ = new Map(),
  bn = new Set();
function xn(e, t) {
  let n = $.get(e) ?? t ?? null;
  return {
    sourceUrl: e,
    localUrl: n?.localUrl ?? null,
    palette: n?.palette.length ? n.palette : null,
  };
}
function Sn(e, t, n) {
  let r = t?.namespace ?? e.namespaceId;
  if (r !== `fn` || e.itemId === `4fe75bbc5a674f4f9b356b5c90567da5`) return r;
  if (!t || K(e, t)) return null;
  if (!ce(t)) return r;
  let i = t.mainGameItem?.id;
  return !i || i === `4fe75bbc5a674f4f9b356b5c90567da5` ? r : !n || cn(t, n) ? null : r;
}
function Cn(e, t, n) {
  let r = fe(e);
  if (r && (r.width ?? 0) >= 1920) return xn(r.url, r.heroCopy);
  if (!n)
    return t?.landscapeUrl
      ? xn(t.landscapeUrl, t.landscapeHeroCopy)
      : r
        ? xn(r.url, r.heroCopy)
        : null;
}
function wn(e) {
  $.has(e) ||
    bn.has(e) ||
    (bn.add(e),
    S.cacheDetailHero(e)
      .then((t) => {
        t.status === `ok`
          ? $.set(e, t.data)
          : n(`debug`, `Library.DetailHeroStoreFailed`, `detail hero store failed`, {
              ...g(t.error),
              context: { error: h(t.error) },
            });
      })
      .catch((e) =>
        n(`debug`, `Library.DetailHeroStoreFailed`, `detail hero store failed`, {
          ...g(e),
          context: { error: h(e) },
        }),
      )
      .finally(() => bn.delete(e)));
}
function Tn(e) {
  let t = !1,
    n = new Image();
  return (
    (n.decoding = `async`),
    (n.onload = () => {
      t || wn(e);
    }),
    (n.src = e),
    () => {
      (t = !0), (n.onload = null);
    }
  );
}
var En = { all: [`storeProductArt`], namespace: (e, t) => [`storeProductArt`, e, t] },
  Dn = 6048e5;
function On(e, t) {
  return {
    queryKey: En.namespace(e, t ?? ``),
    queryFn: async () => {
      let e = await S.getStoreProductArt(t);
      return e.status === `error`
        ? (n(`warn`, `Library.StoreArtReadFailed`, `read failed; art will be omitted`, {
            ...g(e.error),
            context: { err: h(e.error) },
          }),
          null)
        : e.data;
    },
    staleTime: Dn,
    gcTime: Dn,
    retry: !1,
    networkMode: `offlineFirst`,
  };
}
function kn(e) {
  let { i18n: t } = a();
  return _({ ...On(t.language, e), enabled: !!e });
}
async function An(e, t, n, r, i) {
  let a = Sn(n, r, i),
    o = Cn(r, a ? await e.fetchQuery(On(t, a)).catch(() => null) : null, !1);
  o && !o.localUrl && wn(o.sourceUrl);
}
var jn = { all: [`launchArgsPreview`] };
function Mn(e, t, r) {
  return _({
    queryKey: [...jn.all, s(e), ...t],
    queryFn: async () => {
      let t = await S.previewLaunchArgs(e);
      return t.status === `error`
        ? (n(`warn`, `Library.LaunchArgsPreviewFailed`, `preview failed; hiding it`, {
            ...g(t.error),
            context: { err: h(t.error) },
          }),
          null)
        : t.data;
    },
    enabled: r,
  });
}
export {
  vt as $,
  nn as A,
  Rt as B,
  Xt as C,
  Me as Ct,
  qt as D,
  Ee as Dt,
  Kt as E,
  Te as Et,
  jt as F,
  Et as G,
  Ot as H,
  At as I,
  B as J,
  Tt as K,
  Mt as L,
  Wt as M,
  Gt as N,
  Yt as O,
  Ce as Ot,
  Vt as P,
  xt as Q,
  Lt as R,
  W as S,
  Ne as St,
  on as T,
  E as Tt,
  kt as U,
  Ft as V,
  Dt as W,
  wt as X,
  Ct as Y,
  St as Z,
  un as _,
  ze as _t,
  kn as a,
  Ye as at,
  K as b,
  je as bt,
  Tn as c,
  rt as ct,
  gn as d,
  j as dt,
  _t as et,
  yn as f,
  Ge as ft,
  sn as g,
  O as gt,
  mn as h,
  k as ht,
  En as i,
  dt as it,
  Ut as j,
  Jt as k,
  Y as l,
  qe as lt,
  hn as m,
  Ke as mt,
  Mn as n,
  pt as nt,
  Cn as o,
  it as ot,
  q as p,
  A as pt,
  V as q,
  An as r,
  I as rt,
  Sn as s,
  nt as st,
  jn as t,
  L as tt,
  J as u,
  Je as ut,
  cn as v,
  Re as vt,
  G as w,
  Fe as wt,
  fn as x,
  Pe as xt,
  ln as y,
  Ie as yt,
  Pt as z,
};
//# sourceMappingURL=useLaunchArgsPreview.js.map
