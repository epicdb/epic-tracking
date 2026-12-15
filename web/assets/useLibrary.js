const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f || (m.f = ["assets/global.js", "assets/rolldown-runtime.js", "assets/global.css"]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import { k as t, n } from "./ipc.js";
import { It as r, M as i, W as a, dt as o, et as s } from "./notificationStore.js";
import {
  D as c,
  E as l,
  Q as u,
  S as ee,
  T as d,
  Z as f,
  ft as p,
  kt as m,
  mt as h,
  w as g,
} from "./useLaunchArgsPreview.js";
import { t as _ } from "./useFeatureFlag.js";
import { S as v, a as y, c as b } from "./global.js";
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
  return { cdnUrl: e.url, localUrl: e.localUrl ?? null, md5: e.md5 ?? null };
}
function A(e) {
  let t = e?.keyImages;
  return !t || t.length === 0
    ? null
    : t.find((e) => e.type === `DieselGameBoxTall`) ||
        t.find((e) => e.type === `Thumbnail`) ||
        t.find((e) => e.type === `DieselGameBox`) ||
        (t[0] ?? null);
}
function j(e) {
  let t = A(e);
  return t ? k(t) : null;
}
var M = e(v(), 1);
function N() {
  let e = _(S, w);
  return (0, M.useMemo)(() => x(e), [e]);
}
var P = 15e3,
  F = 12e4,
  I = 0,
  L = 0,
  R = new Set();
function z(e) {
  R.add(e);
}
function B(e) {
  if (R.size === 0) return !1;
  try {
    return R.has(new URL(e).hostname);
  } catch {
    return !1;
  }
}
function V() {
  (I = 0), (L = 0);
}
function H(e = Date.now()) {
  (I += 1), I >= 3 && (L = e + F);
}
function U(e = Date.now()) {
  return e < L;
}
function W() {
  let [e, t] = (0, M.useState)(!1);
  return (
    (0, M.useEffect)(() => {
      let e,
        n = !1;
      return (
        (async () => {
          try {
            let { listen: t } = await y(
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
function G() {
  let e = u((e) => e.entries),
    t = K(),
    n = (0, M.useMemo)(() => {
      let n = e.length === 0 ? q : (t) => f(t.library.items, t.accountId, e);
      if (!t) return n;
      let r = new Set(
        t.split(`
`),
      );
      return (e) => n(e).filter((e) => !r.has(i(e.appId)));
    }, [e, t]);
  return s({ ...d, select: n });
}
function K() {
  let e = a() === `Linux`,
    t = N();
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
function q(e) {
  return e.library.items;
}
function J(e, t) {
  let n = e.getQueryData(g)?.accountId;
  n && u.getState().reconcile(t, n);
}
function Y() {
  return s({
    ...d,
    select: (e) => ({
      fromCache: e.library.fromCache,
      cachedAt: e.library.cachedAt,
      accountId: e.accountId,
    }),
  });
}
function X(e) {
  return s({ ...d, select: (t) => t.library.items.find((t) => t.relationshipId === e) });
}
function Z(e, t, n) {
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
function Q(e, t) {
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
function te(e, t) {
  let n = new Set(t.map(({ appId: e }) => e.itemId)),
    r = {};
  for (let t of n) {
    let n = e[t];
    n && (r[t] = n);
  }
  return { entries: r, wanted: n.size };
}
function ne(e) {
  for (let t in e) {
    let n = j(e[t]);
    if (n && n.localUrl == null) return !0;
  }
  return !1;
}
function re() {
  let e = o();
  return (0, M.useCallback)(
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
function ie() {
  let e = o();
  W(),
    (0, M.useEffect)(() => {
      let i = !1,
        a = null,
        o = null,
        s = null,
        u = null,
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
              let r = Z(e.catalog, t, n);
              return r === e.catalog ? e : { ...e, catalog: r };
            });
          let r = p.getState(),
            i = Z(r.catalog, t, n);
          i !== r.catalog && r.setCatalog(i);
        },
        S = (n, r) => {
          t.getState().setCatalogAuthoritativeReceived(!0), l();
          let i = Q(p.getState().catalog, n);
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
          let { entries: n, wanted: r } = te(e, t),
            i = Object.keys(n).length;
          i === 0
            ? b(
                `debug`,
                `Library.MissedCatalogPending`,
                `cached catalog covers none of ${r} library items, waiting for the refresh`,
              )
            : (b(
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
              let r = await n(`get_catalog`);
              !i &&
                !t.getState().catalogAuthoritativeReceived &&
                e.getQueryData(g)?.accountId === a.accountId &&
                w(r, a.library.items);
            } catch (e) {
              b(`warn`, `Library.MissedCatalogReadFailed`, `cached catalog read failed`, {
                ...r(e),
              });
            }
        };
      return (
        (async () => {
          try {
            let { listen: n } = await y(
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
                  b(`debug`, `Library.UpdateReceived`, `library refresh failure received`, {
                    context: { refreshFailed: !0 },
                  }),
                    t.getState().setLibraryRefreshFailed(!0);
                  return;
                }
                t.getState().setLibraryRefreshFailed(!1),
                  b(`info`, `Library.UpdateReceived`, `library-updated-event received`, {
                    count: n.payload.items.length,
                    from_cache: n.payload.fromCache,
                  }),
                  t.getState().setLibraryAuthoritativeReceived(!0),
                  c();
                let r = {
                  items: n.payload.items,
                  fromCache: n.payload.fromCache,
                  cachedAt: n.payload.cachedAt,
                };
                J(e, r), e.setQueryData(g, (e) => (e ? { ...e, library: r } : void 0));
              })),
              i)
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
                    b(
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
              i)
            ) {
              m(o), (o = null);
              return;
            }
            if (
              ((s = await n(`image-cached-event`, (e) => {
                let { md5: t, localUrl: n, url: r } = e.payload;
                n && (t && f.set(t, n), r && _.set(r, n), v === null && (v = setTimeout(x, 100)));
              })),
              i)
            ) {
              m(s), (s = null);
              return;
            }
            if (
              ((u = await n(`image-mirror-detected-event`, (e) => {
                z(e.payload);
              })),
              i)
            ) {
              m(u), (u = null);
              return;
            }
            T(),
              !ee() &&
                e.getQueryState(g)?.fetchStatus !== `fetching` &&
                ne(p.getState().catalog) &&
                (b(
                  `info`,
                  `Library.MissedCoversRefetched`,
                  `invalidating bundle for covers missed before attach`,
                ),
                e.invalidateQueries({ queryKey: g, refetchType: `active` }));
          } catch (e) {
            b(
              `warn`,
              `Library.UpdateListenerUnavailable`,
              `library/catalog event listener unavailable`,
              { ...r(e), context: { error: e instanceof Error ? e.message : String(e) } },
            );
          }
        })(),
        () => {
          (i = !0), m(a), m(o), m(s), m(u), d?.(), v !== null && clearTimeout(v);
        }
      );
    }, [e]);
}
export {
  re as a,
  B as c,
  V as d,
  U as f,
  D as g,
  O as h,
  Y as i,
  z as l,
  j as m,
  ie as n,
  W as o,
  N as p,
  X as r,
  P as s,
  G as t,
  H as u,
};
//# sourceMappingURL=useLibrary.js.map
