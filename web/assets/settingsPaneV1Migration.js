import { r as e } from "./rolldown-runtime.js";
import { dr as t, qr as n } from "./main.js";
import { L as r, N as i, P as a } from "./eds.js";
import { n as o } from "./useInstallScanEntryPoint.js";
import { Ft as s, I as c, Pt as l } from "./notificationStore.js";
import { S as u, c as d, x as f } from "./global.js";
import { B as p } from "./EdsViewModeSelect.js";
import { n as m } from "./bindings.js";
import { n as h } from "./unwrapResult.js";
import { n as g, r as _ } from "./SettingsModal.js";
import { Et as v, xt as y } from "./useLaunchArgsPreview.js";
import { n as b } from "./ipc.js";
var x = e(u(), 1);
function S() {
  let [e, t] = (0, x.useState)(`idle`);
  return {
    run: (0, x.useCallback)(async () => {
      t(`running`);
      try {
        await C(),
          await b(`auth_sign_out`),
          await b(`patch_settings`, { patch: { ftueSeen: !1 } }),
          await b(`relaunch`);
      } catch (e) {
        d(`warn`, `Settings.Staff.FirstRunReplayFailed`, `Failed to replay first-run`, {
          ...s(e),
          context: { error: e },
        }),
          t(`error`);
      }
    }, []),
    status: e,
    disabled: e === `running`,
  };
}
async function C() {
  let e = await y(),
    t = e.filter((e) => e.discovering).map((e) => e.source);
  if (t.length > 0) throw Error(`Still scanning: ${t.join(`, `)}. Let it finish, then reset.`);
  for (let t of e) t.enabled && (await v(t.source, !1)), await v(t.source, !0);
}
var w = {
    actions: `JwwLJtlG`,
    outcome: `PLzcMcwf`,
    startOver: `YpsyWR0t`,
    path: `Iq0dWw3Y`,
    entries: `XQ6ihoDM`,
    entry: `V5RlTO0N`,
    key: `SYpzTTk5`,
  },
  T = f();
