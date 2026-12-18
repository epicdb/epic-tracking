const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f || (m.f = ["assets/global.js", "assets/rolldown-runtime.js", "assets/global.css"]),
) => i.map((i) => d[i]);
import { n as e, r as t } from "./rolldown-runtime.js";
import { C as n, l as r, o as i } from "./global.js";
import { Rt as a, pt as o, tt as s } from "./notificationStore.js";
import { n as c } from "./ipc.js";
import { Nt as l, gt as u } from "./useLaunchArgsPreview.js";
import { B as d } from "./EdsViewModeSelect.js";
import { r as f } from "./bindings.js";
var p = `/assets/UE.jpg`,
  m = `/assets/UE50.jpg`,
  h = `/assets/UE51.jpg`,
  g = `/assets/UE52.jpg`,
  _ = `/assets/UE53.jpg`,
  v = `/assets/UE54.jpg`,
  y = `/assets/UE55.jpg`,
  b = `/assets/UE56.jpg`,
  x = `/assets/UE57.jpg`,
  S = `/assets/UE58.jpg`,
  C = `/assets/UE59.jpg`,
  w = `/assets/UE59-preview-2.jpg`,
  T = p,
  E = { "5.0": m, 5.1: h, 5.2: g, 5.3: _, 5.4: v, 5.5: y, 5.6: b, 5.7: x, 5.8: S, 5.9: C },
  D = { "5.9 Preview 2": w };
function O(e) {
  if (!e) return null;
  let t = e.match(/^(\d+\.\d+\.\d+)/);
  return t ? t[1] : null;
}
function k(e, t, n) {
  let r = t
    ? t.type === `numbered`
      ? t.majorMinor
      : null
    : (e.match(/^UE[_-]?(\d+\.\d+)$/i)?.[1] ?? null);
  if (!r) return T;
  let i = n?.trim();
  return (i && D[`${r} ${i}`]) || E[r] || T;
}
function A(e, t) {
  let n = t?.trim();
  return !n || e.endsWith(n) ? e : `${e} ${n}`;
}
function j(e, t) {
  return (
    e.installedVersionTitle?.trim() ||
    (e.identity?.type === `numbered` &&
      (e.installedKind ?? e.kind) === `preview` &&
      e.installedVersion &&
      t.trim()) ||
    void 0
  );
}
function M(e) {
  let t = e.replace(/^UE[_-]?/i, ``);
  return t && t !== e ? `Unreal Engine ${t}` : e;
}
var N = t(n(), 1),
  P = new Map();
function F(e) {
  let t = new Set();
  return {
    handlers: t,
    registration: i(
      async () => {
        let { listen: e } = await import(`./global.js`).then((e) => e.m);
        return { listen: e };
      },
      __vite__mapDeps([0, 1, 2]),
    )
      .then(({ listen: n }) =>
        n(e, (e) => {
          for (let n of [...t]) n(e.payload);
        }),
      )
      .catch(() => null),
  };
}
function I(e, t) {
  let n = P.get(e);
  n || ((n = F(e)), P.set(e, n));
  let r = t;
  n.handlers.add(r);
  let i = n;
  return () => {
    !i.handlers.delete(r) ||
      i.handlers.size > 0 ||
      (P.get(e) === i && P.delete(e), i.registration.then((e) => e?.()));
  };
}
var L = e({ engineKeys: () => R, listEngineVersions: () => V }),
  R = { all: [`engines`] };
