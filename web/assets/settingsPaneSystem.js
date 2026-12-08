import { r as e } from "./rolldown-runtime.js";
import { N as t, h as n } from "./eds.js";
import { B as r } from "./EdsViewModeSelect.js";
import { S as i, c as a, n as o, x as s } from "./global.js";
import { a as c, n as l, r as u, t as d } from "./SettingsModal.js";
import { Pt as f, V as p } from "./notificationStore.js";
import { ni as m } from "./main.js";
var h = e(i(), 1);
function g() {
  let e = c(`cpuRendering`),
    t = e.value ?? !1,
    n = p(),
    [r, i] = (0, h.useState)(!1),
    o = (0, h.useCallback)(async () => {
      i(!0);
      try {
        await m();
      } catch (e) {
        a(`warn`, `Settings.System.RelaunchFailed`, `relaunch for CPU rendering failed`, {
          ...f(e),
          context: { error: e },
        }),
          i(!1);
      }
    }, []);
  return {
    value: t,
    setValue: e.setValue,
    isPending: e.isPending,
    restartRequired: typeof n == `boolean` && t !== n,
    overridden: n === null,
    restart: o,
    restarting: r,
  };
}
var _ = s();
function v() {
  let { t: e } = r(`settings`),
    i = d(),
    a = g();
  return (0, _.jsx)(l, {
    heading: e(`system.rendering`),
    "data-testid": o.settingsPage.systemSection,
    children:
      i &&
      (0, _.jsx)(u, {
        id: `cpu-rendering`,
        label: e(`system.cpuRendering`),
        description: a.overridden
          ? e(`system.cpuRenderingDescriptionOverridden`)
          : e(`system.cpuRenderingDescription`),
        "data-testid": o.settingsPage.cpuRenderingToggle,
        children: ({ labelId: r, descriptionId: i }) =>
          (0, _.jsxs)(_.Fragment, {
            children: [
              a.restartRequired &&
                (0, _.jsx)(t, {
                  variant: `secondary`,
                  size: `md`,
                  onClick: () => void a.restart(),
                  loading: a.restarting,
                  "data-testid": o.settingsPage.cpuRenderingRestart,
                  children: a.restarting ? e(`system.restarting`) : e(`system.restartNow`),
                }),
              (0, _.jsx)(n, {
                size: `lg`,
                checked: a.value,
                onChange: (e) => void a.setValue(e),
                disabled: a.isPending || a.restarting,
                "aria-labelledby": r,
                "aria-describedby": i,
              }),
            ],
          }),
      }),
  });
}
export { v as default };
//# sourceMappingURL=settingsPaneSystem.js.map
