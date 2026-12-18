import { r as e } from "./rolldown-runtime.js";
import {
  B as t,
  I as n,
  M as r,
  P as i,
  R as a,
  c as o,
  f as s,
  h as c,
  j as l,
  l as u,
  p as d,
  w as f,
} from "./eds.js";
import {
  _ as p,
  a as m,
  d as h,
  f as g,
  g as _,
  h as v,
  i as ee,
  l as y,
  o as b,
  t as x,
  v as S,
  y as te,
} from "./SettingsModal.js";
import { C, S as w, l as T, n as E, r as D, u as O } from "./global.js";
import { B as k, r as A } from "./EdsViewModeSelect.js";
import {
  c as j,
  d as M,
  h as ne,
  i as N,
  l as re,
  o as P,
  r as ie,
  s as F,
  u as ae,
} from "./applyEdit.js";
import { i as oe, n as se, t as I } from "./bindingLabels.js";
import { a as ce, o as le, r as ue, s as de } from "./useGamepad.js";
import { c as fe, d as L, n as pe, r as me, s as R, t as he } from "./fadingTrail.module.js";
import { Rt as ge, S as _e, et as ve, g as ye, pt as be, tt as xe } from "./notificationStore.js";
import { n as Se } from "./Toast.js";
import { h as Ce, t as we } from "./useLibrary.js";
import { gt as Te } from "./useLaunchArgsPreview.js";
import { t as Ee } from "./GameCover.js";
import { n as De } from "./bindings.js";
import { r as Oe } from "./unwrapResult.js";
import { bt as ke, r as Ae } from "./icons.js";
import { t as je } from "./Trans.js";
import { o as Me } from "./useControllerSettingsGate.js";
var z = e(C(), 1),
  Ne = 5e3;
function Pe(e, t) {
  let n = (0, z.useRef)(new Set());
  (0, z.useEffect)(() => {
    if (t)
      for (let r of e) {
        let e = t.some((e) => ue(r.id, e)),
          i = `${r.id}|${e}`;
        n.current.has(i) ||
          (n.current.add(i),
          T(`debug`, `Controller.GamepadSeen`, `controller page sees a gamepad`, {
            context: { id: r.id, index: r.index, standard: r.standard, matched: e },
          }),
          e ||
            T(
              `debug`,
              `Controller.GamepadUnavailable`,
              `controller page leaves out a gamepad that matches no set-up controller`,
              { context: { id: r.id, setUpCount: t.length } },
            ));
      }
  }, [e, t]);
  let r = e.length === 0,
    { data: i } = g(r),
    a = i?.devices.length ?? 0,
    o = (0, z.useRef)(!1);
  (0, z.useEffect)(() => {
    if (o.current || !r || a === 0) return;
    let e = setTimeout(() => {
      (o.current = !0),
        T(
          `debug`,
          `Controller.GamepadUnavailable`,
          `a controller is connected but the browser shows the controller page no gamepad`,
          { context: { devices: a, gamepads: 0 } },
        );
    }, Ne);
    return () => clearTimeout(e);
  }, [r, a]);
}
function Fe(e) {
  let t = null;
  for (let n of e) {
    if (h(n) !== `calibrated`) continue;
    let e = n.calibration?.calibratedAtUnixMs ?? 0;
    (!t || e > (t.calibration?.calibratedAtUnixMs ?? 0)) && (t = n);
  }
  return t;
}
function Ie(e) {
  return Fe(e)?.setup?.labelStyle === `playstation`;
}
function Le(e) {
  let { data: t } = g(e === null);
  return e ? e.isPlayStation : Ie(t?.devices ?? []);
}
function Re(e, t, n, r) {
  let i = r && n?.enabledByUser !== !0 ? !1 : (n?.enabled ?? t.enabled);
  return { action: `setProfile`, productId: e, profile: t.profile, enabled: i };
}
var ze = [],
  Be = new Set([`ShiftLeft`, `ShiftRight`, `ControlLeft`, `ControlRight`, `AltLeft`, `AltRight`]);
function Ve() {
  let e = window,
    t = 0,
    n = () => {
      e.removeEventListener(`keyup`, r, !0), e.clearTimeout(t);
    },
    r = (e) => {
      e.preventDefault(), e.stopPropagation(), n();
    };
  return e.addEventListener(`keyup`, r, !0), (t = e.setTimeout(n, 2e3)), n;
}
function He({ active: e, pad: t, onCapture: n, onCancel: r }) {
  let [i, a] = (0, z.useState)(!1),
    o = (0, z.useRef)(null),
    s = (0, z.useRef)(n),
    c = (0, z.useRef)(r),
    l = (0, z.useRef)(null),
    u = (0, z.useRef)(null);
  (s.current = n),
    (c.current = r),
    (0, z.useEffect)(() => () => l.current?.(), []),
    (0, z.useEffect)(() => {
      if (((u.current = null), !e)) {
        (o.current = null), a(!1);
        return;
      }
      o.current = t ? t.pressed : ze;
      let n = () => c.current();
      return window.addEventListener(`blur`, n), () => window.removeEventListener(`blur`, n);
    }, [e]),
    (0, z.useEffect)(() => {
      if (!e || !t) return;
      let n = o.current;
      if (((o.current = t.pressed), n))
        for (let [e, r] of t.pressed.entries()) {
          let t = F[e];
          if (r && !n[e] && t) {
            s.current({ type: `gamepad`, button: t });
            return;
          }
        }
    }, [e, t]);
  let d = (e) => {
    e ? s.current({ type: `keyboard`, key: e }) : a(!0);
  };
  return {
    unsupported: i,
    onKeyDown: (t) => {
      if (!e || t.key === `Escape` || t.key === `Tab`) {
        u.current = null;
        return;
      }
      if ((t.preventDefault(), t.stopPropagation(), t.repeat)) return;
      if (Be.has(t.code)) {
        u.current = t.code;
        return;
      }
      u.current = null;
      let n = ae(t.code);
      n && (l.current?.(), (l.current = Ve())), d(n);
    },
    onKeyUp: (t) => {
      e && u.current === t.code && (t.preventDefault(), (u.current = null), d(ae(t.code)));
    },
  };
}
var Ue = 1800;
function We(e, t) {
  let [n, r] = (0, z.useState)(null),
    i = (0, z.useRef)(0),
    a = (0, z.useRef)(new Map()),
    o = (0, z.useRef)(new Map()),
    s = (0, z.useRef)(null);
  return (
    (0, z.useEffect)(() => {
      if (!e) return;
      let n = s.current;
      if (((s.current = e.pressed), n && !t))
        for (let [t, o] of e.pressed.entries()) {
          let e = F[t];
          if (o && !n[t] && e) {
            a.current.get(e)?.scrollIntoView({ block: `center`, behavior: `smooth` }),
              (i.current += 1),
              r({ button: e, press: i.current });
            return;
          }
        }
    }, [e, t]),
    (0, z.useEffect)(() => {
      if (!n) return;
      let e = setTimeout(() => r(null), Ue);
      return () => clearTimeout(e);
    }, [n]),
    {
      flash: n,
      rowRef: (0, z.useCallback)((e) => {
        let t = o.current.get(e);
        return (
          t ||
            ((t = (t) => {
              t ? a.current.set(e, t) : a.current.delete(e);
            }),
            o.current.set(e, t)),
          t
        );
      }, []),
    }
  );
}
var B = {
  content: `zedlBaT3`,
  intro: `we1B1c0e`,
  group: `ic2xJ4f7`,
  groupHeader: `z2i-ZaZq`,
  block: `_6ziTzHYd`,
  panel: `TX8wT8S6`,
  remap: `lrBYm8bY`,
  capture: `OO81aPu3`,
  pulse: `WYvyEQnR`,
  capturePulse: `G6NvS4fv`,
  warning: `iAbYLXhG`,
  options: `CmHiOQCR`,
  disabledWrap: `pO42Wl3a`,
  flash: `_0bAeUmhI`,
  flashAgain: `TFbOg1Yu`,
  rowFlash: `TLXgBkyL`,
  rowFlashAgain: `QOqelYN0`,
  lines: `G2j-meGX`,
};
function Ge(e, t, n) {
  let r = t ?? { type: `gamepad`, button: e },
    i = r.activator,
    a = n === `regular` ? null : i?.kind === n ? i : M(n);
  return { ...r, activator: a };
}
function Ke(e, t, n) {
  let r = e?.activator ?? null;
  return t && e && r?.kind === `longPress`
    ? { ...e, activator: { ...r, output: n } }
    : n.type === `none`
      ? { type: `none`, activator: null }
      : { ...n, activator: r };
}
var qe = /^(\d+([.,]\d*)?|[.,]\d+)$/;
function Je(e) {
  let t = e.trim();
  if (!qe.test(t)) return null;
  let n = Number(t.replace(`,`, `.`));
  return Number.isFinite(n) ? n : null;
}
function V(e) {
  let t = e.trim(),
    n = t.endsWith(`%`),
    r = Je(n ? t.slice(0, -1) : t);
  return r === null ? null : n || r > 1 ? r / 100 : r;
}
var Ye = {
    slider: `DY3jQG34`,
    input: `XgCiYCY3`,
    readout: `BFDizv0B`,
    sizer: `_78mTe5WE`,
    value: `xjI-lb3z`,
  },
  H = w();
function U({
  value: e,
  min: t,
  max: n,
  step: r,
  onChange: i,
  onCommit: a,
  valueLabel: o,
  parse: s = Je,
  disabled: c,
  "aria-labelledby": l,
  "aria-describedby": u,
  "data-testid": d,
}) {
  let f = n > t ? ((e - t) / (n - t)) * 100 : 0,
    [p, m] = (0, z.useState)(null),
    h = () => {
      if (p === null) return;
      if (p === o) {
        m(null);
        return;
      }
      let r = s(p);
      if ((m(null), r === null)) return;
      let c = Math.min(n, Math.max(t, r));
      c !== e && (i(c), a?.());
    };
  return (0, H.jsxs)(`div`, {
    className: Ye.slider,
    children: [
      (0, H.jsxs)(`span`, {
        className: Ye.readout,
        children: [
          (0, H.jsx)(`span`, { className: Ye.sizer, "aria-hidden": `true`, children: p ?? o }),
          (0, H.jsx)(`input`, {
            type: `text`,
            inputMode: `decimal`,
            className: Ye.value,
            value: p ?? o,
            disabled: c,
            onFocus: (e) => {
              m(o), e.currentTarget.select();
            },
            onChange: (e) => m(e.currentTarget.value),
            onBlur: h,
            onKeyDown: (e) => {
              e.key === `Enter`
                ? (e.preventDefault(), h())
                : e.key === `Escape` && p !== null && (e.stopPropagation(), m(null));
            },
            "aria-labelledby": l,
            "data-testid": E.controllerSettings.sliderValue,
            "data-for": d,
          }),
        ],
      }),
      (0, H.jsx)(`input`, {
        type: `range`,
        className: Ye.input,
        min: t,
        max: n,
        step: r,
        value: e,
        disabled: c,
        onChange: (e) => i(Number(e.currentTarget.value)),
        onPointerUp: a,
        onKeyUp: a,
        "aria-labelledby": l,
        "aria-describedby": u,
        "aria-valuetext": o,
        "data-testid": d,
        style: { "--fill": f / 100 },
      }),
    ],
  });
}
var Xe = [`Left`, `Right`, `Middle`, `X1`, `X2`];
function Ze(e) {
  return Xe.includes(e);
}
function Qe(e) {
  return P.includes(e);
}
function $e({ active: e, onCancel: t, className: n, children: r }) {
  let i = (0, z.useRef)(null);
  return (0, H.jsx)(`div`, {
    ref: i,
    className: n,
    onKeyDown: (n) => {
      let r = i.current;
      if (!e || !r) return;
      if (n.key === `Escape`) {
        n.preventDefault(), n.stopPropagation(), t();
        return;
      }
      if (n.key !== `Tab`) return;
      let a = f(r),
        o = a[0],
        s = a[a.length - 1];
      o &&
        s &&
        (n.shiftKey && document.activeElement === o
          ? (n.preventDefault(), s.focus())
          : !n.shiftKey && document.activeElement === s && (n.preventDefault(), o.focus()));
    },
    children: r,
  });
}
function et({
  button: e,
  name: t,
  forLongPress: n,
  playStation: r,
  padVisible: o,
  capture: s,
  onSend: c,
}) {
  let { t: l } = k(`controllerButtons`),
    u = E.controllerSettings,
    d = (0, z.useRef)(null),
    f = (0, z.useId)(),
    p = (0, z.useId)();
  return (
    (0, z.useEffect)(() => {
      d.current?.focus();
    }, []),
    (0, H.jsxs)(`div`, {
      className: B.remap,
      "data-testid": u.remapPanel,
      "data-button": e,
      children: [
        (0, H.jsxs)(`div`, {
          ref: d,
          className: B.capture,
          role: `application`,
          tabIndex: 0,
          "aria-labelledby": f,
          "aria-describedby": p,
          onKeyDown: s.onKeyDown,
          onKeyUp: s.onKeyUp,
          "data-testid": u.remapCapture,
          children: [
            (0, H.jsx)(`span`, { className: B.pulse, "aria-hidden": `true` }),
            (0, H.jsx)(a, {
              as: `span`,
              variant: `heading-sm`,
              id: f,
              children: l(`listen.capturePrompt`),
            }),
          ],
        }),
        (0, H.jsx)(a, {
          as: `p`,
          variant: `ui-sm`,
          color: `secondary`,
          id: p,
          children: l(n ? `listen.instructionsLongPress` : `listen.instructions`, { button: t }),
        }),
        s.unsupported &&
          (0, H.jsx)(a, {
            as: `p`,
            variant: `ui-sm`,
            className: B.warning,
            role: `alert`,
            "data-testid": u.remapUnsupported,
            children: l(`listen.unsupportedKey`),
          }),
        (0, H.jsxs)(`div`, {
          className: B.options,
          children: [
            (0, H.jsx)(i, {
              variant: `secondary`,
              onClick: () => c({ type: `keyboard`, key: `Tab` }),
              "data-testid": u.remapSendTab,
              children: l(`listen.sendTab`),
            }),
            (0, H.jsx)(i, {
              variant: `secondary`,
              onClick: () => c({ type: `keyboard`, key: `Escape` }),
              "data-testid": u.remapSendEsc,
              children: l(`listen.sendEsc`),
            }),
            (0, H.jsx)(`span`, {
              "data-testid": u.remapSendMouse,
              children: (0, H.jsx)(A, {
                trigger: (0, H.jsx)(b, { fit: !0, label: l(`listen.sendMouse`) }),
                items: Xe.map((e) => ({
                  value: e,
                  label: l(`buttons.bindingMouse`, { button: l(`buttons.mouse.${e}`) }),
                  testId: u.remapSendMouseOption(e),
                })),
                onSelect: (e) => {
                  Ze(e) && c({ type: `mouse`, button: e });
                },
              }),
            }),
            !o &&
              (0, H.jsx)(`span`, {
                "data-testid": u.remapSendButton,
                children: (0, H.jsx)(A, {
                  trigger: (0, H.jsx)(b, { fit: !0, label: l(`listen.sendButton`) }),
                  items: P.map((e) => ({
                    value: e,
                    label: I(l, e, r),
                    testId: u.remapSendButtonOption(e),
                  })),
                  onSelect: (e) => {
                    Qe(e) && c({ type: `gamepad`, button: e });
                  },
                }),
              }),
            (0, H.jsx)(i, {
              variant: `secondary`,
              onClick: () => c({ type: `none` }),
              "data-testid": u.remapSendNothing,
              children: l(`buttons.sendNothing`),
            }),
          ],
        }),
      ],
    })
  );
}
var tt = [`P1`, `P2`, `P3`, `P4`],
  nt = [
    { id: `face`, buttons: [`A`, `B`, `X`, `Y`] },
    { id: `bumpers`, buttons: [`LB`, `RB`, `LS`, `RS`] },
    { id: `dpad`, buttons: [`DUp`, `DDown`, `DLeft`, `DRight`] },
    { id: `system`, buttons: [`Back`, `Start`, `Guide`] },
    { id: `paddles`, buttons: [`P1`, `P2`, `P3`, `P4`] },
  ],
  rt = 17;
