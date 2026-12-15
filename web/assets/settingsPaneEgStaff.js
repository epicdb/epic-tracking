const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/dist-js-CG_FzqL8.js",
      "assets/rolldown-runtime.js",
      "assets/global.js",
      "assets/global.css",
      "assets/dist-js-CKYiXoE2.js",
    ]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import { E as t, L as n, M as r, N as i, R as a, b as o, d as s, h as c, j as l } from "./eds.js";
import {
  Lr as u,
  Mr as d,
  Nr as f,
  Ur as p,
  Wr as m,
  X as h,
  Xn as g,
  ai as _,
  dr as v,
  ei as y,
  fr as b,
  gi as x,
  hi as S,
  ni as C,
  nt as ee,
  oi as w,
  ri as T,
  si as E,
  ti as D,
  tt as te,
  ui as ne,
  yi as re,
  zr as O,
} from "./main.js";
import { a as k, i as A, n as j, r as M } from "./SettingsModal.js";
import {
  $ as N,
  It as P,
  W as ie,
  X as ae,
  Y as oe,
  dt as F,
  et as I,
  z as L,
} from "./notificationStore.js";
import { S as se, a as ce, c as R, n as z, x as le } from "./global.js";
import { B, F as V, R as ue, r as H } from "./EdsViewModeSelect.js";
import { a as U, n as de, t as fe } from "./usePostpartyAuth.js";
import { a as pe, n as me, r as he } from "./clipsQueryKeys.js";
import { Y as W } from "./useLaunchArgsPreview.js";
import { t as ge } from "./useBuildBranch.js";
import { n as G } from "./ipc.js";
import { It as _e } from "./icons.js";
import { n as ve } from "./bindings.js";
import { t as ye } from "./useFeatureFlag.js";
var K = e(se(), 1),
  q = le(),
  be = [0, 1e3, 3e3, 1e4],
  xe = [`off`, `unavailable`, `forbidden`],
  Se = [`off`, `empty`, `failed`, `custom`],
  Ce = [`off`, `download`, `render`, `write`, `unsupported`],
  we = {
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
  Te = (e) => `clips-mock-${e.replace(/[A-Z]/g, (e, t) => (t ? `-` : ``) + e.toLowerCase())}`;
function J({ name: e, testId: t, checked: n, onChange: r }) {
  let { t: i } = B(`app`);
  return (0, q.jsx)(M, {
    id: Te(e),
    label: i(we[e].label),
    description: i(we[e].description),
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
function Y({ name: e, testId: t, value: n, options: r, label: i, onSelect: a }) {
  let { t: o } = B(`app`);
  return (0, q.jsx)(M, {
    id: Te(e),
    label: o(we[e].label),
    description: o(we[e].description),
    "data-testid": t,
    children: ({ labelId: e, descriptionId: o }) =>
      (0, q.jsx)(H, {
        trigger: (0, q.jsx)(A, { label: i(n) }),
        triggerDataValue: String(n),
        matchTriggerWidth: !0,
        items: r.map((e) => ({
          value: String(e),
          label: i(e),
          testId: z.clips.staffMockOption(t, String(e)),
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
function Ee() {
  let e = U((e) => e.ban),
    t = U((e) => e.consoles),
    { setBan: n, setConsoles: r } = U.getState();
  return (0, q.jsxs)(q.Fragment, {
    children: [
      (0, q.jsx)(J, { name: `Ban`, testId: z.clips.staffMockBan, checked: e, onChange: n }),
      (0, q.jsx)(J, {
        name: `Consoles`,
        testId: z.clips.staffMockConsoles,
        checked: t,
        onChange: r,
      }),
    ],
  });
}
function De() {
  let { t: e } = B(`app`),
    t = F(),
    n = U((e) => e.stickers);
  return (0, q.jsx)(Y, {
    name: `Stickers`,
    testId: z.clips.staffMockStickers,
    value: n,
    options: Se,
    label: (t) => e(`clips.staff.mockOption.${t}`),
    onSelect: (e) => {
      U.getState().setStickers(e), t.resetQueries({ queryKey: pe });
    },
  });
}
function Oe() {
  let { t: e } = B(`app`),
    t = U((e) => e.videoFailure);
  return (0, q.jsx)(Y, {
    name: `Video`,
    testId: z.clips.staffMockVideo,
    value: t,
    options: Ce,
    label: (t) => e(`clips.staff.mockOption.${t}`),
    onSelect: U.getState().setVideoFailure,
  });
}
function ke() {
  let { t: e } = B(`app`),
    t = U((e) => e.clips),
    n = U((e) => e.expiryReminder),
    r = U((e) => e.listLoading),
    i = U((e) => e.playFailure),
    a = U((e) => e.latencyMs),
    o = U((e) => e.offline),
    s = U((e) => e.listFailure),
    c = U((e) => e.nextPageFailure),
    l = U((e) => e.actionsFail),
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
    } = U.getState(),
    y = (t) => e(`clips.staff.mockOption.${t}`);
  return (0, q.jsxs)(q.Fragment, {
    children: [
      (0, q.jsx)(J, { name: `Clips`, testId: z.clips.staffMockClips, checked: t, onChange: u }),
      (0, q.jsx)(J, {
        name: `ExpiryReminder`,
        testId: z.clips.staffMockExpiryReminder,
        checked: n,
        onChange: d,
      }),
      (0, q.jsx)(J, {
        name: `ListLoading`,
        testId: z.clips.staffMockListLoading,
        checked: r,
        onChange: f,
      }),
      (0, q.jsx)(J, {
        name: `PlayFailure`,
        testId: z.clips.staffMockPlayFailure,
        checked: i,
        onChange: p,
      }),
      (0, q.jsx)(Y, {
        name: `Latency`,
        testId: z.clips.staffMockLatency,
        value: a,
        options: be,
        label: (t) => (t === 0 ? y(`off`) : e(`clips.staff.mockSeconds`, { count: t / 1e3 })),
        onSelect: m,
      }),
      (0, q.jsx)(J, { name: `Offline`, testId: z.clips.staffMockOffline, checked: o, onChange: h }),
      (0, q.jsx)(Y, {
        name: `ListFailure`,
        testId: z.clips.staffMockListFailure,
        value: s,
        options: xe,
        label: y,
        onSelect: g,
      }),
      (0, q.jsx)(J, {
        name: `NextPage`,
        testId: z.clips.staffMockNextPage,
        checked: c,
        onChange: _,
      }),
      (0, q.jsx)(J, { name: `Actions`, testId: z.clips.staffMockActions, checked: l, onChange: v }),
      (0, q.jsx)(Oe, {}),
      (0, q.jsx)(De, {}),
      (0, q.jsx)(Ee, {}),
    ],
  });
}
var Ae = { status: `xNpDmm-W` };
async function je() {
  let e = await fe({ kind: `linkStatus` });
  if (e.kind !== `linkState`) throw Error(`postparty linkStatus answered ${e.kind}`);
  return e.result;
}
async function Me() {
  let e = await fe({ kind: `unlink` });
  if (e.kind !== `unlinked`) throw Error(`postparty unlink answered ${e.kind}`);
  return e.result;
}
async function Ne() {
  let e = await fe({ kind: `createTestClip` });
  if (e.kind !== `testClip`) throw Error(`postparty createTestClip answered ${e.kind}`);
  return e.result;
}
function Pe(e) {
  return e?.kind === `known` ? (e.linked ? `linked` : `notLinked`) : `unknown`;
}
function Fe() {
  let { status: e } = de(),
    t = e.data?.kind === `signedIn` ? e.data.accountId : null;
  return (0, q.jsxs)(q.Fragment, {
    children: [
      t !== null && (0, q.jsx)(Ie, { accountId: t }),
      t !== null && (0, q.jsx)(Le, {}),
      t !== null && (0, q.jsx)(Re, {}),
      (0, q.jsx)(ke, {}),
    ],
  });
}
function Ie({ accountId: e }) {
  let { t } = B(`app`),
    r = I({ queryKey: [...he, e], queryFn: je, refetchOnWindowFocus: !1 }),
    a = Pe(r.data);
  return (0, q.jsx)(M, {
    id: `clips-link`,
    label: t(`clips.staff.linkLabel`),
    children: (0, q.jsxs)(`div`, {
      className: Ae.status,
      children: [
        (0, q.jsx)(n, {
          as: `span`,
          "data-testid": z.clips.staffLinkStatus,
          "data-state": a,
          children: t(`clips.staff.linkStatus`, {
            state: t(`clips.staff.linkState.${a}`),
            accountId: e,
          }),
        }),
        (0, q.jsx)(i, {
          size: `sm`,
          variant: `secondary`,
          loading: r.isFetching,
          disabled: r.isFetching,
          onClick: () => void r.refetch(),
          "data-testid": z.clips.staffLinkRefresh,
          children: t(`clips.refresh`),
        }),
      ],
    }),
  });
}
function Le() {
  let { t: e } = B(`app`),
    t = F(),
    [n, r] = (0, K.useState)(!1),
    a = N({
      mutationFn: Me,
      onSuccess: (e) => {
        (e.kind === `unlinked` || e.kind === `signedOut`) && r(!1),
          t.invalidateQueries({ queryKey: he });
      },
    });
  return (0, q.jsxs)(q.Fragment, {
    children: [
      (0, q.jsx)(M, {
        id: `clips-unlink`,
        label: e(`clips.staff.unlinkLabel`),
        description: e(`clips.staff.unlinkDescription`),
        children: (0, q.jsx)(i, {
          size: `md`,
          variant: `secondary`,
          onClick: () => {
            a.reset(), r(!0);
          },
          "data-testid": z.clips.staffUnlink,
          children: e(`clips.staff.unlinkButton`),
        }),
      }),
      n &&
        (0, q.jsx)(ze, {
          pending: a.isPending,
          outcome: a.isError ? `failed` : a.data?.kind,
          onCancel: () => r(!1),
          onConfirm: () => a.mutate(),
        }),
    ],
  });
}
function Re() {
  let { t: e } = B(`app`),
    t = F(),
    r = N({
      mutationFn: Ne,
      onSuccess: (e) => {
        e.kind === `requested` && t.invalidateQueries({ queryKey: me });
      },
    }),
    a = r.isError ? `failed` : (r.data?.kind ?? `idle`);
  return (0, q.jsx)(M, {
    id: `clips-test-clip`,
    label: e(`clips.staff.testClipLabel`),
    descriptionNode: (0, q.jsx)(n, {
      as: `span`,
      variant: `ui-sm`,
      color: a === `notAllowed` || a === `failed` ? `critical` : `secondary`,
      role: `status`,
      "data-testid": z.clips.staffCreateTestClipOutcome,
      "data-outcome": a,
      children: e(`clips.staff.testClipOutcome.${a}`),
    }),
    children: (0, q.jsx)(i, {
      size: `md`,
      variant: `secondary`,
      loading: r.isPending,
      disabled: r.isPending,
      onClick: () => r.mutate(),
      "data-testid": z.clips.staffCreateTestClip,
      children: e(`clips.staff.testClipButton`),
    }),
  });
}
function ze({ pending: e, outcome: t, onCancel: r, onConfirm: a }) {
  let { t: s } = B(`app`);
  return (0, q.jsxs)(o, {
    isOpen: !0,
    onClose: () => {
      e || r();
    },
    title: s(`clips.staff.unlinkTitle`),
    showCloseButton: !1,
    variant: `v2`,
    titleGap: `sm`,
    size: `w472`,
    footer: (0, q.jsxs)(l, {
      children: [
        (0, q.jsx)(i, {
          type: `button`,
          variant: `secondary`,
          disabled: e,
          onClick: r,
          children: s(`clips.staff.unlinkCancel`),
        }),
        (0, q.jsx)(i, {
          type: `button`,
          variant: `danger`,
          loading: e,
          disabled: e,
          onClick: a,
          "data-testid": z.clips.staffUnlinkConfirm,
          children: s(`clips.staff.unlinkConfirm`),
        }),
      ],
    }),
    children: [
      (0, q.jsx)(n, { as: `p`, children: s(`clips.staff.unlinkBody`) }),
      (t === `rateLimited` || t === `failed`) &&
        (0, q.jsx)(n, {
          as: `p`,
          color: `critical`,
          role: `alert`,
          "data-testid": z.clips.staffUnlinkOutcome,
          "data-outcome": t,
          children: s(
            t === `rateLimited` ? `clips.staff.unlinkRateLimited` : `clips.staff.unlinkFailed`,
          ),
        }),
    ],
  });
}
function Be() {
  return I({
    queryKey: [`launcher-path`],
    queryFn: () => G(`get_launcher_path`),
    staleTime: 1 / 0,
    gcTime: 1 / 0,
  });
}
var X = {
  body: `R3QADMxB`,
  grid: `fsns3CqY`,
  row: `_0ecccQI-`,
  label: `D8MnSB0j`,
  value: `UAgKkgP6`,
  copyButton: `Lo2Y-FUe`,
};
function Ve() {
  let { t: e, i18n: t } = B(`settings`),
    n = ge(),
    { data: r } = ne(),
    { data: a } = x(),
    { data: o } = Be(),
    { data: s } = I({
      queryKey: [`eos-sdk-version`],
      queryFn: () => G(`get_eos_sdk_version`),
      staleTime: 1 / 0,
      gcTime: 1 / 0,
    }),
    { data: c } = I({
      queryKey: [`runtime-versions`],
      queryFn: () => G(`get_runtime_versions`),
      staleTime: 1 / 0,
      gcTime: 1 / 0,
    }),
    l = O((e) => e.mode),
    u = O((e) => e.targetVersion),
    d = O((e) => e.decision),
    [f, p] = (0, K.useState)(``),
    [m, h] = (0, K.useState)(``),
    [g, _] = (0, K.useState)(``),
    [v, y] = (0, K.useState)(``),
    [S, C] = (0, K.useState)(``),
    [w, T] = (0, K.useState)(!1);
  (0, K.useEffect)(() => {
    let e = !1;
    return (
      (async () => {
        try {
          let [t, n] = await Promise.all([ee(), te()]);
          e || (p(t), h(n));
        } catch (e) {
          R(
            `warn`,
            `Settings.BuildDetails.VersionLookupFailed`,
            `BuildDetails: failed to resolve version`,
            { ...P(e), context: { error: String(e) } },
          );
        }
        try {
          let t = await ce(
            () => import(`./dist-js-CG_FzqL8.js`).then((e) => e.t),
            __vite__mapDeps([0, 1, 2, 3]),
          );
          if (e) return;
          _(`${t.platform()}-${t.arch()}`);
          let [n, r] = await Promise.all([
            Promise.resolve(t.version()),
            Promise.resolve(t.locale()),
          ]);
          e || (y(n), C(r ?? ``));
        } catch (e) {
          R(
            `warn`,
            `Settings.BuildDetails.PlatformLookupFailed`,
            `BuildDetails: failed to resolve platform`,
            { ...P(e), context: { error: String(e) } },
          );
        }
      })(),
      () => {
        e = !0;
      }
    );
  }, []),
    (0, K.useEffect)(() => {
      if (!w) return;
      let e = setTimeout(() => T(!1), 1500);
      return () => clearTimeout(e);
    }, [w]);
  let E = r ? `${r.value} (${r.source})` : `—`,
    D = u ? `${l} → ${u}` : l,
    re = c?.overlayOwner ? `${c.overlayVersion ?? `—`} (${c.overlayOwner})` : `—`,
    k = S ? `${t.language} (OS: ${S})` : t.language,
    A = [
      [e(`developer.buildDetails.version`), f || `—`],
      [e(`developer.buildDetails.buildType`), n],
      [e(`developer.buildDetails.launcherPath`), o || `—`],
      [e(`developer.buildDetails.environment`), E],
      [e(`developer.buildDetails.releaseChannel`), a ?? `—`],
      [e(`developer.buildDetails.selfUpdate`), D],
      [e(`developer.buildDetails.decision`), d],
      [e(`developer.buildDetails.platform`), g || `—`],
      [e(`developer.buildDetails.osVersion`), v || `—`],
      [e(`developer.buildDetails.tauriVersion`), m || `—`],
      [e(`developer.buildDetails.webviewVersion`), c?.webview || `—`],
      [e(`developer.buildDetails.eosSdkVersion`), s || `—`],
      [e(`developer.buildDetails.overlay`), re],
      [e(`developer.buildDetails.locale`), k],
    ],
    j = async () => {
      let e = A.map(([e, t]) => `${e}: ${t}`).join(`
`);
      if (!navigator.clipboard)
        R(
          `warn`,
          `Settings.BuildDetails.ClipboardUnavailable`,
          `BuildDetails: clipboard unavailable`,
        );
      else
        try {
          await navigator.clipboard.writeText(e), T(!0);
        } catch (e) {
          R(
            `warn`,
            `Settings.BuildDetails.ClipboardWriteFailed`,
            `BuildDetails: clipboard write failed`,
            { ...P(e), context: { error: String(e) } },
          );
        }
    };
  return (0, q.jsxs)(`div`, {
    className: X.body,
    children: [
      (0, q.jsx)(`dl`, {
        className: X.grid,
        children: A.map(([e, t]) =>
          (0, q.jsxs)(
            `div`,
            {
              className: X.row,
              children: [
                (0, q.jsx)(`dt`, { className: X.label, children: e }),
                (0, q.jsx)(`dd`, {
                  className: X.value,
                  children: (0, q.jsx)(b, { dir: `ltr`, children: t }),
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
        onClick: () => void j(),
        children: e(w ? `developer.buildDetails.copied` : `developer.buildDetails.copy`),
      }),
    ],
  });
}
var He = { disclosure: `hxsBPzYO`, chevron: `_0a6S4pbj`, chevronOpen: `gvcvOVeL` };
function Ue({ label: e, children: t, id: n, defaultOpen: r = !1, "data-testid": i }) {
  let a = d((e) => n !== void 0 && e.target === n),
    [o, s] = (0, K.useState)(r || a);
  (0, K.useEffect)(() => {
    a && s(!0);
  }, [a]);
  let c = (0, K.useId)();
  return (0, q.jsxs)(`div`, {
    className: He.disclosure,
    id: n,
    children: [
      (0, q.jsx)(M, {
        as: `button`,
        type: `button`,
        label: e,
        "aria-expanded": o,
        "aria-controls": c,
        onClick: () => s((e) => !e),
        "data-testid": i,
        children: (0, q.jsx)(_e, {
          width: 24,
          height: 24,
          className: [He.chevron, o ? He.chevronOpen : ``].filter(Boolean).join(` `),
        }),
      }),
      o && (0, q.jsx)(`div`, { id: c, children: t }),
    ],
  });
}
var Z = {
    buildDetails: `wNhLlO0M`,
    disclosureBody: `WZUWXMyf`,
    stackedField: `B8vd9W-7`,
    stackedFieldControls: `pbATt1V5`,
    stackedInput: `mHnv5FKD`,
    infoList: `XqGV2CuL`,
  },
  We = [
    { minutes: 60, tier: `slow` },
    { minutes: 20, tier: `normal` },
    { minutes: 5, tier: `fast` },
    { minutes: 1, tier: `turbo` },
  ];
function Ge(e) {
  return We.find((t) => t.minutes === e) ?? null;
}
var Q = {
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
function Ke({ state: e, onClose: t }) {
  let { t: n } = B(`settings`),
    { t: r } = B(`errors`);
  return (0, q.jsx)(o, {
    isOpen: !0,
    onClose: t,
    title: n(`developer.installCheck.modalTitle`),
    size: `lg`,
    bodyScroll: !0,
    "data-testid": z.settingsPage.installCheckModal,
    footer: (0, q.jsx)(l, {
      children: (0, q.jsx)(i, {
        type: `button`,
        variant: `primary`,
        onClick: t,
        "data-testid": z.settingsPage.installCheckClose,
        children: n(`developer.installCheck.close`),
      }),
    }),
    children:
      e.kind === `failed`
        ? (0, q.jsx)(qe, {
            testId: z.settingsPage.installCheckFailed,
            title: n(`developer.installCheck.failedTitle`),
            body: L(e.error, r),
          })
        : e.result.status === `busy`
          ? (0, q.jsx)(qe, {
              testId: z.settingsPage.installCheckBusy,
              title: n(`developer.installCheck.refusedTitle`),
              body: n(`developer.installCheck.refusedBody`),
            })
          : e.result.status === `clean`
            ? (0, q.jsx)(qe, {
                testId: z.settingsPage.installCheckAllClear,
                title: n(`developer.installCheck.allClearTitle`),
                body: n(`developer.installCheck.allClearBody`),
              })
            : (0, q.jsx)(Je, { result: e.result }),
  });
}
function qe({ testId: e, title: t, body: r }) {
  return (0, q.jsxs)(`div`, {
    className: Q.message,
    "data-testid": e,
    children: [
      (0, q.jsx)(n, { as: `p`, variant: `heading-sm`, className: Q.title, children: t }),
      (0, q.jsx)(n, { as: `p`, variant: `body-md`, color: `secondary`, children: r }),
    ],
  });
}
function Je({ result: e }) {
  return (0, q.jsxs)(`div`, {
    className: Q.sections,
    children: [
      (0, q.jsx)(Xe, { findings: e.findings }),
      e.gamesToRepair.length > 0 && (0, q.jsx)(Ze, { games: e.gamesToRepair }),
      (0, q.jsx)(Qe, { result: e }),
    ],
  });
}
function Ye({ children: e }) {
  return (0, q.jsx)(n, { as: `h3`, variant: `heading-sm`, className: Q.title, children: e });
}
function Xe({ findings: e }) {
  let { t } = B(`settings`);
  return (0, q.jsxs)(`section`, {
    className: Q.section,
    children: [
      (0, q.jsx)(Ye, { children: t(`developer.installCheck.problemsTitle`) }),
      (0, q.jsx)(`ul`, {
        className: Q.list,
        children: e.map((e, t) => (0, q.jsx)($e, { finding: e }, t)),
      }),
    ],
  });
}
function Ze({ games: e }) {
  let { t } = B(`settings`);
  return (0, q.jsxs)(`section`, {
    className: Q.section,
    "data-testid": z.settingsPage.installCheckRepairList,
    children: [
      (0, q.jsx)(Ye, { children: t(`developer.installCheck.repairTitle`) }),
      (0, q.jsx)(n, {
        as: `p`,
        variant: `body-md`,
        color: `secondary`,
        children: t(`developer.installCheck.repairBody`),
      }),
      (0, q.jsx)(`ul`, {
        className: Q.list,
        children: e.map((e) =>
          (0, q.jsxs)(
            `li`,
            {
              className: Q.repairGame,
              "data-testid": z.settingsPage.installCheckRepairGame,
              "data-artifact-id": e.artifactId,
              children: [
                (0, q.jsx)(`span`, {
                  className: Q.wrap,
                  children: t(`developer.installCheck.repairGame`, {
                    title: e.title,
                    artifactId: e.artifactId,
                  }),
                }),
                (0, q.jsx)(`span`, {
                  className: Q.secondary,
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
function Qe({ result: e }) {
  let { t } = B(`settings`),
    { t: r } = B(`errors`);
  return (0, q.jsxs)(`section`, {
    className: Q.section,
    children: [
      (0, q.jsx)(Ye, { children: t(`developer.installCheck.uploadTitle`) }),
      e.referenceCode
        ? (0, q.jsxs)(q.Fragment, {
            children: [
              (0, q.jsx)(n, {
                as: `p`,
                variant: `body-md`,
                color: `secondary`,
                children: t(`developer.installCheck.uploadBody`),
              }),
              (0, q.jsx)(et, { code: e.referenceCode }),
            ],
          })
        : (0, q.jsx)(n, {
            as: `p`,
            variant: `body-md`,
            color: `critical`,
            "data-testid": z.settingsPage.installCheckUploadError,
            children: t(`developer.installCheck.uploadFailed`, { error: L(e.uploadError, r) }),
          }),
    ],
  });
}
function $e({ finding: e }) {
  let { t } = B(`settings`),
    n = { subject: e.subject, artifactId: e.artifactId ?? ``, detail: e.detail ?? `` };
  return (0, q.jsx)(`li`, {
    className: Q.finding,
    "data-testid": z.settingsPage.installCheckFinding,
    "data-problem": e.problem,
    "data-action": e.action,
    "data-severity": e.severity,
    children: (0, q.jsx)(`span`, {
      className: Q.wrap,
      children: t(`developer.installCheck.row`, {
        problem: t(`developer.installCheck.problem.${e.problem}`, n),
        action: t(`developer.installCheck.fix.${e.action}`, n),
      }),
    }),
  });
}
function et({ code: e }) {
  let { t } = B(`settings`),
    [n, r] = (0, K.useState)(!1);
  return (0, q.jsxs)(`div`, {
    className: Q.codeRow,
    children: [
      (0, q.jsx)(`code`, {
        className: Q.code,
        "data-testid": z.settingsPage.installCheckCode,
        children: (0, q.jsx)(b, { dir: `ltr`, children: v(e) }),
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
        "data-testid": z.settingsPage.installCheckCopy,
        children: t(n ? `developer.installCheck.copied` : `developer.installCheck.copy`),
      }),
    ],
  });
}
function tt() {
  let { t: e, i18n: t } = B(`settings`),
    [n, r] = (0, K.useState)(!1),
    [a, o] = (0, K.useState)(null),
    s = async () => {
      r(!0);
      try {
        let e = await ve.runInstallCheck(t.language, T);
        e.status === `ok`
          ? o({ kind: `result`, result: e.data })
          : (R(`warn`, `Settings.Staff.InstallCheckFailed`, `install data check failed`, {
              ...P(e.error),
            }),
            o({ kind: `failed`, error: e.error }));
      } catch (e) {
        R(`warn`, `Settings.Staff.InstallCheckFailed`, `install data check failed`, { ...P(e) }),
          o({ kind: `failed`, error: e });
      } finally {
        r(!1);
      }
    };
  return (0, q.jsxs)(q.Fragment, {
    children: [
      (0, q.jsx)(M, {
        id: `install-check`,
        label: e(`developer.installCheck.title`),
        description: e(`developer.installCheck.description`),
        "data-testid": z.settingsPage.installCheckRow,
        children: (0, q.jsx)(i, {
          variant: `secondary`,
          size: `md`,
          disabled: n,
          onClick: () => void s(),
          "aria-label": n ? e(`developer.installCheck.busyAria`) : void 0,
          "data-testid": z.settingsPage.installCheckButton,
          "data-running": n,
          children: e(n ? `developer.installCheck.busy` : `developer.installCheck.action`),
        }),
      }),
      a && (0, q.jsx)(Ke, { state: a, onClose: () => o(null) }),
    ],
  });
}
var nt = `staff-cdn-mirrors`,
  rt = `default`;
function it(e) {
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
function at(e) {
  if (!Array.isArray(e)) return [];
  let t = [];
  for (let n of e) {
    if (typeof n != `object` || !n) continue;
    let { label: e, origin: r } = n;
    if (typeof r != `string`) continue;
    let i = it(r);
    i === null ||
      t.some((e) => e.origin === i) ||
      t.push({ origin: i, label: typeof e == `string` && e.trim() ? e : i });
  }
  return t.sort((e, t) => e.label.localeCompare(t.label));
}
function ot() {
  let e = ye(nt, []);
  return (0, K.useMemo)(() => at(e), [e]);
}
function st() {
  let e = ot(),
    { data: t } = W(),
    n = k(`preferredCdnOrigin`),
    r = t?.preferredCdnOrigin,
    i = r ? it(r) : null;
  return {
    mirrors: e,
    selected: e.find((e) => e.origin === i)?.origin ?? `default`,
    select: (e) => void n.setValue(e === "default" ? null : e),
    disabled: !t,
  };
}
function ct() {
  let { t: e } = B(`settings`),
    t = st(),
    n = [
      {
        value: rt,
        label: e(`developer.preferredCdn.default`),
        testId: `${z.settingsPage.preferredCdnOption}-${rt}`,
      },
      ...t.mirrors.map((e) => ({
        value: e.origin,
        label: e.label,
        testId: `${z.settingsPage.preferredCdnOption}-${e.origin}`,
      })),
    ],
    r = n.find((e) => e.value === t.selected)?.label ?? ``;
  return (0, q.jsx)(M, {
    id: `preferred-cdn`,
    label: e(`developer.preferredCdn.label`),
    description: e(`developer.preferredCdn.description`),
    "data-testid": z.settingsPage.preferredCdnDropdown,
    children: ({ labelId: e, descriptionId: i }) =>
      (0, q.jsx)(H, {
        trigger: (0, q.jsx)(A, { label: r }),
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
var lt = `dev-build-polling-tiers`,
  ut = { fast: 10, turbo: 2 };
function dt(e, t) {
  let n = (t) => {
    let n = e?.[t];
    return typeof n == `number` && Number.isFinite(n) && n > 0 ? n : ut[t];
  };
  return { normal: t, fast: n(`fast`), turbo: n(`turbo`) };
}
var ft = [`normal`, `fast`, `turbo`];
function pt() {
  return I({
    queryKey: [`social-overlay-defaults`],
    queryFn: () => G(`get_social_overlay_defaults`),
    staleTime: 1 / 0,
    gcTime: 1 / 0,
  });
}
var mt = `game-update-check-interval`,
  ht = `game-update-check-jitter`;
function gt() {
  let { t: e } = B(`settings`),
    t = F(),
    { data: n = null } = W(),
    r = w(),
    [i, a] = (0, K.useState)(null),
    [o, s] = (0, K.useState)(`idle`),
    [c, l] = (0, K.useState)(null),
    { data: u } = pt(),
    d = n?.socialOverlayUrl ?? ``,
    f = i ?? d,
    p = (0, K.useCallback)((e) => {
      a(e), s((e) => (e === `error` ? `idle` : e));
    }, []),
    m = (0, K.useCallback)(async () => {
      let e = f.trim();
      s(`applying`), l(null);
      try {
        await G(`patch_settings`, { patch: { socialOverlayUrl: e === `` ? null : e } });
      } catch (e) {
        R(
          `warn`,
          `Settings.Staff.SocialOverlayUrlSaveFailed`,
          `Failed to set the social overlay URL`,
          { ...P(e), context: { error: e } },
        ),
          l(e && typeof e == `object` && `message` in e ? String(e.message) : null),
          s(`error`);
        return;
      }
      try {
        await E();
      } catch (e) {
        R(
          `warn`,
          `Settings.Staff.SocialOverlayRelaunchFailed`,
          `Failed to relaunch for the social overlay build`,
          { ...P(e), context: { error: e } },
        ),
          s(`idle`);
      }
    }, [f]),
    g = y(),
    _ = g.value,
    v = ye(mt, 20),
    b = ye(ht, 1.5),
    x = dt(ye(lt, null), v),
    S = Number.isFinite(v) ? v : 20,
    ee = Number.isFinite(b) && b > 0 ? b : 0,
    T = Math.max(1, Math.round(S)),
    te = Math.max(T, Math.round(S * (1 + ee))),
    ne = (t) =>
      t === `normal`
        ? e(`developer.buildPolling.options.normal`, { min: T, max: te })
        : e(`developer.buildPolling.options.${t}`, { minutes: x[t] }),
    re = ft.map((e) => ({ value: e, label: ne(e) })),
    k = ne(n?.devBuildPollingTierChoice ?? `turbo`),
    A = O((e) => e.cdnBaseUrls),
    j = O((e) => e.currentVersion),
    M = D((e) => e.version),
    N = D((e) => e.status),
    ie = D((e) => e.errorKind),
    ae = D((e) => e.errorFileName),
    oe = D((e) => e.lazy),
    I = D((e) => e.source),
    L = D((e) => e.buildinfoPath),
    se = D((e) => C(e.progress));
  (0, K.useEffect)(() => {
    let { source: e, status: t, setSource: n } = D.getState();
    e !== `version` && t !== `patching` && t !== `staged` && n(`version`);
  }, []);
  let z = I === `version` ? M.trim() : (L ?? ``),
    le = (0, K.useCallback)(async () => {
      if (!z || _ === null) return;
      let e = D.getState();
      if (e.status === `patching`) return;
      let n = oe ? `lazy` : `install`;
      e.start(I === `version` ? z : ``, n);
      try {
        let e = await h({
          source: I,
          target: z,
          mode: n,
          currentVersion: j,
          cdnBaseUrls: A,
          releaseChannel: _,
          queryClient: t,
        });
        if (e) {
          D.getState().finish(`error`, e.kind, e.fileName), _t(e.error);
          return;
        }
        if (n === `lazy`) {
          D.getState().finish(`staged`);
          return;
        }
        await E();
      } catch (e) {
        _t(e), D.getState().finish(`error`);
      }
    }, [z, I, oe, A, j, _, t]),
    H = (0, K.useCallback)(async () => {
      try {
        let { open: t } = await ce(
            async () => {
              let { open: e } = await import(`./dist-js-CKYiXoE2.js`);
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
        R(`warn`, `Settings.Staff.PatchBundlePickFailed`, `Patch to tag file picker failed`, {
          ...P(e),
          context: { error: e },
        });
      }
    }, [e]),
    [U, de] = (0, K.useState)(`idle`),
    fe = (0, K.useCallback)(async () => {
      de(`restarting`);
      try {
        await E();
      } catch (e) {
        R(`warn`, `Settings.Staff.RestartFailed`, `Restart failed`, {
          ...P(e),
          context: { error: e },
        }),
          de(`error`);
      }
    }, []),
    [pe, me] = (0, K.useState)(() => V() === `rtl`),
    he = (0, K.useCallback)((e) => {
      me(e), ue(e ? `rtl` : null), window.location.reload();
    }, []),
    ge = D((e) => e.setVersion),
    _e = D((e) => e.setLazy),
    ve = D((e) => e.setSource);
  return {
    environment: {
      label: r.label,
      options: r.options,
      onSelect: r.onSelect,
      disabled: r.disabled,
      locked: r.locked,
    },
    releaseChannel: {
      label: g.label,
      options: g.options,
      onSelect: g.onSelect,
      disabled: g.disabled,
      value: _,
    },
    buildPolling: { label: k, options: re },
    socialOverlay: {
      url: f,
      onUrlChange: p,
      run: m,
      status: o,
      errorMessage: c,
      placeholder: u?.suggestedUrl ?? ``,
      disabled: n === null || o === `applying` || f.trim() === d.trim(),
    },
    patch: {
      version: M,
      onVersionChange: ge,
      run: le,
      status: N,
      errorKind: ie,
      errorFileName: ae,
      percent: N === `patching` ? se : null,
      lazy: oe,
      onLazyChange: _e,
      source: I,
      onSourceChange: ve,
      buildinfoPath: L,
      browse: H,
      disabled: !z || N === `patching` || _ === null,
      switchesToManual: _ !== null && _ !== `manual`,
    },
    restart: { run: fe, status: U, disabled: U === `restarting` },
    forceRtl: { enabled: pe, onChange: he },
  };
}
function _t(e) {
  R(`warn`, `Settings.Staff.PatchToTagFailed`, `Patch to tag failed`, {
    ...P(e),
    context: { error: e },
  });
}
var vt = [`egsZeroTrustStatus`],
  yt = 3e5;
function $(e) {
  return G(`egs_zero_trust`, { action: e });
}
function bt() {
  let { data: e } = W(),
    t = e?.egsZeroTrust ?? !1;
  return I({
    queryKey: [...vt, t],
    queryFn: async () => (await $({ kind: `status` })).status,
    enabled: t,
    refetchInterval: t ? yt : !1,
  });
}
function xt(e, t = Date.now()) {
  let n = e?.enabled && e.audMatchesEnv !== !1 ? e.tokenExpiresAt : null;
  return n != null && n > t;
}
function St() {
  let { t: e, i18n: t } = B(`settings`),
    n = F(),
    { data: r = null } = W(),
    i = k(`egsZeroTrust`),
    { data: a } = bt(),
    o = r?.egsZeroTrust ?? !1,
    [s, c] = (0, K.useState)(`idle`),
    [l, u] = (0, K.useState)(``),
    [d, f] = (0, K.useState)(`idle`),
    [p, m] = (0, K.useState)(null),
    h = (0, K.useCallback)(() => n.invalidateQueries({ queryKey: vt }), [n]),
    g = (0, K.useCallback)(async () => {
      c(`busy`);
      try {
        let e = (await $({ kind: `signIn` })).signIn;
        c(e === `cancelled` ? `cancelled` : e === `timedOut` ? `timedOut` : `idle`);
      } catch (e) {
        R(`warn`, `Settings.Staff.EgsV2SignInFailed`, `EGS Zero Trust sign-in failed`, {
          ...P(e),
          context: { error: e },
        }),
          c(`error`);
      } finally {
        h();
      }
    }, [h]),
    _ = (0, K.useCallback)(async () => {
      try {
        return !xt((await $({ kind: `status` })).status);
      } catch (e) {
        return (
          R(
            `warn`,
            `Settings.Staff.EgsV2StatusReadFailed`,
            `EGS Zero Trust status read failed; not signing in`,
            { ...P(e) },
          ),
          !1
        );
      }
    }, []),
    v = (0, K.useCallback)(
      async (e) => {
        (await i.setValue(e)) && (e && (await _()) ? await g() : h());
      },
      [i, h, _, g],
    ),
    y = (0, K.useCallback)((e) => {
      u(e), f((e) => (e === `error` ? `idle` : e));
    }, []),
    b = (0, K.useCallback)(async () => {
      f(`applying`), m(null);
      try {
        let e = await $({ kind: `applyToken`, paste: l });
        if (e.tokenRejected !== null) {
          m(e.tokenRejected), f(`error`);
          return;
        }
        u(``), f(`idle`);
      } catch (e) {
        R(`warn`, `Settings.Staff.EgsV2TokenApplyFailed`, `EGS Zero Trust token was not applied`, {
          ...P(e),
        }),
          m(`failed`),
          f(`error`);
      } finally {
        h();
      }
    }, [l, h]),
    x = (0, K.useCallback)(async () => {
      if (a)
        try {
          await G(`open_url`, { url: `https://${a.storeHost}/zerotrust` });
        } catch (e) {
          R(
            `warn`,
            `Settings.Staff.EgsV2OpenInBrowserFailed`,
            `failed to open the Zero Trust page`,
            { ...P(e) },
          );
        }
    }, [a]),
    S = a ? Ct(a, e, t.language) : null;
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
function Ct(e, t, n, r = Date.now()) {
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
var wt = [`default`, `lowResources`, `custom`],
  Tt = [`version`, `localFile`],
  Et = [`follow`, `on`, `off`],
  Dt = [`stable`, `stage`, `canary`, `manual`];
function Ot({ onViewLdFlags: e, onViewAdvancedPerformance: o, onViewV1Migration: l }) {
  let { t: p } = B([`settings`, `app`]),
    { data: m = null } = W(),
    h = gt(),
    v = u(),
    y = St(),
    b = ot().length > 0,
    x = At(),
    C = x.profile,
    ee = S(),
    w = _(),
    T = ae(),
    E = k(`devBuildPollingTierChoice`),
    D = k(`externalRescanIntervalMinutes`),
    te = k(`retryCanceledUpdates`),
    ne = k(`autoUpdateInactiveTitles`),
    O = k(`showBuildBadges`),
    N = k(`showPerformanceOverlay`),
    P = k(`showLogConsole`),
    F = oe(),
    I = k(`showDownloadDebugInfo`),
    L = k(`hideSocialPanel`),
    se = k(`fabStyleOverrides`),
    ce = k(`clipsDebugOverride`),
    R = ie(),
    { rebuildWebview: le } = g(),
    V = m === null,
    ue = re(),
    U = (e) => {
      let t = Ge(e);
      return p(
        t
          ? `settings:developer.externalRescan.options.${t.tier}`
          : `settings:developer.externalRescan.option`,
        { minutes: e },
      );
    };
  return (0, q.jsxs)(a, {
    gap: `48`,
    fullWidth: !0,
    "data-testid": z.settingsPage.egStaffSection,
    children: [
      (0, q.jsxs)(j, {
        headingStyle: `heading`,
        heading: p(`settings:developer.groups.build`),
        children: [
          (0, q.jsx)(Ue, {
            id: `build-details`,
            label: p(`settings:sections.developerBuild`),
            children: (0, q.jsx)(`div`, {
              className: Z.buildDetails,
              children: (0, q.jsx)(Ve, {}),
            }),
          }),
          R !== `Linux` &&
            (0, q.jsx)(M, {
              id: `clips-debug-override`,
              label: p(`settings:developer.clipsDebugOverride.label`),
              description: p(`settings:developer.clipsDebugOverride.description`),
              "data-testid": z.settingsPage.clipsDebugOverride,
              children: ({ labelId: e, descriptionId: t }) =>
                (0, q.jsx)(H, {
                  trigger: (0, q.jsx)(A, {
                    label: p(
                      `settings:developer.clipsDebugOverride.options.${m?.clipsDebugOverride ?? `follow`}`,
                    ),
                  }),
                  items: Et.map((e) => ({
                    value: e,
                    label: p(`settings:developer.clipsDebugOverride.options.${e}`),
                    testId: `${z.settingsPage.clipsDebugOverride}-${e}`,
                  })),
                  onSelect: (e) => void ce.setValue(e),
                  matchTriggerWidth: !0,
                  disabled: V,
                  "aria-labelledby": e,
                  "aria-describedby": t,
                }),
            }),
          ue &&
            (0, q.jsx)(Ue, {
              id: `clips-staff`,
              label: p(`app:clips.staff.heading`),
              "data-testid": z.clips.staffSection,
              children: (0, q.jsx)(Fe, {}),
            }),
          (0, q.jsx)(M, {
            id: `environment`,
            label: p(`settings:developer.environment`),
            children: ({ labelId: e }) =>
              (0, q.jsx)(H, {
                trigger: (0, q.jsx)(A, { label: h.environment.label }),
                items: h.environment.options,
                onSelect: h.environment.onSelect,
                matchTriggerWidth: !0,
                disabled: h.environment.disabled,
                "aria-labelledby": e,
              }),
          }),
          (0, q.jsx)(M, {
            id: `release-channel`,
            label: p(`settings:releaseChannel.heading`),
            info: (0, q.jsx)(jt, {}),
            "data-testid": z.settingsPage.releaseChannelDropdown,
            children: ({ labelId: e }) =>
              (0, q.jsx)(H, {
                trigger: (0, q.jsx)(A, { label: h.releaseChannel.label }),
                items: h.releaseChannel.options,
                onSelect: h.releaseChannel.onSelect,
                matchTriggerWidth: !0,
                disabled: h.releaseChannel.disabled,
                "aria-labelledby": e,
              }),
          }),
          (0, q.jsx)(M, {
            id: `patch-version`,
            layout: `stacked`,
            label: p(`settings:developer.patchToTag`),
            description: h.patch.switchesToManual
              ? p(`settings:developer.patchSwitchesToManual`)
              : void 0,
            children: ({ labelId: e }) =>
              (0, q.jsxs)(`div`, {
                className: Z.stackedField,
                children: [
                  (0, q.jsx)(t, {
                    label: p(`settings:developer.patchSource.label`),
                    options: Tt.map((e) => ({
                      value: e,
                      label: p(`settings:developer.patchSource.${e}`),
                      testId: `${z.settingsPage.patchSource}-${e}`,
                    })),
                    value: h.patch.source,
                    onChange: (e) => h.patch.onSourceChange(e),
                    disabled: h.patch.status === `patching`,
                    "data-testid": z.settingsPage.patchSource,
                  }),
                  (0, q.jsxs)(`div`, {
                    className: Z.stackedFieldControls,
                    children: [
                      h.patch.source === `version`
                        ? (0, q.jsx)(s, {
                            value: h.patch.version,
                            onChange: h.patch.onVersionChange,
                            dir: `ltr`,
                            spellCheck: !1,
                            placeholder: p(`settings:developer.patchPlaceholder`),
                            disabled: h.patch.status === `patching`,
                            "aria-labelledby": e,
                            className: Z.stackedInput,
                            "data-testid": z.settingsPage.patchVersionField,
                          })
                        : (0, q.jsxs)(q.Fragment, {
                            children: [
                              (0, q.jsx)(s, {
                                value: h.patch.buildinfoPath ?? ``,
                                onChange: () => {},
                                readOnly: !0,
                                dir: `ltr`,
                                placeholder: p(`settings:developer.patchLocalPlaceholder`),
                                disabled: h.patch.status === `patching`,
                                "aria-labelledby": e,
                                className: Z.stackedInput,
                                "data-testid": z.settingsPage.patchBuildinfoPathField,
                              }),
                              (0, q.jsx)(i, {
                                variant: `secondary`,
                                size: `md`,
                                "data-testid": z.settingsPage.patchBrowseButton,
                                onClick: () => void h.patch.browse(),
                                disabled: h.patch.status === `patching`,
                                children: p(`settings:developer.patchBrowse`),
                              }),
                            ],
                          }),
                      (0, q.jsx)(i, {
                        variant: `secondary`,
                        size: `md`,
                        "data-testid": z.settingsPage.patchButton,
                        onClick: () => void h.patch.run(),
                        disabled: h.patch.disabled,
                        loading: h.patch.status === `patching`,
                        children: p(`settings:developer.patch`),
                      }),
                    ],
                  }),
                  (0, q.jsx)(r, {
                    checked: h.patch.lazy,
                    onClick: () => h.patch.onLazyChange(!h.patch.lazy),
                    label: p(`settings:developer.patchLazy`),
                    buttonProps: { disabled: h.patch.status === `patching` },
                    "data-testid": z.settingsPage.patchLazyCheckbox,
                  }),
                  h.patch.percent !== null &&
                    (0, q.jsx)(n, {
                      as: `p`,
                      variant: `ui-sm`,
                      "data-testid": z.settingsPage.patchProgress,
                      children: p(`settings:developer.patchDownloading`, {
                        percent: v(h.patch.percent),
                      }),
                    }),
                  h.patch.status === `staged` &&
                    (0, q.jsx)(n, {
                      as: `p`,
                      variant: `ui-sm`,
                      role: `status`,
                      "data-testid": z.settingsPage.patchLazyStaged,
                      children: p(
                        h.patch.source === `localFile`
                          ? `settings:developer.patchLocalStaged`
                          : `settings:developer.patchLazyStaged`,
                        { label: p(`app:update.restartToUpdate`) },
                      ),
                    }),
                  h.patch.status === `error` &&
                    (0, q.jsx)(n, {
                      as: `p`,
                      variant: `ui-sm`,
                      color: `critical`,
                      role: `alert`,
                      "data-testid": z.settingsPage.patchError,
                      "data-error-kind": h.patch.errorKind,
                      children: p(`settings:developer.patchError.${h.patch.errorKind}`, {
                        fileName: h.patch.errorFileName,
                      }),
                    }),
                ],
              }),
          }),
          (0, q.jsx)(M, {
            id: `show-build-badges`,
            label: p(`settings:developer.showBuildBadges`),
            description: p(`settings:developer.showBuildBadgesDescription`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, q.jsx)(c, {
                size: `lg`,
                checked: m?.showBuildBadges ?? !0,
                onChange: (e) => void O.setValue(e),
                disabled: V,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, q.jsx)(M, {
            id: `whats-new-popup`,
            label: p(`settings:developer.whatsNewPopup.label`),
            description: p(`settings:developer.whatsNewPopup.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, q.jsx)(i, {
                variant: `secondary`,
                size: `md`,
                "data-testid": z.settingsPage.showWhatsNewPopup,
                onClick: () => {
                  d.getState().close(), f.getState().openStartupPreview();
                },
                "aria-labelledby": e,
                "aria-describedby": t,
                children: p(`settings:developer.show`),
              }),
          }),
        ],
      }),
      (0, q.jsxs)(j, {
        headingStyle: `heading`,
        heading: p(`settings:developer.groups.downloads`),
        children: [
          b && (0, q.jsx)(ct, {}),
          (0, q.jsx)(M, {
            id: `retry-canceled-updates`,
            label: p(`settings:developer.retryCanceledUpdates.label`),
            description: p(`settings:developer.retryCanceledUpdates.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, q.jsx)(c, {
                size: `lg`,
                checked: m?.retryCanceledUpdates ?? !1,
                onChange: (e) => void te.setValue(e),
                disabled: V,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, q.jsx)(M, {
            id: `auto-update-inactive-titles`,
            label: p(`settings:developer.autoUpdateInactiveTitles.label`),
            description: p(`settings:developer.autoUpdateInactiveTitles.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, q.jsx)(c, {
                size: `lg`,
                checked: m?.autoUpdateInactiveTitles ?? !1,
                onChange: (e) => void ne.setValue(e),
                disabled: V,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, q.jsx)(M, {
            id: `build-polling`,
            label: p(`settings:developer.buildPolling.label`),
            description: p(`settings:developer.buildPolling.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, q.jsx)(H, {
                trigger: (0, q.jsx)(A, { label: h.buildPolling.label }),
                items: h.buildPolling.options,
                onSelect: (e) => void E.setValue(e),
                matchTriggerWidth: !0,
                disabled: V,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, q.jsx)(M, {
            id: `external-rescan-interval`,
            label: p(`settings:developer.externalRescan.label`),
            description: p(`settings:developer.externalRescan.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, q.jsx)(H, {
                trigger: (0, q.jsx)(A, { label: U(m?.externalRescanIntervalMinutes ?? 20) }),
                items: We.map(({ minutes: e }) => ({ value: String(e), label: U(e) })),
                onSelect: (e) => void D.setValue(Number(e)),
                matchTriggerWidth: !0,
                disabled: V,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, q.jsx)(M, {
            id: `download-debug-info`,
            label: p(`settings:developer.showDownloadDebugInfo`),
            "data-testid": z.settingsPage.showDownloadDebugInfoToggle,
            children: ({ labelId: e }) =>
              (0, q.jsx)(c, {
                size: `lg`,
                checked: m?.showDownloadDebugInfo ?? !1,
                onChange: (e) => void I.setValue(e),
                disabled: V,
                "aria-labelledby": e,
              }),
          }),
        ],
      }),
      (0, q.jsxs)(j, {
        headingStyle: `heading`,
        heading: p(`settings:developer.groups.storeAndFab`),
        children: [
          (0, q.jsx)(M, {
            id: `egs-zero-trust`,
            label: p(`settings:developer.egsZeroTrust.label`),
            description: p(`settings:developer.egsZeroTrust.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, q.jsx)(c, {
                size: `lg`,
                checked: y.enabled,
                onChange: (e) => void y.setEnabled(e),
                disabled: y.disabled,
                loading: y.signIn.status === `busy`,
                "aria-labelledby": e,
                "aria-describedby": t,
                "data-testid": z.settingsPage.egsZeroTrustToggle,
              }),
          }),
          y.enabled &&
            (0, q.jsx)(M, {
              id: `egs-zero-trust-sign-in`,
              label: p(`settings:developer.egsZeroTrust.signIn.label`),
              descriptionNode: (0, q.jsx)(kt, { zeroTrust: y }),
              children: ({ labelId: e, descriptionId: t }) =>
                (0, q.jsx)(i, {
                  variant: `secondary`,
                  size: `md`,
                  onClick: () => void y.signIn.run(),
                  disabled: y.signIn.status === `busy`,
                  loading: y.signIn.status === `busy`,
                  "aria-describedby": [e, t].filter(Boolean).join(` `),
                  "data-testid": z.settingsPage.egsZeroTrustSignInButton,
                  children: p(`settings:developer.egsZeroTrust.signIn.action`),
                }),
            }),
          y.enabled &&
            (0, q.jsx)(Ue, {
              id: `egs-zero-trust-paste`,
              label: p(`settings:developer.egsZeroTrust.paste.label`),
              children: (0, q.jsxs)(`div`, {
                className: `${Z.stackedField} ${Z.disclosureBody}`,
                children: [
                  (0, q.jsx)(n, {
                    as: `p`,
                    variant: `ui-sm`,
                    color: `secondary`,
                    children: p(`settings:developer.egsZeroTrust.paste.description`),
                  }),
                  (0, q.jsxs)(`div`, {
                    className: Z.stackedFieldControls,
                    children: [
                      (0, q.jsx)(s, {
                        value: y.paste.value,
                        onChange: y.paste.onChange,
                        dir: `ltr`,
                        spellCheck: !1,
                        placeholder: p(`settings:developer.egsZeroTrust.paste.placeholder`),
                        disabled: y.paste.status === `applying`,
                        "aria-label": p(`settings:developer.egsZeroTrust.paste.label`),
                        className: Z.stackedInput,
                        "data-testid": z.settingsPage.egsZeroTrustPasteField,
                      }),
                      (0, q.jsx)(i, {
                        variant: `secondary`,
                        size: `md`,
                        onClick: () => void y.paste.run(),
                        disabled: y.paste.disabled,
                        loading: y.paste.status === `applying`,
                        "data-testid": z.settingsPage.egsZeroTrustPasteApplyButton,
                        children: p(`settings:developer.egsZeroTrust.paste.apply`),
                      }),
                      (0, q.jsx)(i, {
                        variant: `secondary`,
                        size: `md`,
                        onClick: () => void y.paste.openInBrowser(),
                        disabled: !y.paste.canOpenInBrowser,
                        "data-testid": z.settingsPage.egsZeroTrustOpenInBrowserButton,
                        children: p(`settings:developer.egsZeroTrust.paste.openInBrowser`),
                      }),
                    ],
                  }),
                  y.paste.status === `error` &&
                    (0, q.jsx)(n, {
                      as: `p`,
                      variant: `ui-sm`,
                      color: `critical`,
                      role: `alert`,
                      children:
                        y.paste.errorMessage ?? p(`settings:developer.egsZeroTrust.paste.error`),
                    }),
                ],
              }),
            }),
          (0, q.jsx)(M, {
            id: `fab-style-overrides`,
            label: p(`settings:developer.fabStyleOverrides`),
            description: p(`settings:developer.fabStyleOverridesDescription`),
            "data-testid": z.settingsPage.fabStyleOverridesToggle,
            children: ({ labelId: e }) =>
              (0, q.jsx)(c, {
                size: `lg`,
                checked: m?.fabStyleOverrides ?? !0,
                onChange: (e) =>
                  void se.setValue(e).then((e) => {
                    e && le();
                  }),
                disabled: V,
                "aria-labelledby": e,
              }),
          }),
        ],
      }),
      (0, q.jsxs)(j, {
        headingStyle: `heading`,
        heading: p(`settings:developer.groups.social`),
        children: [
          (0, q.jsx)(M, {
            id: `hide-social-panel`,
            label: p(`settings:developer.hideSocialPanel`),
            description: p(`settings:developer.hideSocialPanelDescription`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, q.jsx)(c, {
                size: `lg`,
                checked: m?.hideSocialPanel ?? !1,
                onChange: (e) => void L.setValue(e),
                disabled: V,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, q.jsx)(M, {
            id: `social-overlay-build`,
            layout: `stacked`,
            label: p(`settings:developer.socialOverlay.build`),
            description: p(`settings:developer.socialOverlay.description`),
            "data-testid": z.settingsPage.socialOverlayUrlField,
            children: ({ labelId: e, descriptionId: t }) =>
              (0, q.jsxs)(`div`, {
                className: Z.stackedField,
                children: [
                  (0, q.jsxs)(`div`, {
                    className: Z.stackedFieldControls,
                    children: [
                      (0, q.jsx)(s, {
                        value: h.socialOverlay.url,
                        onChange: h.socialOverlay.onUrlChange,
                        dir: `ltr`,
                        spellCheck: !1,
                        placeholder: h.socialOverlay.placeholder,
                        disabled: h.socialOverlay.status === `applying`,
                        "aria-labelledby": e,
                        "aria-describedby": t,
                        className: Z.stackedInput,
                      }),
                      (0, q.jsx)(i, {
                        variant: `secondary`,
                        size: `md`,
                        onClick: () => void h.socialOverlay.run(),
                        disabled: h.socialOverlay.disabled,
                        loading: h.socialOverlay.status === `applying`,
                        children: p(`settings:developer.socialOverlay.load`),
                      }),
                    ],
                  }),
                  h.socialOverlay.status === `error` &&
                    (0, q.jsx)(n, {
                      as: `p`,
                      variant: `ui-sm`,
                      color: `critical`,
                      role: `alert`,
                      children:
                        h.socialOverlay.errorMessage ?? p(`settings:developer.socialOverlay.error`),
                    }),
                ],
              }),
          }),
        ],
      }),
      (C !== null || T) &&
        (0, q.jsxs)(j, {
          headingStyle: `heading`,
          heading: p(`settings:developer.groups.performance`),
          children: [
            C !== null &&
              x.hasPresets &&
              (0, q.jsx)(M, {
                id: `performance`,
                label: p(`settings:performanceProfile.preset.heading`),
                info: (0, q.jsx)(Mt, {}),
                "data-testid": z.settingsPage.perfProfilePresetDropdown,
                children: ({ labelId: e }) =>
                  (0, q.jsx)(H, {
                    trigger: (0, q.jsx)(A, {
                      label: p(
                        `settings:performanceProfile.preset.${C.pendingSettings.preset}.label`,
                      ),
                    }),
                    items: x.presetItems,
                    onSelect: (e) => void C.setPreset(e),
                    matchTriggerWidth: !0,
                    "aria-labelledby": e,
                    triggerDataValue: C.pendingSettings.preset,
                  }),
              }),
            C !== null &&
              x.hasPresets &&
              (0, q.jsx)(M, {
                id: `advanced-performance`,
                label: p(`settings:performanceProfile.advancedOptions.label`),
                description: p(`settings:performanceProfile.advancedOptions.description`),
                children: ({ labelId: e }) =>
                  (0, q.jsx)(i, {
                    variant: `secondary`,
                    size: `md`,
                    onClick: o,
                    "aria-describedby": e,
                    "data-testid": z.settingsPage.perfProfileAdvancedOptionsButton,
                    children: p(`settings:developer.view`),
                  }),
              }),
            C !== null &&
              !x.hasPresets &&
              (0, q.jsx)(M, {
                id: `unload-store-and-fab`,
                label: p(`settings:performanceProfile.unloadAfter.label`),
                "data-testid": z.settingsPage.perfProfileUnloadAfterDropdown,
                children: ({ labelId: e }) =>
                  (0, q.jsx)(H, {
                    trigger: (0, q.jsx)(A, {
                      label: p(
                        `settings:performanceProfile.unloadAfter.options.${C.effectivePending.destroyBackgroundedTabs}`,
                      ),
                    }),
                    items: x.unloadItems,
                    onSelect: (e) => void C.setLiveFlag(`destroyBackgroundedTabs`, e),
                    matchTriggerWidth: !0,
                    "aria-labelledby": e,
                    triggerDataValue: C.effectivePending.destroyBackgroundedTabs,
                  }),
              }),
            C !== null &&
              !x.hasPresets &&
              (0, q.jsx)(M, {
                id: `preload-store`,
                label: p(`settings:performanceProfile.preloadStore.label`),
                "data-testid": z.settingsPage.perfProfilePreloadStoreToggle,
                children: ({ labelId: e }) =>
                  (0, q.jsx)(c, {
                    size: `lg`,
                    checked: C.effectivePending.prewarmStore,
                    onChange: (e) => void C.setLiveFlag(`prewarmStore`, e),
                    "aria-labelledby": e,
                  }),
              }),
            T &&
              (0, q.jsx)(M, {
                id: `show-performance-overlay`,
                label: p(`settings:developer.showPerformanceOverlay`),
                "data-testid": z.settingsPage.showPerformanceOverlayToggle,
                children: ({ labelId: e }) =>
                  (0, q.jsx)(c, {
                    size: `lg`,
                    checked: m?.showPerformanceOverlay ?? !1,
                    onChange: (e) => void N.setValue(e),
                    disabled: V,
                    "aria-labelledby": e,
                  }),
              }),
          ],
        }),
      (0, q.jsxs)(j, {
        headingStyle: `heading`,
        heading: p(`settings:developer.groups.diagnostics`),
        children: [
          F &&
            (0, q.jsx)(M, {
              id: `show-log-console`,
              label: p(`settings:developer.showLogConsole`),
              description: p(`settings:developer.showLogConsoleDescription`),
              "data-testid": z.settingsPage.showLogConsoleToggle,
              children: ({ labelId: e }) =>
                (0, q.jsx)(c, {
                  size: `lg`,
                  checked: m?.showLogConsole ?? !1,
                  onChange: (e) => void P.setValue(e),
                  disabled: V,
                  "aria-labelledby": e,
                }),
            }),
          (0, q.jsx)(M, {
            id: `force-rtl`,
            label: p(`settings:developer.forceRtl`),
            description: p(`settings:developer.forceRtlDescription`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, q.jsx)(c, {
                size: `lg`,
                checked: h.forceRtl.enabled,
                onChange: (e) => h.forceRtl.onChange(e),
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          ee.active && w && (0, q.jsx)(tt, {}),
          (0, q.jsx)(M, {
            id: `launchdarkly-configs`,
            label: p(`settings:developer.launchDarklyConfigs`),
            children: ({ labelId: t }) =>
              (0, q.jsx)(i, {
                variant: `secondary`,
                size: `md`,
                onClick: e,
                "aria-describedby": t,
                children: p(`settings:developer.view`),
              }),
          }),
        ],
      }),
      (0, q.jsxs)(j, {
        headingStyle: `heading`,
        heading: p(`settings:developer.groups.tools`),
        children: [
          (0, q.jsx)(M, {
            id: `v1-migration`,
            label: p(`settings:developer.v1Migration.label`),
            description: p(`settings:developer.v1Migration.description`),
            children: ({ labelId: e }) =>
              (0, q.jsx)(i, {
                variant: `secondary`,
                size: `md`,
                onClick: l,
                "aria-describedby": e,
                children: p(`settings:developer.view`),
              }),
          }),
          (0, q.jsx)(M, {
            id: `restart-launcher`,
            label: p(`settings:developer.restart.label`),
            description:
              h.restart.status === `error` ? void 0 : p(`settings:developer.restart.description`),
            descriptionNode:
              h.restart.status === `error`
                ? (0, q.jsx)(n, {
                    as: `span`,
                    variant: `ui-sm`,
                    color: `critical`,
                    role: `alert`,
                    children: p(`settings:developer.restart.error`),
                  })
                : void 0,
            children: ({ labelId: e, descriptionId: t }) =>
              (0, q.jsx)(i, {
                variant: `secondary`,
                size: `md`,
                onClick: () => void h.restart.run(),
                disabled: h.restart.disabled,
                loading: h.restart.status === `restarting`,
                "aria-describedby": [e, t].filter(Boolean).join(` `),
                children: p(`settings:developer.restart.action`),
              }),
          }),
        ],
      }),
    ],
  });
}
function kt({ zeroTrust: e }) {
  let { t } = B(`settings`),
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
        "data-testid": z.settingsPage.egsZeroTrustStatus,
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
function At() {
  let { t: e } = B(`settings`),
    { data: t } = W(),
    n = p(t ?? null),
    r = ie(),
    i = r === null || r === `Windows`;
  return {
    profile: n,
    presetItems: (0, K.useMemo)(
      () =>
        wt.map((t) => ({
          label: e(`performanceProfile.preset.${t}.label`),
          value: t,
          testId: z.settingsPage.perfProfilePreset(t),
        })),
      [e],
    ),
    unloadItems: (0, K.useMemo)(
      () =>
        m.map((t) => ({
          label: e(`performanceProfile.unloadAfter.options.${t}`),
          value: t,
          testId: z.settingsPage.perfProfileUnloadAfterOption(t),
        })),
      [e],
    ),
    hasPresets: i,
  };
}
function jt() {
  let { t: e } = B(`settings`);
  return (0, q.jsx)(`ul`, {
    className: Z.infoList,
    children: Dt.map((t) =>
      (0, q.jsx)(`li`, { children: e(`releaseChannel.channelLines.${t}`) }, t),
    ),
  });
}
function Mt() {
  let { t: e } = B(`settings`);
  return (0, q.jsx)(`ul`, {
    className: Z.infoList,
    children: wt.map((t) =>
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
export { Ot as default };
//# sourceMappingURL=settingsPaneEgStaff.js.map
