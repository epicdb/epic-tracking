import { i as e } from "./global.js";
function t(e, { queryClient: t, accountId: n, create: r }) {
  let i = e.get(t);
  i || ((i = new Map()), e.set(t, i));
  let a = i.get(n);
  return a === void 0 && ((a = r()), i.set(n, a)), a;
}
var n = new WeakMap(),
  r = 0;
function i(e, { accountId: i, originId: a, favorite: o }) {
  t(n, { queryClient: e, accountId: i, create: () => new Map() }).set(a, { favorite: o, at: ++r });
}
function a(e, t) {
  let r = n.get(e)?.get(t);
  return new Map([...(r ?? [])].map(([e, { favorite: t }]) => [e, t]));
}
var o = () => r;
function s(e, { accountId: t, mark: r, originIds: i }) {
  let a = n.get(e)?.get(t);
  if (a) for (let [e, { at: t }] of a) t <= r && i.has(e) && a.delete(e);
}
function c(e) {
  n.delete(e);
}
var l = e(() => ({ byId: new Map() })),
  u = 0;
function d({ clipId: e, url: t }) {
  u += 1;
  let n = new Map(l.getState().byId);
  n.set(e, `${t}?v=${u}`), l.setState({ byId: n });
}
function f() {
  l.setState({ byId: new Map() });
}
function p(e, t) {
  return t.size === 0
    ? e
    : e.map((e) =>
        e.clips.some((e) => t.has(e.id))
          ? {
              ...e,
              clips: e.clips.map((e) => {
                let n = t.get(e.id);
                return n ? { ...e, localThumbnailUrl: n } : e;
              }),
            }
          : e,
      );
}
var m = [`postpartyAuth`],
  h = [`postpartyClips`],
  g = [`postpartyLinkStatus`],
  _ = [`postpartyOnboarding`],
  v = [`postpartyStickers`];
function y(e) {
  e.removeQueries({ queryKey: h }),
    e.removeQueries({ queryKey: g }),
    e.removeQueries({ queryKey: _ }),
    e.removeQueries({ queryKey: v }),
    c(e),
    f();
}
function b(e) {
  e.resetQueries({ queryKey: m }), y(e);
}
export {
  v as a,
  d as c,
  a as d,
  o as f,
  t as h,
  _ as i,
  l,
  i as m,
  h as n,
  b as o,
  s as p,
  g as r,
  y as s,
  m as t,
  p as u,
};
//# sourceMappingURL=clipsQueryKeys.js.map
