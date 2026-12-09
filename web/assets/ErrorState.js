import { L as e } from "./eds.js";
import { U as t, Z as n, bt as r } from "./icons.js";
import { x as i } from "./global.js";
var a = {
    container: `q-9nrit9`,
    fullHeight: `KMTf-y52`,
    pageBackground: `uUJNiq4o`,
    icon: `U6Cxk-3-`,
    iconMuted: `t5EGHQoU`,
    text: `J-sDQrNB`,
    title: `YSuauRYe`,
    body: `lPBpvsUb`,
    action: `bG2x560X`,
  },
  o = i();
function s({
  title: i,
  body: s,
  titleAs: c = `h1`,
  action: l,
  icon: u = `error`,
  fullHeight: d = !1,
  pageBackground: f = !1,
  className: p,
  role: m = `alert`,
  "aria-live": h,
  "data-testid": g,
  titleTestId: _,
  bodyTestId: v,
}) {
  let y = [a.container, d ? a.fullHeight : ``, f ? a.pageBackground : ``, p ?? ``]
      .filter(Boolean)
      .join(` `),
    b = _ ? { "data-testid": _ } : {},
    x = v ? { "data-testid": v } : {};
  return (0, o.jsxs)(`div`, {
    className: y,
    role: m,
    "aria-live": h,
    "data-testid": g,
    "data-component": `ErrorState`,
    children: [
      u === `error`
        ? (0, o.jsx)(r, { className: a.icon, "aria-hidden": `true` })
        : u === `info`
          ? (0, o.jsx)(n, { className: a.iconMuted, strokeWidth: 1.5, "aria-hidden": `true` })
          : u === `lock`
            ? (0, o.jsx)(t, { className: a.iconMuted, "aria-hidden": `true` })
            : null,
      (0, o.jsxs)(`div`, {
        className: a.text,
        children: [
          (0, o.jsx)(e, {
            variant: `heading-lg`,
            weight: `bold`,
            as: c,
            className: a.title,
            ...b,
            children: i,
          }),
          s
            ? (0, o.jsx)(e, {
                variant: `body-md`,
                color: `secondary`,
                as: `p`,
                className: a.body,
                ...x,
                children: s,
              })
            : null,
        ],
      }),
      l ? (0, o.jsx)(`div`, { className: a.action, children: l }) : null,
    ],
  });
}
export { s as t };
//# sourceMappingURL=ErrorState.js.map
