const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/dist-js-Bi_dVJDy.js",
      "assets/rolldown-runtime.js",
      "assets/global.js",
      "assets/global.css",
      "assets/dist-js-Drt5j2Y6.js",
    ]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import { E as t, L as n, M as r, N as i, R as a, b as o, d as s, h as c, j as l } from "./eds.js";
import {
  $r as u,
  Dr as d,
  Gn as f,
  Jr as p,
  Kr as m,
  Mr as h,
  Or as g,
  Pr as _,
  Qr as v,
  Rr as y,
  X as b,
  Yr as x,
  Zr as S,
  et as C,
  ni as w,
  oi as T,
  or as E,
  qr as D,
  si as ee,
  sr as O,
  tt as te,
  ui as k,
  zr as A,
} from "./main.js";
import { a as j, i as M, n as N, r as P } from "./SettingsModal.js";
import { I as F, P as ne, j as re, r as I } from "./EdsViewModeSelect.js";
import { S as ie, a as ae, c as L, n as R, x as z } from "./global.js";
import { r as B } from "./clipsMocks.js";
import { Y as V } from "./useLaunchArgsPreview.js";
import { H, J as oe, L as U, Pt as W, Q as G, lt as se, q as ce } from "./notificationStore.js";
import { t as le } from "./useBuildBranch.js";
import { n as K } from "./ipc.js";
import { It as ue } from "./icons.js";
import { n as de } from "./bindings.js";
import { t as fe } from "./useFeatureFlag.js";
var q = z(),
  pe = [0, 1e3, 3e3, 1e4],
  me = [`off`, `unavailable`, `forbidden`],
  J = {
    Clips: { label: `clips.staff.mockClipsLabel`, description: `clips.staff.mockClipsDescription` },
    ExpiryReminder: {
      label: `clips.staff.mockExpiryReminderLabel`,
      description: `clips.staff.mockExpiryReminderDescription`,
    },
    ListLoading: {
      label: `clips.staff.mockListLoadingLabel`,
      description: `clips.staff.mockListLoadingDescription`,
    },
    PlayFailure: {
      label: `clips.staff.mockPlayFailureLabel`,
      description: `clips.staff.mockPlayFailureDescription`,
    },
    Latency: {
      label: `clips.staff.mockLatencyLabel`,
      description: `clips.staff.mockLatencyDescription`,
    },
    Offline: {
      label: `clips.staff.mockOfflineLabel`,
      description: `clips.staff.mockOfflineDescription`,
    },
    ListFailure: {
      label: `clips.staff.mockListFailureLabel`,
      description: `clips.staff.mockListFailureDescription`,
    },
    NextPage: {
      label: `clips.staff.mockNextPageLabel`,
      description: `clips.staff.mockNextPageDescription`,
    },
  },
  he = (e) => `clips-mock-${e.replace(/[A-Z]/g, (e, t) => (t ? `-` : ``) + e.toLowerCase())}`;