function it(e) {
  return N.includes(e);
}
function at({ buttons: e, playStation: t, pad: r, onSet: s, onDrag: c, onCommit: u }) {
  let { t: d, i18n: f } = k(`controllerButtons`),
    p = E.controllerSettings,
    h = new Intl.NumberFormat(f.language, { style: `unit`, unit: `millisecond` }),
    [g, _] = (0, z.useState)(null),
    { flash: v, rowRef: ee } = We(r, g !== null),
    y = () => _(null),
    x = (t) => {
      if (g) {
        let { button: n, forLongPress: r } = g;
        s(n, Ke(e[n], r, t));
      }
      _(null);
    },
    S = He({ active: g !== null, pad: r, onCapture: x, onCancel: y }),
    te = (0, z.useRef)(g);
  (0, z.useEffect)(() => {
    let e = te.current;
    if (((te.current = g), !e || g)) return;
    let t = e.forLongPress ? p.longPressOutputChange : p.buttonChange;
    document.querySelector(`[data-testid="${t}"][data-button="${e.button}"]`)?.focus();
  }, [g]);
  let C = r !== null && r.pressed.length <= rt,
    w = N.map((e) => d(`buttons.activators.${e}`)),
    T = (e, t) => g?.button === e && g.forLongPress === t,
    D = (e, n) =>
      (0, H.jsx)(et, {
        button: e,
        name: I(d, e, t),
        forLongPress: n,
        playStation: t,
        padVisible: r !== null,
        capture: S,
        onSend: x,
      }),
    O = (e, t) =>
      T(e, t)
        ? (0, H.jsx)(i, {
            variant: `secondary`,
            onClick: y,
            "data-testid": p.buttonCancel,
            "data-button": e,
            children: d(`listen.cancel`),
          })
        : (0, H.jsx)(i, {
            variant: `secondary`,
            onClick: () => _({ button: e, forLongPress: t }),
            "data-testid": t ? p.longPressOutputChange : p.buttonChange,
            "data-button": e,
            children: d(`buttons.change`),
          }),
    j = (e, n) => {
      let r = n.activator;
      if (r?.kind === `turbo`)
        return (0, H.jsx)(`div`, {
          className: B.panel,
          children: (0, H.jsx)(m, {
            label: d(`buttons.turboRate`),
            children: ({ labelId: t }) =>
              (0, H.jsx)(U, {
                min: 1,
                max: 30,
                step: 1,
                value: r.rateHz,
                valueLabel: d(`buttons.turboRateValue`, { rate: r.rateHz }),
                "data-testid": p.turboRate,
                onCommit: () => u(e),
                onChange: (t) => c(e, { ...n, activator: { kind: `turbo`, rateHz: t } }),
                "aria-labelledby": t,
              }),
          }),
        });
      if (r?.kind !== `longPress`) return null;
      let i = T(e, !0);
      return (0, H.jsxs)(`div`, {
        className: B.panel,
        children: [
          (0, H.jsx)(m, {
            label: d(`buttons.longPressTime`),
            children: ({ labelId: t }) =>
              (0, H.jsx)(U, {
                min: 100,
                max: 2e3,
                step: 50,
                value: r.ms,
                valueLabel: h.format(r.ms),
                "data-testid": p.longPressTime,
                onCommit: () => u(e),
                onChange: (t) => c(e, { ...n, activator: { ...r, ms: t } }),
                "aria-labelledby": t,
              }),
          }),
          (0, H.jsxs)($e, {
            active: i,
            onCancel: y,
            className: B.block,
            children: [
              (0, H.jsx)(m, {
                label: d(`buttons.longPressOutput`),
                description: i ? d(`listen.waiting`) : se(d, r.output, t),
                children: O(e, !0),
              }),
              i && D(e, !0),
            ],
          }),
        ],
      });
    },
    M = (n) => {
      let c = e[n],
        l = I(d, n, t),
        u = C && r !== null && tt.includes(n),
        f = c?.activator?.kind ?? `regular`,
        h = se(d, c, t),
        g = T(n, !1),
        _ = v?.button === n;
      return (0, H.jsxs)(
        $e,
        {
          active: g,
          onCancel: y,
          className: B.block,
          children: [
            (0, H.jsx)(`div`, {
              ref: ee(n),
              className: _ ? (v.press % 2 ? B.flash : B.flashAgain) : void 0,
              "data-highlight": _ ? v.press : void 0,
              children: (0, H.jsx)(m, {
                label: l,
                description: g ? d(`listen.waiting`) : u ? void 0 : h,
                descriptionNode:
                  !g && u && r
                    ? (0, H.jsxs)(a, {
                        as: `span`,
                        variant: `ui-sm`,
                        color: `secondary`,
                        className: B.lines,
                        children: [
                          (0, H.jsx)(`span`, {
                            children: d(`buttons.paddleNotSent`, { pad: fe(r.id) }),
                          }),
                          c && (0, H.jsx)(`span`, { children: h }),
                        ],
                      })
                    : void 0,
                "data-not-sent": u ? `true` : void 0,
                "data-testid": p.buttonRow,
                "data-button": n,
                "data-binding": c?.type ?? `unchanged`,
                "data-activator": f,
                "data-listening": g ? `true` : void 0,
                children: g
                  ? O(n, !1)
                  : (0, H.jsxs)(H.Fragment, {
                      children: [
                        (0, H.jsx)(`span`, {
                          "data-testid": p.buttonActivation,
                          "data-button": n,
                          children: (0, H.jsx)(A, {
                            trigger: (0, H.jsx)(b, {
                              label: d(`buttons.activators.${f}`),
                              sizeTo: w,
                            }),
                            items: N.map((e) => ({
                              value: e,
                              label: d(`buttons.activators.${e}`),
                              testId: p.buttonActivationOption(e),
                            })),
                            selectedValue: f,
                            triggerDataValue: f,
                            onSelect: (e) => {
                              it(e) && e !== f && s(n, Ge(n, c, e));
                            },
                            "aria-label": d(`buttons.activatorFor`, { button: l }),
                          }),
                        }),
                        u
                          ? (0, H.jsx)(o, {
                              content: d(`buttons.paddleNotSentTooltip`),
                              children: (0, H.jsx)(`span`, {
                                className: B.disabledWrap,
                                children: (0, H.jsx)(i, {
                                  variant: `secondary`,
                                  disabled: !0,
                                  "data-testid": p.buttonChange,
                                  "data-button": n,
                                  children: d(`buttons.change`),
                                }),
                              }),
                            })
                          : O(n, !1),
                        (0, H.jsx)(i, {
                          variant: `ghost`,
                          disabled: !c,
                          onClick: () => s(n, null),
                          "aria-label": d(`buttons.restore`, { button: l }),
                          "data-testid": p.buttonRestore,
                          "data-button": n,
                          children: d(`buttons.restoreShort`),
                        }),
                      ],
                    }),
              }),
            }),
            g ? (0, H.jsx)(`div`, { className: B.panel, children: D(n, !1) }) : c && j(n, c),
          ],
        },
        n,
      );
    };
  return (0, H.jsxs)(`div`, {
    className: B.content,
    children: [
      (0, H.jsxs)(`div`, {
        className: B.intro,
        children: [
          (0, H.jsx)(a, {
            as: `p`,
            variant: `ui-sm`,
            color: `secondary`,
            children: d(`buttons.description`),
          }),
          r &&
            (0, H.jsx)(a, {
              as: `p`,
              variant: `ui-sm`,
              color: `secondary`,
              children: d(`buttons.jumpHint`),
            }),
        ],
      }),
      nt.map((e) =>
        (0, H.jsxs)(
          z.Fragment,
          {
            children: [
              (0, H.jsx)(l, {}),
              (0, H.jsxs)(`div`, {
                className: B.group,
                "data-testid": p.buttonGroup,
                "data-group": e.id,
                children: [
                  (0, H.jsx)(a, {
                    as: `h3`,
                    variant: `ui-md`,
                    color: `primary`,
                    className: B.groupHeader,
                    children: d(`buttons.groups.${e.id}`),
                  }),
                  e.id === `paddles` &&
                    C &&
                    r &&
                    (0, H.jsx)(n, {
                      status: `warning`,
                      "data-testid": p.paddlesNotReported,
                      children: d(`buttons.paddlesNotReported`, { pad: fe(r.id) }),
                    }),
                  e.buttons.map(M),
                ],
              }),
            ],
          },
          e.id,
        ),
      ),
    ],
  });
}
var W = {
  page: `_5Yen-OKY`,
  content: `Jl-Su3Zw`,
  tabs: `Z5uColpw`,
  dimmed: `V61OUn4n`,
  footer: `ZAAgtnGK`,
  top: `x9p3lrK3`,
  skeleton: `KLIBo2L3`,
  skeletonBlock: `_6YW-nmix`,
  skeletonCard: `cUjsVix1`,
  hint: `tc7HJl3z`,
  tabsHeader: `eb6l9Kt-`,
  stickContent: `_8Ksh5E73`,
  pinnedPreview: `_2FtZ5eWS`,
  triggerContent: `TuB84-Ps`,
  triggerGroup: `MKoUXWEA`,
  triggerHeading: `Mc4IavtR`,
  singleColumn: `bg6z-Q7-`,
  triggerPreview: `v-olHj4l`,
  triggerBarRow: `jdX1L6-n`,
  triggerBarValue: `_9ydnr5FS`,
  triggerBar: `ZqzhfiV3`,
  triggerFillRaw: `z34S-85T`,
  triggerFillOut: `O-OnQxhf`,
  triggerMark: `_4F3-9dTR`,
};
function ot({ statuses: e, running: t, enabled: n }) {
  let r = e.find((e) => e.profileActive === !0);
  return r
    ? (r.devices?.length ?? 0) > 0
      ? `live`
      : `live-no-controller`
    : e.length > 0
      ? `off`
      : t
        ? n
          ? `running-not-in-effect`
          : `off`
        : `not-running`;
}
function st(e, t) {
  let n = `:${t}`;
  for (let t of e) if (t.endsWith(n)) return !0;
  return !1;
}
var ct = { status: `MexLrFoA`, dot: `agHM1i87` },
  lt = {
    live: `green`,
    "live-no-controller": `amber`,
    off: `default`,
    "running-not-in-effect": `default`,
    "not-running": `default`,
  };
