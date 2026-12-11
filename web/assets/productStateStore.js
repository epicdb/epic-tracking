import { r as e } from "./rolldown-runtime.js";
import { S as t, c as n, i as r, o as i } from "./global.js";
import {
  $ as a,
  At as o,
  Et as s,
  F as c,
  Ft as l,
  I as u,
  Nt as d,
  Ot as f,
  P as p,
  Pt as m,
  Q as h,
  at as ee,
  ct as te,
  d as ne,
  ft as g,
  ht as _,
  it as re,
  nt as v,
  ot as y,
  rt as b,
  st as ie,
  tt as ae,
  ut as x,
} from "./notificationStore.js";
import { j as oe, n as S } from "./ipc.js";
function C(e, t) {
  let n = new Set(t);
  return e.filter((e) => !n.has(e));
}
function w(e, t, n) {
  let r = e.slice(0);
  return (r[t] = n), r;
}
var T = class extends d {
    #e;
    #t;
    #n;
    #r;
    #i;
    #a;
    #o;
    #s;
    #c;
    #l = [];
    constructor(e, t, n) {
      super(),
        (this.#e = e),
        (this.#r = n),
        (this.#n = []),
        (this.#i = []),
        (this.#t = []),
        this.setQueries(t);
    }
    onSubscribe() {
      this.listeners.size === 1 &&
        this.#i.forEach((e) => {
          e.subscribe((t) => {
            this.#p(e, t);
          });
        });
    }
    onUnsubscribe() {
      this.listeners.size || this.destroy();
    }
    destroy() {
      (this.listeners = new Set()),
        this.#i.forEach((e) => {
          e.destroy();
        });
    }
    setQueries(e, t) {
      (this.#n = e),
        (this.#r = t),
        _.batch(() => {
          let e = this.#i,
            t = this.#f(this.#n);
          t.forEach((e) => e.observer.setOptions(e.defaultedQueryOptions));
          let n = t.map((e) => e.observer),
            r = n.map((e) => e.getCurrentResult()),
            i = e.length !== n.length,
            a = n.some((t, n) => t !== e[n]),
            s = i || a,
            c = s
              ? !0
              : r.some((e, t) => {
                  let n = this.#t[t];
                  return !n || !o(e, n);
                });
          (s || c) &&
            (s && ((this.#l = t), (this.#i = n)),
            (this.#t = r),
            this.hasListeners() &&
              (s &&
                (C(e, n).forEach((e) => {
                  e.destroy();
                }),
                C(n, e).forEach((e) => {
                  e.subscribe((t) => {
                    this.#p(e, t);
                  });
                })),
              this.#m()));
        });
    }
    getCurrentResult() {
      return this.#t;
    }
    getQueries() {
      return this.#i.map((e) => e.getCurrentQuery());
    }
    getObservers() {
      return this.#i;
    }
    getOptimisticResult(e, t) {
      let n = this.#f(e),
        r = n.map((e) => e.observer.getOptimisticResult(e.defaultedQueryOptions)),
        i = n.map((e) => e.defaultedQueryOptions.queryHash);
      return [r, (e) => this.#d(e ?? r, t, i), () => this.#u(r, n)];
    }
    #u(e, t) {
      return t.map((n, r) => {
        let i = e[r];
        return n.defaultedQueryOptions.notifyOnChangeProps
          ? i
          : n.observer.trackResult(i, (e) => {
              t.forEach((t) => {
                t.observer.trackProp(e);
              });
            });
      });
    }
    #d(e, t, n) {
      if (t) {
        let r = this.#c,
          i =
            n !== void 0 && r !== void 0 && (r.length !== n.length || n.some((e, t) => e !== r[t]));
        return (
          (!this.#a || this.#t !== this.#s || i || t !== this.#o) &&
            ((this.#o = t),
            (this.#s = this.#t),
            n !== void 0 && (this.#c = n),
            (this.#a = f(this.#a, t(e)))),
          this.#a
        );
      }
      return e;
    }
    #f(e) {
      let t = new Map();
      this.#i.forEach((e) => {
        let n = e.options.queryHash;
        if (!n) return;
        let r = t.get(n);
        r ? r.push(e) : t.set(n, [e]);
      });
      let n = [];
      return (
        e.forEach((e) => {
          let r = this.#e.defaultQueryOptions(e),
            i = t.get(r.queryHash)?.shift() ?? new g(this.#e, r);
          n.push({ defaultedQueryOptions: r, observer: i });
        }),
        n
      );
    }
    #p(e, t) {
      let n = this.#i.indexOf(e);
      n !== -1 && ((this.#t = w(this.#t, n, t)), this.#m());
    }
    #m() {
      if (this.hasListeners()) {
        let e = this.#a,
          t = this.#u(this.#t, this.#l);
        e !== this.#d(t, this.#r?.combine) &&
          _.batch(() => {
            this.listeners.forEach((e) => {
              e(this.#t);
            });
          });
      }
    }
  },
  E = e(t(), 1);
function D({ queries: e, ...t }, n) {
  let r = x(n),
    i = te(),
    a = ie(),
    o = E.useMemo(
      () =>
        e.map((e) => {
          let t = r.defaultQueryOptions(e);
          return (t._optimisticResults = i ? `isRestoring` : `optimistic`), t;
        }),
      [e, r, i],
    );
  o.forEach((e) => {
    ae(e);
    let t = r.getQueryCache().get(e.queryHash);
    re(e, a, t);
  }),
    y(a);
  let [c] = E.useState(() => new T(r, o, t)),
    [l, u, d] = c.getOptimisticResult(o, t.combine),
    f = !i && t.subscribed !== !1;
  E.useSyncExternalStore(
    E.useCallback((e) => (f ? c.subscribe(_.batchCalls(e)) : s), [c, f]),
    () => c.getCurrentResult(),
    () => c.getCurrentResult(),
  ),
    E.useEffect(() => {
      c.setQueries(o, t);
    }, [o, t, c]);
  let p = l.some((e, t) => b(o[t], e))
    ? l.flatMap((e, t) => {
        let n = o[t];
        if (n && b(n, e)) {
          let e = new g(r, n);
          return v(n, e, a);
        }
        return [];
      })
    : [];
  if (p.length > 0) throw Promise.all(p);
  let m = l.find((e, t) => {
    let n = o[t];
    return (
      n &&
      ee({
        result: e,
        errorResetBoundary: a,
        throwOnError: n.throwOnError,
        query: r.getQueryCache().get(n.queryHash),
        suspense: n.suspense,
      })
    );
  });
  if (m?.error) throw m.error;
  return u(d());
}
var se = `Favorites`,
  O = `EGS_STATIC_FAV_COLLECTION`,
  k = { all: (e) => [`collections`, e], items: (e, t) => [`collection-items`, e, t] };
function A(e, t) {
  return t.sandbox === e.appId.namespaceId && t.catalogId === e.appId.itemId;
}
function ce(e) {
  return { sandbox: e.appId.namespaceId, catalogId: e.appId.itemId };
}
function j(e, t, n, r) {
  return (e.getQueryData(k.items(t, n)) ?? []).some((e) => A(r, e));
}
function M(e) {
  if (!e) throw Error(`Cannot mutate collections: not signed in`);
}
function N(e, t, r, a, o) {
  n(u(a) ? `warn` : `error`, e, `${t} failed`, { ...l(a), context: { error: m(a) } });
  let s = i.t;
  ne.getState().addToast(s(`library:collections.errors.${r}`, { name: o ?? `` }), `error`, void 0, {
    ...c(a),
  });
}
function P(e, t) {
  return e?.find((e) => e.collectionId === t)?.name ?? ``;
}
function F() {
  let e = p((e) => e.accountId);
  return a({
    queryKey: k.all(e ?? ``),
    queryFn: async () => S(`list_collections`),
    enabled: !!e,
    staleTime: 3e5,
    gcTime: 36e5,
    networkMode: `offlineFirst`,
  });
}
function I() {
  let { data: e } = F();
  return (0, E.useMemo)(() => (e ? e.filter((e) => e.collectionId !== O) : []), [e]);
}
function L(e) {
  let t = p((e) => e.accountId);
  return a({
    queryKey: k.items(t ?? ``, e ?? ``),
    queryFn: async () => S(`list_collection_items`, { collectionId: e }),
    enabled: !!t && !!e,
    staleTime: 3e5,
    gcTime: 36e5,
    networkMode: `offlineFirst`,
  });
}
function R(e, t) {
  let { data: n } = L(e);
  return (0, E.useMemo)(() => (!e || !t || !n ? !1 : n.some((e) => A(t, e))), [e, t, n]);
}
function z(e) {
  let t = p((e) => e.accountId) ?? ``,
    n = I(),
    r = !!t && !!e,
    i = D({
      queries: n.map((e) => ({
        queryKey: k.items(t, e.collectionId),
        queryFn: async () => S(`list_collection_items`, { collectionId: e.collectionId }),
        enabled: r,
        staleTime: 3e5,
        gcTime: 36e5,
        networkMode: `offlineFirst`,
      })),
    });
  return (0, E.useMemo)(() => {
    let t = new Set();
    return (
      e &&
        n.forEach((n, r) => {
          i[r]?.data?.some((t) => A(e, t)) && t.add(n.collectionId);
        }),
      t
    );
  }, [e, n, i]);
}
function B(e, t) {
  if (t) return e.find((e) => e.collectionId === t) ?? e.find((e) => e.name === t);
}
function V() {
  let e = x(),
    t = p((e) => e.accountId) ?? ``,
    n = k.all(t);
  return h({
    meta: { errorReported: !0 },
    mutationFn: async (e) => (M(t), S(`create_collection`, { name: e })),
    onMutate: async (t) => {
      await e.cancelQueries({ queryKey: n });
      let r = e.getQueryData(n),
        i = { collectionId: t, name: t, libraryItemContentVersion: 0 };
      return e.setQueryData(n, (e) => (e ? [...e, i] : [i])), { previous: r };
    },
    onSuccess: (t, r) => {
      e.setQueryData(n, (e) =>
        e ? e.map((e) => (e.collectionId === r && e.name === r ? t : e)) : [t],
      );
    },
    onError: (t, r, i) => {
      i?.previous !== void 0 && e.setQueryData(n, i.previous),
        N(`Library.CollectionCreateFailed`, `create_collection`, `createFailed`, t);
    },
    onSettled: () => {
      e.invalidateQueries({ queryKey: n });
    },
  });
}
function H() {
  let e = x(),
    t = p((e) => e.accountId) ?? ``,
    n = k.all(t);
  return h({
    meta: { errorReported: !0 },
    mutationFn: async ({ collectionId: e, name: n }) => (
      M(t), S(`rename_collection`, { collectionId: e, name: n })
    ),
    onMutate: async ({ collectionId: t, name: r }) => {
      await e.cancelQueries({ queryKey: n });
      let i = e.getQueryData(n);
      return (
        e.setQueryData(n, (e) => e?.map((e) => (e.collectionId === t ? { ...e, name: r } : e))),
        { previous: i }
      );
    },
    onSuccess: (t) => {
      e.setQueryData(n, (e) => e?.map((e) => (e.collectionId === t.collectionId ? t : e)));
    },
    onError: (t, r, i) => {
      i?.previous !== void 0 && e.setQueryData(n, i.previous),
        N(
          `Library.CollectionRenameFailed`,
          `rename_collection`,
          `renameFailed`,
          t,
          P(i?.previous, r.collectionId),
        );
    },
    onSettled: () => {
      e.invalidateQueries({ queryKey: n });
    },
  });
}
function U() {
  let e = x(),
    t = p((e) => e.accountId) ?? ``,
    n = k.all(t);
  return h({
    meta: { errorReported: !0 },
    mutationFn: async (e) => {
      M(t), await S(`delete_collection`, { collectionId: e });
    },
    onMutate: async (t) => {
      await e.cancelQueries({ queryKey: n });
      let r = e.getQueryData(n);
      return e.setQueryData(n, (e) => e?.filter((e) => e.collectionId !== t)), { previous: r };
    },
    onSuccess: (n, r) => {
      e.removeQueries({ queryKey: k.items(t, r) });
    },
    onError: (t, r, i) => {
      i?.previous !== void 0 && e.setQueryData(n, i.previous),
        N(
          `Library.CollectionDeleteFailed`,
          `delete_collection`,
          `deleteFailed`,
          t,
          P(i?.previous, r),
        );
    },
    onSettled: () => {
      e.invalidateQueries({ queryKey: n });
    },
  });
}
function W() {
  let e = x(),
    t = p((e) => e.accountId) ?? ``;
  return h({
    meta: { errorReported: !0 },
    mutationFn: async ({ collectionId: e, item: n }) => (
      M(t),
      S(`set_collection_item`, {
        member: !0,
        collectionId: e,
        sandbox: n.appId.namespaceId,
        catalogId: n.appId.itemId,
      })
    ),
    onMutate: async ({ collectionId: n, item: r }) => {
      let i = k.items(t, n);
      await e.cancelQueries({ queryKey: i });
      let a = e.getQueryData(i),
        o = ce(r);
      return (
        e.setQueryData(i, (e) => (e ? (e.some((e) => A(r, e)) ? e : [...e, o]) : [o])),
        { previous: a, collectionId: n }
      );
    },
    onError: (n, r, i) => {
      i && i.previous !== void 0 && e.setQueryData(k.items(t, i.collectionId), i.previous),
        N(
          `Library.CollectionItemAddFailed`,
          `add_collection_item`,
          `addItemFailed`,
          n,
          P(e.getQueryData(k.all(t)), i?.collectionId ?? ``),
        );
    },
    onSettled: (n, r, i) => {
      e.invalidateQueries({ queryKey: k.items(t, i.collectionId) });
    },
  });
}
function G() {
  let e = x(),
    t = p((e) => e.accountId) ?? ``;
  return h({
    meta: { errorReported: !0 },
    mutationFn: async ({ collectionId: e, item: n }) => (
      M(t),
      S(`set_collection_item`, {
        member: !1,
        collectionId: e,
        sandbox: n.appId.namespaceId,
        catalogId: n.appId.itemId,
      })
    ),
    onMutate: async ({ collectionId: n, item: r }) => {
      let i = k.items(t, n);
      await e.cancelQueries({ queryKey: i });
      let a = e.getQueryData(i);
      return e.setQueryData(i, (e) => e?.filter((e) => !A(r, e))), { previous: a, collectionId: n };
    },
    onError: (n, r, i) => {
      i && i.previous !== void 0 && e.setQueryData(k.items(t, i.collectionId), i.previous),
        N(
          `Library.CollectionItemRemoveFailed`,
          `remove_collection_item`,
          `removeItemFailed`,
          n,
          P(e.getQueryData(k.all(t)), i?.collectionId ?? ``),
        );
    },
    onSettled: (n, r, i) => {
      e.invalidateQueries({ queryKey: k.items(t, i.collectionId) });
    },
  });
}
function le() {
  L(O);
  let e = x(),
    t = p((e) => e.accountId) ?? ``,
    { mutate: n } = W(),
    { mutate: r } = G();
  return (0, E.useCallback)(
    (i) => {
      j(e, t, `EGS_STATIC_FAV_COLLECTION`, i)
        ? r({ collectionId: O, item: i })
        : n({ collectionId: O, item: i });
    },
    [e, t, n, r],
  );
}
var ue = 1e4,
  K = new Map(),
  q = null;
function de(e) {
  q = e;
}
function J(e, t, n) {
  if (e.has(t) === n) return e;
  let r = new Set(e);
  return n ? r.add(t) : r.delete(t), r;
}
function Y(e, t) {
  let n = K.get(e);
  n && clearTimeout(n);
  let r = () =>
    t((t) => {
      let n = new Map(t.optimisticOverrides);
      return n.delete(e), { optimisticOverrides: n };
    });
  K.set(
    e,
    setTimeout(() => {
      K.delete(e), q ? q().finally(r) : r();
    }, ue),
  );
}
var X = r()(
  oe(
    (e, t) => ({
      states: new Map(),
      optimisticOverrides: new Map(),
      hydrated: !1,
      updatePending: new Set(),
      updateNeedsAttention: new Set(),
      setProductState: (t, n) =>
        e((e) => {
          if (e.states.get(t) === n) return e;
          let r = new Map(e.states);
          return r.set(t, n), { states: r };
        }),
      setUpdatePending: (t, n) =>
        e((e) => {
          let r = J(e.updatePending, t, n);
          return r === e.updatePending ? e : { updatePending: r };
        }),
      setUpdateNeedsAttention: (t, n) =>
        e((e) => {
          let r = J(e.updateNeedsAttention, t, n);
          return r === e.updateNeedsAttention ? e : { updateNeedsAttention: r };
        }),
      setAllProductStates: (t) =>
        e((e) => {
          let n = Object.entries(t);
          if (e.hydrated && n.every(([t, n]) => e.states.get(t) === n)) return e;
          let r = new Map(e.states);
          for (let [e, t] of n) r.set(e, t);
          return { states: r, hydrated: !0 };
        }),
      setOptimistic: (t, n) => {
        Y(t, e),
          e((e) => {
            let r = new Map(e.optimisticOverrides);
            return r.set(t, n), { optimisticOverrides: r };
          });
      },
      holdOptimistic: (n, r) => {
        let i = K.get(n);
        if (!i) return;
        clearTimeout(i), K.delete(n);
        let a = () => {
          K.has(n) || (t().optimisticOverrides.has(n) && Y(n, e));
        };
        r.then(a, a);
      },
      clearOptimistic: (t) => {
        let n = K.get(t);
        n && clearTimeout(n),
          K.delete(t),
          e((e) => {
            let n = new Map(e.optimisticOverrides);
            return n.delete(t), { optimisticOverrides: n };
          });
      },
    }),
    { name: `product-state-store` },
  ),
);
function Z(e) {
  return X((t) => Q(t, e));
}
function fe(e) {
  return Q(X.getState(), e);
}
function Q(e, t) {
  return e.optimisticOverrides.get(t) ?? e.states.get(t) ?? (e.hydrated ? `canInstall` : `unknown`);
}
function $(e, t) {
  let n = Q(e, t);
  return n === `update` || (n === `running` && e.updatePending.has(t));
}
function pe(e) {
  return X((t) => $(t, e));
}
export {
  I as C,
  le as S,
  U as _,
  Z as a,
  G as b,
  O as c,
  j as d,
  B as f,
  V as g,
  F as h,
  $ as i,
  se as l,
  L as m,
  de as n,
  X as o,
  W as p,
  Q as r,
  pe as s,
  fe as t,
  k as u,
  R as v,
  D as w,
  H as x,
  z as y,
};
//# sourceMappingURL=productStateStore.js.map
