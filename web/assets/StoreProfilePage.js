import { t as e } from "./useStoreRouteWebview.js";
import { p as t } from "./hooks.js";
import { S as n, n as r } from "./global.js";
import { n as i } from "./main.js";
var a = n();
function o() {
  let { accountId: n } = t();
  return (
    e(n ? { kind: `profile`, value: n } : null, `store-profile`),
    (0, a.jsx)(`div`, {
      className: i.storePage,
      "data-component": `StoreProfilePage`,
      "data-testid": r.pages.storeProfile,
    })
  );
}
export { o as StoreProfilePage };
//# sourceMappingURL=StoreProfilePage.js.map
