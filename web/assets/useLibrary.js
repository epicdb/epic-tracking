const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f || (m.f = ["assets/global.js", "assets/rolldown-runtime.js", "assets/global.css"]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import { A as t, n } from "./ipc.js";
import { G as r, N as i, Rt as a, pt as o, tt as s } from "./notificationStore.js";
import {
  D as c,
  E as l,
  Nt as u,
  O as d,
  et as f,
  gt as p,
  k as m,
  tt as h,
  vt as ee,
  w as te,
} from "./useLaunchArgsPreview.js";
import { t as g } from "./useFeatureFlag.js";
import { C as _, l as v, o as y } from "./global.js";
import { i as b, n as x, r as S, t as C } from "./linux-unavailable-apps.js";
import { o as w } from "./productStateStore.js";
var T = {
  all: [`extraLaunchOptions`],
  game: (e) => [`extraLaunchOptions`, e.namespaceId, e.itemId, e.appName],
};
function E(e, t) {
  return s({
    queryKey: T.game(e),
    queryFn: () => n(`get_extra_launch_options`, { appId: e }),
    staleTime: 18e5,
    gcTime: 36e5,
    networkMode: `offlineFirst`,
    enabled: t?.enabled ?? !0,
  });
}
var D = new Set();
function O(e) {
  return e == null ? null : `${e}${e.includes(`?`) ? `&` : `?`}thumb`;
}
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
var M = e(_(), 1);
function N() {
  let e = g(x, C);
  return (0, M.useMemo)(() => b(e), [e]);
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
                  let { listen: e } = await import(`./global.js`).then((e) => e.m);
                  return { listen: e };
                },
                __vite__mapDeps([0, 1, 2]),
              ),
              r = await t(`catalog-item-cached-event`, (e) => {
                let { itemId: t, item: n } = e.payload;
                p.getState().addOutOfBandItem(t, n);
              });
            n ? u(r) : (e = r);
          } catch {}
          n || t(!0);
        })(),
        () => {
          (n = !0), u(e);
        }
      );
    }, []),
    e
  );
}
function G() {
  let e = h((e) => e.entries),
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
  return s({ ...c, select: n });
}
function K() {
  let e = r() === `Linux`,
    t = N();
  return w((n) => {
    if (!e || t.size === 0) return ``;
    let r = new Set(
      [...t].filter((e) => {
        let t = n.states.get(e);
        return t !== void 0 && t !== `canInstall`;
      }),
    );
    return [...S(t, r)].sort().join(`
`);
  });
}
function q(e) {
  return e.library.items;
}
function J(e, t) {
  let n = e.getQueryData(l)?.accountId;
  n && h.getState().reconcile(t, n);
}
function Y() {
  return s({
    ...c,
    select: (e) => ({
      fromCache: e.library.fromCache,
      cachedAt: e.library.cachedAt,
      accountId: e.accountId,
      walkComplete: e.library.walkComplete === !0,
    }),
  });
}
function X(e) {
  return s({ ...c, select: (t) => t.library.items.find((t) => t.relationshipId === e) });
}
function Z(e) {
  let t = (0, M.useCallback)((t) => t.library.items.find((t) => t.appId.appName === e)?.appId, [e]);
  return s({ ...c, enabled: !1, select: t }).data;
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
function ne(e, t) {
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
function re(e, t) {
  let n = new Set(t.map(({ appId: e }) => e.itemId)),
    r = {};
  for (let t of n) {
    let n = e[t];
    n && (r[t] = n);
  }
  return { entries: r, wanted: n.size };
}
function ie(e) {
  for (let t in e) {
    let n = j(e[t]);
    if (n && n.localUrl == null) return !0;
  }
  return !1;
}
function ae() {
  let e = o();
  return (0, M.useCallback)(
    (t, r) => {
      if (!r) return;
      n(`recache_cover`, { cdnUrl: r, md5: t }).catch(() => {});
      let i = new Set(t ? [t] : []),
        a = new Set(t ? [] : [r]);
      e.setQueryData(l, (e) => {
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
function oe() {
  let e = o();
  W(),
    (0, M.useEffect)(() => {
      let r = !1,
        i = null,
        o = null,
        s = null,
        c = null,
        f = null,
        h = new Map(),
        g = new Map(),
        _ = null,
        b = () => {
          if (((_ = null), h.size === 0 && g.size === 0)) return;
          let t = new Map(h),
            n = new Map(g);
          h.clear(),
            g.clear(),
            e.setQueryData(l, (e) => {
              if (!e) return e;
              let r = Q(e.catalog, t, n);
              return r === e.catalog ? e : { ...e, catalog: r };
            });
          let r = p.getState(),
            i = Q(r.catalog, t, n);
          i !== r.catalog && r.setCatalog(i);
        },
        x = (n, r) => {
          t.getState().setCatalogAuthoritativeReceived(!0), d();
          let i = ne(p.getState().catalog, n);
          p.getState().setCatalog(i, { partial: !0 }),
            e.setQueryData(l, (e) => (e ? { ...e, catalog: { ...e.catalog, ...i } } : void 0)),
            r || t.getState().releaseColdCatalogHold(),
            e.invalidateQueries({ queryKey: T.all });
        },
        S = () => {
          f ??= e.getQueryCache().subscribe(() => {
            e.getQueryData(l) && (f?.(), (f = null), w());
          });
        },
        C = (e, t) => {
          let { entries: n, wanted: r } = re(e, t),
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
              x(n, i < r));
        },
        w = async () => {
          let i = e.getQueryData(l);
          if (!i) S();
          else if (
            !(i.library.items.length === 0 || Object.keys(i.catalog).length > 0) &&
            !t.getState().catalogAuthoritativeReceived
          )
            try {
              let a = await n(`get_catalog`);
              !r &&
                !t.getState().catalogAuthoritativeReceived &&
                e.getQueryData(l)?.accountId === i.accountId &&
                C(a, i.library.items);
            } catch (e) {
              v(`warn`, `Library.MissedCatalogReadFailed`, `cached catalog read failed`, {
                ...a(e),
              });
            }
        };
      return (
        (async () => {
          try {
            let { listen: n } = await y(
              async () => {
                let { listen: e } = await import(`./global.js`).then((e) => e.m);
                return { listen: e };
              },
              __vite__mapDeps([0, 1, 2]),
            );
            if (r) return;
            if (
              ((i = await n(`library-updated-event`, (n) => {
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
                  m();
                let r = {
                  items: n.payload.items,
                  fromCache: n.payload.fromCache,
                  cachedAt: n.payload.cachedAt,
                  walkComplete: n.payload.walkComplete,
                };
                if ((J(e, r), !e.setQueryData(l, (e) => (e ? { ...e, library: r } : void 0)))) {
                  let t = { queryKey: l, exact: !0 };
                  e.cancelQueries(t).then(() => e.invalidateQueries(t));
                }
              })),
              r)
            ) {
              u(i), (i = null);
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
                    a && !ee(a.namespace) && r++;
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
                x(e.payload.catalog, e.payload.progressive === !0);
              })),
              r)
            ) {
              u(o), (o = null);
              return;
            }
            if (
              ((s = await n(`image-cached-event`, (e) => {
                let { md5: t, localUrl: n, url: r } = e.payload;
                n && (t && h.set(t, n), r && g.set(r, n), _ === null && (_ = setTimeout(b, 100)));
              })),
              r)
            ) {
              u(s), (s = null);
              return;
            }
            if (
              ((c = await n(`image-mirror-detected-event`, (e) => {
                z(e.payload);
              })),
              r)
            ) {
              u(c), (c = null);
              return;
            }
            w(),
              !te() &&
                e.getQueryState(l)?.fetchStatus !== `fetching` &&
                ie(p.getState().catalog) &&
                (v(
                  `info`,
                  `Library.MissedCoversRefetched`,
                  `invalidating bundle for covers missed before attach`,
                ),
                e.invalidateQueries({ queryKey: l, refetchType: `active` }));
          } catch (e) {
            v(
              `warn`,
              `Library.UpdateListenerUnavailable`,
              `library/catalog event listener unavailable`,
              { ...a(e), context: { error: e instanceof Error ? e.message : String(e) } },
            );
          }
        })(),
        () => {
          (r = !0), u(i), u(o), u(s), u(c), f?.(), _ !== null && clearTimeout(_);
        }
      );
    }, [e]);
}
export {
  D as _,
  Y as a,
  P as c,
  H as d,
  V as f,
  O as g,
  j as h,
  X as i,
  B as l,
  N as m,
  G as n,
  ae as o,
  U as p,
  oe as r,
  W as s,
  Z as t,
  z as u,
  E as v,
};
//# sourceMappingURL=useLibrary.js.map
