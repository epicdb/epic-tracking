import { r as e } from "./rolldown-runtime.js";
import { C as t, S as n, l as r, n as i, r as a } from "./global.js";
import {
  A as o,
  B as s,
  C as c,
  D as l,
  Et as u,
  F as d,
  Ft as f,
  G as p,
  Gt as m,
  H as h,
  I as g,
  Nt as _,
  Q as v,
  Rt as y,
  V as b,
  Wt as x,
  Xt as S,
  Yt as C,
  Zt as w,
  _ as T,
  _t as E,
  bt as D,
  c as O,
  et as k,
  ft as A,
  it as ee,
  k as j,
  m as M,
  n as N,
  ot as te,
  pt as ne,
  r as re,
  vt as P,
  w as ie,
  wt as ae,
  x as oe,
  zt as se,
} from "./icons.js";
import { B as ce, E as le, r as ue } from "./EdsViewModeSelect.js";
import { t as de } from "./useOverlayRegion.js";
var F = e(t(), 1),
  fe = { skeleton: `_0toeyjks`, edsSkeletonPulse: `Wt6pYsEE` },
  I = n(),
  pe = (0, F.forwardRef)(function ({ sizeVar: e, size: t, className: n, style: r, ...i }, a) {
    let o = e ?? (t === void 0 ? void 0 : `${t}px`),
      s = { ...r };
    return (
      o !== void 0 && ((s[`--eds-skeleton-height`] = o), (s[`--eds-skeleton-width`] = o)),
      (0, I.jsx)(`div`, { ref: a, className: w(fe.skeleton, n), style: s, ...i })
    );
  }),
  L = {
    stack: `G4R7SgkC`,
    row: `_7L5n16Sk`,
    column: `bWveaMPd`,
    rowReverse: `jZxoWgtl`,
    columnReverse: `R-AF95Q-`,
    alignStart: `_5prrAkga`,
    alignCenter: `phfMIe91`,
    alignEnd: `MFmQhd-B`,
    alignStretch: `-IXsiEPd`,
    alignBaseline: `Y-WnE0Tq`,
    justifyStart: `_0I0HimZW`,
    justifyCenter: `NenvdxDb`,
    justifyEnd: `qBS70JyB`,
    justifyBetween: `a4iYOYXa`,
    justifyAround: `_0RPXwbOU`,
    justifyEvenly: `G4hrn-Ac`,
    wrap: `rzokXKjR`,
    fullWidth: `ZuOe9vsP`,
    fullHeight: `UceghXb-`,
    gap0: `-BZGnNQv`,
    gap2: `AeCBfvw-`,
    gap4: `_48hWkYxJ`,
    gap6: `VTuPt0t8`,
    gap8: `j9GtEDQ3`,
    gap10: `kfereXNv`,
    gap12: `IHrEgGQK`,
    gap16: `c6VAc-EZ`,
    gap20: `Tm4b8t46`,
    gap24: `O42WgAlu`,
    gap32: `kPCDbm9W`,
    gap40: `PtM6eNT7`,
    gap48: `xoSTO50T`,
  };
function R(e) {
  return e ?? ``;
}
function me(e) {
  switch (e) {
    case `row`:
      return R(L.row);
    case `column`:
      return R(L.column);
    case `row-reverse`:
      return R(L.rowReverse);
    case `column-reverse`:
      return R(L.columnReverse);
  }
}
function he(e) {
  switch (e) {
    case `start`:
      return R(L.alignStart);
    case `center`:
      return R(L.alignCenter);
    case `end`:
      return R(L.alignEnd);
    case `stretch`:
      return R(L.alignStretch);
    case `baseline`:
      return R(L.alignBaseline);
  }
}
function ge(e) {
  switch (e) {
    case `start`:
      return R(L.justifyStart);
    case `center`:
      return R(L.justifyCenter);
    case `end`:
      return R(L.justifyEnd);
    case `between`:
      return R(L.justifyBetween);
    case `around`:
      return R(L.justifyAround);
    case `evenly`:
      return R(L.justifyEvenly);
  }
}
function _e(e) {
  switch (e) {
    case `0`:
      return R(L.gap0);
    case `2`:
      return R(L.gap2);
    case `4`:
      return R(L.gap4);
    case `6`:
      return R(L.gap6);
    case `8`:
      return R(L.gap8);
    case `10`:
      return R(L.gap10);
    case `12`:
      return R(L.gap12);
    case `16`:
      return R(L.gap16);
    case `20`:
      return R(L.gap20);
    case `24`:
      return R(L.gap24);
    case `32`:
      return R(L.gap32);
    case `40`:
      return R(L.gap40);
    case `48`:
      return R(L.gap48);
  }
}
function ve({
  direction: e = `column`,
  gap: t,
  align: n = `stretch`,
  justify: r = `start`,
  wrap: i = !1,
  fullWidth: a = !1,
  fullHeight: o = !1,
  as: s = `div`,
  className: c,
  style: l,
  children: u,
  ...d
}) {
  let f = s,
    p = [
      R(L.stack),
      me(e),
      he(n),
      ge(r),
      t ? _e(t) : ``,
      i ? R(L.wrap) : ``,
      a ? R(L.fullWidth) : ``,
      o ? R(L.fullHeight) : ``,
      c ?? ``,
    ]
      .filter(Boolean)
      .join(` `);
  return (0, F.createElement)(
    f,
    { "data-component": `EdsStack`, "data-testid": `eds-stack`, className: p, style: l, ...d },
    u,
  );
}
var z = {
    text: `k-Z7yTPu`,
    displayLg: `iHhBoWLL`,
    displayMd: `ba6sKD-P`,
    displaySm: `JdhYoEHz`,
    headingLg: `rZxrr2Vs`,
    headingMd: `j-xwQZG-`,
    headingSm: `a0K2ChxD`,
    bodyLg: `z-0DfoN0`,
    bodyMd: `ENH81SmJ`,
    bodySm: `IU8mG0JO`,
    paragraphSm: `mllLh1-9`,
    uiLg: `x1aqnmTC`,
    uiMd: `GkVfLz3m`,
    uiSm: `_9FXa2tj7`,
    caption: `LayhBHD6`,
    eyebrow: `-tQ012iK`,
    eyebrowSm: `FjVGs8tc`,
    code: `v82z1e6R`,
    colorPrimary: `KLi29tK6`,
    colorSecondary: `DBeI0BNk`,
    colorAccent: `RYK2tHgC`,
    colorSuccess: `ETNMsNsX`,
    colorWarning: `wXwduU0B`,
    colorCritical: `dwXdGb-e`,
    colorDisabled: `MSjUOeF1`,
    colorOnAccent: `_2CNg9Wgh`,
    colorContrast: `qG08cdSR`,
    weightRegular: `_7lnHINi5`,
    weightMedium: `_9lcoIS4-`,
    weightBold: `QwMF9u82`,
    weightBlack: `FY9e7s-X`,
    truncate: `_40RzKphe`,
    lineClamp: `bSDHVz3K`,
  },
  ye = {
    "display-lg": z.displayLg,
    "display-md": z.displayMd,
    "display-sm": z.displaySm,
    "heading-lg": z.headingLg,
    "heading-md": z.headingMd,
    "heading-sm": z.headingSm,
    "body-lg": z.bodyLg,
    "body-md": z.bodyMd,
    "body-sm": z.bodySm,
    "paragraph-sm": z.paragraphSm,
    "ui-lg": z.uiLg,
    "ui-md": z.uiMd,
    "ui-sm": z.uiSm,
    caption: z.caption,
    eyebrow: z.eyebrow,
    "eyebrow-sm": z.eyebrowSm,
    code: z.code,
  },
  be = {
    primary: z.colorPrimary,
    secondary: z.colorSecondary,
    accent: z.colorAccent,
    success: z.colorSuccess,
    warning: z.colorWarning,
    critical: z.colorCritical,
    disabled: z.colorDisabled,
    "on-accent": z.colorOnAccent,
    contrast: z.colorContrast,
  },
  xe = {
    regular: z.weightRegular,
    medium: z.weightMedium,
    bold: z.weightBold,
    black: z.weightBlack,
  },
  Se = {
    "display-lg": `h1`,
    "display-md": `h1`,
    "display-sm": `h2`,
    "heading-lg": `h2`,
    "heading-md": `h3`,
    "heading-sm": `h4`,
    "body-lg": `p`,
    "body-md": `p`,
    "body-sm": `p`,
    "paragraph-sm": `p`,
    "ui-lg": `span`,
    "ui-md": `span`,
    "ui-sm": `span`,
    caption: `span`,
    eyebrow: `span`,
    "eyebrow-sm": `span`,
    code: `span`,
  };
function B({
  variant: e = `body-md`,
  color: t = `primary`,
  weight: n,
  as: r,
  truncate: i = !1,
  lineClamp: a,
  className: o,
  style: s,
  children: c,
  ...l
}) {
  let u = r ?? Se[e],
    d = [z.text, ye[e], be[t], n ? xe[n] : ``, i ? z.truncate : ``, a ? z.lineClamp : ``, o ?? ``]
      .filter(Boolean)
      .join(` `),
    f = a === void 0 ? s : { WebkitLineClamp: a, ...s };
  return (0, F.createElement)(
    u,
    { "data-component": `EdsText`, "data-testid": `eds-text`, className: d, style: f, ...l },
    c,
  );
}
var Ce = { visuallyHidden: `_4IYz-3h-` },
  we = (0, F.forwardRef)(function ({ className: e, children: t, ...n }, r) {
    return (0, I.jsx)(`span`, { ref: r, className: w(Ce.visuallyHidden, e), ...n, children: t });
  }),
  V = {
    root: `tMmqH231`,
    ghost: `KtwZBZr7`,
    solid: `gYPi98nH`,
    outline: `_0sYZ1GRt`,
    loading: `yHvlIuGv`,
    imageContainer: `A8Q6gogb`,
    aspect169: `hHAJ3bpk`,
    aspect43: `BFkhqir-`,
    aspect11: `ALQSR-YB`,
    aspect34: `Jz6c0B7M`,
    bottomContainer: `Ye-9-2y-`,
    eyebrow: `sYg5yloD`,
    clickOverlay: `NkyM6J0c`,
    description: `VfP-EdUE`,
    customContentContainer: `ZbBVsuH0`,
    loadingText: `OTYntOWy`,
  },
  Te = { ghost: V.ghost, solid: V.solid, outline: V.outline },
  Ee = { "16:9": V.aspect169, "4:3": V.aspect43, "1:1": V.aspect11, "3:4": V.aspect34 };
(0, F.forwardRef)(function (e, t) {
  let {
      className: n,
      clickOverlayProps: r,
      contentClassName: i,
      customContent: a,
      description: o,
      descriptionLineClamp: s,
      eyebrow: c,
      imageAspectRatio: l,
      images: u,
      imagesClassName: d,
      loading: f = !1,
      loadingLabel: p,
      title: m,
      titleLevel: h = `h2`,
      titleLineClamp: g,
      variant: _ = `outline`,
      ...v
    } = e,
    y = (0, F.useId)(),
    { as: b, className: x, type: S, ...C } = r ?? {},
    T = f ? `div` : (b ?? `button`),
    E = T === `button`;
  return (0, I.jsxs)(`div`, {
    ...v,
    ref: t,
    className: w(n, V.root, Te[f ? `solid` : _], f && V.loading),
    children: [
      (0, I.jsx)(`div`, {
        className: w(d, V.imageContainer, l ? Ee[l] : void 0),
        children: !f && u,
      }),
      (0, I.jsxs)(ve, {
        direction: `column`,
        gap: `4`,
        className: w(i, V.bottomContainer),
        children: [
          !f && c
            ? (0, I.jsx)(B, {
                variant: `eyebrow`,
                color: `secondary`,
                className: V.eyebrow,
                children: c,
              })
            : null,
          (0, I.jsx)(T, {
            ...C,
            type: E ? (S ?? `button`) : S,
            className: w(x, V.clickOverlay),
            ...(f ? { "aria-busy": !0, tabIndex: 0 } : o ? { "aria-describedby": y } : {}),
            children: f
              ? (0, I.jsx)(we, { children: p })
              : (0, I.jsx)(B, {
                  as: h,
                  variant: `heading-sm`,
                  color: `primary`,
                  lineClamp: g,
                  children: m,
                }),
          }),
          f
            ? (0, I.jsxs)(`div`, {
                className: V.loadingText,
                children: [(0, I.jsx)(pe, { size: 14 }), (0, I.jsx)(pe, { size: 14 })],
              })
            : (0, I.jsxs)(I.Fragment, {
                children: [
                  o
                    ? (0, I.jsx)(B, {
                        variant: `body-md`,
                        color: `secondary`,
                        as: `p`,
                        id: y,
                        className: V.description,
                        lineClamp: s,
                        children: o,
                      })
                    : null,
                  a
                    ? (0, I.jsx)(`div`, { className: V.customContentContainer, children: a })
                    : null,
                ],
              }),
        ],
      }),
    ],
  });
});
var H = {
  alert: `e0dWn5ku`,
  info: `Xm-3vzGh`,
  body: `_2-nbByyW`,
  icon: `lpw2WTqT`,
  infoIcon: `PhmfzVa3`,
  content: `e0gmiduy`,
  title: `_8iDZm9aA`,
  message: `GxSJo72b`,
  messageOnly: `sxjyegNe`,
  actions: `k0FXup5e`,
  warning: `aZc0xRXs`,
  warningIcon: `e-I0APW7`,
  critical: `EU-1F7oS`,
  criticalIcon: `SVaIk1H-`,
  linkRow: `AHXz1iWu`,
  link: `_8mkdFTrq`,
  dismiss: `sIlXuA1e`,
};
function De({
  status: e = `info`,
  title: t,
  children: n,
  actions: r,
  link: i,
  onDismiss: a,
  dismissLabel: o,
  className: s,
  ...c
}) {
  let l = (0, F.useId)(),
    u = `${l}-title`,
    d = `${l}-message`,
    f = n != null && n !== !1 && n !== ``;
  return (0, I.jsxs)(`div`, {
    className: [H.alert, H[e], s ?? ``].filter(Boolean).join(` `),
    role: `group`,
    "aria-labelledby": t ? u : d,
    "data-component": `EdsAlertInline`,
    ...c,
    children: [
      (0, I.jsxs)(`div`, {
        className: H.body,
        children: [
          e === `warning`
            ? (0, I.jsx)(D, { className: [H.icon, H.warningIcon].join(` `), width: 24, height: 24 })
            : e === `critical`
              ? (0, I.jsx)(re, {
                  className: [H.icon, H.criticalIcon].join(` `),
                  width: 24,
                  height: 24,
                })
              : (0, I.jsx)(k, { className: [H.icon, H.infoIcon].join(` `), width: 24, height: 24 }),
          (0, I.jsxs)(`div`, {
            className: H.content,
            children: [
              t !== void 0 &&
                (0, I.jsx)(B, {
                  as: `h3`,
                  variant: `ui-md`,
                  weight: f ? `bold` : `regular`,
                  id: u,
                  className: H.title,
                  children: t,
                }),
              f &&
                (0, I.jsx)(`div`, {
                  className: [H.message, t === void 0 && H.messageOnly].filter(Boolean).join(` `),
                  id: d,
                  children: n,
                }),
              i &&
                (0, I.jsx)(`div`, {
                  className: H.linkRow,
                  children: (0, I.jsx)(`button`, {
                    type: `button`,
                    className: H.link,
                    onClick: i.onClick,
                    "data-testid": i.testId,
                    children: i.label,
                  }),
                }),
            ],
          }),
          a &&
            (0, I.jsx)(`button`, {
              type: `button`,
              className: H.dismiss,
              onClick: a,
              "aria-label": o,
              children: (0, I.jsx)(N, { width: 14, height: 14 }),
            }),
        ],
      }),
      r && (0, I.jsx)(`div`, { className: H.actions, children: r }),
    ],
  });
}
var U = {
    badge: `wGu-AEhq`,
    sm: `W2d3ijzO`,
    md: `CtOzCdfY`,
    lg: `W1u85Um5`,
    variantDefault: `KOfbtoFe`,
    variantAccent: `w6PWDT2R`,
    variantSuccess: `Xqtgf69d`,
    variantWarning: `S3wHaVRK`,
    variantCritical: `ArLvBaGd`,
    dot: `ACT8ioEt`,
  },
  Oe = {
    default: U.variantDefault,
    accent: U.variantAccent,
    success: U.variantSuccess,
    warning: U.variantWarning,
    critical: U.variantCritical,
  };
