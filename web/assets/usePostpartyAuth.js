import { Q as e } from "./notificationStore.js";
import { n as t } from "./bindings.js";
import { r as n } from "./unwrapResult.js";
import { c as r, i } from "./global.js";
import { t as a } from "./clipsQueryKeys.js";
var o = `mock-`,
  s = (e) => e.startsWith(o),
  c = {
    clips: !1,
    clipsOnAt: 0,
    expiryReminder: !1,
    listLoading: !1,
    playFailure: !1,
    latencyMs: 0,
    offline: !1,
    listFailure: `off`,
    nextPageFailure: !1,
    actionsFail: !1,
    ban: !1,
    consoles: !1,
    stickers: `off`,
    videoFailure: `off`,
    mockClipState: {},
  },
  l = i()((e) => ({
    ...c,
    setClips: (t) =>
      e((e) =>
        t === e.clips
          ? e
          : t
            ? { clips: t, clipsOnAt: Date.now(), mockClipState: {} }
            : { clips: t },
      ),
    setExpiryReminder: (t) => e({ expiryReminder: t }),
    setListLoading: (t) => e({ listLoading: t }),
    setPlayFailure: (t) => e({ playFailure: t }),
    setLatencyMs: (t) => e({ latencyMs: t }),
    setOffline: (t) => e({ offline: t }),
    setListFailure: (t) => e({ listFailure: t }),
    setNextPageFailure: (t) => e({ nextPageFailure: t }),
    setActionsFail: (t) => e({ actionsFail: t }),
    setBan: (t) => e({ ban: t }),
    setConsoles: (t) => e({ consoles: t }),
    setStickers: (t) => e({ stickers: t }),
    setVideoFailure: (t) => e({ videoFailure: t }),
    patchMockClip: (t, n) =>
      e((e) => {
        let r = e.mockClipState[t] ?? {},
          i = { ...r, ...n };
        return Object.keys(i).every((e) => i[e] === r[e])
          ? e
          : { mockClipState: { ...e.mockClipState, [t]: i } };
      }),
    resetMocks: () => e(c),
  })),
  u = new Set([
    `listClips`,
    `updateClip`,
    `getClip`,
    `deleteClip`,
    `deleteClips`,
    `saveEdit`,
    `listStickers`,
    `exportClip`,
  ]),
  d = new Set([`updateClip`, `deleteClip`, `deleteClips`, `saveEdit`]),
  f = { kind: `failed`, reason: `unavailable` };
