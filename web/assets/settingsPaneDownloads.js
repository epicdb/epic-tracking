import { r as e } from "./rolldown-runtime.js";
import { L as t, N as n, b as r, d as i, h as a, j as o } from "./eds.js";
import { c as s, d as ee, f as c, o as te, s as l, t as u } from "./useByteFormatters.js";
import { o as ne } from "./useEngines.js";
import { i as d, r as re } from "./engineInstallRoot.js";
import { t as f } from "./useChangeInstallDir.js";
import { Y as ie } from "./useLaunchArgsPreview.js";
import { a as p, i as ae, n as oe, r as m } from "./SettingsModal.js";
import { C as se, S as ce, i as le, l as h, n as g, s as _ } from "./global.js";
import {
  B as ue,
  G as de,
  It as fe,
  K as pe,
  L as v,
  Lt as y,
  Q as me,
  R as b,
  d as x,
  ft as he,
  tt as S,
} from "./notificationStore.js";
import { B as C, r as ge } from "./EdsViewModeSelect.js";
import { dr as w } from "./main.js";
import { n as T } from "./bindings.js";
import { r as E } from "./unwrapResult.js";
var D = e(se(), 1),
  O = {
    pathRow: `TfeidgsW`,
    pathField: `nxFHV8Va`,
    limitRow: `-TnkLEaA`,
    limitField: `WfL1LpF0`,
    unit: `pA6YKMOc`,
    timeField: `ptOUmZ-t`,
    timeError: `yR32cZT9`,
  };
function _e(e) {
  return e == null ? null : Math.max(256, Math.floor(e / 2));
}
function ve(e, t) {
  let n = e.trim();
  if (!/^\d+$/.test(n)) return;
  let r = Number(n);
  return Math.min(Math.max(r, 256), t ?? 2 ** 53 - 1);
}
function k(e) {
  let t = ((Math.trunc(e) % 1440) + 1440) % 1440,
    n = Math.floor(t / 60),
    r = t % 60;
  return `${String(n).padStart(2, `0`)}:${String(r).padStart(2, `0`)}`;
}
function ye(e) {
  let t = /^(\d{1,2}):(\d{2})$/.exec(e.trim());
  if (!t) return null;
  let n = Number(t[1]),
    r = Number(t[2]);
  return n > 23 || r > 59 ? null : n * 60 + r;
}
function be(e, t, n = c()) {
  return t === `bits` ? (e * 8) / l ** 2 : e / n ** 2;
}
function xe(e, t, n = c()) {
  return t === `bits` ? (e * l ** 2) / 8 : e * n ** 2;
}
function A(e, t, n = c()) {
  return e == null || e <= 0 ? `` : String(Math.round(be(e, t, n) * 100) / 100);
}
var Se = /^[+-]?(?:\d+[.,]?\d*|[.,]\d+)$/;
function j(e, t, n = c()) {
  let r = e.trim();
  if (!r) return null;
  if (!Se.test(r)) return;
  let i = Number(r.replace(`,`, `.`));
  if (Number.isFinite(i)) return i <= 0 ? null : xe(i, t, n);
}
function Ce(e, t, n, r = c()) {
  if (e !== A(t, n, r)) return j(e, n, r);
}
var M = ce(),
  N = `schedule-time-error`,
  we = [`bits`, `bytes`];
