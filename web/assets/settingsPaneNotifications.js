import { r as e } from "./rolldown-runtime.js";
import { h as t } from "./eds.js";
import { a as n, n as r, r as i } from "./SettingsModal.js";
import { h as a } from "./notificationStore.js";
import { S as o, n as s, x as c } from "./global.js";
import { I as l } from "./EdsViewModeSelect.js";
var u = e(o(), 1),
  d = c();
function f() {
  let { t: e } = l([`settings`, `whatsNew`]),
    o = n(`enableNotifications`),
    c = n(`showWhatsNewOnStartup`),
    f = n(`suppressNotificationsWhileGaming`),
    p = (0, u.useCallback)(
      async (e) => {
        let t = a.getState(),
          n = t.enabled;
        t.setEnabled(e), (await o.setValue(e)) || t.setEnabled(n);
      },
      [o],
    ),
    m = (0, u.useCallback)(
      async (e) => {
        let t = a.getState(),
          n = t.suppressWhileGaming;
        t.setSuppressWhileGaming(e), (await f.setValue(e)) || t.setSuppressWhileGaming(n);
      },
      [f],
    );
  return (0, d.jsxs)(r, {
    heading: e(`settings:nav.notifications`),
    children: [
      (0, d.jsx)(i, {
        id: `show-notifications`,
        label: e(`settings:about.showNotifications`),
        children: ({ labelId: e }) =>
          (0, d.jsx)(t, {
            size: `lg`,
            checked: o.value ?? !0,
            onChange: (e) => void p(e),
            disabled: o.isPending,
            "data-testid": s.settingsPage.notificationsToggle,
            "aria-labelledby": e,
          }),
      }),
      (0, d.jsx)(i, {
        id: `whats-new`,
        label: e(`whatsNew:showOnStartup`),
        children: ({ labelId: e }) =>
          (0, d.jsx)(t, {
            size: `lg`,
            checked: c.value ?? !0,
            onChange: (e) => void c.setValue(e),
            disabled: c.isPending,
            "data-testid": s.settingsPage.whatsNewOnStartupToggle,
            "aria-labelledby": e,
          }),
      }),
      (0, d.jsx)(i, {
        id: `silence-while-gaming`,
        label: e(`settings:about.silenceWhileGaming`),
        children: ({ labelId: e }) =>
          (0, d.jsx)(t, {
            size: `lg`,
            checked: f.value ?? !0,
            onChange: (e) => void m(e),
            disabled: f.isPending,
            "data-testid": s.settingsPage.silenceWhileGamingToggle,
            "aria-labelledby": e,
          }),
      }),
    ],
  });
}
export { f as default };
//# sourceMappingURL=settingsPaneNotifications.js.map
