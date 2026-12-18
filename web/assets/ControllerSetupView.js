import { r as e } from "./rolldown-runtime.js";
import { I as t, M as n, P as r, R as i, d as a, l as o } from "./eds.js";
import { l as s, m as c, y as l } from "./SettingsModal.js";
import { C as u, S as d, n as f, u as p } from "./global.js";
import { B as m } from "./EdsViewModeSelect.js";
import { a as h, f as ee, n as te, s as ne } from "./applyEdit.js";
import { r as re, t as ie } from "./bindingLabels.js";
import { a as ae, c as oe, i as g, o as _, s as se } from "./useGamepad.js";
import { d as v } from "./fadingTrail.module.js";
import { t as ce } from "./ControllerInputView.js";
import { n as y } from "./settingsUiStore.js";
import { o as le } from "./useControllerSettingsGate.js";
var b = e(u(), 1),
  x = 1500,
  ue = 0.25,
  S = 0.85,
  C = 0.5,
  de = 0.5,
  fe = 0.98,
  pe = 0.01,
  me = 0.05,
  he = 0.1,
  w = [`left`, `right`],
  T = [
    `connect`,
    `buttons`,
    `rest`,
    `leftStick`,
    `rightStick`,
    `leftTrigger`,
    `rightTrigger`,
    `review`,
  ],
  ge = [`leftStick`, `rightStick`, `leftTrigger`, `rightTrigger`];
function _e(e) {
  return ge.includes(e);
}
var E = Object.entries(ne)
    .map(([e, t]) => ({ button: t, index: Number(e) }))
    .sort((e, t) => e.index - t.index),
  ve = { left: [0, 1], right: [2, 3] },
  D = { left: { kind: `button`, index: 6 }, right: { kind: `button`, index: 7 } },
  O = {
    startedAt: null,
    lastAt: null,
    touched: !1,
    baseline: null,
    axisMin: [],
    axisMax: [],
    valueMax: [],
    accepted: !1,
  },
  ye = { since: null, last: null, recent: [] };
function k() {
  return { radius: Array.from({ length: 16 }, () => 0), posX: 0, negX: 0, posY: 0, negY: 0 };
}
function A() {
  return { axes: null, axisMin: [], axisMax: [], readings: [], sweep: k() };
}
function j() {
  return { input: null, pull: 0, axisPull: [], valuePull: [] };
}
function be() {
  return {
    padIndex: null,
    standard: !0,
    buttonCursor: 0,
    buttonsSeen: [],
    buttonsSkipped: [],
    buttonIndex: {},
    rest: O,
    restAttempt: ye,
    sticks: { left: A(), right: A() },
    triggers: { left: j(), right: j() },
    stepsSkipped: { leftStick: !1, rightStick: !1, leftTrigger: !1, rightTrigger: !1 },
  };
}
var M = (e) => Math.min(1, Math.max(0, e));
function N(e, t, n) {
  return t.map((t, r) => (e[r] === void 0 ? t : n(e[r], t)));
}
function P([e, t]) {
  let n = Math.atan2(t, e),
    r = n < 0 ? n + 2 * Math.PI : n;
  return Math.round(r / ((2 * Math.PI) / 16)) % 16;
}
function F(e) {
  return e.radius.filter((e) => e >= C).length;
}
function I(e) {
  return e.radius.flatMap((e, t) => (e < 0.5 ? [t] : []));
}
var L = [`right`, `up-right`, `up`, `up-left`, `left`, `down-left`, `down`, `down-right`];
function xe(e) {
  let t = new Set(e),
    n = 16 / L.length,
    r = L.map((e, r) => t.has(r * n)),
    i = [...r];
  for (let e = 0; e < L.length; e++) {
    let a = (e + 1) % L.length;
    if (!(r[e] || r[a]))
      for (let r = e * n + 1; r < (e + 1) * n; r++) t.has(r) && ((i[e] = !0), (i[a] = !0));
  }
  return L.filter((e, t) => i[t]);
}
function R(e) {
  return E[e.buttonCursor] ?? null;
}
function Se(e) {
  return e.buttonCursor === 0 || R(e) === null ? null : Ce(e);
}
function Ce(e) {
  let t = E[0];
  return e.standard ? t.index : (e.buttonIndex[t.button] ?? null);
}
function we(e, t) {
  return t === `buttons` && R(e) !== null ? null : Ce(e);
}
function z(e, t) {
  return Object.values(e.buttonIndex).includes(t);
}
function B(e) {
  let t = R(e);
  return t && e.standard ? t.index : null;
}
function Te(e) {
  return e.startedAt === null || e.lastAt === null ? 0 : e.lastAt - e.startedAt;
}
function Ee(e, t) {
  let n = e.axisMin[t],
    r = e.axisMax[t];
  return n !== void 0 && r !== void 0 && Math.abs((n + r) / 2) > S;
}
function V(e, t) {
  return e.standard ? ve[t] : e.sticks[t].axes;
}
function H(e, t) {
  return e.standard ? D[t] : e.triggers[t].input;
}
function U(e, t, n) {
  let r = e.sticks[t === `left` ? `right` : `left`].axes ?? [],
    i = n.axisMax
      .map((e, t) => ({ i: t, range: e - (n.axisMin[t] ?? e) }))
      .filter(({ i: t, range: n }) => n >= 0.5 && !r.includes(t) && !Ee(e.rest, t))
      .sort((e, t) => t.range - e.range || e.i - t.i);
  if (i.length < 2) return null;
  let [a, o] = [i[0].i, i[1].i].sort((e, t) => e - t);
  return [a, o];
}
function De(e, t, n) {
  let r = V(e, t);
  return r ? [n.axes[r[0]] ?? 0, -(n.axes[r[1]] ?? 0)] : null;
}
function Oe(e, t) {
  let n = e.axisMin[t],
    r = e.axisMax[t];
  return n !== void 0 && r !== void 0 && (n + r) / 2 < -0.5 ? -1 : 0;
}
function W(e, t) {
  return e.kind === `button`
    ? M(t.values[e.index] ?? 0)
    : M(((t.axes[e.index] ?? e.low) - e.low) / (1 - e.low));
}
function ke(e, t, n) {
  let r = new Set([...(e.sticks.left.axes ?? []), ...(e.sticks.right.axes ?? [])]),
    i = e.triggers[t === `left` ? `right` : `left`].input,
    a = (e) => i !== null && i.kind === e.kind && i.index === e.index,
    o = [];
  return (
    n.axes.forEach((t, n) => {
      let i = { kind: `axis`, index: n, low: Oe(e.rest, n) };
      !r.has(n) && !a(i) && o.push(i);
    }),
    n.values.forEach((t, n) => {
      let r = { kind: `button`, index: n };
      !z(e, n) && !a(r) && o.push(r);
    }),
    o
  );
}
function G(e, t, n) {
  let r = H(e, t);
  return r ? W(r, n) : 0;
}
function K(e, t) {
  return e.triggers[t].pull;
}
function q(e, t) {
  return e.pressed.some(Boolean) || e.values.some((e) => e >= 0.25)
    ? !0
    : e.axes.some((e, n) => {
        let r = Math.abs(e);
        if (r >= 0.25 && r <= S) return !0;
        let i = t?.axes[n];
        return i !== void 0 && Math.abs(e - i) > 0.25;
      });
}
function Ae(e) {
  return e.accepted || Te(e) >= 1500;
}
function je(e, t, n) {
  if (q(n, e.baseline)) return { ...O, touched: !0 };
  let r = e.startedAt === null ? O : e;
  return {
    startedAt: r.startedAt ?? t,
    lastAt: t,
    touched: !1,
    baseline: r.baseline ?? n,
    axisMin: N(r.axisMin, n.axes, Math.min),
    axisMax: N(r.axisMax, n.axes, Math.max),
    valueMax: N(r.valueMax, n.values, Math.max),
    accepted: !1,
  };
}
function Me(e, t, n) {
  let r = [...e.recent, { at: t, sample: n }].filter((e) => t - e.at <= x);
  return { since: e.since ?? t, last: t, recent: r };
}
function Ne({ recent: e }) {
  let t = [],
    n = [],
    r = [];
  for (let { sample: i } of e)
    (t = N(t, i.axes, Math.min)), (n = N(n, i.axes, Math.max)), (r = N(r, i.values, Math.max));
  return {
    startedAt: e[0]?.at ?? null,
    lastAt: e[e.length - 1]?.at ?? null,
    touched: !1,
    baseline: e[0]?.sample ?? null,
    axisMin: t,
    axisMax: n,
    valueMax: r,
    accepted: !0,
  };
}
function Pe(e, [t, n]) {
  let r = Math.hypot(t, n),
    i = {
      ...e,
      posX: Math.max(e.posX, t),
      negX: Math.max(e.negX, -t),
      posY: Math.max(e.posY, n),
      negY: Math.max(e.negY, -n),
    };
  if (r < 0.25) return i;
  let a = P([t, n]);
  if (r <= e.radius[a]) return i;
  let o = [...e.radius];
  return (o[a] = r), { ...i, radius: o };
}
function Fe(e, t) {
  return [t[e[0]] ?? 0, -(t[e[1]] ?? 0)];
}
function Ie(e, t, n) {
  let r = e.sticks[t],
    i = { axisMin: N(r.axisMin, n.axes, Math.min), axisMax: N(r.axisMax, n.axes, Math.max) };
  if (e.standard) {
    let e = ve[t],
      a = Pe(r.sweep, Fe(e, n.axes));
    return { ...i, axes: e, readings: [], sweep: a };
  }
  let a = [...r.readings, n.axes].slice(-4e3),
    o = U(e, t, i);
  if (!o) return { ...i, axes: null, readings: a, sweep: k() };
  let s =
    r.axes !== null && o[0] === r.axes[0] && o[1] === r.axes[1]
      ? Pe(r.sweep, Fe(o, n.axes))
      : a.reduce((e, t) => Pe(e, Fe(o, t)), k());
  return { ...i, axes: o, readings: a, sweep: s };
}
function Le(e, t, n) {
  let r = e.triggers[t];
  if (e.standard) return { ...r, input: D[t], pull: Math.max(r.pull, W(D[t], n)) };
  let i = [...r.axisPull],
    a = [...r.valuePull],
    o = null;
  for (let r of ke(e, t, n)) {
    let e = r.kind === `axis` ? i : a;
    (e[r.index] = Math.max(e[r.index] ?? 0, W(r, n))),
      (!o || e[r.index] > o.pull) && (o = { input: r, pull: e[r.index] });
  }
  return !o || o.pull < 0.25
    ? { input: null, pull: 0, axisPull: i, valuePull: a }
    : { input: o.input, pull: o.pull, axisPull: i, valuePull: a };
}
function Re(e, t) {
  switch (t.type) {
    case `connected`:
      return { ...e, padIndex: t.padIndex, standard: t.standard };
    case `buttonPress`: {
      let n = R(e);
      return n
        ? t.index === Se(e)
          ? Re(e, { type: `buttonSkipped` })
          : (e.standard ? t.index !== n.index : z(e, t.index))
            ? e
            : {
                ...e,
                buttonCursor: e.buttonCursor + 1,
                buttonsSeen: [...e.buttonsSeen, n.button],
                buttonIndex: { ...e.buttonIndex, [n.button]: t.index },
              }
        : e;
    }
    case `buttonSkipped`: {
      let t = R(e);
      return t
        ? {
            ...e,
            buttonCursor: e.buttonCursor + 1,
            buttonsSkipped: [...e.buttonsSkipped, t.button],
          }
        : e;
    }
    case `restRestart`:
      return { ...e, rest: O, restAttempt: ye };
    case `restSample`:
      return Ae(e.rest)
        ? e
        : {
            ...e,
            rest: je(e.rest, t.now, t.sample),
            restAttempt: Me(e.restAttempt, t.now, t.sample),
          };
    case `restAccepted`:
      return Be(e) ? { ...e, rest: Ne(e.restAttempt) } : e;
    case `stickSample`:
      return { ...e, sticks: { ...e.sticks, [t.side]: Ie(e, t.side, t.sample) } };
    case `stickRestart`:
      return { ...e, sticks: { ...e.sticks, [t.side]: A() } };
    case `triggerSample`:
      return { ...e, triggers: { ...e.triggers, [t.side]: Le(e, t.side, t.sample) } };
    case `triggerRestart`:
      return { ...e, triggers: { ...e.triggers, [t.side]: j() } };
    case `stepSkipped`:
      return ze(t.step, e) ? { ...e, stepsSkipped: { ...e.stepsSkipped, [t.step]: !0 } } : e;
  }
}
function ze(e, t) {
  return _e(e) && !He(e, t);
}
function Be(e) {
  let { since: t, last: n, recent: r } = e.restAttempt;
  return !Ae(e.rest) && t !== null && n !== null && n - t >= 3e3 && r.length > 0;
}
function Ve(e, t) {
  return t.stepsSkipped[e] && !He(e, t);
}
function He(e, t) {
  switch (e) {
    case `connect`:
      return t.padIndex !== null;
    case `buttons`:
      return R(t) === null;
    case `rest`:
      return Ae(t.rest);
    case `leftStick`:
      return F(t.sticks.left.sweep) === 16;
    case `rightStick`:
      return F(t.sticks.right.sweep) === 16;
    case `leftTrigger`:
      return t.triggers.left.pull >= de;
    case `rightTrigger`:
      return t.triggers.right.pull >= de;
    case `review`:
      return !0;
  }
}
function Ue(e, t) {
  return e === `review`
    ? `finish`
    : He(e, t)
      ? `next`
      : ze(e, t)
        ? `skip`
        : e === `rest` && Be(t)
          ? `useRestReading`
          : `none`;
}
var We = (e) => Math.ceil(e * 100 - 1e-9) / 100,
  Ge = (e) => Math.floor(e * 100 + 1e-9) / 100;
