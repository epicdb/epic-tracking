import { r as e } from "./rolldown-runtime.js";
import { C as t, l as n } from "./global.js";
import { N as r, Rt as i, tt as a } from "./notificationStore.js";
import { n as o } from "./bindings.js";
import { n as s } from "./unwrapResult.js";
var c = e(t(), 1),
  l = [],
  u = {
    all: [`enginePlugins`],
    forEngine: (e) => [`enginePlugins`, r(e)],
    sizes: (e, t) => [`enginePlugins`, `sizes`, r(e), ...t.map(r)],
  };
function d(e, t) {
  let r = a({
    queryKey: u.forEngine(e),
    queryFn: async () => {
      try {
        let t = await o.listEnginePlugins(e);
        return t.status === `ok` ? t.data : l;
      } catch (e) {
        return (
          n(`debug`, `Engines.PluginsLoadFailed`, `Failed to list engine plugins`, {
            ...i(e),
            context: { error: e },
          }),
          l
        );
      }
    },
    enabled: t,
    staleTime: 0,
    refetchOnWindowFocus: !1,
  });
  return { plugins: r.data ?? l, isLoading: r.isLoading };
}
function f(e, t) {
  let { plugins: n, isLoading: r } = d(e, t);
  return {
    plugins: (0, c.useMemo)(() => {
      let e = n.filter((e) => e.kind === `seeded`);
      return e.length === n.length ? n : e.length > 0 ? e : l;
    }, [n]),
    isLoading: r,
  };
}
var p = {};
function m(e, t, n) {
  let { data: i, isLoading: c } = a({
    queryKey: u.sizes(e, t),
    queryFn: async () => {
      let n = s(await o.getDlcManifestSizes(e, [...t])),
        i = {};
      for (let e of n)
        e.status === `AVAILABLE` &&
          e.installSize &&
          (i[r(e.appId)] = { installSize: e.installSize, downloadSize: e.downloadSize ?? 0 });
      return i;
    },
    enabled: n && t.length > 0,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: !1,
  });
  return { sizes: i ?? p, isLoading: c };
}
export { f as i, m as n, d as r, u as t };
//# sourceMappingURL=useEnginePlugins.js.map
