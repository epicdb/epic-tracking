const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/dist-js-TzyQPz2t.js",
      "assets/rolldown-runtime.js",
      "assets/global.js",
      "assets/global.css",
      "assets/dist-js-BTxg4n4W.js",
    ]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import { E as t, L as n, M as r, N as i, R as a, b as o, d as s, h as c, j as l } from "./eds.js";
import {
  $r as u,
  Hr as d,
  Ir as f,
  Mr as p,
  Rr as m,
  Ur as h,
  X as g,
  Yn as _,
  _i as v,
  ai as y,
  dr as b,
  ei as x,
  et as S,
  ii as C,
  jr as ee,
  li as te,
  mi as ne,
  ni as w,
  oi as T,
  pi as re,
  ti as ie,
  tt as E,
  ur as D,
} from "./main.js";
import { a as O, i as k, n as A, r as j } from "./SettingsModal.js";
import {
  $ as M,
  Ft as N,
  J as ae,
  Q as oe,
  R as P,
  U as F,
  Y as se,
  ut as I,
} from "./notificationStore.js";
import { S as ce, a as L, c as R, n as z, x as B } from "./global.js";
import { B as V, F as le, R as ue, r as H } from "./EdsViewModeSelect.js";
import { a as U, n as de, t as W } from "./usePostpartyAuth.js";
import { a as fe, n as pe, r as me } from "./clipsQueryKeys.js";
import { Y as G } from "./useLaunchArgsPreview.js";
import { t as he } from "./useBuildBranch.js";
import { n as K } from "./ipc.js";
import { It as ge } from "./icons.js";
import { n as _e } from "./bindings.js";
import { t as q } from "./useFeatureFlag.js";
var J = e(ce(), 1),
  Y = B(),
  ve = [0, 1e3, 3e3, 1e4],
  ye = [`off`, `unavailable`, `forbidden`],
  be = [`off`, `empty`, `failed`, `custom`],
  xe = [`off`, `download`, `render`, `write`, `unsupported`],
  Se = {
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
  Ce = (e) => `clips-mock-${e.replace(/[A-Z]/g, (e, t) => (t ? `-` : ``) + e.toLowerCase())}`;
function X({ name: e, testId: t, checked: n, onChange: r }) {
  let { t: i } = V(`app`);
  return (0, Y.jsx)(j, {
    id: Ce(e),
    label: i(Se[e].label),
    description: i(Se[e].description),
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
function we({ name: e, testId: t, value: n, options: r, label: i, onSelect: a }) {
  let { t: o } = V(`app`);
  return (0, Y.jsx)(j, {
    id: Ce(e),
    label: o(Se[e].label),
    description: o(Se[e].description),
    "data-testid": t,
    children: ({ labelId: e, descriptionId: o }) =>
      (0, Y.jsx)(H, {
        trigger: (0, Y.jsx)(k, { label: i(n) }),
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
function Te() {
  let e = U((e) => e.ban),
    t = U((e) => e.consoles),
    { setBan: n, setConsoles: r } = U.getState();
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(X, { name: `Ban`, testId: z.clips.staffMockBan, checked: e, onChange: n }),
      (0, Y.jsx)(X, {
        name: `Consoles`,
        testId: z.clips.staffMockConsoles,
        checked: t,
        onChange: r,
      }),
    ],
  });
}
function Ee() {
  let { t: e } = V(`app`),
    t = I(),
    n = U((e) => e.stickers);
  return (0, Y.jsx)(we, {
    name: `Stickers`,
    testId: z.clips.staffMockStickers,
    value: n,
    options: be,
    label: (t) => e(`clips.staff.mockOption.${t}`),
    onSelect: (e) => {
      U.getState().setStickers(e), t.resetQueries({ queryKey: fe });
    },
  });
}
function De() {
  let { t: e } = V(`app`),
    t = U((e) => e.videoFailure);
  return (0, Y.jsx)(we, {
    name: `Video`,
    testId: z.clips.staffMockVideo,
    value: t,
    options: xe,
    label: (t) => e(`clips.staff.mockOption.${t}`),
    onSelect: U.getState().setVideoFailure,
  });
}
function Oe() {
  let { t: e } = V(`app`),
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
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(X, { name: `Clips`, testId: z.clips.staffMockClips, checked: t, onChange: u }),
      (0, Y.jsx)(X, {
        name: `ExpiryReminder`,
        testId: z.clips.staffMockExpiryReminder,
        checked: n,
        onChange: d,
      }),
      (0, Y.jsx)(X, {
        name: `ListLoading`,
        testId: z.clips.staffMockListLoading,
        checked: r,
        onChange: f,
      }),
      (0, Y.jsx)(X, {
        name: `PlayFailure`,
        testId: z.clips.staffMockPlayFailure,
        checked: i,
        onChange: p,
      }),
      (0, Y.jsx)(we, {
        name: `Latency`,
        testId: z.clips.staffMockLatency,
        value: a,
        options: ve,
        label: (t) => (t === 0 ? y(`off`) : e(`clips.staff.mockSeconds`, { count: t / 1e3 })),
        onSelect: m,
      }),
      (0, Y.jsx)(X, { name: `Offline`, testId: z.clips.staffMockOffline, checked: o, onChange: h }),
      (0, Y.jsx)(we, {
        name: `ListFailure`,
        testId: z.clips.staffMockListFailure,
        value: s,
        options: ye,
        label: y,
        onSelect: g,
      }),
      (0, Y.jsx)(X, {
        name: `NextPage`,
        testId: z.clips.staffMockNextPage,
        checked: c,
        onChange: _,
      }),
      (0, Y.jsx)(X, { name: `Actions`, testId: z.clips.staffMockActions, checked: l, onChange: v }),
      (0, Y.jsx)(De, {}),
      (0, Y.jsx)(Ee, {}),
      (0, Y.jsx)(Te, {}),
    ],
  });
}
var ke = { status: `xNpDmm-W` };
async function Ae() {
  let e = await W({ kind: `linkStatus` });
  if (e.kind !== `linkState`) throw Error(`postparty linkStatus answered ${e.kind}`);
  return e.result;
}
async function je() {
  let e = await W({ kind: `unlink` });
  if (e.kind !== `unlinked`) throw Error(`postparty unlink answered ${e.kind}`);
  return e.result;
}
async function Me() {
  let e = await W({ kind: `createTestClip` });
  if (e.kind !== `testClip`) throw Error(`postparty createTestClip answered ${e.kind}`);
  return e.result;
}
function Ne(e) {
  return e?.kind === `known` ? (e.linked ? `linked` : `notLinked`) : `unknown`;
}
function Pe() {
  let { status: e } = de(),
    t = e.data?.kind === `signedIn` ? e.data.accountId : null;
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      t !== null && (0, Y.jsx)(Fe, { accountId: t }),
      t !== null && (0, Y.jsx)(Ie, {}),
      t !== null && (0, Y.jsx)(Le, {}),
      (0, Y.jsx)(Oe, {}),
    ],
  });
}
function Fe({ accountId: e }) {
  let { t } = V(`app`),
    r = M({ queryKey: [...me, e], queryFn: Ae, refetchOnWindowFocus: !1 }),
    a = Ne(r.data);
  return (0, Y.jsx)(j, {
    id: `clips-link`,
    label: t(`clips.staff.linkLabel`),
    children: (0, Y.jsxs)(`div`, {
      className: ke.status,
      children: [
        (0, Y.jsx)(n, {
          as: `span`,
          "data-testid": z.clips.staffLinkStatus,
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
          "data-testid": z.clips.staffLinkRefresh,
          children: t(`clips.refresh`),
        }),
      ],
    }),
  });
}
function Ie() {
  let { t: e } = V(`app`),
    t = I(),
    [n, r] = (0, J.useState)(!1),
    a = oe({
      mutationFn: je,
      onSuccess: (e) => {
        (e.kind === `unlinked` || e.kind === `signedOut`) && r(!1),
          t.invalidateQueries({ queryKey: me });
      },
    });
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(j, {
        id: `clips-unlink`,
        label: e(`clips.staff.unlinkLabel`),
        description: e(`clips.staff.unlinkDescription`),
        children: (0, Y.jsx)(i, {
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
        (0, Y.jsx)(Re, {
          pending: a.isPending,
          outcome: a.isError ? `failed` : a.data?.kind,
          onCancel: () => r(!1),
          onConfirm: () => a.mutate(),
        }),
    ],
  });
}
function Le() {
  let { t: e } = V(`app`),
    t = I(),
    r = oe({
      mutationFn: Me,
      onSuccess: (e) => {
        e.kind === `requested` && t.invalidateQueries({ queryKey: pe });
      },
    }),
    a = r.isError ? `failed` : (r.data?.kind ?? `idle`);
  return (0, Y.jsx)(j, {
    id: `clips-test-clip`,
    label: e(`clips.staff.testClipLabel`),
    descriptionNode: (0, Y.jsx)(n, {
      as: `span`,
      variant: `ui-sm`,
      color: a === `notAllowed` || a === `failed` ? `critical` : `secondary`,
      role: `status`,
      "data-testid": z.clips.staffCreateTestClipOutcome,
      "data-outcome": a,
      children: e(`clips.staff.testClipOutcome.${a}`),
    }),
    children: (0, Y.jsx)(i, {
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
function Re({ pending: e, outcome: t, onCancel: r, onConfirm: a }) {
  let { t: s } = V(`app`);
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
          "data-testid": z.clips.staffUnlinkConfirm,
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
          "data-testid": z.clips.staffUnlinkOutcome,
          "data-outcome": t,
          children: s(
            t === `rateLimited` ? `clips.staff.unlinkRateLimited` : `clips.staff.unlinkFailed`,
          ),
        }),
    ],
  });
}
function ze() {
  return M({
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
function Be() {
  let { t: e, i18n: t } = V(`settings`),
    n = he(),
    { data: r } = te(),
    { data: a } = ne(),
    { data: o } = ze(),
    { data: s } = M({
      queryKey: [`eos-sdk-version`],
      queryFn: () => K(`get_eos_sdk_version`),
      staleTime: 1 / 0,
      gcTime: 1 / 0,
    }),
    { data: c } = M({
      queryKey: [`runtime-versions`],
      queryFn: () => K(`get_runtime_versions`),
      staleTime: 1 / 0,
      gcTime: 1 / 0,
    }),
    l = m((e) => e.mode),
    u = m((e) => e.targetVersion),
    d = m((e) => e.decision),
    [f, p] = (0, J.useState)(``),
    [h, g] = (0, J.useState)(``),
    [_, v] = (0, J.useState)(``),
    [y, x] = (0, J.useState)(``),
    [C, ee] = (0, J.useState)(``),
    [w, T] = (0, J.useState)(!1);
  (0, J.useEffect)(() => {
    let e = !1;
    return (
      (async () => {
        try {
          let [t, n] = await Promise.all([E(), S()]);
          e || (p(t), g(n));
        } catch (e) {
          R(
            `warn`,
            `Settings.BuildDetails.VersionLookupFailed`,
            `BuildDetails: failed to resolve version`,
            { ...N(e), context: { error: String(e) } },
          );
        }
        try {
          let t = await L(
            () => import(`./dist-js-TzyQPz2t.js`).then((e) => e.t),
            __vite__mapDeps([0, 1, 2, 3]),
          );
          if (e) return;
          v(`${t.platform()}-${t.arch()}`);
          let [n, r] = await Promise.all([
            Promise.resolve(t.version()),
            Promise.resolve(t.locale()),
          ]);
          e || (x(n), ee(r ?? ``));
        } catch (e) {
          R(
            `warn`,
            `Settings.BuildDetails.PlatformLookupFailed`,
            `BuildDetails: failed to resolve platform`,
            { ...N(e), context: { error: String(e) } },
          );
        }
      })(),
      () => {
        e = !0;
      }
    );
  }, []),
    (0, J.useEffect)(() => {
      if (!w) return;
      let e = setTimeout(() => T(!1), 1500);
      return () => clearTimeout(e);
    }, [w]);
  let re = r ? `${r.value} (${r.source})` : `—`,
    ie = u ? `${l} → ${u}` : l,
    D = c?.overlayOwner ? `${c.overlayVersion ?? `—`} (${c.overlayOwner})` : `—`,
    O = C ? `${t.language} (OS: ${C})` : t.language,
    k = [
      [e(`developer.buildDetails.version`), f || `—`],
      [e(`developer.buildDetails.buildType`), n],
      [e(`developer.buildDetails.launcherPath`), o || `—`],
      [e(`developer.buildDetails.environment`), re],
      [e(`developer.buildDetails.releaseChannel`), a ?? `—`],
      [e(`developer.buildDetails.selfUpdate`), ie],
      [e(`developer.buildDetails.decision`), d],
      [e(`developer.buildDetails.platform`), _ || `—`],
      [e(`developer.buildDetails.osVersion`), y || `—`],
      [e(`developer.buildDetails.tauriVersion`), h || `—`],
      [e(`developer.buildDetails.webviewVersion`), c?.webview || `—`],
      [e(`developer.buildDetails.eosSdkVersion`), s || `—`],
      [e(`developer.buildDetails.overlay`), D],
      [e(`developer.buildDetails.locale`), O],
    ],
    A = async () => {
      let e = k
        .map(([e, t]) => `${e}: ${t}`)
        .join(`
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
            { ...N(e), context: { error: String(e) } },
          );
        }
    };
  return (0, Y.jsxs)(`div`, {
    className: Z.body,
    children: [
      (0, Y.jsx)(`dl`, {
        className: Z.grid,
        children: k.map(([e, t]) =>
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
        onClick: () => void A(),
        children: e(w ? `developer.buildDetails.copied` : `developer.buildDetails.copy`),
      }),
    ],
  });
}
var Ve = { disclosure: `hxsBPzYO`, chevron: `_0a6S4pbj`, chevronOpen: `gvcvOVeL` };
function He({ label: e, children: t, id: n, defaultOpen: r = !1, "data-testid": i }) {
  let a = ee((e) => n !== void 0 && e.target === n),
    [o, s] = (0, J.useState)(r || a);
  (0, J.useEffect)(() => {
    a && s(!0);
  }, [a]);
  let c = (0, J.useId)();
  return (0, Y.jsxs)(`div`, {
    className: Ve.disclosure,
    id: n,
    children: [
      (0, Y.jsx)(j, {
        as: `button`,
        type: `button`,
        label: e,
        "aria-expanded": o,
        "aria-controls": c,
        onClick: () => s((e) => !e),
        "data-testid": i,
        children: (0, Y.jsx)(ge, {
          width: 24,
          height: 24,
          className: [Ve.chevron, o ? Ve.chevronOpen : ``].filter(Boolean).join(` `),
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
  Ue = [
    { minutes: 60, tier: `slow` },
    { minutes: 20, tier: `normal` },
    { minutes: 5, tier: `fast` },
    { minutes: 1, tier: `turbo` },
  ];
function We(e) {
  return Ue.find((t) => t.minutes === e) ?? null;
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
function Ge({ state: e, onClose: t }) {
  let { t: n } = V(`settings`),
    { t: r } = V(`errors`);
  return (0, Y.jsx)(o, {
    isOpen: !0,
    onClose: t,
    title: n(`developer.installCheck.modalTitle`),
    size: `lg`,
    bodyScroll: !0,
    "data-testid": z.settingsPage.installCheckModal,
    footer: (0, Y.jsx)(l, {
      children: (0, Y.jsx)(i, {
        type: `button`,
        variant: `primary`,
        onClick: t,
        "data-testid": z.settingsPage.installCheckClose,
        children: n(`developer.installCheck.close`),
      }),
    }),
    children:
      e.kind === `failed`
        ? (0, Y.jsx)(Ke, {
            testId: z.settingsPage.installCheckFailed,
            title: n(`developer.installCheck.failedTitle`),
            body: P(e.error, r),
          })
        : e.result.status === `busy`
          ? (0, Y.jsx)(Ke, {
              testId: z.settingsPage.installCheckBusy,
              title: n(`developer.installCheck.refusedTitle`),
              body: n(`developer.installCheck.refusedBody`),
            })
          : e.result.status === `clean`
            ? (0, Y.jsx)(Ke, {
                testId: z.settingsPage.installCheckAllClear,
                title: n(`developer.installCheck.allClearTitle`),
                body: n(`developer.installCheck.allClearBody`),
              })
            : (0, Y.jsx)(qe, { result: e.result }),
  });
}
function Ke({ testId: e, title: t, body: r }) {
  return (0, Y.jsxs)(`div`, {
    className: $.message,
    "data-testid": e,
    children: [
      (0, Y.jsx)(n, { as: `p`, variant: `heading-sm`, className: $.title, children: t }),
      (0, Y.jsx)(n, { as: `p`, variant: `body-md`, color: `secondary`, children: r }),
    ],
  });
}
function qe({ result: e }) {
  return (0, Y.jsxs)(`div`, {
    className: $.sections,
    children: [
      (0, Y.jsx)(Ye, { findings: e.findings }),
      e.gamesToRepair.length > 0 && (0, Y.jsx)(Xe, { games: e.gamesToRepair }),
      (0, Y.jsx)(Ze, { result: e }),
    ],
  });
}
function Je({ children: e }) {
  return (0, Y.jsx)(n, { as: `h3`, variant: `heading-sm`, className: $.title, children: e });
}
function Ye({ findings: e }) {
  let { t } = V(`settings`);
  return (0, Y.jsxs)(`section`, {
    className: $.section,
    children: [
      (0, Y.jsx)(Je, { children: t(`developer.installCheck.problemsTitle`) }),
      (0, Y.jsx)(`ul`, {
        className: $.list,
        children: e.map((e, t) => (0, Y.jsx)(Qe, { finding: e }, t)),
      }),
    ],
  });
}
function Xe({ games: e }) {
  let { t } = V(`settings`);
  return (0, Y.jsxs)(`section`, {
    className: $.section,
    "data-testid": z.settingsPage.installCheckRepairList,
    children: [
      (0, Y.jsx)(Je, { children: t(`developer.installCheck.repairTitle`) }),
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
              "data-testid": z.settingsPage.installCheckRepairGame,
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
function Ze({ result: e }) {
  let { t } = V(`settings`),
    { t: r } = V(`errors`);
  return (0, Y.jsxs)(`section`, {
    className: $.section,
    children: [
      (0, Y.jsx)(Je, { children: t(`developer.installCheck.uploadTitle`) }),
      e.referenceCode
        ? (0, Y.jsxs)(Y.Fragment, {
            children: [
              (0, Y.jsx)(n, {
                as: `p`,
                variant: `body-md`,
                color: `secondary`,
                children: t(`developer.installCheck.uploadBody`),
              }),
              (0, Y.jsx)($e, { code: e.referenceCode }),
            ],
          })
        : (0, Y.jsx)(n, {
            as: `p`,
            variant: `body-md`,
            color: `critical`,
            "data-testid": z.settingsPage.installCheckUploadError,
            children: t(`developer.installCheck.uploadFailed`, { error: P(e.uploadError, r) }),
          }),
    ],
  });
}
function Qe({ finding: e }) {
  let { t } = V(`settings`),
    n = { subject: e.subject, artifactId: e.artifactId ?? ``, detail: e.detail ?? `` };
  return (0, Y.jsx)(`li`, {
    className: $.finding,
    "data-testid": z.settingsPage.installCheckFinding,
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
function $e({ code: e }) {
  let { t } = V(`settings`),
    [n, r] = (0, J.useState)(!1);
  return (0, Y.jsxs)(`div`, {
    className: $.codeRow,
    children: [
      (0, Y.jsx)(`code`, {
        className: $.code,
        "data-testid": z.settingsPage.installCheckCode,
        children: (0, Y.jsx)(b, { dir: `ltr`, children: D(e) }),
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
        "data-testid": z.settingsPage.installCheckCopy,
        children: t(n ? `developer.installCheck.copied` : `developer.installCheck.copy`),
      }),
    ],
  });
}
function et() {
  let { t: e, i18n: t } = V(`settings`),
    [n, r] = (0, J.useState)(!1),
    [a, o] = (0, J.useState)(null),
    s = async () => {
      r(!0);
      try {
        let e = await _e.runInstallCheck(t.language, w);
        e.status === `ok`
          ? o({ kind: `result`, result: e.data })
          : (R(`warn`, `Settings.Staff.InstallCheckFailed`, `install data check failed`, {
              ...N(e.error),
            }),
            o({ kind: `failed`, error: e.error }));
      } catch (e) {
        R(`warn`, `Settings.Staff.InstallCheckFailed`, `install data check failed`, { ...N(e) }),
          o({ kind: `failed`, error: e });
      } finally {
        r(!1);
      }
    };
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(j, {
        id: `install-check`,
        label: e(`developer.installCheck.title`),
        description: e(`developer.installCheck.description`),
        "data-testid": z.settingsPage.installCheckRow,
        children: (0, Y.jsx)(i, {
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
      a && (0, Y.jsx)(Ge, { state: a, onClose: () => o(null) }),
    ],
  });
}
var tt = `staff-cdn-mirrors`,
  nt = `default`;
function rt(e) {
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
function it(e) {
  if (!Array.isArray(e)) return [];
  let t = [];
  for (let n of e) {
    if (typeof n != `object` || !n) continue;
    let { label: e, origin: r } = n;
    if (typeof r != `string`) continue;
    let i = rt(r);
    i === null ||
      t.some((e) => e.origin === i) ||
      t.push({ origin: i, label: typeof e == `string` && e.trim() ? e : i });
  }
  return t.sort((e, t) => e.label.localeCompare(t.label));
}
function at() {
  let e = q(tt, []);
  return (0, J.useMemo)(() => it(e), [e]);
}
function ot() {
  let e = at(),
    { data: t } = G(),
    n = O(`preferredCdnOrigin`),
    r = t?.preferredCdnOrigin,
    i = r ? rt(r) : null;
  return {
    mirrors: e,
    selected: e.find((e) => e.origin === i)?.origin ?? `default`,
    select: (e) => void n.setValue(e === "default" ? null : e),
    disabled: !t,
  };
}
function st() {
  let { t: e } = V(`settings`),
    t = ot(),
    n = [
      {
        value: nt,
        label: e(`developer.preferredCdn.default`),
        testId: `${z.settingsPage.preferredCdnOption}-${nt}`,
      },
      ...t.mirrors.map((e) => ({
        value: e.origin,
        label: e.label,
        testId: `${z.settingsPage.preferredCdnOption}-${e.origin}`,
      })),
    ],
    r = n.find((e) => e.value === t.selected)?.label ?? ``;
  return (0, Y.jsx)(j, {
    id: `preferred-cdn`,
    label: e(`developer.preferredCdn.label`),
    description: e(`developer.preferredCdn.description`),
    "data-testid": z.settingsPage.preferredCdnDropdown,
    children: ({ labelId: e, descriptionId: i }) =>
      (0, Y.jsx)(H, {
        trigger: (0, Y.jsx)(k, { label: r }),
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
var ct = `dev-build-polling-tiers`,
  lt = { fast: 10, turbo: 2 };
function ut(e, t) {
  let n = (t) => {
    let n = e?.[t];
    return typeof n == `number` && Number.isFinite(n) && n > 0 ? n : lt[t];
  };
  return { normal: t, fast: n(`fast`), turbo: n(`turbo`) };
}
var dt = [`normal`, `fast`, `turbo`];
function ft() {
  return M({
    queryKey: [`social-overlay-defaults`],
    queryFn: () => K(`get_social_overlay_defaults`),
    staleTime: 1 / 0,
    gcTime: 1 / 0,
  });
}
var pt = `game-update-check-interval`,
  mt = `game-update-check-jitter`;
function ht() {
  let { t: e } = V(`settings`),
    t = I(),
    { data: n = null } = G(),
    r = y(),
    [i, a] = (0, J.useState)(null),
    [o, s] = (0, J.useState)(`idle`),
    [c, l] = (0, J.useState)(null),
    { data: d } = ft(),
    f = n?.socialOverlayUrl ?? ``,
    p = i ?? f,
    h = (0, J.useCallback)((e) => {
      a(e), s((e) => (e === `error` ? `idle` : e));
    }, []),
    _ = (0, J.useCallback)(async () => {
      let e = p.trim();
      s(`applying`), l(null);
      try {
        await K(`patch_settings`, { patch: { socialOverlayUrl: e === `` ? null : e } });
      } catch (e) {
        R(
          `warn`,
          `Settings.Staff.SocialOverlayUrlSaveFailed`,
          `Failed to set the social overlay URL`,
          { ...N(e), context: { error: e } },
        ),
          l(e && typeof e == `object` && `message` in e ? String(e.message) : null),
          s(`error`);
        return;
      }
      try {
        await T();
      } catch (e) {
        R(
          `warn`,
          `Settings.Staff.SocialOverlayRelaunchFailed`,
          `Failed to relaunch for the social overlay build`,
          { ...N(e), context: { error: e } },
        ),
          s(`idle`);
      }
    }, [p]),
    v = u(),
    b = v.value,
    S = q(pt, 20),
    C = q(mt, 1.5),
    ee = ut(q(ct, null), S),
    te = Number.isFinite(S) ? S : 20,
    ne = Number.isFinite(C) && C > 0 ? C : 0,
    w = Math.max(1, Math.round(te)),
    re = Math.max(w, Math.round(te * (1 + ne))),
    E = (t) =>
      t === `normal`
        ? e(`developer.buildPolling.options.normal`, { min: w, max: re })
        : e(`developer.buildPolling.options.${t}`, { minutes: ee[t] }),
    D = dt.map((e) => ({ value: e, label: E(e) })),
    O = E(n?.devBuildPollingTierChoice ?? `turbo`),
    k = m((e) => e.cdnBaseUrls),
    A = m((e) => e.currentVersion),
    j = x((e) => e.version),
    M = x((e) => e.status),
    ae = x((e) => e.errorKind),
    oe = x((e) => e.errorFileName),
    P = x((e) => e.lazy),
    F = x((e) => e.source),
    se = x((e) => e.buildinfoPath),
    ce = x((e) => ie(e.progress));
  (0, J.useEffect)(() => {
    let { source: e, status: t, setSource: n } = x.getState();
    e !== `version` && t !== `patching` && t !== `staged` && n(`version`);
  }, []);
  let z = F === `version` ? j.trim() : (se ?? ``),
    B = (0, J.useCallback)(async () => {
      if (!z || b === null) return;
      let e = x.getState();
      if (e.status === `patching`) return;
      let n = P ? `lazy` : `install`;
      e.start(F === `version` ? z : ``, n);
      try {
        let e = await g({
          source: F,
          target: z,
          mode: n,
          currentVersion: A,
          cdnBaseUrls: k,
          releaseChannel: b,
          queryClient: t,
        });
        if (e) {
          x.getState().finish(`error`, e.kind, e.fileName), gt(e.error);
          return;
        }
        if (n === `lazy`) {
          x.getState().finish(`staged`);
          return;
        }
        await T();
      } catch (e) {
        gt(e), x.getState().finish(`error`);
      }
    }, [z, F, P, k, A, b, t]),
    H = (0, J.useCallback)(async () => {
      try {
        let { open: t } = await L(
            async () => {
              let { open: e } = await import(`./dist-js-BTxg4n4W.js`);
              return { open: e };
            },
            __vite__mapDeps([4, 2, 1, 3]),
          ),
          n = await t({
            multiple: !1,
            filters: [{ name: e(`developer.patchBuildinfoFilter`), extensions: [`json`] }],
          });
        typeof n == `string` && n && x.getState().setBuildinfoPath(n);
      } catch (e) {
        R(`warn`, `Settings.Staff.PatchBundlePickFailed`, `Patch to tag file picker failed`, {
          ...N(e),
          context: { error: e },
        });
      }
    }, [e]),
    [U, de] = (0, J.useState)(`idle`),
    W = (0, J.useCallback)(async () => {
      de(`restarting`);
      try {
        await T();
      } catch (e) {
        R(`warn`, `Settings.Staff.RestartFailed`, `Restart failed`, {
          ...N(e),
          context: { error: e },
        }),
          de(`error`);
      }
    }, []),
    [fe, pe] = (0, J.useState)(() => le() === `rtl`),
    me = (0, J.useCallback)((e) => {
      pe(e), ue(e ? `rtl` : null), window.location.reload();
    }, []),
    he = x((e) => e.setVersion),
    ge = x((e) => e.setLazy),
    _e = x((e) => e.setSource);
  return {
    environment: {
      label: r.label,
      options: r.options,
      onSelect: r.onSelect,
      disabled: r.disabled,
      locked: r.locked,
    },
    releaseChannel: {
      label: v.label,
      options: v.options,
      onSelect: v.onSelect,
      disabled: v.disabled,
      value: b,
    },
    buildPolling: { label: O, options: D },
    socialOverlay: {
      url: p,
      onUrlChange: h,
      run: _,
      status: o,
      errorMessage: c,
      placeholder: d?.suggestedUrl ?? ``,
      disabled: n === null || o === `applying` || p.trim() === f.trim(),
    },
    patch: {
      version: j,
      onVersionChange: he,
      run: B,
      status: M,
      errorKind: ae,
      errorFileName: oe,
      percent: M === `patching` ? ce : null,
      lazy: P,
      onLazyChange: ge,
      source: F,
      onSourceChange: _e,
      buildinfoPath: se,
      browse: H,
      disabled: !z || M === `patching` || b === null,
      switchesToManual: b !== null && b !== `manual`,
    },
    restart: { run: W, status: U, disabled: U === `restarting` },
    forceRtl: { enabled: fe, onChange: me },
  };
}
function gt(e) {
  R(`warn`, `Settings.Staff.PatchToTagFailed`, `Patch to tag failed`, {
    ...N(e),
    context: { error: e },
  });
}
var _t = [`egsZeroTrustStatus`],
  vt = 3e5;
function yt(e) {
  return K(`egs_zero_trust`, { action: e });
}
function bt() {
  let { data: e } = G(),
    t = e?.egsZeroTrust ?? !1;
  return M({
    queryKey: [..._t, t],
    queryFn: async () => (await yt({ kind: `status` })).status,
    enabled: t,
    refetchInterval: t ? vt : !1,
  });
}
function xt(e, t = Date.now()) {
  let n = e?.enabled && e.audMatchesEnv !== !1 ? e.tokenExpiresAt : null;
  return n != null && n > t;
}
function St() {
  let { t: e, i18n: t } = V(`settings`),
    n = I(),
    { data: r = null } = G(),
    i = O(`egsZeroTrust`),
    { data: a } = bt(),
    o = r?.egsZeroTrust ?? !1,
    [s, c] = (0, J.useState)(`idle`),
    [l, u] = (0, J.useState)(``),
    [d, f] = (0, J.useState)(`idle`),
    [p, m] = (0, J.useState)(null),
    h = (0, J.useCallback)(() => n.invalidateQueries({ queryKey: _t }), [n]),
    g = (0, J.useCallback)(async () => {
      c(`busy`);
      try {
        let e = (await yt({ kind: `signIn` })).signIn;
        c(e === `cancelled` ? `cancelled` : e === `timedOut` ? `timedOut` : `idle`);
      } catch (e) {
        R(`warn`, `Settings.Staff.EgsV2SignInFailed`, `EGS Zero Trust sign-in failed`, {
          ...N(e),
          context: { error: e },
        }),
          c(`error`);
      } finally {
        h();
      }
    }, [h]),
    _ = (0, J.useCallback)(async () => {
      try {
        return !xt((await yt({ kind: `status` })).status);
      } catch (e) {
        return (
          R(
            `warn`,
            `Settings.Staff.EgsV2StatusReadFailed`,
            `EGS Zero Trust status read failed; not signing in`,
            { ...N(e) },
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
        let e = await yt({ kind: `applyToken`, paste: l });
        if (e.tokenRejected !== null) {
          m(e.tokenRejected), f(`error`);
          return;
        }
        u(``), f(`idle`);
      } catch (e) {
        R(`warn`, `Settings.Staff.EgsV2TokenApplyFailed`, `EGS Zero Trust token was not applied`, {
          ...N(e),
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
          await K(`open_url`, { url: `https://${a.storeHost}/zerotrust` });
        } catch (e) {
          R(
            `warn`,
            `Settings.Staff.EgsV2OpenInBrowserFailed`,
            `failed to open the Zero Trust page`,
            { ...N(e) },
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
  Et = [`stable`, `stage`, `canary`, `manual`];
function Dt({ onViewLdFlags: e, onViewAdvancedPerformance: o, onViewV1Migration: l }) {
  let { t: u } = V([`settings`, `app`]),
    { data: d = null } = G(),
    m = ht(),
    h = f(),
    g = St(),
    y = at().length > 0,
    b = kt(),
    x = b.profile,
    S = re(),
    te = C(),
    ne = se(),
    w = O(`devBuildPollingTierChoice`),
    T = O(`externalRescanIntervalMinutes`),
    ie = O(`retryCanceledUpdates`),
    E = O(`autoUpdateInactiveTitles`),
    D = O(`showBuildBadges`),
    M = O(`showPerformanceOverlay`),
    N = O(`showLogConsole`),
    oe = ae(),
    P = O(`showDownloadDebugInfo`),
    F = O(`hideSocialPanel`),
    I = O(`fabStyleOverrides`),
    { rebuildWebview: ce } = _(),
    L = d === null,
    R = v(),
    B = (e) => {
      let t = We(e);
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
    "data-testid": z.settingsPage.egStaffSection,
    children: [
      (0, Y.jsxs)(A, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.build`),
        children: [
          (0, Y.jsx)(He, {
            id: `build-details`,
            label: u(`settings:sections.developerBuild`),
            children: (0, Y.jsx)(`div`, {
              className: Q.buildDetails,
              children: (0, Y.jsx)(Be, {}),
            }),
          }),
          R &&
            (0, Y.jsx)(He, {
              id: `clips-staff`,
              label: u(`app:clips.staff.heading`),
              "data-testid": z.clips.staffSection,
              children: (0, Y.jsx)(Pe, {}),
            }),
          (0, Y.jsx)(j, {
            id: `environment`,
            label: u(`settings:developer.environment`),
            children: ({ labelId: e }) =>
              (0, Y.jsx)(H, {
                trigger: (0, Y.jsx)(k, { label: m.environment.label }),
                items: m.environment.options,
                onSelect: m.environment.onSelect,
                matchTriggerWidth: !0,
                disabled: m.environment.disabled,
                "aria-labelledby": e,
              }),
          }),
          (0, Y.jsx)(j, {
            id: `release-channel`,
            label: u(`settings:releaseChannel.heading`),
            info: (0, Y.jsx)(At, {}),
            "data-testid": z.settingsPage.releaseChannelDropdown,
            children: ({ labelId: e }) =>
              (0, Y.jsx)(H, {
                trigger: (0, Y.jsx)(k, { label: m.releaseChannel.label }),
                items: m.releaseChannel.options,
                onSelect: m.releaseChannel.onSelect,
                matchTriggerWidth: !0,
                disabled: m.releaseChannel.disabled,
                "aria-labelledby": e,
              }),
          }),
          (0, Y.jsx)(j, {
            id: `patch-version`,
            layout: `stacked`,
            label: u(`settings:developer.patchToTag`),
            description: m.patch.switchesToManual
              ? u(`settings:developer.patchSwitchesToManual`)
              : void 0,
            children: ({ labelId: e }) =>
              (0, Y.jsxs)(`div`, {
                className: Q.stackedField,
                children: [
                  (0, Y.jsx)(t, {
                    label: u(`settings:developer.patchSource.label`),
                    options: Tt.map((e) => ({
                      value: e,
                      label: u(`settings:developer.patchSource.${e}`),
                      testId: `${z.settingsPage.patchSource}-${e}`,
                    })),
                    value: m.patch.source,
                    onChange: (e) => m.patch.onSourceChange(e),
                    disabled: m.patch.status === `patching`,
                    "data-testid": z.settingsPage.patchSource,
                  }),
                  (0, Y.jsxs)(`div`, {
                    className: Q.stackedFieldControls,
                    children: [
                      m.patch.source === `version`
                        ? (0, Y.jsx)(s, {
                            value: m.patch.version,
                            onChange: m.patch.onVersionChange,
                            dir: `ltr`,
                            spellCheck: !1,
                            placeholder: u(`settings:developer.patchPlaceholder`),
                            disabled: m.patch.status === `patching`,
                            "aria-labelledby": e,
                            className: Q.stackedInput,
                            "data-testid": z.settingsPage.patchVersionField,
                          })
                        : (0, Y.jsxs)(Y.Fragment, {
                            children: [
                              (0, Y.jsx)(s, {
                                value: m.patch.buildinfoPath ?? ``,
                                onChange: () => {},
                                readOnly: !0,
                                dir: `ltr`,
                                placeholder: u(`settings:developer.patchLocalPlaceholder`),
                                disabled: m.patch.status === `patching`,
                                "aria-labelledby": e,
                                className: Q.stackedInput,
                                "data-testid": z.settingsPage.patchBuildinfoPathField,
                              }),
                              (0, Y.jsx)(i, {
                                variant: `secondary`,
                                size: `md`,
                                "data-testid": z.settingsPage.patchBrowseButton,
                                onClick: () => void m.patch.browse(),
                                disabled: m.patch.status === `patching`,
                                children: u(`settings:developer.patchBrowse`),
                              }),
                            ],
                          }),
                      (0, Y.jsx)(i, {
                        variant: `secondary`,
                        size: `md`,
                        "data-testid": z.settingsPage.patchButton,
                        onClick: () => void m.patch.run(),
                        disabled: m.patch.disabled,
                        loading: m.patch.status === `patching`,
                        children: u(`settings:developer.patch`),
                      }),
                    ],
                  }),
                  (0, Y.jsx)(r, {
                    checked: m.patch.lazy,
                    onClick: () => m.patch.onLazyChange(!m.patch.lazy),
                    label: u(`settings:developer.patchLazy`),
                    buttonProps: { disabled: m.patch.status === `patching` },
                    "data-testid": z.settingsPage.patchLazyCheckbox,
                  }),
                  m.patch.percent !== null &&
                    (0, Y.jsx)(n, {
                      as: `p`,
                      variant: `ui-sm`,
                      "data-testid": z.settingsPage.patchProgress,
                      children: u(`settings:developer.patchDownloading`, {
                        percent: h(m.patch.percent),
                      }),
                    }),
                  m.patch.status === `staged` &&
                    (0, Y.jsx)(n, {
                      as: `p`,
                      variant: `ui-sm`,
                      role: `status`,
                      "data-testid": z.settingsPage.patchLazyStaged,
                      children: u(
                        m.patch.source === `localFile`
                          ? `settings:developer.patchLocalStaged`
                          : `settings:developer.patchLazyStaged`,
                        { label: u(`app:update.restartToUpdate`) },
                      ),
                    }),
                  m.patch.status === `error` &&
                    (0, Y.jsx)(n, {
                      as: `p`,
                      variant: `ui-sm`,
                      color: `critical`,
                      role: `alert`,
                      "data-testid": z.settingsPage.patchError,
                      "data-error-kind": m.patch.errorKind,
                      children: u(`settings:developer.patchError.${m.patch.errorKind}`, {
                        fileName: m.patch.errorFileName,
                      }),
                    }),
                ],
              }),
          }),
          (0, Y.jsx)(j, {
            id: `show-build-badges`,
            label: u(`settings:developer.showBuildBadges`),
            description: u(`settings:developer.showBuildBadgesDescription`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, Y.jsx)(c, {
                size: `lg`,
                checked: d?.showBuildBadges ?? !0,
                onChange: (e) => void D.setValue(e),
                disabled: L,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, Y.jsx)(j, {
            id: `whats-new-popup`,
            label: u(`settings:developer.whatsNewPopup.label`),
            description: u(`settings:developer.whatsNewPopup.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, Y.jsx)(i, {
                variant: `secondary`,
                size: `md`,
                "data-testid": z.settingsPage.showWhatsNewPopup,
                onClick: () => {
                  ee.getState().close(), p.getState().openStartupPreview();
                },
                "aria-labelledby": e,
                "aria-describedby": t,
                children: u(`settings:developer.show`),
              }),
          }),
        ],
      }),
      (0, Y.jsxs)(A, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.downloads`),
        children: [
          y && (0, Y.jsx)(st, {}),
          (0, Y.jsx)(j, {
            id: `retry-canceled-updates`,
            label: u(`settings:developer.retryCanceledUpdates.label`),
            description: u(`settings:developer.retryCanceledUpdates.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, Y.jsx)(c, {
                size: `lg`,
                checked: d?.retryCanceledUpdates ?? !1,
                onChange: (e) => void ie.setValue(e),
                disabled: L,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, Y.jsx)(j, {
            id: `auto-update-inactive-titles`,
            label: u(`settings:developer.autoUpdateInactiveTitles.label`),
            description: u(`settings:developer.autoUpdateInactiveTitles.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, Y.jsx)(c, {
                size: `lg`,
                checked: d?.autoUpdateInactiveTitles ?? !1,
                onChange: (e) => void E.setValue(e),
                disabled: L,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, Y.jsx)(j, {
            id: `build-polling`,
            label: u(`settings:developer.buildPolling.label`),
            description: u(`settings:developer.buildPolling.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, Y.jsx)(H, {
                trigger: (0, Y.jsx)(k, { label: m.buildPolling.label }),
                items: m.buildPolling.options,
                onSelect: (e) => void w.setValue(e),
                matchTriggerWidth: !0,
                disabled: L,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, Y.jsx)(j, {
            id: `external-rescan-interval`,
            label: u(`settings:developer.externalRescan.label`),
            description: u(`settings:developer.externalRescan.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, Y.jsx)(H, {
                trigger: (0, Y.jsx)(k, { label: B(d?.externalRescanIntervalMinutes ?? 20) }),
                items: Ue.map(({ minutes: e }) => ({ value: String(e), label: B(e) })),
                onSelect: (e) => void T.setValue(Number(e)),
                matchTriggerWidth: !0,
                disabled: L,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, Y.jsx)(j, {
            id: `download-debug-info`,
            label: u(`settings:developer.showDownloadDebugInfo`),
            "data-testid": z.settingsPage.showDownloadDebugInfoToggle,
            children: ({ labelId: e }) =>
              (0, Y.jsx)(c, {
                size: `lg`,
                checked: d?.showDownloadDebugInfo ?? !1,
                onChange: (e) => void P.setValue(e),
                disabled: L,
                "aria-labelledby": e,
              }),
          }),
        ],
      }),
      (0, Y.jsxs)(A, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.storeAndFab`),
        children: [
          (0, Y.jsx)(j, {
            id: `egs-zero-trust`,
            label: u(`settings:developer.egsZeroTrust.label`),
            description: u(`settings:developer.egsZeroTrust.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, Y.jsx)(c, {
                size: `lg`,
                checked: g.enabled,
                onChange: (e) => void g.setEnabled(e),
                disabled: g.disabled,
                loading: g.signIn.status === `busy`,
                "aria-labelledby": e,
                "aria-describedby": t,
                "data-testid": z.settingsPage.egsZeroTrustToggle,
              }),
          }),
          g.enabled &&
            (0, Y.jsx)(j, {
              id: `egs-zero-trust-sign-in`,
              label: u(`settings:developer.egsZeroTrust.signIn.label`),
              descriptionNode: (0, Y.jsx)(Ot, { zeroTrust: g }),
              children: ({ labelId: e, descriptionId: t }) =>
                (0, Y.jsx)(i, {
                  variant: `secondary`,
                  size: `md`,
                  onClick: () => void g.signIn.run(),
                  disabled: g.signIn.status === `busy`,
                  loading: g.signIn.status === `busy`,
                  "aria-describedby": [e, t].filter(Boolean).join(` `),
                  "data-testid": z.settingsPage.egsZeroTrustSignInButton,
                  children: u(`settings:developer.egsZeroTrust.signIn.action`),
                }),
            }),
          g.enabled &&
            (0, Y.jsx)(He, {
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
                        value: g.paste.value,
                        onChange: g.paste.onChange,
                        dir: `ltr`,
                        spellCheck: !1,
                        placeholder: u(`settings:developer.egsZeroTrust.paste.placeholder`),
                        disabled: g.paste.status === `applying`,
                        "aria-label": u(`settings:developer.egsZeroTrust.paste.label`),
                        className: Q.stackedInput,
                        "data-testid": z.settingsPage.egsZeroTrustPasteField,
                      }),
                      (0, Y.jsx)(i, {
                        variant: `secondary`,
                        size: `md`,
                        onClick: () => void g.paste.run(),
                        disabled: g.paste.disabled,
                        loading: g.paste.status === `applying`,
                        "data-testid": z.settingsPage.egsZeroTrustPasteApplyButton,
                        children: u(`settings:developer.egsZeroTrust.paste.apply`),
                      }),
                      (0, Y.jsx)(i, {
                        variant: `secondary`,
                        size: `md`,
                        onClick: () => void g.paste.openInBrowser(),
                        disabled: !g.paste.canOpenInBrowser,
                        "data-testid": z.settingsPage.egsZeroTrustOpenInBrowserButton,
                        children: u(`settings:developer.egsZeroTrust.paste.openInBrowser`),
                      }),
                    ],
                  }),
                  g.paste.status === `error` &&
                    (0, Y.jsx)(n, {
                      as: `p`,
                      variant: `ui-sm`,
                      color: `critical`,
                      role: `alert`,
                      children:
                        g.paste.errorMessage ?? u(`settings:developer.egsZeroTrust.paste.error`),
                    }),
                ],
              }),
            }),
          (0, Y.jsx)(j, {
            id: `fab-style-overrides`,
            label: u(`settings:developer.fabStyleOverrides`),
            description: u(`settings:developer.fabStyleOverridesDescription`),
            "data-testid": z.settingsPage.fabStyleOverridesToggle,
            children: ({ labelId: e }) =>
              (0, Y.jsx)(c, {
                size: `lg`,
                checked: d?.fabStyleOverrides ?? !0,
                onChange: (e) =>
                  void I.setValue(e).then((e) => {
                    e && ce();
                  }),
                disabled: L,
                "aria-labelledby": e,
              }),
          }),
        ],
      }),
      (0, Y.jsxs)(A, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.social`),
        children: [
          (0, Y.jsx)(j, {
            id: `hide-social-panel`,
            label: u(`settings:developer.hideSocialPanel`),
            description: u(`settings:developer.hideSocialPanelDescription`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, Y.jsx)(c, {
                size: `lg`,
                checked: d?.hideSocialPanel ?? !1,
                onChange: (e) => void F.setValue(e),
                disabled: L,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, Y.jsx)(j, {
            id: `social-overlay-build`,
            layout: `stacked`,
            label: u(`settings:developer.socialOverlay.build`),
            description: u(`settings:developer.socialOverlay.description`),
            "data-testid": z.settingsPage.socialOverlayUrlField,
            children: ({ labelId: e, descriptionId: t }) =>
              (0, Y.jsxs)(`div`, {
                className: Q.stackedField,
                children: [
                  (0, Y.jsxs)(`div`, {
                    className: Q.stackedFieldControls,
                    children: [
                      (0, Y.jsx)(s, {
                        value: m.socialOverlay.url,
                        onChange: m.socialOverlay.onUrlChange,
                        dir: `ltr`,
                        spellCheck: !1,
                        placeholder: m.socialOverlay.placeholder,
                        disabled: m.socialOverlay.status === `applying`,
                        "aria-labelledby": e,
                        "aria-describedby": t,
                        className: Q.stackedInput,
                      }),
                      (0, Y.jsx)(i, {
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
                    (0, Y.jsx)(n, {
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
      (x !== null || ne) &&
        (0, Y.jsxs)(A, {
          headingStyle: `heading`,
          heading: u(`settings:developer.groups.performance`),
          children: [
            x !== null &&
              b.hasPresets &&
              (0, Y.jsx)(j, {
                id: `performance`,
                label: u(`settings:performanceProfile.preset.heading`),
                info: (0, Y.jsx)(jt, {}),
                "data-testid": z.settingsPage.perfProfilePresetDropdown,
                children: ({ labelId: e }) =>
                  (0, Y.jsx)(H, {
                    trigger: (0, Y.jsx)(k, {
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
              (0, Y.jsx)(j, {
                id: `advanced-performance`,
                label: u(`settings:performanceProfile.advancedOptions.label`),
                description: u(`settings:performanceProfile.advancedOptions.description`),
                children: ({ labelId: e }) =>
                  (0, Y.jsx)(i, {
                    variant: `secondary`,
                    size: `md`,
                    onClick: o,
                    "aria-describedby": e,
                    "data-testid": z.settingsPage.perfProfileAdvancedOptionsButton,
                    children: u(`settings:developer.view`),
                  }),
              }),
            x !== null &&
              !b.hasPresets &&
              (0, Y.jsx)(j, {
                id: `unload-store-and-fab`,
                label: u(`settings:performanceProfile.unloadAfter.label`),
                "data-testid": z.settingsPage.perfProfileUnloadAfterDropdown,
                children: ({ labelId: e }) =>
                  (0, Y.jsx)(H, {
                    trigger: (0, Y.jsx)(k, {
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
              (0, Y.jsx)(j, {
                id: `preload-store`,
                label: u(`settings:performanceProfile.preloadStore.label`),
                "data-testid": z.settingsPage.perfProfilePreloadStoreToggle,
                children: ({ labelId: e }) =>
                  (0, Y.jsx)(c, {
                    size: `lg`,
                    checked: x.effectivePending.prewarmStore,
                    onChange: (e) => void x.setLiveFlag(`prewarmStore`, e),
                    "aria-labelledby": e,
                  }),
              }),
            ne &&
              (0, Y.jsx)(j, {
                id: `show-performance-overlay`,
                label: u(`settings:developer.showPerformanceOverlay`),
                "data-testid": z.settingsPage.showPerformanceOverlayToggle,
                children: ({ labelId: e }) =>
                  (0, Y.jsx)(c, {
                    size: `lg`,
                    checked: d?.showPerformanceOverlay ?? !1,
                    onChange: (e) => void M.setValue(e),
                    disabled: L,
                    "aria-labelledby": e,
                  }),
              }),
          ],
        }),
      (0, Y.jsxs)(A, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.diagnostics`),
        children: [
          oe &&
            (0, Y.jsx)(j, {
              id: `show-log-console`,
              label: u(`settings:developer.showLogConsole`),
              description: u(`settings:developer.showLogConsoleDescription`),
              "data-testid": z.settingsPage.showLogConsoleToggle,
              children: ({ labelId: e }) =>
                (0, Y.jsx)(c, {
                  size: `lg`,
                  checked: d?.showLogConsole ?? !1,
                  onChange: (e) => void N.setValue(e),
                  disabled: L,
                  "aria-labelledby": e,
                }),
            }),
          (0, Y.jsx)(j, {
            id: `force-rtl`,
            label: u(`settings:developer.forceRtl`),
            description: u(`settings:developer.forceRtlDescription`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, Y.jsx)(c, {
                size: `lg`,
                checked: m.forceRtl.enabled,
                onChange: (e) => m.forceRtl.onChange(e),
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          S.active && te && (0, Y.jsx)(et, {}),
          (0, Y.jsx)(j, {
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
      (0, Y.jsxs)(A, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.tools`),
        children: [
          (0, Y.jsx)(j, {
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
          (0, Y.jsx)(j, {
            id: `restart-launcher`,
            label: u(`settings:developer.restart.label`),
            description:
              m.restart.status === `error` ? void 0 : u(`settings:developer.restart.description`),
            descriptionNode:
              m.restart.status === `error`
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
function Ot({ zeroTrust: e }) {
  let { t } = V(`settings`),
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
        "data-testid": z.settingsPage.egsZeroTrustStatus,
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
function kt() {
  let { t: e } = V(`settings`),
    { data: t } = G(),
    n = d(t ?? null),
    r = F(),
    i = r === null || r === `Windows`;
  return {
    profile: n,
    presetItems: (0, J.useMemo)(
      () =>
        wt.map((t) => ({
          label: e(`performanceProfile.preset.${t}.label`),
          value: t,
          testId: z.settingsPage.perfProfilePreset(t),
        })),
      [e],
    ),
    unloadItems: (0, J.useMemo)(
      () =>
        h.map((t) => ({
          label: e(`performanceProfile.unloadAfter.options.${t}`),
          value: t,
          testId: z.settingsPage.perfProfileUnloadAfterOption(t),
        })),
      [e],
    ),
    hasPresets: i,
  };
}
function At() {
  let { t: e } = V(`settings`);
  return (0, Y.jsx)(`ul`, {
    className: Q.infoList,
    children: Et.map((t) =>
      (0, Y.jsx)(`li`, { children: e(`releaseChannel.channelLines.${t}`) }, t),
    ),
  });
}
function jt() {
  let { t: e } = V(`settings`);
  return (0, Y.jsx)(`ul`, {
    className: Q.infoList,
    children: wt.map((t) =>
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
export { Dt as default };
//# sourceMappingURL=settingsPaneEgStaff.js.map
