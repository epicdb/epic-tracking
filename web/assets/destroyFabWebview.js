import { c as e, i as t } from "./global.js";
import { Ft as n } from "./notificationStore.js";
import { j as r, n as i } from "./ipc.js";
var a = { revealedThisSession: !1, warmedThisSession: !1, paintedThisSession: !1 },
  o = t()(
    r(
      (e) => ({
        ...a,
        rebuildGeneration: 0,
        pageMounted: !1,
        markRevealed: () => e({ revealedThisSession: !0 }),
        markWarmed: () => e({ warmedThisSession: !0 }),
        markPainted: () => e({ paintedThisSession: !0 }),
        requestRebuild: () =>
          e((e) => ({
            ...(e.pageMounted ? { warmedThisSession: !1, paintedThisSession: !1 } : a),
            rebuildGeneration: e.rebuildGeneration + 1,
          })),
        setPageMounted: (t) => e({ pageMounted: t }),
        reset: () => e(a),
      }),
      { name: `fab-webview` },
    ),
  );
async function s() {
  try {
    await i(`fab_webview`, { action: `destroy` }), o.getState().reset();
  } catch (t) {
    e(`warn`, `Fab.WebviewDestroyFailed`, `Failed to destroy webview`, {
      ...n(t),
      context: { error: t },
    });
  }
}
export { o as n, s as t };
//# sourceMappingURL=destroyFabWebview.js.map
