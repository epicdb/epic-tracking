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
import { L as t, P as n } from "./eds.js";
import { Q as r, St as i, U as a, W as o, Xt as s, n as c, zt as l } from "./icons.js";
import { d as u, s as d, t as f } from "./notificationStore.js";
import { C as p, S as m, l as h, n as g, o as _ } from "./global.js";
import { B as v } from "./EdsViewModeSelect.js";
import { Wn as y } from "./main.js";
var b = e(p(), 1),
  x = {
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
  S = m(),
  C = {
    amber: x.gradientAmber,
    blue: x.gradientBlue,
    cyan: x.gradientCyan,
    green: x.gradientGreen,
    indigo: x.gradientIndigo,
    lime: x.gradientLime,
    orange: x.gradientOrange,
    pink: x.gradientPink,
    purple: x.gradientPurple,
    red: x.gradientRed,
    yellow: x.gradientYellow,
  };
function w() {
  return (0, S.jsx)(`svg`, {
    className: x.person,
    viewBox: `0 0 48 48`,
    "aria-hidden": `true`,
    focusable: `false`,
    children: (0, S.jsx)(`path`, {
      d: `M24 9.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17ZM5 50c0-11 8.5-19 19-19s19 8 19 19Z`,
    }),
  });
}
function T(e, t) {
  let n = e.startsWith(`img:`) || e.includes(`//img.localhost/`) ? `launcher` : `overlay`;
  h(`warn`, `Toast.AvatarImageFailed`, `avatar disc image failed to load; keeping the picture`, {
    context: { source: n, position: t },
  });
}
function E({ disc: e, allowImage: t, position: n }) {
  let r = t ? e.src : void 0,
    [i, a] = (0, b.useState)(null),
    [o, s] = (0, b.useState)(null),
    c = !!r && o !== r,
    l = c && i === r;
  return (0, S.jsxs)(`span`, {
    className: `${x.disc} ${x[n]} ${C[e.gradient]}`,
    "data-testid": n === `target` ? g.toast.avatarDiscTarget : g.toast.avatarDisc,
    "data-avatar-state": l ? `image` : `fallback`,
    children: [
      !l && (e.initial ? (0, S.jsx)(`span`, { children: e.initial }) : (0, S.jsx)(w, {})),
      c &&
        (0, S.jsx)(
          `img`,
          {
            src: r,
            alt: ``,
            className: `${x.image} ${l ? x.imageLoaded : ``}`,
            onLoad: () => a(r ?? null),
            onError: () => {
              s(r ?? null), r && T(r, n);
            },
          },
          r,
        ),
    ],
  });
}
function D({ avatar: e, size: t = `md` }) {
  let n = e.layout !== `partial`,
    [r, i] = e.discs;
  return (0, S.jsx)(`span`, {
    className: t === `sm` ? `${x.avatar} ${x.small}` : x.avatar,
    "data-testid": g.toast.avatar,
    "data-avatar-layout": e.layout,
    children:
      e.layout === `single` || !i
        ? (0, S.jsx)(E, { disc: r, allowImage: n, position: `only` })
        : (0, S.jsxs)(S.Fragment, {
            children: [
              (0, S.jsx)(E, { disc: r, allowImage: n, position: `source` }),
              (0, S.jsx)(E, { disc: i, allowImage: n, position: `target` }),
            ],
          }),
  });
}
var O = {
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
  k = `M6.28571 8.55472L12 4L17.7143 8.55472L22 6.65692L20.7299 17.3707C20.6097 17.9614 20.1714 18.4201 19.6138 18.5386L12.4003 19.9705C12.2154 20.0098 12.0249 20.0098 11.84 19.9705L4.14286 18.707C3.58525 18.5885 3.14688 18.1298 3.02671 17.5391L2 6.65692L6.28571 8.55472Z`;
function A() {
  let e = (0, b.useId)();
  return (0, S.jsxs)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: `0 0 24 24`,
    width: 26,
    height: 26,
    fill: `none`,
    "aria-hidden": `true`,
    children: [
      (0, S.jsx)(`path`, { fillRule: `evenodd`, clipRule: `evenodd`, d: k, fill: `#FAD958` }),
      (0, S.jsx)(`path`, {
        fillRule: `evenodd`,
        clipRule: `evenodd`,
        d: k,
        fill: `url(#${e})`,
        style: { mixBlendMode: `soft-light` },
      }),
      (0, S.jsx)(`defs`, {
        children: (0, S.jsxs)(`linearGradient`, {
          id: e,
          x1: `17.7143`,
          y1: `13.1092`,
          x2: `10.9601`,
          y2: `15.379`,
          gradientUnits: `userSpaceOnUse`,
          children: [
            (0, S.jsx)(`stop`, { stopColor: `white`, stopOpacity: `0` }),
            (0, S.jsx)(`stop`, { offset: `0.175`, stopColor: `white` }),
            (0, S.jsx)(`stop`, { offset: `0.76`, stopColor: `white` }),
            (0, S.jsx)(`stop`, { offset: `1`, stopColor: `white`, stopOpacity: `0` }),
          ],
        }),
      }),
    ],
  });
}
function j({ icon: e }) {
  switch (e) {
    case `party-leader`:
      return (0, S.jsx)(A, {});
    case `party-joinable`:
      return (0, S.jsx)(a, { width: 24, height: 24 });
    case `party-invite-only`:
      return (0, S.jsx)(o, { width: 24, height: 24 });
  }
}
var M = /(<b>|<\/b>|<br\s*\/?>)/i;
function N(e) {
  let t = [],
    n = !1;
  for (let r of e.split(M)) {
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
function P(e) {
  return e
    .map((e) =>
      `br` in e
        ? `
`
        : e.text,
    )
    .join(``);
}
var F = Intl.Segmenter,
  I = F ? new F(void 0, { granularity: `word` }) : null,
  L = /[\p{L}\p{N}]/u,
  R =
    /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}\p{Script=Lao}\p{Script=Khmer}\p{Script=Myanmar}]/u;
