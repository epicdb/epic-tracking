const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/dist-js-DI1cNxG7.js",
      "assets/rolldown-runtime.js",
      "assets/global.js",
      "assets/global.css",
      "assets/dist-js-lxlCytvP.js",
    ]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import { E as t, L as n, M as r, N as i, R as a, b as o, d as s, h as c, j as l } from "./eds.js";
import {
  Hr as u,
  Ir as d,
  Mr as f,
  Rr as p,
  Ur as m,
  X as h,
  Yn as g,
  ai as _,
  dr as v,
  ei as y,
  gi as b,
  hi as x,
  jr as S,
  ni as C,
  nt as ee,
  oi as te,
  ri as w,
  si as T,
  ti as E,
  tt as D,
  ui as ne,
  ur as O,
  yi as re,
} from "./main.js";
import { a as k, i as A, n as j, r as M } from "./SettingsModal.js";
import {
  B as N,
  G as ie,
  Lt as P,
  X as ae,
  Z as oe,
  et as F,
  ft as I,
  tt as L,
} from "./notificationStore.js";
import { C as se, S as R, l as z, n as B, o as ce } from "./global.js";
import { B as V, F as H, R as le, r as U } from "./EdsViewModeSelect.js";
import { a as W, n as ue, t as de } from "./usePostpartyAuth.js";
import { a as fe, n as pe, r as me } from "./clipsQueryKeys.js";
import { Y as G } from "./useLaunchArgsPreview.js";
import { t as he } from "./useBuildBranch.js";
import { n as K } from "./ipc.js";
import { It as ge } from "./icons.js";
import { n as _e } from "./bindings.js";
import { t as ve } from "./useFeatureFlag.js";
var q = e(se(), 1),
  J = R(),
  ye = [0, 1e3, 3e3, 1e4],
  be = [`off`, `unavailable`, `forbidden`],
  xe = [`off`, `empty`, `failed`, `custom`],
  Se = [`off`, `download`, `render`, `write`, `unsupported`],
  Ce = {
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
  we = (e) => `clips-mock-${e.replace(/[A-Z]/g, (e, t) => (t ? `-` : ``) + e.toLowerCase())}`;
function Y({ name: e, testId: t, checked: n, onChange: r }) {
  let { t: i } = V(`app`);
  return (0, J.jsx)(M, {
    id: we(e),
    label: i(Ce[e].label),
    description: i(Ce[e].description),
    children: ({ labelId: e, descriptionId: i }) =>
      (0, J.jsx)(c, {
        size: `lg`,
        checked: n,
        onChange: r,
        "aria-labelledby": e,
        "aria-describedby": i,
        "data-testid": t,
      }),
  });
}
function X({ name: e, testId: t, value: n, options: r, label: i, onSelect: a }) {
  let { t: o } = V(`app`);
  return (0, J.jsx)(M, {
    id: we(e),
    label: o(Ce[e].label),
    description: o(Ce[e].description),
    "data-testid": t,
    children: ({ labelId: e, descriptionId: o }) =>
      (0, J.jsx)(U, {
        trigger: (0, J.jsx)(A, { label: i(n) }),
        triggerDataValue: String(n),
        matchTriggerWidth: !0,
        items: r.map((e) => ({
          value: String(e),
          label: i(e),
          testId: B.clips.staffMockOption(t, String(e)),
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
  let e = W((e) => e.ban),
    t = W((e) => e.consoles),
    { setBan: n, setConsoles: r } = W.getState();
  return (0, J.jsxs)(J.Fragment, {
    children: [
      (0, J.jsx)(Y, { name: `Ban`, testId: B.clips.staffMockBan, checked: e, onChange: n }),
      (0, J.jsx)(Y, {
        name: `Consoles`,
        testId: B.clips.staffMockConsoles,
        checked: t,
        onChange: r,
      }),
    ],
  });
}
function Ee() {
  let { t: e } = V(`app`),
    t = I(),
    n = W((e) => e.stickers);
  return (0, J.jsx)(X, {
    name: `Stickers`,
    testId: B.clips.staffMockStickers,
    value: n,
    options: xe,
    label: (t) => e(`clips.staff.mockOption.${t}`),
    onSelect: (e) => {
      W.getState().setStickers(e), t.resetQueries({ queryKey: fe });
    },
  });
}
function De() {
  let { t: e } = V(`app`),
    t = W((e) => e.videoFailure);
  return (0, J.jsx)(X, {
    name: `Video`,
    testId: B.clips.staffMockVideo,
    value: t,
    options: Se,
    label: (t) => e(`clips.staff.mockOption.${t}`),
    onSelect: W.getState().setVideoFailure,
  });
}
function Oe() {
  let { t: e } = V(`app`),
    t = W((e) => e.clips),
    n = W((e) => e.expiryReminder),
    r = W((e) => e.listLoading),
    i = W((e) => e.playFailure),
    a = W((e) => e.latencyMs),
    o = W((e) => e.offline),
    s = W((e) => e.listFailure),
    c = W((e) => e.nextPageFailure),
    l = W((e) => e.actionsFail),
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
    } = W.getState(),
    y = (t) => e(`clips.staff.mockOption.${t}`);
  return (0, J.jsxs)(J.Fragment, {
    children: [
      (0, J.jsx)(Y, { name: `Clips`, testId: B.clips.staffMockClips, checked: t, onChange: u }),
      (0, J.jsx)(Y, {
        name: `ExpiryReminder`,
        testId: B.clips.staffMockExpiryReminder,
        checked: n,
        onChange: d,
      }),
      (0, J.jsx)(Y, {
        name: `ListLoading`,
        testId: B.clips.staffMockListLoading,
        checked: r,
        onChange: f,
      }),
      (0, J.jsx)(Y, {
        name: `PlayFailure`,
        testId: B.clips.staffMockPlayFailure,
        checked: i,
        onChange: p,
      }),
      (0, J.jsx)(X, {
        name: `Latency`,
        testId: B.clips.staffMockLatency,
        value: a,
        options: ye,
        label: (t) => (t === 0 ? y(`off`) : e(`clips.staff.mockSeconds`, { count: t / 1e3 })),
        onSelect: m,
      }),
      (0, J.jsx)(Y, { name: `Offline`, testId: B.clips.staffMockOffline, checked: o, onChange: h }),
      (0, J.jsx)(X, {
        name: `ListFailure`,
        testId: B.clips.staffMockListFailure,
        value: s,
        options: be,
        label: y,
        onSelect: g,
      }),
      (0, J.jsx)(Y, {
        name: `NextPage`,
        testId: B.clips.staffMockNextPage,
        checked: c,
        onChange: _,
      }),
      (0, J.jsx)(Y, { name: `Actions`, testId: B.clips.staffMockActions, checked: l, onChange: v }),
      (0, J.jsx)(De, {}),
      (0, J.jsx)(Ee, {}),
      (0, J.jsx)(Te, {}),
    ],
  });
}
var ke = { status: `xNpDmm-W` };
async function Ae() {
  let e = await de({ kind: `linkStatus` });
  if (e.kind !== `linkState`) throw Error(`postparty linkStatus answered ${e.kind}`);
  return e.result;
}
async function je() {
  let e = await de({ kind: `unlink` });
  if (e.kind !== `unlinked`) throw Error(`postparty unlink answered ${e.kind}`);
  return e.result;
}
async function Me() {
  let e = await de({ kind: `createTestClip` });
  if (e.kind !== `testClip`) throw Error(`postparty createTestClip answered ${e.kind}`);
  return e.result;
}
function Ne(e) {
  return e?.kind === `known` ? (e.linked ? `linked` : `notLinked`) : `unknown`;
}
function Pe() {
  let { status: e } = ue(),
    t = e.data?.kind === `signedIn` ? e.data.accountId : null;
  return (0, J.jsxs)(J.Fragment, {
    children: [
      t !== null && (0, J.jsx)(Fe, { accountId: t }),
      t !== null && (0, J.jsx)(Ie, {}),
      t !== null && (0, J.jsx)(Le, {}),
      (0, J.jsx)(Oe, {}),
    ],
  });
}
function Fe({ accountId: e }) {
  let { t } = V(`app`),
    r = L({ queryKey: [...me, e], queryFn: Ae, refetchOnWindowFocus: !1 }),
    a = Ne(r.data);
  return (0, J.jsx)(M, {
    id: `clips-link`,
    label: t(`clips.staff.linkLabel`),
    children: (0, J.jsxs)(`div`, {
      className: ke.status,
      children: [
        (0, J.jsx)(n, {
          as: `span`,
          "data-testid": B.clips.staffLinkStatus,
          "data-state": a,
          children: t(`clips.staff.linkStatus`, {
            state: t(`clips.staff.linkState.${a}`),
            accountId: e,
          }),
        }),
        (0, J.jsx)(i, {
          size: `sm`,
          variant: `secondary`,
          loading: r.isFetching,
          disabled: r.isFetching,
          onClick: () => void r.refetch(),
          "data-testid": B.clips.staffLinkRefresh,
          children: t(`clips.refresh`),
        }),
      ],
    }),
  });
}
function Ie() {
  let { t: e } = V(`app`),
    t = I(),
    [n, r] = (0, q.useState)(!1),
    a = F({
      mutationFn: je,
      onSuccess: (e) => {
        (e.kind === `unlinked` || e.kind === `signedOut`) && r(!1),
          t.invalidateQueries({ queryKey: me });
      },
    });
  return (0, J.jsxs)(J.Fragment, {
    children: [
      (0, J.jsx)(M, {
        id: `clips-unlink`,
        label: e(`clips.staff.unlinkLabel`),
        description: e(`clips.staff.unlinkDescription`),
        children: (0, J.jsx)(i, {
          size: `md`,
          variant: `secondary`,
          onClick: () => {
            a.reset(), r(!0);
          },
          "data-testid": B.clips.staffUnlink,
          children: e(`clips.staff.unlinkButton`),
        }),
      }),
      n &&
        (0, J.jsx)(Re, {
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
    r = F({
      mutationFn: Me,
      onSuccess: (e) => {
        e.kind === `requested` && t.invalidateQueries({ queryKey: pe });
      },
    }),
    a = r.isError ? `failed` : (r.data?.kind ?? `idle`);
  return (0, J.jsx)(M, {
    id: `clips-test-clip`,
    label: e(`clips.staff.testClipLabel`),
    descriptionNode: (0, J.jsx)(n, {
      as: `span`,
      variant: `ui-sm`,
      color: a === `notAllowed` || a === `failed` ? `critical` : `secondary`,
      role: `status`,
      "data-testid": B.clips.staffCreateTestClipOutcome,
      "data-outcome": a,
      children: e(`clips.staff.testClipOutcome.${a}`),
    }),
    children: (0, J.jsx)(i, {
      size: `md`,
      variant: `secondary`,
      loading: r.isPending,
      disabled: r.isPending,
      onClick: () => r.mutate(),
      "data-testid": B.clips.staffCreateTestClip,
      children: e(`clips.staff.testClipButton`),
    }),
  });
}
function Re({ pending: e, outcome: t, onCancel: r, onConfirm: a }) {
  let { t: s } = V(`app`);
  return (0, J.jsxs)(o, {
    isOpen: !0,
    onClose: () => {
      e || r();
    },
    title: s(`clips.staff.unlinkTitle`),
    showCloseButton: !1,
    variant: `v2`,
    titleGap: `sm`,
    size: `w472`,
    footer: (0, J.jsxs)(l, {
      children: [
        (0, J.jsx)(i, {
          type: `button`,
          variant: `secondary`,
          disabled: e,
          onClick: r,
          children: s(`clips.staff.unlinkCancel`),
        }),
        (0, J.jsx)(i, {
          type: `button`,
          variant: `danger`,
          loading: e,
          disabled: e,
          onClick: a,
          "data-testid": B.clips.staffUnlinkConfirm,
          children: s(`clips.staff.unlinkConfirm`),
        }),
      ],
    }),
    children: [
      (0, J.jsx)(n, { as: `p`, children: s(`clips.staff.unlinkBody`) }),
      (t === `rateLimited` || t === `failed`) &&
        (0, J.jsx)(n, {
          as: `p`,
          color: `critical`,
          role: `alert`,
          "data-testid": B.clips.staffUnlinkOutcome,
          "data-outcome": t,
          children: s(
            t === `rateLimited` ? `clips.staff.unlinkRateLimited` : `clips.staff.unlinkFailed`,
          ),
        }),
    ],
  });
}
function ze() {
  return L({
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
    { data: r } = ne(),
    { data: a } = b(),
    { data: o } = ze(),
    { data: s } = L({
      queryKey: [`eos-sdk-version`],
      queryFn: () => K(`get_eos_sdk_version`),
      staleTime: 1 / 0,
      gcTime: 1 / 0,
    }),
    { data: c } = L({
      queryKey: [`runtime-versions`],
      queryFn: () => K(`get_runtime_versions`),
      staleTime: 1 / 0,
      gcTime: 1 / 0,
    }),
    l = p((e) => e.mode),
    u = p((e) => e.targetVersion),
    d = p((e) => e.decision),
    [f, m] = (0, q.useState)(``),
    [h, g] = (0, q.useState)(``),
    [_, y] = (0, q.useState)(``),
    [x, S] = (0, q.useState)(``),
    [C, te] = (0, q.useState)(``),
    [w, T] = (0, q.useState)(!1);
  (0, q.useEffect)(() => {
    let e = !1;
    return (
      (async () => {
        try {
          let [t, n] = await Promise.all([ee(), D()]);
          e || (m(t), g(n));
        } catch (e) {
          z(
            `warn`,
            `Settings.BuildDetails.VersionLookupFailed`,
            `BuildDetails: failed to resolve version`,
            { ...P(e), context: { error: String(e) } },
          );
        }
        try {
          let t = await ce(
            () => import(`./dist-js-DI1cNxG7.js`).then((e) => e.t),
            __vite__mapDeps([0, 1, 2, 3]),
          );
          if (e) return;
          y(`${t.platform()}-${t.arch()}`);
          let [n, r] = await Promise.all([
            Promise.resolve(t.version()),
            Promise.resolve(t.locale()),
          ]);
          e || (S(n), te(r ?? ``));
        } catch (e) {
          z(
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
    (0, q.useEffect)(() => {
      if (!w) return;
      let e = setTimeout(() => T(!1), 1500);
      return () => clearTimeout(e);
    }, [w]);
  let E = r ? `${r.value} (${r.source})` : `—`,
    O = u ? `${l} → ${u}` : l,
    re = c?.overlayOwner ? `${c.overlayVersion ?? `—`} (${c.overlayOwner})` : `—`,
    k = C ? `${t.language} (OS: ${C})` : t.language,
    A = [
      [e(`developer.buildDetails.version`), f || `—`],
      [e(`developer.buildDetails.buildType`), n],
      [e(`developer.buildDetails.launcherPath`), o || `—`],
      [e(`developer.buildDetails.environment`), E],
      [e(`developer.buildDetails.releaseChannel`), a ?? `—`],
      [e(`developer.buildDetails.selfUpdate`), O],
      [e(`developer.buildDetails.decision`), d],
      [e(`developer.buildDetails.platform`), _ || `—`],
      [e(`developer.buildDetails.osVersion`), x || `—`],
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
        z(
          `warn`,
          `Settings.BuildDetails.ClipboardUnavailable`,
          `BuildDetails: clipboard unavailable`,
        );
      else
        try {
          await navigator.clipboard.writeText(e), T(!0);
        } catch (e) {
          z(
            `warn`,
            `Settings.BuildDetails.ClipboardWriteFailed`,
            `BuildDetails: clipboard write failed`,
            { ...P(e), context: { error: String(e) } },
          );
        }
    };
  return (0, J.jsxs)(`div`, {
    className: Z.body,
    children: [
      (0, J.jsx)(`dl`, {
        className: Z.grid,
        children: A.map(([e, t]) =>
          (0, J.jsxs)(
            `div`,
            {
              className: Z.row,
              children: [
                (0, J.jsx)(`dt`, { className: Z.label, children: e }),
                (0, J.jsx)(`dd`, {
                  className: Z.value,
                  children: (0, J.jsx)(v, { dir: `ltr`, children: t }),
                }),
              ],
            },
            e,
          ),
        ),
      }),
      (0, J.jsx)(i, {
        variant: `secondary`,
        size: `md`,
        onClick: () => void j(),
        children: e(w ? `developer.buildDetails.copied` : `developer.buildDetails.copy`),
      }),
    ],
  });
}
var Ve = { disclosure: `hxsBPzYO`, chevron: `_0a6S4pbj`, chevronOpen: `gvcvOVeL` };
function He({ label: e, children: t, id: n, defaultOpen: r = !1, "data-testid": i }) {
  let a = S((e) => n !== void 0 && e.target === n),
    [o, s] = (0, q.useState)(r || a);
  (0, q.useEffect)(() => {
    a && s(!0);
  }, [a]);
  let c = (0, q.useId)();
  return (0, J.jsxs)(`div`, {
    className: Ve.disclosure,
    id: n,
    children: [
      (0, J.jsx)(M, {
        as: `button`,
        type: `button`,
        label: e,
        "aria-expanded": o,
        "aria-controls": c,
        onClick: () => s((e) => !e),
        "data-testid": i,
        children: (0, J.jsx)(ge, {
          width: 24,
          height: 24,
          className: [Ve.chevron, o ? Ve.chevronOpen : ``].filter(Boolean).join(` `),
        }),
      }),
      o && (0, J.jsx)(`div`, { id: c, children: t }),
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
  return (0, J.jsx)(o, {
    isOpen: !0,
    onClose: t,
    title: n(`developer.installCheck.modalTitle`),
    size: `lg`,
    bodyScroll: !0,
    "data-testid": B.settingsPage.installCheckModal,
    footer: (0, J.jsx)(l, {
      children: (0, J.jsx)(i, {
        type: `button`,
        variant: `primary`,
        onClick: t,
        "data-testid": B.settingsPage.installCheckClose,
        children: n(`developer.installCheck.close`),
      }),
    }),
    children:
      e.kind === `failed`
        ? (0, J.jsx)(Ke, {
            testId: B.settingsPage.installCheckFailed,
            title: n(`developer.installCheck.failedTitle`),
            body: N(e.error, r),
          })
        : e.result.status === `busy`
          ? (0, J.jsx)(Ke, {
              testId: B.settingsPage.installCheckBusy,
              title: n(`developer.installCheck.refusedTitle`),
              body: n(`developer.installCheck.refusedBody`),
            })
          : e.result.status === `clean`
            ? (0, J.jsx)(Ke, {
                testId: B.settingsPage.installCheckAllClear,
                title: n(`developer.installCheck.allClearTitle`),
                body: n(`developer.installCheck.allClearBody`),
              })
            : (0, J.jsx)(qe, { result: e.result }),
  });
}
function Ke({ testId: e, title: t, body: r }) {
  return (0, J.jsxs)(`div`, {
    className: $.message,
    "data-testid": e,
    children: [
      (0, J.jsx)(n, { as: `p`, variant: `heading-sm`, className: $.title, children: t }),
      (0, J.jsx)(n, { as: `p`, variant: `body-md`, color: `secondary`, children: r }),
    ],
  });
}
function qe({ result: e }) {
  return (0, J.jsxs)(`div`, {
    className: $.sections,
    children: [
      (0, J.jsx)(Ye, { findings: e.findings }),
      e.gamesToRepair.length > 0 && (0, J.jsx)(Xe, { games: e.gamesToRepair }),
      (0, J.jsx)(Ze, { result: e }),
    ],
  });
}
function Je({ children: e }) {
  return (0, J.jsx)(n, { as: `h3`, variant: `heading-sm`, className: $.title, children: e });
}
function Ye({ findings: e }) {
  let { t } = V(`settings`);
  return (0, J.jsxs)(`section`, {
    className: $.section,
    children: [
      (0, J.jsx)(Je, { children: t(`developer.installCheck.problemsTitle`) }),
      (0, J.jsx)(`ul`, {
        className: $.list,
        children: e.map((e, t) => (0, J.jsx)(Qe, { finding: e }, t)),
      }),
    ],
  });
}
function Xe({ games: e }) {
  let { t } = V(`settings`);
  return (0, J.jsxs)(`section`, {
    className: $.section,
    "data-testid": B.settingsPage.installCheckRepairList,
    children: [
      (0, J.jsx)(Je, { children: t(`developer.installCheck.repairTitle`) }),
      (0, J.jsx)(n, {
        as: `p`,
        variant: `body-md`,
        color: `secondary`,
        children: t(`developer.installCheck.repairBody`),
      }),
      (0, J.jsx)(`ul`, {
        className: $.list,
        children: e.map((e) =>
          (0, J.jsxs)(
            `li`,
            {
              className: $.repairGame,
              "data-testid": B.settingsPage.installCheckRepairGame,
              "data-artifact-id": e.artifactId,
              children: [
                (0, J.jsx)(`span`, {
                  className: $.wrap,
                  children: t(`developer.installCheck.repairGame`, {
                    title: e.title,
                    artifactId: e.artifactId,
                  }),
                }),
                (0, J.jsx)(`span`, {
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
  return (0, J.jsxs)(`section`, {
    className: $.section,
    children: [
      (0, J.jsx)(Je, { children: t(`developer.installCheck.uploadTitle`) }),
      e.referenceCode
        ? (0, J.jsxs)(J.Fragment, {
            children: [
              (0, J.jsx)(n, {
                as: `p`,
                variant: `body-md`,
                color: `secondary`,
                children: t(`developer.installCheck.uploadBody`),
              }),
              (0, J.jsx)($e, { code: e.referenceCode }),
            ],
          })
        : (0, J.jsx)(n, {
            as: `p`,
            variant: `body-md`,
            color: `critical`,
            "data-testid": B.settingsPage.installCheckUploadError,
            children: t(`developer.installCheck.uploadFailed`, { error: N(e.uploadError, r) }),
          }),
    ],
  });
}
function Qe({ finding: e }) {
  let { t } = V(`settings`),
    n = { subject: e.subject, artifactId: e.artifactId ?? ``, detail: e.detail ?? `` };
  return (0, J.jsx)(`li`, {
    className: $.finding,
    "data-testid": B.settingsPage.installCheckFinding,
    "data-problem": e.problem,
    "data-action": e.action,
    "data-severity": e.severity,
    children: (0, J.jsx)(`span`, {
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
    [n, r] = (0, q.useState)(!1);
  return (0, J.jsxs)(`div`, {
    className: $.codeRow,
    children: [
      (0, J.jsx)(`code`, {
        className: $.code,
        "data-testid": B.settingsPage.installCheckCode,
        children: (0, J.jsx)(v, { dir: `ltr`, children: O(e) }),
      }),
      (0, J.jsx)(i, {
        type: `button`,
        variant: `secondary`,
        size: `sm`,
        onClick: () => {
          navigator.clipboard?.writeText(e).then(
            () => r(!0),
            () => {},
          );
        },
        "data-testid": B.settingsPage.installCheckCopy,
        children: t(n ? `developer.installCheck.copied` : `developer.installCheck.copy`),
      }),
    ],
  });
}
function et() {
  let { t: e, i18n: t } = V(`settings`),
    [n, r] = (0, q.useState)(!1),
    [a, o] = (0, q.useState)(null),
    s = async () => {
      r(!0);
      try {
        let e = await _e.runInstallCheck(t.language, w);
        e.status === `ok`
          ? o({ kind: `result`, result: e.data })
          : (z(`warn`, `Settings.Staff.InstallCheckFailed`, `install data check failed`, {
              ...P(e.error),
            }),
            o({ kind: `failed`, error: e.error }));
      } catch (e) {
        z(`warn`, `Settings.Staff.InstallCheckFailed`, `install data check failed`, { ...P(e) }),
          o({ kind: `failed`, error: e });
      } finally {
        r(!1);
      }
    };
  return (0, J.jsxs)(J.Fragment, {
    children: [
      (0, J.jsx)(M, {
        id: `install-check`,
        label: e(`developer.installCheck.title`),
        description: e(`developer.installCheck.description`),
        "data-testid": B.settingsPage.installCheckRow,
        children: (0, J.jsx)(i, {
          variant: `secondary`,
          size: `md`,
          disabled: n,
          onClick: () => void s(),
          "aria-label": n ? e(`developer.installCheck.busyAria`) : void 0,
          "data-testid": B.settingsPage.installCheckButton,
          "data-running": n,
          children: e(n ? `developer.installCheck.busy` : `developer.installCheck.action`),
        }),
      }),
      a && (0, J.jsx)(Ge, { state: a, onClose: () => o(null) }),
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
  let e = ve(tt, []);
  return (0, q.useMemo)(() => it(e), [e]);
}
function ot() {
  let e = at(),
    { data: t } = G(),
    n = k(`preferredCdnOrigin`),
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
        testId: `${B.settingsPage.preferredCdnOption}-${nt}`,
      },
      ...t.mirrors.map((e) => ({
        value: e.origin,
        label: e.label,
        testId: `${B.settingsPage.preferredCdnOption}-${e.origin}`,
      })),
    ],
    r = n.find((e) => e.value === t.selected)?.label ?? ``;
  return (0, J.jsx)(M, {
    id: `preferred-cdn`,
    label: e(`developer.preferredCdn.label`),
    description: e(`developer.preferredCdn.description`),
    "data-testid": B.settingsPage.preferredCdnDropdown,
    children: ({ labelId: e, descriptionId: i }) =>
      (0, J.jsx)(U, {
        trigger: (0, J.jsx)(A, { label: r }),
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
  return L({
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
    r = te(),
    [i, a] = (0, q.useState)(null),
    [o, s] = (0, q.useState)(`idle`),
    [c, l] = (0, q.useState)(null),
    { data: u } = ft(),
    d = n?.socialOverlayUrl ?? ``,
    f = i ?? d,
    m = (0, q.useCallback)((e) => {
      a(e), s((e) => (e === `error` ? `idle` : e));
    }, []),
    g = (0, q.useCallback)(async () => {
      let e = f.trim();
      s(`applying`), l(null);
      try {
        await K(`patch_settings`, { patch: { socialOverlayUrl: e === `` ? null : e } });
      } catch (e) {
        z(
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
        await T();
      } catch (e) {
        z(
          `warn`,
          `Settings.Staff.SocialOverlayRelaunchFailed`,
          `Failed to relaunch for the social overlay build`,
          { ...P(e), context: { error: e } },
        ),
          s(`idle`);
      }
    }, [f]),
    _ = y(),
    v = _.value,
    b = ve(pt, 20),
    x = ve(mt, 1.5),
    S = ut(ve(ct, null), b),
    ee = Number.isFinite(b) ? b : 20,
    w = Number.isFinite(x) && x > 0 ? x : 0,
    D = Math.max(1, Math.round(ee)),
    ne = Math.max(D, Math.round(ee * (1 + w))),
    O = (t) =>
      t === `normal`
        ? e(`developer.buildPolling.options.normal`, { min: D, max: ne })
        : e(`developer.buildPolling.options.${t}`, { minutes: S[t] }),
    re = dt.map((e) => ({ value: e, label: O(e) })),
    k = O(n?.devBuildPollingTierChoice ?? `turbo`),
    A = p((e) => e.cdnBaseUrls),
    j = p((e) => e.currentVersion),
    M = E((e) => e.version),
    N = E((e) => e.status),
    ie = E((e) => e.errorKind),
    ae = E((e) => e.errorFileName),
    oe = E((e) => e.lazy),
    F = E((e) => e.source),
    L = E((e) => e.buildinfoPath),
    se = E((e) => C(e.progress));
  (0, q.useEffect)(() => {
    let { source: e, status: t, setSource: n } = E.getState();
    e !== `version` && t !== `patching` && t !== `staged` && n(`version`);
  }, []);
  let R = F === `version` ? M.trim() : (L ?? ``),
    B = (0, q.useCallback)(async () => {
      if (!R || v === null) return;
      let e = E.getState();
      if (e.status === `patching`) return;
      let n = oe ? `lazy` : `install`;
      e.start(F === `version` ? R : ``, n);
      try {
        let e = await h({
          source: F,
          target: R,
          mode: n,
          currentVersion: j,
          cdnBaseUrls: A,
          releaseChannel: v,
          queryClient: t,
        });
        if (e) {
          E.getState().finish(`error`, e.kind, e.fileName), gt(e.error);
          return;
        }
        if (n === `lazy`) {
          E.getState().finish(`staged`);
          return;
        }
        await T();
      } catch (e) {
        gt(e), E.getState().finish(`error`);
      }
    }, [R, F, oe, A, j, v, t]),
    U = (0, q.useCallback)(async () => {
      try {
        let { open: t } = await ce(
            async () => {
              let { open: e } = await import(`./dist-js-lxlCytvP.js`);
              return { open: e };
            },
            __vite__mapDeps([4, 2, 1, 3]),
          ),
          n = await t({
            multiple: !1,
            filters: [{ name: e(`developer.patchBuildinfoFilter`), extensions: [`json`] }],
          });
        typeof n == `string` && n && E.getState().setBuildinfoPath(n);
      } catch (e) {
        z(`warn`, `Settings.Staff.PatchBundlePickFailed`, `Patch to tag file picker failed`, {
          ...P(e),
          context: { error: e },
        });
      }
    }, [e]),
    [W, ue] = (0, q.useState)(`idle`),
    de = (0, q.useCallback)(async () => {
      ue(`restarting`);
      try {
        await T();
      } catch (e) {
        z(`warn`, `Settings.Staff.RestartFailed`, `Restart failed`, {
          ...P(e),
          context: { error: e },
        }),
          ue(`error`);
      }
    }, []),
    [fe, pe] = (0, q.useState)(() => H() === `rtl`),
    me = (0, q.useCallback)((e) => {
      pe(e), le(e ? `rtl` : null), window.location.reload();
    }, []),
    he = E((e) => e.setVersion),
    ge = E((e) => e.setLazy),
    _e = E((e) => e.setSource);
  return {
    environment: {
      label: r.label,
      options: r.options,
      onSelect: r.onSelect,
      disabled: r.disabled,
      locked: r.locked,
    },
    releaseChannel: {
      label: _.label,
      options: _.options,
      onSelect: _.onSelect,
      disabled: _.disabled,
      value: v,
    },
    buildPolling: { label: k, options: re },
    socialOverlay: {
      url: f,
      onUrlChange: m,
      run: g,
      status: o,
      errorMessage: c,
      placeholder: u?.suggestedUrl ?? ``,
      disabled: n === null || o === `applying` || f.trim() === d.trim(),
    },
    patch: {
      version: M,
      onVersionChange: he,
      run: B,
      status: N,
      errorKind: ie,
      errorFileName: ae,
      percent: N === `patching` ? se : null,
      lazy: oe,
      onLazyChange: ge,
      source: F,
      onSourceChange: _e,
      buildinfoPath: L,
      browse: U,
      disabled: !R || N === `patching` || v === null,
      switchesToManual: v !== null && v !== `manual`,
    },
    restart: { run: de, status: W, disabled: W === `restarting` },
    forceRtl: { enabled: fe, onChange: me },
  };
}
function gt(e) {
  z(`warn`, `Settings.Staff.PatchToTagFailed`, `Patch to tag failed`, {
    ...P(e),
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
  return L({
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
    i = k(`egsZeroTrust`),
    { data: a } = bt(),
    o = r?.egsZeroTrust ?? !1,
    [s, c] = (0, q.useState)(`idle`),
    [l, u] = (0, q.useState)(``),
    [d, f] = (0, q.useState)(`idle`),
    [p, m] = (0, q.useState)(null),
    h = (0, q.useCallback)(() => n.invalidateQueries({ queryKey: _t }), [n]),
    g = (0, q.useCallback)(async () => {
      c(`busy`);
      try {
        let e = (await yt({ kind: `signIn` })).signIn;
        c(e === `cancelled` ? `cancelled` : e === `timedOut` ? `timedOut` : `idle`);
      } catch (e) {
        z(`warn`, `Settings.Staff.EgsV2SignInFailed`, `EGS Zero Trust sign-in failed`, {
          ...P(e),
          context: { error: e },
        }),
          c(`error`);
      } finally {
        h();
      }
    }, [h]),
    _ = (0, q.useCallback)(async () => {
      try {
        return !xt((await yt({ kind: `status` })).status);
      } catch (e) {
        return (
          z(
            `warn`,
            `Settings.Staff.EgsV2StatusReadFailed`,
            `EGS Zero Trust status read failed; not signing in`,
            { ...P(e) },
          ),
          !1
        );
      }
    }, []),
    v = (0, q.useCallback)(
      async (e) => {
        (await i.setValue(e)) && (e && (await _()) ? await g() : h());
      },
      [i, h, _, g],
    ),
    y = (0, q.useCallback)((e) => {
      u(e), f((e) => (e === `error` ? `idle` : e));
    }, []),
    b = (0, q.useCallback)(async () => {
      f(`applying`), m(null);
      try {
        let e = await yt({ kind: `applyToken`, paste: l });
        if (e.tokenRejected !== null) {
          m(e.tokenRejected), f(`error`);
          return;
        }
        u(``), f(`idle`);
      } catch (e) {
        z(`warn`, `Settings.Staff.EgsV2TokenApplyFailed`, `EGS Zero Trust token was not applied`, {
          ...P(e),
        }),
          m(`failed`),
          f(`error`);
      } finally {
        h();
      }
    }, [l, h]),
    x = (0, q.useCallback)(async () => {
      if (a)
        try {
          await K(`open_url`, { url: `https://${a.storeHost}/zerotrust` });
        } catch (e) {
          z(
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
  let { t: u } = V([`settings`, `app`]),
    { data: p = null } = G(),
    m = ht(),
    h = d(),
    v = St(),
    y = at().length > 0,
    b = At(),
    C = b.profile,
    ee = x(),
    te = _(),
    w = oe(),
    T = k(`devBuildPollingTierChoice`),
    E = k(`externalRescanIntervalMinutes`),
    D = k(`retryCanceledUpdates`),
    ne = k(`autoUpdateInactiveTitles`),
    O = k(`showBuildBadges`),
    N = k(`showPerformanceOverlay`),
    P = k(`showLogConsole`),
    F = ae(),
    I = k(`showDownloadDebugInfo`),
    L = k(`hideSocialPanel`),
    se = k(`fabStyleOverrides`),
    R = k(`clipsDebugOverride`),
    z = ie(),
    { rebuildWebview: ce } = g(),
    H = p === null,
    le = re(),
    W = (e) => {
      let t = We(e);
      return u(
        t
          ? `settings:developer.externalRescan.options.${t.tier}`
          : `settings:developer.externalRescan.option`,
        { minutes: e },
      );
    };
  return (0, J.jsxs)(a, {
    gap: `48`,
    fullWidth: !0,
    "data-testid": B.settingsPage.egStaffSection,
    children: [
      (0, J.jsxs)(j, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.build`),
        children: [
          (0, J.jsx)(He, {
            id: `build-details`,
            label: u(`settings:sections.developerBuild`),
            children: (0, J.jsx)(`div`, {
              className: Q.buildDetails,
              children: (0, J.jsx)(Be, {}),
            }),
          }),
          z !== `Linux` &&
            (0, J.jsx)(M, {
              id: `clips-debug-override`,
              label: u(`settings:developer.clipsDebugOverride.label`),
              description: u(`settings:developer.clipsDebugOverride.description`),
              "data-testid": B.settingsPage.clipsDebugOverride,
              children: ({ labelId: e, descriptionId: t }) =>
                (0, J.jsx)(U, {
                  trigger: (0, J.jsx)(A, {
                    label: u(
                      `settings:developer.clipsDebugOverride.options.${p?.clipsDebugOverride ?? `follow`}`,
                    ),
                  }),
                  items: Et.map((e) => ({
                    value: e,
                    label: u(`settings:developer.clipsDebugOverride.options.${e}`),
                    testId: `${B.settingsPage.clipsDebugOverride}-${e}`,
                  })),
                  onSelect: (e) => void R.setValue(e),
                  matchTriggerWidth: !0,
                  disabled: H,
                  "aria-labelledby": e,
                  "aria-describedby": t,
                }),
            }),
          le &&
            (0, J.jsx)(He, {
              id: `clips-staff`,
              label: u(`app:clips.staff.heading`),
              "data-testid": B.clips.staffSection,
              children: (0, J.jsx)(Pe, {}),
            }),
          (0, J.jsx)(M, {
            id: `environment`,
            label: u(`settings:developer.environment`),
            children: ({ labelId: e }) =>
              (0, J.jsx)(U, {
                trigger: (0, J.jsx)(A, { label: m.environment.label }),
                items: m.environment.options,
                onSelect: m.environment.onSelect,
                matchTriggerWidth: !0,
                disabled: m.environment.disabled,
                "aria-labelledby": e,
              }),
          }),
          (0, J.jsx)(M, {
            id: `release-channel`,
            label: u(`settings:releaseChannel.heading`),
            info: (0, J.jsx)(jt, {}),
            "data-testid": B.settingsPage.releaseChannelDropdown,
            children: ({ labelId: e }) =>
              (0, J.jsx)(U, {
                trigger: (0, J.jsx)(A, { label: m.releaseChannel.label }),
                items: m.releaseChannel.options,
                onSelect: m.releaseChannel.onSelect,
                matchTriggerWidth: !0,
                disabled: m.releaseChannel.disabled,
                "aria-labelledby": e,
              }),
          }),
          (0, J.jsx)(M, {
            id: `patch-version`,
            layout: `stacked`,
            label: u(`settings:developer.patchToTag`),
            description: m.patch.switchesToManual
              ? u(`settings:developer.patchSwitchesToManual`)
              : void 0,
            children: ({ labelId: e }) =>
              (0, J.jsxs)(`div`, {
                className: Q.stackedField,
                children: [
                  (0, J.jsx)(t, {
                    label: u(`settings:developer.patchSource.label`),
                    options: Tt.map((e) => ({
                      value: e,
                      label: u(`settings:developer.patchSource.${e}`),
                      testId: `${B.settingsPage.patchSource}-${e}`,
                    })),
                    value: m.patch.source,
                    onChange: (e) => m.patch.onSourceChange(e),
                    disabled: m.patch.status === `patching`,
                    "data-testid": B.settingsPage.patchSource,
                  }),
                  (0, J.jsxs)(`div`, {
                    className: Q.stackedFieldControls,
                    children: [
                      m.patch.source === `version`
                        ? (0, J.jsx)(s, {
                            value: m.patch.version,
                            onChange: m.patch.onVersionChange,
                            dir: `ltr`,
                            spellCheck: !1,
                            placeholder: u(`settings:developer.patchPlaceholder`),
                            disabled: m.patch.status === `patching`,
                            "aria-labelledby": e,
                            className: Q.stackedInput,
                            "data-testid": B.settingsPage.patchVersionField,
                          })
                        : (0, J.jsxs)(J.Fragment, {
                            children: [
                              (0, J.jsx)(s, {
                                value: m.patch.buildinfoPath ?? ``,
                                onChange: () => {},
                                readOnly: !0,
                                dir: `ltr`,
                                placeholder: u(`settings:developer.patchLocalPlaceholder`),
                                disabled: m.patch.status === `patching`,
                                "aria-labelledby": e,
                                className: Q.stackedInput,
                                "data-testid": B.settingsPage.patchBuildinfoPathField,
                              }),
                              (0, J.jsx)(i, {
                                variant: `secondary`,
                                size: `md`,
                                "data-testid": B.settingsPage.patchBrowseButton,
                                onClick: () => void m.patch.browse(),
                                disabled: m.patch.status === `patching`,
                                children: u(`settings:developer.patchBrowse`),
                              }),
                            ],
                          }),
                      (0, J.jsx)(i, {
                        variant: `secondary`,
                        size: `md`,
                        "data-testid": B.settingsPage.patchButton,
                        onClick: () => void m.patch.run(),
                        disabled: m.patch.disabled,
                        loading: m.patch.status === `patching`,
                        children: u(`settings:developer.patch`),
                      }),
                    ],
                  }),
                  (0, J.jsx)(r, {
                    checked: m.patch.lazy,
                    onClick: () => m.patch.onLazyChange(!m.patch.lazy),
                    label: u(`settings:developer.patchLazy`),
                    buttonProps: { disabled: m.patch.status === `patching` },
                    "data-testid": B.settingsPage.patchLazyCheckbox,
                  }),
                  m.patch.percent !== null &&
                    (0, J.jsx)(n, {
                      as: `p`,
                      variant: `ui-sm`,
                      "data-testid": B.settingsPage.patchProgress,
                      children: u(`settings:developer.patchDownloading`, {
                        percent: h(m.patch.percent),
                      }),
                    }),
                  m.patch.status === `staged` &&
                    (0, J.jsx)(n, {
                      as: `p`,
                      variant: `ui-sm`,
                      role: `status`,
                      "data-testid": B.settingsPage.patchLazyStaged,
                      children: u(
                        m.patch.source === `localFile`
                          ? `settings:developer.patchLocalStaged`
                          : `settings:developer.patchLazyStaged`,
                        { label: u(`app:update.restartToUpdate`) },
                      ),
                    }),
                  m.patch.status === `error` &&
                    (0, J.jsx)(n, {
                      as: `p`,
                      variant: `ui-sm`,
                      color: `critical`,
                      role: `alert`,
                      "data-testid": B.settingsPage.patchError,
                      "data-error-kind": m.patch.errorKind,
                      children: u(`settings:developer.patchError.${m.patch.errorKind}`, {
                        fileName: m.patch.errorFileName,
                      }),
                    }),
                ],
              }),
          }),
          (0, J.jsx)(M, {
            id: `show-build-badges`,
            label: u(`settings:developer.showBuildBadges`),
            description: u(`settings:developer.showBuildBadgesDescription`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, J.jsx)(c, {
                size: `lg`,
                checked: p?.showBuildBadges ?? !0,
                onChange: (e) => void O.setValue(e),
                disabled: H,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, J.jsx)(M, {
            id: `whats-new-popup`,
            label: u(`settings:developer.whatsNewPopup.label`),
            description: u(`settings:developer.whatsNewPopup.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, J.jsx)(i, {
                variant: `secondary`,
                size: `md`,
                "data-testid": B.settingsPage.showWhatsNewPopup,
                onClick: () => {
                  S.getState().close(), f.getState().openStartupPreview();
                },
                "aria-labelledby": e,
                "aria-describedby": t,
                children: u(`settings:developer.show`),
              }),
          }),
        ],
      }),
      (0, J.jsxs)(j, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.downloads`),
        children: [
          y && (0, J.jsx)(st, {}),
          (0, J.jsx)(M, {
            id: `retry-canceled-updates`,
            label: u(`settings:developer.retryCanceledUpdates.label`),
            description: u(`settings:developer.retryCanceledUpdates.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, J.jsx)(c, {
                size: `lg`,
                checked: p?.retryCanceledUpdates ?? !1,
                onChange: (e) => void D.setValue(e),
                disabled: H,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, J.jsx)(M, {
            id: `auto-update-inactive-titles`,
            label: u(`settings:developer.autoUpdateInactiveTitles.label`),
            description: u(`settings:developer.autoUpdateInactiveTitles.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, J.jsx)(c, {
                size: `lg`,
                checked: p?.autoUpdateInactiveTitles ?? !1,
                onChange: (e) => void ne.setValue(e),
                disabled: H,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, J.jsx)(M, {
            id: `build-polling`,
            label: u(`settings:developer.buildPolling.label`),
            description: u(`settings:developer.buildPolling.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, J.jsx)(U, {
                trigger: (0, J.jsx)(A, { label: m.buildPolling.label }),
                items: m.buildPolling.options,
                onSelect: (e) => void T.setValue(e),
                matchTriggerWidth: !0,
                disabled: H,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, J.jsx)(M, {
            id: `external-rescan-interval`,
            label: u(`settings:developer.externalRescan.label`),
            description: u(`settings:developer.externalRescan.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, J.jsx)(U, {
                trigger: (0, J.jsx)(A, { label: W(p?.externalRescanIntervalMinutes ?? 20) }),
                items: Ue.map(({ minutes: e }) => ({ value: String(e), label: W(e) })),
                onSelect: (e) => void E.setValue(Number(e)),
                matchTriggerWidth: !0,
                disabled: H,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, J.jsx)(M, {
            id: `download-debug-info`,
            label: u(`settings:developer.showDownloadDebugInfo`),
            "data-testid": B.settingsPage.showDownloadDebugInfoToggle,
            children: ({ labelId: e }) =>
              (0, J.jsx)(c, {
                size: `lg`,
                checked: p?.showDownloadDebugInfo ?? !1,
                onChange: (e) => void I.setValue(e),
                disabled: H,
                "aria-labelledby": e,
              }),
          }),
        ],
      }),
      (0, J.jsxs)(j, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.storeAndFab`),
        children: [
          (0, J.jsx)(M, {
            id: `egs-zero-trust`,
            label: u(`settings:developer.egsZeroTrust.label`),
            description: u(`settings:developer.egsZeroTrust.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, J.jsx)(c, {
                size: `lg`,
                checked: v.enabled,
                onChange: (e) => void v.setEnabled(e),
                disabled: v.disabled,
                loading: v.signIn.status === `busy`,
                "aria-labelledby": e,
                "aria-describedby": t,
                "data-testid": B.settingsPage.egsZeroTrustToggle,
              }),
          }),
          v.enabled &&
            (0, J.jsx)(M, {
              id: `egs-zero-trust-sign-in`,
              label: u(`settings:developer.egsZeroTrust.signIn.label`),
              descriptionNode: (0, J.jsx)(kt, { zeroTrust: v }),
              children: ({ labelId: e, descriptionId: t }) =>
                (0, J.jsx)(i, {
                  variant: `secondary`,
                  size: `md`,
                  onClick: () => void v.signIn.run(),
                  disabled: v.signIn.status === `busy`,
                  loading: v.signIn.status === `busy`,
                  "aria-describedby": [e, t].filter(Boolean).join(` `),
                  "data-testid": B.settingsPage.egsZeroTrustSignInButton,
                  children: u(`settings:developer.egsZeroTrust.signIn.action`),
                }),
            }),
          v.enabled &&
            (0, J.jsx)(He, {
              id: `egs-zero-trust-paste`,
              label: u(`settings:developer.egsZeroTrust.paste.label`),
              children: (0, J.jsxs)(`div`, {
                className: `${Q.stackedField} ${Q.disclosureBody}`,
                children: [
                  (0, J.jsx)(n, {
                    as: `p`,
                    variant: `ui-sm`,
                    color: `secondary`,
                    children: u(`settings:developer.egsZeroTrust.paste.description`),
                  }),
                  (0, J.jsxs)(`div`, {
                    className: Q.stackedFieldControls,
                    children: [
                      (0, J.jsx)(s, {
                        value: v.paste.value,
                        onChange: v.paste.onChange,
                        dir: `ltr`,
                        spellCheck: !1,
                        placeholder: u(`settings:developer.egsZeroTrust.paste.placeholder`),
                        disabled: v.paste.status === `applying`,
                        "aria-label": u(`settings:developer.egsZeroTrust.paste.label`),
                        className: Q.stackedInput,
                        "data-testid": B.settingsPage.egsZeroTrustPasteField,
                      }),
                      (0, J.jsx)(i, {
                        variant: `secondary`,
                        size: `md`,
                        onClick: () => void v.paste.run(),
                        disabled: v.paste.disabled,
                        loading: v.paste.status === `applying`,
                        "data-testid": B.settingsPage.egsZeroTrustPasteApplyButton,
                        children: u(`settings:developer.egsZeroTrust.paste.apply`),
                      }),
                      (0, J.jsx)(i, {
                        variant: `secondary`,
                        size: `md`,
                        onClick: () => void v.paste.openInBrowser(),
                        disabled: !v.paste.canOpenInBrowser,
                        "data-testid": B.settingsPage.egsZeroTrustOpenInBrowserButton,
                        children: u(`settings:developer.egsZeroTrust.paste.openInBrowser`),
                      }),
                    ],
                  }),
                  v.paste.status === `error` &&
                    (0, J.jsx)(n, {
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
          (0, J.jsx)(M, {
            id: `fab-style-overrides`,
            label: u(`settings:developer.fabStyleOverrides`),
            description: u(`settings:developer.fabStyleOverridesDescription`),
            "data-testid": B.settingsPage.fabStyleOverridesToggle,
            children: ({ labelId: e }) =>
              (0, J.jsx)(c, {
                size: `lg`,
                checked: p?.fabStyleOverrides ?? !0,
                onChange: (e) =>
                  void se.setValue(e).then((e) => {
                    e && ce();
                  }),
                disabled: H,
                "aria-labelledby": e,
              }),
          }),
        ],
      }),
      (0, J.jsxs)(j, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.social`),
        children: [
          (0, J.jsx)(M, {
            id: `hide-social-panel`,
            label: u(`settings:developer.hideSocialPanel`),
            description: u(`settings:developer.hideSocialPanelDescription`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, J.jsx)(c, {
                size: `lg`,
                checked: p?.hideSocialPanel ?? !1,
                onChange: (e) => void L.setValue(e),
                disabled: H,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, J.jsx)(M, {
            id: `social-overlay-build`,
            layout: `stacked`,
            label: u(`settings:developer.socialOverlay.build`),
            description: u(`settings:developer.socialOverlay.description`),
            "data-testid": B.settingsPage.socialOverlayUrlField,
            children: ({ labelId: e, descriptionId: t }) =>
              (0, J.jsxs)(`div`, {
                className: Q.stackedField,
                children: [
                  (0, J.jsxs)(`div`, {
                    className: Q.stackedFieldControls,
                    children: [
                      (0, J.jsx)(s, {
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
                      (0, J.jsx)(i, {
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
                    (0, J.jsx)(n, {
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
      (C !== null || w) &&
        (0, J.jsxs)(j, {
          headingStyle: `heading`,
          heading: u(`settings:developer.groups.performance`),
          children: [
            C !== null &&
              b.hasPresets &&
              (0, J.jsx)(M, {
                id: `performance`,
                label: u(`settings:performanceProfile.preset.heading`),
                info: (0, J.jsx)(Mt, {}),
                "data-testid": B.settingsPage.perfProfilePresetDropdown,
                children: ({ labelId: e }) =>
                  (0, J.jsx)(U, {
                    trigger: (0, J.jsx)(A, {
                      label: u(
                        `settings:performanceProfile.preset.${C.pendingSettings.preset}.label`,
                      ),
                    }),
                    items: b.presetItems,
                    onSelect: (e) => void C.setPreset(e),
                    matchTriggerWidth: !0,
                    "aria-labelledby": e,
                    triggerDataValue: C.pendingSettings.preset,
                  }),
              }),
            C !== null &&
              b.hasPresets &&
              (0, J.jsx)(M, {
                id: `advanced-performance`,
                label: u(`settings:performanceProfile.advancedOptions.label`),
                description: u(`settings:performanceProfile.advancedOptions.description`),
                children: ({ labelId: e }) =>
                  (0, J.jsx)(i, {
                    variant: `secondary`,
                    size: `md`,
                    onClick: o,
                    "aria-describedby": e,
                    "data-testid": B.settingsPage.perfProfileAdvancedOptionsButton,
                    children: u(`settings:developer.view`),
                  }),
              }),
            C !== null &&
              !b.hasPresets &&
              (0, J.jsx)(M, {
                id: `unload-store-and-fab`,
                label: u(`settings:performanceProfile.unloadAfter.label`),
                "data-testid": B.settingsPage.perfProfileUnloadAfterDropdown,
                children: ({ labelId: e }) =>
                  (0, J.jsx)(U, {
                    trigger: (0, J.jsx)(A, {
                      label: u(
                        `settings:performanceProfile.unloadAfter.options.${C.effectivePending.destroyBackgroundedTabs}`,
                      ),
                    }),
                    items: b.unloadItems,
                    onSelect: (e) => void C.setLiveFlag(`destroyBackgroundedTabs`, e),
                    matchTriggerWidth: !0,
                    "aria-labelledby": e,
                    triggerDataValue: C.effectivePending.destroyBackgroundedTabs,
                  }),
              }),
            C !== null &&
              !b.hasPresets &&
              (0, J.jsx)(M, {
                id: `preload-store`,
                label: u(`settings:performanceProfile.preloadStore.label`),
                "data-testid": B.settingsPage.perfProfilePreloadStoreToggle,
                children: ({ labelId: e }) =>
                  (0, J.jsx)(c, {
                    size: `lg`,
                    checked: C.effectivePending.prewarmStore,
                    onChange: (e) => void C.setLiveFlag(`prewarmStore`, e),
                    "aria-labelledby": e,
                  }),
              }),
            w &&
              (0, J.jsx)(M, {
                id: `show-performance-overlay`,
                label: u(`settings:developer.showPerformanceOverlay`),
                "data-testid": B.settingsPage.showPerformanceOverlayToggle,
                children: ({ labelId: e }) =>
                  (0, J.jsx)(c, {
                    size: `lg`,
                    checked: p?.showPerformanceOverlay ?? !1,
                    onChange: (e) => void N.setValue(e),
                    disabled: H,
                    "aria-labelledby": e,
                  }),
              }),
          ],
        }),
      (0, J.jsxs)(j, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.diagnostics`),
        children: [
          F &&
            (0, J.jsx)(M, {
              id: `show-log-console`,
              label: u(`settings:developer.showLogConsole`),
              description: u(`settings:developer.showLogConsoleDescription`),
              "data-testid": B.settingsPage.showLogConsoleToggle,
              children: ({ labelId: e }) =>
                (0, J.jsx)(c, {
                  size: `lg`,
                  checked: p?.showLogConsole ?? !1,
                  onChange: (e) => void P.setValue(e),
                  disabled: H,
                  "aria-labelledby": e,
                }),
            }),
          (0, J.jsx)(M, {
            id: `force-rtl`,
            label: u(`settings:developer.forceRtl`),
            description: u(`settings:developer.forceRtlDescription`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, J.jsx)(c, {
                size: `lg`,
                checked: m.forceRtl.enabled,
                onChange: (e) => m.forceRtl.onChange(e),
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          ee.active && te && (0, J.jsx)(et, {}),
          (0, J.jsx)(M, {
            id: `launchdarkly-configs`,
            label: u(`settings:developer.launchDarklyConfigs`),
            children: ({ labelId: t }) =>
              (0, J.jsx)(i, {
                variant: `secondary`,
                size: `md`,
                onClick: e,
                "aria-describedby": t,
                children: u(`settings:developer.view`),
              }),
          }),
        ],
      }),
      (0, J.jsxs)(j, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.tools`),
        children: [
          (0, J.jsx)(M, {
            id: `v1-migration`,
            label: u(`settings:developer.v1Migration.label`),
            description: u(`settings:developer.v1Migration.description`),
            children: ({ labelId: e }) =>
              (0, J.jsx)(i, {
                variant: `secondary`,
                size: `md`,
                onClick: l,
                "aria-describedby": e,
                children: u(`settings:developer.view`),
              }),
          }),
          (0, J.jsx)(M, {
            id: `restart-launcher`,
            label: u(`settings:developer.restart.label`),
            description:
              m.restart.status === `error` ? void 0 : u(`settings:developer.restart.description`),
            descriptionNode:
              m.restart.status === `error`
                ? (0, J.jsx)(n, {
                    as: `span`,
                    variant: `ui-sm`,
                    color: `critical`,
                    role: `alert`,
                    children: u(`settings:developer.restart.error`),
                  })
                : void 0,
            children: ({ labelId: e, descriptionId: t }) =>
              (0, J.jsx)(i, {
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
function kt({ zeroTrust: e }) {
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
  return (0, J.jsxs)(J.Fragment, {
    children: [
      (0, J.jsx)(n, {
        as: `span`,
        variant: `ui-sm`,
        color: e.statusLine?.tone === `critical` ? `critical` : `secondary`,
        role: `status`,
        "data-testid": B.settingsPage.egsZeroTrustStatus,
        children: e.statusLine?.text ?? t(`developer.egsZeroTrust.signIn.description`),
      }),
      i !== null &&
        (0, J.jsxs)(n, {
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
  let { t: e } = V(`settings`),
    { data: t } = G(),
    n = u(t ?? null),
    r = ie(),
    i = r === null || r === `Windows`;
  return {
    profile: n,
    presetItems: (0, q.useMemo)(
      () =>
        wt.map((t) => ({
          label: e(`performanceProfile.preset.${t}.label`),
          value: t,
          testId: B.settingsPage.perfProfilePreset(t),
        })),
      [e],
    ),
    unloadItems: (0, q.useMemo)(
      () =>
        m.map((t) => ({
          label: e(`performanceProfile.unloadAfter.options.${t}`),
          value: t,
          testId: B.settingsPage.perfProfileUnloadAfterOption(t),
        })),
      [e],
    ),
    hasPresets: i,
  };
}
function jt() {
  let { t: e } = V(`settings`);
  return (0, J.jsx)(`ul`, {
    className: Q.infoList,
    children: Dt.map((t) =>
      (0, J.jsx)(`li`, { children: e(`releaseChannel.channelLines.${t}`) }, t),
    ),
  });
}
function Mt() {
  let { t: e } = V(`settings`);
  return (0, J.jsx)(`ul`, {
    className: Q.infoList,
    children: wt.map((t) =>
      (0, J.jsxs)(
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
