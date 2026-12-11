import { r as e } from "./rolldown-runtime.js";
import { S as t, c as n } from "./global.js";
import { Ft as r } from "./notificationStore.js";
import { n as i } from "./ipc.js";
import { pt as a } from "./useLaunchArgsPreview.js";
var o = e(t(), 1),
  s = new Map(),
  c = new Map(),
  l = new Set();
function u(e) {
  return (
    l.add(e),
    () => {
      l.delete(e);
    }
  );
}
function d(e, t) {
  s.set(e, t);
  for (let e of l) e();
}
function f(e) {
  return e.startsWith(`/run/`);
}
function p(e) {
  if (s.has(e) || c.has(e)) return;
  let t = i(`get_display_path`, { path: e })
    .then(
      (t) => {
        typeof t == `string` && t !== ``
          ? d(e, t)
          : (n(
              `warn`,
              `App.DisplayPathLookupFailed`,
              `unusable display path answer for ${e}; showing it as held`,
            ),
            d(e, e));
      },
      (t) => {
        n(
          `warn`,
          `App.DisplayPathLookupFailed`,
          `display path lookup failed for ${e}; showing it as held`,
          { ...r(t), context: { error: t } },
        ),
          d(e, e);
      },
    )
    .finally(() => {
      c.get(e) === t && c.delete(e);
    });
  c.set(e, t);
}
function m(e) {
  let t = () => s.get(e) ?? e,
    n = (0, o.useSyncExternalStore)(u, t, t);
  return (
    (0, o.useEffect)(() => {
      f(e) && p(e);
    }, [e]),
    n
  );
}
function h(e) {
  return (e.latestVersion ?? e.appId.appName.replace(/^UE_/, ``)).split(/[.\-+]/).map((e) => {
    let t = Number.parseInt(e, 10);
    return Number.isNaN(t) ? 0 : t;
  });
}
function g(e, t) {
  let n = h(e),
    r = h(t);
  for (let e = 0; e < Math.max(n.length, r.length); e++) {
    let t = (r[e] ?? 0) - (n[e] ?? 0);
    if (t !== 0) return t;
  }
  return 0;
}
function _(e) {
  let t = e.replace(/[\\/]+$/, ``),
    n = Math.max(t.lastIndexOf(`\\`), t.lastIndexOf(`/`));
  if (n < 0) return null;
  let r = t.slice(0, n);
  return r === ``
    ? t.slice(0, 1) === `/`
      ? `/`
      : null
    : /^[A-Za-z]:$/.test(r)
      ? `${r}${t[n]}`
      : r;
}
function v(e) {
  return (
    /^[A-Za-z]:[\\/](program files|program files \(x86\)|windows)([\\/]|$)/i.test(e) ||
    /^\/(applications|library|system)(\/|$)/i.test(e)
  );
}
function y(e) {
  let t = [
    ...e.filter((e) => (e.installed || e.incomplete) && e.installLocation && !v(e.installLocation)),
  ].sort(g)[0];
  return t?.installLocation ? _(t.installLocation) : null;
}
function b(e, t) {
  let n = (e) => e.replace(/[\\/]+$/, ``).toLowerCase();
  return n(e) === n(t);
}
function x(e, t, n = null) {
  return e.toolsInstallDir
    ? e.toolsInstallDir
    : y(t) ||
        (!n || !b(e.defaultInstallDir, n.games)
          ? e.defaultInstallDir
          : n.tools || e.defaultInstallDir);
}
function S(e, t, n, r = null) {
  return a(e.namespaceId) ? x(t, n, r) : t.defaultInstallDir;
}
export { m as i, b as n, x as r, S as t };
//# sourceMappingURL=engineInstallRoot.js.map
