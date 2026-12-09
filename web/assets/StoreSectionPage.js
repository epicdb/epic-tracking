import { t as e } from "./useStoreRouteWebview.js";
import { n as t, x as n } from "./global.js";
import { n as r } from "./main.js";
var i = n();
function a({ section: n }) {
  return (
    e({ kind: n }, `store-section`),
    (0, i.jsx)(`div`, {
      className: r.storePage,
      "data-component": `StoreSectionPage`,
      "data-testid": t.pages.storeSection,
    })
  );
}
export { a as StoreSectionPage };
//# sourceMappingURL=StoreSectionPage.js.map
