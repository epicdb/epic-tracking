import { i as e } from "./global.js";
var t = `mock-`,
  n = (e) => e.startsWith(t),
  r = {
    clips: !1,
    clipsOnAt: 0,
    expiryReminder: !1,
    listLoading: !1,
    playFailure: !1,
    latencyMs: 0,
    offline: !1,
    listFailure: `off`,
    nextPageFailure: !1,
    mockClipState: {},
  },
  i = e()((e) => ({
    ...r,
    setClips: (t) =>
      e((e) =>
        t === e.clips
          ? e
          : t
            ? { clips: t, clipsOnAt: Date.now(), mockClipState: {} }
            : { clips: t },
      ),
    setExpiryReminder: (t) => e({ expiryReminder: t }),
    setListLoading: (t) => e({ listLoading: t }),
    setPlayFailure: (t) => e({ playFailure: t }),
    setLatencyMs: (t) => e({ latencyMs: t }),
    setOffline: (t) => e({ offline: t }),
    setListFailure: (t) => e({ listFailure: t }),
    setNextPageFailure: (t) => e({ nextPageFailure: t }),
    patchMockClip: (t, n) =>
      e((e) => {
        let r = e.mockClipState[t] ?? {},
          i = { ...r, ...n };
        return Object.keys(i).every((e) => i[e] === r[e])
          ? e
          : { mockClipState: { ...e.mockClipState, [t]: i } };
      }),
    resetMocks: () => e(r),
  }));
export { n, i as r, t };
//# sourceMappingURL=clipsMocks.js.map
