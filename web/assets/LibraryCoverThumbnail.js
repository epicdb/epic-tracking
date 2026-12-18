import { r as e } from "./rolldown-runtime.js";
import { h as t, o as n } from "./useLibrary.js";
import { C as r, S as i } from "./global.js";
import { _ as a } from "./main.js";
var o = e(r(), 1),
  s = { thumbnail: `Lr2LjC6M`, image: `AOqSxGCz`, placeholder: `DG-8xrN1` },
  c = i();
function l({ catalogItem: e, className: r }) {
  let i = t(e),
    l = n(),
    u = (0, o.useCallback)(() => {
      i?.cdnUrl && l(i.md5 ?? null, i.cdnUrl);
    }, [l, i?.cdnUrl, i?.md5]),
    {
      src: d,
      errored: f,
      onLoad: p,
      onError: m,
    } = a(i?.cdnUrl ?? null, i?.localUrl ?? null, { onLocalError: u });
  return (0, c.jsx)(`div`, {
    className: [s.thumbnail, r ?? ``].filter(Boolean).join(` `),
    children:
      d && !f
        ? (0, c.jsx)(`img`, {
            className: s.image,
            src: d,
            alt: ``,
            width: 24,
            height: 32,
            onLoad: p,
            onError: m,
          })
        : (0, c.jsx)(`div`, { className: s.placeholder, "aria-hidden": `true` }),
  });
}
export { l as t };
//# sourceMappingURL=LibraryCoverThumbnail.js.map
