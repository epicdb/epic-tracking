import { t as e } from "./useStoreRouteWebview.js";
import { p as t } from "./hooks.js";
import { S as n, n as r } from "./global.js";
import { n as i } from "./main.js";
var a = n();
function o() {
  let { slug: n } = t();
  return (
    e(n ? { kind: `category`, value: n } : null, `store-category`),
    (0, a.jsx)(`div`, {
      className: i.storePage,
      "data-component": `StoreCategoryPage`,
      "data-testid": r.pages.storeCategory,
    })
  );
}
export { o as StoreCategoryPage };
//# sourceMappingURL=StoreCategoryPage.js.map
