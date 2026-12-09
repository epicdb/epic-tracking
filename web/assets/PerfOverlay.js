import { r as e } from "./rolldown-runtime.js";
import { N as t } from "./eds.js";
import { D as n, n as r } from "./icons.js";
import { S as i, i as a, m as o, x as s, y as c } from "./global.js";
import { t as l } from "./useOverlayRegion.js";
import { t as u } from "./PerfOverlay.module.js";
import { usePerfOverlayStore as d } from "./perfOverlayStore.js";
var f = e(i(), 1),
  p = [
    `rust-core`,
    `eos-overlay`,
    `webview-browser`,
    `SHELL`,
    `Store`,
    `Fab`,
    `OAuth`,
    `Social panel`,
    `webview-gpu`,
    `webview-utility`,
    `webview-crashpad`,
  ],
  m = {
    "rust-core": { label: `Rust core`, color: `#5b8def` },
    "eos-overlay": { label: `EOS overlay`, color: `#e05260` },
    "webview-browser": { label: `Browser`, color: `#a974e0` },
    "webview-gpu": { label: `GPU`, color: `#e8884a` },
    "webview-utility": { label: `Utility`, color: `#3bc4d6` },
    "webview-crashpad": { label: `Crashpad`, color: `#8a8f9a` },
    SHELL: { label: `SHELL`, color: `#4cc38a` },
    Store: { label: `Store`, color: `#e0609a` },
    Fab: { label: `Fab`, color: `#f0a23b` },
    OAuth: { label: `OAuth`, color: `#d9b94a` },
    "Social panel": { label: `Social panel`, color: `#a6d854` },
    Unlabeled: { label: `Unlabeled`, color: `#6c707b` },
  };
function h(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t = (t * 31 + e.charCodeAt(n)) | 0;
  return Math.abs(t) % 360;
}
function g(e) {
  let t = m[e];
  if (t) return t.label;
  if (e.startsWith(`webview-`)) {
    let t = e.slice(8);
    return t.charAt(0).toUpperCase() + t.slice(1);
  }
  return e;
}
function _(e) {
  let t = m[e];
  return t ? t.color : `hsl(${h(e)}, 55%, 60%)`;
}
function v(e) {
  let t = new Set(e),
    n = p.filter((e) => t.has(e)),
    r = [...t].filter((e) => !p.includes(e) && e !== `Unlabeled`).sort(),
    i = t.has(`Unlabeled`) ? [`Unlabeled`] : [];
  return [...n, ...r, ...i];
}
function y(e) {
  return e >= 1e3 ? `${(e / 1e3).toFixed(2)} s` : `${e.toFixed(0)} ms`;
}
function b(e) {
  return e >= 1024 ? `${(e / 1024).toFixed(2)} GB` : `${e.toFixed(0)} MB`;
}
var x = `perf-snapshot-event`,
  S = a((e) => ({
    samples: [],
    pushSample: (t) =>
      e((e) => {
        let n = e.samples.length >= 600 ? e.samples.slice(1) : e.samples.slice();
        return n.push(t), { samples: n };
      }),
    setHistory: (t) => e(() => ({ samples: t.slice(-600) })),
  })),
  C = s(),
  w = 38,
  T = 12,
  E = 4;