function Ke(e) {
  return e > 0.05 ? Math.min(0.9, We(e)) : null;
}
function qe(e) {
  return e < 0.98 ? Ge(Math.max(0, e - pe)) : null;
}
function Je(e, t) {
  let n = (t === `circle` ? e.radius : [e.posX, e.negX, e.posY, e.negY]).filter((e) => e >= C);
  return n.length === 0 ? null : Math.min(...n);
}
function Ye(e, t) {
  let n = V(e, t);
  if (!n) return [0, 0];
  let r = (t) => Math.max(Math.abs(e.rest.axisMin[t] ?? 0), Math.abs(e.rest.axisMax[t] ?? 0));
  return [r(n[0]), r(n[1])];
}
function Xe(e, t, n) {
  let [r, i] = Ye(e, t);
  return n === `circle` ? Math.hypot(r, i) : Math.max(r, i);
}
function Ze(e, t) {
  let n = H(e, t);
  if (!n) return 0;
  if (n.kind === `button`) return M(e.rest.valueMax[n.index] ?? 0);
  let r = e.rest.axisMax[n.index];
  return r === void 0 ? 0 : M((r - n.low) / (1 - n.low));
}
var Qe = (e, t) => Math.abs(e - t) < 1e-6;
function $e(e, t, n, r, i) {
  let a = t.innerDeadzone,
    o = t.outerDeadzone,
    s = Ke(n);
  s !== null &&
    s > a &&
    (i.push({
      area: `stick`,
      side: e,
      field: `innerDeadzone`,
      before: a,
      after: s,
      reason: `drift`,
    }),
    (a = s));
  let c = r === null ? null : qe(r);
  if (c !== null && c < o) {
    let t = Math.max(c, Math.min(1, a + he));
    !Qe(t, o) &&
      t < o &&
      (i.push({
        area: `stick`,
        side: e,
        field: `outerDeadzone`,
        before: o,
        after: t,
        reason: `reach`,
      }),
      (o = t));
  }
  return { ...t, innerDeadzone: a, outerDeadzone: o };
}
function et(e, t, n, r, i) {
  let a = t.deadzone,
    o = t.maxThreshold,
    s = t.digitalThreshold,
    c = Ke(n);
  if (
    (c !== null &&
      c > a &&
      (i.push({
        area: `trigger`,
        side: e,
        field: `deadzone`,
        before: a,
        after: c,
        reason: `drift`,
      }),
      (a = c)),
    r === null)
  )
    return { ...t, deadzone: a };
  let l = qe(r);
  if (l !== null && l < o) {
    let t = Math.max(l, Math.min(1, a + he));
    !Qe(t, o) &&
      t < o &&
      (i.push({
        area: `trigger`,
        side: e,
        field: `maxThreshold`,
        before: o,
        after: t,
        reason: `pull`,
      }),
      (o = t));
  }
  if (t.mode === `digital` && s > r - pe) {
    let t = Ge(Math.max(a + pe, r - me));
    t < s &&
      !Qe(t, s) &&
      (i.push({
        area: `trigger`,
        side: e,
        field: `digitalThreshold`,
        before: s,
        after: t,
        reason: `firePoint`,
      }),
      (s = t));
  }
  return { ...t, deadzone: a, maxThreshold: o, digitalThreshold: s };
}
function tt(e) {
  let t = {
      leftStick: Ve(`leftStick`, e),
      rightStick: Ve(`rightStick`, e),
      leftTrigger: Ve(`leftTrigger`, e),
      rightTrigger: Ve(`rightTrigger`, e),
    },
    n = (t) => ({
      restRadial: Xe(e, t, `circle`),
      restAxis: Xe(e, t, `square`),
      reachRadial: Je(e.sticks[t].sweep, `circle`),
      reachAxis: Je(e.sticks[t].sweep, `square`),
    }),
    r = (t, n) => ({ rest: Ze(e, t), pull: n ? null : K(e, t) });
  return {
    leftStick: n(`left`),
    rightStick: n(`right`),
    leftTrigger: r(`left`, t.leftTrigger),
    rightTrigger: r(`right`, t.rightTrigger),
    skipped: t,
    unreached: { left: I(e.sticks.left.sweep), right: I(e.sticks.right.sweep) },
  };
}
function nt(e, t) {
  let n = [],
    r = {
      sticks: { left: { restOffset: 0, reach: null }, right: { restOffset: 0, reach: null } },
      triggers: { left: { rest: 0, pull: null }, right: { rest: 0, pull: null } },
    },
    i = { ...e.sticks };
  for (let a of w) {
    let o = a === `left` ? t.leftStick : t.rightStick,
      s = e.sticks[a].deadzoneShape === `circle`,
      c = s ? o.restRadial : o.restAxis,
      l = s ? o.reachRadial : o.reachAxis;
    (r.sticks[a] = { restOffset: c, reach: l }), (i[a] = $e(a, e.sticks[a], c, l, n));
  }
  let a = { ...e.triggers };
  for (let i of w) {
    let { rest: o, pull: s } = i === `left` ? t.leftTrigger : t.rightTrigger;
    (r.triggers[i] = { rest: o, pull: s }), (a[i] = et(i, e.triggers[i], o, s, n));
  }
  return { profile: { ...e, sticks: i, triggers: a }, changes: n, findings: r };
}
function rt(e, t) {
  if (e.standard) return null;
  let n = {};
  for (let [r, i] of Object.entries(e.buttonIndex)) i < t && (n[r] = i);
  let r = (t) => {
      let n = e.triggers[t].input;
      return n
        ? n.kind === `axis`
          ? { kind: `axis`, index: n.index, low: n.low }
          : { kind: `button`, index: n.index }
        : null;
    },
    i = (t) => {
      let n = e.sticks[t].axes;
      return n ? [n[0], n[1]] : null;
    },
    a = {
      buttons: n,
      leftStick: i(`left`),
      rightStick: i(`right`),
      leftTrigger: r(`left`),
      rightTrigger: r(`right`),
    };
  return Object.keys(n).length === 0 &&
    !a.leftStick &&
    !a.rightStick &&
    !a.leftTrigger &&
    !a.rightTrigger
    ? null
    : a;
}
function it(e) {
  let t = (t) => {
    let n = V(e, t),
      r = (t) => {
        if (t === void 0) return 0;
        let n = e.rest.axisMin[t],
          r = e.rest.axisMax[t];
        return n === void 0 || r === void 0 ? 0 : (n + r) / 2;
      },
      i = r(n?.[0]),
      a = -r(n?.[1]);
    return {
      restX: i,
      restY: a,
      maxRadius: Math.min(1.5, Math.max(0, ...e.sticks[t].sweep.radius)),
      driftWarned: Math.max(Math.abs(i), Math.abs(a)) > h,
    };
  };
  return {
    buttonsSeen: e.buttonsSeen,
    buttonsSkipped: e.buttonsSkipped,
    sticks: { left: t(`left`), right: t(`right`) },
    triggers: { left: { maxPull: K(e, `left`) }, right: { maxPull: K(e, `right`) } },
  };
}
var J = {
    body: `iAvv8fRD`,
    stepBody: `ceOn0Xu1`,
    restCard: `G-wCfRQn`,
    sweep: `S1CdtXFx`,
    trigger: `-RpgFCUY`,
    prompt: `nV-yB3gj`,
    promptRow: `lFGR7FM7`,
    glyph: `TEViWJjQ`,
    promptText: `lozqdV8x`,
    ticks: `uBJqup2N`,
    tick: `-YY4-tPx`,
    restHeader: `plRPf2V1`,
    restText: `SQ4xZDxy`,
    statusDot: `wJgdDR2w`,
    restMeter: `AaFHWW6F`,
    restMeterFill: `n2WrW-ef`,
    restInputs: `_4JJvhtR3`,
    restTile: `_0bR-YyZx`,
    miniPlot: `C-UOjc24`,
    miniGate: `pnJ-U-W-`,
    miniAxis: `fYcSPJ45`,
    miniRest: `A0qnGlb1`,
    miniDot: `vtKqMOWm`,
    miniTrigger: `IQN4D--B`,
    miniTrack: `-SS6OhMy`,
    miniPull: `wffhvcu-`,
    miniLevel: `uRRNrbnG`,
    sweepPlot: `WClPWeWX`,
    plotBounds: `kP-4AaYZ`,
    plotAxis: `IYJC4jy4`,
    gate: `x6tJ28FD`,
    sectorMissing: `-PuPktZH`,
    sectorDone: `tGHCCggy`,
    reached: `kHhHf80F`,
    position: `xaKa3CxB`,
    sweepSide: `OFVG9XVu`,
    count: `yksoacaZ`,
    countValue: `uVk4Zf1d`,
    legend: `vQsGpdmC`,
    triggerLegend: `st3qB1NC`,
    legendItem: `_8eupZmq-`,
    swatch: `l7oGPU1d`,
    triggerHeader: `eEv2T5Xw`,
    triggerStatus: `ON-hifes`,
    travel: `TgiLkEMX`,
    travelBar: `_5gxf5kB-`,
    travelFull: `_5a-jR3se`,
    travelPull: `Rwls-V6K`,
    travelFurthest: `O9Aa3Yw2`,
    travelKnob: `_46wHIZpR`,
    travelMarks: `N6sVUKfq`,
    list: `hbLn4jbF`,
    view: `f-XthQJ0`,
    discard: `sEjnAg9E`,
    stepper: `GKjVqHKb`,
    stepHeading: `i9YWl-OI`,
    segments: `boAI1rME`,
    segment: `Vj9eKm0-`,
    hint: `wEY7fmNX`,
    miniReach: `_28Y-SX40`,
    results: `bk-McjtU`,
    resultTile: `gvPhU9Wp`,
    findings: `qfnN4Av8`,
    buttonResults: `A-7w0DM7`,
    nameField: `_9L2vqq5l`,
    labelChoice: `JQACR7Pq`,
  },
  Y = d(),
  X = f.controllerSettings.calibration,
  at = 100,
  ot = { leftStick: `left`, rightStick: `right` },
  st = { leftTrigger: `left`, rightTrigger: `right` };
