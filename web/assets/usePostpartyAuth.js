import { tt as e } from "./notificationStore.js";
import { n as t } from "./bindings.js";
import { r as n } from "./unwrapResult.js";
import { i as r, l as i } from "./global.js";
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
    reelVideoUrl: null,
  },
  l = r()((e) => ({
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
    `createReel`,
    `renderReel`,
    `wantThumbnails`,
  ]),
  d = (e) => e.kind === `wantThumbnails` && e.clipIds.length === 0,
  f = new Set([`updateClip`, `deleteClip`, `deleteClips`, `saveEdit`, `createReel`]),
  p = { kind: `failed`, reason: `unavailable` };
function m(e) {
  switch (e.kind) {
    case `listClips`:
      return { kind: `clips`, result: p };
    case `updateClip`:
      return { kind: `update`, result: p };
    case `getClip`:
      return { kind: `clip`, result: p };
    case `deleteClip`:
      return { kind: `delete`, result: p };
    case `deleteClips`:
      return { kind: `deleteMany`, result: p };
    case `saveEdit`:
      return { kind: `edit`, result: p };
    case `listStickers`:
      return { kind: `stickers`, result: p };
    case `exportClip`:
      return {
        kind: `export`,
        result: { kind: `failed`, reason: { kind: `gallery`, reason: `unavailable` } },
      };
    case `createReel`:
      return { kind: `reelCreated`, result: p };
    case `renderReel`:
      return {
        kind: `reel`,
        result: { kind: `failed`, reason: { kind: `gallery`, reason: `unavailable` } },
      };
    case `wantThumbnails`:
      return { kind: `thumbnailsWanted` };
    default:
      return null;
  }
}
function h(e, t) {
  let n = t === `unsupported` ? { kind: `unsupported` } : { kind: `failed`, reason: { kind: t } };
  return e.kind === `renderReel` ? { kind: `reel`, result: n } : { kind: `export`, result: n };
}
function g(e) {
  let t = l.getState();
  return t.offline || (t.actionsFail && f.has(e.kind))
    ? m(e)
    : e.kind === `listStickers`
      ? t.stickers === `failed`
        ? m(e)
        : null
      : e.kind === `exportClip` || e.kind === `renderReel`
        ? t.videoFailure === `off`
          ? null
          : h(e, t.videoFailure)
        : e.kind === `listClips`
          ? e.cursor === null && t.listFailure !== `off`
            ? { kind: `clips`, result: { kind: `failed`, reason: t.listFailure } }
            : e.cursor !== null && t.nextPageFailure
              ? m(e)
              : null
          : null;
}
function _(e) {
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
        ? (w([e.originId, ...e.editIds, ...e.reelIds]),
          { kind: `delete`, result: { kind: `deleted`, editsFailed: 0, failedReelIds: [] } })
        : null;
    case `deleteClips`:
      return e.groups.every((e) => s(e.originId))
        ? (w(e.groups.flatMap(C)), { kind: `deleteMany`, result: { kind: `deleted` } })
        : null;
    case `getClip`:
    case `saveEdit`:
      return s(e.originId) ? m(e) : null;
    case `exportClip`:
      return s(e.id) ? m(e) : null;
    case `createReel`:
      return e.entryIds.some(s) ? m(e) : null;
    default:
      return null;
  }
}
var v = new Map();
function y(e) {
  if (e.kind !== `renderReel` || !s(e.reelId)) return null;
  if (e.reelId === `mock-reel-fails`)
    return Promise.resolve({
      kind: `reel`,
      result: { kind: `failed`, reason: { kind: `render` } },
    });
  let { jobId: t } = e;
  return new Promise((e) => {
    v.set(t, () => e({ kind: `reel`, result: { kind: `cancelled` } }));
  });
}
function b(e) {
  return e.kind !== `reportViewed` || !s(e.originId) ? null : Promise.resolve({ kind: `reported` });
}
function x(e) {
  if (e.kind === `reelFile` && s(e.reelId))
    return e.reelId === `mock-reel-ready`
      ? S().then((e) => ({ kind: `reelFile`, url: e }))
      : Promise.resolve({ kind: `reelFile`, url: null });
  if (e.kind === `cancelVideoJob`) {
    let t = v.get(e.jobId);
    return t ? (v.delete(e.jobId), t(), Promise.resolve({ kind: `cancelled`, found: !0 })) : null;
  }
  return null;
}
function S() {
  let e = l.getState().reelVideoUrl;
  return e
    ? Promise.resolve(e)
    : new Promise((e) => {
        let t = l.subscribe((n) => {
          if (n.reelVideoUrl) e(n.reelVideoUrl);
          else if (!n.clips) e(null);
          else return;
          t();
        });
      });
}
var C = (e) => [e.originId, ...e.editIds, ...e.reelIds];
function w(e) {
  let { patchMockClip: t } = l.getState();
  for (let n of e) t(n, { deleted: !0 });
}
async function T(e, t) {
  let n = [...e.editIds, ...e.reelIds].filter(s);
  if (n.length === 0) return t(e);
  let r = (e) => e.filter((e) => !s(e)),
    i = await t({ ...e, editIds: r(e.editIds), reelIds: r(e.reelIds) });
  return i.kind === `delete` && i.result.kind === `deleted` && w(n), i;
}
async function E(e, t) {
  let n = e.groups.flatMap(C).filter(s);
  if (n.length === 0) return t(e);
  let r = (e) => e.filter((e) => !s(e)),
    i = e.groups
      .filter((e) => !s(e.originId))
      .map((e) => ({ ...e, editIds: r(e.editIds), reelIds: r(e.reelIds) })),
    a = await t({ ...e, groups: i });
  return a.kind === `deleteMany` && a.result.kind === `deleted` && w(n), a;
}
var D = 3;
function O(e) {
  if (e.kind !== `stickers` || e.result.kind !== `loaded`) return e;
  let { stickers: t } = e.result,
    n = t
      .filter((e) => e.source !== `otherGame` && e.source !== `custom`)
      .slice(0, D)
      .map((e) => ({ ...e, source: `custom` }));
  return { ...e, result: { ...e.result, stickers: [...n, ...t] } };
}
async function k(e, t) {
  let n = l.getState().stickers;
  if (n === `empty`)
    return (
      i(`debug`, `Clips.MockAnswered`, `mock answered listStickers`, {
        context: { action: e.kind, mock: `stickers` },
      }),
      { kind: `stickers`, result: { kind: `loaded`, stickers: [] } }
    );
  let r = await t(e);
  return n === `custom` ? O(r) : r;
}
function A(e, t) {
  return e.kind === `deleteClip`
    ? T(e, t)
    : e.kind === `deleteClips`
      ? E(e, t)
      : e.kind === `listStickers`
        ? k(e, t)
        : t(e);
}
async function j(e, t) {
  let n = x(e) ?? b(e);
  if (n) return n;
  if (!u.has(e.kind) || d(e)) return t(e);
  let r = y(e),
    { latencyMs: a } = l.getState();
  a > 0 && (await new Promise((e) => setTimeout(e, a)));
  let o = g(e);
  if (o)
    return (
      e.kind === `renderReel` && v.delete(e.jobId),
      i(`debug`, `Clips.MockAnswered`, `mock failed ${e.kind}`, {
        context: { action: e.kind, mock: `failure` },
      }),
      o
    );
  let s = _(e) ?? (await r);
  return s
    ? (i(`debug`, `Clips.MockAnswered`, `mock clip answered ${e.kind}`, {
        context: { action: e.kind, mock: `clip` },
      }),
      s)
    : A(e, t);
}
function M(e) {
  return j(e, (e) => n(t.postparty(e)));
}
async function N(e) {
  let t = await M(e);
  if (t.kind !== `auth`) throw Error(`postparty ${e.kind} answered ${t.kind}`);
  return t.state;
}
function P() {
  return { status: e({ queryKey: a, queryFn: () => N({ kind: `status` }) }) };
}
export { l as a, s as i, P as n, o as r, M as t };
//# sourceMappingURL=usePostpartyAuth.js.map
