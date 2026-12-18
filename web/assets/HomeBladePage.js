import { r as e } from "./rolldown-runtime.js";
import { N as t, P as n, W as r } from "./useOpenInstallLocation.js";
import { Gn as i, Ir as a, Kn as o, Rr as s, c, l, zr as u } from "./main.js";
import { A as d } from "./ipc.js";
import { ht as f } from "./useLaunchArgsPreview.js";
import { C as p, S as m, n as h } from "./global.js";
import { B as g } from "./EdsViewModeSelect.js";
import { t as _ } from "./components.js";
import { l as v, p as y } from "./hooks.js";
import { t as b } from "./LibraryItemsPage.js";
var x = e(p(), 1),
  S = m(),
  C = {
    jumpBackIn: `home.blades.jumpBackIn`,
    recentlyAdded: `home.blades.recentlyAdded`,
    recentlyUpdated: `home.blades.recentlyUpdated`,
    rediscoverYourLibrary: `home.blades.rediscoverYourLibrary`,
  };
function w(e) {
  return i(e) && e !== `heavyRotation`;
}
function T() {
  let { blade: e } = y(),
    t = s(),
    n = u();
  return t
    ? n
      ? w(e)
        ? (0, S.jsx)(r, { children: (0, S.jsx)(E, { blade: e }) }, e)
        : (0, S.jsx)(_, { to: a(`home`), replace: !0 })
      : null
    : (0, S.jsx)(_, { to: a(`games`), replace: !0 });
}
function E({ blade: e }) {
  let { t: r } = g(`library`),
    i = v(),
    s = o(),
    u = f(),
    p = d((e) => e.hiddenItems),
    m = (0, x.useMemo)(() => t(n(s ?? [], u), u), [s, u]),
    _ = (0, x.useMemo)(() => new Set(p), [p]),
    y = l(m, u, _)[e],
    w = r(C[e]),
    T = (0, x.useCallback)(() => {
      c(e), i(a(`home`));
    }, [i, e]);
  return (0, S.jsx)(b, {
    items: y,
    title: w,
    back: { onClick: T, ariaLabel: r(`home.bladePage.backAria`) },
    searchPlaceholder: r(`home.bladePage.searchPlaceholder`, { blade: w }),
    searchAria: r(`home.bladePage.searchAria`, { blade: w }),
    installedToggle: !1,
    viewToggle: !1,
    surface: `library`,
    componentName: `HomeBladePage`,
    testId: h.libraryHome.bladePage,
    rootData: { "data-blade": e },
  });
}
export { T as HomeBladePage };
//# sourceMappingURL=HomeBladePage.js.map
