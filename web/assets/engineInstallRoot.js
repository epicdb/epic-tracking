const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/webview.js",
      "assets/rolldown-runtime.js",
      "assets/window.js",
      "assets/global.js",
      "assets/global.css",
      "assets/image.js",
      "assets/dist-js-Drt5j2Y6.js",
    ]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import { S as t, a as n, c as r } from "./global.js";
import { Pt as i } from "./notificationStore.js";
import { i as a, n as o } from "./ipc.js";
import { pt as s } from "./useLaunchArgsPreview.js";
async function c() {
  try {
    let { getCurrentWebview: e } = await n(
      async () => {
        let { getCurrentWebview: e } = await import(`./webview.js`).then((e) => e.r);
        return { getCurrentWebview: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5]),
    );
    await e().setFocus();
  } catch (e) {
    r(`warn`, `App.DialogFocusRestoreFailed`, `could not refocus the webview after a dialog`, {
      ...i(e),
      context: { error: e },
    });
  }
}
async function l() {
  try {
    let { getCurrentWindow: e } = await n(
      async () => {
        let { getCurrentWindow: e } = await import(`./window.js`).then((e) => e.r);
        return { getCurrentWindow: e };
      },
      __vite__mapDeps([2, 1, 3, 4, 5]),
    );
    return await e().isFocused();
  } catch (e) {
    return (
      r(`warn`, `App.DialogFocusRestoreFailed`, `could not read window focus after a dialog`, {
        ...i(e),
        context: { error: e },
      }),
      !1
    );
  }
}
function u(e) {
  e?.isConnected && document.activeElement !== e && e.focus({ preventScroll: !0 });
}
async function d(e) {
  try {
    a() &&
      (await c(),
      setTimeout(() => {
        document.hasFocus() ||
          l().then(async (t) => {
            t &&
              (r(
                `debug`,
                `App.DialogFocusRestoreRetried`,
                `webview still lacked focus after the dialog closed; refocusing`,
              ),
              await c(),
              u(e));
          });
      }, 100)),
      u(e);
  } catch (e) {
    r(`warn`, `App.DialogFocusRestoreFailed`, `could not restore focus after a dialog`, {
      ...i(e),
      context: { error: e },
    });
  }
}
async function f(e) {
  let t = document.activeElement instanceof HTMLElement ? document.activeElement : null,
    r = await n(() => import(`./dist-js-Drt5j2Y6.js`), __vite__mapDeps([6, 3, 1, 4]));
  try {
    return await r.open(e);
  } finally {
    await d(t);
  }
}
var p = e(t(), 1),
  m = new Map(),
  h = new Map(),
  g = new Set();
function _(e) {
  return (
    g.add(e),
    () => {
      g.delete(e);
    }
  );
}
function v(e, t) {
  m.set(e, t);
  for (let e of g) e();
}
function y(e) {
  return e.startsWith(`/run/`);
}
function b(e) {
  if (m.has(e) || h.has(e)) return;
  let t = o(`get_display_path`, { path: e })
    .then(
      (t) => {
        typeof t == `string` && t !== ``
          ? v(e, t)
          : (r(
              `warn`,
              `App.DisplayPathLookupFailed`,
              `unusable display path answer for ${e}; showing it as held`,
            ),
            v(e, e));
      },
      (t) => {
        r(
          `warn`,
          `App.DisplayPathLookupFailed`,
          `display path lookup failed for ${e}; showing it as held`,
          { ...i(t), context: { error: t } },
        ),
          v(e, e);
      },
    )
    .finally(() => {
      h.get(e) === t && h.delete(e);
    });
  h.set(e, t);
}
function x(e) {
  let t = () => m.get(e) ?? e,
    n = (0, p.useSyncExternalStore)(_, t, t);
  return (
    (0, p.useEffect)(() => {
      y(e) && b(e);
    }, [e]),
    n
  );
}
function S(e) {
  return (e.latestVersion ?? e.appId.appName.replace(/^UE_/, ``)).split(/[.\-+]/).map((e) => {
    let t = Number.parseInt(e, 10);
    return Number.isNaN(t) ? 0 : t;
  });
}
function C(e, t) {
  let n = S(e),
    r = S(t);
  for (let e = 0; e < Math.max(n.length, r.length); e++) {
    let t = (r[e] ?? 0) - (n[e] ?? 0);
    if (t !== 0) return t;
  }
  return 0;
}
function w(e) {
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
function T(e) {
  return (
    /^[A-Za-z]:[\\/](program files|program files \(x86\)|windows)([\\/]|$)/i.test(e) ||
    /^\/(applications|library|system)(\/|$)/i.test(e)
  );
}
function E(e) {
  let t = [
    ...e.filter((e) => (e.installed || e.incomplete) && e.installLocation && !T(e.installLocation)),
  ].sort(C)[0];
  return t?.installLocation ? w(t.installLocation) : null;
}
function D(e, t) {
  let n = (e) => e.replace(/[\\/]+$/, ``).toLowerCase();
  return n(e) === n(t);
}
function O(e, t, n = null) {
  return e.toolsInstallDir
    ? e.toolsInstallDir
    : E(t) ||
        (!n || !D(e.defaultInstallDir, n.games)
          ? e.defaultInstallDir
          : n.tools || e.defaultInstallDir);
}
function k(e, t, n, r = null) {
  return s(e.namespaceId) ? O(t, n, r) : t.defaultInstallDir;
}
export { f as a, x as i, D as n, O as r, k as t };
//# sourceMappingURL=engineInstallRoot.js.map