async function E() {
  return h(await m.runV1SettingsMigration());
}
async function D() {
  return h(await m.previewV1SettingsMigration());
}
function O() {
  return (0, T.jsxs)(T.Fragment, {
    children: [
      (0, T.jsxs)(g, {
        "data-testid": `v1-migration-drill-in`,
        children: [(0, T.jsx)(k, {}), (0, T.jsx)(M, {})],
      }),
      (0, T.jsx)(A, {}),
    ],
  });
}
function k() {
  let { t: e } = p([`settings`]),
    [t, n] = (0, x.useState)({ kind: `idle` }),
    r = t.kind === `running`;
  async function a(e, t) {
    n({ kind: `running` }),
      d(
        `info`,
        `Settings.Staff.MigrationStarted`,
        `staff triggered the previous-launcher settings migration`,
        { context: { previewed: t } },
      );
    try {
      n({ kind: `done`, report: await e(), previewed: t });
    } catch (e) {
      d(
        c(e) ? `warn` : `error`,
        `Settings.Staff.MigrationFailed`,
        `previous-launcher migration failed`,
        { ...s(e), context: { error: l(e) } },
      ),
        n({ kind: `failed`, error: l(e) });
    }
  }
  return (0, T.jsxs)(T.Fragment, {
    children: [
      (0, T.jsx)(_, {
        id: `v1-migration-settings`,
        layout: `stacked`,
        label: e(`settings:developer.v1Migration.steps.settings.label`),
        description: e(`settings:developer.v1Migration.steps.settings.description`),
        children: ({ labelId: t }) =>
          (0, T.jsxs)(`div`, {
            className: w.actions,
            children: [
              (0, T.jsx)(i, {
                variant: `secondary`,
                size: `md`,
                disabled: r,
                loading: r,
                onClick: () => void a(E, !1),
                "aria-describedby": t,
                children: e(`settings:developer.v1Migration.run`),
              }),
              (0, T.jsx)(i, {
                variant: `ghost`,
                size: `md`,
                disabled: r,
                onClick: () => void a(D, !0),
                "aria-describedby": t,
                children: e(`settings:developer.v1Migration.preview`),
              }),
            ],
          }),
      }),
      (0, T.jsx)(I, { state: t }),
    ],
  });
}
function A() {
  let { t: e } = p([`settings`]);
  return (0, T.jsx)(g, {
    heading: e(`settings:developer.replayFirstRun.heading`),
    className: w.startOver,
    children: (0, T.jsx)(j, {}),
  });
}
function j() {
  let { t: e } = p([`settings`]),
    { run: t, status: n, disabled: a } = S();
  return (0, T.jsxs)(T.Fragment, {
    children: [
      (0, T.jsx)(_, {
        id: `v1-migration-replay-first-run`,
        layout: `stacked`,
        label: e(`settings:developer.replayFirstRun.label`),
        description: e(`settings:developer.replayFirstRun.description`),
        children: ({ labelId: r }) =>
          (0, T.jsx)(`div`, {
            className: w.actions,
            children: (0, T.jsx)(i, {
              variant: `secondary`,
              size: `md`,
              onClick: () => void t(),
              disabled: a,
              loading: n === `running`,
              "aria-describedby": r,
              children: e(`settings:developer.replayFirstRun.action`),
            }),
          }),
      }),
      n === `error` &&
        (0, T.jsx)(r, {
          as: `p`,
          variant: `ui-sm`,
          color: `critical`,
          role: `alert`,
          children: e(`settings:developer.replayFirstRun.error`),
        }),
    ],
  });
}
function M() {
  let { offered: e } = o();
  return e ? (0, T.jsx)(N, {}) : (0, T.jsx)(F, {});
}
function N() {
  let { t: e } = p([`settings`]),
    {
      snapshot: t,
      hydrated: r,
      isRunning: a,
      isStarting: o,
      startScan: s,
      refusal: c,
      startError: l,
    } = n(),
    u = a || o || !r,
    d = l ?? c;
  return (0, T.jsxs)(T.Fragment, {
    children: [
      (0, T.jsx)(_, {
        id: `v1-migration-games`,
        layout: `stacked`,
        label: e(`settings:developer.v1Migration.steps.games.label`),
        description: e(`settings:developer.v1Migration.steps.games.description`),
        children: ({ labelId: t }) =>
          (0, T.jsx)(`div`, {
            className: w.actions,
            children: (0, T.jsx)(i, {
              variant: `secondary`,
              size: `md`,
              disabled: u,
              loading: u,
              onClick: () => void s(`settings`),
              "aria-describedby": t,
              children: e(`settings:developer.v1Migration.steps.games.start`),
            }),
          }),
      }),
      (0, T.jsx)(P, { snapshot: t, running: a, error: d }),
    ],
  });
}
function P({ snapshot: e, running: t, error: n }) {
  let { t: i } = p([`settings`]);
  if (n != null)
    return (0, T.jsx)(r, {
      as: `p`,
      variant: `ui-sm`,
      color: `critical`,
      role: `alert`,
      children: i(`settings:developer.v1Migration.steps.games.failed`, { error: String(n) }),
    });
  if (t)
    return (0, T.jsx)(r, {
      as: `p`,
      variant: `ui-sm`,
      color: `secondary`,
      role: `status`,
      children: i(`settings:developer.v1Migration.steps.games.scanning`),
    });
  let a = e.receipt;
  return a
    ? a.games.length === 0
      ? (0, T.jsx)(r, {
          as: `p`,
          variant: `ui-md`,
          color: `secondary`,
          role: `status`,
          children: i(`settings:developer.v1Migration.steps.games.noneImported`),
        })
      : (0, T.jsxs)(`div`, {
          className: w.outcome,
          role: `status`,
          children: [
            (0, T.jsx)(r, {
              as: `p`,
              variant: `ui-md`,
              children: i(`settings:developer.v1Migration.steps.games.importedSummary`, {
                count: a.games.length,
              }),
            }),
            (0, T.jsx)(`ul`, {
              className: w.entries,
              children: a.games.map((e) =>
                (0, T.jsx)(
                  `li`,
                  {
                    className: w.entry,
                    children: (0, T.jsx)(r, { as: `span`, variant: `ui-sm`, children: e.title }),
                  },
                  e.appId.appName,
                ),
              ),
            }),
          ],
        })
    : null;
}
function F() {
  let { t: e } = p([`settings`]);
  return (0, T.jsx)(_, {
    id: `v1-migration-games`,
    layout: `stacked`,
    label: e(`settings:developer.v1Migration.steps.games.label`),
    description: e(`settings:developer.v1Migration.steps.games.disabledReason`),
    children: ({ labelId: t }) =>
      (0, T.jsx)(`div`, {
        className: w.actions,
        children: (0, T.jsx)(i, {
          variant: `secondary`,
          size: `md`,
          disabled: !0,
          "aria-describedby": t,
          children: e(`settings:developer.v1Migration.steps.games.start`),
        }),
      }),
  });
}
function I({ state: e }) {
  let { t: n } = p([`settings`]);
  if (e.kind === `idle` || e.kind === `running`) return null;
  if (e.kind === `failed`)
    return (0, T.jsx)(r, {
      as: `p`,
      variant: `ui-sm`,
      color: `critical`,
      role: `alert`,
      children: n(`settings:developer.v1Migration.failed`, { error: e.error }),
    });
  let { report: i, previewed: a } = e;
  if (i.configPath === null)
    return (0, T.jsx)(r, {
      as: `p`,
      variant: `ui-md`,
      color: `secondary`,
      role: `status`,
      children: n(`settings:developer.v1Migration.noConfigFound`),
    });
  let o = i.entries.filter((e) => e.status === `carried`),
    s = i.entries.filter((e) => e.status === `unreadable` || e.status === `accountUnknown`),
    c = !a && !i.applied;
  return (0, T.jsxs)(`div`, {
    className: w.outcome,
    role: `status`,
    children: [
      (0, T.jsx)(r, {
        as: `p`,
        variant: `ui-md`,
        color: c ? `critical` : void 0,
        children: c
          ? n(`settings:developer.v1Migration.saveFailed`)
          : n(
              a
                ? `settings:developer.v1Migration.previewSummary`
                : `settings:developer.v1Migration.appliedSummary`,
              { count: o.length },
            ),
      }),
      (0, T.jsx)(r, {
        as: `p`,
        variant: `ui-sm`,
        color: `secondary`,
        className: w.path,
        children: (0, T.jsx)(t, { children: i.configPath }),
      }),
      i.account.kind === `ambiguous` &&
        (0, T.jsx)(r, {
          as: `p`,
          variant: `ui-sm`,
          color: `warning`,
          children: n(`settings:developer.v1Migration.severalAccounts`),
        }),
      o.length === 0 && s.length === 0
        ? (0, T.jsx)(r, {
            as: `p`,
            variant: `ui-sm`,
            color: `secondary`,
            children: n(`settings:developer.v1Migration.nothingToCarry`),
          })
        : (0, T.jsx)(`ul`, {
            className: w.entries,
            children: [...o, ...s].map((e) =>
              (0, T.jsxs)(
                `li`,
                {
                  className: w.entry,
                  children: [
                    (0, T.jsx)(r, {
                      as: `span`,
                      variant: `ui-sm`,
                      className: w.key,
                      children: e.v1Key,
                    }),
                    (0, T.jsx)(L, { status: e.status }),
                    e.value !== null &&
                      (0, T.jsx)(r, {
                        as: `span`,
                        variant: `ui-sm`,
                        color: `secondary`,
                        children: e.value,
                      }),
                  ],
                },
                e.v1Key,
              ),
            ),
          }),
    ],
  });
}
function L({ status: e }) {
  let { t } = p([`settings`]);
  return (0, T.jsx)(a, {
    variant: e === `carried` ? `success` : `warning`,
    children: t(`settings:developer.v1Migration.status.${e}`),
  });
}
export { O as default };
//# sourceMappingURL=settingsPaneV1Migration.js.map
