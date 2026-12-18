import { r as e } from "./rolldown-runtime.js";
import { Ai as t, G as n, W as r, ar as i } from "./main.js";
import { n as a } from "./destroyFabWebview.js";
import { C as o, S as s, l as c, n as l } from "./global.js";
import { Rt as u } from "./notificationStore.js";
import { h as d, n as f, v as p } from "./ipc.js";
import { s as m } from "./hooks.js";
import { a as h, t as g } from "./ContentCurtain.js";
function _(e = !0) {
  let t = a((e) => e.markRevealed),
    n = a((e) => e.markWarmed);
  r({ label: `fab`, markRevealed: t, markWarmed: n, enabled: e });
}
var v = e(o(), 1),
  y = { revealedRoot: `hX3Jf8qV` },
  b = s();
function x(e) {
  let t = e?.fabNavigation;
  return typeof t?.path == `string` ? t : void 0;
}
function S() {
  let { createWebview: e, showWebview: r } = i();
  _(), t(`fab`);
  let o = n(`fab`, a),
    [s, S] = h(),
    C = s.get(`listing`),
    w = s.get(`view`) === `library`,
    T = x(m().state),
    E = a((e) => e.rebuildGeneration);
  return (
    (0, v.useEffect)(() => {
      let { setPageMounted: e } = a.getState();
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
              (await f(`fab_webview`, { action: { navigate: T } }).catch((e) => {
                c(`warn`, `Fab.NavigateFailed`, `open Fab route failed`, u(e));
              }),
              t)
            )
              return;
            S((e) => e, { replace: !0, state: null });
          }
          await r(),
            t ||
              (C
                ? (n(),
                  await f(`fab_webview`, { action: { openListing: C } }).catch((e) => {
                    c(`warn`, `Fab.ListingOpenFailed`, `open Fab listing failed`, u(e));
                  }))
                : w &&
                  (n(),
                  await f(`fab_webview`, { action: `openLibrary` }).catch((e) => {
                    c(`warn`, `Fab.LibraryOpenFailed`, `open Fab library failed`, u(e));
                  })));
        })(),
        () => {
          t = !0;
        }
      );
    }, [e, r, C, w, S, E, T]),
    (0, v.useEffect)(() => {
      p(`fab`), d(`fab`);
    }, []),
    (0, b.jsx)(`div`, {
      className: y.revealedRoot,
      "data-component": `FabPage`,
      "data-testid": l.pages.fab,
      children: (0, b.jsx)(g, { visible: o, overlayId: `content-curtain-fab` }),
    })
  );
}
export { S as FabPage };
//# sourceMappingURL=FabPage.js.map
