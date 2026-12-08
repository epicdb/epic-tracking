import { t as e } from "./useStoreRouteWebview.js";
import { s as t } from "./hooks.js";
import { n, x as r } from "./global.js";
import { n as i } from "./main.js";
var a = r();
function o() {
  let r = new URLSearchParams(t().search).get(`q`);
  return (
    e(r ? { kind: `search`, value: r } : null, `store-search`),
    (0, a.jsx)(`div`, {
      className: i.storePage,
      "data-component": `StoreSearchPage`,
      "data-testid": n.pages.storeSearch,
    })
  );
}
export { o as StoreSearchPage };
//# sourceMappingURL=StoreSearchPage.js.map
