import { r as e } from "./rolldown-runtime.js";
import { C as t } from "./global.js";
import { n } from "./ipc.js";
import "./useGameLaunch.js";
var r = { eaApp: `the EA app`, ubisoftConnect: `Ubisoft Connect` },
  i = e(t(), 1),
  a = 500,
  o = 0;
function s() {
  return (0, i.useCallback)(() => {
    let e = performance.now();
    e - o < a || ((o = e), n(`prefetch_exchange_code`).catch(() => {}));
  }, []);
}
export { r as n, s as t };
//# sourceMappingURL=game-launch.js.map
