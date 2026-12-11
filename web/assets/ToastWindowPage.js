const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/notificationStore.js",
      "assets/rolldown-runtime.js",
      "assets/global.js",
      "assets/global.css",
      "assets/ipc.js",
    ]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import { I as t, N as n } from "./eds.js";
import { H as r, Rt as i, U as a, Yt as o, Z as s, n as c, xt as l } from "./icons.js";
import { d as u, s as d, t as f } from "./notificationStore.js";
import { S as ee, a as p, c as m, n as h, x as g } from "./global.js";
import { B as _ } from "./EdsViewModeSelect.js";
import {
  B as v,
  G as y,
  H as b,
  J as x,
  K as S,
  Pn as C,
  R as w,
  U as T,
  V as E,
  W as D,
  Y as O,
  q as k,
  z as A,
} from "./main.js";
var j = e(ee(), 1),
  M = {
    avatar: `yAPtEmHw`,
    small: `R8Wvjr2L`,
    disc: `_4cIeZMt2`,
    only: `IfVgQMR-`,
    source: `mIjfOZRD`,
    target: `hmJSAhXI`,
    person: `Atf8jaFz`,
    image: `qfVib66l`,
    imageLoaded: `_-8CVCdv8`,
    gradientAmber: `rCixNc8x`,
    gradientBlue: `l6HLItU6`,
    gradientCyan: `uSqBM38w`,
    gradientGreen: `YekFyoVG`,
    gradientIndigo: `qbmOGPD6`,
    gradientLime: `oSlWVwqh`,
    gradientOrange: `_2Gv1BVHQ`,
    gradientPink: `U5UCleIL`,
    gradientPurple: `Y1ZpZops`,
    gradientRed: `pnhDGEf1`,
    gradientYellow: `Q0TFVw0Q`,
  },
  N = g(),
  P = {
    amber: M.gradientAmber,
    blue: M.gradientBlue,
    cyan: M.gradientCyan,
    green: M.gradientGreen,
    indigo: M.gradientIndigo,
    lime: M.gradientLime,
    orange: M.gradientOrange,
    pink: M.gradientPink,
    purple: M.gradientPurple,
    red: M.gradientRed,
    yellow: M.gradientYellow,
  };
