const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f || (m.f = ["assets/global.js", "assets/rolldown-runtime.js", "assets/global.css"]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import { C as t, l as n, o as r } from "./global.js";
import {
  I as i,
  It as a,
  Lt as o,
  N as s,
  R as c,
  et as l,
  ft as u,
  g as d,
  tt as f,
} from "./notificationStore.js";
import { n as p } from "./ipc.js";
import { a as m, l as h, u as g, x as _ } from "./downloadStore.js";
import { n as v, o as y } from "./productStateStore.js";
import {
  C as b,
  P as x,
  kt as S,
  q as C,
  rt as w,
  tt as T,
  w as E,
} from "./useLaunchArgsPreview.js";
import { n as ee, r as D } from "./bindings.js";
var O = 5e3,
  k = 6e4;
function A(e) {
  let { activeKey: t, queued: n } = e.queueTopology,
    r = t !== null || n.length > 0;
  if (!r) {
    for (let t of e.activeDownloads.values())
      if (j.has(t.status)) {
        r = !0;
        break;
      }
  }
  return r ? O : k;
}
var j = new Set([
  `preparing`,
  `downloading`,
  `waitingForNetwork`,
  `installing`,
  `finalizing`,
  `verifying`,
  `repairing`,
  `uninstalling`,
]);
function te({ rows: e, snapshotKeys: t, topology: n, previousRows: r }) {
  let i = new Set([
      ...(n.activeKey ? [n.activeKey] : []),
      ...n.queued.map((e) => e.key),
      ...n.awaitingResume.map((e) => e.key),
    ]),
    a = [];
  for (let [n, o] of e)
    t.has(n) || i.has(n) || o.status === `uninstalling` || (r.get(n) === o && a.push(n));
  return a;
}
var ne = new Set([
  `installing`,
  `finalizing`,
  `waitingForExit`,
  `waitingForDiskSpace`,
  `verifying`,
  `repairing`,
]);
function re(e, t, n) {
  return t === void 0 ? !0 : n ? !(e.status === `downloading` && ne.has(t.status)) : !1;
}
function ie(e, t, n) {
  return e === void 0 && t !== void 0 && n - t < 1e4;
}
function ae(e, t) {
  let n = new Set([...Object.keys(e), ...Object.keys(t)]);
  for (let r of n)
    if (!Object.is(e[r], t[r]) && JSON.stringify(e[r]) !== JSON.stringify(t[r])) return !1;
  return !0;
}
var M = new Set();
function oe() {
  for (let e of M) e();
}
function se(e) {
  return (
    M.add(e),
    () => {
      M.delete(e);
    }
  );
}
function ce(e) {
  let t = 0;
  for (let n of e) {
    let e = _.getState(),
      r = h(n, e);
    g(e).includes(r) && (e.updateProgress(n), (t += 1));
  }
  return t;
}
function le(e = () => !1) {
  let t = null,
    r = null,
    i = !1,
    s = !1,
    c = async (r) => {
      let i;
      try {
        i = await p(`get_downloads`, { paused: !0 });
      } catch (e) {
        s ||
          ((s = !0),
          n(`warn`, `Download.PausedHydrateFailed`, `failed to hydrate paused downloads`, {
            ...o(e),
            context: { error: a(e) },
          }));
        return;
      }
      if (e()) return;
      (s = !1), (t = r);
      let c = ce(i);
      n(`debug`, `Download.PausedRowsHydrated`, `pulled rows for restored paused downloads`, {
        count: c,
        context: { missing: r, returned: i.length },
      });
    },
    l = () => {
      if (e()) return Promise.resolve();
      if (r) return (i = !0), r;
      let n = g(_.getState()).join(`,`);
      return n === ``
        ? ((t = null), Promise.resolve())
        : n === t
          ? Promise.resolve()
          : ((r = c(n).finally(() => {
              (r = null), i && ((i = !1), e() || l());
            })),
            r);
    };
  return l;
}
var ue = new Set([`downloading`, `paused`, `waitingForNetwork`, `repairing`]);
function N(e, t) {
  return !(t > 0) || !Number.isFinite(e)
    ? 0
    : Math.max(0, Math.min(100, Math.floor((e * 100) / t)));
}
function P(e) {
  let { status: t, bytesDownloaded: n, totalDownloadBytes: r } = e;
  if (t === `uninstalling`) {
    let e = r > 0;
    return { kind: `fileCount`, total: r, counted: e, percent: e ? N(n, r) : 0 };
  }
  return t === `preparing`
    ? { kind: `unknownTotal` }
    : r > 0
      ? { kind: `bytes`, total: r }
      : ue.has(t)
        ? { kind: `unknownTotal` }
        : { kind: `emptyTransfer` };
}
function F(e) {
  if (e.status !== `preparing`) return null;
  let t = e.totalCheckBytes ?? 0;
  return t > 0 ? { done: e.bytesChecked ?? 0, total: t } : null;
}
function I(e) {
  return e.status === `verifying` && P(e).kind === `emptyTransfer`;
}
function de(e) {
  return P(e).kind === `unknownTotal`;
}
var L = { fraction: null, percent: null };
function R(e, t, n) {
  return !(n > 0) || !Number.isFinite(t)
    ? { phase: e, fraction: 0, percent: 0 }
    : { phase: e, fraction: Math.max(0, Math.min(1, t / n)), percent: N(t, n) };
}
var fe = { phase: `complete`, fraction: 1, percent: 100 };
function z(e) {
  let t = P(e);
  if (t.kind === `fileCount`)
    return t.counted ? R(`uninstall`, e.bytesDownloaded, t.total) : { phase: `uninstall`, ...L };
  if (e.status === `preparing`) {
    let t = F(e);
    return t ? R(`check`, t.done, t.total) : { phase: `check`, ...L };
  }
  if (t.kind === `unknownTotal`) return { phase: `transfer`, ...L };
  let n = e.totalAssembleBytes ?? 0,
    r = e.totalVerifyBytes ?? 0;
  switch (e.status) {
    case `installing`:
      return n > 0 ? R(`assemble`, e.bytesAssembled ?? 0, n) : { phase: `assemble`, ...L };
    case `verifying`:
      return r > 0 ? R(`verify`, e.bytesVerified ?? 0, r) : { phase: `verify`, ...L };
    case `finalizing`:
    case `completed`:
      return fe;
    case `waitingForExit`:
    case `waitingForDiskSpace`:
      return { phase: `transfer`, ...L };
    case `paused`:
      return e.totalDownloadBytes > 0 && e.bytesDownloaded >= e.totalDownloadBytes && n > 0
        ? R(`assemble`, e.bytesAssembled ?? 0, n)
        : R(`transfer`, e.bytesDownloaded, e.totalDownloadBytes);
    default:
      return e.totalDownloadBytes > 0
        ? R(`transfer`, e.bytesDownloaded, e.totalDownloadBytes)
        : { phase: `transfer`, ...L };
  }
}
function pe(e) {
  return e.status === `queued`
    ? !0
    : e.status !== `preparing` && !I(e)
      ? !1
      : z(e).percent === null;
}
function me(e, t) {
  return t !== void 0 && t.status !== `queued` && pe(e);
}
function he(e, t) {
  return t
    ? {
        ...e,
        networkBps: e.networkBps || t.networkBps,
        diskReadBps: e.diskReadBps || t.diskReadBps,
        diskWriteBps: e.diskWriteBps || t.diskWriteBps,
        etaSeconds: e.etaSeconds ?? t.etaSeconds,
      }
    : e;
}
function B(e, t, r) {
  return ie(t, r, Date.now())
    ? (n(
        `debug`,
        `Download.EndedRowSkipped`,
        `skipped a snapshot row for a download that just ended`,
        { app_id: s(e.appId), context: { status: e.status } },
      ),
      null)
    : me(e, t)
      ? null
      : he(e, t);
}
async function V() {
  let e = await H();
  if (e !== null)
    for (let t of e) {
      let e = _.getState(),
        n = h(t, e),
        r = B(t, e.activeDownloads.get(n), e.endedAt[s(t.appId)]);
      r !== null && e.updateProgress(r);
    }
}
async function H() {
  try {
    let e = await p(`get_downloads`, { paused: !1 });
    return _e(), e;
  } catch (e) {
    return ge(e), null;
  }
}
var U = 0;
function ge(e) {
  (U += 1),
    U > 1 ||
      n(
        c(e) ? `warn` : `error`,
        `Download.ActiveRefreshFailed`,
        `failed to refresh active downloads`,
        { ...o(e), context: { error: a(e) } },
      );
}
function _e() {
  if (U === 0) return;
  let e = U;
  (U = 0),
    n(`debug`, `Download.ActiveRefreshRecovered`, `active downloads refresh recovered`, {
      failure_count: e,
    });
}
var W = e(t(), 1),
  G = null;
function K() {
  return (
    G ||
    ((G = (async () => {
      try {
        let e = await p(`get_all_product_states`);
        y.getState().setAllProductStates(e);
      } catch (e) {
        n(`debug`, `Library.ProductStateReconcileFailed`, `reconcile failed`, {
          ...o(e),
          context: { error: e },
        });
      } finally {
        G = null;
      }
    })()),
    G)
  );
}
function ve() {
  (0, W.useEffect)(() => {
    v(K);
    let e,
      t = () => {
        clearTimeout(e), (e = setTimeout(() => void K(), 400));
      },
      n = () => t(),
      r = () => {
        document.visibilityState === `visible` && t();
      };
    return (
      window.addEventListener(`focus`, n),
      document.addEventListener(`visibilitychange`, r),
      () => {
        clearTimeout(e),
          window.removeEventListener(`focus`, n),
          document.removeEventListener(`visibilitychange`, r),
          v(null);
      }
    );
  }, []);
}
var q = { all: [`playtime`], artifact: (e) => [`playtime`, `artifact`, e] };
function J() {
  return new Promise((e) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => e());
    });
  });
}
function ye() {
  return f({
    queryKey: q.all,
    queryFn: async () => (await J(), p(`get_playtime`)),
    staleTime: 3e5,
    gcTime: 36e5,
  });
}
function be(e) {
  return f({
    queryKey: q.all,
    queryFn: async () => (await J(), p(`get_playtime`)),
    staleTime: 3e5,
    gcTime: 36e5,
    select: (t) => t.find((t) => t.artifactId === e),
  });
}
var Y = new Map(),
  X = null;
