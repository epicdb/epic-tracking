import { r as e } from "./rolldown-runtime.js";
import { S as t } from "./global.js";
import { w as n } from "./EdsViewModeSelect.js";
var r = e(t(), 1);
function i(e) {
  let t = e.getBoundingClientRect();
  return { x: t.left, y: t.top, width: t.width, height: t.height };
}
function a(e, t, a) {
  let { active: o, radius: s, remeasureKey: c, coversWindow: l = !1 } = a,
    u = n((e) => e.setOverlayRects),
    d = n((e) => e.clearOverlayRects),
    f = n((e) => e.setWindowCover);
  (0, r.useLayoutEffect)(() => {
    if (!o) {
      d(e), f(e, !1);
      return;
    }
    let n = () => {
      t.current && u(e, [i(t.current)], s);
    };
    n(), l && f(e, !0), window.addEventListener(`resize`, n);
    let r = new ResizeObserver(n);
    return (
      t.current && r.observe(t.current),
      () => {
        window.removeEventListener(`resize`, n), r.disconnect(), d(e), f(e, !1);
      }
    );
  }, [o, e, s, t, l, u, d, f]),
    (0, r.useLayoutEffect)(() => {
      o && t.current && u(e, [i(t.current)], s);
    }, [c]);
}
export { a as t };
//# sourceMappingURL=useOverlayRegion.js.map
