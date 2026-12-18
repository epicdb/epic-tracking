const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f || (m.f = ["assets/global.js", "assets/rolldown-runtime.js", "assets/global.css"]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import { C as t, l as n, o as r, s as i } from "./global.js";
import {
  I as a,
  Lt as o,
  N as s,
  R as c,
  Rt as l,
  d as u,
  et as d,
  g as f,
  pt as p,
  tt as m,
} from "./notificationStore.js";
import { n as h } from "./ipc.js";
import { S as g, a as _, l as v, u as y } from "./downloadStore.js";
import "./EdsViewModeSelect.js";
import {
  E as b,
  I as x,
  Nt as S,
  T as C,
  Y as w,
  gt as T,
  it as E,
  st as D,
} from "./useLaunchArgsPreview.js";
import { n as O, o as k } from "./productStateStore.js";
import { n as ee, r as A } from "./bindings.js";
var te = 5e3,
  ne = 6e4;
function j(e) {
  let { activeKey: t, queued: n } = e.queueTopology,
    r = t !== null || n.length > 0;
  if (!r) {
    for (let t of e.activeDownloads.values())
      if (re.has(t.status)) {
        r = !0;
        break;
      }
  }
  return r ? te : ne;
}
var re = new Set([
  `preparing`,
  `downloading`,
  `waitingForNetwork`,
  `installing`,
  `finalizing`,
  `verifying`,
  `repairing`,
  `uninstalling`,
]);
function ie({ rows: e, snapshotKeys: t, topology: n, previousRows: r }) {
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
var ae = new Set([
  `installing`,
  `finalizing`,
  `waitingForExit`,
  `waitingForDiskSpace`,
  `verifying`,
  `repairing`,
]);
function oe(e, t, n) {
  return t === void 0 ? !0 : n ? !(e.status === `downloading` && ae.has(t.status)) : !1;
}
function se(e, t, n) {
  return e === void 0 && t !== void 0 && n - t < 1e4;
}
function ce(e, t) {
  let n = new Set([...Object.keys(e), ...Object.keys(t)]);
  for (let r of n)
    if (!Object.is(e[r], t[r]) && JSON.stringify(e[r]) !== JSON.stringify(t[r])) return !1;
  return !0;
}
var M = new Set();
function le() {
  for (let e of M) e();
}
function ue(e) {
  return (
    M.add(e),
    () => {
      M.delete(e);
    }
  );
}
function de(e) {
  let t = 0;
  for (let n of e) {
    let e = g.getState(),
      r = v(n, e);
    y(e).includes(r) && (e.updateProgress(n), (t += 1));
  }
  return t;
}
function fe(e = () => !1) {
  let t = null,
    r = null,
    i = !1,
    a = !1,
    s = async (r) => {
      let i;
      try {
        i = await h(`get_downloads`, { paused: !0 });
      } catch (e) {
        a ||
          ((a = !0),
          n(`warn`, `Download.PausedHydrateFailed`, `failed to hydrate paused downloads`, {
            ...l(e),
            context: { error: o(e) },
          }));
        return;
      }
      if (e()) return;
      (a = !1), (t = r);
      let s = de(i);
      n(`debug`, `Download.PausedRowsHydrated`, `pulled rows for restored paused downloads`, {
        count: s,
        context: { missing: r, returned: i.length },
      });
    },
    c = () => {
      if (e()) return Promise.resolve();
      if (r) return (i = !0), r;
      let n = y(g.getState()).join(`,`);
      return n === ``
        ? ((t = null), Promise.resolve())
        : n === t
          ? Promise.resolve()
          : ((r = s(n).finally(() => {
              (r = null), i && ((i = !1), e() || c());
            })),
            r);
    };
  return c;
}
var pe = new Set([`downloading`, `paused`, `waitingForNetwork`, `repairing`]);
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
      : pe.has(t)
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
function me(e) {
  return P(e).kind === `unknownTotal`;
}
var L = { fraction: null, percent: null };
function R(e, t, n) {
  return !(n > 0) || !Number.isFinite(t)
    ? { phase: e, fraction: 0, percent: 0 }
    : { phase: e, fraction: Math.max(0, Math.min(1, t / n)), percent: N(t, n) };
}
var he = { phase: `complete`, fraction: 1, percent: 100 };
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
      return he;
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
function ge(e) {
  return e.status === `queued`
    ? !0
    : e.status !== `preparing` && !I(e)
      ? !1
      : z(e).percent === null;
}
function _e(e, t) {
  return t !== void 0 && t.status !== `queued` && ge(e);
}
function ve(e, t) {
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
  return se(t, r, Date.now())
    ? (n(
        `debug`,
        `Download.EndedRowSkipped`,
        `skipped a snapshot row for a download that just ended`,
        { app_id: s(e.appId), context: { status: e.status } },
      ),
      null)
    : _e(e, t)
      ? null
      : ve(e, t);
}
async function V() {
  let e = await H();
  if (e !== null)
    for (let t of e) {
      let e = g.getState(),
        n = v(t, e),
        r = B(t, e.activeDownloads.get(n), e.endedAt[s(t.appId)]);
      r !== null && e.updateProgress(r);
    }
}
async function H() {
  try {
    let e = await h(`get_downloads`, { paused: !1 });
    return be(), e;
  } catch (e) {
    return ye(e), null;
  }
}
var U = 0;
function ye(e) {
  (U += 1),
    U > 1 ||
      n(
        c(e) ? `warn` : `error`,
        `Download.ActiveRefreshFailed`,
        `failed to refresh active downloads`,
        { ...l(e), context: { error: o(e) } },
      );
}
function be() {
  if (U === 0) return;
  let e = U;
  (U = 0),
    n(`debug`, `Download.ActiveRefreshRecovered`, `active downloads refresh recovered`, {
      failure_count: e,
    });
}
function W(e) {
  return T.getState().catalog[e.itemId]?.title || i.t(`games:toasts.untitledGame`);
}
function xe(e, t) {
  let n = W(e),
    r = [...new Set(t.map(W))],
    a = new Intl.ListFormat(i.language, { type: `conjunction` }).format(r);
  u.getState().addToast(
    i.t(`games:toasts.closedBesideRunningGame`, { title: n, others: a, count: r.length }),
    `warning`,
    15e3,
    { gameName: n, userInitiated: !0 },
  );
}
var G = e(t(), 1),
  K = null;
function q() {
  return (
    K ||
    ((K = (async () => {
      try {
        let e = await h(`get_all_product_states`);
        k.getState().setAllProductStates(e);
      } catch (e) {
        n(`debug`, `Library.ProductStateReconcileFailed`, `reconcile failed`, {
          ...l(e),
          context: { error: e },
        });
      } finally {
        K = null;
      }
    })()),
    K)
  );
}
function Se() {
  (0, G.useEffect)(() => {
    O(q);
    let e,
      t = () => {
        clearTimeout(e), (e = setTimeout(() => void q(), 400));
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
          O(null);
      }
    );
  }, []);
}
var J = { all: [`playtime`], artifact: (e) => [`playtime`, `artifact`, e] };
function Ce() {
  return new Promise((e) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => e());
    });
  });
}
function we() {
  return m({
    queryKey: J.all,
    queryFn: async () => (await Ce(), h(`get_playtime`)),
    staleTime: 3e5,
    gcTime: 36e5,
  });
}
function Te(e) {
  return m({
    queryKey: J.all,
    queryFn: async () => (await Ce(), h(`get_playtime`)),
    staleTime: 3e5,
    gcTime: 36e5,
    select: (t) => t.find((t) => t.artifactId === e),
  });
}
var Y = new Map(),
  X = null;