function ut(e, t, n) {
  return ot({ statuses: t, running: ye((t) => st(t.runningGames, e)), enabled: n });
}
function dt(e) {
  return e === `live` || e === `live-no-controller`;
}
function ft({ appName: e, game: t, statuses: n, enabled: r }) {
  let { t: i } = k(`controller`),
    a = ut(e, n, r),
    c = {
      live: i(`status.live`),
      "live-no-controller": i(`status.liveNoController`),
      off: i(`status.off`),
      "running-not-in-effect": i(`status.runningNotInEffect`),
      "not-running": i(`status.notRunning`),
    }[a],
    l = dt(a),
    u = (0, H.jsx)(`span`, {
      className: ct.status,
      "data-testid": E.controllerSettings.badge,
      "data-state": a,
      tabIndex: l ? 0 : void 0,
      children: (0, H.jsx)(s, {
        color: lt[a],
        size: `md`,
        icon: (0, H.jsx)(`span`, { className: ct.dot, "aria-hidden": `true` }),
        label: c,
      }),
    });
  return l
    ? (0, H.jsx)(o, {
        content: i(`status.notRunningInfo`, { game: t }),
        placement: `bottom`,
        children: u,
      })
    : u;
}
var pt = D(),
  mt = { anchor: `qqzNVLYo` },
  ht = 5e3;