function Y({ name: e, testId: t, checked: n, onChange: r }) {
  let { t: i } = F(`app`);
  return (0, q.jsx)(P, {
    id: he(e),
    label: i(J[e].label),
    description: i(J[e].description),
    children: ({ labelId: e, descriptionId: i }) =>
      (0, q.jsx)(c, {
        size: `lg`,
        checked: n,
        onChange: r,
        "aria-labelledby": e,
        "aria-describedby": i,
        "data-testid": t,
      }),
  });
}
function ge({ name: e, testId: t, value: n, options: r, label: i, onSelect: a }) {
  let { t: o } = F(`app`);
  return (0, q.jsx)(P, {
    id: he(e),
    label: o(J[e].label),
    description: o(J[e].description),
    "data-testid": t,
    children: ({ labelId: e, descriptionId: o }) =>
      (0, q.jsx)(I, {
        trigger: (0, q.jsx)(M, { label: i(n) }),
        triggerDataValue: String(n),
        matchTriggerWidth: !0,
        items: r.map((e) => ({
          value: String(e),
          label: i(e),
          testId: R.clips.staffMockOption(t, String(e)),
        })),
        onSelect: (e) => {
          let t = r.find((t) => String(t) === e);
          t !== void 0 && a(t);
        },
        "aria-labelledby": e,
        "aria-describedby": o,
      }),
  });
}
function _e() {
  let { t: e } = F(`app`),
    t = B((e) => e.clips),
    n = B((e) => e.expiryReminder),
    r = B((e) => e.listLoading),
    i = B((e) => e.playFailure),
    a = B((e) => e.latencyMs),
    o = B((e) => e.offline),
    s = B((e) => e.listFailure),
    c = B((e) => e.nextPageFailure),
    {
      setClips: l,
      setExpiryReminder: u,
      setListLoading: d,
      setPlayFailure: f,
      setLatencyMs: p,
      setOffline: m,
      setListFailure: h,
      setNextPageFailure: g,
    } = B.getState(),
    _ = (t) => e(`clips.staff.mockOption.${t}`);
  return (0, q.jsxs)(q.Fragment, {
    children: [
      (0, q.jsx)(Y, { name: `Clips`, testId: R.clips.staffMockClips, checked: t, onChange: l }),
      (0, q.jsx)(Y, {
        name: `ExpiryReminder`,
        testId: R.clips.staffMockExpiryReminder,
        checked: n,
        onChange: u,
      }),
      (0, q.jsx)(Y, {
        name: `ListLoading`,
        testId: R.clips.staffMockListLoading,
        checked: r,
        onChange: d,
      }),
      (0, q.jsx)(Y, {
        name: `PlayFailure`,
        testId: R.clips.staffMockPlayFailure,
        checked: i,
        onChange: f,
      }),
      (0, q.jsx)(ge, {
        name: `Latency`,
        testId: R.clips.staffMockLatency,
        value: a,
        options: pe,
        label: (t) => (t === 0 ? _(`off`) : e(`clips.staff.mockSeconds`, { count: t / 1e3 })),
        onSelect: p,
      }),
      (0, q.jsx)(Y, { name: `Offline`, testId: R.clips.staffMockOffline, checked: o, onChange: m }),
      (0, q.jsx)(ge, {
        name: `ListFailure`,
        testId: R.clips.staffMockListFailure,
        value: s,
        options: me,
        label: _,
        onSelect: h,
      }),
      (0, q.jsx)(Y, {
        name: `NextPage`,
        testId: R.clips.staffMockNextPage,
        checked: c,
        onChange: g,
      }),
    ],
  });
}
var X = e(ie(), 1);
function ve() {
  return G({
    queryKey: [`launcher-path`],
    queryFn: () => K(`get_launcher_path`),
    staleTime: 1 / 0,
    gcTime: 1 / 0,
  });
}
var Z = {
  body: `R3QADMxB`,
  grid: `fsns3CqY`,
  row: `_0ecccQI-`,
  label: `D8MnSB0j`,
  value: `UAgKkgP6`,
  copyButton: `Lo2Y-FUe`,
};
function ye() {
  let { t: e, i18n: t } = F(`settings`),
    n = le(),
    { data: r } = w(),
    { data: a } = ee(),
    { data: o } = ve(),
    { data: s } = G({
      queryKey: [`eos-sdk-version`],
      queryFn: () => K(`get_eos_sdk_version`),
      staleTime: 1 / 0,
      gcTime: 1 / 0,
    }),
    { data: c } = G({
      queryKey: [`runtime-versions`],
      queryFn: () => K(`get_runtime_versions`),
      staleTime: 1 / 0,
      gcTime: 1 / 0,
    }),
    l = _((e) => e.mode),
    u = _((e) => e.targetVersion),
    d = _((e) => e.decision),
    [f, p] = (0, X.useState)(``),
    [m, h] = (0, X.useState)(``),
    [g, v] = (0, X.useState)(``),
    [y, b] = (0, X.useState)(``),
    [x, S] = (0, X.useState)(``),
    [T, E] = (0, X.useState)(!1);
  (0, X.useEffect)(() => {
    let e = !1;
    return (
      (async () => {
        try {
          let [t, n] = await Promise.all([te(), C()]);
          e || (p(t), h(n));
        } catch (e) {
          L(
            `warn`,
            `Settings.BuildDetails.VersionLookupFailed`,
            `BuildDetails: failed to resolve version`,
            { ...W(e), context: { error: String(e) } },
          );
        }
        try {
          let t = await ae(
            () => import(`./dist-js-Bi_dVJDy.js`).then((e) => e.t),
            __vite__mapDeps([0, 1, 2, 3]),
          );
          if (e) return;
          v(`${t.platform()}-${t.arch()}`);
          let [n, r] = await Promise.all([
            Promise.resolve(t.version()),
            Promise.resolve(t.locale()),
          ]);
          e || (b(n), S(r ?? ``));
        } catch (e) {
          L(
            `warn`,
            `Settings.BuildDetails.PlatformLookupFailed`,
            `BuildDetails: failed to resolve platform`,
            { ...W(e), context: { error: String(e) } },
          );
        }
      })(),
      () => {
        e = !0;
      }
    );
  }, []),
    (0, X.useEffect)(() => {
      if (!T) return;
      let e = setTimeout(() => E(!1), 1500);
      return () => clearTimeout(e);
    }, [T]);
  let D = r ? `${r.value} (${r.source})` : `—`,
    k = u ? `${l} → ${u}` : l,
    A = c?.overlayOwner ? `${c.overlayVersion ?? `—`} (${c.overlayOwner})` : `—`,
    j = x ? `${t.language} (OS: ${x})` : t.language,
    M = [
      [e(`developer.buildDetails.version`), f || `—`],
      [e(`developer.buildDetails.buildType`), n],
      [e(`developer.buildDetails.launcherPath`), o || `—`],
      [e(`developer.buildDetails.environment`), D],
      [e(`developer.buildDetails.releaseChannel`), a ?? `—`],
      [e(`developer.buildDetails.selfUpdate`), k],
      [e(`developer.buildDetails.decision`), d],
      [e(`developer.buildDetails.platform`), g || `—`],
      [e(`developer.buildDetails.osVersion`), y || `—`],
      [e(`developer.buildDetails.tauriVersion`), m || `—`],
      [e(`developer.buildDetails.webviewVersion`), c?.webview || `—`],
      [e(`developer.buildDetails.eosSdkVersion`), s || `—`],
      [e(`developer.buildDetails.overlay`), A],
      [e(`developer.buildDetails.locale`), j],
    ],
    N = async () => {
      let e = M.map(([e, t]) => `${e}: ${t}`).join(`
`);
      if (!navigator.clipboard)
        L(
          `warn`,
          `Settings.BuildDetails.ClipboardUnavailable`,
          `BuildDetails: clipboard unavailable`,
        );
      else
        try {
          await navigator.clipboard.writeText(e), E(!0);
        } catch (e) {
          L(
            `warn`,
            `Settings.BuildDetails.ClipboardWriteFailed`,
            `BuildDetails: clipboard write failed`,
            { ...W(e), context: { error: String(e) } },
          );
        }
    };
  return (0, q.jsxs)(`div`, {
    className: Z.body,
    children: [
      (0, q.jsx)(`dl`, {
        className: Z.grid,
        children: M.map(([e, t]) =>
          (0, q.jsxs)(
            `div`,
            {
              className: Z.row,
              children: [
                (0, q.jsx)(`dt`, { className: Z.label, children: e }),
                (0, q.jsx)(`dd`, {
                  className: Z.value,
                  children: (0, q.jsx)(O, { dir: `ltr`, children: t }),
                }),
              ],
            },
            e,
          ),
        ),
      }),
      (0, q.jsx)(i, {
        variant: `secondary`,
        size: `md`,
        onClick: () => void N(),
        children: e(T ? `developer.buildDetails.copied` : `developer.buildDetails.copy`),
      }),
    ],
  });
}
var be = { disclosure: `hxsBPzYO`, chevron: `_0a6S4pbj`, chevronOpen: `gvcvOVeL` };
function xe({ label: e, children: t, id: n, defaultOpen: r = !1, "data-testid": i }) {
  let a = d((e) => n !== void 0 && e.target === n),
    [o, s] = (0, X.useState)(r || a);
  (0, X.useEffect)(() => {
    a && s(!0);
  }, [a]);
  let c = (0, X.useId)();
  return (0, q.jsxs)(`div`, {
    className: be.disclosure,
    id: n,
    children: [
      (0, q.jsx)(P, {
        as: `button`,
        type: `button`,
        label: e,
        "aria-expanded": o,
        "aria-controls": c,
        onClick: () => s((e) => !e),
        "data-testid": i,
        children: (0, q.jsx)(ue, {
          width: 24,
          height: 24,
          className: [be.chevron, o ? be.chevronOpen : ``].filter(Boolean).join(` `),
        }),
      }),
      o && (0, q.jsx)(`div`, { id: c, children: t }),
    ],
  });
}
var Q = {
    buildDetails: `wNhLlO0M`,
    disclosureBody: `WZUWXMyf`,
    stackedField: `B8vd9W-7`,
    stackedFieldControls: `pbATt1V5`,
    stackedInput: `mHnv5FKD`,
    infoList: `XqGV2CuL`,
  },
  Se = [
    { minutes: 60, tier: `slow` },
    { minutes: 20, tier: `normal` },
    { minutes: 5, tier: `fast` },
    { minutes: 1, tier: `turbo` },
  ];
