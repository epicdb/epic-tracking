import { r as e } from "./rolldown-runtime.js";
import { L as t, N as n, b as r, d as i, h as a, j as o } from "./eds.js";
import { c as s, d as ee, f as c, o as te, s as l, t as u } from "./useByteFormatters.js";
import { o as ne } from "./useEngines.js";
import { i as d, r as re } from "./engineInstallRoot.js";
import { t as f } from "./useChangeInstallDir.js";
import { Y as ie } from "./useLaunchArgsPreview.js";
import { a as p, i as ae, n as oe, r as m } from "./SettingsModal.js";
import { S as se, c as ce, i as h, n as g, o as _, x as le } from "./global.js";
import {
  F as ue,
  H as de,
  L as fe,
  Nt as v,
  P as y,
  Pt as b,
  Q as x,
  U as pe,
  Y as me,
  d as S,
  lt as C,
} from "./notificationStore.js";
import { B as w, r as he } from "./EdsViewModeSelect.js";
import { lr as T } from "./main.js";
import { n as E } from "./bindings.js";
import { r as D } from "./unwrapResult.js";
var O = e(se(), 1),
  k = {
    pathRow: `TfeidgsW`,
    pathField: `nxFHV8Va`,
    limitRow: `-TnkLEaA`,
    limitField: `WfL1LpF0`,
    unit: `pA6YKMOc`,
    timeField: `ptOUmZ-t`,
    timeError: `yR32cZT9`,
  };
function ge(e) {
  return e == null ? null : Math.max(256, Math.floor(e / 2));
}
function _e(e, t) {
  let n = e.trim();
  if (!/^\d+$/.test(n)) return;
  let r = Number(n);
  return Math.min(Math.max(r, 256), t ?? 2 ** 53 - 1);
}
function A(e) {
  let t = ((Math.trunc(e) % 1440) + 1440) % 1440,
    n = Math.floor(t / 60),
    r = t % 60;
  return `${String(n).padStart(2, `0`)}:${String(r).padStart(2, `0`)}`;
}
function ve(e) {
  let t = /^(\d{1,2}):(\d{2})$/.exec(e.trim());
  if (!t) return null;
  let n = Number(t[1]),
    r = Number(t[2]);
  return n > 23 || r > 59 ? null : n * 60 + r;
}
function ye(e, t, n = c()) {
  return t === `bits` ? (e * 8) / l ** 2 : e / n ** 2;
}
function be(e, t, n = c()) {
  return t === `bits` ? (e * l ** 2) / 8 : e * n ** 2;
}
function j(e, t, n = c()) {
  return e == null || e <= 0 ? `` : String(Math.round(ye(e, t, n) * 100) / 100);
}
var xe = /^[+-]?(?:\d+[.,]?\d*|[.,]\d+)$/;
function M(e, t, n = c()) {
  let r = e.trim();
  if (!r) return null;
  if (!xe.test(r)) return;
  let i = Number(r.replace(`,`, `.`));
  if (Number.isFinite(i)) return i <= 0 ? null : be(i, t, n);
}
function Se(e, t, n, r = c()) {
  if (e !== j(t, n, r)) return M(e, n, r);
}
var N = le(),
  Ce = `schedule-time-error`,
  we = [`bits`, `bytes`];
