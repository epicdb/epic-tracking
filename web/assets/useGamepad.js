import { r as e } from "./rolldown-runtime.js";
import { C as t, l as n } from "./global.js";
import { Rt as r, et as i, pt as a, tt as o } from "./notificationStore.js";
import { n as s } from "./bindings.js";
import { r as c } from "./unwrapResult.js";
import { s as l } from "./applyEdit.js";
import { h as u } from "./SettingsModal.js";
var d = e(t(), 1),
  f = { X: 0, A: 1, B: 2, Y: 3, LB: 4, RB: 5, Back: 8, Start: 9, LS: 10, RS: 11, Guide: 12 },
  p = `Chromium's MapperHoripadSwitch (0f0d:00c1) reads these exact indices: buttons as listed, ZL/ZR as buttons 6 and 7, sticks on axes 0/1 and 2/5, hat on axes[9]. SDL_GameControllerDB's Windows entries for this pad match its HORIPAD entry byte for byte, so the descriptor is the same.`;
function m(e) {
  return { A: 1, B: 0, X: 4, Y: 3, LB: 6, RB: 7, Back: 10, Start: 11, Guide: e, LS: 13, RS: 14 };
}
var h = `Buttons from SDL_GameControllerDB's Windows entries (button order matches Chromium for DirectInput pads). The right stick's Chromium axes are unverified, so they are left to the guess or calibration. Hat on axes[9].`,
  g = {
    buttons: {
      A: 0,
      B: 1,
      X: 3,
      Y: 4,
      LB: 6,
      RB: 7,
      Back: 10,
      Start: 11,
      Guide: 12,
      LS: 13,
      RS: 14,
    },
    leftStick: [0, 1],
    rightStick: [2, 5],
    leftTrigger: { kind: `axis`, index: 4, low: -1 },
    rightTrigger: { kind: `axis`, index: 3, low: -1 },
  },
  _ = [
    {
      key: `2DC8:5112`,
      name: `8BitDo controller in D-input mode (Bluetooth)`,
      confidence: `observed`,
      source: `Seen on hardware on 2026-11-06 (#7172): left stick axes 0 and 1, right stick 2 and 5, triggers on axes 3 and 4 resting at -1, hat on axes[9]; A and B on 0 and 1. The other buttons follow 8BitDo's Bluetooth layout (X 3, Y 4, bumpers 6/7, select 10, start 11, home 12, stick clicks 13/14). Which trigger axis is left is unconfirmed: 8BitDo's Bluetooth pads in Chromium put LT on 4 and RT on 3, so calibration corrects it if this is reversed.`,
      layout: {
        buttons: g.buttons,
        leftStick: [0, 1],
        rightStick: [2, 5],
        leftTrigger: { kind: `axis`, index: 3, low: -1 },
        rightTrigger: { kind: `axis`, index: 4, low: -1 },
      },
    },
    {
      key: `2DC8:301B`,
      name: `8BitDo Ultimate 2C (Bluetooth mode)`,
      confidence: `documented`,
      source: `Chromium's macOS Mapper8BitDoBluetooth (built on its Xbox Bluetooth mapper), which uses the same axis indices as Windows. SDL_GameControllerDB lists two firmware layouts for this PID, so a firmware update can change it; calibration corrects that.`,
      layout: g,
    },
    {
      key: `2DC8:6012`,
      name: `8BitDo Ultimate 2 Wireless (Bluetooth mode)`,
      confidence: `documented`,
      source: `Chromium's macOS Mapper8BitDoBluetooth, as for the Ultimate 2C.`,
      layout: g,
    },
    ...[
      [`2DC8:6001`, `8BitDo SN30 Pro (D-input, USB)`, 2],
      [`2DC8:6101`, `8BitDo SN30 Pro (D-input, Bluetooth)`, 2],
      [`2DC8:6002`, `8BitDo SN30 Pro+ (D-input)`, 2],
      [`2DC8:6003`, `8BitDo Pro 2 (D-input, USB)`, 12],
      [`2DC8:6006`, `8BitDo Pro 2 (D-input, Bluetooth)`, 12],
      [`2DC8:9015`, `8BitDo N30 Pro 2 (D-input)`, 12],
    ].map(([e, t, n]) => ({
      key: e,
      name: t,
      confidence: `documented`,
      source: h,
      layout: {
        buttons: m(n),
        leftStick: [0, 1],
        rightStick: null,
        leftTrigger: { kind: `button`, index: 8 },
        rightTrigger: { kind: `button`, index: 9 },
      },
    })),
    ...[
      [`20D6:A711`, `PowerA wired controller for Nintendo Switch`],
      [`20D6:A713`, `PowerA Enhanced wired controller for Nintendo Switch`],
      [`0E6F:0180`, `PDP Faceoff wired controller for Nintendo Switch`],
      [`0E6F:0187`, `PDP Rock Candy wired controller for Nintendo Switch`],
    ].map(([e, t]) => ({
      key: e,
      name: t,
      confidence: `inferred`,
      source: p,
      layout: {
        buttons: f,
        leftStick: [0, 1],
        rightStick: [2, 5],
        leftTrigger: { kind: `button`, index: 6 },
        rightTrigger: { kind: `button`, index: 7 },
      },
    })),
    {
      key: `0F0D:0092`,
      name: `HORI Pokkén Tournament DX Pro Pad`,
      confidence: `inferred`,
      source: `${p} This pad has no sticks.`,
      layout: {
        buttons: f,
        leftStick: null,
        rightStick: null,
        leftTrigger: { kind: `button`, index: 6 },
        rightTrigger: { kind: `button`, index: 7 },
      },
    },
    {
      key: `1949:0419`,
      name: `Amazon Luna controller (USB)`,
      confidence: `inferred`,
      source: `Buttons from SDL_GameControllerDB's Windows entry; triggers on Rx/Ry (axes 3 and 4, resting at -1) and the right stick on Z/Rz (axes 2 and 5), assuming the usual contiguous X..Rz descriptor. Unverified on hardware.`,
      layout: {
        buttons: {
          A: 0,
          B: 1,
          X: 2,
          Y: 3,
          LB: 4,
          RB: 5,
          Back: 6,
          Start: 7,
          Guide: 8,
          LS: 10,
          RS: 11,
        },
        leftStick: [0, 1],
        rightStick: [2, 5],
        leftTrigger: { kind: `axis`, index: 3, low: -1 },
        rightTrigger: { kind: `axis`, index: 4, low: -1 },
      },
    },
    {
      key: `0079:0006`,
      name: `Generic USB gamepad (DragonRise)`,
      confidence: `inferred`,
      source: `Chromium's macOS MapperDragonRiseGeneric: buttons 0 to 11 already in standard order, right stick on axes 2 and 5, hat on axes[9]. Clones share this ID with other button orders; calibration corrects one.`,
      layout: {
        buttons: { A: 0, B: 1, X: 2, Y: 3, LB: 4, RB: 5, Back: 8, Start: 9, LS: 10, RS: 11 },
        leftStick: [0, 1],
        rightStick: [2, 5],
        leftTrigger: { kind: `button`, index: 6 },
        rightTrigger: { kind: `button`, index: 7 },
      },
    },
  ];