function Ce(e) {
  return Se.find((t) => t.minutes === e) ?? null;
}
var $ = {
  message: `CZ-jnbyD`,
  section: `C501C9Cr`,
  sections: `Oxqv4QN3`,
  title: `Tqvxmshd`,
  list: `FqxEQkU8`,
  finding: `ttnEv-nm`,
  repairGame: `WLkj2Qjl`,
  wrap: `vd921yq5`,
  secondary: `_1H-mHIg5`,
  codeRow: `_4GMvX7JV`,
  code: `KOCM4vnk`,
};
function we({ state: e, onClose: t }) {
  let { t: n } = F(`settings`),
    { t: r } = F(`errors`);
  return (0, q.jsx)(o, {
    isOpen: !0,
    onClose: t,
    title: n(`developer.installCheck.modalTitle`),
    size: `lg`,
    bodyScroll: !0,
    "data-testid": R.settingsPage.installCheckModal,
    footer: (0, q.jsx)(l, {
      children: (0, q.jsx)(i, {
        type: `button`,
        variant: `primary`,
        onClick: t,
        "data-testid": R.settingsPage.installCheckClose,
        children: n(`developer.installCheck.close`),
      }),
    }),
    children:
      e.kind === `failed`
        ? (0, q.jsx)(Te, {
            testId: R.settingsPage.installCheckFailed,
            title: n(`developer.installCheck.failedTitle`),
            body: U(e.error, r),
          })
        : e.result.status === `busy`
          ? (0, q.jsx)(Te, {
              testId: R.settingsPage.installCheckBusy,
              title: n(`developer.installCheck.refusedTitle`),
              body: n(`developer.installCheck.refusedBody`),
            })
          : e.result.status === `clean`
            ? (0, q.jsx)(Te, {
                testId: R.settingsPage.installCheckAllClear,
                title: n(`developer.installCheck.allClearTitle`),
                body: n(`developer.installCheck.allClearBody`),
              })
            : (0, q.jsx)(Ee, { result: e.result }),
  });
}
function Te({ testId: e, title: t, body: r }) {
  return (0, q.jsxs)(`div`, {
    className: $.message,
    "data-testid": e,
    children: [
      (0, q.jsx)(n, { as: `p`, variant: `heading-sm`, className: $.title, children: t }),
      (0, q.jsx)(n, { as: `p`, variant: `body-md`, color: `secondary`, children: r }),
    ],
  });
}
function Ee({ result: e }) {
  return (0, q.jsxs)(`div`, {
    className: $.sections,
    children: [
      (0, q.jsx)(Oe, { findings: e.findings }),
      e.gamesToRepair.length > 0 && (0, q.jsx)(ke, { games: e.gamesToRepair }),
      (0, q.jsx)(Ae, { result: e }),
    ],
  });
}
function De({ children: e }) {
  return (0, q.jsx)(n, { as: `h3`, variant: `heading-sm`, className: $.title, children: e });
}
function Oe({ findings: e }) {
  let { t } = F(`settings`);
  return (0, q.jsxs)(`section`, {
    className: $.section,
    children: [
      (0, q.jsx)(De, { children: t(`developer.installCheck.problemsTitle`) }),
      (0, q.jsx)(`ul`, {
        className: $.list,
        children: e.map((e, t) => (0, q.jsx)(je, { finding: e }, t)),
      }),
    ],
  });
}
function ke({ games: e }) {
  let { t } = F(`settings`);
  return (0, q.jsxs)(`section`, {
    className: $.section,
    "data-testid": R.settingsPage.installCheckRepairList,
    children: [
      (0, q.jsx)(De, { children: t(`developer.installCheck.repairTitle`) }),
      (0, q.jsx)(n, {
        as: `p`,
        variant: `body-md`,
        color: `secondary`,
        children: t(`developer.installCheck.repairBody`),
      }),
      (0, q.jsx)(`ul`, {
        className: $.list,
        children: e.map((e) =>
          (0, q.jsxs)(
            `li`,
            {
              className: $.repairGame,
              "data-testid": R.settingsPage.installCheckRepairGame,
              "data-artifact-id": e.artifactId,
              children: [
                (0, q.jsx)(`span`, {
                  className: $.wrap,
                  children: t(`developer.installCheck.repairGame`, {
                    title: e.title,
                    artifactId: e.artifactId,
                  }),
                }),
                (0, q.jsx)(`span`, {
                  className: $.secondary,
                  children: t(`developer.installCheck.repairFolder`, { dir: e.installDir }),
                }),
              ],
            },
            e.artifactId,
          ),
        ),
      }),
    ],
  });
}
function Ae({ result: e }) {
  let { t } = F(`settings`),
    { t: r } = F(`errors`);
  return (0, q.jsxs)(`section`, {
    className: $.section,
    children: [
      (0, q.jsx)(De, { children: t(`developer.installCheck.uploadTitle`) }),
      e.referenceCode
        ? (0, q.jsxs)(q.Fragment, {
            children: [
              (0, q.jsx)(n, {
                as: `p`,
                variant: `body-md`,
                color: `secondary`,
                children: t(`developer.installCheck.uploadBody`),
              }),
              (0, q.jsx)(Me, { code: e.referenceCode }),
            ],
          })
        : (0, q.jsx)(n, {
            as: `p`,
            variant: `body-md`,
            color: `critical`,
            "data-testid": R.settingsPage.installCheckUploadError,
            children: t(`developer.installCheck.uploadFailed`, { error: U(e.uploadError, r) }),
          }),
    ],
  });
}
function je({ finding: e }) {
  let { t } = F(`settings`),
    n = { subject: e.subject, artifactId: e.artifactId ?? ``, detail: e.detail ?? `` };
  return (0, q.jsx)(`li`, {
    className: $.finding,
    "data-testid": R.settingsPage.installCheckFinding,
    "data-problem": e.problem,
    "data-action": e.action,
    "data-severity": e.severity,
    children: (0, q.jsx)(`span`, {
      className: $.wrap,
      children: t(`developer.installCheck.row`, {
        problem: t(`developer.installCheck.problem.${e.problem}`, n),
        action: t(`developer.installCheck.fix.${e.action}`, n),
      }),
    }),
  });
}
function Me({ code: e }) {
  let { t } = F(`settings`),
    [n, r] = (0, X.useState)(!1);
  return (0, q.jsxs)(`div`, {
    className: $.codeRow,
    children: [
      (0, q.jsx)(`code`, {
        className: $.code,
        "data-testid": R.settingsPage.installCheckCode,
        children: (0, q.jsx)(O, { dir: `ltr`, children: E(e) }),
      }),
      (0, q.jsx)(i, {
        type: `button`,
        variant: `secondary`,
        size: `sm`,
        onClick: () => {
          navigator.clipboard?.writeText(e).then(
            () => r(!0),
            () => {},
          );
        },
        "data-testid": R.settingsPage.installCheckCopy,
        children: t(n ? `developer.installCheck.copied` : `developer.installCheck.copy`),
      }),
    ],
  });
}
function Ne() {
  let { t: e, i18n: t } = F(`settings`),
    [n, r] = (0, X.useState)(!1),
    [a, o] = (0, X.useState)(null),
    s = async () => {
      r(!0);
      try {
        let e = await de.runInstallCheck(t.language, x);
        e.status === `ok`
          ? o({ kind: `result`, result: e.data })
          : (L(`warn`, `Settings.Staff.InstallCheckFailed`, `install data check failed`, {
              ...W(e.error),
            }),
            o({ kind: `failed`, error: e.error }));
      } catch (e) {
        L(`warn`, `Settings.Staff.InstallCheckFailed`, `install data check failed`, { ...W(e) }),
          o({ kind: `failed`, error: e });
      } finally {
        r(!1);
      }
    };
  return (0, q.jsxs)(q.Fragment, {
    children: [
      (0, q.jsx)(P, {
        id: `install-check`,
        label: e(`developer.installCheck.title`),
        description: e(`developer.installCheck.description`),
        "data-testid": R.settingsPage.installCheckRow,
        children: (0, q.jsx)(i, {
          variant: `secondary`,
          size: `md`,
          disabled: n,
          onClick: () => void s(),
          "aria-label": n ? e(`developer.installCheck.busyAria`) : void 0,
          "data-testid": R.settingsPage.installCheckButton,
          "data-running": n,
          children: e(n ? `developer.installCheck.busy` : `developer.installCheck.action`),
        }),
      }),
      a && (0, q.jsx)(we, { state: a, onClose: () => o(null) }),
    ],
  });
}
var Pe = `staff-cdn-mirrors`,
  Fe = `default`;
function Ie(e) {
  let t = e.trim();
  if (t.includes(`?`) || t.includes(`#`)) return null;
  let n;
  try {
    n = new URL(t);
  } catch {
    return null;
  }
  return (n.protocol === `http:` || n.protocol === `https:`) &&
    n.hostname !== `` &&
    n.pathname === `/` &&
    n.username === `` &&
    n.password === ``
    ? n.origin
    : null;
}
function Le(e) {
  if (!Array.isArray(e)) return [];
  let t = [];
  for (let n of e) {
    if (typeof n != `object` || !n) continue;
    let { label: e, origin: r } = n;
    if (typeof r != `string`) continue;
    let i = Ie(r);
    i === null ||
      t.some((e) => e.origin === i) ||
      t.push({ origin: i, label: typeof e == `string` && e.trim() ? e : i });
  }
  return t.sort((e, t) => e.label.localeCompare(t.label));
}
function Re() {
  let e = fe(Pe, []);
  return (0, X.useMemo)(() => Le(e), [e]);
}
function ze() {
  let e = Re(),
    { data: t } = V(),
    n = j(`preferredCdnOrigin`),
    r = t?.preferredCdnOrigin,
    i = r ? Ie(r) : null;
  return {
    mirrors: e,
    selected: e.find((e) => e.origin === i)?.origin ?? `default`,
    select: (e) => void n.setValue(e === "default" ? null : e),
    disabled: !t,
  };
}
function Be() {
  let { t: e } = F(`settings`),
    t = ze(),
    n = [
      {
        value: Fe,
        label: e(`developer.preferredCdn.default`),
        testId: `${R.settingsPage.preferredCdnOption}-${Fe}`,
      },
      ...t.mirrors.map((e) => ({
        value: e.origin,
        label: e.label,
        testId: `${R.settingsPage.preferredCdnOption}-${e.origin}`,
      })),
    ],
    r = n.find((e) => e.value === t.selected)?.label ?? ``;
  return (0, q.jsx)(P, {
    id: `preferred-cdn`,
    label: e(`developer.preferredCdn.label`),
    description: e(`developer.preferredCdn.description`),
    "data-testid": R.settingsPage.preferredCdnDropdown,
    children: ({ labelId: e, descriptionId: i }) =>
      (0, q.jsx)(I, {
        trigger: (0, q.jsx)(M, { label: r }),
        items: n,
        onSelect: t.select,
        selectedValue: t.selected,
        triggerDataValue: t.selected,
        matchTriggerWidth: !0,
        disabled: t.disabled,
        "aria-labelledby": e,
        "aria-describedby": i,
      }),
  });
}
var Ve = `dev-build-polling-tiers`,
  He = { fast: 10, turbo: 2 };
