import { r as e } from "./rolldown-runtime.js";
import { J as t } from "./useLaunchArgsPreview.js";
import { S as n, c as r } from "./global.js";
import { Pt as i, lt as a } from "./notificationStore.js";
import { n as o } from "./ipc.js";
import { a as s } from "./engineInstallRoot.js";
var c = e(n(), 1);
function l(e, n, r) {
  let i = e.getQueryData(t);
  return (n === `toolsInstallDir` && (i?.toolsInstallDir || r)) || i?.defaultInstallDir;
}
async function u(e) {
  let t = { directory: !0 };
  e && (t.defaultPath = e);
  let n = await s(t);
  return typeof n == `string` && n ? n : null;
}
async function d(e, n, r) {
  let i = e.getQueryData(t) ?? (await o(`get_settings`)),
    a = { ...i, [n]: r };
  e.setQueryData(t, a);
  try {
    await o(`patch_settings`, { patch: { [n]: r } });
  } catch (n) {
    throw (e.setQueryData(t, i), n);
  }
}
function f(e = `defaultInstallDir`, t) {
  let n = a();
  return (0, c.useCallback)(async () => {
    try {
      let r = await u(l(n, e, t));
      if (r === null) return;
      await d(n, e, r);
    } catch (t) {
      r(`warn`, `Settings.InstallDirChangeFailed`, `Failed to change install directory`, {
        ...i(t),
        context: { error: t, field: e },
      });
    }
  }, [n, e, t]);
}
export { f as t };
//# sourceMappingURL=useChangeInstallDir.js.map