function ke({
  count: e,
  variant: t = `default`,
  size: n = `md`,
  dot: r = !1,
  max: i = 99,
  showZero: a = !1,
  className: o,
  ...s
}) {
  if (!r && !a && e !== void 0 && e <= 0) return null;
  let c = [U.badge, U[n], Oe[t], r ? U.dot : ``, o ?? ``].filter(Boolean).join(` `),
    l = r || e === void 0 ? null : e > i ? `${i}+` : String(e);
  return (0, I.jsx)(`span`, {
    "data-component": `EdsBadge`,
    "data-testid": `eds-badge`,
    className: c,
    ...s,
    children: l,
  });
}
var W = {
  button: `GtU7qn-n`,
  sm: `_7yvQqxkt`,
  md: `VbrBFZ-j`,
  lg: `RuTJDzLA`,
  primary: `V1gfaJmD`,
  secondary: `NeEJXUfT`,
  outline: `jMVywLia`,
  ghost: `TQL3FDd-`,
  danger: `i-8gVoZu`,
  loading: `nqd7kWiu`,
  fullWidth: `iBtbzGKh`,
  buttonContent: `_18YKLp30`,
  label: `uQj1oLAw`,
  loadingContent: `ztLR4HKb`,
  spinnerWrapper: `RV96vzDn`,
  spinnerIcon: `gDtGEQCh`,
  spin: `KjPUu23u`,
  leftIcon: `iMjivTd4`,
  rightIcon: `RX8BBV9g`,
};
function Ae({
  variant: e = `primary`,
  size: t = `md`,
  loading: n = !1,
  busy: r = !1,
  disabled: i = !1,
  leftIcon: a,
  rightIcon: o,
  fullWidth: s = !1,
  children: c,
  className: l,
  onClick: u,
  ...d
}) {
  let f = [W.button, W[e], W[t], s ? W.fullWidth : ``, n ? W.loading : ``, l ?? ``]
      .filter(Boolean)
      .join(` `),
    p = n || r;
  return (0, I.jsxs)(`button`, {
    "data-component": `EdsButton`,
    "data-testid": `eds-button`,
    className: f,
    disabled: i,
    "aria-disabled": i || p || void 0,
    "aria-busy": p || void 0,
    onClick: (e) => {
      p ? e.preventDefault() : u?.(e);
    },
    ...d,
    children: [
      n &&
        (0, I.jsx)(`span`, {
          className: `${W.spinnerWrapper} animation-essential`,
          children: (0, I.jsx)(T, {
            width: t === `sm` ? 14 : t === `lg` ? 20 : 16,
            height: t === `sm` ? 14 : t === `lg` ? 20 : 16,
            className: W.spinnerIcon,
          }),
        }),
      (0, I.jsxs)(`span`, {
        className: `${W.buttonContent}${n ? ` ${W.loadingContent}` : ``}`,
        children: [
          a && (0, I.jsx)(`span`, { className: W.leftIcon, children: a }),
          (0, I.jsx)(`span`, { className: W.label, "data-eds-button-label": !0, children: c }),
          o && (0, I.jsx)(`span`, { className: W.rightIcon, children: o }),
        ],
      }),
    ],
  });
}
var G = {
    root: `SHVl9aWy`,
    control: `ydcttCUj`,
    sm: `VRX-ZaYM`,
    lg: `j9IisxdQ`,
    icon: `fNAgxvgH`,
    labelled: `kIDlkAmr`,
    labelledTop: `L-jbhoth`,
    labelStack: `_-6c3trJC`,
    label: `q-o-m1Td`,
    description: `fGhWc5nv`,
  },
  je = { sm: G.sm, md: ``, lg: G.lg },
  Me = (0, F.forwardRef)(function (
    {
      className: e,
      size: t = `md`,
      checked: n = !1,
      "aria-label": r,
      label: i,
      description: a,
      buttonProps: o,
      onClick: c,
      ...l
    },
    u,
  ) {
    let d = n === `indeterminate`,
      f = n === !0,
      p = d ? `mixed` : f ? `checked` : `unchecked`,
      m = (0, F.useId)(),
      h = `${m}-label`,
      g = `${m}-description`,
      _ = (0, I.jsxs)(`button`, {
        ...o,
        type: `button`,
        role: `checkbox`,
        "aria-label": i === void 0 ? r : void 0,
        "aria-labelledby": i === void 0 ? void 0 : h,
        "aria-describedby": i !== void 0 && a ? g : void 0,
        "aria-checked": d ? `mixed` : f,
        "data-state": p,
        onClick: c,
        className: w(G.control, je[t], o?.className),
        children: [
          d && (0, I.jsx)(s, { className: G.icon }),
          f && (0, I.jsx)(se, { className: G.icon }),
        ],
      });
    return i === void 0
      ? (0, I.jsx)(`div`, { ...l, ref: u, className: w(G.root, e), children: _ })
      : (0, I.jsxs)(`div`, {
          ...l,
          ref: u,
          className: w(G.root, G.labelled, a ? G.labelledTop : ``, e),
          onClick: (e) => {
            e.target.closest(`button`) || c?.(e);
          },
          children: [
            _,
            (0, I.jsxs)(`span`, {
              className: G.labelStack,
              children: [
                (0, I.jsx)(`span`, { className: G.label, id: h, children: i }),
                a && (0, I.jsx)(`span`, { className: G.description, id: g, children: a }),
              ],
            }),
          ],
        });
  }),
  Ne = { actions: `ggf2bbZi` };
function Pe({ className: e, ...t }) {
  return (0, I.jsx)(`div`, {
    "data-component": `EdsDialogActions`,
    "data-testid": `eds-dialog-actions`,
    className: [Ne.actions, e ?? ``].filter(Boolean).join(` `),
    ...t,
  });
}
var Fe = {
    divider: `OHCLw1TL`,
    horizontal: `H2k6PDM2`,
    subdued: `oA1Kpe9x`,
    subtle: `XguOAXcS`,
    default: `NJZgJC9C`,
    vertical: `Ki98ijJW`,
  },
  Ie = {
    0: `0`,
    2: `var(--eds-spacing-2)`,
    4: `var(--eds-spacing-4)`,
    6: `var(--eds-spacing-6)`,
    8: `var(--eds-spacing-8)`,
    12: `var(--eds-spacing-12)`,
    16: `var(--eds-spacing-16)`,
    20: `var(--eds-spacing-20)`,
    24: `var(--eds-spacing-24)`,
    32: `var(--eds-spacing-32)`,
  };
function Le({
  orientation: e = `horizontal`,
  color: t = `subtle`,
  spacing: n,
  className: r,
  style: i,
  ...a
}) {
  let o = [Fe.divider, Fe[e], Fe[t], r ?? ``].filter(Boolean).join(` `),
    s = n ? (e === `horizontal` ? { marginBlock: Ie[n], ...i } : { marginInline: Ie[n], ...i }) : i;
  return e === `horizontal`
    ? (0, I.jsx)(`hr`, {
        "data-component": `EdsDivider`,
        "data-testid": `eds-divider`,
        className: o,
        style: s,
        ...a,
      })
    : (0, I.jsx)(`div`, {
        "data-component": `EdsDivider`,
        "data-testid": `eds-divider`,
        className: o,
        "aria-hidden": `true`,
        style: s,
        ...a,
      });
}
var Re = { panel: `WB6NvrC5`, content: `QG5A--f4`, icon: `guEkxjQN`, text: `gmYAIA94` };
function ze({ icon: e, title: t, description: n, className: r, "data-testid": i }) {
  return (0, I.jsx)(`div`, {
    className: [Re.panel, r ?? ``].filter(Boolean).join(` `),
    "data-component": `EdsEmptyState`,
    "data-testid": i,
    children: (0, I.jsxs)(`div`, {
      className: Re.content,
      children: [
        e && (0, I.jsx)(`span`, { className: Re.icon, children: e }),
        (0, I.jsxs)(`div`, {
          className: Re.text,
          children: [
            (0, I.jsx)(B, {
              as: `p`,
              variant: `ui-lg`,
              weight: `bold`,
              color: `primary`,
              children: t,
            }),
            n && (0, I.jsx)(B, { as: `p`, variant: `ui-md`, color: `primary`, children: n }),
          ],
        }),
      ],
    }),
  });
}
var Be = {
    alert: S,
    check: se,
    "chevron-down": y,
    "chevron-left": f,
    "chevron-right": _,
    download: u,
    "ellipsis-horizontal": ae,
    "external-drive": P,
    eye: E,
    filter: ne,
    "filter-list": A,
    gamepad: te,
    "grid-view": ee,
    info: v,
    "list-view": p,
    maximize: h,
    minimize: b,
    minus: s,
    pause: g,
    pencil: d,
    play: o,
    plus: j,
    refresh: l,
    search: ie,
    settings: c,
    sort: oe,
    spinner: T,
    store: M,
    user: O,
    "x-mark": N,
  },
  Ve = { xs: 12, sm: 16, md: 20, lg: 24, xl: 32 },
  He = {
    primary: `var(--eds-color-icon-primary)`,
    secondary: `var(--eds-color-icon-secondary)`,
    accent: `var(--eds-color-fill-primary-default)`,
    "on-accent": `var(--eds-color-icon-on-accent)`,
    select: `var(--eds-color-icon-select-default)`,
    success: `var(--eds-color-icon-success)`,
    warning: `var(--eds-color-icon-warning)`,
    critical: `var(--eds-color-icon-critical)`,
    current: `currentColor`,
  },
  Ue = new Set();
function We({ name: e, size: t = `md`, color: n = `current`, className: i, style: a, ...o }) {
  let s = Be[e];
  if (!s)
    return (
      Ue.has(e) || (Ue.add(e), r(`debug`, `App.IconNotFound`, `Unknown icon name: "${e}"`)), null
    );
  let c = Ve[t],
    l = He[n];
  return (0, I.jsx)(s, {
    "data-component": `EdsIcon`,
    "data-testid": `icon-${e}`,
    width: c,
    height: c,
    className: i,
    style: { color: l, flexShrink: 0, ...a },
    ...o,
  });
}
var Ge = {
    iconButton: `GYPIzYWK`,
    sm: `Q4kMr6oh`,
    md: `jpdowJv3`,
    lg: `FujtCZf1`,
    ghost: `E4El5jhG`,
  },
  Ke = { sm: Ge.sm, md: Ge.md, lg: Ge.lg };
function qe({
  as: e = `button`,
  icon: t,
  variant: n = `ghost`,
  size: r = `md`,
  className: i,
  ...a
}) {
  return (0, F.createElement)(e, { className: w(Ge.iconButton, Ge[n], Ke[r], i), ...a }, t);
}
var K = {
  root: `bgwYgH9b`,
  label: `_6ug9W0EZ`,
  trigger: `_6LSBQbLr`,
  groupToggle: `drYbXzq-`,
  nestedOption: `jgYVN3Gf`,
  optionRow: `-rRClNpG`,
  optionLabel: `MffJ8kBa`,
  menuOptionLabel: `g9oyYZRQ`,
  menu: `hVSru6dd`,
};
function Je({
  label: e,
  options: t,
  groups: n,
  value: r,
  onChange: i,
  punctuationMark: a,
  disabled: o = !1,
  "aria-label": s,
  className: c,
  "data-testid": l,
}) {
  let { t: u } = ce(`common`),
    d = a ?? u(`punctuation.colon`),
    f = (n ? n.flatMap((e) => [...e.options]) : (t ?? [])).find((e) => e.value === r),
    p = (e, t) =>
      (0, I.jsxs)(`span`, {
        className: K.optionRow,
        ...e.dataAttributes,
        children: [(0, I.jsx)(`span`, { className: t, children: e.label }), e.adornment],
      }),
    m = (e, t) => {
      let n = p(e, K.menuOptionLabel);
      return {
        value: e.value,
        label: t ? (0, I.jsx)(`span`, { className: K.nestedOption, children: n }) : n,
        disabled: e.disabled,
        testId: e.testId,
      };
    },
    h = n
      ? n.flatMap((e, t) => [
          {
            value: `__group-${t}`,
            label: (0, I.jsx)(`span`, { className: K.groupToggle, children: e.label }),
            keepOpenOnClick: !0,
            onClick: e.onToggle,
            dividerBefore: t > 0,
            testId: e.testId,
            expanded: e.expanded,
            icon:
              e.expanded === void 0
                ? void 0
                : e.expanded
                  ? (0, I.jsx)(y, { width: 16, height: 16, "aria-hidden": `true` })
                  : (0, I.jsx)(_, { width: 16, height: 16, "aria-hidden": `true` }),
          },
          ...(e.expanded === !1 ? [] : e.options.map((e) => m(e, !0))),
        ])
      : (t ?? []).map((e) => m(e, !1));
  return (0, I.jsxs)(`div`, {
    className: [K.root, c].filter(Boolean).join(` `),
    "data-testid": l,
    children: [
      (0, I.jsxs)(`span`, { className: K.label, children: [e, d] }),
      (0, I.jsx)(ue, {
        align: `start`,
        items: h,
        onSelect: i,
        triggerDataValue: r,
        menuClassName: K.menu,
        disabled: o,
        "aria-label": s ?? e,
        trigger: (0, I.jsxs)(`span`, {
          className: K.trigger,
          children: [
            f ? p(f, K.optionLabel) : null,
            (0, I.jsx)(y, { width: 16, height: 16, "aria-hidden": `true` }),
          ],
        }),
      }),
    ],
  });
}
var Ye = {
  link: `AQ4-UyHV`,
  primary: `vsevYelm`,
  secondary: `wphHRJMW`,
  sm: `pHTg5zML`,
  visuallyHidden: `f-9H9MMy`,
};
function Xe({
  children: e,
  variant: t = `primary`,
  size: n = `sm`,
  external: r = !1,
  externalLabel: i,
  className: a,
  ...o
}) {
  return (0, I.jsxs)(`a`, {
    className: [Ye.link, Ye[t], Ye[n], a].filter(Boolean).join(` `),
    ...(r ? { target: `_blank`, rel: `noopener noreferrer` } : {}),
    "data-component": `EdsLink`,
    ...o,
    children: [
      e,
      r &&
        (0, I.jsxs)(I.Fragment, {
          children: [
            (0, I.jsx)(`span`, { "aria-hidden": `true`, children: `↗` }),
            i && (0, I.jsx)(`span`, { className: Ye.visuallyHidden, children: i }),
          ],
        }),
    ],
  });
}
var Ze = a(),
  Qe = { strip: `QGRn-1eg` };