function Ue(e, t) {
  let n = (t) => {
    let n = e?.[t];
    return typeof n == `number` && Number.isFinite(n) && n > 0 ? n : He[t];
  };
  return { normal: t, fast: n(`fast`), turbo: n(`turbo`) };
}
var We = [`normal`, `fast`, `turbo`];
function Ge() {
  return G({
    queryKey: [`social-overlay-defaults`],
    queryFn: () => K(`get_social_overlay_defaults`),
    staleTime: 1 / 0,
    gcTime: 1 / 0,
  });
}
var Ke = `game-update-check-interval`,
  qe = `game-update-check-jitter`;
function Je() {
  let { t: e } = F(`settings`),
    t = se(),
    { data: n = null } = V(),
    r = v(),
    [i, a] = (0, X.useState)(null),
    [o, s] = (0, X.useState)(`idle`),
    [c, l] = (0, X.useState)(null),
    { data: d } = Ge(),
    f = n?.socialOverlayUrl ?? ``,
    h = i ?? f,
    g = (0, X.useCallback)((e) => {
      a(e), s((e) => (e === `error` ? `idle` : e));
    }, []),
    y = (0, X.useCallback)(async () => {
      let e = h.trim();
      s(`applying`), l(null);
      try {
        await K(`patch_settings`, { patch: { socialOverlayUrl: e === `` ? null : e } });
      } catch (e) {
        L(
          `warn`,
          `Settings.Staff.SocialOverlayUrlSaveFailed`,
          `Failed to set the social overlay URL`,
          { ...W(e), context: { error: e } },
        ),
          l(e && typeof e == `object` && `message` in e ? String(e.message) : null),
          s(`error`);
        return;
      }
      try {
        await u();
      } catch (e) {
        L(
          `warn`,
          `Settings.Staff.SocialOverlayRelaunchFailed`,
          `Failed to relaunch for the social overlay build`,
          { ...W(e), context: { error: e } },
        ),
          s(`idle`);
      }
    }, [h]),
    x = m(),
    S = x.value,
    C = fe(Ke, 20),
    w = fe(qe, 1.5),
    T = Ue(fe(Ve, null), C),
    E = Number.isFinite(C) ? C : 20,
    ee = Number.isFinite(w) && w > 0 ? w : 0,
    O = Math.max(1, Math.round(E)),
    te = Math.max(O, Math.round(E * (1 + ee))),
    k = (t) =>
      t === `normal`
        ? e(`developer.buildPolling.options.normal`, { min: O, max: te })
        : e(`developer.buildPolling.options.${t}`, { minutes: T[t] }),
    A = We.map((e) => ({ value: e, label: k(e) })),
    j = k(n?.devBuildPollingTierChoice ?? `turbo`),
    M = _((e) => e.cdnBaseUrls),
    N = _((e) => e.currentVersion),
    P = D((e) => e.version),
    I = D((e) => e.status),
    ie = D((e) => e.errorKind),
    R = D((e) => e.errorFileName),
    z = D((e) => e.lazy),
    B = D((e) => e.source),
    H = D((e) => e.buildinfoPath),
    oe = D((e) => p(e.progress));
  (0, X.useEffect)(() => {
    let { source: e, status: t, setSource: n } = D.getState();
    e !== `version` && t !== `patching` && t !== `staged` && n(`version`);
  }, []);
  let U = B === `version` ? P.trim() : (H ?? ``),
    G = (0, X.useCallback)(async () => {
      if (!U || S === null) return;
      let e = D.getState();
      if (e.status === `patching`) return;
      let n = z ? `lazy` : `install`;
      e.start(B === `version` ? U : ``, n);
      try {
        let e = await b({
          source: B,
          target: U,
          mode: n,
          currentVersion: N,
          cdnBaseUrls: M,
          releaseChannel: S,
          queryClient: t,
        });
        if (e) {
          D.getState().finish(`error`, e.kind, e.fileName), Ye(e.error);
          return;
        }
        if (n === `lazy`) {
          D.getState().finish(`staged`);
          return;
        }
        await u();
      } catch (e) {
        Ye(e), D.getState().finish(`error`);
      }
    }, [U, B, z, M, N, S, t]),
    ce = (0, X.useCallback)(async () => {
      try {
        let { open: t } = await ae(
            async () => {
              let { open: e } = await import(`./dist-js-Drt5j2Y6.js`);
              return { open: e };
            },
            __vite__mapDeps([4, 2, 1, 3]),
          ),
          n = await t({
            multiple: !1,
            filters: [{ name: e(`developer.patchBuildinfoFilter`), extensions: [`json`] }],
          });
        typeof n == `string` && n && D.getState().setBuildinfoPath(n);
      } catch (e) {
        L(`warn`, `Settings.Staff.PatchBundlePickFailed`, `Patch to tag file picker failed`, {
          ...W(e),
          context: { error: e },
        });
      }
    }, [e]),
    [le, ue] = (0, X.useState)(`idle`),
    de = (0, X.useCallback)(async () => {
      ue(`restarting`);
      try {
        await u();
      } catch (e) {
        L(`warn`, `Settings.Staff.RestartFailed`, `Restart failed`, {
          ...W(e),
          context: { error: e },
        }),
          ue(`error`);
      }
    }, []),
    [q, pe] = (0, X.useState)(() => re() === `rtl`),
    me = (0, X.useCallback)((e) => {
      pe(e), ne(e ? `rtl` : null), window.location.reload();
    }, []),
    J = D((e) => e.setVersion),
    he = D((e) => e.setLazy),
    Y = D((e) => e.setSource);
  return {
    environment: {
      label: r.label,
      options: r.options,
      onSelect: r.onSelect,
      disabled: r.disabled,
      locked: r.locked,
    },
    releaseChannel: {
      label: x.label,
      options: x.options,
      onSelect: x.onSelect,
      disabled: x.disabled,
      value: S,
    },
    buildPolling: { label: j, options: A },
    socialOverlay: {
      url: h,
      onUrlChange: g,
      run: y,
      status: o,
      errorMessage: c,
      placeholder: d?.suggestedUrl ?? ``,
      disabled: n === null || o === `applying` || h.trim() === f.trim(),
    },
    patch: {
      version: P,
      onVersionChange: J,
      run: G,
      status: I,
      errorKind: ie,
      errorFileName: R,
      percent: I === `patching` ? oe : null,
      lazy: z,
      onLazyChange: he,
      source: B,
      onSourceChange: Y,
      buildinfoPath: H,
      browse: ce,
      disabled: !U || I === `patching` || S === null,
      switchesToManual: S !== null && S !== `manual`,
    },
    restart: { run: de, status: le, disabled: le === `restarting` },
    forceRtl: { enabled: q, onChange: me },
  };
}
function Ye(e) {
  L(`warn`, `Settings.Staff.PatchToTagFailed`, `Patch to tag failed`, {
    ...W(e),
    context: { error: e },
  });
}
var Xe = [`egsZeroTrustStatus`],
  Ze = 3e5;