function z(e) {
  return e.replace(/\s(\d+)\.\d[\w.]*$/, ` $1`);
}
function B(e) {
  let t =
    e.keyImages.length > 0
      ? e.keyImages
      : [{ type: `DieselGameBoxTall`, url: k(e.appId.appName, e.identity, e.versionTitle) }];
  return {
    id: e.appId.itemId,
    namespace: e.appId.namespaceId,
    title: e.title,
    keyImages: t,
    categories: [{ path: `software` }, { path: `engines` }],
    releaseInfo: e.releaseInfo,
    mainGameItem: null,
  };
}
function V() {
  return c(`list_engine_versions`);
}
function H(e, t, n) {
  return t === `installed` && e.installedVersion ? j(e, n) : e.versionTitle?.trim() || void 0;
}
function U() {
  let { t: e } = d(`uePdp`),
    t = e(`versionPicker.preview`),
    { data: n } = s({ queryKey: R.all, queryFn: V, enabled: !1 });
  return (0, N.useCallback)(
    (e, r = `offered`) => {
      let i = n?.find((t) => t.appId.appName === e);
      return k(e, i?.identity, i && H(i, r, t));
    },
    [n, t],
  );
}
function W(e = !1) {
  let { t } = d(`uePdp`),
    n = t(`versionPicker.preview`),
    { data: r } = s({ queryKey: R.all, queryFn: V, enabled: e, staleTime: 3e5 });
  return (0, N.useCallback)(
    (e, t = `offered`) => {
      let i = r?.find((t) => t.appId.appName === e);
      if (!i?.title) return;
      if (t === `offered` || !i.installedVersion || i.identity?.type !== `numbered`) return i.title;
      let a = i.versionTitle?.trim();
      return A(
        a && i.title.endsWith(` ${a}`) ? i.title.slice(0, -(a.length + 1)) : i.title,
        H(i, t, n),
      );
    },
    [r, n],
  );
}
function G() {
  let { data: e } = s({ queryKey: R.all, queryFn: V, enabled: !1 });
  return e ?? void 0;
}
async function K(e) {
  try {
    return (
      (await e.ensureQueryData({
        queryKey: R.all,
        queryFn: V,
        retry: !1,
        meta: { errorReported: !0 },
      })) ?? []
    );
  } catch (e) {
    return (
      r(`warn`, `Engines.EngineListUnavailable`, `engine list unavailable for an install path`, {
        ...a(e),
      }),
      []
    );
  }
}
var q;
function J() {
  let e = o(),
    t = s({ queryKey: R.all, queryFn: V, staleTime: 3e5 });
  (0, N.useEffect)(
    () =>
      I(`engines-updated-event`, (t) => {
        e.setQueryData(R.all, t);
      }),
    [e],
  );
  let n = t.data;
  return (
    (0, N.useEffect)(() => {
      if (!n || n.length === 0 || n === q) return;
      q = n;
      let e = {},
        t = new Set();
      for (let r of n) {
        if (r.appId.namespaceId !== `ue`) continue;
        let n = r.appId.itemId;
        e[n] ? t.add(n) : (e[n] = B(r));
      }
      for (let n of t) {
        let t = e[n];
        e[n] = { ...t, title: z(t.title) };
      }
      u.setState((t) => ({ catalog: { ...t.catalog, ...e } }));
    }, [n]),
    { engines: n ?? [], isLoading: t.isLoading, isError: t.isError, refetch: t.refetch }
  );
}
function Y() {
  let e = o();
  (0, N.useEffect)(() => {
    let t = !1,
      n = null;
    return (
      (async () => {
        try {
          let r = await f.installDiskSizesUpdatedEvent.listen(() => {
            e.invalidateQueries({ queryKey: R.all });
          });
          t ? l(r) : (n = r);
        } catch {
          r(
            `debug`,
            `Engines.DiskSizesListenerUnavailable`,
            `Install disk sizes listener not available (browser mode)`,
          );
        }
      })(),
      () => {
        (t = !0), l(n);
      }
    );
  }, [e]);
}
export {
  W as a,
  L as c,
  k as d,
  M as f,
  A as h,
  Y as i,
  I as l,
  O as m,
  K as n,
  G as o,
  j as p,
  U as r,
  J as s,
  R as t,
  T as u,
};
//# sourceMappingURL=useEngines.js.map
