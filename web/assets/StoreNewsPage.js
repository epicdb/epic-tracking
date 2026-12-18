import { t as e } from "./useStoreRouteWebview.js";
import { p as t } from "./hooks.js";
import { S as n, n as r } from "./global.js";
import { n as i } from "./main.js";
var a = n();
function o() {
  let { slug: n } = t();
  return (
    e(n ? { kind: `news`, value: n } : null, `store-news`),
    (0, a.jsx)(`div`, {
      className: i.storePage,
      "data-component": `StoreNewsPage`,
      "data-testid": r.pages.storeNews,
    })
  );
}
export { o as StoreNewsPage };
//# sourceMappingURL=StoreNewsPage.js.map