function Qe(e) {
  return K(`egs_zero_trust`, { action: e });
}
function $e() {
  let { data: e } = V(),
    t = e?.egsZeroTrust ?? !1;
  return G({
    queryKey: [...Xe, t],
    queryFn: async () => (await Qe({ kind: `status` })).status,
    enabled: t,
    refetchInterval: t ? Ze : !1,
  });
}
function et(e, t = Date.now()) {
  let n = e?.enabled && e.audMatchesEnv !== !1 ? e.tokenExpiresAt : null;
  return n != null && n > t;
}
function tt() {
  let { t: e, i18n: t } = F(`settings`),
    n = se(),
    { data: r = null } = V(),
    i = j(`egsZeroTrust`),
    { data: a } = $e(),
    o = r?.egsZeroTrust ?? !1,
    [s, c] = (0, X.useState)(`idle`),
    [l, u] = (0, X.useState)(``),
    [d, f] = (0, X.useState)(`idle`),
    [p, m] = (0, X.useState)(null),
    h = (0, X.useCallback)(() => n.invalidateQueries({ queryKey: Xe }), [n]),
    g = (0, X.useCallback)(async () => {
      c(`busy`);
      try {
        let e = (await Qe({ kind: `signIn` })).signIn;
        c(e === `cancelled` ? `cancelled` : e === `timedOut` ? `timedOut` : `idle`);
      } catch (e) {
        L(`warn`, `Settings.Staff.EgsV2SignInFailed`, `EGS Zero Trust sign-in failed`, {
          ...W(e),
          context: { error: e },
        }),
          c(`error`);
      } finally {
        h();
      }
    }, [h]),
    _ = (0, X.useCallback)(async () => {
      try {
        return !et((await Qe({ kind: `status` })).status);
      } catch (e) {
        return (
          L(
            `warn`,
            `Settings.Staff.EgsV2StatusReadFailed`,
            `EGS Zero Trust status read failed; not signing in`,
            { ...W(e) },
          ),
          !1
        );
      }
    }, []),
    v = (0, X.useCallback)(
      async (e) => {
        (await i.setValue(e)) && (e && (await _()) ? await g() : h());
      },
      [i, h, _, g],
    ),
    y = (0, X.useCallback)((e) => {
      u(e), f((e) => (e === `error` ? `idle` : e));
    }, []),
    b = (0, X.useCallback)(async () => {
      f(`applying`), m(null);
      try {
        let e = await Qe({ kind: `applyToken`, paste: l });
        if (e.tokenRejected !== null) {
          m(e.tokenRejected), f(`error`);
          return;
        }
        u(``), f(`idle`);
      } catch (e) {
        L(`warn`, `Settings.Staff.EgsV2TokenApplyFailed`, `EGS Zero Trust token was not applied`, {
          ...W(e),
        }),
          m(`failed`),
          f(`error`);
      } finally {
        h();
      }
    }, [l, h]),
    x = (0, X.useCallback)(async () => {
      if (a)
        try {
          await K(`open_url`, { url: `https://${a.storeHost}/zerotrust` });
        } catch (e) {
          L(
            `warn`,
            `Settings.Staff.EgsV2OpenInBrowserFailed`,
            `failed to open the Zero Trust page`,
            { ...W(e) },
          );
        }
    }, [a]),
    S = a ? nt(a, e, t.language) : null;
  return {
    enabled: o,
    setEnabled: v,
    disabled: r === null,
    statusLine: S,
    signIn: { run: g, status: s },
    paste: {
      value: l,
      onChange: y,
      run: b,
      status: d,
      errorMessage:
        p === null
          ? null
          : e(
              p === `failed`
                ? `developer.egsZeroTrust.paste.error`
                : `developer.egsZeroTrust.paste.errors.${p}`,
            ),
      disabled: l.trim() === `` || d === `applying`,
      openInBrowser: x,
      canOpenInBrowser: a !== void 0,
    },
  };
}
function nt(e, t, n, r = Date.now()) {
  let i = t(`developer.environmentOptions.${e.env}`);
  if (e.tokenExpiresAt === null)
    return { text: t(`developer.egsZeroTrust.status.none`, { env: i }), tone: `neutral` };
  if (e.audMatchesEnv === !1)
    return { text: t(`developer.egsZeroTrust.status.audMismatch`, { env: i }), tone: `critical` };
  if (e.tokenExpiresAt <= r)
    return { text: t(`developer.egsZeroTrust.status.expired`), tone: `critical` };
  let a = new Date(e.tokenExpiresAt),
    o = a.toDateString() === new Date(r).toDateString();
  return {
    text: t(`developer.egsZeroTrust.status.active`, {
      env: i,
      time: new Intl.DateTimeFormat(
        n,
        o ? { timeStyle: `short` } : { dateStyle: `medium`, timeStyle: `short` },
      ).format(a),
    }),
    tone: `neutral`,
  };
}
var rt = [`default`, `lowResources`, `custom`],
  it = [`version`, `localFile`],
  at = [`stable`, `stage`, `canary`, `manual`];
