import { r as e } from "./rolldown-runtime.js";
import { B as t } from "./EdsViewModeSelect.js";
import { C as n, S as r, n as i } from "./global.js";
import { _ as a, a as o, d as s, f as c, i as l, l as u, p as d, u as f } from "./SettingsModal.js";
import { I as p, M as m, P as h, R as g, b as _, d as v, j as y } from "./eds.js";
import { ot as b, wt as x } from "./icons.js";
import { n as S } from "./ContextMenu.js";
import { d as C } from "./notificationStore.js";
import { t as w } from "./GameCover.js";
import { a as T, n as E } from "./useControllerSettingsGate.js";
var D = e(n(), 1),
  O = r(),
  k = {
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: 2.4,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
  };
function A(e) {
  return (0, O.jsxs)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: `0 0 48 48`,
    "aria-hidden": `true`,
    ...k,
    ...e,
    children: [
      (0, O.jsx)(`path`, {
        d: `M15 11C11.5 11 8.6 13.2 7.6 16.6L3.6 31.5C2.5 35.6 5.5 39.5 9.7 39.5C12 39.5 13.9 38.3 15 36.4L17.6 32H30.4L33 36.4C34.1 38.3 36 39.5 38.3 39.5C42.5 39.5 45.5 35.6 44.4 31.5L40.4 16.6C39.4 13.2 36.5 11 33 11Z`,
      }),
      (0, O.jsx)(`circle`, { cx: `14.5`, cy: `19.5`, r: `3.6` }),
      (0, O.jsx)(`path`, { d: `M19.5 24V30M16.5 27H22.5` }),
      (0, O.jsx)(`circle`, { cx: `28.5`, cy: `27`, r: `3.6` }),
      (0, O.jsx)(`circle`, { cx: `24`, cy: `16.2`, r: `2`, strokeWidth: 2 }),
      (0, O.jsxs)(`g`, {
        fill: `currentColor`,
        stroke: `none`,
        children: [
          (0, O.jsx)(`circle`, { cx: `33.5`, cy: `16.2`, r: `1.7` }),
          (0, O.jsx)(`circle`, { cx: `37`, cy: `19.6`, r: `1.7` }),
          (0, O.jsx)(`circle`, { cx: `33.5`, cy: `23`, r: `1.7` }),
          (0, O.jsx)(`circle`, { cx: `30`, cy: `19.6`, r: `1.7` }),
        ],
      }),
    ],
  });
}
function j(e) {
  return (0, O.jsxs)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: `0 0 48 48`,
    "aria-hidden": `true`,
    ...k,
    ...e,
    children: [
      (0, O.jsx)(`path`, {
        d: `M9.5 12.5H38.5C41.2 12.5 43.3 14.4 43.8 17L46.2 32.6C46.9 36.8 44 40.5 40.1 40.5C37.9 40.5 36.1 39.3 35.1 37.4L32.8 32.5H15.2L12.9 37.4C11.9 39.3 10.1 40.5 7.9 40.5C4 40.5 1.1 36.8 1.8 32.6L4.2 17C4.7 14.4 6.8 12.5 9.5 12.5Z`,
      }),
      (0, O.jsx)(`rect`, { x: `17`, y: `12.5`, width: `14`, height: `8.5`, rx: `1.5` }),
      (0, O.jsx)(`path`, { d: `M10.5 17.6V23.4M7.6 20.5H13.4` }),
      (0, O.jsx)(`circle`, { cx: `17.5`, cy: `28`, r: `3.4` }),
      (0, O.jsx)(`circle`, { cx: `30.5`, cy: `28`, r: `3.4` }),
      (0, O.jsxs)(`g`, {
        fill: `currentColor`,
        stroke: `none`,
        children: [
          (0, O.jsx)(`circle`, { cx: `37.5`, cy: `17.4`, r: `1.6` }),
          (0, O.jsx)(`circle`, { cx: `40.6`, cy: `20.5`, r: `1.6` }),
          (0, O.jsx)(`circle`, { cx: `37.5`, cy: `23.6`, r: `1.6` }),
          (0, O.jsx)(`circle`, { cx: `34.4`, cy: `20.5`, r: `1.6` }),
        ],
      }),
    ],
  });
}
var M = `M11 12C14 11 34 11 37 12C40.4 13 42.5 15.4 43.4 18.6L46 31.8C46.9 36.4 44 40.5 40 40.5C37.6 40.5 35.7 39.1 34.7 37L32.6 32.8H15.4L13.3 37C12.3 39.1 10.4 40.5 8 40.5C4 40.5 1.1 36.4 2 31.8L4.6 18.6C5.5 15.4 7.6 13 11 12Z`,
  N = `M17 12.2H31C33.4 18 34.6 25.5 32.4 32.6H15.6C13.4 25.5 14.6 18 17 12.2Z`;