function ct() {
  let { i18n: e } = m(),
    t = (0, b.useMemo)(
      () => new Intl.ListFormat(e.language, { type: `conjunction` }),
      [e.language],
    );
  return (e) => t.format(e);
}
function lt() {
  let { t: e } = m(`controller`),
    t = ct();
  return (n) => t(n.map((t) => e(`calibration.directions.${t}`)));
}
function Z(e) {
  let { hat: t } = e;
  if (!t) return { axes: e.axes, values: e.values, pressed: e.rawPressed };
  let n = [t.up, t.down, t.left, t.right];
  return {
    axes: e.axes.map((e, n) => (n === t.axis ? 0 : e)),
    values: [...e.values, ...n.map((e) => +!!e)],
    pressed: [...e.rawPressed, ...n],
  };
}
function ut({ state: e }) {
  let { t: n } = m(`controller`);
  return e.standard
    ? null
    : (0, Y.jsx)(t, {
        status: `info`,
        title: n(`calibration.learningNote`),
        "data-testid": X.learningNote,
        children: null,
      });
}
function dt({ name: e }) {
  let { t: n } = m(`controller`);
  return (0, Y.jsx)(t, {
    status: `info`,
    title: n(`calibration.connectBody`, { name: e }),
    "data-testid": X.pressAnyButton,
    children: null,
  });
}
function ft({ children: e }) {
  return (0, Y.jsx)(i, {
    as: `p`,
    variant: `ui-md`,
    color: `secondary`,
    className: J.stepBody,
    children: e,
  });
}
function pt({ state: e, dispatch: n, pad: r, name: i, match: a }) {
  let { t: o } = m(`controller`),
    s = _({ enabled: e.padIndex === null, match: a }),
    c = g(s),
    l = s.find((e) => e.index === c)?.standard !== !1;
  return (
    (0, b.useEffect)(() => {
      c !== null && e.padIndex === null && n({ type: `connected`, padIndex: c, standard: l });
    }, [c, l, e.padIndex, n]),
    (0, Y.jsxs)(`div`, {
      className: J.body,
      children: [
        (0, Y.jsx)(ft, { children: o(`calibration.connectBody`, { name: i }) }),
        (0, Y.jsx)(t, {
          status: `info`,
          title:
            e.padIndex === null ? o(`calibration.connectWaiting`) : o(`calibration.connectFound`),
          "data-testid": e.padIndex === null ? X.pressAnyButton : void 0,
          children: null,
        }),
        r && (0, Y.jsx)(ce, { pad: r, name: i, vendorId: a?.vendorId }),
      ],
    })
  );
}
var mt = [`A`, `B`, `X`, `Y`, `LB`, `RB`];
function ht(e, t, n) {
  if (mt.includes(t)) return e(`inputView.diagramLabels.${n ? `playstation` : `xbox`}.${t}`);
  let r = ie(e, t, n);
  return r.length <= 3 ? r : !n && /^P\d$/.test(t) ? t : ``;
}
function gt({ state: e, dispatch: n, pad: r, name: a, match: o }) {
  let { t: s } = m(`controller`),
    { t: c } = m(`controllerButtons`),
    l = R(e),
    u = B(e),
    d = Se(e) !== null,
    f = (0, b.useMemo)(() => (r ? Z(r).pressed : void 0), [r]),
    p = l !== null && (u === null ? (f?.some((t, n) => t && !z(e, n)) ?? !1) : f?.[u] === !0),
    h = (0, b.useRef)(null);
  if (
    ((0, b.useEffect)(() => {
      if (!f) return;
      let e = h.current;
      if (((h.current = f), !e)) return;
      let t = f.findIndex((t, n) => t && !e[n]);
      t >= 0 && n({ type: `buttonPress`, index: t });
    }, [f, n]),
    !r)
  )
    return (0, Y.jsx)(dt, { name: a });
  let ee = ie(c, `A`, r.isPlayStation);
  return (0, Y.jsxs)(`div`, {
    className: J.body,
    children: [
      (0, Y.jsx)(ft, { children: s(`calibration.buttonsBody`, { skipButton: ee }) }),
      (0, Y.jsx)(ut, { state: e }),
      l
        ? (0, Y.jsxs)(`div`, {
            className: J.prompt,
            "data-testid": X.buttonPrompt,
            "data-button": l.button,
            "data-lit": p ? `true` : `false`,
            "aria-live": `polite`,
            children: [
              (0, Y.jsxs)(`div`, {
                className: J.promptRow,
                children: [
                  (0, Y.jsx)(`span`, {
                    className: J.glyph,
                    "aria-hidden": `true`,
                    children: ht(c, l.button, r.isPlayStation),
                  }),
                  (0, Y.jsxs)(`div`, {
                    className: J.promptText,
                    children: [
                      (0, Y.jsx)(i, {
                        as: `span`,
                        variant: `ui-md`,
                        weight: `medium`,
                        color: `primary`,
                        children: s(`calibration.buttonPrompt`, {
                          button: ie(c, l.button, r.isPlayStation),
                        }),
                      }),
                      d &&
                        (0, Y.jsx)(i, {
                          as: `span`,
                          variant: `ui-sm`,
                          color: `secondary`,
                          "data-testid": X.buttonSkipHint,
                          children: s(`calibration.buttonSkipHint`, { skipButton: ee }),
                        }),
                    ],
                  }),
                  (0, Y.jsx)(i, {
                    as: `span`,
                    variant: `ui-sm`,
                    color: `secondary`,
                    children: s(`calibration.buttonProgress`, {
                      current: e.buttonCursor + 1,
                      total: E.length,
                    }),
                  }),
                ],
              }),
              (0, Y.jsx)(`div`, {
                className: J.ticks,
                "aria-hidden": `true`,
                children: E.map((t, n) =>
                  (0, Y.jsx)(
                    `span`,
                    {
                      className: J.tick,
                      "data-state":
                        n < e.buttonCursor ? `done` : n === e.buttonCursor ? `current` : `todo`,
                    },
                    t.button,
                  ),
                ),
              }),
            ],
          })
        : (0, Y.jsx)(t, {
            status: `info`,
            title: s(`calibration.buttonsComplete`),
            children: null,
          }),
      (0, Y.jsx)(ce, {
        pad: r,
        name: a,
        vendorId: o?.vendorId,
        learned: e.buttonIndex,
        target: l?.button ?? null,
        done: e.buttonsSeen,
        showRaw: !1,
      }),
    ],
  });
}
var _t = 44;
function vt({ position: e, reach: t = null }) {
  let n = (e) => Math.max(-1, Math.min(1, e));
  return (0, Y.jsxs)(`svg`, {
    className: J.miniPlot,
    viewBox: `0 0 96 96`,
    "aria-hidden": `true`,
    children: [
      (0, Y.jsx)(`circle`, { className: J.miniGate, cx: 48, cy: 48, r: _t }),
      (0, Y.jsx)(`line`, { className: J.miniAxis, x1: 4, y1: 48, x2: 92, y2: 48 }),
      (0, Y.jsx)(`line`, { className: J.miniAxis, x1: 48, y1: 4, x2: 48, y2: 92 }),
      t !== null &&
        (0, Y.jsx)(`circle`, { className: J.miniReach, cx: 48, cy: 48, r: Math.min(1, t) * _t }),
      (0, Y.jsx)(`circle`, { className: J.miniRest, cx: 48, cy: 48, r: _t * ue }),
      e &&
        (0, Y.jsx)(`circle`, {
          className: J.miniDot,
          cx: 48 + n(e[0]) * _t,
          cy: 48 - n(e[1]) * _t,
          r: 5,
        }),
    ],
  });
}
function yt({ live: e }) {
  return (0, Y.jsxs)(`div`, {
    className: J.miniTrigger,
    "aria-hidden": `true`,
    children: [
      (0, Y.jsx)(`div`, {
        className: J.miniTrack,
        children:
          e !== null &&
          (0, Y.jsx)(`div`, { className: J.miniPull, style: { height: `${e * 100}%` } }),
      }),
      (0, Y.jsx)(`div`, { className: J.miniLevel }),
    ],
  });
}
function bt({ state: e, dispatch: t, pad: n }) {
  let { t: r } = m(`controller`),
    { t: a } = m(`controllerButtons`),
    o = v(),
    s = (0, b.useRef)(n);
  (s.current = n),
    (0, b.useEffect)(() => {
      t({ type: `restRestart` });
      let e = setInterval(() => {
        let e = s.current;
        e && t({ type: `restSample`, now: performance.now(), sample: Z(e) });
      }, at);
      return () => clearInterval(e);
    }, [t]);
  let c = Math.min(x, Te(e.rest)),
    l = n ? (He(`rest`, e) ? `done` : e.rest.touched ? `touched` : `measuring`) : `waiting`,
    u = n ? Z(n) : null,
    d = u !== null && !e.rest.touched,
    f = {
      waiting: [r(`calibration.restWaitingTitle`), r(`calibration.restWaitingBody`)],
      measuring: [
        r(`calibration.restMeasuringTitle`),
        r(`calibration.restMeasuringBody`, { seconds: x / 1e3 }),
      ],
      touched: [r(`calibration.restMovedTitle`), r(`calibration.restMovedBody`)],
      done: [
        r(`calibration.restDoneTitle`),
        e.rest.accepted ? null : r(`calibration.restDoneBody`),
      ],
    }[l],
    p = [`left`, `right`].map((t) => {
      let n = u !== null && V(e, t) !== null;
      return {
        side: t,
        label: a(t === `left` ? `inputView.leftStick` : `inputView.rightStick`),
        position: u ? De(e, t, u) : null,
        value:
          n && d
            ? r(`calibration.restOffCentre`, { value: o(Xe(e, t, `circle`)) })
            : r(`calibration.restUnknown`),
      };
    }),
    h = [`left`, `right`].map((t) => {
      let n = u !== null && H(e, t) !== null;
      return {
        side: t,
        label: r(t === `left` ? `calibration.steps.leftTrigger` : `calibration.steps.rightTrigger`),
        live: n && u ? G(e, t, u) : null,
        value:
          n && d ? r(`calibration.restAt`, { value: o(Ze(e, t)) }) : r(`calibration.restUnknown`),
      };
    });
  return (0, Y.jsxs)(`div`, {
    className: J.body,
    "data-testid": X.rest,
    "data-state": l,
    "data-elapsed-ms": Math.round(c),
    children: [
      (0, Y.jsx)(ft, { children: r(`calibration.restBody`) }),
      (0, Y.jsxs)(`div`, {
        className: J.restCard,
        children: [
          (0, Y.jsxs)(`div`, {
            className: J.restHeader,
            role: `status`,
            children: [
              (0, Y.jsx)(`span`, {
                className: J.statusDot,
                "data-state": l,
                "aria-hidden": `true`,
              }),
              (0, Y.jsxs)(`div`, {
                className: J.restText,
                children: [
                  (0, Y.jsx)(i, {
                    as: `span`,
                    variant: `ui-md`,
                    weight: `medium`,
                    color: `primary`,
                    children: f[0],
                  }),
                  f[1] &&
                    (0, Y.jsx)(i, {
                      as: `span`,
                      variant: `ui-sm`,
                      color: `secondary`,
                      children: f[1],
                    }),
                ],
              }),
              (0, Y.jsx)(`div`, {
                className: J.restMeter,
                "aria-hidden": `true`,
                children: (0, Y.jsx)(`div`, {
                  className: J.restMeterFill,
                  style: { width: `${(c / x) * 100}%` },
                }),
              }),
            ],
          }),
          (0, Y.jsxs)(`div`, {
            className: J.restInputs,
            children: [
              p.map((e) =>
                (0, Y.jsxs)(
                  `div`,
                  {
                    className: J.restTile,
                    children: [
                      (0, Y.jsx)(vt, { position: e.position }),
                      (0, Y.jsx)(i, {
                        as: `span`,
                        variant: `ui-sm`,
                        weight: `medium`,
                        color: `primary`,
                        children: e.label,
                      }),
                      (0, Y.jsx)(i, {
                        as: `span`,
                        variant: `ui-sm`,
                        color: `secondary`,
                        children: e.value,
                      }),
                    ],
                  },
                  e.side,
                ),
              ),
              h.map((e) =>
                (0, Y.jsxs)(
                  `div`,
                  {
                    className: J.restTile,
                    children: [
                      (0, Y.jsx)(yt, { live: e.live }),
                      (0, Y.jsx)(i, {
                        as: `span`,
                        variant: `ui-sm`,
                        weight: `medium`,
                        color: `primary`,
                        children: e.label,
                      }),
                      (0, Y.jsx)(i, {
                        as: `span`,
                        variant: `ui-sm`,
                        color: `secondary`,
                        children: e.value,
                      }),
                    ],
                  },
                  e.side,
                ),
              ),
            ],
          }),
        ],
      }),
      Be(e) &&
        (0, Y.jsx)(i, {
          as: `p`,
          variant: `ui-sm`,
          color: `secondary`,
          "data-testid": X.restStuckHint,
          children: r(`calibration.restStuckHint`),
        }),
    ],
  });
}
var xt = 232,
  Q = 100,
  St = 92,
  Ct = Math.PI / 180;