function ot({ onViewLdFlags: e, onViewAdvancedPerformance: o, onViewV1Migration: l }) {
  let { t: u } = F([`settings`, `app`]),
    { data: p = null } = V(),
    m = Je(),
    _ = h(),
    v = tt(),
    y = Re().length > 0,
    b = ct(),
    x = b.profile,
    C = T(),
    w = S(),
    E = oe(),
    D = j(`devBuildPollingTierChoice`),
    ee = j(`externalRescanIntervalMinutes`),
    O = j(`retryCanceledUpdates`),
    te = j(`autoUpdateInactiveTitles`),
    A = j(`showBuildBadges`),
    ne = j(`showPerformanceOverlay`),
    re = j(`showLogConsole`),
    ie = ce(),
    ae = j(`showDownloadDebugInfo`),
    L = j(`hideSocialPanel`),
    z = j(`fabStyleOverrides`),
    { rebuildWebview: B } = f(),
    H = p === null,
    U = k(),
    W = (e) => {
      let t = Ce(e);
      return u(
        t
          ? `settings:developer.externalRescan.options.${t.tier}`
          : `settings:developer.externalRescan.option`,
        { minutes: e },
      );
    };
  return (0, q.jsxs)(a, {
    gap: `48`,
    fullWidth: !0,
    "data-testid": `settings-eg-staff-section`,
    children: [
      (0, q.jsxs)(N, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.build`),
        children: [
          (0, q.jsx)(xe, {
            id: `build-details`,
            label: u(`settings:sections.developerBuild`),
            children: (0, q.jsx)(`div`, {
              className: Q.buildDetails,
              children: (0, q.jsx)(ye, {}),
            }),
          }),
          U &&
            (0, q.jsx)(xe, {
              id: `clips-staff`,
              label: u(`app:clips.staff.heading`),
              children: (0, q.jsx)(_e, {}),
            }),
          (0, q.jsx)(P, {
            id: `environment`,
            label: u(`settings:developer.environment`),
            children: ({ labelId: e }) =>
              (0, q.jsx)(I, {
                trigger: (0, q.jsx)(M, { label: m.environment.label }),
                items: m.environment.options,
                onSelect: m.environment.onSelect,
                matchTriggerWidth: !0,
                disabled: m.environment.disabled,
                "aria-labelledby": e,
              }),
          }),
          (0, q.jsx)(P, {
            id: `release-channel`,
            label: u(`settings:releaseChannel.heading`),
            info: (0, q.jsx)(lt, {}),
            "data-testid": R.settingsPage.releaseChannelDropdown,
            children: ({ labelId: e }) =>
              (0, q.jsx)(I, {
                trigger: (0, q.jsx)(M, { label: m.releaseChannel.label }),
                items: m.releaseChannel.options,
                onSelect: m.releaseChannel.onSelect,
                matchTriggerWidth: !0,
                disabled: m.releaseChannel.disabled,
                "aria-labelledby": e,
              }),
          }),
          (0, q.jsx)(P, {
            id: `patch-version`,
            layout: `stacked`,
            label: u(`settings:developer.patchToTag`),
            description: m.patch.switchesToManual
              ? u(`settings:developer.patchSwitchesToManual`)
              : void 0,
            children: ({ labelId: e }) =>
              (0, q.jsxs)(`div`, {
                className: Q.stackedField,
                children: [
                  (0, q.jsx)(t, {
                    label: u(`settings:developer.patchSource.label`),
                    options: it.map((e) => ({
                      value: e,
                      label: u(`settings:developer.patchSource.${e}`),
                      testId: `${R.settingsPage.patchSource}-${e}`,
                    })),
                    value: m.patch.source,
                    onChange: (e) => m.patch.onSourceChange(e),
                    disabled: m.patch.status === `patching`,
                    "data-testid": R.settingsPage.patchSource,
                  }),
                  (0, q.jsxs)(`div`, {
                    className: Q.stackedFieldControls,
                    children: [
                      m.patch.source === `version`
                        ? (0, q.jsx)(s, {
                            value: m.patch.version,
                            onChange: m.patch.onVersionChange,
                            dir: `ltr`,
                            placeholder: u(`settings:developer.patchPlaceholder`),
                            disabled: m.patch.status === `patching`,
                            "aria-labelledby": e,
                            className: Q.stackedInput,
                            "data-testid": R.settingsPage.patchVersionField,
                          })
                        : (0, q.jsxs)(q.Fragment, {
                            children: [
                              (0, q.jsx)(s, {
                                value: m.patch.buildinfoPath ?? ``,
                                onChange: () => {},
                                readOnly: !0,
                                dir: `ltr`,
                                placeholder: u(`settings:developer.patchLocalPlaceholder`),
                                disabled: m.patch.status === `patching`,
                                "aria-labelledby": e,
                                className: Q.stackedInput,
                                "data-testid": R.settingsPage.patchBuildinfoPathField,
                              }),
                              (0, q.jsx)(i, {
                                variant: `secondary`,
                                size: `md`,
                                "data-testid": R.settingsPage.patchBrowseButton,
                                onClick: () => void m.patch.browse(),
                                disabled: m.patch.status === `patching`,
                                children: u(`settings:developer.patchBrowse`),
                              }),
                            ],
                          }),
                      (0, q.jsx)(i, {
                        variant: `secondary`,
                        size: `md`,
                        "data-testid": R.settingsPage.patchButton,
                        onClick: () => void m.patch.run(),
                        disabled: m.patch.disabled,
                        loading: m.patch.status === `patching`,
                        children: u(`settings:developer.patch`),
                      }),
                    ],
                  }),
                  (0, q.jsx)(r, {
                    checked: m.patch.lazy,
                    onClick: () => m.patch.onLazyChange(!m.patch.lazy),
                    label: u(`settings:developer.patchLazy`),
                    buttonProps: { disabled: m.patch.status === `patching` },
                    "data-testid": R.settingsPage.patchLazyCheckbox,
                  }),
                  m.patch.percent !== null &&
                    (0, q.jsx)(n, {
                      as: `p`,
                      variant: `ui-sm`,
                      "data-testid": R.settingsPage.patchProgress,
                      children: u(`settings:developer.patchDownloading`, {
                        percent: _(m.patch.percent),
                      }),
                    }),
                  m.patch.status === `staged` &&
                    (0, q.jsx)(n, {
                      as: `p`,
                      variant: `ui-sm`,
                      role: `status`,
                      "data-testid": R.settingsPage.patchLazyStaged,
                      children: u(
                        m.patch.source === `localFile`
                          ? `settings:developer.patchLocalStaged`
                          : `settings:developer.patchLazyStaged`,
                        { label: u(`app:update.restartToUpdate`) },
                      ),
                    }),
                  m.patch.status === `error` &&
                    (0, q.jsx)(n, {
                      as: `p`,
                      variant: `ui-sm`,
                      color: `critical`,
                      role: `alert`,
                      "data-testid": R.settingsPage.patchError,
                      "data-error-kind": m.patch.errorKind,
                      children: u(`settings:developer.patchError.${m.patch.errorKind}`, {
                        fileName: m.patch.errorFileName,
                      }),
                    }),
                ],
              }),
          }),
          (0, q.jsx)(P, {
            id: `show-build-badges`,
            label: u(`settings:developer.showBuildBadges`),
            description: u(`settings:developer.showBuildBadgesDescription`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, q.jsx)(c, {
                size: `lg`,
                checked: p?.showBuildBadges ?? !0,
                onChange: (e) => void A.setValue(e),
                disabled: H,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, q.jsx)(P, {
            id: `whats-new-popup`,
            label: u(`settings:developer.whatsNewPopup.label`),
            description: u(`settings:developer.whatsNewPopup.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, q.jsx)(i, {
                variant: `secondary`,
                size: `md`,
                "data-testid": R.settingsPage.showWhatsNewPopup,
                onClick: () => {
                  d.getState().close(), g.getState().openStartupPreview();
                },
                "aria-labelledby": e,
                "aria-describedby": t,
                children: u(`settings:developer.show`),
              }),
          }),
        ],
      }),
      (0, q.jsxs)(N, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.downloads`),
        children: [
          y && (0, q.jsx)(Be, {}),
          (0, q.jsx)(P, {
            id: `retry-canceled-updates`,
            label: u(`settings:developer.retryCanceledUpdates.label`),
            description: u(`settings:developer.retryCanceledUpdates.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, q.jsx)(c, {
                size: `lg`,
                checked: p?.retryCanceledUpdates ?? !1,
                onChange: (e) => void O.setValue(e),
                disabled: H,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, q.jsx)(P, {
            id: `auto-update-inactive-titles`,
            label: u(`settings:developer.autoUpdateInactiveTitles.label`),
            description: u(`settings:developer.autoUpdateInactiveTitles.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, q.jsx)(c, {
                size: `lg`,
                checked: p?.autoUpdateInactiveTitles ?? !1,
                onChange: (e) => void te.setValue(e),
                disabled: H,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, q.jsx)(P, {
            id: `build-polling`,
            label: u(`settings:developer.buildPolling.label`),
            description: u(`settings:developer.buildPolling.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, q.jsx)(I, {
                trigger: (0, q.jsx)(M, { label: m.buildPolling.label }),
                items: m.buildPolling.options,
                onSelect: (e) => void D.setValue(e),
                matchTriggerWidth: !0,
                disabled: H,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, q.jsx)(P, {
            id: `external-rescan-interval`,
            label: u(`settings:developer.externalRescan.label`),
            description: u(`settings:developer.externalRescan.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, q.jsx)(I, {
                trigger: (0, q.jsx)(M, { label: W(p?.externalRescanIntervalMinutes ?? 20) }),
                items: Se.map(({ minutes: e }) => ({ value: String(e), label: W(e) })),
                onSelect: (e) => void ee.setValue(Number(e)),
                matchTriggerWidth: !0,
                disabled: H,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, q.jsx)(P, {
            id: `download-debug-info`,
            label: u(`settings:developer.showDownloadDebugInfo`),
            "data-testid": R.settingsPage.showDownloadDebugInfoToggle,
            children: ({ labelId: e }) =>
              (0, q.jsx)(c, {
                size: `lg`,
                checked: p?.showDownloadDebugInfo ?? !1,
                onChange: (e) => void ae.setValue(e),
                disabled: H,
                "aria-labelledby": e,
              }),
          }),
        ],
      }),
      (0, q.jsxs)(N, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.storeAndFab`),
        children: [
          (0, q.jsx)(P, {
            id: `egs-zero-trust`,
            label: u(`settings:developer.egsZeroTrust.label`),
            description: u(`settings:developer.egsZeroTrust.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, q.jsx)(c, {
                size: `lg`,
                checked: v.enabled,
                onChange: (e) => void v.setEnabled(e),
                disabled: v.disabled,
                loading: v.signIn.status === `busy`,
                "aria-labelledby": e,
                "aria-describedby": t,
                "data-testid": R.settingsPage.egsZeroTrustToggle,
              }),
          }),
          v.enabled &&
            (0, q.jsx)(P, {
              id: `egs-zero-trust-sign-in`,
              label: u(`settings:developer.egsZeroTrust.signIn.label`),
              descriptionNode: (0, q.jsx)(st, { zeroTrust: v }),
              children: ({ labelId: e, descriptionId: t }) =>
                (0, q.jsx)(i, {
                  variant: `secondary`,
                  size: `md`,
                  onClick: () => void v.signIn.run(),
                  disabled: v.signIn.status === `busy`,
                  loading: v.signIn.status === `busy`,
                  "aria-describedby": [e, t].filter(Boolean).join(` `),
                  "data-testid": R.settingsPage.egsZeroTrustSignInButton,
                  children: u(`settings:developer.egsZeroTrust.signIn.action`),
                }),
            }),
          v.enabled &&
            (0, q.jsx)(xe, {
              id: `egs-zero-trust-paste`,
              label: u(`settings:developer.egsZeroTrust.paste.label`),
              children: (0, q.jsxs)(`div`, {
                className: `${Q.stackedField} ${Q.disclosureBody}`,
                children: [
                  (0, q.jsx)(n, {
                    as: `p`,
                    variant: `ui-sm`,
                    color: `secondary`,
                    children: u(`settings:developer.egsZeroTrust.paste.description`),
                  }),
                  (0, q.jsxs)(`div`, {
                    className: Q.stackedFieldControls,
                    children: [
                      (0, q.jsx)(s, {
                        value: v.paste.value,
                        onChange: v.paste.onChange,
                        dir: `ltr`,
                        placeholder: u(`settings:developer.egsZeroTrust.paste.placeholder`),
                        disabled: v.paste.status === `applying`,
                        "aria-label": u(`settings:developer.egsZeroTrust.paste.label`),
                        className: Q.stackedInput,
                        "data-testid": R.settingsPage.egsZeroTrustPasteField,
                      }),
                      (0, q.jsx)(i, {
                        variant: `secondary`,
                        size: `md`,
                        onClick: () => void v.paste.run(),
                        disabled: v.paste.disabled,
                        loading: v.paste.status === `applying`,
                        "data-testid": R.settingsPage.egsZeroTrustPasteApplyButton,
                        children: u(`settings:developer.egsZeroTrust.paste.apply`),
                      }),
                      (0, q.jsx)(i, {
                        variant: `secondary`,
                        size: `md`,
                        onClick: () => void v.paste.openInBrowser(),
                        disabled: !v.paste.canOpenInBrowser,
                        "data-testid": R.settingsPage.egsZeroTrustOpenInBrowserButton,
                        children: u(`settings:developer.egsZeroTrust.paste.openInBrowser`),
                      }),
                    ],
                  }),
                  v.paste.status === `error` &&
                    (0, q.jsx)(n, {
                      as: `p`,
                      variant: `ui-sm`,
                      color: `critical`,
                      role: `alert`,
                      children:
                        v.paste.errorMessage ?? u(`settings:developer.egsZeroTrust.paste.error`),
                    }),
                ],
              }),
            }),
          (0, q.jsx)(P, {
            id: `fab-style-overrides`,
            label: u(`settings:developer.fabStyleOverrides`),
            description: u(`settings:developer.fabStyleOverridesDescription`),
            "data-testid": R.settingsPage.fabStyleOverridesToggle,
            children: ({ labelId: e }) =>
              (0, q.jsx)(c, {
                size: `lg`,
                checked: p?.fabStyleOverrides ?? !0,
                onChange: (e) =>
                  void z.setValue(e).then((e) => {
                    e && B();
                  }),
                disabled: H,
                "aria-labelledby": e,
              }),
          }),
        ],
      }),
      (0, q.jsxs)(N, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.social`),
        children: [
          (0, q.jsx)(P, {
            id: `hide-social-panel`,
            label: u(`settings:developer.hideSocialPanel`),
            description: u(`settings:developer.hideSocialPanelDescription`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, q.jsx)(c, {
                size: `lg`,
                checked: p?.hideSocialPanel ?? !1,
                onChange: (e) => void L.setValue(e),
                disabled: H,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, q.jsx)(P, {
            id: `social-overlay-build`,
            layout: `stacked`,
            label: u(`settings:developer.socialOverlay.build`),
            description: u(`settings:developer.socialOverlay.description`),
            "data-testid": R.settingsPage.socialOverlayUrlField,
            children: ({ labelId: e, descriptionId: t }) =>
              (0, q.jsxs)(`div`, {
                className: Q.stackedField,
                children: [
                  (0, q.jsxs)(`div`, {
                    className: Q.stackedFieldControls,
                    children: [
                      (0, q.jsx)(s, {
                        value: m.socialOverlay.url,
                        onChange: m.socialOverlay.onUrlChange,
                        dir: `ltr`,
                        placeholder: m.socialOverlay.placeholder,
                        disabled: m.socialOverlay.status === `applying`,
                        "aria-labelledby": e,
                        "aria-describedby": t,
                        className: Q.stackedInput,
                      }),
                      (0, q.jsx)(i, {
                        variant: `secondary`,
                        size: `md`,
                        onClick: () => void m.socialOverlay.run(),
                        disabled: m.socialOverlay.disabled,
                        loading: m.socialOverlay.status === `applying`,
                        children: u(`settings:developer.socialOverlay.load`),
                      }),
                    ],
                  }),
                  m.socialOverlay.status === `error` &&
                    (0, q.jsx)(n, {
                      as: `p`,
                      variant: `ui-sm`,
                      color: `critical`,
                      role: `alert`,
                      children:
                        m.socialOverlay.errorMessage ?? u(`settings:developer.socialOverlay.error`),
                    }),
                ],
              }),
          }),
        ],
      }),
      (x !== null || E) &&
        (0, q.jsxs)(N, {
          headingStyle: `heading`,
          heading: u(`settings:developer.groups.performance`),
          children: [
            x !== null &&
              b.hasPresets &&
              (0, q.jsx)(P, {
                id: `performance`,
                label: u(`settings:performanceProfile.preset.heading`),
                info: (0, q.jsx)(ut, {}),
                "data-testid": R.settingsPage.perfProfilePresetDropdown,
                children: ({ labelId: e }) =>
                  (0, q.jsx)(I, {
                    trigger: (0, q.jsx)(M, {
                      label: u(
                        `settings:performanceProfile.preset.${x.pendingSettings.preset}.label`,
                      ),
                    }),
                    items: b.presetItems,
                    onSelect: (e) => void x.setPreset(e),
                    matchTriggerWidth: !0,
                    "aria-labelledby": e,
                    triggerDataValue: x.pendingSettings.preset,
                  }),
              }),
            x !== null &&
              b.hasPresets &&
              (0, q.jsx)(P, {
                id: `advanced-performance`,
                label: u(`settings:performanceProfile.advancedOptions.label`),
                description: u(`settings:performanceProfile.advancedOptions.description`),
                children: ({ labelId: e }) =>
                  (0, q.jsx)(i, {
                    variant: `secondary`,
                    size: `md`,
                    onClick: o,
                    "aria-describedby": e,
                    "data-testid": R.settingsPage.perfProfileAdvancedOptionsButton,
                    children: u(`settings:developer.view`),
                  }),
              }),
            x !== null &&
              !b.hasPresets &&
              (0, q.jsx)(P, {
                id: `unload-store-and-fab`,
                label: u(`settings:performanceProfile.unloadAfter.label`),
                "data-testid": R.settingsPage.perfProfileUnloadAfterDropdown,
                children: ({ labelId: e }) =>
                  (0, q.jsx)(I, {
                    trigger: (0, q.jsx)(M, {
                      label: u(
                        `settings:performanceProfile.unloadAfter.options.${x.effectivePending.destroyBackgroundedTabs}`,
                      ),
                    }),
                    items: b.unloadItems,
                    onSelect: (e) => void x.setLiveFlag(`destroyBackgroundedTabs`, e),
                    matchTriggerWidth: !0,
                    "aria-labelledby": e,
                    triggerDataValue: x.effectivePending.destroyBackgroundedTabs,
                  }),
              }),
            x !== null &&
              !b.hasPresets &&
              (0, q.jsx)(P, {
                id: `preload-store`,
                label: u(`settings:performanceProfile.preloadStore.label`),
                "data-testid": R.settingsPage.perfProfilePreloadStoreToggle,
                children: ({ labelId: e }) =>
                  (0, q.jsx)(c, {
                    size: `lg`,
                    checked: x.effectivePending.prewarmStore,
                    onChange: (e) => void x.setLiveFlag(`prewarmStore`, e),
                    "aria-labelledby": e,
                  }),
              }),
            E &&
              (0, q.jsx)(P, {
                id: `show-performance-overlay`,
                label: u(`settings:developer.showPerformanceOverlay`),
                "data-testid": R.settingsPage.showPerformanceOverlayToggle,
                children: ({ labelId: e }) =>
                  (0, q.jsx)(c, {
                    size: `lg`,
                    checked: p?.showPerformanceOverlay ?? !1,
                    onChange: (e) => void ne.setValue(e),
                    disabled: H,
                    "aria-labelledby": e,
                  }),
              }),
          ],
        }),
      (0, q.jsxs)(N, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.diagnostics`),
        children: [
          ie &&
            (0, q.jsx)(P, {
              id: `show-log-console`,
              label: u(`settings:developer.showLogConsole`),
              description: u(`settings:developer.showLogConsoleDescription`),
              "data-testid": R.settingsPage.showLogConsoleToggle,
              children: ({ labelId: e }) =>
                (0, q.jsx)(c, {
                  size: `lg`,
                  checked: p?.showLogConsole ?? !1,
                  onChange: (e) => void re.setValue(e),
                  disabled: H,
                  "aria-labelledby": e,
                }),
            }),
          (0, q.jsx)(P, {
            id: `force-rtl`,
            label: u(`settings:developer.forceRtl`),
            description: u(`settings:developer.forceRtlDescription`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, q.jsx)(c, {
                size: `lg`,
                checked: m.forceRtl.enabled,
                onChange: (e) => m.forceRtl.onChange(e),
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          C.active && w && (0, q.jsx)(Ne, {}),
          (0, q.jsx)(P, {
            id: `launchdarkly-configs`,
            label: u(`settings:developer.launchDarklyConfigs`),
            children: ({ labelId: t }) =>
              (0, q.jsx)(i, {
                variant: `secondary`,
                size: `md`,
                onClick: e,
                "aria-describedby": t,
                children: u(`settings:developer.view`),
              }),
          }),
        ],
      }),
      (0, q.jsxs)(N, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.tools`),
        children: [
          (0, q.jsx)(P, {
            id: `v1-migration`,
            label: u(`settings:developer.v1Migration.label`),
            description: u(`settings:developer.v1Migration.description`),
            children: ({ labelId: e }) =>
              (0, q.jsx)(i, {
                variant: `secondary`,
                size: `md`,
                onClick: l,
                "aria-describedby": e,
                children: u(`settings:developer.view`),
              }),
          }),
          (0, q.jsx)(P, {
            id: `restart-launcher`,
            label: u(`settings:developer.restart.label`),
            description:
              m.restart.status === `error` ? void 0 : u(`settings:developer.restart.description`),
            descriptionNode:
              m.restart.status === `error`
                ? (0, q.jsx)(n, {
                    as: `span`,
                    variant: `ui-sm`,
                    color: `critical`,
                    role: `alert`,
                    children: u(`settings:developer.restart.error`),
                  })
                : void 0,
            children: ({ labelId: e, descriptionId: t }) =>
              (0, q.jsx)(i, {
                variant: `secondary`,
                size: `md`,
                onClick: () => void m.restart.run(),
                disabled: m.restart.disabled,
                loading: m.restart.status === `restarting`,
                "aria-describedby": [e, t].filter(Boolean).join(` `),
                children: u(`settings:developer.restart.action`),
              }),
          }),
        ],
      }),
    ],
  });
}
function st({ zeroTrust: e }) {
  let { t } = F(`settings`),
    r = e.signIn.status,
    i =
      r === `cancelled`
        ? `developer.egsZeroTrust.signIn.cancelled`
        : r === `timedOut`
          ? `developer.egsZeroTrust.signIn.timedOut`
          : r === `error`
            ? `developer.egsZeroTrust.signIn.error`
            : null;
  return (0, q.jsxs)(q.Fragment, {
    children: [
      (0, q.jsx)(n, {
        as: `span`,
        variant: `ui-sm`,
        color: e.statusLine?.tone === `critical` ? `critical` : `secondary`,
        role: `status`,
        "data-testid": R.settingsPage.egsZeroTrustStatus,
        children: e.statusLine?.text ?? t(`developer.egsZeroTrust.signIn.description`),
      }),
      i !== null &&
        (0, q.jsxs)(n, {
          as: `span`,
          variant: `ui-sm`,
          color: `critical`,
          role: `alert`,
          children: [` `, t(i)],
        }),
    ],
  });
}
function ct() {
  let { t: e } = F(`settings`),
    { data: t } = V(),
    n = y(t ?? null),
    r = H(),
    i = r === null || r === `Windows`;
  return {
    profile: n,
    presetItems: (0, X.useMemo)(
      () =>
        rt.map((t) => ({
          label: e(`performanceProfile.preset.${t}.label`),
          value: t,
          testId: R.settingsPage.perfProfilePreset(t),
        })),
      [e],
    ),
    unloadItems: (0, X.useMemo)(
      () =>
        A.map((t) => ({
          label: e(`performanceProfile.unloadAfter.options.${t}`),
          value: t,
          testId: R.settingsPage.perfProfileUnloadAfterOption(t),
        })),
      [e],
    ),
    hasPresets: i,
  };
}
function lt() {
  let { t: e } = F(`settings`);
  return (0, q.jsx)(`ul`, {
    className: Q.infoList,
    children: at.map((t) =>
      (0, q.jsx)(`li`, { children: e(`releaseChannel.channelLines.${t}`) }, t),
    ),
  });
}
function ut() {
  let { t: e } = F(`settings`);
  return (0, q.jsx)(`ul`, {
    className: Q.infoList,
    children: rt.map((t) =>
      (0, q.jsxs)(
        `li`,
        {
          children: [
            e(`performanceProfile.preset.${t}.label`),
            `:`,
            ` `,
            e(`performanceProfile.preset.${t}.description`),
          ],
        },
        t,
      ),
    ),
  });
}
export { ot as default };
//# sourceMappingURL=settingsPaneEgStaff.js.map
