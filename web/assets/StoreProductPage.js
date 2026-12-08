import { t as e } from "./useStoreRouteWebview.js";
import { p as t, s as n } from "./hooks.js";
import { n as r, x as i } from "./global.js";
import { n as a } from "./main.js";
var o = i();
function s() {
  let { productSlug: i } = t(),
    s = new URLSearchParams(n().search).get(`sandboxPreview`);
  return (
    e(c(i, s), `store-pdp`),
    (0, o.jsx)(`div`, {
      className: a.storePage,
      "data-component": `StoreProductPage`,
      "data-testid": r.pages.storeProduct,
    })
  );
}
function c(e, t) {
  return e
    ? t
      ? { kind: `product_preview`, value: { slug: e, sandboxId: t } }
      : { kind: `product`, value: e }
    : null;
}
export { s as StoreProductPage };
//# sourceMappingURL=StoreProductPage.js.map
