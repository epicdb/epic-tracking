import { r as e } from "./rolldown-runtime.js";
import { G as t, H as n, j as r } from "./notificationStore.js";
import { S as i } from "./global.js";
import { B as a } from "./EdsViewModeSelect.js";
var o = e(i(), 1);
function s(e) {
  return e === `Mac` ? 1e3 : 1024;
}
function c() {
  return s(t.getState().hostPlatform);
}
var l = 1e3;
function u(e) {
  return { KB: e, MB: e ** 2, GB: e ** 3, TB: e ** 4 };
}
var d = new Map();
function f(e, t, n) {
  let r = `${e}|${t}|${n}`,
    i = d.get(r);
  return (
    i ||
      ((i = new Intl.NumberFormat(e, {
        style: `unit`,
        unit: t,
        unitDisplay: `short`,
        minimumFractionDigits: n,
        maximumFractionDigits: n,
      })),
      d.set(r, i)),
    i
  );
}
function p(e, t) {
  let n = `${e}|decimal|${t}`,
    r = d.get(n);
  return (
    r ||
      ((r = new Intl.NumberFormat(e, { minimumFractionDigits: t, maximumFractionDigits: t })),
      d.set(n, r)),
    r
  );
}
function m(e, t) {
  let n = `${e}|${t}|cap`,
    r = d.get(n);
  return (
    r ||
      ((r = new Intl.NumberFormat(e, {
        style: `unit`,
        unit: t,
        unitDisplay: `short`,
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      })),
      d.set(n, r)),
    r
  );
}
function h(e) {
  return e.toLowerCase().startsWith(`en`);
}
function g(e, t, n = c()) {
  let { KB: r, MB: i, GB: a, TB: o } = u(n);
  return e < 0
    ? f(t, `byte`, 0).format(0)
    : e >= o
      ? f(t, `terabyte`, 1).format(e / o)
      : e >= a
        ? f(t, `gigabyte`, 1).format(e / a)
        : e >= i
          ? f(t, `megabyte`, 0).format(e / i)
          : e >= r
            ? f(t, `kilobyte`, 0).format(e / r)
            : f(t, `byte`, 0).format(e);
}
function _(e, t, n, r = c()) {
  let { KB: i, MB: a, GB: o, TB: s } = u(r),
    l = e > 0 ? e : 0,
    d = t > 0 ? t : 0,
    [m, h, g] =
      d >= s
        ? [s, `terabyte`, 1]
        : d >= o
          ? [o, `gigabyte`, 1]
          : d >= a
            ? [a, `megabyte`, 0]
            : d >= i
              ? [i, `kilobyte`, 0]
              : [1, `byte`, 0];
  return { value: p(n, g).format(l / m), total: f(n, h, g).format(d / m) };
}
function v(e, t, n = c()) {
  let { GB: r, TB: i } = u(n);
  if (e < 0) return m(t, `gigabyte`).format(0);
  if (e > 0 && e < r) return g(e, t, n);
  let [a, o] = e >= i ? [e / i, `terabyte`] : [e / r, `gigabyte`];
  return m(t, o).format(a);
}
function y(e) {
  let t = `${e}|num|cap`,
    n = d.get(t);
  return (
    n ||
      ((n = new Intl.NumberFormat(e, { minimumFractionDigits: 0, maximumFractionDigits: 2 })),
      d.set(t, n)),
    n
  );
}
function b(e, t, n, r = c()) {
  let { GB: i, TB: a } = u(r),
    o = e > 0 ? e : 0,
    s = t > 0 ? t : 0,
    [l, d] = s >= a ? [a, `terabyte`] : [i, `gigabyte`];
  return { used: y(n).format(o / l), total: m(n, d).format(s / l) };
}
function x(e, t, n, r = c()) {
  let { KB: i, MB: a, GB: o } = u(t === `bits` ? l : r);
  if (t === `bits`) {
    let t = Math.max(0, e) * 8;
    return h(n)
      ? t >= o
        ? `${p(n, 1).format(t / o)} Gbps`
        : t >= a
          ? `${p(n, 1).format(t / a)} Mbps`
          : t >= i
            ? `${p(n, 0).format(t / i)} Kbps`
            : `${p(n, 0).format(t)} bps`
      : t >= o
        ? f(n, `gigabit-per-second`, 1).format(t / o)
        : t >= a
          ? f(n, `megabit-per-second`, 1).format(t / a)
          : t >= i
            ? f(n, `kilobit-per-second`, 0).format(t / i)
            : f(n, `bit-per-second`, 0).format(t);
  }
  let s = Math.max(0, e);
  return s >= o
    ? f(n, `gigabyte-per-second`, 1).format(s / o)
    : s >= a
      ? f(n, `megabyte-per-second`, 1).format(s / a)
      : s >= i
        ? f(n, `kilobyte-per-second`, 0).format(s / i)
        : f(n, `byte-per-second`, 0).format(s);
}
function S(e, t) {
  return e === `bits` && h(t)
    ? `Mbps`
    : (f(t, e === `bits` ? `megabit-per-second` : `megabyte-per-second`, 0)
        .formatToParts(1)
        .find((e) => e.type === `unit`)?.value ?? ``);
}
function C(e, t, n) {
  if (e == null || e < 0) return n.calculating;
  if (e === 0) return n.complete;
  if (e < 1) return r(1, `second`, t);
  let i = Math.floor(e / 3600),
    a = Math.floor((e % 3600) / 60),
    o = Math.floor(e % 60);
  return i > 0
    ? `${r(i, `hour`, t)} ${r(a, `minute`, t)}`
    : a > 0
      ? `${r(a, `minute`, t)} ${r(o, `second`, t)}`
      : r(o, `second`, t);
}
function w() {
  return s(n());
}
function T() {
  let { i18n: e } = a(),
    t = e.language,
    n = w();
  return (0, o.useMemo)(() => (e) => g(e, t, n), [t, n]);
}
function E() {
  let { i18n: e } = a(),
    t = e.language,
    n = w();
  return (0, o.useMemo)(() => (e, r) => _(e, r, t, n), [t, n]);
}
function D() {
  let { i18n: e } = a(),
    t = e.language,
    n = w();
  return (0, o.useMemo)(() => (e) => v(e, t, n), [t, n]);
}
function O() {
  let { i18n: e } = a(),
    t = e.language,
    n = w();
  return (0, o.useMemo)(() => (e, r) => b(e, r, t, n), [t, n]);
}
function k() {
  let { i18n: e } = a(),
    t = e.language,
    n = w();
  return (0, o.useMemo)(() => (e, r) => x(e, r, t, n), [t, n]);
}
function A(e) {
  let { i18n: t } = a(),
    n = t.language;
  return (0, o.useMemo)(() => S(e, n), [e, n]);
}
export {
  k as a,
  s as c,
  S as d,
  c as f,
  O as i,
  g as l,
  E as n,
  A as o,
  D as r,
  l as s,
  T as t,
  C as u,
};
//# sourceMappingURL=useByteFormatters.js.map
