import { Vt as e, bn as t, fn as n, gr as r, hr as i } from "./main.js";
function a(r, i) {
  let a = null;
  if (r.namespaceId === `ue`) {
    let t = i?.find((e) => e.appId.appName === r.appName);
    a = t ? e(t) : null;
  } else a = t(r.namespaceId)?.slug ?? null;
  return a && n(a) ? a : null;
}
function o(e, t) {
  let n = a(e, t);
  return n ? i(r, n) : r;
}
export { a as developCardIdForAppId, o as developPathForAppId };
//# sourceMappingURL=developPdpPath.js.map
