import { i as e } from "./global.js";
import { A as t, M as n } from "./ipc.js";
var r = (e) => e === `resources` || e === `waterfall`,
  i = e()(
    n(
      (e) => ({
        open: !1,
        view: `resources`,
        toggleOpen: () => e((e) => ({ open: !e.open })),
        setView: (t) => e(() => ({ view: t })),
        close: () => e(() => ({ open: !1 })),
      }),
      {
        name: `perfmon-overlay`,
        version: 1,
        storage: t(() => localStorage),
        merge: (e, t) => {
          let n = e ?? {};
          return {
            ...t,
            open: typeof n.open == `boolean` ? n.open : t.open,
            view: r(n.view) ? n.view : t.view,
          };
        },
      },
    ),
  );
export { i as usePerfOverlayStore };
//# sourceMappingURL=perfOverlayStore.js.map
