import { r as e } from "./rolldown-runtime.js";
import { D as t } from "./icons.js";
import { t as n } from "./PerfOverlay.module.js";
import { usePerfOverlayStore as r } from "./perfOverlayStore.js";
import { S as i, x as a } from "./global.js";
var o = e(i(), 1);
function s(e = 250) {
  let [t, n] = (0, o.useState)(0),
    r = (0, o.useRef)(0),
    i = (0, o.useRef)(null),
    a = (0, o.useRef)(0);
  return (
    (0, o.useEffect)(() => {
      (r.current = 0), (i.current = null);
      let t = (o) => {
        if (i.current === null) {
          (i.current = o), (a.current = requestAnimationFrame(t));
          return;
        }
        r.current += 1;
        let s = o - i.current;
        s >= e && (n(Math.round((r.current * 1e3) / s)), (r.current = 0), (i.current = o)),
          (a.current = requestAnimationFrame(t));
      };
      return (a.current = requestAnimationFrame(t)), () => cancelAnimationFrame(a.current);
    }, [e]),
    t
  );
}
var c = a();
function l() {
  let e = s();
  return (0, c.jsxs)(`span`, {
    className: n.fpsCounter,
    title: `Frames per second (shell renderer)`,
    children: [e, ` FPS`],
  });
}
function u() {
  let e = r((e) => e.open),
    i = r((e) => e.toggleOpen);
  return (0, c.jsxs)(`div`, {
    className: n.toggles,
    children: [
      (0, c.jsx)(`button`, {
        type: `button`,
        className: n.toggleBtn,
        "data-active": e || void 0,
        onClick: i,
        "aria-label": `Toggle performance overlay`,
        "aria-pressed": e,
        title: `Performance — Ctrl+Shift+P`,
        children: (0, c.jsx)(t, { width: 16, height: 16 }),
      }),
      (0, c.jsx)(l, {}),
    ],
  });
}
export { u as PerfOverlayToggles };
//# sourceMappingURL=PerfOverlayToggles.js.map
