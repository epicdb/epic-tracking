import { r as e } from "./rolldown-runtime.js";
import { h as t } from "./eds.js";
import { at as n } from "./main.js";
import { t as r } from "./useFeatureFlag.js";
import { a as i, i as a, s as o } from "./SettingsModal.js";
import { h as s } from "./notificationStore.js";
import { C as c, S as l, n as u } from "./global.js";
import { B as d } from "./EdsViewModeSelect.js";
var f = e(c(), 1),
  p = l();
function m() {
  let { t: e } = d([`settings`, `whatsNew`]),
    c = o(`enableNotifications`),
    l = o(`showWhatsNewOnStartup`),
    m = r(n, !1),
    h = o(`suppressNotificationsWhileGaming`),
    g = (0, f.useCallback)(
      async (e) => {
        let t = s.getState(),
          n = t.enabled;
        t.setEnabled(e), (await c.setValue(e)) || t.setEnabled(n);
      },
      [c],
    ),
    _ = (0, f.useCallback)(
      async (e) => {
        let t = s.getState(),
          n = t.suppressWhileGaming;
        t.setSuppressWhileGaming(e), (await h.setValue(e)) || t.setSuppressWhileGaming(n);
      },
      [h],
    );
  return (0, p.jsxs)(a, {
    heading: e(`settings:nav.notifications`),
    children: [
      (0, p.jsx)(i, {
        id: `show-notifications`,
        label: e(`settings:about.showNotifications`),
        children: ({ labelId: e }) =>
          (0, p.jsx)(t, {
            size: `lg`,
            checked: c.value ?? !0,
            onChange: (e) => void g(e),
            disabled: c.isPending,
            "data-testid": u.settingsPage.notificationsToggle,
            "aria-labelledby": e,
          }),
      }),
      m &&
        (0, p.jsx)(i, {
          id: `whats-new`,
          label: e(`whatsNew:showOnStartup`),
          children: ({ labelId: e }) =>
            (0, p.jsx)(t, {
              size: `lg`,
              checked: l.value ?? !0,
              onChange: (e) => void l.setValue(e),
              disabled: l.isPending,
              "data-testid": u.settingsPage.whatsNewOnStartupToggle,
              "aria-labelledby": e,
            }),
        }),
      (0, p.jsx)(i, {
        id: `silence-while-gaming`,
        label: e(`settings:about.silenceWhileGaming`),
        children: ({ labelId: e }) =>
          (0, p.jsx)(t, {
            size: `lg`,
            checked: h.value ?? !0,
            onChange: (e) => void _(e),
            disabled: h.isPending,
            "data-testid": u.settingsPage.silenceWhileGamingToggle,
            "aria-labelledby": e,
          }),
      }),
    ],
  });
}
export { m as default };
//# sourceMappingURL=settingsPaneNotifications.js.map