function v(e) {
  return _.find((t) => t.key === e)?.layout ?? null;
}
var y = {},
  b = 0;
function x(e) {
  let t = e ?? {};
  JSON.stringify(t) !== JSON.stringify(y) && ((y = t), (b += 1));
}
function S() {
  return b;
}
function C(e) {
  let t = /Vendor:\s*([0-9a-f]{4})\s+Product:\s*([0-9a-f]{4})/i.exec(e);
  return t ? `${t[1].toUpperCase()}:${t[2].toUpperCase()}` : null;
}
function w(e, t) {
  let n = C(e);
  if (t) return { source: `standard`, layout: null, key: n };
  if (n && y[n]) return { source: `saved`, layout: y[n], key: n };
  let r = n ? v(n) : null;
  return r ? { source: `builtin`, layout: r, key: n } : { source: `guessed`, layout: null, key: n };
}
var T = Object.entries(l).map(([e, t]) => [Number(e), t]),
  E = [`DUp`, `DDown`, `DLeft`, `DRight`];
function D(e, t, n) {
  let r = n ? { DUp: n.up, DDown: n.down, DLeft: n.left, DRight: n.right } : {},
    i = Math.max(...T.map(([e]) => e)) + 1,
    a = Array.from({ length: i }, () => !1),
    o = e.buttons;
  for (let [e, n] of T) {
    let i = o[n];
    i === void 0 ? E.includes(n) && (a[e] = r[n] === !0) : (a[e] = t[i] === !0);
  }
  return a;
}
function O(e, t, n) {
  if (e.kind === `button`) return Math.min(1, Math.max(0, n[e.index] ?? 0));
  let r = e.low,
    i = t[e.index] ?? r;
  return Math.min(1, Math.max(0, (i - r) / (1 - r)));
}
var k = { all: [...u.all, `layouts`] };
function A(e) {
  let [t = ``, n = ``] = e.split(`:`);
  return { vendorId: t, productId: n };
}
function j() {
  let e = a(),
    t = o({
      queryKey: k.all,
      queryFn: async () => (await c(s.controllerSettings({ action: `getLayouts` })))?.layouts ?? {},
    });
  (0, d.useEffect)(() => {
    t.data && x(t.data);
  }, [t.data]);
  let l = (t) => {
      let n = t ?? {};
      e.setQueryData(k.all, n), x(n);
    },
    u = i({
      mutationFn: async ({ key: e, layout: t }) =>
        c(s.controllerSettings({ action: `saveLayout`, ...A(e), layout: t })),
      onSuccess: (e) => l(e.layouts),
      onError: (e) => {
        n(`warn`, `Controller.LayoutSaveFailed`, `controller layout save failed`, {
          ...r(e),
          context: { action: `saveLayout` },
        });
      },
    }),
    f = i({
      mutationFn: async (e) => c(s.controllerSettings({ action: `forgetLayout`, ...A(e) })),
      onSuccess: (e) => l(e.layouts),
      onError: (e) => {
        n(`warn`, `Controller.LayoutSaveFailed`, `controller layout forget failed`, {
          ...r(e),
          context: { action: `forgetLayout` },
        });
      },
    });
  return { layouts: t.data ?? {}, save: u, forget: f };
}
var M = [12, 13, 14, 15],
  N = 0.002;