function z(e, t) {
  if (t === ``) return [];
  let n = I ? new Set([...I.segment(e)].map((e) => e.index).concat(e.length)) : null,
    r = (t) =>
      t === 0 ||
      t === e.length ||
      !(L.test(e.charAt(t - 1)) && L.test(e.charAt(t))) ||
      R.test(e.charAt(t - 1)) ||
      R.test(e.charAt(t)) ||
      (n?.has(t) ?? !1),
    i = [];
  for (let n = e.indexOf(t); n !== -1; n = e.indexOf(t, n + 1))
    r(n) && r(n + t.length) && i.push(n);
  return i;
}
function B(e, t) {
  return z(P(N(e)), V(t)).length > 0;
}
function V(e) {
  return P(N(e));
}
function H(e, t) {
  let n = [],
    r = 0;
  for (let t of e) n.push(r), (r += `br` in t ? 1 : t.text.length);
  let i = z(P(e), t)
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
function U(e, t) {
  let n = t ? H(N(e), t) : N(e),
    r = [],
    i = 0;
  for (let e of n)
    `br` in e
      ? r.push((0, S.jsx)(`br`, {}, `br-${i++}`))
      : e.bold
        ? r.push((0, S.jsx)(`b`, { children: e.text }, `b-${i++}`))
        : r.push(e.text);
  return r;
}
var W = {
    success: (0, S.jsx)(l, { width: 24, height: 24 }),
    error: (0, S.jsx)(s, { width: 24, height: 24 }),
    warning: (0, S.jsx)(s, { width: 24, height: 24 }),
    info: (0, S.jsx)(r, { width: 24, height: 24 }),
  },
  G = { success: void 0, error: `alert`, warning: void 0, info: void 0 },
  K = `summary-announcement-`,
  q = `#joined-`;
function ee(e) {
  let t = J(e.message),
    n = X(e);
  switch (n.kind) {
    case `none`:
    case `in-message`:
      return t;
    case `inline`:
      return `${n.name} ${t}`;
    case `above`:
      return `${n.name}: ${Y(e).map(J).join(`. `)}`;
  }
}
function te(e, t) {
  let n = Y(e).slice(-t).map(J).join(`. `),
    r = e.gameName?.trim();
  return r ? `${r}: ${n}` : n;
}
function J(e) {
  return e.replace(/<\/?b>/gi, ``).replace(/<br\s*\/?>/gi, `. `);
}
function Y(e) {
  return [...(e.earlierMessages ?? []), e.message];
}
function ne(e) {
  let t = X(e);
  switch (t.kind) {
    case `none`:
      return { title: U(e.message), description: null };
    case `inline`:
      return {
        title: [(0, S.jsx)(`b`, { children: t.name }, `name`), ` `, ...U(e.message)],
        description: null,
      };
    case `in-message`:
      return { title: U(e.message, t.name), description: null };
    case `above`: {
      let n = U(e.message),
        r = e.titleLayout === `above`,
        i = Y(e);
      if (i.length === 1) return { title: t.name, description: n, ownWords: r };
      let a = (e.messageCount ?? i.length) - i.length,
        o = i.map((e, t) => ({ key: a + t, text: U(e) }));
      return { title: t.name, description: n, lines: o, ownWords: r };
    }
  }
}
function X(e) {
  let t = e.gameName?.trim();
  return t
    ? e.titleLayout === `inline`
      ? { kind: `inline`, name: t }
      : e.titleLayout !== `above` && B(e.message, t)
        ? { kind: `in-message`, name: t }
        : { kind: `above`, name: t }
    : { kind: `none` };
}
function re({ text: e }) {
  let t = e.ownWords ? `auto` : void 0;
  return (0, S.jsx)(`div`, {
    className: O.text,
    children: e.lines
      ? (0, S.jsxs)(S.Fragment, {
          children: [
            (0, S.jsx)(`span`, {
              className: O.name,
              dir: `auto`,
              "data-testid": g.toast.gameName,
              children: e.title,
            }),
            (0, S.jsx)(`span`, {
              className: O.lines,
              "data-testid": g.toast.message,
              children: e.lines.map((e) =>
                (0, S.jsx)(
                  `span`,
                  {
                    className: O.description,
                    dir: t,
                    "data-testid": g.toast.messageLine,
                    children: e.text,
                  },
                  e.key,
                ),
              ),
            }),
          ],
        })
      : e.description
        ? (0, S.jsxs)(S.Fragment, {
            children: [
              (0, S.jsx)(`span`, {
                className: O.name,
                dir: `auto`,
                "data-testid": g.toast.gameName,
                children: e.title,
              }),
              (0, S.jsx)(`span`, {
                className: O.description,
                dir: t,
                "data-testid": g.toast.message,
                children: e.description,
              }),
            ],
          })
        : (0, S.jsx)(`span`, {
            className: O.title,
            "data-testid": g.toast.message,
            children: e.title,
          }),
  });
}
var ie = {
  card: {
    avatar: O.media,
    image: `${O.media} ${O.mediaRound}`,
    icon: `${O.media} ${O.mediaIcon}`,
    cover: `${O.media} ${O.mediaCover}`,
    type: `${O.media} ${O.mediaIcon} ${O.mediaType}`,
  },
  summary: {
    avatar: O.summaryMedia,
    image: `${O.summaryMedia} ${O.mediaRound}`,
    icon: `${O.summaryMedia} ${O.mediaIcon}`,
    cover: `${O.summaryMedia} ${O.mediaRound}`,
    type: `${O.summaryMedia} ${O.mediaIcon} ${O.mediaType}`,
  },
};
function ae(e, t, n) {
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
function oe({ media: e, toast: t, variant: n, onImageError: r }) {
  switch (e.kind) {
    case `avatar`:
      return (0, S.jsx)(D, { avatar: e.avatar, size: n === `summary` ? `sm` : `md` });
    case `icon`:
      return (0, S.jsx)(j, { icon: e.icon });
    case `type`:
      return W[t.type];
    case `image`:
    case `cover`:
      return (0, S.jsx)(`img`, { src: t.imageUrl, alt: ``, className: O.mediaImage, onError: r });
  }
}
function Z({ toast: e, variant: t = `card` }) {
  let [n, r] = (0, b.useState)(!1),
    i = ae(
      e,
      e.avatar && e.socialSource === !0 && e.imageUrl ? y(e.avatar, e.imageUrl) : e.avatar,
      !!e.imageUrl && !n,
    );
  return i
    ? (0, S.jsx)(`span`, {
        className: `${ie[t][i.kind]} ${t === `summary` ? O[e.type] : ``}`,
        "data-testid": t === `summary` ? g.toast.summaryMedia : g.toast.media,
        "data-media": i.kind,
        "data-icon": i.kind === `icon` ? i.icon : void 0,
        "aria-hidden": `true`,
        children: (0, S.jsx)(oe, { media: i, toast: e, variant: t, onImageError: () => r(!0) }),
      })
    : null;
}
function Q({ onClose: e, closeLabel: t, closeTestId: r = g.toast.dismiss }) {
  let { t: a } = v([`common`, `app`]);
  return (0, S.jsxs)(`div`, {
    className: O.header,
    "data-testid": g.toast.header,
    children: [
      (0, S.jsxs)(`span`, {
        className: O.appName,
        "aria-hidden": `true`,
        children: [
          (0, S.jsx)(`span`, { className: O.appIcon, children: (0, S.jsx)(i, {}) }),
          (0, S.jsx)(`span`, { className: O.appNameText, children: a(`app:brand.launcher`) }),
        ],
      }),
      (0, S.jsx)(n, {
        variant: `ghost`,
        size: `sm`,
        onClick: (t) => {
          t.stopPropagation(), e();
        },
        "aria-label": t ?? a(`actions.dismissNotification`),
        "data-testid": r,
        className: O.dismissButton,
        children: (0, S.jsx)(c, {}),
      }),
    ],
  });
}
function se({ toast: e, onAction: t, onSecondaryAction: r }) {
  let i = +!!e.actionLabel + +!!e.secondaryActionLabel;
  return i === 0
    ? null
    : (0, S.jsxs)(`div`, {
        className: O.actions,
        "data-count": i,
        children: [
          e.actionLabel &&
            (0, S.jsx)(n, {
              variant: `primary`,
              size: `md`,
              onClick: (n) => {
                n.stopPropagation(), t?.(e.id);
              },
              className: `${O.actionButton} ${O.primaryAction}`,
              "data-testid": g.toast.action,
              children: e.actionLabel,
            }),
          e.secondaryActionLabel &&
            (0, S.jsx)(n, {
              variant: `ghost`,
              size: `md`,
              onClick: (t) => {
                t.stopPropagation(), r?.(e.id);
              },
              className: `${O.actionButton} ${O.secondaryAction}`,
              "data-testid": g.toast.secondaryAction,
              children: e.secondaryActionLabel,
            }),
        ],
      });
}
function ce({ summary: e, onDismiss: t, flatOverContent: n }) {
  let { t: r } = v(`common`),
    i = e.toasts.filter(f);
  return (0, S.jsxs)(`div`, {
    className: `${O.toast} ${n ? O.toastOnHole : ``}`,
    "data-testid": g.toast.summary,
    "data-folded-count": e.count,
    children: [
      (0, S.jsx)(Q, {
        onClose: t,
        closeLabel: r(`actions.dismissQueuedNotifications`, { count: e.count }),
        closeTestId: g.toast.summaryDismiss,
      }),
      (0, S.jsxs)(`div`, {
        className: O.body,
        children: [
          i.length > 0 &&
            (0, S.jsx)(`span`, {
              className: O.summaryMediaRow,
              "aria-hidden": `true`,
              children: i.map((e) => (0, S.jsx)(Z, { toast: e, variant: `summary` }, e.id)),
            }),
          (0, S.jsx)(`span`, {
            className: O.summaryText,
            dir: `auto`,
            children: r(`toastSummary.moreNotifications`, { count: e.count }),
          }),
        ],
      }),
    ],
  });
}
function $({
  toast: e,
  onRemove: t,
  onToastClick: n,
  onAction: r,
  onSecondaryAction: i,
  flatOverContent: a,
}) {
  let o = ne(e),
    s = e.clickable === !1 ? void 0 : n;
  return (0, S.jsxs)(`div`, {
    className: `${O.toast} ${O[e.type]} ${a ? O.toastOnHole : ``}`,
    role: G[e.type],
    "data-testid": g.toast.root,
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
      (0, S.jsx)(Q, { onClose: () => t(e.id) }),
      (0, S.jsxs)(`div`, {
        className: `${O.body} ${o.description ? O.bodyTop : ``}`,
        children: [(0, S.jsx)(Z, { toast: e }), (0, S.jsx)(re, { text: o })],
      }),
      (0, S.jsx)(se, { toast: e, onAction: r, onSecondaryAction: i }),
    ],
  });
}
function le({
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
  let p = u((e) => e.toasts),
    m = u((e) => e.queue),
    h = u((e) => e.removeToast),
    y = u((e) => e.dismissQueuedToasts),
    x = u((e) => e.pauseToastTimers),
    C = u((e) => e.resumeToastTimers),
    w = e ?? p,
    T = (0, b.useMemo)(() => d(m), [m]),
    E = n === void 0 ? (e ? null : T) : n,
    D = r ?? h,
    k = i ?? y,
    A =
      o ??
      ((e) => {
        _(
          async () => {
            let { runToastAction: e } = await import(`./notificationStore.js`).then((e) => e.o);
            return { runToastAction: e };
          },
          __vite__mapDeps([0, 1, 2, 3, 4]),
        ).then(({ runToastAction: t }) => t(e).finally(() => h(e)));
      }),
    j =
      s ??
      ((e) => {
        _(
          async () => {
            let { runToastAction: e } = await import(`./notificationStore.js`).then((e) => e.o);
            return { runToastAction: e };
          },
          __vite__mapDeps([0, 1, 2, 3, 4]),
        ).then(({ runToastAction: t }) => t(e, `secondary`).finally(() => h(e)));
      }),
    M =
      l ??
      ((e) => {
        e ? x() : C();
      }),
    { t: N } = v(`common`),
    P = E?.count ?? 0,
    F = E?.ids,
    [I, L] = (0, b.useState)([]),
    R = (0, b.useRef)(new Map()),
    z = (0, b.useRef)(new Set()),
    B = (0, b.useRef)(0);
  return (
    (0, b.useEffect)(() => {
      let e = R.current,
        t = z.current,
        n = new Set(w.map((e) => e.id)),
        r = F ?? [],
        i = [];
      for (let t of w) {
        if (t.type === `error`) continue;
        let n = e.get(t.id) ?? 0,
          r = t.messageCount ?? 1;
        n >= r ||
          i.push(
            n === 0
              ? { id: t.id, card: t.id, text: ee(t) }
              : { id: `${t.id}${q}${r}`, card: t.id, text: te(t, r - n) },
          );
      }
      let a = r.filter((n) => !e.has(n) && !t.has(n));
      a.length > 0 &&
        ((B.current += 1),
        i.push({
          id: `${K}${B.current}`,
          text: N(`toastSummary.moreNotifications`, { count: P }),
        }));
      let o = new Set([...n, ...r]),
        s = new Map([...e].filter(([e]) => o.has(e)));
      for (let t of w) s.set(t.id, Math.max(e.get(t.id) ?? 0, t.messageCount ?? 1));
      (R.current = s),
        (z.current = new Set([...t, ...a].filter((e) => o.has(e)))),
        L((e) => {
          let t = `${K}${B.current}`,
            r = e.filter((e) => (e.card !== void 0 && n.has(e.card)) || (P > 0 && e.id === t));
          return i.length === 0 && r.length === e.length ? e : [...r, ...i];
        });
    }, [w, F, P, N]),
    (0, S.jsxs)(S.Fragment, {
      children: [
        (0, S.jsx)(t, {
          "aria-live": `polite`,
          "data-testid": g.toast.announcer,
          children: I.map((e) => (0, S.jsx)(`span`, { children: e.text }, e.id)),
        }),
        (0, S.jsxs)(`div`, {
          ref: f,
          className: O.container,
          "data-component": `ToastContainer`,
          "data-testid": g.toastContainer,
          onMouseEnter: () => M(!0),
          onMouseLeave: () => M(!1),
          children: [
            E &&
              (0, S.jsx)(
                ce,
                { summary: E, onDismiss: () => k(E.ids), flatOverContent: c },
                `queue-summary`,
              ),
            w.map((e) =>
              (0, S.jsx)(
                $,
                {
                  toast: e,
                  onRemove: D,
                  onToastClick: a,
                  onAction: A,
                  onSecondaryAction: j,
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
export { $ as n, le as t };
//# sourceMappingURL=Toast.js.map
