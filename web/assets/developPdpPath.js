import { Dn as e, Wt as t, _n as n, br as r, kn as i, xr as a } from "./main.js";
function o(r, a) {
  let o = null;
  if (r.namespaceId === `ue`) {
    let e = a?.find((e) => e.appId.appName === r.appName);
    o = e ? t(e) : null;
  } else {
    let e = n(r.namespaceId)?.slug;
    o = e ? i(e, r.appName) : null;
  }
  return o && e(o) ? o : null;
}
function s(e, t) {
  let n = o(e, t);
  return n ? r(a, n) : a;
}
export { o as developCardIdForAppId, s as developPathForAppId };
//# sourceMappingURL=developPdpPath.js.map
