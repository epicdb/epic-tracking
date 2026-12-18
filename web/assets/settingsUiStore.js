import { i as e, r as t } from "./useControllerSettingsGate.js";
import { i as n, u as r } from "./global.js";
function i(n, i) {
  let a = n === `controllers`;
  (!a || e()) &&
    r(`User.SettingsSectionViewed`, {
      surface: n,
      ...(i && { source: i }),
      ...(a && { controller_feature: t() }),
    });
}
var a = n((e, t) => ({
  isOpen: !1,
  pane: `general`,
  shownPane: null,
  target: null,
  game: null,
  open: ({ pane: n, target: a, game: o } = {}) => {
    let s = t().isOpen;
    s || r(`User.SettingsVisited`),
      e((e) => {
        let t = n ?? e.pane;
        return {
          isOpen: !0,
          pane: t,
          shownPane: s ? e.shownPane : t,
          target: a ?? null,
          game: s ? e.game : (o ?? null),
        };
      }),
      s || i(t().pane);
  },
  setPane: (n, r) => {
    let a = t().shownPane;
    e({ pane: n, shownPane: n }), n !== a && i(n, r);
  },
  close: () => e({ isOpen: !1, shownPane: null, target: null, game: null }),
  clearTarget: () => e({ target: null }),
}));
function o(e) {
  a.getState().open(e);
}
export { a as n, o as t };
//# sourceMappingURL=settingsUiStore.js.map
