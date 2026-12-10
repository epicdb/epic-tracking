import { r as e } from "./rolldown-runtime.js";
import { L as t, _ as n, b as r, f as i, g as a } from "./eds.js";
import { n as o } from "./icons.js";
import { Di as s, Ei as c, Si as l, Sr as u, bi as d, dr as f, ki as p, ur as m } from "./main.js";
import { n as h } from "./useNonCabinedAccess.js";
import { dt as g } from "./useLaunchArgsPreview.js";
import { S as _, n as v, x as y } from "./global.js";
import { B as b } from "./EdsViewModeSelect.js";
import { A as x, C as S, E as C, S as w } from "./notificationStore.js";
import { t as T } from "./useLibrary.js";
import { a as E, i as D, n as O, r as k } from "./settingsPaneNavigation.js";
var A = e(_(), 1),
  j = y();
function M({ isOpen: e, onClose: t }) {
  let { t: i } = b([`settings`]),
    [o, c] = (0, A.useState)(``),
    { data: l } = T(),
    u = g((e) => e.catalog),
    d = s((e) => e.items),
    f = s((e) => e.addGame),
    m = (0, A.useMemo)(() => new Set(d.flatMap((e) => (e.game ? [x(e.game)] : []))), [d]),
    h = (0, A.useMemo)(() => {
      let e = (l ?? [])
          .filter((e) => C(u[e.appId.itemId]))
          .map((e) => {
            let t = u[e.appId.itemId];
            return {
              key: x(e.appId),
              game: {
                namespaceId: e.appId.namespaceId,
                itemId: e.appId.itemId,
                appName: e.appId.appName,
              },
              title: S(e, t),
              imageUrl: w(t),
            };
          })
          .filter((e) => p(e.game))
          .sort((e, t) => e.title.localeCompare(t.title)),
        t = o.trim().toLowerCase();
      return t ? e.filter((e) => e.title.toLowerCase().includes(t)) : e;
    }, [l, u, o]),
    _ = () => {
      c(``), t();
    },
    y = (e) => {
      f(e.game), _();
    };
  return (0, j.jsx)(r, {
    isOpen: e,
    onClose: _,
    title: i(`settings:navigation.gamePicker.title`),
    size: `sm`,
    showHeaderDivider: !1,
    "data-testid": v.settingsPage.navGamePicker,
    children: (0, j.jsxs)(`div`, {
      className: E.gamePicker,
      children: [
        (0, j.jsx)(n, {
          value: o,
          onChange: c,
          size: `sm`,
          placeholder: i(`settings:navigation.gamePicker.searchPlaceholder`),
          "aria-label": i(`settings:navigation.gamePicker.searchPlaceholder`),
        }),
        (0, j.jsxs)(`ul`, {
          className: E.gameList,
          children: [
            h.map((e) => {
              let t = m.has(e.key);
              return (0, j.jsx)(
                `li`,
                {
                  children: (0, j.jsxs)(a, {
                    as: `button`,
                    type: `button`,
                    className: t ? `${E.gameRow} ${E.gameRowPinned}` : E.gameRow,
                    onClick: () => {
                      t || y(e);
                    },
                    "aria-disabled": t || void 0,
                    "data-testid": v.settingsPage.navGamePickerRow(e.game.appName),
                    children: [
                      (0, j.jsx)(`span`, {
                        className: E.gameRowArt,
                        "aria-hidden": `true`,
                        children:
                          e.imageUrl &&
                          (0, j.jsx)(`img`, { src: e.imageUrl, alt: ``, draggable: !1 }),
                      }),
                      (0, j.jsx)(`span`, { className: E.gameRowTitle, children: e.title }),
                    ],
                  }),
                },
                e.key,
              );
            }),
            h.length === 0 &&
              (0, j.jsx)(`li`, {
                className: E.gameListEmpty,
                children: i(`settings:navigation.gamePicker.empty`),
              }),
          ],
        }),
      ],
    }),
  });
}
function N() {
  let e = s((e) => e.addItem),
    t = s((e) => e.moveItem),
    n = (0, A.useRef)(null),
    [r, i] = (0, A.useState)(null),
    [a, o] = (0, A.useState)(null),
    c = () => {
      (n.current = null), i(null), o(null);
    },
    l = (r) => {
      let i = n.current;
      c(), i && (i.type === `pool` ? e(i.id, r) : t(i.index, r));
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
        t.preventDefault(), l(a ?? e);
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
        t.preventDefault(), t.stopPropagation(), l(a ?? e);
      },
      onDragEnd: c,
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
      onDragEnd: c,
    }),
  };
}
function P(e, t, n) {
  return l(n) ? `${n}-${e.slice(0, t).filter((e) => e.id === n).length}` : n;
}
function F({ id: e }) {
  return e === `divider`
    ? (0, j.jsx)(`span`, { className: E.layoutGlyphRule, "aria-hidden": `true` })
    : null;
}
function I({ onPickGame: e, poolPillDragProps: t, limit: n, limitId: r }) {
  let { t: a } = b([`settings`, `app`]),
    o = s((e) => e.items),
    c = s((e) => e.addItem),
    d = h(),
    p = d === `allowed`,
    { allowed: g } = m(),
    _ = (0, A.useMemo)(() => O.filter((e) => (p || u(e)) && f(e, g)), [p, g]);
  if (d === `unknown`) return (0, j.jsx)(`div`, { className: E.pool });
  let y = n === `items`;
  return (0, j.jsx)(`div`, {
    className: E.pool,
    children: _.map((s) => {
      let u = D(s);
      if (s === `game`) {
        let t = n !== null;
        return (0, j.jsx)(
          i,
          {
            label: a(k[s]),
            icon: u ? (0, j.jsx)(u, { width: 16, height: 16 }) : (0, j.jsx)(F, { id: s }),
            onClick: () => {
              t || e();
            },
            "aria-disabled": t || void 0,
            "aria-describedby": t ? r : void 0,
            className: t ? E.poolItemUsed : void 0,
            "data-testid": v.settingsPage.navPoolItem(s),
          },
          s,
        );
      }
      let d = !l(s) && o.some((e) => e.id === s),
        f = y && !d;
      return (0, j.jsx)(
        i,
        {
          label: a(k[s]),
          icon: u ? (0, j.jsx)(u, { width: 16, height: 16 }) : void 0,
          onClick: () => {
            !d && !f && c(s);
          },
          "aria-disabled": d || f || void 0,
          "aria-describedby": f ? r : void 0,
          className: d || f ? E.poolItemUsed : void 0,
          "data-testid": v.settingsPage.navPoolItem(s),
          ...t(s, d, f),
        },
        s,
      );
    }),
  });
}
function L({ draggingKey: e, dropIndex: t, barProps: n, barItemProps: r, labelledBy: i }) {
  let { t: a } = b([`settings`, `app`]),
    c = s((e) => e.items),
    l = s((e) => e.removeItem),
    u = g((e) => e.catalog),
    f = c.filter((e) => d(e.id)).length;
  return (0, j.jsx)(`ul`, {
    "aria-labelledby": i,
    className: t === null ? E.editorBar : `${E.editorBar} ${E.editorBarActive}`,
    "data-testid": v.settingsPage.navEditorBar,
    ...n(c.length),
    children: c.map((n, i) => {
      let s = n.game ? S({ appId: n.game }, u[n.game.itemId]) : a(k[n.id]),
        p = d(n.id),
        m = n.id === `divider`,
        h = D(n.id),
        g = n.game ? w(u[n.game.itemId]) : null,
        _ = [
          E.editorItem,
          h ? `` : E.editorItemLayout,
          e === n.key ? E.editorItemDragging : ``,
          t === i ? E.editorItemDropBefore : ``,
          t === c.length && i === c.length - 1 ? E.editorItemDropAfter : ``,
        ]
          .filter(Boolean)
          .join(` `);
      return (0, j.jsxs)(
        `li`,
        {
          className: _,
          "data-testid": v.settingsPage.navEditorItem(n.id),
          ...r(i, n.key),
          children: [
            g
              ? (0, j.jsx)(`img`, { className: E.editorGameArt, src: g, alt: ``, draggable: !1 })
              : m
                ? (0, j.jsx)(F, { id: n.id })
                : h && (0, j.jsx)(h, { width: 16, height: 16, "aria-hidden": `true` }),
            !m && (0, j.jsx)(`span`, { children: s }),
            (0, j.jsx)(`button`, {
              type: `button`,
              className: E.removeButton,
              onClick: () => l(n.key),
              disabled: p && f <= 1,
              "aria-label": a(`settings:navigation.removeItem`, { item: s }),
              "data-testid": v.settingsPage.navEditorRemove(P(c, i, n.id)),
              children: (0, j.jsx)(o, { width: 10, height: 10, "aria-hidden": `true` }),
            }),
          ],
        },
        n.key,
      );
    }),
  });
}
function R() {
  let { t: e } = b([`settings`, `app`]),
    [n, r] = (0, A.useState)(!1),
    i = N(),
    a = s((e) => c(e.items, `game`)),
    o = (0, A.useId)(),
    l = (0, A.useId)(),
    u = (0, A.useId)(),
    d =
      a === `items`
        ? e(`settings:navigation.limitItems`, { max: 24 })
        : a === `games`
          ? e(`settings:navigation.limitGames`, { max: 8 })
          : ``;
  return (0, j.jsxs)(`div`, {
    className: E.editor,
    children: [
      (0, j.jsxs)(`section`, {
        className: E.editorSection,
        "aria-labelledby": l,
        children: [
          (0, j.jsxs)(`div`, {
            className: E.editorSectionHeader,
            children: [
              (0, j.jsx)(t, {
                as: `h4`,
                variant: `ui-md`,
                color: `primary`,
                id: l,
                children: e(`settings:navigation.yourTabs.title`),
              }),
              (0, j.jsx)(t, {
                as: `p`,
                variant: `ui-sm`,
                color: `secondary`,
                children: e(`settings:navigation.yourTabs.description`),
              }),
            ],
          }),
          (0, j.jsx)(L, { ...i, labelledBy: l }),
        ],
      }),
      (0, j.jsxs)(`section`, {
        className: E.editorSection,
        "aria-labelledby": u,
        children: [
          (0, j.jsxs)(`div`, {
            className: E.editorSectionHeader,
            children: [
              (0, j.jsx)(t, {
                as: `h4`,
                variant: `ui-md`,
                color: `primary`,
                id: u,
                children: e(`settings:navigation.addTabs.title`),
              }),
              (0, j.jsx)(t, {
                as: `p`,
                variant: `ui-sm`,
                color: `secondary`,
                children: e(`settings:navigation.addTabs.description`),
              }),
            ],
          }),
          (0, j.jsx)(`p`, { id: o, role: `status`, className: E.limitNotice, children: d }),
          (0, j.jsx)(I, {
            onPickGame: () => r(!0),
            poolPillDragProps: i.poolPillDragProps,
            limit: a,
            limitId: o,
          }),
        ],
      }),
      (0, j.jsx)(M, { isOpen: n, onClose: () => r(!1) }),
    ],
  });
}
export { R as TopBarEditor };
//# sourceMappingURL=TopBarEditor.js.map
