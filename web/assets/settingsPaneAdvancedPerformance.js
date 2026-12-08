import { r as e } from "./rolldown-runtime.js";
import { Y as t } from "./useLaunchArgsPreview.js";
import { F as n, N as r, c as i, h as a } from "./eds.js";
import { S as o, c as s, n as c, x as l } from "./global.js";
import { Pt as u } from "./notificationStore.js";
import { n as d } from "./ipc.js";
import { B as f, r as p } from "./EdsViewModeSelect.js";
import { i as m, n as h, r as g } from "./SettingsModal.js";
import { Br as _, Hr as v, Vr as y } from "./main.js";
var b = e(o(), 1),
  x = { warning: `I65TJJXz` },
  S = l(),
  C = [`default`, `lowResources`, `custom`],
  w = [`disableBackgroundNetworking`, `capV8Heap128Mb`, `jitless`];
function T(e) {
  return w.includes(e);
}
var E = v.flatMap((e) => e.keys);
function D({ profile: e }) {
  let { t } = f(`settings`),
    i = e.pendingSettings.preset === `custom`,
    a = e.effectivePending,
    o = e.pendingSettings.preset,
    l = (0, b.useMemo)(
      () => C.map((e) => ({ label: t(`performanceProfile.preset.${e}.label`), value: e })),
      [t],
    ),
    _ = (0, b.useMemo)(
      () => y.map((e) => ({ label: t(`performanceProfile.destroyMode.${e}`), value: e })),
      [t],
    );
  return (0, S.jsxs)(S.Fragment, {
    children: [
      (0, S.jsxs)(h, {
        "data-testid": c.settingsPage.perfProfileAdvancedOptionsModal,
        children: [
          (0, S.jsx)(g, {
            label: t(`performanceProfile.preset.heading`),
            description: i ? void 0 : t(`performanceProfile.preset.editHint`),
            children: ({ labelId: n, descriptionId: r }) =>
              (0, S.jsx)(p, {
                trigger: (0, S.jsx)(m, { label: t(`performanceProfile.preset.${o}.label`) }),
                items: l,
                onSelect: (t) => void e.setPreset(t),
                matchTriggerWidth: !0,
                "aria-labelledby": n,
                "aria-describedby": r,
              }),
          }),
          (0, S.jsx)(g, {
            label: t(`performanceProfile.hybridGpu.label`),
            description: t(`performanceProfile.hybridGpu.description`),
            children: ({ labelId: e }) =>
              (0, S.jsx)(r, {
                variant: `secondary`,
                size: `md`,
                "aria-describedby": e,
                onClick: () => {
                  d(`open_windows_graphics_settings`).catch((e) => {
                    s(
                      `warn`,
                      `Settings.Performance.GraphicsSettingsOpenFailed`,
                      `open_windows_graphics_settings failed`,
                      { ...u(e), context: { error: e } },
                    );
                  });
                },
                children: t(`performanceProfile.hybridGpu.openSettings`),
              }),
          }),
          (0, S.jsx)(g, {
            label: t(`performanceProfile.destroyBackgroundedTabs.label`),
            description: t(`performanceProfile.destroyBackgroundedTabs.description`),
            "data-testid": c.settingsPage.perfProfileDestroyModeDropdown,
            children: ({ labelId: n, descriptionId: r }) =>
              (0, S.jsx)(k, {
                locked: !i,
                children: (0, S.jsx)(p, {
                  trigger: (0, S.jsx)(m, {
                    label: t(`performanceProfile.destroyMode.${a.destroyBackgroundedTabs}`),
                  }),
                  items: _,
                  onSelect: (t) => void e.setFlag(`destroyBackgroundedTabs`, t),
                  matchTriggerWidth: !0,
                  disabled: !i,
                  "aria-labelledby": n,
                  "aria-describedby": r,
                }),
              }),
          }),
          (0, S.jsx)(O, { flag: `prewarmStore`, checked: a.prewarmStore, editable: i, profile: e }),
        ],
      }),
      (0, S.jsx)(n, {
        status: `warning`,
        title: t(`performanceProfile.advanced.warningTitle`),
        className: x.warning,
        children: t(`performanceProfile.advanced.warning`),
      }),
      (0, S.jsx)(h, {
        children: E.map((t) =>
          (0, S.jsx)(O, { flag: t, checked: a[t], editable: i, profile: e }, t),
        ),
      }),
    ],
  });
}
function O({ flag: e, checked: t, editable: n, profile: r }) {
  let { t: i } = f(`settings`);
  return (0, S.jsx)(g, {
    id: `perf-flag-${e}`,
    label: i(`performanceProfile.flags.${e}.label`),
    description: T(e) ? i(`performanceProfile.flags.${e}.description`) : void 0,
    children: ({ labelId: i, descriptionId: o }) =>
      (0, S.jsx)(k, {
        locked: !n,
        children: (0, S.jsx)(a, {
          size: `lg`,
          checked: t,
          disabled: !n,
          onChange: (t) => void r.setFlag(e, t),
          "aria-labelledby": i,
          "aria-describedby": o,
        }),
      }),
  });
}
function k({ locked: e, children: t }) {
  let { t: n } = f(`settings`);
  return e
    ? (0, S.jsx)(i, { content: n(`performanceProfile.preset.lockedTooltip`), children: t })
    : (0, S.jsx)(S.Fragment, { children: t });
}
function A() {
  let { data: e } = t(),
    n = _(e ?? null);
  return n ? (0, S.jsx)(D, { profile: n }) : null;
}
export { A as default };
//# sourceMappingURL=settingsPaneAdvancedPerformance.js.map
