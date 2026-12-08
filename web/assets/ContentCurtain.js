import { r as e } from "./rolldown-runtime.js";
import { S as t, x as n } from "./global.js";
import { B as r, _ as i, b as a, h as o, u as s, w as c } from "./EdsViewModeSelect.js";
import {
  A as l,
  C as u,
  D as d,
  E as f,
  F as p,
  I as m,
  M as h,
  N as g,
  O as _,
  S as v,
  a as y,
  j as b,
  k as x,
  l as S,
  m as C,
  n as w,
  s as T,
  t as E,
  v as D,
  x as O,
} from "./hooks.js";
import { a as k, c as A, l as j, s as M } from "./components.js";
import { i as N, n as P } from "./ipc.js";
var F = `application/x-www-form-urlencoded`;
function I(e) {
  return typeof HTMLElement < `u` && e instanceof HTMLElement;
}
function L(e) {
  return I(e) && e.tagName.toLowerCase() === `button`;
}
function R(e) {
  return I(e) && e.tagName.toLowerCase() === `form`;
}
function z(e) {
  return I(e) && e.tagName.toLowerCase() === `input`;
}
function ee(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function B(e, t) {
  return e.button === 0 && (!t || t === `_self`) && !ee(e);
}
function V(e = ``) {
  return new URLSearchParams(
    typeof e == `string` || Array.isArray(e) || e instanceof URLSearchParams
      ? e
      : Object.keys(e).reduce((t, n) => {
          let r = e[n];
          return t.concat(Array.isArray(r) ? r.map((e) => [n, e]) : [[n, r]]);
        }, []),
  );
}
function te(e, t) {
  let n = V(e);
  return (
    t &&
      t.forEach((e, r) => {
        n.has(r) ||
          t.getAll(r).forEach((e) => {
            n.append(r, e);
          });
      }),
    n
  );
}
var H = null;
function ne() {
  if (H === null)
    try {
      new FormData(document.createElement(`form`), 0), (H = !1);
    } catch {
      H = !0;
    }
  return H;
}
var re = new Set([`application/x-www-form-urlencoded`, `multipart/form-data`, `text/plain`]);
function U(e) {
  return e != null && !re.has(e)
    ? (p(
        !1,
        `"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${F}"`,
      ),
      null)
    : e;
}
function W(e, t) {
  let n, r, i, a, o;
  if (R(e)) {
    let o = e.getAttribute(`action`);
    (r = o ? l(o, t) : null),
      (n = e.getAttribute(`method`) || `get`),
      (i = U(e.getAttribute(`enctype`)) || F),
      (a = new FormData(e));
  } else if (L(e) || (z(e) && (e.type === `submit` || e.type === `image`))) {
    let o = e.form;
    if (o == null)
      throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);
    let s = e.getAttribute(`formaction`) || o.getAttribute(`action`);
    if (
      ((r = s ? l(s, t) : null),
      (n = e.getAttribute(`formmethod`) || o.getAttribute(`method`) || `get`),
      (i = U(e.getAttribute(`formenctype`)) || U(o.getAttribute(`enctype`)) || F),
      (a = new FormData(o, e)),
      !ne())
    ) {
      let { name: t, type: n, value: r } = e;
      if (n === `image`) {
        let e = t ? `${t}.` : ``;
        a.append(`${e}x`, `0`), a.append(`${e}y`, `0`);
      } else t && a.append(t, r);
    }
  } else if (I(e))
    throw Error(
      `Cannot submit element that is not <form>, <button>, or <input type="submit|image">`,
    );
  else (n = `get`), (r = null), (i = F), (o = e);
  return (
    a && i === `text/plain` && ((o = a), (a = void 0)),
    { action: r, method: n.toLowerCase(), encType: i, formData: a, body: o }
  );
}
var G = e(t(), 1),
  K = typeof window < `u` && window.document !== void 0 && window.document.createElement !== void 0;
