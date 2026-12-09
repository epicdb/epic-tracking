import { r as e } from "./rolldown-runtime.js";
import { I as t, kn as n, nr as r } from "./main.js";
import { h as i, v as a } from "./ipc.js";
import { S as o } from "./global.js";
import { r as s } from "./hooks.js";
import { r as c } from "./curtainTiming.js";
var l = e(o(), 1);
function u() {
  let e = c((e) => e.markRevealed);
  t({ label: `store`, markRevealed: e });
}
function d(e, t) {
  let { isReady: o } = r(),
    { createWebview: c, showWebview: d, navigateTo: f } = n(),
    { key: p } = s();
  u(),
    (0, l.useEffect)(() => {
      a(t), i(t);
    }, [t]);
  let m = e === null ? null : JSON.stringify(e);
  (0, l.useEffect)(() => {
    if (!o || m === null) return;
    let e = JSON.parse(m),
      t = !1;
    return (
      (async () => {
        let n = await c(e);
        t || (n || (await f(e)), t || (await d()));
      })(),
      () => {
        t = !0;
      }
    );
  }, [o, m, p, c, f, d]);
}
export { d as t };
//# sourceMappingURL=useStoreRouteWebview.js.map
