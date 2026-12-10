import { Sn as e, Ut as t, _r as n, gr as r, mn as i } from "./main.js";
function a(n, r) {
  let a = null;
  if (n.namespaceId === `ue`) {
    let e = r?.find((e) => e.appId.appName === n.appName);
    a = e ? t(e) : null;
  } else a = e(n.namespaceId)?.slug ?? null;
  return a && i(a) ? a : null;
}
function o(e, t) {
  let i = a(e, t);
  return i ? r(n, i) : n;
}
export { a as developCardIdForAppId, o as developPathForAppId };
//# sourceMappingURL=developPdpPath.js.map
