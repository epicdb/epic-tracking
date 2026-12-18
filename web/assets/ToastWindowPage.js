const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f || (m.f = ["assets/global.js", "assets/rolldown-runtime.js", "assets/global.css"]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import { t } from "./Toast.js";
import { C as n, S as r, l as i, n as a, o } from "./global.js";
import {
  $ as s,
  J as c,
  K as l,
  Q as u,
  X as d,
  Y as f,
  Z as p,
  et as m,
  nt as h,
  q as g,
  rt as _,
  tt as v,
} from "./main.js";
var y = e(n(), 1);
function b(e, t) {
  let n = Math.ceil(e.height) - t;
  if (!(t > 0) || !(n > 0)) return null;
  let r = e.cardHeights.length,
    i = 0;
  for (let t of e.cardHeights) {
    if (r <= 1 || i >= n) break;
    (i += t + e.gap), --r;
  }
  return Math.max(1, r);
}
function x(e) {
  let t = e.querySelectorAll(`:scope > [data-testid="${a.toast.root}"]`),
    n = Number.parseFloat(getComputedStyle(e).rowGap);
  return {
    height: e.getBoundingClientRect().height,
    cardHeights: Array.from(t, (e) => e.offsetHeight),
    gap: Number.isFinite(n) ? n : 0,
  };
}
var S = r();
function C(e) {
  if (typeof e != `object` || !e) return { toasts: [], summary: null };
  let { toasts: t, summary: n } = e;
  return {
    toasts: Array.isArray(t) ? t : [],
    summary: n && typeof n.count == `number` && Array.isArray(n.toasts) ? n : null,
  };
}
function w() {
  let [e, n] = (0, y.useState)({ toasts: [], summary: null }),
    { toasts: r } = e,
    a = (0, y.useRef)(null),
    w = (0, y.useRef)([]),
    T = (0, y.useRef)(``);
  (0, y.useLayoutEffect)(() => {
    (w.current = r.map((e) => e.id)), (T.current = ``);
  }, [r]);
  let E = (0, y.useCallback)((e) => {
      let t = a.current;
      if (!t || t.childElementCount === 0) return;
      let n = x(t),
        r = b(n, e);
      if (r === null || r >= n.cardHeights.length) return;
      let s = { cards: r, ids: w.current },
        c = JSON.stringify(s);
      c !== T.current &&
        ((T.current = c),
        i(`debug`, `Toast.Folded`, `stack taller than its work area: asking for fewer cards`, {
          count: n.cardHeights.length - r,
          context: { height: Math.ceil(n.height), room: e, cards: r },
        }),
        o(
          async () => {
            let { emit: e } = await import(`./global.js`).then((e) => e.m);
            return { emit: e };
          },
          __vite__mapDeps([0, 1, 2]),
        ).then(({ emit: e }) => e(p, s)));
    }, []),
    D = (0, y.useCallback)(
      (e, t) => {
        h({ width: e, height: t }).then((e) => {
          typeof e == `number` && E(e);
        });
      },
      [E],
    ),
    O = (0, y.useCallback)(() => {
      let e = a.current;
      if (!e || e.childElementCount === 0) return;
      let t = e.getBoundingClientRect(),
        n = Math.ceil(t.width),
        r = Math.ceil(t.height);
      n > 0 && r > 0 && D(n, r);
    }, [D]);
  (0, y.useEffect)(() => {
    let e,
      t = !1;
    return (
      (async () => {
        let { listen: r } = await o(
            async () => {
              let { listen: e } = await import(`./global.js`).then((e) => e.m);
              return { listen: e };
            },
            __vite__mapDeps([0, 1, 2]),
          ),
          i = await r(s, (e) => {
            n(C(e.payload));
          });
        t ? i() : ((e = i), v());
      })(),
      () => {
        (t = !0), e?.();
      }
    );
  }, []),
    (0, y.useLayoutEffect)(() => {
      r.length > 0 && _();
    }, [r.length]);
  let k = JSON.stringify(r.map((e) => e.id));
  (0, y.useEffect)(() => {
    let e = JSON.parse(k);
    if (e.length === 0) return;
    let t = { ids: e };
    o(
      async () => {
        let { emit: e } = await import(`./global.js`).then((e) => e.m);
        return { emit: e };
      },
      __vite__mapDeps([0, 1, 2]),
    ).then(({ emit: e }) => e(d, t));
  }, [k]),
    (0, y.useEffect)(() => {
      e.toasts.length > 0 && O();
    }, [e, O]),
    (0, y.useEffect)(() => {
      let e = a.current;
      if (!e) return;
      let t = ``,
        n = (n, r) => {
          let i = Math.ceil(n),
            a = Math.ceil(r),
            o = `${i}x${a}`;
          i <= 0 || a <= 0 || o === t || e.childElementCount === 0 || ((t = o), D(i, a));
        },
        r = new ResizeObserver((e) => {
          for (let t of e) {
            let e = t.borderBoxSize?.[0];
            if (e) n(e.inlineSize, e.blockSize);
            else {
              let e = t.target.getBoundingClientRect();
              n(e.width, e.height);
            }
          }
        });
      return r.observe(e, { box: `border-box` }), () => r.disconnect();
    }, [D]),
    (0, y.useEffect)(() => {
      let e = () => {
        let e = a.current;
        if (!e || e.childElementCount === 0) return;
        let t = e.getBoundingClientRect(),
          n = Math.ceil(t.height);
        window.innerHeight + 1 >= n || D(Math.ceil(t.width), n);
      };
      return window.addEventListener(`resize`, e), () => window.removeEventListener(`resize`, e);
    }, [D]);
  let A = (0, y.useCallback)((e, t) => {
      o(
        async () => {
          let { emit: e } = await import(`./global.js`).then((e) => e.m);
          return { emit: e };
        },
        __vite__mapDeps([0, 1, 2]),
      ).then(({ emit: n }) => n(e, { id: t }));
    }, []),
    j = (0, y.useCallback)((e) => {
      o(
        async () => {
          let { emit: e } = await import(`./global.js`).then((e) => e.m);
          return { emit: e };
        },
        __vite__mapDeps([0, 1, 2]),
      ).then(({ emit: t }) => t(u, { hovering: e }));
    }, []),
    M = (0, y.useCallback)((e) => {
      let t = { ids: [...e] };
      o(
        async () => {
          let { emit: e } = await import(`./global.js`).then((e) => e.m);
          return { emit: e };
        },
        __vite__mapDeps([0, 1, 2]),
      ).then(({ emit: e }) => e(f, t));
    }, []);
  return (0, S.jsx)(t, {
    containerRef: a,
    toasts: r,
    summary: e.summary,
    onRemove: (e) => A(c, e),
    onDismissSummary: M,
    onAction: (e) => A(l, e),
    onSecondaryAction: (e) => A(m, e),
    onToastClick: (e) => A(g, e.id),
    onHoverChange: j,
  });
}
export { w as ToastWindowPage };
//# sourceMappingURL=ToastWindowPage.js.map
