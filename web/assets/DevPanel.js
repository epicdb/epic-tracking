const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/window.js",
      "assets/rolldown-runtime.js",
      "assets/global.js",
      "assets/global.css",
      "assets/image.js",
      "assets/dist-js-DPbj9lVv.js",
    ]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import { t } from "./useEnginePlugins.js";
import { dt as n, ht as r, w as i } from "./useLaunchArgsPreview.js";
import { Kn as a, Ni as o, Nn as s, ur as c } from "./main.js";
import { B as l, L as u, P as d, k as f } from "./EdsViewModeSelect.js";
import { S as p, a as m, c as h, o as g, x as _ } from "./global.js";
import { E as v, Ft as y, d as b, j as x } from "./notificationStore.js";
import { o as S } from "./productStateStore.js";
import { t as C } from "./useOverlayRegion.js";
import { n as w } from "./bindings.js";
var T = e(p(), 1),
  E = {
    overlay: `s3ty4ZeH`,
    header: `HV9vRF5-`,
    title: `IKdpmUs-`,
    closeBtn: `UfrjErZw`,
    optionRow: `sr4hc0BD`,
    section: `eJR1-bAt`,
    sectionTitle: `_2aqHoX8Q`,
    actions: `_9kxGXbal`,
    actionBtn: `CIICPWKL`,
    hint: `_21q9HL0H`,
    sourceRow: `HiTPHep4`,
    sourceNote: `VJo--Gwq`,
    sourceStatic: `_3JzRc1mU`,
    badge: `jUmbH5E5`,
    mock: `pkFNkoBX`,
    live: `xaVuMHQ1`,
    mixed: `_0SUe-0LU`,
    subGroup: `mgdQxwmv`,
  },
  D = _(),
  O = [`en`, `ja`, `ko`, `zh-Hant`, `zh-CN`],
  k = `dev-panel`,
  A = 6,
  j = `Fortnite`,
  M = 5,
  N = `A display name long enough to fill both of the lines a toast card gives a name`,
  P = `A message long enough to run past the three lines a toast card gives its description, the way a long chat message does, so this card is as tall as its line clamps let it grow`;
