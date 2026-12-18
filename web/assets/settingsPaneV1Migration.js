import { r as e } from "./rolldown-runtime.js";
import { ci as t, wr as n } from "./main.js";
import { F as r, P as i, R as a } from "./eds.js";
import { n as o } from "./useInstallScanEntryPoint.js";
import { Lt as s, R as c, Rt as l } from "./notificationStore.js";
import { C as u, S as d, l as f } from "./global.js";
import { B as p } from "./EdsViewModeSelect.js";
import { n as m } from "./bindings.js";
import { n as h } from "./unwrapResult.js";
import { a as g, i as _ } from "./SettingsModal.js";
import { Et as v, jt as y } from "./useLaunchArgsPreview.js";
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
        f(`warn`, `Settings.Staff.FirstRunReplayFailed`, `Failed to replay first-run`, {
          ...l(e),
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
  let e = await v(),
    t = e.filter((e) => e.discovering).map((e) => e.source);
  if (t.length > 0) throw Error(`Still scanning: ${t.join(`, `)}. Let it finish, then reset.`);
  for (let t of e) t.enabled && (await y(t.source, !1)), await y(t.source, !0);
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
  T = d();
async function E() {
  return h(await m.runV1SettingsMigration());
}
async function D() {
  return h(await m.previewV1SettingsMigration());
}
function O() {
  return (0, T.jsxs)(T.Fragment, {
    children: [
      (0, T.jsxs)(_, {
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
      f(
        `info`,
        `Settings.Staff.MigrationStarted`,
        `staff triggered the previous-launcher settings migration`,
        { context: { previewed: t } },
      );
    try {
      n({ kind: `done`, report: await e(), previewed: t });
    } catch (e) {
      f(
        c(e) ? `warn` : `error`,
        `Settings.Staff.MigrationFailed`,
        `previous-launcher migration failed`,
        { ...l(e), context: { error: s(e) } },
      ),
        n({ kind: `failed`, error: s(e) });
    }
  }
  return (0, T.jsxs)(T.Fragment, {
    children: [
      (0, T.jsx)(g, {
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
                loading: r,
                onClick: () => void a(E, !1),
                "aria-describedby": t,
                children: e(`settings:developer.v1Migration.run`),
              }),
              (0, T.jsx)(i, {
                variant: `ghost`,
                size: `md`,
                busy: r,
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
  return (0, T.jsx)(_, {
    heading: e(`settings:developer.replayFirstRun.heading`),
    className: w.startOver,
    children: (0, T.jsx)(j, {}),
  });
}
function j() {
  let { t: e } = p([`settings`]),
    { run: t, status: n, disabled: r } = S();
  return (0, T.jsxs)(T.Fragment, {
    children: [
      (0, T.jsx)(g, {
        id: `v1-migration-replay-first-run`,
        layout: `stacked`,
        label: e(`settings:developer.replayFirstRun.label`),
        description: e(`settings:developer.replayFirstRun.description`),
        children: ({ labelId: a }) =>
          (0, T.jsx)(`div`, {
            className: w.actions,
            children: (0, T.jsx)(i, {
              variant: `secondary`,
              size: `md`,
              onClick: () => void t(),
              disabled: r,
              loading: n === `running`,
              "aria-describedby": a,
              children: e(`settings:developer.replayFirstRun.action`),
            }),
          }),
      }),
      n === `error` &&
        (0, T.jsx)(a, {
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
      snapshot: n,
      hydrated: r,
      isRunning: a,
      isStarting: o,
      startScan: s,
      refusal: c,
      startError: l,
    } = t(),
    u = a || o || !r,
    d = l ?? c;
  return (0, T.jsxs)(T.Fragment, {
    children: [
      (0, T.jsx)(g, {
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
              loading: u,
              onClick: () => void s(`settings`),
              "aria-describedby": t,
              children: e(`settings:developer.v1Migration.steps.games.start`),
            }),
          }),
      }),
      (0, T.jsx)(P, { snapshot: n, running: a, error: d }),
    ],
  });
}
function P({ snapshot: e, running: t, error: n }) {
  let { t: r } = p([`settings`]);
  if (n != null)
    return (0, T.jsx)(a, {
      as: `p`,
      variant: `ui-sm`,
      color: `critical`,
      role: `alert`,
      children: r(`settings:developer.v1Migration.steps.games.failed`, { error: String(n) }),
    });
  if (t)
    return (0, T.jsx)(a, {
      as: `p`,
      variant: `ui-sm`,
      color: `secondary`,
      role: `status`,
      children: r(`settings:developer.v1Migration.steps.games.scanning`),
    });
  let i = e.receipt;
  return i
    ? i.games.length === 0
      ? (0, T.jsx)(a, {
          as: `p`,
          variant: `ui-md`,
          color: `secondary`,
          role: `status`,
          children: r(`settings:developer.v1Migration.steps.games.noneImported`),
        })
      : (0, T.jsxs)(`div`, {
          className: w.outcome,
          role: `status`,
          children: [
            (0, T.jsx)(a, {
              as: `p`,
              variant: `ui-md`,
              children: r(`settings:developer.v1Migration.steps.games.importedSummary`, {
                count: i.games.length,
              }),
            }),
            (0, T.jsx)(`ul`, {
              className: w.entries,
              children: i.games.map((e) =>
                (0, T.jsx)(
                  `li`,
                  {
                    className: w.entry,
                    children: (0, T.jsx)(a, { as: `span`, variant: `ui-sm`, children: e.title }),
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
  return (0, T.jsx)(g, {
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
  let { t } = p([`settings`]);
  if (e.kind === `idle` || e.kind === `running`) return null;
  if (e.kind === `failed`)
    return (0, T.jsx)(a, {
      as: `p`,
      variant: `ui-sm`,
      color: `critical`,
      role: `alert`,
      children: t(`settings:developer.v1Migration.failed`, { error: e.error }),
    });
  let { report: r, previewed: i } = e;
  if (r.configPath === null)
    return (0, T.jsx)(a, {
      as: `p`,
      variant: `ui-md`,
      color: `secondary`,
      role: `status`,
      children: t(`settings:developer.v1Migration.noConfigFound`),
    });
  let o = r.entries.filter((e) => e.status === `carried`),
    s = r.entries.filter((e) => e.status === `unreadable` || e.status === `accountUnknown`),
    c = !i && !r.applied;
  return (0, T.jsxs)(`div`, {
    className: w.outcome,
    role: `status`,
    children: [
      (0, T.jsx)(a, {
        as: `p`,
        variant: `ui-md`,
        color: c ? `critical` : void 0,
        children: c
          ? t(`settings:developer.v1Migration.saveFailed`)
          : t(
              i
                ? `settings:developer.v1Migration.previewSummary`
                : `settings:developer.v1Migration.appliedSummary`,
              { count: o.length },
            ),
      }),
      (0, T.jsx)(a, {
        as: `p`,
        variant: `ui-sm`,
        color: `secondary`,
        className: w.path,
        children: (0, T.jsx)(n, { children: r.configPath }),
      }),
      r.account.kind === `ambiguous` &&
        (0, T.jsx)(a, {
          as: `p`,
          variant: `ui-sm`,
          color: `warning`,
          children: t(`settings:developer.v1Migration.severalAccounts`),
        }),
      o.length === 0 && s.length === 0
        ? (0, T.jsx)(a, {
            as: `p`,
            variant: `ui-sm`,
            color: `secondary`,
            children: t(`settings:developer.v1Migration.nothingToCarry`),
          })
        : (0, T.jsx)(`ul`, {
            className: w.entries,
            children: [...o, ...s].map((e) =>
              (0, T.jsxs)(
                `li`,
                {
                  className: w.entry,
                  children: [
                    (0, T.jsx)(a, {
                      as: `span`,
                      variant: `ui-sm`,
                      className: w.key,
                      children: e.v1Key,
                    }),
                    (0, T.jsx)(L, { status: e.status }),
                    e.value !== null &&
                      (0, T.jsx)(a, {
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
  return (0, T.jsx)(r, {
    variant: e === `carried` ? `success` : `warning`,
    children: t(`settings:developer.v1Migration.status.${e}`),
  });
}
export { O as default };
//# sourceMappingURL=settingsPaneV1Migration.js.map
