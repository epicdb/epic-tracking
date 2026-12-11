import { i as e } from "./global.js";
import { j as t } from "./notificationStore.js";
var n = { needsEula: !1, entitled: !0, eulaBody: null, eulaTitle: null, eulaLocale: null },
  r = e((e, r) => ({
    gates: {},
    prefetched: !1,
    prefetchInFlight: !1,
    epoch: 0,
    resetForAccountChange: () =>
      e((e) => ({ gates: {}, prefetched: !1, prefetchInFlight: !1, epoch: e.epoch + 1 })),
    beginPrefetch: () => {
      let t = r();
      return t.prefetched || t.prefetchInFlight ? !1 : (e({ prefetchInFlight: !0 }), !0);
    },
    failPrefetch: () => e({ prefetchInFlight: !1 }),
    setGates: (n) =>
      e((e) => {
        let r = { ...e.gates };
        for (let e of n) r[t(e.appId)] = e.requirements;
        return { gates: r, prefetched: !0, prefetchInFlight: !1 };
      }),
    setGate: (n, r) => e((e) => ({ gates: { ...e.gates, [t(n)]: r } })),
    markEntitled: (r) => e((e) => ({ gates: { ...e.gates, [t(r)]: n } })),
  })),
  i = { needsEula: !1, entitled: !0, eulaBody: null, eulaTitle: null, eulaLocale: null },
  a = e((e, n) => ({
    gates: {},
    prefetched: !1,
    prefetchInFlight: !1,
    epoch: 0,
    resetForAccountChange: () =>
      e((e) => ({ gates: {}, prefetched: !1, prefetchInFlight: !1, epoch: e.epoch + 1 })),
    beginPrefetch: () => {
      let t = n();
      return t.prefetched || t.prefetchInFlight ? !1 : (e({ prefetchInFlight: !0 }), !0);
    },
    failPrefetch: () => e({ prefetchInFlight: !1 }),
    setGates: (n) =>
      e((e) => {
        let r = { ...e.gates };
        for (let e of n) r[t(e.appId)] = e.requirements;
        return { gates: r, prefetched: !0, prefetchInFlight: !1 };
      }),
    setGate: (n, r) => e((e) => ({ gates: { ...e.gates, [t(n)]: r } })),
    markEntitled: (n) => e((e) => ({ gates: { ...e.gates, [t(n)]: i } })),
  }));
export { r as n, a as t };
//# sourceMappingURL=toolGateStore.js.map
