import { r as e } from "./rolldown-runtime.js";
import {
  D as t,
  F as n,
  L as r,
  N as i,
  P as a,
  b as o,
  j as s,
  k as c,
  v as l,
  z as u,
} from "./eds.js";
import {
  A as d,
  Ct as f,
  F as p,
  Mt as m,
  Pt as h,
  dt as g,
  jt as _,
  n as v,
  v as y,
  y as b,
} from "./icons.js";
import { Q as x, ct as S, j as C, lt as w, ut as T } from "./main.js";
import { t as ee } from "./PageHeader.js";
import { S as E, c as D, n as O, x as k } from "./global.js";
import { I as A, r as te } from "./EdsViewModeSelect.js";
import { n as j, r as M, t as N } from "./clipsMocks.js";
import { $ as ne, Pt as P, Q as re, bt as F, dt as I, lt as L } from "./notificationStore.js";
import { n as ie } from "./bindings.js";
import { n as R, r as ae } from "./unwrapResult.js";
import { Dt as oe, Et as se, Ot as ce } from "./useLaunchArgsPreview.js";
import { n as le, r as z, t as B } from "./clipsQueryKeys.js";
import { r as ue } from "./uiStore.js";
var V = class extends I {
  constructor(e, t) {
    super(e, t);
  }
  bindMethods() {
    super.bindMethods(),
      (this.fetchNextPage = this.fetchNextPage.bind(this)),
      (this.fetchPreviousPage = this.fetchPreviousPage.bind(this));
  }
  setOptions(e) {
    super.setOptions({ ...e, behavior: ce() });
  }
  getOptimisticResult(e) {
    return (e.behavior = ce()), super.getOptimisticResult(e);
  }
  fetchNextPage(e) {
    return this.fetch({ ...e, meta: { fetchMore: { direction: `forward` } } });
  }
  fetchPreviousPage(e) {
    return this.fetch({ ...e, meta: { fetchMore: { direction: `backward` } } });
  }
  createResult(e, t) {
    let { state: n } = e,
      r = super.createResult(e, t),
      { isFetching: i, isRefetching: a, isError: o, isRefetchError: s } = r,
      c = n.fetchMeta?.fetchMore?.direction,
      l = o && c === `forward`,
      u = i && c === `forward`,
      d = o && c === `backward`,
      f = i && c === `backward`;
    return {
      ...r,
      fetchNextPage: this.fetchNextPage,
      fetchPreviousPage: this.fetchPreviousPage,
      hasNextPage: se(t, n.data),
      hasPreviousPage: oe(t, n.data),
      isFetchNextPageError: l,
      isFetchingNextPage: u,
      isFetchPreviousPageError: d,
      isFetchingPreviousPage: f,
      isRefetchError: s && !l && !d,
      isRefetching: a && !u && !f,
    };
  }
};
function de(e, t) {
  return ne(e, V, t);
}
var H = e(E(), 1),
  U = `/assets/fortnite_logo.png`,
  W = `/assets/rocket_league_logo.png`,
  G = { optionText: `AQTxiAPh`, oneColumn: `nmxLb-j5`, gameLogo: `fkHIEr-u`, count: `_0U8PWwyV` },
  fe = `e6bcca5b37d0457ca881aec508205542`,
  pe = `prod-fn`,
  me = [`fortnite`, `rocketLeague`],
  he = { favorites: !1, unseen: !1, reels: !1, games: [] },
  K = (e) => (e.games.length === me.length ? [] : e.games),
  ge = (e) => [e.favorites, e.unseen, e.reels].filter(Boolean).length + e.games.length,
  _e = (e) => [e.favorites, e.unseen, e.reels].filter(Boolean).length + K(e).length,
  ve = (e) => _e(e) > 0;
function ye(e, t) {
  let n = e.games.includes(t)
    ? e.games.filter((e) => e !== t)
    : me.filter((n) => n === t || e.games.includes(n));
  return { ...e, games: n };
}
var be = (e) => e.state === `ready` && !e.viewed && e.kind !== `composite`;
function xe(e) {
  let t = K(e);
  return {
    favorite: e.favorites,
    unseen: e.unseen,
    productId: t.length === 1 && t[0] === `rocketLeague` ? fe : null,
    reels: e.reels,
  };
}
function Se(e, t) {
  return e === `fortnite` ? t === `` || t === pe : t === fe;
}
function Ce(e, t) {
  let n = K(e);
  return (
    (!e.favorites || t.favorite) &&
    (!e.unseen || (!t.viewed && t.kind !== `composite`)) &&
    (!e.reels || t.kind === `composite`) &&
    (n.length === 0 || n.some((e) => Se(e, t.productId)))
  );
}
function we(e) {
  return ve(e)
    ? _e(e) > 1
      ? `combined`
      : e.unseen
        ? `unseen`
        : e.favorites
          ? `favorites`
          : e.reels
            ? `reels`
            : (K(e)[0] ?? `none`)
    : `none`;
}
var Te = (e) => (e > 9 ? `9+` : String(e)),
  q = k(),
  Ee = { fortnite: `clips.gameFortnite`, rocketLeague: `clips.gameRocketLeague` },
  De = { fortnite: U, rocketLeague: W };