function $e() {
  return (0, I.jsx)(`div`, {
    className: Qe.strip,
    "data-tauri-drag-region": !0,
    "data-testid": i.overlayDragStrip,
  });
}
function et(e) {
  let t = (0, F.useRef)(!1);
  return {
    onMouseDown: (0, F.useCallback)((e) => {
      t.current = e.target === e.currentTarget;
    }, []),
    onMouseUp: (0, F.useCallback)(
      (n) => {
        t.current && n.target === n.currentTarget && e(), (t.current = !1);
      },
      [e],
    ),
    onKeyDown: (0, F.useCallback)(
      (t) => {
        t.target === t.currentTarget && (t.key === `Enter` || t.key === ` `) && e();
      },
      [e],
    ),
  };
}
var q = {
    backdrop: `Le8-6d30`,
    backdropVisible: `MHGZeO2Z`,
    dialog: `bkeDsfSh`,
    w240: `QeQdnkoy`,
    w320: `QKIKJAhE`,
    w480: `hjb7ViO7`,
    w640: `bPI72H6v`,
    w800: `r9cEjRLf`,
    sm: `_4Mj6JKO6`,
    md: `DgWUi7sH`,
    w472: `YWq4rBrF`,
    lg: `w2ECPEUl`,
    xl: `ccZvZrMK`,
    dialogSpacious: `i7ZGEfuh`,
    header: `nCgA5-d-`,
    headerActions: `_8UNdMHF-`,
    headerNoDivider: `UBw2eGDs`,
    headerUntitled: `aBUOo5J1`,
    headerSpacious: `lBga-q4t`,
    title: `jKuhpIrX`,
    closeButton: `t6snHpNo`,
    body: `_9k34ArMR`,
    bodyNoScroll: `-Adwy0Sr`,
    footer: `lydgXsuI`,
    footerScrolled: `wsw5wybh`,
    shadowBelow: `RcWbSWCP`,
    subheader: `bGSHyenZ`,
    dialogChromeless: `ZJA0C0na`,
    bodyChromeless: `-PPH8tDT`,
    closeButtonOverlay: `XERuXbik`,
    bodySpacious: `_6-LCJxBt`,
    dialogV2: `FHR8AB5P`,
    headerV2: `inTgL1Qq`,
    closeButtonV2: `N0W5dAT7`,
    titleV2: `TJnIo3va jKuhpIrX`,
    titleV2Sm: `wBhrKOuy`,
    bodyV2: `PToSEst4`,
    bodyFootered: `B1jKSu7H`,
  },
  tt = `button:enabled,select:enabled,textarea:enabled,input:enabled,a[href],[tabindex]`;
function nt(e, t) {
  for (let n = e; n && n !== t; n = n.parentElement)
    if (n.hasAttribute(`inert`) || n.getAttribute(`aria-hidden`) === `true`) return !0;
  return !1;
}
function rt(e) {
  return [...e.querySelectorAll(tt)].filter((t) =>
    t.tabIndex < 0 || t.matches(`:disabled`) || nt(t, e)
      ? !1
      : !t.checkVisibility || t.checkVisibility({ visibilityProperty: !0 }),
  );
}
var it = `cubic-bezier(0.2, 0, 0, 1)`;
function at(e, t) {
  let n = (0, F.useRef)(null),
    r = (0, F.useRef)(null);
  (0, F.useLayoutEffect)(() => {
    let i = e.current;
    if (!t || !i) {
      n.current = null;
      return;
    }
    if (typeof i.animate != `function`) return;
    let a = n.current;
    r.current && ((a = i.getBoundingClientRect().height), r.current.cancel());
    let o = i.offsetHeight;
    if (
      ((n.current = o),
      a === null ||
        Math.abs(a - o) < 1 ||
        window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches)
    )
      return;
    i.dataset.resizing = ``;
    let s = i.animate([{ height: `${a}px` }, { height: `${o}px` }], { duration: 280, easing: it });
    r.current = s;
    let c = () => {
      r.current === s && ((r.current = null), delete i.dataset.resizing);
    };
    (s.onfinish = c), (s.oncancel = c);
  }),
    (0, F.useEffect)(
      () => () => {
        r.current?.cancel();
      },
      [],
    );
}
var ot = () => {},
  st = `[data-modal-focus-fallback]`,
  ct = [],
  lt = (0, F.createContext)(null);
function ut() {
  for (let e = ct.length - 1; e >= 0; e--) {
    let t = ct[e];
    if (t && !ct.some((e) => e.parentId === t.id)) return t.id;
  }
  return null;
}
function dt(e) {
  return ut() === e;
}
function ft(e) {
  return Array.from(document.querySelectorAll(`[data-modal-id]`)).find(
    (t) => t.dataset.modalId === e,
  );
}
function pt() {
  return ct.length > 0;
}
function mt() {
  let e = ut(),
    t = e === null ? void 0 : ft(e);
  t && !t.contains(document.activeElement) && (rt(t)[0] ?? t).focus();
}
function ht() {
  let e = ut();
  if (e === null) return null;
  let t = ft(e);
  return t ? (rt(t)[0] ?? t) : null;
}
var gt = `[data-modal-inert-background]`,
  _t = `[data-component="EdsModal"]`,
  vt = new Set();
function yt() {
  let e = ut(),
    t = e === null ? null : (ft(e)?.closest(_t) ?? null),
    n = new Set();
  if (e !== null) {
    let e = [
      ...Array.from(document.querySelectorAll(gt)),
      ...Array.from(document.querySelectorAll(_t)),
    ];
    for (let r of e)
      (t && (r === t || r.contains(t))) || (r.hasAttribute(`inert`) && !vt.has(r)) || n.add(r);
  }
  for (let e of vt) n.has(e) || e.removeAttribute(`inert`);
  vt.clear();
  for (let e of n) e.setAttribute(`inert`, ``), vt.add(e);
}
var bt = { "data-modal-inert-background": !0 };
function xt() {
  return (0, F.useEffect)(() => (yt(), yt), []), bt;
}
function St(e) {
  for (let t of e)
    if (
      t instanceof HTMLElement &&
      t.isConnected &&
      t !== document.body &&
      (t.focus(), document.activeElement === t)
    )
      return;
}
function Ct({
  isOpen: e,
  onClose: t,
  title: n,
  children: r,
  size: i = `md`,
  variant: a = `compact`,
  showCloseButton: o = !0,
  footer: s,
  height: c,
  bodyScroll: l = !0,
  subheader: u,
  showHeaderDivider: d = !0,
  bodyBleed: f = !1,
  chromeless: p = !1,
  titleGap: m = `md`,
  animateHeight: h = !1,
  focusOnOpen: g = `firstControl`,
  dismissOnBackdrop: _ = !0,
  headerActions: v,
  ...y
}) {
  let { t: b } = ce(`common`),
    x = (0, F.useId)(),
    S = n === ``,
    C = (0, F.useId)(),
    w = (0, F.useId)(),
    T = (0, F.useContext)(lt),
    E = (0, F.useRef)(null),
    D = (0, F.useRef)(null);
  at(E, e && h && !p);
  let O = (0, F.useRef)(g);
  (0, F.useEffect)(() => {
    O.current = g;
  }, [g]),
    de(C, D, { active: e, radius: 0 });
  let k = et(_ ? t : ot),
    A = (e) => {
      e.target === e.currentTarget && e.preventDefault(), k.onMouseDown(e);
    };
  (0, F.useEffect)(() => {
    if (!e) return;
    let t = { id: w, parentId: T };
    ct.push(t);
    let n = document.activeElement;
    yt();
    let r = setTimeout(() => {
        let e = E.current;
        e && dt(w) && (O.current === `dialog` ? e.focus() : rt(e)[0]?.focus());
      }, 0),
      i = document.body.style.overflow;
    return (
      (document.body.style.overflow = `hidden`),
      () => {
        clearTimeout(r), (document.body.style.overflow = i);
        let e = ct.indexOf(t);
        e >= 0 && ct.splice(e, 1), yt(), St([n, ht(), document.querySelector(st)]);
      }
    );
  }, [e, w, T]),
    (0, F.useEffect)(() => {
      if (!e) return;
      let n = (e) => {
        e.key === `Escape` && !e.defaultPrevented && dt(w) && (e.preventDefault(), t());
      };
      return (
        document.addEventListener(`keydown`, n), () => document.removeEventListener(`keydown`, n)
      );
    }, [e, t, w]);
  let ee = (0, F.useCallback)(
      (e) => {
        if (e.key !== `Tab` || !dt(w)) return;
        let t = E.current;
        if (!t) return;
        let n = rt(t),
          r = n[0],
          i = n[n.length - 1];
        if (!r || !i) {
          e.preventDefault(), t.focus();
          return;
        }
        let a = document.activeElement,
          o = !t.contains(a) || a === t;
        e.shiftKey && (o || a === r)
          ? (e.preventDefault(), i.focus())
          : !e.shiftKey && (o || a === i) && (e.preventDefault(), r.focus());
      },
      [w],
    ),
    [j, M] = (0, F.useState)(null),
    [te, ne] = (0, F.useState)(!1),
    [re, P] = (0, F.useState)(!1);
  return (
    (0, F.useEffect)(() => {
      if (!j) return;
      let e = () => {
        ne(j.scrollTop > 0), P(j.scrollTop + j.clientHeight < j.scrollHeight - 1);
      };
      e(), j.addEventListener(`scroll`, e, { passive: !0 });
      let t = new ResizeObserver(e);
      t.observe(j);
      let n = () => {
        for (let e of Array.from(j.children)) t.observe(e);
      };
      n();
      let r = new MutationObserver(() => {
        n(), e();
      });
      return (
        r.observe(j, { childList: !0 }),
        () => {
          j.removeEventListener(`scroll`, e), t.disconnect(), r.disconnect();
        }
      );
    }, [j]),
    e
      ? (0, Ze.createPortal)(
          (0, I.jsxs)(`div`, {
            ref: D,
            className: `${q.backdrop} ${e ? q.backdropVisible : ``}`,
            onMouseDown: A,
            onMouseUp: k.onMouseUp,
            onKeyDown: k.onKeyDown,
            role: `presentation`,
            "data-component": `EdsModal`,
            "data-testid": `eds-modal-backdrop`,
            children: [
              (0, I.jsx)($e, {}),
              (0, I.jsxs)(`div`, {
                ref: E,
                "data-modal-id": w,
                tabIndex: -1,
                className: [
                  q.dialog,
                  p ? q.dialogChromeless : q[i],
                  !p && a === `spacious` ? q.dialogSpacious : ``,
                  !p && a === `v2` ? q.dialogV2 : ``,
                ]
                  .filter(Boolean)
                  .join(` `),
                role: `dialog`,
                "aria-modal": `true`,
                "aria-labelledby": p || S ? void 0 : x,
                "aria-label": p ? n : void 0,
                onKeyDown: ee,
                style: c && !p ? { height: c } : void 0,
                "data-testid": `eds-modal`,
                ...y,
                children: [
                  p
                    ? o &&
                      (0, I.jsx)(`button`, {
                        type: `button`,
                        className: q.closeButtonOverlay,
                        onClick: t,
                        "aria-label": b(`actions.closeDialog`),
                        "data-testid": `eds-modal-close`,
                        children: (0, I.jsx)(N, { width: 20, height: 20 }),
                      })
                    : a === `v2`
                      ? (0, I.jsx)(`div`, {
                          className: q.headerV2,
                          children:
                            o &&
                            (0, I.jsx)(`button`, {
                              type: `button`,
                              className: `${q.closeButton} ${q.closeButtonV2}`,
                              onClick: t,
                              "aria-label": b(`actions.closeDialog`),
                              "data-testid": `eds-modal-close`,
                              children: (0, I.jsx)(N, { width: 16, height: 16 }),
                            }),
                        })
                      : (0, I.jsxs)(`div`, {
                          className: [
                            q.header,
                            d && a !== `spacious` ? `` : q.headerNoDivider,
                            a === `spacious` ? q.headerSpacious : ``,
                            S ? q.headerUntitled : ``,
                            te && !u ? q.shadowBelow : ``,
                          ]
                            .filter(Boolean)
                            .join(` `),
                          children: [
                            !S && (0, I.jsx)(`h2`, { id: x, className: q.title, children: n }),
                            v && (0, I.jsx)(`div`, { className: q.headerActions, children: v }),
                            o &&
                              (0, I.jsx)(`button`, {
                                type: `button`,
                                className: q.closeButton,
                                onClick: t,
                                "aria-label": b(`actions.closeDialog`),
                                "data-testid": `eds-modal-close`,
                                children: (0, I.jsx)(N, {
                                  width: a === `spacious` ? 18 : 20,
                                  height: a === `spacious` ? 18 : 20,
                                }),
                              }),
                          ],
                        }),
                  u &&
                    !p &&
                    (0, I.jsx)(`div`, {
                      className: [q.subheader, te ? q.shadowBelow : ``].filter(Boolean).join(` `),
                      "data-testid": `eds-modal-subheader`,
                      children: (0, I.jsx)(lt.Provider, { value: w, children: u }),
                    }),
                  (0, I.jsxs)(`div`, {
                    ref: M,
                    className: [
                      p || f ? q.bodyChromeless : q.body,
                      !p && !f && a === `spacious` ? q.bodySpacious : ``,
                      !p && !f && a === `v2` ? q.bodyV2 : ``,
                      s && !p && !f ? q.bodyFootered : ``,
                      l ? `` : q.bodyNoScroll,
                    ]
                      .filter(Boolean)
                      .join(` `),
                    children: [
                      !p &&
                        !S &&
                        a === `v2` &&
                        (0, I.jsx)(`h2`, {
                          id: x,
                          className: [q.titleV2, m === `sm` ? q.titleV2Sm : ``]
                            .filter(Boolean)
                            .join(` `),
                          children: n,
                        }),
                      (0, I.jsx)(lt.Provider, { value: w, children: r }),
                    ],
                  }),
                  s &&
                    !p &&
                    (0, I.jsx)(`div`, {
                      className: [q.footer, re ? q.footerScrolled : ``].filter(Boolean).join(` `),
                      "data-testid": `eds-modal-footer`,
                      children: (0, I.jsx)(lt.Provider, { value: w, children: s }),
                    }),
                ],
              }),
            ],
          }),
          document.body,
        )
      : null
  );
}
var wt = {
    wrapper: `HsjH0Wg4`,
    sm: `lpujVRGm`,
    md: `decz3cuX`,
    bar: `BGvweL7x`,
    variantDefault: `KNs0bjWX`,
    variantSuccess: `XmqQgMy0`,
    variantWarning: `_5jXuLfa1`,
    indeterminate: `cj8YI022`,
    paused: `noSFslXD`,
  },
  Tt = { default: wt.variantDefault, success: wt.variantSuccess, warning: wt.variantWarning };
