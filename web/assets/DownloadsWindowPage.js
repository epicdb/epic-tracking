const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/dist-js-DI1cNxG7.js",
      "assets/rolldown-runtime.js",
      "assets/global.js",
      "assets/global.css",
      "assets/webviewWindow.js",
      "assets/webview.js",
      "assets/window.js",
      "assets/image.js",
    ]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import { Dr as t, rr as n, zn as r } from "./main.js";
import { C as i, S as a, l as o, o as s } from "./global.js";
import { n as c } from "./authApi.js";
import { I as l, It as u, Lt as d } from "./notificationStore.js";
import { o as f } from "./useLibrary.js";
import { Dt as p, Et as m, Xt as h, cn as g, en as _ } from "./useOpenInstallLocation.js";
import { x as v } from "./downloadStore.js";
import { n as y } from "./useBridge.js";
import { X as b } from "./useLaunchArgsPreview.js";
import { B as x } from "./EdsViewModeSelect.js";
import { DownloadsPage as S } from "./DownloadsPage.js";
var C = e(i(), 1),
  w = {
    windowRoot: `mIM-XO90`,
    titleBar: `wzOCu-4h`,
    spacer: `_8k-kiPE-`,
    windowSurface: `bPVDiRmB`,
  },
  T = a();
function E({ onClose: e, children: n }) {
  let [r, i] = (0, C.useState)(!1);
  return (
    (0, C.useEffect)(() => {
      let e = !1;
      return (
        s(
          () =>
            import(`./dist-js-DI1cNxG7.js`)
              .then((e) => e.t)
              .then((t) => {
                e || i(t.platform() === `windows`);
              }),
          __vite__mapDeps([0, 1, 2, 3]),
        ).catch(() => {}),
        () => {
          e = !0;
        }
      );
    }, []),
    (0, C.useEffect)(() => {
      let e = document.documentElement.style;
      return (
        e.setProperty(`--overlay-drag-strip-height`, r ? `32px` : `0px`),
        () => {
          e.removeProperty(`--overlay-drag-strip-height`);
        }
      );
    }, [r]),
    (0, T.jsxs)(`div`, {
      className: w.windowRoot,
      children: [
        r &&
          (0, T.jsxs)(`header`, {
            className: w.titleBar,
            "data-component": `DetachedWindowTitleBar`,
            "data-tauri-drag-region": !0,
            children: [
              (0, T.jsx)(`div`, { className: w.spacer, "data-tauri-drag-region": !0 }),
              (0, T.jsx)(t, { target: `current`, onClose: e }),
            ],
          }),
        (0, T.jsx)(`div`, { className: w.windowSurface, children: n }),
      ],
    })
  );
}
function D() {
  (0, C.useEffect)(() => {
    let e = !1;
    return (
      c()
        .then((t) => {
          e ||
            (t.authenticationStatus === `authenticated` &&
              t.accountId &&
              l.getState().setAuthenticated(t.accountId, t.displayName));
        })
        .catch(() => {}),
      () => {
        e = !0;
      }
    );
  }, []),
    (0, C.useEffect)(() => {
      let e = !1,
        t = null;
      return (
        _((e) => {
          v.getState().seedCompleted(e);
        })
          .then((n) => {
            if (e) n?.();
            else return (t = n), g();
          })
          .catch((e) => {
            o(
              `warn`,
              `Download.RecentlyUpdatedSeedFailed`,
              `failed to seed recently updated downloads`,
              { ...d(e), context: { error: u(e) } },
            );
          }),
        () => {
          (e = !0), t?.();
        }
      );
    }, []),
    p(),
    m(),
    r(),
    f();
}
function O() {
  y(), n(), D(), b();
  let { t: e } = x(`downloads`);
  return (
    (0, C.useEffect)(() => {
      let t = !1;
      return (
        s(
          () =>
            import(`./webviewWindow.js`).then((t) =>
              t.getCurrentWebviewWindow().setTitle(e(`pageTitle`)),
            ),
          __vite__mapDeps([4, 5, 1, 6, 2, 3, 7]),
        ).catch(() => {
          t || o(`debug`, `Download.Window.TitleSetFailed`, `setTitle failed`);
        }),
        () => {
          t = !0;
        }
      );
    }, [e]),
    (0, T.jsx)(E, { onClose: h, children: (0, T.jsx)(S, {}) })
  );
}
export { O as DownloadsWindowPage };
//# sourceMappingURL=DownloadsWindowPage.js.map
