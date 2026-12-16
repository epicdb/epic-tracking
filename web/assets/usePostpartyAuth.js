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
  ]),
  d = new Set([`updateClip`, `deleteClip`, `deleteClips`, `saveEdit`, `createReel`]),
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
    case `createReel`:
      return { kind: `reelCreated`, result: f };
    case `renderReel`:
      return {
        kind: `reel`,
        result: { kind: `failed`, reason: { kind: `gallery`, reason: `unavailable` } },
      };
    default:
      return null;
  }
}
function m(e, t) {
  let n = t === `unsupported` ? { kind: `unsupported` } : { kind: `failed`, reason: { kind: t } };
  return e.kind === `renderReel` ? { kind: `reel`, result: n } : { kind: `export`, result: n };
}
function h(e) {
  let t = l.getState();
  return t.offline || (t.actionsFail && d.has(e.kind))
    ? p(e)
    : e.kind === `listStickers`
      ? t.stickers === `failed`
        ? p(e)
        : null
      : e.kind === `exportClip` || e.kind === `renderReel`
        ? t.videoFailure === `off`
          ? null
          : m(e, t.videoFailure)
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
        ? (C([e.originId, ...e.editIds, ...e.reelIds]),
          { kind: `delete`, result: { kind: `deleted`, editsFailed: 0, failedReelIds: [] } })
        : null;
    case `deleteClips`:
      return e.groups.every((e) => s(e.originId))
        ? (C(e.groups.flatMap(S)), { kind: `deleteMany`, result: { kind: `deleted` } })
        : null;
    case `getClip`:
    case `saveEdit`:
      return s(e.originId) ? p(e) : null;
    case `exportClip`:
      return s(e.id) ? p(e) : null;
    case `createReel`:
      return e.entryIds.some(s) ? p(e) : null;
    default:
      return null;
  }
}
var _ = new Map();
function v(e) {
  if (e.kind !== `renderReel` || !s(e.reelId)) return null;
  if (e.reelId === `mock-reel-fails`)
    return Promise.resolve({
      kind: `reel`,
      result: { kind: `failed`, reason: { kind: `render` } },
    });
  let { jobId: t } = e;
  return new Promise((e) => {
    _.set(t, () => e({ kind: `reel`, result: { kind: `cancelled` } }));
  });
}
function y(e) {
  return e.kind !== `reportViewed` || !s(e.originId) ? null : Promise.resolve({ kind: `reported` });
}
function b(e) {
  if (e.kind === `reelFile` && s(e.reelId))
    return e.reelId === `mock-reel-ready`
      ? x().then((e) => ({ kind: `reelFile`, url: e }))
      : Promise.resolve({ kind: `reelFile`, url: null });
  if (e.kind === `cancelVideoJob`) {
    let t = _.get(e.jobId);
    return t ? (_.delete(e.jobId), t(), Promise.resolve({ kind: `cancelled`, found: !0 })) : null;
  }
  return null;
}
function x() {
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
var S = (e) => [e.originId, ...e.editIds, ...e.reelIds];
function C(e) {
  let { patchMockClip: t } = l.getState();
  for (let n of e) t(n, { deleted: !0 });
}
async function w(e, t) {
  let n = [...e.editIds, ...e.reelIds].filter(s);
  if (n.length === 0) return t(e);
  let r = (e) => e.filter((e) => !s(e)),
    i = await t({ ...e, editIds: r(e.editIds), reelIds: r(e.reelIds) });
  return i.kind === `delete` && i.result.kind === `deleted` && C(n), i;
}
async function T(e, t) {
  let n = e.groups.flatMap(S).filter(s);
  if (n.length === 0) return t(e);
  let r = (e) => e.filter((e) => !s(e)),
    i = e.groups
      .filter((e) => !s(e.originId))
      .map((e) => ({ ...e, editIds: r(e.editIds), reelIds: r(e.reelIds) })),
    a = await t({ ...e, groups: i });
  return a.kind === `deleteMany` && a.result.kind === `deleted` && C(n), a;
}
var E = 3;
function D(e) {
  if (e.kind !== `stickers` || e.result.kind !== `loaded`) return e;
  let { stickers: t } = e.result,
    n = t
      .filter((e) => e.source !== `otherGame` && e.source !== `custom`)
      .slice(0, E)
      .map((e) => ({ ...e, source: `custom` }));
  return { ...e, result: { ...e.result, stickers: [...n, ...t] } };
}
async function O(e, t) {
  let n = l.getState().stickers;
  if (n === `empty`)
    return (
      i(`debug`, `Clips.MockAnswered`, `mock answered listStickers`, {
        context: { action: e.kind, mock: `stickers` },
      }),
      { kind: `stickers`, result: { kind: `loaded`, stickers: [] } }
    );
  let r = await t(e);
  return n === `custom` ? D(r) : r;
}
function k(e, t) {
  return e.kind === `deleteClip`
    ? w(e, t)
    : e.kind === `deleteClips`
      ? T(e, t)
      : e.kind === `listStickers`
        ? O(e, t)
        : t(e);
}
async function A(e, t) {
  let n = b(e) ?? y(e);
  if (n) return n;
  if (!u.has(e.kind)) return t(e);
  let r = v(e),
    { latencyMs: a } = l.getState();
  a > 0 && (await new Promise((e) => setTimeout(e, a)));
  let o = h(e);
  if (o)
    return (
      e.kind === `renderReel` && _.delete(e.jobId),
      i(`debug`, `Clips.MockAnswered`, `mock failed ${e.kind}`, {
        context: { action: e.kind, mock: `failure` },
      }),
      o
    );
  let s = g(e) ?? (await r);
  return s
    ? (i(`debug`, `Clips.MockAnswered`, `mock clip answered ${e.kind}`, {
        context: { action: e.kind, mock: `clip` },
      }),
      s)
    : k(e, t);
}
function j(e) {
  return A(e, (e) => n(t.postparty(e)));
}
async function M(e) {
  let t = await j(e);
  if (t.kind !== `auth`) throw Error(`postparty ${e.kind} answered ${t.kind}`);
  return t.state;
}
function N() {
  return { status: e({ queryKey: a, queryFn: () => M({ kind: `status` }) }) };
}
export { l as a, s as i, N as n, o as r, j as t };
//# sourceMappingURL=usePostpartyAuth.js.map
