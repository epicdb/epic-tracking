import { r as e } from "./rolldown-runtime.js";
import { S as t } from "./global.js";
import { c as n, d as r, f as i, h as a, l as o, m as s, p as c } from "./EdsViewModeSelect.js";
var l = /^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,
  u = /^[\\/]{2}/;
function d(e, t) {
  return t + e.replace(/\\/g, `/`);
}
var f = `popstate`;
function p(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `pathname` in e &&
    `search` in e &&
    `hash` in e &&
    `state` in e &&
    `key` in e
  );
}
function m(e = {}) {
  function t(e, t) {
    let n = t.state?.masked,
      { pathname: r, search: i, hash: a } = n || e.location;
    return y(
      ``,
      { pathname: r, search: i, hash: a },
      (t.state && t.state.usr) || null,
      (t.state && t.state.key) || `default`,
      n
        ? { pathname: e.location.pathname, search: e.location.search, hash: e.location.hash }
        : void 0,
    );
  }
  function n(e, t) {
    return typeof t == `string` ? t : b(t);
  }
  return S(t, n, null, e);
}
function h(e, t) {
  if (e === !1 || e == null) throw Error(t);
}
function g(e, t) {
  if (!e) {
    typeof console < `u` && console.warn(t);
    try {
      throw Error(t);
    } catch {}
  }
}
function _() {
  return Math.random().toString(36).substring(2, 10);
}
function v(e, t) {
  return {
    usr: e.state,
    key: e.key,
    idx: t,
    masked: e.mask ? { pathname: e.pathname, search: e.search, hash: e.hash } : void 0,
  };
}
function y(e, t, n = null, r, i) {
  return {
    pathname: typeof e == `string` ? e : e.pathname,
    search: ``,
    hash: ``,
    ...(typeof t == `string` ? x(t) : t),
    state: n,
    key: (t && t.key) || r || _(),
    mask: i,
  };
}
function b({ pathname: e = `/`, search: t = ``, hash: n = `` }) {
  return (
    t && t !== `?` && (e += t.charAt(0) === `?` ? t : `?` + t),
    n && n !== `#` && (e += n.charAt(0) === `#` ? n : `#` + n),
    e
  );
}
function x(e) {
  let t = {};
  if (e) {
    let n = e.indexOf(`#`);
    n >= 0 && ((t.hash = e.substring(n)), (e = e.substring(0, n)));
    let r = e.indexOf(`?`);
    r >= 0 && ((t.search = e.substring(r)), (e = e.substring(0, r))), e && (t.pathname = e);
  }
  return t;
}
function S(e, t, n, r = {}) {
  let { window: i = document.defaultView, v5Compat: a = !1 } = r,
    o = i.history,
    s = `POP`,
    c = null,
    l = u();
  l ?? ((l = 0), o.replaceState({ ...o.state, idx: l }, ``));
  function u() {
    return (o.state || { idx: null }).idx;
  }
  function d() {
    s = `POP`;
    let e = u(),
      t = e == null ? null : e - l;
    (l = e), c && c({ action: s, location: _.location, delta: t });
  }
  function m(e, t) {
    s = `PUSH`;
    let r = p(e) ? e : y(_.location, e, t);
    n && n(r, e), (l = u() + 1);
    let d = v(r, l),
      f = _.createHref(r.mask || r);
    try {
      o.pushState(d, ``, f);
    } catch (e) {
      if (e instanceof DOMException && e.name === `DataCloneError`) throw e;
      i.location.assign(f);
    }
    a && c && c({ action: s, location: _.location, delta: 1 });
  }
  function h(e, t) {
    s = `REPLACE`;
    let r = p(e) ? e : y(_.location, e, t);
    n && n(r, e), (l = u());
    let i = v(r, l),
      d = _.createHref(r.mask || r);
    o.replaceState(i, ``, d), a && c && c({ action: s, location: _.location, delta: 0 });
  }
  function g(e) {
    return C(i, e);
  }
  let _ = {
    get action() {
      return s;
    },
    get location() {
      return e(i, o);
    },
    listen(e) {
      if (c) throw Error(`A history only accepts one active listener`);
      return (
        i.addEventListener(f, d),
        (c = e),
        () => {
          i.removeEventListener(f, d), (c = null);
        }
      );
    },
    createHref(e) {
      return t(i, e);
    },
    createURL: g,
    encodeLocation(e) {
      let t = g(e);
      return { pathname: t.pathname, search: t.search, hash: t.hash };
    },
    push: m,
    replace: h,
    go(e) {
      return o.go(e);
    },
  };
  return _;
}
function C(e, t, n = !1) {
  let r = `http://localhost`;
  e && (r = e.location.origin === `null` ? e.location.href : e.location.origin),
    h(r, `No window.location.(origin|href) available to create URL`);
  let i = typeof t == `string` ? t : b(t);
  return (i = i.replace(/ $/, `%20`)), !n && u.test(i) && (i = r + i), new URL(i, r);
}
var w = e(t(), 1),
  T = class {
    #e = new Map();
    constructor(e) {
      if (e) for (let [t, n] of e) this.set(t, n);
    }
    get(e) {
      if (this.#e.has(e)) return this.#e.get(e);
      if (e.defaultValue !== void 0) return e.defaultValue;
      throw Error(`No value found for context`);
    }
    set(e, t) {
      this.#e.set(e, t);
    }
  },
  E = new Set([`lazy`, `caseSensitive`, `path`, `id`, `index`, `children`]);
function D(e) {
  return E.has(e);
}
var O = new Set([`lazy`, `caseSensitive`, `path`, `id`, `index`, `middleware`, `children`]);
function k(e) {
  return O.has(e);
}
function A(e) {
  return e.index === !0;
}
function j(e) {
  let t = {};
  return (
    e.Component && Object.assign(t, { element: w.createElement(e.Component), Component: void 0 }),
    e.HydrateFallback &&
      Object.assign(t, {
        hydrateFallbackElement: w.createElement(e.HydrateFallback),
        HydrateFallback: void 0,
      }),
    e.ErrorBoundary &&
      Object.assign(t, { errorElement: w.createElement(e.ErrorBoundary), ErrorBoundary: void 0 }),
    t
  );
}
function M(e, t = j, n = [], r = {}, i = !1) {
  return e.map((e, a) => {
    let o = [...n, String(a)],
      s = typeof e.id == `string` ? e.id : o.join(`-`);
    if (
      (h(e.index !== !0 || !e.children, `Cannot specify children on an index route`),
      h(
        i || !r[s],
        `Found a route id collision on id "${s}".  Route id's must be globally unique within Data Router usages`,
      ),
      A(e))
    ) {
      let n = { ...e, id: s };
      return (r[s] = N(n, t(n))), n;
    }
    {
      let n = { ...e, id: s, children: void 0 };
      return (r[s] = N(n, t(n))), e.children && (n.children = M(e.children, t, o, r, i)), n;
    }
  });
}
function N(e, t) {
  return Object.assign(e, {
    ...t,
    ...(typeof t.lazy == `object` && t.lazy != null ? { lazy: { ...e.lazy, ...t.lazy } } : {}),
  });
}
function P(e, t, n = `/`) {
  return F(e, t, n, !1);
}
function F(e, t, n, r, i) {
  let a = he((typeof t == `string` ? x(t) : t).pathname || `/`, n);
  if (a == null) return null;
  let o = i ?? I(e),
    s = null,
    c = me(a);
  for (let e = 0; s == null && e < o.length; ++e) s = V(o[e], c, r);
  return s;
}
function ee(e, t) {
  let { route: n, pathname: r, params: i } = e;
  return { id: n.id, pathname: r, params: i, loaderData: t[n.id], handle: n.handle };
}
function I(e) {
  let t = L(e);
  return ne(t), t;
}
function L(e, t = [], n = [], r = ``, i = !1) {
  let a = (e, a, o = i, s) => {
    let c = {
      relativePath: s === void 0 ? e.path || `` : s,
      caseSensitive: e.caseSensitive === !0,
      childrenIndex: a,
      route: e,
    };
    if (c.relativePath.startsWith(`/`)) {
      if (!c.relativePath.startsWith(r) && o) return;
      h(
        c.relativePath.startsWith(r),
        `Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`,
      ),
        (c.relativePath = c.relativePath.slice(r.length));
    }
    let l = W([r, c.relativePath]),
      u = n.concat(c);
    e.children &&
      e.children.length > 0 &&
      (h(
        e.index !== !0,
        `Index routes must not have child routes. Please remove all child routes from route path "${l}".`,
      ),
      L(e.children, t, u, l, o)),
      (e.path != null || e.index) &&
        t.push({
          path: l,
          score: z(l, e.index),
          routesMeta: u.map((e, t) => {
            let [n, r] = pe(e.relativePath, e.caseSensitive, t === u.length - 1);
            return { ...e, matcher: n, compiledParams: r };
          }),
        });
  };
  return (
    e.forEach((e, t) => {
      if (e.path === `` || !e.path?.includes(`?`)) a(e, t);
      else for (let n of te(e.path)) a(e, t, !0, n);
    }),
    t
  );
}
function te(e) {
  let t = e.split(`/`);
  if (t.length === 0) return [];
  let [n, ...r] = t,
    i = n.endsWith(`?`),
    a = n.replace(/\?$/, ``);
  if (r.length === 0) return i ? [a, ``] : [a];
  let o = te(r.join(`/`)),
    s = [];
  return (
    s.push(...o.map((e) => (e === `` ? a : [a, e].join(`/`)))),
    i && s.push(...o),
    s.map((t) => (e.startsWith(`/`) && t === `` ? `/` : t))
  );
}
function ne(e) {
  e.sort((e, t) =>
    e.score === t.score
      ? B(
          e.routesMeta.map((e) => e.childrenIndex),
          t.routesMeta.map((e) => e.childrenIndex),
        )
      : t.score - e.score,
  );
}
var re = /^:[\w-]+$/,
  ie = /^:[\w-]+/,
  ae = 3.5,
  R = 3,
  oe = 2,
  se = 1,
  ce = 10,
  le = -2,
  ue = (e) => e === `*`;
function z(e, t) {
  let n = e.split(`/`),
    r = n.length;
  return (
    n.some(ue) && (r += le),
    t && (r += oe),
    n
      .filter((e) => !ue(e))
      .reduce((e, t) => e + (re.test(t) ? R : ie.test(t) ? ae : t === `` ? se : ce), r)
  );
}
function B(e, t) {
  return e.length === t.length && e.slice(0, -1).every((e, n) => e === t[n])
    ? e[e.length - 1] - t[t.length - 1]
    : 0;
}
function V(e, t, n = !1) {
  let { routesMeta: r } = e,
    i = {},
    a = `/`,
    o = [];
  for (let e = 0; e < r.length; ++e) {
    let s = r[e],
      c = e === r.length - 1,
      l = a === `/` ? t : t.slice(a.length) || `/`,
      u = { path: s.relativePath, caseSensitive: s.caseSensitive, end: c },
      d = s.matcher && s.compiledParams ? fe(u, l, s.matcher, s.compiledParams) : de(u, l),
      f = s.route;
    if (
      (!d &&
        c &&
        n &&
        !r[r.length - 1].route.index &&
        (d = de({ path: s.relativePath, caseSensitive: s.caseSensitive, end: !1 }, l)),
      !d)
    )
      return null;
    Object.assign(i, d.params),
      o.push({
        params: i,
        pathname: W([a, d.pathname]),
        pathnameBase: we(W([a, d.pathnameBase])),
        route: f,
      }),
      d.pathnameBase !== `/` && (a = W([a, d.pathnameBase]));
  }
  return o;
}
function de(e, t) {
  typeof e == `string` && (e = { path: e, caseSensitive: !1, end: !0 });
  let [n, r] = pe(e.path, e.caseSensitive, e.end);
  return fe(e, t, n, r);
}
function fe(e, t, n, r) {
  let i = t.match(n);
  if (!i) return null;
  let a = i[0],
    o = a.replace(/(.)\/+$/, `$1`),
    s = i.slice(1);
  return {
    params: r.reduce((e, { paramName: t, isOptional: n }, r) => {
      if (t === `*`) {
        let e = s[r] || ``;
        o = a.slice(0, a.length - e.length).replace(/(.)\/+$/, `$1`);
      }
      let i = s[r];
      return (e[t] = n && !i ? void 0 : (i || ``).replace(/%2F/g, `/`)), e;
    }, {}),
    pathname: a,
    pathnameBase: o,
    pattern: e,
  };
}
function pe(e, t = !1, n = !0) {
  g(
    e === `*` || !e.endsWith(`*`) || e.endsWith(`/*`),
    `Route path "${e}" will be treated as if it were "${e.replace(/\*$/, `/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/, `/*`)}".`,
  );
  let r = [],
    i =
      `^` +
      e
        .replace(/\/*\*?$/, ``)
        .replace(/^\/*/, `/`)
        .replace(/[\\.*+^${}|()[\]]/g, `\\$&`)
        .replace(/\/:([\w-]+)(\?)?/g, (e, t, n, i, a) => {
          if ((r.push({ paramName: t, isOptional: n != null }), n)) {
            let t = a.charAt(i + e.length);
            return t && t !== `/` ? `/([^\\/]*)` : `(?:/([^\\/]*))?`;
          }
          return `/([^\\/]+)`;
        })
        .replace(/\/([\w-]+)\?(?=\/|$|\()/g, `(?:/$1)?`);
  return (
    e.endsWith(`*`)
      ? (r.push({ paramName: `*` }), (i += e === `*` || e === `/*` ? `(.*)$` : `(?:\\/(.+)|\\/*)$`))
      : n
        ? (i += `\\/*$`)
        : e !== `` && e !== `/` && (i += `(?:(?=\\/|$))`),
    [new RegExp(i, t ? void 0 : `i`), r]
  );
}
function me(e) {
  try {
    return e
      .split(`/`)
      .map((e) => decodeURIComponent(e).replace(/\//g, `%2F`))
      .join(`/`);
  } catch (t) {
    return (
      g(
        !1,
        `The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`,
      ),
      e
    );
  }
}
function he(e, t) {
  if (t === `/`) return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
  let n = t.endsWith(`/`) ? t.length - 1 : t.length,
    r = e.charAt(n);
  return r && r !== `/` ? null : e.slice(n) || `/`;
}
function ge({ basename: e, pathname: t }) {
  return t === `/` ? e : W([e, t]);
}
var _e = (e) => l.test(e);
function H(e, t = `/`) {
  let { pathname: n, search: r = ``, hash: i = `` } = typeof e == `string` ? x(e) : e,
    a;
  return (
    n ? ((n = Se(n)), (a = n.startsWith(`/`) ? ve(n.substring(1), `/`) : ve(n, t))) : (a = t),
    { pathname: a, search: Te(r), hash: Ee(i) }
  );
}
function ve(e, t) {
  let n = Ce(t).split(`/`);
  return (
    e.split(`/`).forEach((e) => {
      e === `..` ? n.length > 1 && n.pop() : e !== `.` && n.push(e);
    }),
    n.length > 1 ? n.join(`/`) : `/`
  );
}
function ye(e, t, n, r) {
  return `Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function be(e) {
  return e.filter((e, t) => t === 0 || (e.route.path && e.route.path.length > 0));
}
function U(e) {
  let t = be(e);
  return t.map((e, n) => (n === t.length - 1 ? e.pathname : e.pathnameBase));
}
function xe(e, t, n, r = !1) {
  let i;
  typeof e == `string`
    ? (i = x(e))
    : ((i = { ...e }),
      h(!i.pathname || !i.pathname.includes(`?`), ye(`?`, `pathname`, `search`, i)),
      h(!i.pathname || !i.pathname.includes(`#`), ye(`#`, `pathname`, `hash`, i)),
      h(!i.search || !i.search.includes(`#`), ye(`#`, `search`, `hash`, i)));
  let a = e === `` || i.pathname === ``,
    o = a ? `/` : i.pathname,
    s;
  if (o == null) s = n;
  else {
    let e = t.length - 1;
    if (!r && o.startsWith(`..`)) {
      let t = o.split(`/`);
      for (; t[0] === `..`; ) t.shift(), --e;
      i.pathname = t.join(`/`);
    }
    s = e >= 0 ? t[e] : `/`;
  }
  let c = H(i, s),
    l = o && o !== `/` && o.endsWith(`/`),
    u = (a || o === `.`) && n.endsWith(`/`);
  return !c.pathname.endsWith(`/`) && (l || u) && (c.pathname += `/`), c;
}
var Se = (e) => e.replace(/[\\/]{2,}/g, `/`),
  W = (e) => Se(e.join(`/`)),
  Ce = (e) => e.replace(/\/+$/, ``),
  we = (e) => Ce(e).replace(/^\/*/, `/`),
  Te = (e) => (!e || e === `?` ? `` : e.startsWith(`?`) ? e : `?` + e),
  Ee = (e) => (!e || e === `#` ? `` : e.startsWith(`#`) ? e : `#` + e),
  De = [`EvalError`, `RangeError`, `ReferenceError`, `SyntaxError`, `TypeError`, `URIError`],
  Oe = class {
    status;
    statusText;
    data;
    error;
    internal;
    constructor(e, t, n, r = !1) {
      (this.status = e),
        (this.statusText = t || ``),
        (this.internal = r),
        n instanceof Error ? ((this.data = n.toString()), (this.error = n)) : (this.data = n);
    }
  };
function ke(e) {
  return (
    e != null &&
    typeof e.status == `number` &&
    typeof e.statusText == `string` &&
    typeof e.internal == `boolean` &&
    `data` in e
  );
}
function Ae(e) {
  return W(e.map((e) => e.route.path).filter(Boolean)) || `/`;
}
function je(e, t) {
  let n = new URL(typeof e == `string` || e instanceof URL ? e : e.url),
    r = typeof t == `string` ? x(t) : t;
  if (((n.pathname = r.pathname || `/`), r.search)) {
    let e = new URLSearchParams(r.search),
      t = e.getAll(`index`);
    e.delete(`index`);
    for (let n of t.filter(Boolean)) e.append(`index`, n);
    let i = e.toString();
    n.search = i ? `?${i}` : ``;
  } else n.search = ``;
  return (n.hash = r.hash || ``), n;
}
var G =
  typeof window < `u` && window.document !== void 0 && window.document.createElement !== void 0;
function K(e, t) {
  let n = e;
  if (typeof n != `string` || !l.test(n)) return { absoluteURL: void 0, isExternal: !1, to: n };
  let r = n,
    i = !1;
  if (G)
    try {
      let e = new URL(window.location.href),
        r = u.test(n) ? new URL(d(n, e.protocol)) : new URL(n),
        a = he(r.pathname, t);
      r.origin === e.origin && a != null ? (n = a + r.search + r.hash) : (i = !0);
    } catch {
      g(
        !1,
        `<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`,
      );
    }
  return { absoluteURL: r, isExternal: i, to: n };
}
var Me = Symbol(`Uninstrumented`),
  Ne = new WeakMap();
function Pe(e, t) {
  let n = {
    lazy: [],
    "lazy.loader": [],
    "lazy.action": [],
    "lazy.middleware": [],
    middleware: [],
    loader: [],
    action: [],
  };
  e.forEach((e) =>
    e({
      id: t.id,
      index: t.index,
      path: t.path,
      instrument(e) {
        e.lazy != null && n.lazy.push(e.lazy),
          e[`lazy.loader`] != null && n[`lazy.loader`].push(e[`lazy.loader`]),
          e[`lazy.action`] != null && n[`lazy.action`].push(e[`lazy.action`]),
          e[`lazy.middleware`] != null && n[`lazy.middleware`].push(e[`lazy.middleware`]),
          e.middleware != null && n.middleware.push(e.middleware),
          e.loader != null && n.loader.push(e.loader),
          e.action != null && n.action.push(e.action);
      },
    }),
  );
  let r = {};
  if (typeof t.lazy == `function` && n.lazy.length > 0) {
    let e = t.lazy;
    r.lazy = async (...t) => J(await Y(n.lazy, void 0, () => e(...t), X));
  }
  if (typeof t.lazy == `object`) {
    let e = t.lazy;
    if (typeof e.middleware == `function` && n[`lazy.middleware`].length > 0) {
      let t = e.middleware;
      r.lazy = Object.assign(r.lazy || {}, {
        middleware: async (...e) => J(await Y(n[`lazy.middleware`], void 0, () => t(...e), X)),
      });
    }
    if (typeof e.loader == `function` && n[`lazy.loader`].length > 0) {
      let t = e.loader;
      r.lazy = Object.assign(r.lazy || {}, {
        loader: async (...e) => J(await Y(n[`lazy.loader`], void 0, () => t(...e), X)),
      });
    }
    if (typeof e.action == `function` && n[`lazy.action`].length > 0) {
      let t = e.action;
      r.lazy = Object.assign(r.lazy || {}, {
        action: async (...e) => J(await Y(n[`lazy.action`], void 0, () => t(...e), X)),
      });
    }
  }
  if (typeof t.loader == `function` && n.loader.length > 0) {
    let e = Ie(t.loader),
      i = async (...t) => J(await Y(n.loader, ze(t[0]), () => e(...t), X));
    e.hydrate === !0 && (i.hydrate = !0), Le(i, e), (r.loader = i);
  }
  if (typeof t.action == `function` && n.action.length > 0) {
    let e = Ie(t.action),
      i = async (...t) => J(await Y(n.action, ze(t[0]), () => e(...t), X));
    Le(i, e), (r.action = i);
  }
  return (
    t.middleware &&
      t.middleware.length > 0 &&
      n.middleware.length > 0 &&
      (r.middleware = t.middleware.map((e) => {
        let t = Ie(e),
          r = async (...e) => J(await Y(n.middleware, ze(e[0]), () => t(...e), X));
        return Le(r, t), r;
      })),
    r
  );
}
function Fe(e, t) {
  let n = { navigate: [], fetch: [] };
  if (
    (t.forEach((e) =>
      e({
        instrument(e) {
          e.navigate != null && n.navigate.push(e.navigate),
            e.fetch != null && n.fetch.push(e.fetch);
        },
      }),
    ),
    n.navigate.length > 0)
  ) {
    let t = Ie(e.navigate),
      r = async (...r) => {
        let [i, a] = r,
          o,
          s = {
            to: typeof i == `number` || typeof i == `string` ? i : i ? b(i) : `.`,
            ...Be(e, a ?? {}),
          };
        return J(
          await Y(
            n.navigate,
            s,
            async () => {
              if (typeof i == `number`) return await t(...r);
              let n = q(e, (e) => {
                o = e;
              });
              try {
                return await t(...r);
              } finally {
                n();
              }
            },
            (e) => ({ ...X(e), meta: o }),
          ),
        );
      };
    Le(r, t), (e.navigate = r);
  }
  if (n.fetch.length > 0) {
    let t = Ie(e.fetch),
      r = async (...r) => {
        let [i, a, o, s] = r,
          c;
        return J(
          await Y(
            n.fetch,
            { href: o ?? `.`, fetcherKey: i, ...Be(e, s ?? {}) },
            async () => {
              let n = q(e, (e) => {
                c = e;
              });
              try {
                return await t(...r);
              } finally {
                n();
              }
            },
            (e) => ({ ...X(e), meta: c }),
          ),
        );
      };
    Le(r, t), (e.fetch = r);
  }
  return e;
}
function Ie(e) {
  return e[Me] ?? e;
}
function Le(e, t) {
  e[Me] = t;
}
function q(e, t) {
  return (
    Ne.set(e, t),
    () => {
      Ne.get(e) === t && Ne.delete(e);
    }
  );
}
function Re(e) {
  let t = Ne.get(e);
  return Ne.delete(e), t;
}
function J(e) {
  if (e.type === `error`) throw e.value;
  return e.value;
}
async function Y(e, t, n, r, i = { result: null, innerResult: null }, a = e.length - 1) {
  let o = e[a];
  if (o) {
    let s,
      c = async () => (
        s
          ? console.error(`You cannot call instrumented handlers more than once`)
          : (s = Y(e, t, n, r, i, a - 1)),
        await s,
        h(i.innerResult, `Expected an inner result`),
        i.innerResult
      );
    try {
      await o(c, t);
    } catch (e) {
      console.error(`An instrumentation function threw an error:`, e);
    }
    s || (await c()), await s;
  } else {
    try {
      i.result = { type: `success`, value: await n() };
    } catch (e) {
      i.result = { type: `error`, value: e };
    }
    i.innerResult = r(i.result, t);
  }
  return (
    i.result ||
      ((i.result = { type: `error`, value: Error(`No result assigned in instrumentation chain.`) }),
      (i.innerResult = r(i.result, t))),
    i.result
  );
}
function X(e) {
  return e.type === `error` && e.value instanceof Error
    ? { status: `error`, error: e.value }
    : { status: `success`, error: void 0 };
}
function ze(e) {
  let { request: t, context: n, params: r } = e;
  return { ...e, request: Ve(t), params: { ...r }, context: He(n) };
}
function Be(e, t) {
  return {
    currentUrl: b(e.state.location),
    ...(`formMethod` in t ? { formMethod: t.formMethod } : {}),
    ...(`formEncType` in t ? { formEncType: t.formEncType } : {}),
    ...(`formData` in t ? { formData: t.formData } : {}),
    ...(`body` in t ? { body: t.body } : {}),
  };
}
function Ve(e) {
  return { method: e.method, url: e.url, headers: { get: (...t) => e.headers.get(...t) } };
}
function He(e) {
  return { get: (t) => e.get(t) };
}
var Ue = [`POST`, `PUT`, `PATCH`, `DELETE`],
  We = new Set(Ue),
  Ge = [`GET`, ...Ue],
  Ke = new Set(Ge),
  qe = new Set([301, 302, 303, 307, 308]),
  Je = new Set([307, 308]),
  Ye = {
    state: `idle`,
    location: void 0,
    matches: void 0,
    historyAction: void 0,
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0,
  },
  Xe = {
    state: `idle`,
    data: void 0,
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0,
  },
  Ze = { state: `unblocked`, proceed: void 0, reset: void 0, location: void 0 },
  Qe = `remix-router-transitions`,
  $e = Symbol(`ResetLoaderData`),
  et = class {
    #e;
    #t;
    #n;
    #r;
    constructor(e) {
      (this.#e = e), (this.#t = I(e));
    }
    get stableRoutes() {
      return this.#e;
    }
    get activeRoutes() {
      return this.#n ?? this.#e;
    }
    get branches() {
      return this.#r ?? this.#t;
    }
    get hasHMRRoutes() {
      return this.#n != null;
    }
    setRoutes(e) {
      (this.#e = e), (this.#t = I(e));
    }
    setHmrRoutes(e) {
      (this.#n = e), (this.#r = I(e));
    }
    commitHmrRoutes() {
      this.#n && ((this.#e = this.#n), (this.#t = this.#r), (this.#n = void 0), (this.#r = void 0));
    }
  };
function tt(e) {
  let t = e.window ? e.window : typeof window < `u` ? window : void 0,
    n = t !== void 0 && t.document !== void 0 && t.document.createElement !== void 0;
  h(e.routes.length > 0, `You must provide a non-empty routes array to createRouter`);
  let r = e.hydrationRouteProperties || [],
    i = e.mapRouteProperties,
    a = i || (() => ({}));
  if (e.instrumentations) {
    let t = e.instrumentations;
    a = (e) => ({ ...i?.(e), ...Pe(t.map((e) => e.route).filter(Boolean), e) });
  }
  let o = {},
    s = new et(M(e.routes, a, void 0, o)),
    c = e.basename || `/`;
  c.startsWith(`/`) || (c = `/${c}`);
  let l = e.dataStrategy || vt,
    u = { ...e.future },
    d = null,
    f = new Set(),
    p = null,
    m = null,
    _ = null,
    v = null,
    b = e.hydrationData != null,
    S = F(s.activeRoutes, e.history.location, c, !1, s.branches),
    w = !1,
    E = null,
    D,
    O;
  if (S == null && !e.patchRoutesOnNavigation) {
    let t = Z(404, { pathname: e.history.location.pathname }),
      { matches: n, route: r } = Vt(s.activeRoutes);
    (D = !0), (O = !D), (S = n), (E = { [r.id]: t });
  } else if (
    (S &&
      !e.hydrationData &&
      Qe(S, s.activeRoutes, e.history.location.pathname).active &&
      (S = null),
    !S)
  ) {
    (D = !1), (O = !D), (S = []);
    let t = Qe(null, s.activeRoutes, e.history.location.pathname);
    t.active && t.matches && ((w = !0), (S = t.matches));
  } else if (S.some((e) => e.route.lazy)) (D = !1), (O = !D);
  else if (!S.some((e) => ot(e.route))) (D = !0), (O = !D);
  else {
    let t = e.hydrationData ? e.hydrationData.loaderData : null,
      n = e.hydrationData ? e.hydrationData.errors : null,
      r = S;
    if (n) {
      let e = S.findIndex((e) => n[e.route.id] !== void 0);
      r = r.slice(0, e + 1);
    }
    (O = !1),
      (D = !0),
      r.forEach((e) => {
        let r = st(e.route, t, n);
        (O ||= r.renderFallback), (D &&= !r.shouldLoad);
      });
  }
  let k,
    A = {
      historyAction: e.history.action,
      location: e.history.location,
      matches: S,
      initialized: D,
      renderFallback: O,
      navigation: Ye,
      restoreScrollPosition: e.hydrationData == null && null,
      preventScrollReset: !1,
      revalidation: `idle`,
      loaderData: (e.hydrationData && e.hydrationData.loaderData) || {},
      actionData: (e.hydrationData && e.hydrationData.actionData) || null,
      errors: (e.hydrationData && e.hydrationData.errors) || E,
      fetchers: new Map(),
      blockers: new Map(),
    },
    j = `POP`,
    N = null,
    P = !1,
    I,
    L = !1,
    te = new Map(),
    ne = null,
    re = !1,
    ie = !1,
    ae = new Set(),
    R = new Map(),
    oe = 0,
    se = -1,
    ce = new Map(),
    le = new Set(),
    ue = new Map(),
    z = new Map(),
    B = new Set(),
    V = new Map(),
    de,
    fe = null;
  function pe() {
    if (
      ((d = e.history.listen(({ action: t, location: n, delta: r }) => {
        if (de) {
          de(), (de = void 0);
          return;
        }
        g(
          V.size === 0 || r != null,
          "You are trying to use a blocker on a POP navigation to a location that was not created by @remix-run/router. This will fail silently in production. This can happen if you are navigating outside the router via `window.history.pushState`/`window.location.hash` instead of using router navigation APIs.  This can also happen if you are using createHashRouter and the user manually changes the URL.",
        );
        let i = He({ currentLocation: A.location, nextLocation: n, historyAction: t });
        if (i && r != null) {
          let t = new Promise((e) => {
            de = e;
          });
          e.history.go(r * -1),
            Ve(i, {
              state: `blocked`,
              location: n,
              proceed() {
                Ve(i, { state: `proceeding`, proceed: void 0, reset: void 0, location: n }),
                  t.then(() => e.history.go(r));
              },
              reset() {
                let e = new Map(A.blockers);
                e.set(i, Ze), H({ blockers: e });
              },
            }),
            N?.resolve(),
            (N = null);
        } else return U(t, n);
      })),
      n)
    ) {
      dn(t, te);
      let e = () => fn(t, te);
      t.addEventListener(`pagehide`, e), (ne = () => t.removeEventListener(`pagehide`, e));
    }
    return A.initialized || U(`POP`, A.location, { initialHydration: !0 }), k;
  }
  function me() {
    d && d(),
      ne && ne(),
      f.clear(),
      I && I.abort(),
      A.fetchers.forEach((e, t) => Ie(A.fetchers, t)),
      A.blockers.forEach((e, t) => Be(t));
  }
  function ge(e) {
    if ((f.add(e), p)) {
      let { newErrors: t } = p;
      (p = null),
        e(A, { deletedFetchers: [], newErrors: t, viewTransitionOpts: void 0, flushSync: !1 });
    }
    return () => f.delete(e);
  }
  function H(e, t = {}) {
    (e.matches &&= e.matches.map((e) => {
      let t = o[e.route.id],
        n = e.route;
      return n.element !== t.element ||
        n.errorElement !== t.errorElement ||
        n.hydrateFallbackElement !== t.hydrateFallbackElement
        ? { ...e, route: t }
        : e;
    })),
      (A = { ...A, ...e });
    let n = [],
      r = [];
    A.fetchers.forEach((e, t) => {
      e.state === `idle` && (B.has(t) ? n.push(t) : r.push(t));
    }),
      B.forEach((e) => {
        !A.fetchers.has(e) && !R.has(e) && n.push(e);
      }),
      f.size === 0 && (p = { newErrors: e.errors ?? null }),
      [...f].forEach((r) =>
        r(A, {
          deletedFetchers: n,
          newErrors: e.errors ?? null,
          viewTransitionOpts: t.viewTransitionOpts,
          flushSync: t.flushSync === !0,
        }),
      ),
      n.forEach((e) => Ie(A.fetchers, e)),
      r.forEach((e) => A.fetchers.delete(e));
  }
  function ve(t, n, { flushSync: r } = {}) {
    let i =
        A.actionData != null &&
        A.navigation.formMethod != null &&
        $(A.navigation.formMethod) &&
        A.navigation.state === `loading` &&
        t.state?._isRedirect !== !0,
      a;
    a = n.actionData
      ? Object.keys(n.actionData).length > 0
        ? n.actionData
        : null
      : i
        ? A.actionData
        : null;
    let o = n.loaderData ? Rt(A.loaderData, n.loaderData, n.matches || [], n.errors) : A.loaderData,
      c = A.blockers;
    c.size > 0 && !re && ((c = new Map(c)), c.forEach((e, t) => c.set(t, Ze)));
    let l = !re && qe(t, n.matches || A.matches),
      u =
        P === !0 ||
        (A.navigation.formMethod != null &&
          $(A.navigation.formMethod) &&
          t.state?._isRedirect !== !0);
    s.commitHmrRoutes(),
      re ||
        j === `POP` ||
        (j === `PUSH`
          ? e.history.push(t, t.state)
          : j === `REPLACE` && e.history.replace(t, t.state));
    let d;
    if (j === `POP`) {
      let e = te.get(A.location.pathname);
      e && e.has(t.pathname)
        ? (d = { currentLocation: A.location, nextLocation: t })
        : te.has(t.pathname) && (d = { currentLocation: t, nextLocation: A.location });
    } else if (L) {
      let e = te.get(A.location.pathname);
      e ? e.add(t.pathname) : ((e = new Set([t.pathname])), te.set(A.location.pathname, e)),
        (d = { currentLocation: A.location, nextLocation: t });
    }
    H(
      {
        ...n,
        actionData: a,
        loaderData: o,
        historyAction: j,
        location: t,
        initialized: !0,
        renderFallback: !1,
        navigation: Ye,
        revalidation: `idle`,
        restoreScrollPosition: l,
        preventScrollReset: u,
        blockers: c,
      },
      { viewTransitionOpts: d, flushSync: r === !0 },
    ),
      (j = `POP`),
      (P = !1),
      (L = !1),
      (re = !1),
      (ie = !1),
      N?.resolve(),
      (N = null),
      fe?.resolve(),
      (fe = null);
  }
  async function ye(t, n) {
    if ((N?.resolve(), (N = null), typeof t == `number`)) {
      N ||= pn();
      let n = N.promise;
      return e.history.go(t), n;
    }
    let r = Re(k),
      {
        path: i,
        submission: a,
        error: o,
      } = it(!1, rt(A.location, A.matches, c, t, n?.fromRouteId, n?.relative), n),
      s;
    n?.mask &&
      (s = {
        pathname: ``,
        search: ``,
        hash: ``,
        ...(typeof n.mask == `string` ? x(n.mask) : { ...A.location.mask, ...n.mask }),
      });
    let l = A.location,
      u = y(l, i, n && n.state, void 0, s);
    u = { ...u, ...e.history.encodeLocation(u) };
    let d = n && n.replace != null ? n.replace : void 0,
      f = `PUSH`;
    d === !0
      ? (f = `REPLACE`)
      : d === !1 ||
        (a != null &&
          $(a.formMethod) &&
          a.formAction === A.location.pathname + A.location.search &&
          (f = `REPLACE`));
    let p = n && `preventScrollReset` in n ? n.preventScrollReset === !0 : void 0,
      m = (n && n.flushSync) === !0,
      h = He({ currentLocation: l, nextLocation: u, historyAction: f });
    h
      ? Ve(h, {
          state: `blocked`,
          location: u,
          proceed() {
            Ve(h, { state: `proceeding`, proceed: void 0, reset: void 0, location: u }), ye(t, n);
          },
          reset() {
            let e = new Map(A.blockers);
            e.set(h, Ze), H({ blockers: e });
          },
        })
      : await U(f, u, {
          submission: a,
          pendingError: o,
          preventScrollReset: p,
          replace: n && n.replace,
          enableViewTransition: n && n.viewTransition,
          flushSync: m,
          callSiteDefaultShouldRevalidate: n && n.defaultShouldRevalidate,
          instrumentationNavigateMetaReceiver: r,
        });
  }
  function be() {
    (fe ||= pn()), je(), H({ revalidation: `loading` });
    let e = fe.promise;
    return A.navigation.state === `submitting`
      ? e
      : A.navigation.state === `idle`
        ? (U(A.historyAction, A.location, { startUninterruptedRevalidation: !0 }), e)
        : (U(j || A.historyAction, A.navigation.location, {
            overrideNavigation: A.navigation,
            enableViewTransition: L === !0,
          }),
          e);
  }
  async function U(t, n, r) {
    I && I.abort(),
      (I = null),
      (j = t),
      (re = (r && r.startUninterruptedRevalidation) === !0),
      Ke(A.location, A.matches),
      (P = (r && r.preventScrollReset) === !0),
      (L = (r && r.enableViewTransition) === !0);
    let i = s.activeRoutes,
      a =
        r?.initialHydration && A.matches && A.matches.length > 0 && !w
          ? A.matches
          : F(i, n, c, !1, s.branches),
      o = (r && r.flushSync) === !0;
    if (
      a &&
      A.initialized &&
      !ie &&
      Wt(A.location, n) &&
      !(r && r.submission && $(r.submission.formMethod))
    ) {
      ve(n, { matches: a }, { flushSync: o });
      return;
    }
    let l = Qe(a, i, n.pathname);
    if ((l.active && l.matches && (a = l.matches), r?.instrumentationNavigateMetaReceiver)) {
      let t = rn(e.history, n, a);
      r.instrumentationNavigateMetaReceiver(t);
    }
    if (!a) {
      let { error: e, notFoundMatches: t, route: r } = Ue(n.pathname);
      ve(n, { matches: t, loaderData: {}, errors: { [r.id]: e } }, { flushSync: o });
      return;
    }
    let u =
      r && r.overrideNavigation
        ? { ...r.overrideNavigation, matches: a, historyAction: t }
        : void 0;
    I = new AbortController();
    let d = Nt(e.history, n, I.signal, r && r.submission),
      f = e.getContext ? await e.getContext() : new T(),
      p;
    if (r && r.pendingError) p = [Bt(a).route.id, { type: `error`, error: r.pendingError }];
    else if (r && r.submission && $(r.submission.formMethod)) {
      let i = await xe(d, n, r.submission, a, t, f, l.active, r && r.initialHydration === !0, {
        replace: r.replace,
        flushSync: o,
      });
      if (i.shortCircuited) return;
      if (i.pendingActionResult) {
        let [e, t] = i.pendingActionResult;
        if (Q(t) && ke(t.error) && t.error.status === 404) {
          (I = null), ve(n, { matches: i.matches, loaderData: {}, errors: { [e]: t.error } });
          return;
        }
      }
      (a = i.matches || a),
        (p = i.pendingActionResult),
        (u = on(n, a, t, r.submission)),
        (o = !1),
        (l.active = !1),
        (d = Nt(e.history, d.url, d.signal));
    }
    let {
      shortCircuited: m,
      matches: h,
      loaderData: g,
      errors: _,
      workingFetchers: v,
    } = await Se(
      d,
      n,
      a,
      t,
      f,
      l.active,
      u,
      r && r.submission,
      r && r.fetcherSubmission,
      r && r.replace,
      r && r.initialHydration === !0,
      o,
      p,
      r && r.callSiteDefaultShouldRevalidate,
    );
    m ||
      ((I = null),
      ve(n, {
        matches: h || a,
        ...zt(p),
        loaderData: g,
        errors: _,
        ...(v ? { fetchers: v } : {}),
      }));
  }
  async function xe(t, n, i, l, u, d, f, p, m = {}) {
    if ((je(), H({ navigation: sn(n, l, u, i) }, { flushSync: m.flushSync === !0 }), f)) {
      let e = await $e(l, n.pathname, t.signal);
      if (e.type === `aborted`) return { shortCircuited: !0 };
      if (e.type === `error`) {
        if (e.partialMatches.length === 0) {
          let { matches: t, route: n } = Vt(s.activeRoutes);
          return { matches: t, pendingActionResult: [n.id, { type: `error`, error: e.error }] };
        }
        let t = Bt(e.partialMatches).route.id;
        return {
          matches: e.partialMatches,
          pendingActionResult: [t, { type: `error`, error: e.error }],
        };
      }
      if (e.matches) l = e.matches;
      else {
        let { notFoundMatches: e, error: t, route: r } = Ue(n.pathname);
        return { matches: e, pendingActionResult: [r.id, { type: `error`, error: t }] };
      }
    }
    let h,
      g = nn(l, n);
    if (!g.route.action && !g.route.lazy)
      h = {
        type: `error`,
        error: Z(405, { method: t.method, pathname: n.pathname, routeId: g.route.id }),
      };
    else {
      let e = await Oe(t, n, wt(a, o, t, n, l, g, p ? [] : r, d), d, null);
      if (((h = e[g.route.id]), !h)) {
        for (let t of l)
          if (e[t.route.id]) {
            h = e[t.route.id];
            break;
          }
      }
      if (t.signal.aborted) return { shortCircuited: !0 };
    }
    if (Yt(h)) {
      let n;
      return (
        (n =
          m && m.replace != null
            ? m.replace
            : Mt(h.response.headers.get(`Location`), new URL(t.url), c, e.history) ===
              A.location.pathname + A.location.search),
        await De(t, h, !0, { submission: i, replace: n }),
        { shortCircuited: !0 }
      );
    }
    if (Q(h)) {
      let e = Bt(l, g.route.id);
      return (
        (m && m.replace) !== !0 && (j = `PUSH`),
        { matches: l, pendingActionResult: [e.route.id, h, g.route.id] }
      );
    }
    return { matches: l, pendingActionResult: [g.route.id, h] };
  }
  async function Se(t, n, i, l, u, d, f, p, m, h, g, _, v, y) {
    let b = f || on(n, i, l, p),
      x = p || m || an(b),
      S = !re && !g;
    if (d) {
      if (S) {
        let e = W(v);
        H({ navigation: b, ...(e === void 0 ? {} : { actionData: e }) }, { flushSync: _ });
      }
      let e = await $e(i, n.pathname, t.signal);
      if (e.type === `aborted`) return { shortCircuited: !0 };
      if (e.type === `error`) {
        if (e.partialMatches.length === 0) {
          let { matches: t, route: n } = Vt(s.activeRoutes);
          return { matches: t, loaderData: {}, errors: { [n.id]: e.error } };
        }
        let t = Bt(e.partialMatches).route.id;
        return { matches: e.partialMatches, loaderData: {}, errors: { [t]: e.error } };
      }
      if (e.matches) i = e.matches;
      else {
        let { error: e, notFoundMatches: t, route: r } = Ue(n.pathname);
        return { matches: t, loaderData: {}, errors: { [r.id]: e } };
      }
    }
    let C = s.activeRoutes,
      { dsMatches: w, revalidatingFetchers: T } = at(
        t,
        u,
        a,
        o,
        e.history,
        A,
        i,
        x,
        n,
        g ? [] : r,
        g === !0,
        ie,
        ae,
        B,
        ue,
        le,
        C,
        c,
        e.patchRoutesOnNavigation != null,
        s.branches,
        v,
        y,
      );
    if (
      ((se = ++oe),
      !e.dataStrategy &&
        !w.some((e) => e.shouldLoad) &&
        !w.some((e) => e.route.middleware && e.route.middleware.length > 0) &&
        T.length === 0)
    ) {
      let e = new Map(A.fetchers),
        t = Y(e);
      return (
        ve(
          n,
          {
            matches: i,
            loaderData: {},
            errors: v && Q(v[1]) ? { [v[0]]: v[1].error } : null,
            ...zt(v),
            ...(t ? { fetchers: e } : {}),
          },
          { flushSync: _ },
        ),
        { shortCircuited: !0 }
      );
    }
    if (S) {
      let e = {};
      if (!d) {
        e.navigation = b;
        let t = W(v);
        t !== void 0 && (e.actionData = t);
      }
      T.length > 0 && (e.fetchers = Ce(T)), H(e, { flushSync: _ });
    }
    T.forEach((e) => {
      q(e.key), e.controller && R.set(e.key, e.controller);
    });
    let E = () => T.forEach((e) => q(e.key));
    I && I.signal.addEventListener(`abort`, E);
    let { loaderResults: D, fetcherResults: O } = await Ae(w, T, t, n, u);
    if (t.signal.aborted) return { shortCircuited: !0 };
    I && I.signal.removeEventListener(`abort`, E), T.forEach((e) => R.delete(e.key));
    let k = Ht(D);
    if (k) return await De(t, k.result, !0, { replace: h }), { shortCircuited: !0 };
    if (((k = Ht(O)), k))
      return le.add(k.key), await De(t, k.result, !0, { replace: h }), { shortCircuited: !0 };
    let j = new Map(A.fetchers),
      { loaderData: M, errors: N } = Lt(A, i, D, v, T, O, j);
    g && A.errors && (N = { ...A.errors, ...N });
    let P = Y(j),
      F = X(se, j),
      ee = P || F || T.length > 0;
    return { matches: i, loaderData: M, errors: N, ...(ee ? { workingFetchers: j } : {}) };
  }
  function W(e) {
    if (e && !Q(e[1])) return { [e[0]]: e[1].data };
    if (A.actionData) return Object.keys(A.actionData).length === 0 ? null : A.actionData;
  }
  function Ce(e) {
    let t = new Map(A.fetchers);
    return (
      e.forEach((e) => {
        let n = t.get(e.key),
          r = cn(void 0, n ? n.data : void 0);
        t.set(e.key, r);
      }),
      t
    );
  }
  async function we(t, n, r, i) {
    q(t);
    let a = (i && i.flushSync) === !0,
      o = Re(k),
      l = s.activeRoutes,
      u = rt(A.location, A.matches, c, r, n, i?.relative),
      d = F(l, u, c, !1, s.branches),
      f = Qe(d, l, u);
    if ((f.active && f.matches && (d = f.matches), o && o(rn(e.history, u, d)), !d)) {
      K(t, n, Z(404, { pathname: u }), { flushSync: a });
      return;
    }
    let { path: p, submission: m, error: h } = it(!0, u, i);
    if (h) {
      K(t, n, h, { flushSync: a });
      return;
    }
    let g = e.getContext ? await e.getContext() : new T(),
      _ = (i && i.preventScrollReset) === !0;
    m && $(m.formMethod)
      ? await Te(t, n, p, d, g, f.active, a, _, m, i && i.defaultShouldRevalidate)
      : (ue.set(t, { routeId: n, path: p }), await Ee(t, n, p, d, g, f.active, a, _, m));
  }
  async function Te(t, n, i, l, u, d, f, p, m, g) {
    je(), ue.delete(t), G(t, ln(m, A.fetchers.get(t)), { flushSync: f });
    let _ = new AbortController(),
      v = Nt(e.history, i, _.signal, m);
    if (d) {
      let e = await $e(l, new URL(v.url).pathname, v.signal, t);
      if (e.type === `aborted`) return;
      if (e.type === `error`) {
        K(t, n, e.error, { flushSync: f });
        return;
      }
      if (e.matches) l = e.matches;
      else {
        K(t, n, Z(404, { pathname: i }), { flushSync: f });
        return;
      }
    }
    let y = nn(l, i);
    if (!y.route.action && !y.route.lazy) {
      K(t, n, Z(405, { method: m.formMethod, pathname: i, routeId: n }), { flushSync: f });
      return;
    }
    R.set(t, _);
    let b = oe,
      x = wt(a, o, v, i, l, y, r, u),
      S = await Oe(v, i, x, u, t),
      C = S[y.route.id];
    if (!C) {
      for (let e of x)
        if (S[e.route.id]) {
          C = S[e.route.id];
          break;
        }
    }
    if (v.signal.aborted) {
      R.get(t) === _ && R.delete(t);
      return;
    }
    if (B.has(t)) {
      if (Yt(C) || Q(C)) {
        G(t, un(void 0));
        return;
      }
    } else {
      if (Yt(C)) {
        if ((R.delete(t), se > b)) {
          G(t, un(void 0));
          return;
        }
        return (
          le.add(t), G(t, cn(m)), De(v, C, !1, { fetcherSubmission: m, preventScrollReset: p })
        );
      }
      if (Q(C)) {
        K(t, n, C.error);
        return;
      }
    }
    let w = A.navigation.location || A.location,
      T = Nt(e.history, w, _.signal),
      E = s.activeRoutes,
      D =
        A.navigation.state === `idle` ? A.matches : F(E, A.navigation.location, c, !1, s.branches);
    h(D, `Didn't find any matches after fetcher action`);
    let O = ++oe;
    ce.set(t, O);
    let { dsMatches: k, revalidatingFetchers: M } = at(
        T,
        u,
        a,
        o,
        e.history,
        A,
        D,
        m,
        w,
        r,
        !1,
        ie,
        ae,
        B,
        ue,
        le,
        E,
        c,
        e.patchRoutesOnNavigation != null,
        s.branches,
        [y.route.id, C],
        g,
      ),
      N = cn(m, C.data),
      P = new Map(A.fetchers);
    P.set(t, N),
      M.filter((e) => e.key !== t).forEach((e) => {
        let t = e.key,
          n = P.get(t),
          r = cn(void 0, n ? n.data : void 0);
        P.set(t, r), q(t), e.controller && R.set(t, e.controller);
      }),
      H({ fetchers: P });
    let ee = () => M.forEach((e) => q(e.key));
    _.signal.addEventListener(`abort`, ee);
    let { loaderResults: L, fetcherResults: te } = await Ae(k, M, T, w, u);
    if (_.signal.aborted) return;
    _.signal.removeEventListener(`abort`, ee),
      ce.delete(t),
      R.delete(t),
      M.forEach((e) => R.delete(e.key));
    let ne = A.fetchers.has(t),
      re = (e) => {
        if (!ne) return e;
        let n = new Map(e.fetchers);
        return n.set(t, un(C.data)), { ...e, fetchers: n };
      },
      z = Ht(L);
    if (z) return (A = re(A)), De(T, z.result, !1, { preventScrollReset: p });
    if (((z = Ht(te)), z))
      return le.add(z.key), (A = re(A)), De(T, z.result, !1, { preventScrollReset: p });
    let V = new Map(A.fetchers);
    ne && V.set(t, un(C.data));
    let { loaderData: de, errors: fe } = Lt(A, D, L, void 0, M, te, V);
    X(O, V),
      A.navigation.state === `loading` && O > se
        ? (h(j, `Expected pending action`),
          I && I.abort(),
          ve(A.navigation.location, { matches: D, loaderData: de, errors: fe, fetchers: V }))
        : (H({ errors: fe, loaderData: Rt(A.loaderData, de, D, fe), fetchers: V }), (ie = !1));
  }
  async function Ee(t, n, i, s, c, l, u, d, f) {
    let p = A.fetchers.get(t);
    G(t, cn(f, p ? p.data : void 0), { flushSync: u });
    let m = new AbortController(),
      h = Nt(e.history, i, m.signal);
    if (l) {
      let e = await $e(s, new URL(h.url).pathname, h.signal, t);
      if (e.type === `aborted`) return;
      if (e.type === `error`) {
        K(t, n, e.error, { flushSync: u });
        return;
      }
      if (e.matches) s = e.matches;
      else {
        K(t, n, Z(404, { pathname: i }), { flushSync: u });
        return;
      }
    }
    let g = nn(s, i);
    R.set(t, m);
    let _ = oe,
      v = await Oe(h, i, wt(a, o, h, i, s, g, r, c), c, t),
      y = v[g.route.id];
    if (!y) {
      for (let e of s)
        if (v[e.route.id]) {
          y = v[e.route.id];
          break;
        }
    }
    if ((R.get(t) === m && R.delete(t), !h.signal.aborted)) {
      if (B.has(t)) G(t, un(void 0));
      else {
        if (Yt(y)) {
          if (se > _) {
            G(t, un(void 0));
            return;
          }
          le.add(t), await De(h, y, !1, { preventScrollReset: d });
          return;
        }
        Q(y) ? K(t, n, y.error) : G(t, un(y.data));
      }
    }
  }
  async function De(
    r,
    i,
    a,
    { submission: o, fetcherSubmission: s, preventScrollReset: l, replace: u } = {},
  ) {
    a || (N?.resolve(), (N = null)), i.response.headers.has(`X-Remix-Revalidate`) && (ie = !0);
    let d = i.response.headers.get(`Location`);
    h(d, `Expected a Location header on the redirect Response`),
      (d = Mt(d, new URL(r.url), c, e.history));
    let f = y(A.location, d, { _isRedirect: !0 });
    if (n) {
      let e = !1;
      if (i.response.headers.has(`X-Remix-Reload-Document`)) e = !0;
      else if (_e(d)) {
        let n = C(t, d, !0);
        e = n.origin !== t.location.origin || he(n.pathname, c) == null;
      }
      if (e) {
        u ? t.location.replace(d) : t.location.assign(d);
        return;
      }
    }
    I = null;
    let p = u === !0 || i.response.headers.has(`X-Remix-Replace`) ? `REPLACE` : `PUSH`,
      { formMethod: m, formAction: g, formEncType: _ } = A.navigation;
    !o && !s && m && g && _ && (o = an(A.navigation));
    let v = o || s;
    Je.has(i.response.status) && v && $(v.formMethod)
      ? await U(p, f, {
          submission: { ...v, formAction: d },
          preventScrollReset: l || P,
          enableViewTransition: a ? L : void 0,
        })
      : await U(p, f, {
          overrideNavigation: on(f, [], p, o),
          fetcherSubmission: s,
          preventScrollReset: l || P,
          enableViewTransition: a ? L : void 0,
        });
  }
  async function Oe(e, t, n, r, i) {
    let a,
      o = {};
    try {
      a = await Tt(l, e, t, n, i, r, !1);
    } catch (e) {
      return (
        n
          .filter((e) => e.shouldLoad)
          .forEach((t) => {
            o[t.route.id] = { type: `error`, error: e };
          }),
        o
      );
    }
    if (e.signal.aborted) return o;
    if (!$(e.method))
      for (let e of n) {
        if (a[e.route.id]?.type === `error`) break;
        a.hasOwnProperty(e.route.id) ||
          A.loaderData.hasOwnProperty(e.route.id) ||
          (A.errors && A.errors.hasOwnProperty(e.route.id)) ||
          !e.shouldCallHandler() ||
          (a[e.route.id] = {
            type: `error`,
            result: Error(`No result returned from dataStrategy for route ${e.route.id}`),
          });
      }
    for (let [t, r] of Object.entries(a))
      if (Jt(r)) {
        let i = r.result;
        o[t] = { type: `redirect`, response: kt(i, e, t, n, c) };
      } else o[t] = await Ot(r);
    return o;
  }
  async function Ae(e, t, n, r, i) {
    let a = Oe(n, r, e, i, null),
      o = Promise.all(
        t.map(async (e) => {
          if (e.matches && e.match && e.request && e.controller) {
            let t = (await Oe(e.request, e.path, e.matches, i, e.key))[e.match.route.id];
            return { [e.key]: t };
          }
          return Promise.resolve({
            [e.key]: { type: `error`, error: Z(404, { pathname: e.path }) },
          });
        }),
      );
    return {
      loaderResults: await a,
      fetcherResults: (await o).reduce((e, t) => Object.assign(e, t), {}),
    };
  }
  function je() {
    (ie = !0),
      ue.forEach((e, t) => {
        R.has(t) && ae.add(t), q(t);
      });
  }
  function G(e, t, n = {}) {
    let r = new Map(A.fetchers);
    r.set(e, t), H({ fetchers: r }, { flushSync: (n && n.flushSync) === !0 });
  }
  function K(e, t, n, r = {}) {
    let i = Bt(A.matches, t),
      a = new Map(A.fetchers);
    Ie(a, e),
      H({ errors: { [i.route.id]: n }, fetchers: a }, { flushSync: (r && r.flushSync) === !0 });
  }
  function Me(e) {
    return z.set(e, (z.get(e) || 0) + 1), B.has(e) && B.delete(e), A.fetchers.get(e) || Xe;
  }
  function Ne(e, t) {
    q(e, t?.reason), G(e, un(null));
  }
  function Ie(e, t) {
    let n = A.fetchers.get(t);
    R.has(t) && !(n && n.state === `loading` && ce.has(t)) && q(t),
      ue.delete(t),
      ce.delete(t),
      le.delete(t),
      B.delete(t),
      ae.delete(t),
      e.delete(t);
  }
  function Le(e) {
    let t = (z.get(e) || 0) - 1;
    t <= 0 ? (z.delete(e), B.add(e)) : z.set(e, t), H({ fetchers: new Map(A.fetchers) });
  }
  function q(e, t) {
    let n = R.get(e);
    n && (n.abort(t), R.delete(e));
  }
  function J(e, t) {
    for (let n of e) {
      let e = t.get(n);
      h(e, `Expected fetcher: ${n}`);
      let r = un(e.data);
      t.set(n, r);
    }
  }
  function Y(e) {
    let t = [],
      n = !1;
    for (let r of le) {
      let i = e.get(r);
      h(i, `Expected fetcher: ${r}`), i.state === `loading` && (le.delete(r), t.push(r), (n = !0));
    }
    return J(t, e), n;
  }
  function X(e, t) {
    let n = [];
    for (let [r, i] of ce)
      if (i < e) {
        let e = t.get(r);
        h(e, `Expected fetcher: ${r}`), e.state === `loading` && (q(r), ce.delete(r), n.push(r));
      }
    return J(n, t), n.length > 0;
  }
  function ze(e, t) {
    let n = A.blockers.get(e) || Ze;
    return V.get(e) !== t && V.set(e, t), n;
  }
  function Be(e) {
    A.blockers.delete(e), V.delete(e);
  }
  function Ve(e, t) {
    let n = A.blockers.get(e) || Ze;
    h(
      (n.state === `unblocked` && t.state === `blocked`) ||
        (n.state === `blocked` && t.state === `blocked`) ||
        (n.state === `blocked` && t.state === `proceeding`) ||
        (n.state === `blocked` && t.state === `unblocked`) ||
        (n.state === `proceeding` && t.state === `unblocked`),
      `Invalid blocker state transition: ${n.state} -> ${t.state}`,
    );
    let r = new Map(A.blockers);
    r.set(e, t), H({ blockers: r });
  }
  function He({ currentLocation: e, nextLocation: t, historyAction: n }) {
    if (V.size === 0) return;
    V.size > 1 && g(!1, `A router only supports one blocker at a time`);
    let r = Array.from(V.entries()),
      [i, a] = r[r.length - 1],
      o = A.blockers.get(i);
    if (
      !(o && o.state === `proceeding`) &&
      a({ currentLocation: e, nextLocation: t, historyAction: n })
    )
      return i;
  }
  function Ue(e) {
    let t = Z(404, { pathname: e }),
      n = s.activeRoutes,
      { matches: r, route: i } = Vt(n);
    return { notFoundMatches: r, route: i, error: t };
  }
  function We(e, t, n) {
    if (((m = e), (v = t), (_ = n || null), !b && A.navigation === Ye)) {
      b = !0;
      let e = qe(A.location, A.matches);
      e != null && H({ restoreScrollPosition: e });
    }
    return () => {
      (m = null), (v = null), (_ = null);
    };
  }
  function Ge(e, t) {
    return (
      (_ &&
        _(
          e,
          t.map((e) => ee(e, A.loaderData)),
        )) ||
      e.key
    );
  }
  function Ke(e, t) {
    if (m && v) {
      let n = Ge(e, t);
      m[n] = v();
    }
  }
  function qe(e, t) {
    if (m) {
      let n = Ge(e, t),
        r = m[n];
      if (typeof r == `number`) return r;
    }
    return null;
  }
  function Qe(t, n, r) {
    if (e.patchRoutesOnNavigation) {
      let e = s.branches;
      if (!t) return { active: !0, matches: F(n, r, c, !0, e) || [] };
      if (Object.keys(t[0].params).length > 0) return { active: !0, matches: F(n, r, c, !0, e) };
    }
    return { active: !1, matches: null };
  }
  async function $e(t, n, r, i) {
    if (!e.patchRoutesOnNavigation) return { type: `success`, matches: t };
    let l = t;
    for (;;) {
      let t = o;
      try {
        await e.patchRoutesOnNavigation({
          signal: r,
          path: n,
          matches: l,
          fetcherKey: i,
          patch: (e, n) => {
            r.aborted || dt(e, n, s, t, a, !1);
          },
        });
      } catch (e) {
        return { type: `error`, error: e, partialMatches: l };
      }
      if (r.aborted) return { type: `aborted` };
      let u = s.branches,
        d = F(s.activeRoutes, n, c, !1, u),
        f = null;
      if (
        d &&
        (Object.keys(d[0].params).length === 0 ||
          ((f = F(s.activeRoutes, n, c, !0, u)),
          !(f && l.length < f.length && tt(l, f.slice(0, l.length)))))
      )
        return { type: `success`, matches: d };
      if (((f ||= F(s.activeRoutes, n, c, !0, u)), !f || tt(l, f)))
        return { type: `success`, matches: null };
      l = f;
    }
  }
  function tt(e, t) {
    return e.length === t.length && e.every((e, n) => e.route.id === t[n].route.id);
  }
  function nt(e) {
    (o = {}), s.setHmrRoutes(M(e, a, void 0, o));
  }
  function ct(e, t, n = !1) {
    dt(e, t, s, o, a, n), s.hasHMRRoutes || H({});
  }
  return (
    (k = {
      get basename() {
        return c;
      },
      get future() {
        return u;
      },
      get state() {
        return A;
      },
      get routes() {
        return s.stableRoutes;
      },
      get branches() {
        return s.branches;
      },
      get manifest() {
        return o;
      },
      get window() {
        return t;
      },
      initialize: pe,
      subscribe: ge,
      enableScrollRestoration: We,
      navigate: ye,
      fetch: we,
      revalidate: be,
      createHref: (t) => e.history.createHref(t),
      encodeLocation: (t) => e.history.encodeLocation(t),
      getFetcher: Me,
      resetFetcher: Ne,
      deleteFetcher: Le,
      dispose: me,
      getBlocker: ze,
      deleteBlocker: Be,
      patchRoutes: ct,
      _internalFetchControllers: R,
      _internalSetRoutes: nt,
      _internalSetStateDoNotUseOrYouWillBreakYourApp(e) {
        H(e);
      },
    }),
    e.instrumentations && (k = Fe(k, e.instrumentations.map((e) => e.router).filter(Boolean))),
    k
  );
}
function nt(e) {
  return (
    e != null && ((`formData` in e && e.formData != null) || (`body` in e && e.body !== void 0))
  );
}
function rt(e, t, n, r, i, a) {
  let o, s;
  if (i) {
    o = [];
    for (let e of t)
      if ((o.push(e), e.route.id === i)) {
        s = e;
        break;
      }
  } else (o = t), (s = t[t.length - 1]);
  let c = xe(r || `.`, U(o), he(e.pathname, n) || e.pathname, a === `path`);
  if (
    (r ?? ((c.search = e.search), (c.hash = e.hash)), (r == null || r === `` || r === `.`) && s)
  ) {
    let e = tn(c.search);
    if (s.route.index && !e) c.search = c.search ? c.search.replace(/^\?/, `?index&`) : `?index`;
    else if (!s.route.index && e) {
      let e = new URLSearchParams(c.search),
        t = e.getAll(`index`);
      e.delete(`index`), t.filter((e) => e).forEach((t) => e.append(`index`, t));
      let n = e.toString();
      c.search = n ? `?${n}` : ``;
    }
  }
  return n !== `/` && (c.pathname = ge({ basename: n, pathname: c.pathname })), b(c);
}
function it(e, t, n) {
  if (!n || !nt(n)) return { path: t };
  if (n.formMethod && !en(n.formMethod))
    return { path: t, error: Z(405, { method: n.formMethod }) };
  let r = () => ({ path: t, error: Z(400, { type: `invalid-body` }) }),
    i = (n.formMethod || `get`).toUpperCase(),
    a = Ut(t);
  if (n.body !== void 0) {
    if (n.formEncType === `text/plain`) {
      if (!$(i)) return r();
      let e =
        typeof n.body == `string`
          ? n.body
          : n.body instanceof FormData || n.body instanceof URLSearchParams
            ? Array.from(n.body.entries()).reduce((e, [t, n]) => `${e}${t}=${n}\n`, ``)
            : String(n.body);
      return {
        path: t,
        submission: {
          formMethod: i,
          formAction: a,
          formEncType: n.formEncType,
          formData: void 0,
          json: void 0,
          text: e,
        },
      };
    }
    if (n.formEncType === `application/json`) {
      if (!$(i)) return r();
      try {
        let e = typeof n.body == `string` ? JSON.parse(n.body) : n.body;
        return {
          path: t,
          submission: {
            formMethod: i,
            formAction: a,
            formEncType: n.formEncType,
            formData: void 0,
            json: e,
            text: void 0,
          },
        };
      } catch {
        return r();
      }
    }
  }
  h(typeof FormData == `function`, `FormData is not available in this environment`);
  let o, s;
  if (n.formData) (o = Pt(n.formData)), (s = n.formData);
  else if (n.body instanceof FormData) (o = Pt(n.body)), (s = n.body);
  else if (n.body instanceof URLSearchParams) (o = n.body), (s = Ft(o));
  else if (n.body == null) (o = new URLSearchParams()), (s = new FormData());
  else
    try {
      (o = new URLSearchParams(n.body)), (s = Ft(o));
    } catch {
      return r();
    }
  let c = {
    formMethod: i,
    formAction: a,
    formEncType: (n && n.formEncType) || `application/x-www-form-urlencoded`,
    formData: s,
    json: void 0,
    text: void 0,
  };
  if ($(c.formMethod)) return { path: t, submission: c };
  let l = x(t);
  return (
    e && l.search && tn(l.search) && o.append(`index`, ``),
    (l.search = `?${o}`),
    { path: b(l), submission: c }
  );
}
function at(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x) {
  let S = b ? (Q(b[1]) ? b[1].error : b[1].data) : void 0,
    C = i.createURL(a.location),
    w = i.createURL(c),
    T;
  if (u && a.errors) {
    let e = Object.keys(a.errors)[0];
    T = o.findIndex((t) => t.route.id === e);
  } else if (b && Q(b[1])) {
    let e = b[0];
    T = o.findIndex((t) => t.route.id === e) - 1;
  }
  let E = b ? b[1].statusCode : void 0,
    D = E && E >= 400,
    O = {
      currentUrl: C,
      currentParams: a.matches[0]?.params || {},
      nextUrl: w,
      nextParams: o[0].params,
      ...s,
      actionResult: S,
      actionStatus: E,
    },
    k = Ae(o),
    A = o.map((i, o) => {
      let { route: s } = i,
        f = null;
      if (T != null && o > T) f = !1;
      else if (s.lazy) f = !0;
      else if (!ot(s)) f = !1;
      else if (u) {
        let { shouldLoad: e } = st(s, a.loaderData, a.errors);
        f = e;
      } else ct(a.loaderData, a.matches[o], i) && (f = !0);
      if (f !== null) return Ct(n, r, e, c, k, i, l, t, f);
      let p = !1;
      typeof x == `boolean`
        ? (p = x)
        : D
          ? (p = !1)
          : d || C.pathname + C.search === w.pathname + w.search
            ? (p = !0)
            : C.search === w.search
              ? lt(a.matches[o], i) && (p = !0)
              : (p = !0);
      let m = { ...O, defaultShouldRevalidate: p };
      return Ct(n, r, e, c, k, i, l, t, ut(i, m), m, x);
    }),
    j = [];
  return (
    m.forEach((e, s) => {
      if (u || !o.some((t) => t.route.id === e.routeId) || p.has(s)) return;
      let c = a.fetchers.get(s),
        m = c && c.state !== `idle` && c.data === void 0,
        b = F(g, e.path, _ ?? `/`, !1, y);
      if (!b) {
        if (v && m) return;
        j.push({
          key: s,
          routeId: e.routeId,
          path: e.path,
          matches: null,
          match: null,
          request: null,
          controller: null,
        });
        return;
      }
      if (h.has(s)) return;
      let S = nn(b, e.path),
        C = new AbortController(),
        w = Nt(i, e.path, C.signal),
        T = null;
      if (f.has(s)) f.delete(s), (T = wt(n, r, w, e.path, b, S, l, t));
      else if (m) d && (T = wt(n, r, w, e.path, b, S, l, t));
      else {
        let i;
        i = typeof x == `boolean` ? x : !D && d;
        let a = { ...O, defaultShouldRevalidate: i };
        ut(S, a) && (T = wt(n, r, w, e.path, b, S, l, t, a));
      }
      T &&
        j.push({
          key: s,
          routeId: e.routeId,
          path: e.path,
          matches: T,
          match: S,
          request: w,
          controller: C,
        });
    }),
    { dsMatches: A, revalidatingFetchers: j }
  );
}
function ot(e) {
  return e.loader != null || (e.middleware != null && e.middleware.length > 0);
}
function st(e, t, n) {
  if (e.lazy) return { shouldLoad: !0, renderFallback: !0 };
  if (!ot(e)) return { shouldLoad: !1, renderFallback: !1 };
  let r = t != null && e.id in t,
    i = n != null && n[e.id] !== void 0;
  if (!r && i) return { shouldLoad: !1, renderFallback: !1 };
  if (typeof e.loader == `function` && e.loader.hydrate === !0)
    return { shouldLoad: !0, renderFallback: !r };
  let a = !r && !i;
  return { shouldLoad: a, renderFallback: a };
}
function ct(e, t, n) {
  let r = !t || n.route.id !== t.route.id,
    i = !e.hasOwnProperty(n.route.id);
  return r || i;
}
function lt(e, t) {
  let n = e.route.path;
  return (
    e.pathname !== t.pathname || (n != null && n.endsWith(`*`) && e.params[`*`] !== t.params[`*`])
  );
}
function ut(e, t) {
  if (e.route.shouldRevalidate) {
    let n = e.route.shouldRevalidate(t);
    if (typeof n == `boolean`) return n;
  }
  return t.defaultShouldRevalidate;
}
function dt(e, t, n, r, i, a) {
  let o;
  if (e) {
    let t = r[e];
    h(t, `No route found to patch children into: routeId = ${e}`),
      (t.children ||= []),
      (o = t.children);
  } else o = n.activeRoutes;
  let s = [],
    c = [];
  if (
    (t.forEach((e) => {
      let t = o.find((t) => ft(e, t));
      t ? c.push({ existingRoute: t, newRoute: e }) : s.push(e);
    }),
    s.length > 0)
  ) {
    let t = M(s, i, [e || `_`, `patch`, String(o?.length || `0`)], r);
    o.push(...t);
  }
  if (a && c.length > 0)
    for (let e = 0; e < c.length; e++) {
      let { existingRoute: t, newRoute: n } = c[e],
        r = t,
        [a] = M([n], i, [], {}, !0);
      Object.assign(r, {
        element: a.element ? a.element : r.element,
        errorElement: a.errorElement ? a.errorElement : r.errorElement,
        hydrateFallbackElement: a.hydrateFallbackElement
          ? a.hydrateFallbackElement
          : r.hydrateFallbackElement,
      });
    }
  n.hasHMRRoutes || n.setRoutes([...n.activeRoutes]);
}
function ft(e, t) {
  return `id` in e && `id` in t && e.id === t.id
    ? !0
    : e.index !== t.index || e.path !== t.path || e.caseSensitive !== t.caseSensitive
      ? !1
      : (!e.children || e.children.length === 0) && (!t.children || t.children.length === 0)
        ? !0
        : (e.children?.every((e, n) => t.children?.some((t) => ft(e, t))) ?? !1);
}
var pt = new WeakMap(),
  mt = ({ key: e, route: t, manifest: n, mapRouteProperties: r }) => {
    let i = n[t.id];
    if ((h(i, `No route found in manifest`), !i.lazy || typeof i.lazy != `object`)) return;
    let a = i.lazy[e];
    if (!a) return;
    let o = pt.get(i);
    o || ((o = {}), pt.set(i, o));
    let s = o[e];
    if (s) return s;
    let c = (async () => {
      let t = D(e),
        n = i[e] !== void 0;
      if (t)
        g(
          !t,
          `Route property ` +
            e +
            ` is not a supported lazy route property. This property will be ignored.`,
        ),
          (o[e] = Promise.resolve());
      else if (n)
        g(
          !1,
          `Route "${i.id}" has a static property "${e}" defined. The lazy property will be ignored.`,
        );
      else {
        let t = await a();
        t != null && (Object.assign(i, { [e]: t }), Object.assign(i, r(i)));
      }
      typeof i.lazy == `object` &&
        ((i.lazy[e] = void 0),
        Object.values(i.lazy).every((e) => e === void 0) && (i.lazy = void 0));
    })();
    return (o[e] = c), c;
  },
  ht = new WeakMap();
function gt(e, t, n, r, i) {
  let a = n[e.id];
  if ((h(a, `No route found in manifest`), !e.lazy))
    return { lazyRoutePromise: void 0, lazyHandlerPromise: void 0 };
  if (typeof e.lazy == `function`) {
    let t = ht.get(a);
    if (t) return { lazyRoutePromise: t, lazyHandlerPromise: t };
    let n = (async () => {
      h(typeof e.lazy == `function`, `No lazy route function found`);
      let t = await e.lazy(),
        n = {};
      for (let e in t) {
        let r = t[e];
        if (r === void 0) continue;
        let i = k(e),
          o = a[e] !== void 0;
        i
          ? g(
              !i,
              `Route property ` +
                e +
                ` is not a supported property to be returned from a lazy route function. This property will be ignored.`,
            )
          : o
            ? g(
                !o,
                `Route "${a.id}" has a static property "${e}" defined but its lazy function is also returning a value for this property. The lazy route property "${e}" will be ignored.`,
              )
            : (n[e] = r);
      }
      Object.assign(a, n), Object.assign(a, { ...r(a), lazy: void 0 });
    })();
    return ht.set(a, n), n.catch(() => {}), { lazyRoutePromise: n, lazyHandlerPromise: n };
  }
  let o = Object.keys(e.lazy),
    s = [],
    c;
  for (let a of o) {
    if (i && i.includes(a)) continue;
    let o = mt({ key: a, route: e, manifest: n, mapRouteProperties: r });
    o && (s.push(o), a === t && (c = o));
  }
  let l = s.length > 0 ? Promise.all(s).then(() => {}) : void 0;
  return l?.catch(() => {}), c?.catch(() => {}), { lazyRoutePromise: l, lazyHandlerPromise: c };
}
async function _t(e) {
  let t = e.matches.filter((e) => e.shouldLoad),
    n = {};
  return (
    (await Promise.all(t.map((e) => e.resolve()))).forEach((e, r) => {
      n[t[r].route.id] = e;
    }),
    n
  );
}
async function vt(e) {
  return e.matches.some((e) => e.route.middleware) ? yt(e, () => _t(e)) : _t(e);
}
function yt(e, t) {
  return bt(
    e,
    t,
    (e) => {
      if ($t(e)) throw e;
      return e;
    },
    Kt,
    n,
  );
  async function n(t, n, r) {
    if (r) return Object.assign(r.value, { [n]: { type: `error`, result: t } });
    {
      let { matches: r } = e,
        i = Math.min(
          Math.max(
            r.findIndex((e) => e.route.id === n),
            0,
          ),
          Math.max(
            r.findIndex((e) => e.shouldCallHandler()),
            0,
          ),
        ),
        a = r[i].route.id;
      for (let e of r.slice(0, i + 1))
        try {
          await e._lazyPromises?.route;
        } catch {
          a = e.route.id;
          break;
        }
      return { [Bt(r, a).route.id]: { type: `error`, result: t } };
    }
  }
}
async function bt(e, t, n, r, i) {
  let { matches: a, ...o } = e;
  return await xt(
    o,
    a.flatMap((e) => (e.route.middleware ? e.route.middleware.map((t) => [e.route.id, t]) : [])),
    t,
    n,
    r,
    i,
  );
}
async function xt(e, t, n, r, i, a, o = 0) {
  let { request: s } = e;
  if (s.signal.aborted) throw s.signal.reason ?? Error(`Request aborted: ${s.method} ${s.url}`);
  let c = t[o];
  if (!c) return await n();
  let [l, u] = c,
    d,
    f = async () => {
      if (d) throw Error("You may only call `next()` once per middleware");
      try {
        return (d = { value: await xt(e, t, n, r, i, a, o + 1) }), d.value;
      } catch (e) {
        return (d = { value: await a(e, l, d) }), d.value;
      }
    };
  try {
    let t = await u(e, f),
      n = t == null ? void 0 : r(t);
    return i(n) ? n : d ? (n ?? d.value) : ((d = { value: await f() }), d.value);
  } catch (e) {
    return await a(e, l, d);
  }
}
function St(e, t, n, r, i) {
  let a = mt({ key: `middleware`, route: r.route, manifest: t, mapRouteProperties: e }),
    o = gt(r.route, $(n.method) ? `action` : `loader`, t, e, i);
  return { middleware: a, route: o.lazyRoutePromise, handler: o.lazyHandlerPromise };
}
function Ct(e, t, n, r, i, a, o, s, c, l = null, u) {
  let d = !1,
    f = St(e, t, n, a, o);
  return {
    ...a,
    _lazyPromises: f,
    shouldLoad: c,
    shouldRevalidateArgs: l,
    shouldCallHandler(e) {
      return (
        (d = !0),
        l
          ? typeof u == `boolean`
            ? ut(a, { ...l, defaultShouldRevalidate: u })
            : typeof e == `boolean`
              ? ut(a, { ...l, defaultShouldRevalidate: e })
              : ut(a, l)
          : c
      );
    },
    resolve(e) {
      let { lazy: t, loader: o, middleware: l } = a.route,
        u = d || c || (e && !$(n.method) && (t || o)),
        p = l && l.length > 0 && !o && !t;
      return u && ($(n.method) || !p)
        ? Et({
            request: n,
            path: r,
            pattern: i,
            match: a,
            lazyHandlerPromise: f?.handler,
            lazyRoutePromise: f?.route,
            handlerOverride: e,
            scopedContext: s,
          })
        : Promise.resolve({ type: `data`, result: void 0 });
    },
  };
}
function wt(e, t, n, r, i, a, o, s, c = null) {
  return i.map((l) =>
    l.route.id === a.route.id
      ? Ct(e, t, n, r, Ae(i), l, o, s, !0, c)
      : {
          ...l,
          shouldLoad: !1,
          shouldRevalidateArgs: c,
          shouldCallHandler: () => !1,
          _lazyPromises: St(e, t, n, l, o),
          resolve: () => Promise.resolve({ type: `data`, result: void 0 }),
        },
  );
}
async function Tt(e, t, n, r, i, a, o) {
  r.some((e) => e._lazyPromises?.middleware) &&
    (await Promise.all(r.map((e) => e._lazyPromises?.middleware)));
  let s = {
      request: t,
      url: je(t, n),
      pattern: Ae(r),
      params: r[0].params,
      context: a,
      matches: r,
    },
    c = o
      ? () => {
          throw Error(
            "You cannot call `runClientMiddleware()` from a static handler `dataStrategy`. Middleware is run outside of `dataStrategy` during SSR in order to bubble up the Response.  You can enable middleware via the `respond` API in `query`/`queryRoute`",
          );
        }
      : (e) => {
          let t = s;
          return yt(t, () =>
            e({
              ...t,
              fetcherKey: i,
              runClientMiddleware: () => {
                throw Error(
                  "Cannot call `runClientMiddleware()` from within an `runClientMiddleware` handler",
                );
              },
            }),
          );
        },
    l = await e({ ...s, fetcherKey: i, runClientMiddleware: c });
  try {
    await Promise.all(r.flatMap((e) => [e._lazyPromises?.handler, e._lazyPromises?.route]));
  } catch {}
  return l;
}
async function Et({
  request: e,
  path: t,
  pattern: n,
  match: r,
  lazyHandlerPromise: i,
  lazyRoutePromise: a,
  handlerOverride: o,
  scopedContext: s,
}) {
  let c,
    l,
    u = $(e.method),
    d = u ? `action` : `loader`,
    f = (i) => {
      let a,
        c = new Promise((e, t) => (a = t));
      (l = () => a()), e.signal.addEventListener(`abort`, l);
      let u = (a) =>
          typeof i == `function`
            ? i(
                { request: e, url: je(e, t), pattern: n, params: r.params, context: s },
                ...(a === void 0 ? [] : [a]),
              )
            : Promise.reject(
                Error(
                  `You cannot call the handler for a route which defines a boolean "${d}" [routeId: ${r.route.id}]`,
                ),
              ),
        f = (async () => {
          try {
            return { type: `data`, result: await (o ? o((e) => u(e)) : u()) };
          } catch (e) {
            return { type: `error`, result: e };
          }
        })();
      return Promise.race([f, c]);
    };
  try {
    let t = u ? r.route.action : r.route.loader;
    if (i || a) {
      if (t) {
        let e,
          [n] = await Promise.all([
            f(t).catch((t) => {
              e = t;
            }),
            i,
            a,
          ]);
        if (e !== void 0) throw e;
        c = n;
      } else {
        await i;
        let t = u ? r.route.action : r.route.loader;
        if (t) [c] = await Promise.all([f(t), a]);
        else if (d === `action`) {
          let t = new URL(e.url),
            n = t.pathname + t.search;
          throw Z(405, { method: e.method, pathname: n, routeId: r.route.id });
        } else return { type: `data`, result: void 0 };
      }
    } else if (t) c = await f(t);
    else {
      let t = new URL(e.url);
      throw Z(404, { pathname: t.pathname + t.search });
    }
  } catch (e) {
    return { type: `error`, result: e };
  } finally {
    l && e.signal.removeEventListener(`abort`, l);
  }
  return c;
}
async function Dt(e) {
  let t = e.headers.get(`Content-Type`);
  return t && /\bapplication\/json\b/.test(t) ? (e.body == null ? null : e.json()) : e.text();
}
async function Ot(e) {
  let { result: t, type: n } = e;
  if (Zt(t)) {
    let e;
    try {
      e = await Dt(t);
    } catch (e) {
      return { type: `error`, error: e };
    }
    return n === `error`
      ? {
          type: `error`,
          error: new Oe(t.status, t.statusText, e),
          statusCode: t.status,
          headers: t.headers,
        }
      : { type: `data`, data: e, statusCode: t.status, headers: t.headers };
  }
  return n === `error`
    ? Xt(t)
      ? t.data instanceof Error
        ? {
            type: `error`,
            error: t.data,
            statusCode: t.init?.status,
            headers: t.init?.headers ? new Headers(t.init.headers) : void 0,
          }
        : {
            type: `error`,
            error: Gt(t),
            statusCode: ke(t) ? t.status : void 0,
            headers: t.init?.headers ? new Headers(t.init.headers) : void 0,
          }
      : { type: `error`, error: t, statusCode: ke(t) ? t.status : void 0 }
    : Xt(t)
      ? {
          type: `data`,
          data: t.data,
          statusCode: t.init?.status,
          headers: t.init?.headers ? new Headers(t.init.headers) : void 0,
        }
      : { type: `data`, data: t };
}
function kt(e, t, n, r, i) {
  let a = e.headers.get(`Location`);
  if (
    (h(a, `Redirects returned/thrown from loaders/actions must have a Location header`), !_e(a))
  ) {
    let o = r.slice(0, r.findIndex((e) => e.route.id === n) + 1);
    (a = rt(new URL(t.url), o, i, a)), e.headers.set(`Location`, a);
  }
  return e;
}
var At = [
  `about:`,
  `blob:`,
  `chrome:`,
  `chrome-untrusted:`,
  `content:`,
  `data:`,
  `devtools:`,
  `file:`,
  `filesystem:`,
  `javascript:`,
];
function jt(e) {
  try {
    return At.includes(new URL(e).protocol);
  } catch {
    return !1;
  }
}
function Mt(e, t, n, r) {
  if (_e(e)) {
    let r = e,
      i = u.test(r) ? new URL(d(r, t.protocol)) : new URL(r);
    if (jt(i.toString())) throw Error(`Invalid redirect location`);
    let a = he(i.pathname, n) != null;
    if (i.origin === t.origin && a) return Se(i.pathname) + i.search + i.hash;
  }
  try {
    if (jt(r.createURL(e).toString())) throw Error(`Invalid redirect location`);
  } catch {}
  return e;
}
function Nt(e, t, n, r) {
  let i = e.createURL(Ut(t)).toString(),
    a = { signal: n };
  if (r && $(r.formMethod)) {
    let { formMethod: e, formEncType: t } = r;
    (a.method = e.toUpperCase()),
      t === `application/json`
        ? ((a.headers = new Headers({ "Content-Type": t })), (a.body = JSON.stringify(r.json)))
        : (a.body =
            t === `text/plain`
              ? r.text
              : t === `application/x-www-form-urlencoded` && r.formData
                ? Pt(r.formData)
                : r.formData);
  }
  return new Request(i, a);
}
function Pt(e) {
  let t = new URLSearchParams();
  for (let [n, r] of e.entries()) t.append(n, typeof r == `string` ? r : r.name);
  return t;
}
function Ft(e) {
  let t = new FormData();
  for (let [n, r] of e.entries()) t.append(n, r);
  return t;
}
function It(e, t, n, r = !1, i = !1) {
  let a = {},
    o = null,
    s,
    c = !1,
    l = {},
    u = n && Q(n[1]) ? n[1].error : void 0;
  return (
    e.forEach((n) => {
      if (!(n.route.id in t)) return;
      let d = n.route.id,
        f = t[d];
      if ((h(!Yt(f), `Cannot handle redirect results in processLoaderData`), Q(f))) {
        let t = f.error;
        if ((u !== void 0 && ((t = u), (u = void 0)), (o ||= {}), i)) o[d] = t;
        else {
          let n = Bt(e, d);
          o[n.route.id] ?? (o[n.route.id] = t);
        }
        r || (a[d] = $e),
          c || ((c = !0), (s = ke(f.error) ? f.error.status : 500)),
          f.headers && (l[d] = f.headers);
      } else
        (a[d] = f.data),
          f.statusCode && f.statusCode !== 200 && !c && (s = f.statusCode),
          f.headers && (l[d] = f.headers);
    }),
    u !== void 0 && n && ((o = { [n[0]]: u }), n[2] && (a[n[2]] = void 0)),
    { loaderData: a, errors: o, statusCode: s || 200, loaderHeaders: l }
  );
}
function Lt(e, t, n, r, i, a, o) {
  let { loaderData: s, errors: c } = It(t, n, r);
  return (
    i
      .filter((e) => !e.matches || e.matches.some((e) => e.shouldLoad))
      .forEach((t) => {
        let { key: n, match: r, controller: i } = t;
        if (i && i.signal.aborted) return;
        let s = a[n];
        if ((h(s, `Did not find corresponding fetcher result`), Q(s))) {
          let t = Bt(e.matches, r?.route.id);
          (c && c[t.route.id]) || (c = { ...c, [t.route.id]: s.error }), o.delete(n);
        } else if (Yt(s)) h(!1, `Unhandled fetcher revalidation redirect`);
        else {
          let e = un(s.data);
          o.set(n, e);
        }
      }),
    { loaderData: s, errors: c }
  );
}
function Rt(e, t, n, r) {
  let i = Object.entries(t)
    .filter(([, e]) => e !== $e)
    .reduce((e, [t, n]) => ((e[t] = n), e), {});
  for (let a of n) {
    let n = a.route.id;
    if (
      (!t.hasOwnProperty(n) && e.hasOwnProperty(n) && a.route.loader && (i[n] = e[n]),
      r && r.hasOwnProperty(n))
    )
      break;
  }
  return i;
}
function zt(e) {
  return e ? (Q(e[1]) ? { actionData: {} } : { actionData: { [e[0]]: e[1].data } }) : {};
}
function Bt(e, t) {
  return (
    (t ? e.slice(0, e.findIndex((e) => e.route.id === t) + 1) : [...e])
      .reverse()
      .find((e) => e.route.ErrorBoundary != null || e.route.errorElement != null) || e[0]
  );
}
function Vt(e) {
  let t =
    e.length === 1
      ? e[0]
      : e.find((e) => e.index || !e.path || e.path === `/`) || { id: `__shim-error-route__` };
  return { matches: [{ params: {}, pathname: ``, pathnameBase: ``, route: t }], route: t };
}
function Z(e, { pathname: t, routeId: n, method: r, type: i, message: a } = {}) {
  let o = `Unknown Server Error`,
    s = `Unknown @remix-run/router error`;
  return (
    e === 400
      ? ((o = `Bad Request`),
        r && t && n
          ? (s = `You made a ${r} request to "${t}" but did not provide a \`loader\` for route "${n}", so there is no way to handle the request.`)
          : i === `invalid-body` && (s = `Unable to encode submission body`))
      : e === 403
        ? ((o = `Forbidden`), (s = `Route "${n}" does not match URL "${t}"`))
        : e === 404
          ? ((o = `Not Found`), (s = `No route matches URL "${t}"`))
          : e === 405 &&
            ((o = `Method Not Allowed`),
            r && t && n
              ? (s = `You made a ${r.toUpperCase()} request to "${t}" but did not provide an \`action\` for route "${n}", so there is no way to handle the request.`)
              : r && (s = `Invalid request method "${r.toUpperCase()}"`)),
    new Oe(e || 500, o, Error(s), !0)
  );
}
function Ht(e) {
  let t = Object.entries(e);
  for (let e = t.length - 1; e >= 0; e--) {
    let [n, r] = t[e];
    if (Yt(r)) return { key: n, result: r };
  }
}
function Ut(e) {
  return b({ ...(typeof e == `string` ? x(e) : e), hash: `` });
}
function Wt(e, t) {
  return e.pathname !== t.pathname || e.search !== t.search
    ? !1
    : e.hash === ``
      ? t.hash !== ``
      : e.hash === t.hash || t.hash !== ``;
}
function Gt(e) {
  return new Oe(e.init?.status ?? 500, e.init?.statusText ?? `Internal Server Error`, e.data);
}
function Kt(e) {
  return (
    typeof e == `object` &&
    !!e &&
    Object.entries(e).every(([e, t]) => typeof e == `string` && qt(t))
  );
}
function qt(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `type` in e &&
    `result` in e &&
    (e.type === `data` || e.type === `error`)
  );
}
function Jt(e) {
  return Zt(e.result) && qe.has(e.result.status);
}
function Q(e) {
  return e.type === `error`;
}
function Yt(e) {
  return (e && e.type) === `redirect`;
}
function Xt(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `type` in e &&
    `data` in e &&
    `init` in e &&
    e.type === `DataWithResponseInit`
  );
}
function Zt(e) {
  return (
    e != null &&
    typeof e.status == `number` &&
    typeof e.statusText == `string` &&
    typeof e.headers == `object` &&
    e.body !== void 0
  );
}
function Qt(e) {
  return qe.has(e);
}
function $t(e) {
  return Zt(e) && Qt(e.status) && e.headers.has(`Location`);
}
function en(e) {
  return Ke.has(e.toUpperCase());
}
function $(e) {
  return We.has(e.toUpperCase());
}
function tn(e) {
  return new URLSearchParams(e).getAll(`index`).some((e) => e === ``);
}
function nn(e, t) {
  let n = typeof t == `string` ? x(t).search : t.search;
  if (e[e.length - 1].route.index && tn(n || ``)) return e[e.length - 1];
  let r = be(e);
  return r[r.length - 1];
}
function rn(e, t, n) {
  return {
    url: je(e.createURL(t), t),
    pattern: n ? Ae(n) : ``,
    params: n?.[0]?.params ? { ...n[0].params } : {},
  };
}
function an(e) {
  let { formMethod: t, formAction: n, formEncType: r, text: i, formData: a, json: o } = e;
  if (t && n && r) {
    if (i != null)
      return {
        formMethod: t,
        formAction: n,
        formEncType: r,
        formData: void 0,
        json: void 0,
        text: i,
      };
    if (a != null)
      return {
        formMethod: t,
        formAction: n,
        formEncType: r,
        formData: a,
        json: void 0,
        text: void 0,
      };
    if (o !== void 0)
      return {
        formMethod: t,
        formAction: n,
        formEncType: r,
        formData: void 0,
        json: o,
        text: void 0,
      };
  }
}
function on(e, t, n, r) {
  return r
    ? {
        state: `loading`,
        location: e,
        matches: t,
        historyAction: n,
        formMethod: r.formMethod,
        formAction: r.formAction,
        formEncType: r.formEncType,
        formData: r.formData,
        json: r.json,
        text: r.text,
      }
    : {
        state: `loading`,
        location: e,
        matches: t,
        historyAction: n,
        formMethod: void 0,
        formAction: void 0,
        formEncType: void 0,
        formData: void 0,
        json: void 0,
        text: void 0,
      };
}
function sn(e, t, n, r) {
  return {
    state: `submitting`,
    location: e,
    matches: t,
    historyAction: n,
    formMethod: r.formMethod,
    formAction: r.formAction,
    formEncType: r.formEncType,
    formData: r.formData,
    json: r.json,
    text: r.text,
  };
}
function cn(e, t) {
  return e
    ? {
        state: `loading`,
        formMethod: e.formMethod,
        formAction: e.formAction,
        formEncType: e.formEncType,
        formData: e.formData,
        json: e.json,
        text: e.text,
        data: t,
      }
    : {
        state: `loading`,
        formMethod: void 0,
        formAction: void 0,
        formEncType: void 0,
        formData: void 0,
        json: void 0,
        text: void 0,
        data: t,
      };
}
function ln(e, t) {
  return {
    state: `submitting`,
    formMethod: e.formMethod,
    formAction: e.formAction,
    formEncType: e.formEncType,
    formData: e.formData,
    json: e.json,
    text: e.text,
    data: t ? t.data : void 0,
  };
}
function un(e) {
  return {
    state: `idle`,
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0,
    data: e,
  };
}
function dn(e, t) {
  try {
    let n = e.sessionStorage.getItem(Qe);
    if (n) {
      let e = JSON.parse(n);
      for (let [n, r] of Object.entries(e || {}))
        r && Array.isArray(r) && t.set(n, new Set(r || []));
    }
  } catch {}
}
function fn(e, t) {
  if (t.size > 0) {
    let n = {};
    for (let [e, r] of t) n[e] = [...r];
    try {
      e.sessionStorage.setItem(Qe, JSON.stringify(n));
    } catch (e) {
      g(!1, `Failed to save applied view transitions in sessionStorage (${e}).`);
    }
  }
}
function pn() {
  let e,
    t,
    n = new Promise((r, i) => {
      (e = async (e) => {
        r(e);
        try {
          await n;
        } catch {}
      }),
        (t = async (e) => {
          i(e);
          try {
            await n;
          } catch {}
        });
    });
  return { promise: n, resolve: e, reject: t };
}
var mn = `REACT_ROUTER_ERROR`,
  hn = `REDIRECT`,
  gn = `ROUTE_ERROR_RESPONSE`;
function _n(e) {
  if (e.startsWith(`${mn}:${hn}:{`))
    try {
      let t = JSON.parse(e.slice(28));
      if (
        typeof t == `object` &&
        t &&
        typeof t.status == `number` &&
        typeof t.statusText == `string` &&
        typeof t.location == `string` &&
        typeof t.reloadDocument == `boolean` &&
        typeof t.replace == `boolean`
      )
        return t;
    } catch {}
}
function vn(e) {
  if (e.startsWith(`${mn}:${gn}:{`))
    try {
      let t = JSON.parse(e.slice(40));
      if (
        typeof t == `object` &&
        t &&
        typeof t.status == `number` &&
        typeof t.statusText == `string`
      )
        return new Oe(t.status, t.statusText, t.data);
    } catch {}
}
function yn(e, { relative: t } = {}) {
  h(bn(), `useHref() may be used only in the context of a <Router> component.`);
  let { basename: n, navigator: r } = w.useContext(i),
    { hash: a, pathname: o, search: s } = kn(e, { relative: t }),
    c = o;
  return (
    n !== `/` && (c = o === `/` ? n : W([n, o])), r.createHref({ pathname: c, search: s, hash: a })
  );
}
function bn() {
  return w.useContext(r) != null;
}
function xn() {
  return (
    h(bn(), `useLocation() may be used only in the context of a <Router> component.`),
    w.useContext(r).location
  );
}
function Sn() {
  return w.useContext(r).navigationType;
}
var Cn = `You should call navigate() in a React.useEffect(), not when your component is first rendered.`;
function wn() {
  let { isDataRoute: e } = w.useContext(s);
  return e ? qn() : Tn();
}
function Tn() {
  h(bn(), `useNavigate() may be used only in the context of a <Router> component.`);
  let e = w.useContext(n),
    { basename: t, navigator: r } = w.useContext(i),
    { matches: a } = w.useContext(s),
    { pathname: o } = xn(),
    c = JSON.stringify(U(a)),
    l = w.useRef(!1);
  return (
    w.useLayoutEffect(() => {
      l.current = !0;
    }),
    w.useCallback(
      (n, i = {}) => {
        if ((g(l.current, Cn), !l.current)) return;
        if (typeof n == `number`) {
          r.go(n);
          return;
        }
        let a = xe(n, JSON.parse(c), o, i.relative === `path`);
        e == null && t !== `/` && (a.pathname = a.pathname === `/` ? t : W([t, a.pathname])),
          (i.replace ? r.replace : r.push)(a, i.state, i);
      },
      [t, r, c, o, e],
    )
  );
}
var En = w.createContext(null);
function Dn(e) {
  let t = w.useContext(s).outlet;
  return w.useMemo(() => t && w.createElement(En.Provider, { value: e }, t), [t, e]);
}
function On() {
  let { matches: e } = w.useContext(s);
  return e[e.length - 1]?.params ?? {};
}
function kn(e, { relative: t } = {}) {
  let { matches: n } = w.useContext(s),
    { pathname: r } = xn(),
    i = JSON.stringify(U(n));
  return w.useMemo(() => xe(e, JSON.parse(i), r, t === `path`), [e, i, r, t]);
}
function An(e, t, n) {
  h(bn(), `useRoutes() may be used only in the context of a <Router> component.`);
  let { navigator: a } = w.useContext(i),
    { matches: o } = w.useContext(s),
    c = o[o.length - 1],
    l = c ? c.params : {};
  c && c.pathname;
  let u = c ? c.pathnameBase : `/`;
  c && c.route;
  let d = xn(),
    f;
  if (t) {
    let e = typeof t == `string` ? x(t) : t;
    h(
      u === `/` || e.pathname?.startsWith(u),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${u}" but pathname "${e.pathname}" was given in the \`location\` prop.`,
    ),
      (f = e);
  } else f = d;
  let p = f.pathname || `/`,
    m = p;
  if (u !== `/`) {
    let e = u.replace(/^\//, ``).split(`/`);
    m = `/` + p.replace(/^\//, ``).split(`/`).slice(e.length).join(`/`);
  }
  let g =
      n && n.state.matches.length
        ? n.state.matches.map((e) => Object.assign(e, { route: n.manifest[e.route.id] || e.route }))
        : P(e, { pathname: m }),
    _ = Ln(
      g &&
        g.map((e) =>
          Object.assign({}, e, {
            params: Object.assign({}, l, e.params),
            pathname: W([
              u,
              a.encodeLocation
                ? a.encodeLocation(
                    e.pathname.replace(/%/g, `%25`).replace(/\?/g, `%3F`).replace(/#/g, `%23`),
                  ).pathname
                : e.pathname,
            ]),
            pathnameBase:
              e.pathnameBase === `/`
                ? u
                : W([
                    u,
                    a.encodeLocation
                      ? a.encodeLocation(
                          e.pathnameBase
                            .replace(/%/g, `%25`)
                            .replace(/\?/g, `%3F`)
                            .replace(/#/g, `%23`),
                        ).pathname
                      : e.pathnameBase,
                  ]),
          }),
        ),
      o,
      n,
    );
  return t && _
    ? w.createElement(
        r.Provider,
        {
          value: {
            location: {
              pathname: `/`,
              search: ``,
              hash: ``,
              state: null,
              key: `default`,
              mask: void 0,
              ...f,
            },
            navigationType: `POP`,
          },
        },
        _,
      )
    : _;
}
function jn() {
  let e = Kn(),
    t = ke(e) ? `${e.status} ${e.statusText}` : e instanceof Error ? e.message : JSON.stringify(e),
    n = e instanceof Error ? e.stack : null;
  return w.createElement(
    w.Fragment,
    null,
    w.createElement(`h2`, null, `Unexpected Application Error!`),
    w.createElement(`h3`, { style: { fontStyle: `italic` } }, t),
    n
      ? w.createElement(
          `pre`,
          { style: { padding: `0.5rem`, backgroundColor: `rgba(200,200,200, 0.5)` } },
          n,
        )
      : null,
    null,
  );
}
var Mn = w.createElement(jn, null),
  Nn = class extends w.Component {
    constructor(e) {
      super(e),
        (this.state = { location: e.location, revalidation: e.revalidation, error: e.error });
    }
    static contextType = c;
    static getDerivedStateFromError(e) {
      return { error: e };
    }
    static getDerivedStateFromProps(e, t) {
      return t.location !== e.location || (t.revalidation !== `idle` && e.revalidation === `idle`)
        ? { error: e.error, location: e.location, revalidation: e.revalidation }
        : {
            error: e.error === void 0 ? t.error : e.error,
            location: t.location,
            revalidation: e.revalidation || t.revalidation,
          };
    }
    componentDidCatch(e, t) {
      this.props.onError
        ? this.props.onError(e, t)
        : console.error(`React Router caught the following error during render`, e);
    }
    render() {
      let e = this.state.error;
      if (
        this.context &&
        typeof e == `object` &&
        e &&
        `digest` in e &&
        typeof e.digest == `string`
      ) {
        let t = vn(e.digest);
        t && (e = t);
      }
      let t =
        e === void 0
          ? this.props.children
          : w.createElement(
              s.Provider,
              { value: this.props.routeContext },
              w.createElement(a.Provider, { value: e, children: this.props.component }),
            );
      return this.context ? w.createElement(Fn, { error: e }, t) : t;
    }
  },
  Pn = new WeakMap();
function Fn({ children: e, error: t }) {
  let { basename: n } = w.useContext(i);
  if (typeof t == `object` && t && `digest` in t && typeof t.digest == `string`) {
    let e = _n(t.digest);
    if (e) {
      let r = Pn.get(t);
      if (r) throw r;
      let i = K(e.location, n),
        a = i.absoluteURL || i.to;
      if (jt(a)) throw Error(`Invalid redirect location`);
      if (G && !Pn.get(t)) {
        if (i.isExternal || e.reloadDocument) window.location.href = a;
        else {
          let n = Promise.resolve().then(() =>
            window.__reactRouterDataRouter.navigate(i.to, { replace: e.replace }),
          );
          throw (Pn.set(t, n), n);
        }
      }
      return w.createElement(`meta`, { httpEquiv: `refresh`, content: `0;url=${a}` });
    }
  }
  return e;
}
function In({ routeContext: e, match: t, children: r }) {
  let i = w.useContext(n);
  return (
    i &&
      i.static &&
      i.staticContext &&
      (t.route.errorElement || t.route.ErrorBoundary) &&
      (i.staticContext._deepestRenderedBoundaryId = t.route.id),
    w.createElement(s.Provider, { value: e }, r)
  );
}
function Ln(e, t = [], n) {
  let r = n?.state;
  if (e == null) {
    if (!r) return null;
    if (r.errors) e = r.matches;
    else if (t.length === 0 && !r.initialized && r.matches.length > 0) e = r.matches;
    else return null;
  }
  let i = e,
    a = r?.errors;
  if (a != null) {
    let e = i.findIndex((e) => e.route.id && a?.[e.route.id] !== void 0);
    h(
      e >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`,
    ),
      (i = i.slice(0, Math.min(i.length, e + 1)));
  }
  let o = !1,
    s = -1;
  if (n && r) {
    o = r.renderFallback;
    for (let e = 0; e < i.length; e++) {
      let t = i[e];
      if (((t.route.HydrateFallback || t.route.hydrateFallbackElement) && (s = e), t.route.id)) {
        let { loaderData: e, errors: a } = r,
          c = t.route.loader && !e.hasOwnProperty(t.route.id) && (!a || a[t.route.id] === void 0);
        if (t.route.lazy || c) {
          n.isStatic && (o = !0), (i = s >= 0 ? i.slice(0, s + 1) : [i[0]]);
          break;
        }
      }
    }
  }
  let c = n?.onError,
    l =
      r && c
        ? (e, t) => {
            c(e, {
              location: r.location,
              params: r.matches?.[0]?.params ?? {},
              pattern: Ae(r.matches),
              errorInfo: t,
            });
          }
        : void 0;
  return i.reduceRight((e, n, c) => {
    let u,
      d = !1,
      f = null,
      p = null;
    r &&
      ((u = a && n.route.id ? a[n.route.id] : void 0),
      (f = n.route.errorElement || Mn),
      o &&
        (s < 0 && c === 0
          ? (Yn(
              `route-fallback`,
              !1,
              "No `HydrateFallback` element provided to render during initial hydration",
            ),
            (d = !0),
            (p = null))
          : s === c && ((d = !0), (p = n.route.hydrateFallbackElement || null))));
    let m = t.concat(i.slice(0, c + 1)),
      h = () => {
        let t;
        return (
          (t = u
            ? f
            : d
              ? p
              : n.route.Component
                ? w.createElement(n.route.Component, null)
                : n.route.element
                  ? n.route.element
                  : e),
          w.createElement(In, {
            match: n,
            routeContext: { outlet: e, matches: m, isDataRoute: r != null },
            children: t,
          })
        );
      };
    return r && (n.route.ErrorBoundary || n.route.errorElement || c === 0)
      ? w.createElement(Nn, {
          location: r.location,
          revalidation: r.revalidation,
          component: f,
          error: u,
          children: h(),
          routeContext: { outlet: null, matches: m, isDataRoute: !0 },
          onError: l,
        })
      : h();
  }, null);
}
function Rn(e) {
  return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function zn(e) {
  let t = w.useContext(n);
  return h(t, Rn(e)), t;
}
function Bn(e) {
  let t = w.useContext(o);
  return h(t, Rn(e)), t;
}
function Vn(e) {
  let t = w.useContext(s);
  return h(t, Rn(e)), t;
}
function Hn(e) {
  let t = Vn(e),
    n = t.matches[t.matches.length - 1];
  return h(n.route.id, `${e} can only be used on routes that contain a unique "id"`), n.route.id;
}
function Un() {
  return Hn(`useRouteId`);
}
function Wn() {
  let e = Bn(`useNavigation`);
  return w.useMemo(() => {
    let { matches: t, historyAction: n, ...r } = e.navigation;
    return r;
  }, [e.navigation]);
}
function Gn() {
  let { matches: e, loaderData: t } = Bn(`useMatches`);
  return w.useMemo(() => e.map((e) => ee(e, t)), [e, t]);
}
function Kn() {
  let e = w.useContext(a),
    t = Bn(`useRouteError`),
    n = Hn(`useRouteError`);
  return e === void 0 ? t.errors?.[n] : e;
}
function qn() {
  let { router: e } = zn(`useNavigate`),
    t = Hn(`useNavigate`),
    n = w.useRef(!1);
  return (
    w.useLayoutEffect(() => {
      n.current = !0;
    }),
    w.useCallback(
      async (r, i = {}) => {
        g(n.current, Cn),
          n.current &&
            (typeof r == `number`
              ? await e.navigate(r)
              : await e.navigate(r, { fromRouteId: t, ...i }));
      },
      [e, t],
    )
  );
}
var Jn = {};
function Yn(e, t, n) {
  !t && !Jn[e] && ((Jn[e] = !0), g(!1, n));
}
export {
  g as A,
  K as C,
  b as D,
  m as E,
  h as O,
  P as S,
  he as T,
  j as _,
  wn as a,
  W as b,
  Dn as c,
  Kn as d,
  Un as f,
  De as g,
  Oe as h,
  Gn as i,
  l as j,
  x as k,
  On as l,
  tt as m,
  bn as n,
  Wn as o,
  An as p,
  xn as r,
  Sn as s,
  yn as t,
  kn as u,
  U as v,
  xe as w,
  de as x,
  Ae as y,
};
//# sourceMappingURL=hooks.js.map
