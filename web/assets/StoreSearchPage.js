import { t as e } from "./useStoreRouteWebview.js";
import { s as t } from "./hooks.js";
import { S as n, n as r } from "./global.js";
import { n as i } from "./main.js";
var a = n();
function o() {
  let n = new URLSearchParams(t().search).get(`q`);
  return (
    e(n ? { kind: `search`, value: n } : null, `store-search`),
    (0, a.jsx)(`div`, {
      className: i.storePage,
      "data-component": `StoreSearchPage`,
      "data-testid": r.pages.storeSearch,
    })
  );
}
export { o as StoreSearchPage };
//# sourceMappingURL=StoreSearchPage.js.map