function Oe({ isOpen: e, onClose: t, filter: n, unseenCount: r, onChange: i }) {
  let { t: a } = A(`app`),
    [o, s] = (0, H.useState)(() => new Set()),
    c = (0, H.useRef)(null),
    l = (0, H.useRef)(null),
    u = T({ isOpen: e, closeRef: l, panelRef: c }),
    d = (e) => {
      u(e), t();
    };
  w({ isOpen: e, onClose: d, panelRef: c });
  let f = [
    {
      id: `show`,
      title: a(`clips.filterShow`),
      options: [
        {
          key: `favorites`,
          label: a(`clips.filterFavorites`),
          checked: n.favorites,
          onChange: () => i({ ...n, favorites: !n.favorites }),
          testId: O.clips.filterFavorites,
        },
        {
          key: `unseen`,
          label: (0, q.jsxs)(q.Fragment, {
            children: [
              a(`clips.filterUnseen`),
              (0, q.jsx)(`span`, {
                className: G.count,
                "data-testid": O.clips.filterUnseenCount,
                children: Te(r),
              }),
            ],
          }),
          checked: n.unseen,
          onChange: () => i({ ...n, unseen: !n.unseen }),
          testId: O.clips.filterUnseen,
        },
        {
          key: `reels`,
          label: a(`clips.filterReels`),
          checked: n.reels,
          onChange: () => i({ ...n, reels: !n.reels }),
          testId: O.clips.filterReels,
        },
      ],
    },
    {
      id: `game`,
      title: a(`clips.filterGame`),
      options: me.map((e) => ({
        key: e,
        game: e,
        label: (0, q.jsxs)(q.Fragment, {
          children: [
            (0, q.jsx)(`span`, {
              className: G.gameLogo,
              style: { "--game-logo": `url(${De[e]})` },
              "data-testid": O.clips.filterGameLogo,
              "aria-hidden": !0,
            }),
            a(Ee[e]),
          ],
        }),
        checked: n.games.includes(e),
        onChange: () => i(ye(n, e)),
        testId: O.clips.filterGame,
      })),
    },
  ];
  return (0, q.jsxs)(`aside`, {
    ref: c,
    className: `${C.panel} ${e ? C.panelOpen : ``}`,
    "aria-label": a(`clips.filterPanel`),
    "aria-hidden": !e,
    inert: !e,
    "data-testid": O.clips.filterPanel,
    children: [
      (0, q.jsxs)(`div`, {
        className: C.header,
        children: [
          (0, q.jsx)(`span`, { className: C.headerTitle, children: a(`clips.filters`) }),
          (0, q.jsxs)(`div`, {
            className: C.headerActions,
            children: [
              (0, q.jsx)(`button`, {
                type: `button`,
                className: C.clearButton,
                "data-testid": O.clips.filterClear,
                disabled: ge(n) === 0,
                onClick: () => i(he),
                children: a(`clips.filterClear`),
              }),
              (0, q.jsx)(`button`, {
                type: `button`,
                ref: l,
                className: C.closeButton,
                "data-testid": O.clips.filterClose,
                "aria-label": a(`clips.filterClose`),
                onClick: () => d(`close`),
                children: (0, q.jsx)(v, { width: 16, height: 16, "aria-hidden": `true` }),
              }),
            ],
          }),
        ],
      }),
      (0, q.jsx)(`div`, { className: C.divider }),
      f.map((e) => {
        let t = !o.has(e.id);
        return (0, q.jsxs)(
          `div`,
          {
            children: [
              (0, q.jsxs)(`button`, {
                type: `button`,
                className: C.sectionHeader,
                "aria-expanded": t,
                onClick: () =>
                  s((t) => {
                    let n = new Set(t);
                    return n.delete(e.id) || n.add(e.id), n;
                  }),
                children: [
                  (0, q.jsx)(`span`, { className: C.sectionLabel, children: e.title }),
                  (0, q.jsx)(_, {
                    width: 20,
                    height: 20,
                    className: `${C.sectionChevron} ${t ? `` : C.sectionChevronCollapsed}`,
                  }),
                ],
              }),
              (0, q.jsx)(`div`, {
                className: `${C.sectionContent} ${t ? C.sectionContentOpen : ``}`,
                children: (0, q.jsx)(`div`, {
                  className: C.sectionContentInner,
                  children: (0, q.jsx)(`div`, {
                    className: `${C.optionsGrid} ${t ? C.optionsGridVisible : ``} ${e.id === `game` ? G.oneColumn : ``}`,
                    children: e.options.map((e) =>
                      (0, q.jsxs)(
                        `label`,
                        {
                          className: C.checkboxLabel,
                          children: [
                            (0, q.jsx)(`input`, {
                              type: `checkbox`,
                              className: C.checkbox,
                              checked: e.checked,
                              onChange: e.onChange,
                              "data-testid": e.testId,
                              "data-game": e.game,
                            }),
                            (0, q.jsx)(`span`, {
                              className: `${C.checkboxText} ${G.optionText}`,
                              children: e.label,
                            }),
                          ],
                        },
                        e.key,
                      ),
                    ),
                  }),
                }),
              }),
              (0, q.jsx)(`div`, { className: C.divider }),
            ],
          },
          e.id,
        );
      }),
    ],
  });
}
var J = {
  days: `KnrRGQoJ`,
  day: `_6h1OGVQX`,
  dayTitle: `Aeu0tV-m`,
  dayHeader: `hhRD-xzD`,
  grid: `HhMDyOji`,
  tile: `K8SaBHxh`,
  media: `_3mnZoAkF`,
  open: `_0eLcifIB`,
  thumb: `zJoEQnZH`,
  reelThumbs: `HW5-R4L-`,
  reelThumb: `c6TX3zDd`,
  image: `hqfs2Q-k`,
  duration: `WO8yfX-b`,
  processing: `m8tHjcv3`,
  processingBar: `_6zvd-MVW`,
  caption: `_6DAaVh4R`,
  captionText: `_5AtbL6E1`,
  captionDot: `narSogvo`,
  unseenDot: `g-4XZdJH`,
  unseenSpot: `_4P-8vXm-`,
  newTag: `zwxGORqV`,
  ringDisc: `SaRqEi3c`,
  marks: `Tuwhyl8M`,
  mark: `_1g0EQh1A`,
  ring: `hVjBpc6W`,
  ringTrack: `hfeJ3JW-`,
  ringArc: `-repmDGJ`,
  uploadStatus: `ej4M68ab`,
};
function Y({ viewBox: e, paths: t, evenOdd: n = !1, ...r }) {
  return (0, q.jsx)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: e,
    "aria-hidden": `true`,
    fill: `currentColor`,
    ...r,
    children: t.map((e) => (0, q.jsx)(`path`, { d: e, fillRule: n ? `evenodd` : void 0 }, e)),
  });
}
var ke = (e) =>
    (0, q.jsx)(Y, {
      viewBox: `0 0 24 24`,
      paths: [
        `M3,17.25V21h3.75L17.81,9.94l-3.75,-3.75L3,17.25zM20.71,7.04c0.39,-0.39 0.39,-1.02 0,-1.41l-2.34,-2.34c-0.39,-0.39 -1.02,-0.39 -1.41,0l-1.83,1.83 3.75,3.75 1.83,-1.83z`,
      ],
      ...e,
    }),
  Ae = (e) =>
    (0, q.jsx)(Y, {
      viewBox: `0 0 24 24`,
      paths: [
        `M12,8c-2.21,0 -4,1.79 -4,4s1.79,4 4,4 4,-1.79 4,-4 -1.79,-4 -4,-4zM20.94,11c-0.46,-4.17 -3.77,-7.48 -7.94,-7.94L13,1h-2v2.06C6.83,3.52 3.52,6.83 3.06,11L1,11v2h2.06c0.46,4.17 3.77,7.48 7.94,7.94L11,23h2v-2.06c4.17,-0.46 7.48,-3.77 7.94,-7.94L23,13v-2h-2.06zM12,19c-3.87,0 -7,-3.13 -7,-7s3.13,-7 7,-7 7,3.13 7,7 -3.13,7 -7,7z`,
      ],
      ...e,
    }),
  je = (e) =>
    (0, q.jsx)(Y, { viewBox: `0 0 24 24`, paths: [`M14.4,6L14,4H5v17h2v-7h5.6l0.4,2h7V6z`], ...e }),
  Me = (e) =>
    (0, q.jsx)(Y, {
      viewBox: `0 0 24 24`,
      paths: [
        `M19,5h-2V3H7v2H5C3.9,5 3,5.9 3,7v1c0,2.55 1.92,4.63 4.39,4.94c0.63,1.5 1.98,2.63 3.61,2.96V19H7v2h10v-2h-4v-3.1c1.63,-0.33 2.98,-1.46 3.61,-2.96C19.08,12.63 21,10.55 21,8V7C21,5.9 20.1,5 19,5zM5,8V7h2v3.82C5.84,10.4 5,9.3 5,8zM19,8c0,1.3 -0.84,2.4 -2,2.82V7h2V8z`,
      ],
      ...e,
    }),
  Ne = (e) =>
    (0, q.jsx)(Y, {
      viewBox: `0 0 30 20`,
      evenOdd: !0,
      paths: [
        `M26,2H4C2.895,2 2,2.895 2,4V16C2,17.105 2.895,18 4,18H26C27.105,18 28,17.105 28,16V4C28,2.895 27.105,2 26,2ZM4,0C1.791,0 0,1.791 0,4V16C0,18.209 1.791,20 4,20H26C28.209,20 30,18.209 30,16V4C30,1.791 28.209,0 26,0H4Z`,
        `M9.589,6.411C9.915,6.736 9.915,7.264 9.589,7.589L8.012,9.167L13,9.167C13.46,9.167 13.833,9.54 13.833,10C13.833,10.46 13.46,10.833 13,10.833L8.012,10.833L9.589,12.411C9.915,12.736 9.915,13.264 9.589,13.589C9.264,13.915 8.736,13.915 8.411,13.589L5.411,10.589C5.085,10.264 5.085,9.736 5.411,9.411L8.411,6.411C8.736,6.085 9.264,6.085 9.589,6.411ZM20.411,6.411C20.736,6.085 21.264,6.085 21.589,6.411L24.589,9.411C24.915,9.736 24.915,10.264 24.589,10.589L21.589,13.589C21.264,13.915 20.736,13.915 20.411,13.589C20.085,13.264 20.085,12.736 20.411,12.411L21.988,10.833L17,10.833C16.54,10.833 16.167,10.46 16.167,10C16.167,9.54 16.54,9.167 17,9.167L21.988,9.167L20.411,7.589C20.085,7.264 20.085,6.736 20.411,6.411Z`,
      ],
      ...e,
    }),
  Pe = (e) =>
    (0, q.jsx)(Y, {
      viewBox: `0 0 20 30`,
      evenOdd: !0,
      paths: [
        `M18,26L18,4C18,2.895 17.105,2 16,2L4,2C2.895,2 2,2.895 2,4L2,26C2,27.105 2.895,28 4,28L16,28C17.105,28 18,27.105 18,26ZM20,4C20,1.791 18.209,0 16,0L4,0C1.791,0 0,1.791 0,4L0,26C0,28.209 1.791,30 4,30L16,30C18.209,30 20,28.209 20,26L20,4Z`,
        `M13.589,9.589C13.264,9.915 12.736,9.915 12.411,9.589L10.833,8.012L10.833,13C10.833,13.46 10.46,13.833 10,13.833C9.54,13.833 9.167,13.46 9.167,13L9.167,8.012L7.589,9.589C7.264,9.915 6.736,9.915 6.411,9.589C6.085,9.264 6.085,8.736 6.411,8.411L9.411,5.411C9.736,5.085 10.264,5.085 10.589,5.411L13.589,8.411C13.915,8.736 13.915,9.264 13.589,9.589ZM13.589,20.411C13.915,20.736 13.915,21.264 13.589,21.589L10.589,24.589C10.264,24.915 9.736,24.915 9.411,24.589L6.411,21.589C6.085,21.264 6.085,20.736 6.411,20.411C6.736,20.085 7.264,20.085 7.589,20.411L9.167,21.988L9.167,17C9.167,16.54 9.54,16.167 10,16.167C10.46,16.167 10.833,16.54 10.833,17L10.833,21.988L12.411,20.411C12.736,20.085 13.264,20.085 13.589,20.411Z`,
      ],
      ...e,
    }),
  Fe = (e) => String(e).padStart(2, `0`);
function Ie(e) {
  let t = new Date(e);
  return `${t.getFullYear()}-${Fe(t.getMonth() + 1)}-${Fe(t.getDate())}`;
}
function Le(e) {
  let t = new Map();
  for (let n of e) {
    let e = Ie(n.createdAt),
      r = t.get(e);
    r ? r.clips.push(n) : t.set(e, { key: e, at: n.createdAt, clips: [n] });
  }
  return [...t.values()];
}
var Re = 864e5;
function ze(e, t) {
  if (e.viewed || e.expiresAt === null) return null;
  let n = e.expiresAt,
    r = Math.floor((n - e.createdAt) / Re) >= 30 ? n - 30 * Re : e.createdAt,
    i = n - r,
    a = i > 0 ? Math.min(1, Math.max(0, (t - r) / i)) : 1;
  return {
    progress: a,
    level: a >= 0.85 ? `urgent` : a >= 0.5 ? `warning` : `nonUrgent`,
    daysLeft: Math.max(0, Math.floor((n - t) / Re)),
  };
}
function Be(e) {
  switch (e) {
    case `elimination`:
      return `elimination`;
    case `goalreplay`:
      return `goal`;
    case `victory_royale`:
      return `victoryRoyale`;
    default:
      return null;
  }
}
var Ve = 6e4,
  He = 60 * Ve,
  X = 24 * He,
  Ue = [`queued`, `processing`, `pendingModeration`, `blocked`, `unknown`],
  We = (e) =>
    e.kind === `simple` &&
    e.id === e.originId &&
    e.state === `ready` &&
    e.videoUrl !== null &&
    e.thumbnailUrl !== null;