function Z() {
  let e = i.getState().accountId;
  return e !== X && (Y.clear(), Q.clear(), (X = e)), e;
}
var Q = new Map();
function xe(e) {
  Z(), Y.set(s(e), performance.now());
}
function Se(e, t) {
  Z();
  let n = s(t),
    r = Y.get(n);
  if ((Y.delete(n), r === void 0)) return;
  let i = Math.floor((performance.now() - r) / 1e3);
  if (i <= 0) return;
  let a = t.appName,
    o = Ee(e, a);
  Te(a, Math.max(o ?? 0, we(a) ?? 0) + i), De(e);
}
async function Ce(e) {
  Z(), await e.invalidateQueries({ queryKey: q.all }), De(e);
}
function we(e) {
  return Q.get(e);
}
function Te(e, t) {
  t > (Q.get(e) ?? 0) && Q.set(e, t);
}
function Ee(e, t) {
  return e.getQueryData(q.all)?.find((e) => e.artifactId === t)?.totalTime;
}
function De(e) {
  Q.size !== 0 &&
    e.setQueryData(q.all, (e) => {
      if (!e) return e;
      let t = !1,
        n = e.map((e) => {
          let n = Q.get(e.artifactId);
          return n === void 0 || e.totalTime >= n ? e : ((t = !0), { ...e, totalTime: n });
        }),
        r = new Set(e.map((e) => e.artifactId)),
        i = X ?? e[0]?.accountId ?? ``;
      for (let [e, a] of Q)
        r.has(e) || (n.push({ accountId: i, artifactId: e, totalTime: a }), (t = !0));
      return t ? n : e;
    });
}
function Oe({ enabled: e = !0 } = {}) {
  return f({ queryKey: w.installed, queryFn: b, staleTime: 3e5, enabled: e });
}
function ke() {
  return f({ queryKey: w.recentlyPlayed, queryFn: () => p(`get_recently_played`), staleTime: 3e5 });
}
function Ae() {
  return f({
    queryKey: w.diskSizes,
    queryFn: async () => {
      let e = await p(`get_install_disk_sizes`);
      return new Map(e.map((e) => [s(e.appId), e.bytes]));
    },
    staleTime: 3e5,
  });
}
function je() {
  let e = u();
  return l({
    mutationFn: (e) => p(`refresh_install_disk_size`, { appId: e.appId }),
    onSuccess: () => {
      e.invalidateQueries({ queryKey: w.diskSizes });
    },
  });
}
function Me() {
  let e = u();
  return l({
    mutationFn: (e) => p(`refresh_partner_install_disk_size`, { appId: e.appId }),
    onSuccess: () => {
      e.invalidateQueries({ queryKey: w.diskSizes });
    },
  });
}
function Ne(e, t) {
  let n = new Set();
  for (let r of e) {
    let e = _.getState(),
      i = h(r, e);
    n.add(i);
    let a = e.activeDownloads.get(i);
    if (!re(r, a, a !== void 0 && t.get(i) === a)) continue;
    let o = B(r, a, e.endedAt[s(r.appId)]);
    o === null || (a && ae(o, a)) || e.updateProgress(o);
  }
  return n;
}
function Pe(e, t) {
  let r = _.getState(),
    i = te({
      rows: r.activeDownloads,
      snapshotKeys: e,
      topology: r.queueTopology,
      previousRows: t,
    });
  i.length !== 0 &&
    (n(`warn`, `Download.StaleRowsDropped`, `dropped progress rows the backend no longer reports`, {
      count: i.length,
      context: { keys: i.join(`,`) },
    }),
    r.pruneActiveDownloads(i),
    K());
}
function Fe() {
  let e = _((e) => e.updateProgress),
    t = _((e) => e.setQueueTopology),
    i = u(),
    c = (0, W.useRef)(i);
  (c.current = i),
    (0, W.useEffect)(() => {
      let i = !1,
        l = null,
        u = null,
        d = null,
        f = null,
        p = null;
      _.getState().countProgressListener(1);
      let h = 0,
        g = le(() => i),
        v = async () => {
          let e = h,
            n = await ee.getDownloadQueueState();
          return n.status === `ok` && (i || (h === e && t(n.data), g()), !0);
        },
        b = new Map(),
        x = 0,
        C = async () => {
          let [e, t] = await Promise.all([
            H(),
            v().catch(
              (e) => (
                n(`debug`, `Download.QueueStatePullFailed`, `queue topology pull failed`, {
                  ...o(e),
                  context: { error: a(e) },
                }),
                !1
              ),
            ),
          ]);
          if (i || e === null) return;
          let r = Date.now(),
            s = r - x >= 2e3 ? b : new Map(),
            c = Ne(e, s);
          t && Pe(c, s), (b = new Map(_.getState().activeDownloads)), (x = r);
        },
        T = null,
        E = !1,
        D = () => (
          (T ??= C()
            .then(() => {
              E = !1;
            })
            .catch((e) => {
              E ||
                ((E = !0),
                n(`error`, `Download.ReconcileFailed`, `download reconcile pass threw`, {
                  context: { error: a(e) },
                }));
            })
            .finally(() => {
              T = null;
            })),
          T
        ),
        O = 0,
        k = () => {
          i ||
            ((O = A(_.getState())),
            (p = setTimeout(() => {
              (p = null), D().finally(k);
            }, O)));
        },
        j = (e) => {
          p === null || A(e) >= O || (clearTimeout(p), k());
        };
      return (
        (async () => {
          try {
            let { listen: n } = await r(
              async () => {
                let { listen: e } = await import(`./global.js`).then((e) => e.m);
                return { listen: e };
              },
              __vite__mapDeps([0, 1, 2]),
            );
            (u = await n(`download-queue-state-event`, (e) => {
              (h += 1), t(e.payload), g();
            })),
              (l = await n(`download-progress-event`, (t) => {
                let n = s(t.payload.appId),
                  r = m(_.getState().activeDownloads, n)?.status === `uninstalling`;
                if ((e(t.payload), t.payload.status === `completed` && !r)) {
                  let e = y.getState();
                  e.setProductState(n, `canLaunch`),
                    e.clearOptimistic(n),
                    c.current.invalidateQueries({ queryKey: w.installed });
                }
              }));
          } catch {
            n(
              `debug`,
              `Download.ProgressListenerUnavailable`,
              `Download progress listener not available (browser mode)`,
            );
            return;
          }
          if (i) S(l), S(u);
          else {
            k(), (d = se(() => void D())), (f = _.subscribe(j));
            try {
              await V();
            } catch {}
            try {
              await v();
            } catch {}
          }
        })(),
        () => {
          (i = !0),
            S(l),
            S(u),
            d?.(),
            f?.(),
            p && clearTimeout(p),
            _.getState().countProgressListener(-1);
        }
      );
    }, [e, t]);
}
function Ie() {
  let e = d((e) => e.setRunning),
    t = d((e) => e.setStopped),
    i = u();
  (0, W.useEffect)(() => {
    let a = !1,
      o = null;
    return (
      (async () => {
        try {
          let { listen: n } = await r(
              async () => {
                let { listen: e } = await import(`./global.js`).then((e) => e.m);
                return { listen: e };
              },
              __vite__mapDeps([0, 1, 2]),
            ),
            s = await n(`game-state-changed-event`, (n) => {
              let { appId: r, state: a } = n.payload;
              a === `running`
                ? (e(r),
                  i.invalidateQueries({ queryKey: w.recentlyPlayed }),
                  i.invalidateQueries({ queryKey: T.all }),
                  xe(r))
                : (t(r), Se(i, r));
            });
          a ? S(s) : (o = s);
        } catch {
          n(
            `debug`,
            `Library.GameStateListenerUnavailable`,
            `Game state listener not available (browser mode)`,
          );
        }
      })(),
      () => {
        (a = !0), S(o);
      }
    );
  }, [e, t, i]);
}
function Le() {
  let e = u();
  (0, W.useEffect)(() => {
    let t = !1,
      n = [],
      i = () => {
        e.invalidateQueries({ queryKey: T.all }), e.invalidateQueries({ queryKey: E, exact: !0 });
      };
    return (
      (async () => {
        try {
          let { listen: a } = await r(
              async () => {
                let { listen: e } = await import(`./global.js`).then((e) => e.m);
                return { listen: e };
              },
              __vite__mapDeps([0, 1, 2]),
            ),
            o = await Promise.all([
              a(`last-played-rekeyed-event`, i),
              a(`play-history-carried-event`, () => {
                e.invalidateQueries({ queryKey: w.recentlyPlayed }), i();
              }),
            ]);
          if (t) for (let e of o) S(e);
          else n.push(...o);
        } catch {}
      })(),
      () => {
        t = !0;
        for (let e of n) S(e);
      }
    );
  }, [e]);
}
function Re() {
  let e = u();
  (0, W.useEffect)(() => {
    let t = !1,
      r = null;
    return (
      (async () => {
        try {
          let n = await D.playtimePublishedEvent.listen(() => {
            Ce(e);
          });
          t ? S(n) : (r = n);
        } catch {
          n(
            `debug`,
            `Library.PlaytimeListenerUnavailable`,
            `Playtime published listener not available (browser mode)`,
          );
        }
      })(),
      () => {
        (t = !0), S(r);
      }
    );
  }, [e]);
}
function ze() {
  let e = u();
  (0, W.useEffect)(() => {
    let t = !1,
      r = null;
    return (
      (async () => {
        try {
          let n = await D.installDiskSizesUpdatedEvent.listen(() => {
            e.invalidateQueries({ queryKey: w.diskSizes });
          });
          t ? S(n) : (r = n);
        } catch {
          n(
            `debug`,
            `Install.DiskSizesListenerUnavailable`,
            `Install disk sizes listener not available (browser mode)`,
          );
        }
      })(),
      () => {
        (t = !0), S(r);
      }
    );
  }, [e]);
}
function Be(e) {
  let t = s(e.appId),
    n = _.getState(),
    r = m(n.activeDownloads, t);
  if (r) {
    if (e.state === `canLaunch`)
      r.status === `installing` ||
      r.status === `repairing` ||
      r.totalInstallBytes > 0 ||
      (r.totalDownloadBytes > 0 && r.bytesDownloaded >= r.totalDownloadBytes)
        ? n.markCompleted(e.appId)
        : n.removeActiveDownload(e.appId);
    else if (e.state === `canInstall` || e.state === `update` || e.state === `canResumeInstall`) {
      if (r.status === `uninstalling`) return;
      n.removeActiveDownload(e.appId);
    }
  }
}
function Ve(e, t) {
  if (t.state !== `canInstall`) return !1;
  let n = s(t.appId);
  return e.getQueryData(w.installed)?.some((e) => s(e.appId) === n) ?? !1;
}
function He() {
  let e = u();
  (0, W.useEffect)(() => {
    let t = !1,
      i = null;
    return (
      (async () => {
        try {
          let { listen: n } = await r(
              async () => {
                let { listen: e } = await import(`./global.js`).then((e) => e.m);
                return { listen: e };
              },
              __vite__mapDeps([0, 1, 2]),
            ),
            a = await n(`product-state-changed-event`, (t) => {
              let n = s(t.payload.appId),
                r = y.getState();
              r.setProductState(n, t.payload.state),
                r.setUpdatePending(n, t.payload.updatePending),
                r.setUpdateNeedsAttention(n, t.payload.updateNeedsAttention),
                r.clearOptimistic(n),
                Be(t.payload),
                Ve(e, t.payload) && e.invalidateQueries({ queryKey: w.installed });
            });
          t ? S(a) : (i = a);
        } catch {
          n(
            `debug`,
            `Library.ProductStateListenerUnavailable`,
            `Product state listener not available (browser mode)`,
          );
        }
      })(),
      () => {
        (t = !0), S(i);
      }
    );
  }, [e]);
}
function Ue() {
  (0, W.useEffect)(() => {
    let e = !1,
      t = null;
    return (
      (async () => {
        try {
          let { listen: n } = await r(
              async () => {
                let { listen: e } = await import(`./global.js`).then((e) => e.m);
                return { listen: e };
              },
              __vite__mapDeps([0, 1, 2]),
            ),
            i = await n(`platform-availability-event`, (e) => {
              x.getState().mergeEntries(e.payload.resolved);
            });
          if (e) {
            S(i);
            return;
          }
          t = i;
          try {
            let e = await p(`get_platform_availability`);
            x.getState().mergeEntries(Object.values(e.statuses));
          } catch {}
        } catch {
          n(
            `debug`,
            `Library.PlatformListenerUnavailable`,
            `Platform availability listener not available (browser mode)`,
          );
        }
      })(),
      () => {
        (e = !0), S(t);
      }
    );
  }, []);
}
var We = 0,
  Ge = 0;