function gt({ offer: e, appName: t, game: n, onUndo: r, onDismiss: i }) {
  let { t: a } = k(`controller`),
    o = we(t),
    s = Te((e) => (o ? e.catalog[o.itemId] : void 0)),
    [c, l] = (0, z.useState)(!1),
    u = (0, z.useRef)(i);
  return (
    (u.current = i),
    (0, z.useEffect)(() => {
      if (!e || c) return;
      let t = setTimeout(() => u.current(), ht);
      return () => clearTimeout(t);
    }, [e?.id, c]),
    !e || typeof document > `u`
      ? null
      : (0, pt.createPortal)(
          (0, H.jsx)(
            `div`,
            {
              className: mt.anchor,
              role: `status`,
              "aria-live": `polite`,
              "data-testid": E.controllerSettings.undoToast,
              onMouseEnter: () => l(!0),
              onMouseLeave: () => l(!1),
              onFocus: () => l(!0),
              onBlur: (e) => {
                e.currentTarget.contains(e.relatedTarget) || l(!1);
              },
              children: (0, H.jsx)(Se, {
                toast: {
                  id: `controller-undo-${e.id}`,
                  type: `info`,
                  message: e.message,
                  gameName: n,
                  titleLayout: `above`,
                  imageUrl: Ce(s)?.cdnUrl,
                  actionLabel: a(`page.undo`),
                  duration: ht,
                  createdAt: 0,
                },
                onAction: r,
                onRemove: i,
              }),
            },
            e.id,
          ),
          document.body,
        )
  );
}
function _t({ pad: e }) {
  let { t } = k(`controller`),
    { t: r } = k(`controllerPane`),
    { data: i } = g(),
    a = Fe(i?.devices ?? []);
  return e || !a
    ? null
    : (0, H.jsx)(n, {
        status: `warning`,
        role: `status`,
        "data-testid": E.controllerSettings.controllerStatus,
        children: t(`page.controllerStatus.unread`, { name: y(a, r) }),
      });
}
function vt({ rumble: e, onDrag: t, onSet: n, onCommit: r }) {
  let { t: i } = k(`controller`),
    a = L(),
    o = E.controllerSettings;
  return (0, H.jsx)(`div`, {
    className: W.singleColumn,
    children: (0, H.jsxs)(ee, {
      children: [
        (0, H.jsx)(m, {
          label: i(`rumble.enabled`),
          description: i(`rumble.enabledDescription`),
          children: ({ labelId: t, descriptionId: r }) =>
            (0, H.jsx)(c, {
              size: `lg`,
              checked: e.enabled,
              onChange: (t) => n({ ...e, enabled: t }),
              "aria-labelledby": t,
              "aria-describedby": r,
              "data-testid": o.rumbleSwitch,
            }),
        }),
        (0, H.jsx)(m, {
          label: i(`rumble.intensity`),
          description: i(`rumble.intensityDescription`),
          children: ({ labelId: n, descriptionId: i }) =>
            (0, H.jsx)(U, {
              onCommit: r,
              min: 0,
              max: 1,
              step: 0.05,
              value: e.intensity,
              valueLabel: a(e.intensity),
              parse: V,
              disabled: !e.enabled,
              onChange: (n) => t({ ...e, intensity: n }),
              "aria-labelledby": n,
              "aria-describedby": i,
              "data-testid": o.rumbleIntensity,
            }),
        }),
      ],
    }),
  });
}
var yt = { preview: (e, t) => [...v.all, `steamImport`, e, t] };
function bt(e, t, n) {
  return xe({
    queryKey: yt.preview(e, t),
    enabled: n,
    staleTime: 0,
    gcTime: 0,
    queryFn: async () => {
      let n = await Oe(
        De.controllerSettings({ action: `steamImportPreview`, productId: e, controllerType: t }),
      );
      if (!n.steamImport) throw Error(`controller_settings answered without steamImport`);
      return n.steamImport;
    },
  });
}
function xt(e) {
  let t = be();
  return ve({
    mutationFn: async (t) =>
      Oe(De.controllerSettings({ action: `steamImportApply`, productId: e, controllerType: t })),
    onSuccess: (e) => {
      t.setQueriesData({ queryKey: v.file }, (t) => S(t, e.file, e.titles, e.projectionFailed));
    },
    onError: (e) => {
      T(`warn`, `Controller.SteamImportFailed`, `Steam import apply failed`, {
        ...ge(e),
        context: { action: `steamImportApply` },
      });
    },
  });
}
var St = [`left`, `right`];
function Ct(e, t) {
  return e.area === t.area
    ? (e.area === `stick` && t.area === `stick`) || (e.area === `trigger` && t.area === `trigger`)
      ? e.side === t.side && e.field === t.field
      : e.area === `button` && t.area === `button`
        ? e.button === t.button
        : !0
    : !1;
}
function wt(e, t) {
  let n = e.filter((e) => Ct(e.target, t));
  return n.find((e) => e.status === `approximated`) ?? n.find((e) => e.status === `mapped`) ?? n[0];
}
function Tt(e, t) {
  if (e === t) return !0;
  if (
    typeof e != `object` ||
    typeof t != `object` ||
    e === null ||
    t === null ||
    Array.isArray(e) !== Array.isArray(t)
  )
    return !1;
  let n = Object.keys(e).filter((t) => e[t] !== void 0),
    r = Object.keys(t).filter((e) => t[e] !== void 0);
  return n.length === r.length && n.every((n) => Tt(e[n], t[n]));
}
function Et(e, t, n) {
  let r = [],
    i = (e, t, i, a) => {
      Tt(i.value, a.value) ||
        r.push({ key: e, target: t, current: i, imported: a, entry: wt(n, t) });
    };
  for (let n of St) {
    let r = e.sticks[n],
      a = t.sticks[n],
      o = (e) => ({ area: `stick`, side: n, field: e }),
      s = (e) => ({ kind: `percent`, value: e });
    i(`stick.${n}.inner`, o(`innerDeadzone`), s(r.innerDeadzone), s(a.innerDeadzone)),
      i(`stick.${n}.outer`, o(`outerDeadzone`), s(r.outerDeadzone), s(a.outerDeadzone)),
      i(
        `stick.${n}.shape`,
        o(`deadzoneShape`),
        { kind: `shape`, value: r.deadzoneShape },
        { kind: `shape`, value: a.deadzoneShape },
      ),
      i(
        `stick.${n}.output`,
        o(`outputMapping`),
        { kind: `output`, value: r.outputMapping },
        { kind: `output`, value: a.outputMapping },
      ),
      i(`stick.${n}.anti`, o(`antiDeadzone`), s(r.antiDeadzone), s(a.antiDeadzone)),
      i(
        `stick.${n}.curve`,
        o(`curve`),
        { kind: `curve`, value: { ...r.curve, style: `circular` } },
        { kind: `curve`, value: { ...a.curve, style: `circular` } },
      ),
      i(
        `stick.${n}.curveStyle`,
        o(`curveStyle`),
        { kind: `curveStyle`, value: r.curve.style },
        { kind: `curveStyle`, value: a.curve.style },
      ),
      i(
        `stick.${n}.invertX`,
        o(`invertX`),
        { kind: `toggle`, value: r.invertX },
        { kind: `toggle`, value: a.invertX },
      ),
      i(
        `stick.${n}.invertY`,
        o(`invertY`),
        { kind: `toggle`, value: r.invertY },
        { kind: `toggle`, value: a.invertY },
      );
  }
  for (let n of St) {
    let r = e.triggers[n],
      a = t.triggers[n],
      o = (e) => ({ area: `trigger`, side: n, field: e }),
      s = (e) => ({ kind: `percent`, value: e });
    i(
      `trigger.${n}.mode`,
      o(`mode`),
      { kind: `triggerMode`, value: r.mode },
      { kind: `triggerMode`, value: a.mode },
    ),
      i(`trigger.${n}.deadzone`, o(`deadzone`), s(r.deadzone), s(a.deadzone)),
      i(`trigger.${n}.max`, o(`maxThreshold`), s(r.maxThreshold), s(a.maxThreshold)),
      i(
        `trigger.${n}.digital`,
        o(`digitalThreshold`),
        s(r.digitalThreshold),
        s(a.digitalThreshold),
      );
  }
  for (let n of P) {
    let r = e.buttons[n],
      a = t.buttons[n];
    i(
      `button.${n}`,
      { area: `button`, button: n },
      { kind: `binding`, value: r },
      { kind: `binding`, value: a },
    );
  }
  return r;
}
function Dt(e) {
  return e.filter((e) => e.status === `skipped`);
}
function Ot(e) {
  return e.filter((e) => e.reason.code === `sendsItself`).length;
}
var G = {
  state: `_53UeWcds`,
  stateHead: `qgXfYjfM`,
  stateIcon: `OFe2VL4D`,
  stateText: `MykeGwcm`,
  checks: `wBI9krkW`,
  check: `strrhbjf`,
  checkStatus: `ND2IjHPj`,
  checkText: `rKS-pUkO`,
  checkOk: `re1XVTTO`,
  checkFailed: `SY9ogznv`,
  checkRunning: `Zh2gsUZ0`,
  steamImportSpin: `gi0WMxw-`,
  checkWaiting: `J4rmhxnl`,
  unreadable: `RyhZrFvd`,
  preview: `ntwHPFty`,
  section: `Fp25XlZN`,
  sectionHeader: `c-TK0lZ3`,
  sectionTitle: `Nke6osnc`,
  note: `VsxGj8zH`,
  counts: `cN4eOJY4`,
  countNumber: `xxVULqiS`,
  card: `daon2WH2`,
  cardDivider: `RJhLh0T0`,
  group: `_4mFQpkul`,
  groupLabel: `_4-wAiapQ`,
  change: `ThsDFmED`,
  changeFrom: `_-6PHokVG`,
  changeTo: `tHN7GiSU`,
  approximatedIcon: `JgEWySKD`,
  path: `hCIUFUaE`,
};
function kt({ id: e, x1: t, y1: n, x2: r, y2: i }) {
  return (0, H.jsx)(`defs`, {
    children: (0, H.jsxs)(`linearGradient`, {
      id: e,
      x1: t,
      y1: n,
      x2: r,
      y2: i,
      gradientUnits: `userSpaceOnUse`,
      children: [
        (0, H.jsx)(`stop`, { stopColor: `#DFBAF8` }),
        (0, H.jsx)(`stop`, { offset: `1`, stopColor: `#33BFFF` }),
      ],
    }),
  });
}
function At(e) {
  let t = (0, z.useId)();
  return (0, H.jsxs)(`svg`, {
    viewBox: `0 0 32 32`,
    fill: `none`,
    "aria-hidden": `true`,
    ...e,
    children: [
      (0, H.jsx)(`path`, {
        d: `M15.9766 2.66699C23.3531 2.66699 29.3331 8.63637 29.3333 16.0003C29.3333 23.3634 23.3532 29.3337 15.9766 29.3337C9.86246 29.3335 4.7117 25.2308 3.12629 19.6344L8.24608 21.7464C8.59292 23.4734 10.1233 24.7777 11.9531 24.7777C14.0376 24.7777 15.7331 23.0843 15.7331 21.0029C15.7331 20.9434 15.7314 20.8837 15.7292 20.8245L20.2695 17.5902C20.3073 17.5909 20.3459 17.5928 20.3841 17.5928C23.1615 17.5927 25.4204 15.3366 25.4206 12.5641C25.4206 9.79161 23.1616 7.53551 20.3841 7.53548C17.6066 7.53548 15.3476 9.7916 15.3476 12.5641V12.6292L12.1641 17.2347C12.0941 17.2309 12.0234 17.2295 11.9531 17.2295C11.1648 17.2295 10.432 17.472 9.82551 17.8857L2.66666 14.9313C3.21295 8.06803 8.96068 2.66722 15.9766 2.66699ZM10.9492 18.3493C11.6027 18.1033 12.3463 18.0923 13.0404 18.3805C13.7397 18.6718 14.2833 19.2179 14.5716 19.917C14.8605 20.6162 14.8588 21.3869 14.5677 22.085C13.9655 23.5267 12.3016 24.2099 10.8581 23.6097C10.1901 23.3313 9.68678 22.8257 9.39582 22.2217L11.0364 22.8988C12.1011 23.342 13.3248 22.8386 13.7682 21.7751C14.2116 20.7122 13.708 19.4918 12.6432 19.0485L10.9492 18.3493ZM20.3841 9.21256C22.2345 9.21259 23.7409 10.7166 23.7409 12.5641C23.7408 14.4113 22.2345 15.9144 20.3841 15.9144C18.5334 15.9144 17.0274 14.4113 17.0273 12.5641C17.0273 10.7166 18.5333 9.21256 20.3841 9.21256ZM20.3893 10.0407C18.9975 10.0408 17.8687 11.1675 17.8685 12.5576C17.8685 13.9475 18.9974 15.0744 20.3893 15.0745C21.7824 15.0745 22.9114 13.9476 22.9114 12.5576C22.9113 11.1674 21.7822 10.0407 20.3893 10.0407Z`,
        fill: `url(#${t})`,
      }),
      (0, H.jsx)(kt, { id: t, x1: `29.148`, y1: `2.667`, x2: `2.481`, y2: `29.334` }),
    ],
  });
}
function jt(e) {
  let t = (0, z.useId)();
  return (0, H.jsxs)(`svg`, {
    viewBox: `0 0 32 32`,
    fill: `none`,
    "aria-hidden": `true`,
    ...e,
    children: [
      (0, H.jsx)(`path`, {
        d: `M13.3776 5.32815C14.5206 3.27077 17.4793 3.27088 18.6224 5.32815L28.5573 23.2097C29.668 25.2091 28.222 27.6663 25.9349 27.6668H6.06511C3.77816 27.6662 2.3321 25.2091 3.44271 23.2097L13.3776 5.32815ZM16.8737 6.29951C16.4926 5.61391 15.5073 5.6138 15.1263 6.29951L5.19141 24.1811C4.82128 24.8474 5.30309 25.6662 6.06511 25.6668H25.9349C26.697 25.6663 27.1788 24.8474 26.8086 24.1811L16.8737 6.29951ZM16 21.3334C16.7364 21.3334 17.3333 21.9304 17.3333 22.6667C17.3333 23.4031 16.7364 24.0001 16 24.0001C15.2637 24 14.6667 23.4031 14.6667 22.6667C14.6667 21.9305 15.2638 21.3335 16 21.3334ZM16 11.3334C16.8849 11.3334 17.5693 12.109 17.4597 12.987L16.75 18.6719C16.7028 19.0499 16.3809 19.3334 16 19.3334C15.6192 19.3333 15.2986 19.0498 15.2513 18.6719L14.5404 12.987C14.4308 12.109 15.1152 11.3335 16 11.3334Z`,
        fill: `url(#${t})`,
      }),
      (0, H.jsx)(kt, { id: t, x1: `28.759`, y1: `3.785`, x2: `4.954`, y2: `29.58` }),
    ],
  });
}
function Mt(e) {
  return (0, H.jsx)(`svg`, {
    viewBox: `0 0 20 20`,
    fill: `currentColor`,
    "aria-hidden": `true`,
    ...e,
    children: (0, H.jsx)(`path`, {
      d: `M10 1.875C14.4873 1.875 18.125 5.51269 18.125 10C18.125 14.4873 14.4873 18.125 10 18.125C5.51269 18.125 1.875 14.4873 1.875 10C1.875 5.51269 5.51269 1.875 10 1.875ZM14.1919 7.05811C13.9478 6.81403 13.5522 6.81403 13.3081 7.05811L8.75 11.6162L6.69189 9.55811C6.44782 9.31403 6.05218 9.31403 5.80811 9.55811C5.56403 9.80218 5.56403 10.1978 5.80811 10.4419L8.75 13.3838L14.1919 7.94189C14.436 7.69782 14.436 7.30218 14.1919 7.05811Z`,
    }),
  });
}
function Nt(e) {
  return (0, H.jsx)(`svg`, {
    viewBox: `0 0 20 20`,
    fill: `currentColor`,
    "aria-hidden": `true`,
    ...e,
    children: (0, H.jsx)(`path`, {
      d: `M10.0008 14.375C10.3459 14.3751 10.6258 14.6549 10.6258 15V17.5C10.6258 17.8451 10.3459 18.1249 10.0008 18.125C9.65564 18.125 9.37582 17.8452 9.37582 17.5V15C9.37582 14.6548 9.65564 14.375 10.0008 14.375ZM6.55599 13.6784C6.7589 13.3992 7.14998 13.3372 7.4292 13.54C7.708 13.7429 7.77001 14.1333 7.56755 14.4124L6.09782 16.4347C5.89496 16.7139 5.50386 16.7759 5.22461 16.5731C4.94569 16.3701 4.88436 15.9798 5.08708 15.7007L6.55599 13.6784ZM12.5724 13.54C12.8517 13.3373 13.2428 13.3992 13.4457 13.6784L14.9146 15.6999C15.1174 15.9791 15.0553 16.3702 14.7762 16.5731C14.497 16.7758 14.1067 16.7139 13.9038 16.4347L12.4341 14.4124C12.2315 14.1333 12.2935 13.7429 12.5724 13.54ZM5.05127 10.9513C5.37949 10.8448 5.73239 11.0243 5.83903 11.3525C5.94546 11.6807 5.76509 12.0336 5.43701 12.1403L3.0607 12.9118C2.73248 13.0183 2.38043 12.8388 2.27376 12.5106C2.16715 12.1823 2.34671 11.8303 2.67496 11.7236L5.05127 10.9513ZM14.1626 11.3525C14.2693 11.0243 14.6221 10.8447 14.9504 10.9513L17.3267 11.7236C17.6548 11.8303 17.8344 12.1824 17.7279 12.5106C17.6213 12.8387 17.2691 13.0182 16.9409 12.9118L14.5646 12.1403C14.2364 12.0337 14.0561 11.6808 14.1626 11.3525ZM2.27376 7.48942C2.38042 7.16125 2.73251 6.98172 3.0607 7.08822L5.43701 7.8597C5.76508 7.96639 5.94545 8.31932 5.83903 8.64746C5.73239 8.97567 5.37949 9.15517 5.05127 9.04867L2.67496 8.27718C2.3467 8.17052 2.16714 7.81768 2.27376 7.48942ZM16.9409 7.08822C17.2691 6.98184 17.6213 7.16128 17.7279 7.48942C17.8344 7.81761 17.6548 8.17047 17.3267 8.27718L14.9504 9.04867C14.6221 9.15528 14.2693 8.97569 14.1626 8.64746C14.0561 8.31925 14.2364 7.96634 14.5646 7.8597L16.9409 7.08822ZM5.22542 3.42692C5.50466 3.22427 5.89499 3.2861 6.09782 3.56527L7.56755 5.58756C7.77001 5.86667 7.70802 6.25709 7.4292 6.45996C7.14998 6.66283 6.7589 6.6008 6.55599 6.32161L5.08708 4.30013C4.88418 4.02088 4.94617 3.62981 5.22542 3.42692ZM13.9038 3.56527C14.1067 3.28613 14.497 3.22417 14.7762 3.42692C15.0553 3.62981 15.1174 4.02092 14.9146 4.30013L13.4457 6.32161C13.2428 6.60083 12.8517 6.66275 12.5724 6.45996C12.2935 6.2571 12.2315 5.86672 12.4341 5.58756L13.9038 3.56527ZM10.0008 1.875C10.3459 1.8751 10.6258 2.15488 10.6258 2.5V5C10.6258 5.34512 10.3459 5.6249 10.0008 5.625C9.65564 5.625 9.37582 5.34518 9.37582 5V2.5C9.37582 2.15482 9.65564 1.875 10.0008 1.875Z`,
    }),
  });
}
var K = (e, t, n) => ({ id: e, state: t, note: n });
function Pt(e) {
  switch (e.kind) {
    case `loading`:
      return {
        icon: `steam`,
        title: `loading`,
        description: `loadingDescription`,
        checks: [
          K(`steam`, `running`, `checking`),
          K(`game`, `waiting`, `waiting`),
          K(`settings`, `waiting`, `waiting`),
        ],
        unreadable: 0,
        canRetry: !1,
      };
    case `error`:
      return {
        icon: `warning`,
        title: `loadError`,
        description: `loadErrorDescription`,
        checks: [
          K(`steam`, `waiting`, `notChecked`),
          K(`game`, `waiting`, `notChecked`),
          K(`settings`, `failed`, `couldntRead`),
        ],
        unreadable: 0,
        canRetry: !0,
      };
    case `notFound`: {
      let { steamFound: t, steamAppId: n, unreadable: r } = e.result,
        i = t ? K(`steam`, `ok`, `installed`) : K(`steam`, `failed`, `notInstalled`);
      return n === null
        ? {
            icon: `steam`,
            title: `notOnSteamTitle`,
            description: `notOnSteam`,
            checks: [
              i,
              K(`game`, `failed`, `noSteamVersion`),
              K(`settings`, `waiting`, `notChecked`),
            ],
            unreadable: 0,
            canRetry: !1,
          }
        : t
          ? {
              icon: `steam`,
              title: `notFoundTitle`,
              description: `notFound`,
              checks: [i, K(`game`, `ok`, `found`), K(`settings`, `failed`, `noneOnPc`)],
              unreadable: r,
              canRetry: !0,
            }
          : {
              icon: `steam`,
              title: `notFoundNoSteamTitle`,
              description: `notFoundNoSteam`,
              checks: [
                i,
                K(`game`, `waiting`, `notChecked`),
                K(`settings`, `waiting`, `notChecked`),
              ],
              unreadable: 0,
              canRetry: !0,
            };
    }
  }
}
var Ft = [`stickLeft`, `stickRight`, `triggers`, `buttons`, `config`];
function It(e) {
  switch (e.area) {
    case `stick`:
      return e.side === `left` ? `stickLeft` : `stickRight`;
    case `trigger`:
      return `triggers`;
    case `button`:
      return `buttons`;
    case `config`:
      return `config`;
  }
}
function Lt(e, t) {
  let n = new Map();
  for (let r of e) {
    let e = It(t(r)),
      i = n.get(e);
    i ? i.push(r) : n.set(e, [r]);
  }
  return Ft.flatMap((e) => {
    let t = n.get(e);
    return t ? [{ group: e, items: t }] : [];
  });
}
var Rt = {
  loading: E.controllerSettings.steamImportLoading,
  error: E.controllerSettings.steamImportError,
  notFound: E.controllerSettings.steamImportNotFound,
};
function zt({ state: e }) {
  switch (e) {
    case `ok`:
      return (0, H.jsx)(Mt, { width: 20, height: 20, className: G.checkOk });
    case `running`:
      return (0, H.jsx)(Nt, { width: 20, height: 20, className: G.checkRunning });
    case `failed`:
      return (0, H.jsx)(Ae, { width: 20, height: 20, className: G.checkFailed });
    case `waiting`:
      return (0, H.jsx)(`span`, { className: G.checkWaiting });
  }
}
function Bt({ check: e, game: t, unreadable: n }) {
  let { t: r } = k(`controllerImport`),
    i = e.state !== `waiting`;
  return (0, H.jsxs)(`li`, {
    className: G.check,
    "data-testid": E.controllerSettings.steamImportCheck,
    "data-check": e.id,
    "data-state": e.state,
    children: [
      (0, H.jsx)(`span`, {
        className: G.checkStatus,
        "aria-hidden": `true`,
        children: (0, H.jsx)(zt, { state: e.state }),
      }),
      (0, H.jsxs)(`span`, {
        className: G.checkText,
        children: [
          (0, H.jsx)(a, {
            as: `span`,
            variant: `ui-md`,
            color: i ? `primary` : `secondary`,
            children: r(`checks.${e.id}`, { game: t }),
          }),
          (0, H.jsx)(a, {
            as: `span`,
            variant: `ui-sm`,
            color: `secondary`,
            children: r(`checkStates.${e.note}`),
          }),
          n > 0 &&
            (0, H.jsx)(a, {
              as: `span`,
              variant: `ui-sm`,
              className: G.unreadable,
              children: r(`unreadable`, { count: n }),
            }),
        ],
      }),
    ],
  });
}
function Vt({ phase: e, game: t, onRetry: n }) {
  let { t: r } = k(`controllerImport`),
    o = Pt(e),
    s = o.icon === `warning` ? jt : At,
    c = o.checks.length - 1;
  return (0, H.jsxs)(`div`, {
    className: G.state,
    "data-testid": Rt[e.kind],
    "data-steam-found": e.kind === `notFound` ? String(e.result.steamFound) : void 0,
    "aria-busy": e.kind === `loading` || void 0,
    children: [
      (0, H.jsxs)(`div`, {
        className: G.stateHead,
        children: [
          (0, H.jsx)(`span`, {
            className: G.stateIcon,
            children: (0, H.jsx)(s, { width: 32, height: 32 }),
          }),
          (0, H.jsxs)(`div`, {
            className: G.stateText,
            children: [
              (0, H.jsx)(a, {
                as: `p`,
                variant: `ui-md`,
                weight: `medium`,
                color: `primary`,
                children: r(o.title, { game: t }),
              }),
              (0, H.jsx)(a, {
                as: `p`,
                variant: `ui-sm`,
                color: `secondary`,
                children: r(o.description, { game: t }),
              }),
            ],
          }),
        ],
      }),
      (0, H.jsx)(`ul`, {
        className: G.checks,
        children: o.checks.map((e, n) =>
          (0, H.jsx)(Bt, { check: e, game: t, unreadable: n === c ? o.unreadable : 0 }, e.id),
        ),
      }),
      (0, H.jsx)(i, {
        variant: `secondary`,
        size: `md`,
        disabled: !o.canRetry,
        onClick: n,
        "data-testid": E.controllerSettings.steamImportRetry,
        children: r(`retry`),
      }),
    ],
  });
}
var Ht = [
    `controller_xboxone`,
    `controller_xbox360`,
    `controller_ps4`,
    `controller_ps5`,
    `controller_switch_pro`,
    `controller_generic`,
  ],
  Ut = [
    `turbo`,
    `toggle`,
    `delay`,
    `long_press`,
    `double_press`,
    `start_press`,
    `release`,
    `chord`,
    `soft_press`,
  ];
