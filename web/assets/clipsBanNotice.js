import { i as e } from "./global.js";
var t = e()((e) => ({
  pending: null,
  banned: (t) => e({ pending: t }),
  markShown: (t) => e((e) => (e.pending === t ? { pending: null } : e)),
  clear: () => e({ pending: null }),
}));
export { t };
//# sourceMappingURL=clipsBanNotice.js.map
