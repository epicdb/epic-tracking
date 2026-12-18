import { r as e } from "./rolldown-runtime.js";
import { P as t, R as n, d as r, h as i, z as a } from "./eds.js";
import { B as o } from "./EdsViewModeSelect.js";
import { C as s, S as c, l, n as u } from "./global.js";
import { a as d, i as f, n as p, r as m, s as h } from "./SettingsModal.js";
import { Q as g, X as _ } from "./useLaunchArgsPreview.js";
import { R as v, Rt as y, W as b, et as x, pt as S } from "./notificationStore.js";
import { n as C } from "./ipc.js";
import { Ci as w } from "./main.js";
var T = e(s(), 1),
  E = { address: `_97xujTKJ` };
function D() {
  let e = S(),
    { data: t, refetch: n } = g(),
    r = t?.proxyStatus === `invalid`,
    i = t?.proxyStatus === `restartRequired`,
    a = r ? `` : (t?.proxyAddress ?? ``),
    o = r || !!a,
    [s, c] = (0, T.useState)(),
    [l, u] = (0, T.useState)(!1),
    d = s?.enabled ?? o,
    f = s?.address ?? a,
    p = d ? f.trim() : ``,
    m = p !== a || d !== o,
    h = x({
      mutationKey: [`applyProxy`],
      networkMode: `always`,
      mutationFn: async () => {
        if (m) {
          let t = { proxyAddress: p };
          await C(`patch_settings`, { patch: t }),
            e.setQueryData(_, (e) => e && { ...e, ...t, proxyStatus: `restartRequired` }),
            c(void 0);
          let r = await n();
          if (r.isSuccess && r.data.proxyStatus !== `restartRequired`) return !1;
        }
        return await w(), !0;
      },
    }),
    y = h.isPending || h.data === !0,
    b = r && !m;
  return {
    enabled: d,
    address: f,
    busy: y,
    disabled: !t || y,
    showApply: m || i || y,
    restartOnly: i && !m,
    invalidSavedAddress: b,
    invalid: b || l || (v(h.error) && h.error.code === `INVALID_INPUT`),
    failed: h.isError,
    edit(e) {
      h.reset(), u(!1), c(e);
    },
    apply() {
      d && (!p || p.includes(`@`)) ? u(!0) : h.mutate();
    },
  };
}
var O = c();
function k() {
  let { t: e } = o(`settings`),
    s = D(),
    c = (0, T.useId)(),
    l = null;
  return (
    s.invalidSavedAddress
      ? (l = e(`system.proxySavedInvalid`))
      : s.invalid
        ? (l = e(`system.proxyInvalid`))
        : s.failed &&
          (l = s.restartOnly ? e(`system.proxyRestartFailed`) : e(`system.proxySaveFailed`)),
    (0, O.jsxs)(f, {
      heading: e(`system.network`),
      children: [
        (0, O.jsx)(d, {
          id: `proxy`,
          label: e(`system.proxy`),
          description: e(`system.proxyDescription`),
          children: ({ labelId: e, descriptionId: t }) =>
            (0, O.jsx)(i, {
              size: `lg`,
              "aria-labelledby": e,
              "aria-describedby": t,
              checked: s.enabled,
              disabled: s.disabled,
              onChange: (e) => s.edit({ enabled: e, address: s.address }),
              "data-testid": u.settingsPage.proxyToggle,
            }),
        }),
        s.enabled &&
          (0, O.jsx)(d, {
            className: E.address,
            label: e(`system.proxyAddress`),
            children: ({ labelId: t }) =>
              (0, O.jsx)(r, {
                "aria-labelledby": t,
                "aria-describedby": s.invalid ? c : void 0,
                dir: `ltr`,
                autoComplete: `off`,
                spellCheck: !1,
                placeholder: e(`system.proxyPlaceholder`),
                value: s.address,
                disabled: s.disabled,
                error: s.invalid,
                onChange: (e) => s.edit({ enabled: !0, address: e }),
                "data-testid": u.settingsPage.proxyAddress,
              }),
          }),
        (s.showApply || s.invalidSavedAddress) &&
          (0, O.jsxs)(a, {
            direction: `row`,
            gap: `16`,
            align: `center`,
            justify: `between`,
            fullWidth: !0,
            children: [
              l
                ? (0, O.jsx)(n, {
                    variant: `ui-sm`,
                    color: `critical`,
                    id: c,
                    role: `alert`,
                    "data-testid": u.settingsPage.proxyError,
                    children: l,
                  })
                : (0, O.jsx)(n, {
                    variant: `ui-sm`,
                    color: `secondary`,
                    children: e(`system.proxyRestartHint`),
                  }),
              s.showApply &&
                (0, O.jsx)(t, {
                  size: `md`,
                  variant: `primary`,
                  loading: s.busy,
                  disabled: s.disabled,
                  onClick: s.apply,
                  "data-testid": u.settingsPage.proxyApply,
                  children: s.restartOnly ? e(`system.restartNow`) : e(`system.proxyApply`),
                }),
            ],
          }),
      ],
    })
  );
}
function A() {
  let e = h(`cpuRendering`),
    t = e.value ?? !1,
    n = b(),
    [r, i] = (0, T.useState)(!1),
    a = (0, T.useCallback)(async () => {
      i(!0);
      try {
        await w();
      } catch (e) {
        l(`warn`, `Settings.System.RelaunchFailed`, `relaunch for CPU rendering failed`, {
          ...y(e),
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
    restart: a,
    restarting: r,
  };
}
function j() {
  let e = m(),
    t = p();
  return (0, O.jsxs)(a, {
    gap: `48`,
    fullWidth: !0,
    "data-testid": u.settingsPage.systemSection,
    children: [e && (0, O.jsx)(k, {}), t && (0, O.jsx)(M, {})],
  });
}
function M() {
  let { t: e } = o(`settings`),
    n = A();
  return (0, O.jsx)(f, {
    heading: e(`system.rendering`),
    children: (0, O.jsx)(d, {
      id: `cpu-rendering`,
      label: e(`system.cpuRendering`),
      description: n.overridden
        ? e(`system.cpuRenderingDescriptionOverridden`)
        : e(`system.cpuRenderingDescription`),
      "data-testid": u.settingsPage.cpuRenderingToggle,
      children: ({ labelId: r, descriptionId: a }) =>
        (0, O.jsxs)(O.Fragment, {
          children: [
            n.restartRequired &&
              (0, O.jsx)(t, {
                variant: `secondary`,
                size: `md`,
                onClick: () => void n.restart(),
                loading: n.restarting,
                "data-testid": u.settingsPage.cpuRenderingRestart,
                children: n.restarting ? e(`system.restarting`) : e(`system.restartNow`),
              }),
            (0, O.jsx)(i, {
              size: `lg`,
              checked: n.value,
              onChange: (e) => void n.setValue(e),
              disabled: n.isPending || n.restarting,
              "aria-labelledby": r,
              "aria-describedby": a,
            }),
          ],
        }),
    }),
  });
}
export { j as default };
//# sourceMappingURL=settingsPaneSystem.js.map