function Ge(e) {
  let t = null;
  for (let n of e) {
    let e = n.clips[0];
    e && We(e) && (!t || e.createdAt > (t.clips[0]?.createdAt ?? 0)) && (t = n);
  }
  return t;
}
var Ke = (e) => e?.split(`?`)[0] ?? null;
function qe(e, t) {
  let n = e.clips[0];
  if (!n) return [];
  let r = (e, t) => ({
      ...n,
      id: `${N}${e}`,
      originId: `${N}${e}`,
      viewed: !1,
      favorite: !1,
      ...t,
    }),
    i = (e) => t - e * Ve;
  return [
    r(`basic`, { createdAt: t }),
    r(`reel`, {
      kind: `composite`,
      subEntryIds: [n.id, `${N}unseen`, `${N}favorite`],
      state: `processing`,
      thumbnailUrl: null,
      videoUrl: null,
      durationMs: null,
      originDurationMs: null,
      eventType: null,
      expiresAt: null,
      createdAt: t - 1e4,
    }),
    ...Ue.map((e, t) =>
      r(`status-${e}`, {
        state: `processing`,
        uploadStatus: e,
        thumbnailUrl: null,
        videoUrl: null,
        createdAt: i(t + 1),
      }),
    ),
    r(`broken`, {
      uploadStatus: `completed`,
      thumbnailUrl: Ke(n.thumbnailUrl),
      videoUrl: Ke(n.videoUrl),
      createdAt: i(8),
    }),
    r(`unseen`, { expiresAt: t + 30 * X, createdAt: i(9) }),
    r(`favorite`, { viewed: !0, favorite: !0, createdAt: i(10) }),
    r(`elimination`, { eventType: `elimination`, viewed: !0, createdAt: i(12) }),
    r(`goal`, { eventType: `goalreplay`, viewed: !0, createdAt: i(13) }),
    r(`victory`, { eventType: `victory_royale`, viewed: !0, createdAt: i(14) }),
    r(`expiry-warning`, { createdAt: i(15), expiresAt: t + 4 * X }),
    r(`expiry-urgent`, { createdAt: i(16), expiresAt: t + X }),
    r(`expiry-today`, { createdAt: i(17), expiresAt: t + 2 * He }),
  ].map((t) => ({ clips: [t], nextCursor: null, mediaExpiresAt: e.mediaExpiresAt }));
}
function Je(e, t) {
  return e.map((e) => {
    let n = e.clips[0],
      r = n && t[n.id];
    return n && r ? { ...e, clips: [{ ...n, ...r }] } : e;
  });
}
var Ye = {
    basic: `basic`,
    reel: `reel`,
    "status-queued": `statusQueued`,
    "status-processing": `statusProcessing`,
    "status-pendingModeration": `statusPendingModeration`,
    "status-blocked": `statusBlocked`,
    "status-unknown": `statusUnknown`,
    broken: `broken`,
    unseen: `unseen`,
    favorite: `favorite`,
    elimination: `elimination`,
    goal: `goal`,
    victory: `victory`,
    "expiry-warning": `expiryWarning`,
    "expiry-urgent": `expiryUrgent`,
    "expiry-today": `expiryToday`,
  },
  Xe = { "expiry-warning": 10 * X, "expiry-urgent": 10 * X, "expiry-today": 8712e5 };
function Ze(e) {
  let t = e.id.startsWith(`mock-`) ? Xe[e.id.slice(N.length)] : void 0;
  return t === void 0 || e.expiresAt === null ? e : { ...e, createdAt: e.expiresAt - t };
}
function Qe(e) {
  if (!e.originId.startsWith(`mock-`)) return null;
  let t = e.originId.slice(N.length);
  return t in Ye ? Ye[t] : null;
}
function $e(e) {
  let t = Math.max(0, Math.round(e / 1e3));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, `0`)}`;
}
var et = new Map(),
  tt = [];
function nt({ clips: e, onOpen: t, reelThumbnails: n = et }) {
  let { i18n: i } = A(`app`),
    a = (0, H.useMemo)(() => Le(e), [e]);
  return (0, q.jsx)(`div`, {
    className: J.days,
    "data-testid": O.clips.grid,
    children: a.map((e) =>
      (0, q.jsxs)(
        `section`,
        {
          className: J.day,
          "data-testid": O.clips.day,
          "data-day": e.key,
          children: [
            (0, q.jsxs)(`div`, {
              className: J.dayTitle,
              children: [
                (0, q.jsx)(r, {
                  as: `h2`,
                  className: J.dayHeader,
                  "data-testid": O.clips.dayHeader,
                  children: x(e.at, i.language),
                }),
                (0, q.jsx)(rt, { clips: e.clips }),
              ],
            }),
            (0, q.jsx)(`ul`, {
              className: J.grid,
              children: e.clips.map((e) =>
                e.kind === `composite`
                  ? (0, q.jsx)(ft, { clip: e, thumbnails: n.get(e.id) ?? tt }, e.originId)
                  : (0, q.jsx)(ut, { clip: e, onOpen: t }, e.originId),
              ),
            }),
          ],
        },
        e.key,
      ),
    ),
  });
}
function rt({ clips: e }) {
  let { t } = A(`app`),
    n = e.filter(be).length;
  return n === 0
    ? null
    : (0, q.jsx)(`span`, {
        className: J.unseenDot,
        role: `img`,
        "aria-label": n > 9 ? t(`clips.newCountMany`) : t(`clips.newCount`, { count: n }),
        "data-testid": O.clips.dayUnseen,
      });
}
var it = 18,
  at = 4;
function ot({ expiry: e }) {
  let { t } = A(`app`),
    n = 2 * Math.PI * 7;
  return (0, q.jsxs)(`svg`, {
    className: J.ring,
    width: it,
    height: it,
    viewBox: `0 0 ${it} ${it}`,
    role: `img`,
    "aria-label": t(`clips.expiresIn`, { count: e.daysLeft }),
    "data-testid": O.clips.expiryRing,
    "data-level": e.level,
    children: [
      (0, q.jsx)(`circle`, { className: J.ringTrack, cx: `50%`, cy: `50%`, r: 7, strokeWidth: at }),
      (0, q.jsx)(`circle`, {
        className: J.ringArc,
        "data-level": e.level,
        cx: `50%`,
        cy: `50%`,
        r: 7,
        strokeWidth: at,
        strokeDasharray: n,
        strokeDashoffset: n * e.progress,
      }),
    ],
  });
}
var st = {
  elimination: [Ae, `clips.eventElimination`],
  goal: [je, `clips.eventGoal`],
  victoryRoyale: [Me, `clips.eventVictoryRoyale`],
};
function ct({ event: e }) {
  let { t } = A(`app`),
    [n, r] = st[e];
  return (0, q.jsx)(n, {
    className: J.mark,
    role: `img`,
    "aria-hidden": !1,
    "aria-label": t(r),
    "data-testid": O.clips.eventMark,
    "data-event": e,
  });
}
var lt = {
    initialized: `clips.uploadStatus.processing`,
    queued: `clips.uploadStatus.queued`,
    processing: `clips.uploadStatus.processing`,
    pendingModeration: `clips.uploadStatus.pendingModeration`,
    blocked: `clips.uploadStatus.blocked`,
    completed: `clips.uploadStatus.processing`,
    error: `clips.uploadStatus.unknown`,
    unknown: `clips.uploadStatus.unknown`,
  },
  ut = (0, H.memo)(function ({ clip: e, onOpen: t }) {
    let { t: n } = A(`app`),
      i = Qe(e),
      a = n(lt[e.uploadStatus]),
      o = e.state === `ready`,
      s = o ? ze(Ze(e), Date.now()) : null,
      c = e.trimStartMs !== null,
      l = Be(e.eventType);
    return (0, q.jsxs)(`li`, {
      className: J.tile,
      "data-testid": O.clips.tile,
      "data-clip-id": e.id,
      "data-state": e.state,
      children: [
        (0, q.jsx)(`div`, {
          className: J.media,
          children: (0, q.jsx)(`button`, {
            type: `button`,
            className: J.open,
            disabled: !o,
            "data-testid": O.clips.tileOpen,
            onClick: () => t(e),
            children: (0, q.jsxs)(`span`, {
              className: J.thumb,
              children: [
                e.thumbnailUrl &&
                  (0, q.jsx)(`img`, {
                    className: J.image,
                    src: e.thumbnailUrl,
                    alt: ``,
                    loading: `lazy`,
                    decoding: `async`,
                    draggable: !1,
                  }),
                o &&
                  !e.viewed &&
                  (0, q.jsxs)(`span`, {
                    className: J.unseenSpot,
                    children: [
                      (0, q.jsx)(`span`, {
                        className: J.newTag,
                        "data-testid": O.clips.unseen,
                        children: n(`clips.newTag`),
                      }),
                      s &&
                        s.level !== `nonUrgent` &&
                        (0, q.jsx)(`span`, {
                          className: J.ringDisc,
                          children: (0, q.jsx)(ot, { expiry: s }),
                        }),
                    ],
                  }),
                o &&
                  (c || l) &&
                  (0, q.jsxs)(`span`, {
                    className: J.marks,
                    children: [
                      c &&
                        (0, q.jsx)(ke, {
                          className: J.mark,
                          role: `img`,
                          "aria-hidden": !1,
                          "aria-label": n(`clips.edited`),
                          "data-testid": O.clips.editedMark,
                        }),
                      l && (0, q.jsx)(ct, { event: l }),
                    ],
                  }),
                !o &&
                  (0, q.jsxs)(`span`, {
                    className: J.processing,
                    role: `progressbar`,
                    "aria-label": a,
                    children: [
                      (0, q.jsx)(`span`, {
                        className: J.uploadStatus,
                        "data-testid": O.clips.uploadStatus,
                        "data-status": e.uploadStatus,
                        "aria-hidden": !0,
                        children: a,
                      }),
                      (0, q.jsx)(`span`, { className: J.processingBar }),
                    ],
                  }),
                e.durationMs !== null &&
                  (0, q.jsx)(`span`, { className: J.duration, children: $e(e.durationMs) }),
              ],
            }),
          }),
        }),
        (0, q.jsxs)(r, {
          as: `p`,
          className: J.caption,
          "data-seen": o ? (e.viewed ? `seen` : `unseen`) : void 0,
          children: [
            o && !e.viewed && (0, q.jsx)(`span`, { className: J.captionDot, "aria-hidden": !0 }),
            (0, q.jsx)(`span`, {
              className: J.captionText,
              "data-testid": O.clips.tileCaption,
              children: i
                ? n(`clips.staff.mockTile.caption`, { what: n(`clips.staff.mockTile.${i}`) })
                : e.gameName,
            }),
          ],
        }),
      ],
    });
  });
function dt(e, t) {
  for (let n of Object.keys(t))
    if (n === `thumbnails`) {
      let n = e.thumbnails,
        r = t.thumbnails;
      if (n.length !== r.length || n.some((e, t) => e !== r[t])) return !1;
    } else if (!Object.is(e[n], t[n])) return !1;
  return Object.keys(e).length === Object.keys(t).length;
}
var ft = (0, H.memo)(function ({ clip: e, thumbnails: t }) {
    let { t: n } = A(`app`),
      i = Qe(e);
    return (0, q.jsxs)(`li`, {
      className: J.tile,
      "data-testid": O.clips.reelTile,
      "data-clip-id": e.id,
      children: [
        (0, q.jsx)(`div`, {
          className: J.thumb,
          children: (0, q.jsx)(`span`, {
            className: J.reelThumbs,
            "data-testid": O.clips.reelThumbnails,
            children: t
              .slice(0, 4)
              .map((e, t) =>
                (0, q.jsx)(
                  `img`,
                  {
                    className: J.reelThumb,
                    src: e,
                    alt: ``,
                    loading: `lazy`,
                    decoding: `async`,
                    draggable: !1,
                  },
                  t,
                ),
              ),
          }),
        }),
        (0, q.jsx)(r, {
          as: `p`,
          className: J.caption,
          children: (0, q.jsx)(`span`, {
            className: J.captionText,
            "data-testid": O.clips.tileCaption,
            children: i
              ? n(`clips.staff.mockTile.caption`, { what: n(`clips.staff.mockTile.${i}`) })
              : n(`clips.reel`),
          }),
        }),
      ],
    });
  }, dt),
  Z = {
    frame: `XGc5Y3Ei`,
    stage: `CKAAcyCD`,
    video: `UE5i1MKY`,
    backdrop: `YaAZRm4i`,
    overlay: `L8KerjQa`,
    controls: `E7REm7E0`,
    playError: `JXt5bChS`,
    scrubber: `afXEWRmv`,
    time: `_4dIgDbkw`,
    actions: `iFfJt-b7`,
    spacer: `_7ikSuwkR`,
    island: `g1SwpuyJ`,
    islandLink: `_7i0fLglD`,
  },
  pt = new WeakMap();
function mt() {
  let e = L(),
    [t, n] = (0, H.useState)(() => pt.get(e) ?? !1);
  return [
    t,
    (0, H.useCallback)(
      (t) => {
        pt.set(e, t), n(t);
      },
      [e],
    ),
  ];
}
function ht(e) {
  return e === `` || e === `.` || e === `..`
    ? null
    : `https://www.fortnite.com/creative/island-codes/${encodeURIComponent(e)}`;
}
async function gt(e) {
  try {
    R(await ie.openUrl(e));
  } catch (e) {
    D(`warn`, `Clips.LinkOpenFailed`, `a Clips link did not open`, P(e));
  }
}
var _t = 0.5;
function vt(e, t) {
  let n = Number.isFinite(t) ? t : 0;
  if (e.trimStartMs === null || e.trimEndMs === null) return { start: 0, end: n };
  let r = Math.min(e.trimStartMs / 1e3, n),
    i = Math.min(e.trimEndMs / 1e3, n || 1 / 0);
  return { start: r, end: Math.max(i, r) };
}
function yt(e, t, n, r = !1) {
  let i = Math.min(_t, (t.end - t.start) / 2);
  if (!(e >= (r ? t.end - i : t.end))) return { kind: `continue` };
  let a = n + 1;
  return a >= 10
    ? { kind: `stop`, seekTo: t.start, loops: a }
    : { kind: `loop`, seekTo: t.start, loops: a };
}
var bt = (e) => e.expiresAt !== null && Date.now() >= e.expiresAt;
function xt(e, t) {
  if (!e.videoUrl) return null;
  let n = { url: e.videoUrl, expiresAt: t };
  return bt(n) ? null : n;
}
function St(e, t, n) {
  let [r, i] = (0, H.useState)(() => xt(e, t)),
    [a, o] = (0, H.useState)(!1),
    s = (0, H.useRef)(0),
    c = (0, H.useCallback)(async () => {
      let t = s.current,
        r = await n(e).catch(() => null);
      t === s.current &&
        (r?.videoUrl ? i({ url: r.videoUrl, expiresAt: r.mediaExpiresAt }) : o(!0));
    }, [e, n]);
  return (
    (0, H.useEffect)(() => {
      (s.current += 1), o(!1);
      let n = xt(e, t);
      i(n), n || c();
    }, [e.id]),
    { source: r, failed: a, setFailed: o, refresh: c }
  );
}
function Ct(e) {
  try {
    e.play()?.catch(() => {});
  } catch {}
}
var wt = 20,
  Tt = 24,
  Et = 3;
