var e = 0.05;
function t(e) {
  return e === `playstation` ? `playstation` : `xbox`;
}
var n = {
    innerDeadzone: 0,
    outerDeadzone: 1,
    deadzoneShape: `circle`,
    outputMapping: `native`,
    antiDeadzone: 0,
    curve: { preset: `linear`, exponent: 1, style: `circular` },
    invertX: !1,
    invertY: !1,
  },
  r = { deadzone: 0, maxThreshold: 1, mode: `analog`, digitalThreshold: 0.5 },
  i = { enabled: !0, intensity: 1 },
  a = {
    default: {
      innerDeadzone: 0,
      outerDeadzone: 1,
      deadzoneShape: `circle`,
      outputMapping: `native`,
      antiDeadzone: 0,
      curve: { preset: `linear`, exponent: 1, style: `circular` },
    },
    squarePro: {
      innerDeadzone: 0.05,
      outerDeadzone: 1,
      deadzoneShape: `circle`,
      outputMapping: `square`,
      antiDeadzone: 0,
      curve: { preset: `linear`, exponent: 1, style: `circular` },
    },
    wornStick: { outerDeadzone: 0.9 },
  },
  o = [`default`, `squarePro`, `wornStick`],
  s = (e, t) => Math.abs(e - t) < 1e-6;
function c(e, t) {
  return Object.keys(e).every((n) => {
    let r = e[n],
      i = t[n];
    if (typeof r == `number` && typeof i == `number`) return s(r, i);
    if (n === `curve` && e.curve) {
      let n = e.curve;
      return (
        n.preset === t.curve.preset &&
        n.style === t.curve.style &&
        (n.preset !== `custom` || s(n.exponent, t.curve.exponent))
      );
    }
    return r === i;
  });
}
function l(e) {
  return o.find((t) => c(a[t], e)) ?? null;
}
function u(e, t) {
  return { ...e, ...a[t] };
}
var d = [
    `A`,
    `B`,
    `X`,
    `Y`,
    `LB`,
    `RB`,
    `LS`,
    `RS`,
    `DUp`,
    `DDown`,
    `DLeft`,
    `DRight`,
    `Back`,
    `Start`,
    `Guide`,
    `P1`,
    `P2`,
    `P3`,
    `P4`,
  ],
  f = {
    0: `A`,
    1: `B`,
    2: `X`,
    3: `Y`,
    4: `LB`,
    5: `RB`,
    8: `Back`,
    9: `Start`,
    10: `LS`,
    11: `RS`,
    12: `DUp`,
    13: `DDown`,
    14: `DLeft`,
    15: `DRight`,
    16: `Guide`,
    17: `P1`,
    18: `P2`,
    19: `P3`,
    20: `P4`,
  },
  p = {
    Space: `Space`,
    Enter: `Enter`,
    NumpadEnter: `Enter`,
    Tab: `Tab`,
    Escape: `Escape`,
    ShiftLeft: `LShift`,
    ControlLeft: `LCtrl`,
    AltLeft: `LAlt`,
    ArrowUp: `Up`,
    ArrowDown: `Down`,
    ArrowLeft: `Left`,
    ArrowRight: `Right`,
    Backspace: `Backspace`,
    ShiftRight: `RShift`,
    ControlRight: `RCtrl`,
    AltRight: `RAlt`,
    CapsLock: `CapsLock`,
    Insert: `Insert`,
    Delete: `Delete`,
    Home: `Home`,
    End: `End`,
    PageUp: `PageUp`,
    PageDown: `PageDown`,
    Backquote: `Backquote`,
    Minus: `Minus`,
    Equal: `Equal`,
    BracketLeft: `BracketLeft`,
    BracketRight: `BracketRight`,
    Backslash: `Backslash`,
    IntlBackslash: `IntlBackslash`,
    Semicolon: `Semicolon`,
    Quote: `Quote`,
    Comma: `Comma`,
    Period: `Period`,
    Slash: `Slash`,
    ...Object.fromEntries(Array.from({ length: 10 }, (e, t) => [`Numpad${t}`, `Num${t}`])),
    NumpadAdd: `NumAdd`,
    NumpadSubtract: `NumSubtract`,
    NumpadMultiply: `NumMultiply`,
    NumpadDivide: `NumDivide`,
    NumpadDecimal: `NumDecimal`,
  };