function P(e) {
  return /054c/i.test(e) || /dualsense|dualshock/i.test(e);
}
function F(e) {
  let t = /Vendor:\s*([0-9a-f]{4})\s+Product:\s*([0-9a-f]{4})/i.exec(e);
  return t ? { vendorId: t[1].toLowerCase(), productId: t[2].toLowerCase() } : null;
}
function I(e, t) {
  let n = F(e);
  return n
    ? n.vendorId === t.vendorId.toLowerCase() && n.productId === t.productId.toLowerCase()
    : t.kind === `xbox` && /xinput/i.test(e);
}
function L(e, t) {
  if (typeof navigator > `u` || typeof navigator.getGamepads != `function`) return [];
  let n = [];
  for (let r of navigator.getGamepads())
    !r?.connected || (e && !I(r.id, e)) || (t && !t.some((e) => I(r.id, e))) || n.push(r);
  return n;
}
function R(e) {
  return e
    ? e.map((e) => `${e.vendorId}:${e.productId}:${e.kind ?? ``}`.toLowerCase()).join(`|`)
    : null;
}
var z = new Map(),
  B = 1.05;
function V(e) {
  if (!(Math.abs(e) <= 1 + 1e-6)) return { up: !1, down: !1, left: !1, right: !1 };
  let t = ((Math.round(((e + 1) * 7) / 2) % 8) + 8) % 8;
  return {
    up: t === 7 || t === 0 || t === 1,
    right: t === 1 || t === 2 || t === 3,
    down: t === 3 || t === 4 || t === 5,
    left: t === 5 || t === 6 || t === 7,
  };
}
function H(e, t) {
  let n = z.get(e);
  t.forEach((t, r) => {
    Math.abs(t) > B && (n || ((n = new Set()), z.set(e, n)), n.add(r));
  });
  let r = n ? Math.min(...n) : void 0;
  return r === void 0 ? null : { axis: r, ...V(t[r] ?? 2) };
}
var U = 0.85,
  W = new Map();