function p(e) {
  switch (e.kind) {
    case `listClips`:
      return { kind: `clips`, result: f };
    case `updateClip`:
      return { kind: `update`, result: f };
    case `getClip`:
      return { kind: `clip`, result: f };
    case `deleteClip`:
      return { kind: `delete`, result: f };
    case `deleteClips`:
      return { kind: `deleteMany`, result: f };
    case `saveEdit`:
      return { kind: `edit`, result: f };
    case `listStickers`:
      return { kind: `stickers`, result: f };
    case `exportClip`:
      return {
        kind: `export`,
        result: { kind: `failed`, reason: { kind: `gallery`, reason: `unavailable` } },
      };
    default:
      return null;
  }
}
function m(e) {
  return e === `unsupported`
    ? { kind: `export`, result: { kind: `unsupported` } }
    : { kind: `export`, result: { kind: `failed`, reason: { kind: e } } };
}
function h(e) {
  let t = l.getState();
  return t.offline || (t.actionsFail && d.has(e.kind))
    ? p(e)
    : e.kind === `listStickers`
      ? t.stickers === `failed`
        ? p(e)
        : null
      : e.kind === `exportClip`
        ? t.videoFailure === `off`
          ? null
          : m(t.videoFailure)
        : e.kind === `listClips`
          ? e.cursor === null && t.listFailure !== `off`
            ? { kind: `clips`, result: { kind: `failed`, reason: t.listFailure } }
            : e.cursor !== null && t.nextPageFailure
              ? p(e)
              : null
          : null;
}
function g(e) {
  switch (e.kind) {
    case `updateClip`: {
      if (!s(e.originId)) return null;
      let t = {};
      return (
        e.favorite !== null && (t.favorite = e.favorite),
        e.viewed !== null && (t.viewed = e.viewed),
        e.removeExpiration && (t.expiresAt = null),
        l.getState().patchMockClip(e.originId, t),
        { kind: `update`, result: { kind: `updated` } }
      );
    }
    case `deleteClip`:
      return s(e.originId)
        ? (v([e.originId, ...e.editIds, ...e.reelIds]),
          { kind: `delete`, result: { kind: `deleted`, editsFailed: 0, failedReelIds: [] } })
        : null;
    case `deleteClips`:
      return e.groups.every((e) => s(e.originId))
        ? (v(e.groups.flatMap(_)), { kind: `deleteMany`, result: { kind: `deleted` } })
        : null;
    case `getClip`:
    case `saveEdit`:
      return s(e.originId) ? p(e) : null;
    case `exportClip`:
      return s(e.id) ? p(e) : null;
    default:
      return null;
  }
}
var _ = (e) => [e.originId, ...e.editIds, ...e.reelIds];
function v(e) {
  let { patchMockClip: t } = l.getState();
  for (let n of e) t(n, { deleted: !0 });
}
async function y(e, t) {
  let n = [...e.editIds, ...e.reelIds].filter(s);
  if (n.length === 0) return t(e);
  let r = (e) => e.filter((e) => !s(e)),
    i = await t({ ...e, editIds: r(e.editIds), reelIds: r(e.reelIds) });
  return i.kind === `delete` && i.result.kind === `deleted` && v(n), i;
}
async function b(e, t) {
  let n = e.groups.flatMap(_).filter(s);
  if (n.length === 0) return t(e);
  let r = (e) => e.filter((e) => !s(e)),
    i = e.groups
      .filter((e) => !s(e.originId))
      .map((e) => ({ ...e, editIds: r(e.editIds), reelIds: r(e.reelIds) })),
    a = await t({ ...e, groups: i });
  return a.kind === `deleteMany` && a.result.kind === `deleted` && v(n), a;
}
var x = 3;
function S(e) {
  if (e.kind !== `stickers` || e.result.kind !== `loaded`) return e;
  let { stickers: t } = e.result,
    n = t
      .filter((e) => e.source !== `otherGame` && e.source !== `custom`)
      .slice(0, x)
      .map((e) => ({ ...e, source: `custom` }));
  return { ...e, result: { ...e.result, stickers: [...n, ...t] } };
}
async function C(e, t) {
  let n = l.getState().stickers;
  if (n === `empty`)
    return (
      r(`debug`, `Clips.MockAnswered`, `mock answered listStickers`, {
        context: { action: e.kind, mock: `stickers` },
      }),
      { kind: `stickers`, result: { kind: `loaded`, stickers: [] } }
    );
  let i = await t(e);
  return n === `custom` ? S(i) : i;
}
function w(e, t) {
  return e.kind === `deleteClip`
    ? y(e, t)
    : e.kind === `deleteClips`
      ? b(e, t)
      : e.kind === `listStickers`
        ? C(e, t)
        : t(e);
}
async function T(e, t) {
  if (!u.has(e.kind)) return t(e);
  let { latencyMs: n } = l.getState();
  n > 0 && (await new Promise((e) => setTimeout(e, n)));
  let i = h(e);
  if (i)
    return (
      r(`debug`, `Clips.MockAnswered`, `mock failed ${e.kind}`, {
        context: { action: e.kind, mock: `failure` },
      }),
      i
    );
  let a = g(e);
  return a
    ? (r(`debug`, `Clips.MockAnswered`, `mock clip answered ${e.kind}`, {
        context: { action: e.kind, mock: `clip` },
      }),
      a)
    : w(e, t);
}
function E(e) {
  return T(e, (e) => n(t.postparty(e)));
}
async function D(e) {
  let t = await E(e);
  if (t.kind !== `auth`) throw Error(`postparty ${e.kind} answered ${t.kind}`);
  return t.state;
}
function O() {
  return { status: e({ queryKey: a, queryFn: () => D({ kind: `status` }) }) };
}
export { l as a, s as i, O as n, o as r, E as t };
//# sourceMappingURL=usePostpartyAuth.js.map