function wt(e, t) {
  let n = xt / 2;
  return `${(n + e * Math.cos(t)).toFixed(2)},${(n - e * Math.sin(t)).toFixed(2)}`;
}
function Tt(e) {
  let t = Math.PI / 16 - Ct,
    n = (e * 2 * Math.PI) / 16,
    [r, i] = [n - t, n + t];
  return [
    `M${wt(Q, r)}`,
    `A${Q} ${Q} 0 0 0 ${wt(Q, i)}`,
    `L${wt(St, i)}`,
    `A${St} ${St} 0 0 1 ${wt(St, r)}`,
    `Z`,
  ].join(` `);
}
function Et({ sweep: e, position: t }) {
  let n = xt / 2,
    r = (e) => Math.max(-1, Math.min(1, e)),
    i = e.radius.map((e, t) => wt(Math.min(1, e) * Q, (t * 2 * Math.PI) / 16)).join(` `);
  return (0, Y.jsxs)(`svg`, {
    className: J.sweepPlot,
    viewBox: `0 0 ${xt} ${xt}`,
    "aria-hidden": `true`,
    children: [
      (0, Y.jsx)(`rect`, { className: J.plotBounds, x: 0.5, y: 0.5, width: 231, height: 231 }),
      (0, Y.jsx)(`circle`, { className: J.gate, cx: n, cy: n, r: Q }),
      (0, Y.jsx)(`line`, { className: J.plotAxis, x1: 16, y1: n, x2: 216, y2: n }),
      (0, Y.jsx)(`line`, { className: J.plotAxis, x1: n, y1: 16, x2: n, y2: 216 }),
      e.radius.map((e, t) =>
        (0, Y.jsx)(`path`, { className: e >= 0.5 ? J.sectorDone : J.sectorMissing, d: Tt(t) }, t),
      ),
      e.radius.some((e) => e > 0) && (0, Y.jsx)(`polygon`, { className: J.reached, points: i }),
      t &&
        (0, Y.jsx)(`circle`, {
          className: J.position,
          cx: n + r(t[0]) * Q,
          cy: n - r(t[1]) * Q,
          r: 6,
        }),
    ],
  });
}
function Dt({ state: e, dispatch: t, pad: n, name: a, side: o }) {
  let { t: s } = m(`controller`),
    c = lt();
  if (
    ((0, b.useEffect)(() => {
      n && t({ type: `stickSample`, side: o, sample: Z(n) });
    }, [n, o, t]),
    !n)
  )
    return (0, Y.jsx)(dt, { name: a });
  let l = De(e, o, Z(n)),
    u = e.sticks[o].sweep,
    d = F(u),
    f = ze(o === `left` ? `leftStick` : `rightStick`, e),
    p = xe(I(u)),
    h = c(p),
    ee = [
      [`reached`, s(`calibration.legendReached`)],
      [`missing`, s(`calibration.legendUnreached`)],
      [`furthest`, s(`calibration.legendFurthest`)],
    ];
  return (0, Y.jsxs)(`div`, {
    className: J.body,
    children: [
      (0, Y.jsx)(ft, {
        children: s(o === `left` ? `calibration.stickBodyLeft` : `calibration.stickBodyRight`),
      }),
      (0, Y.jsx)(ut, { state: e }),
      (0, Y.jsxs)(`div`, {
        className: J.sweep,
        "data-testid": X.sweep,
        "data-side": o,
        "data-reached": d,
        "data-total": 16,
        "data-found": l ? `true` : `false`,
        children: [
          (0, Y.jsx)(Et, { sweep: u, position: l }),
          (0, Y.jsxs)(`div`, {
            className: J.sweepSide,
            children: [
              (0, Y.jsxs)(`p`, {
                className: J.count,
                "aria-live": `polite`,
                children: [
                  (0, Y.jsx)(`span`, { className: J.countValue, children: d }),
                  (0, Y.jsx)(i, {
                    as: `span`,
                    variant: `ui-md`,
                    weight: `medium`,
                    color: `secondary`,
                    children: s(`calibration.stickReachedOf`, { total: 16 }),
                  }),
                ],
              }),
              !l &&
                (0, Y.jsx)(i, {
                  as: `p`,
                  variant: `ui-md`,
                  weight: `medium`,
                  color: `secondary`,
                  children: s(`calibration.stickFinding`),
                }),
              (0, Y.jsx)(`ul`, {
                className: J.legend,
                children: ee.map(([e, t]) =>
                  (0, Y.jsxs)(
                    `li`,
                    {
                      className: J.legendItem,
                      children: [
                        (0, Y.jsx)(`span`, {
                          className: J.swatch,
                          "data-kind": e,
                          "aria-hidden": `true`,
                        }),
                        (0, Y.jsx)(i, {
                          as: `span`,
                          variant: `ui-sm`,
                          color: `secondary`,
                          children: t,
                        }),
                      ],
                    },
                    e,
                  ),
                ),
              }),
              (0, Y.jsx)(r, {
                variant: `outline`,
                size: `md`,
                onClick: () => t({ type: `stickRestart`, side: o }),
                "data-testid": X.sweepRestart,
                children: s(`calibration.startOver`),
              }),
            ],
          }),
        ],
      }),
      f &&
        (0, Y.jsx)(i, {
          as: `p`,
          variant: `ui-sm`,
          color: `secondary`,
          "data-testid": X.unreachedHint,
          "data-side": o,
          "data-directions": p.join(`,`),
          children: s(`calibration.unreachedHint`, { directions: h }),
        }),
    ],
  });
}
var Ot = [0, 0.25, 0.5, 0.75, 1];
function kt({ state: e, dispatch: t, pad: n, name: r, side: a }) {
  let { t: o } = m(`controller`),
    s = v();
  if (
    ((0, b.useEffect)(() => {
      n && t({ type: `triggerSample`, side: a, sample: Z(n) });
    }, [n, a, t]),
    !n)
  )
    return (0, Y.jsx)(dt, { name: r });
  let c = G(e, a, Z(n)),
    l = K(e, a),
    u = l >= fe,
    d = ze(a === `left` ? `leftTrigger` : `rightTrigger`, e),
    f = [
      [`pulled`, o(`calibration.legendPulled`)],
      [`furthest`, o(`calibration.legendFurthestPull`, { value: s(l) })],
      [`full`, o(`calibration.legendFullPull`)],
      [`rest`, o(`calibration.legendRest`, { value: s(Ze(e, a)) })],
    ];
  return (0, Y.jsxs)(`div`, {
    className: J.body,
    children: [
      (0, Y.jsx)(ft, {
        children: o(a === `left` ? `calibration.triggerBodyLeft` : `calibration.triggerBodyRight`),
      }),
      (0, Y.jsx)(ut, { state: e }),
      (0, Y.jsxs)(`div`, {
        className: J.trigger,
        "data-testid": X.trigger,
        "data-side": a,
        "data-max-pull": l.toFixed(3),
        "data-full": u ? `true` : `false`,
        children: [
          (0, Y.jsxs)(`div`, {
            className: J.triggerHeader,
            children: [
              (0, Y.jsxs)(`div`, {
                className: J.restText,
                children: [
                  (0, Y.jsx)(i, {
                    as: `span`,
                    variant: `ui-md`,
                    weight: `medium`,
                    color: `primary`,
                    children: o(
                      a === `left`
                        ? `calibration.steps.leftTrigger`
                        : `calibration.steps.rightTrigger`,
                    ),
                  }),
                  (0, Y.jsxs)(`span`, {
                    className: J.triggerStatus,
                    children: [
                      u &&
                        (0, Y.jsx)(`span`, {
                          className: J.statusDot,
                          "data-state": `done`,
                          "aria-hidden": `true`,
                        }),
                      (0, Y.jsx)(i, {
                        as: `span`,
                        variant: `ui-sm`,
                        color: `secondary`,
                        children: o(
                          u ? `calibration.triggerFull` : `calibration.triggerKeepPulling`,
                        ),
                      }),
                    ],
                  }),
                ],
              }),
              (0, Y.jsx)(`span`, {
                className: J.countValue,
                "aria-live": `polite`,
                children: s(l),
              }),
            ],
          }),
          (0, Y.jsxs)(`div`, {
            className: J.travel,
            "aria-hidden": `true`,
            children: [
              (0, Y.jsx)(`div`, { className: J.travelBar }),
              (0, Y.jsx)(`div`, {
                className: J.travelFull,
                style: { insetInlineStart: `${fe * 100}%` },
              }),
              (0, Y.jsx)(`div`, { className: J.travelPull, style: { width: `${c * 100}%` } }),
              (0, Y.jsx)(`div`, {
                className: J.travelFurthest,
                style: { insetInlineStart: `${l * 100}%` },
              }),
              (0, Y.jsx)(`div`, {
                className: J.travelKnob,
                style: { insetInlineStart: `${c * 100}%` },
              }),
            ],
          }),
          (0, Y.jsx)(`div`, {
            className: J.travelMarks,
            "aria-hidden": `true`,
            children: Ot.map((e) =>
              (0, Y.jsx)(
                i,
                { as: `span`, variant: `ui-sm`, color: `secondary`, children: s(e) },
                e,
              ),
            ),
          }),
          (0, Y.jsx)(`ul`, {
            className: J.triggerLegend,
            children: f.map(([e, t]) =>
              (0, Y.jsxs)(
                `li`,
                {
                  className: J.legendItem,
                  children: [
                    (0, Y.jsx)(`span`, {
                      className: J.swatch,
                      "data-kind": e,
                      "aria-hidden": `true`,
                    }),
                    (0, Y.jsx)(i, {
                      as: `span`,
                      variant: `ui-sm`,
                      color: `secondary`,
                      children: t,
                    }),
                  ],
                },
                e,
              ),
            ),
          }),
        ],
      }),
      d &&
        (0, Y.jsx)(i, {
          as: `p`,
          variant: `ui-sm`,
          color: `secondary`,
          "data-testid": X.unpulledHint,
          "data-side": a,
          children: o(`calibration.unpulledHint`),
        }),
    ],
  });
}
var At = f.controllerSettings.calibration,
  jt = [`left`, `right`],
  Mt = {
    stick: { left: `leftStick`, right: `rightStick` },
    trigger: { left: `leftTrigger`, right: `rightTrigger` },
  },
  Nt = { left: `calibration.unreachedLeftStick`, right: `calibration.unreachedRightStick` };
