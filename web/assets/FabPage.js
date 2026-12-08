import { r as e } from "./rolldown-runtime.js";
import { I as t, L as n, di as r, qn as i } from "./main.js";
import { n as a } from "./destroyFabWebview.js";
import { S as o, c as s, n as c, x as l } from "./global.js";
import { Pt as u } from "./notificationStore.js";
import { h as d, n as f, v as p } from "./ipc.js";
import { s as m } from "./hooks.js";
import { a as h, t as g } from "./ContentCurtain.js";
function _(e = !0) {
  let n = a((e) => e.markRevealed),
    r = a((e) => e.markWarmed);
  t({ label: `fab`, markRevealed: n, markWarmed: r, enabled: e });
}
var v = e(o(), 1),
  y = { revealedRoot: `hX3Jf8qV` },
  b = l();
function x(e) {
  let t = e?.fabNavigation;
  return typeof t?.path == `string` ? t : void 0;
}
function S() {
  let { createWebview: e, showWebview: t } = i();
  _(), r(`fab`);
  let o = n(`fab`, a),
    [l, S] = h(),
    C = l.get(`listing`),
    w = l.get(`view`) === `library`,
    T = x(m().state),
    E = a((e) => e.rebuildGeneration);
  return (
    (0, v.useEffect)(() => {
      let { setPageMounted: e } = a.getState();
      return e(!0), () => e(!1);
    }, []),
    (0, v.useEffect)(() => {
      let n = !1,
        r = () =>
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
              n ||
              (await f(`fab_webview`, { action: { navigate: T } }).catch((e) => {
                s(`warn`, `Fab.NavigateFailed`, `open Fab route failed`, u(e));
              }),
              n)
            )
              return;
            S((e) => e, { replace: !0, state: null });
          }
          await t(),
            n ||
              (C
                ? (r(),
                  await f(`fab_webview`, { action: { openListing: C } }).catch((e) => {
                    s(`warn`, `Fab.ListingOpenFailed`, `open Fab listing failed`, u(e));
                  }))
                : w &&
                  (r(),
                  await f(`fab_webview`, { action: `openLibrary` }).catch((e) => {
                    s(`warn`, `Fab.LibraryOpenFailed`, `open Fab library failed`, u(e));
                  })));
        })(),
        () => {
          n = !0;
        }
      );
    }, [e, t, C, w, S, E, T]),
    (0, v.useEffect)(() => {
      p(`fab`), d(`fab`);
    }, []),
    (0, b.jsx)(`div`, {
      className: y.revealedRoot,
      "data-component": `FabPage`,
      "data-testid": c.pages.fab,
      children: (0, b.jsx)(g, { visible: o, overlayId: `content-curtain-fab` }),
    })
  );
}
export { S as FabPage };
//# sourceMappingURL=FabPage.js.map