function F() {
  return (0, N.jsx)(`svg`, {
    className: M.person,
    viewBox: `0 0 48 48`,
    "aria-hidden": `true`,
    focusable: `false`,
    children: (0, N.jsx)(`path`, {
      d: `M24 9.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17ZM5 50c0-11 8.5-19 19-19s19 8 19 19Z`,
    }),
  });
}
function I(e, t) {
  let n = e.startsWith(`img:`) || e.includes(`//img.localhost/`) ? `launcher` : `overlay`;
  m(`warn`, `Toast.AvatarImageFailed`, `avatar disc image failed to load; keeping the picture`, {
    context: { source: n, position: t },
  });
}
function L({ disc: e, allowImage: t, position: n }) {
  let r = t ? e.src : void 0,
    [i, a] = (0, j.useState)(null),
    [o, s] = (0, j.useState)(null),
    c = !!r && o !== r,
    l = c && i === r;
  return (0, N.jsxs)(`span`, {
    className: `${M.disc} ${M[n]} ${P[e.gradient]}`,
    "data-testid": n === `target` ? h.toast.avatarDiscTarget : h.toast.avatarDisc,
    "data-avatar-state": l ? `image` : `fallback`,
    children: [
      !l && (e.initial ? (0, N.jsx)(`span`, { children: e.initial }) : (0, N.jsx)(F, {})),
      c &&
        (0, N.jsx)(
          `img`,
          {
            src: r,
            alt: ``,
            className: `${M.image} ${l ? M.imageLoaded : ``}`,
            onLoad: () => a(r ?? null),
            onError: () => {
              s(r ?? null), r && I(r, n);
            },
          },
          r,
        ),
    ],
  });
}
function R({ avatar: e, size: t = `md` }) {
  let n = e.layout !== `partial`,
    [r, i] = e.discs;
  return (0, N.jsx)(`span`, {
    className: t === `sm` ? `${M.avatar} ${M.small}` : M.avatar,
    "data-testid": h.toast.avatar,
    "data-avatar-layout": e.layout,
    children:
      e.layout === `single` || !i
        ? (0, N.jsx)(L, { disc: r, allowImage: n, position: `only` })
        : (0, N.jsxs)(N.Fragment, {
            children: [
              (0, N.jsx)(L, { disc: r, allowImage: n, position: `source` }),
              (0, N.jsx)(L, { disc: i, allowImage: n, position: `target` }),
            ],
          }),
  });
}
var z = {
    container: `DFUdaIfD`,
    toast: `_1iXI-vul`,
    slideIn: `qu39oNUe`,
    toastOnHole: `QBCmUZPH`,
    toastFadeIn: `xkljIiAm`,
    header: `_3ZeIdtFV`,
    appName: `Ro-SIqzL`,
    appIcon: `_5X10bS5S`,
    appNameText: `bWA2Dj6Q`,
    dismissButton: `-MBIMk6V`,
    body: `Xl9zb-O0`,
    bodyTop: `_2jt2SNEt`,
    media: `nIpHWivF`,
    mediaIcon: `R4doTorN`,
    mediaType: `Bv5sG4bj`,
    mediaRound: `BglPbqgF`,
    mediaCover: `VnM9kAaL`,
    mediaImage: `E-MfACa9`,
    text: `GWEjvFu8`,
    title: `n8hvY9Bu`,
    name: `GVnmiGOG`,
    lines: `XP8-uC8v`,
    description: `O4ASqAAe`,
    summaryMediaRow: `EvQAXSBm`,
    summaryMedia: `DeoT-GZ-`,
    summaryText: `TOHrirHA`,
    actions: `-Mj2xRId`,
    actionButton: `i92sMrya`,
    primaryAction: `-SLsfrtr`,
    secondaryAction: `aKro06gU`,
    info: `RpVrGgeW`,
    success: `RxzEetvF`,
    error: `Uw-Ie25D`,
    warning: `wefxa1mk`,
  },
  B = `M6.28571 8.55472L12 4L17.7143 8.55472L22 6.65692L20.7299 17.3707C20.6097 17.9614 20.1714 18.4201 19.6138 18.5386L12.4003 19.9705C12.2154 20.0098 12.0249 20.0098 11.84 19.9705L4.14286 18.707C3.58525 18.5885 3.14688 18.1298 3.02671 17.5391L2 6.65692L6.28571 8.55472Z`;
function te() {
  let e = (0, j.useId)();
  return (0, N.jsxs)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: `0 0 24 24`,
    width: 26,
    height: 26,
    fill: `none`,
    "aria-hidden": `true`,
    children: [
      (0, N.jsx)(`path`, { fillRule: `evenodd`, clipRule: `evenodd`, d: B, fill: `#FAD958` }),
      (0, N.jsx)(`path`, {
        fillRule: `evenodd`,
        clipRule: `evenodd`,
        d: B,
        fill: `url(#${e})`,
        style: { mixBlendMode: `soft-light` },
      }),
      (0, N.jsx)(`defs`, {
        children: (0, N.jsxs)(`linearGradient`, {
          id: e,
          x1: `17.7143`,
          y1: `13.1092`,
          x2: `10.9601`,
          y2: `15.379`,
          gradientUnits: `userSpaceOnUse`,
          children: [
            (0, N.jsx)(`stop`, { stopColor: `white`, stopOpacity: `0` }),
            (0, N.jsx)(`stop`, { offset: `0.175`, stopColor: `white` }),
            (0, N.jsx)(`stop`, { offset: `0.76`, stopColor: `white` }),
            (0, N.jsx)(`stop`, { offset: `1`, stopColor: `white`, stopOpacity: `0` }),
          ],
        }),
      }),
    ],
  });
}
function ne({ icon: e }) {
  switch (e) {
    case `party-leader`:
      return (0, N.jsx)(te, {});
    case `party-joinable`:
      return (0, N.jsx)(r, { width: 24, height: 24 });
    case `party-invite-only`:
      return (0, N.jsx)(a, { width: 24, height: 24 });
  }
}
var re = /(<b>|<\/b>|<br\s*\/?>)/i;
function V(e) {
  let t = [],
    n = !1;
  for (let r of e.split(re)) {
    if (r === ``) continue;
    let e = r.toLowerCase();
    e === `<b>`
      ? (n = !0)
      : e === `</b>`
        ? (n = !1)
        : e.startsWith(`<br`)
          ? t.push({ br: !0 })
          : t.push({ text: r, bold: n });
  }
  return t;
}
function H(e) {
  return e
    .map((e) =>
      `br` in e
        ? `
`
        : e.text,
    )
    .join(``);
}
var U = Intl.Segmenter,
  W = U ? new U(void 0, { granularity: `word` }) : null,
  G = /[\p{L}\p{N}]/u,
  K =
    /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}\p{Script=Lao}\p{Script=Khmer}\p{Script=Myanmar}]/u;