function Te() {
  let { t: e, i18n: r } = C(`settings`),
    { data: o } = ie(),
    c = f(),
    l = d(o?.defaultInstallDir ?? ``),
    u = ne(),
    se = pe(),
    ce = re({ defaultInstallDir: o?.defaultInstallDir ?? ``, toolsInstallDir: null }, u ?? [], se),
    le = f(`toolsInstallDir`, ce),
    _ = d(o?.toolsInstallDir ?? ``),
    ue = d(ce),
    fe = p(`downloadSpeedUnit`),
    v = p(`automaticDownloadsEnabled`),
    y = p(`autoLaunchOnDownloadComplete`),
    b = p(`downloadScheduleEnabled`),
    x = p(`downloadScheduleStartMinute`),
    he = p(`downloadScheduleEndMinute`),
    S = p(`verifyFilesOnDrive`),
    w = p(`verifyAllFilesOnUpdate`),
    T = p(`updateGamesWhilePlaying`),
    E = p(`inPlaceEngineUpdates`),
    be = p(`downloadMemoryLimitMb`),
    xe = p(`downloadSpeedLimit`),
    Se = p(`downloadSpeedLimitGameplay`),
    j = o?.downloadSpeedUnit ?? `bits`,
    Te = te(j),
    P = (t) => `${e(`downloads.speedUnit.${t}`)} (${ee(t, r.language)})`,
    F = s(de()),
    I = o?.downloadSpeedLimit ?? null,
    L = o?.downloadSpeedLimitGameplay ?? null,
    [R, z] = (0, D.useState)(``),
    [B, V] = (0, D.useState)(``);
  (0, D.useEffect)(() => {
    z(A(I, j, F)), V(A(L, j, F));
  }, [I, L, j, F]);
  let Ee = {
      downloadSpeedLimit: { draft: R, setDraft: z, stored: I, setting: xe },
      downloadSpeedLimitGameplay: { draft: B, setDraft: V, stored: L, setting: Se },
    },
    H = (e) => {
      let { draft: t, setDraft: n, stored: r, setting: i } = Ee[e],
        a = Ce(t, r, j, F);
      if (a !== void 0) {
        i.setValue(a);
        return;
      }
      let o = A(r, j, F);
      t !== o &&
        (h(`debug`, `Settings.Downloads.SpeedLimitRejected`, `speed limit entry is not a number`, {
          context: { field: e, draft: t, kept: r },
        }),
        n(o));
    },
    U = _e(me()),
    W = o?.downloadMemoryLimitMb ?? 2048,
    [G, K] = (0, D.useState)(``);
  (0, D.useEffect)(() => K(String(W)), [W]);
  let De = () => {
      let e = ve(G, U) ?? W;
      K(String(e)), e !== W && be.setValue(e);
    },
    q = o?.downloadScheduleStartMinute ?? 1320,
    J = o?.downloadScheduleEndMinute ?? 360,
    [Oe, Y] = (0, D.useState)(``),
    [ke, X] = (0, D.useState)(``),
    [Z, Q] = (0, D.useState)(!1);
  (0, D.useEffect)(() => {
    Y(k(q)), X(k(J));
  }, [q, J]);
  let Ae = ({ draft: e, stored: t, other: n, save: r }) => {
      let i = ye(e);
      i === null
        ? (Y(k(q)), X(k(J)), Q(!1))
        : i === n
          ? (Y(k(q)), X(k(J)), Q(!0))
          : (Q(!1), i !== t && r(i));
    },
    je = {
      speedLimit: () => H(`downloadSpeedLimit`),
      gameplayLimit: () => H(`downloadSpeedLimitGameplay`),
      memoryLimit: De,
      scheduleStart: () => Ae({ draft: Oe, stored: q, other: J, save: x.setValue }),
      scheduleEnd: () => Ae({ draft: ke, stored: J, other: q, save: he.setValue }),
    },
    Me = (0, D.useRef)(je);
  (0, D.useEffect)(() => {
    Me.current = je;
  });
  let Ne = (0, D.useRef)(null);
  (0, D.useEffect)(
    () => () => {
      let e = Ne.current;
      e && Me.current[e]();
    },
    [],
  );
  let $ = (e) => ({
    onFocus: () => {
      Ne.current = e;
    },
    onBlur: () => {
      (Ne.current = null), je[e]();
    },
  });
  return (0, M.jsxs)(oe, {
    heading: e(`nav.downloads`),
    "data-testid": `settings-downloads-section`,
    children: [
      (0, M.jsx)(m, {
        layout: `stacked`,
        id: `install-dir`,
        label: e(`downloads.defaultInstallDirectory`),
        children: ({ labelId: t }) =>
          (0, M.jsxs)(`div`, {
            className: O.pathRow,
            children: [
              (0, M.jsx)(i, {
                "data-testid": g.settingsPage.installDirInput,
                className: O.pathField,
                value: l,
                dir: `ltr`,
                onChange: () => {},
                readOnly: !0,
                "aria-labelledby": t,
              }),
              (0, M.jsx)(n, {
                variant: `secondary`,
                size: `md`,
                onClick: () => void c(),
                "data-testid": g.settingsPage.installDirChangeBtn,
                "aria-labelledby": t,
                children: e(`downloads.changeInstallDirectory`),
              }),
            ],
          }),
      }),
      (0, M.jsx)(m, {
        layout: `stacked`,
        id: `tools-install-dir`,
        label: e(`downloads.toolsInstallDirectory`),
        children: ({ labelId: t }) =>
          (0, M.jsxs)(`div`, {
            className: O.pathRow,
            children: [
              (0, M.jsx)(i, {
                "data-testid": g.settingsPage.toolsInstallDirInput,
                className: O.pathField,
                value: _,
                placeholder: ue,
                dir: `ltr`,
                onChange: () => {},
                readOnly: !0,
                "aria-labelledby": t,
              }),
              (0, M.jsx)(n, {
                "data-testid": g.settingsPage.toolsInstallDirChangeBtn,
                variant: `secondary`,
                size: `md`,
                onClick: () => void le(),
                "aria-labelledby": t,
                children: e(`downloads.changeInstallDirectory`),
              }),
            ],
          }),
      }),
      (0, M.jsx)(m, {
        layout: `stacked`,
        id: `speed-display`,
        label: e(`downloads.speedUnit.title`),
        description: e(`downloads.speedUnit.description`),
        "data-testid": g.settingsPage.downloadSpeedUnitDropdown,
        children: ({ labelId: e }) =>
          (0, M.jsx)(ge, {
            trigger: (0, M.jsx)(ae, { wide: !0, label: P(j) }),
            matchTriggerWidth: !0,
            items: we.map((e) => ({ value: e, label: P(e) })),
            onSelect: (e) => {
              let t = we.find((t) => t === e);
              t && fe.setValue(t);
            },
            "aria-labelledby": e,
          }),
      }),
      (0, M.jsx)(m, {
        id: `speed-limit`,
        label: e(`downloads.speedLimit.title`),
        description: e(`downloads.speedLimit.description`),
        children: ({ labelId: n, descriptionId: r }) =>
          (0, M.jsxs)(`div`, {
            className: O.limitRow,
            children: [
              (0, M.jsx)(i, {
                className: O.limitField,
                "data-testid": g.settingsPage.downloadSpeedLimitInput,
                value: R,
                onChange: z,
                ...$(`speedLimit`),
                placeholder: e(`downloads.speedLimit.unlimited`),
                inputMode: `decimal`,
                "aria-labelledby": n,
                "aria-describedby": r,
              }),
              (0, M.jsx)(t, {
                as: `span`,
                variant: `ui-md`,
                color: `secondary`,
                className: O.unit,
                children: Te,
              }),
            ],
          }),
      }),
      (0, M.jsx)(m, {
        id: `gameplay-speed-limit`,
        label: e(`downloads.gameplayLimit.title`),
        description: e(`downloads.gameplayLimit.description`),
        children: ({ labelId: n, descriptionId: r }) =>
          (0, M.jsxs)(`div`, {
            className: O.limitRow,
            children: [
              (0, M.jsx)(i, {
                className: O.limitField,
                "data-testid": g.settingsPage.gameplaySpeedLimitInput,
                value: B,
                onChange: V,
                ...$(`gameplayLimit`),
                placeholder: e(`downloads.gameplayLimit.unlimited`),
                inputMode: `decimal`,
                "aria-labelledby": n,
                "aria-describedby": r,
              }),
              (0, M.jsx)(t, {
                as: `span`,
                variant: `ui-md`,
                color: `secondary`,
                className: O.unit,
                children: Te,
              }),
            ],
          }),
      }),
      (0, M.jsx)(m, {
        id: `automatic-downloads`,
        label: e(`downloads.automaticDownloads.title`),
        description: e(`downloads.automaticDownloads.description`),
        children: ({ labelId: e, descriptionId: t }) =>
          (0, M.jsx)(a, {
            size: `lg`,
            checked: v.value ?? !0,
            onChange: (e) => void v.setValue(e),
            disabled: v.isPending,
            "data-testid": g.settingsPage.automaticDownloadsToggle,
            "aria-labelledby": e,
            "aria-describedby": t,
          }),
      }),
      (0, M.jsx)(m, {
        id: `auto-launch`,
        label: e(`downloads.autoLaunchOnDownloadComplete.title`),
        description: e(`downloads.autoLaunchOnDownloadComplete.description`),
        children: ({ labelId: e, descriptionId: t }) =>
          (0, M.jsx)(a, {
            size: `lg`,
            checked: y.value ?? !1,
            onChange: (e) => void y.setValue(e),
            disabled: y.isPending,
            "data-testid": g.settingsPage.autoLaunchOnDownloadCompleteToggle,
            "aria-labelledby": e,
            "aria-describedby": t,
          }),
      }),
      (0, M.jsx)(m, {
        id: `scheduled-downloads`,
        label: e(`downloads.downloadSchedule.title`),
        description: e(`downloads.downloadSchedule.description`),
        children: ({ labelId: e, descriptionId: t }) =>
          (0, M.jsx)(a, {
            size: `lg`,
            "data-testid": g.settingsPage.downloadScheduleToggle,
            checked: b.value ?? !1,
            onChange: (e) => {
              Q(!1), b.setValue(e);
            },
            disabled: b.isPending,
            "aria-labelledby": e,
            "aria-describedby": t,
          }),
      }),
      b.value &&
        (0, M.jsxs)(M.Fragment, {
          children: [
            (0, M.jsx)(m, {
              id: `schedule-start`,
              label: e(`downloads.downloadSchedule.startTime`),
              children: ({ labelId: e }) =>
                (0, M.jsx)(i, {
                  "data-testid": g.settingsPage.downloadScheduleStartInput,
                  className: O.timeField,
                  type: `time`,
                  value: Oe,
                  onChange: Y,
                  ...$(`scheduleStart`),
                  onKeyDown: (e) => {
                    e.key === `Enter` && e.currentTarget.blur();
                  },
                  error: Z,
                  "aria-describedby": Z ? N : void 0,
                  disabled: x.isPending,
                  "aria-labelledby": e,
                }),
            }),
            (0, M.jsx)(m, {
              id: `schedule-end`,
              label: e(`downloads.downloadSchedule.endTime`),
              children: ({ labelId: e }) =>
                (0, M.jsx)(i, {
                  "data-testid": g.settingsPage.downloadScheduleEndInput,
                  className: O.timeField,
                  type: `time`,
                  value: ke,
                  onChange: X,
                  ...$(`scheduleEnd`),
                  onKeyDown: (e) => {
                    e.key === `Enter` && e.currentTarget.blur();
                  },
                  error: Z,
                  "aria-describedby": Z ? N : void 0,
                  disabled: he.isPending,
                  "aria-labelledby": e,
                }),
            }),
            Z &&
              (0, M.jsx)(t, {
                as: `p`,
                variant: `ui-md`,
                className: O.timeError,
                role: `alert`,
                id: N,
                children: e(`downloads.downloadSchedule.equalTimesError`),
              }),
          ],
        }),
      (0, M.jsx)(m, {
        id: `verify-on-drive`,
        label: e(`downloads.verifyFilesOnDrive.title`),
        description: e(`downloads.verifyFilesOnDrive.description`),
        children: ({ labelId: e, descriptionId: t }) =>
          (0, M.jsx)(a, {
            size: `lg`,
            checked: S.value ?? !1,
            onChange: (e) => void S.setValue(e),
            disabled: S.isPending,
            "data-testid": g.settingsPage.verifyFilesOnDriveToggle,
            "aria-labelledby": e,
            "aria-describedby": t,
          }),
      }),
      (0, M.jsx)(m, {
        id: `verify-on-update`,
        label: e(`downloads.verifyAllFilesOnUpdate.title`),
        description: e(`downloads.verifyAllFilesOnUpdate.description`),
        children: ({ labelId: e, descriptionId: t }) =>
          (0, M.jsx)(a, {
            size: `lg`,
            checked: w.value ?? !1,
            onChange: (e) => void w.setValue(e),
            disabled: w.isPending,
            "data-testid": g.settingsPage.verifyAllFilesOnUpdateToggle,
            "aria-labelledby": e,
            "aria-describedby": t,
          }),
      }),
      (0, M.jsx)(m, {
        id: `update-while-playing`,
        label: e(`downloads.updateGamesWhilePlaying.title`),
        description: e(`downloads.updateGamesWhilePlaying.description`),
        children: ({ labelId: e, descriptionId: t }) =>
          (0, M.jsx)(a, {
            size: `lg`,
            checked: T.value ?? !1,
            onChange: (e) => void T.setValue(e),
            disabled: T.isPending,
            "data-testid": g.settingsPage.updateGamesWhilePlayingToggle,
            "aria-labelledby": e,
            "aria-describedby": t,
          }),
      }),
      (0, M.jsx)(m, {
        id: `in-place-engine-updates`,
        label: e(`downloads.inPlaceEngineUpdates.title`),
        description: e(`downloads.inPlaceEngineUpdates.description`),
        children: ({ labelId: e, descriptionId: t }) =>
          (0, M.jsx)(a, {
            size: `lg`,
            checked: E.value ?? !1,
            onChange: (e) => void E.setValue(e),
            disabled: E.isPending,
            "data-testid": g.settingsPage.inPlaceEngineUpdatesToggle,
            "aria-labelledby": e,
            "aria-describedby": t,
          }),
      }),
      (0, M.jsx)(m, {
        id: `download-memory-limit`,
        label: e(`downloads.memoryLimit.title`),
        description:
          U == null
            ? e(`downloads.memoryLimit.descriptionUnknownMax`)
            : e(`downloads.memoryLimit.description`, { min: 256, max: U }),
        info: e(`downloads.memoryLimit.info`),
        children: ({ labelId: n, descriptionId: r }) =>
          (0, M.jsxs)(`div`, {
            className: O.limitRow,
            children: [
              (0, M.jsx)(i, {
                className: O.limitField,
                value: G,
                onChange: K,
                ...$(`memoryLimit`),
                inputMode: `numeric`,
                "data-testid": g.settingsPage.downloadMemoryLimitInput,
                "aria-labelledby": n,
                "aria-describedby": r,
              }),
              (0, M.jsx)(t, {
                as: `span`,
                variant: `ui-md`,
                color: `secondary`,
                className: O.unit,
                children: e(`downloads.memoryLimit.unit`),
              }),
            ],
          }),
      }),
    ],
  });
}
var P = {
    body: `lwaH0k28`,
    text: `Zq0w-C5q`,
    list: `kpyOPTYF`,
    item: `ug3ZxhXx`,
    itemText: `q39G1rK9`,
    title: `S--VNyY-`,
  },
  F = g.settingsPage;