[
  ...`ABCDEFGHIJKLMNOPQRSTUVWXYZ`.split(``),
  ...`0123456789`.split(``),
  ...Array.from({ length: 12 }, (e, t) => `F${t + 1}`),
  ...new Set(Object.values(p)),
];
function m(e) {
  return /^Key[A-Z]$/.test(e)
    ? e.slice(3)
    : /^Digit[0-9]$/.test(e)
      ? e.slice(5)
      : /^F([1-9]|1[0-2])$/.test(e)
        ? e
        : (p[e] ?? null);
}
var h =
  `Space.Enter.Tab.Escape.Backspace.LShift.RShift.LCtrl.RCtrl.LAlt.RAlt.CapsLock.Up.Down.Left.Right.Insert.Delete.Home.End.PageUp.PageDown.NumAdd.NumSubtract.NumMultiply.NumDivide.NumDecimal.IntlBackslash`.split(
    `.`,
  );
function g(e) {
  return h.includes(e);
}
var _ = {
  Backquote: "`",
  Minus: `-`,
  Equal: `=`,
  BracketLeft: `[`,
  BracketRight: `]`,
  Backslash: `\\`,
  Semicolon: `;`,
  Quote: `'`,
  Comma: `,`,
  Period: `.`,
  Slash: `/`,
};
function v(e) {
  return _[e] ?? e;
}
var y = Object.keys({
  regular: !0,
  toggle: !0,
  turbo: !0,
  longPress: !0,
  startPress: !0,
  releasePress: !0,
});
function b(e) {
  switch (e) {
    case `regular`:
      return { kind: `regular` };
    case `toggle`:
      return { kind: `toggle` };
    case `turbo`:
      return { kind: `turbo`, rateHz: 10 };
    case `longPress`:
      return { kind: `longPress`, ms: 400, output: { type: `none` } };
    case `startPress`:
      return { kind: `startPress` };
    case `releasePress`:
      return { kind: `releasePress` };
  }
}
function x() {
  return {
    sticks: { left: { ...n }, right: { ...n } },
    triggers: { left: { ...r }, right: { ...r } },
    buttons: {},
    rumble: { ...i },
  };
}
function S(e, t) {
  if (e === t) return !0;
  if (typeof e != `object` || typeof t != `object` || e === null || t === null)
    return (e ?? null) === (t ?? null);
  let n = Object.keys(e).filter((t) => e[t] != null),
    r = Object.keys(t).filter((e) => t[e] != null);
  return n.length === r.length && n.every((n) => S(e[n], t[n]));
}
function C(e) {
  return S(e, x());
}
function w(e, t) {
  return (
    (t.action === `setStick` ||
      t.action === `setTrigger` ||
      t.action === `setButton` ||
      t.action === `setRumble` ||
      (t.action === `setProfile` && t.enabled == null)) &&
    !e.enabled &&
    !e.enabledByUser &&
    C(e.profile)
  );
}
function T(e, t) {
  if (t.action === `removeGame`) {
    if (!(t.productId in e.games)) return e;
    let { [t.productId]: n, ...r } = e.games;
    return { ...e, games: r };
  }
  let n = e.games[t.productId];
  if (!n) return e;
  let r = (() => {
    switch (t.action) {
      case `setGameFlags`:
        return { ...n, enabled: t.enabled, enabledByUser: !0 };
      case `setStick`:
        return {
          ...n,
          profile: { ...n.profile, sticks: { ...n.profile.sticks, [t.side]: t.stick } },
        };
      case `setTrigger`:
        return {
          ...n,
          profile: { ...n.profile, triggers: { ...n.profile.triggers, [t.side]: t.trigger } },
        };
      case `setButton`: {
        let e = { ...n.profile.buttons };
        return (
          t.binding ? (e[t.button] = t.binding) : delete e[t.button],
          { ...n, profile: { ...n.profile, buttons: e } }
        );
      }
      case `setRumble`:
        return { ...n, profile: { ...n.profile, rumble: t.rumble } };
      case `resetProfile`:
        return { ...n, profile: x() };
      case `setProfile`:
        return { ...n, profile: t.profile, enabled: t.enabled ?? n.enabled };
    }
  })();
  return w(n, t) && !C(r.profile)
    ? { ...e, games: { ...e.games, [t.productId]: { ...r, enabled: !0 } } }
    : { ...e, games: { ...e.games, [t.productId]: r } };
}
export {
  e as a,
  o as c,
  b as d,
  t as f,
  l as h,
  y as i,
  u as l,
  v as m,
  x as n,
  d as o,
  g as p,
  w as r,
  f as s,
  T as t,
  m as u,
};
//# sourceMappingURL=applyEdit.js.map