function Wt(e, t) {
  return Ht.includes(t) ? e(`controllerTypes.${t}`) : e(`controllerTypes.other`, { type: t });
}
function Gt(e, t) {
  return t
    .split(`+`)
    .map((t) => (Ut.includes(t) ? e(`activators.${t}`) : e(`activators.other`, { activator: t })))
    .join(` + `);
}
function Kt(e, t, n) {
  switch (t.code) {
    case `curveByName`:
      return e(`reasons.curveByName`, { exponent: t.exponent });
    case `inputStyleUnsupported`:
      return e(`reasons.inputStyleUnsupported`, { mode: t.mode });
    case `macroActivator`:
      return e(`reasons.macroActivator`, { activator: Gt(e, t.activator) });
    case `unsupportedCommand`:
      return e(`reasons.unsupportedCommand`, { command: t.command });
    case `unsupportedKey`:
      return e(`reasons.unsupportedKey`, { key: t.key });
    case `actionSets`:
      return e(`reasons.actionSets`, { count: t.count });
    case `actionLayers`:
      return e(`reasons.actionLayers`, { count: t.count });
    case `modeShifts`:
      return e(`reasons.modeShifts`, { count: t.count });
    case `softPullWithAnalogOutput`:
      return e(`reasons.softPullWithAnalogOutput`, { game: n });
    default:
      return e(`reasons.${t.code}`);
  }
}
function qt(e, t, n, r, i) {
  switch (n.area) {
    case `stick`:
      return e(`fields.${n.field}`);
    case `trigger`:
      return e(`triggerRows.${n.side}.${n.field}`);
    case `button`:
      return I(t, n.button, r);
    case `config`:
      return i;
  }
}
function Jt(e) {
  let { t } = k(`controllerImport`),
    { t: n } = k(`controller`),
    { t: r } = k(`controllerButtons`),
    i = L();
  return (a) => {
    switch (a.kind) {
      case `percent`:
        return i(a.value);
      case `shape`:
        return n(`stick.shapes.${a.value}`);
      case `output`:
        return n(`stick.outputs.${a.value}`);
      case `curve`:
        return a.value.preset === `custom`
          ? t(`values.curveCustom`, { exponent: a.value.exponent.toFixed(1) })
          : n(`stick.curves.${a.value.preset}`);
      case `curveStyle`:
        return n(`stick.curveStyles.${a.value}`);
      case `toggle`:
        return a.value ? t(`values.on`) : t(`values.off`);
      case `triggerMode`:
        return n(`trigger.modes.${a.value}`);
      case `binding`: {
        let n = se(r, a.value, e),
          i = a.value?.activator?.kind;
        return i && i !== `regular`
          ? t(`values.bindingWithActivator`, {
              binding: n,
              activator: r(`buttons.activatorsInline.${i}`),
            })
          : n;
      }
    }
  };
}
function Yt(e) {
  if (e.current.kind !== `binding` || e.imported.kind !== `binding`) return null;
  let t = e.current.value?.activator?.kind ?? `regular`,
    n = e.imported.value?.activator?.kind ?? `regular`;
  return t !== `regular` && t !== n ? t : null;
}
function Xt({ items: e, targetOf: t, render: n }) {
  let { t: r } = k(`controllerImport`),
    i = new Map(e.map((e, t) => [e, t])),
    a = Lt(e, t);
  return (0, H.jsx)(`div`, {
    className: G.card,
    children: a.map(({ group: e, items: t }, a) =>
      (0, H.jsxs)(
        z.Fragment,
        {
          children: [
            a > 0 && (0, H.jsx)(`div`, { className: G.cardDivider, role: `presentation` }),
            (0, H.jsx)(Zt, {
              group: e,
              label: r(`groups.${e}`),
              children: t.map((e) => n(e, i.get(e) ?? 0)),
            }),
          ],
        },
        e,
      ),
    ),
  });
}
function Zt({ group: e, label: t, children: n }) {
  return (0, H.jsxs)(`section`, {
    className: G.group,
    "aria-label": t,
    "data-group": e,
    children: [
      (0, H.jsx)(a, {
        as: `h4`,
        variant: `eyebrow-sm`,
        color: `secondary`,
        className: G.groupLabel,
        children: t,
      }),
      n,
    ],
  });
}
function Qt({ changes: e, approximated: t, skipped: n }) {
  let r = (e, t) =>
    (0, H.jsx)(`li`, {
      children: (0, H.jsx)(je, {
        ns: `controllerImport`,
        i18nKey: e,
        count: t,
        components: { n: (0, H.jsx)(`span`, { className: G.countNumber }) },
      }),
    });
  return (0, H.jsxs)(`ul`, {
    className: G.counts,
    "data-testid": E.controllerSettings.steamImportSummary,
    children: [
      r(`countChanges`, e),
      t > 0 && r(`countApproximated`, t),
      n > 0 && r(`countSkipped`, n),
    ],
  });
}
function $t({ source: e, variants: t, game: n, onControllerType: r }) {
  let { t: i, i18n: o } = k(`controllerImport`),
    s = E.controllerSettings,
    c = e.origin === `template`,
    l = (0, z.useMemo)(
      () =>
        e.modifiedUnixMs > 0
          ? new Intl.DateTimeFormat(o.language, { dateStyle: `medium` }).format(
              new Date(e.modifiedUnixMs),
            )
          : null,
      [e.modifiedUnixMs, o.language],
    ),
    u = Wt(i, e.controllerType),
    d = c
      ? e.controllerType === `controller_generic`
        ? i(`layoutTemplateGeneric`)
        : i(`layoutTemplate`, { controller: u })
      : l
        ? i(`layoutYours`, { game: n, date: l })
        : i(`layoutYoursUndated`, { game: n });
  return (0, H.jsx)(m, {
    label: i(`layoutLabel`),
    description: d,
    info: c ? void 0 : (0, H.jsx)(`span`, { className: G.path, children: e.location }),
    infoPlacement: `bottom`,
    "data-testid": s.steamImportSource,
    "data-origin": e.origin,
    children: ({ labelId: n, descriptionId: o }) =>
      t.length > 1
        ? (0, H.jsx)(`span`, {
            "data-testid": s.steamImportVariant,
            children: (0, H.jsx)(A, {
              trigger: (0, H.jsx)(b, { label: u, fit: !0 }),
              items: t.map((e) => ({
                value: e.controllerType,
                label: Wt(i, e.controllerType),
                testId: `${s.steamImportVariantPrefix}-${e.controllerType}`,
              })),
              selectedValue: e.controllerType,
              onSelect: r,
              "aria-labelledby": n,
              "aria-describedby": o,
              align: `end`,
              triggerDataValue: e.controllerType,
            }),
          })
        : (0, H.jsx)(a, { as: `span`, variant: `ui-md`, color: `primary`, children: u }),
  });
}
function en({ row: e, format: t }) {
  return (0, H.jsxs)(`span`, {
    className: G.change,
    children: [
      (0, H.jsx)(`span`, { className: G.changeFrom, children: t(e.current) }),
      (0, H.jsx)(`span`, { className: G.changeFrom, "aria-hidden": `true`, children: `→` }),
      (0, H.jsx)(`span`, { className: G.changeTo, children: t(e.imported) }),
    ],
  });
}
function tn({ preview: e, game: t, playStation: r, applyFailed: i, onControllerType: o }) {
  let { t: s } = k(`controllerImport`),
    { t: c } = k(`controllerButtons`),
    l = r || e.source.playstation,
    u = Jt(l),
    d = E.controllerSettings,
    f = (0, z.useMemo)(() => Et(e.current, e.imported, e.report), [e]),
    p = (0, z.useMemo)(() => Dt(e.report), [e]),
    h = Ot(e.report),
    g = f.filter((e) => e.entry?.status === `approximated`).length,
    _ = (e) => {
      if (!e.entry) return;
      let n = Kt(s, e.entry.reason, t),
        r = Yt(e);
      return r
        ? s(`activatorRemovedReason`, { activator: c(`buttons.activators.${r}`), reason: n })
        : e.entry.status === `approximated`
          ? s(`approximatedReason`, { reason: n })
          : n;
    },
    v = h > 0 ? s(`sendsItself`, { count: h }) : null;
  return (0, H.jsxs)(`div`, {
    className: G.preview,
    children: [
      i &&
        (0, H.jsx)(n, {
          status: `critical`,
          "data-testid": d.steamImportApplyError,
          children: s(`applyError`),
        }),
      e.source.origin === `template` &&
        (0, H.jsx)(n, {
          status: `info`,
          title: s(`templateNoteTitle`),
          "data-testid": d.steamImportTemplateNote,
          children: s(`templateNoteBody`, { game: t }),
        }),
      (0, H.jsx)($t, { source: e.source, variants: e.variants, game: t, onControllerType: o }),
      (0, H.jsxs)(`section`, {
        className: G.section,
        "aria-labelledby": `steam-import-changes`,
        children: [
          (0, H.jsxs)(`div`, {
            className: G.sectionHeader,
            children: [
              (0, H.jsx)(a, {
                as: `h3`,
                variant: `ui-md`,
                color: `primary`,
                id: `steam-import-changes`,
                children: s(`changesHeading`),
              }),
              f.length === 0
                ? (0, H.jsx)(a, {
                    as: `span`,
                    variant: `ui-md`,
                    color: `secondary`,
                    children: s(`noChangesCount`),
                  })
                : (0, H.jsx)(Qt, { changes: f.length, approximated: g, skipped: p.length }),
            ],
          }),
          f.length === 0
            ? (0, H.jsx)(a, {
                as: `p`,
                variant: `ui-sm`,
                color: `secondary`,
                className: G.note,
                "data-testid": d.steamImportNoChanges,
                children: s(`noChanges`),
              })
            : (0, H.jsx)(Xt, {
                items: f,
                targetOf: (e) => e.target,
                render: (e) => {
                  let t = _(e),
                    n = qt(s, c, e.target, l, t ?? ``),
                    r = e.entry?.status === `approximated`;
                  return (0, H.jsx)(
                    m,
                    {
                      label: n,
                      description: e.target.area === `config` ? void 0 : t,
                      labelIcon: r
                        ? (0, H.jsx)(ke, { width: 20, height: 20, className: G.approximatedIcon })
                        : void 0,
                      "data-testid": d.steamImportDiffRow,
                      "data-key": e.key,
                      "data-status": e.entry?.status ?? `mapped`,
                      "data-activator-removed": Yt(e) ?? void 0,
                      children: (0, H.jsx)(en, { row: e, format: u }),
                    },
                    e.key,
                  );
                },
              }),
        ],
      }),
      p.length > 0 &&
        (0, H.jsxs)(`section`, {
          className: G.section,
          "aria-labelledby": `steam-import-skipped`,
          children: [
            (0, H.jsxs)(`div`, {
              className: G.sectionTitle,
              children: [
                (0, H.jsx)(a, {
                  as: `h3`,
                  variant: `ui-md`,
                  color: `primary`,
                  id: `steam-import-skipped`,
                  children: s(`skippedHeading`),
                }),
                (0, H.jsx)(a, {
                  as: `p`,
                  variant: `ui-sm`,
                  color: `secondary`,
                  className: G.note,
                  children: v ? `${s(`skippedDescription`)} ${v}` : s(`skippedDescription`),
                }),
              ],
            }),
            (0, H.jsx)(Xt, {
              items: p,
              targetOf: (e) => e.target,
              render: (e, n) => {
                let r = Kt(s, e.reason, t);
                return (0, H.jsx)(
                  m,
                  {
                    label: qt(s, c, e.target, l, r),
                    description: e.target.area === `config` ? void 0 : r,
                    "data-testid": d.steamImportSkippedRow,
                    "data-reason": e.reason.code,
                  },
                  n,
                );
              },
            }),
          ],
        }),
      p.length === 0 &&
        v &&
        (0, H.jsx)(a, {
          as: `p`,
          variant: `ui-sm`,
          color: `secondary`,
          className: G.note,
          children: v,
        }),
      (0, H.jsx)(a, {
        as: `p`,
        variant: `ui-sm`,
        color: `secondary`,
        className: G.note,
        children: s(`notSetNote`),
      }),
    ],
  });
}
function nn({
  state: e,
  game: t,
  playStation: n,
  applying: a,
  applyFailed: o,
  onCancel: s,
  onRetry: c,
  onControllerType: l,
  onApply: u,
}) {
  let { t: d } = k(`controllerImport`),
    f = E.controllerSettings,
    p = e.kind === `found` ? e.preview : null,
    m = p ? Et(p.current, p.imported, p.report).length : 0,
    h = p?.source.origin === `template`;
  return (0, H.jsx)(te, {
    title: d(`title`),
    onCancel: s,
    "data-testid": f.steamImportTakeover,
    footer: (0, H.jsxs)(r, {
      children: [
        (0, H.jsx)(i, {
          variant: `secondary`,
          size: `md`,
          onClick: s,
          "data-testid": f.steamImportCancel,
          children: d(p ? `cancel` : `close`),
        }),
        p &&
          (0, H.jsx)(i, {
            variant: h ? `secondary` : `primary`,
            size: `md`,
            disabled: m === 0,
            loading: a,
            onClick: () => u(m),
            "data-testid": f.steamImportApply,
            "data-template": h ? `true` : void 0,
            children: d(h ? `applyDefaults` : `apply`),
          }),
      ],
    }),
    children:
      e.kind === `found`
        ? (0, H.jsx)(tn, {
            preview: e.preview,
            game: t,
            playStation: n,
            applyFailed: o,
            onControllerType: l,
          })
        : (0, H.jsx)(Vt, { phase: e, game: t, onRetry: c }),
  });
}
function rn({ onClose: e, onApplied: t, productId: n, game: r, playStation: i }) {
  let [a, o] = (0, z.useState)(null),
    s = bt(n, a, !0),
    c = xt(n),
    l = s.isFetching && s.data?.outcome !== `found`,
    u;
  return (
    (u =
      s.isPending || l
        ? { kind: `loading` }
        : s.isError
          ? { kind: `error` }
          : s.data.outcome === `notFound`
            ? { kind: `notFound`, result: s.data }
            : { kind: `found`, preview: s.data }),
    (0, H.jsx)(nn, {
      state: u,
      game: r,
      playStation: i,
      applying: c.isPending,
      applyFailed: c.isError,
      onCancel: e,
      onRetry: () => void s.refetch(),
      onControllerType: (e) => {
        c.reset(), o(e);
      },
      onApply: (n) => {
        u.kind === `found` &&
          c.mutate(a ?? u.preview.source.controllerType, {
            onSuccess: () => {
              e(), t?.(n);
            },
          });
      },
    })
  );
}
var an = { linear: 1, aggressive: 0.6, relaxed: 1.6, wide: 2.2, extraWide: 3 },
  on = 0.3,
  q = (e, t, n) => Math.min(n, Math.max(t, e)),
  sn = (e) => (e > 0 ? 1 : e < 0 ? -1 : 0);
