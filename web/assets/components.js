import { r as e } from "./rolldown-runtime.js";
import {
  A as t,
  O as n,
  T as r,
  a as i,
  c as a,
  k as o,
  n as s,
  p as c,
  r as l,
  v as u,
  w as d,
  y as f,
} from "./hooks.js";
import {
  _ as p,
  c as m,
  d as h,
  f as g,
  g as _,
  l as v,
  m as y,
  u as b,
} from "./EdsViewModeSelect.js";
import { S as x } from "./global.js";
var S = {};
function C(e, t) {
  !e && !S[t] && ((S[t] = !0), console.warn(t));
}
var w = e(x(), 1),
  T = [`HydrateFallback`, `hydrateFallbackElement`],
  E = class {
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
function D({ router: e, flushSync: t, onError: n, useTransitions: r }) {
  r = p() || r;
  let [i, a] = w.useState(e.state),
    [o, s] = (0, w.useOptimistic)(i),
    [c, l] = w.useState(),
    [u, d] = w.useState({ isTransitioning: !1 }),
    [h, g] = w.useState(),
    [y, x] = w.useState(),
    [S, T] = w.useState(),
    D = w.useRef(new Map()),
    A = w.useCallback(
      (i, { deletedFetchers: o, newErrors: c, flushSync: u, viewTransitionOpts: p }) => {
        c &&
          n &&
          Object.values(c).forEach((e) =>
            n(e, {
              location: i.location,
              params: i.matches[0]?.params ?? {},
              pattern: f(i.matches),
            }),
          ),
          i.fetchers.forEach((e, t) => {
            e.data !== void 0 && D.current.set(t, e.data);
          }),
          o.forEach((e) => D.current.delete(e)),
          C(
            u === !1 || t != null,
            'You provided the `flushSync` option to a router update, but you are not using the `<RouterProvider>` from `react-router/dom` so `ReactDOM.flushSync()` is unavailable.  Please update your app to `import { RouterProvider } from "react-router/dom"` and ensure you have `react-dom` installed as a dependency to use the `flushSync` option.',
          );
        let m =
          e.window != null &&
          e.window.document != null &&
          typeof e.window.document.startViewTransition == `function`;
        if (
          (C(
            p == null || m,
            "You provided the `viewTransition` option to a router update, but you do not appear to be running in a DOM environment as `window.startViewTransition` is not available.",
          ),
          !p || !m)
        )
          t && u
            ? t(() => a(i))
            : r === !1
              ? a(i)
              : w.startTransition(() => {
                  r === !0 && s((e) => O(e, i)), a(i);
                });
        else if (t && u) {
          t(() => {
            y && (h?.resolve(), y.skipTransition()),
              d({
                isTransitioning: !0,
                flushSync: !0,
                currentLocation: p.currentLocation,
                nextLocation: p.nextLocation,
              });
          });
          let n = e.window.document.startViewTransition(() => {
            t(() => a(i));
          });
          n.finished.finally(() => {
            t(() => {
              g(void 0), x(void 0), l(void 0), d({ isTransitioning: !1 });
            });
          }),
            t(() => x(n));
        } else
          y
            ? (h?.resolve(),
              y.skipTransition(),
              T({ state: i, currentLocation: p.currentLocation, nextLocation: p.nextLocation }))
            : (l(i),
              d({
                isTransitioning: !0,
                flushSync: !1,
                currentLocation: p.currentLocation,
                nextLocation: p.nextLocation,
              }));
      },
      [e.window, t, y, h, r, s, n],
    );
  w.useLayoutEffect(() => e.subscribe(A), [e, A]),
    w.useEffect(() => {
      u.isTransitioning && !u.flushSync && g(new E());
    }, [u]),
    w.useEffect(() => {
      if (h && c && e.window) {
        let t = c,
          n = h.promise,
          i = e.window.document.startViewTransition(async () => {
            r === !1
              ? a(t)
              : w.startTransition(() => {
                  r === !0 && s((e) => O(e, t)), a(t);
                }),
              await n;
          });
        i.finished.finally(() => {
          g(void 0), x(void 0), l(void 0), d({ isTransitioning: !1 });
        }),
          x(i);
      }
    }, [c, h, e.window, r, s]),
    w.useEffect(() => {
      h && c && o.location.key === c.location.key && h.resolve();
    }, [h, y, o.location, c]),
    w.useEffect(() => {
      !u.isTransitioning &&
        S &&
        (l(S.state),
        d({
          isTransitioning: !0,
          flushSync: !1,
          currentLocation: S.currentLocation,
          nextLocation: S.nextLocation,
        }),
        T(void 0));
    }, [u.isTransitioning, S]);
  let j = w.useMemo(
      () => ({
        createHref: e.createHref,
        encodeLocation: e.encodeLocation,
        go: (t) => e.navigate(t),
        push: (t, n, r) => e.navigate(t, { state: n, preventScrollReset: r?.preventScrollReset }),
        replace: (t, n, r) =>
          e.navigate(t, { replace: !0, state: n, preventScrollReset: r?.preventScrollReset }),
      }),
      [e],
    ),
    M = e.basename || `/`,
    P = w.useMemo(
      () => ({ router: e, navigator: j, static: !1, basename: M, onError: n }),
      [e, j, M, n],
    );
  return w.createElement(
    w.Fragment,
    null,
    w.createElement(
      m.Provider,
      { value: P },
      w.createElement(
        v.Provider,
        { value: o },
        w.createElement(
          b.Provider,
          { value: D.current },
          w.createElement(
            _.Provider,
            { value: u },
            w.createElement(
              N,
              {
                basename: M,
                location: o.location,
                navigationType: o.historyAction,
                navigator: j,
                useTransitions: r,
              },
              w.createElement(k, {
                routes: e.routes,
                manifest: e.manifest,
                future: e.future,
                state: o,
                isStatic: !1,
                onError: n,
              }),
            ),
          ),
        ),
      ),
    ),
    null,
  );
}
function O(e, t) {
  return {
    ...e,
    navigation: t.navigation.state === `idle` ? e.navigation : t.navigation,
    revalidation: t.revalidation === `idle` ? e.revalidation : t.revalidation,
    actionData: t.navigation.state === `submitting` ? e.actionData : t.actionData,
    fetchers: t.fetchers,
  };
}
var k = w.memo(A);
function A({ routes: e, manifest: t, future: n, state: r, isStatic: i, onError: a }) {
  return c(e, void 0, { manifest: t, state: r, isStatic: i, onError: a, future: n });
}
function j({ to: e, replace: r, state: a, relative: o }) {
  n(s(), `<Navigate> may be used only in the context of a <Router> component.`);
  let { static: c } = w.useContext(g);
  t(
    !c,
    `<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.`,
  );
  let { matches: f } = w.useContext(y),
    { pathname: p } = l(),
    m = i(),
    h = d(e, u(f), p, o === `path`),
    _ = JSON.stringify(h);
  return (
    w.useEffect(() => {
      m(JSON.parse(_), { replace: r, state: a, relative: o });
    }, [m, _, o, r, a]),
    null
  );
}
function M(e) {
  return a(e.context);
}
function N({
  basename: e = `/`,
  children: i = null,
  location: a,
  navigationType: c = `POP`,
  navigator: l,
  static: u = !1,
  useTransitions: d,
}) {
  n(
    !s(),
    `You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`,
  );
  let f = e.replace(/^\/*/, `/`),
    p = w.useMemo(
      () => ({ basename: f, navigator: l, static: u, useTransitions: d, future: {} }),
      [f, l, u, d],
    );
  typeof a == `string` && (a = o(a));
  let {
      pathname: m = `/`,
      search: _ = ``,
      hash: v = ``,
      state: y = null,
      key: b = `default`,
      mask: x,
    } = a,
    S = w.useMemo(() => {
      let e = r(m, f);
      return e == null
        ? null
        : {
            location: { pathname: e, search: _, hash: v, state: y, key: b, mask: x },
            navigationType: c,
          };
    }, [f, m, _, v, y, b, c, x]);
  return (
    t(
      S != null,
      `<Router basename="${f}"> is not able to match the URL "${m}${_}${v}" because it does not start with the basename, so the <Router> won't render anything.`,
    ),
    S == null
      ? null
      : w.createElement(
          g.Provider,
          { value: p },
          w.createElement(h.Provider, { children: i, value: S }),
        )
  );
}
w.Component;
export { T as a, D as i, M as n, N as r, j as t };
//# sourceMappingURL=components.js.map