function Et({
  value: e = 0,
  variant: t = `default`,
  size: n = `md`,
  indeterminate: r = !1,
  "aria-label": i,
  className: a,
  barRef: o,
  instant: s = !1,
  paused: c = !1,
  ...l
}) {
  let u = Math.max(0, Math.min(100, e)),
    d = r && c,
    f = [wt.wrapper, wt[n], Tt[t], r ? wt.indeterminate : ``, d ? wt.paused : ``, a ?? ``]
      .filter(Boolean)
      .join(` `);
  return (0, I.jsx)(`div`, {
    "data-component": `EdsProgressBar`,
    "data-testid": `eds-progress-bar`,
    className: `${f} animation-essential`,
    role: `progressbar`,
    "aria-valuenow": r ? void 0 : u,
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    "aria-label": i,
    "data-paused": d ? `true` : void 0,
    ...l,
    children: (0, I.jsx)(
      `div`,
      {
        ref: o,
        className: wt.bar,
        "data-interpolated": o ? `true` : void 0,
        style: r
          ? void 0
          : o
            ? { transform: `scaleX(${u / 100})` }
            : { transform: `scaleX(${u / 100})`, ...(s ? { transition: `none` } : null) },
      },
      r ? `indeterminate` : `determinate`,
    ),
  });
}
var Dt = {
    root: `WMSfOPFi`,
    track: `_3cfrRzD-`,
    progress: `_7JMUHAFD`,
    indeterminate: `Hu81KhOO`,
    progressCircleSpin: `k-cbnA1f`,
  },
  Ot = 11,
  kt = 0.25;
function At({ value: e, max: t = 100, className: n, ...r }) {
  let i = 2 * Math.PI * Ot,
    a = e == null,
    o = a ? kt : jt(e / t),
    s = i * (1 - o);
  return (0, I.jsxs)(`svg`, {
    viewBox: `0 0 24 24`,
    className: [Dt.root, n].filter(Boolean).join(` `),
    role: `progressbar`,
    "aria-valuemin": a ? void 0 : 0,
    "aria-valuemax": a ? void 0 : t,
    "aria-valuenow": a ? void 0 : o * t,
    "data-component": `EdsProgressCircle`,
    ...r,
    children: [
      (0, I.jsx)(`circle`, { className: Dt.track, cx: `50%`, cy: `50%`, r: Ot }),
      (0, I.jsx)(`circle`, {
        className: [Dt.progress, a ? Dt.indeterminate : ``].filter(Boolean).join(` `),
        cx: `50%`,
        cy: `50%`,
        r: Ot,
        strokeDasharray: i,
        strokeDashoffset: s,
      }),
    ],
  });
}
function jt(e) {
  return Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 0;
}
var Mt = {
    root: `VNmsMigK`,
    control: `_2KqpJBmO`,
    sm: `CPKIlCjR`,
    lg: `ntjVVirk`,
    indicator: `SmuDlSFF`,
  },
  Nt = { sm: Mt.sm, md: ``, lg: Mt.lg },
  Pt = (0, F.forwardRef)(function (
    { className: e, size: t = `md`, checked: n, "aria-label": r, buttonProps: i, ...a },
    o,
  ) {
    return (0, I.jsx)(`div`, {
      ...a,
      ref: o,
      className: w(Mt.root, e),
      children: (0, I.jsx)(`button`, {
        ...i,
        type: `button`,
        role: `radio`,
        "aria-label": r,
        "aria-checked": n,
        "data-state": n ? `checked` : `unchecked`,
        className: w(Mt.control, Nt[t], i?.className),
        children: n && (0, I.jsx)(`span`, { className: Mt.indicator, "data-state": `checked` }),
      }),
    });
  }),
  Ft = {
    wrapper: `_4tj4cSdj`,
    input: `UUtI2ErQ`,
    sm: `rbCuG0Bp`,
    md: `hxca4Dtp`,
    searchIcon: `OfgKZmlH`,
    clearButton: `wNUDg2I6`,
    hidden: `SF1oaC27`,
    highEmphasis: `_0RzAgIT9`,
    lowEmphasis: `A0jCYDGa`,
  };
function It({
  value: e,
  onChange: t,
  onClear: n,
  placeholder: r,
  autoFocus: i = !1,
  disabled: a = !1,
  size: o = `md`,
  variant: s = `default`,
  className: c,
  "aria-label": l,
  ...u
}) {
  let { t: d } = ce(`common`),
    f = (0, F.useRef)(null),
    p = () => {
      t(``), n?.(), f.current?.focus();
    },
    m = o === `sm` ? 14 : 20,
    h = o === `sm` ? 12 : 16;
  return (0, I.jsxs)(`div`, {
    "data-component": `EdsSearchInput`,
    "data-testid": `eds-search-input`,
    className: `${Ft.wrapper} ${Ft[o]} ${Ft[s]} ${c ?? ``}`,
    children: [
      (0, I.jsx)(`span`, {
        className: Ft.searchIcon,
        children: (0, I.jsx)(ie, { width: m, height: m }),
      }),
      (0, I.jsx)(`input`, {
        ref: f,
        type: `text`,
        className: Ft.input,
        value: e,
        onChange: (e) => t(e.target.value),
        placeholder: r,
        autoFocus: i,
        disabled: a,
        spellCheck: !1,
        autoCorrect: `off`,
        autoCapitalize: `off`,
        "aria-label": l,
        ...u,
      }),
      (0, I.jsx)(`button`, {
        type: `button`,
        className: `${Ft.clearButton} ${e ? `` : Ft.hidden}`,
        onClick: p,
        "aria-label": d(`actions.clearSearch`),
        tabIndex: e ? 0 : -1,
        children: (0, I.jsx)(N, { width: h, height: h }),
      }),
    ],
  });
}
(0, F.createContext)({ variant: `contained`, size: `standard` });
var Lt = { item: `fA-i89vM`, sizeSm: `upKQi1if`, selected: `bwTXJDSQ` };
function Rt({ as: e, selected: t = !1, size: n = `md`, className: r, children: i, ...a }) {
  let o = e ?? `div`,
    s = [Lt.item, n === `sm` ? Lt.sizeSm : ``, t ? Lt.selected : ``, r ?? ``]
      .filter(Boolean)
      .join(` `);
  return (0, I.jsx)(o, { "data-component": `EdsSideNavItem`, className: s, ...a, children: i });
}
var J = {
  switch: `LqZKp0dY`,
  disabled: `_12LsrwOp`,
  loading: `sq9HtjMe`,
  input: `_2lNz9dOr`,
  boundingBox: `wPmUTl-v`,
  device: `NyOztpWk`,
  handle: `cK6M6tz1`,
  spinner: `bLa4dTGX`,
  spin: `YI17Y9qN`,
  sizeLg: `tgQBQ-mV`,
  label: `_4kxDeU7C`,
};
function zt({
  checked: e,
  onChange: t,
  disabled: n = !1,
  label: r,
  "aria-label": i,
  size: a = `md`,
  loading: o = !1,
  className: s,
  ...c
}) {
  return (0, I.jsxs)(`label`, {
    "data-component": `EdsSwitch`,
    className: [
      J.switch,
      a === `lg` ? J.sizeLg : ``,
      n ? J.disabled : ``,
      o ? J.loading : ``,
      s ?? ``,
    ]
      .filter(Boolean)
      .join(` `),
    children: [
      (0, I.jsx)(`input`, {
        type: `checkbox`,
        role: `switch`,
        className: J.input,
        checked: e,
        onChange: (e) => {
          o || t(e.target.checked);
        },
        disabled: n,
        "aria-disabled": (o && !n) || void 0,
        "aria-busy": o || void 0,
        "aria-label": i ?? r,
        "aria-checked": e,
        ...c,
      }),
      (0, I.jsx)(`span`, {
        className: J.boundingBox,
        "aria-hidden": `true`,
        children: (0, I.jsx)(`span`, {
          className: J.device,
          children: (0, I.jsx)(`span`, {
            className: J.handle,
            children: o && (0, I.jsx)(T, { className: `${J.spinner} animation-essential` }),
          }),
        }),
      }),
      r && (0, I.jsx)(`span`, { className: J.label, children: r }),
    ],
  });
}
var Bt = 16,
  Vt = 0.5;
function Ht(e, t, n) {
  return t === 1 ? e * Bt : t === 2 ? e * n : e;
}
function Ut(e, t) {
  if (t.ctrlKey || !t.cancelable) return !1;
  let n = e.scrollWidth - e.clientWidth;
  if (n <= 0 || Math.abs(t.deltaY) <= Math.abs(t.deltaX) || t.deltaY === 0) return !1;
  let r = getComputedStyle(e).direction === `rtl`,
    i = Ht(t.deltaY, t.deltaMode, e.clientWidth),
    a = r ? -i : i,
    o = r ? -n : 0,
    s = Math.min(r ? 0 : n, Math.max(o, e.scrollLeft + a));
  return Math.abs(s - e.scrollLeft) < Vt ? !1 : (t.preventDefault(), (e.scrollLeft = s), !0);
}
function Wt() {
  let [e, t] = (0, F.useState)(null);
  return (
    (0, F.useEffect)(() => {
      if (!e) return;
      let t = (t) => {
        Ut(e, t);
      };
      return (
        e.addEventListener(`wheel`, t, { passive: !1 }), () => e.removeEventListener(`wheel`, t)
      );
    }, [e]),
    t
  );
}
var Y = {
  tabList: `YDbO0SKp`,
  tab: `X3KAUJby`,
  selected: `oTwjXpab`,
  panel: `RuuwgH3Q`,
  fill: `_-5hLyrW4`,
  panelFill: `JlilsxzF`,
  header: `uIjMDwOx`,
  divider: `NI88-8T1`,
  tabRow: `uVfxZPcq`,
  trailing: `pHeV7VbP`,
};
function Gt({
  tabs: e,
  value: t,
  onChange: n,
  ariaLabel: r,
  testIdPrefix: i = `eds-tab`,
  className: a,
  fill: o = !1,
  trailing: s,
  divider: c = !1,
  headerClassName: l,
}) {
  let u = (0, F.useId)(),
    d = Wt(),
    f = e.filter((e) => !e.disabled),
    p = (e) => {
      n(e), document.getElementById(`${u}-tab-${e}`)?.focus();
    },
    m = (e) => {
      if (f.length === 0) return;
      let n = (f.findIndex((e) => e.id === t) + e + f.length) % f.length;
      p(f[n].id);
    },
    h = (e) => {
      let t = getComputedStyle(e.currentTarget).direction === `rtl` ? -1 : 1;
      switch (e.key) {
        case `ArrowRight`:
          m(t);
          break;
        case `ArrowLeft`:
          m(-t);
          break;
        case `Home`:
          f.length > 0 && p(f[0].id);
          break;
        case `End`:
          f.length > 0 && p(f[f.length - 1].id);
          break;
        default:
          return;
      }
      e.preventDefault();
    },
    g = e.find((e) => e.id === t);
  return (0, I.jsxs)(`div`, {
    "data-component": `EdsTabs`,
    className: [o ? Y.fill : ``, a].filter(Boolean).join(` `),
    children: [
      (0, I.jsxs)(`div`, {
        className: [Y.header, s ? Y.tabRow : ``, c ? Y.divider : ``, l].filter(Boolean).join(` `),
        children: [
          (0, I.jsx)(`div`, {
            ref: d,
            role: `tablist`,
            "aria-label": r,
            className: Y.tabList,
            onKeyDown: h,
            children: e.map((e) => {
              let r = e.id === t;
              return (0, I.jsx)(
                `button`,
                {
                  type: `button`,
                  role: `tab`,
                  id: `${u}-tab-${e.id}`,
                  "aria-controls": `${u}-panel-${e.id}`,
                  "aria-selected": r,
                  disabled: e.disabled,
                  tabIndex: r ? 0 : -1,
                  className: `${Y.tab} ${r ? Y.selected : ``}`,
                  "data-testid": `${i}-${e.id}`,
                  onClick: () => {
                    r || n(e.id);
                  },
                  children: e.label,
                },
                e.id,
              );
            }),
          }),
          s && (0, I.jsx)(`div`, { className: Y.trailing, children: s }),
        ],
      }),
      g &&
        (0, I.jsx)(
          `div`,
          {
            role: `tabpanel`,
            id: `${u}-panel-${g.id}`,
            "aria-labelledby": `${u}-tab-${g.id}`,
            tabIndex: 0,
            className: [Y.panel, o ? Y.panelFill : ``].filter(Boolean).join(` `),
            "data-testid": `${i}-panel`,
            children: g.content,
          },
          g.id,
        ),
    ],
  });
}
var Kt = {
  tag: `FaBOKEfv`,
  icon: `_5ko2HC-n`,
  interactive: `ZocIGPCv`,
  default: `t46K2c8Z`,
  scrim: `m7u5bYN0`,
  amber: `_80AyEWY9`,
  green: `_1CgdJzhE`,
  red: `_9Hwe8dKl`,
  blue: `LhUsJj7F`,
  purple: `wtGZEJ79`,
  high: `_6Y-q1yur`,
  sm: `sHzmyvbo`,
  md: `_0LHrJ7fO`,
  lg: `bf2h5UXW`,
};
function qt({
  label: e,
  icon: t,
  size: n = `md`,
  color: r = `default`,
  emphasis: i = `low`,
  className: a,
  onClick: o,
  ...s
}) {
  let c = [Kt.tag, Kt[n], Kt[r], i === `high` ? Kt.high : ``, o ? Kt.interactive : ``, a ?? ``]
      .filter(Boolean)
      .join(` `),
    l = t
      ? (0, I.jsxs)(I.Fragment, {
          children: [
            (0, I.jsx)(`span`, { className: Kt.icon, children: t }),
            e != null && (0, I.jsx)(`span`, { children: e }),
          ],
        })
      : e;
  return o
    ? (0, I.jsx)(`button`, {
        type: `button`,
        "data-component": `EdsTag`,
        "data-testid": `eds-tag`,
        className: c,
        onClick: o,
        ...s,
        children: l,
      })
    : (0, I.jsx)(`span`, {
        "data-component": `EdsTag`,
        "data-testid": `eds-tag`,
        className: c,
        ...s,
        children: l,
      });
}
var Jt = {
  field: `u4mFA0Ky`,
  input: `-lxv-Gn7`,
  disabled: `IDgiSjl0`,
  labelled: `tX4zT-G2`,
  label: `myBY0KnN`,
  error: `KCSGA8GY`,
};
function Yt({
  value: e,
  onChange: t,
  startAdornment: n,
  endAdornment: r,
  label: i,
  error: a = !1,
  disabled: o = !1,
  className: s,
  id: c,
  ...l
}) {
  let u = (0, F.useId)(),
    d = c ?? u,
    f = (0, I.jsxs)(`div`, {
      className: [Jt.field, o ? Jt.disabled : ``, a ? Jt.error : ``, i === void 0 ? (s ?? ``) : ``]
        .filter(Boolean)
        .join(` `),
      "data-component": `EdsTextField`,
      children: [
        n,
        (0, I.jsx)(`input`, {
          id: d,
          className: Jt.input,
          value: e,
          onChange: (e) => t(e.target.value),
          disabled: o,
          "aria-invalid": a || void 0,
          ...l,
        }),
        r,
      ],
    });
  return i === void 0
    ? f
    : (0, I.jsxs)(`div`, {
        className: [Jt.labelled, s].filter(Boolean).join(` `),
        children: [(0, I.jsx)(`label`, { className: Jt.label, htmlFor: d, children: i }), f],
      });
}
var X = {
  toggle: `tGQ1Ti8M`,
  disabled: `Y6r4jRU6`,
  input: `_3rdWhzgV`,
  track: `QB8B4zpB`,
  sm: `_7vfOS-HU`,
  md: `Ab-yR6Ws`,
  thumb: `Mqdw73ZB`,
  label: `ii2m1SGQ`,
};
function Xt({
  checked: e,
  onChange: t,
  disabled: n = !1,
  loading: r = !1,
  size: i = `md`,
  label: a,
  "aria-label": o,
  className: s,
  ...c
}) {
  return (0, I.jsxs)(`label`, {
    "data-component": `EdsToggle`,
    "data-testid": `eds-toggle`,
    className: `${X.toggle} ${n || r ? X.disabled : ``} ${s ?? ``}`,
    children: [
      (0, I.jsx)(`input`, {
        type: `checkbox`,
        role: `switch`,
        className: X.input,
        checked: e,
        onChange: (e) => {
          r || t(e.target.checked);
        },
        disabled: n,
        "aria-disabled": (r && !n) || void 0,
        "aria-busy": r || void 0,
        "aria-label": o ?? a,
        "aria-checked": e,
        ...c,
      }),
      (0, I.jsx)(`span`, {
        className: `${X.track} ${X[i]}`,
        children: (0, I.jsx)(`span`, { className: `${X.thumb} ${X[i]}` }),
      }),
      a && (0, I.jsx)(`span`, { className: X.label, children: a }),
    ],
  });
}
var Zt = {
  group: `mSTN2cL6`,
  pill: `ah2-8ywb`,
  toolbar: `_3lWQjklY`,
  toolbarSelected: `_9TdXsU2h`,
  outline: `tpqZMMWk`,
  outlineSelected: `mAs-a-5w`,
  segmentedGroup: `cq3F2uE-`,
  segmented: `UKCFcffp`,
  segmentedSelected: `_7fjCJfEO`,
};
function Qt(e) {
  let {
      items: t,
      ariaLabel: n,
      testIdPrefix: r = `eds-toggle`,
      className: i,
      variant: a = `toolbar`,
    } = e,
    [o, s] = (0, F.useState)(null),
    c = (0, F.useRef)(new Map()),
    l = t.filter((e) => !e.disabled),
    u = (t) => e.value === t,
    d = l.find((e) => u(e.id))?.id ?? l[0]?.id,
    f = o !== null && l.some((e) => e.id === o) ? o : d,
    p = (e) => {
      let t = l[e];
      t && c.current.get(t.id)?.focus();
    },
    m = (e) => {
      if (l.length === 0) return;
      let t = l.findIndex((e) => e.id === f);
      p((t + e + l.length) % l.length);
    },
    h = (e) => {
      let t = getComputedStyle(e.currentTarget).direction === `rtl` ? -1 : 1;
      switch (e.key) {
        case `ArrowRight`:
          m(t);
          break;
        case `ArrowLeft`:
          m(-t);
          break;
        case `Home`:
          p(0);
          break;
        case `End`:
          p(l.length - 1);
          break;
        default:
          return;
      }
      e.preventDefault();
    },
    g = (t) => {
      e.value !== t && e.onChange(t);
    };
  return (0, I.jsx)(`fieldset`, {
    "data-component": `EdsToggleGroup`,
    "aria-label": n,
    className: [Zt.group, a === `segmented` && Zt.segmentedGroup, i].filter(Boolean).join(` `),
    onKeyDown: h,
    children: t.map((e) => {
      let t = u(e.id);
      return (0, I.jsx)(
        `button`,
        {
          type: `button`,
          ref: (t) => {
            t ? c.current.set(e.id, t) : c.current.delete(e.id);
          },
          "aria-pressed": t,
          disabled: e.disabled,
          tabIndex: e.id === f ? 0 : -1,
          className: [Zt.pill, Zt[a], t && Zt[`${a}Selected`]].filter(Boolean).join(` `),
          "data-testid": `${r}-${e.id}`,
          onFocus: () => s(e.id),
          onClick: () => g(e.id),
          children: e.label,
        },
        e.id,
      );
    }),
  });
}
var Z = {
    wrapper: `-Zh9tv94`,
    tooltip: `yfMP1R4V`,
    visible: `e522BFJj`,
    arrow: `Pq35OAcs`,
    arrowTop: `f5dfCmro`,
    arrowBottom: `wDnQiU6i`,
    arrowLeft: `K-tGKhDh`,
    arrowRight: `u-JlsXAa`,
  },
  $t = { top: Z.arrowTop, bottom: Z.arrowBottom, left: Z.arrowLeft, right: Z.arrowRight };
