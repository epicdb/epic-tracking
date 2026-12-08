import { r as e } from "./rolldown-runtime.js";
import {
  A as t,
  F as n,
  M as r,
  N as i,
  P as a,
  T as o,
  _ as s,
  b as c,
  f as l,
  g as u,
  i as d,
  k as f,
  l as p,
  n as m,
  o as h,
  r as g,
  s as _,
  w as v,
  y,
} from "./hooks.js";
import {
  _ as b,
  b as x,
  c as S,
  d as C,
  f as w,
  h as T,
  l as ee,
  m as E,
  u as D,
  x as O,
} from "./EdsViewModeSelect.js";
import { S as k } from "./global.js";
function A(e, t) {
  if (e === !1 || e == null) throw Error(t);
}
var j = e(k(), 1);
function M(e, t, n) {
  let r =
    typeof e == `string`
      ? new URL(e, n ?? (typeof window > `u` ? `server://singlefetch/` : window.location.origin))
      : new URL(e);
  return (
    n && r.origin !== n && (r = new URL(r.pathname + r.search + r.hash, n)),
    r.pathname.endsWith(`/`)
      ? (r.pathname = `${r.pathname}_.${t}`)
      : (r.pathname = `${r.pathname}.${t}`),
    r
  );
}
async function N(e, t) {
  if (e.id in t) return t[e.id];
  try {
    let n = await import(e.module);
    return (t[e.id] = n), n;
  } catch (t) {
    return (
      console.error(`Error loading route module \`${e.module}\`, reloading page...`),
      console.error(t),
      window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
      window.location.reload(),
      new Promise(() => {})
    );
  }
}
function P(e) {
  return e != null && typeof e.page == `string`;
}
function F(e) {
  return e == null
    ? !1
    : e.href == null
      ? e.rel === `preload` && typeof e.imageSrcSet == `string` && typeof e.imageSizes == `string`
      : typeof e.rel == `string` && typeof e.href == `string`;
}
async function I(e, t, n) {
  return V(
    (
      await Promise.all(
        e.map(async (e) => {
          let r = t.routes[e.route.id];
          if (r) {
            let e = await N(r, n);
            return e.links ? e.links() : [];
          }
          return [];
        }),
      )
    )
      .flat(1)
      .filter(F)
      .filter((e) => e.rel === `stylesheet` || e.rel === `preload`)
      .map((e) =>
        e.rel === `stylesheet` ? { ...e, rel: `prefetch`, as: `style` } : { ...e, rel: `prefetch` },
      ),
  );
}
function L(e, t, n, r, i, a) {
  let o = (e, t) => !n[t] || e.route.id !== n[t].route.id,
    s = (e, t) =>
      n[t].pathname !== e.pathname ||
      (n[t].route.path?.endsWith(`*`) && n[t].params[`*`] !== e.params[`*`]);
  return a === `assets`
    ? t.filter((e, t) => o(e, t) || s(e, t))
    : a === `data`
      ? t.filter((t, a) => {
          let c = r.routes[t.route.id];
          if (!c || !c.hasLoader) return !1;
          if (o(t, a) || s(t, a)) return !0;
          if (t.route.shouldRevalidate) {
            let r = t.route.shouldRevalidate({
              currentUrl: new URL(i.pathname + i.search + i.hash, window.origin),
              currentParams: n[0]?.params || {},
              nextUrl: new URL(e, window.origin),
              nextParams: t.params,
              defaultShouldRevalidate: !0,
            });
            if (typeof r == `boolean`) return r;
          }
          return !0;
        })
      : [];
}
function R(e, t, { includeHydrateFallback: n } = {}) {
  return z(
    e
      .map((e) => {
        let r = t.routes[e.route.id];
        if (!r) return [];
        let i = [r.module];
        return (
          r.clientActionModule && (i = i.concat(r.clientActionModule)),
          r.clientLoaderModule && (i = i.concat(r.clientLoaderModule)),
          n && r.hydrateFallbackModule && (i = i.concat(r.hydrateFallbackModule)),
          r.imports && (i = i.concat(r.imports)),
          i
        );
      })
      .flat(1),
  );
}
function z(e) {
  return [...new Set(e)];
}
function B(e) {
  let t = {},
    n = Object.keys(e).sort();
  for (let r of n) t[r] = e[r];
  return t;
}
function V(e, t) {
  let n = new Set(),
    r = new Set(t);
  return e.reduce((e, i) => {
    if (t && !P(i) && i.as === `script` && i.href && r.has(i.href)) return e;
    let a = JSON.stringify(B(i));
    return n.has(a) || (n.add(a), e.push({ key: a, link: i })), e;
  }, []);
}
var H = {};
function U(e, t) {
  !e && !H[t] && ((H[t] = !0), console.warn(t));
}
var W = j.createContext(void 0);
W.displayName = `FrameworkContext`;
function G() {
  let e = j.useContext(W);
  return A(e, `You must render this element inside a <HydratedRouter> element`), e;
}
function K(e, t) {
  let n = j.useContext(W),
    [r, i] = j.useState(!1),
    [a, o] = j.useState(!1),
    { onFocus: s, onBlur: c, onMouseEnter: l, onMouseLeave: u, onTouchStart: d } = t,
    f = j.useRef(null);
  j.useEffect(() => {
    if ((e === `render` && o(!0), e === `viewport`)) {
      let e = new IntersectionObserver(
        (e) => {
          e.forEach((e) => {
            o(e.isIntersecting);
          });
        },
        { threshold: 0.5 },
      );
      return (
        f.current && e.observe(f.current),
        () => {
          e.disconnect();
        }
      );
    }
  }, [e]),
    j.useEffect(() => {
      if (r) {
        let e = setTimeout(() => {
          o(!0);
        }, 100);
        return () => {
          clearTimeout(e);
        };
      }
    }, [r]);
  let p = () => {
      i(!0);
    },
    m = () => {
      i(!1), o(!1);
    };
  return n
    ? e === `intent`
      ? [
          a,
          f,
          {
            onFocus: q(s, p),
            onBlur: q(c, m),
            onMouseEnter: q(l, p),
            onMouseLeave: q(u, m),
            onTouchStart: q(d, p),
          },
        ]
      : [a, f, {}]
    : [!1, f, {}];
}
function q(e, t) {
  return (n) => {
    e && e(n), n.defaultPrevented || t(n);
  };
}
function J({ page: e, ...t }) {
  let n = O(),
    { nonce: r } = G(),
    { router: i } = m(`PrefetchPageLinks`),
    a = j.useMemo(() => i.match(e), [i, i.routes, e]);
  return a
    ? (t.nonce == null && r && (t = { ...t, nonce: r }),
      n
        ? j.createElement(X, { page: e, matches: a, ...t })
        : j.createElement(te, { page: e, matches: a, ...t }))
    : null;
}
function Y(e) {
  let { manifest: t, routeModules: n } = G(),
    [r, i] = j.useState([]);
  return (
    j.useEffect(() => {
      let r = !1;
      return (
        I(e, t, n).then((e) => {
          r || i(e);
        }),
        () => {
          r = !0;
        }
      );
    }, [e, t, n]),
    r
  );
}
function X({ page: e, matches: t, ...n }) {
  let r = _(),
    { unstable_apiServerOrigin: i } = G(),
    a = j.useMemo(() => {
      if (e === r.pathname + r.search + r.hash) return [];
      let n = M(e, `rsc`, i),
        a = !1,
        o = [];
      for (let e of t)
        typeof e.route.shouldRevalidate == `function` ? (a = !0) : o.push(e.route.id);
      return (
        a && o.length > 0 && n.searchParams.set(`_routes`, o.join(`,`)),
        [i ? n.toString() : n.pathname + n.search]
      );
    }, [e, r, t, i]);
  return j.createElement(
    j.Fragment,
    null,
    a.map((e) => j.createElement(`link`, { key: e, rel: `prefetch`, as: `fetch`, href: e, ...n })),
  );
}
function te({ page: e, matches: t, ...n }) {
  let r = _(),
    { manifest: i, routeModules: a, unstable_apiServerOrigin: o } = G(),
    { matches: s } = d(`PrefetchPageLinks`),
    { loaderData: c } = g(`PrefetchPageLinks`),
    l = j.useMemo(() => L(e, t, s, i, r, `data`), [e, t, s, i, r]),
    u = j.useMemo(() => L(e, t, s, i, r, `assets`), [e, t, s, i, r]),
    f = j.useMemo(() => {
      if (e === r.pathname + r.search + r.hash) return [];
      let n = new Set(),
        s = !1;
      if (
        (t.forEach((e) => {
          let t = i.routes[e.route.id];
          t &&
            t.hasLoader &&
            ((!l.some((t) => t.route.id === e.route.id) &&
              e.route.id in c &&
              a[e.route.id]?.shouldRevalidate) ||
            t.hasClientLoader
              ? (s = !0)
              : n.add(e.route.id));
        }),
        n.size === 0)
      )
        return [];
      let u = M(e, `data`, o);
      return (
        s &&
          n.size > 0 &&
          u.searchParams.set(
            `_routes`,
            t
              .filter((e) => n.has(e.route.id))
              .map((e) => e.route.id)
              .join(`,`),
          ),
        [o ? u.toString() : u.pathname + u.search]
      );
    }, [c, r, i, l, t, e, a, o]),
    p = j.useMemo(() => R(u, i), [u, i]),
    m = Y(u);
  return j.createElement(
    j.Fragment,
    null,
    f.map((e) => j.createElement(`link`, { key: e, rel: `prefetch`, as: `fetch`, href: e, ...n })),
    p.map((e) => j.createElement(`link`, { key: e, rel: `modulepreload`, href: e, ...n })),
    m.map(({ key: e, link: t }) =>
      j.createElement(`link`, {
        key: e,
        nonce: n.nonce,
        ...t,
        crossOrigin: t.crossOrigin ?? n.crossOrigin,
      }),
    ),
  );
}
function ne(...e) {
  return (t) => {
    e.forEach((e) => {
      typeof e == `function` ? e(t) : e != null && (e.current = t);
    });
  };
}
var re = [`HydrateFallback`, `hydrateFallbackElement`],
  ie = class {
    status = `pending`;
    promise;
    resolve;
    reject;
    constructor() {
      this.promise = new Promise((e, t) => {
        (this.resolve = (t) => {
          this.status === `pending` && ((this.status = `resolved`), e(t));
        }),
          (this.reject = (e) => {
            this.status === `pending` && ((this.status = `rejected`), t(e));
          });
      });
    }
  };