function Dt(e) {
  return (
    e instanceof HTMLElement &&
    (e.isContentEditable || [`INPUT`, `SELECT`, `TEXTAREA`].includes(e.tagName))
  );
}
var Ot = (e) => Dt(e) && !(e instanceof HTMLInputElement && e.type === `range`);
function kt(e, t) {
  return e && t > e.start ? t : null;
}
function At({ muted: e, setMuted: t, onPrevious: n, onNext: r }) {
  (0, H.useEffect)(() => {
    let i = (i) => {
      if (i.repeat || i.defaultPrevented || i.altKey || i.ctrlKey || i.metaKey || i.shiftKey)
        return;
      if (i.key === `m` || i.key === `M`) {
        if (Ot(i.target)) return;
        i.preventDefault(), t(!e);
        return;
      }
      if (Dt(i.target)) return;
      let a = i.key === `ArrowLeft` ? n : i.key === `ArrowRight` ? r : void 0;
      a && (i.preventDefault(), a());
    };
    return window.addEventListener(`keydown`, i), () => window.removeEventListener(`keydown`, i);
  }, [n, r, e, t]);
}
function jt(e, t, n) {
  let r = (0, H.useRef)(null),
    i = (0, H.useRef)(0),
    [a, o] = (0, H.useState)(null),
    [s, c] = (0, H.useState)(0),
    [l, u] = (0, H.useState)(!1),
    [d, f] = (0, H.useState)(!1),
    { source: p, failed: m, setFailed: h, refresh: g } = St(e, t, n),
    _ = M((e) => e.playFailure),
    v = (0, H.useRef)(!1),
    y = (0, H.useRef)(0),
    b = (0, H.useRef)(null),
    x = _ ? void 0 : (p?.url ?? void 0);
  (0, H.useEffect)(() => {
    x || r.current?.load();
  }, [x]),
    (0, H.useEffect)(() => {
      (v.current = !1),
        (y.current = 0),
        (b.current = null),
        (i.current = 0),
        o(null),
        c(0),
        u(!1),
        f(!1);
    }, [e.id]);
  let S = () => {
      let t = r.current;
      if (!t) return;
      v.current = !1;
      let n = vt(e, t.duration);
      o(n), (t.currentTime = b.current ?? n.start), (b.current = null), Ct(t);
    },
    C = () => {
      let e = r.current?.error?.code ?? null,
        t = e !== Et && !v.current && y.current < 3;
      D(`warn`, `Clips.PlaybackFailed`, `a clip failed to play`, {
        context: { code: e, retry: t },
      }),
        t
          ? ((v.current = !0),
            (y.current += 1),
            (b.current = kt(a, r.current?.currentTime ?? 0)),
            g())
          : h(!0);
    },
    w = (e) => {
      p && bt(p) ? ((b.current = kt(a, r.current?.currentTime ?? 0)), g()) : e();
    },
    T = (e) => {
      let t = r.current;
      if (!t || !a) return;
      let n = yt(t.currentTime, a, i.current, e);
      n.kind === `continue`
        ? c(t.currentTime - a.start)
        : ((i.current = n.loops),
          (t.currentTime = n.seekTo),
          c(0),
          n.kind === `loop` ? Ct(t) : (t.pause(), f(!0)));
    },
    ee = () => {
      let e = r.current;
      e &&
        a &&
        ((i.current = 0),
        f(!1),
        w(() => {
          (e.currentTime = a.start), Ct(e);
        }));
    },
    E = () => {
      let e = r.current;
      e && (d ? ee() : e.paused ? w(() => Ct(e)) : e.pause());
    };
  return {
    videoRef: r,
    src: x,
    failed: m || _,
    range: a,
    length: a ? a.end - a.start : 0,
    position: s,
    playing: l,
    stopped: d,
    toggle: E,
    replay: ee,
    seek: (e) => {
      let t = r.current;
      t && a && ((i.current = 0), f(!1), (t.currentTime = a.start + e), c(e));
    },
    videoEvents: {
      onLoadedMetadata: S,
      onTimeUpdate: () => T(!1),
      onEnded: () => T(!0),
      onPlay: () => u(!0),
      onPause: () => u(!1),
      onError: C,
      onClick: E,
    },
  };
}
function Mt({
  clip: e,
  mediaExpiresAt: t,
  resign: n,
  onClose: a,
  onPrevious: s,
  onNext: c,
  nextLoading: l = !1,
}) {
  let { t: u } = A(`app`),
    d = jt(e, t, n),
    { videoRef: f, range: p, stopped: m } = d,
    [h, g] = mt(),
    [_, v] = (0, H.useState)(!1);
  (0, H.useEffect)(() => {
    f.current && (f.current.muted = h);
  }, [h, e.id]),
    At({ muted: h, setMuted: g, onPrevious: s, onNext: c });
  let y = _ ? `fill` : `fit`;
  return (0, q.jsxs)(o, {
    isOpen: !0,
    onClose: a,
    title: e.gameName,
    size: `xl`,
    "data-testid": O.clips.viewer,
    headerActions: (0, q.jsx)(Nt, { fill: _, onToggle: () => v(!_) }),
    children: [
      (0, q.jsx)(`div`, {
        className: Z.frame,
        children: (0, q.jsxs)(`div`, {
          className: Z.stage,
          "data-mode": y,
          children: [
            !_ &&
              e.thumbnailUrl &&
              (0, q.jsx)(`img`, {
                className: Z.backdrop,
                src: e.thumbnailUrl,
                alt: ``,
                "aria-hidden": `true`,
                draggable: !1,
                "data-testid": O.clips.backdrop,
              }),
            (0, q.jsx)(
              `video`,
              {
                ref: f,
                className: Z.video,
                "data-mode": y,
                src: d.src,
                playsInline: !0,
                preload: `auto`,
                "data-testid": O.clips.video,
                ...d.videoEvents,
              },
              e.id,
            ),
            m &&
              (0, q.jsx)(`div`, {
                className: Z.overlay,
                children: (0, q.jsx)(i, {
                  "data-testid": O.clips.replay,
                  onClick: d.replay,
                  children: u(`clips.replay`),
                }),
              }),
          ],
        }),
      }),
      d.failed
        ? (0, q.jsx)(r, {
            as: `p`,
            color: `critical`,
            className: Z.playError,
            "data-testid": O.clips.playError,
            children: u(`clips.playFailed`),
          })
        : (0, q.jsx)(Pt, {
            muted: h,
            onMute: () => g(!h),
            playing: d.playing,
            onToggle: d.toggle,
            position: d.position,
            length: d.length,
            ready: p !== null,
            onSeek: d.seek,
          }),
      e.islandCode && (0, q.jsx)(Ft, { code: e.islandCode }),
      (0, q.jsx)(It, { onPrevious: s, onNext: c, nextLoading: l }),
    ],
  });
}
function Nt({ fill: e, onToggle: n }) {
  let { t: r } = A(`app`),
    i = e ? Ne : Pe;
  return (0, q.jsx)(t, {
    "aria-label": r(`clips.displayMode`),
    "data-testid": O.clips.displayMode,
    "data-mode": e ? `fill` : `fit`,
    icon: (0, q.jsx)(i, { width: Tt, height: Tt }),
    onClick: n,
  });
}
function Pt({
  muted: e,
  onMute: n,
  playing: i,
  onToggle: a,
  position: o,
  length: s,
  ready: c,
  onSeek: l,
}) {
  let { t: u } = A(`app`),
    f = e ? y : b,
    m = i ? p : d;
  return (0, q.jsxs)(`div`, {
    className: Z.controls,
    children: [
      (0, q.jsx)(t, {
        "aria-label": u(e ? `clips.unmute` : `clips.mute`),
        "aria-pressed": e,
        "data-testid": O.clips.mute,
        icon: (0, q.jsx)(f, { width: wt, height: wt }),
        onClick: n,
      }),
      (0, q.jsx)(t, {
        "aria-label": u(i ? `clips.pause` : `clips.play`),
        "data-testid": O.clips.playPause,
        icon: (0, q.jsx)(m, { width: wt, height: wt }),
        onClick: a,
      }),
      (0, q.jsx)(`input`, {
        className: Z.scrubber,
        type: `range`,
        min: 0,
        max: s,
        step: 0.05,
        value: Math.min(o, s),
        "aria-label": u(`clips.seek`),
        "data-testid": O.clips.scrubber,
        onChange: (e) => l(Number(e.currentTarget.value)),
        disabled: !c,
      }),
      (0, q.jsx)(r, { as: `span`, className: Z.time, children: `${$e(o * 1e3)} / ${$e(s * 1e3)}` }),
    ],
  });
}
function Ft({ code: e }) {
  let { t } = A(`app`),
    n = ht(e);
  return n
    ? (0, q.jsxs)(r, {
        as: `p`,
        className: Z.island,
        children: [
          t(`clips.island.label`),
          ` `,
          (0, q.jsx)(`button`, {
            type: `button`,
            className: Z.islandLink,
            "data-testid": O.clips.islandLink,
            onClick: () => void gt(n),
            children: e,
          }),
        ],
      })
    : null;
}
function It({ onPrevious: e, onNext: t, nextLoading: n }) {
  let { t: r } = A(`app`);
  return (0, q.jsxs)(`div`, {
    className: Z.actions,
    children: [
      (0, q.jsx)(`span`, { className: Z.spacer }),
      (0, q.jsx)(i, {
        size: `sm`,
        variant: `secondary`,
        leftIcon: (0, q.jsx)(h, {}),
        "data-testid": O.clips.previous,
        disabled: !e,
        onClick: e,
        children: r(`clips.previous`),
      }),
      (0, q.jsx)(i, {
        size: `sm`,
        variant: `secondary`,
        rightIcon: (0, q.jsx)(m, {}),
        "data-testid": O.clips.next,
        disabled: !t,
        loading: n,
        onClick: t,
        children: r(`clips.next`),
      }),
    ],
  });
}
var Lt = 3e3,
  Rt = 30;
