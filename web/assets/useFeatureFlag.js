import { c as e, i as t } from "./global.js";
import { Nt as n, Pt as r } from "./notificationStore.js";
import { n as i, r as a } from "./bindings.js";
var o = t((e) => ({
  flags: {},
  status: `uninitialized`,
  hydrated: !1,
  live: !1,
  setSnapshot: (t) => e({ flags: t.flags, status: t.status, hydrated: t.hydrated, live: t.live }),
  setFlag: (t, n) => e((e) => ({ flags: { ...e.flags, [t]: n } })),
  setLdState: ({ status: t, hydrated: n }) => e({ status: t, hydrated: n }),
}));
function s(e, t) {
  return t || e === `degraded` || e === `shutdown`;
}
function c(e) {
  return null;
}
var l = !1;
async function u(t) {
  try {
    let a = await i.getFeatureFlags();
    a.status === `ok`
      ? (o.getState().setSnapshot(a.data),
        e(`info`, `Flags.Hydrated`, `feature flags hydrated`, {
          count: Object.keys(a.data.flags).length,
          status: a.data.status,
          context: { reason: t, hydrated: a.data.hydrated, live: a.data.live },
        }))
      : e(`warn`, `Flags.LoadFailed`, `get_feature_flags returned error; using defaults`, {
          ...r(a.error),
          context: { reason: t, error: n(a.error) },
        });
  } catch (n) {
    e(`warn`, `Flags.LoadFailed`, `get_feature_flags failed; using defaults`, {
      ...r(n),
      context: { reason: t, error: String(n) },
    });
  }
}
function d() {
  let t = 0,
    n = Promise.resolve(),
    r = [];
  return {
    applyEvent(e) {
      t > 0 ? r.push(e) : e();
    },
    read(i) {
      return (
        t++,
        (n = n
          .then(() => u(i))
          .finally(() => {
            if ((t--, t === 0))
              for (let t of r.splice(0))
                try {
                  t();
                } catch (t) {
                  e(`warn`, `Flags.HeldEventApplyFailed`, `held flag event failed to apply`, {
                    context: { error: String(t) },
                  });
                }
          })),
        n
      );
    },
  };
}
var f = /^[a-z][a-z0-9+.-]*:\/\//i;
function p(e) {
  if (!f.test(e)) return e;
  try {
    let t = new URL(e);
    return `${t.protocol}//${t.host}${t.pathname}`;
  } catch {
    return `<unparseable url>`;
  }
}
function m(e) {
  return typeof e == `string`
    ? p(e)
    : Array.isArray(e)
      ? e.map(m)
      : typeof e == `object` && e
        ? Object.fromEntries(Object.entries(e).map(([e, t]) => [e, m(t)]))
        : e;
}
function h(e) {
  return JSON.stringify(m(e));
}
async function g() {
  if (l) return;
  l = !0;
  let { setFlag: t, setLdState: n } = o.getState(),
    i = d();
  try {
    await a.flagChangedEvent.listen((n) => {
      e(`debug`, `Flags.Changed`, `flag changed`, {
        flag_key: n.payload.key,
        context: { value: h(n.payload.value) },
      }),
        i.applyEvent(() => t(n.payload.key, n.payload.value));
    }),
      await a.ldStatusChangedEvent.listen((t) => {
        e(`info`, `Flags.StatusChanged`, `status changed`, {
          status: t.payload.status,
          context: { hydrated: t.payload.hydrated, live: t.payload.live },
        }),
          i.applyEvent(() => {
            let { hydrated: e, live: r } = o.getState();
            n({ status: t.payload.status, hydrated: t.payload.hydrated }),
              t.payload.hydrated && !e
                ? i.read(`hydrated`)
                : t.payload.live && !r && i.read(`live`);
          });
      });
  } catch (t) {
    e(`warn`, `Flags.SubscribeFailed`, `feature-flag event subscription failed`, {
      ...r(t),
      context: { error: String(t) },
    });
  }
  await i.read(`boot`);
}
function _(e, t) {
  let n = o((e) => e.status),
    r = o((e) => e.hydrated),
    i = o((t) => t.flags[e]),
    a = c(e);
  return a ? { value: a.value, ready: !0 } : { value: i === void 0 ? t : i, ready: s(n, r) };
}
function v(e, t) {
  return _(e, t).value;
}
export { c as a, s as i, _ as n, o, g as r, v as t };
//# sourceMappingURL=useFeatureFlag.js.map
