import "./modulepreload-polyfill.js";
var e = 0,
  t = new URLSearchParams(location.hash.slice(1)).get(`target`);
if (t && n(t)) {
  let n = performance.now();
  addEventListener(`load`, () => {
    let r = Math.max(0, e - (performance.now() - n));
    setTimeout(() => {
      window.stop(), location.replace(t);
    }, r);
  });
}
function n(e) {
  let t;
  try {
    t = new URL(e);
  } catch {
    return !1;
  }
  return t.protocol === `http:` || t.protocol === `https:`;
}
//# sourceMappingURL=loading.js.map