function F() {
  let e = n.getState().catalog;
  for (let t of Object.values(e)) {
    let e = v(t);
    if (e) return e;
  }
}
function I() {
  let e = b.getState().addToast;
  return {
    title: `In-app toasts`,
    actions: [
      {
        label: `Success (install complete)`,
        onClick: () =>
          e(g.t(`games:toasts.installFinished`, { title: j }), `success`, 5e3, {
            gameName: j,
            imageUrl: F(),
            actionLabel: g.t(`games:actions.launch`),
            actionHandler: () => {},
            secondaryActionLabel: g.t(`games:actions.view`),
            secondaryActionHandler: () => {},
            targetRoute: `/downloads`,
          }),
      },
      {
        label: `Error (download failed)`,
        onClick: () =>
          e(`Download failed for ${j}. CDN unreachable after 3 retries.`, `error`, 1e4, {
            gameName: j,
            imageUrl: F(),
          }),
      },
      {
        label: `Info (download started)`,
        onClick: () => e(`${j} is downloading`, `info`, 5e3, { gameName: j, imageUrl: F() }),
      },
      {
        label: `Warning (low disk space)`,
        onClick: () => e(`Low disk space — free up space to continue`, `warning`, 5e3),
      },
      {
        label: `Spam 5 toasts (stack + queue)`,
        onClick: () => {
          for (let t = 0; t < 5; t += 1)
            e(`Test toast ${t + 1}`, t % 2 == 0 ? `success` : `info`, 5e3);
        },
      },
      {
        label: `Tallest stack (short screen)`,
        hint: `Five two-button toasts at the line clamps; a short work area folds the oldest into the summary (#7345)`,
        onClick: () => {
          for (let t = 0; t < M; t += 1)
            e(`${P} (${t + 1} of ${M})`, `info`, 0, {
              gameName: `${N} (${t + 1})`,
              titleLayout: `above`,
              avatar: { layout: `single`, discs: [{ gradient: s[t % s.length] }] },
              actionLabel: g.t(`social:gameInvites.accept`),
              actionHandler: () => {},
              secondaryActionLabel: g.t(`social:gameInvites.decline`),
              secondaryActionHandler: () => {},
            });
        },
      },
      {
        label: `Minimize, then toast in 5s`,
        onClick: async () => {
          await (
            await (
              await m(
                () => import(`./window.js`).then((e) => e.r),
                __vite__mapDeps([0, 1, 2, 3, 4]),
              )
            ).Window.getByLabel(`main`)
          )?.minimize(),
            window.setTimeout(() => {
              e(`Delayed toast — fired 5s after minimize`, `info`, 5e3);
            }, 5e3);
        },
      },
    ],
  };
}
function L() {
  let e = b.getState().addToast;
  return {
    title: `Auth`,
    actions: [
      {
        label: `Force token refresh`,
        hint: `Refreshes the access token now instead of waiting for natural expiry`,
        onClick: async () => {
          let t = await w.authForceRefresh();
          t.status === `ok`
            ? e(`Access token refreshed`, `success`, 4e3)
            : e(`Token refresh failed: ${t.error?.message ?? `unknown error`}`, `error`, 8e3);
        },
      },
    ],
  };
}
function R() {
  return r
    .getQueriesData({ queryKey: t.all })
    .flatMap(([, e]) => (Array.isArray(e) ? e : []))
    .filter((e) => e.recordState === `installed`)
    .map((e) => x(e.appId));
}
function z() {
  return [I(), L()];
}
function B({ action: e }) {
  let t = (0, T.useCallback)(async () => {
    try {
      await e.onClick();
    } catch (t) {
      console.error(`[DevPanel] Action failed:`, e.label, t);
    }
  }, [e]);
  return (0, D.jsxs)(`button`, {
    type: `button`,
    className: E.actionBtn,
    onClick: t,
    disabled: e.disabled,
    title: e.hint,
    "data-testid": `dev-panel-action-${e.label.toLowerCase().replace(/\s+/g, `-`)}`,
    children: [
      e.label,
      e.hint && e.disabled && (0, D.jsx)(`span`, { className: E.hint, children: e.hint }),
    ],
  });
}
function V() {
  let [e, t] = (0, T.useState)(null);
  (0, T.useEffect)(() => {
    let e = !1;
    return (
      w.getBuildLabel().then((n) => {
        !e && n.status === `ok` && t(n.data);
      }),
      () => {
        e = !0;
      }
    );
  }, []);
  let n = e === `Rollback` ? `Live` : `Rollback`,
    r = (0, T.useCallback)(async () => {
      let n = e === `Rollback` ? `Live` : `Rollback`;
      (await w.setBuildLabel(n)).status === `ok` && t(n);
    }, [e]),
    i = (0, T.useCallback)(async () => {
      await w.triggerUpdateCheck();
    }, []);
  return (0, D.jsxs)(`div`, {
    className: E.section,
    children: [
      (0, D.jsx)(`div`, { className: E.sectionTitle, children: `Game updates` }),
      (0, D.jsxs)(`div`, {
        className: E.actions,
        children: [
          (0, D.jsx)(`button`, {
            type: `button`,
            className: E.actionBtn,
            onClick: i,
            title: `Runs the background update-check pass immediately`,
            "data-testid": `dev-panel-action-check-for-updates-now`,
            children: `Check for updates now`,
          }),
          (0, D.jsx)(`button`, {
            type: `button`,
            className: E.actionBtn,
            onClick: r,
            disabled: e === null,
            "data-testid": `dev-panel-build-label-toggle`,
            children: e === null ? `Build label: …` : `Build label: ${e} → switch to ${n}`,
          }),
        ],
      }),
    ],
  });
}
function H() {
  let [e, t] = (0, T.useState)(!1),
    n = (0, T.useCallback)(async () => {
      let e = b.getState().addToast;
      t(!0);
      try {
        let t = await w.refreshCatalogFromServer();
        if (t.status === `error`) {
          let n = t.error;
          e(
            `Catalog re-fetch failed: ${typeof n == `string` ? n : (n?.message ?? `unknown error`)}`,
            `error`,
            8e3,
          );
          return;
        }
        await r.invalidateQueries({ queryKey: i }),
          e(`Catalog re-fetched from server — ${t.data} items`, `success`, 6e3);
      } catch (t) {
        e(`Catalog re-fetch failed: ${t instanceof Error ? t.message : String(t)}`, `error`, 8e3);
      } finally {
        t(!1);
      }
    }, []);
  return (0, D.jsxs)(`div`, {
    className: E.section,
    children: [
      (0, D.jsx)(`div`, { className: E.sectionTitle, children: `Catalog` }),
      (0, D.jsx)(`div`, {
        className: E.actions,
        children: (0, D.jsx)(`button`, {
          type: `button`,
          className: E.actionBtn,
          onClick: n,
          disabled: e,
          title: `Clears the local catalog cache and re-fetches metadata. Use after a catalog edit.`,
          "data-testid": `dev-panel-action-refetch-catalog`,
          children: e ? `Re-fetching catalog…` : `Re-fetch catalog from server`,
        }),
      }),
    ],
  });
}
function U() {
  let { i18n: e } = l(),
    t = e.language,
    n = (0, T.useCallback)(
      async (e) => {
        let n = e[(e.indexOf(t) + 1) % e.length] ?? `en`;
        await u(n);
      },
      [t],
    ),
    r = (0, T.useCallback)(async () => {
      let e = b.getState().addToast,
        n = null;
      try {
        let { locale: e } = await m(
          async () => {
            let { locale: e } = await import(`./dist-js-DPbj9lVv.js`).then((e) => e.t);
            return { locale: e };
          },
          __vite__mapDeps([5, 1, 2, 3]),
        );
        n = await e();
      } catch {
        n = navigator.language ?? null;
      }
      let r = n ? d(n) : null;
      r
        ? await u(r)
        : e(`System locale ${n ?? `unknown`} isn't supported; staying on ${t}`, `info`, 6e3);
    }, [t]);
  return (0, D.jsxs)(`div`, {
    className: E.section,
    children: [
      (0, D.jsxs)(`div`, { className: E.sectionTitle, children: [`Locale — `, t] }),
      (0, D.jsxs)(`div`, {
        className: E.actions,
        children: [
          (0, D.jsx)(`button`, {
            type: `button`,
            className: E.actionBtn,
            onClick: () => n(f),
            title: `Step through every supported locale in order.`,
            "data-testid": `dev-panel-action-next-locale`,
            children: `Next locale`,
          }),
          (0, D.jsx)(`button`, {
            type: `button`,
            className: E.actionBtn,
            onClick: () => n(O),
            title: `Only the locales where titles or key art actually differ from English.`,
            "data-testid": `dev-panel-action-next-localized-locale`,
            children: `Next localized (ja/ko/zh)`,
          }),
          (0, D.jsx)(`button`, {
            type: `button`,
            className: E.actionBtn,
            onClick: r,
            title: `Switch to the OS locale. Records it as an explicit choice, so the app won't follow the OS afterwards.`,
            "data-testid": `dev-panel-action-system-locale`,
            children: `Use system locale`,
          }),
        ],
      }),
    ],
  });
}
function W({ kind: e }) {
  let t = e === `mixed` ? `MOCK + LIVE` : e.toUpperCase();
  return (0, D.jsx)(`span`, { className: `${E.badge} ${E[e]}`, children: t });
}
var G = new Map();
function K() {
  let [e, t] = (0, T.useState)(G.size > 0),
    n = (0, T.useCallback)(async () => {
      let n = S.getState(),
        r = b.getState().addToast;
      if (e) {
        let e = await w.getAllProductStates();
        if (e.status !== `ok`) {
          h(
            `warn`,
            `Library.ProductStateLoadFailed`,
            `dev panel: could not restore faked plugin updates`,
            { ...y(e.error), context: { error: e.error } },
          ),
            r(`Could not read the real plugin states — the fake is still on`, `error`, 6e3);
          return;
        }
        for (let [t, r] of G) n.setProductState(t, e.data[t] ?? r ?? `canInstall`);
        G = new Map();
      } else {
        let e = R();
        if (e.length === 0) {
          r(`No installed plugin known yet — open an engine's Plugins tab first`, `warning`, 4e3);
          return;
        }
        G = new Map(e.map((e) => [e, n.states.get(e)]));
        for (let t of e) n.setProductState(t, `update`);
      }
      t(!e);
    }, [e]);
  return (0, D.jsx)(`button`, {
    type: `button`,
    className: E.actionBtn,
    onClick: n,
    title: `Fakes an update on the installed plugins of every engine whose Manage modules > Plugins tab was opened this session. Click again to restore the real states.`,
    "data-testid": `dev-panel-ue-fake-plugin-update-toggle`,
    children: `Fake plugin update: ${e ? `on` : `off`} → ${e ? `restore` : `fake it`}`,
  });
}
function q() {
  let e = a((e) => e.placeholderContent),
    t = a((e) => e.setPlaceholderContent),
    n = a((e) => e.forceEula),
    r = a((e) => e.setForceEula);
  return (0, D.jsxs)(`div`, {
    className: E.section,
    children: [
      (0, D.jsx)(`div`, { className: E.sectionTitle, children: `Develop` }),
      (0, D.jsx)(`div`, {
        className: E.actions,
        children: (0, D.jsx)(`button`, {
          type: `button`,
          className: E.actionBtn,
          onClick: () => r(!n),
          title: `Force the engine install gate to show the EULA modal even when the account is already entitled`,
          "data-testid": `dev-panel-ue-force-eula-toggle`,
          children: `Force EULA gate: ${n ? `on` : `off`} → turn ${n ? `off` : `on`}`,
        }),
      }),
      (0, D.jsxs)(`div`, {
        className: E.subGroup,
        children: [
          (0, D.jsx)(`div`, { className: E.sectionTitle, children: `Data source` }),
          (0, D.jsxs)(`div`, {
            className: E.actions,
            children: [
              (0, D.jsxs)(`button`, {
                type: `button`,
                className: E.actionBtn,
                onClick: () => t(!e),
                title: `On ADDS authored rows to the real ones, so a half-populated machine still shows a full surface — real UE projects beside authored UEFN islands. Real data always wins: an authored row is dropped when a real one already covers it (by card id for engines and tools, by version for the catalog, by kind for projects). Off renders only what this machine and the account report. Authored rows are NOT marked, and their buttons do nothing. News is authored either way.`,
                "data-testid": `dev-panel-ue-placeholder-content-toggle`,
                children: [
                  (0, D.jsxs)(`span`, {
                    className: E.sourceRow,
                    children: [
                      (0, D.jsx)(`span`, { children: `Engines, projects, versions` }),
                      (0, D.jsx)(W, { kind: e ? `mixed` : `live` }),
                    ],
                  }),
                  (0, D.jsx)(`span`, {
                    className: E.sourceNote,
                    children: e
                      ? `real rows plus authored ones for the gaps, unmarked · click for backend only`
                      : `only what this machine and the account report · click to add authored rows`,
                  }),
                ],
              }),
              (0, D.jsxs)(`div`, {
                className: E.sourceStatic,
                "data-testid": `dev-panel-ue-news-source`,
                children: [
                  (0, D.jsxs)(`span`, {
                    className: E.sourceRow,
                    children: [
                      (0, D.jsx)(`span`, { children: `News` }),
                      (0, D.jsx)(W, { kind: `mock` }),
                    ],
                  }),
                  (0, D.jsx)(`span`, {
                    className: E.sourceNote,
                    children: `live feed blocked by Cloudflare — waiting on an auth-token header`,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      (0, D.jsxs)(`div`, {
        className: E.subGroup,
        children: [
          (0, D.jsx)(`div`, { className: E.sectionTitle, children: `Plugins` }),
          (0, D.jsx)(`div`, { className: E.actions, children: (0, D.jsx)(K, {}) }),
        ],
      }),
    ],
  });
}
function J() {
  let e = o((e) => e.socialPanelOpen),
    t = o((e) => e.toggleSocialPanel);
  return (0, D.jsxs)(`div`, {
    className: E.section,
    children: [
      (0, D.jsx)(`div`, { className: E.sectionTitle, children: `Social panel` }),
      (0, D.jsx)(`div`, {
        className: E.actions,
        children: (0, D.jsx)(`button`, {
          type: `button`,
          className: E.actionBtn,
          onClick: t,
          "aria-pressed": e,
          title: `Shows or hides the docked native social panel. The boot-open default only fires once per session, so this is the way back after it fails or the panel is closed.`,
          "data-testid": `dev-panel-social-panel-toggle`,
          children: `Panel: ${e ? `open` : `closed`} → ${e ? `hide` : `show`}`,
        }),
      }),
    ],
  });
}
function Y({ section: e }) {
  return (0, D.jsxs)(`div`, {
    className: E.section,
    children: [
      (0, D.jsx)(`div`, { className: E.sectionTitle, children: e.title }),
      (0, D.jsx)(`div`, {
        className: E.actions,
        children: e.actions.map((e) => (0, D.jsx)(B, { action: e }, e.label)),
      }),
    ],
  });
}
function X() {
  let [e, t] = (0, T.useState)(!1),
    n = c((e) => e.enabled),
    r = (0, T.useRef)(null);
  if (
    (C(k, r, { active: e, radius: A }),
    (0, T.useEffect)(() => {
      n || t(!1);
    }, [n]),
    (0, T.useEffect)(() => {
      if (!n) return;
      let e = (e) => {
        e.ctrlKey && e.shiftKey && e.key === `D` && (e.preventDefault(), t((e) => !e));
      };
      return window.addEventListener(`keydown`, e), () => window.removeEventListener(`keydown`, e);
    }, [n]),
    !e)
  )
    return null;
  let i = z();
  return (0, D.jsxs)(`div`, {
    className: E.overlay,
    ref: r,
    "data-testid": `dev-panel`,
    children: [
      (0, D.jsxs)(`div`, {
        className: E.header,
        children: [
          (0, D.jsx)(`span`, { className: E.title, children: `Dev Panel` }),
          (0, D.jsx)(`button`, {
            type: `button`,
            className: E.closeBtn,
            onClick: () => t(!1),
            "aria-label": `Close dev panel`,
            children: `x`,
          }),
        ],
      }),
      (0, D.jsx)(q, {}),
      (0, D.jsx)(J, {}),
      (0, D.jsx)(V, {}),
      (0, D.jsx)(U, {}),
      (0, D.jsx)(H, {}),
      i.map((e) => (0, D.jsx)(Y, { section: e }, e.title)),
    ],
  });
}
export { X as DevPanel };
//# sourceMappingURL=DevPanel.js.map