function I({ isOpen: e, onClose: i, state: a }) {
  let { t: s } = C([`settings`, `common`]),
    { t: ee } = C(`errors`),
    c = u(),
    te = (0, D.useId)(),
    { leftovers: l, removing: ne, removeError: d, freedBytes: re, removedCount: f } = a;
  return (0, M.jsx)(r, {
    isOpen: e,
    onClose: i,
    title: s(`settings:downloads.fab.leftovers.dialog.title`),
    "aria-describedby": te,
    "data-testid": F.fabLeftoversDialog,
    variant: `v2`,
    titleGap: `sm`,
    size: `md`,
    footer: (0, M.jsxs)(o, {
      children: [
        (0, M.jsx)(n, {
          type: `button`,
          variant: `secondary`,
          onClick: i,
          "data-testid": F.fabLeftoversCloseButton,
          children: s(`common:actions.close`),
        }),
        (0, M.jsx)(n, {
          type: `button`,
          variant: `primary`,
          disabled: ne || l.length === 0,
          onClick: () => a.remove(l),
          "data-testid": F.fabLeftoversRemoveAllButton,
          children: s(`settings:downloads.fab.leftovers.dialog.removeAll`),
        }),
      ],
    }),
    children: (0, M.jsxs)(`div`, {
      className: P.body,
      children: [
        (0, M.jsx)(t, {
          as: `p`,
          variant: `body-sm`,
          color: `secondary`,
          id: te,
          className: P.text,
          children: s(`settings:downloads.fab.leftovers.dialog.description`),
        }),
        l.length === 0
          ? (0, M.jsx)(t, {
              as: `p`,
              variant: `body-md`,
              color: `secondary`,
              className: P.text,
              children: s(`settings:downloads.fab.leftovers.dialog.nothingLeft`),
            })
          : (0, M.jsx)(`ul`, {
              className: P.list,
              children: l.map((e) =>
                (0, M.jsxs)(
                  `li`,
                  {
                    className: P.item,
                    "data-testid": F.fabLeftoverItem,
                    "data-listing-uid": e.listingUid,
                    children: [
                      (0, M.jsxs)(`div`, {
                        className: P.itemText,
                        children: [
                          (0, M.jsx)(t, {
                            as: `span`,
                            variant: `body-md`,
                            className: P.title,
                            children: (0, M.jsx)(w, { children: e.title }),
                          }),
                          (0, M.jsx)(t, {
                            as: `span`,
                            variant: `body-sm`,
                            color: `secondary`,
                            children:
                              e.bytes === null
                                ? s(`settings:downloads.fab.leftovers.calculating`)
                                : c(e.bytes),
                          }),
                        ],
                      }),
                      (0, M.jsx)(n, {
                        type: `button`,
                        variant: `secondary`,
                        size: `sm`,
                        disabled: ne,
                        onClick: () => a.remove([e]),
                        "data-testid": F.fabLeftoverRemoveButton,
                        children: s(`settings:downloads.fab.leftovers.dialog.remove`),
                      }),
                    ],
                  },
                  e.listingUid,
                ),
              ),
            }),
        f > 0 &&
          (0, M.jsx)(t, {
            as: `p`,
            variant: `body-md`,
            role: `status`,
            className: P.text,
            "data-testid": F.fabLeftoversFreed,
            children:
              re > 0
                ? s(`settings:downloads.fab.leftovers.dialog.freed`, { size: c(re) })
                : s(`settings:downloads.fab.leftovers.dialog.removed`, { count: f }),
          }),
        d != null &&
          (0, M.jsx)(t, {
            as: `p`,
            variant: `body-md`,
            color: `critical`,
            role: `alert`,
            className: P.text,
            "data-testid": F.fabLeftoversError,
            "data-error-code": b(d) ? d.code : void 0,
            children: ue(d, ee),
          }),
      ],
    }),
  });
}
var L = [`fab`, `leftovers`],
  R = { removing: !1, freedBytes: 0, removedCount: 0, error: null },
  z = le(() => ({ ...R, dialogOpen: !1 }));