function Pt({ findings: e, record: t, children: n }) {
  let { t: r } = m(`controller`),
    a = v(),
    o = ct(),
    s = lt(),
    c = jt.map((t) => {
      let { restOffset: n, reach: i } = e.sticks[t];
      return {
        key: `stick.${t}`,
        name: r(`calibration.steps.${Mt.stick[t]}`),
        rest: r(`calibration.resultRestOffCentre`, { value: a(n) }),
        reach:
          i === null
            ? r(`calibration.resultReachNotMeasured`)
            : r(`calibration.resultReach`, { value: a(Math.min(1, i)) }),
        measured: i !== null,
        art: (0, Y.jsx)(vt, { position: [0, 0], reach: i }),
      };
    }),
    l = jt.map((t) => {
      let { rest: n, pull: i } = e.triggers[t];
      return {
        key: `trigger.${t}`,
        name: r(`calibration.steps.${Mt.trigger[t]}`),
        rest: r(`calibration.resultRestAt`, { value: a(n) }),
        reach:
          i === null
            ? r(`calibration.resultPullNotMeasured`)
            : r(`calibration.resultPull`, { value: a(i) }),
        measured: i !== null,
        art: (0, Y.jsx)(yt, { live: i }),
      };
    }),
    u = [...c, ...l],
    d = ge.filter((e) => t.skipped[e]);
  return (0, Y.jsxs)(`section`, {
    className: J.findings,
    "aria-labelledby": `calibration-findings`,
    children: [
      (0, Y.jsx)(i, {
        as: `h3`,
        variant: `ui-md`,
        weight: `bold`,
        id: `calibration-findings`,
        children: r(`calibration.findingsHeading`),
      }),
      (0, Y.jsx)(`ul`, {
        className: J.results,
        "data-testid": At.findings,
        children: u.map((e) =>
          (0, Y.jsxs)(
            `li`,
            {
              className: J.resultTile,
              "data-testid": e.measured ? void 0 : At.notMeasured,
              "data-key": e.measured ? void 0 : e.key,
              children: [
                e.art,
                (0, Y.jsx)(i, {
                  as: `span`,
                  variant: `ui-sm`,
                  weight: `medium`,
                  color: `primary`,
                  children: e.name,
                }),
                (0, Y.jsx)(i, {
                  as: `span`,
                  variant: `ui-sm`,
                  color: `secondary`,
                  children: e.rest,
                }),
                (0, Y.jsx)(i, {
                  as: `span`,
                  variant: `ui-sm`,
                  color: `secondary`,
                  children: e.reach,
                }),
              ],
            },
            e.key,
          ),
        ),
      }),
      n,
      d.length > 0 &&
        (0, Y.jsx)(i, {
          as: `p`,
          variant: `ui-sm`,
          color: `secondary`,
          "data-testid": At.skippedSteps,
          "data-steps": d.join(`,`),
          children: r(`calibration.stepsSkipped`, {
            count: d.length,
            steps: o(d.map((e) => r(`calibration.steps.${e}`))),
          }),
        }),
      jt.map((e) => {
        let n = xe(t.unreached[e]);
        return n.length === 0
          ? null
          : (0, Y.jsx)(
              i,
              {
                as: `p`,
                variant: `ui-sm`,
                color: `secondary`,
                "data-testid": At.unreachedDirections,
                "data-side": e,
                "data-directions": n.join(`,`),
                children: r(Nt[e], { directions: s(n) }),
              },
              e,
            );
      }),
    ],
  });
}
var Ft = {
  connect: `connect`,
  buttons: `buttons`,
  rest: `hands_off`,
  leftStick: `left_stick`,
  rightStick: `right_stick`,
  leftTrigger: `left_trigger`,
  rightTrigger: `right_trigger`,
  review: `review`,
};
function It(e, t) {
  let n = t.completed ? `succeeded` : t.saveFailed ? `failed` : `cancelled`;
  return {
    result: n,
    controller_type: e.controllerType,
    connection: e.connection,
    trigger: e.setup && e.calibration ? `set_up_again` : `set_up`,
    duration_ms: t.durationMs,
    controller_feature: t.feature,
    ...(n === `cancelled` && { step: Ft[t.step] }),
  };
}
function Lt(e, t) {
  let n = le(),
    [r] = (0, b.useState)(() => performance.now()),
    i = (0, b.useRef)({ step: t, feature: n });
  (0, b.useLayoutEffect)(() => {
    i.current = { step: t, feature: n };
  }, [t, n]);
  let a = (0, b.useRef)(!1),
    o = (0, b.useRef)({ pending: null, failed: !1 }),
    s = (0, b.useCallback)(
      (t) => {
        if (a.current) return;
        a.current = !0;
        let n = (t, n) =>
            p(
              `User.ControllerSetupCompleted`,
              It(e, {
                ...i.current,
                completed: t,
                saveFailed: n,
                durationMs: Math.round(performance.now() - r),
              }),
            ),
          { pending: s, failed: c } = o.current;
        t || !s
          ? n(t, c)
          : s.then(
              () => n(!0, !1),
              () => n(!1, !0),
            );
      },
      [e, r],
    ),
    c = (0, b.useCallback)((e) => {
      let t = { pending: e, failed: !1 };
      return (
        (o.current = t),
        e.then(
          () => {
            t.pending = null;
          },
          () => {
            (t.pending = null), (t.failed = !0);
          },
        ),
        e
      );
    }, []);
  return (
    (0, b.useEffect)(
      () =>
        y.subscribe((e, t) => {
          t.isOpen && !e.isOpen && s(!1);
        }),
      [s],
    ),
    { end: s, saving: c }
  );
}
var $ = f.controllerSettings.calibration,
  Rt = {
    finish: `calibration.finishHint`,
    next: `calibration.aGoesOnHint`,
    skip: `calibration.aSkipsHint`,
    useRestReading: `calibration.aUsesReadingHint`,
    none: `calibration.advanceHint`,
  },
  zt = T.indexOf(`rest`);
