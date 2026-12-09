import { r as e } from "./rolldown-runtime.js";
import { Ai as t, F as n, Gn as r, I as i, L as a, ci as o } from "./main.js";
import { n as s } from "./destroyFabWebview.js";
import { S as c, c as l, n as u, x as d } from "./global.js";
import { Pt as f } from "./notificationStore.js";
import { h as p, n as m, v as h } from "./ipc.js";
import { r as g } from "./hooks.js";
function _(e = !0) {
  let t = s((e) => e.markRevealed),
    n = s((e) => e.markWarmed);
  i({ label: `fab`, markRevealed: t, markWarmed: n, enabled: e });
}
var v = e(c(), 1),
  y = { revealedRoot: `hX3Jf8qV` },
  b = d();
function x(e) {
  let t = e?.fabNavigation;
  return typeof t?.path == `string` ? t : void 0;
}
function S() {
  let { createWebview: e, showWebview: i } = r();
  _(), o(`fab`);
  let c = a(`fab`, s),
    [d, S] = t(),
    C = d.get(`listing`),
    w = d.get(`view`) === `library`,
    T = x(g().state),
    E = s((e) => e.rebuildGeneration);
  return (
    (0, v.useEffect)(() => {
      let { setPageMounted: e } = s.getState();
      return e(!0), () => e(!1);
    }, []),
    (0, v.useEffect)(() => {
      let t = !1,
        n = () =>
          S(
            (e) => {
              let t = new URLSearchParams(e);
              return t.delete(`listing`), t.delete(`view`), t;
            },
            { replace: !0 },
          );
      return (
        (async () => {
          if ((await e(void 0, { revealOnLoad: !0 }), T)) {
            if (
              t ||
              (await m(`fab_webview`, { action: { navigate: T } }).catch((e) => {
                l(`warn`, `Fab.NavigateFailed`, `open Fab route failed`, f(e));
              }),
              t)
            )
              return;
            S((e) => e, { replace: !0, state: null });
          }
          await i(),
            t ||
              (C
                ? (n(),
                  await m(`fab_webview`, { action: { openListing: C } }).catch((e) => {
                    l(`warn`, `Fab.ListingOpenFailed`, `open Fab listing failed`, f(e));
                  }))
                : w &&
                  (n(),
                  await m(`fab_webview`, { action: `openLibrary` }).catch((e) => {
                    l(`warn`, `Fab.LibraryOpenFailed`, `open Fab library failed`, f(e));
                  })));
        })(),
        () => {
          t = !0;
        }
      );
    }, [e, i, C, w, S, E, T]),
    (0, v.useEffect)(() => {
      h(`fab`), p(`fab`);
    }, []),
    (0, b.jsx)(`div`, {
      className: y.revealedRoot,
      "data-component": `FabPage`,
      "data-testid": u.pages.fab,
      children: (0, b.jsx)(n, { visible: c, overlayId: `content-curtain-fab` }),
    })
  );
}
export { S as FabPage };
//# sourceMappingURL=FabPage.js.map
