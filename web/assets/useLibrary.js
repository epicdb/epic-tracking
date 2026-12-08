const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f || (m.f = ["assets/global.js", "assets/rolldown-runtime.js", "assets/global.css"]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import { k as t, n } from "./ipc.js";
import { A as r, H as i, Pt as a, Q as o, lt as s } from "./notificationStore.js";
import {
  D as ee,
  E as c,
  Q as l,
  S as te,
  T as u,
  Tt as d,
  Z as f,
  dt as p,
  pt as m,
  w as h,
} from "./useLaunchArgsPreview.js";
import { t as g } from "./useFeatureFlag.js";
import { S as _, a as v, c as y } from "./global.js";
import { i as b, n as x, r as S, t as C } from "./linux-unavailable-apps.js";
import { o as w } from "./productStateStore.js";
var T = {
  all: [`extraLaunchOptions`],
  game: (e) => [`extraLaunchOptions`, e.namespaceId, e.itemId, e.appName],
};
function E(e, t) {
  return o({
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
  return e.localUrl ?? e.url;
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
  return t ? O(t) : null;
}
function M(e) {
  let t = A(e);
  return t ? k(t) : null;
}
var N = e(_(), 1);
function P() {
  let e = g(x, C);
  return (0, N.useMemo)(() => b(e), [e]);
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
            let { listen: t } = await v(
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
function K() {
  let e = l((e) => e.entries),
    t = q(),
    n = (0, N.useMemo)(() => {
      let n = e.length === 0 ? J : (t) => f(t.library.items, t.accountId, e);
      if (!t) return n;
      let i = new Set(
        t.split(`
`),
      );
      return (e) => n(e).filter((e) => !i.has(r(e.appId)));
    }, [e, t]);
  return o({ ...u, select: n });
}
function q() {
  let e = i() === `Linux`,
    t = P();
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
function J(e) {
  return e.library.items;
}
function Y(e, t) {
  let n = e.getQueryData(h)?.accountId;
  n && l.getState().reconcile(t, n);
}
function X() {
  return o({
    ...u,
    select: (e) => ({
      fromCache: e.library.fromCache,
      cachedAt: e.library.cachedAt,
      accountId: e.accountId,
    }),
  });
}
function Z(e) {
  return o({ ...u, select: (t) => t.library.items.find((t) => t.relationshipId === e) });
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
    let n = M(e[t]);
    if (n && n.localUrl == null) return !0;
  }
  return !1;
}
function ae() {
  let e = s();
  return (0, N.useCallback)(
    (t, r) => {
      if (!r) return;
      n(`recache_cover`, { cdnUrl: r, md5: t }).catch(() => {});
      let i = new Set(t ? [t] : []),
        a = new Set(t ? [] : [r]);
      e.setQueryData(h, (e) => {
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
  let e = s();
  G(),
    (0, N.useEffect)(() => {
      let r = !1,
        i = null,
        o = null,
        s = null,
        l = null,
        u = null,
        f = new Map(),
        g = new Map(),
        _ = null,
        b = () => {
          if (((_ = null), f.size === 0 && g.size === 0)) return;
          let t = new Map(f),
            n = new Map(g);
          f.clear(),
            g.clear(),
            e.setQueryData(h, (e) => {
              if (!e) return e;
              let r = Q(e.catalog, t, n);
              return r === e.catalog ? e : { ...e, catalog: r };
            });
          let r = p.getState(),
            i = Q(r.catalog, t, n);
          i !== r.catalog && r.setCatalog(i);
        },
        x = (n, r) => {
          t.getState().setCatalogAuthoritativeReceived(!0), c();
          let i = ne(p.getState().catalog, n);
          p.getState().setCatalog(i, { partial: !0 }),
            e.setQueryData(h, (e) => (e ? { ...e, catalog: { ...e.catalog, ...i } } : void 0)),
            r || t.getState().releaseColdCatalogHold(),
            e.invalidateQueries({ queryKey: T.all });
        },
        S = () => {
          u ??= e.getQueryCache().subscribe(() => {
            e.getQueryData(h) && (u?.(), (u = null), w());
          });
        },
        C = (e, t) => {
          let { entries: n, wanted: r } = re(e, t),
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
              x(n, i < r));
        },
        w = async () => {
          let i = e.getQueryData(h);
          if (!i) S();
          else if (
            !(i.library.items.length === 0 || Object.keys(i.catalog).length > 0) &&
            !t.getState().catalogAuthoritativeReceived
          )
            try {
              let a = await n(`get_catalog`);
              !r &&
                !t.getState().catalogAuthoritativeReceived &&
                e.getQueryData(h)?.accountId === i.accountId &&
                C(a, i.library.items);
            } catch (e) {
              y(`warn`, `Library.MissedCatalogReadFailed`, `cached catalog read failed`, {
                ...a(e),
              });
            }
        };
      return (
        (async () => {
          try {
            let { listen: n } = await v(
              async () => {
                let { listen: e } = await import(`./global.js`).then((e) => e.p);
                return { listen: e };
              },
              __vite__mapDeps([0, 1, 2]),
            );
            if (r) return;
            if (
              ((i = await n(`library-updated-event`, (n) => {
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
                Y(e, r), e.setQueryData(h, (e) => (e ? { ...e, library: r } : void 0));
              })),
              r)
            ) {
              d(i), (i = null);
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
                    a && !m(a.namespace) && r++;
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
                x(e.payload.catalog, e.payload.progressive === !0);
              })),
              r)
            ) {
              d(o), (o = null);
              return;
            }
            if (
              ((s = await n(`image-cached-event`, (e) => {
                let { md5: t, localUrl: n, url: r } = e.payload;
                n && (t && f.set(t, n), r && g.set(r, n), _ === null && (_ = setTimeout(b, 100)));
              })),
              r)
            ) {
              d(s), (s = null);
              return;
            }
            if (
              ((l = await n(`image-mirror-detected-event`, (e) => {
                B(e.payload);
              })),
              r)
            ) {
              d(l), (l = null);
              return;
            }
            w(),
              !te() &&
                e.getQueryState(h)?.fetchStatus !== `fetching` &&
                ie(p.getState().catalog) &&
                (y(
                  `info`,
                  `Library.MissedCoversRefetched`,
                  `invalidating bundle for covers missed before attach`,
                ),
                e.invalidateQueries({ queryKey: h, refetchType: `active` }));
          } catch (e) {
            y(
              `warn`,
              `Library.UpdateListenerUnavailable`,
              `library/catalog event listener unavailable`,
              { ...a(e), context: { error: e instanceof Error ? e.message : String(e) } },
            );
          }
        })(),
        () => {
          (r = !0), d(i), d(o), d(s), d(l), u?.(), _ !== null && clearTimeout(_);
        }
      );
    }, [e]);
}
export {
  E as _,
  ae as a,
  V as c,
  H as d,
  W as f,
  D as g,
  j as h,
  X as i,
  B as l,
  M as m,
  oe as n,
  G as o,
  P as p,
  Z as r,
  F as s,
  K as t,
  U as u,
};
//# sourceMappingURL=useLibrary.js.map