function zt({ alreadyShown: e, onShown: t }) {
  let { t: n } = A(`app`),
    [a, c] = (0, H.useState)(!1);
  return (
    (0, H.useEffect)(() => {
      if (e) return;
      let n = setTimeout(() => {
        c(!0), t();
      }, Lt);
      return () => clearTimeout(n);
    }, [e, t]),
    (0, q.jsx)(o, {
      isOpen: a,
      onClose: () => {},
      title: n(`clips.expiry.title`),
      showCloseButton: !1,
      variant: `v2`,
      titleGap: `sm`,
      size: `w472`,
      "data-testid": O.clips.expiryReminder,
      footer: (0, q.jsx)(s, {
        children: (0, q.jsx)(i, {
          type: `button`,
          variant: `primary`,
          onClick: () => c(!1),
          "data-testid": O.clips.expiryReminderOk,
          children: n(`clips.expiry.ok`),
        }),
      }),
      children: (0, q.jsx)(r, { as: `p`, children: n(`clips.expiry.body`, { count: Rt }) }),
    })
  );
}
var Bt = { bannerTitle: `vP45Jnlv`, processing: `_5jSTcC5g` };
function Vt({ count: e }) {
  let { t } = A(`app`);
  return e <= 0
    ? null
    : (0, q.jsxs)(`section`, {
        className: Bt.processing,
        "data-testid": O.clips.processingBanner,
        children: [
          (0, q.jsx)(r, {
            as: `h3`,
            className: Bt.bannerTitle,
            children: t(`clips.processingBanner.title`, { count: e }),
          }),
          (0, q.jsx)(r, {
            as: `p`,
            color: `secondary`,
            children: t(`clips.processingBanner.description`),
          }),
        ],
      });
}
var Ht = (e, t) => (e.createdAt === t.createdAt ? e.id > t.id : e.createdAt > t.createdAt);
function Ut(e) {
  let t = new Map(),
    n = new Map(),
    r = new Map();
  for (let i of e)
    for (let e of i.clips) {
      r.set(e.id, e), e.id === e.originId && t.set(e.id, { clip: e, expiresAt: i.mediaExpiresAt });
      let a = n.get(e.originId);
      (!a || Ht(e, a)) && n.set(e.originId, e);
    }
  let i = [],
    a = new Map();
  for (let [e, r] of n) {
    let n = t.get(e);
    if (!n) continue;
    let o = n.clip,
      s =
        r === o
          ? o
          : {
              ...r,
              createdAt: o.createdAt,
              eventType: o.eventType,
              state: o.state,
              uploadStatus: o.uploadStatus,
              thumbnailUrl: r.thumbnailUrl ?? o.thumbnailUrl,
              videoUrl: o.videoUrl,
              width: o.width,
              originDurationMs: o.originDurationMs,
              height: o.height,
              viewed: o.viewed,
              favorite: o.favorite,
              expiresAt: o.expiresAt,
              islandCode: r.islandCode ?? o.islandCode,
            };
    i.push(s), a.set(s.id, n.expiresAt);
  }
  i.sort((e, t) => (Ht(e, t) ? -1 : 1));
  let o = new Map();
  for (let e of i) {
    if (e.kind !== `composite`) continue;
    let t = e.subEntryIds.flatMap((e) => {
      let t = r.get(e),
        n = t?.thumbnailUrl ?? (t && r.get(t.originId)?.thumbnailUrl);
      return n ? [n] : [];
    });
    o.set(e.id, t);
  }
  return { tiles: i, videoExpiresAt: a, reelThumbnails: o };
}
var Wt = new Set([`listClips`, `updateClip`, `getClip`]),
  Gt = { kind: `failed`, reason: `unavailable` };