try {
  K && (window.__reactRouterVersion = `8`);
} catch {}
function q(e, t) {
  return D({
    basename: t?.basename,
    getContext: t?.getContext,
    future: t?.future,
    history: b({ window: t?.window }),
    hydrationData: t?.hydrationData || J(),
    routes: e,
    mapRouteProperties: u,
    hydrationRouteProperties: k,
    dataStrategy: t?.dataStrategy,
    patchRoutesOnNavigation: t?.patchRoutesOnNavigation,
    window: t?.window,
    instrumentations: t?.instrumentations,
  }).initialize();
}
function J() {
  let e = window?.__staticRouterHydrationData;
  return e && e.errors && (e = { ...e, errors: Y(e.errors) }), e;
}
function Y(e) {
  if (!e) return null;
  let t = Object.entries(e),
    n = {};
  for (let [e, r] of t)
    if (r && r.__type === `RouteErrorResponse`)
      n[e] = new O(r.status, r.statusText, r.data, r.internal === !0);
    else if (r && r.__type === `Error`) {
      if (typeof r.__subType == `string` && v.includes(r.__subType)) {
        let t = window[r.__subType];
        if (typeof t == `function`)
          try {
            let i = new t(r.message);
            (i.stack = ``), (n[e] = i);
          } catch {}
      }
      if (n[e] == null) {
        let t = Error(r.message);
        (t.stack = ``), (n[e] = t);
      }
    } else n[e] = r;
  return n;
}
var X = G.forwardRef(function (
  {
    onClick: e,
    discover: t = `render`,
    prefetch: n = `none`,
    relative: r,
    reloadDocument: i,
    replace: a,
    mask: s,
    state: c,
    target: l,
    to: u,
    preventScrollReset: d,
    viewTransition: p,
    defaultShouldRevalidate: h,
    ...g
  },
  v,
) {
  let { basename: b, navigator: S, useTransitions: C } = G.useContext(o),
    w = typeof u == `string` && m.test(u),
    E = _(u, b);
  u = E.to;
  let D = y(u, { relative: r }),
    O = T(),
    k = null;
  if (s) {
    let e = x(s, [], O.mask ? O.mask.pathname : `/`, !0);
    b !== `/` && (e.pathname = e.pathname === `/` ? b : f([b, e.pathname])), (k = S.createHref(e));
  }
  let [N, P, F] = j(n, g),
    I = oe(u, {
      replace: a,
      mask: s,
      state: c,
      target: l,
      preventScrollReset: d,
      relative: r,
      viewTransition: p,
      defaultShouldRevalidate: h,
      useTransitions: C,
    });
  function L(t) {
    e && e(t), t.defaultPrevented || I(t);
  }
  let R = !(E.isExternal || i),
    z = G.createElement(`a`, {
      ...g,
      ...F,
      href: (R ? k : void 0) || E.absoluteURL || D,
      onClick: R ? L : e,
      ref: A(v, P),
      target: l,
      "data-discover": !w && t === `render` ? `true` : void 0,
    });
  return N && !w ? G.createElement(G.Fragment, null, z, G.createElement(M, { page: D })) : z;
});
X.displayName = `Link`;
var ie = G.forwardRef(function (
  {
    "aria-current": e = `page`,
    caseSensitive: t = !1,
    className: n = ``,
    end: r = !1,
    style: i,
    to: a,
    viewTransition: c,
    children: u,
    ...d
  },
  f,
) {
  let p = C(a, { relative: d.relative }),
    m = T(),
    h = G.useContext(s),
    { navigator: g, basename: _ } = G.useContext(o),
    v = h != null && fe(p) && c === !0,
    y = g.encodeLocation ? g.encodeLocation(p).pathname : p.pathname,
    b = m.pathname,
    x = h?.navigation.location ? h.navigation.location.pathname : null;
  t || ((b = b.toLowerCase()), (x = x ? x.toLowerCase() : null), (y = y.toLowerCase())),
    x && _ && (x = l(x, _) || x);
  let S = y !== `/` && y.endsWith(`/`) ? y.length - 1 : y.length,
    w = b === y || (!r && b.startsWith(y) && b.charAt(S) === `/`),
    E = x != null && (x === y || (!r && x.startsWith(y) && x.charAt(S) === `/`)),
    D = { isActive: w, isPending: E, isTransitioning: v },
    O = w ? e : void 0,
    k;
  k =
    typeof n == `function`
      ? n(D)
      : [n, w ? `active` : null, E ? `pending` : null, v ? `transitioning` : null]
          .filter(Boolean)
          .join(` `);
  let A = typeof i == `function` ? i(D) : i;
  return G.createElement(
    X,
    { ...d, "aria-current": O, className: k, ref: f, style: A, to: a, viewTransition: c },
    typeof u == `function` ? u(D) : u,
  );
});
ie.displayName = `NavLink`;
var ae = G.forwardRef(
  (
    {
      discover: e = `render`,
      fetcherKey: t,
      navigate: n,
      reloadDocument: r,
      replace: i,
      state: a,
      method: s = `get`,
      action: c,
      onSubmit: l,
      relative: u,
      preventScrollReset: d,
      viewTransition: f,
      defaultShouldRevalidate: p,
      ...h
    },
    g,
  ) => {
    let { useTransitions: _ } = G.useContext(o),
      v = ue(),
      y = de(c, { relative: u }),
      b = s.toLowerCase() === `get` ? `get` : `post`,
      x = typeof c == `string` && m.test(c);
    return G.createElement(`form`, {
      ref: g,
      method: b,
      action: y,
      onSubmit: r
        ? l
        : (e) => {
            if ((l && l(e), e.defaultPrevented)) return;
            e.preventDefault();
            let r = e.nativeEvent.submitter,
              o = r?.getAttribute(`formmethod`) || s,
              c = () =>
                v(r || e.currentTarget, {
                  fetcherKey: t,
                  method: o,
                  navigate: n,
                  replace: i,
                  state: a,
                  relative: u,
                  preventScrollReset: d,
                  viewTransition: f,
                  defaultShouldRevalidate: p,
                });
            _ && n !== !1 ? G.startTransition(() => c()) : c();
          },
      ...h,
      "data-discover": !x && e === `render` ? `true` : void 0,
    });
  },
);
ae.displayName = `Form`;
function oe(
  e,
  {
    target: t,
    replace: n,
    mask: r,
    state: i,
    preventScrollReset: a,
    relative: o,
    viewTransition: s,
    defaultShouldRevalidate: c,
    useTransitions: l,
  } = {},
) {
  let u = S(),
    d = T(),
    f = C(e, { relative: o });
  return G.useCallback(
    (p) => {
      if (B(p, t)) {
        p.preventDefault();
        let t = n === void 0 ? h(d) === h(f) : n,
          m = () =>
            u(e, {
              replace: t,
              mask: r,
              state: i,
              preventScrollReset: a,
              relative: o,
              viewTransition: s,
              defaultShouldRevalidate: c,
            });
        l ? G.startTransition(() => m()) : m();
      }
    },
    [d, u, f, n, r, i, t, e, a, o, s, c, l],
  );
}
function se(e) {
  p(
    typeof URLSearchParams < `u`,
    "You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.",
  );
  let t = G.useRef(V(e)),
    n = G.useRef(!1),
    r = T(),
    i = G.useMemo(() => te(r.search, n.current ? null : t.current), [r.search]),
    a = S();
  return [
    i,
    G.useCallback(
      (e, t) => {
        let r = V(typeof e == `function` ? e(new URLSearchParams(i)) : e);
        (n.current = !0), a(`?` + r, t);
      },
      [a, i],
    ),
  ];
}
var ce = 0,
  le = () => `__${String(++ce)}__`;
