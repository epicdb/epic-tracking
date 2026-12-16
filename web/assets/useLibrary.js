const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f || (m.f = ["assets/global.js", "assets/rolldown-runtime.js", "assets/global.css"]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import { k as t, n } from "./ipc.js";
import { G as r, Lt as i, N as a, ft as o, tt as s } from "./notificationStore.js";
import {
  D as ee,
  E as c,
  Q as l,
  S as u,
  T as d,
  Z as f,
  ft as p,
  kt as m,
  mt as h,
  w as g,
} from "./useLaunchArgsPreview.js";
import { t as _ } from "./useFeatureFlag.js";
import { C as v, l as y, o as b } from "./global.js";
import { i as x, n as S, r as C, t as w } from "./linux-unavailable-apps.js";
import { o as T } from "./productStateStore.js";
var E = {
  all: [`extraLaunchOptions`],
  game: (e) => [`extraLaunchOptions`, e.namespaceId, e.itemId, e.appName],
};
function D(e, t) {
  return s({
    queryKey: E.game(e),
    queryFn: () => n(`get_extra_launch_options`, { appId: e }),
    staleTime: 18e5,
    gcTime: 36e5,
    networkMode: `offlineFirst`,
    enabled: t?.enabled ?? !0,
  });
}
var O = new Set();
function k(e) {
  return e == null ? null : `${e}${e.includes(`?`) ? `&` : `?`}thumb`;
}
function A(e) {
  return { cdnUrl: e.url, localUrl: e.localUrl ?? null, md5: e.md5 ?? null };
}
function j(e) {
  let t = e?.keyImages;
  return !t || t.length === 0
    ? null
    : t.find((e) => e.type === `DieselGameBoxTall`) ||
        t.find((e) => e.type === `Thumbnail`) ||
        t.find((e) => e.type === `DieselGameBox`) ||
        (t[0] ?? null);
}
function M(e) {
  let t = j(e);
  return t ? A(t) : null;
}
var N = e(v(), 1);
function P() {
  let e = _(S, w);
  return (0, N.useMemo)(() => x(e), [e]);
}
var F = 15e3,
  I = 12e4,
  L = 0,
  R = 0,
  z = new Set();
function B(e) {
  z.add(e);
}
function V(e) {
  if (z.size === 0) return !1;
  try {
    return z.has(new URL(e).hostname);
  } catch {
    return !1;
  }
}
function H() {
  (L = 0), (R = 0);
}
function U(e = Date.now()) {
  (L += 1), L >= 3 && (R = e + I);
}
function W(e = Date.now()) {
  return e < R;
}
function G() {
  let [e, t] = (0, N.useState)(!1);
  return (
    (0, N.useEffect)(() => {
      let e,
        n = !1;
      return (
        (async () => {
          try {
            let { listen: t } = await b(
                async () => {
                  let { listen: e } = await import(`./global.js`).then((e) => e.m);
                  return { listen: e };
                },
                __vite__mapDeps([0, 1, 2]),
              ),
              r = await t(`catalog-item-cached-event`, (e) => {
                let { itemId: t, item: n } = e.payload;
                p.getState().addOutOfBandItem(t, n);
              });
            n ? m(r) : (e = r);
          } catch {}
          n || t(!0);
        })(),
        () => {
          (n = !0), m(e);
        }
      );
    }, []),
    e
  );
}
function K() {
  let e = l((e) => e.entries),
    t = q(),
    n = (0, N.useMemo)(() => {
      let n = e.length === 0 ? J : (t) => f(t.library.items, t.accountId, e);
      if (!t) return n;
      let r = new Set(
        t.split(`
`),
      );
      return (e) => n(e).filter((e) => !r.has(a(e.appId)));
    }, [e, t]);
  return s({ ...d, select: n });
}
function q() {
  let e = r() === `Linux`,
    t = P();
  return T((n) => {
    if (!e || t.size === 0) return ``;
    let r = new Set(
      [...t].filter((e) => {
        let t = n.states.get(e);
        return t !== void 0 && t !== `canInstall`;
      }),
    );
    return [...C(t, r)].sort().join(`
`);
  });
}
function J(e) {
  return e.library.items;
}
function Y(e, t) {
  let n = e.getQueryData(g)?.accountId;
  n && l.getState().reconcile(t, n);
}
function X() {
  return s({
    ...d,
    select: (e) => ({
      fromCache: e.library.fromCache,
      cachedAt: e.library.cachedAt,
      accountId: e.accountId,
    }),
  });
}
function Z(e) {
  return s({ ...d, select: (t) => t.library.items.find((t) => t.relationshipId === e) });
}
function Q(e, t, n) {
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
function te(e, t) {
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
function $(e, t, n) {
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
function ne(e, t) {
  let n = new Set(t.map(({ appId: e }) => e.itemId)),
    r = {};
  for (let t of n) {
    let n = e[t];
    n && (r[t] = n);
  }
  return { entries: r, wanted: n.size };
}
function re(e) {
  for (let t in e) {
    let n = M(e[t]);
    if (n && n.localUrl == null) return !0;
  }
  return !1;
}
function ie() {
  let e = o();
  return (0, N.useCallback)(
    (t, r) => {
      if (!r) return;
      n(`recache_cover`, { cdnUrl: r, md5: t }).catch(() => {});
      let i = new Set(t ? [t] : []),
        a = new Set(t ? [] : [r]);
      e.setQueryData(g, (e) => {
        if (!e) return e;
        let t = $(e.catalog, i, a);
        return t === e.catalog ? e : { ...e, catalog: t };
      });
      let o = p.getState(),
        s = $(o.catalog, i, a);
      s !== o.catalog && o.setCatalog(s);
    },
    [e],
  );
}
function ae() {
  let e = o();
  G(),
    (0, N.useEffect)(() => {
      let r = !1,
        a = null,
        o = null,
        s = null,
        l = null,
        d = null,
        f = new Map(),
        _ = new Map(),
        v = null,
        x = () => {
          if (((v = null), f.size === 0 && _.size === 0)) return;
          let t = new Map(f),
            n = new Map(_);
          f.clear(),
            _.clear(),
            e.setQueryData(g, (e) => {
              if (!e) return e;
              let r = Q(e.catalog, t, n);
              return r === e.catalog ? e : { ...e, catalog: r };
            });
          let r = p.getState(),
            i = Q(r.catalog, t, n);
          i !== r.catalog && r.setCatalog(i);
        },
        S = (n, r) => {
          t.getState().setCatalogAuthoritativeReceived(!0), c();
          let i = te(p.getState().catalog, n);
          p.getState().setCatalog(i, { partial: !0 }),
            e.setQueryData(g, (e) => (e ? { ...e, catalog: { ...e.catalog, ...i } } : void 0)),
            r || t.getState().releaseColdCatalogHold(),
            e.invalidateQueries({ queryKey: E.all });
        },
        C = () => {
          d ??= e.getQueryCache().subscribe(() => {
            e.getQueryData(g) && (d?.(), (d = null), T());
          });
        },
        w = (e, t) => {
          let { entries: n, wanted: r } = ne(e, t),
            i = Object.keys(n).length;
          i === 0
            ? y(
                `debug`,
                `Library.MissedCatalogPending`,
                `cached catalog covers none of ${r} library items, waiting for the refresh`,
              )
            : (y(
                `info`,
                `Library.MissedCatalogRecovered`,
                `applying a catalog cached before attach, ${i} of ${r} library items`,
                { count: i },
              ),
              S(n, i < r));
        },
        T = async () => {
          let a = e.getQueryData(g);
          if (!a) C();
          else if (
            !(a.library.items.length === 0 || Object.keys(a.catalog).length > 0) &&
            !t.getState().catalogAuthoritativeReceived
          )
            try {
              let i = await n(`get_catalog`);
              !r &&
                !t.getState().catalogAuthoritativeReceived &&
                e.getQueryData(g)?.accountId === a.accountId &&
                w(i, a.library.items);
            } catch (e) {
              y(`warn`, `Library.MissedCatalogReadFailed`, `cached catalog read failed`, {
                ...i(e),
              });
            }
        };
      return (
        (async () => {
          try {
            let { listen: n } = await b(
              async () => {
                let { listen: e } = await import(`./global.js`).then((e) => e.m);
                return { listen: e };
              },
              __vite__mapDeps([0, 1, 2]),
            );
            if (r) return;
            if (
              ((a = await n(`library-updated-event`, (n) => {
                if (n.payload.refreshFailed) {
                  y(`debug`, `Library.UpdateReceived`, `library refresh failure received`, {
                    context: { refreshFailed: !0 },
                  }),
                    t.getState().setLibraryRefreshFailed(!0);
                  return;
                }
                t.getState().setLibraryRefreshFailed(!1),
                  y(`info`, `Library.UpdateReceived`, `library-updated-event received`, {
                    count: n.payload.items.length,
                    from_cache: n.payload.fromCache,
                  }),
                  t.getState().setLibraryAuthoritativeReceived(!0),
                  ee();
                let r = {
                  items: n.payload.items,
                  fromCache: n.payload.fromCache,
                  cachedAt: n.payload.cachedAt,
                };
                Y(e, r), e.setQueryData(g, (e) => (e ? { ...e, library: r } : void 0));
              })),
              r)
            ) {
              m(a), (a = null);
              return;
            }
            if (
              ((o = await n(`catalog-updated-event`, (e) => {
                if (e.payload.partial !== !0) {
                  let { catalog: t, outOfBand: n } = p.getState(),
                    r = 0;
                  for (let i in t) {
                    if (i in e.payload.catalog || i in n) continue;
                    let a = t[i];
                    a && !h(a.namespace) && r++;
                  }
                  r > 0 &&
                    y(
                      `debug`,
                      `Library.CatalogSnapshotShort`,
                      `final catalog snapshot omits held entries`,
                      {
                        count: r,
                        context: { snapshotSize: Object.keys(e.payload.catalog).length },
                      },
                    );
                }
                S(e.payload.catalog, e.payload.progressive === !0);
              })),
              r)
            ) {
              m(o), (o = null);
              return;
            }
            if (
              ((s = await n(`image-cached-event`, (e) => {
                let { md5: t, localUrl: n, url: r } = e.payload;
                n && (t && f.set(t, n), r && _.set(r, n), v === null && (v = setTimeout(x, 100)));
              })),
              r)
            ) {
              m(s), (s = null);
              return;
            }
            if (
              ((l = await n(`image-mirror-detected-event`, (e) => {
                B(e.payload);
              })),
              r)
            ) {
              m(l), (l = null);
              return;
            }
            T(),
              !u() &&
                e.getQueryState(g)?.fetchStatus !== `fetching` &&
                re(p.getState().catalog) &&
                (y(
                  `info`,
                  `Library.MissedCoversRefetched`,
                  `invalidating bundle for covers missed before attach`,
                ),
                e.invalidateQueries({ queryKey: g, refetchType: `active` }));
          } catch (e) {
            y(
              `warn`,
              `Library.UpdateListenerUnavailable`,
              `library/catalog event listener unavailable`,
              { ...i(e), context: { error: e instanceof Error ? e.message : String(e) } },
            );
          }
        })(),
        () => {
          (r = !0), m(a), m(o), m(s), m(l), d?.(), v !== null && clearTimeout(v);
        }
      );
    }, [e]);
}
export {
  D as _,
  ie as a,
  V as c,
  H as d,
  W as f,
  O as g,
  k as h,
  X as i,
  B as l,
  M as m,
  ae as n,
  G as o,
  P as p,
  Z as r,
  F as s,
  K as t,
  U as u,
};
//# sourceMappingURL=useLibrary.js.map
