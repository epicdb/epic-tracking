const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/dist-js-Ded2bBkL.js",
      "assets/rolldown-runtime.js",
      "assets/global.js",
      "assets/global.css",
      "assets/dist-js--J52gvZe.js",
    ]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import { E as t, L as n, M as r, N as i, R as a, b as o, d as s, h as c, j as l } from "./eds.js";
import {
  $r as u,
  Br as d,
  Fr as f,
  Kn as p,
  Nr as m,
  Or as h,
  Qr as g,
  X as _,
  Xr as v,
  Zr as y,
  cr as b,
  di as x,
  et as S,
  kr as C,
  mi as w,
  ni as T,
  oi as E,
  ri as D,
  sr as O,
  ti as ee,
  tt as te,
  ui as ne,
  zr as re,
} from "./main.js";
import { a as k, i as A, n as j, r as M } from "./SettingsModal.js";
import {
  H as N,
  J as ie,
  L as P,
  Pt as F,
  Q as I,
  Z as L,
  lt as R,
  q as ae,
} from "./notificationStore.js";
import { S as oe, a as z, c as B, n as V, x as H } from "./global.js";
import { B as U, F as se, R as ce, r as W } from "./EdsViewModeSelect.js";
import { a as G, n as le, t as ue } from "./usePostpartyAuth.js";
import { a as de, r as fe } from "./clipsQueryKeys.js";
import { Y as K } from "./useLaunchArgsPreview.js";
import { t as pe } from "./useBuildBranch.js";
import { n as q } from "./ipc.js";
import { It as me } from "./icons.js";
import { n as he } from "./bindings.js";
import { t as ge } from "./useFeatureFlag.js";
var J = e(oe(), 1),
  Y = H(),
  _e = [0, 1e3, 3e3, 1e4],
  ve = [`off`, `unavailable`, `forbidden`],
  ye = [`off`, `empty`, `failed`, `custom`],
  be = [`off`, `download`, `render`, `write`, `unsupported`],
  xe = {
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
    Actions: {
      label: `clips.staff.mockActionsLabel`,
      description: `clips.staff.mockActionsDescription`,
    },
    Ban: { label: `clips.staff.mockBanLabel`, description: `clips.staff.mockBanDescription` },
    Consoles: {
      label: `clips.staff.mockConsolesLabel`,
      description: `clips.staff.mockConsolesDescription`,
    },
    Stickers: {
      label: `clips.staff.mockStickersLabel`,
      description: `clips.staff.mockStickersDescription`,
    },
    Video: { label: `clips.staff.mockVideoLabel`, description: `clips.staff.mockVideoDescription` },
  },
  Se = (e) => `clips-mock-${e.replace(/[A-Z]/g, (e, t) => (t ? `-` : ``) + e.toLowerCase())}`;
