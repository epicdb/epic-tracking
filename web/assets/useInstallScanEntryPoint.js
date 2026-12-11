import { r as e } from "./rolldown-runtime.js";
import { S as t } from "./global.js";
import { Gr as n } from "./main.js";
var r = e(t(), 1);
function i() {
  return { offered: !0 };
}
function a() {
  let { hydrated: e, isRunning: t, isStarting: i, startScan: a } = n(),
    o = (0, r.useCallback)(() => {
      a(`settings`);
    }, [a]);
  return { isRunning: t, busy: t || i || !e, start: o };
}
export { i as n, a as t };
//# sourceMappingURL=useInstallScanEntryPoint.js.map
