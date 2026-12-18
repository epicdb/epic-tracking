import { r as e } from "./rolldown-runtime.js";
import { R as t, _ as n, b as r, f as i, g as a } from "./eds.js";
import { n as o } from "./icons.js";
import {
  Bi as s,
  Dr as c,
  Er as l,
  Gi as u,
  Ri as d,
  Vr as f,
  Wi as p,
  _i as m,
  qi as h,
  vi as g,
} from "./main.js";
import { n as _ } from "./useLibrary.js";
import { n as v } from "./useNonCabinedAccess.js";
import { gt as y } from "./useLaunchArgsPreview.js";
import { C as b, S as x, n as S } from "./global.js";
import { B as C } from "./EdsViewModeSelect.js";
import { E as w, N as T, T as E, k as D } from "./notificationStore.js";
import { a as O, i as k, n as A, r as j } from "./settingsPaneNavigation.js";
var M = e(b(), 1),
  N = x();
function P({ isOpen: e, onClose: t }) {
  let { t: i } = C([`settings`]),
    [o, s] = (0, M.useState)(``),
    { data: c } = _(),
    l = y((e) => e.catalog),
    d = u((e) => e.items),
    f = u((e) => e.addGame),
    p = (0, M.useMemo)(() => new Set(d.flatMap((e) => (e.game ? [T(e.game)] : []))), [d]),
    v = (0, M.useMemo)(() => {
      let e = (c ?? [])
          .filter((e) => D(l[e.appId.itemId]))
          .map((e) => {
            let t = l[e.appId.itemId];
            return {
              key: T(e.appId),
              game: {
                namespaceId: e.appId.namespaceId,
                itemId: e.appId.itemId,
                appName: e.appId.appName,
              },
              title: w(e, t),
              imageUrl: E(t),
              sandbox: e.privateSandboxName ?? null,
            };
          })
          .filter((e) => h(e.game))
          .sort((e, t) => e.title.localeCompare(t.title)),
        t = o.trim().toLowerCase();
      return t ? e.filter((e) => e.title.toLowerCase().includes(t)) : e;
    }, [c, l, o]),
    b = () => {
      s(``), t();
    },
    x = (e) => {
      f(e.game), b();
    };
  return (0, N.jsx)(r, {
    isOpen: e,
    onClose: b,
    title: i(`settings:navigation.gamePicker.title`),
    size: `sm`,
    showHeaderDivider: !1,
    "data-testid": S.settingsPage.navGamePicker,
    children: (0, N.jsxs)(`div`, {
      className: O.gamePicker,
      children: [
        (0, N.jsx)(n, {
          value: o,
          onChange: s,
          size: `sm`,
          placeholder: i(`settings:navigation.gamePicker.searchPlaceholder`),
          "aria-label": i(`settings:navigation.gamePicker.searchPlaceholder`),
        }),
        (0, N.jsxs)(`ul`, {
          className: O.gameList,
          children: [
            v.map((e) => {
              let t = p.has(e.key);
              return (0, N.jsx)(
                `li`,
                {
                  children: (0, N.jsxs)(a, {
                    as: `button`,
                    type: `button`,
                    className: t ? `${O.gameRow} ${O.gameRowPinned}` : O.gameRow,
                    onClick: () => {
                      t || x(e);
                    },
                    "aria-disabled": t || void 0,
                    "aria-label": e.sandbox ? m(e.title, e.sandbox) : void 0,
                    "data-testid": S.settingsPage.navGamePickerRow(e.game.appName),
                    children: [
                      (0, N.jsx)(`span`, {
                        className: O.gameRowArt,
                        "aria-hidden": `true`,
                        children:
                          e.imageUrl &&
                          (0, N.jsx)(`img`, { src: e.imageUrl, alt: ``, draggable: !1 }),
                      }),
                      (0, N.jsx)(`span`, { className: O.gameRowTitle, children: e.title }),
                      e.sandbox &&
                        (0, N.jsx)(g, {
                          name: e.sandbox,
                          variant: `tag`,
                          "data-testid": S.settingsPage.navGamePickerSandboxLabel,
                          "aria-hidden": !0,
                        }),
                    ],
                  }),
                },
                e.key,
              );
            }),
            v.length === 0 &&
              (0, N.jsx)(`li`, {
                className: O.gameListEmpty,
                children: i(`settings:navigation.gamePicker.empty`),
              }),
          ],
        }),
      ],
    }),
  });
}
function F() {
  let e = u((e) => e.addItem),
    t = u((e) => e.moveItem),
    n = (0, M.useRef)(null),
    [r, i] = (0, M.useState)(null),
    [a, o] = (0, M.useState)(null),
    s = () => {
      (n.current = null), i(null), o(null);
    },
    c = (r) => {
      let i = n.current;
      s(), i && (i.type === `pool` ? e(i.id, r) : t(i.index, r));
    };
  return {
    draggingKey: r,
    dropIndex: a,
    barProps: (e) => ({
      onDragOver: (e) => {
        e.preventDefault();
        let t = e.currentTarget.querySelectorAll(`li`),
          n = 0;
        for (let r of t) {
          let t = r.getBoundingClientRect();
          e.clientX > t.left + t.width / 2 && (n += 1);
        }
        o(n);
      },
      onDragLeave: (e) => {
        e.currentTarget.contains(e.relatedTarget) || o(null);
      },
      onDrop: (t) => {
        t.preventDefault(), c(a ?? e);
      },
    }),
    barItemProps: (e, t) => ({
      draggable: !0,
      onDragStart: (r) => {
        (n.current = { type: `bar`, index: e }),
          i(t),
          (r.dataTransfer.effectAllowed = `move`),
          r.dataTransfer.setData(`text/plain`, t);
      },
      onDragEnter: (e) => e.preventDefault(),
      onDragOver: (t) => {
        t.preventDefault(), t.stopPropagation();
        let n = t.currentTarget.getBoundingClientRect(),
          r = t.clientX > n.left + n.width / 2;
        o(r ? e + 1 : e);
      },
      onDrop: (t) => {
        t.preventDefault(), t.stopPropagation(), c(a ?? e);
      },
      onDragEnd: s,
    }),
    poolPillDragProps: (e, t, r) => ({
      draggable: !t && !r,
      onDragStart: (i) => {
        t ||
          r ||
          ((n.current = { type: `pool`, id: e }),
          (i.dataTransfer.effectAllowed = `copy`),
          i.dataTransfer.setData(`text/plain`, e));
      },
      onDragEnd: s,
    }),
  };
}
function I(e, t, n) {
  return s(n) ? `${n}-${e.slice(0, t).filter((e) => e.id === n).length}` : n;
}
function L({ id: e }) {
  return e === `divider`
    ? (0, N.jsx)(`span`, { className: O.layoutGlyphRule, "aria-hidden": `true` })
    : null;
}
function R({ onPickGame: e, poolPillDragProps: t, limit: n, limitId: r }) {
  let { t: a } = C([`settings`, `app`]),
    o = u((e) => e.items),
    d = u((e) => e.addItem),
    p = v(),
    m = p === `allowed`,
    { allowed: h } = l(),
    g = (0, M.useMemo)(() => A.filter((e) => (m || f(e)) && c(e, h)), [m, h]);
  if (p === `unknown`) return (0, N.jsx)(`div`, { className: O.pool });
  let _ = n === `items`;
  return (0, N.jsx)(`div`, {
    className: O.pool,
    children: g.map((c) => {
      let l = k(c);
      if (c === `game`) {
        let t = n !== null;
        return (0, N.jsx)(
          i,
          {
            label: a(j[c]),
            icon: l ? (0, N.jsx)(l, { width: 16, height: 16 }) : (0, N.jsx)(L, { id: c }),
            onClick: () => {
              t || e();
            },
            "aria-disabled": t || void 0,
            "aria-describedby": t ? r : void 0,
            className: t ? O.poolItemUsed : void 0,
            "data-testid": S.settingsPage.navPoolItem(c),
          },
          c,
        );
      }
      let u = !s(c) && o.some((e) => e.id === c),
        f = _ && !u;
      return (0, N.jsx)(
        i,
        {
          label: a(j[c]),
          icon: l ? (0, N.jsx)(l, { width: 16, height: 16 }) : void 0,
          onClick: () => {
            !u && !f && d(c);
          },
          "aria-disabled": u || f || void 0,
          "aria-describedby": f ? r : void 0,
          className: u || f ? O.poolItemUsed : void 0,
          "data-testid": S.settingsPage.navPoolItem(c),
          ...t(c, u, f),
        },
        c,
      );
    }),
  });
}
function z({ draggingKey: e, dropIndex: t, barProps: n, barItemProps: r, labelledBy: i }) {
  let { t: a } = C([`settings`, `app`]),
    s = u((e) => e.items),
    c = u((e) => e.removeItem),
    l = y((e) => e.catalog),
    { data: f } = _(),
    p = (0, M.useMemo)(
      () =>
        new Map(
          (f ?? []).flatMap(
            ({ appId: { namespaceId: e, itemId: t, appName: n }, privateSandboxName: r }) =>
              r ? [[T({ namespaceId: e, itemId: t, appName: n }), r]] : [],
          ),
        ),
      [f],
    ),
    h = s.filter((e) => d(e.id)).length;
  return (0, N.jsx)(`ul`, {
    "aria-labelledby": i,
    className: t === null ? O.editorBar : `${O.editorBar} ${O.editorBarActive}`,
    "data-testid": S.settingsPage.navEditorBar,
    ...n(s.length),
    children: s.map((n, i) => {
      let u = n.game ? w({ appId: n.game }, l[n.game.itemId]) : a(j[n.id]),
        f = n.game ? p.get(T(n.game)) : void 0,
        _ = d(n.id),
        v = n.id === `divider`,
        y = k(n.id),
        b = n.game ? E(l[n.game.itemId]) : null,
        x = [
          O.editorItem,
          y ? `` : O.editorItemLayout,
          e === n.key ? O.editorItemDragging : ``,
          t === i ? O.editorItemDropBefore : ``,
          t === s.length && i === s.length - 1 ? O.editorItemDropAfter : ``,
        ]
          .filter(Boolean)
          .join(` `);
      return (0, N.jsxs)(
        `li`,
        {
          className: x,
          "data-testid": S.settingsPage.navEditorItem(n.id),
          ...r(i, n.key),
          children: [
            b
              ? (0, N.jsx)(`img`, { className: O.editorGameArt, src: b, alt: ``, draggable: !1 })
              : v
                ? (0, N.jsx)(L, { id: n.id })
                : y && (0, N.jsx)(y, { width: 16, height: 16, "aria-hidden": `true` }),
            !v && (0, N.jsx)(`span`, { children: u }),
            f &&
              (0, N.jsx)(g, {
                name: f,
                variant: `tag`,
                "data-testid": S.settingsPage.navEditorSandboxLabel,
              }),
            (0, N.jsx)(`button`, {
              type: `button`,
              className: O.removeButton,
              onClick: () => c(n.key),
              disabled: _ && h <= 1,
              "aria-label": a(`settings:navigation.removeItem`, { item: m(u, f) }),
              "data-testid": S.settingsPage.navEditorRemove(I(s, i, n.id)),
              children: (0, N.jsx)(o, { width: 10, height: 10, "aria-hidden": `true` }),
            }),
          ],
        },
        n.key,
      );
    }),
  });
}
function B() {
  let { t: e } = C([`settings`, `app`]),
    [n, r] = (0, M.useState)(!1),
    i = F(),
    a = u((e) => p(e.items, `game`)),
    o = (0, M.useId)(),
    s = (0, M.useId)(),
    c = (0, M.useId)(),
    l =
      a === `items`
        ? e(`settings:navigation.limitItems`, { max: 24 })
        : a === `games`
          ? e(`settings:navigation.limitGames`, { max: 8 })
          : ``;
  return (0, N.jsxs)(`div`, {
    className: O.editor,
    children: [
      (0, N.jsxs)(`section`, {
        className: O.editorSection,
        "aria-labelledby": s,
        children: [
          (0, N.jsxs)(`div`, {
            className: O.editorSectionHeader,
            children: [
              (0, N.jsx)(t, {
                as: `h4`,
                variant: `ui-md`,
                color: `primary`,
                id: s,
                children: e(`settings:navigation.yourTabs.title`),
              }),
              (0, N.jsx)(t, {
                as: `p`,
                variant: `ui-sm`,
                color: `secondary`,
                children: e(`settings:navigation.yourTabs.description`),
              }),
            ],
          }),
          (0, N.jsx)(z, { ...i, labelledBy: s }),
        ],
      }),
      (0, N.jsxs)(`section`, {
        className: O.editorSection,
        "aria-labelledby": c,
        children: [
          (0, N.jsxs)(`div`, {
            className: O.editorSectionHeader,
            children: [
              (0, N.jsx)(t, {
                as: `h4`,
                variant: `ui-md`,
                color: `primary`,
                id: c,
                children: e(`settings:navigation.addTabs.title`),
              }),
              (0, N.jsx)(t, {
                as: `p`,
                variant: `ui-sm`,
                color: `secondary`,
                children: e(`settings:navigation.addTabs.description`),
              }),
            ],
          }),
          (0, N.jsx)(`p`, { id: o, role: `status`, className: O.limitNotice, children: l }),
          (0, N.jsx)(R, {
            onPickGame: () => r(!0),
            poolPillDragProps: i.poolPillDragProps,
            limit: a,
            limitId: o,
          }),
        ],
      }),
      (0, N.jsx)(P, { isOpen: n, onClose: () => r(!1) }),
    ],
  });
}
export { B as TopBarEditor };
//# sourceMappingURL=TopBarEditor.js.map