function ue() {
  let { router: e } = w(`useSubmit`),
    { basename: t } = G.useContext(o),
    n = E(`useSubmit`),
    r = e.fetch,
    i = e.navigate;
  return G.useCallback(
    async (e, a = {}) => {
      let { action: o, method: s, encType: c, formData: l, body: u } = W(e, t);
      a.navigate === !1
        ? await r(a.fetcherKey || le(), n, a.action || o, {
            defaultShouldRevalidate: a.defaultShouldRevalidate,
            preventScrollReset: a.preventScrollReset,
            relative: a.relative,
            formData: l,
            body: u,
            formMethod: a.method || s,
            formEncType: a.encType || c,
            flushSync: a.flushSync,
          })
        : await i(a.action || o, {
            defaultShouldRevalidate: a.defaultShouldRevalidate,
            preventScrollReset: a.preventScrollReset,
            relative: a.relative,
            formData: l,
            body: u,
            formMethod: a.method || s,
            formEncType: a.encType || c,
            replace: a.replace,
            state: a.state,
            fromRouteId: n,
            flushSync: a.flushSync,
            viewTransition: a.viewTransition,
          });
    },
    [r, i, t, n],
  );
}
function de(e, { relative: t } = {}) {
  let { basename: n } = G.useContext(o),
    r = G.useContext(i);
  g(r, `useFormAction must be used inside a RouteContext`);
  let [a] = r.matches.slice(-1),
    s = { ...C(e || `.`, { relative: t }) },
    c = T();
  if (e == null) {
    s.search = c.search;
    let e = new URLSearchParams(s.search),
      t = e.getAll(`index`);
    if (t.some((e) => e === ``)) {
      e.delete(`index`), t.filter((e) => e).forEach((t) => e.append(`index`, t));
      let n = e.toString();
      s.search = n ? `?${n}` : ``;
    }
  }
  return (
    (!e || e === `.`) &&
      a.route.index &&
      (s.search = s.search ? s.search.replace(/^\?/, `?index&`) : `?index`),
    n !== `/` && (s.pathname = s.pathname === `/` ? n : f([n, s.pathname])),
    h(s)
  );
}
function fe(e, { relative: t } = {}) {
  let n = G.useContext(a);
  g(
    n != null,
    "`useViewTransitionState` must be used within `react-router/dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?",
  );
  let { basename: r } = w(`useViewTransitionState`),
    i = C(e, { relative: t });
  if (!n.isTransitioning) return !1;
  let o = l(n.currentLocation.pathname, r) || n.currentLocation.pathname,
    s = l(n.nextLocation.pathname, r) || n.nextLocation.pathname;
  return d(i.pathname, s) != null || d(i.pathname, o) != null;
}
var Z = `/assets/epic-logo.svg`,
  Q = {
    curtain: `b-76YWjw`,
    fading: `FaRp9aRV`,
    brandedSurface: `IzIER--W`,
    status: `qj58Cm5r`,
    logo: `dpcMld6H`,
    breathing: `StUPMKQC`,
    contentCurtainBreathe: `dTB-zVjM`,
  },
  $ = n();