function X({ name: e, testId: t, checked: n, onChange: r }) {
  let { t: i } = U(`app`);
  return (0, Y.jsx)(M, {
    id: Se(e),
    label: i(xe[e].label),
    description: i(xe[e].description),
    children: ({ labelId: e, descriptionId: i }) =>
      (0, Y.jsx)(c, {
        size: `lg`,
        checked: n,
        onChange: r,
        "aria-labelledby": e,
        "aria-describedby": i,
        "data-testid": t,
      }),
  });
}
function Ce({ name: e, testId: t, value: n, options: r, label: i, onSelect: a }) {
  let { t: o } = U(`app`);
  return (0, Y.jsx)(M, {
    id: Se(e),
    label: o(xe[e].label),
    description: o(xe[e].description),
    "data-testid": t,
    children: ({ labelId: e, descriptionId: o }) =>
      (0, Y.jsx)(W, {
        trigger: (0, Y.jsx)(A, { label: i(n) }),
        triggerDataValue: String(n),
        matchTriggerWidth: !0,
        items: r.map((e) => ({
          value: String(e),
          label: i(e),
          testId: V.clips.staffMockOption(t, String(e)),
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
function we() {
  let e = G((e) => e.ban),
    t = G((e) => e.consoles),
    { setBan: n, setConsoles: r } = G.getState();
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(X, { name: `Ban`, testId: V.clips.staffMockBan, checked: e, onChange: n }),
      (0, Y.jsx)(X, {
        name: `Consoles`,
        testId: V.clips.staffMockConsoles,
        checked: t,
        onChange: r,
      }),
    ],
  });
}
function Te() {
  let { t: e } = U(`app`),
    t = R(),
    n = G((e) => e.stickers);
  return (0, Y.jsx)(Ce, {
    name: `Stickers`,
    testId: V.clips.staffMockStickers,
    value: n,
    options: ye,
    label: (t) => e(`clips.staff.mockOption.${t}`),
    onSelect: (e) => {
      G.getState().setStickers(e), t.resetQueries({ queryKey: de });
    },
  });
}
function Ee() {
  let { t: e } = U(`app`),
    t = G((e) => e.videoFailure);
  return (0, Y.jsx)(Ce, {
    name: `Video`,
    testId: V.clips.staffMockVideo,
    value: t,
    options: be,
    label: (t) => e(`clips.staff.mockOption.${t}`),
    onSelect: G.getState().setVideoFailure,
  });
}
function De() {
  let { t: e } = U(`app`),
    t = G((e) => e.clips),
    n = G((e) => e.expiryReminder),
    r = G((e) => e.listLoading),
    i = G((e) => e.playFailure),
    a = G((e) => e.latencyMs),
    o = G((e) => e.offline),
    s = G((e) => e.listFailure),
    c = G((e) => e.nextPageFailure),
    l = G((e) => e.actionsFail),
    {
      setClips: u,
      setExpiryReminder: d,
      setListLoading: f,
      setPlayFailure: p,
      setLatencyMs: m,
      setOffline: h,
      setListFailure: g,
      setNextPageFailure: _,
      setActionsFail: v,
    } = G.getState(),
    y = (t) => e(`clips.staff.mockOption.${t}`);
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(X, { name: `Clips`, testId: V.clips.staffMockClips, checked: t, onChange: u }),
      (0, Y.jsx)(X, {
        name: `ExpiryReminder`,
        testId: V.clips.staffMockExpiryReminder,
        checked: n,
        onChange: d,
      }),
      (0, Y.jsx)(X, {
        name: `ListLoading`,
        testId: V.clips.staffMockListLoading,
        checked: r,
        onChange: f,
      }),
      (0, Y.jsx)(X, {
        name: `PlayFailure`,
        testId: V.clips.staffMockPlayFailure,
        checked: i,
        onChange: p,
      }),
      (0, Y.jsx)(Ce, {
        name: `Latency`,
        testId: V.clips.staffMockLatency,
        value: a,
        options: _e,
        label: (t) => (t === 0 ? y(`off`) : e(`clips.staff.mockSeconds`, { count: t / 1e3 })),
        onSelect: m,
      }),
      (0, Y.jsx)(X, { name: `Offline`, testId: V.clips.staffMockOffline, checked: o, onChange: h }),
      (0, Y.jsx)(Ce, {
        name: `ListFailure`,
        testId: V.clips.staffMockListFailure,
        value: s,
        options: ve,
        label: y,
        onSelect: g,
      }),
      (0, Y.jsx)(X, {
        name: `NextPage`,
        testId: V.clips.staffMockNextPage,
        checked: c,
        onChange: _,
      }),
      (0, Y.jsx)(X, { name: `Actions`, testId: V.clips.staffMockActions, checked: l, onChange: v }),
      (0, Y.jsx)(Ee, {}),
      (0, Y.jsx)(Te, {}),
      (0, Y.jsx)(we, {}),
    ],
  });
}
var Oe = { status: `xNpDmm-W` };
async function ke() {
  let e = await ue({ kind: `linkStatus` });
  if (e.kind !== `linkState`) throw Error(`postparty linkStatus answered ${e.kind}`);
  return e.result;
}
async function Ae() {
  let e = await ue({ kind: `unlink` });
  if (e.kind !== `unlinked`) throw Error(`postparty unlink answered ${e.kind}`);
  return e.result;
}
function je(e) {
  return e?.kind === `known` ? (e.linked ? `linked` : `notLinked`) : `unknown`;
}
function Me() {
  let { status: e } = le(),
    t = e.data?.kind === `signedIn` ? e.data.accountId : null;
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      t !== null && (0, Y.jsx)(Ne, { accountId: t }),
      t !== null && (0, Y.jsx)(Pe, {}),
      (0, Y.jsx)(De, {}),
    ],
  });
}
function Ne({ accountId: e }) {
  let { t } = U(`app`),
    r = I({ queryKey: [...fe, e], queryFn: ke, refetchOnWindowFocus: !1 }),
    a = je(r.data);
  return (0, Y.jsx)(M, {
    id: `clips-link`,
    label: t(`clips.staff.linkLabel`),
    children: (0, Y.jsxs)(`div`, {
      className: Oe.status,
      children: [
        (0, Y.jsx)(n, {
          as: `span`,
          "data-testid": V.clips.staffLinkStatus,
          "data-state": a,
          children: t(`clips.staff.linkStatus`, {
            state: t(`clips.staff.linkState.${a}`),
            accountId: e,
          }),
        }),
        (0, Y.jsx)(i, {
          size: `sm`,
          variant: `secondary`,
          loading: r.isFetching,
          disabled: r.isFetching,
          onClick: () => void r.refetch(),
          "data-testid": V.clips.staffLinkRefresh,
          children: t(`clips.refresh`),
        }),
      ],
    }),
  });
}
function Pe() {
  let { t: e } = U(`app`),
    t = R(),
    [n, r] = (0, J.useState)(!1),
    a = L({
      mutationFn: Ae,
      onSuccess: (e) => {
        (e.kind === `unlinked` || e.kind === `signedOut`) && r(!1),
          t.invalidateQueries({ queryKey: fe });
      },
    });
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(M, {
        id: `clips-unlink`,
        label: e(`clips.staff.unlinkLabel`),
        description: e(`clips.staff.unlinkDescription`),
        children: (0, Y.jsx)(i, {
          size: `md`,
          variant: `secondary`,
          onClick: () => {
            a.reset(), r(!0);
          },
          "data-testid": V.clips.staffUnlink,
          children: e(`clips.staff.unlinkButton`),
        }),
      }),
      n &&
        (0, Y.jsx)(Fe, {
          pending: a.isPending,
          outcome: a.isError ? `failed` : a.data?.kind,
          onCancel: () => r(!1),
          onConfirm: () => a.mutate(),
        }),
    ],
  });
}
function Fe({ pending: e, outcome: t, onCancel: r, onConfirm: a }) {
  let { t: s } = U(`app`);
  return (0, Y.jsxs)(o, {
    isOpen: !0,
    onClose: () => {
      e || r();
    },
    title: s(`clips.staff.unlinkTitle`),
    showCloseButton: !1,
    variant: `v2`,
    titleGap: `sm`,
    size: `w472`,
    footer: (0, Y.jsxs)(l, {
      children: [
        (0, Y.jsx)(i, {
          type: `button`,
          variant: `secondary`,
          disabled: e,
          onClick: r,
          children: s(`clips.staff.unlinkCancel`),
        }),
        (0, Y.jsx)(i, {
          type: `button`,
          variant: `danger`,
          loading: e,
          disabled: e,
          onClick: a,
          "data-testid": V.clips.staffUnlinkConfirm,
          children: s(`clips.staff.unlinkConfirm`),
        }),
      ],
    }),
    children: [
      (0, Y.jsx)(n, { as: `p`, children: s(`clips.staff.unlinkBody`) }),
      (t === `rateLimited` || t === `failed`) &&
        (0, Y.jsx)(n, {
          as: `p`,
          color: `critical`,
          role: `alert`,
          "data-testid": V.clips.staffUnlinkOutcome,
          "data-outcome": t,
          children: s(
            t === `rateLimited` ? `clips.staff.unlinkRateLimited` : `clips.staff.unlinkFailed`,
          ),
        }),
    ],
  });
}
function Ie() {
  return I({
    queryKey: [`launcher-path`],
    queryFn: () => q(`get_launcher_path`),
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
function Le() {
  let { t: e, i18n: t } = U(`settings`),
    n = pe(),
    { data: r } = E(),
    { data: a } = x(),
    { data: o } = Ie(),
    { data: s } = I({
      queryKey: [`eos-sdk-version`],
      queryFn: () => q(`get_eos_sdk_version`),
      staleTime: 1 / 0,
      gcTime: 1 / 0,
    }),
    { data: c } = I({
      queryKey: [`runtime-versions`],
      queryFn: () => q(`get_runtime_versions`),
      staleTime: 1 / 0,
      gcTime: 1 / 0,
    }),
    l = f((e) => e.mode),
    u = f((e) => e.targetVersion),
    d = f((e) => e.decision),
    [p, m] = (0, J.useState)(``),
    [h, g] = (0, J.useState)(``),
    [_, v] = (0, J.useState)(``),
    [y, C] = (0, J.useState)(``),
    [w, T] = (0, J.useState)(``),
    [D, O] = (0, J.useState)(!1);
  (0, J.useEffect)(() => {
    let e = !1;
    return (
      (async () => {
        try {
          let [t, n] = await Promise.all([te(), S()]);
          e || (m(t), g(n));
        } catch (e) {
          B(
            `warn`,
            `Settings.BuildDetails.VersionLookupFailed`,
            `BuildDetails: failed to resolve version`,
            { ...F(e), context: { error: String(e) } },
          );
        }
        try {
          let t = await z(
            () => import(`./dist-js-Ded2bBkL.js`).then((e) => e.t),
            __vite__mapDeps([0, 1, 2, 3]),
          );
          if (e) return;
          v(`${t.platform()}-${t.arch()}`);
          let [n, r] = await Promise.all([
            Promise.resolve(t.version()),
            Promise.resolve(t.locale()),
          ]);
          e || (C(n), T(r ?? ``));
        } catch (e) {
          B(
            `warn`,
            `Settings.BuildDetails.PlatformLookupFailed`,
            `BuildDetails: failed to resolve platform`,
            { ...F(e), context: { error: String(e) } },
          );
        }
      })(),
      () => {
        e = !0;
      }
    );
  }, []),
    (0, J.useEffect)(() => {
      if (!D) return;
      let e = setTimeout(() => O(!1), 1500);
      return () => clearTimeout(e);
    }, [D]);
  let ee = r ? `${r.value} (${r.source})` : `—`,
    ne = u ? `${l} → ${u}` : l,
    re = c?.overlayOwner ? `${c.overlayVersion ?? `—`} (${c.overlayOwner})` : `—`,
    k = w ? `${t.language} (OS: ${w})` : t.language,
    A = [
      [e(`developer.buildDetails.version`), p || `—`],
      [e(`developer.buildDetails.buildType`), n],
      [e(`developer.buildDetails.launcherPath`), o || `—`],
      [e(`developer.buildDetails.environment`), ee],
      [e(`developer.buildDetails.releaseChannel`), a ?? `—`],
      [e(`developer.buildDetails.selfUpdate`), ne],
      [e(`developer.buildDetails.decision`), d],
      [e(`developer.buildDetails.platform`), _ || `—`],
      [e(`developer.buildDetails.osVersion`), y || `—`],
      [e(`developer.buildDetails.tauriVersion`), h || `—`],
      [e(`developer.buildDetails.webviewVersion`), c?.webview || `—`],
      [e(`developer.buildDetails.eosSdkVersion`), s || `—`],
      [e(`developer.buildDetails.overlay`), re],
      [e(`developer.buildDetails.locale`), k],
    ],
    j = async () => {
      let e = A.map(([e, t]) => `${e}: ${t}`).join(`
`);
      if (!navigator.clipboard)
        B(
          `warn`,
          `Settings.BuildDetails.ClipboardUnavailable`,
          `BuildDetails: clipboard unavailable`,
        );
      else
        try {
          await navigator.clipboard.writeText(e), O(!0);
        } catch (e) {
          B(
            `warn`,
            `Settings.BuildDetails.ClipboardWriteFailed`,
            `BuildDetails: clipboard write failed`,
            { ...F(e), context: { error: String(e) } },
          );
        }
    };
  return (0, Y.jsxs)(`div`, {
    className: Z.body,
    children: [
      (0, Y.jsx)(`dl`, {
        className: Z.grid,
        children: A.map(([e, t]) =>
          (0, Y.jsxs)(
            `div`,
            {
              className: Z.row,
              children: [
                (0, Y.jsx)(`dt`, { className: Z.label, children: e }),
                (0, Y.jsx)(`dd`, {
                  className: Z.value,
                  children: (0, Y.jsx)(b, { dir: `ltr`, children: t }),
                }),
              ],
            },
            e,
          ),
        ),
      }),
      (0, Y.jsx)(i, {
        variant: `secondary`,
        size: `md`,
        onClick: () => void j(),
        children: e(D ? `developer.buildDetails.copied` : `developer.buildDetails.copy`),
      }),
    ],
  });
}
var Re = { disclosure: `hxsBPzYO`, chevron: `_0a6S4pbj`, chevronOpen: `gvcvOVeL` };
function ze({ label: e, children: t, id: n, defaultOpen: r = !1, "data-testid": i }) {
  let a = h((e) => n !== void 0 && e.target === n),
    [o, s] = (0, J.useState)(r || a);
  (0, J.useEffect)(() => {
    a && s(!0);
  }, [a]);
  let c = (0, J.useId)();
  return (0, Y.jsxs)(`div`, {
    className: Re.disclosure,
    id: n,
    children: [
      (0, Y.jsx)(M, {
        as: `button`,
        type: `button`,
        label: e,
        "aria-expanded": o,
        "aria-controls": c,
        onClick: () => s((e) => !e),
        "data-testid": i,
        children: (0, Y.jsx)(me, {
          width: 24,
          height: 24,
          className: [Re.chevron, o ? Re.chevronOpen : ``].filter(Boolean).join(` `),
        }),
      }),
      o && (0, Y.jsx)(`div`, { id: c, children: t }),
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
  Be = [
    { minutes: 60, tier: `slow` },
    { minutes: 20, tier: `normal` },
    { minutes: 5, tier: `fast` },
    { minutes: 1, tier: `turbo` },
  ];
function Ve(e) {
  return Be.find((t) => t.minutes === e) ?? null;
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
function He({ state: e, onClose: t }) {
  let { t: n } = U(`settings`),
    { t: r } = U(`errors`);
  return (0, Y.jsx)(o, {
    isOpen: !0,
    onClose: t,
    title: n(`developer.installCheck.modalTitle`),
    size: `lg`,
    bodyScroll: !0,
    "data-testid": V.settingsPage.installCheckModal,
    footer: (0, Y.jsx)(l, {
      children: (0, Y.jsx)(i, {
        type: `button`,
        variant: `primary`,
        onClick: t,
        "data-testid": V.settingsPage.installCheckClose,
        children: n(`developer.installCheck.close`),
      }),
    }),
    children:
      e.kind === `failed`
        ? (0, Y.jsx)(Ue, {
            testId: V.settingsPage.installCheckFailed,
            title: n(`developer.installCheck.failedTitle`),
            body: P(e.error, r),
          })
        : e.result.status === `busy`
          ? (0, Y.jsx)(Ue, {
              testId: V.settingsPage.installCheckBusy,
              title: n(`developer.installCheck.refusedTitle`),
              body: n(`developer.installCheck.refusedBody`),
            })
          : e.result.status === `clean`
            ? (0, Y.jsx)(Ue, {
                testId: V.settingsPage.installCheckAllClear,
                title: n(`developer.installCheck.allClearTitle`),
                body: n(`developer.installCheck.allClearBody`),
              })
            : (0, Y.jsx)(We, { result: e.result }),
  });
}
function Ue({ testId: e, title: t, body: r }) {
  return (0, Y.jsxs)(`div`, {
    className: $.message,
    "data-testid": e,
    children: [
      (0, Y.jsx)(n, { as: `p`, variant: `heading-sm`, className: $.title, children: t }),
      (0, Y.jsx)(n, { as: `p`, variant: `body-md`, color: `secondary`, children: r }),
    ],
  });
}
function We({ result: e }) {
  return (0, Y.jsxs)(`div`, {
    className: $.sections,
    children: [
      (0, Y.jsx)(Ke, { findings: e.findings }),
      e.gamesToRepair.length > 0 && (0, Y.jsx)(qe, { games: e.gamesToRepair }),
      (0, Y.jsx)(Je, { result: e }),
    ],
  });
}
function Ge({ children: e }) {
  return (0, Y.jsx)(n, { as: `h3`, variant: `heading-sm`, className: $.title, children: e });
}
function Ke({ findings: e }) {
  let { t } = U(`settings`);
  return (0, Y.jsxs)(`section`, {
    className: $.section,
    children: [
      (0, Y.jsx)(Ge, { children: t(`developer.installCheck.problemsTitle`) }),
      (0, Y.jsx)(`ul`, {
        className: $.list,
        children: e.map((e, t) => (0, Y.jsx)(Ye, { finding: e }, t)),
      }),
    ],
  });
}
function qe({ games: e }) {
  let { t } = U(`settings`);
  return (0, Y.jsxs)(`section`, {
    className: $.section,
    "data-testid": V.settingsPage.installCheckRepairList,
    children: [
      (0, Y.jsx)(Ge, { children: t(`developer.installCheck.repairTitle`) }),
      (0, Y.jsx)(n, {
        as: `p`,
        variant: `body-md`,
        color: `secondary`,
        children: t(`developer.installCheck.repairBody`),
      }),
      (0, Y.jsx)(`ul`, {
        className: $.list,
        children: e.map((e) =>
          (0, Y.jsxs)(
            `li`,
            {
              className: $.repairGame,
              "data-testid": V.settingsPage.installCheckRepairGame,
              "data-artifact-id": e.artifactId,
              children: [
                (0, Y.jsx)(`span`, {
                  className: $.wrap,
                  children: t(`developer.installCheck.repairGame`, {
                    title: e.title,
                    artifactId: e.artifactId,
                  }),
                }),
                (0, Y.jsx)(`span`, {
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
function Je({ result: e }) {
  let { t } = U(`settings`),
    { t: r } = U(`errors`);
  return (0, Y.jsxs)(`section`, {
    className: $.section,
    children: [
      (0, Y.jsx)(Ge, { children: t(`developer.installCheck.uploadTitle`) }),
      e.referenceCode
        ? (0, Y.jsxs)(Y.Fragment, {
            children: [
              (0, Y.jsx)(n, {
                as: `p`,
                variant: `body-md`,
                color: `secondary`,
                children: t(`developer.installCheck.uploadBody`),
              }),
              (0, Y.jsx)(Xe, { code: e.referenceCode }),
            ],
          })
        : (0, Y.jsx)(n, {
            as: `p`,
            variant: `body-md`,
            color: `critical`,
            "data-testid": V.settingsPage.installCheckUploadError,
            children: t(`developer.installCheck.uploadFailed`, { error: P(e.uploadError, r) }),
          }),
    ],
  });
}
function Ye({ finding: e }) {
  let { t } = U(`settings`),
    n = { subject: e.subject, artifactId: e.artifactId ?? ``, detail: e.detail ?? `` };
  return (0, Y.jsx)(`li`, {
    className: $.finding,
    "data-testid": V.settingsPage.installCheckFinding,
    "data-problem": e.problem,
    "data-action": e.action,
    "data-severity": e.severity,
    children: (0, Y.jsx)(`span`, {
      className: $.wrap,
      children: t(`developer.installCheck.row`, {
        problem: t(`developer.installCheck.problem.${e.problem}`, n),
        action: t(`developer.installCheck.fix.${e.action}`, n),
      }),
    }),
  });
}
function Xe({ code: e }) {
  let { t } = U(`settings`),
    [n, r] = (0, J.useState)(!1);
  return (0, Y.jsxs)(`div`, {
    className: $.codeRow,
    children: [
      (0, Y.jsx)(`code`, {
        className: $.code,
        "data-testid": V.settingsPage.installCheckCode,
        children: (0, Y.jsx)(b, { dir: `ltr`, children: O(e) }),
      }),
      (0, Y.jsx)(i, {
        type: `button`,
        variant: `secondary`,
        size: `sm`,
        onClick: () => {
          navigator.clipboard?.writeText(e).then(
            () => r(!0),
            () => {},
          );
        },
        "data-testid": V.settingsPage.installCheckCopy,
        children: t(n ? `developer.installCheck.copied` : `developer.installCheck.copy`),
      }),
    ],
  });
}
function Ze() {
  let { t: e, i18n: t } = U(`settings`),
    [n, r] = (0, J.useState)(!1),
    [a, o] = (0, J.useState)(null),
    s = async () => {
      r(!0);
      try {
        let e = await he.runInstallCheck(t.language, u);
        e.status === `ok`
          ? o({ kind: `result`, result: e.data })
          : (B(`warn`, `Settings.Staff.InstallCheckFailed`, `install data check failed`, {
              ...F(e.error),
            }),
            o({ kind: `failed`, error: e.error }));
      } catch (e) {
        B(`warn`, `Settings.Staff.InstallCheckFailed`, `install data check failed`, { ...F(e) }),
          o({ kind: `failed`, error: e });
      } finally {
        r(!1);
      }
    };
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(M, {
        id: `install-check`,
        label: e(`developer.installCheck.title`),
        description: e(`developer.installCheck.description`),
        "data-testid": V.settingsPage.installCheckRow,
        children: (0, Y.jsx)(i, {
          variant: `secondary`,
          size: `md`,
          disabled: n,
          onClick: () => void s(),
          "aria-label": n ? e(`developer.installCheck.busyAria`) : void 0,
          "data-testid": V.settingsPage.installCheckButton,
          "data-running": n,
          children: e(n ? `developer.installCheck.busy` : `developer.installCheck.action`),
        }),
      }),
      a && (0, Y.jsx)(He, { state: a, onClose: () => o(null) }),
    ],
  });
}
var Qe = `staff-cdn-mirrors`,
  $e = `default`;
function et(e) {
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
function tt(e) {
  if (!Array.isArray(e)) return [];
  let t = [];
  for (let n of e) {
    if (typeof n != `object` || !n) continue;
    let { label: e, origin: r } = n;
    if (typeof r != `string`) continue;
    let i = et(r);
    i === null ||
      t.some((e) => e.origin === i) ||
      t.push({ origin: i, label: typeof e == `string` && e.trim() ? e : i });
  }
  return t.sort((e, t) => e.label.localeCompare(t.label));
}
function nt() {
  let e = ge(Qe, []);
  return (0, J.useMemo)(() => tt(e), [e]);
}
function rt() {
  let e = nt(),
    { data: t } = K(),
    n = k(`preferredCdnOrigin`),
    r = t?.preferredCdnOrigin,
    i = r ? et(r) : null;
  return {
    mirrors: e,
    selected: e.find((e) => e.origin === i)?.origin ?? `default`,
    select: (e) => void n.setValue(e === "default" ? null : e),
    disabled: !t,
  };
}
function it() {
  let { t: e } = U(`settings`),
    t = rt(),
    n = [
      {
        value: $e,
        label: e(`developer.preferredCdn.default`),
        testId: `${V.settingsPage.preferredCdnOption}-${$e}`,
      },
      ...t.mirrors.map((e) => ({
        value: e.origin,
        label: e.label,
        testId: `${V.settingsPage.preferredCdnOption}-${e.origin}`,
      })),
    ],
    r = n.find((e) => e.value === t.selected)?.label ?? ``;
  return (0, Y.jsx)(M, {
    id: `preferred-cdn`,
    label: e(`developer.preferredCdn.label`),
    description: e(`developer.preferredCdn.description`),
    "data-testid": V.settingsPage.preferredCdnDropdown,
    children: ({ labelId: e, descriptionId: i }) =>
      (0, Y.jsx)(W, {
        trigger: (0, Y.jsx)(A, { label: r }),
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
var at = `dev-build-polling-tiers`,
  ot = { fast: 10, turbo: 2 };
function st(e, t) {
  let n = (t) => {
    let n = e?.[t];
    return typeof n == `number` && Number.isFinite(n) && n > 0 ? n : ot[t];
  };
  return { normal: t, fast: n(`fast`), turbo: n(`turbo`) };
}
var ct = [`normal`, `fast`, `turbo`];
function lt() {
  return I({
    queryKey: [`social-overlay-defaults`],
    queryFn: () => q(`get_social_overlay_defaults`),
    staleTime: 1 / 0,
    gcTime: 1 / 0,
  });
}
var ut = `game-update-check-interval`,
  dt = `game-update-check-jitter`;
function ft() {
  let { t: e } = U(`settings`),
    t = R(),
    { data: n = null } = K(),
    r = T(),
    [i, a] = (0, J.useState)(null),
    [o, s] = (0, J.useState)(`idle`),
    [c, l] = (0, J.useState)(null),
    { data: u } = lt(),
    d = n?.socialOverlayUrl ?? ``,
    p = i ?? d,
    m = (0, J.useCallback)((e) => {
      a(e), s((e) => (e === `error` ? `idle` : e));
    }, []),
    h = (0, J.useCallback)(async () => {
      let e = p.trim();
      s(`applying`), l(null);
      try {
        await q(`patch_settings`, { patch: { socialOverlayUrl: e === `` ? null : e } });
      } catch (e) {
        B(
          `warn`,
          `Settings.Staff.SocialOverlayUrlSaveFailed`,
          `Failed to set the social overlay URL`,
          { ...F(e), context: { error: e } },
        ),
          l(e && typeof e == `object` && `message` in e ? String(e.message) : null),
          s(`error`);
        return;
      }
      try {
        await D();
      } catch (e) {
        B(
          `warn`,
          `Settings.Staff.SocialOverlayRelaunchFailed`,
          `Failed to relaunch for the social overlay build`,
          { ...F(e), context: { error: e } },
        ),
          s(`idle`);
      }
    }, [p]),
    b = v(),
    x = b.value,
    S = ge(ut, 20),
    C = ge(dt, 1.5),
    w = st(ge(at, null), S),
    E = Number.isFinite(S) ? S : 20,
    O = Number.isFinite(C) && C > 0 ? C : 0,
    ee = Math.max(1, Math.round(E)),
    te = Math.max(ee, Math.round(E * (1 + O))),
    ne = (t) =>
      t === `normal`
        ? e(`developer.buildPolling.options.normal`, { min: ee, max: te })
        : e(`developer.buildPolling.options.${t}`, { minutes: w[t] }),
    re = ct.map((e) => ({ value: e, label: ne(e) })),
    k = ne(n?.devBuildPollingTierChoice ?? `turbo`),
    A = f((e) => e.cdnBaseUrls),
    j = f((e) => e.currentVersion),
    M = y((e) => e.version),
    N = y((e) => e.status),
    ie = y((e) => e.errorKind),
    P = y((e) => e.errorFileName),
    I = y((e) => e.lazy),
    L = y((e) => e.source),
    ae = y((e) => e.buildinfoPath),
    oe = y((e) => g(e.progress));
  (0, J.useEffect)(() => {
    let { source: e, status: t, setSource: n } = y.getState();
    e !== `version` && t !== `patching` && t !== `staged` && n(`version`);
  }, []);
  let V = L === `version` ? M.trim() : (ae ?? ``),
    H = (0, J.useCallback)(async () => {
      if (!V || x === null) return;
      let e = y.getState();
      if (e.status === `patching`) return;
      let n = I ? `lazy` : `install`;
      e.start(L === `version` ? V : ``, n);
      try {
        let e = await _({
          source: L,
          target: V,
          mode: n,
          currentVersion: j,
          cdnBaseUrls: A,
          releaseChannel: x,
          queryClient: t,
        });
        if (e) {
          y.getState().finish(`error`, e.kind, e.fileName), pt(e.error);
          return;
        }
        if (n === `lazy`) {
          y.getState().finish(`staged`);
          return;
        }
        await D();
      } catch (e) {
        pt(e), y.getState().finish(`error`);
      }
    }, [V, L, I, A, j, x, t]),
    W = (0, J.useCallback)(async () => {
      try {
        let { open: t } = await z(
            async () => {
              let { open: e } = await import(`./dist-js--J52gvZe.js`);
              return { open: e };
            },
            __vite__mapDeps([4, 2, 1, 3]),
          ),
          n = await t({
            multiple: !1,
            filters: [{ name: e(`developer.patchBuildinfoFilter`), extensions: [`json`] }],
          });
        typeof n == `string` && n && y.getState().setBuildinfoPath(n);
      } catch (e) {
        B(`warn`, `Settings.Staff.PatchBundlePickFailed`, `Patch to tag file picker failed`, {
          ...F(e),
          context: { error: e },
        });
      }
    }, [e]),
    [G, le] = (0, J.useState)(`idle`),
    ue = (0, J.useCallback)(async () => {
      le(`restarting`);
      try {
        await D();
      } catch (e) {
        B(`warn`, `Settings.Staff.RestartFailed`, `Restart failed`, {
          ...F(e),
          context: { error: e },
        }),
          le(`error`);
      }
    }, []),
    [de, fe] = (0, J.useState)(() => se() === `rtl`),
    pe = (0, J.useCallback)((e) => {
      fe(e), ce(e ? `rtl` : null), window.location.reload();
    }, []),
    me = y((e) => e.setVersion),
    he = y((e) => e.setLazy),
    Y = y((e) => e.setSource);
  return {
    environment: {
      label: r.label,
      options: r.options,
      onSelect: r.onSelect,
      disabled: r.disabled,
      locked: r.locked,
    },
    releaseChannel: {
      label: b.label,
      options: b.options,
      onSelect: b.onSelect,
      disabled: b.disabled,
      value: x,
    },
    buildPolling: { label: k, options: re },
    socialOverlay: {
      url: p,
      onUrlChange: m,
      run: h,
      status: o,
      errorMessage: c,
      placeholder: u?.suggestedUrl ?? ``,
      disabled: n === null || o === `applying` || p.trim() === d.trim(),
    },
    patch: {
      version: M,
      onVersionChange: me,
      run: H,
      status: N,
      errorKind: ie,
      errorFileName: P,
      percent: N === `patching` ? oe : null,
      lazy: I,
      onLazyChange: he,
      source: L,
      onSourceChange: Y,
      buildinfoPath: ae,
      browse: W,
      disabled: !V || N === `patching` || x === null,
      switchesToManual: x !== null && x !== `manual`,
    },
    restart: { run: ue, status: G, disabled: G === `restarting` },
    forceRtl: { enabled: de, onChange: pe },
  };
}
function pt(e) {
  B(`warn`, `Settings.Staff.PatchToTagFailed`, `Patch to tag failed`, {
    ...F(e),
    context: { error: e },
  });
}
var mt = [`egsZeroTrustStatus`],
  ht = 3e5;
function gt(e) {
  return q(`egs_zero_trust`, { action: e });
}
function _t() {
  let { data: e } = K(),
    t = e?.egsZeroTrust ?? !1;
  return I({
    queryKey: [...mt, t],
    queryFn: async () => (await gt({ kind: `status` })).status,
    enabled: t,
    refetchInterval: t ? ht : !1,
  });
}
function vt(e, t = Date.now()) {
  let n = e?.enabled && e.audMatchesEnv !== !1 ? e.tokenExpiresAt : null;
  return n != null && n > t;
}
function yt() {
  let { t: e, i18n: t } = U(`settings`),
    n = R(),
    { data: r = null } = K(),
    i = k(`egsZeroTrust`),
    { data: a } = _t(),
    o = r?.egsZeroTrust ?? !1,
    [s, c] = (0, J.useState)(`idle`),
    [l, u] = (0, J.useState)(``),
    [d, f] = (0, J.useState)(`idle`),
    [p, m] = (0, J.useState)(null),
    h = (0, J.useCallback)(() => n.invalidateQueries({ queryKey: mt }), [n]),
    g = (0, J.useCallback)(async () => {
      c(`busy`);
      try {
        let e = (await gt({ kind: `signIn` })).signIn;
        c(e === `cancelled` ? `cancelled` : e === `timedOut` ? `timedOut` : `idle`);
      } catch (e) {
        B(`warn`, `Settings.Staff.EgsV2SignInFailed`, `EGS Zero Trust sign-in failed`, {
          ...F(e),
          context: { error: e },
        }),
          c(`error`);
      } finally {
        h();
      }
    }, [h]),
    _ = (0, J.useCallback)(async () => {
      try {
        return !vt((await gt({ kind: `status` })).status);
      } catch (e) {
        return (
          B(
            `warn`,
            `Settings.Staff.EgsV2StatusReadFailed`,
            `EGS Zero Trust status read failed; not signing in`,
            { ...F(e) },
          ),
          !1
        );
      }
    }, []),
    v = (0, J.useCallback)(
      async (e) => {
        (await i.setValue(e)) && (e && (await _()) ? await g() : h());
      },
      [i, h, _, g],
    ),
    y = (0, J.useCallback)((e) => {
      u(e), f((e) => (e === `error` ? `idle` : e));
    }, []),
    b = (0, J.useCallback)(async () => {
      f(`applying`), m(null);
      try {
        let e = await gt({ kind: `applyToken`, paste: l });
        if (e.tokenRejected !== null) {
          m(e.tokenRejected), f(`error`);
          return;
        }
        u(``), f(`idle`);
      } catch (e) {
        B(`warn`, `Settings.Staff.EgsV2TokenApplyFailed`, `EGS Zero Trust token was not applied`, {
          ...F(e),
        }),
          m(`failed`),
          f(`error`);
      } finally {
        h();
      }
    }, [l, h]),
    x = (0, J.useCallback)(async () => {
      if (a)
        try {
          await q(`open_url`, { url: `https://${a.storeHost}/zerotrust` });
        } catch (e) {
          B(
            `warn`,
            `Settings.Staff.EgsV2OpenInBrowserFailed`,
            `failed to open the Zero Trust page`,
            { ...F(e) },
          );
        }
    }, [a]),
    S = a ? bt(a, e, t.language) : null;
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
function bt(e, t, n, r = Date.now()) {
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
var xt = [`default`, `lowResources`, `custom`],
  St = [`version`, `localFile`],
  Ct = [`stable`, `stage`, `canary`, `manual`];
function wt({ onViewLdFlags: e, onViewAdvancedPerformance: o, onViewV1Migration: l }) {
  let { t: u } = U([`settings`, `app`]),
    { data: d = null } = K(),
    f = ft(),
    g = m(),
    _ = yt(),
    v = nt().length > 0,
    y = Et(),
    b = y.profile,
    x = ne(),
    S = ee(),
    T = ie(),
    E = k(`devBuildPollingTierChoice`),
    D = k(`externalRescanIntervalMinutes`),
    O = k(`retryCanceledUpdates`),
    te = k(`autoUpdateInactiveTitles`),
    re = k(`showBuildBadges`),
    N = k(`showPerformanceOverlay`),
    P = k(`showLogConsole`),
    F = ae(),
    I = k(`showDownloadDebugInfo`),
    L = k(`hideSocialPanel`),
    R = k(`fabStyleOverrides`),
    { rebuildWebview: oe } = p(),
    z = d === null,
    B = w(),
    H = (e) => {
      let t = Ve(e);
      return u(
        t
          ? `settings:developer.externalRescan.options.${t.tier}`
          : `settings:developer.externalRescan.option`,
        { minutes: e },
      );
    };
  return (0, Y.jsxs)(a, {
    gap: `48`,
    fullWidth: !0,
    "data-testid": V.settingsPage.egStaffSection,
    children: [
      (0, Y.jsxs)(j, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.build`),
        children: [
          (0, Y.jsx)(ze, {
            id: `build-details`,
            label: u(`settings:sections.developerBuild`),
            children: (0, Y.jsx)(`div`, {
              className: Q.buildDetails,
              children: (0, Y.jsx)(Le, {}),
            }),
          }),
          B &&
            (0, Y.jsx)(ze, {
              id: `clips-staff`,
              label: u(`app:clips.staff.heading`),
              "data-testid": V.clips.staffSection,
              children: (0, Y.jsx)(Me, {}),
            }),
          (0, Y.jsx)(M, {
            id: `environment`,
            label: u(`settings:developer.environment`),
            children: ({ labelId: e }) =>
              (0, Y.jsx)(W, {
                trigger: (0, Y.jsx)(A, { label: f.environment.label }),
                items: f.environment.options,
                onSelect: f.environment.onSelect,
                matchTriggerWidth: !0,
                disabled: f.environment.disabled,
                "aria-labelledby": e,
              }),
          }),
          (0, Y.jsx)(M, {
            id: `release-channel`,
            label: u(`settings:releaseChannel.heading`),
            info: (0, Y.jsx)(Dt, {}),
            "data-testid": V.settingsPage.releaseChannelDropdown,
            children: ({ labelId: e }) =>
              (0, Y.jsx)(W, {
                trigger: (0, Y.jsx)(A, { label: f.releaseChannel.label }),
                items: f.releaseChannel.options,
                onSelect: f.releaseChannel.onSelect,
                matchTriggerWidth: !0,
                disabled: f.releaseChannel.disabled,
                "aria-labelledby": e,
              }),
          }),
          (0, Y.jsx)(M, {
            id: `patch-version`,
            layout: `stacked`,
            label: u(`settings:developer.patchToTag`),
            description: f.patch.switchesToManual
              ? u(`settings:developer.patchSwitchesToManual`)
              : void 0,
            children: ({ labelId: e }) =>
              (0, Y.jsxs)(`div`, {
                className: Q.stackedField,
                children: [
                  (0, Y.jsx)(t, {
                    label: u(`settings:developer.patchSource.label`),
                    options: St.map((e) => ({
                      value: e,
                      label: u(`settings:developer.patchSource.${e}`),
                      testId: `${V.settingsPage.patchSource}-${e}`,
                    })),
                    value: f.patch.source,
                    onChange: (e) => f.patch.onSourceChange(e),
                    disabled: f.patch.status === `patching`,
                    "data-testid": V.settingsPage.patchSource,
                  }),
                  (0, Y.jsxs)(`div`, {
                    className: Q.stackedFieldControls,
                    children: [
                      f.patch.source === `version`
                        ? (0, Y.jsx)(s, {
                            value: f.patch.version,
                            onChange: f.patch.onVersionChange,
                            dir: `ltr`,
                            spellCheck: !1,
                            placeholder: u(`settings:developer.patchPlaceholder`),
                            disabled: f.patch.status === `patching`,
                            "aria-labelledby": e,
                            className: Q.stackedInput,
                            "data-testid": V.settingsPage.patchVersionField,
                          })
                        : (0, Y.jsxs)(Y.Fragment, {
                            children: [
                              (0, Y.jsx)(s, {
                                value: f.patch.buildinfoPath ?? ``,
                                onChange: () => {},
                                readOnly: !0,
                                dir: `ltr`,
                                placeholder: u(`settings:developer.patchLocalPlaceholder`),
                                disabled: f.patch.status === `patching`,
                                "aria-labelledby": e,
                                className: Q.stackedInput,
                                "data-testid": V.settingsPage.patchBuildinfoPathField,
                              }),
                              (0, Y.jsx)(i, {
                                variant: `secondary`,
                                size: `md`,
                                "data-testid": V.settingsPage.patchBrowseButton,
                                onClick: () => void f.patch.browse(),
                                disabled: f.patch.status === `patching`,
                                children: u(`settings:developer.patchBrowse`),
                              }),
                            ],
                          }),
                      (0, Y.jsx)(i, {
                        variant: `secondary`,
                        size: `md`,
                        "data-testid": V.settingsPage.patchButton,
                        onClick: () => void f.patch.run(),
                        disabled: f.patch.disabled,
                        loading: f.patch.status === `patching`,
                        children: u(`settings:developer.patch`),
                      }),
                    ],
                  }),
                  (0, Y.jsx)(r, {
                    checked: f.patch.lazy,
                    onClick: () => f.patch.onLazyChange(!f.patch.lazy),
                    label: u(`settings:developer.patchLazy`),
                    buttonProps: { disabled: f.patch.status === `patching` },
                    "data-testid": V.settingsPage.patchLazyCheckbox,
                  }),
                  f.patch.percent !== null &&
                    (0, Y.jsx)(n, {
                      as: `p`,
                      variant: `ui-sm`,
                      "data-testid": V.settingsPage.patchProgress,
                      children: u(`settings:developer.patchDownloading`, {
                        percent: g(f.patch.percent),
                      }),
                    }),
                  f.patch.status === `staged` &&
                    (0, Y.jsx)(n, {
                      as: `p`,
                      variant: `ui-sm`,
                      role: `status`,
                      "data-testid": V.settingsPage.patchLazyStaged,
                      children: u(
                        f.patch.source === `localFile`
                          ? `settings:developer.patchLocalStaged`
                          : `settings:developer.patchLazyStaged`,
                        { label: u(`app:update.restartToUpdate`) },
                      ),
                    }),
                  f.patch.status === `error` &&
                    (0, Y.jsx)(n, {
                      as: `p`,
                      variant: `ui-sm`,
                      color: `critical`,
                      role: `alert`,
                      "data-testid": V.settingsPage.patchError,
                      "data-error-kind": f.patch.errorKind,
                      children: u(`settings:developer.patchError.${f.patch.errorKind}`, {
                        fileName: f.patch.errorFileName,
                      }),
                    }),
                ],
              }),
          }),
          (0, Y.jsx)(M, {
            id: `show-build-badges`,
            label: u(`settings:developer.showBuildBadges`),
            description: u(`settings:developer.showBuildBadgesDescription`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, Y.jsx)(c, {
                size: `lg`,
                checked: d?.showBuildBadges ?? !0,
                onChange: (e) => void re.setValue(e),
                disabled: z,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, Y.jsx)(M, {
            id: `whats-new-popup`,
            label: u(`settings:developer.whatsNewPopup.label`),
            description: u(`settings:developer.whatsNewPopup.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, Y.jsx)(i, {
                variant: `secondary`,
                size: `md`,
                "data-testid": V.settingsPage.showWhatsNewPopup,
                onClick: () => {
                  h.getState().close(), C.getState().openStartupPreview();
                },
                "aria-labelledby": e,
                "aria-describedby": t,
                children: u(`settings:developer.show`),
              }),
          }),
        ],
      }),
      (0, Y.jsxs)(j, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.downloads`),
        children: [
          v && (0, Y.jsx)(it, {}),
          (0, Y.jsx)(M, {
            id: `retry-canceled-updates`,
            label: u(`settings:developer.retryCanceledUpdates.label`),
            description: u(`settings:developer.retryCanceledUpdates.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, Y.jsx)(c, {
                size: `lg`,
                checked: d?.retryCanceledUpdates ?? !1,
                onChange: (e) => void O.setValue(e),
                disabled: z,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, Y.jsx)(M, {
            id: `auto-update-inactive-titles`,
            label: u(`settings:developer.autoUpdateInactiveTitles.label`),
            description: u(`settings:developer.autoUpdateInactiveTitles.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, Y.jsx)(c, {
                size: `lg`,
                checked: d?.autoUpdateInactiveTitles ?? !1,
                onChange: (e) => void te.setValue(e),
                disabled: z,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, Y.jsx)(M, {
            id: `build-polling`,
            label: u(`settings:developer.buildPolling.label`),
            description: u(`settings:developer.buildPolling.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, Y.jsx)(W, {
                trigger: (0, Y.jsx)(A, { label: f.buildPolling.label }),
                items: f.buildPolling.options,
                onSelect: (e) => void E.setValue(e),
                matchTriggerWidth: !0,
                disabled: z,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, Y.jsx)(M, {
            id: `external-rescan-interval`,
            label: u(`settings:developer.externalRescan.label`),
            description: u(`settings:developer.externalRescan.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, Y.jsx)(W, {
                trigger: (0, Y.jsx)(A, { label: H(d?.externalRescanIntervalMinutes ?? 20) }),
                items: Be.map(({ minutes: e }) => ({ value: String(e), label: H(e) })),
                onSelect: (e) => void D.setValue(Number(e)),
                matchTriggerWidth: !0,
                disabled: z,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, Y.jsx)(M, {
            id: `download-debug-info`,
            label: u(`settings:developer.showDownloadDebugInfo`),
            "data-testid": V.settingsPage.showDownloadDebugInfoToggle,
            children: ({ labelId: e }) =>
              (0, Y.jsx)(c, {
                size: `lg`,
                checked: d?.showDownloadDebugInfo ?? !1,
                onChange: (e) => void I.setValue(e),
                disabled: z,
                "aria-labelledby": e,
              }),
          }),
        ],
      }),
      (0, Y.jsxs)(j, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.storeAndFab`),
        children: [
          (0, Y.jsx)(M, {
            id: `egs-zero-trust`,
            label: u(`settings:developer.egsZeroTrust.label`),
            description: u(`settings:developer.egsZeroTrust.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, Y.jsx)(c, {
                size: `lg`,
                checked: _.enabled,
                onChange: (e) => void _.setEnabled(e),
                disabled: _.disabled,
                loading: _.signIn.status === `busy`,
                "aria-labelledby": e,
                "aria-describedby": t,
                "data-testid": V.settingsPage.egsZeroTrustToggle,
              }),
          }),
          _.enabled &&
            (0, Y.jsx)(M, {
              id: `egs-zero-trust-sign-in`,
              label: u(`settings:developer.egsZeroTrust.signIn.label`),
              descriptionNode: (0, Y.jsx)(Tt, { zeroTrust: _ }),
              children: ({ labelId: e, descriptionId: t }) =>
                (0, Y.jsx)(i, {
                  variant: `secondary`,
                  size: `md`,
                  onClick: () => void _.signIn.run(),
                  disabled: _.signIn.status === `busy`,
                  loading: _.signIn.status === `busy`,
                  "aria-describedby": [e, t].filter(Boolean).join(` `),
                  "data-testid": V.settingsPage.egsZeroTrustSignInButton,
                  children: u(`settings:developer.egsZeroTrust.signIn.action`),
                }),
            }),
          _.enabled &&
            (0, Y.jsx)(ze, {
              id: `egs-zero-trust-paste`,
              label: u(`settings:developer.egsZeroTrust.paste.label`),
              children: (0, Y.jsxs)(`div`, {
                className: `${Q.stackedField} ${Q.disclosureBody}`,
                children: [
                  (0, Y.jsx)(n, {
                    as: `p`,
                    variant: `ui-sm`,
                    color: `secondary`,
                    children: u(`settings:developer.egsZeroTrust.paste.description`),
                  }),
                  (0, Y.jsxs)(`div`, {
                    className: Q.stackedFieldControls,
                    children: [
                      (0, Y.jsx)(s, {
                        value: _.paste.value,
                        onChange: _.paste.onChange,
                        dir: `ltr`,
                        spellCheck: !1,
                        placeholder: u(`settings:developer.egsZeroTrust.paste.placeholder`),
                        disabled: _.paste.status === `applying`,
                        "aria-label": u(`settings:developer.egsZeroTrust.paste.label`),
                        className: Q.stackedInput,
                        "data-testid": V.settingsPage.egsZeroTrustPasteField,
                      }),
                      (0, Y.jsx)(i, {
                        variant: `secondary`,
                        size: `md`,
                        onClick: () => void _.paste.run(),
                        disabled: _.paste.disabled,
                        loading: _.paste.status === `applying`,
                        "data-testid": V.settingsPage.egsZeroTrustPasteApplyButton,
                        children: u(`settings:developer.egsZeroTrust.paste.apply`),
                      }),
                      (0, Y.jsx)(i, {
                        variant: `secondary`,
                        size: `md`,
                        onClick: () => void _.paste.openInBrowser(),
                        disabled: !_.paste.canOpenInBrowser,
                        "data-testid": V.settingsPage.egsZeroTrustOpenInBrowserButton,
                        children: u(`settings:developer.egsZeroTrust.paste.openInBrowser`),
                      }),
                    ],
                  }),
                  _.paste.status === `error` &&
                    (0, Y.jsx)(n, {
                      as: `p`,
                      variant: `ui-sm`,
                      color: `critical`,
                      role: `alert`,
                      children:
                        _.paste.errorMessage ?? u(`settings:developer.egsZeroTrust.paste.error`),
                    }),
                ],
              }),
            }),
          (0, Y.jsx)(M, {
            id: `fab-style-overrides`,
            label: u(`settings:developer.fabStyleOverrides`),
            description: u(`settings:developer.fabStyleOverridesDescription`),
            "data-testid": V.settingsPage.fabStyleOverridesToggle,
            children: ({ labelId: e }) =>
              (0, Y.jsx)(c, {
                size: `lg`,
                checked: d?.fabStyleOverrides ?? !0,
                onChange: (e) =>
                  void R.setValue(e).then((e) => {
                    e && oe();
                  }),
                disabled: z,
                "aria-labelledby": e,
              }),
          }),
        ],
      }),
      (0, Y.jsxs)(j, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.social`),
        children: [
          (0, Y.jsx)(M, {
            id: `hide-social-panel`,
            label: u(`settings:developer.hideSocialPanel`),
            description: u(`settings:developer.hideSocialPanelDescription`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, Y.jsx)(c, {
                size: `lg`,
                checked: d?.hideSocialPanel ?? !1,
                onChange: (e) => void L.setValue(e),
                disabled: z,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, Y.jsx)(M, {
            id: `social-overlay-build`,
            layout: `stacked`,
            label: u(`settings:developer.socialOverlay.build`),
            description: u(`settings:developer.socialOverlay.description`),
            "data-testid": V.settingsPage.socialOverlayUrlField,
            children: ({ labelId: e, descriptionId: t }) =>
              (0, Y.jsxs)(`div`, {
                className: Q.stackedField,
                children: [
                  (0, Y.jsxs)(`div`, {
                    className: Q.stackedFieldControls,
                    children: [
                      (0, Y.jsx)(s, {
                        value: f.socialOverlay.url,
                        onChange: f.socialOverlay.onUrlChange,
                        dir: `ltr`,
                        spellCheck: !1,
                        placeholder: f.socialOverlay.placeholder,
                        disabled: f.socialOverlay.status === `applying`,
                        "aria-labelledby": e,
                        "aria-describedby": t,
                        className: Q.stackedInput,
                      }),
                      (0, Y.jsx)(i, {
                        variant: `secondary`,
                        size: `md`,
                        onClick: () => void f.socialOverlay.run(),
                        disabled: f.socialOverlay.disabled,
                        loading: f.socialOverlay.status === `applying`,
                        children: u(`settings:developer.socialOverlay.load`),
                      }),
                    ],
                  }),
                  f.socialOverlay.status === `error` &&
                    (0, Y.jsx)(n, {
                      as: `p`,
                      variant: `ui-sm`,
                      color: `critical`,
                      role: `alert`,
                      children:
                        f.socialOverlay.errorMessage ?? u(`settings:developer.socialOverlay.error`),
                    }),
                ],
              }),
          }),
        ],
      }),
      (b !== null || T) &&
        (0, Y.jsxs)(j, {
          headingStyle: `heading`,
          heading: u(`settings:developer.groups.performance`),
          children: [
            b !== null &&
              y.hasPresets &&
              (0, Y.jsx)(M, {
                id: `performance`,
                label: u(`settings:performanceProfile.preset.heading`),
                info: (0, Y.jsx)(Ot, {}),
                "data-testid": V.settingsPage.perfProfilePresetDropdown,
                children: ({ labelId: e }) =>
                  (0, Y.jsx)(W, {
                    trigger: (0, Y.jsx)(A, {
                      label: u(
                        `settings:performanceProfile.preset.${b.pendingSettings.preset}.label`,
                      ),
                    }),
                    items: y.presetItems,
                    onSelect: (e) => void b.setPreset(e),
                    matchTriggerWidth: !0,
                    "aria-labelledby": e,
                    triggerDataValue: b.pendingSettings.preset,
                  }),
              }),
            b !== null &&
              y.hasPresets &&
              (0, Y.jsx)(M, {
                id: `advanced-performance`,
                label: u(`settings:performanceProfile.advancedOptions.label`),
                description: u(`settings:performanceProfile.advancedOptions.description`),
                children: ({ labelId: e }) =>
                  (0, Y.jsx)(i, {
                    variant: `secondary`,
                    size: `md`,
                    onClick: o,
                    "aria-describedby": e,
                    "data-testid": V.settingsPage.perfProfileAdvancedOptionsButton,
                    children: u(`settings:developer.view`),
                  }),
              }),
            b !== null &&
              !y.hasPresets &&
              (0, Y.jsx)(M, {
                id: `unload-store-and-fab`,
                label: u(`settings:performanceProfile.unloadAfter.label`),
                "data-testid": V.settingsPage.perfProfileUnloadAfterDropdown,
                children: ({ labelId: e }) =>
                  (0, Y.jsx)(W, {
                    trigger: (0, Y.jsx)(A, {
                      label: u(
                        `settings:performanceProfile.unloadAfter.options.${b.effectivePending.destroyBackgroundedTabs}`,
                      ),
                    }),
                    items: y.unloadItems,
                    onSelect: (e) => void b.setLiveFlag(`destroyBackgroundedTabs`, e),
                    matchTriggerWidth: !0,
                    "aria-labelledby": e,
                    triggerDataValue: b.effectivePending.destroyBackgroundedTabs,
                  }),
              }),
            b !== null &&
              !y.hasPresets &&
              (0, Y.jsx)(M, {
                id: `preload-store`,
                label: u(`settings:performanceProfile.preloadStore.label`),
                "data-testid": V.settingsPage.perfProfilePreloadStoreToggle,
                children: ({ labelId: e }) =>
                  (0, Y.jsx)(c, {
                    size: `lg`,
                    checked: b.effectivePending.prewarmStore,
                    onChange: (e) => void b.setLiveFlag(`prewarmStore`, e),
                    "aria-labelledby": e,
                  }),
              }),
            T &&
              (0, Y.jsx)(M, {
                id: `show-performance-overlay`,
                label: u(`settings:developer.showPerformanceOverlay`),
                "data-testid": V.settingsPage.showPerformanceOverlayToggle,
                children: ({ labelId: e }) =>
                  (0, Y.jsx)(c, {
                    size: `lg`,
                    checked: d?.showPerformanceOverlay ?? !1,
                    onChange: (e) => void N.setValue(e),
                    disabled: z,
                    "aria-labelledby": e,
                  }),
              }),
          ],
        }),
      (0, Y.jsxs)(j, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.diagnostics`),
        children: [
          F &&
            (0, Y.jsx)(M, {
              id: `show-log-console`,
              label: u(`settings:developer.showLogConsole`),
              description: u(`settings:developer.showLogConsoleDescription`),
              "data-testid": V.settingsPage.showLogConsoleToggle,
              children: ({ labelId: e }) =>
                (0, Y.jsx)(c, {
                  size: `lg`,
                  checked: d?.showLogConsole ?? !1,
                  onChange: (e) => void P.setValue(e),
                  disabled: z,
                  "aria-labelledby": e,
                }),
            }),
          (0, Y.jsx)(M, {
            id: `force-rtl`,
            label: u(`settings:developer.forceRtl`),
            description: u(`settings:developer.forceRtlDescription`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, Y.jsx)(c, {
                size: `lg`,
                checked: f.forceRtl.enabled,
                onChange: (e) => f.forceRtl.onChange(e),
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          x.active && S && (0, Y.jsx)(Ze, {}),
          (0, Y.jsx)(M, {
            id: `launchdarkly-configs`,
            label: u(`settings:developer.launchDarklyConfigs`),
            children: ({ labelId: t }) =>
              (0, Y.jsx)(i, {
                variant: `secondary`,
                size: `md`,
                onClick: e,
                "aria-describedby": t,
                children: u(`settings:developer.view`),
              }),
          }),
        ],
      }),
      (0, Y.jsxs)(j, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.tools`),
        children: [
          (0, Y.jsx)(M, {
            id: `v1-migration`,
            label: u(`settings:developer.v1Migration.label`),
            description: u(`settings:developer.v1Migration.description`),
            children: ({ labelId: e }) =>
              (0, Y.jsx)(i, {
                variant: `secondary`,
                size: `md`,
                onClick: l,
                "aria-describedby": e,
                children: u(`settings:developer.view`),
              }),
          }),
          (0, Y.jsx)(M, {
            id: `restart-launcher`,
            label: u(`settings:developer.restart.label`),
            description:
              f.restart.status === `error` ? void 0 : u(`settings:developer.restart.description`),
            descriptionNode:
              f.restart.status === `error`
                ? (0, Y.jsx)(n, {
                    as: `span`,
                    variant: `ui-sm`,
                    color: `critical`,
                    role: `alert`,
                    children: u(`settings:developer.restart.error`),
                  })
                : void 0,
            children: ({ labelId: e, descriptionId: t }) =>
              (0, Y.jsx)(i, {
                variant: `secondary`,
                size: `md`,
                onClick: () => void f.restart.run(),
                disabled: f.restart.disabled,
                loading: f.restart.status === `restarting`,
                "aria-describedby": [e, t].filter(Boolean).join(` `),
                children: u(`settings:developer.restart.action`),
              }),
          }),
        ],
      }),
    ],
  });
}
function Tt({ zeroTrust: e }) {
  let { t } = U(`settings`),
    r = e.signIn.status,
    i =
      r === `cancelled`
        ? `developer.egsZeroTrust.signIn.cancelled`
        : r === `timedOut`
          ? `developer.egsZeroTrust.signIn.timedOut`
          : r === `error`
            ? `developer.egsZeroTrust.signIn.error`
            : null;
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(n, {
        as: `span`,
        variant: `ui-sm`,
        color: e.statusLine?.tone === `critical` ? `critical` : `secondary`,
        role: `status`,
        "data-testid": V.settingsPage.egsZeroTrustStatus,
        children: e.statusLine?.text ?? t(`developer.egsZeroTrust.signIn.description`),
      }),
      i !== null &&
        (0, Y.jsxs)(n, {
          as: `span`,
          variant: `ui-sm`,
          color: `critical`,
          role: `alert`,
          children: [` `, t(i)],
        }),
    ],
  });
}
function Et() {
  let { t: e } = U(`settings`),
    { data: t } = K(),
    n = re(t ?? null),
    r = N(),
    i = r === null || r === `Windows`;
  return {
    profile: n,
    presetItems: (0, J.useMemo)(
      () =>
        xt.map((t) => ({
          label: e(`performanceProfile.preset.${t}.label`),
          value: t,
          testId: V.settingsPage.perfProfilePreset(t),
        })),
      [e],
    ),
    unloadItems: (0, J.useMemo)(
      () =>
        d.map((t) => ({
          label: e(`performanceProfile.unloadAfter.options.${t}`),
          value: t,
          testId: V.settingsPage.perfProfileUnloadAfterOption(t),
        })),
      [e],
    ),
    hasPresets: i,
  };
}
function Dt() {
  let { t: e } = U(`settings`);
  return (0, Y.jsx)(`ul`, {
    className: Q.infoList,
    children: Ct.map((t) =>
      (0, Y.jsx)(`li`, { children: e(`releaseChannel.channelLines.${t}`) }, t),
    ),
  });
}
function Ot() {
  let { t: e } = U(`settings`);
  return (0, Y.jsx)(`ul`, {
    className: Q.infoList,
    children: xt.map((t) =>
      (0, Y.jsxs)(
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
export { wt as default };
//# sourceMappingURL=settingsPaneEgStaff.js.map
