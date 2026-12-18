import { r as e } from "./rolldown-runtime.js";
import { C as t } from "./global.js";
import { B as n } from "./EdsViewModeSelect.js";
import { s as r } from "./applyEdit.js";
import { n as i, t as a } from "./useGamepad.js";
var o = e(t(), 1);
function s() {
  let { i18n: e } = n();
  return (0, o.useMemo)(() => {
    let t = new Intl.NumberFormat(e.language, { style: `percent`, maximumFractionDigits: 0 });
    return (e) => t.format(e);
  }, [e.language]);
}
var c = Object.fromEntries(Object.entries(r).map(([e, t]) => [t, Number(e)])),
  l = [`DUp`, `DDown`, `DLeft`, `DRight`];
function u(e, t = {}) {
  let n = {},
    r = !e.standard && Object.keys(t).length > 0;
  for (let [i, a] of Object.entries(c))
    if (r && !l.includes(i)) {
      let r = t[i];
      n[i] = r !== void 0 && e.rawPressed[r] === !0;
    } else n[i] = e.pressed[a] === !0;
  return {
    pressed: n,
    left: e.left,
    right: e.right,
    leftTrigger: e.leftTrigger,
    rightTrigger: e.rightTrigger,
  };
}
var d = { "054c": `dualsense`, "045e": `xbox`, "057e": `switchPro` };
function f(e, t) {
  let n = (t || a(e)?.vendorId)?.toLowerCase();
  return n ? (d[n] ?? `generic`) : i(e) ? `dualsense` : `generic`;
}
var p = 0.05;
function m(e, t) {
  if (!t) return null;
  let n = Math.max(Math.abs(t[0]), Math.abs(t[1]));
  return n <= 0.05 ? null : Math.hypot(e[0] - t[0], e[1] - t[1]) <= p ? n : null;
}
var h = 0.85;
function g(e, t) {
  let n = t ?? 0;
  if (Math.abs(n) > 1.05) return Math.abs(e) <= 1 ? `active` : `rest`;
  if (Math.abs(e - n) > 0.1) return `active`;
  let r = Math.abs(n);
  return r > 0.05 && r <= h ? `drift` : `rest`;
}
function _(e) {
  return Math.abs(e) < 0.005 ? 0 : e;
}
function v(e, t) {
  return e.format(_(t)).replace(`-`, `−`);
}
function y(e) {
  return e.replace(/\s*\(.*\)\s*$/, ``) || e;
}
var b = 1e3;
function x(e, t) {
  let [n, r] = (0, o.useState)([]),
    i = (0, o.useRef)(null),
    a = (0, o.useRef)(0);
  return (
    (0, o.useEffect)(() => {
      let n = i.current;
      if (n && n.x === e && n.y === t) return;
      i.current = { x: e, y: t };
      let o = performance.now(),
        s = { x: e, y: t, at: o, id: a.current++ };
      r((e) => [...e.filter((e) => o - e.at < b), s].slice(-60));
    }, [e, t]),
    (0, o.useEffect)(() => {
      let e = n[n.length - 1];
      if (!e) return;
      let t = setTimeout(
        () => r((e) => e.filter((e) => performance.now() - e.at < b)),
        Math.max(0, e.at + b - performance.now()),
      );
      return () => clearTimeout(t);
    }, [n]),
    n
  );
}
var S = { dot: `FN-VdkxL`, stickTrailFade: `-rtKSndy` };
export { u as a, y as c, s as d, f as i, g as l, b as n, _ as o, x as r, v as s, S as t, m as u };
//# sourceMappingURL=fadingTrail.module.js.map
