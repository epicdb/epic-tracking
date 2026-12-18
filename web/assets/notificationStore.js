import { n as e, r as t } from "./rolldown-runtime.js";
import { C as n, S as r, i, l as a, u as o } from "./global.js";
import { M as s, n as c } from "./ipc.js";
var l = /^[A-Z][A-Z0-9_]{0,63}$/,
  u = /^[a-z][a-z0-9_]{0,63}$/;
function d(e) {
  if (typeof e != `object` || !e) return {};
  let { code: t, stage: n } = e;
  return typeof t != `string` || !l.test(t)
    ? {}
    : typeof n == `string` && u.test(n)
      ? { error_code: t, auth_stage: n }
      : { error_code: t };
}
var f = t(n(), 1),
  p = r(),
  m = 500;
function h(e) {
  if (typeof e == `object` && e) {
    let { message: t, code: n } = e;
    if (typeof t == `string` && t.length > 0)
      return _(typeof n == `string` && n.length > 0 ? `${n}: ${t}` : t);
    let r = g(e);
    if (r !== null) return _(r);
  }
  return _(String(e));
}
function g(e) {
  try {
    let t = JSON.stringify(e);
    return t === void 0 || t === `{}` ? null : t;
  } catch {
    return null;
  }
}
function _(e) {
  return e.length > m ? `${e.slice(0, m)}…` : e;
}
var v = class {
    constructor() {
      (this.listeners = new Set()), (this.subscribe = this.subscribe.bind(this));
    }
    subscribe(e) {
      return (
        this.listeners.add(e),
        this.onSubscribe(),
        () => {
          this.listeners.delete(e), this.onUnsubscribe();
        }
      );
    }
    hasListeners() {
      return this.listeners.size > 0;
    }
    onSubscribe() {}
    onUnsubscribe() {}
  },
  y = new (class extends v {
    #e;
    #t;
    #n;
    constructor() {
      super(),
        (this.#n = (e) => {
          if (typeof window < `u` && window.addEventListener) {
            let t = () => e();
            return (
              window.addEventListener(`visibilitychange`, t, !1),
              () => {
                window.removeEventListener(`visibilitychange`, t);
              }
            );
          }
        });
    }
    onSubscribe() {
      this.#t || this.setEventListener(this.#n);
    }
    onUnsubscribe() {
      this.hasListeners() || (this.#t?.(), (this.#t = void 0));
    }
    setEventListener(e) {
      (this.#n = e),
        this.#t?.(),
        (this.#t = e((e) => {
          typeof e == `boolean` ? this.setFocused(e) : this.onFocus();
        }));
    }
    setFocused(e) {
      this.#e !== e && ((this.#e = e), this.onFocus());
    }
    onFocus() {
      let e = this.isFocused();
      this.listeners.forEach((t) => {
        t(e);
      });
    }
    isFocused() {
      return typeof this.#e == `boolean`
        ? this.#e
        : globalThis.document?.visibilityState !== `hidden`;
    }
  })(),
  b = {
    setTimeout: (e, t) => setTimeout(e, t),
    clearTimeout: (e) => clearTimeout(e),
    setInterval: (e, t) => setInterval(e, t),
    clearInterval: (e) => clearInterval(e),
  },
  x = new (class {
    #e = b;
    setTimeoutProvider(e) {
      this.#e = e;
    }
    setTimeout(e, t) {
      return this.#e.setTimeout(e, t);
    }
    clearTimeout(e) {
      this.#e.clearTimeout(e);
    }
    setInterval(e, t) {
      return this.#e.setInterval(e, t);
    }
    clearInterval(e) {
      this.#e.clearInterval(e);
    }
  })();
