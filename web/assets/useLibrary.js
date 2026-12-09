const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f || (m.f = ["assets/global.js", "assets/rolldown-runtime.js", "assets/global.css"]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import { k as t, n } from "./ipc.js";
import { Pt as r, Q as i, lt as a } from "./notificationStore.js";
import {
  D as o,
  E as s,
  Q as c,
  S as l,
  T as u,
  Tt as d,
  Z as f,
  dt as p,
  pt as m,
  w as h,
} from "./useLaunchArgsPreview.js";
import { S as g, a as _, c as v } from "./global.js";
var y = {
  all: [`extraLaunchOptions`],
  game: (e) => [`extraLaunchOptions`, e.namespaceId, e.itemId, e.appName],
};
function b(e, t) {
  return i({
    queryKey: y.game(e),
    queryFn: () => n(`get_extra_launch_options`, { appId: e }),
    staleTime: 18e5,
    gcTime: 36e5,
    networkMode: `offlineFirst`,
    enabled: t?.enabled ?? !0,
  });
}
var x = new Set();
function S(e) {
  return e.localUrl ?? e.url;
}
function C(e) {
  return { cdnUrl: e.url, localUrl: e.localUrl ?? null, md5: e.md5 ?? null };
}
function w(e) {
  let t = e?.keyImages;
  return !t || t.length === 0
    ? null
    : t.find((e) => e.type === `DieselGameBoxTall`) ||
        t.find((e) => e.type === `Thumbnail`) ||
        t.find((e) => e.type === `DieselGameBox`) ||
        (t[0] ?? null);
}
function T(e) {
  let t = w(e);
  return t ? S(t) : null;
}
function E(e) {
  let t = w(e);
  return t ? C(t) : null;
}
var D = e(g(), 1),
  O = 15e3,
  k = 12e4,
  A = 0,
  j = 0,
  M = new Set();
function N(e) {
  M.add(e);
}
function P(e) {
  if (M.size === 0) return !1;
  try {
    return M.has(new URL(e).hostname);
  } catch {
    return !1;
  }
}
function F() {
  (A = 0), (j = 0);
}
function I(e = Date.now()) {
  (A += 1), A >= 3 && (j = e + k);
}
function L(e = Date.now()) {
  return e < j;
}
function R() {
  let [e, t] = (0, D.useState)(!1);
  return (
    (0, D.useEffect)(() => {
      let e,
        n = !1;
      return (
        (async () => {
          try {
            let { listen: t } = await _(
                async () => {
                  let { listen: e } = await import(`./global.js`).then((e) => e.p);
                  return { listen: e };
                },
                __vite__mapDeps([0, 1, 2]),
              ),
              r = await t(`catalog-item-cached-event`, (e) => {
                let { itemId: t, item: n } = e.payload;
                p.getState().addOutOfBandItem(t, n);
              });
            n ? d(r) : (e = r);
          } catch {}
          n || t(!0);
        })(),
        () => {
          (n = !0), d(e);
        }
      );
    }, []),
    e
  );
}
function z() {
  let e = c((e) => e.entries),
    t = (0, D.useMemo)(() => (e.length === 0 ? B : (t) => f(t.library.items, t.accountId, e)), [e]);
  return i({ ...u, select: t });
}
function B(e) {
  return e.library.items;
}
function V(e, t) {
  let n = e.getQueryData(h)?.accountId;
  n && c.getState().reconcile(t, n);
}
function H() {
  return i({
    ...u,
    select: (e) => ({
      fromCache: e.library.fromCache,
      cachedAt: e.library.cachedAt,
      accountId: e.accountId,
    }),
  });
}
function U(e) {
  return i({ ...u, select: (t) => t.library.items.find((t) => t.relationshipId === e) });
}
function W(e, t, n) {
  let r = null;
  for (let i in e) {
    let a = e[i],
      o = !1,
      s = a.keyImages.map((e) => {
        let r = e.md5 ? t.get(e.md5) : n.get(e.url);
        return r && e.localUrl !== r ? ((o = !0), { ...e, localUrl: r }) : e;
      });
    o && ((r ||= { ...e }), (r[i] = { ...a, keyImages: s }));
  }
  return r ?? e;
}
function G(e, t) {
  let n = null;
  for (let r in t) {
    let i = e[r];
    if (!i) continue;
    let a = t[r],
      o = !1,
      s = a.keyImages.map((e) => {
        if (e.localUrl) return e;
        let t = i.keyImages.find((t) => (e.md5 ? t.md5 === e.md5 : !t.md5 && t.url === e.url));
        return t?.localUrl ? ((o = !0), { ...e, localUrl: t.localUrl }) : e;
      });
    o && ((n ||= { ...t }), (n[r] = { ...a, keyImages: s }));
  }
  return n ?? t;
}
function K(e, t, n) {
  let r = null;
  for (let i in e) {
    let a = e[i],
      o = !1,
      s = a.keyImages.map((e) =>
        !e.localUrl || !(e.md5 ? t.has(e.md5) : n.has(e.url))
          ? e
          : ((o = !0), { ...e, localUrl: null }),
      );
    o && ((r ||= { ...e }), (r[i] = { ...a, keyImages: s }));
  }
  return r ?? e;
}
function q(e, t) {
  let n = new Set(t.map(({ appId: e }) => e.itemId)),
    r = {};
  for (let t of n) {
    let n = e[t];
    n && (r[t] = n);
  }
  return { entries: r, wanted: n.size };
}
function J(e) {
  for (let t in e) {
    let n = E(e[t]);
    if (n && n.localUrl == null) return !0;
  }
  return !1;
}
function Y() {
  let e = a();
  return (0, D.useCallback)(
    (t, r) => {
      if (!r) return;
      n(`recache_cover`, { cdnUrl: r, md5: t }).catch(() => {});
      let i = new Set(t ? [t] : []),
        a = new Set(t ? [] : [r]);
      e.setQueryData(h, (e) => {
        if (!e) return e;
        let t = K(e.catalog, i, a);
        return t === e.catalog ? e : { ...e, catalog: t };
      });
      let o = p.getState(),
        s = K(o.catalog, i, a);
      s !== o.catalog && o.setCatalog(s);
    },
    [e],
  );
}
function X() {
  let e = a();
  R(),
    (0, D.useEffect)(() => {
      let i = !1,
        a = null,
        c = null,
        u = null,
        f = null,
        g = null,
        b = new Map(),
        x = new Map(),
        S = null,
        C = () => {
          if (((S = null), b.size === 0 && x.size === 0)) return;
          let t = new Map(b),
            n = new Map(x);
          b.clear(),
            x.clear(),
            e.setQueryData(h, (e) => {
              if (!e) return e;
              let r = W(e.catalog, t, n);
              return r === e.catalog ? e : { ...e, catalog: r };
            });
          let r = p.getState(),
            i = W(r.catalog, t, n);
          i !== r.catalog && r.setCatalog(i);
        },
        w = (n, r) => {
          t.getState().setCatalogAuthoritativeReceived(!0), s();
          let i = G(p.getState().catalog, n);
          p.getState().setCatalog(i, { partial: !0 }),
            e.setQueryData(h, (e) => (e ? { ...e, catalog: { ...e.catalog, ...i } } : void 0)),
            r || t.getState().releaseColdCatalogHold(),
            e.invalidateQueries({ queryKey: y.all });
        },
        T = () => {
          g ??= e.getQueryCache().subscribe(() => {
            e.getQueryData(h) && (g?.(), (g = null), D());
          });
        },
        E = (e, t) => {
          let { entries: n, wanted: r } = q(e, t),
            i = Object.keys(n).length;
          i === 0
            ? v(
                `debug`,
                `Library.MissedCatalogPending`,
                `cached catalog covers none of ${r} library items, waiting for the refresh`,
              )
            : (v(
                `info`,
                `Library.MissedCatalogRecovered`,
                `applying a catalog cached before attach, ${i} of ${r} library items`,
                { count: i },
              ),
              w(n, i < r));
        },
        D = async () => {
          let a = e.getQueryData(h);
          if (!a) T();
          else if (
            !(a.library.items.length === 0 || Object.keys(a.catalog).length > 0) &&
            !t.getState().catalogAuthoritativeReceived
          )
            try {
              let r = await n(`get_catalog`);
              !i &&
                !t.getState().catalogAuthoritativeReceived &&
                e.getQueryData(h)?.accountId === a.accountId &&
                E(r, a.library.items);
            } catch (e) {
              v(`warn`, `Library.MissedCatalogReadFailed`, `cached catalog read failed`, {
                ...r(e),
              });
            }
        };
      return (
        (async () => {
          try {
            let { listen: n } = await _(
              async () => {
                let { listen: e } = await import(`./global.js`).then((e) => e.p);
                return { listen: e };
              },
              __vite__mapDeps([0, 1, 2]),
            );
            if (i) return;
            if (
              ((a = await n(`library-updated-event`, (n) => {
                if (n.payload.refreshFailed) {
                  v(`debug`, `Library.UpdateReceived`, `library refresh failure received`, {
                    context: { refreshFailed: !0 },
                  }),
                    t.getState().setLibraryRefreshFailed(!0);
                  return;
                }
                t.getState().setLibraryRefreshFailed(!1),
                  v(`info`, `Library.UpdateReceived`, `library-updated-event received`, {
                    count: n.payload.items.length,
                    from_cache: n.payload.fromCache,
                  }),
                  t.getState().setLibraryAuthoritativeReceived(!0),
                  o();
                let r = {
                  items: n.payload.items,
                  fromCache: n.payload.fromCache,
                  cachedAt: n.payload.cachedAt,
                };
                V(e, r), e.setQueryData(h, (e) => (e ? { ...e, library: r } : void 0));
              })),
              i)
            ) {
              d(a), (a = null);
              return;
            }
            if (
              ((c = await n(`catalog-updated-event`, (e) => {
                if (e.payload.partial !== !0) {
                  let { catalog: t, outOfBand: n } = p.getState(),
                    r = 0;
                  for (let i in t) {
                    if (i in e.payload.catalog || i in n) continue;
                    let a = t[i];
                    a && !m(a.namespace) && r++;
                  }
                  r > 0 &&
                    v(
                      `debug`,
                      `Library.CatalogSnapshotShort`,
                      `final catalog snapshot omits held entries`,
                      {
                        count: r,
                        context: { snapshotSize: Object.keys(e.payload.catalog).length },
                      },
                    );
                }
                w(e.payload.catalog, e.payload.progressive === !0);
              })),
              i)
            ) {
              d(c), (c = null);
              return;
            }
            if (
              ((u = await n(`image-cached-event`, (e) => {
                let { md5: t, localUrl: n, url: r } = e.payload;
                n && (t && b.set(t, n), r && x.set(r, n), S === null && (S = setTimeout(C, 100)));
              })),
              i)
            ) {
              d(u), (u = null);
              return;
            }
            if (
              ((f = await n(`image-mirror-detected-event`, (e) => {
                N(e.payload);
              })),
              i)
            ) {
              d(f), (f = null);
              return;
            }
            D(),
              !l() &&
                e.getQueryState(h)?.fetchStatus !== `fetching` &&
                J(p.getState().catalog) &&
                (v(
                  `info`,
                  `Library.MissedCoversRefetched`,
                  `invalidating bundle for covers missed before attach`,
                ),
                e.invalidateQueries({ queryKey: h, refetchType: `active` }));
          } catch (e) {
            v(
              `warn`,
              `Library.UpdateListenerUnavailable`,
              `library/catalog event listener unavailable`,
              { ...r(e), context: { error: e instanceof Error ? e.message : String(e) } },
            );
          }
        })(),
        () => {
          (i = !0), d(a), d(c), d(u), d(f), g?.(), S !== null && clearTimeout(S);
        }
      );
    }, [e]);
}
export {
  Y as a,
  P as c,
  F as d,
  L as f,
  b as g,
  x as h,
  H as i,
  N as l,
  T as m,
  X as n,
  R as o,
  E as p,
  U as r,
  O as s,
  z as t,
  I as u,
};
//# sourceMappingURL=useLibrary.js.map
