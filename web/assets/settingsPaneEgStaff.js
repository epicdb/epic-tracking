const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/dist-js-BnJI2btA.js",
      "assets/rolldown-runtime.js",
      "assets/global.js",
      "assets/global.css",
      "assets/dist-js-hg1OjdjR.js",
    ]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import { D as t, M as n, N as r, P as i, R as a, b as o, d as s, h as c, z as l } from "./eds.js";
import {
  Ci as u,
  Ei as d,
  Kr as f,
  Mi as p,
  Oi as m,
  Qr as h,
  Si as g,
  Xr as _,
  ar as v,
  gi as y,
  hi as b,
  it as x,
  ki as S,
  lt as C,
  mi as w,
  ni as T,
  ri as E,
  ut as ee,
  wr as te,
  xi as D,
  xr as ne,
  yi as O,
} from "./main.js";
import { a as k, i as A, o as j, s as M } from "./SettingsModal.js";
import {
  B as N,
  G as P,
  Rt as F,
  X as re,
  Z as ie,
  et as I,
  pt as L,
  tt as R,
} from "./notificationStore.js";
import { C as ae, S as oe, l as z, n as B, o as se } from "./global.js";
import { B as V, F as ce, R as le, r as H } from "./EdsViewModeSelect.js";
import { a as U, n as ue, t as W } from "./usePostpartyAuth.js";
import { a as de, n as fe, r as pe } from "./clipsQueryKeys.js";
import { Q as G } from "./useLaunchArgsPreview.js";
import { n as me } from "./settingsUiStore.js";
import { t as he } from "./useBuildBranch.js";
import { n as K } from "./ipc.js";
import { Lt as ge } from "./icons.js";
import { n as _e } from "./bindings.js";
import { t as ve } from "./useFeatureFlag.js";
var q = e(ae(), 1),
  J = oe(),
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
  return (0, J.jsx)(k, {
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
  return (0, J.jsx)(k, {
    id: we(e),
    label: o(Ce[e].label),
    description: o(Ce[e].description),
    "data-testid": t,
    children: ({ labelId: e, descriptionId: o }) =>
      (0, J.jsx)(H, {
        trigger: (0, J.jsx)(j, { label: i(n) }),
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
  let e = U((e) => e.ban),
    t = U((e) => e.consoles),
    { setBan: n, setConsoles: r } = U.getState();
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
    t = L(),
    n = U((e) => e.stickers);
  return (0, J.jsx)(X, {
    name: `Stickers`,
    testId: B.clips.staffMockStickers,
    value: n,
    options: xe,
    label: (t) => e(`clips.staff.mockOption.${t}`),
    onSelect: (e) => {
      U.getState().setStickers(e), t.resetQueries({ queryKey: de });
    },
  });
}
function De() {
  let { t: e } = V(`app`),
    t = U((e) => e.videoFailure);
  return (0, J.jsx)(X, {
    name: `Video`,
    testId: B.clips.staffMockVideo,
    value: t,
    options: Se,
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
    n = R({ queryKey: [...pe, e], queryFn: Ae, refetchOnWindowFocus: !1 }),
    r = Ne(n.data);
  return (0, J.jsx)(k, {
    id: `clips-link`,
    label: t(`clips.staff.linkLabel`),
    children: (0, J.jsxs)(`div`, {
      className: ke.status,
      children: [
        (0, J.jsx)(a, {
          as: `span`,
          "data-testid": B.clips.staffLinkStatus,
          "data-state": r,
          children: t(`clips.staff.linkStatus`, {
            state: t(`clips.staff.linkState.${r}`),
            accountId: e,
          }),
        }),
        (0, J.jsx)(i, {
          size: `sm`,
          variant: `secondary`,
          loading: n.isFetching,
          onClick: () => void n.refetch(),
          "data-testid": B.clips.staffLinkRefresh,
          children: t(`clips.refresh`),
        }),
      ],
    }),
  });
}
function Ie() {
  let { t: e } = V(`app`),
    t = L(),
    [n, r] = (0, q.useState)(!1),
    a = I({
      mutationFn: je,
      onSuccess: (e) => {
        (e.kind === `unlinked` || e.kind === `signedOut`) && r(!1),
          t.invalidateQueries({ queryKey: pe });
      },
    });
  return (0, J.jsxs)(J.Fragment, {
    children: [
      (0, J.jsx)(k, {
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
    t = L(),
    n = I({
      mutationFn: Me,
      onSuccess: (e) => {
        e.kind === `requested` && t.invalidateQueries({ queryKey: fe });
      },
    }),
    r = n.isError ? `failed` : (n.data?.kind ?? `idle`);
  return (0, J.jsx)(k, {
    id: `clips-test-clip`,
    label: e(`clips.staff.testClipLabel`),
    descriptionNode: (0, J.jsx)(a, {
      as: `span`,
      variant: `ui-sm`,
      color: r === `notAllowed` || r === `failed` ? `critical` : `secondary`,
      role: `status`,
      "data-testid": B.clips.staffCreateTestClipOutcome,
      "data-outcome": r,
      children: e(`clips.staff.testClipOutcome.${r}`),
    }),
    children: (0, J.jsx)(i, {
      size: `md`,
      variant: `secondary`,
      loading: n.isPending,
      onClick: () => n.mutate(),
      "data-testid": B.clips.staffCreateTestClip,
      children: e(`clips.staff.testClipButton`),
    }),
  });
}
function Re({ pending: e, outcome: t, onCancel: r, onConfirm: s }) {
  let { t: c } = V(`app`);
  return (0, J.jsxs)(o, {
    isOpen: !0,
    onClose: () => {
      e || r();
    },
    title: c(`clips.staff.unlinkTitle`),
    showCloseButton: !1,
    variant: `v2`,
    titleGap: `sm`,
    size: `w472`,
    footer: (0, J.jsxs)(n, {
      children: [
        (0, J.jsx)(i, {
          type: `button`,
          variant: `secondary`,
          disabled: e,
          onClick: r,
          children: c(`clips.staff.unlinkCancel`),
        }),
        (0, J.jsx)(i, {
          type: `button`,
          variant: `danger`,
          loading: e,
          onClick: s,
          "data-testid": B.clips.staffUnlinkConfirm,
          children: c(`clips.staff.unlinkConfirm`),
        }),
      ],
    }),
    children: [
      (0, J.jsx)(a, { as: `p`, children: c(`clips.staff.unlinkBody`) }),
      (t === `rateLimited` || t === `failed`) &&
        (0, J.jsx)(a, {
          as: `p`,
          color: `critical`,
          role: `alert`,
          "data-testid": B.clips.staffUnlinkOutcome,
          "data-outcome": t,
          children: c(
            t === `rateLimited` ? `clips.staff.unlinkRateLimited` : `clips.staff.unlinkFailed`,
          ),
        }),
    ],
  });
}
function ze() {
  return R({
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
    { data: r } = d(),
    { data: a } = S(),
    { data: o } = ze(),
    { data: s } = R({
      queryKey: [`eos-sdk-version`],
      queryFn: () => K(`get_eos_sdk_version`),
      staleTime: 1 / 0,
      gcTime: 1 / 0,
    }),
    { data: c } = R({
      queryKey: [`runtime-versions`],
      queryFn: () => K(`get_runtime_versions`),
      staleTime: 1 / 0,
      gcTime: 1 / 0,
    }),
    l = h((e) => e.mode),
    u = h((e) => e.targetVersion),
    f = h((e) => e.decision),
    [p, m] = (0, q.useState)(``),
    [g, _] = (0, q.useState)(``),
    [v, y] = (0, q.useState)(``),
    [b, x] = (0, q.useState)(``),
    [w, T] = (0, q.useState)(``),
    [E, D] = (0, q.useState)(!1);
  (0, q.useEffect)(() => {
    let e = !1;
    return (
      (async () => {
        try {
          let [t, n] = await Promise.all([ee(), C()]);
          e || (m(t), _(n));
        } catch (e) {
          z(
            `warn`,
            `Settings.BuildDetails.VersionLookupFailed`,
            `BuildDetails: failed to resolve version`,
            { ...F(e), context: { error: String(e) } },
          );
        }
        try {
          let t = await se(
            () => import(`./dist-js-BnJI2btA.js`).then((e) => e.t),
            __vite__mapDeps([0, 1, 2, 3]),
          );
          if (e) return;
          y(`${t.platform()}-${t.arch()}`);
          let [n, r] = await Promise.all([
            Promise.resolve(t.version()),
            Promise.resolve(t.locale()),
          ]);
          e || (x(n), T(r ?? ``));
        } catch (e) {
          z(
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
    (0, q.useEffect)(() => {
      if (!E) return;
      let e = setTimeout(() => D(!1), 1500);
      return () => clearTimeout(e);
    }, [E]);
  let ne = r ? `${r.value} (${r.source})` : `—`,
    O = u ? `${l} → ${u}` : l,
    k = c?.overlayOwner ? `${c.overlayVersion ?? `—`} (${c.overlayOwner})` : `—`,
    A = w ? `${t.language} (OS: ${w})` : t.language,
    j = [
      [e(`developer.buildDetails.version`), p || `—`],
      [e(`developer.buildDetails.buildType`), n],
      [e(`developer.buildDetails.launcherPath`), o || `—`],
      [e(`developer.buildDetails.environment`), ne],
      [e(`developer.buildDetails.releaseChannel`), a ?? `—`],
      [e(`developer.buildDetails.selfUpdate`), O],
      [e(`developer.buildDetails.decision`), f],
      [e(`developer.buildDetails.platform`), v || `—`],
      [e(`developer.buildDetails.osVersion`), b || `—`],
      [e(`developer.buildDetails.tauriVersion`), g || `—`],
      [e(`developer.buildDetails.webviewVersion`), c?.webview || `—`],
      [e(`developer.buildDetails.eosSdkVersion`), s || `—`],
      [e(`developer.buildDetails.overlay`), k],
      [e(`developer.buildDetails.locale`), A],
    ],
    M = async () => {
      let e = j
        .map(([e, t]) => `${e}: ${t}`)
        .join(`
`);
      if (!navigator.clipboard)
        z(
          `warn`,
          `Settings.BuildDetails.ClipboardUnavailable`,
          `BuildDetails: clipboard unavailable`,
        );
      else
        try {
          await navigator.clipboard.writeText(e), D(!0);
        } catch (e) {
          z(
            `warn`,
            `Settings.BuildDetails.ClipboardWriteFailed`,
            `BuildDetails: clipboard write failed`,
            { ...F(e), context: { error: String(e) } },
          );
        }
    };
  return (0, J.jsxs)(`div`, {
    className: Z.body,
    children: [
      (0, J.jsx)(`dl`, {
        className: Z.grid,
        children: j.map(([e, t]) =>
          (0, J.jsxs)(
            `div`,
            {
              className: Z.row,
              children: [
                (0, J.jsx)(`dt`, { className: Z.label, children: e }),
                (0, J.jsx)(`dd`, {
                  className: Z.value,
                  children: (0, J.jsx)(te, { dir: `ltr`, children: t }),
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
        onClick: () => void M(),
        children: e(E ? `developer.buildDetails.copied` : `developer.buildDetails.copy`),
      }),
    ],
  });
}
var Ve = { disclosure: `hxsBPzYO`, chevron: `_0a6S4pbj`, chevronOpen: `gvcvOVeL` };
function He({ label: e, children: t, id: n, defaultOpen: r = !1, "data-testid": i }) {
  let a = me((e) => n !== void 0 && e.target === n),
    [o, s] = (0, q.useState)(r || a);
  (0, q.useEffect)(() => {
    a && s(!0);
  }, [a]);
  let c = (0, q.useId)();
  return (0, J.jsxs)(`div`, {
    className: Ve.disclosure,
    id: n,
    children: [
      (0, J.jsx)(k, {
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
  let { t: r } = V(`settings`),
    { t: a } = V(`errors`);
  return (0, J.jsx)(o, {
    isOpen: !0,
    onClose: t,
    title: r(`developer.installCheck.modalTitle`),
    size: `lg`,
    bodyScroll: !0,
    "data-testid": B.settingsPage.installCheckModal,
    footer: (0, J.jsx)(n, {
      children: (0, J.jsx)(i, {
        type: `button`,
        variant: `primary`,
        onClick: t,
        "data-testid": B.settingsPage.installCheckClose,
        children: r(`developer.installCheck.close`),
      }),
    }),
    children:
      e.kind === `failed`
        ? (0, J.jsx)(Ke, {
            testId: B.settingsPage.installCheckFailed,
            title: r(`developer.installCheck.failedTitle`),
            body: N(e.error, a),
          })
        : e.result.status === `busy`
          ? (0, J.jsx)(Ke, {
              testId: B.settingsPage.installCheckBusy,
              title: r(`developer.installCheck.refusedTitle`),
              body: r(`developer.installCheck.refusedBody`),
            })
          : e.result.status === `clean`
            ? (0, J.jsx)(Ke, {
                testId: B.settingsPage.installCheckAllClear,
                title: r(`developer.installCheck.allClearTitle`),
                body: r(`developer.installCheck.allClearBody`),
              })
            : (0, J.jsx)(qe, { result: e.result }),
  });
}
function Ke({ testId: e, title: t, body: n }) {
  return (0, J.jsxs)(`div`, {
    className: $.message,
    "data-testid": e,
    children: [
      (0, J.jsx)(a, { as: `p`, variant: `heading-sm`, className: $.title, children: t }),
      (0, J.jsx)(a, { as: `p`, variant: `body-md`, color: `secondary`, children: n }),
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
  return (0, J.jsx)(a, { as: `h3`, variant: `heading-sm`, className: $.title, children: e });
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
      (0, J.jsx)(a, {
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
    { t: n } = V(`errors`);
  return (0, J.jsxs)(`section`, {
    className: $.section,
    children: [
      (0, J.jsx)(Je, { children: t(`developer.installCheck.uploadTitle`) }),
      e.referenceCode
        ? (0, J.jsxs)(J.Fragment, {
            children: [
              (0, J.jsx)(a, {
                as: `p`,
                variant: `body-md`,
                color: `secondary`,
                children: t(`developer.installCheck.uploadBody`),
              }),
              (0, J.jsx)($e, { code: e.referenceCode }),
            ],
          })
        : (0, J.jsx)(a, {
            as: `p`,
            variant: `body-md`,
            color: `critical`,
            "data-testid": B.settingsPage.installCheckUploadError,
            children: t(`developer.installCheck.uploadFailed`, { error: N(e.uploadError, n) }),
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
        children: (0, J.jsx)(te, { dir: `ltr`, children: ne(e) }),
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
        let e = await _e.runInstallCheck(t.language, O);
        e.status === `ok`
          ? o({ kind: `result`, result: e.data })
          : (z(`warn`, `Settings.Staff.InstallCheckFailed`, `install data check failed`, {
              ...F(e.error),
            }),
            o({ kind: `failed`, error: e.error }));
      } catch (e) {
        z(`warn`, `Settings.Staff.InstallCheckFailed`, `install data check failed`, { ...F(e) }),
          o({ kind: `failed`, error: e });
      } finally {
        r(!1);
      }
    };
  return (0, J.jsxs)(J.Fragment, {
    children: [
      (0, J.jsx)(k, {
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
    n = M(`preferredCdnOrigin`),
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
  return (0, J.jsx)(k, {
    id: `preferred-cdn`,
    label: e(`developer.preferredCdn.label`),
    description: e(`developer.preferredCdn.description`),
    "data-testid": B.settingsPage.preferredCdnDropdown,
    children: ({ labelId: e, descriptionId: i }) =>
      (0, J.jsx)(H, {
        trigger: (0, J.jsx)(j, { label: r }),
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
  return R({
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
    t = L(),
    { data: n = null } = G(),
    r = g(),
    [i, a] = (0, q.useState)(null),
    [o, s] = (0, q.useState)(`idle`),
    [c, l] = (0, q.useState)(null),
    { data: d } = ft(),
    f = n?.socialOverlayUrl ?? ``,
    p = i ?? f,
    m = (0, q.useCallback)((e) => {
      a(e), s((e) => (e === `error` ? `idle` : e));
    }, []),
    _ = (0, q.useCallback)(async () => {
      let e = p.trim();
      s(`applying`), l(null);
      try {
        await K(`patch_settings`, { patch: { socialOverlayUrl: e === `` ? null : e } });
      } catch (e) {
        z(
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
        await u();
      } catch (e) {
        z(
          `warn`,
          `Settings.Staff.SocialOverlayRelaunchFailed`,
          `Failed to relaunch for the social overlay build`,
          { ...F(e), context: { error: e } },
        ),
          s(`idle`);
      }
    }, [p]),
    v = w(),
    S = v.value,
    C = ve(pt, 20),
    T = ve(mt, 1.5),
    E = ut(ve(ct, null), C),
    ee = Number.isFinite(C) ? C : 20,
    te = Number.isFinite(T) && T > 0 ? T : 0,
    D = Math.max(1, Math.round(ee)),
    ne = Math.max(D, Math.round(ee * (1 + te))),
    O = (t) =>
      t === `normal`
        ? e(`developer.buildPolling.options.normal`, { min: D, max: ne })
        : e(`developer.buildPolling.options.${t}`, { minutes: E[t] }),
    k = dt.map((e) => ({ value: e, label: O(e) })),
    A = O(n?.devBuildPollingTierChoice ?? `turbo`),
    j = h((e) => e.cdnBaseUrls),
    M = h((e) => e.currentVersion),
    N = b((e) => e.version),
    P = b((e) => e.status),
    re = b((e) => e.errorKind),
    ie = b((e) => e.errorFileName),
    I = b((e) => e.lazy),
    R = b((e) => e.source),
    ae = b((e) => e.buildinfoPath),
    oe = b((e) => y(e.progress));
  (0, q.useEffect)(() => {
    let { source: e, status: t, setSource: n } = b.getState();
    e !== `version` && t !== `patching` && t !== `staged` && n(`version`);
  }, []);
  let B = R === `version` ? N.trim() : (ae ?? ``),
    H = (0, q.useCallback)(async () => {
      if (!B || S === null) return;
      let e = b.getState();
      if (e.status === `patching`) return;
      let n = I ? `lazy` : `install`;
      e.start(R === `version` ? B : ``, n);
      try {
        let e = await x({
          source: R,
          target: B,
          mode: n,
          currentVersion: M,
          cdnBaseUrls: j,
          releaseChannel: S,
          queryClient: t,
        });
        if (e) {
          b.getState().finish(`error`, e.kind, e.fileName), gt(e.error);
          return;
        }
        if (n === `lazy`) {
          b.getState().finish(`staged`);
          return;
        }
        await u();
      } catch (e) {
        gt(e), b.getState().finish(`error`);
      }
    }, [B, R, I, j, M, S, t]),
    U = (0, q.useCallback)(async () => {
      try {
        let { open: t } = await se(
            async () => {
              let { open: e } = await import(`./dist-js-hg1OjdjR.js`);
              return { open: e };
            },
            __vite__mapDeps([4, 2, 1, 3]),
          ),
          n = await t({
            multiple: !1,
            filters: [{ name: e(`developer.patchBuildinfoFilter`), extensions: [`json`] }],
          });
        typeof n == `string` && n && b.getState().setBuildinfoPath(n);
      } catch (e) {
        z(`warn`, `Settings.Staff.PatchBundlePickFailed`, `Patch to tag file picker failed`, {
          ...F(e),
          context: { error: e },
        });
      }
    }, [e]),
    [ue, W] = (0, q.useState)(`idle`),
    de = (0, q.useCallback)(async () => {
      W(`restarting`);
      try {
        await u();
      } catch (e) {
        z(`warn`, `Settings.Staff.RestartFailed`, `Restart failed`, {
          ...F(e),
          context: { error: e },
        }),
          W(`error`);
      }
    }, []),
    [fe, pe] = (0, q.useState)(() => ce() === `rtl`),
    me = (0, q.useCallback)((e) => {
      pe(e), le(e ? `rtl` : null), window.location.reload();
    }, []),
    he = b((e) => e.setVersion),
    ge = b((e) => e.setLazy),
    _e = b((e) => e.setSource);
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
      value: S,
    },
    buildPolling: { label: A, options: k },
    socialOverlay: {
      url: p,
      onUrlChange: m,
      run: _,
      status: o,
      errorMessage: c,
      placeholder: d?.suggestedUrl ?? ``,
      disabled: n === null || o === `applying` || p.trim() === f.trim(),
    },
    patch: {
      version: N,
      onVersionChange: he,
      run: H,
      status: P,
      errorKind: re,
      errorFileName: ie,
      percent: P === `patching` ? oe : null,
      lazy: I,
      onLazyChange: ge,
      source: R,
      onSourceChange: _e,
      buildinfoPath: ae,
      browse: U,
      disabled: !B || P === `patching` || S === null,
      switchesToManual: S !== null && S !== `manual`,
    },
    restart: { run: de, status: ue, disabled: ue === `restarting` },
    forceRtl: { enabled: fe, onChange: me },
  };
}
function gt(e) {
  z(`warn`, `Settings.Staff.PatchToTagFailed`, `Patch to tag failed`, {
    ...F(e),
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
  return R({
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
    n = L(),
    { data: r = null } = G(),
    i = M(`egsZeroTrust`),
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
          ...F(e),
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
            { ...F(e) },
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
          ...F(e),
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
            { ...F(e) },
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
function Ot({ onViewLdFlags: e, onViewAdvancedPerformance: n, onViewV1Migration: o }) {
  let { t: u } = V([`settings`, `app`]),
    { data: d = null } = G(),
    h = ht(),
    g = _(),
    y = St(),
    b = at().length > 0,
    x = At(),
    S = x.profile,
    C = m(),
    w = D(),
    T = ie(),
    E = M(`devBuildPollingTierChoice`),
    ee = M(`externalRescanIntervalMinutes`),
    te = M(`retryCanceledUpdates`),
    ne = M(`autoUpdateInactiveTitles`),
    O = M(`showBuildBadges`),
    N = M(`showPerformanceOverlay`),
    F = M(`showLogConsole`),
    I = re(),
    L = M(`showDownloadDebugInfo`),
    R = M(`hideSocialPanel`),
    ae = M(`controllerSupportEnabled`),
    oe = M(`controllerAllGamesEnabled`),
    z = M(`fabStyleOverrides`),
    se = M(`clipsDebugOverride`),
    ce = P(),
    { rebuildWebview: le } = v(),
    U = d === null,
    ue = p(),
    W = (e) => {
      let t = We(e);
      return u(
        t
          ? `settings:developer.externalRescan.options.${t.tier}`
          : `settings:developer.externalRescan.option`,
        { minutes: e },
      );
    };
  return (0, J.jsxs)(l, {
    gap: `48`,
    fullWidth: !0,
    "data-testid": B.settingsPage.egStaffSection,
    children: [
      (0, J.jsxs)(A, {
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
          ce !== `Linux` &&
            (0, J.jsx)(k, {
              id: `clips-debug-override`,
              label: u(`settings:developer.clipsDebugOverride.label`),
              description: u(`settings:developer.clipsDebugOverride.description`),
              "data-testid": B.settingsPage.clipsDebugOverride,
              children: ({ labelId: e, descriptionId: t }) =>
                (0, J.jsx)(H, {
                  trigger: (0, J.jsx)(j, {
                    label: u(
                      `settings:developer.clipsDebugOverride.options.${d?.clipsDebugOverride ?? `follow`}`,
                    ),
                  }),
                  items: Et.map((e) => ({
                    value: e,
                    label: u(`settings:developer.clipsDebugOverride.options.${e}`),
                    testId: `${B.settingsPage.clipsDebugOverride}-${e}`,
                  })),
                  onSelect: (e) => void se.setValue(e),
                  matchTriggerWidth: !0,
                  disabled: U,
                  "aria-labelledby": e,
                  "aria-describedby": t,
                }),
            }),
          ue &&
            (0, J.jsx)(He, {
              id: `clips-staff`,
              label: u(`app:clips.staff.heading`),
              "data-testid": B.clips.staffSection,
              children: (0, J.jsx)(Pe, {}),
            }),
          (0, J.jsx)(k, {
            id: `environment`,
            label: u(`settings:developer.environment`),
            children: ({ labelId: e }) =>
              (0, J.jsx)(H, {
                trigger: (0, J.jsx)(j, { label: h.environment.label }),
                items: h.environment.options,
                onSelect: h.environment.onSelect,
                matchTriggerWidth: !0,
                disabled: h.environment.disabled,
                "aria-labelledby": e,
              }),
          }),
          (0, J.jsx)(k, {
            id: `release-channel`,
            label: u(`settings:releaseChannel.heading`),
            info: (0, J.jsx)(jt, {}),
            "data-testid": B.settingsPage.releaseChannelDropdown,
            children: ({ labelId: e }) =>
              (0, J.jsx)(H, {
                trigger: (0, J.jsx)(j, { label: h.releaseChannel.label }),
                items: h.releaseChannel.options,
                onSelect: h.releaseChannel.onSelect,
                matchTriggerWidth: !0,
                disabled: h.releaseChannel.disabled,
                "aria-labelledby": e,
              }),
          }),
          (0, J.jsx)(k, {
            id: `patch-version`,
            layout: `stacked`,
            label: u(`settings:developer.patchToTag`),
            description: h.patch.switchesToManual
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
                    value: h.patch.source,
                    onChange: (e) => h.patch.onSourceChange(e),
                    disabled: h.patch.status === `patching`,
                    "data-testid": B.settingsPage.patchSource,
                  }),
                  (0, J.jsxs)(`div`, {
                    className: Q.stackedFieldControls,
                    children: [
                      h.patch.source === `version`
                        ? (0, J.jsx)(s, {
                            value: h.patch.version,
                            onChange: h.patch.onVersionChange,
                            dir: `ltr`,
                            spellCheck: !1,
                            placeholder: u(`settings:developer.patchPlaceholder`),
                            disabled: h.patch.status === `patching`,
                            "aria-labelledby": e,
                            className: Q.stackedInput,
                            "data-testid": B.settingsPage.patchVersionField,
                          })
                        : (0, J.jsxs)(J.Fragment, {
                            children: [
                              (0, J.jsx)(s, {
                                value: h.patch.buildinfoPath ?? ``,
                                onChange: () => {},
                                readOnly: !0,
                                dir: `ltr`,
                                placeholder: u(`settings:developer.patchLocalPlaceholder`),
                                disabled: h.patch.status === `patching`,
                                "aria-labelledby": e,
                                className: Q.stackedInput,
                                "data-testid": B.settingsPage.patchBuildinfoPathField,
                              }),
                              (0, J.jsx)(i, {
                                variant: `secondary`,
                                size: `md`,
                                "data-testid": B.settingsPage.patchBrowseButton,
                                onClick: () => void h.patch.browse(),
                                disabled: h.patch.status === `patching`,
                                children: u(`settings:developer.patchBrowse`),
                              }),
                            ],
                          }),
                      (0, J.jsx)(i, {
                        variant: `secondary`,
                        size: `md`,
                        "data-testid": B.settingsPage.patchButton,
                        onClick: () => void h.patch.run(),
                        disabled: h.patch.disabled,
                        loading: h.patch.status === `patching`,
                        children: u(`settings:developer.patch`),
                      }),
                    ],
                  }),
                  (0, J.jsx)(r, {
                    checked: h.patch.lazy,
                    onClick: () => h.patch.onLazyChange(!h.patch.lazy),
                    label: u(`settings:developer.patchLazy`),
                    buttonProps: { disabled: h.patch.status === `patching` },
                    "data-testid": B.settingsPage.patchLazyCheckbox,
                  }),
                  h.patch.percent !== null &&
                    (0, J.jsx)(a, {
                      as: `p`,
                      variant: `ui-sm`,
                      "data-testid": B.settingsPage.patchProgress,
                      children: u(`settings:developer.patchDownloading`, {
                        percent: g(h.patch.percent),
                      }),
                    }),
                  h.patch.status === `staged` &&
                    (0, J.jsx)(a, {
                      as: `p`,
                      variant: `ui-sm`,
                      role: `status`,
                      "data-testid": B.settingsPage.patchLazyStaged,
                      children: u(
                        h.patch.source === `localFile`
                          ? `settings:developer.patchLocalStaged`
                          : `settings:developer.patchLazyStaged`,
                        { label: u(`app:update.restartToUpdate`) },
                      ),
                    }),
                  h.patch.status === `error` &&
                    (0, J.jsx)(a, {
                      as: `p`,
                      variant: `ui-sm`,
                      color: `critical`,
                      role: `alert`,
                      "data-testid": B.settingsPage.patchError,
                      "data-error-kind": h.patch.errorKind,
                      children: u(`settings:developer.patchError.${h.patch.errorKind}`, {
                        fileName: h.patch.errorFileName,
                      }),
                    }),
                ],
              }),
          }),
          (0, J.jsx)(k, {
            id: `show-build-badges`,
            label: u(`settings:developer.showBuildBadges`),
            description: u(`settings:developer.showBuildBadgesDescription`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, J.jsx)(c, {
                size: `lg`,
                checked: d?.showBuildBadges ?? !0,
                onChange: (e) => void O.setValue(e),
                disabled: U,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, J.jsx)(k, {
            id: `whats-new-popup`,
            label: u(`settings:developer.whatsNewPopup.label`),
            description: u(`settings:developer.whatsNewPopup.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, J.jsx)(i, {
                variant: `secondary`,
                size: `md`,
                "data-testid": B.settingsPage.showWhatsNewPopup,
                onClick: () => {
                  me.getState().close(), f.getState().openStartupPreview();
                },
                "aria-labelledby": e,
                "aria-describedby": t,
                children: u(`settings:developer.show`),
              }),
          }),
        ],
      }),
      (0, J.jsxs)(A, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.downloads`),
        children: [
          b && (0, J.jsx)(st, {}),
          (0, J.jsx)(k, {
            id: `retry-canceled-updates`,
            label: u(`settings:developer.retryCanceledUpdates.label`),
            description: u(`settings:developer.retryCanceledUpdates.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, J.jsx)(c, {
                size: `lg`,
                checked: d?.retryCanceledUpdates ?? !1,
                onChange: (e) => void te.setValue(e),
                disabled: U,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, J.jsx)(k, {
            id: `auto-update-inactive-titles`,
            label: u(`settings:developer.autoUpdateInactiveTitles.label`),
            description: u(`settings:developer.autoUpdateInactiveTitles.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, J.jsx)(c, {
                size: `lg`,
                checked: d?.autoUpdateInactiveTitles ?? !1,
                onChange: (e) => void ne.setValue(e),
                disabled: U,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, J.jsx)(k, {
            id: `build-polling`,
            label: u(`settings:developer.buildPolling.label`),
            description: u(`settings:developer.buildPolling.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, J.jsx)(H, {
                trigger: (0, J.jsx)(j, { label: h.buildPolling.label }),
                items: h.buildPolling.options,
                onSelect: (e) => void E.setValue(e),
                matchTriggerWidth: !0,
                disabled: U,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, J.jsx)(k, {
            id: `external-rescan-interval`,
            label: u(`settings:developer.externalRescan.label`),
            description: u(`settings:developer.externalRescan.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, J.jsx)(H, {
                trigger: (0, J.jsx)(j, { label: W(d?.externalRescanIntervalMinutes ?? 20) }),
                items: Ue.map(({ minutes: e }) => ({ value: String(e), label: W(e) })),
                onSelect: (e) => void ee.setValue(Number(e)),
                matchTriggerWidth: !0,
                disabled: U,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, J.jsx)(k, {
            id: `download-debug-info`,
            label: u(`settings:developer.showDownloadDebugInfo`),
            "data-testid": B.settingsPage.showDownloadDebugInfoToggle,
            children: ({ labelId: e }) =>
              (0, J.jsx)(c, {
                size: `lg`,
                checked: d?.showDownloadDebugInfo ?? !1,
                onChange: (e) => void L.setValue(e),
                disabled: U,
                "aria-labelledby": e,
              }),
          }),
        ],
      }),
      (0, J.jsxs)(A, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.storeAndFab`),
        children: [
          (0, J.jsx)(k, {
            id: `egs-zero-trust`,
            label: u(`settings:developer.egsZeroTrust.label`),
            description: u(`settings:developer.egsZeroTrust.description`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, J.jsx)(c, {
                size: `lg`,
                checked: y.enabled,
                onChange: (e) => void y.setEnabled(e),
                disabled: y.disabled,
                loading: y.signIn.status === `busy`,
                "aria-labelledby": e,
                "aria-describedby": t,
                "data-testid": B.settingsPage.egsZeroTrustToggle,
              }),
          }),
          y.enabled &&
            (0, J.jsx)(k, {
              id: `egs-zero-trust-sign-in`,
              label: u(`settings:developer.egsZeroTrust.signIn.label`),
              descriptionNode: (0, J.jsx)(kt, { zeroTrust: y }),
              children: ({ labelId: e, descriptionId: t }) =>
                (0, J.jsx)(i, {
                  variant: `secondary`,
                  size: `md`,
                  onClick: () => void y.signIn.run(),
                  disabled: y.signIn.status === `busy`,
                  loading: y.signIn.status === `busy`,
                  "aria-describedby": [e, t].filter(Boolean).join(` `),
                  "data-testid": B.settingsPage.egsZeroTrustSignInButton,
                  children: u(`settings:developer.egsZeroTrust.signIn.action`),
                }),
            }),
          y.enabled &&
            (0, J.jsx)(He, {
              id: `egs-zero-trust-paste`,
              label: u(`settings:developer.egsZeroTrust.paste.label`),
              children: (0, J.jsxs)(`div`, {
                className: `${Q.stackedField} ${Q.disclosureBody}`,
                children: [
                  (0, J.jsx)(a, {
                    as: `p`,
                    variant: `ui-sm`,
                    color: `secondary`,
                    children: u(`settings:developer.egsZeroTrust.paste.description`),
                  }),
                  (0, J.jsxs)(`div`, {
                    className: Q.stackedFieldControls,
                    children: [
                      (0, J.jsx)(s, {
                        value: y.paste.value,
                        onChange: y.paste.onChange,
                        dir: `ltr`,
                        spellCheck: !1,
                        placeholder: u(`settings:developer.egsZeroTrust.paste.placeholder`),
                        disabled: y.paste.status === `applying`,
                        "aria-label": u(`settings:developer.egsZeroTrust.paste.label`),
                        className: Q.stackedInput,
                        "data-testid": B.settingsPage.egsZeroTrustPasteField,
                      }),
                      (0, J.jsx)(i, {
                        variant: `secondary`,
                        size: `md`,
                        onClick: () => void y.paste.run(),
                        disabled: y.paste.disabled,
                        loading: y.paste.status === `applying`,
                        "data-testid": B.settingsPage.egsZeroTrustPasteApplyButton,
                        children: u(`settings:developer.egsZeroTrust.paste.apply`),
                      }),
                      (0, J.jsx)(i, {
                        variant: `secondary`,
                        size: `md`,
                        onClick: () => void y.paste.openInBrowser(),
                        disabled: !y.paste.canOpenInBrowser,
                        "data-testid": B.settingsPage.egsZeroTrustOpenInBrowserButton,
                        children: u(`settings:developer.egsZeroTrust.paste.openInBrowser`),
                      }),
                    ],
                  }),
                  y.paste.status === `error` &&
                    (0, J.jsx)(a, {
                      as: `p`,
                      variant: `ui-sm`,
                      color: `critical`,
                      role: `alert`,
                      children:
                        y.paste.errorMessage ?? u(`settings:developer.egsZeroTrust.paste.error`),
                    }),
                ],
              }),
            }),
          (0, J.jsx)(k, {
            id: `fab-style-overrides`,
            label: u(`settings:developer.fabStyleOverrides`),
            description: u(`settings:developer.fabStyleOverridesDescription`),
            "data-testid": B.settingsPage.fabStyleOverridesToggle,
            children: ({ labelId: e }) =>
              (0, J.jsx)(c, {
                size: `lg`,
                checked: d?.fabStyleOverrides ?? !0,
                onChange: (e) =>
                  void z.setValue(e).then((e) => {
                    e && le();
                  }),
                disabled: U,
                "aria-labelledby": e,
              }),
          }),
        ],
      }),
      (0, J.jsxs)(A, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.social`),
        children: [
          (0, J.jsx)(k, {
            id: `hide-social-panel`,
            label: u(`settings:developer.hideSocialPanel`),
            description: u(`settings:developer.hideSocialPanelDescription`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, J.jsx)(c, {
                size: `lg`,
                checked: d?.hideSocialPanel ?? !1,
                onChange: (e) => void R.setValue(e),
                disabled: U,
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          (0, J.jsx)(k, {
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
                        value: h.socialOverlay.url,
                        onChange: h.socialOverlay.onUrlChange,
                        dir: `ltr`,
                        spellCheck: !1,
                        placeholder: h.socialOverlay.placeholder,
                        disabled: h.socialOverlay.status === `applying`,
                        "aria-labelledby": e,
                        "aria-describedby": t,
                        className: Q.stackedInput,
                      }),
                      (0, J.jsx)(i, {
                        variant: `secondary`,
                        size: `md`,
                        onClick: () => void h.socialOverlay.run(),
                        disabled: h.socialOverlay.disabled,
                        loading: h.socialOverlay.status === `applying`,
                        children: u(`settings:developer.socialOverlay.load`),
                      }),
                    ],
                  }),
                  h.socialOverlay.status === `error` &&
                    (0, J.jsx)(a, {
                      as: `p`,
                      variant: `ui-sm`,
                      color: `critical`,
                      role: `alert`,
                      children:
                        h.socialOverlay.errorMessage ?? u(`settings:developer.socialOverlay.error`),
                    }),
                ],
              }),
          }),
        ],
      }),
      ce === `Windows` &&
        (0, J.jsxs)(A, {
          headingStyle: `heading`,
          heading: u(`settings:developer.groups.controllers`),
          children: [
            (0, J.jsx)(k, {
              id: `controller-support`,
              label: u(`settings:developer.controllerSupport`),
              description: u(`settings:developer.controllerSupportDescription`),
              children: ({ labelId: e, descriptionId: t }) =>
                (0, J.jsx)(c, {
                  size: `lg`,
                  checked: d?.controllerSupportEnabled ?? !1,
                  onChange: (e) => void ae.setValue(e),
                  disabled: U,
                  "aria-labelledby": e,
                  "aria-describedby": t,
                  "data-testid": B.settingsPage.controllerSupportToggle,
                }),
            }),
            (0, J.jsx)(k, {
              id: `controller-all-games`,
              label: u(`settings:developer.controllerAllGames`),
              description: u(`settings:developer.controllerAllGamesDescription`),
              children: ({ labelId: e, descriptionId: t }) =>
                (0, J.jsx)(c, {
                  size: `lg`,
                  checked: d?.controllerAllGamesEnabled ?? !1,
                  onChange: (e) => void oe.setValue(e),
                  disabled: U || !(d?.controllerSupportEnabled ?? !1),
                  "aria-labelledby": e,
                  "aria-describedby": t,
                  "data-testid": B.settingsPage.controllerAllGamesToggle,
                }),
            }),
          ],
        }),
      (S !== null || T) &&
        (0, J.jsxs)(A, {
          headingStyle: `heading`,
          heading: u(`settings:developer.groups.performance`),
          children: [
            S !== null &&
              x.hasPresets &&
              (0, J.jsx)(k, {
                id: `performance`,
                label: u(`settings:performanceProfile.preset.heading`),
                info: (0, J.jsx)(Mt, {}),
                "data-testid": B.settingsPage.perfProfilePresetDropdown,
                children: ({ labelId: e }) =>
                  (0, J.jsx)(H, {
                    trigger: (0, J.jsx)(j, {
                      label: u(
                        `settings:performanceProfile.preset.${S.pendingSettings.preset}.label`,
                      ),
                    }),
                    items: x.presetItems,
                    onSelect: (e) => void S.setPreset(e),
                    matchTriggerWidth: !0,
                    "aria-labelledby": e,
                    triggerDataValue: S.pendingSettings.preset,
                  }),
              }),
            S !== null &&
              x.hasPresets &&
              (0, J.jsx)(k, {
                id: `advanced-performance`,
                label: u(`settings:performanceProfile.advancedOptions.label`),
                description: u(`settings:performanceProfile.advancedOptions.description`),
                children: ({ labelId: e }) =>
                  (0, J.jsx)(i, {
                    variant: `secondary`,
                    size: `md`,
                    onClick: n,
                    "aria-describedby": e,
                    "data-testid": B.settingsPage.perfProfileAdvancedOptionsButton,
                    children: u(`settings:developer.view`),
                  }),
              }),
            S !== null &&
              !x.hasPresets &&
              (0, J.jsx)(k, {
                id: `unload-store-and-fab`,
                label: u(`settings:performanceProfile.unloadAfter.label`),
                "data-testid": B.settingsPage.perfProfileUnloadAfterDropdown,
                children: ({ labelId: e }) =>
                  (0, J.jsx)(H, {
                    trigger: (0, J.jsx)(j, {
                      label: u(
                        `settings:performanceProfile.unloadAfter.options.${S.effectivePending.destroyBackgroundedTabs}`,
                      ),
                    }),
                    items: x.unloadItems,
                    onSelect: (e) => void S.setLiveFlag(`destroyBackgroundedTabs`, e),
                    matchTriggerWidth: !0,
                    "aria-labelledby": e,
                    triggerDataValue: S.effectivePending.destroyBackgroundedTabs,
                  }),
              }),
            S !== null &&
              !x.hasPresets &&
              (0, J.jsx)(k, {
                id: `preload-store`,
                label: u(`settings:performanceProfile.preloadStore.label`),
                "data-testid": B.settingsPage.perfProfilePreloadStoreToggle,
                children: ({ labelId: e }) =>
                  (0, J.jsx)(c, {
                    size: `lg`,
                    checked: S.effectivePending.prewarmStore,
                    onChange: (e) => void S.setLiveFlag(`prewarmStore`, e),
                    "aria-labelledby": e,
                  }),
              }),
            T &&
              (0, J.jsx)(k, {
                id: `show-performance-overlay`,
                label: u(`settings:developer.showPerformanceOverlay`),
                "data-testid": B.settingsPage.showPerformanceOverlayToggle,
                children: ({ labelId: e }) =>
                  (0, J.jsx)(c, {
                    size: `lg`,
                    checked: d?.showPerformanceOverlay ?? !1,
                    onChange: (e) => void N.setValue(e),
                    disabled: U,
                    "aria-labelledby": e,
                  }),
              }),
          ],
        }),
      (0, J.jsxs)(A, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.diagnostics`),
        children: [
          I &&
            (0, J.jsx)(k, {
              id: `show-log-console`,
              label: u(`settings:developer.showLogConsole`),
              description: u(`settings:developer.showLogConsoleDescription`),
              "data-testid": B.settingsPage.showLogConsoleToggle,
              children: ({ labelId: e }) =>
                (0, J.jsx)(c, {
                  size: `lg`,
                  checked: d?.showLogConsole ?? !1,
                  onChange: (e) => void F.setValue(e),
                  disabled: U,
                  "aria-labelledby": e,
                }),
            }),
          (0, J.jsx)(k, {
            id: `force-rtl`,
            label: u(`settings:developer.forceRtl`),
            description: u(`settings:developer.forceRtlDescription`),
            children: ({ labelId: e, descriptionId: t }) =>
              (0, J.jsx)(c, {
                size: `lg`,
                checked: h.forceRtl.enabled,
                onChange: (e) => h.forceRtl.onChange(e),
                "aria-labelledby": e,
                "aria-describedby": t,
              }),
          }),
          C.active && w && (0, J.jsx)(et, {}),
          (0, J.jsx)(k, {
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
      (0, J.jsxs)(A, {
        headingStyle: `heading`,
        heading: u(`settings:developer.groups.tools`),
        children: [
          (0, J.jsx)(k, {
            id: `v1-migration`,
            label: u(`settings:developer.v1Migration.label`),
            description: u(`settings:developer.v1Migration.description`),
            children: ({ labelId: e }) =>
              (0, J.jsx)(i, {
                variant: `secondary`,
                size: `md`,
                onClick: o,
                "aria-describedby": e,
                children: u(`settings:developer.view`),
              }),
          }),
          (0, J.jsx)(k, {
            id: `restart-launcher`,
            label: u(`settings:developer.restart.label`),
            description:
              h.restart.status === `error` ? void 0 : u(`settings:developer.restart.description`),
            descriptionNode:
              h.restart.status === `error`
                ? (0, J.jsx)(a, {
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
                onClick: () => void h.restart.run(),
                disabled: h.restart.disabled,
                loading: h.restart.status === `restarting`,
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
    n = e.signIn.status,
    r =
      n === `cancelled`
        ? `developer.egsZeroTrust.signIn.cancelled`
        : n === `timedOut`
          ? `developer.egsZeroTrust.signIn.timedOut`
          : n === `error`
            ? `developer.egsZeroTrust.signIn.error`
            : null;
  return (0, J.jsxs)(J.Fragment, {
    children: [
      (0, J.jsx)(a, {
        as: `span`,
        variant: `ui-sm`,
        color: e.statusLine?.tone === `critical` ? `critical` : `secondary`,
        role: `status`,
        "data-testid": B.settingsPage.egsZeroTrustStatus,
        children: e.statusLine?.text ?? t(`developer.egsZeroTrust.signIn.description`),
      }),
      r !== null &&
        (0, J.jsxs)(a, {
          as: `span`,
          variant: `ui-sm`,
          color: `critical`,
          role: `alert`,
          children: [` `, t(r)],
        }),
    ],
  });
}
function At() {
  let { t: e } = V(`settings`),
    { data: t } = G(),
    n = T(t ?? null),
    r = P(),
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
        E.map((t) => ({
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
