import { r as e } from "./rolldown-runtime.js";
import { st as t, wr as n, xi as r, xr as i } from "./main.js";
import { A as a, M as o, O as s, P as c, R as l, b as u, c as d } from "./eds.js";
import { Dt as f, L as p, zt as m } from "./icons.js";
import { i as h } from "./SettingsModal.js";
import { C as g, S as _, n as v } from "./global.js";
import { B as y } from "./EdsViewModeSelect.js";
import { et as b, pt as x } from "./notificationStore.js";
import { n as S } from "./bindings.js";
import { n as C } from "./unwrapResult.js";
import { n as w, t as T } from "./useFeedbackHistory.js";
var E = e(g(), 1),
  D = { body: `OFIN1BJT` },
  O = _();
function k({ isOpen: e, pending: t, onCancel: n, onConfirm: r }) {
  let { t: i } = y([`feedback`, `common`]),
    a = (0, E.useId)(),
    s = (0, E.useRef)(null);
  return (
    (0, E.useEffect)(() => {
      t && s.current?.focus();
    }, [t]),
    (0, O.jsx)(u, {
      isOpen: e,
      onClose: () => {
        t || n();
      },
      title: i(`history.clearConfirmTitle`),
      showCloseButton: !1,
      "aria-describedby": a,
      "data-testid": v.feedbackHistory.clearDialog,
      variant: `v2`,
      titleGap: `sm`,
      size: `w472`,
      footer: (0, O.jsxs)(o, {
        children: [
          (0, O.jsx)(c, {
            type: `button`,
            variant: `secondary`,
            disabled: t,
            onClick: n,
            "data-testid": v.feedbackHistory.clearCancel,
            children: i(`common:actions.cancel`),
          }),
          (0, O.jsx)(c, {
            type: `button`,
            variant: `danger`,
            loading: t,
            onClick: r,
            ref: s,
            "data-testid": v.feedbackHistory.clearConfirm,
            children: i(`history.clearConfirmAction`),
          }),
        ],
      }),
      children: (0, O.jsx)(l, {
        as: `p`,
        variant: `body-md`,
        color: `secondary`,
        id: a,
        className: D.body,
        children: i(`history.clearConfirmBody`),
      }),
    })
  );
}
var A = {
  body: `mw3lQRuH`,
  help: `dfT1ZKbx`,
  empty: `XAzZ-0Nr`,
  scroll: `gxKBhR7t`,
  error: `S5VjMMc6`,
  actions: `t5moUb-D`,
  codeLine: `ZYA-B-CB`,
  code: `S1t20Unj`,
  row: `KvJJaJUS`,
  meta: `-Q6j3-pd`,
  feedback: `D20xC5AP`,
  description: `_619aqS3p`,
  clamped: `Q42-Ap-g`,
  listHeader: `SoZtLqUf`,
  clear: `_41ZhtjWa`,
  emptyState: `H9n-tUfK`,
  focusTarget: `pD97lCK0`,
};
function j(e, t) {
  let [n, r] = (0, E.useState)(!1);
  return (
    (0, E.useLayoutEffect)(() => {
      if (!e || !t) return;
      let n = () => r(e.scrollHeight > e.clientHeight);
      if ((n(), typeof ResizeObserver > `u`)) return;
      let i = new ResizeObserver(n);
      return i.observe(e), () => i.disconnect();
    }, [e, t]),
    n
  );
}
function M(e) {
  let t = x();
  return b({
    mutationFn: async () => {
      C(await S.clearFeedbackHistory());
    },
    networkMode: `always`,
    onSuccess: () => (e?.(), t.invalidateQueries({ queryKey: T })),
  });
}
function N({ ready: e, isError: t, isEmpty: n, dataUpdatedAt: r, errorUpdatedAt: i }) {
  let a = (0, E.useRef)(null),
    o = (0, E.useRef)(null),
    s = (0, E.useRef)(null),
    [c, l] = (0, E.useState)(!1);
  return (
    (0, E.useEffect)(() => {
      let c = s.current;
      c === null ||
        (r < c && i < c) ||
        ((e || t) &&
          ((s.current = null), t ? (l(!0), o.current?.focus()) : n && a.current?.focus()));
    }, [r, i, e, t, n]),
    (0, E.useEffect)(() => {
      t || l(!1);
    }, [t]),
    {
      emptyState: a,
      loadError: o,
      staleAfterClear: c,
      markCleared: (0, E.useCallback)(() => {
        s.current = Date.now();
      }, []),
    }
  );
}
function P(e, n) {
  return t(e, n) ?? e;
}
function F({ onClose: e, embedded: t = !1 }) {
  let n = r(),
    i = (0, E.useRef)(n);
  return (
    (0, E.useEffect)(() => {
      i.current && !n && e(), (i.current = n);
    }, [n, e]),
    n ? (0, O.jsx)(I, { onClose: e, embedded: t }) : null
  );
}
function I({ onClose: e, embedded: t = !1 }) {
  let { t: n } = y([`feedback`, `common`]),
    {
      data: r,
      isPending: i,
      isFetching: o,
      isError: s,
      isFetchedAfterMount: l,
      dataUpdatedAt: u,
      errorUpdatedAt: d,
    } = w(),
    [f, m] = (0, E.useState)(null),
    g = i || (o && !l),
    _ = !g && !s && r !== void 0,
    b = _ && r.length === 0,
    {
      emptyState: x,
      loadError: S,
      staleAfterClear: C,
      markCleared: T,
    } = N({ ready: _, isError: s, isEmpty: b, dataUpdatedAt: u, errorUpdatedAt: d }),
    D = !g && !C && r !== void 0 && r.length > 0,
    k = (0, E.useCallback)((e) => {
      let t = navigator.clipboard;
      t
        ? t.writeText(e).then(
            () => m({ code: e, ok: !0 }),
            () => m({ code: e, ok: !1 }),
          )
        : m({ code: e, ok: !1 });
    }, []);
  return (0, O.jsxs)(`div`, {
    className: A.body,
    "data-testid": v.feedbackHistory.root,
    children: [
      g &&
        (0, O.jsx)(`p`, {
          className: A.empty,
          "data-testid": v.feedbackHistory.loading,
          children: n(`common:states.loading`),
        }),
      s &&
        (0, O.jsx)(`p`, {
          ref: S,
          tabIndex: -1,
          className: `${A.error} ${A.focusTarget}`,
          role: `alert`,
          "data-testid": v.feedbackHistory.loadError,
          children: n(`history.loadFailed`),
        }),
      b &&
        (0, O.jsx)(`div`, {
          ref: x,
          tabIndex: -1,
          className: A.emptyState,
          "data-testid": v.feedbackHistory.empty,
          children: (0, O.jsx)(a, {
            icon: (0, O.jsx)(p, { width: 32, height: 32 }),
            title: n(`history.emptyTitle`),
            description: n(`history.emptyDescription`),
          }),
        }),
      D &&
        (0, O.jsxs)(O.Fragment, {
          children: [
            (0, O.jsxs)(`div`, {
              className: A.listHeader,
              children: [
                !t && (0, O.jsx)(`p`, { className: A.help, children: n(`history.help`) }),
                (0, O.jsx)(z, { onCleared: T }),
              ],
            }),
            (0, O.jsx)(`div`, {
              className: t ? void 0 : A.scroll,
              children: (0, O.jsx)(h, {
                children: r.map((e) =>
                  (0, O.jsx)(
                    L,
                    { entry: e, copied: f?.code === e.code && f.ok, onCopy: k },
                    e.code,
                  ),
                ),
              }),
            }),
          ],
        }),
      f?.ok === !1 &&
        (0, O.jsx)(`p`, {
          className: A.error,
          role: `alert`,
          "data-testid": v.feedbackHistory.copyFailed,
          children: n(`history.copyFailed`, { code: f.code }),
        }),
      !t &&
        (0, O.jsx)(`div`, {
          className: A.actions,
          children: (0, O.jsx)(c, { variant: `primary`, onClick: e, children: n(`success.done`) }),
        }),
    ],
  });
}
function L({ entry: e, copied: t, onCopy: r }) {
  let { t: a, i18n: o } = y(`feedback`),
    c = (0, E.useId)(),
    u = a(t ? `success.copied` : `success.copy`);
  return (0, O.jsxs)(`div`, {
    className: A.row,
    "data-testid": v.feedbackHistory.row,
    children: [
      (0, O.jsxs)(`div`, {
        className: A.meta,
        children: [
          (0, O.jsxs)(`span`, {
            className: A.codeLine,
            children: [
              (0, O.jsx)(l, {
                as: `span`,
                variant: `ui-md`,
                color: `primary`,
                id: c,
                className: A.code,
                children: (0, O.jsx)(n, { dir: `ltr`, children: i(e.code) }),
              }),
              (0, O.jsx)(d, {
                content: u,
                placement: `top`,
                children: (0, O.jsx)(s, {
                  size: `sm`,
                  icon: t
                    ? (0, O.jsx)(m, { width: 14, height: 14 })
                    : (0, O.jsx)(f, { width: 14, height: 14 }),
                  onClick: () => r(e.code),
                  "aria-label": u,
                  "aria-describedby": c,
                  "data-testid": v.feedbackHistory.copy,
                }),
              }),
            ],
          }),
          (0, O.jsx)(l, {
            as: `span`,
            variant: `ui-sm`,
            color: `secondary`,
            children: P(e.submittedAt, o.language),
          }),
        ],
      }),
      (0, O.jsx)(`div`, {
        className: A.feedback,
        children: e.description?.trim() ? (0, O.jsx)(R, { text: e.description }) : null,
      }),
    ],
  });
}
function R({ text: e }) {
  let { t } = y(`feedback`),
    [n, r] = (0, E.useState)(!1),
    [i, a] = (0, E.useState)(null),
    o = j(i, !n),
    s = (0, E.useId)();
  return (0, O.jsxs)(O.Fragment, {
    children: [
      (0, O.jsx)(`span`, {
        ref: a,
        id: s,
        dir: `auto`,
        className: n ? A.description : `${A.description} ${A.clamped}`,
        "data-testid": v.feedbackHistory.description,
        "data-expanded": n,
        children: e,
      }),
      (o || n) &&
        (0, O.jsx)(c, {
          variant: `ghost`,
          size: `sm`,
          "aria-expanded": n,
          "aria-controls": s,
          onClick: () => r((e) => !e),
          "data-testid": v.feedbackHistory.descriptionToggle,
          children: t(n ? `history.showLess` : `history.showMore`),
        }),
    ],
  });
}
function z({ onCleared: e }) {
  let { t } = y(`feedback`),
    [n, r] = (0, E.useState)(!1),
    i = (0, E.useCallback)(() => r(!1), []),
    a = M(() => {
      e(), i();
    });
  return (0, O.jsxs)(`div`, {
    className: A.clear,
    children: [
      (0, O.jsx)(c, {
        variant: `secondary`,
        size: `md`,
        onClick: (e) => {
          e.currentTarget.focus(), a.reset(), r(!0);
        },
        "data-testid": v.feedbackHistory.clear,
        children: t(`history.clear`),
      }),
      a.isError &&
        !n &&
        (0, O.jsx)(`p`, {
          className: A.error,
          role: `alert`,
          "data-testid": v.feedbackHistory.clearFailed,
          children: t(`history.clearFailed`),
        }),
      (0, O.jsx)(k, {
        isOpen: n,
        pending: a.isPending,
        onCancel: i,
        onConfirm: () => a.mutate(void 0, { onError: i }),
      }),
    ],
  });
}
export { F as default };
//# sourceMappingURL=settingsPaneFeedbackHistory.js.map
