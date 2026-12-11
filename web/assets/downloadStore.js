import { r as e } from "./rolldown-runtime.js";
import { S as t, i as n } from "./global.js";
import { j as r } from "./ipc.js";
import { j as i } from "./notificationStore.js";
var a = e(t(), 1),
  o = (e) => Symbol.iterator in e,
  s = (e) => `entries` in e,
  c = (e, t) => {
    let n = e instanceof Map ? e : new Map(e.entries()),
      r = t instanceof Map ? t : new Map(t.entries());
    if (n.size !== r.size) return !1;
    for (let [e, t] of n) if (!r.has(e) || !Object.is(t, r.get(e))) return !1;
    return !0;
  },
  l = (e, t) => {
    let n = e[Symbol.iterator](),
      r = t[Symbol.iterator](),
      i = n.next(),
      a = r.next();
    for (; !i.done && !a.done; ) {
      if (!Object.is(i.value, a.value)) return !1;
      (i = n.next()), (a = r.next());
    }
    return !!i.done && !!a.done;
  };
function u(e, t) {
  return Object.is(e, t)
    ? !0
    : typeof e != `object` ||
        !e ||
        typeof t != `object` ||
        !t ||
        Object.getPrototypeOf(e) !== Object.getPrototypeOf(t)
      ? !1
      : o(e) && o(t)
        ? s(e) && s(t)
          ? c(e, t)
          : l(e, t)
        : c({ entries: () => Object.entries(e) }, { entries: () => Object.entries(t) });
}
function d(e) {
  let t = a.useRef(void 0);
  return (n) => {
    let r = e(n);
    return u(t.current, r) ? t.current : (t.current = r);
  };
}
function f(e) {
  return e.operation?.operationId ?? i(e.appId);
}
function p(e) {
  let t = e.operation?.actions;
  return t ? [t.primary, ...t.secondary, ...t.implicit].map((e) => i(e.appId)) : [i(e.appId)];
}
function m(e) {
  return !e.operation && (e.status === `uninstalling` || e.status === `uninstalled`);
}
function h(e, t) {
  let n = e.get(t);
  if (n && !m(n)) return n;
  for (let r of e.values()) if (r !== n && p(r).includes(t)) return r;
  return n;
}
function g(e, t) {
  return h(e, i(t));
}
function _(e, t) {
  let n = i(t),
    { activeKey: r, active: a } = e.queueTopology,
    o = r ? e.activeDownloads.get(r) : void 0,
    s = a?.appKey === n || (o !== void 0 && p(o).includes(n));
  if (r && s) return r;
  let c = h(e.activeDownloads, n);
  return c?.operation ? c.operation.operationId : (b(e.queueTopology, n)?.key ?? null);
}
function v(e, t) {
  return (
    [e.active, ...e.queued, ...e.awaitingResume].find((e) => e !== null && t(e.appId))?.key ?? null
  );
}
function y(e, t) {
  let n = v(e.queueTopology, t);
  return n ? e.activeDownloads.get(n) : void 0;
}
function b(e, t) {
  return e.active?.appKey === t
    ? e.active
    : (e.queued.find((e) => e.appKey === t) ??
        e.awaitingResume.find((e) => e.appKey === t) ??
        null);
}
function x(e, t, n) {
  if (e.operation) return { key: e.operation.operationId, frame: e };
  let r = i(e.appId);
  if (m(e)) return { key: r, frame: e };
  let a = b(n, r);
  if (a && a.key !== r) {
    let n = t.get(a.key)?.operation,
      r = S(n) ?? { operationId: a.key, actions: null, driveNotResponding: !1 };
    return { key: a.key, frame: { ...e, operation: r } };
  }
  let o = h(t, r);
  return o ? { key: f(o), frame: { ...e, operation: S(o.operation) } } : { key: r, frame: e };
}
function S(e) {
  return e ? { ...e, driveNotResponding: !1 } : void 0;
}
function C(e, t) {
  return x(e, t.activeDownloads, t.queueTopology).key;
}
function w(e, t) {
  let n = i(t);
  return [...e].filter(([, e]) => p(e).includes(n)).map(([e]) => e);
}
function T(e, t, n) {
  let r = new Set(
    [t.activeKey, ...t.queued.map((e) => e.key)]
      .concat(t.awaitingResume.map((e) => e.key))
      .filter((e) => e !== null),
  );
  return w(e, n).filter((e) => !r.has(e));
}
var E = { activeKey: null, active: null, queued: [], awaitingResume: [] };
function D(e, t) {
  let n = new Set([
      ...(t.activeKey === null ? [] : [t.activeKey]),
      ...t.queued.map((e) => e.key),
      ...t.awaitingResume.map((e) => e.key),
    ]),
    r = Object.keys(e);
  return r.every((e) => n.has(e))
    ? e
    : Object.fromEntries(r.filter((e) => n.has(e)).map((t) => [t, e[t]]));
}
function O(e, t) {
  return (
    e?.reason === t?.reason &&
    e?.drive === t?.drive &&
    e?.needBytes === t?.needBytes &&
    e?.freeBytes === t?.freeBytes &&
    e?.manualResume === t?.manualResume
  );
}
function k(e, t) {
  let n = (e, t) =>
    e.length === t.length &&
    e.every(
      (e, n) =>
        e.key === t[n]?.key &&
        e.kind === t[n]?.kind &&
        !!e.heldForDiskSpace == !!t[n]?.heldForDiskSpace &&
        O(e.diskWait, t[n]?.diskWait),
    );
  return (
    e.activeKey === t.activeKey &&
    e.active?.kind === t.active?.kind &&
    n(e.queued, t.queued) &&
    n(e.awaitingResume, t.awaitingResume)
  );
}
function A(e, t) {
  let n = (e) => [
      ...(e.activeKey ? [e.activeKey] : []),
      ...e.queued.map((e) => e.key),
      ...e.awaitingResume.map((e) => e.key),
    ],
    r = new Set(n(e));
  return n(t).filter((e) => !r.has(e));
}
function j(e, t, n) {
  if (t === E) return e;
  let r = A(t, n).filter((t) => t in e);
  if (r.length === 0) return e;
  let i = { ...e };
  for (let e of r) delete i[e];
  return i;
}
var M = new Set([`completed`, `uninstalled`, `cancelled`, `failed`]);
function N(e, t, n) {
  if (M.has(n)) return { ...e, [t]: Date.now() };
  if (!(t in e)) return e;
  let { [t]: r, ...i } = e;
  return i;
}
function P(e, t) {
  if (!(t in e)) return e;
  let { [t]: n, ...r } = e;
  return r;
}
function F(e, t, n) {
  for (let r of t.values()) if (i(r.appId) === n) return e;
  return P(e, n);
}
function ee(e, t, n) {
  if (n.status !== `failed`) return P(e, t);
  let r = n.operation?.refusedBy ?? null,
    a = r && i(r) !== i(n.appId) ? r : null;
  return { ...e, [t]: { reason: n.errorReason ?? null, refusedBy: a } };
}
function I(e, t, n) {
  return n ? { ...e, [t]: n } : P(e, t);
}
var L = {
    activeDownloads: new Map(),
    completedDownloads: [],
    completedAt: {},
    endedAt: {},
    failed: {},
    queueTopology: E,
    liveStatuses: {},
    progressListeners: 0,
    fabDisplay: {},
    completedDisplay: {},
    completedKinds: {},
    version: 0,
  },
  R = n()(
    r(
      (e, t) => ({
        ...L,
        updateProgress: (t) =>
          e((e) => {
            let n = x(t, e.activeDownloads, e.queueTopology),
              r = n.key,
              a = i(t.appId),
              o = r === a ? void 0 : e.activeDownloads.get(a),
              s = o && !m(o) ? o : void 0,
              c = e.activeDownloads.get(r) ?? s;
            if (m(n.frame)) {
              let t = new Map(e.activeDownloads);
              n.frame.status === `uninstalled` ? t.delete(r) : t.set(r, n.frame);
              let i = e.version + 1;
              return c && m(c)
                ? { activeDownloads: t, version: i }
                : {
                    activeDownloads: t,
                    completedDownloads: e.completedDownloads.filter((e) => e !== a),
                    completedAt: P(e.completedAt, a),
                    completedDisplay: P(e.completedDisplay, a),
                    completedKinds: P(e.completedKinds, a),
                    failed: P(e.failed, a),
                    endedAt: N(e.endedAt, a, n.frame.status),
                    fabDisplay: P(e.fabDisplay, a),
                    version: i,
                  };
            }
            let l = n.frame;
            t.buildVersion == null &&
              c?.buildVersion &&
              (l = { ...l, buildVersion: c.buildVersion }),
              t.operationKind == null &&
                c?.operationKind &&
                (l = { ...l, operationKind: c.operationKind });
            let u = new Map(e.activeDownloads);
            s && u.delete(a), u.set(r, l);
            let d = e.version + 1,
              f = N(e.endedAt, a, l.status),
              p = ee(e.failed, a, l),
              h = c?.status === `uninstalling`,
              g = l.status === `uninstalled` || h;
            if (l.status === `completed` || l.status === `uninstalled`) {
              u.delete(r);
              let t = e.fabDisplay[a],
                n = F(e.fabDisplay, u, a);
              if (g) {
                let { [a]: t, ...r } = e.completedAt,
                  { [a]: i, ...o } = e.completedDisplay;
                return {
                  activeDownloads: u,
                  completedDownloads: e.completedDownloads.filter((e) => e !== a),
                  completedAt: r,
                  endedAt: f,
                  failed: p,
                  fabDisplay: n,
                  completedDisplay: o,
                  completedKinds: P(e.completedKinds, a),
                  version: d,
                };
              }
              return {
                activeDownloads: u,
                completedDownloads: [...e.completedDownloads.filter((e) => e !== a), a],
                completedAt: { ...e.completedAt, [a]: Date.now() },
                endedAt: f,
                failed: p,
                fabDisplay: n,
                completedKinds: I(e.completedKinds, a, l.operationKind),
                completedDisplay: t
                  ? {
                      ...e.completedDisplay,
                      [a]: {
                        source: t.source,
                        title: t.title,
                        imageUrl: t.imageUrl ?? null,
                        listingUid: t.listingUid,
                      },
                    }
                  : e.completedDisplay,
                version: d,
              };
            }
            if (l.status === `cancelled` || l.status === `failed`) {
              u.delete(r);
              let t = F(e.fabDisplay, u, a);
              return {
                activeDownloads: u,
                completedDownloads: e.completedDownloads,
                endedAt: f,
                failed: p,
                fabDisplay: t,
                version: d,
              };
            }
            return {
              activeDownloads: u,
              completedDownloads: e.completedDownloads.includes(a)
                ? e.completedDownloads.filter((e) => e !== a)
                : e.completedDownloads,
              completedKinds: P(e.completedKinds, a),
              endedAt: f,
              failed: p,
              version: d,
            };
          }),
        setQueueTopology: (t) =>
          e((e) => {
            let n = (e) => {
                let t = i(e.appId);
                return {
                  key: e.operation?.operationId ?? t,
                  appKey: t,
                  appId: e.appId,
                  kind: e.kind,
                  ...(e.heldForDiskSpace ? { heldForDiskSpace: !0 } : {}),
                  ...(e.diskWait ? { diskWait: e.diskWait } : {}),
                };
              },
              r = t.activeEntry ?? (t.active ? { appId: t.active, kind: `Install` } : null),
              a = r ? n(r) : null,
              o = {
                activeKey: a?.key ?? null,
                active: a,
                queued: t.queued.map(n),
                awaitingResume: t.awaitingResume.map(n),
              };
            return k(e.queueTopology, o)
              ? e
              : {
                  queueTopology: o,
                  liveStatuses: D(e.liveStatuses, o),
                  endedAt: j(e.endedAt, e.queueTopology, o),
                  version: e.version + 1,
                };
          }),
        noteLiveStatus: (t, n) =>
          e((e) => (e.liveStatuses[t] === n ? e : { liveStatuses: { ...e.liveStatuses, [t]: n } })),
        countProgressListener: (t) =>
          e((e) => ({ progressListeners: Math.max(0, e.progressListeners + t) })),
        markCompleted: (t) =>
          e((e) => {
            let n = i(t),
              r = g(e.activeDownloads, t),
              a = new Map(e.activeDownloads);
            for (let n of T(e.activeDownloads, e.queueTopology, t)) a.delete(n);
            return {
              activeDownloads: a,
              completedDownloads: [...e.completedDownloads.filter((e) => e !== n), n],
              completedAt: { ...e.completedAt, [n]: Date.now() },
              endedAt: { ...e.endedAt, [n]: Date.now() },
              completedKinds: I(e.completedKinds, n, r?.operationKind),
              version: e.version + 1,
            };
          }),
        clearCompleted: () =>
          e((e) => ({
            completedDownloads: [],
            completedAt: {},
            completedDisplay: {},
            completedKinds: {},
            version: e.version + 1,
          })),
        removeFromCompleted: (e) => t().removeCompletedKeys([i(e)]),
        removeCompletedKeys: (t) =>
          e((e) => {
            let n = new Set(t.filter((t) => e.completedDownloads.includes(t)));
            if (n.size === 0) return e;
            let r = { ...e.completedAt },
              i = { ...e.completedDisplay },
              a = { ...e.completedKinds };
            for (let e of n) delete r[e], delete i[e], delete a[e];
            return {
              completedDownloads: e.completedDownloads.filter((e) => !n.has(e)),
              completedAt: r,
              completedDisplay: i,
              completedKinds: a,
              version: e.version + 1,
            };
          }),
        removeActiveDownload: (t, n) =>
          e((e) => {
            let r = i(t),
              a = new Map(e.activeDownloads),
              o = n?.operationId ? [n.operationId] : T(e.activeDownloads, e.queueTopology, t);
            for (let e of o) a.delete(e);
            return {
              activeDownloads: a,
              ...(n?.ended ? { endedAt: { ...e.endedAt, [r]: Date.now() } } : null),
              version: e.version + 1,
            };
          }),
        pruneActiveDownloads: (t) =>
          e((e) => {
            let n = t.filter((t) => e.activeDownloads.has(t));
            if (n.length === 0) return e;
            let r = new Map(e.activeDownloads);
            for (let e of n) r.delete(e);
            let a = e.fabDisplay;
            for (let t of n) {
              let n = e.activeDownloads.get(t);
              n && (a = F(a, r, i(n.appId)));
            }
            return { activeDownloads: r, fabDisplay: a, version: e.version + 1 };
          }),
        setFabDisplay: (t, n) =>
          e((e) => {
            let r = i(t);
            return { fabDisplay: { ...e.fabDisplay, [r]: n }, version: e.version + 1 };
          }),
        seedCompleted: (t) =>
          e((e) => {
            let n = t.completedDownloads.filter(
                (t) => !e.completedDownloads.includes(t) && !h(e.activeDownloads, t),
              ),
              r = Object.keys(t.fabDisplay).filter((t) => !e.fabDisplay[t]);
            if (n.length === 0 && r.length === 0) return e;
            let i = { ...e.fabDisplay };
            for (let e of r) i[e] = t.fabDisplay[e];
            if (n.length === 0) return { fabDisplay: i, version: e.version + 1 };
            let a = { ...e.completedAt },
              o = { ...e.completedDisplay };
            for (let e of n) {
              let n = t.completedAt[e];
              n !== void 0 && (a[e] = n);
              let r = t.completedDisplay[e];
              r && (o[e] = r);
            }
            return {
              completedDownloads: [...n, ...e.completedDownloads],
              completedAt: a,
              completedDisplay: o,
              fabDisplay: i,
              version: e.version + 1,
            };
          }),
      }),
      { name: `download-store` },
    ),
  );