function en(e, t) {
  return t ? (e === `left` ? `right` : e === `right` ? `left` : e) : e;
}
var tn = 100,
  nn = 200;
function rn({
  content: e,
  placement: t = `top`,
  delay: n = tn,
  disabled: r = !1,
  className: i,
  open: a,
  collisionBoundary: o,
  children: s,
}) {
  let c = a !== void 0,
    [l, u] = (0, F.useState)(!1),
    [d, f] = (0, F.useState)(!1),
    [p, m] = (0, F.useState)({ top: 0, left: 0 }),
    [h, g] = (0, F.useState)(t),
    _ = (0, F.useRef)(null),
    v = (0, F.useRef)(null),
    y = (0, F.useRef)(void 0),
    b = (0, F.useRef)(void 0),
    x = (0, F.useId)(),
    S = le() === `rtl`,
    C = (0, F.useId)();
  de(C, v, { active: d, radius: 4, remeasureKey: `${p.top},${p.left}` });
  let w = (0, F.useCallback)(() => {
      let e = _.current,
        n = v.current;
      if (!e || !n) return;
      let r = e.getBoundingClientRect(),
        i = n.getBoundingClientRect(),
        a = 8;
      if (o) {
        let e = document.querySelector(o);
        e && (a = Math.max(8, e.getBoundingClientRect().bottom));
      }
      let s = en(t, S),
        c = s;
      s === `top` && r.top - i.height - 8 < a
        ? (c = `bottom`)
        : s === `bottom` && r.bottom + 8 + i.height > window.innerHeight - 8
          ? (c = `top`)
          : s === `left` && r.left - i.width - 8 < 8
            ? (c = `right`)
            : s === `right` && r.right + 8 + i.width > window.innerWidth - 8 && (c = `left`);
      let l = 0,
        u = 0;
      switch (c) {
        case `top`:
          (l = r.top - i.height - 8), (u = r.left + (r.width - i.width) / 2);
          break;
        case `bottom`:
          (l = r.bottom + 8), (u = r.left + (r.width - i.width) / 2);
          break;
        case `left`:
          (l = r.top + (r.height - i.height) / 2), (u = r.left - i.width - 8);
          break;
        case `right`:
          (l = r.top + (r.height - i.height) / 2), (u = r.right + 8);
      }
      (u = Math.max(8, Math.min(u, window.innerWidth - i.width - 8))),
        (l = Math.max(a, Math.min(l, window.innerHeight - i.height - 8))),
        m({ top: l, left: u }),
        g(c);
    }, [t, o, S]),
    T = (0, F.useCallback)(() => {
      r ||
        (clearTimeout(b.current),
        clearTimeout(y.current),
        (y.current = setTimeout(() => {
          u(!0), f(!0);
        }, n)));
    }, [n, r]),
    E = (0, F.useCallback)(() => {
      clearTimeout(y.current),
        (window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches ?? !1)
          ? (f(!1), u(!1))
          : (f(!1), clearTimeout(b.current), (b.current = setTimeout(() => u(!1), nn)));
    }, []);
  return (
    (0, F.useLayoutEffect)(() => {
      l && w();
    }, [l, w]),
    (0, F.useEffect)(() => {
      if (!l) return;
      let e = 0,
        t = () => {
          e ||= requestAnimationFrame(() => {
            (e = 0), w();
          });
        };
      return (
        window.addEventListener(`scroll`, t, !0),
        window.addEventListener(`resize`, t),
        () => {
          e && cancelAnimationFrame(e),
            window.removeEventListener(`scroll`, t, !0),
            window.removeEventListener(`resize`, t);
        }
      );
    }, [l, w]),
    (0, F.useEffect)(() => {
      if (!d) return;
      let e = (e) => {
        e.key === `Escape` && E();
      };
      return (
        document.addEventListener(`keydown`, e), () => document.removeEventListener(`keydown`, e)
      );
    }, [d, E]),
    (0, F.useEffect)(() => {
      c && (a ? T() : E());
    }, [c, a, T, E]),
    (0, F.useEffect)(
      () => () => {
        clearTimeout(y.current), clearTimeout(b.current);
      },
      [],
    ),
    (0, I.jsxs)(I.Fragment, {
      children: [
        (0, I.jsx)(`div`, {
          ref: _,
          className: i ? `${Z.wrapper} ${i}` : Z.wrapper,
          onMouseEnter: c ? void 0 : T,
          onMouseLeave: c ? void 0 : E,
          onFocus: c ? void 0 : T,
          onBlur: c ? void 0 : E,
          "aria-describedby": d ? x : void 0,
          "data-component": `EdsTooltip`,
          "data-testid": `eds-tooltip-trigger`,
          children: s,
        }),
        l &&
          (0, Ze.createPortal)(
            (0, I.jsxs)(`div`, {
              ref: v,
              id: x,
              role: `tooltip`,
              className: `${Z.tooltip} ${d ? Z.visible : ``}`,
              style: { top: p.top, left: p.left },
              "data-testid": `eds-tooltip`,
              children: [e, (0, I.jsx)(`span`, { className: `${Z.arrow} ${$t[h]}` })],
            }),
            document.body,
          ),
      ],
    })
  );
}
var an = `data-focus-scope`,
  on = `data-focus-scope-ignore`,
  sn = `data-focus-scope-tabbable`,
  cn = {
    scopeRef: { current: null },
    focusRef: { current: !1 },
    cacheRef: {
      get current() {
        return new Map();
      },
    },
  },
  ln = F.createContext(cn),
  un = ({ children: e, scopeRef: t }) => {
    let n = F.useRef(cn.cacheRef.current),
      r = F.useRef(cn.focusRef.current),
      [i, a] = F.useState(cn.scopeRef);
    return (
      F.useLayoutEffect(() => {
        let e = t.current;
        e !== null && (e.setAttribute(an, ``), a({ current: e }));
      }, [t]),
      (0, I.jsx)(ln.Provider, { value: { scopeRef: i, cacheRef: n, focusRef: r }, children: e })
    );
  },
  dn = (e, { state: t }) => {
    let { cacheRef: n } = F.useContext(ln);
    F.useEffect(() => {
      let r = e.current;
      if (r === null) return;
      let i = n.current,
        a = {};
      return (
        t.groups.forEach(({ name: e, loop: n = !1, index: i }) => {
          a[e] = {
            name: e,
            skip: t.skip,
            loop: n,
            suppressed: t.suppressed,
            index: i,
            node: r,
            tabbables: t.tabbables,
          };
        }),
        i.set(r, a),
        () => {
          i.delete(r);
        }
      );
    }, [e, t.groups, t.skip, t.suppressed, t.index, t.tabbables, n]);
  },
  fn = (e, t) => {
    let n = e.node.compareDocumentPosition(t.node);
    return n & Node.DOCUMENT_POSITION_FOLLOWING || n & Node.DOCUMENT_POSITION_CONTAINED_BY
      ? -1
      : n & Node.DOCUMENT_POSITION_PRECEDING || n & Node.DOCUMENT_POSITION_CONTAINS
        ? 1
        : 0;
  },
  pn = ({ cache: e, name: t, tabbable: n, sort: r = `document` }) => {
    let i = [...e.entries()]
      .reduce((e, [, r]) => {
        let i = r[t];
        if (i === void 0) return e;
        let { tabbables: a, skip: o, ...s } = i;
        return (
          o ||
            (n && a.length > 0
              ? e.push(...a.map((e) => ({ ...s, node: e, parent: s.node })))
              : e.push({ ...s, parent: null })),
          e
        );
      }, [])
      .sort(r === `document` ? fn : (e, t) => (e.index || 0) - (t.index || 0));
    return i.map((e, t) => {
      let n = t === 0 || (e.parent !== null && i[t - 1].parent !== e.parent),
        r = t === i.length - 1 || (e.parent !== null && i[t + 1].parent !== e.parent);
      return { ...e, first: n, last: r };
    });
  },
  mn = (e, { state: t, setState: n }) => {
    let { focusRef: r, cacheRef: i } = F.useContext(ln);
    return (
      F.useEffect(() => {
        let i = e.current;
        if (i === null) return;
        let a = new AbortController(),
          o = !1;
        return (
          i.addEventListener(`mousedown`, () => (o = !t.click), { signal: a.signal }),
          i.addEventListener(`mouseup`, () => (o = !1), { signal: a.signal }),
          i.addEventListener(
            `focus`,
            () => {
              o || n((e) => ({ ...e, active: !0, focused: !0 }));
            },
            { signal: a.signal },
          ),
          i.addEventListener(
            `blur`,
            () => {
              o ||
                (r.current && n((e) => ({ ...e, active: !1 })), n((e) => ({ ...e, focused: !1 })));
            },
            { signal: a.signal },
          ),
          i.addEventListener(
            `focusin`,
            () => {
              o || n((e) => ({ ...e, activeIn: !0, focusedIn: !0 }));
            },
            { signal: a.signal },
          ),
          i.addEventListener(
            `focusout`,
            () => {
              o ||
                (r.current && n((e) => ({ ...e, activeIn: !1 })),
                n((e) => ({ ...e, focusedIn: !1 })));
            },
            { signal: a.signal },
          ),
          () => {
            a.abort();
          }
        );
      }, [e, t.click, n, r]),
      F.useEffect(() => {
        let e = new AbortController();
        return (
          t.tabbables.forEach((n) => {
            t.suppressed
              ? ((n.tabIndex = -1),
                n.addEventListener(`focus`, () => (n.tabIndex = 0), { signal: e.signal }),
                n.addEventListener(`blur`, () => (n.tabIndex = -1), { signal: e.signal }))
              : (n.tabIndex = 0);
          }),
          () => {
            e.abort();
          }
        );
      }, [t.suppressed, t.tabbables]),
      F.useCallback(
        ({ type: n, name: a, tabbable: o, sort: s, onOutOfBounds: c }) => {
          let l = pn({ cache: i.current, name: a || t.names[0], tabbable: o, sort: s });
          if (n === `self`) {
            let t = l.find((t) => t.node === e.current || (t.parent === e.current && t.first));
            if (t === void 0) return;
            (r.current = !0), t.node.focus();
          }
          if (n === `first` || n === `last`) {
            let e = n === `first` ? 0 : l.length - 1;
            (r.current = !0), l[e].node.focus();
          }
          if (n === `previous` || n === `next`) {
            let e = (e) => e.parent === document.activeElement || e.node === document.activeElement,
              t;
            if (n === `next`) {
              for (let n = l.length - 1; n >= 0; n--)
                if (e(l[n])) {
                  t = l[n];
                  break;
                }
            } else t = l.find(e);
            if (t === void 0) return;
            let { loop: i, first: a, last: s, node: u, parent: d } = t;
            o === `first` &&
              (l = l.filter(
                (e) => e.parent === null || e.node === u || (e.first && e.parent !== d),
              ));
            let f = n === `next` ? 1 : -1,
              p = l.indexOf(t) + f,
              m = p;
            m < 0 && (m = i ? l.length - 1 : 0),
              m >= l.length && (m = i ? 0 : l.length - 1),
              (r.current = !0),
              l[m].node.focus(),
              (p < 0 || p >= l.length) && c?.({ first: a, last: s, loop: i });
          }
          r.current = !1;
        },
        [e, r, i, t.names],
      )
    );
  },
  hn = [
    `button:enabled`,
    `select:enabled`,
    `textarea:enabled`,
    `input:enabled`,
    `a[href]`,
    `[tabindex]`,
  ],
  gn = (e, t) => {
    let n = [...e.querySelectorAll(hn.join(`,`))];
    return (
      (n = n.filter((e) => {
        let n = e.closest(`[${an}]`) === t,
          r = e.hasAttribute(on) === !1,
          i = e.hasAttribute(`data-focus-scope-tabbable`) || e.tabIndex >= 0,
          a = !e.checkVisibility || e.checkVisibility({ visibilityProperty: !0 });
        return n && r && i && a;
      })),
      n.forEach((e) => {
        e.setAttribute(sn, ``);
      }),
      n
    );
  },
  _n = {
    skip: !1,
    active: !1,
    activeIn: !1,
    suppressed: !1,
    focused: !1,
    focusedIn: !1,
    click: !1,
    groups: [],
    names: [],
    tabbables: [],
  },
  vn = (e, t) => {
    let [n, r] = F.useState(0),
      { scopeRef: i, cacheRef: a } = F.useContext(ln),
      o = F.useRef(void 0),
      [s, c] = F.useState(_n);
    return (
      F.useEffect(() => {
        let e = i.current;
        if (e === null) return;
        let t = new MutationObserver((e) => {
          e.find(({ type: e }) => e === `childList`) && r((e) => e + 1);
        });
        return (
          t.observe(e, { childList: !0, subtree: !0 }),
          () => {
            t.disconnect();
          }
        );
      }, [i]),
      F.useLayoutEffect(() => {
        let n = i.current,
          r = e.current;
        if (n === null || r === null) return;
        let {
          skip: a = _n.skip,
          ignore: s = !1,
          initialActive: l = _n.active,
          suppressed: u = _n.suppressed,
          click: d = _n.click,
          index: f,
          groups: p,
        } = typeof t == `function` ? t(r) : t;
        s ? r.setAttribute(on, ``) : r.removeAttribute(on),
          c((e) => {
            let t = {
              ...e,
              skip: a,
              active: o.current === void 0 ? l : e.active,
              activeIn: o.current === void 0 ? l : e.activeIn,
              suppressed: u,
              click: d,
              index: f,
              groups: p,
              names: p.map(({ name: e }) => e),
              tabbables: gn(r, n),
            };
            return (o.current = l), t;
          });
      }, [e, i, a, t, n]),
      { state: s, setState: c }
    );
  },
  yn = (e, t) => {
    let { state: n, setState: r } = vn(e, t),
      { index: i, names: a, skip: o, active: s, activeIn: c, focused: l, focusedIn: u } = n;
    dn(e, { state: n, setState: r });
    let d = mn(e, { state: n, setState: r });
    return {
      index: i,
      names: a,
      skip: o,
      active: s,
      activeIn: c,
      focused: l,
      focusedIn: u,
      focus: (e) => d({ type: `self`, ...e }),
      focusFirst: (e) => d({ type: `first`, ...e }),
      focusLast: (e) => d({ type: `last`, ...e }),
      focusNext: (e) => d({ type: `next`, ...e }),
      focusPrevious: (e) => d({ type: `previous`, ...e }),
    };
  };
