import { f as e, ft as t, gt as n, i as r, p as i, t as a } from "./useLaunchArgsPreview.js";
function o(e) {
  n.cancelQueries({ queryKey: e }), n.removeQueries({ queryKey: e });
}
function s() {
  o(r.all), o(i.all), e(), t.getState().clearOutOfBand(), n.invalidateQueries({ queryKey: a.all });
}
export { s as refetchForLocaleChange };
//# sourceMappingURL=refetchForLocaleChange.js.map
