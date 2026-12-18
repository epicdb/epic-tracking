import { r as e } from "./rolldown-runtime.js";
import { Hn as t, Qi as n, W as r, gr as i } from "./main.js";
import { h as a, v as o } from "./ipc.js";
import { C as s } from "./global.js";
import { s as c } from "./hooks.js";
var l = e(s(), 1);
function u() {
  let e = n((e) => e.markRevealed);
  r({ label: `store`, markRevealed: e });
}
function d(e, n) {
  let { isReady: r } = i(),
    { createWebview: s, showWebview: d, navigateTo: f } = t(),
    { key: p } = c();
  u(),
    (0, l.useEffect)(() => {
      o(n), a(n);
    }, [n]);
  let m = e === null ? null : JSON.stringify(e);
  (0, l.useEffect)(() => {
    if (!r || m === null) return;
    let e = JSON.parse(m),
      t = !1;
    return (
      (async () => {
        let n = await s(e);
        t || (n || (await f(e)), t || (await d()));
      })(),
      () => {
        t = !0;
      }
    );
  }, [r, m, p, s, f, d]);
}
export { d as t };
//# sourceMappingURL=useStoreRouteWebview.js.map