function q(e, t) {
  if (t === ``) return [];
  let n = W ? new Set([...W.segment(e)].map((e) => e.index).concat(e.length)) : null,
    r = (t) =>
      t === 0 ||
      t === e.length ||
      !(G.test(e.charAt(t - 1)) && G.test(e.charAt(t))) ||
      K.test(e.charAt(t - 1)) ||
      K.test(e.charAt(t)) ||
      (n?.has(t) ?? !1),
    i = [];
  for (let n = e.indexOf(t); n !== -1; n = e.indexOf(t, n + 1))
    r(n) && r(n + t.length) && i.push(n);
  return i;
}
function ie(e, t) {
  return q(H(V(e)), ae(t)).length > 0;
}
function ae(e) {
  return H(V(e));
}
function oe(e, t) {
  let n = [],
    r = 0;
  for (let t of e) n.push(r), (r += `br` in t ? 1 : t.text.length);
  let i = q(H(e), t)
    .map((r) => {
      let i = e.findIndex((e, i) => {
        let a = n[i] ?? 0;
        return `text` in e && r >= a && r + t.length <= a + e.text.length;
      });
      return i === -1 ? null : { i, from: r - (n[i] ?? 0) };
    })
    .filter((e) => e !== null);
  if (
    i.some(({ i: t }) => {
      let n = e[t];
      return n !== void 0 && `text` in n && n.bold;
    })
  )
    return e;
  let a = i[0],
    o = a ? e[a.i] : void 0;
  if (!a || !o || !(`text` in o)) return e;
  let s = [
    { text: o.text.slice(0, a.from), bold: !1 },
    { text: t, bold: !0 },
    { text: o.text.slice(a.from + t.length), bold: !1 },
  ].filter((e) => e.text !== ``);
  return [...e.slice(0, a.i), ...s, ...e.slice(a.i + 1)];
}
function J(e, t) {
  let n = t ? oe(V(e), t) : V(e),
    r = [],
    i = 0;
  for (let e of n)
    `br` in e
      ? r.push((0, N.jsx)(`br`, {}, `br-${i++}`))
      : e.bold
        ? r.push((0, N.jsx)(`b`, { children: e.text }, `b-${i++}`))
        : r.push(e.text);
  return r;
}
var se = {
    success: (0, N.jsx)(i, { width: 24, height: 24 }),
    error: (0, N.jsx)(o, { width: 24, height: 24 }),
    warning: (0, N.jsx)(o, { width: 24, height: 24 }),
    info: (0, N.jsx)(s, { width: 24, height: 24 }),
  },
  ce = { success: void 0, error: `alert`, warning: void 0, info: void 0 },
  Y = `summary-announcement-`,
  le = `#joined-`;
