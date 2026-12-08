import { Sn as e, Ut as t, _r as n, mn as r, vr as i } from "./main.js";
function a(n, i) {
  let a = null;
  if (n.namespaceId === `ue`) {
    let e = i?.find((e) => e.appId.appName === n.appName);
    a = e ? t(e) : null;
  } else a = e(n.namespaceId)?.slug ?? null;
  return a && r(a) ? a : null;
}
function o(e, t) {
  let r = a(e, t);
  return r ? n(i, r) : i;
}
export { a as developCardIdForAppId, o as developPathForAppId };
//# sourceMappingURL=developPdpPath.js.map
