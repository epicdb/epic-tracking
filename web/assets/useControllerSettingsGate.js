import { r as e } from "./rolldown-runtime.js";
import { X as t, Z as n, bt as r } from "./useLaunchArgsPreview.js";
import { n as i } from "./ipc.js";
import { G as a, J as o, dt as s, pt as c } from "./notificationStore.js";
import { C as l } from "./global.js";
import { r as u } from "./bindings.js";
var d = e(l(), 1),
  f = [`controllerPlayerProducts`],
  p = {
    queryKey: f,
    queryFn: () => i(`controller_player_products`),
    staleTime: 1 / 0,
    gcTime: 1 / 0,
  },
  m = [];
function h(e, t = null) {
  return e === !0 ? `staff` : (t?.length ?? 0) > 0 ? `player` : `off`;
}
function g(e, t, n = null) {
  return e !== null && t === `Windows` && h(e, n) !== `off`;
}
function _(e, t, n) {
  return { open: g(e, t, n), feature: h(e, n), playerProducts: n ?? m };
}
function v(e, t) {
  if (!e.open) return !1;
  if (e.feature === `staff`) return !0;
  let n = t?.trim().toLowerCase();
  return !!n && e.playerProducts.includes(n);
}
function y(e, t, n) {
  return e && t && !n;
}
function b() {
  return r.getQueryData(t)?.controllerSupportEnabled ?? null;
}
function x() {
  return r.getQueryData(f) ?? null;
}
function S() {
  return h(b(), x());
}
function C() {
  return g(b(), o.getState().hostPlatform, x());
}
function w(e, t) {
  let n = (0, d.useContext)(s);
  (0, d.useEffect)(() => {
    n?.prefetchQuery(e);
  }, [n, e]);
  let r = (0, d.useCallback)((e) => n?.getQueryCache().subscribe(e) ?? (() => {}), [n]),
    i = (0, d.useCallback)(() => t(n?.getQueryData(e.queryKey)) ?? null, [n, e, t]);
  return (0, d.useSyncExternalStore)(r, i, i);
}
var T = (e) => e?.controllerSupportEnabled ?? null,
  E = (e) => (Array.isArray(e) ? e : null);
function D() {
  let e = w(n, T),
    t = w(p, E),
    r = a();
  return (0, d.useMemo)(() => _(e, r, t), [e, r, t]);
}
function O() {
  return D().open;
}
function k(e) {
  return v(D(), e);
}
function A() {
  return D().feature;
}
function j() {
  let e = c();
  (0, d.useEffect)(() => {
    let t = f,
      n = u.controllerPlayerProductsChangedEvent.listen((n) => {
        e.cancelQueries({ queryKey: t }).then(() => e.setQueryData(t, n.payload.products));
      });
    return (
      n.then(async () => {
        await e.cancelQueries({ queryKey: t }), await e.prefetchQuery({ ...p, staleTime: 0 });
      }),
      () => {
        n.then((e) => e());
      }
    );
  }, [e]);
}
export { D as a, j as c, C as i, O as l, v as n, A as o, S as r, k as s, y as t };
//# sourceMappingURL=useControllerSettingsGate.js.map
