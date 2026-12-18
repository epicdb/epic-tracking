import { In as e, Mr as t, Nr as n, Pn as r, Qt as i, wn as a } from "./main.js";
function o(t, n) {
  let o = null;
  if (t.namespaceId === `ue`) {
    let e = n?.find((e) => e.appId.appName === t.appName);
    o = e ? i(e) : null;
  } else {
    let n = a(t.namespaceId)?.slug;
    o = n ? e(n, t.appName) : null;
  }
  return o && r(o) ? o : null;
}
function s(e, r) {
  let i = o(e, r);
  return i ? t(n, i) : n;
}
export { o as developCardIdForAppId, s as developPathForAppId };
//# sourceMappingURL=developPdpPath.js.map