function ee(e) {
  setTimeout(e, 0);
}
var S = typeof window > `u` || `Deno` in globalThis;
function C() {}
function te(e, t) {
  return typeof e == `function` ? e(t) : e;
}
function ne(e) {
  return typeof e == `number` && e >= 0 && e !== 1 / 0;
}
function re(e, t) {
  return Math.max(e + (t || 0) - Date.now(), 0);
}
function w(e, t) {
  return typeof e == `function` ? e(t) : e;
}
function T(e, t) {
  return typeof e == `function` ? e(t) : e;
}
function ie(e, t) {
  let { type: n = `all`, exact: r, fetchStatus: i, predicate: a, queryKey: o, stale: s } = e;
  if (o) {
    if (r) {
      if (t.queryHash !== oe(o, t.options)) return !1;
    } else if (!D(t.queryKey, o)) return !1;
  }
  if (n !== `all`) {
    let e = t.isActive();
    if ((n === `active` && !e) || (n === `inactive` && e)) return !1;
  }
  return !(
    (typeof s == `boolean` && t.isStale() !== s) ||
    (i && i !== t.state.fetchStatus) ||
    (a && !a(t))
  );
}
function ae(e, t) {
  let { exact: n, status: r, predicate: i, mutationKey: a } = e;
  if (a) {
    if (!t.options.mutationKey) return !1;
    if (n) {
      if (E(t.options.mutationKey) !== E(a)) return !1;
    } else if (!D(t.options.mutationKey, a)) return !1;
  }
  return !((r && t.state.status !== r) || (i && !i(t)));
}
function oe(e, t) {
  return (t?.queryKeyHashFn || E)(e);
}
function E(e) {
  return JSON.stringify(e, (e, t) =>
    k(t)
      ? Object.keys(t)
          .sort()
          .reduce((e, n) => ((e[n] = t[n]), e), {})
      : t,
  );
}
function D(e, t) {
  return e === t
    ? !0
    : typeof e == typeof t && e && t && typeof e == `object` && typeof t == `object`
      ? Object.keys(t).every((n) => D(e[n], t[n]))
      : !1;
}
var se = Object.prototype.hasOwnProperty;
function ce(e, t, n = 0) {
  if (e === t) return e;
  if (n > 500) return t;
  let r = le(e) && le(t);
  if (!r && !(k(e) && k(t))) return t;
  let i = (r ? e : Object.keys(e)).length,
    a = r ? t : Object.keys(t),
    o = a.length,
    s = r ? Array(o) : {},
    c = 0;
  for (let l = 0; l < o; l++) {
    let o = r ? l : a[l],
      u = e[o],
      d = t[o];
    if (u === d) {
      (s[o] = u), (r ? l < i : se.call(e, o)) && c++;
      continue;
    }
    if (u === null || d === null || typeof u != `object` || typeof d != `object`) {
      s[o] = d;
      continue;
    }
    let f = ce(u, d, n + 1);
    (s[o] = f), f === u && c++;
  }
  return i === o && c === i ? e : s;
}
function O(e, t) {
  if (!t || Object.keys(e).length !== Object.keys(t).length) return !1;
  for (let n in e) if (e[n] !== t[n]) return !1;
  return !0;
}
function le(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length;
}
function k(e) {
  if (!ue(e)) return !1;
  let t = e.constructor;
  if (t === void 0) return !0;
  let n = t.prototype;
  return !(
    !ue(n) ||
    !n.hasOwnProperty(`isPrototypeOf`) ||
    Object.getPrototypeOf(e) !== Object.prototype
  );
}
function ue(e) {
  return Object.prototype.toString.call(e) === `[object Object]`;
}
function de(e) {
  return new Promise((t) => {
    x.setTimeout(t, e);
  });
}
function fe(e, t, n) {
  return typeof n.structuralSharing == `function`
    ? n.structuralSharing(e, t)
    : n.structuralSharing === !1
      ? t
      : ce(e, t);
}
function pe(e) {
  return e;
}
function me(e, t, n = 0) {
  let r = [...e, t];
  return n && r.length > n ? r.slice(1) : r;
}
function he(e, t, n = 0) {
  let r = [t, ...e];
  return n && r.length > n ? r.slice(0, -1) : r;
}
var A = Symbol();
function ge(e, t) {
  return !e.queryFn && t?.initialPromise
    ? () => t.initialPromise
    : !e.queryFn || e.queryFn === A
      ? () => Promise.reject(Error(`Missing queryFn: '${e.queryHash}'`))
      : e.queryFn;
}
function _e(e, t) {
  return typeof e == `function` ? e(...t) : !!e;
}
function ve(e, t, n) {
  let r = !1,
    i;
  return (
    Object.defineProperty(e, "signal", {
      enumerable: !0,
      get: () => (
        (i ??= t()),
        r || ((r = !0), i.aborted ? n() : i.addEventListener(`abort`, n, { once: !0 })),
        i
      ),
    }),
    e
  );
}
var j = (() => {
  let e = () => S;
  return {
    isServer() {
      return e();
    },
    setIsServer(t) {
      e = t;
    },
  };
})();
function ye() {
  let e,
    t,
    n = new Promise((n, r) => {
      (e = n), (t = r);
    });
  (n.status = `pending`), n.catch(() => {});
  function r(e) {
    Object.assign(n, e), delete n.resolve, delete n.reject;
  }
  return (
    (n.resolve = (t) => {
      r({ status: `fulfilled`, value: t }), e(t);
    }),
    (n.reject = (e) => {
      r({ status: `rejected`, reason: e }), t(e);
    }),
    n
  );
}
var be = ee;
function xe() {
  let e = [],
    t = 0,
    n = (e) => {
      e();
    },
    r = (e) => {
      e();
    },
    i = be,
    a = (r) => {
      t
        ? e.push(r)
        : i(() => {
            n(r);
          });
    },
    o = () => {
      let t = e;
      (e = []),
        t.length &&
          i(() => {
            r(() => {
              t.forEach((e) => {
                n(e);
              });
            });
          });
    };
  return {
    batch: (e) => {
      let n;
      t++;
      try {
        n = e();
      } finally {
        t--, t || o();
      }
      return n;
    },
    batchCalls:
      (e) =>
      (...t) => {
        a(() => {
          e(...t);
        });
      },
    schedule: a,
    setNotifyFunction: (e) => {
      n = e;
    },
    setBatchNotifyFunction: (e) => {
      r = e;
    },
    setScheduler: (e) => {
      i = e;
    },
  };
}
var M = xe(),
  Se = new (class extends v {
    #e = !0;
    #t;
    #n;
    constructor() {
      super(),
        (this.#n = (e) => {
          if (typeof window < `u` && window.addEventListener) {
            let t = () => e(!0),
              n = () => e(!1);
            return (
              window.addEventListener(`online`, t, !1),
              window.addEventListener(`offline`, n, !1),
              () => {
                window.removeEventListener(`online`, t), window.removeEventListener(`offline`, n);
              }
            );
          }
        });
    }
    onSubscribe() {
      this.#t || this.setEventListener(this.#n);
    }
    onUnsubscribe() {
      this.hasListeners() || (this.#t?.(), (this.#t = void 0));
    }
    setEventListener(e) {
      (this.#n = e), this.#t?.(), (this.#t = e(this.setOnline.bind(this)));
    }
    setOnline(e) {
      this.#e !== e &&
        ((this.#e = e),
        this.listeners.forEach((t) => {
          t(e);
        }));
    }
    isOnline() {
      return this.#e;
    }
  })();
function Ce(e) {
  return Math.min(1e3 * 2 ** e, 3e4);
}
function we(e) {
  return (e ?? `online`) !== `online` || Se.isOnline();
}
var Te = class extends Error {
  constructor(e) {
    super(`CancelledError`), (this.revert = e?.revert), (this.silent = e?.silent);
  }
};
function Ee(e) {
  let t = !1,
    n = 0,
    r,
    i = ye(),
    a = () => i.status !== `pending`,
    o = (t) => {
      if (!a()) {
        let n = new Te(t);
        f(n), e.onCancel?.(n);
      }
    },
    s = () => {
      t = !0;
    },
    c = () => {
      t = !1;
    },
    l = () => y.isFocused() && (e.networkMode === `always` || Se.isOnline()) && e.canRun(),
    u = () => we(e.networkMode) && e.canRun(),
    d = (e) => {
      a() || (r?.(), i.resolve(e));
    },
    f = (e) => {
      a() || (r?.(), i.reject(e));
    },
    p = () =>
      new Promise((t) => {
        (r = (e) => {
          (a() || l()) && t(e);
        }),
          e.onPause?.();
      }).then(() => {
        (r = void 0), a() || e.onContinue?.();
      }),
    m = () => {
      if (a()) return;
      let r,
        i = n === 0 ? e.initialPromise : void 0;
      try {
        r = i ?? e.fn();
      } catch (e) {
        r = Promise.reject(e);
      }
      Promise.resolve(r)
        .then(d)
        .catch((r) => {
          if (a()) return;
          let i = e.retry ?? (j.isServer() ? 0 : 3),
            o = e.retryDelay ?? Ce,
            s = typeof o == `function` ? o(n, r) : o,
            c = i === !0 || (typeof i == `number` && n < i) || (typeof i == `function` && i(n, r));
          t || !c
            ? f(r)
            : (n++,
              e.onFail?.(n, r),
              de(s)
                .then(() => (l() ? void 0 : p()))
                .then(() => {
                  t ? f(r) : m();
                }));
        });
    };
  return {
    promise: i,
    status: () => i.status,
    cancel: o,
    continue: () => (r?.(), i),
    cancelRetry: s,
    continueRetry: c,
    canStart: u,
    start: () => (u() ? m() : p().then(m), i),
  };
}
var De = class {
    #e;
    destroy() {
      this.clearGcTimeout();
    }
    scheduleGc() {
      this.clearGcTimeout(),
        ne(this.gcTime) &&
          (this.#e = x.setTimeout(() => {
            this.optionalRemove();
          }, this.gcTime));
    }
    updateGcTime(e) {
      this.gcTime = Math.max(this.gcTime || 0, e ?? (j.isServer() ? 1 / 0 : 3e5));
    }
    clearGcTimeout() {
      this.#e !== void 0 && (x.clearTimeout(this.#e), (this.#e = void 0));
    }
  },
  Oe = class extends De {
    #e;
    #t;
    #n;
    #r;
    #i;
    #a;
    #o;
    constructor(e) {
      super(),
        (this.#o = !1),
        (this.#a = e.defaultOptions),
        this.setOptions(e.options),
        (this.observers = []),
        (this.#r = e.client),
        (this.#n = this.#r.getQueryCache()),
        (this.queryKey = e.queryKey),
        (this.queryHash = e.queryHash),
        (this.#e = je(this.options)),
        (this.state = e.state ?? this.#e),
        this.scheduleGc();
    }
    get meta() {
      return this.options.meta;
    }
    get promise() {
      return this.#i?.promise;
    }
    setOptions(e) {
      if (
        ((this.options = { ...this.#a, ...e }),
        this.updateGcTime(this.options.gcTime),
        this.state && this.state.data === void 0)
      ) {
        let e = je(this.options);
        e.data !== void 0 && (this.setState(Ae(e.data, e.dataUpdatedAt)), (this.#e = e));
      }
    }
    optionalRemove() {
      !this.observers.length && this.state.fetchStatus === `idle` && this.#n.remove(this);
    }
    setData(e, t) {
      let n = fe(this.state.data, e, this.options);
      return (
        this.#c({ data: n, type: `success`, dataUpdatedAt: t?.updatedAt, manual: t?.manual }), n
      );
    }
    setState(e, t) {
      this.#c({ type: `setState`, state: e, setStateOptions: t });
    }
    cancel(e) {
      let t = this.#i?.promise;
      return this.#i?.cancel(e), t ? t.then(C).catch(C) : Promise.resolve();
    }
    destroy() {
      super.destroy(), this.cancel({ silent: !0 });
    }
    get resetState() {
      return this.#e;
    }
    reset() {
      this.destroy(), this.setState(this.resetState);
    }
    isActive() {
      return this.observers.some((e) => T(e.options.enabled, this) !== !1);
    }
    isDisabled() {
      return this.getObserversCount() > 0
        ? !this.isActive()
        : this.options.queryFn === A || !this.isFetched();
    }
    isFetched() {
      return this.state.dataUpdateCount + this.state.errorUpdateCount > 0;
    }
    isStatic() {
      return (
        this.getObserversCount() > 0 &&
        this.observers.some((e) => w(e.options.staleTime, this) === `static`)
      );
    }
    isStale() {
      return this.getObserversCount() > 0
        ? this.observers.some((e) => e.getCurrentResult().isStale)
        : this.state.data === void 0 || this.state.isInvalidated;
    }
    isStaleByTime(e = 0) {
      return this.state.data === void 0
        ? !0
        : e === `static`
          ? !1
          : this.state.isInvalidated
            ? !0
            : !re(this.state.dataUpdatedAt, e);
    }
    onFocus() {
      this.observers.find((e) => e.shouldFetchOnWindowFocus())?.refetch({ cancelRefetch: !1 }),
        this.#i?.continue();
    }
    onOnline() {
      this.observers.find((e) => e.shouldFetchOnReconnect())?.refetch({ cancelRefetch: !1 }),
        this.#i?.continue();
    }
    addObserver(e) {
      this.observers.includes(e) ||
        (this.observers.push(e),
        this.clearGcTimeout(),
        this.#n.notify({ type: `observerAdded`, query: this, observer: e }));
    }
    removeObserver(e) {
      this.observers.includes(e) &&
        ((this.observers = this.observers.filter((t) => t !== e)),
        this.observers.length ||
          (this.#i &&
            (this.#o || this.#s() ? this.#i.cancel({ revert: !0 }) : this.#i.cancelRetry()),
          this.scheduleGc()),
        this.#n.notify({ type: `observerRemoved`, query: this, observer: e }));
    }
    getObserversCount() {
      return this.observers.length;
    }
    #s() {
      return this.state.fetchStatus === `paused` && this.state.status === `pending`;
    }
    invalidate() {
      this.state.isInvalidated || this.#c({ type: `invalidate` });
    }
    async fetch(e, t) {
      if (this.state.fetchStatus !== `idle` && this.#i?.status() !== `rejected`) {
        if (this.state.data !== void 0 && t?.cancelRefetch) this.cancel({ silent: !0 });
        else if (this.#i) return this.#i.continueRetry(), this.#i.promise;
      }
      if ((e && this.setOptions(e), !this.options.queryFn)) {
        let e = this.observers.find((e) => e.options.queryFn);
        e && this.setOptions(e.options);
      }
      let n = new AbortController(),
        r = (e) => {
          Object.defineProperty(e, "signal", {
            enumerable: !0,
            get: () => ((this.#o = !0), n.signal),
          });
        },
        i = () => {
          let e = ge(this.options, t),
            n = (() => {
              let e = { client: this.#r, queryKey: this.queryKey, meta: this.meta };
              return r(e), e;
            })();
          return (this.#o = !1), this.options.persister ? this.options.persister(e, n, this) : e(n);
        },
        a = (() => {
          let e = {
            fetchOptions: t,
            options: this.options,
            queryKey: this.queryKey,
            client: this.#r,
            state: this.state,
            fetchFn: i,
          };
          return r(e), e;
        })();
      this.options.behavior?.onFetch(a, this),
        (this.#t = this.state),
        (this.state.fetchStatus === `idle` || this.state.fetchMeta !== a.fetchOptions?.meta) &&
          this.#c({ type: `fetch`, meta: a.fetchOptions?.meta }),
        (this.#i = Ee({
          initialPromise: t?.initialPromise,
          fn: a.fetchFn,
          onCancel: (e) => {
            e instanceof Te && e.revert && this.setState({ ...this.#t, fetchStatus: `idle` }),
              n.abort();
          },
          onFail: (e, t) => {
            this.#c({ type: `failed`, failureCount: e, error: t });
          },
          onPause: () => {
            this.#c({ type: `pause` });
          },
          onContinue: () => {
            this.#c({ type: `continue` });
          },
          retry: a.options.retry,
          retryDelay: a.options.retryDelay,
          networkMode: a.options.networkMode,
          canRun: () => !0,
        }));
      try {
        let e = await this.#i.start();
        if (e === void 0) throw Error(`${this.queryHash} data is undefined`);
        return (
          this.setData(e),
          this.#n.config.onSuccess?.(e, this),
          this.#n.config.onSettled?.(e, this.state.error, this),
          e
        );
      } catch (e) {
        if (e instanceof Te) {
          if (e.silent) return this.#i.promise;
          if (e.revert) {
            if (this.state.data === void 0) throw e;
            return this.state.data;
          }
        }
        throw (
          (this.#c({ type: `error`, error: e }),
          this.#n.config.onError?.(e, this),
          this.#n.config.onSettled?.(this.state.data, e, this),
          e)
        );
      } finally {
        this.scheduleGc();
      }
    }
    #c(e) {
      let t = (t) => {
        switch (e.type) {
          case `failed`:
            return { ...t, fetchFailureCount: e.failureCount, fetchFailureReason: e.error };
          case `pause`:
            return { ...t, fetchStatus: `paused` };
          case `continue`:
            return { ...t, fetchStatus: `fetching` };
          case `fetch`:
            return { ...t, ...ke(t.data, this.options), fetchMeta: e.meta ?? null };
          case `success`:
            let n = {
              ...t,
              ...Ae(e.data, e.dataUpdatedAt),
              dataUpdateCount: t.dataUpdateCount + 1,
              ...(!e.manual && {
                fetchStatus: `idle`,
                fetchFailureCount: 0,
                fetchFailureReason: null,
              }),
            };
            return (this.#t = e.manual ? n : void 0), n;
          case `error`:
            let r = e.error;
            return {
              ...t,
              error: r,
              errorUpdateCount: t.errorUpdateCount + 1,
              errorUpdatedAt: Date.now(),
              fetchFailureCount: t.fetchFailureCount + 1,
              fetchFailureReason: r,
              fetchStatus: `idle`,
              status: `error`,
              isInvalidated: !0,
            };
          case `invalidate`:
            return { ...t, isInvalidated: !0 };
          case `setState`:
            return { ...t, ...e.state };
        }
      };
      (this.state = t(this.state)),
        M.batch(() => {
          this.observers.forEach((e) => {
            e.onQueryUpdate();
          }),
            this.#n.notify({ query: this, type: `updated`, action: e });
        });
    }
  };
function ke(e, t) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: we(t.networkMode) ? `fetching` : `paused`,
    ...(e === void 0 && { error: null, status: `pending` }),
  };
}
function Ae(e, t) {
  return {
    data: e,
    dataUpdatedAt: t ?? Date.now(),
    error: null,
    isInvalidated: !1,
    status: `success`,
  };
}
function je(e) {
  let t = typeof e.initialData == `function` ? e.initialData() : e.initialData,
    n = t !== void 0,
    r = n
      ? typeof e.initialDataUpdatedAt == `function`
        ? e.initialDataUpdatedAt()
        : e.initialDataUpdatedAt
      : 0;
  return {
    data: t,
    dataUpdateCount: 0,
    dataUpdatedAt: n ? (r ?? Date.now()) : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: n ? `success` : `pending`,
    fetchStatus: `idle`,
  };
}
var Me = class extends v {
  constructor(e, t) {
    super(),
      (this.options = t),
      (this.#e = e),
      (this.#s = null),
      (this.#o = ye()),
      this.bindMethods(),
      this.setOptions(t);
  }
  #e;
  #t = void 0;
  #n = void 0;
  #r = void 0;
  #i;
  #a;
  #o;
  #s;
  #c;
  #l;
  #u;
  #d;
  #f;
  #p;
  #m = new Set();
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    this.listeners.size === 1 &&
      (this.#t.addObserver(this),
      Pe(this.#t, this.options) ? this.#h() : this.updateResult(),
      this.#y());
  }
  onUnsubscribe() {
    this.hasListeners() || this.destroy();
  }
  shouldFetchOnReconnect() {
    return Fe(this.#t, this.options, this.options.refetchOnReconnect);
  }
  shouldFetchOnWindowFocus() {
    return Fe(this.#t, this.options, this.options.refetchOnWindowFocus);
  }
  destroy() {
    (this.listeners = new Set()), this.#b(), this.#x(), this.#t.removeObserver(this);
  }
  setOptions(e) {
    let t = this.options,
      n = this.#t;
    if (
      ((this.options = this.#e.defaultQueryOptions(e)),
      this.options.enabled !== void 0 &&
        typeof this.options.enabled != `boolean` &&
        typeof this.options.enabled != `function` &&
        typeof T(this.options.enabled, this.#t) != `boolean`)
    )
      throw Error(`Expected enabled to be a boolean or a callback that returns a boolean`);
    this.#S(),
      this.#t.setOptions(this.options),
      t._defaulted &&
        !O(this.options, t) &&
        this.#e
          .getQueryCache()
          .notify({ type: `observerOptionsUpdated`, query: this.#t, observer: this });
    let r = this.hasListeners();
    r && Ie(this.#t, n, this.options, t) && this.#h(),
      this.updateResult(),
      r &&
        (this.#t !== n ||
          T(this.options.enabled, this.#t) !== T(t.enabled, this.#t) ||
          w(this.options.staleTime, this.#t) !== w(t.staleTime, this.#t)) &&
        this.#g();
    let i = this.#_();
    r &&
      (this.#t !== n ||
        T(this.options.enabled, this.#t) !== T(t.enabled, this.#t) ||
        i !== this.#p) &&
      this.#v(i);
  }
  getOptimisticResult(e) {
    let t = this.#e.getQueryCache().build(this.#e, e),
      n = this.createResult(t, e);
    return Le(this, n) && ((this.#r = n), (this.#a = this.options), (this.#i = this.#t.state)), n;
  }
  getCurrentResult() {
    return this.#r;
  }
  trackResult(e, t) {
    return new Proxy(e, {
      get: (e, n) => (
        this.trackProp(n),
        t?.(n),
        n === `promise` &&
          (this.trackProp(`data`),
          !this.options.experimental_prefetchInRender &&
            this.#o.status === `pending` &&
            this.#o.reject(Error(`experimental_prefetchInRender feature flag is not enabled`))),
        Reflect.get(e, n)
      ),
    });
  }
  trackProp(e) {
    this.#m.add(e);
  }
  getCurrentQuery() {
    return this.#t;
  }
  refetch({ ...e } = {}) {
    return this.fetch({ ...e });
  }
  fetchOptimistic(e) {
    let t = this.#e.defaultQueryOptions(e),
      n = this.#e.getQueryCache().build(this.#e, t);
    return n.fetch().then(() => this.createResult(n, t));
  }
  fetch(e) {
    return this.#h({ ...e, cancelRefetch: e.cancelRefetch ?? !0 }).then(
      () => (this.updateResult(), this.#r),
    );
  }
  #h(e) {
    this.#S();
    let t = this.#t.fetch(this.options, e);
    return e?.throwOnError || (t = t.catch(C)), t;
  }
  #g() {
    this.#b();
    let e = w(this.options.staleTime, this.#t);
    if (j.isServer() || this.#r.isStale || !ne(e)) return;
    let t = re(this.#r.dataUpdatedAt, e) + 1;
    this.#d = x.setTimeout(() => {
      this.#r.isStale || this.updateResult();
    }, t);
  }
  #_() {
    return (
      (typeof this.options.refetchInterval == `function`
        ? this.options.refetchInterval(this.#t)
        : this.options.refetchInterval) ?? !1
    );
  }
  #v(e) {
    this.#x(),
      (this.#p = e),
      !j.isServer() &&
        T(this.options.enabled, this.#t) !== !1 &&
        ne(this.#p) &&
        this.#p !== 0 &&
        (this.#f = x.setInterval(() => {
          (this.options.refetchIntervalInBackground || y.isFocused()) && this.#h();
        }, this.#p));
  }
  #y() {
    this.#g(), this.#v(this.#_());
  }
  #b() {
    this.#d !== void 0 && (x.clearTimeout(this.#d), (this.#d = void 0));
  }
  #x() {
    this.#f !== void 0 && (x.clearInterval(this.#f), (this.#f = void 0));
  }
  createResult(e, t) {
    let n = this.#t,
      r = this.options,
      i = this.#r,
      a = this.#i,
      o = this.#a,
      s = e === n ? this.#n : e.state,
      { state: c } = e,
      l = { ...c },
      u = !1,
      d;
    if (t._optimisticResults) {
      let i = this.hasListeners(),
        a = !i && Pe(e, t),
        o = i && Ie(e, n, t, r);
      (a || o) && (l = { ...l, ...ke(c.data, e.options) }),
        t._optimisticResults === `isRestoring` && (l.fetchStatus = `idle`);
    }
    let { error: f, errorUpdatedAt: p, status: m } = l;
    d = l.data;
    let h = !1;
    if (t.placeholderData !== void 0 && d === void 0 && m === `pending`) {
      let e;
      i?.isPlaceholderData && t.placeholderData === o?.placeholderData
        ? ((e = i.data), (h = !0))
        : (e =
            typeof t.placeholderData == `function`
              ? t.placeholderData(this.#u?.state.data, this.#u)
              : t.placeholderData),
        e !== void 0 && ((m = `success`), (d = fe(i?.data, e, t)), (u = !0));
    }
    if (t.select && d !== void 0 && !h) {
      if (i && d === a?.data && t.select === this.#c) d = this.#l;
      else
        try {
          (this.#c = t.select),
            (d = t.select(d)),
            (d = fe(i?.data, d, t)),
            (this.#l = d),
            (this.#s = null);
        } catch (e) {
          this.#s = e;
        }
    }
    this.#s && ((f = this.#s), (d = this.#l), (p = Date.now()), (m = `error`));
    let g = l.fetchStatus === `fetching`,
      _ = m === `pending`,
      v = m === `error`,
      y = _ && g,
      b = d !== void 0,
      x = {
        status: m,
        fetchStatus: l.fetchStatus,
        isPending: _,
        isSuccess: m === `success`,
        isError: v,
        isInitialLoading: y,
        isLoading: y,
        data: d,
        dataUpdatedAt: l.dataUpdatedAt,
        error: f,
        errorUpdatedAt: p,
        failureCount: l.fetchFailureCount,
        failureReason: l.fetchFailureReason,
        errorUpdateCount: l.errorUpdateCount,
        isFetched: e.isFetched(),
        isFetchedAfterMount:
          l.dataUpdateCount > s.dataUpdateCount || l.errorUpdateCount > s.errorUpdateCount,
        isFetching: g,
        isRefetching: g && !_,
        isLoadingError: v && !b,
        isPaused: l.fetchStatus === `paused`,
        isPlaceholderData: u,
        isRefetchError: v && b,
        isStale: N(e, t),
        refetch: this.refetch,
        promise: this.#o,
        isEnabled: T(t.enabled, e) !== !1,
      };
    if (this.options.experimental_prefetchInRender) {
      let t = x.data !== void 0,
        r = x.status === `error` && !t,
        i = (e) => {
          r ? e.reject(x.error) : t && e.resolve(x.data);
        },
        a = () => {
          let e = (this.#o = x.promise = ye());
          i(e);
        },
        o = this.#o;
      switch (o.status) {
        case `pending`:
          e.queryHash === n.queryHash && i(o);
          break;
        case `fulfilled`:
          (r || x.data !== o.value) && a();
          break;
        case `rejected`:
          (r && x.error === o.reason) || a();
      }
    }
    return x;
  }
  updateResult() {
    let e = this.#r,
      t = this.createResult(this.#t, this.options);
    (this.#i = this.#t.state),
      (this.#a = this.options),
      this.#i.data !== void 0 && (this.#u = this.#t),
      O(t, e) ||
        ((this.#r = t),
        this.#C({
          listeners: (() => {
            if (!e) return !0;
            let { notifyOnChangeProps: t } = this.options,
              n = typeof t == `function` ? t() : t;
            if (n === `all` || (!n && !this.#m.size)) return !0;
            let r = new Set(n ?? this.#m);
            return (
              this.options.throwOnError && r.add(`error`),
              Object.keys(this.#r).some((t) => {
                let n = t;
                return this.#r[n] !== e[n] && r.has(n);
              })
            );
          })(),
        }));
  }
  #S() {
    let e = this.#e.getQueryCache().build(this.#e, this.options);
    if (e === this.#t) return;
    let t = this.#t;
    (this.#t = e),
      (this.#n = e.state),
      this.hasListeners() && (t?.removeObserver(this), e.addObserver(this));
  }
  onQueryUpdate() {
    this.updateResult(), this.hasListeners() && this.#y();
  }
  #C(e) {
    M.batch(() => {
      e.listeners &&
        this.listeners.forEach((e) => {
          e(this.#r);
        }),
        this.#e.getQueryCache().notify({ query: this.#t, type: `observerResultsUpdated` });
    });
  }
};
function Ne(e, t) {
  return (
    T(t.enabled, e) !== !1 &&
    e.state.data === void 0 &&
    (e.state.status !== `error` || t.retryOnMount !== !1)
  );
}
function Pe(e, t) {
  return Ne(e, t) || (e.state.data !== void 0 && Fe(e, t, t.refetchOnMount));
}
function Fe(e, t, n) {
  if (T(t.enabled, e) !== !1 && w(t.staleTime, e) !== `static`) {
    let r = typeof n == `function` ? n(e) : n;
    return r === `always` || (r !== !1 && N(e, t));
  }
  return !1;
}
function Ie(e, t, n, r) {
  return (
    (e !== t || T(r.enabled, e) === !1) && (!n.suspense || e.state.status !== `error`) && N(e, n)
  );
}
function N(e, t) {
  return T(t.enabled, e) !== !1 && e.isStaleByTime(w(t.staleTime, e));
}
function Le(e, t) {
  return !O(e.getCurrentResult(), t);
}
var Re = class extends De {
  #e;
  #t;
  #n;
  #r;
  constructor(e) {
    super(),
      (this.#e = e.client),
      (this.mutationId = e.mutationId),
      (this.#n = e.mutationCache),
      (this.#t = []),
      (this.state = e.state || ze()),
      this.setOptions(e.options),
      this.scheduleGc();
  }
  setOptions(e) {
    (this.options = e), this.updateGcTime(this.options.gcTime);
  }
  get meta() {
    return this.options.meta;
  }
  addObserver(e) {
    this.#t.includes(e) ||
      (this.#t.push(e),
      this.clearGcTimeout(),
      this.#n.notify({ type: `observerAdded`, mutation: this, observer: e }));
  }
  removeObserver(e) {
    (this.#t = this.#t.filter((t) => t !== e)),
      this.scheduleGc(),
      this.#n.notify({ type: `observerRemoved`, mutation: this, observer: e });
  }
  optionalRemove() {
    this.#t.length || (this.state.status === `pending` ? this.scheduleGc() : this.#n.remove(this));
  }
  continue() {
    return this.#r?.continue() ?? this.execute(this.state.variables);
  }
  async execute(e) {
    let t = () => {
        this.#i({ type: `continue` });
      },
      n = { client: this.#e, meta: this.options.meta, mutationKey: this.options.mutationKey };
    this.#r = Ee({
      fn: () =>
        this.options.mutationFn
          ? this.options.mutationFn(e, n)
          : Promise.reject(Error(`No mutationFn found`)),
      onFail: (e, t) => {
        this.#i({ type: `failed`, failureCount: e, error: t });
      },
      onPause: () => {
        this.#i({ type: `pause` });
      },
      onContinue: t,
      retry: this.options.retry ?? 0,
      retryDelay: this.options.retryDelay,
      networkMode: this.options.networkMode,
      canRun: () => this.#n.canRun(this),
    });
    let r = this.state.status === `pending`,
      i = !this.#r.canStart();
    try {
      if (r) t();
      else {
        this.#i({ type: `pending`, variables: e, isPaused: i }),
          this.#n.config.onMutate && (await this.#n.config.onMutate(e, this, n));
        let t = await this.options.onMutate?.(e, n);
        t !== this.state.context &&
          this.#i({ type: `pending`, context: t, variables: e, isPaused: i });
      }
      let a = await this.#r.start();
      return (
        await this.#n.config.onSuccess?.(a, e, this.state.context, this, n),
        await this.options.onSuccess?.(a, e, this.state.context, n),
        await this.#n.config.onSettled?.(
          a,
          null,
          this.state.variables,
          this.state.context,
          this,
          n,
        ),
        await this.options.onSettled?.(a, null, e, this.state.context, n),
        this.#i({ type: `success`, data: a }),
        a
      );
    } catch (t) {
      try {
        await this.#n.config.onError?.(t, e, this.state.context, this, n);
      } catch (e) {
        Promise.reject(e);
      }
      try {
        await this.options.onError?.(t, e, this.state.context, n);
      } catch (e) {
        Promise.reject(e);
      }
      try {
        await this.#n.config.onSettled?.(
          void 0,
          t,
          this.state.variables,
          this.state.context,
          this,
          n,
        );
      } catch (e) {
        Promise.reject(e);
      }
      try {
        await this.options.onSettled?.(void 0, t, e, this.state.context, n);
      } catch (e) {
        Promise.reject(e);
      }
      throw (this.#i({ type: `error`, error: t }), t);
    } finally {
      this.#n.runNext(this);
    }
  }
  #i(e) {
    let t = (t) => {
      switch (e.type) {
        case `failed`:
          return { ...t, failureCount: e.failureCount, failureReason: e.error };
        case `pause`:
          return { ...t, isPaused: !0 };
        case `continue`:
          return { ...t, isPaused: !1 };
        case `pending`:
          return {
            ...t,
            context: e.context,
            data: void 0,
            failureCount: 0,
            failureReason: null,
            error: null,
            isPaused: e.isPaused,
            status: `pending`,
            variables: e.variables,
            submittedAt: Date.now(),
          };
        case `success`:
          return {
            ...t,
            data: e.data,
            failureCount: 0,
            failureReason: null,
            error: null,
            status: `success`,
            isPaused: !1,
          };
        case `error`:
          return {
            ...t,
            data: void 0,
            error: e.error,
            failureCount: t.failureCount + 1,
            failureReason: e.error,
            isPaused: !1,
            status: `error`,
          };
      }
    };
    (this.state = t(this.state)),
      M.batch(() => {
        this.#t.forEach((t) => {
          t.onMutationUpdate(e);
        }),
          this.#n.notify({ mutation: this, type: `updated`, action: e });
      });
  }
};
function ze() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: `idle`,
    variables: void 0,
    submittedAt: 0,
  };
}
var Be = class extends v {
    #e;
    #t = void 0;
    #n;
    #r;
    constructor(e, t) {
      super(), (this.#e = e), this.setOptions(t), this.bindMethods(), this.#i();
    }
    bindMethods() {
      (this.mutate = this.mutate.bind(this)), (this.reset = this.reset.bind(this));
    }
    setOptions(e) {
      let t = this.options;
      (this.options = this.#e.defaultMutationOptions(e)),
        O(this.options, t) ||
          this.#e
            .getMutationCache()
            .notify({ type: `observerOptionsUpdated`, mutation: this.#n, observer: this }),
        t?.mutationKey &&
        this.options.mutationKey &&
        E(t.mutationKey) !== E(this.options.mutationKey)
          ? this.reset()
          : this.#n?.state.status === `pending` && this.#n.setOptions(this.options);
    }
    onUnsubscribe() {
      this.hasListeners() || this.#n?.removeObserver(this);
    }
    onMutationUpdate(e) {
      this.#i(), this.#a(e);
    }
    getCurrentResult() {
      return this.#t;
    }
    reset() {
      this.#n?.removeObserver(this), (this.#n = void 0), this.#i(), this.#a();
    }
    mutate(e, t) {
      return (
        (this.#r = t),
        this.#n?.removeObserver(this),
        (this.#n = this.#e.getMutationCache().build(this.#e, this.options)),
        this.#n.addObserver(this),
        this.#n.execute(e)
      );
    }
    #i() {
      let e = this.#n?.state ?? ze();
      this.#t = {
        ...e,
        isPending: e.status === `pending`,
        isSuccess: e.status === `success`,
        isError: e.status === `error`,
        isIdle: e.status === `idle`,
        mutate: this.mutate,
        reset: this.reset,
      };
    }
    #a(e) {
      M.batch(() => {
        if (this.#r && this.hasListeners()) {
          let t = this.#t.variables,
            n = this.#t.context,
            r = { client: this.#e, meta: this.options.meta, mutationKey: this.options.mutationKey };
          if (e?.type === `success`) {
            try {
              this.#r.onSuccess?.(e.data, t, n, r);
            } catch (e) {
              Promise.reject(e);
            }
            try {
              this.#r.onSettled?.(e.data, null, t, n, r);
            } catch (e) {
              Promise.reject(e);
            }
          } else if (e?.type === `error`) {
            try {
              this.#r.onError?.(e.error, t, n, r);
            } catch (e) {
              Promise.reject(e);
            }
            try {
              this.#r.onSettled?.(void 0, e.error, t, n, r);
            } catch (e) {
              Promise.reject(e);
            }
          }
        }
        this.listeners.forEach((e) => {
          e(this.#t);
        });
      });
    }
  },
  P = f.createContext(void 0),
  F = (e) => {
    let t = f.useContext(P);
    if (e) return e;
    if (!t) throw Error(`No QueryClient set, use QueryClientProvider to set one`);
    return t;
  },
  Ve = ({ client: e, children: t }) => (
    f.useEffect(
      () => (
        e.mount(),
        () => {
          e.unmount();
        }
      ),
      [e],
    ),
    (0, p.jsx)(P.Provider, { value: e, children: t })
  ),
  He = f.createContext(!1),
  Ue = () => f.useContext(He);
He.Provider;
function We() {
  let e = !1;
  return {
    clearReset: () => {
      e = !1;
    },
    reset: () => {
      e = !0;
    },
    isReset: () => e,
  };
}
var Ge = f.createContext(We()),
  Ke = () => f.useContext(Ge),
  qe = (e, t, n) => {
    let r =
      n?.state.error && typeof e.throwOnError == `function`
        ? _e(e.throwOnError, [n.state.error, n])
        : e.throwOnError;
    (e.suspense || e.experimental_prefetchInRender || r) && (t.isReset() || (e.retryOnMount = !1));
  },
  Je = (e) => {
    f.useEffect(() => {
      e.clearReset();
    }, [e]);
  },
  Ye = ({ result: e, errorResetBoundary: t, throwOnError: n, query: r, suspense: i }) =>
    e.isError &&
    !t.isReset() &&
    !e.isFetching &&
    r &&
    ((i && e.data === void 0) || _e(n, [e.error, r])),
  Xe = (e) => {
    if (e.suspense) {
      let t = 1e3,
        n = (e) => (e === `static` ? e : Math.max(e ?? t, t)),
        r = e.staleTime;
      (e.staleTime = typeof r == `function` ? (...e) => n(r(...e)) : n(r)),
        typeof e.gcTime == `number` && (e.gcTime = Math.max(e.gcTime, t));
    }
  },
  Ze = (e, t) => e.isLoading && e.isFetching && !t,
  Qe = (e, t) => e?.suspense && t.isPending,
  I = (e, t, n) =>
    t.fetchOptimistic(e).catch(() => {
      n.clearReset();
    });
function $e(e, t, n) {
  let r = Ue(),
    i = Ke(),
    a = F(n),
    o = a.defaultQueryOptions(e);
  a.getDefaultOptions().queries?._experimental_beforeQuery?.(o);
  let s = a.getQueryCache().get(o.queryHash);
  (o._optimisticResults = r ? `isRestoring` : `optimistic`), Xe(o), qe(o, i, s), Je(i);
  let c = !a.getQueryCache().get(o.queryHash),
    [l] = f.useState(() => new t(a, o)),
    u = l.getOptimisticResult(o),
    d = !r && e.subscribed !== !1;
  if (
    (f.useSyncExternalStore(
      f.useCallback(
        (e) => {
          let t = d ? l.subscribe(M.batchCalls(e)) : C;
          return l.updateResult(), t;
        },
        [l, d],
      ),
      () => l.getCurrentResult(),
      () => l.getCurrentResult(),
    ),
    f.useEffect(() => {
      l.setOptions(o);
    }, [o, l]),
    Qe(o, u))
  )
    throw I(o, l, i);
  if (
    Ye({
      result: u,
      errorResetBoundary: i,
      throwOnError: o.throwOnError,
      query: s,
      suspense: o.suspense,
    })
  )
    throw u.error;
  return (
    a.getDefaultOptions().queries?._experimental_afterQuery?.(o, u),
    o.experimental_prefetchInRender &&
      !j.isServer() &&
      Ze(u, r) &&
      (c ? I(o, l, i) : s?.promise)?.catch(C).finally(() => {
        l.updateResult();
      }),
    o.notifyOnChangeProps ? u : l.trackResult(u)
  );
}
function et(e, t) {
  return $e(e, Me, t);
}
function tt(e, t) {
  let n = F(t),
    [r] = f.useState(() => new Be(n, e));
  f.useEffect(() => {
    r.setOptions(e);
  }, [r, e]);
  let i = f.useSyncExternalStore(
      f.useCallback((e) => r.subscribe(M.batchCalls(e)), [r]),
      () => r.getCurrentResult(),
      () => r.getCurrentResult(),
    ),
    a = f.useCallback(
      (e, t) => {
        r.mutate(e, t).catch(C);
      },
      [r],
    );
  if (i.error && _e(r.options.throwOnError, [i.error])) throw i.error;
  return { ...i, mutate: a, mutateAsync: i.mutate };
}
var L = i(() => ({
  hostPlatform: null,
  supportsPerfMonitor: !0,
  supportsLogConsole: !1,
  supportsDesktopShortcut: !1,
  buildPlatforms: [],
  osLabel: null,
  cpuRenderingAtStart: void 0,
  trayAvailable: null,
  totalMemoryMb: null,
  installDirDefaults: null,
}));
function nt(e) {
  return e === `Windows` || e === `Mac` || e === `Linux` ? e : null;
}
function rt() {
  return L((e) => e.hostPlatform);
}
function it() {
  return L((e) => e.supportsPerfMonitor);
}
function at() {
  return L((e) => e.supportsLogConsole);
}
function ot() {
  return L((e) => e.supportsDesktopShortcut);
}
function st() {
  return L((e) => e.buildPlatforms);
}
function ct() {
  return L((e) => e.osLabel);
}
function lt() {
  return L((e) => e.cpuRenderingAtStart);
}
function ut() {
  return L((e) => e.trayAvailable);
}
function dt() {
  return L((e) => e.totalMemoryMb);
}
function ft() {
  return L((e) => e.installDirDefaults);
}
async function pt() {
  try {
    let e = await c(`get_platform_capabilities`);
    L.setState({
      hostPlatform: nt(e.platform),
      supportsPerfMonitor: e.supportsPerfMonitor,
      supportsLogConsole: e.supportsLogConsole ?? !1,
      supportsDesktopShortcut: e.supportsDesktopShortcut ?? !1,
      buildPlatforms: e.buildPlatforms ?? [],
      osLabel: e.osLabel?.trim() || null,
      cpuRenderingAtStart: e.cpuRenderingAtStart ?? null,
      ...(typeof e.trayAvailable == `boolean` && { trayAvailable: e.trayAvailable }),
      totalMemoryMb: e.totalMemoryMb ?? null,
      installDirDefaults:
        e.defaultGamesInstallDir && e.defaultToolsInstallDir
          ? { games: e.defaultGamesInstallDir, tools: e.defaultToolsInstallDir }
          : null,
    });
  } catch {}
}
async function mt() {
  try {
    let e = (await c(`get_platform_capabilities`))?.trayAvailable ?? null;
    e !== null && L.setState({ trayAvailable: e });
  } catch (e) {
    a(`warn`, `App.Tray.AvailabilityReadFailed`, `could not read whether the tray registered`, {
      context: { error: h(e) },
    });
  }
}
function R(e) {
  return typeof e == `object` && !!e && `code` in e && typeof e.code == `string`;
}
function ht(e) {
  let { stage: t } = e;
  return typeof t == `string` && t.length > 0 ? t : void 0;
}
function gt(e, t) {
  if (R(e)) {
    let n = t,
      r = ht(e);
    if (r) {
      let e = `byStage.${r}`,
        t = n(e);
      if (t !== e) return t;
    }
    let i = vt();
    if (i) {
      let t = `${i}.${e.code}`,
        r = n(t);
      if (r !== t) return r;
    }
    let a = `byCode.${e.code}`,
      o = n(a, _t(e.code, n));
    if (o !== a) return o;
  }
  return t(`unknown`);
}
function _t(e, t) {
  switch (e) {
    case `ADDON_NOT_READY`:
      return { label: t(`games:actions.manageAddons`) };
    default:
      return;
  }
}
function vt() {
  switch (L.getState().hostPlatform) {
    case `Windows`:
      return `byCodeOnWindows`;
    case `Mac`:
      return `byCodeOnMac`;
    default:
      return null;
  }
}
function yt(e, t) {
  return e === `NETWORK_ERROR` || e === `SERVER_ERROR` || t === `refresh_transient`;
}
function bt(e) {
  return R(e) ? { errorCode: e.code, errorStage: ht(e) } : {};
}
var xt = { phase: `initializing`, accountId: null, displayName: null },
  St = i()(
    s(
      (e) => ({
        ...xt,
        setAuthenticated: (t, n) =>
          e({ phase: `authenticated`, accountId: t, displayName: n }, !1, `auth/setAuthenticated`),
        setUnauthenticated: () =>
          e(
            { phase: `unauthenticated`, accountId: null, displayName: null },
            !1,
            `auth/setUnauthenticated`,
          ),
        setSigningIn: () => e({ phase: `signing-in` }, !1, `auth/setSigningIn`),
        setSigningOut: () => e({ phase: `signing-out` }, !1, `auth/setSigningOut`),
        reset: () => e(xt, !1, `auth/reset`),
      }),
      { name: `auth-store` },
    ),
  ),
  Ct = new Map();
function z(e, t, n) {
  let r = `${n}|${t}`,
    i = Ct.get(r);
  return (
    i ||
      ((i = new Intl.NumberFormat(n, { style: `unit`, unit: t, unitDisplay: `narrow` })),
      Ct.set(r, i)),
    i.format(e)
  );
}
function wt(e, t) {
  let n = Math.floor(e / 60),
    r = Math.floor(n / 60),
    i = n % 60;
  return r === 0
    ? z(i, i > 0 ? `minute` : `hour`, t)
    : i === 0
      ? z(r, `hour`, t)
      : `${z(r, `hour`, t)} ${z(i, `minute`, t)}`;
}
function Tt(e, t) {
  return e < 300 ? null : wt(e, t);
}
function Et(e) {
  return e.sublabel ? `${e.appName}#${e.sublabel}` : e.appName;
}
function B(e) {
  let t = `${e.namespaceId}:${e.itemId}:${e.appName}`;
  return e.sublabel ? `${t}#${e.sublabel}` : t;
}
function Dt(e) {
  return { namespace_id: e.namespaceId, item_id: e.itemId, app_name: e.appName };
}
function Ot(e, t, n) {
  return t?.title || e.title || e.appId.appName || n || ``;
}
function kt(e, t) {
  return e ? Ot({ appId: e }, t[e.itemId]) : null;
}
function At(e) {
  let t = e?.categories;
  return !t || t.length === 0 ? !1 : t.some((e) => e.path === `addons/launchable`);
}
function jt(e) {
  let t = e?.categories;
  return t ? t.some((e) => e.path === `hidden` || e.path === `deprecated`) : !1;
}
function Mt(e) {
  return !Nt(e) && !jt(e);
}
function Nt(e) {
  if (At(e)) return !1;
  if (e?.mainGameItem != null) return !0;
  let t = e?.categories;
  return !t || t.length === 0 ? !1 : t.some((e) => e.path.startsWith(`addons`));
}
function V(e, t) {
  let n = e?.customAttributes;
  if (!n) return null;
  let r = n[t];
  if (r === void 0) {
    let e = t.toLowerCase();
    for (let [t, i] of Object.entries(n))
      if (t.toLowerCase() === e) {
        r = i;
        break;
      }
  }
  return r?.value?.trim() || null;
}
function Pt(e) {
  return V(e, `AdditionalCommandLine`);
}
function Ft(e) {
  return V(e, `AllowMultipleInstances`)?.toLowerCase() === `true`;
}
function It(e) {
  let t = e?.keyImages;
  if (!t || t.length === 0) return null;
  for (let e of [`DieselGameBoxTall`, `DieselGameBox`, `DieselGameBoxWide`, `Thumbnail`]) {
    let n = t.find((t) => t.type === e);
    if (n) return n.localUrl ?? n.url;
  }
  let n = t[0];
  return n ? (n.localUrl ?? n.url) : null;
}
function Lt(e, t) {
  let n = e?.keyImages;
  if (!n || n.length === 0) return null;
  let r = t?.preferLocalUrl ? (e) => e.localUrl ?? e.url : (e) => e.url;
  for (let e of [`DieselGameBoxWide`, `DieselGameBox`, `DieselGameBoxTall`, `Thumbnail`]) {
    let t = n.find((t) => t.type === e);
    if (t) return r(t);
  }
  let i = n[0];
  return i ? r(i) : null;
}
function Rt(e) {
  let t = e?.keyImages ?? [];
  return (
    t.find((e) => e.type === `DieselGameBoxWide`) ??
    t.find((e) => e.type === `DieselGameBox` && (e.width ?? 0) > (e.height ?? 0)) ??
    null
  );
}
function zt(e) {
  return Lt(e, { preferLocalUrl: !0 });
}
var Bt = i()(
    s(
      (e, t) => ({
        runningGames: new Set(),
        updatingGames: new Set(),
        setRunning: (t) =>
          e((e) => {
            let n = new Set(e.runningGames);
            return n.add(B(t)), { runningGames: n };
          }),
        setStopped: (t) =>
          e((e) => {
            let n = new Set(e.runningGames);
            return n.delete(B(t)), { runningGames: n };
          }),
        addRunning: (t) =>
          e((e) =>
            t.every((t) => e.runningGames.has(t))
              ? e
              : { runningGames: new Set([...e.runningGames, ...t]) },
          ),
        isRunning: (e) => t().runningGames.has(B(e)),
        setUpdating: (t) =>
          e((e) => {
            let n = new Set(e.updatingGames);
            return n.add(t), { updatingGames: n };
          }),
        clearUpdating: (t) =>
          e((e) => {
            let n = new Set(e.updatingGames);
            return n.delete(t), { updatingGames: n };
          }),
      }),
      { name: `game-state-store` },
    ),
  ),
  H = i((e) => ({
    enabled: !0,
    suppressWhileGaming: !0,
    hydrated: !1,
    setEnabled: (t) => e({ enabled: t }),
    setSuppressWhileGaming: (t) => e({ suppressWhileGaming: t }),
    hydrate: ({ enabled: t, suppressWhileGaming: n }) =>
      e({ enabled: t, suppressWhileGaming: n, hydrated: !0 }),
  })),
  Vt = i(() => ({ active: !1 }));
function Ht(e = new Date()) {
  let t = e.getHours();
  return t >= 22 || t < 6;
}
var U = i(() => ({ applies: !0 })),
  Ut = e({ runToastAction: () => ln });
function Wt(e) {
  return !!e?.userInitiated || e?.quietTimeCategory === `FORCE_SEND`;
}
function W(e, t, n) {
  U.getState().applies &&
    (Wt(t) ||
      (t && mn(t)) ||
      o(`Notification.QuietTimeToastResolved`, {
        result: n,
        reason: n === `suppressed` ? `suppressed_by_policy` : `outside_quiet_time`,
        toast_category: t?.quietTimeCategory ?? `INFO`,
        type: e,
      }));
}
var Gt = 5e3,
  Kt = 1e4,
  qt = 3;
function Jt(e) {
  return e.icon !== `none`;
}
var Yt = 2e3,
  Xt = 2e3,
  Zt = 0;
function Qt() {
  return (Zt += 1), `toast-${Zt}-${Date.now()}`;
}
var G = new Map(),
  K = new Map(),
  q = !1,
  J = new Set(),
  Y = qt,
  X = new Set();
function $t(e) {
  X.add(e);
}
function en(e, t) {
  e.handle &&
    (clearTimeout(e.handle),
    (e.handle = null),
    (e.remaining = Math.max(0, e.remaining - (t - e.startedAt))));
}
function tn(e, t) {
  (t.startedAt = Date.now()),
    (t.handle = setTimeout(() => {
      G.delete(e), $.getState().removeToast(e, `expired`);
    }, t.remaining));
}
function nn(e) {
  let t = G.get(e);
  t?.handle && clearTimeout(t.handle), G.delete(e), K.delete(e);
}
function rn(e) {
  let t = G.get(e);
  t && (en(t, Date.now()), G.delete(e), K.set(e, t.remaining));
}
function an(e) {
  let t = K.get(e);
  K.delete(e), t !== void 0 && on(e, Math.max(t, Yt));
}
function on(e, t) {
  if (t <= 0) return;
  nn(e);
  let n = { handle: null, remaining: t, startedAt: Date.now() };
  G.set(e, n), q || tn(e, n);
}
function sn() {
  for (let e of G.values()) e.handle && clearTimeout(e.handle);
  G.clear(), K.clear(), (q = !1), (Y = qt);
}
function cn(e, t) {
  for (; e.length < Y && t.length > 0; ) {
    let n = t.pop();
    if (!n) break;
    e.unshift(n),
      an(n.id),
      a(`debug`, `Toast.Unfolded`, `newest folded toast back on the stack`, {
        count: t.length,
        context: { type: n.type },
      });
  }
}
var Z = new Map();
async function ln(e, t = `primary`) {
  let n = Z.get(e),
    r = t === `secondary` ? n?.secondary : n?.primary;
  Q(e, t), r && (await r());
}
function un(e) {
  return !!Z.get(e)?.onBodyClick;
}
async function dn(e) {
  let t = Z.get(e)?.onBodyClick;
  return t ? (await Q(e, `click`), await t(), !0) : !1;
}
function Q(e, t) {
  let n = Z.get(e),
    r = n?.onExit;
  if (!n || !r) return;
  let i = n.joinedExits ?? [];
  (n.onExit = void 0), (n.joinedExits = void 0);
  let a = $.getState().queue.some((t) => t.id === e),
    o = { kind: t, drawn: J.has(e), folded: a },
    s = r(o);
  if (i.length === 0) return s;
  let c = [s, ...i.map((e) => e(o))];
  return Promise.all(c).then(() => void 0);
}
function fn(e, t, n) {
  let r = n?.groupKey;
  if (!r || n.actionLabel || n.secondaryActionLabel) return;
  let i = !!n.onExit,
    a = (e) =>
      e.groupKey === r &&
      e.type === t &&
      !e.actionLabel &&
      !e.secondaryActionLabel &&
      !X.has(e.id) &&
      !!Z.get(e.id)?.onExit === i;
  return e.toasts.find(a) ?? e.queue.find(a);
}
function pn(e) {
  let { toasts: t, queue: n } = $.getState();
  for (let r of e) (t.some((e) => e.id === r) || n.some((e) => e.id === r)) && J.add(r);
}
function mn(e) {
  return !!e.conversationId || !!e.socialActionQuery || !!e.socialSource;
}
function hn({ actionHandler: e, secondaryActionHandler: t, groupKey: n, ...r }) {
  return r;
}
function gn(e) {
  return e.toasts.map(hn);
}
function _n(e) {
  if (e.length === 0) return null;
  let t = e.filter(Jt).slice(0, 3);
  return { count: e.length, ids: e.map((e) => e.id), toasts: t.map(hn) };
}
function vn(e) {
  return { toasts: gn(e), summary: _n(e.queue) };
}
function yn(e, t) {
  return bn(e, t) !== null;
}
function bn(e, t) {
  return e.enabled
    ? t.quietHours
      ? `quiet-hours`
      : t.doNotDisturb
        ? `do-not-disturb`
        : e.suppressWhileGaming && t.anyGameRunning
          ? `silenced`
          : null
    : `disabled`;
}
var $ = i()(
  s(
    (e, t) => ({
      toasts: [],
      queue: [],
      isOfflineSuppressed: !1,
      addToast: (n, r = `info`, i, o) => {
        let s = Wt(o),
          c = H.getState(),
          l = !o?.userInitiated && Bt.getState().runningGames.size > 0,
          u = !o?.userInitiated && Vt.getState().active,
          d = bn(c, {
            anyGameRunning: l,
            quietHours: !s && U.getState().applies && Ht(),
            doNotDisturb: u,
          }),
          f = t(),
          p = f.isOfflineSuppressed && r === `error` && yt(o?.errorCode, o?.errorStage),
          m = Date.now(),
          h =
            !o?.onExit &&
            f.toasts.some((e) => e.message === n && e.type === r && m - e.createdAt < Xt);
        if (d) {
          a(`debug`, `Toast.Suppressed`, `toast not shown: ${d}`, {
            context: { reason: d, type: r },
          });
          let e = (c.suppressWhileGaming && l) || u || p || h;
          return d === `quiet-hours` && !e && W(r, o, `suppressed`), o?.onNotShown?.(d), ``;
        }
        if (p) return o?.onNotShown?.(`offline`), ``;
        if (h) return o?.onNotShown?.(`duplicate`), ``;
        let g = !!(o?.actionLabel || o?.secondaryActionLabel),
          _ = i ?? (r === `error` || g ? Kt : Gt),
          v = fn(f, r, o);
        if (v)
          return (
            Sn(f, v, { message: n, duration: _, now: m, options: o }), W(r, o, `delivered`), v.id
          );
        let y = Qt(),
          b = () => (W(r, o, `delivered`), y),
          x = {
            id: y,
            message: n,
            type: r,
            duration: _,
            createdAt: m,
            gameName: o?.gameName,
            titleLayout: o?.titleLayout,
            icon: o?.icon,
            imageUrl: o?.imageUrl,
            avatar: o?.avatar,
            actionLabel: o?.actionLabel,
            actionHandler: o?.actionHandler,
            secondaryActionLabel: o?.secondaryActionLabel,
            secondaryActionHandler: o?.secondaryActionHandler,
            targetRoute: o?.targetRoute,
            conversationId: o?.conversationId,
            socialActionQuery: o?.socialActionQuery,
            socialSource: o?.socialSource,
            clickable: o?.clickable,
            groupKey: o?.groupKey,
          };
        if (
          ((o?.actionHandler || o?.secondaryActionHandler || o?.onExit || o?.onBodyClick) &&
            Z.set(y, {
              primary: o.actionHandler,
              secondary: o.secondaryActionHandler,
              onExit: o.onExit,
              onBodyClick: o.onBodyClick,
            }),
          f.toasts.length === 0 && (Y = qt),
          o?.onExit && f.toasts.length >= Y && f.queue.length >= 10)
        )
          return Z.delete(y), o.onNotShown?.(`queue-full`), ``;
        let ee = [...f.toasts, x],
          S = xn(ee, f.queue.length);
        return (
          e(
            { toasts: ee, queue: S.length > 0 ? [...f.queue, ...S] : f.queue },
            !1,
            `notification/addToast`,
          ),
          on(y, _),
          b()
        );
      },
      removeToast: (n, r = `closed`) => {
        let i = t();
        if (
          ((i.toasts.some((e) => e.id === n) || i.queue.some((e) => e.id === n)) && Q(n, r),
          Z.delete(n),
          nn(n),
          J.delete(n),
          X.delete(n),
          !H.getState().enabled)
        ) {
          for (let e of i.toasts) Q(e.id, `disabled`);
          for (let e of i.queue) Q(e.id, `disabled`);
          Z.clear(),
            J.clear(),
            X.clear(),
            sn(),
            e({ toasts: [], queue: [] }, !1, `notification/removeToast`);
          return;
        }
        let a = i.toasts.filter((e) => e.id !== n),
          o = i.queue.filter((e) => e.id !== n);
        cn(a, o),
          a.length === 0 && sn(),
          e({ toasts: a, queue: o }, !1, `notification/removeToast`);
      },
      updateToast: (n, r) => {
        let i = t(),
          a = (e) => (e.id === n ? { ...e, ...r } : e),
          o = (e) => e.id === n && e.avatar !== void 0;
        return i.toasts.some(o)
          ? (e({ toasts: i.toasts.map(a) }, !1, `notification/updateToast`), !0)
          : i.queue.some(o)
            ? (e({ queue: i.queue.map(a) }, !1, `notification/updateToast`), !0)
            : !1;
      },
      removeToastsByConversationId: (e) => {
        e &&
          Cn((t) => t.conversationId === e, `cleared`, `notification/removeToastsByConversationId`);
      },
      clearQueuedSocialToasts: () => {
        Cn(mn, `cleared`, `notification/clearQueuedSocialToasts`);
      },
      dismissQueuedToasts: (e) => {
        let n = new Set(e),
          r = t().queue.filter((e) => n.has(e.id)).length;
        r !== 0 &&
          (a(`debug`, `Toast.SummaryDismissed`, `queue summary closed`, { count: r }),
          Cn((e) => n.has(e.id), `closed`, `notification/dismissQueuedToasts`));
      },
      clearAll: (n) => {
        if (n?.reason === `disabled`) {
          let e = t();
          for (let t of e.toasts) Q(t.id, `disabled`);
          for (let t of e.queue) Q(t.id, `disabled`);
        }
        Z.clear(),
          J.clear(),
          X.clear(),
          sn(),
          e({ toasts: [], queue: [] }, !1, `notification/clearAll`);
      },
      fitToastCards: (n, r) => {
        if (!Number.isFinite(n)) return;
        let i = t();
        if (i.toasts.length === 0) return;
        let o = new Set(r);
        if (o.size !== i.toasts.length || !i.toasts.every((e) => o.has(e.id))) {
          a(`debug`, `Toast.FitDropped`, `fit request measured another stack: nothing folded`, {
            context: { cards: n, measured: r.length, shown: i.toasts.length },
          });
          return;
        }
        Y = Math.min(Y, Math.max(1, Math.floor(n)));
        let s = [...i.toasts],
          c = s.splice(0, Math.max(0, s.length - Y));
        if (c.length !== 0) {
          for (let e of c)
            rn(e.id),
              a(`debug`, `Toast.Folded`, `card folded: the stack is taller than the work area`, {
                count: i.queue.length + c.length,
                context: { type: e.type, cards: Y },
              });
          e({ toasts: s, queue: [...i.queue, ...c] }, !1, `notification/fitToastCards`);
        }
      },
      setOfflineSuppression: (t) =>
        e({ isOfflineSuppressed: t }, !1, `notification/setOfflineSuppression`),
      pauseToastTimers: () => {
        if (q) return;
        q = !0;
        let e = Date.now();
        for (let t of G.values()) en(t, e);
      },
      resumeToastTimers: () => {
        if (q) {
          q = !1;
          for (let [e, t] of G) t.handle || tn(e, t);
        }
      },
    }),
    { name: `notification-store` },
  ),
);
function xn(e, t) {
  let n = e.splice(0, Math.max(0, e.length - Y));
  for (let e of n)
    rn(e.id),
      a(`debug`, `Toast.Folded`, `oldest toast folded into the queue summary`, {
        count: t + n.length,
        context: { type: e.type },
      });
  return n;
}
function Sn(e, t, { message: n, duration: r, now: i, options: o }) {
  let s = {
      ...t,
      message: n,
      earlierMessages: [...(t.earlierMessages ?? []), t.message].slice(-2),
      messageCount: (t.messageCount ?? 1) + 1,
      createdAt: i,
      socialActionQuery: o?.socialActionQuery ?? t.socialActionQuery,
      avatar: t.avatar ?? o?.avatar,
    },
    c = Z.get(t.id);
  c && o?.onExit && (c.joinedExits = [...(c.joinedExits ?? []), o.onExit]);
  let l = !e.toasts.some((e) => e.id === t.id);
  if (!l)
    $.setState(
      { toasts: e.toasts.map((e) => (e.id === t.id ? s : e)) },
      !1,
      `notification/joinToast`,
    );
  else {
    K.delete(t.id);
    let n = e.queue.filter((e) => e.id !== t.id),
      r = [...e.toasts, s],
      i = xn(r, n.length);
    $.setState({ toasts: r, queue: [...n, ...i] }, !1, `notification/joinToast`);
  }
  on(t.id, r),
    a(`debug`, `Toast.Joined`, `message added to its sender's card`, {
      count: s.messageCount,
      context: { folded: l },
    });
}
function Cn(e, t, n) {
  let { queue: r } = $.getState(),
    i = r.filter(e);
  if (i.length !== 0) {
    for (let e of i) Q(e.id, t), Z.delete(e.id), nn(e.id), J.delete(e.id), X.delete(e.id);
    $.setState({ queue: r.filter((t) => !e(t)) }, !1, n);
  }
}
H.subscribe((e, t) => {
  t.enabled && !e.enabled && $.getState().clearAll({ reason: `disabled` });
});
export {
  ut as $,
  Nt as A,
  D as At,
  gt as B,
  Pt as C,
  te as Ct,
  Lt as D,
  ae as Dt,
  Ot as E,
  pe as Et,
  wt as F,
  y as Ft,
  rt as G,
  mt as H,
  St as I,
  v as It,
  L as J,
  ft as K,
  bt as L,
  h as Lt,
  At as M,
  w as Mt,
  B as N,
  O as Nt,
  zt as O,
  ie as Ot,
  z as P,
  A as Pt,
  dt as Q,
  R,
  d as Rt,
  Dt as S,
  ge as St,
  It as T,
  oe as Tt,
  st as U,
  pt as V,
  lt as W,
  at as X,
  ot as Y,
  it as Z,
  Ft as _,
  Se as _t,
  pn as a,
  Qe as at,
  Rt as b,
  me as bt,
  ln as c,
  Je as ct,
  $ as d,
  P as dt,
  tt as et,
  Ht as f,
  Ve as ft,
  Bt as g,
  Oe as gt,
  H as h,
  Me as ht,
  $t as i,
  I as it,
  jt as j,
  ce as jt,
  Mt as k,
  C as kt,
  dn as l,
  Ke as lt,
  Vt as m,
  Re as mt,
  vn as n,
  $e as nt,
  Ut as o,
  qe as ot,
  U as p,
  F as pt,
  ct as q,
  un as r,
  Xe as rt,
  _n as s,
  Ye as st,
  Jt as t,
  et as tt,
  yn as u,
  Ue as ut,
  kt as v,
  M as vt,
  V as w,
  E as wt,
  Tt as x,
  he as xt,
  Et as y,
  ve as yt,
  yt as z,
};
//# sourceMappingURL=notificationStore.js.map
