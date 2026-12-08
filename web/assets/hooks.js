import { r as e } from "./rolldown-runtime.js";
import { S as t } from "./global.js";
import {
  _ as n,
  c as r,
  d as i,
  g as a,
  h as o,
  l as s,
  m as c,
  p as l,
  u,
  v as d,
  y as f,
} from "./EdsViewModeSelect.js";
var p = /^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,
  m = /^[\\/]{2}/;
function h(e, t) {
  return t + e.replace(/\\/g, `/`);
}
var g = `popstate`;
function _(e) {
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
function v(e = {}) {
  function t(e, t) {
    let n = t.state?.masked,
      { pathname: r, search: i, hash: a } = n || e.location;
    return C(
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
    return typeof t == `string` ? t : w(t);
  }
  return E(t, n, null, e);
}
function y(e, t) {
  if (e === !1 || e == null) throw Error(t);
}
function b(e, t) {
  if (!e) {
    typeof console < `u` && console.warn(t);
    try {
      throw Error(t);
    } catch {}
  }
}
function x() {
  return Math.random().toString(36).substring(2, 10);
}
function S(e, t) {
  return {
    usr: e.state,
    key: e.key,
    idx: t,
    masked: e.mask ? { pathname: e.pathname, search: e.search, hash: e.hash } : void 0,
  };
}
function C(e, t, n = null, r, i) {
  return {
    pathname: typeof e == `string` ? e : e.pathname,
    search: ``,
    hash: ``,
    ...(typeof t == `string` ? T(t) : t),
    state: n,
    key: (t && t.key) || r || x(),
    mask: i,
  };
}
function w({ pathname: e = `/`, search: t = ``, hash: n = `` }) {
  return (
    t && t !== `?` && (e += t.charAt(0) === `?` ? t : `?` + t),
    n && n !== `#` && (e += n.charAt(0) === `#` ? n : `#` + n),
    e
  );
}
function T(e) {
  let t = {};
  if (e) {
    let n = e.indexOf(`#`);
    n >= 0 && ((t.hash = e.substring(n)), (e = e.substring(0, n)));
    let r = e.indexOf(`?`);
    r >= 0 && ((t.search = e.substring(r)), (e = e.substring(0, r))), e && (t.pathname = e);
  }
  return t;
}
function E(e, t, n, r = {}) {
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
    (l = e), c && c({ action: s, location: h.location, delta: t });
  }
  function f(e, t) {
    s = `PUSH`;
    let r = _(e) ? e : C(h.location, e, t);
    n && n(r, e), (l = u() + 1);
    let d = S(r, l),
      f = h.createHref(r.mask || r);
    try {
      o.pushState(d, ``, f);
    } catch (e) {
      if (e instanceof DOMException && e.name === `DataCloneError`) throw e;
      i.location.assign(f);
    }
    a && c && c({ action: s, location: h.location, delta: 1 });
  }
  function p(e, t) {
    s = `REPLACE`;
    let r = _(e) ? e : C(h.location, e, t);
    n && n(r, e), (l = u());
    let i = S(r, l),
      d = h.createHref(r.mask || r);
    o.replaceState(i, ``, d), a && c && c({ action: s, location: h.location, delta: 0 });
  }
  function m(e) {
    return ee(i, e);
  }
  let h = {
    get action() {
      return s;
    },
    get location() {
      return e(i, o);
    },
    listen(e) {
      if (c) throw Error(`A history only accepts one active listener`);
      return (
        i.addEventListener(g, d),
        (c = e),
        () => {
          i.removeEventListener(g, d), (c = null);
        }
      );
    },
    createHref(e) {
      return t(i, e);
    },
    createURL: m,
    encodeLocation(e) {
      let t = m(e);
      return { pathname: t.pathname, search: t.search, hash: t.hash };
    },
    push: f,
    replace: p,
    go(e) {
      return o.go(e);
    },
  };
  return h;
}
function ee(e, t, n = !1) {
  let r = `http://localhost`;
  e && (r = e.location.origin === `null` ? e.location.href : e.location.origin),
    y(r, `No window.location.(origin|href) available to create URL`);
  let i = typeof t == `string` ? t : w(t);
  return (i = i.replace(/ $/, `%20`)), !n && m.test(i) && (i = r + i), new URL(i, r);
}
var D = e(t(), 1),
  te = class {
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
  O = class extends Error {},
  k = new Set([
    `lazy`,
    `caseSensitive`,
    `path`,
    `id`,
    `index`,
    `children`,
    `unstable_validateParams`,
  ]);
function A(e) {
  return k.has(e);
}
var j = new Set([
  `lazy`,
  `caseSensitive`,
  `path`,
  `id`,
  `index`,
  `middleware`,
  `children`,
  `unstable_validateParams`,
]);
function M(e) {
  return j.has(e);
}
function ne(e) {
  return e.index === !0;
}
function N(e) {
  let t = {};
  return (
    e.Component && Object.assign(t, { element: D.createElement(e.Component), Component: void 0 }),
    e.HydrateFallback &&
      Object.assign(t, {
        hydrateFallbackElement: D.createElement(e.HydrateFallback),
        HydrateFallback: void 0,
      }),
    e.ErrorBoundary &&
      Object.assign(t, { errorElement: D.createElement(e.ErrorBoundary), ErrorBoundary: void 0 }),
    t
  );
}
function re(e, t = N, n = [], r = {}, i = !1) {
  return e.map((e, a) => {
    let o = [...n, String(a)],
      s = typeof e.id == `string` ? e.id : o.join(`-`);
    if (
      (y(e.index !== !0 || !e.children, `Cannot specify children on an index route`),
      y(
        i || !r[s],
        `Found a route id collision on id "${s}".  Route id's must be globally unique within Data Router usages`,
      ),
      ne(e))
    ) {
      let n = { ...e, id: s };
      return (r[s] = P(n, t(n))), n;
    }
    {
      let n = { ...e, id: s, children: void 0 };
      return (r[s] = P(n, t(n))), e.children && (n.children = re(e.children, t, o, r, i)), n;
    }
  });
}
function P(e, t) {
  return Object.assign(e, {
    ...t,
    ...(typeof t.lazy == `object` && t.lazy != null ? { lazy: { ...e.lazy, ...t.lazy } } : {}),
  });
}
function ie(e, t, n = `/`) {
  return F(e, t, n, !1);
}
function F(e, t, n, r, i) {
  let a = Se((typeof t == `string` ? T(t) : t).pathname || `/`, n);
  if (a == null) return null;
  let o = i ?? I(e),
    s = null,
    c = xe(a);
  for (let e = 0; s == null && e < o.length; ++e) s = _e(o[e], c, r);
  return s;
}
function ae(e, t) {
  let { route: n, pathname: r, params: i } = e;
  return { id: n.id, pathname: r, params: i, loaderData: t[n.id], handle: n.handle };
}
function I(e) {
  let t = oe(e);
  return ce(t), t;
}
function oe(e, t = [], n = [], r = ``, i = !1) {
  let a = (e, a, o = i, s) => {
    let c = {
      relativePath: s === void 0 ? e.path || `` : s,
      caseSensitive: e.caseSensitive === !0,
      childrenIndex: a,
      route: e,
    };
    if (c.relativePath.startsWith(`/`)) {
      if (!c.relativePath.startsWith(r) && o) return;
      y(
        c.relativePath.startsWith(r),
        `Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`,
      ),
        (c.relativePath = c.relativePath.slice(r.length));
    }
    let l = H([r, c.relativePath]),
      u = n.concat(c);
    e.children &&
      e.children.length > 0 &&
      (y(
        e.index !== !0,
        `Index routes must not have child routes. Please remove all child routes from route path "${l}".`,
      ),
      oe(e.children, t, u, l, o)),
      (e.path != null || e.index) &&
        t.push({
          path: l,
          score: z(l, e.index),
          routesMeta: u.map((e, t) => {
            let [n, r] = be(e.relativePath, e.caseSensitive, t === u.length - 1);
            return { ...e, matcher: n, compiledParams: r };
          }),
        });
  };
  return (
    e.forEach((e, t) => {
      if (e.path === `` || !e.path?.includes(`?`)) a(e, t);
      else for (let n of se(e.path)) a(e, t, !0, n);
    }),
    t
  );
}
function se(e) {
  let t = e.split(`/`);
  if (t.length === 0) return [];
  let [n, ...r] = t,
    i = n.endsWith(`?`),
    a = n.replace(/\?$/, ``);
  if (r.length === 0) return i ? [a, ``] : [a];
  let o = se(r.join(`/`)),
    s = [];
  return (
    s.push(...o.map((e) => (e === `` ? a : [a, e].join(`/`)))),
    i && s.push(...o),
    s.map((t) => (e.startsWith(`/`) && t === `` ? `/` : t))
  );
}
function ce(e) {
  e.sort((e, t) =>
    e.score === t.score
      ? ge(
          e.routesMeta.map((e) => e.childrenIndex),
          t.routesMeta.map((e) => e.childrenIndex),
        )
      : t.score - e.score,
  );
}
var le = /^:[\w-]+$/,
  ue = /^:[\w-]+/,
  L = 3.5,
  de = 3,
  fe = 2,
  R = 1,
  pe = 10,
  me = -2,
  he = (e) => e === `*`;
function z(e, t) {
  let n = e.split(`/`),
    r = n.length;
  return (
    n.some(he) && (r += me),
    t && (r += fe),
    n
      .filter((e) => !he(e))
      .reduce((e, t) => e + (le.test(t) ? de : ue.test(t) ? L : t === `` ? R : pe), r)
  );
}
function ge(e, t) {
  return e.length === t.length && e.slice(0, -1).every((e, n) => e === t[n])
    ? e[e.length - 1] - t[t.length - 1]
    : 0;
}
function _e(e, t, n = !1) {
  let { routesMeta: r } = e,
    i = {},
    a = `/`,
    o = [];
  for (let e = 0; e < r.length; ++e) {
    let s = r[e],
      c = e === r.length - 1,
      l = a === `/` ? t : t.slice(a.length) || `/`,
      u = { path: s.relativePath, caseSensitive: s.caseSensitive, end: c },
      d = s.matcher && s.compiledParams ? ye(u, l, s.matcher, s.compiledParams) : ve(u, l),
      f = s.route;
    if (
      (!d &&
        c &&
        n &&
        !r[r.length - 1].route.index &&
        (d = ve({ path: s.relativePath, caseSensitive: s.caseSensitive, end: !1 }, l)),
      !d)
    )
      return null;
    Object.assign(i, d.params),
      o.push({
        params: i,
        pathname: H([a, d.pathname]),
        pathnameBase: je(H([a, d.pathnameBase])),
        route: f,
      }),
      d.pathnameBase !== `/` && (a = H([a, d.pathnameBase]));
  }
  return o;
}
function ve(e, t) {
  typeof e == `string` && (e = { path: e, caseSensitive: !1, end: !0 });
  let [n, r] = be(e.path, e.caseSensitive, e.end);
  return ye(e, t, n, r);
}
function ye(e, t, n, r) {
  let i = t.match(n);
  if (!i) return null;
  let a = i[0],
    o = Ae(a, 1),
    s = i.slice(1);
  return {
    params: r.reduce((e, { paramName: t, isOptional: n }, r) => {
      if (t === `*`) {
        let e = s[r] || ``;
        o = Ae(a.slice(0, a.length - e.length), 1);
      }
      let i = s[r];
      return (e[t] = n && !i ? void 0 : (i || ``).replace(/%2F/g, `/`)), e;
    }, {}),
    pathname: a,
    pathnameBase: o,
    pattern: e,
  };
}
function be(e, t = !1, n = !0) {
  b(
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
        .replace(/\/((?:[^/?()[\]*^\\]|\\.)+)\?(?=\/|$|\()/g, `(?:/$1)?`);
  return (
    e.endsWith(`*`)
      ? (r.push({ paramName: `*` }), (i += e === `*` || e === `/*` ? `(.*)$` : `(?:\\/(.+)|\\/*)$`))
      : n
        ? (i += `\\/*$`)
        : e !== `` && e !== `/` && (i += `(?:(?=\\/|$))`),
    [new RegExp(i, t ? void 0 : `i`), r]
  );
}
function xe(e) {
  try {
    return e
      .split(`/`)
      .map((e) => decodeURIComponent(e).replace(/\//g, `%2F`))
      .join(`/`);
  } catch (t) {
    return (
      b(
        !1,
        `The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`,
      ),
      e
    );
  }
}
function Se(e, t) {
  if (t === `/`) return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
  let n = t.endsWith(`/`) ? t.length - 1 : t.length,
    r = e.charAt(n);
  return r && r !== `/` ? null : e.slice(n) || `/`;
}
function B({ basename: e, pathname: t }) {
  return t === `/` ? e : H([e, t]);
}
var Ce = (e) => p.test(e);
function we(e, t = `/`) {
  let { pathname: n, search: r = ``, hash: i = `` } = typeof e == `string` ? T(e) : e,
    a;
  return (
    n
      ? ((n = ke(n)),
        (a = n.startsWith(`/`) || n.startsWith(`\\`) ? Te(n.substring(1), `/`) : Te(n, t)))
      : (a = t),
    { pathname: a, search: Me(r), hash: Ne(i) }
  );
}
function Te(e, t) {
  let n = Ae(t).split(`/`);
  return (
    e.split(`/`).forEach((e) => {
      e === `..` ? n.length > 1 && n.pop() : e !== `.` && n.push(e);
    }),
    n.length > 1 ? n.join(`/`) : `/`
  );
}
function Ee(e, t, n, r) {
  return `Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function De(e) {
  return e.filter((e, t) => t === 0 || (e.route.path && e.route.path.length > 0));
}
function V(e) {
  let t = De(e);
  return t.map((e, n) => (n === t.length - 1 ? e.pathname : e.pathnameBase));
}
function Oe(e, t, n, r = !1) {
  let i;
  typeof e == `string`
    ? (i = T(e))
    : ((i = { ...e }),
      y(!i.pathname || !i.pathname.includes(`?`), Ee(`?`, `pathname`, `search`, i)),
      y(!i.pathname || !i.pathname.includes(`#`), Ee(`#`, `pathname`, `hash`, i)),
      y(!i.search || !i.search.includes(`#`), Ee(`#`, `search`, `hash`, i)));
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
  let c = we(i, s),
    l = o && o !== `/` && o.endsWith(`/`),
    u = (a || o === `.`) && n.endsWith(`/`);
  return !c.pathname.endsWith(`/`) && (l || u) && (c.pathname += `/`), c;
}
var ke = (e) => e.replace(/[\\/]{2,}/g, `/`),
  H = (e) => ke(e.join(`/`));
function Ae(e, t = 0) {
  let n = e.length;
  for (; n > t && e.charCodeAt(n - 1) === 47; ) n--;
  return n === e.length ? e : e.slice(0, n);
}
var je = (e) => Ae(e).replace(/^\/*/, `/`),
  Me = (e) => (!e || e === `?` ? `` : e.startsWith(`?`) ? e : `?` + e),
  Ne = (e) => (!e || e === `#` ? `` : e.startsWith(`#`) ? e : `#` + e),
  Pe = [`EvalError`, `RangeError`, `ReferenceError`, `SyntaxError`, `TypeError`, `URIError`],
  U = class {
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
function Fe(e) {
  return (
    e != null &&
    typeof e.status == `number` &&
    typeof e.statusText == `string` &&
    typeof e.internal == `boolean` &&
    `data` in e
  );
}
function W(e) {
  return H(e.map((e) => e.route.path).filter(Boolean)) || `/`;
}
function Ie(e, t) {
  let n = new URL(typeof e == `string` || e instanceof URL ? e : e.url),
    r = typeof t == `string` ? T(t) : t;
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
var Le =
  typeof window < `u` && window.document !== void 0 && window.document.createElement !== void 0;
function G(e, t) {
  let n = e;
  if (typeof n != `string` || !p.test(n)) return { absoluteURL: void 0, isExternal: !1, to: n };
  let r = n,
    i = !1;
  if (Le)
    try {
      let e = new URL(window.location.href),
        r = m.test(n) ? new URL(h(n, e.protocol)) : new URL(n),
        a = Se(r.pathname, t);
      r.origin === e.origin && a != null ? (n = a + r.search + r.hash) : (i = !0);
    } catch {
      b(
        !1,
        `<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`,
      );
    }
  return { absoluteURL: r, isExternal: i, to: n };
}
var K = Symbol(`Uninstrumented`),
  Re = new WeakMap();
function ze(e, t) {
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
    r.lazy = async (...t) => q(await J(n.lazy, void 0, () => e(...t), Y));
  }
  if (typeof t.lazy == `object`) {
    let e = t.lazy;
    if (typeof e.middleware == `function` && n[`lazy.middleware`].length > 0) {
      let t = e.middleware;
      r.lazy = Object.assign(r.lazy || {}, {
        middleware: async (...e) => q(await J(n[`lazy.middleware`], void 0, () => t(...e), Y)),
      });
    }
    if (typeof e.loader == `function` && n[`lazy.loader`].length > 0) {
      let t = e.loader;
      r.lazy = Object.assign(r.lazy || {}, {
        loader: async (...e) => q(await J(n[`lazy.loader`], void 0, () => t(...e), Y)),
      });
    }
    if (typeof e.action == `function` && n[`lazy.action`].length > 0) {
      let t = e.action;
      r.lazy = Object.assign(r.lazy || {}, {
        action: async (...e) => q(await J(n[`lazy.action`], void 0, () => t(...e), Y)),
      });
    }
  }
  if (typeof t.loader == `function` && n.loader.length > 0) {
    let e = Ve(t.loader),
      i = async (...t) => q(await J(n.loader, Ge(t[0]), () => e(...t), Y));
    e.hydrate === !0 && (i.hydrate = !0), He(i, e), (r.loader = i);
  }
  if (typeof t.action == `function` && n.action.length > 0) {
    let e = Ve(t.action),
      i = async (...t) => q(await J(n.action, Ge(t[0]), () => e(...t), Y));
    He(i, e), (r.action = i);
  }
  return (
    t.middleware &&
      t.middleware.length > 0 &&
      n.middleware.length > 0 &&
      (r.middleware = t.middleware.map((e) => {
        let t = Ve(e),
          r = async (...e) => q(await J(n.middleware, Ge(e[0]), () => t(...e), Y));
        return He(r, t), r;
      })),
    r
  );
}
function Be(e, t) {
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
    let t = Ve(e.navigate),
      r = async (...r) => {
        let [i, a] = r,
          o,
          s = {
            to: typeof i == `number` || typeof i == `string` ? i : i ? w(i) : `.`,
            ...Ke(e, a ?? {}),
          };
        return q(
          await J(
            n.navigate,
            s,
            async () => {
              if (typeof i == `number`) return await t(...r);
              let n = Ue(e, (e) => {
                o = e;
              });
              try {
                return await t(...r);
              } finally {
                n();
              }
            },
            (e) => ({ ...Y(e), meta: o }),
          ),
        );
      };
    He(r, t), (e.navigate = r);
  }
  if (n.fetch.length > 0) {
    let t = Ve(e.fetch),
      r = async (...r) => {
        let [i, a, o, s] = r,
          c;
        return q(
          await J(
            n.fetch,
            { href: o ?? `.`, fetcherKey: i, ...Ke(e, s ?? {}) },
            async () => {
              let n = Ue(e, (e) => {
                c = e;
              });
              try {
                return await t(...r);
              } finally {
                n();
              }
            },
            (e) => ({ ...Y(e), meta: c }),
          ),
        );
      };
    He(r, t), (e.fetch = r);
  }
  return e;
}
function Ve(e) {
  return e[K] ?? e;
}
function He(e, t) {
  e[K] = t;
}
function Ue(e, t) {
  return (
    Re.set(e, t),
    () => {
      Re.get(e) === t && Re.delete(e);
    }
  );
}
function We(e) {
  let t = Re.get(e);
  return Re.delete(e), t;
}
function q(e) {
  if (e.type === `error`) throw e.value;
  return e.value;
}
async function J(e, t, n, r, i = { result: null, innerResult: null }, a = e.length - 1) {
  let o = e[a];
  if (o) {
    let s,
      c = async () => (
        s
          ? console.error(`You cannot call instrumented handlers more than once`)
          : (s = J(e, t, n, r, i, a - 1)),
        await s,
        y(i.innerResult, `Expected an inner result`),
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
function Y(e) {
  return e.type === `error` && e.value instanceof Error
    ? { status: `error`, error: e.value }
    : { status: `success`, error: void 0 };
}
function Ge(e) {
  let { request: t, context: n, params: r } = e;
  return { ...e, request: qe(t), params: { ...r }, context: Je(n) };
}
function Ke(e, t) {
  return {
    currentUrl: w(e.state.location),
    ...(`formMethod` in t ? { formMethod: t.formMethod } : {}),
    ...(`formEncType` in t ? { formEncType: t.formEncType } : {}),
    ...(`formData` in t ? { formData: t.formData } : {}),
    ...(`body` in t ? { body: t.body } : {}),
  };
}
function qe(e) {
  return { method: e.method, url: e.url, headers: { get: (...t) => e.headers.get(...t) } };
}
function Je(e) {
  return { get: (t) => e.get(t) };
}
var Ye = class {
    #e = [];
    #t = [];
    #n;
    #r = 0;
    constructor(e) {
      this.#n = e;
    }
    update(e) {
      (this.#e = e),
        (this.#t = I(e)),
        (this.#r = this.#t.reduce((e, t) => e + t.routesMeta.length, 0));
    }
    get matchCost() {
      return this.#r;
    }
    match(e, t = !1) {
      return F(this.#e, e, this.#n, t, this.#t);
    }
  },
  Xe = new URL(`http://localhost`);
function Ze(e) {
  if (e.createURL) return e.createURL(`/`);
  try {
    return new URL(e.createHref(`/`), Xe);
  } catch {
    return Xe;
  }
}
function Qe(e, t) {
  return (
    e.origin === t.origin &&
    (e.origin !== `null` || (e.protocol === t.protocol && e.host === t.host))
  );
}
function $e(e, t) {
  if (e.startsWith(`//`)) return !0;
  let n = t.protocol.toLowerCase();
  return e.toLowerCase().startsWith(n) ? t.host === `` || e.slice(n.length).startsWith(`//`) : !1;
}
function et(e, t, n, r) {
  let i = null;
  try {
    i = e == null ? null : new URL(e, n);
  } catch {}
  let a = new URL(t, n),
    o = i != null && !Qe(i, n),
    s = !Qe(a, n);
  if (r === `reject`) {
    if (o || s) throw Error(`External navigation is not allowed`);
  } else if (s && (i == null || !$e(e, i) || !Qe(i, a)))
    throw Error(`External navigation is not allowed`);
}
var tt = [`POST`, `PUT`, `PATCH`, `DELETE`],
  nt = new Set(tt),
  rt = [`GET`, ...tt],
  it = new Set(rt),
  at = new Set([301, 302, 303, 307, 308]),
  ot = new Set([307, 308]),
  st = {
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
  ct = {
    state: `idle`,
    data: void 0,
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0,
  },
  lt = { state: `unblocked`, proceed: void 0, reset: void 0, location: void 0 },
  ut = `remix-router-transitions`,
  dt = Symbol(`ResetLoaderData`);
function ft(e, t) {
  return e.unstable_routePatternMatching
    ? (y(
        void 0,
        `You must call unstable_preloadRoutePattern() from "react-router/route-pattern" before enabling future.unstable_routePatternMatching.`,
      ),
      new (void 0)(t))
    : new Ye(t);
}
var pt = class {
    #e;
    #t;
    #n;
    constructor(e, t) {
      (this.#e = e), (this.#n = t), this.#n.update(e);
    }
    get stableRoutes() {
      return this.#e;
    }
    get activeRoutes() {
      return this.#t ?? this.#e;
    }
    get hasHMRRoutes() {
      return this.#t != null;
    }
    setRoutes(e) {
      (this.#e = e), this.#t || this.#n.update(e);
    }
    setHmrRoutes(e) {
      (this.#t = e), this.#n.update(e);
    }
    commitHmrRoutes() {
      this.#t && ((this.#e = this.#t), (this.#t = void 0), this.#n.update(this.#e));
    }
  },
  mt = new WeakMap();
function ht(e) {
  let t = e.window ? e.window : typeof window < `u` ? window : void 0,
    n = t !== void 0 && t.document !== void 0 && t.document.createElement !== void 0;
  y(e.routes.length > 0, `You must provide a non-empty routes array to createRouter`);
  let r = e.hydrationRouteProperties || [],
    i = e.mapRouteProperties,
    a = i || (() => ({}));
  if (e.instrumentations) {
    let t = e.instrumentations;
    a = (e) => ({ ...i?.(e), ...ze(t.map((e) => e.route).filter(Boolean), e) });
  }
  let o = { ...e.future },
    s = e.basename || `/`;
  s.startsWith(`/`) || (s = `/${s}`);
  let c = ft(o, s),
    l = {},
    u = new pt(re(e.routes, a, void 0, l), c),
    d = e.dataStrategy || Mt,
    f = null,
    p = new Set(),
    h = null,
    g = null,
    _ = null,
    v = e.hydrationData != null,
    x = c.match(e.history.location),
    S = !1,
    E = null,
    D,
    k;
  if (x == null && !e.patchRoutesOnNavigation) {
    let t = X(404, { pathname: e.history.location.pathname }),
      { matches: n, route: r } = tn(u.activeRoutes);
    (D = !0), (k = !D), (x = n), (E = { [r.id]: t });
  } else if (
    (x && !e.hydrationData && nt(x, e.history.location.pathname).active && (x = null), !x)
  ) {
    (D = !1), (k = !D), (x = []);
    let t = nt(null, e.history.location.pathname);
    t.active && t.matches && ((S = !0), (x = t.matches));
  } else if (x.some((e) => e.route.lazy)) (D = !1), (k = !D);
  else if (!x.some((e) => bt(e.route))) (D = !0), (k = !D);
  else {
    let t = e.hydrationData ? e.hydrationData.loaderData : null,
      n = e.hydrationData ? e.hydrationData.errors : null,
      r = x;
    if (n) {
      let e = x.findIndex((e) => n[e.route.id] !== void 0);
      r = r.slice(0, e + 1);
    }
    (k = !1),
      (D = !0),
      r.forEach((e) => {
        let r = xt(e.route, t, n);
        (k ||= r.renderFallback), (D &&= !r.shouldLoad);
      });
  }
  let A,
    j = {
      historyAction: e.history.action,
      location: e.history.location,
      matches: x,
      initialized: D,
      renderFallback: k,
      navigation: st,
      restoreScrollPosition: e.hydrationData == null && null,
      preventScrollReset: !1,
      revalidation: `idle`,
      loaderData: (e.hydrationData && e.hydrationData.loaderData) || {},
      actionData: (e.hydrationData && e.hydrationData.actionData) || null,
      errors: (e.hydrationData && e.hydrationData.errors) || E,
      fetchers: new Map(),
      blockers: new Map(),
    },
    M = `POP`,
    ne = 0,
    N,
    P = null,
    ie = !1,
    F,
    I = !1,
    oe = new Map(),
    se = null,
    ce = !1,
    le = !1,
    ue = new Set(),
    L = new Map(),
    de = 0,
    fe = -1,
    R = new Map(),
    pe = new Set(),
    me = new Map(),
    he = new Map(),
    z = new Set(),
    ge = new Map(),
    _e,
    ve = null;
  function ye() {
    if (
      ((f = e.history.listen(({ action: t, location: n, delta: r }) => {
        if (_e) {
          _e(), (_e = void 0);
          return;
        }
        b(
          ge.size === 0 || r != null,
          "You are trying to use a blocker on a POP navigation to a location that was not created by @remix-run/router. This will fail silently in production. This can happen if you are navigating outside the router via `window.history.pushState`/`window.location.hash` instead of using router navigation APIs.  This can also happen if you are using createHashRouter and the user manually changes the URL.",
        );
        let i = Ye({ currentLocation: j.location, nextLocation: n, historyAction: t });
        if (i && r != null) {
          let t = new Promise((e) => {
            _e = e;
          });
          e.history.go(r * -1),
            Je(i, {
              state: `blocked`,
              location: n,
              proceed() {
                Je(i, { state: `proceeding`, proceed: void 0, reset: void 0, location: n }),
                  t.then(() => e.history.go(r));
              },
              reset() {
                let e = new Map(j.blockers);
                e.set(i, lt), B({ blockers: e });
              },
            }),
            P?.resolve(),
            (P = null);
        } else return o.unstable_customRouteDiscovery && (ne += r || 0), V(t, n);
      })),
      n)
    ) {
      wn(t, oe);
      let e = () => Tn(t, oe);
      t.addEventListener(`pagehide`, e), (se = () => t.removeEventListener(`pagehide`, e));
    }
    return j.initialized || V(`POP`, j.location, { initialHydration: !0 }), A;
  }
  function be() {
    f && f(),
      se && se(),
      p.clear(),
      F && F.abort(),
      j.fetchers.forEach((e, t) => He(j.fetchers, t)),
      j.blockers.forEach((e, t) => qe(t));
  }
  function xe(e) {
    return p.add(e), () => p.delete(e);
  }
  function B(e, t = {}) {
    let n = e.errors ?? null,
      r = n ? mt.get(n) : void 0;
    r !== void 0 && (n = r),
      (e.errors !== void 0 || e.initialized) &&
        (j.errors && mt.delete(j.errors), e.errors && mt.set(e.errors, n)),
      (e.matches &&= e.matches.map((e) => {
        let t = l[e.route.id],
          n = e.route;
        return n.element !== t.element ||
          n.errorElement !== t.errorElement ||
          n.hydrateFallbackElement !== t.hydrateFallbackElement
          ? { ...e, route: t }
          : e;
      })),
      (j = { ...j, ...e });
    let i = [],
      a = [];
    j.fetchers.forEach((e, t) => {
      e.state === `idle` && (z.has(t) ? i.push(t) : a.push(t));
    }),
      z.forEach((e) => {
        !j.fetchers.has(e) && !L.has(e) && i.push(e);
      }),
      [...p].forEach((e) =>
        e(j, {
          deletedFetchers: i,
          newErrors: n,
          viewTransitionOpts: t.viewTransitionOpts,
          flushSync: t.flushSync === !0,
        }),
      ),
      i.forEach((e) => He(j.fetchers, e)),
      a.forEach((e) => j.fetchers.delete(e));
  }
  function we(t, n, { flushSync: r } = {}) {
    let i =
        j.actionData != null &&
        j.navigation.formMethod != null &&
        Q(j.navigation.formMethod) &&
        j.navigation.state === `loading` &&
        t.state?._isRedirect !== !0,
      a;
    a = n.actionData
      ? Object.keys(n.actionData).length > 0
        ? n.actionData
        : null
      : i
        ? j.actionData
        : null;
    let o = n.loaderData ? Qt(j.loaderData, n.loaderData, n.matches || [], n.errors) : j.loaderData,
      s = j.blockers;
    s.size > 0 && !ce && ((s = new Map(s)), s.forEach((e, t) => s.set(t, lt)));
    let c = !ce && tt(t, n.matches || j.matches),
      l =
        ie === !0 ||
        (j.navigation.formMethod != null &&
          Q(j.navigation.formMethod) &&
          t.state?._isRedirect !== !0);
    u.commitHmrRoutes(),
      ce ||
        M === `POP` ||
        (M === `PUSH`
          ? e.history.push(t, t.state)
          : M === `REPLACE` && e.history.replace(t, t.state));
    let d;
    if (M === `POP` && !ce && t !== j.location) {
      let e = oe.get(j.location.pathname);
      e && e.has(t.pathname)
        ? (d = { currentLocation: j.location, nextLocation: t })
        : oe.has(t.pathname) && (d = { currentLocation: t, nextLocation: j.location });
    } else if (I) {
      let e = oe.get(j.location.pathname);
      e ? e.add(t.pathname) : ((e = new Set([t.pathname])), oe.set(j.location.pathname, e)),
        (d = { currentLocation: j.location, nextLocation: t });
    }
    B(
      {
        ...n,
        actionData: a,
        loaderData: o,
        historyAction: M,
        location: t,
        initialized: !0,
        renderFallback: !1,
        navigation: st,
        revalidation: `idle`,
        restoreScrollPosition: c,
        preventScrollReset: l,
        blockers: s,
      },
      { viewTransitionOpts: d, flushSync: r === !0 },
    ),
      Te(),
      P?.resolve(),
      (P = null),
      ve?.resolve(),
      (ve = null);
  }
  function Te() {
    (ne = 0), (M = `POP`), (ie = !1), (I = !1), (ce = !1), (le = R.size > 0);
  }
  async function Ee(t, n) {
    if ((N && (await N), P?.resolve(), (P = null), typeof t == `number`)) {
      P ||= En();
      let n = P.promise;
      return e.history.go(t), n;
    }
    let r = We(A),
      {
        path: i,
        submission: a,
        error: o,
      } = vt(!1, _t(j.location, j.matches, s, t, n?.fromRouteId, n?.relative), n),
      c;
    if (n?.mask) {
      let t = typeof n.mask == `string` ? T(n.mask) : { ...j.location.mask, ...n.mask };
      if (
        ((c = { pathname: t.pathname ?? ``, search: t.search ?? ``, hash: t.hash ?? `` }),
        m.test(c.pathname))
      )
        throw Error(`External navigation is not allowed`);
      c.pathname.startsWith(`\\`) && (c.pathname = c.pathname.replace(/^\\+/, `/`)),
        et(
          typeof n.mask == `string` ? n.mask : w(n.mask),
          w(c),
          e.history.createURL(`/`),
          `reject`,
        );
    }
    let l = j.location,
      u = C(l, i, n && n.state, void 0, c);
    (u = { ...u, ...e.history.encodeLocation(u) }),
      et(
        t == null ? e.history.createHref(j.location) : typeof t == `string` ? t : w(t),
        e.history.createHref(u.mask || u),
        e.history.createURL(`/`),
        `reject`,
      );
    let d = n && n.replace != null ? n.replace : void 0,
      f = `PUSH`,
      p = j.location.pathname + j.location.search;
    d === !0
      ? (f = `REPLACE`)
      : d === !1 ||
        (a != null &&
          Q(a.formMethod) &&
          (a.formAction === p || u.pathname + u.search === p) &&
          (f = `REPLACE`));
    let h = n && `preventScrollReset` in n ? n.preventScrollReset === !0 : void 0,
      g = (n && n.flushSync) === !0,
      _ = Ye({ currentLocation: l, nextLocation: u, historyAction: f });
    _
      ? Je(_, {
          state: `blocked`,
          location: u,
          proceed() {
            Je(_, { state: `proceeding`, proceed: void 0, reset: void 0, location: u }), Ee(t, n);
          },
          reset() {
            let e = new Map(j.blockers);
            e.set(_, lt), B({ blockers: e });
          },
        })
      : await V(f, u, {
          submission: a,
          pendingError: o,
          preventScrollReset: h,
          replace: n && n.replace,
          enableViewTransition: n && n.viewTransition,
          flushSync: g,
          callSiteDefaultShouldRevalidate: n && n.defaultShouldRevalidate,
          instrumentationNavigateMetaReceiver: r,
        });
  }
  function De() {
    if (N) return N.then(De);
    (ve ||= En()), Le(), B({ revalidation: `loading` });
    let e = ve.promise;
    return j.navigation.state === `submitting`
      ? e
      : j.navigation.state === `idle`
        ? (V(j.historyAction, j.location, {
            startUninterruptedRevalidation: !0,
            dataStrategyInitiator: `revalidation`,
          }),
          e)
        : (V(M || j.historyAction, j.navigation.location, {
            overrideNavigation: j.navigation,
            dataStrategyInitiator: `revalidation`,
            enableViewTransition: I === !0,
          }),
          e);
  }
  async function V(t, n, r) {
    N && (await N),
      F && F.abort(),
      (F = null),
      (M = t),
      (ce = (r && r.startUninterruptedRevalidation) === !0),
      $e(j.location, j.matches),
      (ie = (r && r.preventScrollReset) === !0),
      (I = (r && r.enableViewTransition) === !0);
    let i = r?.initialHydration && j.matches && j.matches.length > 0 && !S ? j.matches : c.match(n),
      a = (r && r.flushSync) === !0;
    if (
      i &&
      j.initialized &&
      !le &&
      an(j.location, n) &&
      !(r && r.submission && Q(r.submission.formMethod))
    ) {
      we(n, { matches: i }, { flushSync: a });
      return;
    }
    let o = nt(i, n.pathname);
    if ((o.active && o.matches && (i = o.matches), r?.instrumentationNavigateMetaReceiver)) {
      let t = vn(e.history, n, i);
      r.instrumentationNavigateMetaReceiver(t);
    }
    if (!i) {
      let { error: e, notFoundMatches: t, route: r } = Xe(n.pathname);
      we(n, { matches: t, loaderData: {}, errors: { [r.id]: e } }, { flushSync: a });
      return;
    }
    let s =
      r && r.overrideNavigation
        ? { ...r.overrideNavigation, matches: i, historyAction: t }
        : void 0;
    F = new AbortController();
    let l = qt(e.history, n, F.signal, r && r.submission),
      u = r?.initialHydration ? `initialization` : (r?.dataStrategyInitiator ?? `navigation`),
      d = e.getContext ? await e.getContext() : new te(),
      f;
    if (r && r.pendingError) f = [en(i).route.id, { type: `error`, error: r.pendingError }];
    else if (r && r.submission && Q(r.submission.formMethod)) {
      let c = await ke(l, u, n, r.submission, i, t, d, o.active, r && r.initialHydration === !0, {
        replace: r.replace,
        flushSync: a,
      });
      if (c.shortCircuited) return;
      if (c.pendingActionResult) {
        let [e, t] = c.pendingActionResult;
        if (Z(t) && Fe(t.error) && t.error.status === 404) {
          (F = null), we(n, { matches: c.matches, loaderData: {}, errors: { [e]: t.error } });
          return;
        }
      }
      (i = c.matches || i),
        (f = c.pendingActionResult),
        (s = bn(n, i, t, r.submission)),
        (a = !1),
        (o.active = !1),
        (l = qt(e.history, l.url, l.signal));
    }
    let {
      shortCircuited: p,
      matches: m,
      loaderData: h,
      errors: g,
      workingFetchers: _,
    } = await H(
      l,
      u,
      n,
      i,
      t,
      d,
      o.active,
      s,
      r && r.submission,
      r && r.fetcherSubmission,
      r && r.replace,
      r && r.initialHydration === !0,
      a,
      f,
      r && r.callSiteDefaultShouldRevalidate,
    );
    p ||
      ((F = null),
      we(n, {
        matches: m || i,
        ...$t(f),
        loaderData: h,
        errors: g,
        ...(_ ? { fetchers: _ } : {}),
      }));
  }
  function Oe() {
    let t = En();
    N = t.promise;
    let n = ne,
      r = P;
    (P = null), F?.abort(), (F = null), Te(), ve?.resolve(), (ve = null);
    let i = new Map(j.blockers);
    i.forEach((e, t) => {
      e.state === `proceeding` && i.set(t, lt);
    });
    let a = new Map(j.fetchers),
      o = Y(a);
    a.forEach((e, t) => {
      e.state === `loading` && !L.has(t) && (a.set(t, $(e.data)), (o = !0));
    }),
      ue.clear(),
      B({ navigation: st, revalidation: `idle`, blockers: i, ...(o ? { fetchers: a } : {}) });
    function s() {
      (N = void 0), r?.resolve(), t.resolve();
    }
    return n ? ((_e = s), e.history.go(-n)) : s(), t.promise;
  }
  async function ke(t, n, i, c, d, f, p, m, h, g = {}) {
    if (
      (o.unstable_customRouteDiscovery || Le(),
      B({ navigation: xn(i, d, f, c) }, { flushSync: g.flushSync === !0 }),
      m)
    ) {
      let e = await rt(d, i.pathname, t.signal);
      if ((o.unstable_customRouteDiscovery && t.signal.aborted) || e.type === `aborted`)
        return { shortCircuited: !0 };
      if (e.type === `cancelled`) return await Oe(), { shortCircuited: !0 };
      if (e.type === `error`) {
        if (e.partialMatches.length === 0) {
          let { matches: t, route: n } = tn(u.activeRoutes);
          return { matches: t, pendingActionResult: [n.id, { type: `error`, error: e.error }] };
        }
        let t = en(e.partialMatches).route.id;
        return {
          matches: e.partialMatches,
          pendingActionResult: [t, { type: `error`, error: e.error }],
        };
      }
      if (e.matches) d = e.matches;
      else {
        let { notFoundMatches: e, error: t, route: n } = Xe(i.pathname);
        return { matches: e, pendingActionResult: [n.id, { type: `error`, error: t }] };
      }
    }
    o.unstable_customRouteDiscovery && Le();
    let _,
      v = _n(d, i);
    if (!v.route.action && !v.route.lazy)
      _ = {
        type: `error`,
        error: X(405, { method: t.method, pathname: i.pathname, routeId: v.route.id }),
      };
    else {
      let e = await W(t, i, Rt(a, l, t, i, d, v, h ? [] : r, p), p, null, n, f);
      if (((_ = e[v.route.id]), !_)) {
        for (let t of d)
          if (e[t.route.id]) {
            _ = e[t.route.id];
            break;
          }
      }
      if (t.signal.aborted) return { shortCircuited: !0 };
    }
    if (un(_)) {
      let r;
      return (
        (r =
          g && g.replace != null
            ? g.replace
            : Kt(_.response.headers.get(`Location`), new URL(t.url), s, e.history) ===
              j.location.pathname + j.location.search),
        await U(t, _, !0, n, { submission: c, replace: r }),
        { shortCircuited: !0 }
      );
    }
    if (Z(_)) {
      let e = en(d, v.route.id);
      return (
        (g && g.replace) !== !0 && (M = `PUSH`),
        { matches: d, pendingActionResult: [e.route.id, _, v.route.id] }
      );
    }
    return { matches: d, pendingActionResult: [v.route.id, _] };
  }
  async function H(t, n, i, s, d, f, p, m, h, g, _, v, y, b, x) {
    let S = m || bn(i, s, d, h),
      C = h || g || yn(S),
      w = !ce && !v;
    if (p) {
      if (w) {
        let e = Ae(b);
        B({ navigation: S, ...(e === void 0 ? {} : { actionData: e }) }, { flushSync: y });
      }
      let e = await rt(s, i.pathname, t.signal);
      if ((o.unstable_customRouteDiscovery && t.signal.aborted) || e.type === `aborted`)
        return { shortCircuited: !0 };
      if (e.type === `cancelled`) return await Oe(), { shortCircuited: !0 };
      if (e.type === `error`) {
        if (e.partialMatches.length === 0) {
          let { matches: t, route: n } = tn(u.activeRoutes);
          return { matches: t, loaderData: {}, errors: { [n.id]: e.error } };
        }
        let t = en(e.partialMatches).route.id;
        return { matches: e.partialMatches, loaderData: {}, errors: { [t]: e.error } };
      }
      if (e.matches) (s = e.matches), v && !t.signal.aborted && B({ matches: s });
      else {
        let { error: e, notFoundMatches: t, route: n } = Xe(i.pathname);
        return { matches: t, loaderData: {}, errors: { [n.id]: e } };
      }
    }
    let { dsMatches: T, revalidatingFetchers: E } = yt(
      t,
      f,
      a,
      l,
      e.history,
      j,
      s,
      C,
      i,
      v ? [] : r,
      v === !0,
      le,
      ue,
      z,
      me,
      pe,
      c,
      b,
      x,
    );
    if (
      ((fe = ++de),
      !e.dataStrategy &&
        !T.some((e) => e.shouldLoad) &&
        !T.some((e) => e.route.middleware && e.route.middleware.length > 0) &&
        E.length === 0)
    ) {
      let e = new Map(j.fetchers),
        t = Y(e);
      return (
        we(
          i,
          {
            matches: s,
            loaderData: {},
            errors: b && Z(b[1]) ? { [b[0]]: b[1].error } : null,
            ...$t(b),
            ...(t ? { fetchers: e } : {}),
          },
          { flushSync: y },
        ),
        { shortCircuited: !0 }
      );
    }
    if (w) {
      let e = {};
      if (!p) {
        e.navigation = S;
        let t = Ae(b);
        t !== void 0 && (e.actionData = t);
      }
      E.length > 0 && (e.fetchers = je(E)), B(e, { flushSync: y });
    }
    E.forEach((e) => {
      q(e.key), e.controller && L.set(e.key, e.controller);
    });
    let ee = () =>
      E.forEach((e) => {
        L.get(e.key) === e.controller && q(e.key);
      });
    F && F.signal.addEventListener(`abort`, ee);
    let { loaderResults: D, fetcherResults: te } = await Ie(T, E, t, i, f, n, d);
    if (t.signal.aborted) return { shortCircuited: !0 };
    F && F.signal.removeEventListener(`abort`, ee),
      E.forEach((e) => {
        L.get(e.key) === e.controller && L.delete(e.key);
      });
    let O = nn(D);
    if (O) return await U(t, O.result, !0, n, { replace: _ }), { shortCircuited: !0 };
    if (((O = nn(te)), O))
      return pe.add(O.key), await U(t, O.result, !0, n, { replace: _ }), { shortCircuited: !0 };
    let k = new Map(j.fetchers),
      { loaderData: A, errors: M } = Zt(j, s, D, b, E, te, k);
    if (v && j.errors) {
      let e = M ?? null;
      (M = { ...j.errors, ...M }), mt.set(M, e);
    }
    let ne = Y(k),
      N = Ge(fe, k),
      re = ne || N || E.length > 0;
    return { matches: s, loaderData: A, errors: M, ...(re ? { workingFetchers: k } : {}) };
  }
  function Ae(e) {
    if (e && !Z(e[1])) return { [e[0]]: e[1].data };
    if (j.actionData) return Object.keys(j.actionData).length === 0 ? null : j.actionData;
  }
  function je(e) {
    let t = new Map(j.fetchers);
    return (
      e.forEach((e) => {
        let n = t.get(e.key),
          r = Sn(void 0, n ? n.data : void 0);
        t.set(e.key, r);
      }),
      t
    );
  }
  async function Me(t, n, r, i) {
    N && (await N), q(t);
    let a = (i && i.flushSync) === !0,
      o = We(A),
      l = _t(j.location, j.matches, s, r, n, i?.relative),
      u = c.match(l),
      d = nt(u, l);
    if ((d.active && d.matches && (u = d.matches), o && o(vn(e.history, l, u)), !u)) {
      K(t, n, X(404, { pathname: l }), { flushSync: a });
      return;
    }
    let { path: f, submission: p, error: m } = vt(!0, l, i);
    if (m) {
      K(t, n, m, { flushSync: a });
      return;
    }
    let h = e.getContext ? await e.getContext() : new te(),
      g = (i && i.preventScrollReset) === !0;
    if (p && Q(p.formMethod)) {
      await Ne(t, n, f, u, h, d.active, a, g, p, i && i.defaultShouldRevalidate);
      return;
    }
    let _ = { routeId: n, path: f, isDiscovering: d.active };
    me.set(t, _), await Pe(t, _, u, h, a, g, p);
  }
  async function Ne(t, n, i, s, u, d, f, p, m, h) {
    o.unstable_customRouteDiscovery || Le(), me.delete(t);
    let g = j.fetchers.get(t);
    G(t, Cn(m, g), { flushSync: f });
    let _ = new AbortController();
    o.unstable_customRouteDiscovery && L.set(t, _);
    let v = qt(e.history, i, _.signal, m);
    if (d) {
      let e = await rt(s, new URL(v.url).pathname, v.signal, t);
      if ((o.unstable_customRouteDiscovery && v.signal.aborted) || e.type === `aborted`) return;
      if (e.type === `cancelled`) {
        L.delete(t), me.delete(t), G(t, $(g?.data), { flushSync: f });
        return;
      }
      if (e.type === `error`) {
        K(t, n, e.error, { flushSync: f });
        return;
      }
      if (e.matches) s = e.matches;
      else {
        K(t, n, X(404, { pathname: i }), { flushSync: f });
        return;
      }
    }
    let b = _n(s, i);
    if (!b.route.action && !b.route.lazy) {
      K(t, n, X(405, { method: m.formMethod, pathname: i, routeId: n }), { flushSync: f });
      return;
    }
    o.unstable_customRouteDiscovery && Le(), L.set(t, _);
    let x = de,
      S = Rt(a, l, v, i, s, b, r, u),
      C = await W(v, i, S, u, t, `fetcher`),
      w = C[b.route.id];
    if (!w) {
      for (let e of S)
        if (C[e.route.id]) {
          w = C[e.route.id];
          break;
        }
    }
    if (v.signal.aborted) {
      L.get(t) === _ && L.delete(t);
      return;
    }
    if (z.has(t)) {
      if (Z(w)) {
        G(t, $(void 0));
        return;
      }
      un(w) && ((le = !0), (w = { type: `data`, data: void 0 }));
    } else {
      if (un(w)) {
        if (fe > x) (le = !0), (w = { type: `data`, data: void 0 });
        else
          return (
            L.delete(t),
            pe.add(t),
            G(t, Sn(m)),
            U(v, w, !1, `fetcher`, { fetcherSubmission: m, preventScrollReset: p })
          );
      }
      if (Z(w)) {
        K(t, n, w.error);
        return;
      }
    }
    le = !0;
    let T = j.navigation.location || j.location,
      E = qt(e.history, T, _.signal),
      ee = j.navigation.state === `idle` ? j.matches : c.match(j.navigation.location);
    y(ee, `Didn't find any matches after fetcher action`);
    let D = ++de;
    R.set(t, D);
    let { dsMatches: te, revalidatingFetchers: O } = yt(
        E,
        u,
        a,
        l,
        e.history,
        j,
        ee,
        m,
        T,
        r,
        !1,
        le,
        ue,
        z,
        me,
        pe,
        c,
        [b.route.id, w],
        h,
      ),
      k = Sn(m, w.data),
      A = new Map(j.fetchers);
    A.set(t, k),
      O.filter((e) => e.key !== t).forEach((e) => {
        let t = e.key,
          n = A.get(t),
          r = Sn(void 0, n ? n.data : void 0);
        A.set(t, r), q(t), e.controller && L.set(t, e.controller);
      }),
      B({ fetchers: A });
    let ne = () =>
      O.forEach((e) => {
        L.get(e.key) === e.controller && q(e.key);
      });
    _.signal.addEventListener(`abort`, ne);
    let { loaderResults: N, fetcherResults: re } = await Ie(te, O, E, T, u, `fetcher`);
    if (_.signal.aborted) {
      R.get(t) === D && R.delete(t);
      return;
    }
    _.signal.removeEventListener(`abort`, ne),
      R.delete(t),
      L.delete(t),
      O.forEach((e) => {
        L.get(e.key) === e.controller && L.delete(e.key);
      });
    let P = j.fetchers.has(t),
      ie = (e) => {
        if (!P) return e;
        let n = new Map(e.fetchers);
        return n.set(t, $(w.data)), { ...e, fetchers: n };
      },
      ae = nn(N);
    if (ae) return (j = ie(j)), U(E, ae.result, !1, `fetcher`, { preventScrollReset: p });
    if (((ae = nn(re)), ae))
      return pe.add(ae.key), (j = ie(j)), U(E, ae.result, !1, `fetcher`, { preventScrollReset: p });
    let I = new Map(j.fetchers);
    P && I.set(t, $(w.data));
    let { loaderData: oe, errors: se } = Zt(j, ee, N, void 0, O, re, I);
    Ge(D, I),
      j.navigation.state === `loading` && D > fe
        ? (y(M, `Expected pending action`),
          F && F.abort(),
          Y(I),
          we(j.navigation.location, { matches: ee, loaderData: oe, errors: se, fetchers: I }))
        : (B({ errors: se, loaderData: Qt(j.loaderData, oe, ee, se), fetchers: I }),
          (le = R.size > 0));
  }
  async function Pe(t, n, i, s, c, u, d) {
    let { routeId: f, path: p } = n,
      m = j.fetchers.get(t);
    G(t, Sn(d, m ? m.data : void 0), { flushSync: c });
    let h = new AbortController();
    o.unstable_customRouteDiscovery && L.set(t, h);
    let g = qt(e.history, p, h.signal);
    if (n.isDiscovering) {
      let e = await rt(i, new URL(g.url).pathname, g.signal, t);
      if ((o.unstable_customRouteDiscovery && g.signal.aborted) || e.type === `aborted`) return;
      if (e.type === `cancelled`) {
        L.delete(t), me.delete(t), G(t, $(m?.data), { flushSync: c });
        return;
      }
      if (e.type === `error`) {
        K(t, f, e.error, { flushSync: c });
        return;
      }
      if (e.matches) (i = e.matches), (n.isDiscovering = !1);
      else {
        K(t, f, X(404, { pathname: p }), { flushSync: c });
        return;
      }
    }
    let _ = _n(i, p);
    L.set(t, h);
    let v = de,
      y = await W(g, p, Rt(a, l, g, p, i, _, r, s), s, t, `fetcher`),
      b = y[_.route.id];
    if (!b) {
      for (let e of i)
        if (y[e.route.id]) {
          b = y[e.route.id];
          break;
        }
    }
    if ((L.get(t) === h && L.delete(t), !g.signal.aborted)) {
      if (z.has(t)) G(t, $(void 0));
      else {
        if (un(b)) {
          if (fe > v) {
            G(t, $(void 0));
            return;
          }
          pe.add(t), await U(g, b, !1, `fetcher`, { preventScrollReset: u });
          return;
        }
        Z(b) ? K(t, f, b.error) : G(t, $(b.data));
      }
    }
  }
  async function U(
    r,
    i,
    a,
    o,
    { submission: c, fetcherSubmission: l, preventScrollReset: u, replace: d } = {},
  ) {
    a || (P?.resolve(), (P = null)), i.response.headers.has(`X-Remix-Revalidate`) && (le = !0);
    let f = i.response.headers.get(`Location`);
    y(f, `Expected a Location header on the redirect Response`);
    let p = f,
      m = new URL(r.url);
    (f = Kt(f, m, s, e.history)), et(p, f, m, `allow-explicit`);
    let h = C(j.location, f, { _isRedirect: !0 });
    if (n) {
      let e = !1;
      if (i.response.headers.has(`X-Remix-Reload-Document`)) e = !0;
      else if (Ce(f)) {
        let n = ee(t, f, !0);
        e = n.origin !== t.location.origin || Se(n.pathname, s) == null;
      }
      if (e) {
        d ? t.location.replace(f) : t.location.assign(f);
        return;
      }
    }
    F = null;
    let g = d === !0 || i.response.headers.has(`X-Remix-Replace`) ? `REPLACE` : `PUSH`,
      { formMethod: _, formAction: v, formEncType: b } = j.navigation;
    !c && !l && _ && v && b && (c = yn(j.navigation));
    let x = c || l;
    ot.has(i.response.status) && x && Q(x.formMethod)
      ? await V(g, h, {
          submission: { ...x, formAction: f },
          preventScrollReset: u || ie,
          enableViewTransition: a ? I : void 0,
          dataStrategyInitiator: o,
        })
      : await V(g, h, {
          overrideNavigation: bn(h, [], g, c),
          fetcherSubmission: l,
          preventScrollReset: u || ie,
          enableViewTransition: a ? I : void 0,
          dataStrategyInitiator: o,
        });
  }
  async function W(e, t, n, r, i, a, o = null) {
    let c,
      l = {};
    try {
      c = await zt(d, e, t, n, i, a, r, !1, o);
    } catch (e) {
      return (
        n
          .filter((e) => e.shouldLoad)
          .forEach((t) => {
            l[t.route.id] = { type: `error`, error: e };
          }),
        l
      );
    }
    if (e.signal.aborted) return l;
    if (!Q(e.method))
      for (let e of n) {
        if (c[e.route.id]?.type === `error`) break;
        c.hasOwnProperty(e.route.id) ||
          j.loaderData.hasOwnProperty(e.route.id) ||
          (j.errors && j.errors.hasOwnProperty(e.route.id)) ||
          !e.shouldCallHandler() ||
          (c[e.route.id] = {
            type: `error`,
            result: Error(`No result returned from dataStrategy for route ${e.route.id}`),
          });
      }
    for (let [t, r] of Object.entries(c))
      if (ln(r)) {
        let i = r.result;
        l[t] = { type: `redirect`, response: Ut(i, e, t, n, s) };
      } else l[t] = await Ht(r);
    return l;
  }
  async function Ie(e, t, n, r, i, a, o = null) {
    let s = W(n, r, e, i, null, a, o),
      c = Promise.all(
        t.map(async (e) => {
          if (e.matches && e.match && e.request && e.controller) {
            let t = (await W(e.request, e.path, e.matches, i, e.key, a, o))[e.match.route.id];
            return { [e.key]: t };
          }
          return Promise.resolve({
            [e.key]: { type: `error`, error: X(404, { pathname: e.path }) },
          });
        }),
      );
    return {
      loaderResults: await s,
      fetcherResults: (await c).reduce((e, t) => Object.assign(e, t), {}),
    };
  }
  function Le() {
    (le = !0),
      me.forEach((e, t) => {
        (o.unstable_customRouteDiscovery && e.isDiscovering) || (L.has(t) && ue.add(t), q(t));
      });
  }
  function G(e, t, n = {}) {
    let r = new Map(j.fetchers);
    r.set(e, t), B({ fetchers: r }, { flushSync: (n && n.flushSync) === !0 });
  }
  function K(e, t, n, r = {}) {
    let i = en(j.matches, t),
      a = new Map(j.fetchers);
    He(a, e),
      B({ errors: { [i.route.id]: n }, fetchers: a }, { flushSync: (r && r.flushSync) === !0 });
  }
  function Re(e) {
    return he.set(e, (he.get(e) || 0) + 1), z.has(e) && z.delete(e), j.fetchers.get(e) || ct;
  }
  function Ve(e, t) {
    q(e, t?.reason), me.delete(e), ue.delete(e), G(e, $(null));
  }
  function He(e, t) {
    let n = j.fetchers.get(t);
    L.has(t) && !(n && n.state === `loading` && R.has(t)) && q(t),
      me.delete(t),
      R.delete(t),
      pe.delete(t),
      z.delete(t),
      ue.delete(t),
      e.delete(t);
  }
  function Ue(e) {
    let t = (he.get(e) || 0) - 1;
    t <= 0 ? (he.delete(e), z.add(e)) : he.set(e, t), B({ fetchers: new Map(j.fetchers) });
  }
  function q(e, t) {
    let n = L.get(e);
    n && (n.abort(t), L.delete(e));
  }
  function J(e, t) {
    for (let n of e) {
      let e = t.get(n);
      y(e, `Expected fetcher: ${n}`);
      let r = $(e.data);
      t.set(n, r);
    }
  }
  function Y(e) {
    let t = [],
      n = !1;
    for (let r of pe) {
      let i = e.get(r);
      y(i, `Expected fetcher: ${r}`), i.state === `loading` && (pe.delete(r), t.push(r), (n = !0));
    }
    return J(t, e), n;
  }
  function Ge(e, t) {
    let n = [];
    for (let [r, i] of R)
      if (i < e) {
        let e = t.get(r);
        y(e, `Expected fetcher: ${r}`), e.state === `loading` && (q(r), R.delete(r), n.push(r));
      }
    return J(n, t), n.length > 0;
  }
  function Ke(e, t) {
    let n = j.blockers.get(e) || lt;
    return ge.get(e) !== t && ge.set(e, t), n;
  }
  function qe(e) {
    j.blockers.delete(e), ge.delete(e);
  }
  function Je(e, t) {
    let n = j.blockers.get(e) || lt;
    y(
      (n.state === `unblocked` && t.state === `blocked`) ||
        (n.state === `blocked` && t.state === `blocked`) ||
        (n.state === `blocked` && t.state === `proceeding`) ||
        (n.state === `blocked` && t.state === `unblocked`) ||
        (n.state === `proceeding` && t.state === `unblocked`),
      `Invalid blocker state transition: ${n.state} -> ${t.state}`,
    );
    let r = new Map(j.blockers);
    r.set(e, t), B({ blockers: r });
  }
  function Ye({ currentLocation: e, nextLocation: t, historyAction: n }) {
    if (ge.size === 0) return;
    ge.size > 1 && b(!1, `A router only supports one blocker at a time`);
    let r = Array.from(ge.entries()),
      [i, a] = r[r.length - 1],
      o = j.blockers.get(i);
    if (
      !(o && o.state === `proceeding`) &&
      a({ currentLocation: e, nextLocation: t, historyAction: n })
    )
      return i;
  }
  function Xe(e) {
    let t = X(404, { pathname: e }),
      n = u.activeRoutes,
      { matches: r, route: i } = tn(n);
    return { notFoundMatches: r, route: i, error: t };
  }
  function Ze(e, t, n) {
    if (((h = e), (_ = t), (g = n || null), !v && j.navigation === st)) {
      v = !0;
      let e = tt(j.location, j.matches);
      e != null && B({ restoreScrollPosition: e });
    }
    return () => {
      (h = null), (_ = null), (g = null);
    };
  }
  function Qe(e, t) {
    return (
      (g &&
        g(
          e,
          t.map((e) => ae(e, j.loaderData)),
        )) ||
      e.key
    );
  }
  function $e(e, t) {
    if (h && _) {
      let n = Qe(e, t);
      h[n] = _();
    }
  }
  function tt(e, t) {
    if (h) {
      let n = Qe(e, t),
        r = h[n];
      if (typeof r == `number`) return r;
    }
    return null;
  }
  function nt(t, n) {
    if (e.patchRoutesOnNavigation) {
      if (!t) return { active: !0, matches: c.match(n, !0) || [] };
      if (Object.keys(t[0].params).length > 0) return { active: !0, matches: c.match(n, !0) };
    }
    return { active: !1, matches: null };
  }
  async function rt(t, n, r, i) {
    if (!e.patchRoutesOnNavigation) return { type: `success`, matches: t };
    let s = t;
    for (;;) {
      let t = l;
      try {
        await e.patchRoutesOnNavigation({
          signal: r,
          path: n,
          matches: s,
          fetcherKey: i,
          patch: (e, n) => {
            r.aborted || Tt(e, n, u, t, a, !1);
          },
        });
      } catch (e) {
        if (o.unstable_customRouteDiscovery) {
          if (r.aborted) return { type: `aborted` };
          if (e instanceof O) return { type: `cancelled` };
        }
        return { type: `error`, error: e, partialMatches: s };
      }
      if (r.aborted) return { type: `aborted` };
      let d = c.match(n),
        f = null;
      if (
        d &&
        (Object.keys(d[0].params).length === 0 ||
          ((f = c.match(n, !0)), !(f && s.length < f.length && it(s, f.slice(0, s.length)))))
      )
        return { type: `success`, matches: d };
      if (((f ||= c.match(n, !0)), !f || it(s, f))) return { type: `success`, matches: null };
      s = f;
    }
  }
  function it(e, t) {
    return e.length === t.length && e.every((e, n) => e.route.id === t[n].route.id);
  }
  function at(e) {
    (l = {}), u.setHmrRoutes(re(e, a, void 0, l));
  }
  function ut(e, t, n = !1) {
    Tt(e, t, u, l, a, n), u.hasHMRRoutes || B({});
  }
  return (
    (A = {
      get basename() {
        return s;
      },
      get future() {
        return o;
      },
      get state() {
        return j;
      },
      get routes() {
        return u.stableRoutes;
      },
      match(e) {
        return c.match(e);
      },
      get manifest() {
        return l;
      },
      get window() {
        return t;
      },
      initialize: ye,
      subscribe: xe,
      enableScrollRestoration: Ze,
      navigate: Ee,
      fetch: Me,
      revalidate: De,
      createHref: (t) => e.history.createHref(t),
      createURL: (t) => e.history.createURL(t),
      encodeLocation: (t) => e.history.encodeLocation(t),
      getFetcher: Re,
      resetFetcher: Ve,
      deleteFetcher: Ue,
      dispose: be,
      getBlocker: Ke,
      deleteBlocker: qe,
      patchRoutes: ut,
      _internalFetchControllers: L,
      _internalSetRoutes: at,
      _internalSetStateDoNotUseOrYouWillBreakYourApp(e) {
        B(e);
      },
    }),
    e.instrumentations && (A = Be(A, e.instrumentations.map((e) => e.router).filter(Boolean))),
    A
  );
}
function gt(e) {
  return (
    e != null && ((`formData` in e && e.formData != null) || (`body` in e && e.body !== void 0))
  );
}
function _t(e, t, n, r, i, a) {
  let o, s;
  if (i) {
    o = [];
    for (let e of t)
      if ((o.push(e), e.route.id === i)) {
        s = e;
        break;
      }
  } else (o = t), (s = t[t.length - 1]);
  let c = Oe(r || `.`, V(o), Se(e.pathname, n) || e.pathname, a === `path`);
  if (
    (r ?? ((c.search = e.search), (c.hash = e.hash)), (r == null || r === `` || r === `.`) && s)
  ) {
    let e = gn(c.search);
    if (s.route.index && !e) c.search = c.search ? c.search.replace(/^\?/, `?index&`) : `?index`;
    else if (!s.route.index && e) {
      let e = new URLSearchParams(c.search),
        t = e.getAll(`index`);
      e.delete(`index`), t.filter((e) => e).forEach((t) => e.append(`index`, t));
      let n = e.toString();
      c.search = n ? `?${n}` : ``;
    }
  }
  return n !== `/` && (c.pathname = B({ basename: n, pathname: c.pathname })), w(c);
}
function vt(e, t, n) {
  if (!n || !gt(n)) return { path: t };
  if (n.formMethod && !hn(n.formMethod))
    return { path: t, error: X(405, { method: n.formMethod }) };
  let r = () => ({ path: t, error: X(400, { type: `invalid-body` }) }),
    i = (n.formMethod || `get`).toUpperCase(),
    a = rn(t);
  if (n.body !== void 0) {
    if (n.formEncType === `text/plain`) {
      if (!Q(i)) return r();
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
      if (!Q(i)) return r();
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
  y(typeof FormData == `function`, `FormData is not available in this environment`);
  let o, s;
  if (n.formData) (o = Jt(n.formData)), (s = n.formData);
  else if (n.body instanceof FormData) (o = Jt(n.body)), (s = n.body);
  else if (n.body instanceof URLSearchParams) (o = n.body), (s = Yt(o));
  else if (n.body == null) (o = new URLSearchParams()), (s = new FormData());
  else
    try {
      (o = new URLSearchParams(n.body)), (s = Yt(o));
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
  if (Q(c.formMethod)) return { path: t, submission: c };
  let l = T(t);
  return (
    e && l.search && gn(l.search) && o.append(`index`, ``),
    (l.search = `?${o}`),
    { path: w(l), submission: c }
  );
}
function yt(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v) {
  let y = _ ? (Z(_[1]) ? _[1].error : _[1].data) : void 0,
    b = i.createURL(a.location),
    x = i.createURL(c),
    S;
  if (u && a.errors) {
    let e = Object.keys(a.errors)[0];
    S = o.findIndex((t) => t.route.id === e);
  } else if (_ && Z(_[1])) {
    let e = _[0];
    S = o.findIndex((t) => t.route.id === e) - 1;
  }
  let C = _ ? _[1].statusCode : void 0,
    w = C && C >= 400,
    T = {
      currentUrl: b,
      currentParams: a.matches[0]?.params || {},
      nextUrl: x,
      nextParams: o[0].params,
      ...s,
      actionResult: y,
      actionStatus: C,
    },
    E = W(o),
    ee = o.map((i, o) => {
      let { route: s } = i,
        f = null;
      if (S != null && o > S) f = !1;
      else if (s.lazy) f = !0;
      else if (!bt(s)) f = !1;
      else if (u) {
        let { shouldLoad: e } = xt(s, a.loaderData, a.errors);
        f = e;
      } else St(a.loaderData, a.matches[o], i) && (f = !0);
      if (f !== null) return Lt(n, r, e, c, E, i, l, t, f);
      let p = !1;
      typeof v == `boolean`
        ? (p = v)
        : w
          ? (p = !1)
          : d || b.pathname + b.search === x.pathname + x.search
            ? (p = !0)
            : b.search === x.search
              ? Ct(a.matches[o], i) && (p = !0)
              : (p = !0);
      let m = { ...T, defaultShouldRevalidate: p };
      return Lt(n, r, e, c, E, i, l, t, wt(i, m), m, v);
    }),
    D = [];
  return (
    m.forEach((e, s) => {
      if (u || !o.some((t) => t.route.id === e.routeId) || p.has(s) || e.isDiscovering) return;
      let c = a.fetchers.get(s),
        m = c && c.state !== `idle` && c.data === void 0,
        _ = g.match(e.path);
      if (!_) {
        D.push({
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
      let y = _n(_, e.path),
        b = new AbortController(),
        x = qt(i, e.path, b.signal),
        S = null;
      if (f.has(s)) f.delete(s), (S = Rt(n, r, x, e.path, _, y, l, t));
      else if (m) d && (S = Rt(n, r, x, e.path, _, y, l, t));
      else {
        let i;
        i = typeof v == `boolean` ? v : !w && d;
        let a = { ...T, defaultShouldRevalidate: i };
        wt(y, a) && (S = Rt(n, r, x, e.path, _, y, l, t, a));
      }
      S &&
        D.push({
          key: s,
          routeId: e.routeId,
          path: e.path,
          matches: S,
          match: y,
          request: x,
          controller: b,
        });
    }),
    { dsMatches: ee, revalidatingFetchers: D }
  );
}
function bt(e) {
  return e.loader != null || (e.middleware != null && e.middleware.length > 0);
}
function xt(e, t, n) {
  if (e.lazy) return { shouldLoad: !0, renderFallback: !0 };
  if (!bt(e)) return { shouldLoad: !1, renderFallback: !1 };
  let r = t != null && e.id in t,
    i = n != null && n[e.id] !== void 0;
  if (!r && i) return { shouldLoad: !1, renderFallback: !1 };
  if (typeof e.loader == `function` && e.loader.hydrate === !0)
    return { shouldLoad: !0, renderFallback: !r };
  let a = !r && !i;
  return { shouldLoad: a, renderFallback: a };
}
function St(e, t, n) {
  let r = !t || n.route.id !== t.route.id,
    i = !e.hasOwnProperty(n.route.id);
  return r || i;
}
function Ct(e, t) {
  let n = e.route.path;
  return (
    e.pathname !== t.pathname || (n != null && n.endsWith(`*`) && e.params[`*`] !== t.params[`*`])
  );
}
function wt(e, t) {
  if (e.route.shouldRevalidate) {
    let n = e.route.shouldRevalidate(t);
    if (typeof n == `boolean`) return n;
  }
  return t.defaultShouldRevalidate;
}
function Tt(e, t, n, r, i, a) {
  let o;
  if (e) {
    let t = r[e];
    y(t, `No route found to patch children into: routeId = ${e}`),
      (t.children ||= []),
      (o = t.children);
  } else o = n.activeRoutes;
  let s = [],
    c = [];
  if (
    (t.forEach((e) => {
      let t = o.find((t) => Et(e, t));
      t ? c.push({ existingRoute: t, newRoute: e }) : s.push(e);
    }),
    s.length > 0)
  ) {
    let t = re(s, i, [e || `_`, `patch`, String(o?.length || `0`)], r);
    o.push(...t);
  }
  if (a && c.length > 0)
    for (let e = 0; e < c.length; e++) {
      let { existingRoute: t, newRoute: n } = c[e],
        r = t,
        [a] = re([n], i, [], {}, !0);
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
function Et(e, t) {
  return `id` in e && `id` in t && e.id === t.id
    ? !0
    : e.index !== t.index || e.path !== t.path || e.caseSensitive !== t.caseSensitive
      ? !1
      : (!e.children || e.children.length === 0) && (!t.children || t.children.length === 0)
        ? !0
        : (e.children?.every((e, n) => t.children?.some((t) => Et(e, t))) ?? !1);
}
var Dt = new WeakMap(),
  Ot = ({ key: e, route: t, manifest: n, mapRouteProperties: r }) => {
    let i = n[t.id];
    if ((y(i, `No route found in manifest`), !i.lazy || typeof i.lazy != `object`)) return;
    let a = i.lazy[e];
    if (!a) return;
    let o = Dt.get(i);
    o || ((o = {}), Dt.set(i, o));
    let s = o[e];
    if (s) return s;
    let c = (async () => {
      let t = A(e),
        n = i[e] !== void 0;
      if (t)
        b(
          !t,
          `Route property ` +
            e +
            ` is not a supported lazy route property. This property will be ignored.`,
        ),
          (o[e] = Promise.resolve());
      else if (n)
        b(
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
    return (
      (o[e] = c),
      c.catch(() => {
        o[e] === c && delete o[e];
      }),
      c
    );
  },
  kt = new WeakMap();
function At(e, t, n, r, i) {
  let a = n[e.id];
  if ((y(a, `No route found in manifest`), !e.lazy))
    return { lazyRoutePromise: void 0, lazyHandlerPromise: void 0 };
  if (typeof e.lazy == `function`) {
    let t = kt.get(a);
    if (t) return { lazyRoutePromise: t, lazyHandlerPromise: t };
    let n = (async () => {
      y(typeof e.lazy == `function`, `No lazy route function found`);
      let t = await e.lazy(),
        n = {};
      for (let e in t) {
        let r = t[e];
        if (r === void 0) continue;
        let i = M(e),
          o = a[e] !== void 0;
        i
          ? b(
              !i,
              `Route property ` +
                e +
                ` is not a supported property to be returned from a lazy route function. This property will be ignored.`,
            )
          : o
            ? b(
                !o,
                `Route "${a.id}" has a static property "${e}" defined but its lazy function is also returning a value for this property. The lazy route property "${e}" will be ignored.`,
              )
            : (n[e] = r);
      }
      Object.assign(a, n), Object.assign(a, { ...r(a), lazy: void 0 });
    })();
    return (
      kt.set(a, n),
      n.catch(() => {
        kt.get(a) === n && kt.delete(a);
      }),
      { lazyRoutePromise: n, lazyHandlerPromise: n }
    );
  }
  let o = Object.keys(e.lazy),
    s = [],
    c;
  for (let a of o) {
    if (i && i.includes(a)) continue;
    let o = Ot({ key: a, route: e, manifest: n, mapRouteProperties: r });
    o && (s.push(o), a === t && (c = o));
  }
  let l = s.length > 0 ? Promise.all(s).then(() => {}) : void 0;
  return l?.catch(() => {}), c?.catch(() => {}), { lazyRoutePromise: l, lazyHandlerPromise: c };
}
async function jt(e) {
  let t = e.matches.filter((e) => e.shouldLoad),
    n = {};
  return (
    (await Promise.all(t.map((e) => e.resolve()))).forEach((e, r) => {
      n[t[r].route.id] = e;
    }),
    n
  );
}
async function Mt(e) {
  return e.matches.some((e) => e.route.middleware) ? Nt(e, () => jt(e)) : jt(e);
}
function Nt(e, t) {
  return Pt(
    e,
    t,
    (e) => {
      if (mn(e)) throw e;
      return e;
    },
    sn,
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
      return { [en(r, a).route.id]: { type: `error`, result: t } };
    }
  }
}
async function Pt(e, t, n, r, i) {
  let { matches: a, ...o } = e;
  return await Ft(
    o,
    a.flatMap((e) => (e.route.middleware ? e.route.middleware.map((t) => [e.route.id, t]) : [])),
    t,
    n,
    r,
    i,
  );
}
async function Ft(e, t, n, r, i, a, o = 0) {
  let { request: s } = e;
  if (s.signal.aborted) throw s.signal.reason ?? Error(`Request aborted: ${s.method} ${s.url}`);
  let c = t[o];
  if (!c) return await n();
  let [l, u] = c,
    d,
    f = async () => {
      if (d) throw Error("You may only call `next()` once per middleware");
      try {
        return (d = { value: await Ft(e, t, n, r, i, a, o + 1) }), d.value;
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
function It(e, t, n, r, i) {
  let a = Ot({ key: `middleware`, route: r.route, manifest: t, mapRouteProperties: e }),
    o = At(r.route, Q(n.method) ? `action` : `loader`, t, e, i);
  return { middleware: a, route: o.lazyRoutePromise, handler: o.lazyHandlerPromise };
}
function Lt(e, t, n, r, i, a, o, s, c, l = null, u) {
  let d = !1,
    f = It(e, t, n, a, o);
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
            ? wt(a, { ...l, defaultShouldRevalidate: u })
            : typeof e == `boolean`
              ? wt(a, { ...l, defaultShouldRevalidate: e })
              : wt(a, l)
          : c
      );
    },
    resolve(e) {
      let { lazy: t, loader: o, middleware: l } = a.route,
        u = d || c || (e && !Q(n.method) && (t || o)),
        p = l && l.length > 0 && !o && !t;
      return u && (Q(n.method) || !p)
        ? Bt({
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
function Rt(e, t, n, r, i, a, o, s, c = null) {
  return i.map((l) =>
    l.route.id === a.route.id
      ? Lt(e, t, n, r, W(i), l, o, s, !0, c)
      : {
          ...l,
          shouldLoad: !1,
          shouldRevalidateArgs: c,
          shouldCallHandler: () => !1,
          _lazyPromises: It(e, t, n, l, o),
          resolve: () => Promise.resolve({ type: `data`, result: void 0 }),
        },
  );
}
async function zt(e, t, n, r, i, a, o, s, c = null) {
  r.some((e) => e._lazyPromises?.middleware) &&
    (await Promise.all(r.map((e) => e._lazyPromises?.middleware)));
  let l = {
      request: t,
      url: Ie(t, n),
      pattern: W(r),
      params: r[0].params,
      context: o,
      matches: r,
      unstable_initiator: a,
      unstable_navigationType: a === `navigation` ? c : null,
    },
    u = s
      ? () => {
          throw Error(
            "You cannot call `runClientMiddleware()` from a static handler `dataStrategy`. Middleware is run outside of `dataStrategy` during SSR in order to bubble up the Response.  You can enable middleware via the `respond` API in `query`/`queryRoute`",
          );
        }
      : (e) => {
          let t = l;
          return Nt(t, () =>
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
    d = await e({ ...l, fetcherKey: i, runClientMiddleware: u });
  try {
    await Promise.all(r.flatMap((e) => [e._lazyPromises?.handler, e._lazyPromises?.route]));
  } catch {}
  return d;
}
async function Bt({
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
    u = Q(e.method),
    d = u ? `action` : `loader`,
    f = (i) => {
      let a,
        c = new Promise((e, t) => (a = t));
      (l = () => a()), e.signal.addEventListener(`abort`, l);
      let u = (a) =>
          typeof i == `function`
            ? i(
                { request: e, url: Ie(e, t), pattern: n, params: r.params, context: s },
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
          throw X(405, { method: e.method, pathname: n, routeId: r.route.id });
        } else return await a, { type: `data`, result: void 0 };
      }
    } else if (t) c = await f(t);
    else {
      let t = new URL(e.url);
      throw X(404, { pathname: t.pathname + t.search });
    }
  } catch (e) {
    return { type: `error`, result: e };
  } finally {
    l && e.signal.removeEventListener(`abort`, l);
  }
  return c;
}
async function Vt(e) {
  let t = e.headers.get(`Content-Type`);
  return t && /\bapplication\/json\b/.test(t) ? (e.body == null ? null : e.json()) : e.text();
}
async function Ht(e) {
  let { result: t, type: n } = e;
  if (fn(t)) {
    let e;
    try {
      e = await Vt(t);
    } catch (e) {
      return { type: `error`, error: e };
    }
    return n === `error`
      ? {
          type: `error`,
          error: new U(t.status, t.statusText, e),
          statusCode: t.status,
          headers: t.headers,
        }
      : { type: `data`, data: e, statusCode: t.status, headers: t.headers };
  }
  return n === `error`
    ? dn(t)
      ? t.data instanceof Error
        ? {
            type: `error`,
            error: t.data,
            statusCode: t.init?.status,
            headers: t.init?.headers ? new Headers(t.init.headers) : void 0,
          }
        : {
            type: `error`,
            error: on(t),
            statusCode: Fe(t) ? t.status : void 0,
            headers: t.init?.headers ? new Headers(t.init.headers) : void 0,
          }
      : { type: `error`, error: t, statusCode: Fe(t) ? t.status : void 0 }
    : dn(t)
      ? {
          type: `data`,
          data: t.data,
          statusCode: t.init?.status,
          headers: t.init?.headers ? new Headers(t.init.headers) : void 0,
        }
      : { type: `data`, data: t };
}
function Ut(e, t, n, r, i) {
  let a = e.headers.get(`Location`);
  if (
    (y(a, `Redirects returned/thrown from loaders/actions must have a Location header`), !Ce(a))
  ) {
    let o = r.slice(0, r.findIndex((e) => e.route.id === n) + 1);
    (a = _t(new URL(t.url), o, i, a)), e.headers.set(`Location`, a);
  }
  return e;
}
var Wt = [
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
function Gt(e) {
  try {
    return Wt.includes(new URL(e).protocol);
  } catch {
    return !1;
  }
}
function Kt(e, t, n, r) {
  if (Ce(e)) {
    let r = e,
      i = m.test(r) ? new URL(h(r, t.protocol)) : new URL(r);
    if (Gt(i.toString())) throw Error(`Invalid redirect location`);
    let a = Se(i.pathname, n) != null;
    if (i.origin === t.origin && a) return ke(i.pathname) + i.search + i.hash;
  }
  try {
    if (Gt(r.createURL(e).toString())) throw Error(`Invalid redirect location`);
  } catch {}
  return e;
}
function qt(e, t, n, r) {
  let i = e.createURL(rn(t)).toString(),
    a = { signal: n };
  if (r && Q(r.formMethod)) {
    let { formMethod: e, formEncType: t } = r;
    (a.method = e.toUpperCase()),
      t === `application/json`
        ? ((a.headers = new Headers({ "Content-Type": t })), (a.body = JSON.stringify(r.json)))
        : (a.body =
            t === `text/plain`
              ? r.text
              : t === `application/x-www-form-urlencoded` && r.formData
                ? Jt(r.formData)
                : r.formData);
  }
  return new Request(i, a);
}
function Jt(e) {
  let t = new URLSearchParams();
  for (let [n, r] of e.entries()) t.append(n, typeof r == `string` ? r : r.name);
  return t;
}
function Yt(e) {
  let t = new FormData();
  for (let [n, r] of e.entries()) t.append(n, r);
  return t;
}
function Xt(e, t, n, r = !1, i = !1) {
  let a = {},
    o = null,
    s,
    c = !1,
    l = {},
    u = n && Z(n[1]) ? n[1].error : void 0;
  return (
    e.forEach((n) => {
      if (!(n.route.id in t)) return;
      let d = n.route.id,
        f = t[d];
      if ((y(!un(f), `Cannot handle redirect results in processLoaderData`), Z(f))) {
        let t = f.error;
        if ((u !== void 0 && ((t = u), (u = void 0)), (o ||= {}), i)) o[d] = t;
        else {
          let n = en(e, d);
          o[n.route.id] ?? (o[n.route.id] = t);
        }
        r || (a[d] = dt),
          c || ((c = !0), (s = Fe(f.error) ? f.error.status : 500)),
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
function Zt(e, t, n, r, i, a, o) {
  let { loaderData: s, errors: c } = Xt(t, n, r);
  return (
    i
      .filter((e) => !e.matches || e.matches.some((e) => e.shouldLoad))
      .forEach((t) => {
        let { key: n, routeId: r, controller: i } = t;
        if (i && i.signal.aborted) return;
        let s = a[n];
        if ((y(s, `Did not find corresponding fetcher result`), Z(s))) {
          let t = en(e.matches, r);
          (c && c[t.route.id]) || (c = { ...c, [t.route.id]: s.error }), o.delete(n);
        } else if (un(s)) y(!1, `Unhandled fetcher revalidation redirect`);
        else {
          let e = $(s.data);
          o.set(n, e);
        }
      }),
    { loaderData: s, errors: c }
  );
}
function Qt(e, t, n, r) {
  let i = Object.entries(t)
      .filter(([, e]) => e !== dt)
      .reduce((e, [t, n]) => ((e[t] = n), e), {}),
    a = 0;
  for (let o of n) {
    let n = o.route.id;
    if (
      (!t.hasOwnProperty(n) && e.hasOwnProperty(n) && o.route.loader && ((i[n] = e[n]), a++),
      r && r.hasOwnProperty(n))
    )
      break;
  }
  return Object.keys(t).length === 0 && a === Object.keys(e).length ? e : i;
}
function $t(e) {
  return e ? (Z(e[1]) ? { actionData: {} } : { actionData: { [e[0]]: e[1].data } }) : {};
}
function en(e, t) {
  return (
    (t ? e.slice(0, e.findIndex((e) => e.route.id === t) + 1) : [...e])
      .reverse()
      .find((e) => e.route.ErrorBoundary != null || e.route.errorElement != null) || e[0]
  );
}
function tn(e) {
  let t =
    e.length === 1
      ? e[0]
      : e.find((e) => e.index || !e.path || e.path === `/`) || { id: `__shim-error-route__` };
  return { matches: [{ params: {}, pathname: ``, pathnameBase: ``, route: t }], route: t };
}
function X(e, { pathname: t, routeId: n, method: r, type: i, message: a } = {}) {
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
    new U(e || 500, o, Error(s), !0)
  );
}
function nn(e) {
  let t = Object.entries(e);
  for (let e = t.length - 1; e >= 0; e--) {
    let [n, r] = t[e];
    if (un(r)) return { key: n, result: r };
  }
}
function rn(e) {
  return w({ ...(typeof e == `string` ? T(e) : e), hash: `` });
}
function an(e, t) {
  return e.pathname !== t.pathname || e.search !== t.search
    ? !1
    : e.hash === ``
      ? t.hash !== ``
      : e.hash === t.hash || t.hash !== ``;
}
function on(e) {
  return new U(e.init?.status ?? 500, e.init?.statusText ?? `Internal Server Error`, e.data);
}
function sn(e) {
  return (
    typeof e == `object` &&
    !!e &&
    Object.entries(e).every(([e, t]) => typeof e == `string` && cn(t))
  );
}
function cn(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `type` in e &&
    `result` in e &&
    (e.type === `data` || e.type === `error`)
  );
}
function ln(e) {
  return fn(e.result) && at.has(e.result.status);
}
function Z(e) {
  return e.type === `error`;
}
function un(e) {
  return (e && e.type) === `redirect`;
}
function dn(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `type` in e &&
    `data` in e &&
    `init` in e &&
    e.type === `DataWithResponseInit`
  );
}
function fn(e) {
  return (
    e != null &&
    typeof e.status == `number` &&
    typeof e.statusText == `string` &&
    typeof e.headers == `object` &&
    e.body !== void 0
  );
}
function pn(e) {
  return at.has(e);
}
function mn(e) {
  return fn(e) && pn(e.status) && e.headers.has(`Location`);
}
function hn(e) {
  return it.has(e.toUpperCase());
}
function Q(e) {
  return nt.has(e.toUpperCase());
}
function gn(e) {
  return new URLSearchParams(e).getAll(`index`).some((e) => e === ``);
}
function _n(e, t) {
  let n = typeof t == `string` ? T(t).search : t.search;
  if (e[e.length - 1].route.index && gn(n || ``)) return e[e.length - 1];
  let r = De(e);
  return r[r.length - 1];
}
function vn(e, t, n) {
  return {
    url: Ie(e.createURL(t), t),
    pattern: n ? W(n) : ``,
    params: n?.[0]?.params ? { ...n[0].params } : {},
  };
}
function yn(e) {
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
function bn(e, t, n, r) {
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
function xn(e, t, n, r) {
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
function Sn(e, t) {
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
function Cn(e, t) {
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
function $(e) {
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
function wn(e, t) {
  try {
    let n = e.sessionStorage.getItem(ut);
    if (n) {
      let e = JSON.parse(n);
      for (let [n, r] of Object.entries(e || {}))
        r && Array.isArray(r) && t.set(n, new Set(r || []));
    }
  } catch {}
}
function Tn(e, t) {
  if (t.size > 0) {
    let n = {};
    for (let [e, r] of t) n[e] = [...r];
    try {
      e.sessionStorage.setItem(ut, JSON.stringify(n));
    } catch (e) {
      b(!1, `Failed to save applied view transitions in sessionStorage (${e}).`);
    }
  }
}
function En() {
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
var Dn = `REACT_ROUTER_ERROR`,
  On = `REDIRECT`,
  kn = `ROUTE_ERROR_RESPONSE`;
function An(e) {
  if (e.startsWith(`${Dn}:${On}:{`))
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
function jn(e) {
  if (e.startsWith(`${Dn}:${kn}:{`))
    try {
      let t = JSON.parse(e.slice(40));
      if (
        typeof t == `object` &&
        t &&
        typeof t.status == `number` &&
        typeof t.statusText == `string`
      )
        return new U(t.status, t.statusText, t.data);
    } catch {}
}
function Mn(e, { relative: t } = {}) {
  y(Nn(), `useHref() may be used only in the context of a <Router> component.`);
  let { basename: n, navigator: r } = D.useContext(o),
    { hash: i, pathname: a, search: s } = Hn(e, { relative: t }),
    c = a;
  return (
    n !== `/` && (c = a === `/` ? n : H([n, a])), r.createHref({ pathname: c, search: s, hash: i })
  );
}
function Nn() {
  return D.useContext(c) != null;
}
function Pn() {
  return (
    y(Nn(), `useLocation() may be used only in the context of a <Router> component.`),
    D.useContext(c).location
  );
}
function Fn() {
  return D.useContext(c).navigationType;
}
var In = `You should call navigate() in a React.useEffect(), not when your component is first rendered.`;
function Ln() {
  return D.useContext(l) ? or() : Rn();
}
function Rn() {
  y(Nn(), `useNavigate() may be used only in the context of a <Router> component.`);
  let e = D.useContext(r),
    { basename: t, navigator: i } = D.useContext(o),
    { matches: a } = D.useContext(n),
    { pathname: s } = Pn(),
    c = JSON.stringify(V(a)),
    l = D.useRef(!1);
  return (
    D.useLayoutEffect(() => {
      l.current = !0;
    }),
    D.useCallback(
      (n, r = {}) => {
        if ((b(l.current, In), !l.current)) return;
        if (typeof n == `number`) {
          i.go(n);
          return;
        }
        let a = Oe(n, JSON.parse(c), s, r.relative === `path`);
        e == null && t !== `/` && (a.pathname = a.pathname === `/` ? t : H([t, a.pathname])),
          et(typeof n == `string` ? n : w(n), i.createHref(a), Ze(i), `reject`),
          (r.replace ? i.replace : i.push)(a, r.state, r);
      },
      [t, i, c, s, e],
    )
  );
}
var zn = D.createContext(null);
function Bn(e) {
  let t = D.useContext(n).outlet;
  return D.useMemo(() => t && D.createElement(zn.Provider, { value: e }, t), [t, e]);
}
function Vn() {
  let { matches: e } = D.useContext(n);
  return e[e.length - 1]?.params ?? {};
}
function Hn(e, { relative: t } = {}) {
  let { matches: r } = D.useContext(n),
    { pathname: i } = Pn(),
    a = JSON.stringify(V(r));
  return D.useMemo(() => Oe(e, JSON.parse(a), i, t === `path`), [e, a, i, t]);
}
function Un(e, t, r) {
  y(Nn(), `useRoutes() may be used only in the context of a <Router> component.`);
  let { navigator: i } = D.useContext(o),
    { matches: a } = D.useContext(n),
    s = a[a.length - 1],
    l = s ? s.params : {};
  s && s.pathname;
  let u = s ? s.pathnameBase : `/`;
  s && s.route;
  let d = Pn(),
    f;
  if (t) {
    let e = typeof t == `string` ? T(t) : t;
    y(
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
  let h;
  h = r
    ? r.state.matches.length
      ? r.state.matches.map((e) => Object.assign(e, { route: r.manifest[e.route.id] || e.route }))
      : r.router.match(r.state.location)
    : ie(e, { pathname: m });
  let g = Xn(
    h &&
      h.map((e) =>
        Object.assign({}, e, {
          params: Object.assign({}, l, e.params),
          pathname: H([
            u,
            i.encodeLocation
              ? i.encodeLocation(
                  e.pathname.replace(/%/g, `%25`).replace(/\?/g, `%3F`).replace(/#/g, `%23`),
                ).pathname
              : e.pathname,
          ]),
          pathnameBase:
            e.pathnameBase === `/`
              ? u
              : H([
                  u,
                  i.encodeLocation
                    ? i.encodeLocation(
                        e.pathnameBase
                          .replace(/%/g, `%25`)
                          .replace(/\?/g, `%3F`)
                          .replace(/#/g, `%23`),
                      ).pathname
                    : e.pathnameBase,
                ]),
        }),
      ),
    a,
    r,
  );
  return t && g
    ? D.createElement(
        c.Provider,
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
        g,
      )
    : g;
}
function Wn() {
  let e = ar(),
    t = Fe(e) ? `${e.status} ${e.statusText}` : e instanceof Error ? e.message : JSON.stringify(e),
    n = e instanceof Error ? e.stack : null;
  return D.createElement(
    D.Fragment,
    null,
    D.createElement(`h2`, null, `Unexpected Application Error!`),
    D.createElement(`h3`, { style: { fontStyle: `italic` } }, t),
    n
      ? D.createElement(
          `pre`,
          { style: { padding: `0.5rem`, backgroundColor: `rgba(200,200,200, 0.5)` } },
          n,
        )
      : null,
    null,
  );
}
var Gn = D.createElement(Wn, null),
  Kn = class extends D.Component {
    constructor(e) {
      super(e),
        (this.state = { location: e.location, revalidation: e.revalidation, error: e.error });
    }
    static contextType = a;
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
        let t = jn(e.digest);
        t && (e = t);
      }
      let t =
        e === void 0
          ? this.props.children
          : D.createElement(
              n.Provider,
              { value: this.props.routeContext },
              D.createElement(
                l.Provider,
                { value: this.props.routeContext.isDataRoute },
                D.createElement(
                  f.Provider,
                  {
                    value:
                      this.props.routeContext.matches[this.props.routeContext.matches.length - 1]
                        ?.route.id,
                  },
                  D.createElement(d.Provider, { value: e, children: this.props.component }),
                ),
              ),
            );
      return this.context ? D.createElement(Jn, { error: e }, t) : t;
    }
  },
  qn = new WeakMap();
function Jn({ children: e, error: t }) {
  let { basename: n, navigator: r } = D.useContext(o);
  if (typeof t == `object` && t && `digest` in t && typeof t.digest == `string`) {
    let e = An(t.digest);
    if (e) {
      let i = qn.get(t);
      if (i) throw i;
      let a = G(e.location, n),
        o = a.absoluteURL || a.to;
      if ((et(e.location, o, Ze(r), `allow-explicit`), Gt(o)))
        throw Error(`Invalid redirect location`);
      if (Le && !qn.get(t)) {
        if (a.isExternal || e.reloadDocument) window.location.href = o;
        else {
          let n = Promise.resolve().then(() =>
            window.__reactRouterDataRouter.navigate(a.to, { replace: e.replace }),
          );
          throw (qn.set(t, n), n);
        }
      }
      return D.createElement(`meta`, { httpEquiv: `refresh`, content: `0;url=${o}` });
    }
  }
  return e;
}
function Yn({ routeContext: e, match: t, children: i }) {
  let a = D.useContext(r);
  return (
    a &&
      a.static &&
      a.staticContext &&
      (t.route.errorElement || t.route.ErrorBoundary) &&
      (a.staticContext._deepestRenderedBoundaryId = t.route.id),
    D.createElement(
      n.Provider,
      { value: e },
      D.createElement(
        l.Provider,
        { value: e.isDataRoute },
        D.createElement(f.Provider, { value: t.route.id }, i),
      ),
    )
  );
}
function Xn(e, t = [], n) {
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
    y(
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
              pattern: W(r.matches),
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
      (f = n.route.errorElement || Gn),
      o &&
        (s < 0 && c === 0
          ? (cr(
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
                ? D.createElement(n.route.Component, null)
                : n.route.element
                  ? n.route.element
                  : e),
          D.createElement(Yn, {
            match: n,
            routeContext: { outlet: e, matches: m, isDataRoute: r != null },
            children: t,
          })
        );
      };
    return r && (n.route.ErrorBoundary || n.route.errorElement || c === 0)
      ? D.createElement(Kn, {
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
function Zn(e) {
  return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Qn(e) {
  let t = D.useContext(r);
  return y(t, Zn(e)), t;
}
function $n(e) {
  let t = D.useContext(i);
  return y(t, Zn(e)), t;
}
function er(e) {
  let t = D.useContext(s);
  return y(t, Zn(e)), t;
}
function tr(e) {
  let t = D.useContext(u);
  return y(t, Zn(e)), t;
}
function nr(e) {
  let t = D.useContext(f);
  return y(t, `${e} can only be used on routes that contain a unique "id"`), t;
}
function rr() {
  let { navigation: e } = tr(`useNavigation`);
  return D.useMemo(() => {
    let { matches: t, historyAction: n, ...r } = e;
    return r;
  }, [e]);
}
function ir() {
  let { matches: e } = $n(`useMatches`),
    { loaderData: t } = er(`useMatches`);
  return D.useMemo(() => e.map((e) => ae(e, t)), [e, t]);
}
function ar() {
  let e = D.useContext(d),
    t = er(`useRouteError`),
    n = nr(`useRouteError`);
  return e === void 0 ? t.errors?.[n] : e;
}
function or() {
  let { router: e } = Qn(`useNavigate`),
    t = nr(`useNavigate`),
    n = D.useRef(!1);
  return (
    D.useLayoutEffect(() => {
      n.current = !0;
    }),
    D.useCallback(
      async (r, i = {}) => {
        b(n.current, In),
          n.current &&
            (typeof r == `number`
              ? await e.navigate(r)
              : await e.navigate(r, { fromRouteId: t, ...i }));
      },
      [e, t],
    )
  );
}
var sr = {};
function cr(e, t, n) {
  !t && !sr[e] && ((sr[e] = !0), b(!1, n));
}
export {
  Se as A,
  N as C,
  ve as D,
  H as E,
  b as F,
  p as I,
  w as M,
  y as N,
  G as O,
  T as P,
  Pe as S,
  W as T,
  mt as _,
  Mn as a,
  et as b,
  ir as c,
  Fn as d,
  Bn as f,
  Un as g,
  ar as h,
  $n as i,
  v as j,
  Oe as k,
  Ln as l,
  Hn as m,
  Qn as n,
  Nn as o,
  Vn as p,
  er as r,
  Pn as s,
  nr as t,
  rr as u,
  ht as v,
  V as w,
  U as x,
  Ze as y,
};
//# sourceMappingURL=hooks.js.map