function D(e, t, n) {
  return t === `cpu` ? e.cpuPct / n : (e.privateWsMb ?? e.workingSetMb);
}
function O(e, t) {
  return t === `cpu` ? `${e.toFixed(1)}%` : b(e);
}
function k({ samples: e, bandOrder: t, metric: n, windowSeconds: r, cores: i }) {
  let a = (0, f.useRef)(null),
    o = (0, f.useRef)(null),
    s = (0, f.useRef)({ w: 0, h: 0 }),
    [c, l] = (0, f.useState)(null),
    d = (0, f.useMemo)(() => {
      if (e.length === 0) return { visible: [], rows: [], dataMax: 1e-6 };
      let t = e[e.length - 1].wallMs,
        a = r * 1e3,
        o = 0;
      for (let n = e.length - 1; n >= 0; n--)
        if (t - e[n].wallMs > a) {
          o = n + 1;
          break;
        }
      let s = e.slice(o),
        c = 1e-6;
      return {
        visible: s,
        rows: s.map((e) => {
          let t = {},
            r = 0;
          for (let a of e.bands) {
            let e = D(a, n, i);
            (t[a.key] = e), (r += e);
          }
          return r > c && (c = r), t;
        }),
        dataMax: c,
      };
    }, [e, n, r, i]);
  (0, f.useLayoutEffect)(() => {
    let e = o.current,
      t = a.current;
    if (!e || !t) return;
    let n = () => {
        let { w: e, h: n } = s.current;
        if (e === 0 || n === 0) return;
        let r = window.devicePixelRatio || 1;
        (t.width = Math.floor(e * r)),
          (t.height = Math.floor(n * r)),
          (t.style.width = `${e}px`),
          (t.style.height = `${n}px`);
      },
      r = new ResizeObserver((e) => {
        for (let t of e)
          s.current = {
            w: Math.max(1, Math.floor(t.contentRect.width)),
            h: Math.max(1, Math.floor(t.contentRect.height)),
          };
        n(), m();
      });
    r.observe(e);
    let i = null,
      c = () => {
        n(), m(), l();
      };
    function l() {
      i?.removeEventListener(`change`, c),
        (i = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`)),
        i.addEventListener(`change`, c);
    }
    return (
      l(),
      () => {
        r.disconnect(), i?.removeEventListener(`change`, c);
      }
    );
  }, []),
    (0, f.useEffect)(() => {
      m();
    }, [d, t, n]);
  function p() {
    let { w: e, h: t } = s.current,
      n = w,
      i = E,
      a = Math.max(1, e - w),
      o = Math.max(1, t - E - T),
      { visible: c, dataMax: l } = d,
      u = c.length ? c[c.length - 1].wallMs : 0,
      f = r * 1e3,
      p = Math.max(1, o - 3);
    return {
      plotX: n,
      plotY: i,
      plotW: a,
      plotH: o,
      lineSpan: p,
      dataMax: l,
      xFor: (e) => n + a - ((u - e) / f) * a,
      yFor: (e) => i + o - 2 - (e / l) * p,
    };
  }
  function m() {
    let e = a.current;
    if (!e) return;
    let { w: i, h: o } = s.current;
    if (i === 0 || o === 0) return;
    let c = window.devicePixelRatio || 1,
      l = e.getContext(`2d`);
    if (!l) return;
    l.setTransform(c, 0, 0, c, 0, 0), l.clearRect(0, 0, i, o);
    let { plotX: u, plotY: f, plotW: m, plotH: h, dataMax: g, xFor: v, yFor: y } = p(),
      { visible: b, rows: x } = d;
    if (
      ((l.strokeStyle = `#262a35`),
      (l.lineWidth = 1),
      l.beginPath(),
      l.moveTo(u, f + h + 0.5),
      l.lineTo(u + m, f + h + 0.5),
      l.moveTo(u, Math.floor(f + h / 2) + 0.5),
      l.lineTo(u + m, Math.floor(f + h / 2) + 0.5),
      l.moveTo(u + 0.5, f),
      l.lineTo(u + 0.5, f + h),
      l.stroke(),
      (l.fillStyle = `#6c707b`),
      (l.font = `10px -apple-system, Segoe UI, sans-serif`),
      (l.textAlign = `right`),
      (l.textBaseline = `middle`),
      l.fillText(O(g, n), u - 4, f + 5),
      l.fillText(`0`, u - 4, f + h - 2),
      (l.textBaseline = `top`),
      (l.textAlign = `left`),
      l.fillText(`−${r}s`, u, f + h + 2),
      (l.textAlign = `right`),
      l.fillText(`now`, u + m, f + h + 2),
      b.length < 2)
    )
      return;
    l.save(), l.beginPath(), l.rect(u, f, m, h), l.clip();
    let S = Array(b.length).fill(0);
    for (let e of t) {
      l.beginPath();
      for (let t = 0; t < b.length; t++) {
        let n = x[t][e] ?? 0,
          r = v(b[t].wallMs),
          i = y(S[t] + n);
        t === 0 ? l.moveTo(r, i) : l.lineTo(r, i);
      }
      for (let e = b.length - 1; e >= 0; e--) l.lineTo(v(b[e].wallMs), y(S[e]));
      l.closePath(), (l.fillStyle = `${_(e)}cc`), l.fill();
      for (let t = 0; t < b.length; t++) S[t] += x[t][e] ?? 0;
    }
    l.restore();
  }
  function h(e) {
    let { visible: n, rows: r } = d;
    if (n.length < 2) {
      l(null);
      return;
    }
    let a = o.current;
    if (!a) return;
    let s = a.getBoundingClientRect(),
      c = e.clientX - s.left,
      u = e.clientY - s.top,
      { plotY: f, plotH: m, lineSpan: h, dataMax: g, xFor: _ } = p(),
      v = 0,
      y = 1 / 0;
    for (let e = 0; e < n.length; e++) {
      let t = Math.abs(_(n[e].wallMs) - c);
      t < y && ((y = t), (v = e));
    }
    let b = ((f + m - 2 - u) / h) * g;
    if (b < 0) {
      l(null);
      return;
    }
    let x = 0;
    for (let e of t) {
      let t = r[v][e] ?? 0;
      if (t > 0 && b >= x && b < x + t) {
        let t = n[v].bands.find((t) => t.key === e);
        t &&
          l({
            xPx: c,
            yPx: u,
            key: e,
            ramMb: t.privateWsMb ?? t.workingSetMb,
            cpuPct: t.cpuPct / i,
            pidCount: t.pidCount,
          });
        return;
      }
      x += t;
    }
    l(null);
  }
  return (0, C.jsxs)(`div`, {
    ref: o,
    className: u.chartCanvasWrap,
    onMouseMove: h,
    onMouseLeave: () => l(null),
    children: [
      (0, C.jsx)(`canvas`, { ref: a, className: u.chartCanvas }),
      c &&
        (0, C.jsxs)(`div`, {
          className: u.chartTooltip,
          style: { left: Math.min(c.xPx + 10, s.current.w - 130), top: Math.max(2, c.yPx - 46) },
          children: [
            (0, C.jsxs)(`span`, {
              className: u.chartTooltipRole,
              children: [
                (0, C.jsx)(`span`, { className: u.legendSwatch, style: { background: _(c.key) } }),
                g(c.key),
              ],
            }),
            (0, C.jsx)(`span`, { children: O(c.ramMb, `ram`) }),
            (0, C.jsxs)(`span`, { children: [c.cpuPct.toFixed(1), `% CPU`] }),
            (0, C.jsxs)(`span`, {
              children: [c.pidCount, ` `, c.pidCount === 1 ? `process` : `processes`],
            }),
          ],
        }),
    ],
  });
}
function A(e) {
  let t = e.mainWindowBuiltMs,
    n = typeof t == `number` && t >= e.pluginInitMs ? t : e.pluginInitMs;
  return [
    { label: `Process boot`, cumulative: e.logSetupMs, side: `backend` },
    { label: `Log pruning`, cumulative: e.logPruningMs, side: `backend` },
    { label: `Install source`, cumulative: e.installSourceMs, side: `backend` },
    { label: `System info`, cumulative: e.sysinfoMs, side: `backend` },
    { label: `Tracing init`, cumulative: e.tracingInitMs, side: `backend` },
    { label: `Bootstrap`, cumulative: e.bootstrapMs, side: `backend` },
    { label: `Tauri plugins`, cumulative: e.tauriPluginsMs, side: `backend` },
    { label: `Setup callback start`, cumulative: e.pluginInitMs, side: `backend` },
    { label: `Main window + shell`, cumulative: n, side: `backend` },
    { label: `Stores + caches`, cumulative: e.cacheOpenMs, side: `backend` },
    { label: `Setup complete`, cumulative: e.setupCompleteMs, side: `backend` },
  ];
}
function j(e) {
  return [
    [`HTML loaded`, e.htmlLoadedMs],
    [`Window revealed`, e.revealedMs],
    [`Bundle ready`, e.jsParseMs],
    [`React boot`, e.reactRenderMs],
    [`React first commit`, e.reactCommitMs],
    [`FMP (FCP or mount)`, e.fmpMs],
    [`Landing route content`, e.landingContentMs],
  ]
    .filter((e) => typeof e[1] == `number`)
    .map(([e, t]) => ({ label: e, cumulative: t, side: `frontend` }))
    .sort((e, t) => e.cumulative - t.cumulative);
}
function M({ onTotalChange: e } = {}) {
  let [t, n] = (0, f.useState)(null),
    r = (0, f.useRef)(null);
  (0, f.useEffect)(() => {
    let e = !1,
      t = async () => {
        try {
          let t = await c(`get_startup_info`);
          if (e) return;
          (r.current = t), n(t);
        } catch (e) {
          console.warn(`[perfmon] get_startup_info failed:`, e);
        }
      };
    t();
    let i = 0,
      a = window.setInterval(() => {
        if (((i += 1), i >= 60)) {
          window.clearInterval(a);
          return;
        }
        let e = r.current;
        e && e.setupCompleteMs > e.bootstrapMs && e.fmpMs !== null && e.landingContentMs !== null
          ? window.clearInterval(a)
          : t();
      }, 1e3);
    return () => {
      (e = !0), window.clearInterval(a);
    };
  }, []);
  let i = t ? [...A(t), ...j(t)] : [],
    a = i.length > 0 ? i.reduce((e, t) => Math.max(e, t.cumulative), 0) : null;
  if (
    ((0, f.useEffect)(() => {
      e?.(a);
    }, [a, e]),
    !t)
  )
    return (0, C.jsx)(`div`, { className: u.empty, children: `Loading startup timings…` });
  let o = Math.max(a ?? 1, 1);
  return (0, C.jsx)(`div`, {
    className: u.waterfall,
    children: i.map((e, t) => {
      let n = t === 0 ? 0 : i[t - 1].cumulative,
        r = Math.max(0, e.cumulative - n),
        a = (n / o) * 100,
        s = Math.max(0.5, (r / o) * 100),
        c = e.side === `frontend` && (t === 0 || i[t - 1].side === `backend`);
      return (0, C.jsxs)(
        `div`,
        {
          className: `${u.waterfallRow} ${c ? u.waterfallHandoff : ``}`,
          title: `${e.label}: ${y(r)} (cumulative ${y(e.cumulative)})`,
          children: [
            (0, C.jsxs)(`div`, {
              className: u.waterfallTrack,
              children: [
                (0, C.jsx)(`div`, { className: u.waterfallBarPrev, style: { width: `${a}%` } }),
                (0, C.jsx)(`div`, {
                  className: `${u.waterfallBarDelta} ${e.side === `frontend` ? u.waterfallBarDeltaFrontend : ``}`,
                  style: { left: `${a}%`, width: `${s}%` },
                }),
              ],
            }),
            (0, C.jsx)(`span`, { className: u.waterfallLabel, children: e.label }),
            (0, C.jsxs)(`span`, { className: u.waterfallValue, children: [`+`, y(r)] }),
          ],
        },
        e.label,
      );
    }),
  });
}
var N = 0;
function P(e) {
  return { wallMs: e.wallMs, bands: e.bands, cpuCount: e.system.cpuCount };
}
function F() {
  let e = S((e) => e.pushSample),
    t = S((e) => e.setHistory);
  (0, f.useEffect)(() => {
    let n = ++N,
      r = null,
      i = !1;
    return (
      (async () => {
        try {
          await c(`perf_monitor_set`, { enabled: !0 });
        } catch (e) {
          console.warn(`[perfmon] perf_monitor_start failed:`, e);
        }
        try {
          let e = await c(`perf_monitor_get_history`);
          i || t(e.map(P));
        } catch (e) {
          console.warn(`[perfmon] perf_monitor_get_history failed:`, e);
        }
        try {
          let t = await o(x, (t) => {
            let n = t.payload,
              r = Array.isArray(n) ? n[0] : n;
            r && e(P(r));
          });
          i ? t() : (r = t);
        } catch (e) {
          console.error(`[perfmon] Failed to subscribe to perf snapshots:`, e);
        }
      })(),
      () => {
        (i = !0),
          r?.(),
          setTimeout(() => {
            N === n &&
              c(`perf_monitor_set`, { enabled: !1 }).catch((e) => {
                console.warn(`[perfmon] perf_monitor_stop failed:`, e);
              });
          }, 0);
      }
    );
  }, [e, t]);
}
function I(e) {
  return (0, C.jsxs)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: `0 0 24 24`,
    fill: `none`,
    "aria-hidden": `true`,
    ...e,
    children: [
      (0, C.jsx)(`rect`, {
        x: `3`,
        y: `5`,
        width: `13`,
        height: `3.2`,
        rx: `1.4`,
        fill: `currentColor`,
      }),
      (0, C.jsx)(`rect`, {
        x: `6`,
        y: `10.4`,
        width: `13`,
        height: `3.2`,
        rx: `1.4`,
        fill: `currentColor`,
      }),
      (0, C.jsx)(`rect`, {
        x: `9`,
        y: `15.8`,
        width: `12`,
        height: `3.2`,
        rx: `1.4`,
        fill: `currentColor`,
      }),
    ],
  });
}
function L({ title: e, view: i, onSetView: a, onClose: o }) {
  return (0, C.jsxs)(`div`, {
    className: u.panelHeader,
    children: [
      (0, C.jsx)(`span`, { className: u.panelTitle, children: e }),
      (0, C.jsxs)(`div`, {
        className: u.panelHeaderActions,
        children: [
          (0, C.jsx)(`button`, {
            type: `button`,
            className: u.headerToggle,
            "data-active": i === `resources` || void 0,
            onClick: () => a(`resources`),
            "aria-label": `Show resources (RAM and CPU)`,
            "aria-pressed": i === `resources`,
            title: `Resources (RAM + CPU)`,
            children: (0, C.jsx)(n, { width: 14, height: 14 }),
          }),
          (0, C.jsx)(`button`, {
            type: `button`,
            className: u.headerToggle,
            "data-active": i === `waterfall` || void 0,
            onClick: () => a(`waterfall`),
            "aria-label": `Show startup waterfall`,
            "aria-pressed": i === `waterfall`,
            title: `Startup waterfall`,
            children: (0, C.jsx)(I, { width: 14, height: 14 }),
          }),
          (0, C.jsx)(t, {
            variant: `ghost`,
            size: `sm`,
            onClick: o,
            "aria-label": `Close performance overlay`,
            children: (0, C.jsx)(r, { width: 14, height: 14 }),
          }),
        ],
      }),
    ],
  });
}
function R({ keys: e }) {
  return e.length === 0
    ? null
    : (0, C.jsx)(`div`, {
        className: u.legend,
        children: e.map((e) =>
          (0, C.jsxs)(
            `span`,
            {
              className: u.legendItem,
              children: [
                (0, C.jsx)(`span`, { className: u.legendSwatch, style: { background: _(e) } }),
                g(e),
              ],
            },
            e,
          ),
        ),
      });
}
function z(e) {
  let t = new Set();
  for (let n of e) for (let e of n.bands) t.add(e.key);
  return v(t);
}
function B(e) {
  return e ? e.bands.reduce((e, t) => e + (t.privateWsMb ?? t.workingSetMb), 0) : 0;
}
function V(e) {
  return Math.max(1, e?.cpuCount ?? 1);
}
function H(e) {
  return e ? e.bands.reduce((e, t) => e + t.cpuPct, 0) / V(e) : 0;
}
function U() {
  F();
  let e = S((e) => e.samples),
    t = (0, f.useMemo)(() => z(e), [e]),
    n = e[e.length - 1],
    r = V(n);
  return e.length < 2
    ? (0, C.jsx)(`div`, { className: u.empty, children: `Collecting samples…` })
    : (0, C.jsxs)(`div`, {
        className: u.panelBody,
        children: [
          (0, C.jsxs)(`div`, {
            className: u.chartBlock,
            children: [
              (0, C.jsxs)(`div`, {
                className: u.chartCaption,
                children: [
                  (0, C.jsx)(`span`, { children: `RAM (private working set)` }),
                  (0, C.jsx)(`span`, { className: u.chartCaptionValue, children: b(B(n)) }),
                ],
              }),
              (0, C.jsx)(k, {
                samples: e,
                bandOrder: t,
                metric: `ram`,
                windowSeconds: 60,
                cores: r,
              }),
            ],
          }),
          (0, C.jsxs)(`div`, {
            className: u.chartBlock,
            children: [
              (0, C.jsxs)(`div`, {
                className: u.chartCaption,
                children: [
                  (0, C.jsxs)(`span`, { children: [`CPU (share of `, r, ` cores)`] }),
                  (0, C.jsxs)(`span`, {
                    className: u.chartCaptionValue,
                    children: [H(n).toFixed(1), `%`],
                  }),
                ],
              }),
              (0, C.jsx)(k, {
                samples: e,
                bandOrder: t,
                metric: `cpu`,
                windowSeconds: 60,
                cores: r,
              }),
            ],
          }),
          (0, C.jsx)(R, { keys: t }),
        ],
      });
}
function W() {
  let e = d((e) => e.view),
    t = d((e) => e.setView),
    n = d((e) => e.close),
    r = (0, f.useRef)(null),
    [i, a] = (0, f.useState)(null);
  l(`perfmon`, r, { active: !0 });
  let o =
    e === `waterfall`
      ? i === null
        ? `Startup waterfall`
        : `Startup waterfall (${y(i)})`
      : `Resources`;
  return (0, C.jsx)(`div`, {
    className: u.overlay,
    children: (0, C.jsxs)(`div`, {
      ref: r,
      className: `${u.panel} ${u.perfPanel}`,
      children: [
        (0, C.jsx)(L, { title: o, view: e, onSetView: t, onClose: n }),
        e === `resources` ? (0, C.jsx)(U, {}) : (0, C.jsx)(M, { onTotalChange: a }),
      ],
    }),
  });
}
function G() {
  return d((e) => e.open) ? (0, C.jsx)(W, {}) : null;
}
export { G as PerfOverlay };
//# sourceMappingURL=PerfOverlay.js.map