async function $() {
  let e = ++We;
  try {
    let t = await p(`get_partner_titles`);
    if (e < Ge) return;
    (Ge = e), C.getState().setTitles(t);
  } catch (e) {
    n(
      `warn`,
      `Library.Partner.TitleSweepFailed`,
      `title sweep read failed; resolution left stale`,
      { ...o(e), context: { err: String(e) } },
    );
  }
}
function Ke(e) {
  return e
    .map((e) => e.relationshipId)
    .sort()
    .join(`\0`);
}
function qe() {
  let e = u();
  (0, W.useEffect)(() => {
    let e = null,
      t = null,
      i = null,
      a = !1;
    return (
      (async () => {
        let o;
        try {
          o = await r(() => import(`./global.js`).then((e) => e.m), __vite__mapDeps([0, 1, 2]));
        } catch {
          n(
            `debug`,
            `Library.Partner.EventModuleLoadFailed`,
            `Partner title listener: event module failed to load`,
          );
          return;
        }
        let { listen: s } = o;
        try {
          let t = await s(`partner-title-state-changed-event`, (e) => {
            C.getState().upsertTitle(e.payload.appId, e.payload.state);
          });
          a ? S(t) : (e = t);
        } catch {
          n(
            `debug`,
            `Library.Partner.PresenceListenerUnavailable`,
            `Partner presence listener did not subscribe (browser mode, or the event plugin refused)`,
          );
        }
        try {
          let e = await s(`partner-titles-stale-event`, () => {
            $();
          });
          a ? S(e) : (t = e);
        } catch {
          n(
            `debug`,
            `Library.Partner.StaleListenerUnavailable`,
            `Partner stale listener did not subscribe (browser mode, or the event plugin refused)`,
          );
        }
        try {
          let e = await D.partnerInstallDispatchedEvent.listen((e) => {
            C.getState().beginAwaiting(e.payload.appId);
          });
          a ? S(e) : (i = e);
        } catch {
          n(
            `debug`,
            `Library.Partner.DispatchListenerUnavailable`,
            `Partner install-dispatched listener did not subscribe (browser mode, or the event plugin refused)`,
          );
        }
        a || (await $());
      })(),
      () => {
        (a = !0), S(e), S(t), S(i);
      }
    );
  }, []),
    (0, W.useEffect)(() => {
      let t = null,
        n = null,
        r = e.getQueryData(E)?.library.items;
      return (
        r && ((t = r), (n = Ke(r))),
        e.getQueryCache().subscribe((r) => {
          if (r.query.queryKey[0] !== E[0]) return;
          let i = e.getQueryData(E)?.library.items ?? null;
          if (i === t || ((t = i), !i)) return;
          let a = Ke(i);
          a !== n && ((n = a), $());
        })
      );
    }, [e]);
}
export {
  P as C,
  F as S,
  oe as T,
  ve as _,
  ze as a,
  I as b,
  qe as c,
  He as d,
  ke as f,
  ye as g,
  be as h,
  Ae as i,
  Ue as l,
  Me as m,
  Fe as n,
  Oe as o,
  je as p,
  Ie as r,
  Le as s,
  $ as t,
  Re as u,
  V as v,
  N as w,
  de as x,
  z as y,
};
//# sourceMappingURL=useBridge.js.map