function Kt(e) {
  switch (e.kind) {
    case `listClips`:
      return { kind: `clips`, result: Gt };
    case `updateClip`:
      return { kind: `update`, result: Gt };
    case `getClip`:
      return { kind: `clip`, result: Gt };
    default:
      return null;
  }
}
function qt(e) {
  let t = M.getState();
  return t.offline
    ? Kt(e)
    : e.kind === `listClips`
      ? e.cursor === null && t.listFailure !== `off`
        ? { kind: `clips`, result: { kind: `failed`, reason: t.listFailure } }
        : e.cursor !== null && t.nextPageFailure
          ? Kt(e)
          : null
      : null;
}
function Jt(e) {
  switch (e.kind) {
    case `updateClip`: {
      if (!j(e.originId)) return null;
      let t = {};
      return (
        e.viewed !== null && (t.viewed = e.viewed),
        e.removeExpiration && (t.expiresAt = null),
        M.getState().patchMockClip(e.originId, t),
        { kind: `update`, result: { kind: `updated` } }
      );
    }
    case `getClip`:
      return j(e.originId) ? Kt(e) : null;
    default:
      return null;
  }
}
async function Yt(e, t) {
  if (!Wt.has(e.kind)) return t(e);
  let { latencyMs: n } = M.getState();
  n > 0 && (await new Promise((e) => setTimeout(e, n)));
  let r = qt(e);
  if (r)
    return (
      D(`debug`, `Clips.MockAnswered`, `mock failed ${e.kind}`, {
        context: { action: e.kind, mock: `failure` },
      }),
      r
    );
  let i = Jt(e);
  return i
    ? (D(`debug`, `Clips.MockAnswered`, `mock clip answered ${e.kind}`, {
        context: { action: e.kind, mock: `clip` },
      }),
      i)
    : t(e);
}
function Xt(e) {
  return Yt(e, (e) => ae(ie.postparty(e)));
}
async function Zt(e) {
  let t = await Xt(e);
  if (t.kind !== `auth`) throw Error(`postparty ${e.kind} answered ${t.kind}`);
  return t.state;
}
function Qt(e) {
  e.resetQueries({ queryKey: B }), z(e);
}
function $t() {
  return { status: re({ queryKey: B, queryFn: () => Zt({ kind: `status` }) }) };
}
var Q = (e) => [...le, e],
  en = (e, t) => [...Q(e), t],
  tn = { favorite: !1, unseen: !1, productId: null, reels: !1 },
  nn = { ...tn, unseen: !0 };
function rn(e, t) {
  let n = e.getQueryState(t)?.dataUpdatedAt;
  e.setQueryData(
    t,
    (e) => e && { pages: e.pages.slice(0, 1), pageParams: e.pageParams.slice(0, 1) },
    { updatedAt: n },
  );
}
function an(e, t, n) {
  for (let r of e.getQueryCache().findAll({ queryKey: Q(t) })) {
    let t = r.state.data;
    t &&
      e.setQueryData(
        r.queryKey,
        {
          ...t,
          pages: t.pages.map((e) =>
            e.kind === `loaded` ? { ...e, page: { ...e.page, clips: n(e.page.clips) } } : e,
          ),
        },
        { updatedAt: r.state.dataUpdatedAt },
      );
  }
}
function on(e, t, n) {
  an(e, t, (e) => e.map(n));
}
var sn = class extends Error {
  reason;
  constructor(e) {
    super(`postparty listClips failed: ${e}`), (this.reason = e);
  }
};
async function cn(e, t) {
  let n = await Xt({ kind: `listClips`, cursor: e, filter: t });
  if (n.kind !== `clips`)
    throw (
      (D(`error`, `Clips.UnexpectedReply`, `postparty listClips answered ${n.kind}`),
      Error(`postparty listClips answered ${n.kind}`))
    );
  if (n.result.kind === `failed`) throw new sn(n.result.reason);
  return n.result;
}
function ln(e, t) {
  return {
    queryKey: en(e ?? ``, t),
    queryFn: ({ pageParam: e }) => cn(e, t),
    initialPageParam: null,
    getNextPageParam: (e) => (e.kind === `loaded` ? (e.page.nextCursor ?? void 0) : void 0),
    enabled: e !== null,
    staleTime: 1 / 0,
    refetchOnWindowFocus: !1,
    retry: !1,
    meta: { errorReported: !0 },
  };
}
function un(e) {
  let t = L(),
    n = (0, H.useRef)({ datas: [], entries: { pages: [], refreshAt: null } }),
    r = (0, H.useRef)(new Map()),
    i = (0, H.useCallback)(
      (n) => {
        let r = F(Q(e ?? ``)).slice(0, -1);
        return t.getQueryCache().subscribe((e) => {
          e.query.queryHash.startsWith(r) && n();
        });
      },
      [t, e],
    ),
    a = (0, H.useCallback)(() => {
      let i = t
          .getQueryCache()
          .findAll({ queryKey: Q(e ?? ``) })
          .filter((e) => e.state.data !== void 0)
          .sort((e, t) => e.state.dataUpdatedAt - t.state.dataUpdatedAt),
        a = i.map((e) => e.state.data),
        o = n.current;
      if (a.length === o.datas.length && a.every((e, t) => e === o.datas[t])) return o.entries;
      let s = r.current,
        c = new Set(i.map((e) => e.queryHash));
      for (let e of s.keys()) c.has(e) || s.delete(e);
      let l = new Map(),
        u = null;
      for (let e of i) {
        let t = e.state.data;
        e.state.fetchStatus === `idle` &&
          t.pages.length === 1 &&
          s.set(e.queryHash, e.state.dataUpdatedAt);
        let n = null;
        for (let e of t.pages) {
          if (e.kind !== `loaded`) continue;
          let t = e.page.mediaExpiresAt;
          t !== null && (n === null || t < n) && (n = t);
          for (let t of e.page.clips)
            l.set(t.id, { clips: [t], nextCursor: null, mediaExpiresAt: e.page.mediaExpiresAt });
        }
        n === null || (s.get(e.queryHash) ?? 0) >= n || ((u === null || n < u) && (u = n));
      }
      return (
        (n.current = { datas: a, entries: { pages: [...l.values()], refreshAt: u } }),
        n.current.entries
      );
    }, [t, e]);
  return (0, H.useSyncExternalStore)(i, a);
}
function dn(e) {
  let t = M((e) => e.clips),
    n = M((e) => e.clipsOnAt),
    r = M((e) => e.mockClipState),
    i = (0, H.useMemo)(() => (t ? Ge(e) : null), [t, e]),
    a = (0, H.useMemo)(() => (i ? qe(i, n) : []), [i, n]);
  return (0, H.useMemo)(() => (a.length > 0 ? [...Je(a, r), ...e] : e), [a, r, e]);
}
function fn(e, t = tn, n = !1) {
  let r = L(),
    i = en(e ?? ``, t),
    a = de(ln(e, t)),
    o = de(ln(e, nn)),
    s = [a.data, o.data].some((e) => e?.pages.some((e) => e.kind === `signedOut`) ?? !1);
  (0, H.useEffect)(() => {
    s && Qt(r);
  }, [s, r]);
  let { pages: c, refreshAt: l } = un(e),
    u = dn(c),
    d = (0, H.useMemo)(() => Ut(u), [u]),
    f = (0, H.useMemo)(() => d.tiles.filter(be).length, [d]),
    { refetch: p, isFetching: m } = a,
    h = (0, H.useRef)(m);
  h.current = m;
  let g = F(i),
    _ = en(e ?? ``, nn),
    v = (0, H.useRef)({ accountId: e, key: i, sideKey: _ });
  v.current = { accountId: e, key: i, sideKey: _ };
  let [y, b] = (0, H.useState)(null),
    x = (0, H.useRef)(!1),
    S = (0, H.useCallback)(async () => {
      if (!x.current) {
        x.current = !0;
        try {
          let { accountId: e, key: t, sideKey: n } = v.current,
            i = F(t),
            a = F(n),
            o = r.getQueryData(t),
            s = r.getQueryState(t)?.dataUpdatedAt;
          b(null), rn(r, t);
          let [c] = await Promise.all([
            p(),
            a === i
              ? null
              : (async () => {
                  rn(r, n), await r.refetchQueries({ queryKey: n, exact: !0 });
                  let e = r.getQueryState(n)?.error;
                  e &&
                    D(`debug`, `Query.FetchFailed`, `the Unseen list's refresh failed`, {
                      ...P(e),
                      context: { list: `unseen`, reason: e instanceof sn ? e.reason : `other` },
                    });
                })(),
          ]);
          if (c.isError) {
            b({ key: i, error: c.error }), o && r.setQueryData(t, o, { updatedAt: s });
            return;
          }
          let l = new Set([i, a, F(v.current.key), F(v.current.sideKey)]);
          r.removeQueries({ queryKey: Q(e ?? ``), predicate: (e) => !l.has(e.queryHash) });
        } finally {
          x.current = !1;
        }
      }
    }, [r, p]),
    C = y?.key === g ? y.error : null,
    w = (0, H.useRef)(S);
  w.current = S;
  let T = (0, H.useRef)(C);
  T.current = C;
  let ee = (0, H.useRef)(l);
  ee.current = l;
  let E = (0, H.useRef)(g);
  E.current = g;
  let O = (0, H.useRef)(n);
  O.current = n;
  let k = (0, H.useRef)(null);
  (0, H.useEffect)(() => {
    if (l === null || n) return;
    let e = () => {
      Date.now() < l ||
        (h.current ? (k.current = { refreshAt: l, keyHash: E.current }) : w.current());
    };
    return (
      T.current || e(),
      window.addEventListener(`focus`, e),
      () => {
        window.removeEventListener(`focus`, e), (k.current = null);
      }
    );
  }, [l, n]),
    (0, H.useEffect)(() => {
      if (m) return;
      let e = k.current;
      (k.current = null),
        e === null ||
          e.refreshAt !== ee.current ||
          e.keyHash !== E.current ||
          Date.now() < e.refreshAt ||
          O.current ||
          T.current ||
          w.current();
    }, [m]);
  let { hasNextPage: A } = a,
    te = (0, H.useMemo)(() => {
      if (!A || !a.data) return d.tiles;
      let e = 1 / 0;
      for (let t of a.data.pages)
        if (t.kind === `loaded`) for (let n of t.page.clips) n.createdAt < e && (e = n.createdAt);
      return d.tiles.filter((t) => t.createdAt >= e);
    }, [A, a.data, d]);
  return {
    query: a,
    signedOut: s,
    tiles: d.tiles,
    videoExpiresAt: d.videoExpiresAt,
    listed: te,
    reelThumbnails: d.reelThumbnails,
    unseenCount: f,
    refresh: S,
    refreshFailed: C,
  };
}
function pn() {
  let e = L();
  return (0, H.useCallback)(
    async (t) => {
      let n = await Xt({ kind: `getClip`, originId: t.originId });
      if (n.kind !== `clip`) throw Error(`postparty getClip answered ${n.kind}`);
      return (
        n.result.kind === `signedOut` && Qt(e), n.result.kind === `loaded` ? n.result.video : null
      );
    },
    [e],
  );
}
var mn = new WeakMap();
function hn(e, t) {
  let n = mn.get(e);
  n || ((n = new Map()), mn.set(e, n));
  let r = n.get(t);
  return r || ((r = new Set()), n.set(t, r)), r;
}
var gn = (e) => !e.viewed || e.expiresAt !== null;
function _n(e) {
  let t = L(),
    n = (0, H.useCallback)(
      (n) => {
        if (e === null || !gn(n)) return;
        let r = n.originId;
        j(r) || hn(t, e).add(r),
          j(r)
            ? M.getState().patchMockClip(r, { viewed: !0, expiresAt: null })
            : on(t, e, (e) => (e.originId === r ? { ...e, viewed: !0, expiresAt: null } : e));
        let i = (e, t) =>
          D(`warn`, `Clips.MarkViewedFailed`, `marking a clip viewed failed`, {
            ...(t === void 0 ? {} : P(t)),
            context: { reason: e },
          });
        Xt({ kind: `updateClip`, originId: r, viewed: !0, removeExpiration: !0 })
          .then((e) => {
            if (e.kind !== `update`) return i(`answered ${e.kind}`);
            e.result.kind === `signedOut`
              ? Qt(t)
              : e.result.kind === `failed` && i(e.result.reason);
          })
          .catch((e) => i(`ipc`, e));
      },
      [e, t],
    );
  return {
    markViewed: n,
    reconcile: (0, H.useCallback)(
      (r) => {
        if (e === null) return;
        let i = hn(t, e);
        for (let e of r) i.has(e.originId) && gn(e) && n(e);
      },
      [e, n, t],
    ),
  };
}
var vn = 96,
  yn = 0.5;