function ue(e) {
  let t = X(e.message),
    n = Q(e);
  switch (n.kind) {
    case `none`:
    case `in-message`:
      return t;
    case `inline`:
      return `${n.name} ${t}`;
    case `above`:
      return `${n.name}: ${Z(e).map(X).join(`. `)}`;
  }
}
function de(e, t) {
  let n = Z(e).slice(-t).map(X).join(`. `),
    r = e.gameName?.trim();
  return r ? `${r}: ${n}` : n;
}
function X(e) {
  return e.replace(/<\/?b>/gi, ``).replace(/<br\s*\/?>/gi, `. `);
}
function Z(e) {
  return [...(e.earlierMessages ?? []), e.message];
}
function fe(e) {
  let t = Q(e);
  switch (t.kind) {
    case `none`:
      return { title: J(e.message), description: null };
    case `inline`:
      return {
        title: [(0, N.jsx)(`b`, { children: t.name }, `name`), ` `, ...J(e.message)],
        description: null,
      };
    case `in-message`:
      return { title: J(e.message, t.name), description: null };
    case `above`: {
      let n = J(e.message),
        r = e.titleLayout === `above`,
        i = Z(e);
      if (i.length === 1) return { title: t.name, description: n, ownWords: r };
      let a = (e.messageCount ?? i.length) - i.length,
        o = i.map((e, t) => ({ key: a + t, text: J(e) }));
      return { title: t.name, description: n, lines: o, ownWords: r };
    }
  }
}
function Q(e) {
  let t = e.gameName?.trim();
  return t
    ? e.titleLayout === `inline`
      ? { kind: `inline`, name: t }
      : e.titleLayout !== `above` && ie(e.message, t)
        ? { kind: `in-message`, name: t }
        : { kind: `above`, name: t }
    : { kind: `none` };
}
function pe({ text: e }) {
  let t = e.ownWords ? `auto` : void 0;
  return (0, N.jsx)(`div`, {
    className: z.text,
    children: e.lines
      ? (0, N.jsxs)(N.Fragment, {
          children: [
            (0, N.jsx)(`span`, {
              className: z.name,
              dir: `auto`,
              "data-testid": h.toast.gameName,
              children: e.title,
            }),
            (0, N.jsx)(`span`, {
              className: z.lines,
              "data-testid": h.toast.message,
              children: e.lines.map((e) =>
                (0, N.jsx)(
                  `span`,
                  {
                    className: z.description,
                    dir: t,
                    "data-testid": h.toast.messageLine,
                    children: e.text,
                  },
                  e.key,
                ),
              ),
            }),
          ],
        })
      : e.description
        ? (0, N.jsxs)(N.Fragment, {
            children: [
              (0, N.jsx)(`span`, {
                className: z.name,
                dir: `auto`,
                "data-testid": h.toast.gameName,
                children: e.title,
              }),
              (0, N.jsx)(`span`, {
                className: z.description,
                dir: t,
                "data-testid": h.toast.message,
                children: e.description,
              }),
            ],
          })
        : (0, N.jsx)(`span`, {
            className: z.title,
            "data-testid": h.toast.message,
            children: e.title,
          }),
  });
}
var me = {
  card: {
    avatar: z.media,
    image: `${z.media} ${z.mediaRound}`,
    icon: `${z.media} ${z.mediaIcon}`,
    cover: `${z.media} ${z.mediaCover}`,
    type: `${z.media} ${z.mediaIcon} ${z.mediaType}`,
  },
  summary: {
    avatar: z.summaryMedia,
    image: `${z.summaryMedia} ${z.mediaRound}`,
    icon: `${z.summaryMedia} ${z.mediaIcon}`,
    cover: `${z.summaryMedia} ${z.mediaRound}`,
    type: `${z.summaryMedia} ${z.mediaIcon} ${z.mediaType}`,
  },
};
function he(e, t, n) {
  return e.icon === `none`
    ? null
    : e.icon
      ? { kind: `icon`, icon: e.icon }
      : t
        ? { kind: `avatar`, avatar: t }
        : n && e.socialSource === !0
          ? { kind: `image` }
          : n
            ? { kind: `cover` }
            : { kind: `type` };
}
function ge({ media: e, toast: t, variant: n, onImageError: r }) {
  switch (e.kind) {
    case `avatar`:
      return (0, N.jsx)(R, { avatar: e.avatar, size: n === `summary` ? `sm` : `md` });
    case `icon`:
      return (0, N.jsx)(ne, { icon: e.icon });
    case `type`:
      return se[t.type];
    case `image`:
    case `cover`:
      return (0, N.jsx)(`img`, { src: t.imageUrl, alt: ``, className: z.mediaImage, onError: r });
  }
}
function $({ toast: e, variant: t = `card` }) {
  let [n, r] = (0, j.useState)(!1),
    i = he(
      e,
      e.avatar && e.socialSource === !0 && e.imageUrl ? C(e.avatar, e.imageUrl) : e.avatar,
      !!e.imageUrl && !n,
    );
  return i
    ? (0, N.jsx)(`span`, {
        className: `${me[t][i.kind]} ${t === `summary` ? z[e.type] : ``}`,
        "data-testid": t === `summary` ? h.toast.summaryMedia : h.toast.media,
        "data-media": i.kind,
        "data-icon": i.kind === `icon` ? i.icon : void 0,
        "aria-hidden": `true`,
        children: (0, N.jsx)(ge, { media: i, toast: e, variant: t, onImageError: () => r(!0) }),
      })
    : null;
}
function _e({ onClose: e, closeLabel: t, closeTestId: r = h.toast.dismiss }) {
  let { t: i } = _([`common`, `app`]);
  return (0, N.jsxs)(`div`, {
    className: z.header,
    "data-testid": h.toast.header,
    children: [
      (0, N.jsxs)(`span`, {
        className: z.appName,
        "aria-hidden": `true`,
        children: [
          (0, N.jsx)(`span`, { className: z.appIcon, children: (0, N.jsx)(l, {}) }),
          (0, N.jsx)(`span`, { className: z.appNameText, children: i(`app:brand.launcher`) }),
        ],
      }),
      (0, N.jsx)(n, {
        variant: `ghost`,
        size: `sm`,
        onClick: (t) => {
          t.stopPropagation(), e();
        },
        "aria-label": t ?? i(`actions.dismissNotification`),
        "data-testid": r,
        className: z.dismissButton,
        children: (0, N.jsx)(c, {}),
      }),
    ],
  });
}
function ve({ toast: e, onAction: t, onSecondaryAction: r }) {
  let i = +!!e.actionLabel + +!!e.secondaryActionLabel;
  return i === 0
    ? null
    : (0, N.jsxs)(`div`, {
        className: z.actions,
        "data-count": i,
        children: [
          e.actionLabel &&
            (0, N.jsx)(n, {
              variant: `primary`,
              size: `md`,
              onClick: (n) => {
                n.stopPropagation(), t?.(e.id);
              },
              className: `${z.actionButton} ${z.primaryAction}`,
              "data-testid": h.toast.action,
              children: e.actionLabel,
            }),
          e.secondaryActionLabel &&
            (0, N.jsx)(n, {
              variant: `ghost`,
              size: `md`,
              onClick: (t) => {
                t.stopPropagation(), r?.(e.id);
              },
              className: `${z.actionButton} ${z.secondaryAction}`,
              "data-testid": h.toast.secondaryAction,
              children: e.secondaryActionLabel,
            }),
        ],
      });
}
function ye({ summary: e, onDismiss: t, flatOverContent: n }) {
  let { t: r } = _(`common`),
    i = e.toasts.filter(f);
  return (0, N.jsxs)(`div`, {
    className: `${z.toast} ${n ? z.toastOnHole : ``}`,
    "data-testid": h.toast.summary,
    "data-folded-count": e.count,
    children: [
      (0, N.jsx)(_e, {
        onClose: t,
        closeLabel: r(`actions.dismissQueuedNotifications`, { count: e.count }),
        closeTestId: h.toast.summaryDismiss,
      }),
      (0, N.jsxs)(`div`, {
        className: z.body,
        children: [
          i.length > 0 &&
            (0, N.jsx)(`span`, {
              className: z.summaryMediaRow,
              "aria-hidden": `true`,
              children: i.map((e) => (0, N.jsx)($, { toast: e, variant: `summary` }, e.id)),
            }),
          (0, N.jsx)(`span`, {
            className: z.summaryText,
            dir: `auto`,
            children: r(`toastSummary.moreNotifications`, { count: e.count }),
          }),
        ],
      }),
    ],
  });
}
function be({
  toast: e,
  onRemove: t,
  onToastClick: n,
  onAction: r,
  onSecondaryAction: i,
  flatOverContent: a,
}) {
  let o = fe(e),
    s = e.clickable === !1 ? void 0 : n;
  return (0, N.jsxs)(`div`, {
    className: `${z.toast} ${z[e.type]} ${a ? z.toastOnHole : ``}`,
    role: ce[e.type],
    "data-testid": h.toast.root,
    "data-type": e.type,
    "data-clickable": s ? `true` : `false`,
    "data-message-count": e.messageCount ?? 1,
    tabIndex: s ? 0 : void 0,
    onClick: () => s?.(e),
    onKeyDown: (t) => {
      s &&
        t.target === t.currentTarget &&
        (t.key === `Enter` || t.key === ` `) &&
        (t.preventDefault(), s(e));
    },
    children: [
      (0, N.jsx)(_e, { onClose: () => t(e.id) }),
      (0, N.jsxs)(`div`, {
        className: `${z.body} ${o.description ? z.bodyTop : ``}`,
        children: [(0, N.jsx)($, { toast: e }), (0, N.jsx)(pe, { text: o })],
      }),
      (0, N.jsx)(ve, { toast: e, onAction: r, onSecondaryAction: i }),
    ],
  });
}
function xe({
  toasts: e,
  summary: n,
  onRemove: r,
  onDismissSummary: i,
  onToastClick: a,
  onAction: o,
  onSecondaryAction: s,
  flatOverContent: c,
  onHoverChange: l,
  containerRef: f,
} = {}) {
  let ee = u((e) => e.toasts),
    m = u((e) => e.queue),
    g = u((e) => e.removeToast),
    v = u((e) => e.dismissQueuedToasts),
    y = u((e) => e.pauseToastTimers),
    b = u((e) => e.resumeToastTimers),
    x = e ?? ee,
    S = (0, j.useMemo)(() => d(m), [m]),
    C = n === void 0 ? (e ? null : S) : n,
    w = r ?? g,
    T = i ?? v,
    E =
      o ??
      ((e) => {
        p(
          async () => {
            let { runToastAction: e } = await import(`./notificationStore.js`).then((e) => e.o);
            return { runToastAction: e };
          },
          __vite__mapDeps([0, 1, 2, 3, 4]),
        ).then(({ runToastAction: t }) => t(e).finally(() => g(e)));
      }),
    D =
      s ??
      ((e) => {
        p(
          async () => {
            let { runToastAction: e } = await import(`./notificationStore.js`).then((e) => e.o);
            return { runToastAction: e };
          },
          __vite__mapDeps([0, 1, 2, 3, 4]),
        ).then(({ runToastAction: t }) => t(e, `secondary`).finally(() => g(e)));
      }),
    O =
      l ??
      ((e) => {
        e ? y() : b();
      }),
    { t: k } = _(`common`),
    A = C?.count ?? 0,
    M = C?.ids,
    [P, F] = (0, j.useState)([]),
    I = (0, j.useRef)(new Map()),
    L = (0, j.useRef)(new Set()),
    R = (0, j.useRef)(0);
  return (
    (0, j.useEffect)(() => {
      let e = I.current,
        t = L.current,
        n = new Set(x.map((e) => e.id)),
        r = M ?? [],
        i = [];
      for (let t of x) {
        if (t.type === `error`) continue;
        let n = e.get(t.id) ?? 0,
          r = t.messageCount ?? 1;
        n >= r ||
          i.push(
            n === 0
              ? { id: t.id, card: t.id, text: ue(t) }
              : { id: `${t.id}${le}${r}`, card: t.id, text: de(t, r - n) },
          );
      }
      let a = r.filter((n) => !e.has(n) && !t.has(n));
      a.length > 0 &&
        ((R.current += 1),
        i.push({
          id: `${Y}${R.current}`,
          text: k(`toastSummary.moreNotifications`, { count: A }),
        }));
      let o = new Set([...n, ...r]),
        s = new Map([...e].filter(([e]) => o.has(e)));
      for (let t of x) s.set(t.id, Math.max(e.get(t.id) ?? 0, t.messageCount ?? 1));
      (I.current = s),
        (L.current = new Set([...t, ...a].filter((e) => o.has(e)))),
        F((e) => {
          let t = `${Y}${R.current}`,
            r = e.filter((e) => (e.card !== void 0 && n.has(e.card)) || (A > 0 && e.id === t));
          return i.length === 0 && r.length === e.length ? e : [...r, ...i];
        });
    }, [x, M, A, k]),
    (0, N.jsxs)(N.Fragment, {
      children: [
        (0, N.jsx)(t, {
          "aria-live": `polite`,
          "data-testid": h.toast.announcer,
          children: P.map((e) => (0, N.jsx)(`span`, { children: e.text }, e.id)),
        }),
        (0, N.jsxs)(`div`, {
          ref: f,
          className: z.container,
          "data-component": `ToastContainer`,
          "data-testid": h.toastContainer,
          onMouseEnter: () => O(!0),
          onMouseLeave: () => O(!1),
          children: [
            C &&
              (0, N.jsx)(
                ye,
                { summary: C, onDismiss: () => T(C.ids), flatOverContent: c },
                `queue-summary`,
              ),
            x.map((e) =>
              (0, N.jsx)(
                be,
                {
                  toast: e,
                  onRemove: w,
                  onToastClick: a,
                  onAction: E,
                  onSecondaryAction: D,
                  flatOverContent: c,
                },
                e.id,
              ),
            ),
          ],
        }),
      ],
    })
  );
}
function Se(e, t) {
  let n = Math.ceil(e.height) - t;
  if (!(t > 0) || !(n > 0)) return null;
  let r = e.cardHeights.length,
    i = 0;
  for (let t of e.cardHeights) {
    if (r <= 1 || i >= n) break;
    (i += t + e.gap), --r;
  }
  return Math.max(1, r);
}
function Ce(e) {
  let t = e.querySelectorAll(`:scope > [data-testid="${h.toast.root}"]`),
    n = Number.parseFloat(getComputedStyle(e).rowGap);
  return {
    height: e.getBoundingClientRect().height,
    cardHeights: Array.from(t, (e) => e.offsetHeight),
    gap: Number.isFinite(n) ? n : 0,
  };
}
function we(e) {
  if (typeof e != `object` || !e) return { toasts: [], summary: null };
  let { toasts: t, summary: n } = e;
  return {
    toasts: Array.isArray(t) ? t : [],
    summary: n && typeof n.count == `number` && Array.isArray(n.toasts) ? n : null,
  };
}
function Te() {
  let [e, t] = (0, j.useState)({ toasts: [], summary: null }),
    { toasts: n } = e,
    r = (0, j.useRef)(null),
    i = (0, j.useRef)([]),
    a = (0, j.useRef)(``);
  (0, j.useLayoutEffect)(() => {
    (i.current = n.map((e) => e.id)), (a.current = ``);
  }, [n]);
  let o = (0, j.useCallback)((e) => {
      let t = r.current;
      if (!t || t.childElementCount === 0) return;
      let n = Ce(t),
        o = Se(n, e);
      if (o === null || o >= n.cardHeights.length) return;
      let s = { cards: o, ids: i.current },
        c = JSON.stringify(s);
      c !== a.current &&
        ((a.current = c),
        m(`debug`, `Toast.Folded`, `stack taller than its work area: asking for fewer cards`, {
          count: n.cardHeights.length - o,
          context: { height: Math.ceil(n.height), room: e, cards: o },
        }),
        p(
          async () => {
            let { emit: e } = await import(`./global.js`).then((e) => e.p);
            return { emit: e };
          },
          __vite__mapDeps([2, 1, 3]),
        ).then(({ emit: e }) => e(T, s)));
    }, []),
    s = (0, j.useCallback)(
      (e, t) => {
        x({ width: e, height: t }).then((e) => {
          typeof e == `number` && o(e);
        });
      },
      [o],
    ),
    c = (0, j.useCallback)(() => {
      let e = r.current;
      if (!e || e.childElementCount === 0) return;
      let t = e.getBoundingClientRect(),
        n = Math.ceil(t.width),
        i = Math.ceil(t.height);
      n > 0 && i > 0 && s(n, i);
    }, [s]);
  (0, j.useEffect)(() => {
    let e,
      n = !1;
    return (
      (async () => {
        let { listen: r } = await p(
            async () => {
              let { listen: e } = await import(`./global.js`).then((e) => e.p);
              return { listen: e };
            },
            __vite__mapDeps([2, 1, 3]),
          ),
          i = await r(y, (e) => {
            t(we(e.payload));
          });
        n ? i() : ((e = i), k());
      })(),
      () => {
        (n = !0), e?.();
      }
    );
  }, []),
    (0, j.useLayoutEffect)(() => {
      n.length > 0 && O();
    }, [n.length]);
  let l = JSON.stringify(n.map((e) => e.id));
  (0, j.useEffect)(() => {
    let e = JSON.parse(l);
    if (e.length === 0) return;
    let t = { ids: e };
    p(
      async () => {
        let { emit: e } = await import(`./global.js`).then((e) => e.p);
        return { emit: e };
      },
      __vite__mapDeps([2, 1, 3]),
    ).then(({ emit: e }) => e(b, t));
  }, [l]),
    (0, j.useEffect)(() => {
      e.toasts.length > 0 && c();
    }, [e, c]),
    (0, j.useEffect)(() => {
      let e = r.current;
      if (!e) return;
      let t = ``,
        n = (n, r) => {
          let i = Math.ceil(n),
            a = Math.ceil(r),
            o = `${i}x${a}`;
          i <= 0 || a <= 0 || o === t || e.childElementCount === 0 || ((t = o), s(i, a));
        },
        i = new ResizeObserver((e) => {
          for (let t of e) {
            let e = t.borderBoxSize?.[0];
            if (e) n(e.inlineSize, e.blockSize);
            else {
              let e = t.target.getBoundingClientRect();
              n(e.width, e.height);
            }
          }
        });
      return i.observe(e, { box: `border-box` }), () => i.disconnect();
    }, [s]),
    (0, j.useEffect)(() => {
      let e = () => {
        let e = r.current;
        if (!e || e.childElementCount === 0) return;
        let t = e.getBoundingClientRect(),
          n = Math.ceil(t.height);
        window.innerHeight + 1 >= n || s(Math.ceil(t.width), n);
      };
      return window.addEventListener(`resize`, e), () => window.removeEventListener(`resize`, e);
    }, [s]);
  let u = (0, j.useCallback)((e, t) => {
      p(
        async () => {
          let { emit: e } = await import(`./global.js`).then((e) => e.p);
          return { emit: e };
        },
        __vite__mapDeps([2, 1, 3]),
      ).then(({ emit: n }) => n(e, { id: t }));
    }, []),
    d = (0, j.useCallback)((e) => {
      p(
        async () => {
          let { emit: e } = await import(`./global.js`).then((e) => e.p);
          return { emit: e };
        },
        __vite__mapDeps([2, 1, 3]),
      ).then(({ emit: t }) => t(D, { hovering: e }));
    }, []),
    f = (0, j.useCallback)((e) => {
      let t = { ids: [...e] };
      p(
        async () => {
          let { emit: e } = await import(`./global.js`).then((e) => e.p);
          return { emit: e };
        },
        __vite__mapDeps([2, 1, 3]),
      ).then(({ emit: e }) => e(E, t));
    }, []);
  return (0, N.jsx)(xe, {
    containerRef: r,
    toasts: n,
    summary: e.summary,
    onRemove: (e) => u(v, e),
    onDismissSummary: f,
    onAction: (e) => u(w, e),
    onSecondaryAction: (e) => u(S, e),
    onToastClick: (e) => u(A, e.id),
    onHoverChange: d,
  });
}
export { Te as ToastWindowPage };
//# sourceMappingURL=ToastWindowPage.js.map