function P(e) {
  return (0, O.jsxs)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: `0 0 48 48`,
    "aria-hidden": `true`,
    ...k,
    ...e,
    children: [
      (0, O.jsx)(`path`, {
        d: `${M}${N}`,
        fill: `currentColor`,
        fillOpacity: 0.38,
        fillRule: `evenodd`,
        stroke: `none`,
      }),
      (0, O.jsx)(`path`, { d: M }),
      (0, O.jsx)(`path`, {
        d: `M17.2 11.6H30.8L30.1 20C30 21 29.2 21.8 28.2 21.8H19.8C18.8 21.8 18 21 17.9 20Z`,
      }),
      (0, O.jsx)(`path`, { d: `M9.8 18.2V23.8M7 21H12.6` }),
      (0, O.jsx)(`circle`, { cx: `18.2`, cy: `28.2`, r: `3.3` }),
      (0, O.jsx)(`circle`, { cx: `29.8`, cy: `28.2`, r: `3.3` }),
      (0, O.jsxs)(`g`, {
        fill: `currentColor`,
        stroke: `none`,
        children: [
          (0, O.jsx)(`circle`, { cx: `38.2`, cy: `18.2`, r: `1.5` }),
          (0, O.jsx)(`circle`, { cx: `41`, cy: `21`, r: `1.5` }),
          (0, O.jsx)(`circle`, { cx: `38.2`, cy: `23.8`, r: `1.5` }),
          (0, O.jsx)(`circle`, { cx: `35.4`, cy: `21`, r: `1.5` }),
        ],
      }),
    ],
  });
}
var F = { dualsense: P, dualshock: j, xbox: A, generic: b };
function I({ kind: e, ...t }) {
  let n = F[e];
  return (0, O.jsx)(n, { ...t });
}
var L = {
  group: `Q8c65Ooc`,
  rows: `_0-QOxhm9`,
  leadBox: `_0CwHHfSu`,
  moreButton: `KERENfdk`,
  renameRow: `_16xBZpOc`,
  renameLead: `_7nZwxU3N`,
  renameField: `kz7nV0KR`,
  renameControl: `AVNAhfWP`,
};
function R(e) {
  switch (e.controllerType) {
    case `xbox`:
    case `xbox_style`:
      return `xbox`;
    case `dualsense`:
      return `dualsense`;
    case `dualshock`:
      return `dualshock`;
    default:
      return `generic`;
  }
}
var z = {
    calibrated: `connected.statuses.calibrated`,
    "needs-recalibrating": `connected.statuses.needsRecalibrating`,
    "not-calibrated": `connected.statuses.notCalibrated`,
  },
  B = `rename`,
  V = `recalibrate`;