function z() {
  let { activeDownloads: e, ...t } = R(
      d((e) => ({
        activeDownloads: e.activeDownloads,
        completedDownloads: e.completedDownloads,
        completedAt: e.completedAt,
        queueTopology: e.queueTopology,
        fabDisplay: e.fabDisplay,
        completedDisplay: e.completedDisplay,
      })),
    ),
    n = (0, a.useMemo)(() => Array.from(e.values()), [e]);
  return { ...t, activeDownloads: n };
}
function B(e) {
  return e.activeDownloads instanceof Map
    ? e.activeDownloads
    : new Map(e.activeDownloads.map((e) => [f(e), e]));
}
function V(e) {
  let { activeKey: t, awaitingResume: n } = e.queueTopology;
  return t ?? n[0]?.key ?? null;
}
function H(e) {
  return $(e, V(e));
}
function U(e) {
  let { active: t, awaitingResume: n } = e.queueTopology;
  return t?.appKey ?? n[0]?.appKey ?? null;
}
function W(e) {
  for (let [t, n] of B(e)) if (n.status === `uninstalling`) return t;
  return null;
}
function G(e) {
  return V(e) ?? K(e)?.key ?? W(e);
}
function K(e) {
  let t = B(e);
  return (
    e.queueTopology.queued.find((e) => {
      if (e.heldForDiskSpace) return !0;
      let n = t.get(e.key)?.status;
      return n === `waitingForExit` || n === `waitingForDiskSpace`;
    }) ?? null
  );
}
function q(e, t) {
  return e.queueTopology.queued.find((e) => e.appKey === t && e.diskWait)?.diskWait ?? null;
}
function J(e) {
  let t = G(e);
  return t !== null && e.queueTopology.queued.some((e) => e.key === t && e.heldForDiskSpace === !0);
}
function Y(e) {
  return $(e, G(e));
}
function X(e) {
  let t = U(e) ?? K(e)?.appKey;
  if (t) return t;
  let n = $(e, W(e));
  return n ? i(n.appId) : null;
}
function Z(e) {
  let t = B(e),
    n = V(e),
    r = (e) => ({ key: e.key, appId: e.appId, kind: e.kind, progress: t.get(e.key) ?? null });
  return [
    ...e.queueTopology.queued.map(r),
    ...e.queueTopology.awaitingResume.filter((e) => e.key !== n).map(r),
  ];
}
var Q = new Set([`paused`, `waitingForExit`, `waitingForNetwork`, `waitingForDiskSpace`, ...M]);
function te(e) {
  let t = e.queueTopology.activeKey;
  if (t === null) return null;
  let n = $(e, t)?.status,
    r = e.progressListeners === 0 ? (e.liveStatuses?.[t] ?? n) : n;
  return r !== void 0 && Q.has(r) ? null : t;
}
function ne(e) {
  let t = B(e);
  return e.queueTopology.awaitingResume
    .filter((e) => !t.has(e.key) && !t.has(e.appKey))
    .map((e) => e.key);
}
function $(e, t) {
  return t ? (B(e).get(t) ?? null) : null;
}
export {
  d as C,
  z as S,
  U as _,
  h as a,
  Z as b,
  f as c,
  te as d,
  q as f,
  G as g,
  J as h,
  g as i,
  C as l,
  Y as m,
  p as n,
  m as o,
  X as p,
  y as r,
  _ as s,
  v as t,
  ne as u,
  H as v,
  R as x,
  V as y,
};
//# sourceMappingURL=downloadStore.js.map
