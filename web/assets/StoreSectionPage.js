import { t as e } from "./useStoreRouteWebview.js";
import { S as t, n } from "./global.js";
import { n as r } from "./main.js";
var i = t();
function a({ section: t }) {
  return (
    e({ kind: t }, `store-section`),
    (0, i.jsx)(`div`, {
      className: r.storePage,
      "data-component": `StoreSectionPage`,
      "data-testid": n.pages.storeSection,
    })
  );
}
export { a as StoreSectionPage };
//# sourceMappingURL=StoreSectionPage.js.map