function bn(e, t, n) {
  let [r, i] = (0, H.useState)(0),
    a = (0, H.useRef)(t);
  return (
    (a.current = t),
    (0, H.useEffect)(() => {
      if ((i(0), !e || !n)) return;
      let t = 0,
        r = !1,
        o = -1 / 0,
        s,
        c = () => {
          (s = void 0), t >= 64 && a.current(), (t = 0), (r = !1), i(0);
        },
        l = (n) => {
          let a = performance.now(),
            l = a - o < 180;
          if (((o = a), e.scrollTop > 0)) r = !1;
          else {
            if (!r) {
              if (l || n.deltaY >= 0) return;
              r = !0;
            }
            (t === 0 && n.deltaY >= 0) ||
              (n.preventDefault(),
              (t = Math.min(vn, Math.max(0, t - n.deltaY * yn))),
              i(t),
              clearTimeout(s),
              (s = setTimeout(c, 180)));
          }
        };
      return (
        e.addEventListener(`wheel`, l, { passive: !1 }),
        () => {
          e.removeEventListener(`wheel`, l), clearTimeout(s);
        }
      );
    }, [e, n]),
    r
  );
}
var $ = {
    clipsShell: `PFgHqvNA`,
    clipsPage: `sdT-dMod`,
    signIn: `HIMqTz-f`,
    actions: `VJ4e5Zbw`,
    pill: `R6AiQhq6`,
    pillActive: `xuM-zPJm`,
    pillLabel: `EB-3XrWB`,
    pillCounter: `hDJO-vP7`,
    morePill: `KFlV3anD R6AiQhq6`,
    pull: `SVJZsLoN`,
    pullIndicator: `w0jPaUJg`,
    loadingMore: `UWXLoAMb`,
    sentinel: `gfDyq8P9`,
    empty: `iiQMJ9C9`,
    refreshNotice: `jIRwyM3N`,
    loadMoreNotice: `pvPnjM6W`,
    pageError: `ZjfCXPvg`,
  },
  xn = () => {};