if (typeof Image < `u`) {
  let e = new Image();
  (e.src = Z), typeof e.decode == `function` && e.decode().catch(() => {});
}
var pe = `content-curtain`,
  me = 200;
function he(e) {
  let t = e.getBoundingClientRect();
  return { x: t.left, y: t.top, width: t.width, height: t.height };
}
function ge({ visible: e, overlayId: t = pe, className: n, fadeMs: i = me, children: a }) {
  let { t: o } = r(`auth`),
    s = (0, G.useRef)(null),
    l = c((e) => e.setOverlayRects),
    u = c((e) => e.clearOverlayRects),
    [d, f] = (0, G.useState)(e ? `shown` : `hidden`);
  return (
    (0, G.useEffect)(() => {
      f((t) => (e ? `shown` : t === `hidden` ? `hidden` : `fading`));
    }, [e]),
    (0, G.useEffect)(() => {
      if (d !== `fading`) return;
      let e = window.setTimeout(() => f(`hidden`), i);
      return () => window.clearTimeout(e);
    }, [d, i]),
    (0, G.useEffect)(() => {
      if (d !== `fading` || !N()) return;
      let e = 0,
        t = () => {
          P(`raise_shell`).catch(() => {}), (e = requestAnimationFrame(t));
        };
      return (e = requestAnimationFrame(t)), () => cancelAnimationFrame(e);
    }, [d]),
    (0, G.useLayoutEffect)(() => {
      if (d === `hidden`) {
        u(t);
        return;
      }
      if (d === `fading`) return;
      let e = () => {
        s.current && l(t, [he(s.current)]);
      };
      e(), window.addEventListener(`resize`, e);
      let n = new ResizeObserver(e);
      return (
        s.current && n.observe(s.current),
        () => {
          window.removeEventListener(`resize`, e), n.disconnect();
        }
      );
    }, [d, t, l, u]),
    (0, G.useEffect)(() => () => u(t), [t, u]),
    d === `hidden`
      ? null
      : (0, $.jsx)(`div`, {
          ref: s,
          className: `${Q.curtain} ${a ? `` : Q.brandedSurface} ${n ?? ``} ${d === `fading` ? Q.fading : ``}`,
          style: { "--content-curtain-fade-ms": `${i}ms` },
          "aria-hidden": d === `fading`,
          children:
            a ??
            (0, $.jsx)(`span`, {
              className: Q.status,
              role: `status`,
              "aria-label": o(`login.loading`),
              children: (0, $.jsx)(`span`, {
                className: `${Q.logo} ${Q.breathing}`,
                style: { "--content-curtain-logo": `url("/assets/epic-logo.svg")` },
                "aria-hidden": `true`,
              }),
            }),
        })
  );
}
export { se as a, q as i, Z as n, X as r, ge as t };
//# sourceMappingURL=ContentCurtain.js.map