function H({ onCalibrate: e, onTest: n }) {
  let { t: r } = t(`controllerPane`),
    { data: a, isError: s } = c(),
    [l, u] = (0, D.useState)(null),
    d = i.controllerSettings.pane,
    f = a?.devices ?? [],
    m = s || a?.listFailed === !0;
  return (0, O.jsxs)(`div`, {
    className: L.group,
    "data-testid": d.connected.root,
    children: [
      (0, O.jsx)(o, {
        id: `controller-connected`,
        label: r(`connected.heading`),
        description: r(`connected.description`),
      }),
      m
        ? (0, O.jsx)(p, {
            status: `warning`,
            title: r(`connected.error`),
            role: `alert`,
            "data-testid": d.connected.error,
          })
        : a && f.length === 0
          ? (0, O.jsx)(p, {
              status: `info`,
              title: r(`connected.empty`),
              "data-testid": d.connected.empty,
            })
          : (0, O.jsx)(`div`, {
              className: L.rows,
              children: f.map((t, r) =>
                (0, O.jsxs)(
                  D.Fragment,
                  {
                    children: [
                      r > 0 && (0, O.jsx)(y, {}),
                      l === t.identity
                        ? (0, O.jsx)(K, {
                            device: t,
                            onDone: () => {
                              u(null),
                                requestAnimationFrame(() =>
                                  document
                                    .querySelector(
                                      `[data-testid="${d.row.more}"][data-identity="${CSS.escape(t.identity)}"]`,
                                    )
                                    ?.focus({ preventScroll: !0 }),
                                );
                            },
                          })
                        : (0, O.jsx)(W, {
                            device: t,
                            onCalibrate: () => e(t),
                            onTest: () => n(t),
                            onRename: () => u(t.identity),
                          }),
                    ],
                  },
                  t.identity,
                ),
              ),
            }),
    ],
  });
}
function U({ device: e }) {
  return (0, O.jsx)(`span`, {
    className: L.leadBox,
    children: (0, O.jsx)(I, { kind: R(e), width: 24, height: 24 }),
  });
}
function W({ device: e, onCalibrate: n, onTest: r, onRename: a }) {
  let { t: c } = t(`controllerPane`),
    l = i.controllerSettings.pane,
    d = s(e),
    p = u(e, c),
    m = c(`connected.rowDescription`, {
      status: c(z[d]),
      kind: c(`connected.kinds.${f(e)}`),
      connection: c(`connected.connections.${e.connection}`),
    });
  return (0, O.jsx)(o, {
    label: p,
    truncateLabel: !0,
    leading: (0, O.jsx)(U, { device: e }),
    description: m,
    info: d === `needs-recalibrating` ? c(`connected.needsRecalibratingInfo`) : void 0,
    "data-testid": l.connected.row,
    "data-kind": e.kind,
    "data-connection": e.connection,
    "data-status": d,
    "data-identity": e.identity,
    "data-device-icon": R(e),
    children:
      d === `calibrated`
        ? (0, O.jsxs)(O.Fragment, {
            children: [
              (0, O.jsx)(h, {
                variant: `secondary`,
                onClick: r,
                "aria-label": c(`connected.testLabel`, { name: p }),
                "data-testid": l.row.test,
                "data-identity": e.identity,
                children: c(`connected.test`),
              }),
              (0, O.jsx)(G, { device: e, name: p, onRename: a, onRecalibrate: n }),
            ],
          })
        : (0, O.jsx)(h, {
            variant: `secondary`,
            onClick: n,
            "aria-label": c(`connected.calibrateLabel`, { name: p }),
            "data-testid": l.row.calibrate,
            "data-identity": e.identity,
            children: c(`connected.calibrate`),
          }),
  });
}
function G({ device: e, name: n, onRename: r, onRecalibrate: a }) {
  let { t: o } = t(`controllerPane`),
    s = i.controllerSettings.pane.row,
    c = (0, D.useRef)(null),
    l = (0, D.useId)(),
    [u, d] = (0, D.useState)(null);
  return (0, O.jsxs)(O.Fragment, {
    children: [
      (0, O.jsx)(h, {
        ref: c,
        variant: `secondary`,
        className: L.moreButton,
        onClick: () => {
          let e = c.current?.getBoundingClientRect();
          e && d({ x: e.right, y: e.bottom + 8 });
        },
        "aria-label": o(`connected.moreLabel`, { name: n }),
        "aria-haspopup": `menu`,
        "aria-expanded": u !== null,
        "aria-controls": u ? l : void 0,
        "data-testid": s.more,
        "data-identity": e.identity,
        children: (0, O.jsx)(x, { width: 20, height: 20 }),
      }),
      u &&
        (0, O.jsx)(S, {
          id: l,
          items: [
            { label: o(`connected.rename`), action: B },
            { label: o(`connected.recalibrate`), action: V },
          ],
          position: u,
          align: `end`,
          ariaLabel: o(`connected.moreLabel`, { name: n }),
          onAction: (e) => (e === B ? r() : a()),
          onClose: () => {
            d(null), c.current?.focus({ preventScroll: !0 });
          },
        }),
    ],
  });
}
function K({ device: e, onDone: n }) {
  let { t: r } = t(`controllerPane`),
    a = i.controllerSettings.pane.rename,
    o = d(),
    c = u(e, r),
    [l, f] = (0, D.useState)(c),
    p = l.trim(),
    m = p.length > 0 && p !== c,
    g = m && !o.isPending,
    _ = () => {
      g &&
        o.mutate(
          { identity: e.identity, name: p },
          { onSuccess: n, onError: () => C.getState().addToast(r(`rename.error`), `error`) },
        );
    };
  return (0, O.jsxs)(`div`, {
    className: L.renameRow,
    "data-testid": i.controllerSettings.pane.connected.row,
    "data-status": s(e),
    "data-identity": e.identity,
    "data-renaming": `true`,
    children: [
      (0, O.jsxs)(`span`, {
        className: L.renameLead,
        children: [
          (0, O.jsx)(U, { device: e }),
          (0, O.jsx)(v, {
            className: L.renameField,
            value: l,
            onChange: f,
            maxLength: 64,
            error: o.isError,
            "aria-label": r(`rename.label`, { name: c }),
            autoFocus: !0,
            onFocus: (e) => {
              let t = e.currentTarget.value.length;
              e.currentTarget.setSelectionRange(t, t);
            },
            onKeyDown: (e) => {
              e.nativeEvent.isComposing ||
                (e.key === `Enter`
                  ? (e.preventDefault(), _())
                  : e.key === `Escape` && (e.preventDefault(), o.isPending || n()));
            },
            "data-testid": a.input,
          }),
        ],
      }),
      (0, O.jsxs)(`span`, {
        className: L.renameControl,
        children: [
          (0, O.jsx)(h, {
            variant: `secondary`,
            onClick: n,
            disabled: o.isPending,
            "data-testid": a.cancel,
            children: r(`rename.cancel`),
          }),
          (0, O.jsx)(h, {
            variant: `primary`,
            disabled: !m,
            loading: o.isPending,
            onClick: _,
            "data-testid": a.save,
            children: r(`rename.save`),
          }),
        ],
      }),
    ],
  });
}
function q({ onOpenGame: e }) {
  let { t: n } = t(`controllerPane`),
    { file: r, editAsync: s, projectionFailed: c } = a(null),
    [l, u] = (0, D.useState)(null),
    [d, f] = (0, D.useState)(!1),
    [m, g] = (0, D.useState)(!1),
    _ = i.controllerSettings,
    v = T(),
    b = Object.entries(r?.games ?? {})
      .filter(([e]) => v.feature !== `player` || E(v, e))
      .sort(([, e], [, t]) => (e?.displayName ?? ``).localeCompare(t?.displayName ?? ``)),
    x = () => {
      u(null), g(!1);
    },
    S = async () => {
      if (l && !d) {
        f(!0), g(!1);
        try {
          await s({ action: `removeGame`, productId: l.productId }), u(null);
        } catch {
          g(!0);
        } finally {
          f(!1);
        }
      }
    };
  return (0, O.jsxs)(`div`, {
    className: L.group,
    "data-testid": _.gamesSection,
    children: [
      (0, O.jsx)(o, {
        id: `controller-games`,
        label: n(`games.heading`),
        description: n(`games.description`),
      }),
      c &&
        (0, O.jsx)(p, {
          status: `warning`,
          title: n(`games.projectionFailed`),
          role: `status`,
          "data-testid": _.gamesProjectionFailed,
          children: null,
        }),
      r && b.length === 0
        ? (0, O.jsx)(p, { status: `info`, title: n(`games.empty`), "data-testid": _.gamesEmpty })
        : (0, O.jsx)(`div`, {
            className: L.rows,
            children: b.map(([t, r], i) => {
              let a = r?.appNames[0] ?? ``,
                s = r?.displayName || a || t;
              return (0, O.jsxs)(
                D.Fragment,
                {
                  children: [
                    i > 0 && (0, O.jsx)(y, {}),
                    (0, O.jsxs)(o, {
                      label: s,
                      truncateLabel: !0,
                      leading: (0, O.jsx)(w, { appName: a }),
                      "data-app-name": a,
                      "data-product-id": t,
                      children: [
                        (0, O.jsx)(h, {
                          variant: `secondary`,
                          "aria-label": n(`games.openLabel`, { game: s }),
                          disabled: !a,
                          onClick: () =>
                            e({
                              appName: a,
                              productId: t,
                              displayName: s,
                              surface: `settings_list`,
                            }),
                          "data-testid": _.gameOpen,
                          "data-app-name": a,
                          "data-app-names": r?.appNames.join(` `),
                          "data-product-id": t,
                          children: n(`games.open`),
                        }),
                        (0, O.jsx)(h, {
                          variant: `secondary`,
                          "aria-label": n(`games.deleteLabel`, { game: s }),
                          onClick: () => u({ productId: t, name: s }),
                          "data-testid": _.gameDelete,
                          "data-app-name": a,
                          "data-product-id": t,
                          children: n(`games.delete`),
                        }),
                      ],
                    }),
                  ],
                },
                t,
              );
            }),
          }),
      (0, O.jsx)(J, { pending: l, deleting: d, failed: m, onCancel: x, onConfirm: () => void S() }),
    ],
  });
}
function J({ pending: e, deleting: n, failed: r, onCancel: a, onConfirm: o }) {
  let { t: s } = t(`controllerPane`),
    c = (0, D.useId)(),
    l = i.controllerSettings.deleteGameDialog;
  return (0, O.jsxs)(_, {
    isOpen: e !== null,
    onClose: a,
    title: s(`deleteGame.title`),
    showCloseButton: !1,
    "aria-describedby": c,
    "data-testid": l.root,
    "data-product-id": e?.productId,
    variant: `spacious`,
    size: `w480`,
    footer: (0, O.jsxs)(m, {
      children: [
        (0, O.jsx)(h, {
          type: `button`,
          variant: `secondary`,
          onClick: a,
          "data-testid": l.cancel,
          children: s(`deleteGame.cancel`),
        }),
        (0, O.jsx)(h, {
          type: `button`,
          variant: `danger`,
          loading: n,
          onClick: o,
          "data-testid": l.confirm,
          children: s(`deleteGame.confirm`),
        }),
      ],
    }),
    children: [
      (0, O.jsx)(g, {
        as: `p`,
        variant: `ui-md`,
        color: `secondary`,
        id: c,
        children: s(`deleteGame.body`, { game: e?.name ?? `` }),
      }),
      r &&
        (0, O.jsx)(g, {
          as: `p`,
          variant: `ui-sm`,
          color: `critical`,
          role: `alert`,
          "data-testid": l.error,
          children: s(`deleteGame.error`),
        }),
    ],
  });
}
var Y = () => {};
function X({ onCalibrate: e = Y, onTest: n = Y, onOpenGame: r = Y }) {
  let { t: a } = t(`settings`);
  return (0, O.jsxs)(l, {
    heading: a(`nav.controllers`),
    "data-testid": i.controllerSettings.pane.root,
    children: [(0, O.jsx)(H, { onCalibrate: e, onTest: n }), (0, O.jsx)(q, { onOpenGame: r })],
  });
}
export { X as default };
//# sourceMappingURL=settingsPaneControllers.js.map
