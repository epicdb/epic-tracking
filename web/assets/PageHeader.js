import { _ as e } from "./eds.js";
import { Ft as t } from "./icons.js";
import { S as n } from "./global.js";
var r = {
    pageHeader: `NOWkwziw`,
    row: `eYwNu1ZD`,
    rowWithSearch: `QDSWe6p2`,
    titleGroup: `_9AOSKuuq`,
    titleGroupWithSearch: `gL8FKwSy`,
    title: `_0yrHOPjr`,
    backButton: `mmBStS4U`,
    search: `_3hEGZ0uA`,
    rightItems: `_0nN7ikiD`,
    rightItemsWithSearch: `eG2YRL6Z`,
  },
  i = n();
function a({ title: n, backButton: a, search: o, rightSlot: s, className: c, ref: l }) {
  let u = !!o;
  return (0, i.jsx)(`header`, {
    ref: l,
    className: `${r.pageHeader}${c ? ` ${c}` : ``}`,
    "data-component": `PageHeader`,
    children: (0, i.jsxs)(`div`, {
      className: `${r.row} ${u ? r.rowWithSearch : ``}`,
      children: [
        (0, i.jsxs)(`div`, {
          className: `${r.titleGroup} ${u ? r.titleGroupWithSearch : ``}`,
          children: [
            a &&
              (0, i.jsx)(`button`, {
                type: `button`,
                className: r.backButton,
                onClick: a.onClick,
                "aria-label": a.ariaLabel,
                "data-testid": a.testId,
                children: (0, i.jsx)(t, { width: 24, height: 24 }),
              }),
            (0, i.jsx)(`h1`, { className: r.title, children: n }),
          ],
        }),
        o &&
          (0, i.jsx)(e, {
            value: o.value,
            onChange: o.onChange,
            onClear: o.onClear,
            placeholder: o.placeholder,
            "aria-label": o.ariaLabel,
            size: `md`,
            className: r.search,
          }),
        (0, i.jsx)(`div`, {
          className: `${r.rightItems} ${u ? r.rightItemsWithSearch : ``}`,
          children: s,
        }),
      ],
    }),
  });
}
export { a as t };
//# sourceMappingURL=PageHeader.js.map