function P() {
  let { t: e, i18n: r } = w(`settings`),
    { data: o } = ie(),
    c = f(),
    l = d(o?.defaultInstallDir ?? ``),
    u = ne(),
    se = pe(),
    h = re({ defaultInstallDir: o?.defaultInstallDir ?? ``, toolsInstallDir: null }, u ?? [], se),
    _ = f(`toolsInstallDir`, h),
    le = d(o?.toolsInstallDir ?? ``),
    ue = d(h),
    fe = p(`downloadSpeedUnit`),
    v = p(`automaticDownloadsEnabled`),
    y = p(`autoLaunchOnDownloadComplete`),
    b = p(`downloadScheduleEnabled`),
    x = p(`downloadScheduleStartMinute`),
    S = p(`downloadScheduleEndMinute`),
    C = p(`verifyFilesOnDrive`),
    T = p(`verifyAllFilesOnUpdate`),
    E = p(`updateGamesWhilePlaying`),
    D = p(`inPlaceEngineUpdates`),
    ye = p(`downloadMemoryLimitMb`),
    be = p(`downloadSpeedLimit`),
    xe = p(`downloadSpeedLimitGameplay`),
    M = o?.downloadSpeedUnit ?? `bits`,
    P = te(M),
    F = (t) => `${e(`downloads.speedUnit.${t}`)} (${ee(t, r.language)})`,
    I = s(de()),
    L = o?.downloadSpeedLimit ?? null,
    R = o?.downloadSpeedLimitGameplay ?? null,
    [z, B] = (0, O.useState)(``),
    [V, H] = (0, O.useState)(``);
  (0, O.useEffect)(() => {
    B(j(L, M, I)), H(j(R, M, I));
  }, [L, R, M, I]);
  let Te = {
      downloadSpeedLimit: { draft: z, setDraft: B, stored: L, setting: be },
      downloadSpeedLimitGameplay: { draft: V, setDraft: H, stored: R, setting: xe },
    },
    U = (e) => {
      let { draft: t, setDraft: n, stored: r, setting: i } = Te[e],
        a = Se(t, r, M, I);
      if (a !== void 0) {
        i.setValue(a);
        return;
      }
      let o = j(r, M, I);
      t !== o &&
        (ce(`debug`, `Settings.Downloads.SpeedLimitRejected`, `speed limit entry is not a number`, {
          context: { field: e, draft: t, kept: r },
        }),
        n(o));
    },
    W = ge(me()),
    G = o?.downloadMemoryLimitMb ?? 2048,
    [Ee, K] = (0, O.useState)(``);
  (0, O.useEffect)(() => K(String(G)), [G]);
  let De = () => {
      let e = _e(Ee, W) ?? G;
      K(String(e)), e !== G && ye.setValue(e);
    },
    q = o?.downloadScheduleStartMinute ?? 1320,
    J = o?.downloadScheduleEndMinute ?? 360,
    [Oe, Y] = (0, O.useState)(``),
    [ke, X] = (0, O.useState)(``),
    [Z, Q] = (0, O.useState)(!1);
  (0, O.useEffect)(() => {
    Y(A(q)), X(A(J));
  }, [q, J]);
  let Ae = ({ draft: e, stored: t, other: n, save: r }) => {
      let i = ve(e);
      i === null
        ? (Y(A(q)), X(A(J)), Q(!1))
        : i === n
          ? (Y(A(q)), X(A(J)), Q(!0))
          : (Q(!1), i !== t && r(i));
    },
    je = {
      speedLimit: () => U(`downloadSpeedLimit`),
      gameplayLimit: () => U(`downloadSpeedLimitGameplay`),
      memoryLimit: De,
      scheduleStart: () => Ae({ draft: Oe, stored: q, other: J, save: x.setValue }),
      scheduleEnd: () => Ae({ draft: ke, stored: J, other: q, save: S.setValue }),
    },
    Me = (0, O.useRef)(je);
  (0, O.useEffect)(() => {
    Me.current = je;
  });
  let Ne = (0, O.useRef)(null);
  (0, O.useEffect)(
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
  return (0, N.jsxs)(oe, {
    heading: e(`nav.downloads`),
    "data-testid": `settings-downloads-section`,
    children: [
      (0, N.jsx)(m, {
        layout: `stacked`,
        id: `install-dir`,
        label: e(`downloads.defaultInstallDirectory`),
        children: ({ labelId: t }) =>
          (0, N.jsxs)(`div`, {
            className: k.pathRow,
            children: [
              (0, N.jsx)(i, {
                "data-testid": g.settingsPage.installDirInput,
                className: k.pathField,
                value: l,
                dir: `ltr`,
                onChange: () => {},
                readOnly: !0,
                "aria-labelledby": t,
              }),
              (0, N.jsx)(n, {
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
      (0, N.jsx)(m, {
        layout: `stacked`,
        id: `tools-install-dir`,
        label: e(`downloads.toolsInstallDirectory`),
        children: ({ labelId: t }) =>
          (0, N.jsxs)(`div`, {
            className: k.pathRow,
            children: [
              (0, N.jsx)(i, {
                "data-testid": g.settingsPage.toolsInstallDirInput,
                className: k.pathField,
                value: le,
                placeholder: ue,
                dir: `ltr`,
                onChange: () => {},
                readOnly: !0,
                "aria-labelledby": t,
              }),
              (0, N.jsx)(n, {
                "data-testid": g.settingsPage.toolsInstallDirChangeBtn,
                variant: `secondary`,
                size: `md`,
                onClick: () => void _(),
                "aria-labelledby": t,
                children: e(`downloads.changeInstallDirectory`),
              }),
            ],
          }),
      }),
      (0, N.jsx)(m, {
        layout: `stacked`,
        id: `speed-display`,
        label: e(`downloads.speedUnit.title`),
        description: e(`downloads.speedUnit.description`),
        "data-testid": g.settingsPage.downloadSpeedUnitDropdown,
        children: ({ labelId: e }) =>
          (0, N.jsx)(he, {
            trigger: (0, N.jsx)(ae, { wide: !0, label: F(M) }),
            matchTriggerWidth: !0,
            items: we.map((e) => ({ value: e, label: F(e) })),
            onSelect: (e) => {
              let t = we.find((t) => t === e);
              t && fe.setValue(t);
            },
            "aria-labelledby": e,
          }),
      }),
      (0, N.jsx)(m, {
        id: `speed-limit`,
        label: e(`downloads.speedLimit.title`),
        description: e(`downloads.speedLimit.description`),
        children: ({ labelId: n, descriptionId: r }) =>
          (0, N.jsxs)(`div`, {
            className: k.limitRow,
            children: [
              (0, N.jsx)(i, {
                className: k.limitField,
                "data-testid": g.settingsPage.downloadSpeedLimitInput,
                value: z,
                onChange: B,
                ...$(`speedLimit`),
                placeholder: e(`downloads.speedLimit.unlimited`),
                inputMode: `decimal`,
                "aria-labelledby": n,
                "aria-describedby": r,
              }),
              (0, N.jsx)(t, {
                as: `span`,
                variant: `ui-md`,
                color: `secondary`,
                className: k.unit,
                children: P,
              }),
            ],
          }),
      }),
      (0, N.jsx)(m, {
        id: `gameplay-speed-limit`,
        label: e(`downloads.gameplayLimit.title`),
        description: e(`downloads.gameplayLimit.description`),
        children: ({ labelId: n, descriptionId: r }) =>
          (0, N.jsxs)(`div`, {
            className: k.limitRow,
            children: [
              (0, N.jsx)(i, {
                className: k.limitField,
                "data-testid": g.settingsPage.gameplaySpeedLimitInput,
                value: V,
                onChange: H,
                ...$(`gameplayLimit`),
                placeholder: e(`downloads.gameplayLimit.unlimited`),
                inputMode: `decimal`,
                "aria-labelledby": n,
                "aria-describedby": r,
              }),
              (0, N.jsx)(t, {
                as: `span`,
                variant: `ui-md`,
                color: `secondary`,
                className: k.unit,
                children: P,
              }),
            ],
          }),
      }),
      (0, N.jsx)(m, {
        id: `automatic-downloads`,
        label: e(`downloads.automaticDownloads.title`),
        description: e(`downloads.automaticDownloads.description`),
        children: ({ labelId: e, descriptionId: t }) =>
          (0, N.jsx)(a, {
            size: `lg`,
            checked: v.value ?? !0,
            onChange: (e) => void v.setValue(e),
            disabled: v.isPending,
            "data-testid": g.settingsPage.automaticDownloadsToggle,
            "aria-labelledby": e,
            "aria-describedby": t,
          }),
      }),
      (0, N.jsx)(m, {
        id: `auto-launch`,
        label: e(`downloads.autoLaunchOnDownloadComplete.title`),
        description: e(`downloads.autoLaunchOnDownloadComplete.description`),
        children: ({ labelId: e, descriptionId: t }) =>
          (0, N.jsx)(a, {
            size: `lg`,
            checked: y.value ?? !1,
            onChange: (e) => void y.setValue(e),
            disabled: y.isPending,
            "data-testid": g.settingsPage.autoLaunchOnDownloadCompleteToggle,
            "aria-labelledby": e,
            "aria-describedby": t,
          }),
      }),
      (0, N.jsx)(m, {
        id: `scheduled-downloads`,
        label: e(`downloads.downloadSchedule.title`),
        description: e(`downloads.downloadSchedule.description`),
        children: ({ labelId: e, descriptionId: t }) =>
          (0, N.jsx)(a, {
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
        (0, N.jsxs)(N.Fragment, {
          children: [
            (0, N.jsx)(m, {
              id: `schedule-start`,
              label: e(`downloads.downloadSchedule.startTime`),
              children: ({ labelId: e }) =>
                (0, N.jsx)(i, {
                  "data-testid": g.settingsPage.downloadScheduleStartInput,
                  className: k.timeField,
                  type: `time`,
                  value: Oe,
                  onChange: Y,
                  ...$(`scheduleStart`),
                  onKeyDown: (e) => {
                    e.key === `Enter` && e.currentTarget.blur();
                  },
                  error: Z,
                  "aria-describedby": Z ? Ce : void 0,
                  disabled: x.isPending,
                  "aria-labelledby": e,
                }),
            }),
            (0, N.jsx)(m, {
              id: `schedule-end`,
              label: e(`downloads.downloadSchedule.endTime`),
              children: ({ labelId: e }) =>
                (0, N.jsx)(i, {
                  "data-testid": g.settingsPage.downloadScheduleEndInput,
                  className: k.timeField,
                  type: `time`,
                  value: ke,
                  onChange: X,
                  ...$(`scheduleEnd`),
                  onKeyDown: (e) => {
                    e.key === `Enter` && e.currentTarget.blur();
                  },
                  error: Z,
                  "aria-describedby": Z ? Ce : void 0,
                  disabled: S.isPending,
                  "aria-labelledby": e,
                }),
            }),
            Z &&
              (0, N.jsx)(t, {
                as: `p`,
                variant: `ui-md`,
                className: k.timeError,
                role: `alert`,
                id: Ce,
                children: e(`downloads.downloadSchedule.equalTimesError`),
              }),
          ],
        }),
      (0, N.jsx)(m, {
        id: `verify-on-drive`,
        label: e(`downloads.verifyFilesOnDrive.title`),
        description: e(`downloads.verifyFilesOnDrive.description`),
        children: ({ labelId: e, descriptionId: t }) =>
          (0, N.jsx)(a, {
            size: `lg`,
            checked: C.value ?? !1,
            onChange: (e) => void C.setValue(e),
            disabled: C.isPending,
            "data-testid": g.settingsPage.verifyFilesOnDriveToggle,
            "aria-labelledby": e,
            "aria-describedby": t,
          }),
      }),
      (0, N.jsx)(m, {
        id: `verify-on-update`,
        label: e(`downloads.verifyAllFilesOnUpdate.title`),
        description: e(`downloads.verifyAllFilesOnUpdate.description`),
        children: ({ labelId: e, descriptionId: t }) =>
          (0, N.jsx)(a, {
            size: `lg`,
            checked: T.value ?? !1,
            onChange: (e) => void T.setValue(e),
            disabled: T.isPending,
            "data-testid": g.settingsPage.verifyAllFilesOnUpdateToggle,
            "aria-labelledby": e,
            "aria-describedby": t,
          }),
      }),
      (0, N.jsx)(m, {
        id: `update-while-playing`,
        label: e(`downloads.updateGamesWhilePlaying.title`),
        description: e(`downloads.updateGamesWhilePlaying.description`),
        children: ({ labelId: e, descriptionId: t }) =>
          (0, N.jsx)(a, {
            size: `lg`,
            checked: E.value ?? !1,
            onChange: (e) => void E.setValue(e),
            disabled: E.isPending,
            "data-testid": g.settingsPage.updateGamesWhilePlayingToggle,
            "aria-labelledby": e,
            "aria-describedby": t,
          }),
      }),
      (0, N.jsx)(m, {
        id: `in-place-engine-updates`,
        label: e(`downloads.inPlaceEngineUpdates.title`),
        description: e(`downloads.inPlaceEngineUpdates.description`),
        children: ({ labelId: e, descriptionId: t }) =>
          (0, N.jsx)(a, {
            size: `lg`,
            checked: D.value ?? !1,
            onChange: (e) => void D.setValue(e),
            disabled: D.isPending,
            "data-testid": g.settingsPage.inPlaceEngineUpdatesToggle,
            "aria-labelledby": e,
            "aria-describedby": t,
          }),
      }),
      (0, N.jsx)(m, {
        id: `download-memory-limit`,
        label: e(`downloads.memoryLimit.title`),
        description:
          W == null
            ? e(`downloads.memoryLimit.descriptionUnknownMax`)
            : e(`downloads.memoryLimit.description`, { min: 256, max: W }),
        info: e(`downloads.memoryLimit.info`),
        children: ({ labelId: n, descriptionId: r }) =>
          (0, N.jsxs)(`div`, {
            className: k.limitRow,
            children: [
              (0, N.jsx)(i, {
                className: k.limitField,
                value: Ee,
                onChange: K,
                ...$(`memoryLimit`),
                inputMode: `numeric`,
                "data-testid": g.settingsPage.downloadMemoryLimitInput,
                "aria-labelledby": n,
                "aria-describedby": r,
              }),
              (0, N.jsx)(t, {
                as: `span`,
                variant: `ui-md`,
                color: `secondary`,
                className: k.unit,
                children: e(`downloads.memoryLimit.unit`),
              }),
            ],
          }),
      }),
    ],
  });
}
var F = {
    body: `lwaH0k28`,
    text: `Zq0w-C5q`,
    list: `kpyOPTYF`,
    item: `ug3ZxhXx`,
    itemText: `q39G1rK9`,
    title: `S--VNyY-`,
  },
  I = g.settingsPage;
function L({ isOpen: e, onClose: i, state: a }) {
  let { t: s } = w([`settings`, `common`]),
    { t: ee } = w(`errors`),
    c = u(),
    te = (0, O.useId)(),
    { leftovers: l, removing: ne, removeError: d, freedBytes: re, removedCount: f } = a;
  return (0, N.jsx)(r, {
    isOpen: e,
    onClose: i,
    title: s(`settings:downloads.fab.leftovers.dialog.title`),
    "aria-describedby": te,
    "data-testid": I.fabLeftoversDialog,
    variant: `v2`,
    titleGap: `sm`,
    size: `md`,
    footer: (0, N.jsxs)(o, {
      children: [
        (0, N.jsx)(n, {
          type: `button`,
          variant: `secondary`,
          onClick: i,
          "data-testid": I.fabLeftoversCloseButton,
          children: s(`common:actions.close`),
        }),
        (0, N.jsx)(n, {
          type: `button`,
          variant: `primary`,
          disabled: ne || l.length === 0,
          onClick: () => a.remove(l),
          "data-testid": I.fabLeftoversRemoveAllButton,
          children: s(`settings:downloads.fab.leftovers.dialog.removeAll`),
        }),
      ],
    }),
    children: (0, N.jsxs)(`div`, {
      className: F.body,
      children: [
        (0, N.jsx)(t, {
          as: `p`,
          variant: `body-sm`,
          color: `secondary`,
          id: te,
          className: F.text,
          children: s(`settings:downloads.fab.leftovers.dialog.description`),
        }),
        l.length === 0
          ? (0, N.jsx)(t, {
              as: `p`,
              variant: `body-md`,
              color: `secondary`,
              className: F.text,
              children: s(`settings:downloads.fab.leftovers.dialog.nothingLeft`),
            })
          : (0, N.jsx)(`ul`, {
              className: F.list,
              children: l.map((e) =>
                (0, N.jsxs)(
                  `li`,
                  {
                    className: F.item,
                    "data-testid": I.fabLeftoverItem,
                    "data-listing-uid": e.listingUid,
                    children: [
                      (0, N.jsxs)(`div`, {
                        className: F.itemText,
                        children: [
                          (0, N.jsx)(t, {
                            as: `span`,
                            variant: `body-md`,
                            className: F.title,
                            children: (0, N.jsx)(T, { children: e.title }),
                          }),
                          (0, N.jsx)(t, {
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
                      (0, N.jsx)(n, {
                        type: `button`,
                        variant: `secondary`,
                        size: `sm`,
                        disabled: ne,
                        onClick: () => a.remove([e]),
                        "data-testid": I.fabLeftoverRemoveButton,
                        children: s(`settings:downloads.fab.leftovers.dialog.remove`),
                      }),
                    ],
                  },
                  e.listingUid,
                ),
              ),
            }),
        f > 0 &&
          (0, N.jsx)(t, {
            as: `p`,
            variant: `body-md`,
            role: `status`,
            className: F.text,
            "data-testid": I.fabLeftoversFreed,
            children:
              re > 0
                ? s(`settings:downloads.fab.leftovers.dialog.freed`, { size: c(re) })
                : s(`settings:downloads.fab.leftovers.dialog.removed`, { count: f }),
          }),
        d != null &&
          (0, N.jsx)(t, {
            as: `p`,
            variant: `body-md`,
            color: `critical`,
            role: `alert`,
            className: F.text,
            "data-testid": I.fabLeftoversError,
            "data-error-code": ue(d) ? d.code : void 0,
            children: fe(d, ee),
          }),
      ],
    }),
  });
}
var R = [`fab`, `leftovers`],
  z = { removing: !1, freedBytes: 0, removedCount: 0, error: null },
  B = h(() => ({ ...z, dialogOpen: !1 }));
function V(e) {
  B.setState({ dialogOpen: e });
}
function H() {
  B.getState().removing || B.setState(z);
}
async function Te(e, t, n) {
  let r = B;
  if (r.getState().removing) return;
  r.setState({ removing: !0, error: null });
  let i = 0,
    a = 0;
  try {
    for (let t of e)
      await D(E.fabRemoveLeftover(t.listingUid)),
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
      S.getState().addToast(e, `success`);
    }
  } catch (e) {
    ce(
      `warn`,
      `Settings.Downloads.FabLeftoverRemoveFailed`,
      `removing a leftover Fab download failed`,
      { ...b(e), context: { error: v(e) } },
    ),
      r.setState({ error: e }),
      r.getState().dialogOpen || S.getState().addToast(U(e), `error`, void 0, { ...y(e) });
  } finally {
    r.setState({ removing: !1 }), n.invalidateQueries({ queryKey: R });
  }
}
function U(e) {
  let t = fe(e, _.getFixedT(null, `errors`));
  return _.t(`settings:downloads.fab.leftovers.toast.failed`, { error: t });
}
async function W(e) {
  try {
    return await D(E.fabListLeftovers(e));
  } catch (t) {
    throw (
      (ce(
        `warn`,
        `Settings.Downloads.FabLeftoversReadFailed`,
        `reading leftover Fab downloads failed`,
        { ...b(t), context: { sizes: e, error: v(t) } },
      ),
      t)
    );
  }
}
function G() {
  let e = C(),
    t = u(),
    n = B(),
    r = { retry: !1, refetchOnWindowFocus: !1, meta: { errorReported: !0 } },
    i = x({ queryKey: [...R, `listed`], queryFn: () => W(!1), ...r }),
    a = x({
      queryKey: [...R, `measured`],
      queryFn: () => W(!0),
      enabled: (i.data?.length ?? 0) > 0,
      ...r,
    }),
    o = new Map(a.data?.map((e) => [e.listingUid, e.bytes])),
    s = (i.data ?? []).map((e) => ({ ...e, bytes: o.get(e.listingUid) ?? null }));
  return {
    leftovers: s,
    totalBytes: s.every((e) => e.bytes !== null) ? s.reduce((e, t) => e + (t.bytes ?? 0), 0) : null,
    remove: (n) => void Te(n, t, e),
    removing: n.removing,
    removeError: n.error,
    freedBytes: n.freedBytes,
    removedCount: n.removedCount,
    resetRemoval: H,
  };
}
function Ee() {
  let { t: e } = w(`settings`),
    t = u(),
    [r, i] = (0, O.useState)(!1),
    a = G();
  (0, O.useEffect)(() => (V(r), () => V(!1)), [r]);
  let o = a.removedCount > 0 || a.removeError != null;
  return a.leftovers.length === 0 && !r && !a.removing && !o
    ? null
    : (0, N.jsxs)(N.Fragment, {
        children: [
          (0, N.jsx)(oe, {
            heading: e(`downloads.fab.heading`),
            children: (0, N.jsx)(m, {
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
                  : U(a.removeError),
              "data-testid": g.settingsPage.fabLeftoversRow,
              children: ({ labelId: t, descriptionId: r }) => {
                let a = `${t}-action`;
                return (0, N.jsx)(n, {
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
          (0, N.jsx)(L, {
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
  return (0, N.jsxs)(N.Fragment, { children: [(0, N.jsx)(P, {}), (0, N.jsx)(Ee, {})] });
}
export { K as default };
//# sourceMappingURL=settingsPaneDownloads.js.map