function Bt({ index: e, count: t, title: n }) {
  return (0, Y.jsxs)(`div`, {
    className: J.stepper,
    children: [
      (0, Y.jsxs)(`div`, {
        className: J.stepHeading,
        children: [
          (0, Y.jsx)(i, { as: `p`, variant: `eyebrow-sm`, color: `secondary`, children: t }),
          (0, Y.jsx)(i, { as: `p`, variant: `ui-md`, children: n }),
        ],
      }),
      (0, Y.jsx)(`div`, {
        className: J.segments,
        "aria-hidden": `true`,
        children: T.map((t, n) =>
          (0, Y.jsx)(`span`, { className: J.segment, "data-lit": n <= e ? `true` : `false` }, t),
        ),
      }),
    ],
  });
}
function Vt({ device: e, onClose: u }) {
  let { t: d } = m(`controller`),
    { t: f } = m(`controllerButtons`),
    { t: p } = m(`controllerPane`),
    h = s(e, p),
    ne = { vendorId: e.vendorId, productId: e.productId, kind: e.kind },
    [g, _] = (0, b.useReducer)(Re, void 0, be),
    [v, ce] = (0, b.useState)(0),
    [y, le] = (0, b.useState)(h.slice(0, 64)),
    [x, ue] = (0, b.useState)(e.setup?.labelStyle ?? ee(e.kind)),
    S = T[v],
    C = v === T.length - 1,
    de = re(),
    fe = c(),
    { save: pe } = se(),
    [me, he] = (0, b.useState)(!1),
    w = Lt(e, S),
    ge = () => {
      w.end(!1), u();
    },
    ve = g.buttonCursor > 0 || v >= zt,
    [D, O] = (0, b.useState)(!1),
    ye = () => {
      D ? O(!1) : ve ? O(!0) : ge();
    },
    k = (0, b.useRef)(null);
  (0, b.useEffect)(() => {
    D && k.current?.focus();
  }, [D]);
  let A = ae({ enabled: g.padIndex !== null, match: ne, index: g.padIndex ?? void 0 }),
    j = ot[S],
    M = st[S],
    N = g.padIndex !== null && A === null,
    P = (0, b.useMemo)(() => (C ? tt(g) : null), [C, g]),
    F = (0, b.useMemo)(() => (P ? nt(te(), P).findings : null), [P]),
    I = C && A ? rt(g, A.values.length) : null,
    L = A ? oe(A.id) : null,
    xe = y.trim().length > 0,
    Se = async () => {
      if (!P || !xe) return;
      he(!1);
      let t = async () => {
        I && L && (await pe.mutateAsync({ key: L, layout: I })),
          await fe.mutateAsync({
            identity: e.identity,
            vendorId: e.vendorId,
            productId: e.productId,
            kind: e.kind,
            name: y.trim(),
            labelStyle: x,
            check: it(g),
          }),
          await de.mutateAsync({
            identity: e.identity,
            vendorId: e.vendorId,
            productId: e.productId,
            kind: e.kind,
            name: y.trim(),
            ...P,
          });
      };
      try {
        await w.saving(t()), w.end(!0), u();
      } catch {
        he(!0);
      }
    },
    z = !(de.isPending || pe.isPending || fe.isPending) && P !== null && xe,
    B = () => ce((e) => Math.min(T.length - 1, e + 1)),
    Te = () => {
      _e(S) && (_({ type: `stepSkipped`, step: S }), B());
    },
    Ee = S === `rest` && Be(g),
    V = () => {
      _({ type: `restAccepted` }), B();
    },
    H = we(g, S),
    U = Ue(S, g),
    De = Ce(g),
    Oe = De !== null && A?.rawPressed[De] === !0,
    W = (0, b.useRef)(!0);
  (0, b.useEffect)(() => {
    let e = W.current;
    (W.current = Oe),
      !Oe ||
        e ||
        H === null ||
        D ||
        (U === `finish` && z
          ? Se()
          : U === `next`
            ? B()
            : U === `skip`
              ? Te()
              : U === `useRestReading` && V());
  }, [Oe]);
  let ke = ie(f, `A`, A?.isPlayStation ?? e.kind === `playstation`),
    G = { state: g, dispatch: _, pad: A, name: h, match: ne },
    K;
  if (S === `connect`) K = (0, Y.jsx)(pt, { ...G });
  else if (S === `buttons`) K = (0, Y.jsx)(gt, { ...G });
  else if (S === `rest`) K = (0, Y.jsx)(bt, { ...G });
  else if (j) K = (0, Y.jsx)(Dt, { ...G, side: j });
  else if (M) K = (0, Y.jsx)(kt, { ...G, side: M });
  else if (F && P) {
    let e = g.buttonsSkipped.map((e) => ie(f, e, x === `playstation`)),
      n = E.length,
      r = d(`calibration.buttonsResponded`, { responded: n - e.length, total: n });
    K = (0, Y.jsxs)(`div`, {
      className: J.body,
      "data-testid": $.review,
      children: [
        (0, Y.jsx)(`div`, {
          className: J.nameField,
          children: (0, Y.jsx)(a, {
            label: d(`calibration.nameLabel`),
            value: y,
            onChange: (e) => le(e.slice(0, 64)),
            maxLength: 64,
            "data-testid": $.nameInput,
          }),
        }),
        (0, Y.jsxs)(`div`, {
          className: J.labelChoice,
          children: [
            (0, Y.jsx)(i, {
              as: `span`,
              variant: `ui-md`,
              weight: `medium`,
              color: `secondary`,
              children: d(`calibration.labelStyle`),
            }),
            (0, Y.jsx)(o, {
              variant: `segmented`,
              ariaLabel: d(`calibration.labelStyle`),
              testIdPrefix: $.labelStylePrefix,
              value: x,
              items: [
                { id: `xbox`, label: d(`calibration.labelStyles.xbox`) },
                { id: `playstation`, label: d(`calibration.labelStyles.playstation`) },
              ],
              onChange: ue,
            }),
          ],
        }),
        (0, Y.jsx)(Pt, {
          findings: F,
          record: P,
          children: (0, Y.jsxs)(`div`, {
            className: J.buttonResults,
            children: [
              (0, Y.jsx)(`div`, {
                className: J.ticks,
                "aria-hidden": `true`,
                children: E.map((e) =>
                  (0, Y.jsx)(
                    `span`,
                    {
                      className: J.tick,
                      "data-state": g.buttonsSkipped.includes(e.button) ? `skipped` : `done`,
                    },
                    e.button,
                  ),
                ),
              }),
              (0, Y.jsx)(i, {
                as: `p`,
                variant: `ui-sm`,
                color: `secondary`,
                children:
                  e.length === 0
                    ? r
                    : `${r} ${d(`calibration.buttonsSkippedList`, { buttons: e.join(`, `) })}`,
              }),
            ],
          }),
        }),
        I &&
          (0, Y.jsx)(t, {
            status: L ? `info` : `warning`,
            title: d(L ? `calibration.layout.willSave` : `calibration.layout.unidentified`),
            "data-testid": $.layoutStatus,
            "data-state": L ? `willSave` : `unidentified`,
            children: null,
          }),
        (0, Y.jsx)(i, {
          as: `p`,
          variant: `ui-sm`,
          color: `secondary`,
          className: J.hint,
          children: d(`calibration.reviewBody`, { name: y.trim() || h }),
        }),
      ],
    });
  }
  let q = (e, t, n, i = !1) =>
      (0, Y.jsx)(r, {
        variant: `primary`,
        size: `md`,
        disabled: i,
        onClick: t,
        "data-testid": n,
        children: e,
      }),
    Ae;
  Ae = C
    ? q(d(`calibration.done`), () => void Se(), $.save, !z)
    : S === `buttons` && R(g) !== null
      ? q(d(`calibration.skip`), () => _({ type: `buttonSkipped` }), $.skip)
      : ze(S, g)
        ? q(d(`calibration.skip`), Te, $.skip)
        : Ee
          ? q(d(`calibration.restUseReading`), V, $.useRestReading)
          : q(d(`calibration.next`), B, $.next, !He(S, g));
  let je = D
    ? (0, Y.jsxs)(n, {
        children: [
          (0, Y.jsx)(r, {
            variant: `secondary`,
            size: `md`,
            onClick: () => O(!1),
            "data-testid": $.discard.keep,
            children: d(`calibration.discard.keep`),
          }),
          (0, Y.jsx)(r, {
            variant: `danger`,
            size: `md`,
            onClick: ge,
            "data-testid": $.discard.confirm,
            children: d(`calibration.discard.confirm`),
          }),
        ],
      })
    : (0, Y.jsxs)(n, {
        children: [
          (0, Y.jsx)(r, {
            variant: `secondary`,
            size: `md`,
            disabled: v === 0,
            onClick: () => ce((e) => Math.max(0, e - 1)),
            "data-testid": $.back,
            children: d(`calibration.back`),
          }),
          Ae,
        ],
      });
  return (0, Y.jsx)(l, {
    title: p(`wizard.title`, { name: h }),
    onCancel: ye,
    footer: je,
    children: (0, Y.jsxs)(`div`, {
      className: J.view,
      "data-testid": $.view,
      "data-identity": e.identity,
      children: [
        D &&
          (0, Y.jsx)(`div`, {
            ref: k,
            tabIndex: -1,
            className: J.discard,
            children: (0, Y.jsx)(t, {
              status: `warning`,
              title: d(`calibration.discard.title`),
              role: `alert`,
              "data-testid": $.discard.root,
              children: d(`calibration.discard.body`),
            }),
          }),
        (0, Y.jsx)(Bt, {
          index: v,
          count: d(`calibration.stepCount`, { current: v + 1, total: T.length }),
          title: d(`calibration.steps.${S}`),
        }),
        H !== null &&
          (0, Y.jsx)(i, {
            as: `p`,
            variant: `ui-sm`,
            color: `secondary`,
            className: J.hint,
            "data-testid": $.advanceHint,
            "data-action": U,
            children: d(Rt[U], {
              button: ke,
              next: d(`calibration.next`),
              skip: d(`calibration.skip`),
              use: d(`calibration.restUseReading`),
            }),
          }),
        me &&
          (0, Y.jsx)(t, {
            status: `critical`,
            title: d(`calibration.saveError`),
            role: `alert`,
            "data-testid": $.saveError,
            children: null,
          }),
        N &&
          !C &&
          (0, Y.jsx)(t, {
            status: `warning`,
            title: d(`calibration.lost`),
            role: `status`,
            children: null,
          }),
        (0, Y.jsx)(`div`, { "data-testid": $.step, "data-step": S, children: K }),
      ],
    }),
  });
}
export { Vt as ControllerSetupView, Vt as default };
//# sourceMappingURL=ControllerSetupView.js.map
