import { bt as e, f as t, gt as n, i as r, p as i, t as a } from "./useLaunchArgsPreview.js";
function o(t) {
  e.cancelQueries({ queryKey: t }), e.removeQueries({ queryKey: t });
}
function s() {
  o(r.all), o(i.all), t(), n.getState().clearOutOfBand(), e.invalidateQueries({ queryKey: a.all });
}
export { s as refetchForLocaleChange };
//# sourceMappingURL=refetchForLocaleChange.js.map