function Sn() {
  let { t: e } = A(`app`),
    { status: t } = $t(),
    o = t.data?.kind === `signedIn` ? t.data : null,
    s = o?.accountId ?? null,
    [c, d] = (0, H.useState)(() => ({ accountId: s, filter: he, open: !1 })),
    p = c;
  p.accountId !== s && ((p = { accountId: s, filter: he, open: !1 }), d(p));
  let { filter: m, open: h } = p,
    _ = (e) => d((t) => ({ ...t, filter: e })),
    v = (e) => d((t) => ({ ...t, open: e })),
    y = (0, H.useMemo)(() => xe(m), [m]),
    b = ge(m),
    [x, C] = (0, H.useState)(null),
    {
      query: w,
      signedOut: T,
      tiles: E,
      listed: D,
      videoExpiresAt: k,
      reelThumbnails: j,
      unseenCount: N,
      refresh: ne,
      refreshFailed: P,
    } = fn(s, y, x !== null),
    re = (0, H.useMemo)(() => D.filter((e) => Ce(m, e)), [D, m]),
    F = w.data !== void 0 && !T,
    { fetchNextPage: I } = w,
    L = pn(),
    ie = (0, H.useCallback)((e) => C(e.id), []),
    R = x === null ? null : (E.find((e) => e.id === x) ?? null);
  x !== null && R === null && C(null);
  let [ae, oe] = (0, H.useState)(() => new Set()),
    { markViewed: se, reconcile: ce } = _n(s),
    le = (0, H.useRef)(R);
  le.current = R;
  let z = R?.originId;
  (0, H.useEffect)(() => {
    z !== void 0 && le.current && se(le.current),
      oe((e) => (z === void 0 ? (e.size === 0 ? e : new Set()) : e.has(z) ? e : new Set(e).add(z)));
  }, [z, se]),
    (0, H.useEffect)(() => ce(E), [E, ce]);
  let B = (0, H.useMemo)(
      () =>
        D.filter(
          (e) => e.state === `ready` && e.kind !== `composite` && (Ce(m, e) || ae.has(e.originId)),
        ),
      [D, m, ae],
    ),
    V = x === null ? -1 : B.findIndex((e) => e.id === x),
    de = V > 0 ? B[V - 1] : null,
    U = V >= 0 && V < B.length - 1 ? B[V + 1] : null,
    [W, G] = (0, H.useState)(null),
    fe = W !== null && W === x,
    pe = (0, H.useRef)(!1);
  (0, H.useEffect)(() => {
    W !== null &&
      (W === x
        ? U
          ? (G(null), C(U.id))
          : w.hasNextPage
            ? w.isFetching ||
              (pe.current && w.isFetchNextPageError ? G(null) : ((pe.current = !0), I()))
            : G(null)
        : G(null));
  }, [W, U, x, w.hasNextPage, w.isFetching, w.isFetchNextPageError, I]);
  let me = U
      ? () => C(U.id)
      : V >= 0 && w.hasNextPage
        ? () => {
            (pe.current = !1), G(x);
          }
        : void 0,
    K = M((e) => e.listLoading),
    [_e] = (0, H.useState)(() => M.getState().expiryReminder),
    ve = ue((e) => e.clipsExpiryReminderShown),
    ye = ue((e) => e.markClipsExpiryReminderShown),
    be = ue((e) => e.preferencesAccountId) === s,
    Se = (0, H.useMemo)(
      () => E.filter((e) => e.state === `processing` && e.kind !== `composite`).length,
      [E],
    ),
    Te = w.hasNextPage && !w.isFetching && !w.isFetchNextPageError,
    [Ee, De] = (0, H.useState)(null),
    J =
      t.data?.kind === `refused` || t.data?.kind === `unavailable`
        ? t.data.kind
        : !t.data && t.isError
          ? `unavailable`
          : null;
  return (0, q.jsxs)(`div`, {
    className: $.clipsShell,
    children: [
      (0, q.jsxs)(`div`, {
        ref: De,
        className: $.clipsPage,
        "data-testid": O.clips.page,
        children: [
          (0, q.jsx)(ee, {
            title: e(`clips.title`),
            rightSlot:
              o &&
              (0, q.jsxs)(`div`, {
                className: $.actions,
                "data-testid": O.clips.signedIn,
                children: [
                  (0, q.jsxs)(`button`, {
                    type: `button`,
                    ...S,
                    className: `${$.pill} ${h ? $.pillActive : ``}`,
                    "aria-expanded": h,
                    "data-testid": O.clips.filterToggle,
                    onClick: () => v(!h),
                    children: [
                      (0, q.jsx)(g, { width: 20, height: 20 }),
                      (0, q.jsx)(`span`, { className: $.pillLabel, children: e(`clips.filters`) }),
                      b > 0 &&
                        (0, q.jsx)(a, {
                          count: b,
                          variant: `accent`,
                          size: `sm`,
                          className: $.pillCounter,
                          "data-testid": O.clips.filterCount,
                        }),
                    ],
                  }),
                  (0, q.jsx)(te, {
                    align: `end`,
                    "aria-label": e(`clips.more`),
                    items: [
                      {
                        label: e(`clips.refresh`),
                        value: `refresh`,
                        disabled: w.isFetching,
                        testId: O.clips.refresh,
                      },
                    ],
                    onSelect: (e) => {
                      e === `refresh` && ne();
                    },
                    trigger: (0, q.jsx)(`span`, {
                      className: $.morePill,
                      "data-testid": O.clips.more,
                      children: (0, q.jsx)(f, { width: 20, height: 20 }),
                    }),
                  }),
                ],
              }),
          }),
          (0, q.jsx)(Tn, { scrollEl: Ee, onRefresh: ne, enabled: o !== null && !w.isFetching }),
          o
            ? (0, q.jsxs)(q.Fragment, {
                children: [
                  P &&
                    (0, q.jsx)(n, {
                      className: $.refreshNotice,
                      status: `warning`,
                      title: e(En(P, `clips.refreshFailed`)),
                      "data-testid": O.clips.refreshError,
                      "data-reason": Dn(P),
                      children: (0, q.jsx)(i, {
                        size: `sm`,
                        variant: `secondary`,
                        "data-testid": O.clips.refreshRetry,
                        disabled: w.isFetching,
                        onClick: () => void ne(),
                        children: e(`clips.retry`),
                      }),
                    }),
                  (0, q.jsx)(Vt, { count: Se }),
                  K
                    ? (0, q.jsx)(u, { sizeVar: `135px`, "data-testid": O.clips.loading })
                    : re.length === 0 && !F && w.isError
                      ? (0, q.jsx)(`div`, {
                          className: $.pageError,
                          children: (0, q.jsx)(n, {
                            status: `warning`,
                            title: e(En(w.error, `clips.listFailed`)),
                            "data-testid": O.clips.listError,
                            "data-reason": Dn(w.error),
                            children: (0, q.jsx)(i, {
                              size: `sm`,
                              variant: `secondary`,
                              "data-testid": O.clips.listRetry,
                              onClick: () => void w.refetch(),
                              children: e(`clips.retry`),
                            }),
                          }),
                        })
                      : re.length > 0
                        ? (0, q.jsxs)(q.Fragment, {
                            children: [
                              !F &&
                                w.isError &&
                                (0, q.jsx)(n, {
                                  className: $.refreshNotice,
                                  status: `warning`,
                                  title: e(En(w.error, `clips.listFailed`)),
                                  "data-testid": O.clips.listErrorInline,
                                  "data-reason": Dn(w.error),
                                  children: (0, q.jsx)(i, {
                                    size: `sm`,
                                    variant: `secondary`,
                                    "data-testid": O.clips.listErrorInlineRetry,
                                    disabled: w.isFetching,
                                    onClick: () => void w.refetch(),
                                    children: e(`clips.retry`),
                                  }),
                                }),
                              (0, q.jsx)(nt, { clips: re, onOpen: ie, reelThumbnails: j }),
                            ],
                          })
                        : w.isPending
                          ? (0, q.jsx)(u, { sizeVar: `135px`, "data-testid": O.clips.loading })
                          : F &&
                            !w.hasNextPage &&
                            (0, q.jsx)(wn, { kind: we(m), onClear: () => _(he) }),
                  F &&
                    w.hasNextPage &&
                    !K &&
                    (0, q.jsx)(On, {
                      root: Ee,
                      active: Te,
                      pages: w.data?.pages.length ?? 0,
                      onVisible: () => void I(),
                    }),
                  w.isFetchingNextPage &&
                    (0, q.jsx)(`div`, {
                      className: $.loadingMore,
                      "data-testid": O.clips.loadingMore,
                      children: (0, q.jsx)(l, {
                        className: $.pullIndicator,
                        "aria-label": e(`clips.loadingMore`),
                      }),
                    }),
                  w.isFetchNextPageError &&
                    (0, q.jsx)(n, {
                      className: $.loadMoreNotice,
                      status: `warning`,
                      title: e(`clips.loadMoreFailed`),
                      "data-testid": O.clips.loadMoreError,
                      "data-reason": Dn(w.error),
                      children: (0, q.jsx)(i, {
                        size: `sm`,
                        variant: `secondary`,
                        "data-testid": O.clips.loadMoreRetry,
                        onClick: () => void I(),
                        children: e(`clips.retry`),
                      }),
                    }),
                  be &&
                    (0, q.jsx)(zt, { alreadyShown: ve && !_e, onShown: _e ? xn : ye }, o.accountId),
                  R &&
                    (0, q.jsx)(Mt, {
                      clip: R,
                      mediaExpiresAt: k.get(R.id) ?? null,
                      resign: L,
                      onClose: () => C(null),
                      onPrevious: de ? () => C(de.id) : void 0,
                      onNext: me,
                      nextLoading: fe,
                    }),
                ],
              })
            : t.isPending
              ? (0, q.jsx)(u, { sizeVar: `135px`, "data-testid": O.clips.loading })
              : J &&
                (0, q.jsxs)(`div`, {
                  className: $.signIn,
                  children: [
                    (0, q.jsx)(r, {
                      as: `p`,
                      "data-testid": O.clips.unavailable,
                      "data-reason": J,
                      children: e(
                        J === `refused` ? `clips.unavailableRefused` : `clips.unavailable`,
                      ),
                    }),
                    J === `unavailable` &&
                      (0, q.jsx)(i, {
                        size: `sm`,
                        variant: `secondary`,
                        "data-testid": O.clips.retryStatus,
                        loading: t.isFetching,
                        disabled: t.isFetching,
                        onClick: () => void t.refetch(),
                        children: e(`clips.retry`),
                      }),
                  ],
                }),
        ],
      }),
      o &&
        (0, q.jsx)(Oe, { isOpen: h, onClose: () => v(!1), filter: m, unseenCount: N, onChange: _ }),
    ],
  });
}
var Cn = {
  none: [`clips.empty`, `clips.emptyDescription`],
  unseen: [`clips.emptyUnseen`, `clips.emptyUnseenDescription`],
  favorites: [`clips.emptyFavorites`, `clips.emptyFavoritesDescription`],
  reels: [`clips.emptyReels`, `clips.emptyReelsDescription`],
  fortnite: [`clips.emptyFortnite`, `clips.emptyFortniteDescription`],
  rocketLeague: [`clips.emptyRocketLeague`, `clips.emptyRocketLeagueDescription`],
  combined: [`clips.emptyCombined`, `clips.emptyCombinedDescription`],
};
function wn({ kind: e, onClear: t }) {
  let { t: n } = A(`app`),
    [r, a] = Cn[e];
  return (0, q.jsxs)(`div`, {
    className: $.empty,
    "data-testid": O.clips.empty,
    "data-kind": e,
    children: [
      (0, q.jsx)(c, { title: n(r), description: n(a) }),
      e !== `none` &&
        (0, q.jsx)(i, {
          size: `sm`,
          variant: `secondary`,
          "data-testid": O.clips.clearFilters,
          onClick: t,
          children: n(`clips.clearFilters`),
        }),
    ],
  });
}
function Tn({ scrollEl: e, onRefresh: t, enabled: n }) {
  let { t: r } = A(`app`),
    [i, a] = (0, H.useState)(!1),
    o = bn(
      e,
      () => {
        a(!0), t().finally(() => a(!1));
      },
      n,
    );
  return o === 0 && !i
    ? null
    : (0, q.jsx)(`div`, {
        className: $.pull,
        style: { height: i ? 64 : o },
        "data-testid": O.clips.pullRefresh,
        "data-state": i ? `refreshing` : o >= 64 ? `ready` : `pulling`,
        children: (0, q.jsx)(l, {
          className: $.pullIndicator,
          value: i ? void 0 : Math.min(100, (o / 64) * 100),
          "aria-label": r(`clips.refresh`),
        }),
      });
}
var En = (e, t) => (Dn(e) === `forbidden` ? `clips.forbidden` : t),
  Dn = (e) => (e instanceof sn ? e.reason : void 0);
function On({ root: e, active: t, pages: n, onVisible: r }) {
  let [i, a] = (0, H.useState)(null),
    o = (0, H.useRef)(r);
  return (
    (o.current = r),
    (0, H.useEffect)(() => {
      if (!i || !e || !t) return;
      let n = new IntersectionObserver(
        (e) => {
          e.some((e) => e.isIntersecting) && o.current();
        },
        { root: e, rootMargin: `400px` },
      );
      return n.observe(i), () => n.disconnect();
    }, [i, e, t, n]),
    (0, q.jsx)(`div`, { ref: a, className: $.sentinel, "aria-hidden": !0 })
  );
}
export { Sn as ClipsPage };
//# sourceMappingURL=ClipsPage.js.map
