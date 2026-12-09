import { r as e } from "./rolldown-runtime.js";
import { n as t } from "./ipc.js";
import { S as n } from "./global.js";
var r = `release`,
  i = !1,
  a = new Set();
function o() {
  return r;
}
function s() {
  return i;
}
function c(e) {
  return (
    a.add(e),
    () => {
      a.delete(e);
    }
  );
}
async function l() {
  try {
    let e = await t(`get_build_branch`);
    e && (r = e);
  } catch {
  } finally {
    i = !0;
    for (let e of a) e(r);
  }
}
var u = e(n(), 1);
function d() {
  return (0, u.useSyncExternalStore)(c, o);
}
export { c as a, l as i, o as n, s as r, d as t };
//# sourceMappingURL=useBuildBranch.js.map
