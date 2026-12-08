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
      "assets/dist-js-Im56Av3r.js",
    ]),
) => i.map((i) => d[i]);
import { a as e, c as t } from "./global.js";
import { Pt as n } from "./notificationStore.js";
import { i as r } from "./ipc.js";
async function i() {
  try {
    let { getCurrentWebview: t } = await e(
      async () => {
        let { getCurrentWebview: e } = await import(`./webview.js`).then((e) => e.r);
        return { getCurrentWebview: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5]),
    );
    await t().setFocus();
  } catch (e) {
    t(`warn`, `App.DialogFocusRestoreFailed`, `could not refocus the webview after a dialog`, {
      ...n(e),
      context: { error: e },
    });
  }
}
async function a() {
  try {
    let { getCurrentWindow: t } = await e(
      async () => {
        let { getCurrentWindow: e } = await import(`./window.js`).then((e) => e.r);
        return { getCurrentWindow: e };
      },
      __vite__mapDeps([2, 1, 3, 4, 5]),
    );
    return await t().isFocused();
  } catch (e) {
    return (
      t(`warn`, `App.DialogFocusRestoreFailed`, `could not read window focus after a dialog`, {
        ...n(e),
        context: { error: e },
      }),
      !1
    );
  }
}
function o(e) {
  e?.isConnected && document.activeElement !== e && e.focus({ preventScroll: !0 });
}
async function s(e) {
  try {
    r() &&
      (await i(),
      setTimeout(() => {
        document.hasFocus() ||
          a().then(async (n) => {
            n &&
              (t(
                `debug`,
                `App.DialogFocusRestoreRetried`,
                `webview still lacked focus after the dialog closed; refocusing`,
              ),
              await i(),
              o(e));
          });
      }, 100)),
      o(e);
  } catch (e) {
    t(`warn`, `App.DialogFocusRestoreFailed`, `could not restore focus after a dialog`, {
      ...n(e),
      context: { error: e },
    });
  }
}
async function c(t) {
  let n = document.activeElement instanceof HTMLElement ? document.activeElement : null,
    r = await e(() => import(`./dist-js-Im56Av3r.js`), __vite__mapDeps([6, 3, 1, 4]));
  try {
    return await t(r);
  } finally {
    await s(n);
  }
}
function l(e) {
  return c((t) => t.open(e));
}
function u(e) {
  return c((t) => t.save(e));
}
export { u as n, l as t };
//# sourceMappingURL=nativeDialog.js.map