function bn(e, t = 0, n = []) {
  return F.Children.toArray(e).reduce(
    (e, r, i) => (
      F.isValidElement(r) && r.type === F.Fragment
        ? e.push(...bn(r.props.children, t + 1, n.concat(r.key ?? i)))
        : F.isValidElement(r)
          ? e.push(F.cloneElement(r, { key: n.concat(String(r.key)).join(`.`) }))
          : e.push(r),
      e
    ),
    [],
  );
}
var xn = (e, t = !1) => (t ? bn(e) : F.Children.toArray(e)).filter((e) => F.isValidElement(e));
function Sn(...e) {
  return (t) => {
    for (let n of e) n != null && (typeof n == `function` ? n(t) : (n.current = t));
  };
}
var Q = {
    tableBase: `k0OuKSi0`,
    th: `_5GM300nk`,
    stickyHeader: `Pr-uW9v1`,
    tbody: `bvUrm8cc`,
    tr: `_7Xox3Qau`,
    tbodyMd: `-wFHXOpd`,
    tbodyLg: `XxAxDaND`,
    td: `b-Rbj4r8`,
    numeric: `CUg5togF`,
    skeleton: `dJfJFyJd`,
    cell: `CzGb2rSI`,
    column: `HDGYYSV9`,
    sortLabel: `cLPX2PQm`,
    orderIcon: `XZP20B3k`,
    emptyMessageLoadingIndicatorContainer: `JhmyB0i7`,
    emptyMessageDescription: `YEGp0LQ-`,
    collapsibleIconButton: `_-0C18KFo`,
    collapsibleIcon: `Ak5jNHLa`,
    collapsibleIconExpanded: `rHB-DG6j`,
    collapsibleInlineIconButton: `SifyOVhO`,
    collapsibleInlineCellContent: `_1WDF759e`,
    noStretchCell: `DTqqUqt5`,
    emptyMessageCell: `XjWQraP0`,
  },
  $ = () => {},
  Cn = {
    loading: !1,
    isEmptyBody: !1,
    columns: 0,
    collapsible: !1,
    maxDepth: 0,
    sortable: !1,
    activeRow: 0,
    setActiveRow: $,
    onStateChange: $,
  },
  wn = F.createContext(Cn),
  Tn = ({
    children: e,
    loading: t,
    isEmptyBody: n,
    columns: r,
    collapsible: i,
    maxDepth: a,
    selection: o,
    selectionColumnLabel: s,
    selectionAllInputLabel: c,
    selectionInputLabel: l,
    sortable: u,
    onStateChange: d = Cn.onStateChange,
  }) => {
    let [f, p] = F.useState(Cn.activeRow);
    return (0, I.jsx)(wn.Provider, {
      value: {
        loading: t,
        isEmptyBody: n,
        columns: r,
        activeRow: f,
        setActiveRow: p,
        collapsible: i,
        maxDepth: a,
        selection: o,
        selectionColumnLabel: s,
        selectionAllInputLabel: c,
        selectionInputLabel: l,
        sortable: u,
        onStateChange: d,
      },
      children: e,
    });
  },
  En = () => F.useContext(wn),
  Dn = class {
    componentName;
    constructor(e) {
      this.componentName = e;
    }
    setName(e) {
      this.componentName = e;
    }
    createLogger(e) {
      return (...e) => {};
    }
    error = this.createLogger(`error`);
    log = this.createLogger(`log`);
    warn = this.createLogger(`warn`);
    debug = this.createLogger(`debug`);
  };
