import { r as e } from "./rolldown-runtime.js";
import { C as t, l as n } from "./global.js";
import { Rt as r, et as i, pt as a, tt as o } from "./notificationStore.js";
import { n as s } from "./bindings.js";
import { r as c } from "./unwrapResult.js";
import { m as l, p as u } from "./applyEdit.js";
import { h as d } from "./SettingsModal.js";
var f = e(t(), 1),
  p = { all: [...d.all, `calibrations`] };
function m() {
  return o({
    queryKey: p.all,
    queryFn: async () =>
      [
        ...((await c(s.controllerSettings({ action: `getCalibrations` })))?.calibrations ?? []),
      ].sort((e, t) => t.calibratedAtUnixMs - e.calibratedAtUnixMs),
  });
}
function h() {
  let { data: e } = m();
  return (0, f.useMemo)(
    () => e?.map((e) => ({ vendorId: e.vendorId, productId: e.productId, kind: e.kind })),
    [e],
  );
}
function g() {
  let e = a();
  return i({
    mutationFn: async (e) => c(s.controllerSettings({ action: `saveCalibration`, calibration: e })),
    onSuccess: (t) => {
      e.setQueryData(
        p.all,
        [...(t.calibrations ?? [])].sort((e, t) => t.calibratedAtUnixMs - e.calibratedAtUnixMs),
      );
    },
    onError: (e) => {
      n(`warn`, `Controller.CalibrationSaveFailed`, `controller calibration save failed`, {
        ...r(e),
        context: { action: `saveCalibration` },
      });
    },
  });
}
function _(e, t, n) {
  return e(n ? `playstationButtonNames.${t}` : `buttonNames.${t}`);
}
function v(e, t) {
  let n = /^Num([0-9])$/.exec(t);
  return n ? e(`keys.numpadDigit`, { digit: n[1] }) : u(t) ? e(`keys.${t}`) : l(t);
}
function y(e, t, n) {
  if (!t) return e(`buttons.unchanged`);
  switch (t.type) {
    case `gamepad`:
      return e(`buttons.bindingGamepad`, { button: _(e, t.button, n) });
    case `keyboard`:
      return e(`buttons.bindingKey`, { key: v(e, t.key) });
    case `mouse`:
      return e(`buttons.bindingMouse`, { button: e(`buttons.mouse.${t.button}`) });
    case `none`:
      return e(`buttons.disabled`);
  }
}
export { h as i, y as n, g as r, _ as t };
//# sourceMappingURL=bindingLabels.js.map