function Z() {
  let e = a.getState().accountId;
  return e !== X && (Y.clear(), Q.clear(), (X = e)), e;
}
var Q = new Map();
function Ee(e) {
  Z(), Y.set(s(e), performance.now());
}
function De(e, t) {
  Z();
  let n = s(t),
    r = Y.get(n);
  if ((Y.delete(n), r === void 0)) return;
  let i = Math.floor((performance.now() - r) / 1e3);
  if (i <= 0) return;
  let a = t.appName,
    o = je(e, a);
  Ae(a, Math.max(o ?? 0, ke(a) ?? 0) + i), Me(e);
}
async function Oe(e) {
  Z(), await e.invalidateQueries({ queryKey: J.all }), Me(e);
}
function ke(e) {
  return Q.get(e);
}
function Ae(e, t) {
  t > (Q.get(e) ?? 0) && Q.set(e, t);
}
function je(e, t) {
  return e.getQueryData(J.all)?.find((e) => e.artifactId === t)?.totalTime;
}
function Me(e) {
  Q.size !== 0 &&
    e.setQueryData(J.all, (e) => {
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
function Ne({ enabled: e = !0 } = {}) {
  return m({ queryKey: D.installed, queryFn: C, staleTime: 3e5, enabled: e });
}
function Pe() {
  return m({ queryKey: D.recentlyPlayed, queryFn: () => h(`get_recently_played`), staleTime: 3e5 });
}
function Fe() {
  return m({
    queryKey: D.diskSizes,
    queryFn: async () => {
      let e = await h(`get_install_disk_sizes`);
      return new Map(e.map((e) => [s(e.appId), e.bytes]));
    },
    staleTime: 3e5,
  });
}
function Ie() {
  let e = p();
  return d({
    mutationFn: (e) => h(`refresh_install_disk_size`, { appId: e.appId }),
    onSuccess: () => {
      e.invalidateQueries({ queryKey: D.diskSizes });
    },
  });
}
function Le() {
  let e = p();
  return d({
    mutationFn: (e) => h(`refresh_partner_install_disk_size`, { appId: e.appId }),
    onSuccess: () => {
      e.invalidateQueries({ queryKey: D.diskSizes });
    },
  });
}
function Re(e, t) {
  let n = new Set();
  for (let r of e) {
    let e = g.getState(),
      i = v(r, e);
    n.add(i);
    let a = e.activeDownloads.get(i);
    if (!oe(r, a, a !== void 0 && t.get(i) === a)) continue;
    let o = B(r, a, e.endedAt[s(r.appId)]);
    o === null || (a && ce(o, a)) || e.updateProgress(o);
  }
  return n;
}
function ze(e, t) {
  let r = g.getState(),
    i = ie({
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
    q());
}
function Be() {
  let e = g((e) => e.updateProgress),
    t = g((e) => e.setQueueTopology),
    i = p(),
    a = (0, G.useRef)(i);
  (a.current = i),
    (0, G.useEffect)(() => {
      let i = !1,
        c = null,
        u = null,
        d = null,
        f = null,
        p = null;
      g.getState().countProgressListener(1);
      let m = 0,
        h = fe(() => i),
        v = async () => {
          let e = m,
            n = await ee.getDownloadQueueState();
          return n.status === `ok` && (i || (m === e && t(n.data), h()), !0);
        },
        y = new Map(),
        b = 0,
        x = async () => {
          let [e, t] = await Promise.all([
            H(),
            v().catch(
              (e) => (
                n(`debug`, `Download.QueueStatePullFailed`, `queue topology pull failed`, {
                  ...l(e),
                  context: { error: o(e) },
                }),
                !1
              ),
            ),
          ]);
          if (i || e === null) return;
          let r = Date.now(),
            a = r - b >= 2e3 ? y : new Map(),
            s = Re(e, a);
          t && ze(s, a), (y = new Map(g.getState().activeDownloads)), (b = r);
        },
        C = null,
        w = !1,
        T = () => (
          (C ??= x()
            .then(() => {
              w = !1;
            })
            .catch((e) => {
              w ||
                ((w = !0),
                n(`error`, `Download.ReconcileFailed`, `download reconcile pass threw`, {
                  context: { error: o(e) },
                }));
            })
            .finally(() => {
              C = null;
            })),
          C
        ),
        E = 0,
        O = () => {
          i ||
            ((E = j(g.getState())),
            (p = setTimeout(() => {
              (p = null), T().finally(O);
            }, E)));
        },
        A = (e) => {
          p === null || j(e) >= E || (clearTimeout(p), O());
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
              (m += 1), t(e.payload), h();
            })),
              (c = await n(`download-progress-event`, (t) => {
                let n = s(t.payload.appId),
                  r = _(g.getState().activeDownloads, n)?.status === `uninstalling`;
                if ((e(t.payload), t.payload.status === `completed` && !r)) {
                  let e = k.getState();
                  e.setProductState(n, `canLaunch`),
                    e.clearOptimistic(n),
                    a.current.invalidateQueries({ queryKey: D.installed });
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
          if (i) S(c), S(u);
          else {
            O(), (d = ue(() => void T())), (f = g.subscribe(A));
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
            S(c),
            S(u),
            d?.(),
            f?.(),
            p && clearTimeout(p),
            g.getState().countProgressListener(-1);
        }
      );
    }, [e, t]);
}
function Ve() {
  let e = f((e) => e.setRunning),
    t = f((e) => e.setStopped),
    i = f((e) => e.addRunning),
    a = p();
  (0, G.useEffect)(() => {
    let o = !1,
      c = null,
      u = new Set();
    return (
      (async () => {
        try {
          let { listen: d } = await r(
              async () => {
                let { listen: e } = await import(`./global.js`).then((e) => e.m);
                return { listen: e };
              },
              __vite__mapDeps([0, 1, 2]),
            ),
            f = await d(`game-state-changed-event`, (n) => {
              let { appId: r, state: i, endedBeside: o } = n.payload;
              i === `running`
                ? (u.delete(s(r)),
                  e(r),
                  a.invalidateQueries({ queryKey: D.recentlyPlayed }),
                  a.invalidateQueries({ queryKey: E.all }),
                  Ee(r))
                : (u.add(s(r)), t(r), De(a, r), o?.length && xe(r, o));
            });
          if (o) {
            S(f);
            return;
          }
          (c = f),
            a.invalidateQueries({ queryKey: D.recentlyPlayed }),
            a.invalidateQueries({ queryKey: E.all });
          let p = await ee.getRunningGames();
          if (o) return;
          p.status === `ok`
            ? i(p.data.filter((e) => !u.has(e)))
            : n(`warn`, `Library.RunningGamesReadFailed`, `Could not read the running games`, {
                ...l(p.error),
              });
        } catch {
          n(
            `debug`,
            `Library.GameStateListenerUnavailable`,
            `Game state listener not available (browser mode)`,
          );
        }
      })(),
      () => {
        (o = !0), S(c);
      }
    );
  }, [e, t, i, a]);
}
function He() {
  let e = p();
  (0, G.useEffect)(() => {
    let t = !1,
      n = [],
      i = () => {
        e.invalidateQueries({ queryKey: E.all }), e.invalidateQueries({ queryKey: b, exact: !0 });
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
                e.invalidateQueries({ queryKey: D.recentlyPlayed }), i();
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
function Ue() {
  let e = p();
  (0, G.useEffect)(() => {
    let t = !1,
      r = null;
    return (
      (async () => {
        try {
          let n = await A.playtimePublishedEvent.listen(() => {
            Oe(e);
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
function We() {
  let e = p();
  (0, G.useEffect)(() => {
    let t = !1,
      r = null;
    return (
      (async () => {
        try {
          let n = await A.installDiskSizesUpdatedEvent.listen(() => {
            e.invalidateQueries({ queryKey: D.diskSizes });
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
function Ge(e) {
  let t = s(e.appId),
    n = g.getState(),
    r = _(n.activeDownloads, t);
  if (r) {
    if (e.state === `canLaunch`)
      r.status === `installing` ||
      r.status === `repairing` ||
      r.totalInstallBytes > 0 ||
      (r.totalDownloadBytes > 0 && r.bytesDownloaded >= r.totalDownloadBytes)
        ? n.markCompleted(e.appId)
        : n.removeActiveDownload(e.appId);
    else if (
      e.state === `canInstall` ||
      e.state === `update` ||
      e.state === `canResumeInstall` ||
      e.state === `canResumeUpdate`
    ) {
      if (r.status === `uninstalling`) return;
      n.removeActiveDownload(e.appId);
    }
  }
}
function Ke(e, t) {
  if (t.state !== `canInstall`) return !1;
  let n = s(t.appId);
  return e.getQueryData(D.installed)?.some((e) => s(e.appId) === n) ?? !1;
}
function qe() {
  let e = p();
  (0, G.useEffect)(() => {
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
                r = k.getState();
              r.setProductState(n, t.payload.state),
                r.setUpdatePending(n, t.payload.updatePending),
                r.setUpdateNeedsAttention(n, t.payload.updateNeedsAttention),
                r.clearOptimistic(n),
                Ge(t.payload),
                Ke(e, t.payload) && e.invalidateQueries({ queryKey: D.installed });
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
function Je() {
  (0, G.useEffect)(() => {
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
            let e = await h(`get_platform_availability`);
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
var Ye = 0,
  Xe = 0;
async function $() {
  let e = ++Ye;
  try {
    let t = await h(`get_partner_titles`);
    if (e < Xe) return;
    (Xe = e), w.getState().setTitles(t);
  } catch (e) {
    n(
      `warn`,
      `Library.Partner.TitleSweepFailed`,
      `title sweep read failed; resolution left stale`,
      { ...l(e), context: { err: String(e) } },
    );
  }
}
function Ze(e) {
  return e
    .map((e) => e.relationshipId)
    .sort()
    .join(`\0`);
}
function Qe() {
  let e = p();
  (0, G.useEffect)(() => {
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
            w.getState().upsertTitle(e.payload.appId, e.payload.state);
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
          let e = await A.partnerInstallDispatchedEvent.listen((e) => {
            w.getState().beginAwaiting(e.payload.appId);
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
    (0, G.useEffect)(() => {
      let t = null,
        n = null,
        r = e.getQueryData(b)?.library.items;
      return (
        r && ((t = r), (n = Ze(r))),
        e.getQueryCache().subscribe((r) => {
          if (r.query.queryKey[0] !== b[0]) return;
          let i = e.getQueryData(b)?.library.items ?? null;
          if (i === t || ((t = i), !i)) return;
          let a = Ze(i);
          a !== n && ((n = a), $());
        })
      );
    }, [e]);
}
export {
  P as C,
  F as S,
  le as T,
  Se as _,
  We as a,
  I as b,
  Qe as c,
  qe as d,
  Pe as f,
  we as g,
  Te as h,
  Fe as i,
  Je as l,
  Le as m,
  Be as n,
  Ne as o,
  Ie as p,
  Ve as r,
  He as s,
  $ as t,
  Ue as u,
  V as v,
  N as w,
  me as x,
  z as y,
};
//# sourceMappingURL=useBridge.js.map
