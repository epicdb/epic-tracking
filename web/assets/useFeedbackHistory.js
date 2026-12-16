import { I as e, tt as t } from "./notificationStore.js";
import { n } from "./bindings.js";
var r = [`feedbackHistory`];
function i(e) {
  return [...r, e];
}
function a() {
  let r = e((e) => e.accountId);
  return t({
    queryKey: i(r),
    queryFn: async () => {
      let e = await n.getFeedbackHistory();
      if (e.status !== `ok`) throw Error(`Couldn't read feedback history`);
      return e.data;
    },
    gcTime: 0,
    staleTime: 0,
    networkMode: `always`,
  });
}
export { a as n, r as t };
//# sourceMappingURL=useFeedbackHistory.js.map