function B(e) {
  z.setState({ dialogOpen: e });
}
function V() {
  z.getState().removing || z.setState(R);
}
async function Ee(e, t, n) {
  let r = z;
  if (r.getState().removing) return;
  r.setState({ removing: !0, error: null });
  let i = 0,
    a = 0;
  try {
    for (let t of e)
      await E(T.fabRemoveLeftover(t.listingUid)),
        (i += 1),
        (a += t.bytes ?? 0),
        r.setState((e) => ({
          removedCount: e.removedCount + 1,
          freedBytes: e.freedBytes + (t.bytes ?? 0),
        }));
    if (!r.getState().dialogOpen) {
      let e =
        a > 0
          ? _.t(`settings:downloads.fab.leftovers.toast.removedFreed`, { count: i, size: t(a) })
          : _.t(`settings:downloads.fab.leftovers.toast.removed`, { count: i });
      x.getState().addToast(e, `success`);
    }
  } catch (e) {
    h(
      `warn`,
      `Settings.Downloads.FabLeftoverRemoveFailed`,
      `removing a leftover Fab download failed`,
      { ...y(e), context: { error: fe(e) } },
    ),
      r.setState({ error: e }),
      r.getState().dialogOpen || x.getState().addToast(H(e), `error`, void 0, { ...v(e) });
  } finally {
    r.setState({ removing: !1 }), n.invalidateQueries({ queryKey: L });
  }
}
function H(e) {
  let t = ue(e, _.getFixedT(null, `errors`));
  return _.t(`settings:downloads.fab.leftovers.toast.failed`, { error: t });
}
async function U(e) {
  try {
    return await E(T.fabListLeftovers(e));
  } catch (t) {
    throw (
      (h(
        `warn`,
        `Settings.Downloads.FabLeftoversReadFailed`,
        `reading leftover Fab downloads failed`,
        { ...y(t), context: { sizes: e, error: fe(t) } },
      ),
      t)
    );
  }
}
function W() {
  let e = he(),
    t = u(),
    n = z(),
    r = { retry: !1, refetchOnWindowFocus: !1, meta: { errorReported: !0 } },
    i = S({ queryKey: [...L, `listed`], queryFn: () => U(!1), ...r }),
    a = S({
      queryKey: [...L, `measured`],
      queryFn: () => U(!0),
      enabled: (i.data?.length ?? 0) > 0,
      ...r,
    }),
    o = new Map(a.data?.map((e) => [e.listingUid, e.bytes])),
    s = (i.data ?? []).map((e) => ({ ...e, bytes: o.get(e.listingUid) ?? null }));
  return {
    leftovers: s,
    totalBytes: s.every((e) => e.bytes !== null) ? s.reduce((e, t) => e + (t.bytes ?? 0), 0) : null,
    remove: (n) => void Ee(n, t, e),
    removing: n.removing,
    removeError: n.error,
    freedBytes: n.freedBytes,
    removedCount: n.removedCount,
    resetRemoval: V,
  };
}
function G() {
  let { t: e } = C(`settings`),
    t = u(),
    [r, i] = (0, D.useState)(!1),
    a = W();
  (0, D.useEffect)(() => (B(r), () => B(!1)), [r]);
  let o = a.removedCount > 0 || a.removeError != null;
  return a.leftovers.length === 0 && !r && !a.removing && !o
    ? null
    : (0, M.jsxs)(M.Fragment, {
        children: [
          (0, M.jsx)(oe, {
            heading: e(`downloads.fab.heading`),
            children: (0, M.jsx)(m, {
              id: `fab-leftovers`,
              label: e(`downloads.fab.leftovers.title`),
              description: a.removing
                ? e(`downloads.fab.leftovers.removing`)
                : a.removeError == null
                  ? a.leftovers.length === 0 && a.freedBytes > 0
                    ? e(`downloads.fab.leftovers.dialog.freed`, { size: t(a.freedBytes) })
                    : a.leftovers.length === 0
                      ? e(`downloads.fab.leftovers.dialog.removed`, { count: a.removedCount })
                      : a.totalBytes === null
                        ? e(`downloads.fab.leftovers.calculating`)
                        : e(`downloads.fab.leftovers.description`, { size: t(a.totalBytes) })
                  : H(a.removeError),
              "data-testid": g.settingsPage.fabLeftoversRow,
              children: ({ labelId: t, descriptionId: r }) => {
                let a = `${t}-action`;
                return (0, M.jsx)(n, {
                  variant: `secondary`,
                  size: `md`,
                  id: a,
                  "aria-labelledby": `${t} ${a}`,
                  "aria-describedby": r,
                  "aria-haspopup": `dialog`,
                  onClick: () => i(!0),
                  "data-testid": g.settingsPage.fabLeftoversReviewButton,
                  children: e(`downloads.fab.leftovers.action`),
                });
              },
            }),
          }),
          (0, M.jsx)(I, {
            isOpen: r,
            onClose: () => {
              i(!1), a.removing || a.resetRemoval();
            },
            state: a,
          }),
        ],
      });
}
function K() {
  return (0, M.jsxs)(M.Fragment, { children: [(0, M.jsx)(Te, {}), (0, M.jsx)(G, {})] });
}
export { K as default };
//# sourceMappingURL=settingsPaneDownloads.js.map