function Z(e, t) {
  e.ready.catch((e) => {
    if (
      !(
        t.visibilityState === `hidden` ||
        (typeof e == `object` && e && `name` in e && e.name === `AbortError`)
      )
    )
      throw e;
  });
}
function ae({ router: e, flushSync: t, onError: n, useTransitions: r }) {
  r = O() || r;
  let [i, a] = j.useState(e.state),
    [c, l] = (0, j.useOptimistic)(i),
    u = j.useRef(c),
    [d, f] = j.useState(),
    [p, m] = j.useState({ isTransitioning: !1 }),
    [h, g] = j.useState(),
    [_, v] = j.useState(),
    [y, b] = j.useState(),
    T = j.useRef(new Map()),
    E = j.useRef(new WeakSet()),
    k = j.useCallback(
      (i, { deletedFetchers: c, newErrors: d, flushSync: p, viewTransitionOpts: y }) => {
        (u.current = i),
          d &&
            i.errors &&
            s.has(i.errors) &&
            (E.current.has(i.errors) ? (d = null) : E.current.add(i.errors)),
          d &&
            n &&
            Object.values(d).forEach((e) =>
              n(e, {
                location: i.location,
                params: i.matches[0]?.params ?? {},
                pattern: o(i.matches),
              }),
            ),
          i.fetchers.forEach((e, t) => {
            e.data !== void 0 && T.current.set(t, e.data);
          }),
          c.forEach((e) => T.current.delete(e)),
          U(
            p === !1 || t != null,
            'You provided the `flushSync` option to a router update, but you are not using the `<RouterProvider>` from `react-router/dom` so `ReactDOM.flushSync()` is unavailable.  Please update your app to `import { RouterProvider } from "react-router/dom"` and ensure you have `react-dom` installed as a dependency to use the `flushSync` option.',
          );
        let x =
          e.window != null &&
          e.window.document != null &&
          typeof e.window.document.startViewTransition == `function`;
        if (
          (U(
            y == null || x,
            "You provided the `viewTransition` option to a router update, but you do not appear to be running in a DOM environment as `window.startViewTransition` is not available.",
          ),
          !y || !x)
        )
          t && p
            ? t(() => a(i))
            : r === !1
              ? a(i)
              : j.startTransition(() => {
                  r === !0 && l((e) => Q(e, i)), a(i);
                });
        else if (t && p) {
          t(() => {
            _ && (h?.resolve(), _.skipTransition()),
              m({
                isTransitioning: !0,
                flushSync: !0,
                currentLocation: y.currentLocation,
                nextLocation: y.nextLocation,
              });
          });
          let n = e.window.document.startViewTransition(() => {
            t(() => a(i));
          });
          Z(n, e.window.document),
            n.finished.finally(() => {
              t(() => {
                g(void 0), v(void 0), f(void 0), m({ isTransitioning: !1 });
              });
            }),
            t(() => v(n));
        } else
          _
            ? (h?.resolve(),
              _.skipTransition(),
              b({ state: i, currentLocation: y.currentLocation, nextLocation: y.nextLocation }))
            : (f(i),
              m({
                isTransitioning: !0,
                flushSync: !1,
                currentLocation: y.currentLocation,
                nextLocation: y.nextLocation,
              }));
      },
      [e.window, t, _, h, r, l, n],
    );
  j.useLayoutEffect(() => e.subscribe(k), [e, k]),
    j.useLayoutEffect(() => {
      let t = e.state.errors,
        n = t ? s.get(t) : null;
      (u.current !== e.state || (t && n && !E.current.has(t))) &&
        k(e.state, { deletedFetchers: [], flushSync: !1, newErrors: n ?? null });
    }, [e, k]),
    j.useEffect(() => {
      p.isTransitioning && !p.flushSync && g(new ie());
    }, [p]),
    j.useEffect(() => {
      if (h && d && e.window) {
        let t = d,
          n = h.promise,
          i = e.window.document.startViewTransition(async () => {
            r === !1
              ? a(t)
              : j.startTransition(() => {
                  r === !0 && l((e) => Q(e, t)), a(t);
                }),
              await n;
          });
        Z(i, e.window.document),
          i.finished.finally(() => {
            g(void 0), v(void 0), f(void 0), m({ isTransitioning: !1 });
          }),
          v(i);
      }
    }, [d, h, e.window, r, l]),
    j.useEffect(() => {
      h && d && c.location.key === d.location.key && h.resolve();
    }, [h, _, c.location, d]),
    j.useEffect(() => {
      !p.isTransitioning &&
        y &&
        (f(y.state),
        m({
          isTransitioning: !0,
          flushSync: !1,
          currentLocation: y.currentLocation,
          nextLocation: y.nextLocation,
        }),
        b(void 0));
    }, [p.isTransitioning, y]);
  let A = j.useMemo(
      () => ({
        createHref: e.createHref,
        createURL: e.createURL,
        encodeLocation: e.encodeLocation,
        go: (t) => e.navigate(t),
        push: (t, n, r) => e.navigate(t, { state: n, preventScrollReset: r?.preventScrollReset }),
        replace: (t, n, r) =>
          e.navigate(t, { replace: !0, state: n, preventScrollReset: r?.preventScrollReset }),
      }),
      [e],
    ),
    M = e.basename || `/`,
    N = j.useMemo(
      () => ({ router: e, navigator: A, static: !1, basename: M, onError: n }),
      [e, A, M, n],
    ),
    P = j.useMemo(
      () => ({
        historyAction: c.historyAction,
        location: c.location,
        matches: c.matches,
        initialized: c.initialized,
        renderFallback: c.renderFallback,
        restoreScrollPosition: c.restoreScrollPosition,
        preventScrollReset: c.preventScrollReset,
        blockers: c.blockers,
      }),
      [
        c.historyAction,
        c.location,
        c.matches,
        c.initialized,
        c.renderFallback,
        c.restoreScrollPosition,
        c.preventScrollReset,
        c.blockers,
      ],
    ),
    F = j.useMemo(
      () => ({ navigation: c.navigation, revalidation: c.revalidation }),
      [c.navigation, c.revalidation],
    ),
    I = j.useMemo(
      () => ({ loaderData: c.loaderData, actionData: c.actionData, errors: c.errors }),
      [c.loaderData, c.actionData, c.errors],
    ),
    L = j.useMemo(() => ({ fetchers: c.fetchers, fetcherData: T.current }), [c.fetchers]);
  return j.createElement(
    j.Fragment,
    null,
    j.createElement(
      S.Provider,
      { value: N },
      j.createElement(
        C.Provider,
        { value: P },
        j.createElement(
          D.Provider,
          { value: F },
          j.createElement(
            ee.Provider,
            { value: I },
            j.createElement(
              w.Provider,
              { value: L },
              j.createElement(
                x.Provider,
                { value: p },
                j.createElement(
                  $,
                  {
                    basename: M,
                    location: c.location,
                    navigationType: c.historyAction,
                    navigator: A,
                    useTransitions: r,
                  },
                  j.createElement(oe, {
                    routes: e.routes,
                    manifest: e.manifest,
                    state: c,
                    isStatic: !1,
                    onError: n,
                  }),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
    null,
  );
}
function Q(e, t) {
  return {
    ...e,
    navigation: t.navigation.state === `idle` ? e.navigation : t.navigation,
    revalidation: t.revalidation === `idle` ? e.revalidation : t.revalidation,
    actionData: t.navigation.state === `submitting` ? e.actionData : t.actionData,
    fetchers: t.fetchers,
  };
}
var oe = j.memo(se);
function se({ routes: e, manifest: t, state: n, isStatic: r, onError: a }) {
  let o = j.useContext(S);
  i(o, `You must render this element inside a <DataRouterContext.Provider> element`);
  let s = j.useContext(W)?.routeDiscoveryRuntime;
  return (
    j.useEffect(() => {
      n.initialized && s?.markReady();
    }, [n.initialized, s]),
    u(e, void 0, { router: o.router, manifest: t, state: n, isStatic: r, onError: a })
  );
}
function ce({ to: e, replace: t, state: a, relative: o }) {
  i(h(), `<Navigate> may be used only in the context of a <Router> component.`);
  let { static: s, navigator: l } = j.useContext(T);
  n(
    !s,
    `<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.`,
  );
  let { matches: u } = j.useContext(b),
    { pathname: d } = _(),
    m = p(),
    g = f(e, v(u), d, o === `path`);
  c(typeof e == `string` ? e : r(e), l.createHref(g), y(l), `reject`);
  let x = JSON.stringify(g);
  return (
    j.useEffect(() => {
      m(JSON.parse(x), { replace: t, state: a, relative: o });
    }, [m, x, o, t, a]),
    null
  );
}
function le(e) {
  return l(e.context);
}
function $({
  basename: e = `/`,
  children: r = null,
  location: o,
  navigationType: s = `POP`,
  navigator: c,
  static: l = !1,
  useTransitions: u,
}) {
  i(
    !h(),
    `You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`,
  );
  let d = e.replace(/^\/*/, `/`),
    f = j.useMemo(
      () => ({ basename: d, navigator: c, static: l, useTransitions: u, future: {} }),
      [d, c, l, u],
    );
  typeof o == `string` && (o = a(o));
  let {
      pathname: p = `/`,
      search: m = ``,
      hash: g = ``,
      state: _ = null,
      key: v = `default`,
      mask: y,
    } = o,
    b = j.useMemo(() => {
      let e = t(p, d);
      return e == null
        ? null
        : {
            location: { pathname: e, search: m, hash: g, state: _, key: v, mask: y },
            navigationType: s,
          };
    }, [d, p, m, g, _, v, s, y]);
  return (
    n(
      b != null,
      `<Router basename="${d}"> is not able to match the URL "${p}${m}${g}" because it does not start with the basename, so the <Router> won't render anything.`,
    ),
    b == null
      ? null
      : j.createElement(
          T.Provider,
          { value: f },
          j.createElement(E.Provider, { children: r, value: b }),
        )
  );
}
j.Component;
export { re as a, ne as c, ae as i, K as l, le as n, W as o, $ as r, J as s, ce as t };
//# sourceMappingURL=components.js.map
