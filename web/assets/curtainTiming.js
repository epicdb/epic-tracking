import { c as e, i as t } from "./global.js";
import { j as n } from "./ipc.js";
var r = {
    isAuthInjected: !1,
    revealedThisSession: !1,
    warmedThisSession: !1,
    paintedThisSession: !1,
  },
  i = t()(
    n(
      (e) => ({
        ...r,
        setAuthInjected: (t) => e({ isAuthInjected: t }),
        markRevealed: () => e({ revealedThisSession: !0 }),
        markWarmed: () => e({ warmedThisSession: !0 }),
        markPainted: () => e({ paintedThisSession: !0 }),
        reset: () => e(r),
      }),
      { name: `store-webview` },
    ),
  ),
  a = class {
    elapsedMs = 0;
    since = null;
    start() {
      this.since === null && (this.since = performance.now());
    }
    pause() {
      this.since !== null &&
        ((this.elapsedMs += performance.now() - this.since), (this.since = null));
    }
    stop() {
      this.pause();
      let e = this.elapsedMs;
      return (this.elapsedMs = 0), e;
    }
  },
  o = { social: `social`, store: `store-webview`, fab: `fab-webview` };
function s(t, n, r) {
  let i = o[t] ?? t;
  e(`info`, `Webview.CurtainLifted`, `${i} curtain lifted (${n})`, {
    webview_label: i,
    reason: n,
    duration_ms: Math.round(r),
  });
}
export { s as n, i as r, a as t };
//# sourceMappingURL=curtainTiming.js.map
