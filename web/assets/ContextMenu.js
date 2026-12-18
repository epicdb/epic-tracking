const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f || (m.f = ["assets/global.js", "assets/rolldown-runtime.js", "assets/global.css"]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import { c as t } from "./eds.js";
import { B as n, E as r, S as i, a, i as o, o as s } from "./EdsViewModeSelect.js";
import { n as c, t as ee } from "./game-launch.js";
import { C as l, S as u, l as d, n as f, o as p, r as m, s as h } from "./global.js";
import { Rt as g } from "./notificationStore.js";
import { i as _ } from "./ipc.js";
import { t as v } from "./useOverlayRegion.js";
import { n as y } from "./webview.js";
var b = `stop-partner-wait`,
  te = m(),
  x = e(l(), 1),
  S = `app-blur`;
function ne(e) {
  (0, x.useEffect)(() => {
    if (!_()) return;
    let t,
      n = !1;
    return (
      (async () => {
        let { listen: r } = await p(
            async () => {
              let { listen: e } = await import(`./global.js`).then((e) => e.m);
              return { listen: e };
            },
            __vite__mapDeps([0, 1, 2]),
          ),
          i = await r(S, () => e());
        n ? i() : (t = i);
      })(),
      () => {
        (n = !0), t?.();
      }
    );
  }, [e]);
}
var C = new Set([`shell`, `main`]);
function re() {
  try {
    return C.has(y().label);
  } catch {
    return !1;
  }
}
var w = {
    contextMenu: `ShsgUwiI`,
    contextMenuIn: `w2wAVm8e`,
    menuItem: `_8-523yyu`,
    menuItemActive: `RpSioqog`,
    menuItemDanger: `N4TSqwW9`,
    separator: `Txn-atLs`,
    menuItemInfo: `gIke1XS2`,
    menuItemInfoLabel: `zNTFEvhY`,
    menuItemInfoValue: `_6DLYByrP`,
    menuItemInfoCopy: `INJNnLxK`,
    menuItemCheckbox: `wEAY9DBg`,
    menuItemCheckboxChecked: `w8bR-DgV`,
    menuItemRadioMark: `LJnmfgzM`,
    menuItemHasSubmenu: `B8yHGWpk`,
    submenuChevron: `_3fL5icwM`,
    submenuPanel: `_3xN4MDsf`,
    menuItemTooltip: `a4cWrTi9`,
  },
  T = u();
function ie({ tooltip: e, hintId: n, children: r }) {
  let [i, a] = (0, x.useState)(!1),
    [o, s] = (0, x.useState)(!1);
  return e === void 0
    ? r
    : (0, T.jsx)(t, {
        content: e,
        placement: `right`,
        open: i || o,
        className: w.menuItemTooltip,
        children: (0, T.jsxs)(`div`, {
          className: w.menuItemTooltip,
          onMouseEnter: () => a(!0),
          onMouseLeave: () => a(!1),
          onFocus: (e) => s(e.target.matches(`:focus-visible`)),
          onBlur: () => s(!1),
          children: [r, (0, T.jsx)(`span`, { id: n, hidden: !0, children: e })],
        }),
      });
}
var E = `controller-settings`;
function D(e) {
  return e?.offerControllerSettings === !0
    ? [{ label: h.t(`controller:entry.manageRow`), action: E }]
    : [];
}
function O(e) {
  return e != null && !e.disabled && !e.separator && e.infoValue === void 0;
}
function k(e, t, n) {
  let r = e.length,
    i = t;
  for (let t = 0; t < r; t++) if (((i = (i + n + r) % r), O(e[i]))) return i;
  return t;
}
function A(e, t) {
  return e === `CanLaunch` || e === `Update` || (e === `Running` && t);
}
var j = [],
  M = `sign-in-another-account`,
  N = { label: ``, action: `__separator__`, separator: !0 };
function P(...e) {
  let t = e.filter((e) => e.length > 0);
  return t.flatMap((e, n) => (n < t.length - 1 ? [...e, N] : e));
}
function F(e) {
  let t = e?.collections ?? [];
  return [
    ...t.map((e) => ({
      label: e.name,
      action: `add-to-collection:${e.id}`,
      checked: e.containsItem,
    })),
    ...(t.length > 0 ? [N] : []),
    {
      label: h.t(`games:actions.createNewCollection`),
      action: `create-collection`,
      disabled: e?.collectionsAtMaximum,
    },
  ];
}
function I(e) {
  return e?.noStorePage
    ? []
    : [{ label: h.t(`games:actions.goToStorePage`), action: `go-to-store-page` }];
}
function L(e) {
  return [
    ...I(e),
    {
      label: e?.isFavorited
        ? h.t(`games:actions.removeFromFavorites`)
        : h.t(`games:actions.addToFavorites`),
      action: `toggle-favorites`,
    },
    { label: h.t(`games:actions.addToCollection`), action: `add-to-collection`, submenu: F(e) },
    ...(e?.hasAchievements
      ? [{ label: h.t(`games:actions.gameAchievements`), action: `game-achievements` }]
      : []),
  ];
}
var R = new Set([`CanLaunch`, `Update`, `Running`]);
function ae(e) {
  return R.has(e);
}
var z = new Set([`CanLaunch`, `CanInstall`, `CanResumeInstall`, `CanResumeUpdate`, `Update`]);
function B(e, t) {
  return [
    ...(t?.hasDlc
      ? [
          e
            ? { label: h.t(`games:actions.manageAddons`), action: `manage-addons` }
            : { label: h.t(`games:actions.seeAvailableAddons`), action: `see-available-addons` },
        ]
      : []),
  ];
}
function V(e) {
  return e ? [[{ label: h.t(`games:actions.uninstall`), action: `uninstall`, danger: !0 }]] : [];
}
function H(e, t) {
  let n = oe(e, t);
  return t?.tailVerify
    ? n.map((e) => e.map((e) => (e.action === `pause` ? { ...e, disabled: !0 } : e)))
    : n;
}
function oe(e, t) {
  let n = (t?.extraLaunchOptions ?? []).map((e) => ({
    label: e.name,
    action: `launch-extra:${e.id}`,
  }));
  switch (e) {
    case `CanLaunch`:
      return [
        [
          { label: h.t(`games:actions.launch`), action: `launch` },
          ...n,
          { label: h.t(`games:actions.manage`), action: `manage` },
          ...D(t),
          { label: h.t(`games:actions.move`), action: `move` },
        ],
        [{ label: h.t(`games:actions.uninstall`), action: `uninstall`, danger: !0 }],
      ];
    case `CanInstall`:
      return [[{ label: h.t(`games:actions.install`), action: `install` }]];
    case `CanResumeInstall`:
    case `CanResumeUpdate`:
      return [
        [
          {
            label:
              e === `CanResumeUpdate`
                ? h.t(`games:actions.resumeUpdate`)
                : h.t(`games:actions.resume`),
            action: `resume-install`,
          },
          { label: h.t(`games:actions.repair`), action: `repair` },
          { label: h.t(`games:actions.manage`), action: `manage` },
        ],
        [{ label: h.t(`games:actions.uninstall`), action: `uninstall`, danger: !0 }],
      ];
    case `Installing`:
      return [
        [
          { label: h.t(`games:actions.pause`), action: `pause` },
          { label: h.t(`games:actions.cancelDownload`), action: `cancel`, danger: !0 },
        ],
        ...V(t?.filesOnDisk),
      ];
    case `Preloading`:
      return [
        [
          { label: h.t(`games:actions.pause`), action: `pause` },
          { label: h.t(`games:actions.cancelDownload`), action: `cancel`, danger: !0 },
        ],
        [{ label: h.t(`games:actions.uninstall`), action: `uninstall`, danger: !0 }],
      ];
    case `PreloadPaused`:
      return [
        [{ label: h.t(`games:actions.resume`), action: `resume-install` }],
        [{ label: h.t(`games:actions.uninstall`), action: `uninstall`, danger: !0 }],
      ];
    case `InstallingPaused`:
      return [
        [
          { label: h.t(`games:actions.resume`), action: `resume` },
          { label: h.t(`games:actions.cancelDownload`), action: `cancel`, danger: !0 },
        ],
        ...V(t?.filesOnDisk),
      ];
    case `Updating`:
      return [
        [
          { label: h.t(`games:actions.pause`), action: `pause` },
          { label: h.t(`games:actions.cancelDownload`), action: `cancel`, danger: !0 },
        ],
        ...V(!0),
      ];
    case `Running`: {
      let e = [
        ...(t?.allowMultipleInstances
          ? [{ label: h.t(`games:actions.launch`), action: `launch` }, ...n]
          : []),
        ...D(t),
      ];
      return e.length > 0 ? [e] : [];
    }
    case `InstallingPrereqs`:
    case `FixingPermissions`:
    case `Uninstalling`:
      return [];
    case `Moving`:
      return [[{ label: h.t(`games:actions.cancelMove`), action: `cancel-move`, danger: !0 }]];
    case `Queued`:
      return [
        [
          { label: h.t(`games:actions.moveToTopOfQueue`), action: `prioritize` },
          { label: h.t(`games:actions.cancelDownload`), action: `cancel`, danger: !0 },
        ],
        ...V(t?.filesOnDisk),
      ];
    case `Update`:
      return [
        [
          { label: h.t(`games:actions.update`), action: `update` },
          ...n,
          { label: h.t(`games:actions.manage`), action: `manage` },
          { label: h.t(`games:actions.move`), action: `move` },
        ],
        [{ label: h.t(`games:actions.uninstall`), action: `uninstall`, danger: !0 }],
      ];
    case `Verifying`:
      return [[{ label: h.t(`games:actions.cancelVerify`), action: `cancel-verify`, danger: !0 }]];
    case `Repairing`:
      return [
        [
          { label: h.t(`games:actions.pause`), action: `pause` },
          { label: h.t(`games:actions.cancelRepair`), action: `cancel-verify`, danger: !0 },
        ],
      ];
    case `RepairingPaused`:
      return [
        [
          { label: h.t(`games:actions.resume`), action: `resume` },
          { label: h.t(`games:actions.cancelRepair`), action: `cancel-verify`, danger: !0 },
        ],
      ];
    case `Unavailable`:
      return t?.filesOnDisk
        ? [[{ label: h.t(`games:actions.uninstall`), action: `uninstall`, danger: !0 }]]
        : [];
    case `PartnerBusy`:
    case `PartnerAccountLink`:
    case `PartnerRedeem`:
    case `Loading`:
    case `SignIn`:
    case `AvailabilityUnknown`:
    case `Subscribed`:
    case `PreloadComing`:
      return [];
    case `Preload`:
      return [[{ label: h.t(`games:actions.install`), action: `install` }]];
    case `Preloaded`:
      return [[{ label: h.t(`games:actions.uninstall`), action: `uninstall`, danger: !0 }]];
  }
}
function U(e, t) {
  return e === `SignIn`
    ? []
    : [
        {
          label: t?.isHidden ? h.t(`games:actions.unhide`) : h.t(`games:actions.hideFromLibrary`),
          action: `toggle-hidden`,
        },
      ];
}
function W(e) {
  return e?.isFnBackend === !0
    ? [
        {
          label: h.t(`games:actions.refreshBuildCatalogInfo`),
          action: `refresh-build-catalog-info`,
        },
        { label: h.t(`games:actions.showFortniteLogs`), action: `show-fortnite-logs` },
      ]
    : [];
}
function G(e) {
  if (e?.isFnBackend !== !0) return [];
  let t = e.installedVersion;
  return t
    ? [{ label: h.t(`games:contextMenu.version`), action: `__fn-backend-version__`, infoValue: t }]
    : [];
}
function K(e) {
  return e?.inCurrentCollection === !0
    ? [
        {
          label: h.t(`library:collections.removeFromCollection`),
          action: `remove-from-current-collection`,
          danger: !0,
        },
      ]
    : [];
}
function q(e) {
  return e?.ownedByAnotherAccount
    ? [{ label: h.t(`games:actions.signInWithAnotherAccount`), action: M }]
    : [];
}
function se(e, t) {
  return P(L(t), q(t), ...ce(H(e, t), e, t), U(e, t), W(t), j, K(t), G(t));
}
function ce(e, t, n) {
  let r = e[0];
  if (!r || !z.has(t)) return e;
  let i = B(R.has(t), n);
  return i.length === 0 ? e : [[...r, ...i], ...e.slice(1)];
}
function J(e, t) {
  return P(...H(e, t));
}
function Y(e, t) {
  return H(e, t).length > 0;
}
function X(e, t) {
  let n = R.has(e),
    r = Z(e, t);
  return P(r.launch, [...le(t), ...B(n, t)], U(e, t), W(t), j, K(t), G(t), r.uninstall);
}
function Z(e, t) {
  if (e !== `CanLaunch`) return { launch: [], uninstall: [] };
  let [n = [], r = []] = H(e, t);
  return { launch: n.filter((e) => e.action !== `launch`), uninstall: r };
}
function le(e) {
  return [
    ...I(e),
    ...(e?.hasAchievements
      ? [{ label: h.t(`games:actions.gameAchievements`), action: `game-achievements` }]
      : []),
  ];
}
function ue(e, t, n = null) {
  return P(le(t), de(n), U(e, t), j, K(t));
}
function de(e) {
  return e ? [{ label: h.t(`partner:actions.stopWaiting`, { client: c[e] }), action: b }] : [];
}
function fe() {
  return (0, T.jsx)(`svg`, {
    width: `6`,
    height: `10`,
    viewBox: `0 0 5.81066 9.5`,
    fill: `currentColor`,
    "aria-hidden": `true`,
    children: (0, T.jsx)(`path`, {
      fillRule: `evenodd`,
      clipRule: `evenodd`,
      d: `M0.21967 0.21967C0.512563 -0.0732233 0.987437 -0.0732233 1.28033 0.21967L5.81066 4.75L1.28033 9.28033C0.987437 9.57322 0.512563 9.57322 0.21967 9.28033C-0.0732233 8.98744 -0.0732233 8.51256 0.21967 8.21967L3.68934 4.75L0.21967 1.28033C-0.0732233 0.987437 -0.0732233 0.512563 0.21967 0.21967Z`,
    }),
  });
}
function Q() {
  return (0, T.jsx)(`svg`, {
    width: `12`,
    height: `12`,
    viewBox: `0 0 12 12`,
    fill: `none`,
    "aria-hidden": `true`,
    children: (0, T.jsx)(`path`, {
      d: `M10 3L4.5 8.5L2 6`,
      stroke: `currentColor`,
      strokeWidth: `1.5`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
    }),
  });
}
function pe() {
  return (0, T.jsxs)(`svg`, {
    width: `12`,
    height: `12`,
    viewBox: `0 0 14 14`,
    fill: `none`,
    "aria-hidden": `true`,
    children: [
      (0, T.jsx)(`rect`, {
        x: `4.75`,
        y: `0.75`,
        width: `8.5`,
        height: `10.5`,
        rx: `1.5`,
        stroke: `currentColor`,
        strokeWidth: `1.2`,
      }),
      (0, T.jsx)(`path`, {
        d: `M9.25 13.25H2.25C1.42 13.25 0.75 12.58 0.75 11.75V3.75`,
        stroke: `currentColor`,
        strokeWidth: `1.2`,
        strokeLinecap: `round`,
      }),
    ],
  });
}
function me({ label: e, value: t }) {
  let { t: r } = n(`games`),
    [i, a] = (0, x.useState)(!1);
  return (
    (0, x.useEffect)(() => {
      if (!i) return;
      let e = setTimeout(() => a(!1), 1500);
      return () => clearTimeout(e);
    }, [i]),
    (0, T.jsxs)(`div`, {
      className: w.menuItemInfo,
      role: `none`,
      "data-testid": `context-menu-info`,
      children: [
        (0, T.jsx)(`span`, { className: w.menuItemInfoLabel, children: e }),
        (0, T.jsx)(`span`, { className: w.menuItemInfoValue, children: t }),
        (0, T.jsx)(`button`, {
          type: `button`,
          role: `menuitem`,
          className: w.menuItemInfoCopy,
          "aria-label": r(i ? `contextMenu.versionCopied` : `contextMenu.copyVersion`),
          title: r(`contextMenu.copyVersion`),
          onClick: () => {
            navigator.clipboard
              ? navigator.clipboard.writeText(t).then(
                  () => a(!0),
                  (e) =>
                    d(
                      `warn`,
                      `Library.ClipboardWriteFailed`,
                      `ContextMenu: clipboard write failed`,
                      { ...g(e), context: { error: String(e) } },
                    ),
                )
              : d(`warn`, `Library.ClipboardUnavailable`, `ContextMenu: clipboard unavailable`);
          },
          children: i ? (0, T.jsx)(Q, {}) : (0, T.jsx)(pe, {}),
        }),
      ],
    })
  );
}
function he({
  items: e,
  triggerRect: t,
  onAction: n,
  onClose: r,
  onMouseEnter: a,
  onMouseLeave: o,
  panelRef: s,
  onBack: c,
  isRtl: ee,
  keyboardRef: l,
}) {
  let u = i({
      anchor: { type: `rect`, rect: t },
      placement: `right`,
      gap: 4,
      padding: 8,
      crossAxisLift: 9,
    }),
    d = (0, x.useId)();
  v(d, u.ref, { active: u.isPositioned, radius: 8 });
  let p = u.ref,
    m = (0, x.useCallback)(
      (e) => {
        (p.current = e), (s.current = e);
      },
      [p, s],
    ),
    h = (0, x.useRef)([]),
    g = (0, x.useRef)(Math.max(0, e.findIndex(O)));
  (0, x.useLayoutEffect)(() => {
    u.isPositioned && h.current[g.current]?.focus({ preventScroll: !0 });
  }, [u.isPositioned]);
  let _ = (t) => {
    if (!t.defaultPrevented) {
      if (t.key === `Escape` || t.key === (ee ? `ArrowRight` : `ArrowLeft`)) $(t), c();
      else if (t.key === `ArrowDown` || t.key === `ArrowUp`)
        $(t),
          (g.current = k(e, g.current, t.key === `ArrowDown` ? 1 : -1)),
          h.current[g.current]?.focus({ preventScroll: !0 });
      else if (t.key === `Enter` || t.key === ` `) {
        $(t);
        let i = h.current.indexOf(t.target instanceof HTMLButtonElement ? t.target : null),
          a = e[i >= 0 ? i : g.current];
        O(a) && (n(a.action), r());
      } else (t.key === `ArrowLeft` || t.key === `ArrowRight`) && $(t);
    }
  };
  return (
    (0, x.useLayoutEffect)(
      () => (
        (l.current = _),
        () => {
          l.current = null;
        }
      ),
    ),
    (0, T.jsx)(`div`, {
      ref: m,
      onKeyDown: _,
      "data-testid": f.contextMenu.submenu,
      className: w.submenuPanel,
      role: `menu`,
      style: u.style,
      onMouseDown: (e) => e.stopPropagation(),
      onMouseEnter: a,
      onMouseLeave: o,
      children: e.map((e, t) =>
        e.separator
          ? (0, T.jsx)(`div`, { className: w.separator, "aria-hidden": `true` }, `sep-${t}`)
          : (0, T.jsxs)(
              `button`,
              {
                ref: (e) => {
                  h.current[t] = e;
                },
                "data-testid": f.contextMenu.item,
                onFocus: () => {
                  g.current = t;
                },
                type: `button`,
                role: e.checked === void 0 ? `menuitem` : `menuitemcheckbox`,
                "aria-checked": e.checked === void 0 ? void 0 : e.checked,
                className: `${w.menuItem} ${e.danger ? w.menuItemDanger : ``}`,
                disabled: e.disabled,
                "data-action": e.action,
                onClick: () => {
                  e.disabled || (n(e.action), r());
                },
                children: [
                  e.checked !== void 0 &&
                    (0, T.jsx)(`span`, {
                      className: `${w.menuItemCheckbox} ${e.checked ? w.menuItemCheckboxChecked : ``}`,
                      children: e.checked && (0, T.jsx)(Q, {}),
                    }),
                  e.label,
                ],
              },
              `${e.action}-${t}`,
            ),
      ),
    })
  );
}
function $(e) {
  e.preventDefault(), e.stopPropagation();
}
function ge({
  items: e,
  position: t = { x: 0, y: 0 },
  anchorRect: n,
  ariaLabel: c,
  id: l,
  align: u = `start`,
  onAction: d,
  onClose: p,
}) {
  let m = (0, x.useRef)([]),
    g = (0, x.useRef)(
      document.activeElement instanceof HTMLElement ? document.activeElement : null,
    ),
    _ = (0, x.useRef)(null),
    [y, b] = (0, x.useState)(() =>
      Math.max(
        0,
        e.findIndex((e) => O(e)),
      ),
    ),
    S = ee(),
    {
      ref: C,
      style: E,
      isPositioned: D,
    } = i({
      anchor: n ? { type: `rect`, rect: n } : { type: `point`, x: t.x, y: t.y },
      align: u,
      padding: 8,
    }),
    A = (0, x.useId)(),
    j = (0, x.useId)();
  v(A, C, { active: D, radius: 8 });
  let [M, N] = (0, x.useState)(null),
    P = r() === `rtl`,
    [F, I] = (0, x.useState)(null),
    L = (e) => {
      let t = m.current[e];
      if (!t) return;
      let n = t.getBoundingClientRect();
      N(e),
        I({
          top: n.top,
          left: n.left,
          right: n.right,
          bottom: n.bottom,
          width: n.width,
          height: n.height,
        });
    },
    R = () => {
      G.current?.contains(document.activeElement) &&
        M !== null &&
        m.current[M]?.focus({ preventScroll: !0 }),
        N(null),
        I(null);
    },
    {
      scheduleOpen: ae,
      scheduleClose: z,
      cancelClose: B,
      openNow: V,
      clear: H,
    } = o({ onOpen: L, onClose: R }),
    oe = (e, t) => {
      b(e),
        (t.action === `launch` || t.action.startsWith(`launch-extra:`)) && S(),
        t.submenu ? ae(e) : (H(), R());
    };
  (0, x.useEffect)(() => {
    let t = e[y];
    t && !t.disabled && (t.action === `launch` || t.action.startsWith(`launch-extra:`)) && S();
  }, [y, e, S]),
    (0, x.useEffect)(() => {
      let e = (e) => {
          let t = e.target;
          C.current && !C.current.contains(t) && (G.current?.contains(t) || p());
        },
        t = setTimeout(() => {
          document.addEventListener(`mousedown`, e, !0);
        }, 0);
      return () => {
        clearTimeout(t), document.removeEventListener(`mousedown`, e, !0);
      };
    }, [p, C]);
  let U = (0, x.useRef)(p);
  U.current = p;
  let W = (0, x.useCallback)(() => U.current(), []);
  (0, x.useEffect)(
    () => (window.addEventListener(`blur`, W), () => window.removeEventListener(`blur`, W)),
    [W],
  ),
    ne(
      (0, x.useCallback)(() => {
        re() && U.current();
      }, []),
    );
  let G = (0, x.useRef)(null);
  a(!0, p, [C, G]);
  let K = s(p),
    q = () => {
      M !== null && m.current[M]?.focus({ preventScroll: !0 }), R();
    },
    se = (e) => {
      let t = e instanceof Element ? e.closest(`button`) : null,
        n = t instanceof HTMLButtonElement ? m.current.indexOf(t) : -1;
      if (n >= 0) return n;
      let r = document.activeElement,
        i = r instanceof HTMLButtonElement ? m.current.indexOf(r) : -1;
      return i >= 0 ? i : y;
    },
    ce = () => {
      let e = document.activeElement;
      return (
        e === null ||
        e === document.body ||
        C.current?.contains(e) === !0 ||
        G.current?.contains(e) === !0
      );
    },
    J = (t) => {
      if (t.defaultPrevented) return;
      let n = se(t.target),
        r = ce(),
        i =
          G.current?.contains(t.target) ||
          t.target === document ||
          t.target === document.body ||
          (t.key === `Escape` && r);
      if (M !== null && _.current && i) _.current(t);
      else
        switch (t.key) {
          case `Escape`:
            $(t), p(), r && g.current?.isConnected && g.current.focus({ preventScroll: !0 });
            break;
          case `ArrowDown`:
          case `ArrowUp`: {
            $(t);
            let r = k(e, n, t.key === `ArrowDown` ? 1 : -1);
            H(), R(), b(r), m.current[r]?.focus({ preventScroll: !0 });
            break;
          }
          case `ArrowRight`:
          case `ArrowLeft`:
            $(t), (t.key === `ArrowRight`) !== P && e[n]?.submenu ? V(n) : M !== null && q();
            break;
          case `Enter`:
          case ` `: {
            if (t.target instanceof HTMLButtonElement && !m.current.includes(t.target)) return;
            $(t);
            let r = e[n];
            O(r) && !r.submenu && (d(r.action), p());
            break;
          }
        }
    },
    Y = (0, x.useRef)(J);
  (Y.current = J),
    (0, x.useEffect)(() => {
      let e = (e) => {
        (e.target === document ||
          e.target === document.body ||
          (e.key === `Escape` &&
            !C.current?.contains(e.target) &&
            !G.current?.contains(e.target))) &&
          Y.current(e);
      };
      return (
        document.addEventListener(`keydown`, e), () => document.removeEventListener(`keydown`, e)
      );
    }, [C]);
  let X = (0, x.useRef)(!1);
  (0, x.useLayoutEffect)(() => {
    D && !X.current && M === null && ((X.current = !0), m.current[y]?.focus({ preventScroll: !0 }));
  }, [D, y, M]);
  let Z = M === null ? void 0 : e[M]?.submenu;
  return K
    ? null
    : (0, te.createPortal)(
        (0, T.jsxs)(T.Fragment, {
          children: [
            (0, T.jsx)(`div`, {
              ref: C,
              id: l,
              onKeyDown: J,
              className: w.contextMenu,
              role: `menu`,
              "aria-label": c ?? h.t(`games:contextMenu.gameActions`),
              tabIndex: -1,
              style: E,
              "data-testid": f.contextMenu.root,
              onMouseLeave: () => {
                M !== null && z();
              },
              children: e.map((e, t) =>
                e.separator
                  ? (0, T.jsx)(`div`, { className: w.separator, "aria-hidden": `true` }, `sep-${t}`)
                  : e.infoValue === void 0
                    ? (0, T.jsx)(
                        ie,
                        {
                          tooltip: e.tooltip,
                          hintId: `${j}-hint-${t}`,
                          children: (0, T.jsxs)(`button`, {
                            ref: (e) => {
                              m.current[t] = e;
                            },
                            type: `button`,
                            role:
                              e.checked === void 0
                                ? `menuitem`
                                : e.radio
                                  ? `menuitemradio`
                                  : `menuitemcheckbox`,
                            "aria-checked": e.checked === void 0 ? void 0 : e.checked,
                            "aria-describedby": e.tooltip === void 0 ? void 0 : `${j}-hint-${t}`,
                            className: [
                              w.menuItem,
                              e.submenu ? w.menuItemHasSubmenu : ``,
                              e.danger ? w.menuItemDanger : ``,
                              t === y ? w.menuItemActive : ``,
                            ]
                              .filter(Boolean)
                              .join(` `),
                            disabled: e.disabled,
                            onClick: () => {
                              !e.disabled && !e.submenu && (d(e.action), p());
                            },
                            onMouseEnter: () => oe(t, e),
                            onMouseLeave: () => {
                              e.submenu && z();
                            },
                            onFocus: () => b(t),
                            "data-testid": e.testId ?? f.contextMenu.item,
                            "data-action": e.action,
                            children: [
                              e.checked !== void 0 &&
                                e.radio &&
                                (0, T.jsx)(`span`, {
                                  className: w.menuItemRadioMark,
                                  children: e.checked && (0, T.jsx)(Q, {}),
                                }),
                              e.checked !== void 0 &&
                                !e.radio &&
                                (0, T.jsx)(`span`, {
                                  className: `${w.menuItemCheckbox} ${e.checked ? w.menuItemCheckboxChecked : ``}`,
                                  children: e.checked && (0, T.jsx)(Q, {}),
                                }),
                              e.label,
                              e.submenu &&
                                (0, T.jsx)(`span`, {
                                  className: w.submenuChevron,
                                  children: (0, T.jsx)(fe, {}),
                                }),
                            ],
                          }),
                        },
                        `${e.action}-${t}`,
                      )
                    : (0, T.jsx)(me, { label: e.label, value: e.infoValue }, `${e.action}-${t}`),
              ),
            }),
            M !== null &&
              Z &&
              F &&
              (0, T.jsx)(he, {
                items: Z,
                triggerRect: F,
                onAction: d,
                onClose: p,
                onMouseEnter: B,
                onMouseLeave: z,
                panelRef: G,
                keyboardRef: _,
                onBack: q,
                isRtl: P,
              }),
          ],
        }),
        document.body,
      );
}
function _e(e, t, n = !1) {
  return P(e ? [{ label: h.t(`games:actions.play`), action: `launch` }] : [], [
    {
      label: t ? h.t(`games:actions.unhide`) : h.t(`games:actions.hideFromLibrary`),
      action: `toggle-hidden`,
    },
    ...(n
      ? [{ label: h.t(`externalLibrary:manual.remove.action`), action: `remove`, danger: !0 }]
      : []),
  ]);
}
function ve(e, t, n = null) {
  let r =
    e === `CanLaunch`
      ? [{ label: h.t(`games:actions.play`), action: `launch` }]
      : e === `CanInstall`
        ? [{ label: h.t(`games:actions.install`), action: `install` }]
        : de(n);
  return P(L(t), r, U(e, t), j, K(t));
}
export {
  se as a,
  J as c,
  Y as d,
  ae as f,
  b as g,
  ne as h,
  F as i,
  ve as l,
  re as m,
  ge as n,
  X as o,
  A as p,
  M as r,
  _e as s,
  E as t,
  ue as u,
};
//# sourceMappingURL=ContextMenu.js.map
