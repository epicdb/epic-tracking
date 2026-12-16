import { t as e } from "./useStoreRouteWebview.js";
import { p as t, s as n } from "./hooks.js";
import { S as r, n as i } from "./global.js";
import { n as a } from "./main.js";
var o = r();
function s() {
  let { productSlug: r } = t(),
    s = new URLSearchParams(n().search).get(`sandboxPreview`);
  return (
    e(c(r, s), `store-pdp`),
    (0, o.jsx)(`div`, {
      className: a.storePage,
      "data-component": `StoreProductPage`,
      "data-testid": i.pages.storeProduct,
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
