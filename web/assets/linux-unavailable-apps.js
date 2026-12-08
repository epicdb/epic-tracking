var e = `linux-unavailable-apps`,
  t = [],
  n = new Set();
function r(e) {
  if (!Array.isArray(e)) return n;
  let t = new Set();
  for (let n of e) {
    if (typeof n != `string`) continue;
    let e = n.trim(),
      r = e.split(`:`);
    r.length === 3 && r.every((e) => e.length > 0) && t.add(e);
  }
  return t;
}
function i(e, t) {
  return new Set([...e].filter((e) => e.startsWith(`fn:`) && !t.has(e)));
}
export { r as i, e as n, i as r, t };
//# sourceMappingURL=linux-unavailable-apps.js.map