function On() {
  return typeof document < `u` && document.documentElement.lang
    ? document.documentElement.lang
    : typeof navigator < `u` && navigator.language
      ? navigator.language
      : `en`;
}
var kn = F.createContext({ section: `body` }),
  An = ({ children: e, section: t, loading: n, loadingLabel: r }) =>
    (0, I.jsx)(kn.Provider, { value: { section: t, loading: n, loadingLabel: r }, children: e }),
  jn = () => F.useContext(kn),
  Mn = new Dn(`TableStateContext`),
  Nn = {
    initRef: { current: !1 },
    rowsRef: {
      get current() {
        return new Map();
      },
    },
    rowsIdMapRef: {
      get current() {
        return new Map();
      },
    },
    columnsRef: {
      get current() {
        return new Map();
      },
    },
    columnsIdMapRef: {
      get current() {
        return new Map();
      },
    },
    prevented: !1,
    selectable: !1,
    selectedAll: !1,
    setSelectedAll: $,
    uncheckAll: $,
    checkAll: $,
    swapAll: $,
  },
  Pn = F.createContext(Nn),
  Fn = ({ children: e, defaultSelectedAll: t }) => {
    let { isEmptyBody: n, loading: r, selection: i, onStateChange: a } = En(),
      o = F.useRef(Nn.initRef.current),
      s = F.useRef(Nn.rowsRef.current),
      c = F.useRef(Nn.rowsIdMapRef.current),
      l = F.useRef(Nn.columnsRef.current),
      u = F.useRef(Nn.columnsIdMapRef.current);
    F.useEffect(() => {
      o.current = !0;
    }, [o]);
    let d = n || r;
    F.useLayoutEffect(() => {
      a((e) => (d ? { ...e, rows: {}, selectedId: null, selectedIds: [] } : e));
    }, [d, a]);
    let f = n && !r ? !1 : !!i,
      p = F.useMemo(() => t, [t]),
      [m, h] = F.useState(p);
    F.useLayoutEffect(() => {
      h(p);
    }, [p]);
    let {
      uncheckAll: g,
      checkAll: _,
      swapAll: v,
    } = F.useMemo(() => {
      let e = (e) => {
        if (d || i !== `multiple`) return;
        let t = e === void 0 ? m !== !0 : e;
        s.current.forEach(({ setState: e }) => {
          e((e) => (e.selected === void 0 || e.selected === t ? e : { ...e, selected: t }));
        }),
          h(t);
      };
      return { uncheckAll: () => e(!1), checkAll: () => e(!0), swapAll: () => e() };
    }, [d, i, s, m, h]);
    return (
      F.useLayoutEffect(() => {
        let e = (e, t) => {
            let n = c.current.get(e);
            if (n === void 0) return;
            let r = s.current.get(n);
            r === void 0
              ? Mn.error(`"${e}" does not exist. Pass the "id" property to the component.`)
              : t(r);
          },
          t = (e, t) => {
            let n = u.current.get(e);
            if (n === void 0) return;
            let r = l.current.get(n);
            r === void 0
              ? Mn.error(`"${e}" does not exist. Pass the "id" property to the component.`)
              : t(r);
          };
        a((n) => ({
          ...n,
          expand: (t) => e(t, (e) => e.expand()),
          collapse: (t) => e(t, (e) => e.collapse()),
          toggle: (t) => e(t, (e) => e.toggle()),
          select: (t) => e(t, (e) => e.select()),
          uncheck: (t) => {
            t ? e(t, (e) => e.uncheck()) : g();
          },
          check: (t) => {
            t ? e(t, (e) => e.check()) : _();
          },
          swap: (t) => e(t, (e) => e.swap()),
          sort: (e, n) => t(e, (e) => e.sort(n)),
        }));
      }, [a, s, c, l, u, g, _]),
      (0, I.jsx)(Pn.Provider, {
        value: {
          initRef: o,
          rowsRef: s,
          rowsIdMapRef: c,
          columnsRef: l,
          columnsIdMapRef: u,
          prevented: d,
          selectable: f,
          selectedAll: m,
          setSelectedAll: h,
          uncheckAll: g,
          checkAll: _,
          swapAll: v,
        },
        children: e,
      })
    );
  },
  In = () => F.useContext(Pn),
  Ln = ({
    id: e,
    index: t,
    parentIndex: n,
    subRows: r,
    defaultExpanded: i,
    defaultHidden: a,
    selectable: o,
    defaultSelected: s,
    defaultParentSelected: c,
  }) => {
    let { loading: l, selection: u, onStateChange: d } = En(),
      { section: f } = jn(),
      {
        initRef: p,
        rowsRef: m,
        rowsIdMapRef: h,
        prevented: g,
        selectable: _,
        setSelectedAll: v,
      } = In(),
      y = f === `body` && r.length > 0,
      b = _ && o && f === `body` && n === t,
      x = F.useMemo(() => ({ selected: b ? s === !0 : c === !0 || void 0 }), [b, s, c]),
      S = F.useMemo(() => ({ expanded: y ? i === !0 : void 0 }), [y, i]),
      C = F.useMemo(() => ({ hidden: a === !0 }), [a]),
      [w, T] = F.useState({ ...x, ...S, ...C });
    F.useLayoutEffect(() => {
      T((e) => ({ ...e, ...x }));
    }, [x]),
      F.useLayoutEffect(() => {
        T((e) => ({ ...e, ...S }));
      }, [S]),
      F.useLayoutEffect(() => {
        T((e) => ({ ...e, ...C }));
      }, [C]),
      F.useLayoutEffect(() => {
        if (!p.current || y) return;
        let e = m.current.get(n);
        if (e === void 0) return;
        let t = e.state.expanded;
        if (t === void 0) return;
        let r = !t;
        T((e) => (e.hidden === r ? e : { ...e, hidden: r }));
      }, [n, p, m, y]),
      F.useLayoutEffect(() => {
        if (b) return;
        let e = m.current.get(n);
        if (e === void 0) return;
        let t = e.state.selected;
        t !== void 0 && T((e) => (e.selected === t ? e : { ...e, selected: t }));
      }, [n, m, b]);
    let {
        expand: E,
        collapse: D,
        toggle: O,
      } = F.useMemo(() => {
        let e = (t) => {
            t.forEach((t) => {
              let n = m.current.get(t);
              n !== void 0 &&
                (n.setState((e) => (e.hidden ? e : { ...e, hidden: !0 })), e(n.subRows));
            });
          },
          i = (e, t) => {
            e.forEach((e) => {
              let n = m.current.get(e);
              n !== void 0 &&
                (n.setState((e) => ({ ...e, selected: t, hidden: !1 })),
                n.state.expanded && i(n.subRows, t));
            });
          },
          a = (a) => {
            if (l || y === !1) return;
            let o = m.current.get(t);
            if (o === void 0) return;
            let s = a === void 0 ? !o.state.expanded : a;
            if (o.state.expanded !== s) {
              if ((o.setState((e) => ({ ...e, expanded: s, hidden: !1 })), s)) {
                let e = m.current.get(n);
                i(r, e?.state.selected);
              } else e(r);
            }
          };
        return { expand: () => a(!0), collapse: () => a(!1), toggle: () => a() };
      }, [t, n, String(r), l, m, y]),
      k = F.useCallback(
        (e, t) => {
          e.forEach((e) => {
            let n = m.current.get(e);
            n !== void 0 && (n.setState((e) => ({ ...e, selected: t })), k(n.subRows, t));
          });
        },
        [m],
      ),
      A = F.useCallback(
        (e) => {
          let t = [];
          return (
            e.forEach((e) => {
              t.push(e);
              let n = m.current.get(e);
              n && t.push(...A(n.subRows));
            }),
            t
          );
        },
        [m],
      ),
      ee = F.useCallback(() => {
        if (g || u !== `single` || b === !1) return;
        let e = new Set([t, ...A(r)]);
        m.current.forEach(({ setState: n }, r) => {
          n((n) =>
            n.selected === void 0
              ? n
              : r === t
                ? n.selected === !1
                  ? { ...n, selected: !0 }
                  : n
                : e.has(r)
                  ? n
                  : n.selected === !0
                    ? { ...n, selected: !1 }
                    : n,
          );
        }),
          k(r, !0);
      }, [t, g, u, m, b, r, k, A]),
      {
        uncheck: j,
        check: M,
        swap: N,
      } = F.useMemo(() => {
        let e = (e) => {
          if (g || u !== `multiple` || b === !1) return;
          let n = m.current.get(t);
          if (n === void 0) return;
          let i = e === void 0 ? !n.state.selected : e;
          n.setState((e) => ({ ...e, selected: i })), k(r, i);
          let a = A(r),
            o = 0,
            s = 0;
          m.current.forEach(({ state: e }, n) => {
            if (e.selected !== void 0) {
              o += 1;
              let r;
              (r = n === t || a.includes(n) ? i : e.selected), r && (s += 1);
            }
          }),
            v(() => (s === 0 ? !1 : o === s || `indeterminate`));
        };
        return { uncheck: () => e(!1), check: () => e(!0), swap: () => e() };
      }, [t, g, u, v, m, b, r, k, A]);
    return (
      F.useLayoutEffect(() => {
        if (g || f === `head`) return;
        let n = m.current,
          i = h.current;
        return (
          n.set(t, {
            id: e,
            subRows: r,
            state: w,
            expand: E,
            collapse: D,
            toggle: O,
            select: ee,
            uncheck: j,
            check: M,
            swap: N,
            setState: T,
          }),
          i.set(e, t),
          () => {
            n.delete(t), i.delete(e);
          }
        );
      }, [e, t, r, g, f, m, h, w, E, D, O, ee, j, M, N]),
      F.useLayoutEffect(() => {
        if (!(g || f === `head`))
          return (
            d((t) => ({
              ...t,
              rows: {
                ...t.rows,
                [e]: {
                  id: e,
                  collapsible: y,
                  expanded: w.expanded,
                  selectable: b,
                  selected: w.selected,
                },
              },
            })),
            () => {
              d((t) => (delete t.rows[e], { ...t, rows: t.rows }));
            }
          );
      }, [e, g, f, y, b, w.expanded, w.selected, d]),
      F.useLayoutEffect(() => {
        if (!(g || f === `head`))
          return (
            d((t) =>
              u === `single`
                ? w.selected
                  ? { ...t, selectedId: e }
                  : t
                : u === `multiple`
                  ? {
                      ...t,
                      selectedIds: w.selected
                        ? t.selectedIds.concat(e)
                        : t.selectedIds.filter((t) => e !== t),
                    }
                  : t,
            ),
            () => {
              d((t) =>
                u === `single`
                  ? e === t.selectedId
                    ? { ...t, selectedId: null }
                    : t
                  : u === `multiple`
                    ? { ...t, selectedIds: t.selectedIds.filter((t) => e !== t) }
                    : t,
              );
            }
          );
      }, [e, g, f, u, w.selected, d]),
      { ...w, expand: E, collapse: D, toggle: O, select: ee, uncheck: j, check: M, swap: N }
    );
  },
  Rn = ({ id: e, index: t, sortable: n = !1, defaultOrder: r }) => {
    let i = On(),
      { onStateChange: a } = En(),
      { columnsRef: o, columnsIdMapRef: s, prevented: c } = In(),
      l = F.useMemo(() => ({ order: n ? r || `none` : void 0 }), [n, r]),
      [u, d] = F.useState({ ...l });
    F.useLayoutEffect(() => {
      d((e) => ({ ...e, ...l }));
    }, [l]);
    let f = F.useCallback(
      (r) => {
        !c &&
          n &&
          (o.current.forEach(({ setState: e }, n) => {
            e((e) =>
              e.order === void 0
                ? e
                : n === t
                  ? { ...e, order: r }
                  : e.order === `none`
                    ? e
                    : { ...e, order: `none` },
            );
          }),
          a((t) => ({
            ...t,
            sorted: {
              id: e,
              order: r,
              to: (t, n) => {
                if (r === `none`) return 0;
                let a = JSON.stringify(t[e]),
                  o = JSON.stringify(n[e]),
                  s = a.localeCompare(o, i);
                return r === `descending` ? -s : s;
              },
            },
          })));
      },
      [e, t, n, i, a, o, c],
    );
    return (
      F.useLayoutEffect(() => {
        let n = o.current,
          r = s.current;
        return (
          n.set(t, { id: e, sort: f, state: u, setState: d }),
          r.set(e, t),
          () => {
            n.delete(t), r.delete(e);
          }
        );
      }, [e, t, o, s, u, f]),
      F.useLayoutEffect(
        () => (
          a((t) => ({
            ...t,
            columns: { ...t.columns, [e]: { id: e, sortable: n, order: u.order } },
          })),
          () => {
            a((t) => (delete t.columns[e], { ...t, columns: t.columns }));
          }
        ),
        [e, n, a, u.order],
      ),
      { ...u, sort: f }
    );
  },
  zn = (0, F.forwardRef)(function ({ className: e, ...t }, n) {
    return (0, I.jsx)(`table`, { ...t, className: w(Q.tableBase, e), ref: n });
  }),
  Bn = (0, F.forwardRef)(function ({ className: e, numeric: t, ...n }, r) {
    return (0, I.jsx)(`th`, { ...n, className: w(e, Q.th, t && Q.numeric), ref: r });
  }),
  Vn = (0, F.forwardRef)(function (e, t) {
    return (0, I.jsx)(`thead`, { ...e, ref: t });
  }),
  Hn = (0, F.forwardRef)(function ({ className: e, ...t }, n) {
    return (0, I.jsx)(`tbody`, { ...t, className: w(e, Q.tbody, Q.tbodyMd), ref: n });
  }),
  Un = (0, F.forwardRef)(function ({ className: e, ...t }, n) {
    return (0, I.jsx)(`tr`, { ...t, className: w(e, Q.tr), ref: n });
  }),
  Wn = (0, F.forwardRef)(function ({ className: e, numeric: t, ...n }, r) {
    return (0, I.jsx)(`td`, { ...n, className: w(e, Q.td, t && Q.numeric), ref: r });
  }),
  Gn = (e) => `${e}-row`,
  Kn = F.forwardRef(function (
    {
      children: e,
      className: t,
      selection: n,
      selectionColumnLabel: r,
      selectionAllInputLabel: i,
      selectionInputLabel: a,
      onStateChange: o,
      stickyHeader: s,
      ...c
    },
    l,
  ) {
    let u = F.useRef(null),
      [d, f] = xn(e, !0),
      [p] = xn(d?.props.children, !0),
      m = xn(p?.props.children, !0),
      h = xn(f?.props.children, !0),
      g = h.length === 0,
      _ = f?.props?.loading || !1,
      v,
      y = !1,
      b = m.some((e) => e.props.sortable),
      x = new Map(),
      S = [];
    h.forEach((e, t) => {
      let n = e.props.subRow,
        r = n === void 0 || n === !1 ? 0 : n === !0 ? 1 : n,
        i = S.length;
      r > i && (r = i), (S.length = r);
      let a = r === 0 ? t : S[r - 1],
        o = { index: t, depth: r, parentIndex: a, subRows: [] };
      if ((x.set(t, o), r > 0)) {
        let e = x.get(a);
        e && e.subRows.push(t);
      }
      S[r] = t;
    });
    let C = 0;
    for (let [, e] of x) e.depth > C && (C = e.depth);
    let T = new Map();
    for (let [, e] of x) {
      let t = e.depth === 0 ? -1 : e.parentIndex,
        n = T.get(t);
      n || ((n = []), T.set(t, n)), n.push(e.index);
    }
    let E = (e) => {
      if (e.depth === 0) return !1;
      let t = x.get(e.parentIndex);
      return t ? h[t.index].props.defaultExpanded !== !0 || E(t) : !1;
    };
    for (let [e, t] of x) {
      let r = t.depth + 1,
        i = T.get(t.depth === 0 ? -1 : t.parentIndex) || [],
        a = i.indexOf(e) + 1,
        o = i.length;
      if (t.depth === 0) {
        let { defaultExpanded: i, selectable: s = !0, defaultSelected: c } = h[e].props;
        t.subRows.length === 0 && (i = void 0),
          n &&
            s &&
            (v === void 0
              ? (v = c === !0)
              : v === !1
                ? (v = c ? `indeterminate` : !1)
                : v === !0 && ((v = c ? !0 : `indeterminate`), n === `single` && (c = void 0))),
          (h[e] = F.cloneElement(h[e], {
            _parentIndex: e,
            _index: e,
            _level: r,
            _posinset: a,
            _setsize: o,
            _subRows: t.subRows,
            defaultExpanded: i,
            defaultSelected: c,
          })),
          y === !1 && t.subRows.length > 0 && (y = !0);
      } else {
        let n = h[e].props.defaultExpanded;
        t.subRows.length === 0 && (n = void 0), y === !1 && t.subRows.length > 0 && (y = !0);
        let i = t;
        for (; i.depth > 0; ) {
          let e = x.get(i.parentIndex);
          if (!e) break;
          i = e;
        }
        let s = h[i.index].props.defaultSelected;
        h[e] = F.cloneElement(h[e], {
          _parentIndex: t.parentIndex,
          _index: e,
          _level: r,
          _posinset: a,
          _setsize: o,
          _subRows: t.subRows,
          _defaultHidden: E(t),
          _defaultParentSelected: s === !0 || void 0,
          defaultExpanded: n,
          defaultSelected: void 0,
        });
      }
    }
    let D = p
        ? [
            F.cloneElement(p, {
              _parentIndex: -1,
              _index: -1,
              subRow: void 0,
              defaultExpanded: void 0,
              defaultSelected: void 0,
            }),
          ]
        : null,
      O = [
        d ? F.cloneElement(d, { children: D }) : null,
        f ? F.cloneElement(f, { children: h }) : null,
      ];
    return (0, I.jsx)(un, {
      scopeRef: u,
      children: (0, I.jsx)(Tn, {
        loading: _,
        isEmptyBody: g,
        columns: m.length || 1,
        collapsible: y,
        maxDepth: C,
        selection: n,
        selectionColumnLabel: r,
        selectionAllInputLabel: i,
        selectionInputLabel: a,
        sortable: b,
        onStateChange: o,
        children: (0, I.jsx)(Fn, {
          defaultSelectedAll: v || !1,
          children: (0, I.jsx)(zn, {
            ...c,
            ref: Sn(l, u),
            className: w(t, Q.table, s && Q.stickyHeader),
            role: `treegrid`,
            "aria-multiselectable": n === `multiple`,
            children: O,
          }),
        }),
      }),
    });
  }),
  qn = {
    index: 0,
    suppressed: !0,
    skip: !1,
    focusScopeRef: {
      get current() {
        return { row: { focus: $ }, cell: { focusFirst: $, focusLast: $ } };
      },
      set current(e) {},
    },
  },
  Jn = F.createContext(qn),
  Yn = ({ children: e, index: t, suppressed: n, skip: r, focusScopeRef: i }) =>
    (0, I.jsx)(Jn.Provider, {
      value: { index: t, suppressed: n, skip: r, focusScopeRef: i },
      children: e,
    }),
  Xn = () => F.useContext(Jn),
  Zn = (e) => `row-cell-${e}`,
  Qn = (e) => `column-cell-${e}`,
  $n = `var(--eds-spacing-px-24)`,
  er = F.forwardRef(function (
    {
      children: e,
      _virtual: t,
      _selectable: n = !1,
      _collapsible: r = !1,
      _sortable: i = !1,
      _index: a = 0,
      className: o,
      noStretch: s = !1,
      onKeyDownCapture: c,
      ...l
    },
    u,
  ) {
    let d = F.useRef(null),
      { selection: f, sortable: p } = En(),
      { section: m, loading: h, loadingLabel: g } = jn(),
      { index: _, suppressed: v, skip: y, focusScopeRef: b } = Xn(),
      {
        names: [x, S],
        focused: C,
        focusFirst: T,
        focusLast: E,
        focusPrevious: D,
        focusNext: O,
      } = yn(
        d,
        F.useMemo(
          () => ({
            skip: (m === `head` && f !== `multiple` && !p) || r || y,
            ignore: !0,
            click: i,
            suppressed: v,
            groups: [{ name: Zn(_) }, { name: Qn(a) }],
          }),
          [r, i, a, f, p, m, _, v, y],
        ),
      );
    return (
      F.useEffect(() => {
        (b.current.cell.focusFirst = () => T({ name: x, tabbable: !0 })),
          (b.current.cell.focusLast = () => E({ name: x, tabbable: !0 }));
      }, [b, x, T, E]),
      (0, I.jsx)(m === `body` ? Wn : Bn, {
        ...l,
        ref: Sn(u, d),
        className: w(o, Q.cell, s && Q.noStretchCell),
        role: m === `body` ? `gridcell` : void 0,
        tabIndex: r ? void 0 : C ? 0 : -1,
        onKeyDownCapture: (e) => {
          if (
            (c?.(e),
            [`ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`].includes(e.key))
          ) {
            if (e.currentTarget.contains(e.target) === !1) return;
            let t = e.target;
            if (t.getAttribute?.(`aria-expanded`) === `true` && t.hasAttribute?.(`aria-haspopup`))
              return;
            e.preventDefault(),
              e.stopPropagation(),
              [`ArrowLeft`, `ArrowRight`].includes(e.key) &&
                (e.key === `ArrowLeft` ? D : O)({
                  name: x,
                  tabbable: !0,
                  onOutOfBounds:
                    e.key === `ArrowRight` || m === `head` ? void 0 : b.current.row.focus,
                }),
              [`ArrowUp`, `ArrowDown`].includes(e.key) &&
                (e.key === `ArrowUp` ? D : O)({ name: S, tabbable: `first` }),
              [`Home`, `End`].includes(e.key) &&
                (e.key === `Home` ? T : E)({ name: e.ctrlKey ? S : x, tabbable: !0 });
          }
        },
        children: h ? (0, I.jsx)(pe, { sizeVar: $n, "aria-label": g, className: Q.skeleton }) : e,
      })
    );
  }),
  tr = (e) => {
    let { icon: t, title: n, description: r, loading: i, loadingLabel: a, button: o } = e,
      { label: s, ...c } = o || {};
    return (0, I.jsxs)(ve, {
      direction: `column`,
      align: `center`,
      gap: `16`,
      children: [
        i
          ? (0, I.jsx)(ve, {
              align: `center`,
              justify: `center`,
              className: Q.emptyMessageLoadingIndicatorContainer,
              children: (0, I.jsx)(T, {
                "aria-label": a,
                role: `progressbar`,
                width: 24,
                height: 24,
              }),
            })
          : t && (0, I.jsx)(t, { width: 40, height: 40, "aria-hidden": `true` }),
        (0, I.jsxs)(ve, {
          direction: `column`,
          align: `center`,
          gap: `4`,
          children: [
            n && (0, I.jsx)(B, { variant: `heading-md`, children: n }),
            r &&
              (0, I.jsx)(B, {
                variant: `body-md`,
                color: `secondary`,
                className: Q.emptyMessageDescription,
                children: r,
              }),
          ],
        }),
        s && (0, I.jsx)(Ae, { ...c, size: `lg`, variant: `primary`, children: s }),
      ],
    });
  };
