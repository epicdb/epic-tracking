import { dt as e, f as t, ht as n, i as r, p as i, t as a } from "./useLaunchArgsPreview.js";
function o(e) {
  n.cancelQueries({ queryKey: e }), n.removeQueries({ queryKey: e });
}
function s() {
  o(r.all), o(i.all), t(), e.getState().clearOutOfBand(), n.invalidateQueries({ queryKey: a.all });
}
export { s as refetchForLocaleChange };
//# sourceMappingURL=refetchForLocaleChange.js.map
