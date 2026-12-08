import { t as e } from "./useStoreRouteWebview.js";
import { p as t } from "./hooks.js";
import { n, x as r } from "./global.js";
import { n as i } from "./main.js";
var a = r();
function o() {
  let { accountId: r } = t();
  return (
    e(r ? { kind: `profile`, value: r } : null, `store-profile`),
    (0, a.jsx)(`div`, {
      className: i.storePage,
      "data-component": `StoreProfilePage`,
      "data-testid": n.pages.storeProfile,
    })
  );
}
export { o as StoreProfilePage };
//# sourceMappingURL=StoreProfilePage.js.map
