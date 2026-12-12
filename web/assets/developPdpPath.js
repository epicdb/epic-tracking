import { En as e, On as t, Ut as n, br as r, gn as i, yr as a } from "./main.js";
function o(r, a) {
  let o = null;
  if (r.namespaceId === `ue`) {
    let e = a?.find((e) => e.appId.appName === r.appName);
    o = e ? n(e) : null;
  } else {
    let e = i(r.namespaceId)?.slug;
    o = e ? t(e, r.appName) : null;
  }
  return o && e(o) ? o : null;
}
function s(e, t) {
  let n = o(e, t);
  return n ? a(r, n) : r;
}
export { o as developCardIdForAppId, s as developPathForAppId };
//# sourceMappingURL=developPdpPath.js.map
