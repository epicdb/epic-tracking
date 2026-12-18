import { t as e } from "./useLibrary.js";
import { t } from "./LibraryCoverThumbnail.js";
import { gt as n } from "./useLaunchArgsPreview.js";
import { S as r } from "./global.js";
var i = r();
function a({ appName: r }) {
  let a = e(r),
    o = n((e) => (a ? e.catalog[a.itemId] : void 0));
  return (0, i.jsx)(t, { catalogItem: o });
}
export { a as t };
//# sourceMappingURL=GameCover.js.map
