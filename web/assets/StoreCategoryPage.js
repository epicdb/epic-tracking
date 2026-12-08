import { t as e } from "./useStoreRouteWebview.js";
import { p as t } from "./hooks.js";
import { n, x as r } from "./global.js";
import { n as i } from "./main.js";
var a = r();
function o() {
  let { slug: r } = t();
  return (
    e(r ? { kind: `category`, value: r } : null, `store-category`),
    (0, a.jsx)(`div`, {
      className: i.storePage,
      "data-component": `StoreCategoryPage`,
      "data-testid": n.pages.storeCategory,
    })
  );
}
export { o as StoreCategoryPage };
//# sourceMappingURL=StoreCategoryPage.js.map