function cn(e) {
  return e.preset === `custom` ? q(e.exponent, on, 4) : an[e.preset];
}
function ln(e, t, n) {
  let r = n.invertX ? -e : e,
    i = n.invertY ? -t : t,
    a = n.innerDeadzone,
    o = n.outerDeadzone,
    s = (e) => q((e - a) / (o - a), 0, 1);
  if (n.deadzoneShape === `circle`) {
    let e = Math.hypot(r, i);
    if (e <= a) return [0, 0];
    let t = s(e) / e;
    (r *= t), (i *= t);
  } else if (n.deadzoneShape === `square`) {
    let e = Math.max(Math.abs(r), Math.abs(i));
    if (e <= a) return [0, 0];
    let t = s(e) / e;
    (r *= t), (i *= t);
  } else if (((r = sn(r) * s(Math.abs(r))), (i = sn(i) * s(Math.abs(i))), r === 0 && i === 0))
    return [0, 0];
  let c = cn(n.curve);
  if (n.curve.style === `circular`) {
    let e = Math.hypot(r, i);
    if (e > 0) {
      let t = Math.min(e, 1) ** c / e;
      (r *= t), (i *= t);
    }
  } else (r = sn(r) * Math.min(Math.abs(r), 1) ** c), (i = sn(i) * Math.min(Math.abs(i), 1) ** c);
  let l = n.antiDeadzone;
  {
    let e = Math.hypot(r, i);
    if (e > 0 && l > 0) {
      let t = (l + (1 - l) * Math.min(e, 1)) / e;
      (r *= t), (i *= t);
    }
  }
  if (n.outputMapping === `square`) {
    let e = Math.max(Math.abs(r), Math.abs(i));
    if (e > 0) {
      let t = Math.hypot(r, i) / e;
      (r *= t), (i *= t);
    }
  }
  return [q(r, -1, 1), q(i, -1, 1)];
}
function un(e, t) {
  let n = e > t.deadzone ? q((e - t.deadzone) / (t.maxThreshold - t.deadzone), 0, 1) : 0;
  return t.mode === `digital` && (n = +(e >= t.digitalThreshold)), n;
}
function dn(e) {
  let t = Math.SQRT1_2,
    [n, r] = ln(t, t, e);
  return Math.min(Math.abs(n), Math.abs(r));
}
var J = {
    card: `BAixn7-O`,
    svg: `sUtMK9Un`,
    accentStop: `dCxJkUdb`,
    grid: `MxMzF-ZT`,
    tick: `hxQ7yx9i`,
    tickMajor: `nvtAF1P6`,
    gate: `xv2chVg6`,
    reach: `PlJjQ93K`,
    deadzone: `ibjjTfTM`,
    outer: `sf0jdP39`,
    trail: `VUWBa6Bm`,
    link: `k1G2WSbp`,
    raw: `NizPnwZA`,
    out: `K-ZwizQ5`,
    readouts: `wuLpHU4Z`,
    figures: `n8YvBIam`,
    figure: `QgpxSB8O`,
    figureLabel: `_9PcCV7AV`,
    swatch: `VhBJASWB`,
    swatchRaw: `lkD3Hlsc`,
    swatchOut: `-yn6Palo`,
    number: `_4XZlZ-vd`,
    hint: `XXTplere`,
  },
  Y = 144,
  X = Y / 2,
  Z = 62,
  Q = (e) => X + e * Z,
  $ = (e) => X - e * Z,
  fn = Array.from({ length: 16 }, (e, t) => {
    let n = (t * Math.PI) / 8,
      r = t % 4 == 0,
      [i, a] = r ? [64, 70] : [64, 67];
    return {
      id: t,
      major: r,
      x1: X + i * Math.cos(n),
      y1: X - i * Math.sin(n),
      x2: X + a * Math.cos(n),
      y2: X - a * Math.sin(n),
    };
  }),
  pn = Z / Math.SQRT2;
function mn({ stick: e }) {
  let t = e.innerDeadzone;
  return t <= 0
    ? null
    : e.deadzoneShape === `circle`
      ? (0, H.jsx)(`circle`, { className: J.deadzone, cx: X, cy: X, r: t * Z })
      : e.deadzoneShape === `square`
        ? (0, H.jsx)(`rect`, {
            className: J.deadzone,
            x: Q(-t),
            y: $(t),
            width: 2 * t * Z,
            height: 2 * t * Z,
          })
        : (0, H.jsxs)(`g`, {
            className: J.deadzone,
            children: [
              (0, H.jsx)(`rect`, { x: Q(-1), y: $(t), width: 124, height: 2 * t * Z }),
              (0, H.jsx)(`rect`, { x: Q(-t), y: $(1), width: 2 * t * Z, height: 124 }),
            ],
          });
}
function hn({ stick: e }) {
  let t = e.outerDeadzone;
  return t >= 1
    ? null
    : e.deadzoneShape === `circle`
      ? (0, H.jsx)(`circle`, { className: J.outer, cx: X, cy: X, r: t * Z })
      : (0, H.jsx)(`rect`, {
          className: J.outer,
          x: Q(-t),
          y: $(t),
          width: 2 * t * Z,
          height: 2 * t * Z,
        });
}
function gn(e) {
  let t = [];
  for (let n = 0; n < 360; n += 3) {
    let r = (n * Math.PI) / 180,
      [i, a] = ln(Math.cos(r), Math.sin(r), e);
    t.push(`${Q(i).toFixed(2)},${$(a).toFixed(2)}`);
  }
  return `M${t.join(`L`)}Z`;
}
function _n({ side: e, stick: t, pad: n }) {
  let { t: r, i18n: i } = k(`controller`),
    o = (0, z.useId)().replace(/:/g, ``),
    s = (0, z.useRef)(null),
    [c, l] = (0, z.useState)([0.55, 0.55]),
    [u, d] = (0, z.useState)(!1),
    f = n !== null && !u,
    p = f ? (e === `left` ? n.left : n.right) : c,
    m = ln(p[0], p[1], t),
    h = (0, z.useRef)({ side: e, raw: 0 });
  if ((h.current.side !== e && (h.current = { side: e, raw: 0 }), f)) {
    let t = Math.min(1, Math.hypot(p[0], p[1]));
    t > h.current.raw && (h.current = { side: e, raw: t });
  }
  let g = h.current.raw,
    _ = Math.min(1, Math.hypot(...ln(g, 0, t))),
    v = me(m[0], m[1]),
    ee = (0, z.useMemo)(() => gn(t), [t]),
    y = dn(t),
    b = (0, z.useMemo)(
      () =>
        new Intl.NumberFormat(i.language, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          signDisplay: `exceptZero`,
        }),
      [i.language],
    ),
    x = (0, z.useMemo)(
      () => new Intl.NumberFormat(i.language, { style: `percent`, maximumFractionDigits: 0 }),
      [i.language],
    ),
    S = (e) => {
      let t = s.current?.getBoundingClientRect();
      if (!t) return;
      let n = ((e.clientX - t.left) / t.width) * Y,
        r = ((e.clientY - t.top) / t.height) * Y;
      (n = (n - X) / Z), (r = (X - r) / Z);
      let i = Math.hypot(n, r);
      i > 1 && ((n /= i), (r /= i)), l([n, r]);
    },
    te = r(e === `left` ? `side.leftStick` : `side.rightStick`),
    C = Q(p[0]),
    w = $(p[1]),
    T = Q(m[0]),
    D = $(m[1]);
  return (0, H.jsxs)(`div`, {
    className: J.card,
    "data-testid": E.controllerSettings.visualizer,
    "data-source": f ? `gamepad` : `pointer`,
    children: [
      (0, H.jsxs)(`svg`, {
        ref: s,
        className: J.svg,
        viewBox: `0 0 ${Y} ${Y}`,
        role: `img`,
        "aria-label": r(`visualizer.label`, { side: te }),
        onPointerDown: (e) => {
          e.currentTarget.setPointerCapture(e.pointerId), d(!0), S(e);
        },
        onPointerMove: (e) => {
          u && S(e);
        },
        onPointerUp: () => d(!1),
        onPointerCancel: () => d(!1),
        children: [
          (0, H.jsxs)(`defs`, {
            children: [
              (0, H.jsxs)(`radialGradient`, {
                id: `${o}-reach`,
                gradientUnits: `userSpaceOnUse`,
                cx: X,
                cy: X,
                r: Z,
                children: [
                  (0, H.jsx)(`stop`, { offset: `0`, className: J.accentStop, stopOpacity: 0 }),
                  (0, H.jsx)(`stop`, { offset: `1`, className: J.accentStop, stopOpacity: 0.22 }),
                ],
              }),
              (0, H.jsxs)(`radialGradient`, {
                id: `${o}-glow`,
                children: [
                  (0, H.jsx)(`stop`, { offset: `0`, className: J.accentStop, stopOpacity: 0.45 }),
                  (0, H.jsx)(`stop`, { offset: `1`, className: J.accentStop, stopOpacity: 0 }),
                ],
              }),
              (0, H.jsxs)(`linearGradient`, {
                id: `${o}-link`,
                gradientUnits: `userSpaceOnUse`,
                x1: X,
                y1: X,
                x2: C,
                y2: w,
                children: [
                  (0, H.jsx)(`stop`, { offset: `0`, className: J.accentStop, stopOpacity: 0 }),
                  (0, H.jsx)(`stop`, { offset: `1`, className: J.accentStop, stopOpacity: 0.85 }),
                ],
              }),
            ],
          }),
          (0, H.jsx)(`rect`, { className: J.grid, x: 0.5, y: 0.5, width: 143, height: 143 }),
          (0, H.jsx)(`line`, { className: J.grid, x1: 0, y1: X, x2: Y, y2: X }),
          (0, H.jsx)(`line`, { className: J.grid, x1: X, y1: 0, x2: X, y2: Y }),
          (0, H.jsx)(`line`, { className: J.grid, x1: X - pn, y1: X + pn, x2: X + pn, y2: X - pn }),
          fn.map((e) =>
            (0, H.jsx)(
              `line`,
              { className: e.major ? J.tickMajor : J.tick, x1: e.x1, y1: e.y1, x2: e.x2, y2: e.y2 },
              e.id,
            ),
          ),
          (0, H.jsx)(`circle`, { className: J.gate, cx: X, cy: X, r: Z }),
          (0, H.jsx)(`path`, { className: J.reach, d: ee, fill: `url(#${o}-reach)` }),
          (0, H.jsx)(hn, { stick: t }),
          (0, H.jsx)(mn, { stick: t }),
          v.map((e) =>
            (0, H.jsx)(
              `circle`,
              {
                className: `${J.trail} ${he.dot}`,
                cx: Q(e.x),
                cy: $(e.y),
                r: 2.5,
                style: { animationDuration: `${pe}ms` },
              },
              e.id,
            ),
          ),
          (0, H.jsx)(`line`, {
            className: J.link,
            x1: X,
            y1: X,
            x2: C,
            y2: w,
            stroke: `url(#${o}-link)`,
          }),
          (0, H.jsx)(`circle`, { cx: T, cy: D, r: 14, fill: `url(#${o}-glow)` }),
          (0, H.jsx)(`circle`, {
            className: J.raw,
            cx: C,
            cy: w,
            r: 6,
            "data-testid": E.controllerSettings.visualizerHandle,
          }),
          (0, H.jsx)(`circle`, { className: J.out, cx: T, cy: D, r: 5 }),
        ],
      }),
      (0, H.jsxs)(`div`, {
        className: J.readouts,
        children: [
          (0, H.jsxs)(`div`, {
            className: J.figures,
            children: [
              (0, H.jsxs)(`div`, {
                className: J.figure,
                children: [
                  (0, H.jsxs)(`span`, {
                    className: J.figureLabel,
                    children: [
                      (0, H.jsx)(`span`, {
                        className: `${J.swatch} ${J.swatchRaw}`,
                        "aria-hidden": `true`,
                      }),
                      (0, H.jsx)(a, {
                        as: `span`,
                        variant: `eyebrow-sm`,
                        color: `secondary`,
                        children: r(`visualizer.raw`),
                      }),
                    ],
                  }),
                  (0, H.jsxs)(a, {
                    as: `span`,
                    variant: `ui-md`,
                    className: J.number,
                    children: [R(b, p[0]), `, `, R(b, p[1])],
                  }),
                ],
              }),
              (0, H.jsxs)(`div`, {
                className: J.figure,
                children: [
                  (0, H.jsxs)(`span`, {
                    className: J.figureLabel,
                    children: [
                      (0, H.jsx)(`span`, {
                        className: `${J.swatch} ${J.swatchOut}`,
                        "aria-hidden": `true`,
                      }),
                      (0, H.jsx)(a, {
                        as: `span`,
                        variant: `eyebrow-sm`,
                        color: `secondary`,
                        children: r(`visualizer.output`),
                      }),
                    ],
                  }),
                  (0, H.jsxs)(a, {
                    as: `span`,
                    variant: `ui-md`,
                    className: J.number,
                    children: [R(b, m[0]), `, `, R(b, m[1])],
                  }),
                ],
              }),
              (0, H.jsxs)(`div`, {
                className: J.figure,
                title: r(`visualizer.diagonalReachDescription`),
                "data-testid": E.controllerSettings.diagonalReach,
                "data-reach": y.toFixed(3),
                children: [
                  (0, H.jsx)(`span`, {
                    className: J.figureLabel,
                    children: (0, H.jsx)(a, {
                      as: `span`,
                      variant: `eyebrow-sm`,
                      color: `secondary`,
                      children: r(`visualizer.diagonalReach`),
                    }),
                  }),
                  (0, H.jsx)(a, {
                    as: `span`,
                    variant: `ui-md`,
                    className: J.number,
                    children: x.format(y),
                  }),
                ],
              }),
            ],
          }),
          n
            ? (0, H.jsx)(a, {
                as: `p`,
                variant: `ui-sm`,
                color: `secondary`,
                className: J.hint,
                "data-testid": E.controllerSettings.furthestPush,
                "data-raw": g.toFixed(3),
                children: r(`visualizer.furthestHint`, { raw: x.format(g), out: x.format(_) }),
              })
            : (0, H.jsx)(a, {
                as: `p`,
                variant: `ui-sm`,
                color: `secondary`,
                className: J.hint,
                children: r(`visualizer.dragHint`),
              }),
        ],
      }),
    ],
  });
}
var vn = [`linear`, `aggressive`, `relaxed`, `wide`, `extraWide`, `custom`],
  yn = [`circle`, `cross`, `square`],
  bn = [`circular`, `perAxis`];