function G(e, t) {
  let n = W.get(e);
  return (n && n.length === t.length) || ((n = [...t]), W.set(e, n)), n;
}
function K(e, t, n) {
  let r = G(e, t),
    i = [],
    a = [];
  r.forEach((e, t) => {
    t === n ||
      Math.abs(e) > 1.05 ||
      (Math.abs(e) > U ? a.push({ axis: t, rest: Math.sign(e) }) : i.push(t));
  });
  let o = (e) => (i.length >= e + 2 ? [i[e], i[e + 1]] : null);
  return { left: o(0), right: o(2), leftTrigger: a[0] ?? null, rightTrigger: a[1] ?? null };
}
function q(e) {
  let t = (t) => e.axes[t] ?? 0,
    n = (t) => e.buttons[t]?.value ?? 0,
    r = e.mapping === `standard`,
    i = e.buttons.map((e) => e.pressed),
    a = e.buttons.map((e) => e.value),
    o = r ? null : H(e.id, e.axes),
    s = w(e.id, r),
    c = s.layout,
    l;
  if (c) l = D(c, i, o);
  else if (((l = [...i]), o)) {
    let e = [o.up, o.down, o.left, o.right];
    M.forEach((t, n) => {
      l[t] = (l[t] ?? !1) || e[n];
    });
  }
  let u = r ? null : K(e.id, e.axes, o?.axis ?? null),
    d = u && { ...u, left: c?.leftStick ?? u.left, right: c?.rightStick ?? u.right },
    f = G(e.id, e.axes),
    p = (e, t, n) => {
      let [r, i] = t ?? n;
      return [e(r), -e(i)];
    },
    m = (e, n) => p(t, e, n),
    h = (e, t) => p((e) => f[e] ?? 0, e, t),
    g = (r, i, o) =>
      r
        ? O(r, e.axes, a)
        : i
          ? Math.min(1, Math.max(0, (t(i.axis) - i.rest) / (-2 * i.rest)))
          : n(o);
  return {
    index: e.index,
    id: e.id,
    left: m(d?.left, [0, 1]),
    right: m(d?.right, [2, 3]),
    leftTrigger: g(c?.leftTrigger, d?.leftTrigger, 6),
    rightTrigger: g(c?.rightTrigger, d?.rightTrigger, 7),
    pressed: l,
    isPlayStation: P(e.id),
    standard: r,
    axes: [...e.axes],
    values: a,
    rawPressed: i,
    hat: o,
    restAxes: f,
    restLeft: h(d?.left, [0, 1]),
    restRight: h(d?.right, [2, 3]),
    layoutSource: s.source,
    layoutVersion: S(),
  };
}
function J(e, t) {
  if (e === null || t === null) return e !== t;
  if (e.id !== t.id || e.index !== t.index || e.layoutVersion !== t.layoutVersion) return !0;
  let n = (e) => [...e.axes, ...e.values],
    r = n(e),
    i = n(t);
  return r.length !== i.length || r.some((e, t) => Math.abs(e - (i[t] ?? 0)) > N)
    ? !0
    : e.pressed.length !== t.pressed.length || e.pressed.some((e, n) => e !== t.pressed[n]);
}
function Y(e, t) {
  return e.length !== t.length || e.some((e, n) => J(e, t[n] ?? null));
}
function X(e, t, n, r, i) {
  let [a, o] = (0, d.useState)(t);
  return (
    (0, d.useEffect)(() => {
      if (!e || typeof requestAnimationFrame > `u`) {
        o(t);
        return;
      }
      let i = n();
      o(i);
      let a = 0,
        s = () => {
          let e = n();
          r(i, e) && ((i = e), o(e)), (a = requestAnimationFrame(s));
        };
      return (a = requestAnimationFrame(s)), () => cancelAnimationFrame(a);
    }, [e, ...i]),
    a
  );
}
function Z(e = {}) {
  let { enabled: t = !0, match: n, index: r, allowed: i } = e,
    a = n?.vendorId,
    o = n?.productId,
    s = n?.kind;
  return X(
    t,
    null,
    () => {
      let e = L(a && o ? { vendorId: a, productId: o, kind: s } : void 0, i),
        t = r === void 0 ? e[0] : e.find((e) => e.index === r);
      return t ? q(t) : null;
    },
    J,
    [a, o, s, r, R(i)],
  );
}
function Q(e) {
  let t = e.filter((e) => e.pressed.some(Boolean));
  return (t.find((e) => e.standard !== !1) ?? t[0])?.index ?? null;
}
function $(e = {}) {
  let { enabled: t = !0, match: n } = e,
    r = n?.vendorId,
    i = n?.productId,
    a = n?.kind;
  return X(t, [], () => L(r && i ? { vendorId: r, productId: i, kind: a } : void 0).map(q), Y, [
    r,
    i,
    a,
  ]);
}
export { Z as a, C as c, Q as i, P as n, $ as o, I as r, j as s, F as t };
//# sourceMappingURL=useGamepad.js.map