function nr(e) {
  return (0, I.jsx)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    width: 12,
    height: 12,
    viewBox: `0 0 12 12`,
    fill: `currentColor`,
    "aria-hidden": `true`,
    ...e,
    children: (0, I.jsx)(`path`, {
      fillRule: `evenodd`,
      clipRule: `evenodd`,
      d: `M1.46967 3.96967C1.76256 3.67678 2.23744 3.67678 2.53033 3.96967L6 7.43934L9.46967 3.96967C9.76256 3.67678 10.2374 3.67678 10.5303 3.96967C10.8232 4.26256 10.8232 4.73744 10.5303 5.03033L6 9.56066L1.46967 5.03033C1.17678 4.73744 1.17678 4.26256 1.46967 3.96967Z`,
    }),
  });
}
var rr = `var(--eds-spacing-px-16)`,
  ir = `var(--eds-spacing-px-24)`,
  ar = F.forwardRef(function (
    {
      children: e,
      _virtual: t,
      _parentIndex: n = 0,
      _index: r = 0,
      _subRows: i = [],
      _posinset: a = 1,
      _setsize: o = 1,
      _defaultHidden: s,
      _defaultParentSelected: c,
      _level: l = 1,
      id: u,
      className: d,
      subRow: f = !1,
      selectable: p = !0,
      defaultExpanded: m,
      defaultSelected: h,
      onClick: g,
      onDoubleClick: _,
      onKeyDown: v,
      onKeyUp: y,
      ...b
    },
    x,
  ) {
    let S = (0, F.useId)(),
      C = u || S,
      T = F.useRef(null),
      E = (e) => e.target instanceof Node && (T.current?.contains(e.target) ?? !1),
      D = F.useRef(qn.focusScopeRef.current),
      {
        isEmptyBody: O,
        collapsible: k,
        maxDepth: A,
        activeRow: ee,
        setActiveRow: j,
        selection: M,
        selectionColumnLabel: N,
        selectionAllInputLabel: te,
        selectionInputLabel: ne,
        sortable: re,
      } = En(),
      { section: P } = jn(),
      [ie, ae] = F.useState(!0),
      [oe, se] = F.useState(!1),
      {
        focusedIn: ce,
        focus: le,
        focusFirst: ue,
        focusLast: de,
        focusPrevious: fe,
        focusNext: pe,
      } = yn(
        T,
        F.useMemo(
          () => ({
            skip: oe,
            click: P === `body` && !f && M !== void 0,
            suppressed: ie,
            groups: [{ name: Gn(P) }],
          }),
          [f, P, M, ie, oe],
        ),
      );
    F.useEffect(() => {
      D.current.row.focus = le;
    }, [le]),
      F.useEffect(() => {
        ce && j(P === `head` ? Cn.activeRow : r);
      }, [r, j, P, ce]),
      F.useEffect(() => {
        O && j(Cn.activeRow);
      }, [O, j]);
    let { selectable: L, selectedAll: R, checkAll: me, swapAll: he } = In(),
      {
        expanded: ge,
        selected: _e,
        hidden: z,
        expand: ye,
        collapse: be,
        toggle: xe,
        select: Se,
        swap: B,
      } = Ln({
        id: C,
        parentIndex: n,
        index: r,
        subRows: i,
        defaultExpanded: m,
        defaultHidden: s,
        selectable: p,
        defaultSelected: h,
        defaultParentSelected: c,
      }),
      Ce = ee === r;
    F.useEffect(() => {
      ae(!Ce);
    }, [Ce]),
      F.useEffect(() => {
        se(z);
      }, [z]),
      F.useEffect(() => {
        Ce && z && j(n);
      }, [n, j, z, Ce]);
    let V = w(Q.collapsibleIcon, ge && Q.collapsibleIconExpanded),
      Te = k && l > 1,
      Ee = xn(e, !0);
    return (0, I.jsx)(Yn, {
      suppressed: ie,
      skip: oe,
      index: r,
      focusScopeRef: D,
      children: (0, I.jsxs)(Un, {
        ...b,
        ref: Sn(x, T),
        id: C,
        className: w(d, Q.row),
        role: P === `body` ? `row` : void 0,
        tabIndex: Ce ? 0 : -1,
        hidden: z,
        "aria-selected": (_e && !f) || void 0,
        "aria-expanded": ge,
        "data-state-parent-selected": _e && f ? !0 : void 0,
        "aria-level": P === `body` ? l : void 0,
        "aria-posinset": P === `body` ? a : void 0,
        "aria-setsize": P === `body` ? o : void 0,
        onClick: (e) => {
          E(e) && (g?.(e), Se(), P === `body` && B());
        },
        onDoubleClick: (e) => {
          E(e) && (_?.(e), xe());
        },
        onKeyDown: (e) => {
          if (E(e))
            switch ((v?.(e), e.key)) {
              case `ArrowLeft`:
                ge && be();
                break;
              case `ArrowRight`:
                ge === !1 ? ye() : D.current.cell.focusFirst();
                break;
              case `ArrowUp`: {
                let e;
                (re || M === `multiple`) &&
                  (e = ({ first: e }) => {
                    e && ue({ name: Zn(-1), tabbable: !0 });
                  }),
                  fe({ onOutOfBounds: e });
                break;
              }
              case `ArrowDown`:
                pe();
                break;
              case `Home`:
                ue();
                break;
              case `End`:
                de();
                break;
              case `Space`:
                e.target === T.current && e.preventDefault();
            }
        },
        onKeyUp: (e) => {
          E(e) &&
            (y?.(e),
            (e.target === T.current || e.shiftKey) &&
              e.code === `Space` &&
              (Se(), P === `head` && he(), P === `body` && B()),
            e.ctrlKey && e.code === `KeyA` && me());
        },
        children: [
          L &&
            (0, I.jsxs)(er, {
              _virtual: !0,
              _selectable: !0,
              _index: k ? -2 : -1,
              noStretch: !0,
              onKeyUp: (e) => {
                e.ctrlKey && e.code === `Space` && (e.preventDefault(), me());
              },
              children: [
                P === `head` && N && (0, I.jsx)(we, { children: N }),
                M === `single` &&
                  _e !== void 0 &&
                  !f &&
                  (0, I.jsx)(Pt, {
                    checked: _e,
                    buttonProps: { "aria-controls": C },
                    "aria-label": ne,
                  }),
                M === `multiple` &&
                  P === `head` &&
                  (0, I.jsx)(Me, {
                    checked: R,
                    buttonProps: { "aria-controls": C },
                    "aria-label": te,
                    onClick: he,
                  }),
                M === `multiple` &&
                  _e !== void 0 &&
                  !f &&
                  (0, I.jsx)(Me, {
                    checked: _e,
                    buttonProps: { "aria-controls": C },
                    "aria-label": ne,
                  }),
              ],
            }),
          k &&
            !Te &&
            (0, I.jsx)(er, {
              _virtual: !0,
              _collapsible: !0,
              _index: -1,
              noStretch: !0,
              "aria-hidden": !0,
              style: {
                boxSizing: A > 0 ? `border-box` : void 0,
                minWidth: A > 0 ? `calc(${rr} * 2 + ${ir})` : void 0,
              },
              children:
                ge === void 0
                  ? null
                  : (0, I.jsx)(qe, {
                      as: `div`,
                      className: Q.collapsibleIconButton,
                      icon: (0, I.jsx)(nr, { className: V }),
                      variant: `ghost`,
                      size: `sm`,
                      "aria-hidden": !0,
                      onClick: (e) => {
                        e.stopPropagation(), xe();
                      },
                    }),
            }),
          Ee.map((e, t) => {
            if (Te && t === 0) {
              let n =
                ge === void 0
                  ? e.props.children
                  : (0, I.jsxs)(ve, {
                      direction: `row`,
                      align: `center`,
                      children: [
                        (0, I.jsx)(qe, {
                          as: `div`,
                          className: w(Q.collapsibleIconButton, Q.collapsibleInlineIconButton),
                          icon: (0, I.jsx)(nr, { className: V }),
                          variant: `ghost`,
                          size: `sm`,
                          "aria-hidden": !0,
                          tabIndex: -1,
                          onClick: (e) => {
                            e.stopPropagation(), xe();
                          },
                        }),
                        (0, I.jsx)(`div`, {
                          className: Q.collapsibleInlineCellContent,
                          children: e.props.children,
                        }),
                      ],
                    });
              return F.cloneElement(e, {
                _index: t,
                colSpan: 2,
                style: {
                  ...e.props.style,
                  paddingInlineStart: `calc(${l - 1} * (${rr} * 2 + ${ir}) + ${rr})`,
                },
                children: n,
              });
            }
            return F.cloneElement(e, { _index: t });
          }),
        ],
      }),
    });
  }),
  or = new Dn(`TableBody`),
  sr = F.forwardRef(function (e, t) {
    let {
        children: n,
        loading: r,
        loadingLabel: i,
        emptyLoadingRows: a = 5,
        emptyMessage: o,
        ...s
      } = e,
      { isEmptyBody: c, columns: l } = En(),
      { icon: u, title: d, description: f, loading: p, loadingLabel: m, button: h } = o || {},
      g = !!(u || d || f || h?.label);
    return (
      r && !i && or.error("`loadingLabel` is required when `loading === true`."),
      c &&
        !g &&
        !r &&
        or.warn(
          "Consider using the `emptyMessage` property if there are no results or in case of errors.",
        ),
      (0, I.jsx)(An, {
        section: `body`,
        loading: r,
        loadingLabel: i,
        children: (0, I.jsx)(Hn, {
          ...s,
          ref: t,
          children: c
            ? r
              ? Array.from({ length: a }).map((e, t) =>
                  (0, I.jsx)(
                    ar,
                    {
                      _virtual: !0,
                      _parentIndex: t,
                      _index: t,
                      _posinset: t + 1,
                      _setsize: a,
                      children: Array.from({ length: l }).map((e, t) =>
                        (0, I.jsx)(er, { _virtual: !0, _index: t }, t),
                      ),
                    },
                    t,
                  ),
                )
              : g
                ? (0, I.jsx)(ar, {
                    _virtual: !0,
                    children: (0, I.jsx)(er, {
                      _virtual: !0,
                      className: Q.emptyMessageCell,
                      colSpan: 100,
                      children: (0, I.jsx)(tr, {
                        icon: u,
                        title: d,
                        description: f,
                        loading: p,
                        loadingLabel: m,
                        button: h,
                      }),
                    }),
                  })
                : null
            : n,
        }),
      })
    );
  }),
  cr = F.forwardRef(function (
    {
      children: e,
      _index: t = 0,
      className: n,
      id: r,
      sortable: i,
      defaultOrder: a,
      onClick: o,
      onKeyUp: s,
      ...c
    },
    l,
  ) {
    let u = (0, F.useId)(),
      d = r || u,
      { order: f, sort: p } = Rn({ id: d, index: t, sortable: i, defaultOrder: a }),
      h = f === `ascending` ? `descending` : `ascending`,
      g = m;
    return (
      f === `ascending` && (g = x),
      f === `descending` && (g = C),
      (0, I.jsx)(er, {
        _index: t,
        _sortable: i,
        ref: l,
        className: w(n, Q.column),
        id: d,
        "aria-sort": f,
        onClick: (e) => {
          o?.(e), p(h);
        },
        onKeyUp: (e) => {
          s?.(e), e.key === `Enter` && p(h);
        },
        ...c,
        children: f
          ? (0, I.jsxs)(`span`, {
              className: Q.sortLabel,
              children: [
                (0, I.jsx)(`span`, { children: e }),
                (0, I.jsx)(g, { className: Q.orderIcon, width: 16, height: 16 }),
              ],
            })
          : e,
      })
    );
  }),
  lr = F.forwardRef(function ({ children: e, ...t }, n) {
    return (0, I.jsx)(An, {
      section: `head`,
      children: (0, I.jsx)(Vn, { ...t, ref: n, children: e }),
    });
  }),
  ur = () => {
    let [e, t] = F.useState({
      rows: {},
      columns: {},
      selectedId: null,
      selectedIds: [],
      sorted: null,
      expand: $,
      collapse: $,
      toggle: $,
      select: $,
      uncheck: $,
      check: $,
      swap: $,
      sort: $,
    });
    return { ...e, onChange: t };
  };
export {
  ze as A,
  pe as B,
  xt as C,
  Je as D,
  Xe as E,
  ke as F,
  De as I,
  we as L,
  Pe as M,
  Me as N,
  qe as O,
  Ae as P,
  B as R,
  mt as S,
  $e as T,
  It as _,
  ar as a,
  Ct as b,
  rn as c,
  Yt as d,
  qt as f,
  Rt as g,
  zt as h,
  sr as i,
  Le as j,
  We as k,
  Qt as l,
  Wt as m,
  lr as n,
  er as o,
  Gt as p,
  cr as r,
  Kn as s,
  ur as t,
  Xt as u,
  At as v,
  rt as w,
  pt as x,
  Et as y,
  ve as z,
};
//# sourceMappingURL=eds.js.map