function xn({ side: e, stick: t, gameName: r, pad: o, onDrag: s, onSet: l, onCommit: d }) {
  let { t: f, i18n: p } = k(`controller`),
    h = L(),
    g = ne(t),
    _ = E.controllerSettings,
    v = new Intl.NumberFormat(p.language, { minimumFractionDigits: 1, maximumFractionDigits: 2 });
  return (0, H.jsxs)(`div`, {
    className: W.stickContent,
    children: [
      (0, H.jsx)(`div`, {
        className: W.pinnedPreview,
        children: (0, H.jsx)(_n, { side: e, stick: t, pad: o }),
      }),
      (0, H.jsx)(a, {
        as: `p`,
        variant: `ui-sm`,
        color: `secondary`,
        className: W.hint,
        "data-testid": _.gameDeadzoneHint,
        children: f(`stick.gameDeadzoneHint`, { game: r }),
      }),
      (0, H.jsxs)(ee, {
        children: [
          (0, H.jsx)(m, {
            label: f(`stick.preset`),
            description: f(`stick.presetDescription`),
            layout: `stacked`,
            "data-testid": _.presetDropdown,
            children: ({ labelId: e, descriptionId: n }) =>
              (0, H.jsx)(A, {
                trigger: (0, H.jsx)(b, { fit: !0, label: f(`stick.presets.${g ?? `custom`}`) }),
                items: j.map((e) => ({
                  value: e,
                  label: f(`stick.presets.${e}`),
                  testId: `${_.presetPrefix}-${e}`,
                })),
                selectedValue: g ?? void 0,
                triggerDataValue: g ?? `custom`,
                onSelect: (e) => l(re(t, e)),
                "aria-labelledby": e,
                "aria-describedby": n,
              }),
          }),
          (0, H.jsx)(m, {
            label: f(`stick.output`),
            description: f(`stick.outputDescription`),
            "data-output": t.outputMapping,
            children: ({ labelId: e, descriptionId: n }) =>
              (0, H.jsx)(c, {
                size: `lg`,
                checked: t.outputMapping === `square`,
                onChange: (e) => l({ ...t, outputMapping: e ? `square` : `native` }),
                "aria-labelledby": e,
                "aria-describedby": n,
                "data-testid": `${_.outputPrefix}-square`,
              }),
          }),
          (0, H.jsx)(m, {
            label: f(`stick.innerDeadzone`),
            description: f(`stick.innerDeadzoneDescription`),
            children: ({ labelId: e, descriptionId: n }) =>
              (0, H.jsx)(U, {
                onCommit: d,
                min: 0,
                max: 0.5,
                step: 0.01,
                value: t.innerDeadzone,
                valueLabel: h(t.innerDeadzone),
                parse: V,
                onChange: (e) =>
                  s({ ...t, innerDeadzone: e, outerDeadzone: Math.max(t.outerDeadzone, e + 0.05) }),
                "aria-labelledby": e,
                "aria-describedby": n,
                "data-testid": _.innerDeadzone,
              }),
          }),
          (0, H.jsx)(m, {
            label: f(`stick.outerDeadzone`),
            description: f(`stick.outerDeadzoneDescription`),
            children: ({ labelId: e, descriptionId: n }) =>
              (0, H.jsx)(U, {
                onCommit: d,
                min: 0.5,
                max: 1,
                step: 0.01,
                value: t.outerDeadzone,
                valueLabel: h(t.outerDeadzone),
                parse: V,
                onChange: (e) =>
                  s({ ...t, outerDeadzone: e, innerDeadzone: Math.min(t.innerDeadzone, e - 0.05) }),
                "aria-labelledby": e,
                "aria-describedby": n,
                "data-testid": _.outerDeadzone,
              }),
          }),
          (0, H.jsx)(m, {
            label: f(`stick.shape`),
            description: f(`stick.shapeDescription`),
            layout: `stacked`,
            children: (0, H.jsx)(u, {
              variant: `segmented`,
              ariaLabel: f(`stick.shape`),
              testIdPrefix: _.shapePrefix,
              value: t.deadzoneShape,
              items: yn.map((e) => ({ id: e, label: f(`stick.shapes.${e}`) })),
              onChange: (e) => l({ ...t, deadzoneShape: e }),
            }),
          }),
          t.deadzoneShape === `square` &&
            t.outputMapping !== `square` &&
            (0, H.jsx)(n, {
              status: `info`,
              title: f(`stick.shapeSquareWarning`),
              "data-testid": _.shapeSquareWarning,
              actions: (0, H.jsx)(i, {
                variant: `secondary`,
                size: `sm`,
                onClick: () => l({ ...t, outputMapping: `square` }),
                "data-testid": _.shapeSquareFix,
                children: f(`stick.turnOnSquareOutput`),
              }),
              children: null,
            }),
          (0, H.jsx)(m, {
            label: f(`stick.antiDeadzone`),
            description: f(`stick.antiDeadzoneDescription`),
            children: ({ labelId: e, descriptionId: n }) =>
              (0, H.jsx)(U, {
                onCommit: d,
                min: 0,
                max: 0.5,
                step: 0.01,
                value: t.antiDeadzone,
                valueLabel: h(t.antiDeadzone),
                parse: V,
                onChange: (e) => s({ ...t, antiDeadzone: e }),
                "aria-labelledby": e,
                "aria-describedby": n,
                "data-testid": _.antiDeadzone,
              }),
          }),
          (0, H.jsx)(m, {
            label: f(`stick.curve`),
            description: f(`stick.curveDescription`),
            "data-testid": _.curveDropdown,
            children: ({ labelId: e, descriptionId: n }) =>
              (0, H.jsx)(A, {
                trigger: (0, H.jsx)(b, { fit: !0, label: f(`stick.curves.${t.curve.preset}`) }),
                align: `end`,
                items: vn.map((e) => ({ value: e, label: f(`stick.curves.${e}`) })),
                selectedValue: t.curve.preset,
                onSelect: (e) => l({ ...t, curve: { ...t.curve, preset: e } }),
                "aria-labelledby": e,
                "aria-describedby": n,
              }),
          }),
          t.curve.preset === `custom` &&
            (0, H.jsx)(m, {
              label: f(`stick.exponent`),
              description: f(`stick.exponentDescription`),
              children: ({ labelId: e, descriptionId: n }) =>
                (0, H.jsx)(U, {
                  onCommit: d,
                  min: 0.3,
                  max: 4,
                  step: 0.05,
                  value: t.curve.exponent,
                  valueLabel: v.format(t.curve.exponent),
                  onChange: (e) => s({ ...t, curve: { ...t.curve, exponent: e } }),
                  "aria-labelledby": e,
                  "aria-describedby": n,
                  "data-testid": _.curveExponent,
                }),
            }),
          t.curve.preset !== `linear` &&
            (0, H.jsx)(m, {
              label: f(`stick.curveStyle`),
              description: f(`stick.curveStyleDescription`),
              children: (0, H.jsx)(u, {
                variant: `segmented`,
                ariaLabel: f(`stick.curveStyle`),
                testIdPrefix: _.curveStylePrefix,
                value: t.curve.style,
                items: bn.map((e) => ({ id: e, label: f(`stick.curveStyles.${e}`) })),
                onChange: (e) => l({ ...t, curve: { ...t.curve, style: e } }),
              }),
            }),
          (0, H.jsx)(m, {
            label: f(`stick.invertX`),
            children: ({ labelId: e }) =>
              (0, H.jsx)(c, {
                size: `lg`,
                checked: t.invertX,
                onChange: (e) => l({ ...t, invertX: e }),
                "aria-labelledby": e,
                "data-testid": _.invertX,
              }),
          }),
          (0, H.jsx)(m, {
            label: f(`stick.invertY`),
            children: ({ labelId: e }) =>
              (0, H.jsx)(c, {
                size: `lg`,
                checked: t.invertY,
                onChange: (e) => l({ ...t, invertY: e }),
                "aria-labelledby": e,
                "data-testid": _.invertY,
              }),
          }),
        ],
      }),
    ],
  });
}
var Sn = [`analog`, `digital`];
function Cn({ side: e, trigger: t, pad: n }) {
  let { t: r } = k(`controller`),
    i = L(),
    o = (0, z.useRef)(null),
    [s, c] = (0, z.useState)(0.6),
    [l, u] = (0, z.useState)(!1),
    d = n && !l ? (e === `left` ? n.leftTrigger : n.rightTrigger) : s,
    f = un(d, t),
    p = (e) => {
      let t = o.current?.getBoundingClientRect();
      t && t.width !== 0 && c(Math.min(1, Math.max(0, (e.clientX - t.left) / t.width)));
    },
    m = t.mode === `digital` ? [t.digitalThreshold] : [t.deadzone, t.maxThreshold];
  return (0, H.jsx)(`div`, {
    className: W.triggerPreview,
    "data-testid": E.controllerSettings.triggerPreview,
    "data-side": e,
    children: [
      { label: r(`trigger.preview`), value: d, accent: !1 },
      { label: r(`trigger.previewOutput`), value: f, accent: !0 },
    ].map((e) =>
      (0, H.jsxs)(
        `div`,
        {
          className: W.triggerBarRow,
          children: [
            (0, H.jsx)(a, { as: `span`, variant: `ui-sm`, color: `secondary`, children: e.label }),
            (0, H.jsxs)(`div`, {
              ref: e.accent ? void 0 : o,
              className: W.triggerBar,
              onPointerDown: e.accent
                ? void 0
                : (e) => {
                    e.currentTarget.setPointerCapture(e.pointerId), u(!0), p(e);
                  },
              onPointerMove: e.accent ? void 0 : (e) => l && p(e),
              onPointerUp: e.accent ? void 0 : () => u(!1),
              children: [
                (0, H.jsx)(`div`, {
                  className: e.accent ? W.triggerFillOut : W.triggerFillRaw,
                  style: { width: `${e.value * 100}%` },
                }),
                !e.accent &&
                  m.map((e) =>
                    (0, H.jsx)(
                      `span`,
                      {
                        className: W.triggerMark,
                        style: {
                          insetInlineStart: `clamp(0px, calc(${e * 100}% - 1px), calc(100% - 2px))`,
                        },
                      },
                      e,
                    ),
                  ),
              ],
            }),
            (0, H.jsx)(a, {
              as: `span`,
              variant: `ui-sm`,
              className: W.triggerBarValue,
              children: i(e.value),
            }),
          ],
        },
        e.label,
      ),
    ),
  });
}
function wn({ side: e, trigger: t, pad: n, onDrag: r, onSet: i, onCommit: o }) {
  let { t: s } = k(`controller`),
    c = L(),
    l = E.controllerSettings,
    d = (0, z.useId)();
  return (0, H.jsxs)(`section`, {
    className: W.triggerGroup,
    "data-testid": l.triggerGroup,
    "data-side": e,
    "aria-labelledby": d,
    children: [
      (0, H.jsx)(a, {
        as: `h3`,
        variant: `ui-md`,
        color: `primary`,
        id: d,
        className: W.triggerHeading,
        children: s(e === `left` ? `side.leftTrigger` : `side.rightTrigger`),
      }),
      (0, H.jsx)(Cn, { side: e, trigger: t, pad: n }),
      (0, H.jsx)(m, {
        label: s(`trigger.mode`),
        description: s(`trigger.modeDescription`),
        children: (0, H.jsx)(u, {
          variant: `segmented`,
          ariaLabel: s(`trigger.mode`),
          testIdPrefix: l.triggerModePrefix,
          value: t.mode,
          items: Sn.map((e) => ({ id: e, label: s(`trigger.modes.${e}`) })),
          onChange: (e) => i({ ...t, mode: e }),
        }),
      }),
      t.mode === `analog`
        ? (0, H.jsxs)(H.Fragment, {
            children: [
              (0, H.jsx)(m, {
                label: s(`trigger.deadzone`),
                description: s(`trigger.deadzoneDescription`),
                children: ({ labelId: e, descriptionId: n }) =>
                  (0, H.jsx)(U, {
                    onCommit: o,
                    min: 0,
                    max: 0.5,
                    step: 0.01,
                    value: t.deadzone,
                    valueLabel: c(t.deadzone),
                    parse: V,
                    onChange: (e) =>
                      r({ ...t, deadzone: e, maxThreshold: Math.max(t.maxThreshold, e + 0.05) }),
                    "aria-labelledby": e,
                    "aria-describedby": n,
                    "data-testid": l.triggerDeadzone,
                  }),
              }),
              (0, H.jsx)(m, {
                label: s(`trigger.maxThreshold`),
                description: s(`trigger.maxThresholdDescription`),
                children: ({ labelId: e, descriptionId: n }) =>
                  (0, H.jsx)(U, {
                    onCommit: o,
                    min: 0.5,
                    max: 1,
                    step: 0.01,
                    value: t.maxThreshold,
                    valueLabel: c(t.maxThreshold),
                    parse: V,
                    onChange: (e) =>
                      r({ ...t, maxThreshold: e, deadzone: Math.min(t.deadzone, e - 0.05) }),
                    "aria-labelledby": e,
                    "aria-describedby": n,
                    "data-testid": l.triggerMaxThreshold,
                  }),
              }),
            ],
          })
        : (0, H.jsx)(m, {
            label: s(`trigger.digitalThreshold`),
            description: s(`trigger.digitalThresholdDescription`),
            children: ({ labelId: e, descriptionId: n }) =>
              (0, H.jsx)(U, {
                onCommit: o,
                min: 0.05,
                max: 0.95,
                step: 0.01,
                value: t.digitalThreshold,
                valueLabel: c(t.digitalThreshold),
                parse: V,
                onChange: (e) => r({ ...t, digitalThreshold: e }),
                "aria-labelledby": e,
                "aria-describedby": n,
                "data-testid": l.triggerDigitalThreshold,
              }),
          }),
    ],
  });
}
function Tn(e, t, n) {
  let r = ye((t) => st(t.runningGames, e)),
    i = Me(),
    a = we(e),
    o = (0, z.useRef)(!1);
  (0, z.useEffect)(() => {
    n === void 0 ||
      o.current ||
      ((o.current = !0),
      O(`User.ControllerGamePageVisited`, {
        ...(a ? _e(a) : { app_name: e }),
        surface: t,
        controller_settings_enabled: n,
        game_running: r,
        controller_feature: i,
      }));
  }, [e, a, t, n, r, i]);
}
var En = [];
function Dn({
  productId: e,
  name: t,
  game: n,
  edit: r,
  editSoon: i,
  flush: a,
  pad: o,
  playStation: s,
}) {
  let { t: c } = k(`controller`),
    [l, u] = (0, z.useState)(`leftStick`),
    f = E.controllerSettings,
    { profile: p } = n,
    m = (n) =>
      (0, H.jsx)(
        xn,
        {
          side: n,
          stick: p.sticks[n],
          gameName: t,
          pad: o,
          onDrag: (t) => i(`stick:${n}`, { action: `setStick`, productId: e, side: n, stick: t }),
          onSet: (t) => r({ action: `setStick`, productId: e, side: n, stick: t }),
          onCommit: () => a(`stick:${n}`),
        },
        n,
      );
  return (0, H.jsx)(d, {
    ariaLabel: c(`tabs.label`),
    testIdPrefix: f.tabPrefix,
    value: l,
    onChange: u,
    divider: !0,
    className: W.tabs,
    headerClassName: W.tabsHeader,
    tabs: [
      { id: `leftStick`, label: c(`side.leftStick`), content: m(`left`) },
      { id: `rightStick`, label: c(`side.rightStick`), content: m(`right`) },
      {
        id: `triggers`,
        label: c(`tabs.triggers`),
        content: (0, H.jsx)(`div`, {
          className: W.triggerContent,
          children: [`left`, `right`].map((t) =>
            (0, H.jsx)(
              wn,
              {
                side: t,
                trigger: p.triggers[t],
                pad: o,
                onDrag: (n) =>
                  i(`trigger:${t}`, { action: `setTrigger`, productId: e, side: t, trigger: n }),
                onSet: (n) => r({ action: `setTrigger`, productId: e, side: t, trigger: n }),
                onCommit: () => a(`trigger:${t}`),
              },
              t,
            ),
          ),
        }),
      },
      {
        id: `buttons`,
        label: c(`tabs.buttons`),
        content: (0, H.jsx)(at, {
          buttons: p.buttons,
          playStation: s,
          pad: o,
          onSet: (t, n) => r({ action: `setButton`, productId: e, button: t, binding: n }),
          onDrag: (t, n) =>
            i(`button:${t}`, { action: `setButton`, productId: e, button: t, binding: n }),
          onCommit: (e) => a(`button:${e}`),
        }),
      },
      {
        id: `rumble`,
        label: c(`tabs.rumble`),
        content: (0, H.jsx)(vt, {
          rumble: p.rumble,
          onDrag: (t) => i(`rumble`, { action: `setRumble`, productId: e, rumble: t }),
          onSet: (t) => r({ action: `setRumble`, productId: e, rumble: t }),
          onCommit: () => a(`rumble`),
        }),
      },
    ],
  });
}
function On() {
  return (0, H.jsxs)(`div`, {
    className: W.skeleton,
    "data-testid": E.controllerSettings.pageSkeleton,
    "aria-busy": `true`,
    children: [
      (0, H.jsx)(t, { className: W.skeletonBlock, size: 40 }),
      (0, H.jsx)(t, { className: W.skeletonBlock, size: 40 }),
      (0, H.jsx)(t, { className: W.skeletonBlock, size: 40 }),
      (0, H.jsx)(t, { className: [W.skeletonBlock, W.skeletonCard].join(` `), size: 240 }),
    ],
  });
}
function kn({ target: e, parentLabel: t, onBack: r }) {
  let { t: a } = k([`controller`, `controllerImport`]),
    { appName: o, displayName: s } = e,
    {
      productId: u,
      game: d,
      isLoading: f,
      isError: h,
      retry: g,
      edit: v,
      editSoon: y,
      flush: b,
      titles: S,
      projectionFailed: te,
    } = p({ appName: o, displayName: s ?? o }),
    C = u ?? ``;
  Tn(o, e.surface, d?.enabled);
  let { data: w = En } = _(u),
    [T, D] = (0, z.useState)(!1),
    [O, A] = (0, z.useState)(!1);
  de();
  let j = oe(),
    M = ce({ allowed: j ?? [] }),
    ne = Le(M),
    N = le(),
    re = N.length > 0;
  Pe(N, j);
  let P = E.controllerSettings,
    [F, ae] = (0, z.useState)(null),
    se = (0, z.useRef)(0),
    I = d?.displayName || s || o,
    ue = S?.[C],
    fe = (0, z.useRef)(d);
  fe.current = d;
  let L = (0, z.useRef)(void 0),
    pe = (0, z.useCallback)((e) => {
      let t = fe.current;
      t && ie(t, e) && A(!0);
    }, []),
    me = (0, z.useCallback)(
      (e) => {
        pe(e), e.action === `setGameFlags` && A(!1), v(e);
      },
      [pe, v],
    ),
    R = (0, z.useCallback)(
      (e, t) => {
        pe(t), y(e, t);
      },
      [pe, y],
    ),
    he = (0, z.useCallback)((e, t, n) => {
      t && ((se.current += 1), ae({ id: se.current, message: e, before: t, autoTurnedOn: n }));
    }, []),
    ge = (0, z.useCallback)(() => {
      F && (v(Re(C, F.before, fe.current, F.autoTurnedOn)), F.autoTurnedOn && A(!1), ae(null));
    }, [F, v, C]),
    _e = (e) => !!e && ie(e, { action: `setProfile`, productId: C, profile: e.profile });
  return (0, H.jsxs)(`div`, {
    className: W.page,
    "data-testid": P.page,
    "data-app-name": o,
    children: [
      (0, H.jsx)(x, {
        title: I,
        parentLabel: t,
        onBack: r,
        leading: (0, H.jsx)(Ee, { appName: o }),
        status:
          d && !h
            ? (0, H.jsx)(ft, { appName: o, game: I, statuses: w, enabled: d.enabled })
            : void 0,
        children: h
          ? (0, H.jsx)(n, {
              status: `critical`,
              role: `alert`,
              link: { label: a(`page.tryAgain`), onClick: g, testId: P.loadRetry },
              "data-testid": P.loadError,
              children: a(`page.loadError`),
            })
          : f || !d
            ? (0, H.jsx)(On, {})
            : (0, H.jsxs)(`div`, {
                className: W.content,
                children: [
                  (0, H.jsxs)(`div`, {
                    className: W.top,
                    children: [
                      (0, H.jsx)(_t, { pad: M }),
                      te &&
                        (0, H.jsx)(n, {
                          status: `warning`,
                          role: `status`,
                          "data-testid": P.projectionNotice,
                          children: a(`page.projectionNotice`, { game: I }),
                        }),
                      j !== void 0 &&
                        !M &&
                        (j.length === 0 || re) &&
                        (0, H.jsx)(n, {
                          status: `warning`,
                          link: {
                            label: a(`page.openControllerSetup`),
                            onClick: r,
                            testId: P.openControllerSetup,
                          },
                          "data-testid": P.unconfiguredPad,
                          "data-reason": j.length === 0 ? `none-set-up` : `unconfigured-connected`,
                          children:
                            j.length === 0
                              ? a(`page.noControllerSetUp`, { game: I })
                              : a(`page.unconfiguredPad`, { game: I }),
                        }),
                      O &&
                        d.enabled &&
                        (0, H.jsx)(n, {
                          status: `info`,
                          onDismiss: () => A(!1),
                          dismissLabel: a(`page.dismiss`),
                          "data-testid": P.autoEnabledNote,
                          children: a(`game.autoEnabled`, { game: I }),
                        }),
                      (0, H.jsxs)(ee, {
                        children: [
                          (0, H.jsx)(m, {
                            label: a(`game.enabled`, { game: I }),
                            description: a(`game.enabledDescription`, { game: I }),
                            info: a(`game.enabledInfo`, { game: I }),
                            children: ({ labelId: e, descriptionId: t }) =>
                              (0, H.jsx)(c, {
                                size: `lg`,
                                "data-auto-enabled": O && d.enabled ? `true` : void 0,
                                checked: d.enabled,
                                onChange: (e) =>
                                  me({ action: `setGameFlags`, productId: C, enabled: e }),
                                "aria-labelledby": e,
                                "aria-describedby": t,
                                "data-testid": P.enabledSwitch,
                              }),
                          }),
                          ue?.steamImportAvailable &&
                            (0, H.jsx)(m, {
                              label: a(`controllerImport:rowLabel`),
                              description: a(`controllerImport:rowDescription`, { game: I }),
                              children: ({ descriptionId: e }) =>
                                (0, H.jsx)(i, {
                                  variant: `secondary`,
                                  "aria-describedby": e,
                                  onClick: () => {
                                    (L.current = d), D(!0);
                                  },
                                  "data-testid": P.steamImportOpen,
                                  children: a(`controllerImport:open`),
                                }),
                            }),
                        ],
                      }),
                    ],
                  }),
                  (0, H.jsx)(`div`, {
                    className: d.enabled ? void 0 : W.dimmed,
                    children: (0, H.jsx)(Dn, {
                      productId: C,
                      name: I,
                      game: d,
                      edit: me,
                      editSoon: R,
                      flush: b,
                      pad: M,
                      playStation: ne,
                    }),
                  }),
                  (0, H.jsxs)(`div`, {
                    className: W.footer,
                    children: [
                      (0, H.jsx)(l, {}),
                      (0, H.jsx)(`div`, {
                        children: (0, H.jsx)(i, {
                          variant: `secondary`,
                          onClick: () => {
                            let e = d;
                            v({ action: `resetProfile`, productId: C }),
                              he(a(`page.resetDone`, { game: I }), e, !1);
                          },
                          "data-testid": P.resetButton,
                          children: a(`page.resetAll`),
                        }),
                      }),
                    ],
                  }),
                ],
              }),
      }),
      T &&
        (0, H.jsx)(rn, {
          onClose: () => D(!1),
          productId: C,
          game: I,
          playStation: ne,
          onApplied: (e) => {
            let t = L.current,
              n = _e(t);
            n && A(!0), he(a(`controllerImport:appliedToast`, { count: e }), t, n);
          },
        }),
      (0, H.jsx)(gt, { offer: F, appName: o, game: I, onUndo: ge, onDismiss: () => ae(null) }),
    ],
  });
}
export { kn as default };
//# sourceMappingURL=settingsPaneControllerGame.js.map
