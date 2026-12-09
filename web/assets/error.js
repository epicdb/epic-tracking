import { r as e } from "./rolldown-runtime.js";
import "./modulepreload-polyfill.js";
import { D as t, I as n, k as r } from "./EdsViewModeSelect.js";
import { S as i, n as a, o, t as s, x as c } from "./global.js";
import { g as l } from "./icons.js";
import { t as u } from "./ErrorState.js";
import "./eds.js";
var d = e(i(), 1),
  f = s(),
  p = {
    page: `a3HjRI1e`,
    reloadSlot: `_1YyZZ4Mc`,
    reload: `pJmgONrp`,
    reloadSpinner: `TVrLna9s`,
    spin: `aksjYhT5`,
  },
  m = c();
function h(e) {
  let t;
  try {
    t = new URL(e);
  } catch {
    return !1;
  }
  return t.protocol === `http:` || t.protocol === `https:`;
}
function g({ failedUrl: e }) {
  let { t } = n(`errors`),
    [r, i] = (0, d.useState)(!1),
    o = e !== null && e.length > 0 && h(e);
  return (0, m.jsx)(`div`, {
    className: p.page,
    "data-testid": a.navFailure.page,
    children: (0, m.jsx)(u, {
      fullHeight: !0,
      pageBackground: !0,
      role: `alert`,
      title: t(`navFailure.title`),
      body: t(`navFailure.body`),
      titleTestId: a.navFailure.title,
      bodyTestId: a.navFailure.body,
      action: (0, m.jsx)(`div`, {
        className: p.reloadSlot,
        children: r
          ? (0, m.jsx)(l, {
              className: p.reloadSpinner,
              role: `status`,
              "aria-hidden": !1,
              "aria-label": t(`navFailure.reloading`),
              "data-testid": a.navFailure.reloadSpinner,
            })
          : (0, m.jsx)(`button`, {
              type: `button`,
              className: p.reload,
              onClick: () => {
                o && !r && e !== null && (i(!0), window.location.replace(e));
              },
              disabled: !o,
              "aria-disabled": !o || void 0,
              "data-testid": a.navFailure.reload,
              children: t(`navFailure.reload`),
            }),
      }),
    }),
  });
}
function _(e) {
  let t;
  try {
    t = new URL(e);
  } catch {
    return !1;
  }
  return t.protocol === `http:` || t.protocol === `https:`;
}
function v(e) {
  let t = e.startsWith(`#`) ? e.slice(1) : e,
    n = new URLSearchParams(t),
    i = n.get(`failed_url`),
    a = i && i.length > 0 && _(i) ? i : null,
    o = n.get(`lang`);
  return { failedUrl: a, lang: o && r(o) ? o : `en` };
}
var { failedUrl: y, lang: b } = v(window.location.hash);
o.language !== b && o.changeLanguage(b), t(b);
var x = document.getElementById(`root`);
if (!x) throw Error(`Root element not found`);
(0, f.createRoot)(x).render(
  (0, m.jsx)(d.StrictMode, { children: (0, m.jsx)(g, { failedUrl: y }) }),
);
//# sourceMappingURL=error.js.map
