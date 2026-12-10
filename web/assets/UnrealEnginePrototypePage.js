import { r as e } from "./rolldown-runtime.js";
import {
  $t as t,
  An as n,
  Ar as r,
  At as i,
  Bn as a,
  Bt as o,
  Cn as s,
  Ct as c,
  Dn as l,
  Dt as u,
  En as d,
  Et as f,
  F as p,
  Ft as m,
  Gn as h,
  Gt as g,
  Hn as _,
  Ht as v,
  It as y,
  Jt as b,
  Kt as x,
  Lt as S,
  M as C,
  Mt as w,
  Nt as T,
  On as E,
  Ot as D,
  Pt as ee,
  Q as O,
  Qt as te,
  Rn as ne,
  Rt as k,
  St as re,
  Tn as ie,
  Tt as ae,
  Un as oe,
  Vn as A,
  Vt as j,
  Wn as se,
  Wt as ce,
  Xt as le,
  Yt as ue,
  Zt as de,
  _n as fe,
  _r as pe,
  _t as me,
  a as he,
  an as ge,
  at as _e,
  bn as ve,
  bt as ye,
  cn as be,
  cr as M,
  dn as xe,
  en as Se,
  f as Ce,
  fi as we,
  fn as Te,
  fr as Ee,
  g as De,
  gn as Oe,
  gr as ke,
  gt as Ae,
  hn as je,
  hr as Me,
  ht as Ne,
  in as Pe,
  ir as Fe,
  it as Ie,
  jt as Le,
  kn as Re,
  kt as ze,
  l as Be,
  ln as Ve,
  lt as He,
  mn as Ue,
  mr as We,
  mt as Ge,
  nn as Ke,
  nt as qe,
  on as Je,
  ot as Ye,
  pn as Xe,
  pt as Ze,
  qt as Qe,
  r as $e,
  rn as et,
  rt as tt,
  sn as nt,
  st as rt,
  tn as it,
  u as at,
  un as ot,
  ur as st,
  ut as ct,
  vn as lt,
  vr as ut,
  vt as dt,
  wt as ft,
  xn as pt,
  xt as mt,
  y as ht,
  yn as gt,
  yt as _t,
  zn as vt,
  zt as yt,
} from "./main.js";
import { h as bt, n as N, v as xt } from "./ipc.js";
import { S as St, c as P, i as Ct, n as F, o as wt, r as Tt, x as Et } from "./global.js";
import { l as Dt, s as Ot } from "./hooks.js";
import {
  _ as kt,
  d as At,
  f as jt,
  g as Mt,
  h as Nt,
  l as Pt,
  m as Ft,
  n as It,
  p as Lt,
  r as Rt,
  s as zt,
  v as Bt,
} from "./useGameLaunch.js";
import {
  A as I,
  F as Vt,
  H as Ht,
  L as Ut,
  Nt as Wt,
  Pt as Gt,
  Q as Kt,
  d as qt,
  k as Jt,
  lt as Yt,
} from "./notificationStore.js";
import { B as L, r as Xt } from "./EdsViewModeSelect.js";
import {
  $ as Zt,
  C as Qt,
  D as $t,
  Ht as en,
  J as tn,
  Mt as nn,
  Q as rn,
  St as an,
  T as on,
  U as sn,
  Y as cn,
  Z as ln,
  _ as un,
  a as dn,
  c as fn,
  d as pn,
  dt as mn,
  g as hn,
  h as gn,
  i as _n,
  l as vn,
  m as yn,
  o as bn,
  p as xn,
  r as Sn,
  s as R,
  t as Cn,
  u as wn,
  v as Tn,
  xt as En,
} from "./useOpenInstallLocation.js";
import { t as Dn } from "./useLibrary.js";
import { i as On, o as kn, r as An, t as jn } from "./productStateStore.js";
import {
  A as Mn,
  Ct as Nn,
  E as Pn,
  F as Fn,
  G as In,
  Ht as Ln,
  M as Rn,
  Mt as zn,
  O as Bn,
  Pt as Vn,
  Q as Hn,
  S as Un,
  Tt as Wn,
  X as Gn,
  c as Kn,
  ct as qn,
  i as Jn,
  jt as Yn,
  k as Xn,
  l as Zn,
  n as Qn,
  pt as $n,
  st as er,
  t as tr,
  u as nr,
  ut as rr,
  vt as ir,
  w as ar,
  x as or,
} from "./icons.js";
import {
  E as sr,
  I as cr,
  L as z,
  N as B,
  T as lr,
  _ as ur,
  a as dr,
  b as fr,
  c as pr,
  f as mr,
  i as hr,
  j as gr,
  m as _r,
  n as vr,
  o as V,
  p as yr,
  r as H,
  s as br,
  t as xr,
  u as Sr,
  v as Cr,
} from "./eds.js";
import { t as wr } from "./useByteFormatters.js";
import { h as Tr, m as Er, t as Dr } from "./useEngines.js";
import { t as Or } from "./Trans.js";
import { n as kr } from "./bindings.js";
import { r as Ar } from "./unwrapResult.js";
import { dt as jr, ft as Mr, h as Nr, ht as Pr, rt as Fr } from "./useLaunchArgsPreview.js";
import { o as Ir } from "./useBridge.js";
import { n as Lr, t as Rr } from "./toolGateStore.js";
import { C as zr, i as Br, x as Vr } from "./downloadStore.js";
import { n as Hr, r as Ur, t as Wr } from "./useEnginePlugins.js";
import { i as Gr } from "./engineInstallRoot.js";
import { t as Kr } from "./useNonCabinedAccess.js";
import { n as qr, r as Jr, t as Yr } from "./purify.es.js";
import { r as Xr } from "./uiStore.js";
var U = e(St(), 1),
  Zr = { shell: `Zx2m5RTd`, content: `K9uDVeld`, surface: `_7VsOC-w9`, placeholder: `_0VJ-icQ-` },
  Qr = new Set([
    `queued`,
    `installing`,
    `updating`,
    `paused`,
    `verifying`,
    `repairing`,
    `repairingPaused`,
    `preloading`,
  ]),
  $r = new Set([`running`, `installingPrereqs`]),
  ei = new Set([`canResumeInstall`, `preloaded`, `canResumePreload`]);
function ti(e, t) {
  return e === null || e === `canInstall`
    ? `notInstalled`
    : $r.has(e)
      ? `running`
      : Qr.has(e) || (t !== null && Qr.has(t))
        ? `busy`
        : ei.has(e)
          ? `incomplete`
          : e === `update`
            ? `updateRequired`
            : null;
}
var ni = {
  notInstalled: `projects.uefn.notInstalled`,
  incomplete: `projects.uefn.incomplete`,
  running: `projects.uefn.alreadyRunning`,
  busy: `projects.uefn.busy`,
  updateRequired: `projects.uefn.updateRequired`,
};
function ri() {
  let { t: e } = L(`unrealEngine`),
    t = gt(),
    { data: n } = Dn(),
    { startLaunch: r } = It(`ue_projects`),
    i = qt((e) => e.addToast),
    a = Yt(),
    o = (0, U.useMemo)(() => {
      let e = fe(n);
      return e ? I(e.appId) : null;
    }, [n]);
  return (0, U.useCallback)(
    (n) => {
      let s = t?.installed ? jn(I(t.item.appId)) : null,
        c = o ? jn(o) : null,
        l = ti(s, c);
      if (l !== null || !t) {
        let t = l ?? `notInstalled`;
        P(`debug`, `Engines.UefnProjectOpenBlocked`, `UEFN can't open an island now`, {
          context: { reason: t, uefnState: s, fortniteState: c },
        }),
          i(e(ni[t]), t === `running` ? `info` : `error`, void 0, { userInitiated: !0 });
        return;
      }
      let u = { uefnProjectPath: n };
      r(t.item.appId, t.catalog.title || e(`projects.kind.uefn`), void 0, u).then(async (e) => {
        if (!e) {
          try {
            let { missing: e, sourcesChanged: t } = await N(`ue_missing_project_files`, {
              descriptorPaths: [n],
            });
            if (e.length === 0 && !t) return;
          } catch (e) {
            P(`warn`, `Projects.PresenceCheckFailed`, `island presence check failed`, { ...Gt(e) });
          }
          a.invalidateQueries({ queryKey: A.all });
        }
      });
    },
    [t, o, r, i, a, e],
  );
}
var ii = {
  card: `_-1tg7l-U`,
  ghost: `nj9Lj8P2`,
  solid: `o1g4BCBJ`,
  material: `u3uilFjY`,
  outlinedThin: `qbHqREQj`,
  interactive: `RT3vMZBB`,
  row: `pdtaMftA`,
  column: `WSWZc8DJ`,
  r0: `_0IN2eqnT`,
  r8: `RYwO-fc-`,
  r12: `-F6Uhoz2`,
  r16: `_5oNFklN6`,
  r24: `YNTmdBAY`,
  p0: `sgvDHvJ5`,
  p8: `I7BnmasL`,
  p12: `xemx2tlP`,
  p16: `aguk-BkK`,
  p20: `B4ZGPAmT`,
  p24: `_7L7LvhQp`,
  p32: `w-Xg0PWj`,
  gap8: `aM7xNam3`,
  gap12: `LBo8aFtP`,
  gap16: `mOTELYNN`,
  gap24: `_9wySPvHd`,
  gap32: `dit9gNgn`,
};
function ai({
  variant: e = `material`,
  padding: t = 24,
  radius: n = 16,
  direction: r = `column`,
  gap: i = 16,
  as: a = `div`,
  className: o,
  children: s,
  ...c
}) {
  let l = [
    ii.card,
    ii[e],
    ii[`p${t}`],
    ii[`r${n}`],
    ii[r],
    ii[`gap${i}`],
    a === `button` ? ii.interactive : ``,
    o ?? ``,
  ]
    .filter(Boolean)
    .join(` `);
  return (0, U.createElement)(
    a,
    {
      "data-component": `CosmosCard`,
      className: l,
      ...(a === `button` ? { type: `button` } : {}),
      ...c,
    },
    s,
  );
}
var oi = { link: `dRMF-hMN`, tail: `EvuhsY97`, icon: `_7MPweGwi` },
  W = Et();
function si({
  label: e,
  onClick: t,
  icon: n = `external`,
  className: r,
  ariaLabel: i,
  "data-testid": a,
}) {
  let o = e.split(` `),
    s = o.pop() ?? ``,
    c = o.length ? `${o.join(` `)} ` : ``;
  return (0, W.jsxs)(`button`, {
    type: `button`,
    "data-component": `CosmosTextLink`,
    "aria-label": i,
    "data-testid": a,
    className: r ? `${oi.link} ${r}` : oi.link,
    onClick: t,
    children: [
      c,
      (0, W.jsxs)(`span`, {
        className: oi.tail,
        children: [
          s,
          n === `external` &&
            (0, W.jsx)(Ln, { className: oi.icon, width: 14, height: 14, "aria-hidden": !0 }),
          n === `chevron` &&
            (0, W.jsx)(zn, { className: oi.icon, width: 14, height: 14, "aria-hidden": !0 }),
        ],
      }),
    ],
  });
}
var ci = 500,
  li = Symbol(`not-latched`);
function ui(e, t, { ready: n }) {
  let r = Fe((e) => e.saveOffset),
    i = Fe((e) => e.getOffset),
    a = (0, U.useRef)(li),
    o = (0, U.useRef)(null),
    s = (0, U.useRef)(t);
  s.current !== t && ((s.current = t), (o.current = null)),
    (0, U.useLayoutEffect)(() => {
      if (a.current === t) return;
      let r = e.current,
        s = t ? i(t) : 0;
      s <= 0
        ? (a.current !== li && r && (r.scrollTop = 0), (a.current = t))
        : n &&
          (o.current === null && (o.current = performance.now()),
          ((r && ((r.scrollTop = s), r.scrollTop >= s - 1)) ||
            performance.now() - o.current >= ci) &&
            (a.current = t));
    }),
    (0, U.useLayoutEffect)(() => {
      if (a.current === t) return;
      let e = () => {
          a.current = t;
        },
        n = [`wheel`, `pointerdown`, `keydown`, `touchstart`];
      for (let t of n) document.addEventListener(t, e, { passive: !0, once: !0 });
      return () => {
        for (let t of n) document.removeEventListener(t, e);
      };
    }, [t]),
    (0, U.useLayoutEffect)(() => {
      let n = e.current;
      if (!n || !t) return;
      let i = n.scrollTop,
        o = () => {
          i = n.scrollTop;
        };
      return (
        n.addEventListener(`scroll`, o, { passive: !0 }),
        () => {
          n.removeEventListener(`scroll`, o), a.current === t && r(t, i);
        }
      );
    }, [e, r, t]);
}
var di = new Map();
function fi(e) {
  let t = di.get(e);
  return t || ((t = new Intl.RelativeTimeFormat(e, { numeric: `auto` })), di.set(e, t)), t;
}
function pi(e, t, n) {
  return O(e, t, n) ?? e;
}
var mi = [
  [`year`, 31557600],
  [`month`, 2629800],
  [`week`, 604800],
  [`day`, 86400],
  [`hour`, 3600],
  [`minute`, 60],
  [`second`, 1],
];
function hi(e, t, n = new Date()) {
  let r = Math.min(0, Math.round((new Date(e).getTime() - n.getTime()) / 1e3)),
    i = fi(t),
    a = Math.abs(r);
  for (let [e, t] of mi) if (a >= t || e === `second`) return i.format(Math.round(r / t), e);
  return i.format(0, `second`);
}
var gi = new Map();
function _i(e) {
  let t = gi.get(e);
  return t || ((t = new Intl.NumberFormat(e)), gi.set(e, t)), t;
}
function vi(e, t) {
  return _i(t).format(e);
}
function yi(e) {
  return e === `running` || e === `installingPrereqs`;
}
function bi(e) {
  return `editor-cold-start:${I(e)}`;
}
function xi(e, t) {
  if (!Ft(jt(e))) return;
  let n = bi(e),
    r = I(e);
  At(
    n,
    (e) =>
      kn.subscribe((t, n) => {
        An(n, r) === `running` && !yi(An(t, r)) && e();
      }),
    1e4,
  ) &&
    (Lt(n, t, Pt),
    t.then(
      (e) => {
        e || kt(n);
      },
      () => kt(n),
    ));
}
function Si(e) {
  let { t } = L(`unrealEngine`),
    n = Yt(),
    r = qt((e) => e.addToast),
    { data: i } = cn(e),
    a = (0, U.useCallback)(
      (i) => {
        if (!e) return;
        let a = tn.byApp(I(e)),
          o = n.getQueryData(a);
        if (!o) return;
        let s = { ...o, autoUpdate: i };
        n.cancelQueries({ queryKey: a }),
          n.setQueryData(a, s),
          Ar(kr.setGameSettings(e, s))
            .catch((s) => {
              n.setQueryData(a, o),
                P(`warn`, `Library.Manage.SettingsSaveFailed`, `engine auto-update save failed`, {
                  ...Gt(s),
                  context: { appName: e.appName, enabled: i, err: Wt(s) },
                }),
                r(t(`autoUpdate.saveFailed`), `error`);
            })
            .finally(() => void n.invalidateQueries({ queryKey: a }));
      },
      [e, n, r, t],
    ),
    o = i?.autoUpdate;
  return {
    enabled: o,
    set: a,
    toggle: (0, U.useCallback)(() => {
      o !== void 0 && a(!o);
    }, [o, a]),
  };
}
function Ci(e, t, n) {
  let r = Yt(),
    i = qt((e) => e.addToast),
    [a, o] = (0, U.useState)(!1),
    [s, c] = (0, U.useState)(`modules`),
    l = !!e && n,
    { data: u, isFetched: d } = Nr(e ?? wi, { enabled: l, purpose: `manage_dialog` }),
    { data: f } = Ir(),
    p = (0, U.useMemo)(() => {
      if (!e || !f) return null;
      let t = I(e);
      return f.find((e) => I(e.appId) === t) ?? null;
    }, [e, f]),
    m = u?.components ?? [],
    h = (0, U.useMemo)(
      () => ({ baseDownloadSize: u?.baseDownloadSize, baseInstallSize: u?.baseInstallSize }),
      [u?.baseDownloadSize, u?.baseInstallSize],
    ),
    g = p?.installedTags ?? null,
    _ = !!e && n && m.length > 0 && g !== null,
    v = f !== void 0 && (!l || d),
    y = (0, U.useCallback)(() => o(!1), []),
    b = (0, U.useCallback)((e = `modules`) => {
      c(e), o(!0);
    }, []),
    x = (0, U.useCallback)(
      (n) => {
        if ((o(!1), !e)) return;
        let a = new Set(n),
          s = Array.from(new Set(m.filter((e) => a.has(e.uniqueId)).flatMap((e) => e.tags)));
        (async () => {
          on(e);
          try {
            await N(`modify_install`, { appId: e, newTags: s });
          } catch (r) {
            if (zt(r, { appId: e, action: `modify`, continue: () => x(n) })) return;
            let a = Vt(r) ? Ut(r, wt.getFixedT(null, `errors`)) : String(r);
            i(wt.t(`games:toasts.modifyFailed`, { title: t, message: a }), `error`, 1e4, {
              userInitiated: !0,
            });
            return;
          } finally {
            Qt(e);
          }
          await r.invalidateQueries({ queryKey: Fr.installed });
        })();
      },
      [e, m, r, i, t],
    );
  return {
    available: _,
    availabilityResolved: v,
    isOpen: a && (_ || (s === `plugins` && v && !!e && n)),
    open: b,
    close: y,
    initialTab: s,
    confirm: x,
    appId: e ?? null,
    title: t,
    components: m,
    installedTags: g ?? [],
    base: h,
  };
}
var wi = { namespaceId: ``, itemId: ``, appName: `` },
  Ti = {
    store: Lr,
    bulkCommand: `check_engine_install_requirements_bulk`,
    singleCommand: `check_engine_install_requirements`,
    acquireCommand: `acquire_engine_entitlement`,
    refreshAfterAcquire: Dr.all,
  },
  Ei = {
    store: Rr,
    bulkCommand: `check_tool_install_requirements_bulk`,
    singleCommand: null,
    acquireCommand: `acquire_tool_entitlement`,
  };
function Di(e) {
  return Mr(e.namespaceId) ? Ei : Ti;
}
async function Oi(e) {
  let t = await he(e.namespaceId);
  return t ? `/store/${encodeURIComponent(t)}` : null;
}
function ki(e, t) {
  if (e) return { actionLabel: t, actionHandler: () => nn({ targetRoute: e }), targetRoute: e };
}
var Ai = {
  needsEula: !0,
  entitled: !1,
  eulaBody: null,
  eulaTitle: null,
  eulaLocale: null,
  eulaKey: null,
};
function ji() {
  let { t: e } = L(`unrealEngine`),
    t = qt((e) => e.addToast),
    n = (0, U.useCallback)(async (e) => {
      if (h.getState().forceEula) return Ai;
      let t = Di(e),
        n = t.store.getState().gates[I(e)];
      if (n) return n;
      let r = t.store.getState().epoch,
        i = t.singleCommand
          ? await N(t.singleCommand, { appId: e })
          : (await N(t.bulkCommand, { appIds: [e] }))[0]?.requirements;
      if (!i) throw Error(`No install requirements returned for ${I(e)}`);
      return t.store.getState().epoch === r && t.store.getState().setGate(e, i), i;
    }, []),
    r = (0, U.useCallback)(async (e) => {
      if (e.length === 0) return;
      let t = new Map();
      for (let n of e) {
        let e = Di(n),
          r = t.get(e);
        r ? r.push(n) : t.set(e, [n]);
      }
      await Promise.all(
        [...t].map(async ([e, t]) => {
          if (!e.store.getState().beginPrefetch()) return;
          let n = e.store.getState().epoch;
          try {
            let r = await N(e.bulkCommand, { appIds: t });
            if (e.store.getState().epoch !== n) return;
            e.store.getState().setGates(r);
          } catch {
            if (e.store.getState().epoch !== n) return;
            e.store.getState().failPrefetch();
          }
        }),
      );
    }, []);
  return {
    prepare: n,
    accept: (0, U.useCallback)(
      async (n, r) => {
        try {
          let e = Di(n);
          return (
            await N(e.acquireCommand, { appId: n, eulaKey: r }),
            e.store.getState().markEntitled(n),
            e.refreshAfterAcquire &&
              (P(
                `debug`,
                `Engines.ListRefreshAfterAcquire`,
                `re-asking the engine list after an entitlement`,
                { context: { appId: I(n) } },
              ),
              Pr.invalidateQueries({ queryKey: e.refreshAfterAcquire })),
            !0
          );
        } catch (r) {
          let i = r?.code;
          if (i === `CANCELLED`) return !1;
          if (i === `PRODUCT_NOT_AVAILABLE`) {
            let r = await Oi(n);
            return (
              P(`debug`, `Engines.ProductNotAvailable`, `free order refused for this account`, {
                context: { appId: I(n), hasStorePage: r !== null },
              }),
              t(e(`install.productNotAvailable`), `error`, 1e4, ki(r, e(`install.goToStorePage`))),
              !1
            );
          }
          return t(e(`install.prepareFailed`), `error`, 1e4), !1;
        }
      },
      [t, e],
    ),
    prefetchGates: r,
  };
}
function Mi(e) {
  return {
    relationshipId: I(e),
    appId: e,
    recordType: `APPLICATION`,
    acquisitionDate: null,
    tags: null,
    owned: !0,
  };
}
function Ni() {
  let { t: e } = L(`unrealEngine`),
    t = qt((e) => e.addToast),
    { prepare: n, accept: r } = ji(),
    { data: i } = Dn(),
    a = jr((e) => e.catalog),
    [o, s] = (0, U.useState)(null),
    [c, l] = (0, U.useState)(!1),
    [u, d] = (0, U.useState)(null),
    [f, p] = (0, U.useState)(null),
    [m, h] = (0, U.useState)(),
    g = (0, U.useRef)(null),
    _ = (0, U.useRef)(`configure`),
    v = (0, U.useRef)(void 0),
    { quickInstall: y } = sn(),
    b = (0, U.useCallback)((e) => (i ?? []).find((t) => I(t.appId) === I(e)) ?? Mi(e), [i]),
    x = (0, U.useCallback)(
      async (e, t, n, r) => {
        (n !== `quick` || (await y(e, { surface: r })).status === `needsDialog`) &&
          (p(t), h(r), d(e));
      },
      [y],
    );
  return {
    beginInstall: (0, U.useCallback)(
      async (i, o, c = `configure`, l) => {
        let u = b(i);
        if (Jt(a[i.itemId])) {
          await x(u, o, c, l);
          return;
        }
        let d = u,
          f;
        try {
          f = await n(i);
        } catch (n) {
          P(`warn`, `Engines.InstallGateCheckFailed`, `Install gate failed`, {
            ...Gt(n),
            context: { error: n },
          }),
            t(e(`install.prepareFailed`), `error`, 1e4);
          return;
        }
        f.needsEula
          ? ((g.current = d),
            (_.current = c),
            (v.current = l),
            s({
              appId: i,
              title: o,
              agreementTitle: f.eulaTitle,
              body: f.eulaBody,
              eulaKey: f.eulaKey ?? null,
            }))
          : (f.entitled || (await r(i, f.eulaKey ?? null))) && (await x(d, o, c, l));
      },
      [n, r, t, e, b, a, x],
    ),
    eula: o,
    isAccepting: c,
    acceptEula: (0, U.useCallback)(async () => {
      if (!o) return;
      l(!0);
      let e = await r(o.appId, o.eulaKey);
      if ((l(!1), !e)) return;
      s(null);
      let t = g.current;
      (g.current = null), t && (await x(t, o.title, _.current, v.current));
    }, [o, r, x]),
    closeEula: (0, U.useCallback)(() => {
      s(null), l(!1), (g.current = null), (_.current = `configure`), (v.current = void 0);
    }, []),
    installTarget: u,
    installTitle: f,
    installSurface: m,
    closeInstall: (0, U.useCallback)(() => {
      d(null), p(null), h(void 0);
    }, []),
  };
}
function Pi() {
  let { records: e } = u(),
    { tools: t } = Oe(),
    { prefetchGates: n } = ji(),
    r = [...e.map((e) => e.version.id), ...t.map((e) => e.appId.itemId)].join(`,`);
  (0, U.useEffect)(() => {
    let r = [...e.map((e) => e.version.appId), ...t.map((e) => e.appId)].filter((e) => !!e);
    r.length > 0 && n(r);
  }, [r]);
}
function Fi(e, t) {
  let n =
    Cn(e) === `notFound`
      ? t(`card.openInstallLocationNotFound`)
      : t(`card.openInstallLocationFailed`);
  qt.getState().addToast(n, `error`, void 0, { userInitiated: !0 });
}
function Ii() {
  let e = sn(),
    { updateGame: t } = mn(),
    { startLaunch: n } = It(),
    [r, i] = (0, U.useState)(null),
    { t: a } = L(`unrealEngine`),
    o = (0, U.useCallback)((e, t) => n(e, t), [n]),
    s = (0, U.useCallback)((e, n) => void t(e, n), [t]),
    c = (0, U.useCallback)((e) => $t(e, `engine`), []),
    l = (0, U.useCallback)((t) => void e.pauseDownload(t), [e]),
    u = (0, U.useCallback)((t) => void e.resumeDownload(t), [e]),
    d = (0, U.useCallback)((t) => void e.resumeIncompleteInstall(t, `engine_page`), [e]),
    f = (0, U.useCallback)(
      (t) => {
        Br(Vr.getState().activeDownloads, t) && e.cancelDownload(t, void 0, `engine_table`);
      },
      [e.cancelDownload],
    ),
    p = (0, U.useCallback)(
      (e) =>
        void N(`open_install_location`, { appId: e }).catch((t) => {
          P(`warn`, `Engines.FolderOpenFailed`, `open_install_location failed`, {
            ...Gt(t),
            app_id: I(e),
            context: { error: Wt(t) },
          }),
            Fi(t, a);
        }),
      [a],
    ),
    m = (0, U.useCallback)(
      (e) =>
        void N(`open_url`, { url: e }).catch((t) => {
          P(`warn`, `Engines.LinkOpenFailed`, `open_url failed`, {
            ...Gt(t),
            context: { url: e, error: Wt(t) },
          });
        }),
      [],
    ),
    h = (0, U.useCallback)((e, t) => i({ appId: e, version: t }), []),
    g = (0, U.useCallback)(() => i(null), []);
  return {
    launch: o,
    update: s,
    repair: c,
    pause: l,
    resume: u,
    resumeIncomplete: d,
    cancel: f,
    reveal: p,
    openExternal: m,
    requestUninstall: h,
    uninstallTarget: r,
    confirmUninstall: (0, U.useCallback)(() => {
      r && (e.uninstallGame(r.appId, `Unreal Engine ${r.version}`), i(null));
    }, [e, r]),
    cancelUninstall: g,
  };
}
function Li(e) {
  return e.filter((e) => e.installed).length;
}
function Ri(e, t, n) {
  let r = Yt(),
    { t: i } = L(`uePdp`),
    a = qt((e) => e.addToast),
    [o, s] = (0, U.useState)(null),
    [c, l] = (0, U.useState)(Bi),
    { plugins: u, isLoading: d } = Ur(e ?? Vi, !!e && t),
    { data: f } = Ir(),
    p = Vr((e) => e.queueTopology),
    { updateGame: m } = mn(),
    h = kn(zr((e) => u.map((t) => An(e, I(t.appId))))),
    g = (0, U.useMemo)(() => {
      let e = new Set((f ?? []).map((e) => I(e.appId))),
        t = new Set(p.queued.filter((e) => e.kind !== `Uninstall`).map((e) => e.appKey));
      return (
        p.active && t.add(p.active.appKey),
        u.map((n, r) => {
          let i = I(n.appId),
            a = n.kind === `marketplace` ? n.recordState === `installed` : e.has(i),
            o = !a && n.recordState === `incomplete`;
          return {
            appId: n.appId,
            key: i,
            title: n.title,
            kind: n.kind,
            installed: a,
            incomplete: o,
            present: a || o,
            installing: !a && t.has(i),
            update: a ? zi(h[r]) : null,
          };
        })
      );
    }, [u, f, p, h]),
    _ = !!e && t && g.length > 0,
    v = (0, U.useCallback)(
      (t, o) => {
        if (!e) return;
        l((e) => new Set(e).add(t.key));
        let s = (e, n) => {
          a(
            i(o ? `plugin.toast.installFailed` : `plugin.toast.removeFailed`, { plugin: t.title }),
            `error`,
            1e4,
            { userInitiated: !0 },
          );
        };
        (async () => {
          try {
            let r = await kr.setEnginePluginInstalled(e, t.appId, o);
            r.status === `error` &&
              (!o && Vt(r.error) && r.error.code === `ENGINE_EDITOR_RUNNING`
                ? a(
                    i(`plugin.toast.removeBlockedEditorRunning`, { plugin: t.title, engine: n }),
                    `error`,
                    1e4,
                    { userInitiated: !0 },
                  )
                : s(r.error, `Backend refused`));
          } catch (e) {
            s(e, `Failed to change a plugin`);
          } finally {
            l((e) => {
              let n = new Set(e);
              return n.delete(t.key), n;
            }),
              await Promise.all([
                r.invalidateQueries({ queryKey: Fr.installed }),
                r.invalidateQueries({ queryKey: Wr.all }),
              ]);
          }
        })();
      },
      [e, n, r, a, i],
    ),
    y = (0, U.useCallback)((e) => v(e, !0), [v]),
    b = (0, U.useCallback)((e) => s(e), []),
    x = (0, U.useCallback)((e) => void m(e.appId, e.title), [m]),
    S = (0, U.useCallback)(() => s(null), []);
  return {
    available: _,
    rows: g,
    loading: d,
    install: y,
    requestRemove: b,
    applyUpdate: x,
    removeTarget: o,
    confirmRemove: (0, U.useCallback)(() => {
      o && (v(o, !1), s(null));
    }, [v, o]),
    cancelRemove: S,
    pending: c,
  };
}
function zi(e) {
  return e === `update` ? `available` : e === `queued` || e === `updating` ? `inProgress` : null;
}
var Bi = new Set(),
  Vi = { namespaceId: ``, itemId: ``, appName: `` };
function Hi(e, t) {
  let { data: n } = Nr(e ?? Ui, { enabled: !!e, purpose: `detail_pane` }),
    { data: r, isPending: i } = Ir(),
    a = (0, U.useMemo)(() => (n?.components ?? []).filter((e) => !e.invisible), [n]),
    o = (0, U.useMemo)(() => {
      if (!e || !r) return null;
      let t = I(e);
      return r.find((e) => I(e.appId) === t)?.installedTags ?? null;
    }, [e, r]),
    s = (0, U.useMemo)(() => (t ? Zt(a, o) : null), [t, a, o]),
    c = (0, U.useMemo)(() => (s ? Array.from(s) : null), [s]),
    l = Be(e ?? Ui, n?.components, t ? c : null, !!e && (!t || c !== null)),
    u = (0, U.useMemo)(() => {
      if (a.length === 0) return null;
      let e = t ? c : rn(a);
      if (!e) return null;
      if (l && l.installSize > 0)
        return { downloadBytes: l.downloadSize, installBytes: l.installSize };
      let { downloadSize: r, installSize: i } = ln(a, e, n);
      return { downloadBytes: r, installBytes: i };
    }, [a, t, c, l, n]);
  return {
    components: a,
    installedIds: s,
    installedCount: s?.size ?? null,
    totalCount: a.length,
    sizes: u,
    recordPending: !!e && t && i,
  };
}
var Ui = { namespaceId: ``, itemId: ``, appName: `` };
function Wi(e) {
  let t = x(u().versions),
    n = (0, U.useMemo)(() => ze(t), [t]),
    { tools: r } = Oe(),
    a = f(),
    o = e?.kind === `tool` ? e.id : void 0,
    s = o ? r.find((e) => e.family === o) : void 0,
    c = o ? a.find((e) => e.id === o) : void 0;
  return e
    ? e.kind === `engine`
      ? (n ?? null)
      : (i(D[e.id], s, c?.descriptionKey) ?? null)
    : null;
}
var Gi = `/assets/ue-horizontal.svg`;
function Ki(e) {
  let t = e.filter((e) => e.appId);
  return t.length > 0 ? t : e;
}
function qi(e, t) {
  let n = e ? m(Ki(e.releases))?.id : void 0,
    r = t?.group ?? `ue5`,
    [i, a] = (0, U.useState)(r === `ue5`),
    [o, s] = (0, U.useState)(r === `ue4`),
    [c, l] = (0, U.useState)(r === `other`),
    u = (e) =>
      e.internal
        ? `internal`
        : e.prerelease
          ? e.kind === `unstable`
            ? `unstable`
            : `preview`
          : e.id === n
            ? `latest`
            : null;
  if (!e) return { entries: [], grouped: !1, tagFor: u };
  let d = [
      { id: `ue5`, expanded: i, toggle: () => a((e) => !e) },
      { id: `ue4`, expanded: o, toggle: () => s((e) => !e) },
      { id: `other`, expanded: c, toggle: () => l((e) => !e) },
    ],
    f = d.map((t) => e.releases.filter((e) => e.group === t.id)),
    p = f.some((e) => e.length > 0),
    h = (e, t) => ({ kind: `release`, release: e, nested: t, tag: u(e) });
  if (!p) return { entries: e.releases.map((e) => h(e, !1)), grouped: p, tagFor: u };
  let g = [];
  return (
    d.forEach((e, t) => {
      let n = f[t] ?? [];
      n.length !== 0 &&
        (g.push({ kind: `group`, ...e, dividerBefore: g.length > 0 }),
        e.expanded && g.push(...n.map((e) => h(e, !0))));
    }),
    { entries: g, grouped: p, tagFor: u }
  );
}
var Ji = {
  destructive: `lNr7Qmgm`,
  update: `_0z6bIgdE`,
  externalRow: `WUsu7pkX`,
  rowWithHint: `tgm1QU8o`,
  rowHint: `XEBa9mYK`,
};
function Yi(e) {
  let { t } = L([`unrealEngine`, `downloads`]),
    n = wr(),
    r = t(`type.${e.type}`),
    i,
    a = `secondary`,
    o,
    s = `primary`,
    c;
  switch (e.status) {
    case `ok`:
      (i =
        e.type === `engine`
          ? t(`card.upToDate`, { size: n(e.sizeBytes) })
          : t(`card.installed`, { type: r })),
        (o = t(`card.launch`)),
        (c = (0, W.jsx)(Xn, { width: 16, height: 16 }));
      break;
    case `update`:
      (i = e.updateDeltaBytes
        ? t(`card.updateAvailable`, { size: n(e.updateDeltaBytes) })
        : t(`card.updateAvailablePlain`)),
        (a = `accent`),
        (o = t(`card.launch`)),
        (c = (0, W.jsx)(Xn, { width: 16, height: 16 }));
      break;
    case `installing`:
      (i = e.downloadPhase ? t(en(e.downloadPhase)) : t(`status.installing`)),
        (o = t(`card.pause`)),
        (s = `secondary`),
        (c = (0, W.jsx)(Fn, { width: 16, height: 16 }));
      break;
    case `resume`:
      if (e.failure) {
        (i = t(`status.failed`)),
          (o = t(`card.retry`)),
          (c = (0, W.jsx)(Pn, { width: 16, height: 16 }));
        break;
      }
      if (e.needsRepair) {
        (i = t(`card.missingFiles`)),
          (o = t(`card.repair`)),
          (c = (0, W.jsx)(Pn, { width: 16, height: 16 }));
        break;
      }
      (i = t(`card.interrupted`)),
        (o = t(`card.resume`)),
        (c = (0, W.jsx)(Wn, { width: 16, height: 16 }));
      break;
    case `not-installed`:
      (i = t(`card.notInstalled`, { type: r })),
        (o = t(`card.get`)),
        (c = (0, W.jsx)(Wn, { width: 16, height: 16 }));
  }
  return {
    statusText: i,
    statusColor: a,
    primaryLabel: o,
    primaryVariant: s,
    primaryIcon: c,
    isInstalling: e.status === `installing`,
    progressPct:
      e.progressTotalBytes && e.progressDoneBytes != null
        ? (e.progressDoneBytes * 100) / e.progressTotalBytes
        : null,
    progressPhase: e.downloadPhase === `verifying` ? `verify` : `transfer`,
  };
}
var Xi = (0, W.jsx)(Ln, { width: 14, height: 14, "aria-hidden": `true` });
function Zi(e, t, { launching: n = !1, running: r = !1 } = {}) {
  let { t: i } = L(`unrealEngine`);
  if (n) return { label: i(`card.launching`), rightIcon: null };
  if (r) return { label: i(`card.running`), rightIcon: null };
  if (Xe(e)) return { label: i(`card.notBuilt`), rightIcon: null };
  if (Te(e)) return { label: i(`card.folderMissing`), rightIcon: null };
  if (e.status !== `not-installed`) return { label: t.primaryLabel, rightIcon: null };
  switch (e.acquisition.via) {
    case `launcher`:
      return { label: i(`card.install`), rightIcon: null };
    case `download`: {
      let e = i(`card.install`);
      return { label: e, rightIcon: Xi, ariaLabel: Qi(i, e) };
    }
    case `web`:
      return { label: i(`card.openInBrowser`), rightIcon: Xi };
    case `appStores`:
      return { label: i(`card.getApp`), rightIcon: null };
    case `acquire`:
      return {
        label: e.acquisition.withFortnite ? i(`card.getWithFortnite`) : i(`card.get`),
        rightIcon: null,
      };
  }
}
function Qi(e, t) {
  return e(`learn.externalAria`, { name: t });
}
function $i(e, t, n) {
  return n === void 0 ? t : t ? Qi(e, n) : void 0;
}
var ea = Ct((e) => ({ isOpen: !1, open: () => e({ isOpen: !0 }), close: () => e({ isOpen: !1 }) }));
function ta() {
  let e = Yt(),
    { t } = L(`unrealEngine`);
  return {
    launch: (0, U.useCallback)((e) => {
      let t = Nt(e);
      At(t, void 0, 1e4) &&
        N(`launch_ue_engine`, { path: e, source: `tools` }).catch((e) => {
          kt(t);
        });
    }, []),
    reveal: (0, U.useCallback)(
      (e) => {
        N(`open_ue_engine_dir`, { path: e }).catch((e) => {
          P(`warn`, `Engines.FolderOpenFailed`, `open_ue_engine_dir failed`, {
            ...Gt(e),
            context: { error: Wt(e) },
          }),
            Fi(e, t);
        });
      },
      [t],
    ),
    forget: (0, U.useCallback)(
      (n, r) => {
        let i = (e, t) => qt.getState().addToast(e, t, void 0, { userInitiated: !0 });
        (async () => {
          try {
            await N(`remove_custom_ue_engine`, { path: n });
          } catch (e) {
            P(`warn`, `Engines.LocalEngineRemoveFailed`, `remove_custom_ue_engine failed`, {
              ...Gt(e),
              context: { error: Wt(e) },
            }),
              i(t(`card.forgetLocalFailed`), `error`);
            return;
          }
          i(t(`card.forgetLocalDone`, { name: r }), `success`),
            await e.invalidateQueries({ queryKey: ie.all });
        })();
      },
      [e, t],
    ),
  };
}
var na = [`showLocalDetails`, `revealLocal`, `forgetLocal`],
  ra = (e) => `engine-menu-${e}`,
  ia = [
    [`update`, `setCurrent`, `manage`, `installOtherVersions`],
    [`goToProductPage`, `showSourceOnGitHub`, `openInstallLocation`, `autoUpdate`, `verify`],
    [`uninstall`],
  ],
  aa = {
    card: {
      ok: [
        `autoUpdate`,
        `manage`,
        `installOtherVersions`,
        `goToProductPage`,
        `openInstallLocation`,
        `verify`,
        `uninstall`,
      ],
      update: [
        `update`,
        `autoUpdate`,
        `manage`,
        `installOtherVersions`,
        `goToProductPage`,
        `openInstallLocation`,
        `uninstall`,
      ],
    },
    hero: {
      ok: [
        `autoUpdate`,
        `installOtherVersions`,
        `showSourceOnGitHub`,
        `openInstallLocation`,
        `verify`,
        `uninstall`,
      ],
      update: [
        `autoUpdate`,
        `installOtherVersions`,
        `showSourceOnGitHub`,
        `openInstallLocation`,
        `verify`,
        `uninstall`,
      ],
    },
  };
function oa(
  e,
  t,
  {
    hasModules: n = !1,
    hasSource: r = !1,
    hasProductPage: i = !1,
    autoUpdate: a,
    addUpdate: o = !1,
  } = {},
) {
  let s = new Set(aa[e][t]);
  o && s.add(`update`),
    n || (s.delete(`manage`), s.delete(`setCurrent`), s.delete(`installOtherVersions`)),
    r || s.delete(`showSourceOnGitHub`),
    i || s.delete(`goToProductPage`),
    a === void 0 && s.delete(`autoUpdate`);
  let c = [];
  for (let e of ia) {
    let t = e.filter((e) => s.has(e));
    if (t.length !== 0)
      for (let [e, n] of t.entries()) c.push({ key: n, dividerBefore: e === 0 && c.length > 0 });
  }
  return c;
}
function sa(e, t, n, r) {
  if (t === `revealLocal`) return { label: e(`card.openInstallLocation`) };
  if (t === `forgetLocal`)
    return {
      label: (0, W.jsxs)(`span`, {
        className: Ji.rowWithHint,
        children: [
          (0, W.jsx)(`span`, { children: e(`card.forgetLocal`) }),
          (0, W.jsx)(`span`, { className: Ji.rowHint, children: e(`card.forgetLocalHint`) }),
        ],
      }),
    };
  if (t === `autoUpdate`)
    return { label: e(n ? `card.turnOffAutoUpdate` : `card.turnOnAutoUpdate`) };
  if (t === `manage`) return { label: e(`card.manageModulesAndPlugins`) };
  let i = e(`card.${t}`);
  if (t === `uninstall`)
    return { label: (0, W.jsx)(`span`, { className: Ji.destructive, children: i }) };
  if (t === `update`) {
    let t = r ? e(`card.updateParent`, { name: r }) : i;
    return { label: (0, W.jsx)(`span`, { className: Ji.update, children: t }) };
  }
  return t === `showSourceOnGitHub`
    ? {
        label: (0, W.jsxs)(`span`, { className: Ji.externalRow, children: [i, Xi] }),
        ariaLabel: Qi(e, i),
      }
    : { label: i };
}
function ca(e) {
  return e.internal && e.buildName ? ge(e.version, e.buildName) : Tr(e.short, e.previewName);
}
function la(e) {
  return Ue(e.id)?.kind === `engine`;
}
function ua(e) {
  switch (e.details.via) {
    case `web`:
    case `store`:
      return !0;
    case `pdp`:
    case `none`:
      return Ue(e.id) !== null;
  }
}
function da(e) {
  let t = b(e.appId);
  return t
    ? {
        ...e,
        status: t.status,
        downloadPhase: t.phase,
        progressDoneBytes: t.progressDoneBytes,
        progressTotalBytes: t.progressTotalBytes,
        updateDeltaBytes: t.updateDeltaBytes,
        failure: t.failure,
      }
    : e;
}
function fa(e) {
  return e === `ok` || e === `update`;
}
function pa(e, t) {
  let { t: n } = L(`unrealEngine`),
    r = e.parent,
    i = r && e.status === `ok` && !e.local ? I(r.appId) : null,
    a = kn((e) => (i ? On(e, i) : !1)),
    o = e.status === `ok` && e.appId ? I(e.appId) : null,
    s = kn((e) => (o ? On(e, o) : !1));
  return e.local || !e.appId
    ? null
    : e.status === `update`
      ? { appId: e.appId, name: e.name, source: `self`, label: t.statusText }
      : s
        ? { appId: e.appId, name: e.name, source: `self`, label: n(`card.updateAvailablePlain`) }
        : r && a
          ? {
              appId: r.appId,
              name: r.name,
              source: `parent`,
              label: n(`card.parentUpdateAvailable`, { name: r.name }),
            }
          : null;
}
function ma(e) {
  let t = e?.local,
    n = e?.appId,
    r = t ? Nt(t.path) : n ? jt(n) : null,
    i = e && !t && n && ha(e) ? bi(n) : null,
    a = Bt(r),
    o = Bt(i);
  return !!e && (a || o) && fa(e.status);
}
function ha(e) {
  return e.type === `engine`;
}
function ga(e) {
  let t = e?.appId,
    n = t ? I(t) : null;
  return kn((e) => (n ? An(e, n) === `running` : !1));
}
function _a({
  item: e,
  lifecycle: t,
  updateTarget: n,
  openDetails: r,
  openModules: i,
  openInstallOther: a,
  toggleAutoUpdate: o,
  localActions: s,
  openLocalDetails: c,
}) {
  let l = e.appId,
    u = e.local;
  return (d) => {
    switch (d) {
      case `goToProductPage`:
      case `details`:
      case `get`:
        r();
        break;
      case `manage`:
        i();
        break;
      case `installOtherVersions`:
        a();
        break;
      case `autoUpdate`:
        o();
        break;
      case `setCurrent`:
        break;
      case `update`: {
        let r = n ?? (l ? { appId: l, name: e.name } : null);
        r && t.update(r.appId, r.name);
        break;
      }
      case `openInstallLocation`:
        l && t.reveal(l);
        break;
      case `verify`:
        l && t.repair(l);
        break;
      case `pause`:
        l && t.pause(l);
        break;
      case `cancel`:
        l && t.cancel(l);
        break;
      case `uninstall`:
        l && t.requestUninstall(l, ca(e));
        break;
      case `resume`:
        l && t.resumeIncomplete(l);
        break;
      case `showLocalDetails`:
        u && c?.();
        break;
      case `revealLocal`:
        u && s.reveal(u.path);
        break;
      case `forgetLocal`:
        u && s.forget(u.path, e.name);
    }
  };
}
function va({
  item: e,
  lifecycle: t,
  onOpen: n,
  onInstall: r,
  onOpenModules: i,
  onLaunch: a,
  onOpenStoreProduct: o,
  openStorePicker: s,
  toggleAutoUpdate: c,
  updateTarget: l,
  localActions: u,
  openLocalDetails: d,
}) {
  let f = e.appId,
    p = e.local,
    m = () => {
      if (p) u.launch(p.path);
      else if (f) {
        let n = t.launch(f, e.name);
        ha(e) && xi(f, n);
      } else a(e.id);
    },
    h = () => {
      let r = xe(e);
      switch (r.kind) {
        case `url`:
          t.openExternal(r.url);
          break;
        case `store`:
          o(r.productSlug);
          break;
        case `pdp`:
        case `none`:
          n(e.id);
      }
    },
    g = () => i(e.id),
    _ = () => r(e.id, `configure`),
    v = () => {
      let n = je(e);
      n.kind === `appStores` ? s() : n.kind === `url` ? t.openExternal(n.url) : r(e.id, `install`);
    };
  return {
    launch: m,
    openDetails: h,
    openModules: g,
    runPrimary: () => {
      switch (e.status) {
        case `ok`:
        case `update`:
          m();
          break;
        case `installing`:
          f && t.pause(f);
          break;
        case `resume`:
          f && t.resumeIncomplete(f);
          break;
        default:
          v();
      }
    },
    configureInstall: () => r(e.id, `configure`),
    onMenuSelect: _a({
      item: e,
      lifecycle: t,
      updateTarget: l,
      openDetails: h,
      openModules: g,
      openInstallOther: _,
      toggleAutoUpdate: c,
      localActions: u,
      openLocalDetails: d,
    }),
  };
}
function ya(e) {
  return e.status === `not-installed` && je(e).kind === `pdp`;
}
function ba({ item: e, lifecycle: t, targets: n, autoUpdate: r, pendingUpdate: i }) {
  let { t: a } = L(`unrealEngine`),
    { t: o } = L(`downloads`),
    s = e.appId;
  if (e.local)
    return {
      kind: `menu`,
      items: na.map((t) => ({
        ...sa(a, t),
        value: t,
        testId: ra(t),
        disabled: t === `revealLocal` && Te(e),
      })),
      onSelect: n.onMenuSelect,
    };
  if (fa(e.status)) {
    let t = i?.source === `parent` ? i.name : void 0;
    return {
      kind: `menu`,
      items: oa(`card`, e.status, {
        hasModules: la(e),
        hasProductPage: ua(e),
        autoUpdate: r,
        addUpdate: e.status === `ok` && i !== null,
      }).map(({ key: e, dividerBefore: n }) => ({
        ...sa(a, e, r, t),
        value: e,
        dividerBefore: n,
        testId: ra(e),
      })),
      onSelect: n.onMenuSelect,
    };
  }
  if (e.status === `installing`) {
    let n = e.downloadPhase === `paused`;
    return {
      kind: `downloadControls`,
      pause: {
        isPaused: n,
        disabled: e.downloadPhase === `verifying`,
        label: o(n ? `aria.resumeDownload` : `aria.pauseDownload`, { title: e.name }),
        run: () => {
          s && (n ? t.resume(s) : t.pause(s));
        },
      },
      cancel: {
        label: o(`aria.cancelDownloadFor`, { title: e.name }),
        run: () => {
          s && t.cancel(s);
        },
      },
      disabled: e.downloadPhase === `finalizing`,
    };
  }
  if (e.status === `resume`)
    return {
      kind: `uninstall`,
      label: a(`card.uninstall`),
      rightIcon: null,
      run: () => {
        s && t.requestUninstall(s, ca(e));
      },
    };
  if (e.details.via === `none`) return { kind: `none` };
  let c = a(`card.moreInfo`),
    l = xa(e.details);
  return {
    kind: `secondary`,
    label: c,
    rightIcon: l ? Xi : null,
    ariaLabel: l ? Qi(a, c) : void 0,
    run: n.openDetails,
  };
}
function xa(e) {
  switch (e.via) {
    case `web`:
      return !0;
    case `pdp`:
    case `store`:
    case `none`:
      return !1;
  }
}
function Sa({
  item: e,
  lifecycle: t,
  onOpen: n,
  onInstall: r,
  onOpenModules: i,
  onLaunch: a,
  onOpenStoreProduct: o,
}) {
  let { t: s } = L(`unrealEngine`),
    { t: c } = L(`uePdp`),
    [l, u] = (0, U.useState)(!1),
    d = ta(),
    f = Ht(),
    p = da(e),
    m = je(p).kind,
    h = p.status === `not-installed` && m === `pdp` && !j(p.platforms, f),
    g = h && f === `Linux` && p.type === `engine`,
    _ = ea((e) => e.open),
    v = ma(p),
    y = ga(p) && !ha(p),
    b = Xe(p),
    x = Te(p),
    [S, C] = (0, U.useState)(!1),
    w = Yi(p),
    T = fa(p.status) && !b && !x && (p.appId !== void 0 || p.local !== void 0),
    E = Zi(p, w, { launching: v, running: y }),
    D = pa(p, w),
    ee = Si(
      p.appId && !p.local && la(p) && (p.status === `ok` || p.status === `update`)
        ? p.appId
        : void 0,
    ),
    O = va({
      item: p,
      lifecycle: t,
      onOpen: n,
      onInstall: r,
      onOpenModules: i,
      onLaunch: a,
      onOpenStoreProduct: o,
      openStorePicker: () => u(!0),
      toggleAutoUpdate: ee.toggle,
      updateTarget: D ?? void 0,
      localActions: d,
      openLocalDetails: () => C(!0),
    }),
    te = ba({ item: p, lifecycle: t, targets: O, autoUpdate: ee.enabled, pendingUpdate: D }),
    ne = p.acquisition.via === `appStores` ? p.acquisition.stores : null,
    k =
      p.status === `resume` && p.failure
        ? {
            message: En(p.failure, {
              title: p.name,
              isEngine: p.appId !== void 0 && an(I(p.appId)),
            }),
          }
        : void 0;
  return {
    item: p,
    presentation: w,
    primary: g
      ? {
          label: s(`engines.linux.cta`),
          rightIcon: null,
          ariaLabel: s(`engines.linux.ctaAria`, { name: p.name }),
          variant: `secondary`,
          busy: !1,
          reserve: [],
          run: _,
          getsUeForLinux: !0,
        }
      : {
          label: E.label,
          rightIcon: E.rightIcon,
          ariaLabel: E.ariaLabel,
          variant: fa(p.status) ? `primary` : `secondary`,
          busy: v || y || b || x,
          hint: x ? s(`card.folderMissingHint`) : b ? s(`card.notBuiltHint`) : void 0,
          reserve: T
            ? [s(`card.launch`), s(`card.launching`), ...(ha(p) ? [] : [s(`card.running`)])]
            : [],
          run: O.runPrimary,
          configureInstall: ya(p) ? O.configureInstall : void 0,
          unavailable: h ? c(`state.notCompatible`) : void 0,
        },
    trailing: te,
    pendingUpdate: D,
    failure: k,
    activate: () => {
      p.details.via === `none`
        ? p.local
          ? C(!0)
          : p.status === `not-installed` && !h && O.runPrimary()
        : O.openDetails();
    },
    storePicker: ne ? { isOpen: l, close: () => u(!1), stores: ne } : null,
    localDetails: p.local ? { isOpen: S, close: () => C(!1) } : null,
  };
}
var Ca = { body: `_4tpVlrfB` };
function wa({ version: e, dependentCount: t, onConfirm: n, onClose: r }) {
  let { t: i } = L(`unrealEngine`);
  return (0, W.jsx)(fr, {
    isOpen: !0,
    onClose: r,
    title: i(`engines.uninstallGuard.title`, { version: e }),
    "data-testid": `engine-uninstall-guard`,
    variant: `v2`,
    titleGap: `sm`,
    size: `w472`,
    footer: (0, W.jsxs)(gr, {
      children: [
        (0, W.jsx)(B, {
          variant: `ghost`,
          onClick: r,
          children: i(`engines.uninstallGuard.cancel`),
        }),
        (0, W.jsx)(B, {
          variant: `danger`,
          onClick: n,
          "data-testid": `engine-uninstall-confirm`,
          children: i(`engines.uninstallGuard.confirm`),
        }),
      ],
    }),
    children: (0, W.jsx)(`div`, {
      className: Ca.body,
      children: (0, W.jsx)(z, {
        variant: `body-md`,
        as: `p`,
        children:
          t > 0
            ? i(`engines.uninstallGuard.body`, { count: t, version: e })
            : i(`engines.uninstallGuard.bodyPlain`, { version: e }),
      }),
    }),
  });
}
var Ta = { trigger: `T4uqutwU`, tag: `sq-mqCmA` };
function Ea({ size: e }) {
  let { t } = L(`unrealEngine`),
    n = (0, U.useId)(),
    r = t(`card.installedSeparatelyHint`);
  return (0, W.jsxs)(pr, {
    content: r,
    placement: `top`,
    className: Ta.trigger,
    children: [
      (0, W.jsx)(mr, {
        label: t(`card.installedSeparately`),
        color: `default`,
        size: e,
        tabIndex: 0,
        "aria-describedby": n,
        className: Ta.tag,
        "data-no-card-click": !0,
        "data-testid": F.develop.engineLocalTag,
      }),
      (0, W.jsx)(`span`, { id: n, hidden: !0, children: r }),
    ],
  });
}
var Da = {
  rows: `GKuRd4O8`,
  row: `_5kiozELh`,
  label: `IEvu5NRi`,
  value: `cbjbJ8kW`,
  path: `_2A1mhejp`,
};
function Oa({ item: e, isOpen: t, onClose: n }) {
  let { t: r } = L(`unrealEngine`),
    i = wr(),
    a = e.local,
    o = Gr(a?.path ?? ``);
  if (!a) return null;
  let s = e.build?.version ?? e.version,
    c = e.build?.changelist === void 0 ? e.build?.branch : void 0;
  return (0, W.jsx)(fr, {
    isOpen: t,
    onClose: n,
    title: e.name,
    size: `sm`,
    children: (0, W.jsxs)(`div`, {
      className: Da.rows,
      "data-testid": F.develop.localEngineDetails,
      children: [
        (0, W.jsx)(ka, {
          id: `path`,
          label: r(`localDetails.path`),
          children: (0, W.jsx)(`code`, {
            className: Da.path,
            children: (0, W.jsx)(M, { dir: `ltr`, children: o }),
          }),
        }),
        s &&
          (0, W.jsx)(ka, {
            id: `buildVersion`,
            label: r(`localDetails.buildVersion`),
            children: (0, W.jsx)(M, { dir: `ltr`, children: s }),
          }),
        c &&
          (0, W.jsx)(ka, {
            id: `branch`,
            label: r(`localDetails.branch`),
            children: (0, W.jsx)(M, { dir: `ltr`, children: c }),
          }),
        e.sizeBytes > 0 &&
          (0, W.jsx)(ka, { id: `size`, label: r(`localDetails.size`), children: i(e.sizeBytes) }),
        (0, W.jsx)(ka, {
          id: `added`,
          label: r(`localDetails.added`),
          children:
            a.source === `manual` ? r(`localDetails.addedByYou`) : r(`localDetails.addedFound`),
        }),
        a.buildType &&
          !a.folderMissing &&
          (0, W.jsx)(ka, {
            id: `buildType`,
            label: r(`localDetails.buildType`),
            children:
              a.buildType === `source`
                ? r(`localDetails.buildTypeSource`)
                : r(`localDetails.buildTypeBinary`),
          }),
      ],
    }),
  });
}
function ka({ id: e, label: t, children: n }) {
  return (0, W.jsxs)(`div`, {
    className: Da.row,
    "data-testid": F.develop.localEngineDetailsRow,
    "data-row": e,
    children: [
      (0, W.jsx)(z, {
        variant: `body-sm`,
        color: `secondary`,
        as: `span`,
        className: Da.label,
        children: t,
      }),
      (0, W.jsx)(z, {
        variant: `body-md`,
        color: `primary`,
        as: `span`,
        className: Da.value,
        children: n,
      }),
    ],
  });
}
var Aa = `/assets/bg-DjymGw_w.svg`,
  ja = `/assets/cs-BhKow4op.svg`,
  Ma = `/assets/da-DZpbiVg2.svg`,
  Na = `/assets/de-mjudjKYt.svg`,
  Pa = `/assets/en-CVyK0T4N.svg`,
  Fa = `/assets/es-MX-C55pGxs5.svg`,
  Ia = `/assets/es-CzEg77PD.svg`,
  La = `/assets/fi-V9Ohyy2-.svg`,
  Ra = `/assets/fil-EHRKQ4_x.svg`,
  za = `/assets/fr-CPsov_ea.svg`,
  Ba = `/assets/hi-JMJCkeye.svg`,
  Va = `/assets/hu-dLqj6qdP.svg`,
  Ha = `/assets/id-CkjpMYwe.svg`,
  Ua = `/assets/it-q0g4GRW2.svg`,
  Wa = `/assets/ja-BuVGl1mZ.svg`,
  Ga = `/assets/ko-DZULf_o-.svg`,
  Ka = `/assets/ms-DOFoYxpb.svg`,
  qa = `/assets/nl-DTRzUpkl.svg`,
  Ja = `/assets/no-09443WB5.svg`,
  Ya = `/assets/pl-iPos8heR.svg`,
  Xa = `/assets/pt-BR-B2f2RYb9.svg`,
  Za = `/assets/pt-CggFkx3l.svg`,
  Qa = `/assets/ro-D0s5vikR.svg`,
  $a = `/assets/ru-vrL2fR1O.svg`,
  eo = `/assets/sv-ChDNxPGE.svg`,
  to = `/assets/th-BoIq4Sh0.svg`,
  no = `/assets/tr-DZU6b731.svg`,
  ro = `/assets/uk-fatxZgzy.svg`,
  io = `/assets/vi-B2irUgBm.svg`,
  ao = `/assets/zh-CN-B6iCCvXs.svg`,
  oo = `/assets/zh-Hant-DHYn3HJG.svg`,
  so = `/assets/bg-Dx1Ibj5P.svg`,
  co = `/assets/cs-DB4BLXZK.svg`,
  lo = `/assets/da-DAKzpJ-r.svg`,
  uo = `/assets/de-0ezeHUOQ.svg`,
  fo = `/assets/en-DSKn-J0G.svg`,
  po = `/assets/es-MX-CrxsUDOf.svg`,
  mo = `/assets/es-DtujJUKl.svg`,
  ho = `/assets/fi-DFX-qfDf.svg`,
  go = `/assets/fil-DD5g8WYL.svg`,
  _o = `/assets/fr-D_5TJ9En.svg`,
  vo = `/assets/hi-C4oNzqC0.svg`,
  yo = `/assets/hu-BBnIvzbb.svg`,
  bo = `/assets/id-BqToaGfg.svg`,
  xo = `/assets/it-BouFhEJk.svg`,
  So = `/assets/ja-DkRnb0o_.svg`,
  Co = `/assets/ko-CbMl9MXJ.svg`,
  wo = `/assets/ms-CavdV7Tb.svg`,
  To = `/assets/nl-DE2wPJUM.svg`,
  Eo = `/assets/no-DlAucIZa.svg`,
  Do = `/assets/pl-BOFFpnoB.svg`,
  Oo = `/assets/pt-BR-BDzMyajG.svg`,
  ko = `/assets/pt-B384D5mH.svg`,
  Ao = `/assets/ro-CoQVFscZ.svg`,
  jo = `/assets/ru-uuIdoajz.svg`,
  Mo = `/assets/sv-Bi4Sasdb.svg`,
  No = `/assets/th-DsMU3Wgu.svg`,
  Po = `/assets/tr-DluCNWvM.svg`,
  Fo = `/assets/uk-BVIVgkJV.svg`,
  Io = `/assets/vi-WmA4MtTl.svg`,
  Lo = `/assets/zh-CN-BOw8pxPy.svg`,
  Ro = `/assets/zh-Hant-DriNqmTk.svg`,
  zo = `/assets/galaxy-store.webp`,
  Bo = { body: `hjEo2gkz`, list: `x2ccKgpm`, badgeButton: `mbHTqxAJ`, badge: `pMe--pdJ` };
function Vo(e) {
  let t = {};
  for (let [n, r] of Object.entries(e)) {
    let e = n
      .split(`/`)
      .pop()
      ?.replace(/\.svg$/, ``);
    e && (t[e] = r);
  }
  return t;
}
var Ho = Vo(
    Object.assign({
      "../assets/stores/apple/bg.svg": Aa,
      "../assets/stores/apple/cs.svg": ja,
      "../assets/stores/apple/da.svg": Ma,
      "../assets/stores/apple/de.svg": Na,
      "../assets/stores/apple/en.svg": Pa,
      "../assets/stores/apple/es-MX.svg": Fa,
      "../assets/stores/apple/es.svg": Ia,
      "../assets/stores/apple/fi.svg": La,
      "../assets/stores/apple/fil.svg": Ra,
      "../assets/stores/apple/fr.svg": za,
      "../assets/stores/apple/hi.svg": Ba,
      "../assets/stores/apple/hu.svg": Va,
      "../assets/stores/apple/id.svg": Ha,
      "../assets/stores/apple/it.svg": Ua,
      "../assets/stores/apple/ja.svg": Wa,
      "../assets/stores/apple/ko.svg": Ga,
      "../assets/stores/apple/ms.svg": Ka,
      "../assets/stores/apple/nl.svg": qa,
      "../assets/stores/apple/no.svg": Ja,
      "../assets/stores/apple/pl.svg": Ya,
      "../assets/stores/apple/pt-BR.svg": Xa,
      "../assets/stores/apple/pt.svg": Za,
      "../assets/stores/apple/ro.svg": Qa,
      "../assets/stores/apple/ru.svg": $a,
      "../assets/stores/apple/sv.svg": eo,
      "../assets/stores/apple/th.svg": to,
      "../assets/stores/apple/tr.svg": no,
      "../assets/stores/apple/uk.svg": ro,
      "../assets/stores/apple/vi.svg": io,
      "../assets/stores/apple/zh-CN.svg": ao,
      "../assets/stores/apple/zh-Hant.svg": oo,
    }),
  ),
  Uo = Vo(
    Object.assign({
      "../assets/stores/google/bg.svg": so,
      "../assets/stores/google/cs.svg": co,
      "../assets/stores/google/da.svg": lo,
      "../assets/stores/google/de.svg": uo,
      "../assets/stores/google/en.svg": fo,
      "../assets/stores/google/es-MX.svg": po,
      "../assets/stores/google/es.svg": mo,
      "../assets/stores/google/fi.svg": ho,
      "../assets/stores/google/fil.svg": go,
      "../assets/stores/google/fr.svg": _o,
      "../assets/stores/google/hi.svg": vo,
      "../assets/stores/google/hu.svg": yo,
      "../assets/stores/google/id.svg": bo,
      "../assets/stores/google/it.svg": xo,
      "../assets/stores/google/ja.svg": So,
      "../assets/stores/google/ko.svg": Co,
      "../assets/stores/google/ms.svg": wo,
      "../assets/stores/google/nl.svg": To,
      "../assets/stores/google/no.svg": Eo,
      "../assets/stores/google/pl.svg": Do,
      "../assets/stores/google/pt-BR.svg": Oo,
      "../assets/stores/google/pt.svg": ko,
      "../assets/stores/google/ro.svg": Ao,
      "../assets/stores/google/ru.svg": jo,
      "../assets/stores/google/sv.svg": Mo,
      "../assets/stores/google/th.svg": No,
      "../assets/stores/google/tr.svg": Po,
      "../assets/stores/google/uk.svg": Fo,
      "../assets/stores/google/vi.svg": Io,
      "../assets/stores/google/zh-CN.svg": Lo,
      "../assets/stores/google/zh-Hant.svg": Ro,
    }),
  );
function Wo(e, t) {
  return e[t] ?? e[t.split(`-`)[0]] ?? e.en;
}
var Go = {
  apple: { src: (e) => Wo(Ho, e) },
  google: { src: (e) => Wo(Uo, e) },
  samsung: { src: () => zo, pillRatio: 0.8408 },
};
function Ko({ isOpen: e, onClose: t, productName: n, stores: r, onOpenStore: i }) {
  let { t: a, i18n: o } = L(`unrealEngine`),
    s = o.language,
    c = r.flatMap((e) => {
      let t = Go[e.id].src(s);
      return t ? [{ store: e, badge: t }] : [];
    }),
    l = c.some(({ store: e }) => e.id === `apple`);
  return (0, W.jsx)(fr, {
    isOpen: e,
    onClose: t,
    title: a(`stores.title`, { name: n }),
    variant: `v2`,
    titleGap: `sm`,
    size: `w472`,
    children: (0, W.jsxs)(`div`, {
      className: Bo.body,
      children: [
        (0, W.jsx)(z, {
          variant: `body-md`,
          color: `secondary`,
          as: `p`,
          children: a(`stores.subtitle`, { name: n }),
        }),
        (0, W.jsx)(`ul`, {
          className: Bo.list,
          "data-layout": c.length > 2 ? `stack` : `row`,
          children: c.map(({ store: e, badge: r }) => {
            let o = Go[e.id],
              s = a(`stores.download`, { name: n, store: e.name });
            return (0, W.jsx)(
              `li`,
              {
                children: (0, W.jsx)(`button`, {
                  type: `button`,
                  className: Bo.badgeButton,
                  "aria-label": s,
                  onClick: () => {
                    i(e.url), t();
                  },
                  children: (0, W.jsx)(`img`, {
                    className: Bo.badge,
                    style: o.pillRatio ? { "--pill-ratio": o.pillRatio } : void 0,
                    src: r,
                    alt: ``,
                    draggable: !1,
                  }),
                }),
              },
              e.id,
            );
          }),
        }),
        l &&
          (0, W.jsx)(z, {
            variant: `body-sm`,
            color: `secondary`,
            as: `p`,
            children: a(`stores.appleCredit`),
          }),
      ],
    }),
  });
}
function qo({ kind: e, internal: t, size: n = `sm`, emphasis: r = `low` }) {
  let { t: i } = L(`uePdp`),
    a = t ? `internal` : e === `unstable` ? `unstable` : `preview`;
  return (0, W.jsx)(mr, {
    label: i(`versionPicker.${a}`),
    color: t ? `default` : `amber`,
    size: n,
    emphasis: r,
    "data-testid": F.develop.enginePrereleaseTag,
    "data-kind": a,
  });
}
var G = {
    cardWrapper: `MAHKoLsS`,
    card: `QV209W-v`,
    thumb: `c0dcI7DP`,
    thumbImg: `wfyZHTVG`,
    monogram: `_5JlYmZ7u`,
    monogramLabel: `vDcxp2fS`,
    content: `YUW4LUeS`,
    body: `_2Mgn5Bqy`,
    logo: `kKkwAmDZ`,
    desc: `q6ov0S6o`,
    prereleaseRow: `K-zL76R8`,
    titleTooltip: `bW4gEByH`,
    internalLines: `l8phR3cQ`,
    internalLine: `dDgVQm8g`,
    logoBar: `vWSC8TIS`,
    localPath: `pWsoLIaR`,
    cardModal: `HlhOTDfT`,
    thumbModal: `MosM9oHK`,
    contentModal: `_9jIjQ03l`,
    bodyModal: `dz4w8BFx`,
    descModal: `uPtgmF0F`,
    brand: `_4GC486iv`,
    logoRow: `ait-cBOS`,
    logoHorizontal: `u3FNmiEt`,
    versionRow: `tv24omgw`,
  },
  Jo = `data-compact`;
function Yo(e, t) {
  let [n, r] = (0, U.useState)(!1);
  return (
    (0, U.useEffect)(() => {
      if (!e || !e.parentElement) return;
      let t = e.parentElement,
        n = 0,
        i = () => {
          let r = e.cloneNode(!0);
          r.removeAttribute(Jo),
            r.setAttribute(`aria-hidden`, `true`),
            (r.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;width:max-content;inset-inline-start:0;top:0;`),
            t.appendChild(r),
            (n = r.getBoundingClientRect().width),
            r.remove();
        },
        a = () => {
          n === 0 && i();
          let t = e.getBoundingClientRect().width;
          r(t > 0 && n > t + 0.5);
        },
        o = !1;
      i(),
        a(),
        document.fonts?.ready.then(() => {
          o || (i(), a());
        });
      let s = new ResizeObserver(a);
      return (
        s.observe(e),
        () => {
          (o = !0), s.disconnect();
        }
      );
    }, [e, t]),
    n
  );
}
function Xo(e) {
  let [t, n] = (0, U.useState)(null),
    [r, i] = (0, U.useState)(!1);
  return (
    (0, U.useEffect)(() => {
      let e =
        t?.querySelector(`[data-reserved-label-text]`) ??
        t?.querySelector(`[data-eds-button-label]`);
      if (!e) {
        i(!1);
        return;
      }
      let n = () => i(e.scrollWidth > e.clientWidth + 1);
      n();
      let r = new ResizeObserver(n);
      return r.observe(e), () => r.disconnect();
    }, [t, e]),
    { ref: n, title: r ? e : void 0 }
  );
}
var Zo = { note: `QZirA7is` };
function Qo({ label: e, variant: t = `body-sm` }) {
  return (0, W.jsxs)(`span`, {
    className: Zo.note,
    title: e,
    children: [
      (0, W.jsx)(or, { width: 16, height: 16, "aria-hidden": `true` }),
      (0, W.jsx)(z, { variant: t, color: `secondary`, as: `span`, truncate: !0, children: e }),
    ],
  });
}
var $o = { trigger: `Oy2Wqwa0` };
function es({ hint: e, children: t }) {
  return e
    ? (0, W.jsx)(pr, { content: e, placement: `top`, className: $o.trigger, children: t })
    : t;
}
function ts(e, t) {
  return e ? { tabIndex: 0, role: `group`, "aria-describedby": t } : {};
}
var ns = { root: `_0F8ACM8e`, text: `hB3oeyGv`, sizer: `mzxYu3tm` };
function rs({ label: e, reserve: t }) {
  return t.length === 0
    ? (0, W.jsx)(W.Fragment, { children: e })
    : (0, W.jsxs)(`span`, {
        className: ns.root,
        children: [
          (0, W.jsx)(`span`, { className: ns.text, "data-reserved-label-text": !0, children: e }),
          [...new Set(t)].map((e) =>
            (0, W.jsx)(`span`, { className: ns.sizer, "aria-hidden": `true`, children: e }, e),
          ),
        ],
      });
}
var K = {
  actions: `FhTsbV96`,
  failureNote: `FaF9xidu`,
  actionRow: `Os32S14T`,
  actionRowInFlight: `olx-0LBA`,
  progressControls: `GeBeXbmp`,
  actionBtn: `D4jGoz0d`,
  actionSplit: `oMjRVwVc`,
  actionSplitLabel: `DYW-3Lj1`,
  actionSlot: `bNbhh6FV`,
  progressCluster: `dbkkD-9X`,
  iconButton: `MgeVxg-x`,
  compactable: `OIVYshX3`,
  compactIcon: `tQUNzm7l`,
  compactableMd: `MCmaNT0S`,
  actionRowMd: `XwC8aHNF`,
  actionBtnMd: `lxfuD2Ir`,
  actionSplitMd: `E4UyLzDa`,
  iconButtonMd: `MBShYjPr MgeVxg-x`,
};
function is(e) {
  return e ? { "data-testid": e } : {};
}
function as({
  actions: e,
  size: t = `sm`,
  primaryLabel: n,
  primaryLeftIcon: r,
  primaryVariant: i,
  secondaryLabel: a,
  testIds: o,
}) {
  let { t: s } = L(`unrealEngine`),
    { item: c, presentation: l, primary: u, trailing: d, failure: f } = e,
    p = n ?? u.label,
    m = o?.primary ?? (f ? F.develop.engineCardRetry : void 0),
    h = d.kind === `secondary` ? (a ?? d.label) : void 0,
    g = Xo(p),
    _ = Xo(d.kind === `uninstall` ? d.label : (h ?? ``)),
    v = (0, U.useId)(),
    y = (e) => (t) => {
      t.stopPropagation(), e();
    },
    b = t === `md`,
    x = b ? K.actionBtnMd : K.actionBtn,
    [S, C] = (0, U.useState)(null),
    w = Yo(S, `${p}|${h ?? ``}`);
  return (0, W.jsxs)(`div`, {
    className: K.actions,
    children: [
      f &&
        (0, W.jsx)(z, {
          variant: `body-sm`,
          color: `secondary`,
          as: `p`,
          className: K.failureNote,
          "data-testid": F.develop.engineCardFailure,
          children: f.message,
        }),
      (0, W.jsxs)(`div`, {
        ref: C,
        [Jo]: w || void 0,
        className: [K.actionRow, b ? K.actionRowMd : ``, l.isInstalling ? K.actionRowInFlight : ``]
          .filter(Boolean)
          .join(` `),
        children: [
          l.isInstalling
            ? (0, W.jsxs)(`div`, {
                className: K.progressCluster,
                "data-no-card-click": !0,
                children: [
                  (0, W.jsx)(pr, {
                    content:
                      l.progressPct === null
                        ? ``
                        : s(`card.percentComplete`, { percent: Math.floor(l.progressPct) }),
                    placement: `top`,
                    disabled: l.progressPct === null,
                    children: (0, W.jsx)(
                      Cr,
                      { value: l.progressPct ?? void 0, "aria-label": l.statusText },
                      l.progressPhase,
                    ),
                  }),
                  (0, W.jsx)(z, {
                    variant: `body-md`,
                    color: `secondary`,
                    as: `span`,
                    truncate: !0,
                    children: l.statusText,
                  }),
                ],
              })
            : u.unavailable
              ? (0, W.jsx)(Qo, { label: u.unavailable })
              : (0, W.jsx)(es, {
                  hint: u.hint,
                  children: (0, W.jsxs)(`span`, {
                    className: K.actionSlot,
                    "data-no-card-click": !0,
                    ref: g.ref,
                    title: u.hint ? void 0 : g.title,
                    ...ts(u.hint, v),
                    children: [
                      u.hint && (0, W.jsx)(`span`, { id: v, hidden: !0, children: u.hint }),
                      u.configureInstall
                        ? (0, W.jsx)(at, {
                            variant: i ?? u.variant,
                            size: t,
                            leftIcon: r,
                            className: b ? K.actionSplitMd : K.actionSplit,
                            labelClassName: b ? void 0 : K.actionSplitLabel,
                            labelTestId: o?.primary,
                            onClick: y(u.run),
                            chevron: {
                              ariaLabel: s(`card.configureInstallAria`, { name: c.name }),
                              opens: `dialog`,
                              shape: b ? `square` : void 0,
                              testId: o?.configure,
                              onClick: y(u.configureInstall),
                            },
                            children: p,
                          })
                        : (0, W.jsx)(B, {
                            variant: i ?? u.variant,
                            size: t,
                            className: x,
                            ...is(m),
                            leftIcon: r,
                            rightIcon: u.rightIcon,
                            "aria-label": $i(s, u.ariaLabel, n),
                            "aria-describedby": u.hint ? v : void 0,
                            disabled: u.busy,
                            onClick: y(u.run),
                            children: (0, W.jsx)(rs, { label: p, reserve: u.reserve }),
                          }),
                    ],
                  }),
                }),
          d.kind === `menu`
            ? (0, W.jsx)(`span`, {
                "data-no-card-click": !0,
                children: (0, W.jsx)(Xt, {
                  align: `end`,
                  items: d.items,
                  onSelect: d.onSelect,
                  "aria-label": s(`card.optionsAria`, { name: c.name }),
                  trigger: (0, W.jsx)(`span`, {
                    className: b ? K.iconButtonMd : K.iconButton,
                    children: (0, W.jsx)(Nn, { width: 20, height: 20 }),
                  }),
                }),
              })
            : d.kind === `downloadControls`
              ? (0, W.jsxs)(`div`, {
                  className: K.progressControls,
                  "data-no-card-click": !0,
                  children: [
                    (0, W.jsx)(`button`, {
                      type: `button`,
                      className: b ? K.iconButtonMd : K.iconButton,
                      onClick: y(d.pause.run),
                      disabled: d.disabled || d.pause.disabled,
                      "aria-label": d.pause.label,
                      title: d.pause.label,
                      children: d.pause.isPaused
                        ? (0, W.jsx)(Xn, { width: 20, height: 20 })
                        : (0, W.jsx)(Fn, { width: 16, height: 16 }),
                    }),
                    (0, W.jsx)(`button`, {
                      type: `button`,
                      className: b ? K.iconButtonMd : K.iconButton,
                      onClick: y(d.cancel.run),
                      disabled: d.disabled,
                      "aria-label": d.cancel.label,
                      title: d.cancel.label,
                      children: (0, W.jsx)(Qn, { width: 16, height: 16 }),
                    }),
                  ],
                })
              : d.kind === `none`
                ? null
                : (0, W.jsx)(`span`, {
                    className: K.actionSlot,
                    ref: _.ref,
                    title: _.title,
                    children: (0, W.jsx)(B, {
                      variant: b ? `secondary` : `outline`,
                      ...is(d.kind === `secondary` ? o?.secondary : void 0),
                      size: t,
                      className:
                        d.kind === `secondary` ? `${x} ${b ? K.compactableMd : K.compactable}` : x,
                      rightIcon:
                        d.rightIcon ??
                        (d.kind === `secondary`
                          ? (0, W.jsx)(`span`, {
                              className: K.compactIcon,
                              children: (0, W.jsx)(Hn, { width: 16, height: 16 }),
                            })
                          : null),
                      "aria-label": $i(s, d.ariaLabel, d.kind === `secondary` ? a : void 0),
                      onClick: y(d.run),
                      children: d.kind === `secondary` ? h : d.label,
                    }),
                  }),
        ],
      }),
    ],
  });
}
var os = { dot: `l7J7C8ek`, titleRow: `D9xXbAcc` };
function ss({ update: e }) {
  return (0, W.jsx)(pr, {
    content: e.label,
    placement: `top`,
    children: (0, W.jsx)(`span`, {
      className: os.dot,
      role: `img`,
      "aria-label": e.label,
      "data-update-source": e.source,
      "data-testid": F.develop.toolUpdateDot,
    }),
  });
}
function cs() {
  return (0, W.jsx)(`span`, {
    className: os.dot,
    "aria-hidden": `true`,
    "data-testid": F.develop.toolUpdateDot,
  });
}
function ls({ update: e, children: t }) {
  return e
    ? (0, W.jsxs)(`div`, { className: os.titleRow, children: [t, (0, W.jsx)(ss, { update: e })] })
    : t;
}
function us(e) {
  return !e || e >= 1300 ? 3 : e >= 880 ? 2 : 1;
}
function ds({
  item: e,
  variant: t = `grid`,
  logoHorizontal: n,
  versionRow: r,
  onOpen: i,
  onInstall: a,
  onOpenModules: o,
  onLaunch: s,
  onOpenStoreProduct: c,
}) {
  let { t: l } = L(`unrealEngine`),
    u = Ii(),
    {
      item: d,
      presentation: f,
      primary: p,
      trailing: m,
      pendingUpdate: h,
      failure: g,
      activate: _,
      storePicker: v,
      localDetails: y,
    } = Sa({
      item: e,
      lifecycle: u,
      onOpen: i,
      onInstall: a,
      onLaunch: s,
      onOpenModules: o,
      onOpenStoreProduct: c,
    }),
    b = d.local,
    x = Gr(b?.path ?? ``),
    S = d.thumbUrl ?? d.artUrl,
    C = (e) => {
      let t = e.target;
      t.closest(`button`) || t.closest(`[data-no-card-click]`) || _();
    },
    w = (e) => {
      e.target === e.currentTarget &&
        (e.key === `Enter` || e.key === ` `) &&
        (e.preventDefault(), _());
    },
    T = t === `installModal`,
    E = T ? null : h,
    D = !!d.internal && !T,
    ee = Er(d.build?.version) ?? d.version,
    O = D && ee ? l(`card.localEngineName`, { version: ee }) : d.name,
    te = !D && d.engineIdentity?.type === `named` && !!d.version && d.version !== d.short,
    ne = !!d.prerelease || !!d.internal,
    k = !!b,
    re = (0, W.jsx)(z, {
      variant: `heading-sm`,
      color: `primary`,
      as: `h3`,
      truncate: !0,
      children: O,
    }),
    ie =
      D && d.build?.version
        ? (0, W.jsx)(pr, {
            content: (0, W.jsx)(M, { dir: `ltr`, children: d.build.version }),
            placement: `top`,
            className: G.titleTooltip,
            children: re,
          })
        : re,
    ae =
      d.logoUrl && (0, W.jsx)(`img`, { className: G.logo, src: d.logoUrl, alt: ``, draggable: !1 }),
    oe =
      (te || ne || k) &&
      !T &&
      (0, W.jsxs)(`div`, {
        className: G.prereleaseRow,
        children: [
          te &&
            (0, W.jsx)(z, {
              variant: `body-sm`,
              color: `secondary`,
              as: `span`,
              children: d.version,
            }),
          ne && (0, W.jsx)(qo, { kind: d.kind, internal: d.internal, size: `md` }),
          k && (0, W.jsx)(Ea, { size: `md` }),
        ],
      }),
    A = d.build?.changelist,
    j =
      D &&
      (d.buildName || A !== void 0) &&
      (0, W.jsxs)(`div`, {
        className: G.internalLines,
        children: [
          d.buildName &&
            (0, W.jsx)(z, {
              variant: `paragraph-sm`,
              color: `secondary`,
              as: `p`,
              className: G.internalLine,
              "data-testid": F.develop.engineBuildName,
              children: d.buildName,
            }),
          A !== void 0 &&
            (0, W.jsx)(z, {
              variant: `paragraph-sm`,
              color: `secondary`,
              as: `p`,
              className: G.internalLine,
              "data-testid": F.develop.engineChangelist,
              "data-changelist": A,
              children: l(`card.changelist`, { changelist: String(A) }),
            }),
        ],
      });
  return (0, W.jsxs)(`div`, {
    className: G.cardWrapper,
    "data-testid": `tool-card-${d.id}`,
    "data-app-name": d.appId?.appName,
    children: [
      (0, W.jsxs)(`div`, {
        className: [G.card, T ? G.cardModal : ``].filter(Boolean).join(` `),
        role: T ? void 0 : `button`,
        tabIndex: T ? void 0 : 0,
        "aria-label": T
          ? void 0
          : E
            ? l(`card.nameWithUpdate`, { name: d.name, update: E.label })
            : d.name,
        onClick: T ? void 0 : C,
        onKeyDown: T ? void 0 : w,
        children: [
          (0, W.jsx)(`div`, {
            className: [G.thumb, T ? G.thumbModal : ``].filter(Boolean).join(` `),
            children: S
              ? (0, W.jsx)(`img`, { className: G.thumbImg, src: S, alt: ``, draggable: !1 })
              : (0, W.jsx)(`div`, {
                  className: G.monogram,
                  children: (0, W.jsx)(z, {
                    variant: `display-sm`,
                    color: `disabled`,
                    as: `span`,
                    className: G.monogramLabel,
                    children: d.short,
                  }),
                }),
          }),
          (0, W.jsxs)(`div`, {
            className: [G.content, T ? G.contentModal : ``].filter(Boolean).join(` `),
            children: [
              (0, W.jsxs)(`div`, {
                className: [G.body, T ? G.bodyModal : ``].filter(Boolean).join(` `),
                children: [
                  T &&
                    n &&
                    (0, W.jsx)(`img`, {
                      className: G.logoHorizontal,
                      src: n,
                      alt: d.name,
                      draggable: !1,
                    }),
                  !(T && n) &&
                    (0, W.jsxs)(`div`, {
                      className: T ? G.logoRow : G.brand,
                      children: [
                        oe ? (0, W.jsxs)(`div`, { className: G.logoBar, children: [ae, oe] }) : ae,
                        (0, W.jsx)(ls, { update: E, children: ie }),
                      ],
                    }),
                  b &&
                    !T &&
                    (0, W.jsx)(pr, {
                      content: (0, W.jsx)(M, { dir: `ltr`, children: x }),
                      placement: `top`,
                      className: G.localPath,
                      children: (0, W.jsx)(z, {
                        variant: `paragraph-sm`,
                        color: `secondary`,
                        as: `p`,
                        truncate: !0,
                        children: (0, W.jsx)(M, { dir: `ltr`, children: x }),
                      }),
                    }),
                  j,
                  d.descriptionKey &&
                    !D &&
                    (0, W.jsx)(z, {
                      variant: `paragraph-sm`,
                      color: `secondary`,
                      as: `p`,
                      className: [G.desc, T ? G.descModal : ``].filter(Boolean).join(` `),
                      children: l(d.descriptionKey),
                    }),
                ],
              }),
              T
                ? (0, W.jsx)(`div`, { className: G.versionRow, children: r })
                : (0, W.jsx)(as, {
                    actions: { item: d, presentation: f, primary: p, trailing: m, failure: g },
                  }),
            ],
          }),
        ],
      }),
      v &&
        (0, W.jsx)(Ko, {
          isOpen: v.isOpen,
          onClose: v.close,
          productName: d.name,
          stores: v.stores,
          onOpenStore: u.openExternal,
        }),
      y && (0, W.jsx)(Oa, { item: d, isOpen: y.isOpen, onClose: y.close }),
      u.uninstallTarget &&
        (0, W.jsx)(wa, {
          version: u.uninstallTarget.version,
          dependentCount: 0,
          onConfirm: u.confirmUninstall,
          onClose: u.cancelUninstall,
        }),
    ],
  });
}
var fs = {
  ue5: `uePdp:versionPicker.groupUe5`,
  ue4: `uePdp:versionPicker.groupUe4`,
  other: `uePdp:versionPicker.groupOther`,
};
function ps({ item: e, subject: t, release: n, onSelectRelease: r, onOpenDetails: i }) {
  let { t: a } = L([`uePdp`, `unrealEngine`]),
    { entries: o, grouped: s, tagFor: c } = qi(t, n),
    l = Qe(),
    u = (e) => {
      if (e === `preview`)
        return (0, W.jsx)(mr, {
          label: a(`uePdp:versionPicker.preview`),
          color: `amber`,
          size: `sm`,
        });
      if (e === `unstable`)
        return (0, W.jsx)(mr, {
          label: a(`uePdp:versionPicker.unstable`),
          color: `amber`,
          size: `sm`,
        });
      if (e === `internal`)
        return (0, W.jsx)(mr, {
          label: a(`uePdp:versionPicker.internal`),
          color: `default`,
          size: `sm`,
        });
      if (e === `latest`)
        return (0, W.jsx)(mr, {
          label: a(`uePdp:versionPicker.latest`),
          color: `green`,
          size: `sm`,
        });
    },
    d = (e, t) => {
      let n = g(l(e.appId));
      return {
        value: e.id,
        label: e.label,
        adornment: (0, W.jsxs)(W.Fragment, {
          children: [
            u(t),
            n &&
              (0, W.jsx)(mr, {
                label: a(`unrealEngine:${n.labelKey}`),
                color: n.labelKey === `status.update` ? `blue` : `default`,
                size: `sm`,
                "data-testid": `install-dialog-version-install-tag`,
              }),
          ],
        }),
        disabled: n?.blocksFreshInstall ?? !1,
        testId: F.installDialog.versionOption(e.id),
        dataAttributes: {
          "data-app-name": e.appId?.appName,
          "data-release-group": e.group,
          "data-release-tag": t ?? ``,
        },
      };
    },
    f = s
      ? o.flatMap((e) =>
          e.kind === `group`
            ? [
                {
                  label: a(fs[e.id]),
                  expanded: e.expanded,
                  onToggle: e.toggle,
                  options: t.releases.filter((t) => t.group === e.id).map((e) => d(e, c(e))),
                  testId: F.installDialog.versionGroup(e.id),
                },
              ]
            : [],
        )
      : void 0,
    p = s ? void 0 : t.releases.map((e) => d(e, c(e)));
  return (0, W.jsx)(ds, {
    item: e,
    variant: `installModal`,
    logoHorizontal: e.type === `engine` || e.type === `uefn` ? Gi : void 0,
    versionRow: (0, W.jsxs)(W.Fragment, {
      children: [
        T(t)
          ? (0, W.jsx)(sr, {
              label: a(`uePdp:versionPicker.label`),
              value: n.id,
              onChange: r,
              options: p,
              groups: f,
              "data-testid": F.installDialog.versionSelect,
            })
          : (0, W.jsx)(z, {
              variant: `body-md`,
              as: `span`,
              "data-testid": `install-dialog-version`,
              children: n.label,
            }),
        (0, W.jsx)(lr, {
          href: `#`,
          onClick: (e) => {
            e.preventDefault(), i();
          },
          "data-testid": `install-dialog-whats-new`,
          children: a(`unrealEngine:install.whatsNewLink`),
        }),
      ],
    }),
    onOpen: () => {},
    onInstall: () => {},
    onLaunch: () => {},
    onOpenModules: () => {},
    onOpenStoreProduct: () => {},
  });
}
var ms = /^UE_\d+\.\d+$/;
function hs(e) {
  let t = [
    [`listing_types`, `tool-and-plugin`],
    [`asset_formats`, `unreal-engine`],
  ];
  return (
    e && ms.test(e) && t.push([`min_unreal_engine_version`, e], [`max_unreal_engine_version`, e]),
    { path: `/search`, params: t, replace: !0 }
  );
}
function gs() {
  let e = Dt(),
    t = Kr(),
    r = n(),
    i = (0, U.useCallback)((t) => e(r ? `/fab` : We, { state: { fabNavigation: t } }), [e, r]);
  return t ? i : void 0;
}
var _s = { body: `hmsAp-Hd`, agreement: `_9--9pH7X`, eula: `MZJbgBYv`, actions: `_2rRbuOXy` };
function vs({
  engineTitle: e,
  eulaTitle: t,
  eulaBody: n,
  isAccepting: r,
  onAccept: i,
  onClose: a,
}) {
  let { t: o } = L(`unrealEngine`),
    s = n ?? ``,
    c = s.trim().length > 0,
    l = (0, U.useMemo)(() => (s.trim().length > 0 ? Yr.sanitize(qr(s)) : ``), [s]),
    u = Jr(t ?? ``);
  return (0, W.jsx)(fr, {
    isOpen: !0,
    onClose: a,
    title: o(`engines.eula.title`),
    size: `lg`,
    "data-testid": `engine-eula-modal`,
    children: (0, W.jsxs)(`div`, {
      className: _s.body,
      children: [
        (0, W.jsx)(z, {
          variant: `body-md`,
          as: `p`,
          children: o(`engines.eula.intro`, { title: e }),
        }),
        (0, W.jsxs)(`div`, {
          className: _s.agreement,
          "data-testid": `engine-eula-text`,
          children: [
            u ? (0, W.jsx)(z, { variant: `body-md`, as: `p`, children: u }) : null,
            c
              ? (0, W.jsx)(`div`, { className: _s.eula, dangerouslySetInnerHTML: { __html: l } })
              : (0, W.jsx)(z, {
                  variant: `body-sm`,
                  color: `secondary`,
                  as: `p`,
                  children: o(`engines.eula.placeholder`),
                }),
          ],
        }),
        (0, W.jsxs)(`div`, {
          className: _s.actions,
          children: [
            (0, W.jsx)(B, {
              variant: `ghost`,
              size: `md`,
              onClick: a,
              disabled: r,
              "data-testid": `engine-eula-refuse`,
              children: o(`engines.eula.refuse`),
            }),
            (0, W.jsx)(B, {
              variant: `primary`,
              size: `md`,
              onClick: i,
              disabled: r,
              "data-testid": `engine-eula-accept`,
              children: o(r ? `engines.eula.accepting` : `engines.eula.accept`),
            }),
          ],
        }),
      ],
    }),
  });
}
function ys({
  gameTitle: e,
  initialTab: t = `modules`,
  modulesUnavailable: n,
  pills: r,
  moduleGrid: i,
  moduleSearch: a,
  plugins: o,
  viewMode: s,
  onViewModeChange: c,
}) {
  let { t: l } = L([`games`, `unrealEngine`]),
    [u, d] = (0, U.useState)(t),
    [f, p] = (0, U.useState)(``);
  return (0, W.jsx)(`div`, {
    className: R.tabsBody,
    children: (0, W.jsx)(yr, {
      tabs: [
        {
          id: `modules`,
          label: l(`unrealEngine:install.tabModules`),
          content: n
            ? (0, W.jsx)(`div`, {
                className: R.tabPanel,
                children: (0, W.jsx)(z, {
                  variant: `body-sm`,
                  color: `secondary`,
                  as: `p`,
                  "data-testid": `selective-install-modules-unavailable`,
                  children: n,
                }),
              })
            : (0, W.jsxs)(`div`, {
                className: R.tabPanel,
                children: [
                  (0, W.jsx)(`div`, { className: R.pillsRow, children: r }),
                  (0, W.jsx)(`fieldset`, {
                    className: R.fieldset,
                    "aria-label": l(`selectiveInstall.componentsAria`),
                    children: i,
                  }),
                ],
              }),
        },
        {
          id: `plugins`,
          label: l(`unrealEngine:install.tabPlugins`),
          content: (0, W.jsx)(wn, {
            mode: `manage`,
            plugins: o.items,
            query: f,
            viewMode: s,
            pendingKeys: o.pendingKeys,
            onToggle: o.onToggle,
            onRemove: o.onRemove,
            onUpdate: o.onUpdate,
            onGetMore: o.onGetMore,
            className: R.tabPanel,
          }),
        },
      ],
      value: u,
      onChange: d,
      ariaLabel: l(`unrealEngine:install.manageTabsAria`, { title: e }),
      testIdPrefix: F.selectiveInstall.tabPrefix,
      fill: !0,
      trailing:
        u === `modules`
          ? n
            ? void 0
            : a
          : (0, W.jsx)(vn, {
              query: f,
              onQueryChange: p,
              viewMode: s,
              onViewModeChange: c,
              "data-testid": `selective-install-plugins-search`,
            }),
    }),
  });
}
function bs({
  isOpen: e,
  appId: t,
  gameTitle: n,
  components: r,
  installedTags: i,
  base: a,
  installed: o = !1,
  confirmLabel: s,
  locked: c = !1,
  lockedSelection: l,
  pendingIds: u,
  onClose: d,
  onConfirm: f,
  cards: p = !1,
  removalWarning: m,
  plugins: h,
  initialTab: g,
  modulesUnavailable: _,
  title: v,
}) {
  let { t: y } = L([`games`, `unrealEngine`]),
    [b, x] = (0, U.useState)(``),
    [S, C] = (0, U.useState)(`all`),
    [w, T] = Tn(),
    E = bn({
      appId: t,
      components: r,
      installedTags: i,
      base: a,
      installed: o,
      locked: c,
      lockedSelection: l,
    }),
    D = E.selectedIds,
    ee = (0, U.useCallback)(() => {
      f(Array.from(D));
    }, [D, f]),
    O = (0, U.useMemo)(() => E.sizedComponents.filter((e) => !e.invisible), [E.sizedComponents]),
    te = b.trim().toLowerCase(),
    ne = te ? O.filter((e) => e.title.toLowerCase().includes(te)) : O;
  if (!e) return null;
  let k = (0, W.jsxs)(`div`, {
      className: R.footerRow,
      children: [
        (0, W.jsx)(dn, { text: m, visible: E.hasRemovals, className: R.removalWarning }),
        (0, W.jsx)(`div`, {
          className: R.summary,
          children: (0, W.jsx)(_n, { selection: E, installed: o }),
        }),
        (0, W.jsx)(`div`, {
          className: R.actions,
          children: (0, W.jsx)(B, {
            variant: `primary`,
            size: `md`,
            onClick: ee,
            disabled: c || E.hasGroupErrors,
            "data-testid": `sd-confirm`,
            children: s ?? y(`actions.apply`),
          }),
        }),
      ],
    }),
    re = un(O, i ?? []),
    ie = (0, W.jsxs)(`div`, {
      className: R.searchRow,
      children: [
        (0, W.jsx)(ur, {
          size: `md`,
          variant: `highEmphasis`,
          value: b,
          onChange: x,
          placeholder: y(`unrealEngine:install.modulesSearchLabel`),
          "aria-label": y(`unrealEngine:install.modulesSearchLabel`),
          "data-testid": `selective-install-search`,
          className: R.search,
        }),
        (0, W.jsx)(hn, { value: w, onChange: T }),
      ],
    }),
    ae = (0, W.jsx)(gn, { value: re ? S : `all`, onChange: C, disabled: !re }),
    oe = (0, W.jsxs)(`div`, { className: R.subheader, children: [ie, ae] }),
    A = p && h !== void 0,
    j = (0, W.jsx)(yn, {
      components: O,
      installedTags: i ?? [],
      selectedIds: D,
      lockedIds: E.forcedIds,
      onToggle: E.toggle,
      query: b,
      installFilter: S,
      removingIds: m ? E.removedIds : void 0,
      viewMode: w,
      emptyMessage: (0, W.jsx)(z, {
        variant: `body-sm`,
        color: `secondary`,
        as: `p`,
        "data-testid": `selective-install-no-match`,
        children: y(`unrealEngine:install.modulesNoMatch`, { query: b.trim() }),
      }),
    });
  return (0, W.jsx)(fr, {
    isOpen: e,
    onClose: d,
    title: v ?? n,
    size: p ? `xl` : void 0,
    variant: p ? `spacious` : void 0,
    height: p ? xn : void 0,
    subheader: p && !A ? oe : void 0,
    bodyScroll: !A,
    footer: A && _ ? void 0 : k,
    "data-testid": F.selectiveInstall.dialog,
    children: A
      ? (0, W.jsx)(ys, {
          gameTitle: n,
          initialTab: g,
          modulesUnavailable: _,
          pills: ae,
          moduleGrid: j,
          moduleSearch: ie,
          plugins: h,
          viewMode: w,
          onViewModeChange: T,
        })
      : (0, W.jsxs)(`fieldset`, {
          className: p ? R.fieldsetCards : R.fieldset,
          "aria-label": y(`selectiveInstall.componentsAria`),
          children: [
            p && j,
            !p &&
              (0, W.jsx)(Sn, {
                components: ne,
                selectedIds: D,
                onToggle: E.toggle,
                forcedIds: E.forcedIds,
                groupErrorMessages: E.groupErrorMessages,
                flat: te !== ``,
                locked: c,
                pendingIds: u,
              }),
          ],
        }),
  });
}
function xs({ manage: e }) {
  let { t } = L(`uePdp`),
    n = e.removeTarget;
  return n
    ? (0, W.jsx)(fr, {
        isOpen: !0,
        onClose: e.cancelRemove,
        title: t(`plugin.remove.title`, { plugin: n.title }),
        variant: `v2`,
        titleGap: `sm`,
        size: `w472`,
        "data-testid": `pdp-plugin-remove-guard`,
        footer: (0, W.jsxs)(gr, {
          children: [
            (0, W.jsx)(B, {
              variant: `secondary`,
              onClick: e.cancelRemove,
              children: t(`plugin.remove.cancel`),
            }),
            (0, W.jsx)(B, {
              variant: `danger`,
              onClick: e.confirmRemove,
              "data-testid": `pdp-plugin-remove-confirm`,
              children: t(`plugin.remove.confirm`),
            }),
          ],
        }),
        children: (0, W.jsx)(z, {
          variant: `body-md`,
          color: `secondary`,
          as: `p`,
          children:
            n.kind === `marketplace`
              ? t(`plugin.remove.bodyMarketplace`, { plugin: n.title })
              : t(`plugin.remove.body`, { plugin: n.title }),
        }),
      })
    : null;
}
function Ss({ modify: e }) {
  let { t } = L([`unrealEngine`, `uePdp`]),
    n = e?.appId?.namespaceId === `ue`,
    r = Ri(n ? e?.appId : null, !!e?.isOpen, e?.title ?? ``),
    i = (0, U.useMemo)(() => r.rows.map((e) => e.appId), [r.rows]),
    { sizes: a } = Hr(e?.appId ?? Ts, i, n && !!e?.isOpen),
    o = pn(),
    s = gs();
  if (!e?.isOpen) return null;
  let c = e.available;
  if ((!c && !n) || (!c && r.loading)) return null;
  let l = n
    ? {
        items: r.rows.map((e) => ({
          ...Cs(e, o(e.appId.itemId)),
          installSize: a[e.key]?.installSize,
        })),
        pendingKeys: ws(r),
        onToggle: (e, t) => {
          let n = r.rows.find((t) => t.key === e);
          n && (t ? r.install(n) : r.requestRemove(n));
        },
        onRemove: (e) => {
          let t = r.rows.find((t) => t.key === e);
          t && r.requestRemove(t);
        },
        onUpdate: (e) => {
          let t = r.rows.find((t) => t.key === e);
          t && r.applyUpdate(t);
        },
        onGetMore:
          s &&
          (() => {
            e.close(), s(hs(e.appId?.appName));
          }),
      }
    : void 0;
  return (0, W.jsxs)(W.Fragment, {
    children: [
      (0, W.jsx)(bs, {
        isOpen: !0,
        appId: e.appId ?? void 0,
        gameTitle: e.title,
        components: e.components,
        installedTags: e.installedTags,
        base: e.base,
        installed: !0,
        confirmLabel: t(`pdp.modifyComponentsApply`),
        cards: !0,
        removalWarning: t(`pdp.breakWarning`),
        onClose: e.close,
        onConfirm: e.confirm,
        plugins: l,
        initialTab: c ? e.initialTab : `plugins`,
        modulesUnavailable: c ? void 0 : t(`uePdp:module.summary.unavailable`),
        title: n ? t(`install.manageTitle`, { title: e.title }) : void 0,
      }),
      (0, W.jsx)(xs, { manage: r }),
    ],
  });
}
function Cs(e, t) {
  return {
    key: e.key,
    appName: e.appId.appName,
    title: e.title,
    kind: e.kind,
    description: t,
    on: e.present || e.installing,
    status: e.installing
      ? `installing`
      : e.incomplete
        ? `incomplete`
        : e.installed
          ? `installed`
          : `notInstalled`,
    update: e.update ?? void 0,
  };
}
function ws(e) {
  let t = e.rows.filter((e) => e.installing || e.update === `inProgress`).map((e) => e.key);
  return t.length > 0 ? new Set([...e.pending, ...t]) : e.pending;
}
var Ts = { namespaceId: ``, itemId: ``, appName: `` };
function Es({ ctrl: e, modify: t, subjectCard: n, installBlocked: r }) {
  let i = gs();
  return (0, W.jsxs)(W.Fragment, {
    children: [
      e.eula &&
        (0, W.jsx)(vs, {
          engineTitle: e.eula.title,
          eulaTitle: e.eula.agreementTitle,
          eulaBody: e.eula.body,
          isAccepting: e.isAccepting,
          onAccept: e.acceptEula,
          onClose: e.closeEula,
        }),
      e.installTarget &&
        (0, W.jsx)(fn, {
          game: e.installTarget,
          isOpen: !0,
          onClose: e.closeInstall,
          titleOverride: e.installTitle,
          surface: e.installSurface,
          subjectCard: n,
          installBlocked: r,
          onGetMorePlugins:
            i &&
            (() => {
              e.closeInstall(), i(hs(e.installTarget?.appId.appName));
            }),
        }),
      (0, W.jsx)(Ss, { modify: t }),
    ],
  });
}
var Ds = 6e4;
function Os(e) {
  switch (e) {
    case `EULA_DECLINED`:
    case `CANCELLED`:
      return { kind: `declined` };
    case `PRODUCT_NOT_AVAILABLE`:
    case `DOWNLOAD_ERROR`:
      return {
        kind: `storePage`,
        category: `Engines.UefnAcquireRefused`,
        message: `UEFN order refused; opening its Store page`,
      };
    case `NOT_FOUND`:
      return {
        kind: `storePage`,
        category: `Engines.UefnNotInCatalog`,
        message: `UEFN catalog item unavailable; opening its Store page`,
      };
    default:
      return { kind: `toast` };
  }
}
function ks(e, t, n) {
  return e?.kind === `tool` ? e.id : (t ?? n);
}
function As(e) {
  let t = Ue(e);
  if (t?.kind === `engine`) return t.versionId === `ue-all-versions` ? void 0 : t.versionId;
}
function js({ surface: e, onOpenDetails: t, onOpenStoreProduct: n, modify: r }) {
  let i = re(),
    a = (0, U.useMemo)(() => [...i.items, ...i.discoveryItems], [i.items, i.discoveryItems]),
    { engineItems: o, versions: s } = u(),
    c = x(s),
    l = Ni(),
    [d, f] = (0, U.useState)(null),
    [p, m] = (0, U.useState)(),
    h = (0, U.useMemo)(() => (d ? Ue(d) : null), [d]),
    g = Wi(h),
    _ = g && g.releases.length > 0 ? S(g, p) : null,
    v = (0, U.useRef)(`configure`),
    y = (0, U.useRef)(e),
    b = gt(),
    C = lt(),
    { beginInstall: w } = l,
    { t: T } = L(`unrealEngine`),
    E = qt((e) => e.addToast),
    [D, ee] = (0, U.useState)(null),
    O = (0, U.useRef)(!1),
    ne = (0, U.useCallback)(
      async (e) => {
        if (!O.current) {
          O.current = !0;
          try {
            await Ar(kr.acquireUefnEntitlement()),
              P(
                `debug`,
                `Engines.UefnAcquired`,
                `UEFN acquired; installing once the library lists it`,
                { context: { intent: e } },
              ),
              ee(e);
          } catch (e) {
            O.current = !1;
            let t = Vt(e) ? e.code : void 0,
              r = Os(t);
            r.kind === `declined`
              ? P(`debug`, `Engines.UefnAcquireDeclined`, `UEFN acquisition declined`, {
                  context: { code: t },
                })
              : r.kind === `storePage`
                ? (P(`warn`, r.category, r.message, { ...Gt(e) }), n?.(te))
                : (P(`warn`, `Engines.UefnAcquireFailed`, `UEFN acquisition failed`, { ...Gt(e) }),
                  E(T(`install.prepareFailed`), `error`, 1e4));
          }
        }
      },
      [n, E, T],
    );
  (0, U.useEffect)(() => {
    D &&
      b &&
      C &&
      (ee(null),
      (O.current = !1),
      w(b.item.appId, de, D === `install` ? `quick` : `configure`, y.current));
  }, [D, b, C, w]),
    (0, U.useEffect)(() => {
      if (!D) return;
      let e = setTimeout(() => {
        P(`warn`, `Engines.UefnOwnershipNotVisible`, `UEFN acquired but not yet in the library`, {
          context: { waitedMs: Ds },
        }),
          ee(null),
          (O.current = !1);
      }, Ds);
      return () => clearTimeout(e);
    }, [D]);
  let k = (0, U.useCallback)(
      (t, n = `configure`, r = e) => {
        if (((y.current = r), t === `uefn`)) {
          if (!b) {
            ne(n);
            return;
          }
          w(b.item.appId, de, n === `install` ? `quick` : `configure`, r);
        } else (v.current = n), f(t), m(As(t));
      },
      [b, w, ne, e],
    ),
    ie = (0, U.useMemo)(() => {
      if (!g) return !1;
      let e = new Set(c.filter(Le).map((e) => e.id));
      return g.releases.some((t) => e.has(t.id));
    }, [g, c]),
    ae = (0, U.useRef)(null);
  (0, U.useEffect)(() => {
    if (!d) {
      ae.current = null;
      return;
    }
    if (!g || !_?.appId) return;
    let e = `${d}:${_.id}`;
    if (ae.current === e) return;
    (ae.current = e), p === void 0 && m(_.id);
    let t = d === ot,
      n = v.current === `install` && !(t && ie) ? `quick` : `configure`;
    l.beginInstall(_.appId, yt(g, _), n, y.current), n === `quick` && f(null);
  }, [d, _?.id, _?.appId, ie]);
  let oe = (0, U.useMemo)(() => {
      let e = () => {
        f(null), m(void 0);
      };
      return {
        ...l,
        closeInstall: () => {
          l.closeInstall(), e();
        },
        closeEula: () => {
          l.closeEula(), e();
        },
      };
    }, [l]),
    A = d ? a.find((e) => e.id === d) : void 0,
    j = (_ ? o.find((e) => e.id === _.id) : void 0) ?? A,
    se = ks(h, _?.id, d),
    le = l.installTarget ? I(l.installTarget.appId) : null,
    ue = le !== null && !!g?.releases.some((e) => e.appId && I(e.appId) === le),
    fe =
      j && g && _ && ue
        ? (0, W.jsx)(ps, {
            item: j,
            subject: g,
            release: _,
            onSelectRelease: m,
            onOpenDetails: () => {
              oe.closeInstall(), t(se);
            },
          })
        : void 0,
    pe = c.some((e) => e.id === _?.id && ce(e.status));
  return {
    startInstall: k,
    dialogs: (0, W.jsx)(Es, { ctrl: oe, modify: r, subjectCard: fe, installBlocked: pe }),
  };
}
var q = {
    pdp: `DGLemjsu`,
    scroll: `fNtRrZft`,
    page: `_2d0RckYa`,
    hero: `lmbV9j-I`,
    heroLogo: `LMOmhFhd`,
    heroText: `cR0R6nmE`,
    row: `_4qCS679X`,
    mainColumn: `TLryFeXd`,
    rail: `G5aljmZQ`,
    section: `tJ-gVM0D`,
    railSection: `HUZj7OHW`,
    sectionHeadingRow: `uOLxBr56`,
    sectionHeading: `hlXBsxji`,
    sectionHeadingTrailing: `EMmIbq1U`,
    fullBlocks: `IuiPWbSY`,
    facts: `myqoDtiG`,
    fact: `BACPuA37`,
    factLabel: `u1upIGaf`,
    toggleRow: `M8pCaC1k`,
    toggleInfo: `VMMHT2um`,
    factValue: `SNwb1vFz`,
    docCta: `BQ1Kqapy`,
    docLinks: `aV-hK3jK`,
    overviewBody: `yduiFhJY`,
    inlineLink: `dOtF1G0O`,
  },
  J = {
    hero: `xEmOR8wv`,
    art: `btEhNtsn`,
    thumbnail: `_5vxiUNNf`,
    logo: `kFYfuq1Q`,
    column: `lOu0Wt3E`,
    identity: `KlAshqdB`,
    identityText: `RToYb7-k`,
    titleRow: `_3vQ2GYVl`,
    title: `_5duINhCM`,
    tagline: `JivL0ZqQ`,
    actions: `_1P-KdORe`,
    installSplit: `hQqLwutH`,
    installSplitLabel: `jSytGFTK`,
    actionRow: `mMCu8eGq`,
    actionFill: `Dgz3AtWN`,
    iconButton: `_5OWbJdVQ`,
    destructive: `xcM8pcXV lNr7Qmgm`,
    progressRing: `ZPmv8RI9`,
    progressControls: `OCq2zjzd`,
    progressTooltipRow: `gfsakuqu`,
    phaseLabel: `OSoJqgVC`,
  };
function Ms({
  subject: e,
  release: t,
  state: n,
  installed: r,
  launching: i = !1,
  running: a = !1,
  phase: o,
  percent: s,
  actions: c,
  autoUpdate: l,
}) {
  let { t: u } = L([`uePdp`, `unrealEngine`, `downloads`]),
    { identity: d } = e,
    f = t.heroArtUrl ?? d.heroArtUrl;
  return (0, W.jsxs)(`header`, {
    className: J.hero,
    children: [
      f &&
        (0, W.jsx)(`img`, {
          className: J.art,
          src: f,
          alt: ``,
          decoding: `async`,
          draggable: !1,
          "data-testid": F.develop.pdpHeroArt,
        }),
      (0, W.jsxs)(`div`, {
        className: J.column,
        children: [
          (0, W.jsxs)(`div`, {
            className: J.identity,
            children: [
              d.logoUrl &&
                (0, W.jsx)(`div`, {
                  className: J.thumbnail,
                  children: (0, W.jsx)(`img`, {
                    className: J.logo,
                    src: d.logoUrl,
                    alt: ``,
                    draggable: !1,
                  }),
                }),
              (0, W.jsxs)(`div`, {
                className: J.identityText,
                children: [
                  (0, W.jsxs)(`div`, {
                    className: J.titleRow,
                    children: [
                      (0, W.jsx)(z, {
                        variant: `display-sm`,
                        as: `h1`,
                        color: `primary`,
                        className: J.title,
                        children: yt(e, t),
                      }),
                      ((t.prerelease && !t.previewName) || t.internal) &&
                        (0, W.jsx)(qo, {
                          kind: t.kind,
                          internal: t.internal,
                          size: `md`,
                          emphasis: `high`,
                        }),
                      (0, W.jsx)(Ns, { state: n }),
                      n === `unavailable` &&
                        !c.onGetForLinux &&
                        (0, W.jsx)(mr, {
                          label: u(`uePdp:state.notCompatible`),
                          icon: (0, W.jsx)(or, { width: 16, height: 16, "aria-hidden": `true` }),
                          color: `default`,
                          emphasis: `high`,
                          size: `md`,
                        }),
                    ],
                  }),
                  d.descriptionKey &&
                    (0, W.jsx)(z, {
                      variant: `body-md`,
                      color: `primary`,
                      as: `p`,
                      className: J.tagline,
                      children: u(`unrealEngine:${d.descriptionKey}`),
                    }),
                ],
              }),
            ],
          }),
          (0, W.jsx)(`div`, {
            className: J.actions,
            children: (0, W.jsx)(Fs, {
              state: n,
              installed: r,
              launching: i,
              running: a,
              subject: e,
              actions: c,
              phase: o,
              percent: s,
              releaseLabel: Tr(t.label, t.previewName),
              hasModules: t.modules !== void 0,
              hasSource: t.githubUrl !== void 0,
              autoUpdate: l,
              needsRepair: t.needsRepair,
            }),
          }),
        ],
      }),
    ],
  });
}
function Ns({ state: e }) {
  let { t } = L(`uePdp`);
  return e === `update-available`
    ? (0, W.jsx)(mr, {
        label: t(`state.updateAvailable`),
        color: `blue`,
        size: `md`,
        emphasis: `high`,
      })
    : e === `in-progress`
      ? (0, W.jsx)(mr, {
          label: t(`state.updateInProgress`),
          color: `blue`,
          size: `md`,
          emphasis: `high`,
        })
      : null;
}
function Ps({ phase: e, releaseLabel: t, onPause: n, onCancel: r }) {
  let { t: i } = L(`downloads`),
    a = e === `paused`,
    o = e === `finalizing`,
    s = o || e === `verifying`,
    c = i(a ? `aria.resumeDownload` : `aria.pauseDownload`, { title: t }),
    l = i(`aria.cancelDownloadFor`, { title: t });
  return (0, W.jsxs)(`div`, {
    className: J.progressControls,
    children: [
      (0, W.jsx)(`button`, {
        type: `button`,
        className: J.iconButton,
        onClick: n,
        disabled: s,
        "aria-label": c,
        title: c,
        children: a
          ? (0, W.jsx)(Xn, { width: 20, height: 20 })
          : (0, W.jsx)(Fn, { width: 16, height: 16 }),
      }),
      (0, W.jsx)(`button`, {
        type: `button`,
        className: J.iconButton,
        onClick: r,
        disabled: o,
        "aria-label": l,
        title: l,
        children: (0, W.jsx)(Qn, { width: 16, height: 16 }),
      }),
    ],
  });
}
function Fs({
  state: e,
  installed: t,
  launching: n,
  running: r,
  subject: i,
  actions: a,
  phase: o,
  percent: s,
  releaseLabel: c,
  hasModules: l,
  hasSource: u,
  autoUpdate: d,
  needsRepair: f = !1,
}) {
  let { t: p } = L([`uePdp`, `unrealEngine`, `downloads`, `games`]),
    m = [i.identity.name, c].filter(Boolean).join(` `),
    h = n || r,
    g = o ? p(en(o)) : null,
    _ = (0, W.jsx)(
      Cr,
      { className: J.progressRing, value: s ?? void 0, "aria-hidden": !0 },
      o === `verifying` ? `verify` : `transfer`,
    ),
    v = (e, t) =>
      s == null
        ? e
        : (0, W.jsx)(pr, {
            content: p(`unrealEngine:card.percentComplete`, { percent: Math.floor(s) }),
            placement: `top`,
            className: t,
            children: e,
          }),
    y = (0, W.jsx)(Ps, { phase: o, releaseLabel: c, onPause: a.onPause, onCancel: a.onCancel }),
    b = (0, W.jsx)(B, {
      variant: `primary`,
      size: `md`,
      disabled: h,
      onClick: h ? void 0 : a.onLaunch,
      children: (0, W.jsx)(rs, {
        label: p(
          n
            ? `unrealEngine:card.launching`
            : r
              ? `unrealEngine:card.running`
              : `unrealEngine:card.launch`,
        ),
        reserve: [
          p(`unrealEngine:card.launch`),
          p(`unrealEngine:card.launching`),
          p(`unrealEngine:card.running`),
        ],
      }),
    }),
    x = (0, W.jsx)(Is, {
      status: e === `update-available` || e === `in-progress` ? `update` : `ok`,
      subject: i,
      releaseLabel: c,
      hasModules: l,
      hasSource: u,
      autoUpdate: d,
      onSelect: a.onMenuSelect,
    }),
    S = (e) =>
      (0, W.jsx)(B, {
        variant: `secondary`,
        size: `md`,
        className: J.actionFill,
        disabled: e,
        onClick: e ? void 0 : a.onOpenOptions,
        children: p(l ? `unrealEngine:card.manageModulesAndPlugins` : `unrealEngine:card.manage`),
      });
  switch (e) {
    case `not-installed`:
      return (0, W.jsx)(at, {
        variant: `primary`,
        size: `md`,
        className: J.installSplit,
        labelClassName: J.installSplitLabel,
        leftIcon: (0, W.jsx)(Wn, { width: 20, height: 20 }),
        onClick: a.onInstall,
        chevron: {
          ariaLabel: p(`unrealEngine:card.configureInstallAria`, { name: m }),
          opens: `dialog`,
          shape: `square`,
          onClick: a.onConfigureInstall,
        },
        children: p(`unrealEngine:card.install`),
      });
    case `resume`:
      return (0, W.jsxs)(`div`, {
        className: J.actionRow,
        children: [
          (0, W.jsx)(B, {
            variant: `primary`,
            size: `md`,
            onClick: a.onResume,
            children: p(f ? `unrealEngine:card.repair` : `unrealEngine:card.resume`),
          }),
          (0, W.jsx)(B, {
            variant: `secondary`,
            size: `md`,
            onClick: () => a.onMenuSelect(`uninstall`),
            children: p(`unrealEngine:card.uninstall`),
          }),
        ],
      });
    case `installed`:
      return (0, W.jsxs)(W.Fragment, {
        children: [b, (0, W.jsxs)(`div`, { className: J.actionRow, children: [S(!1), x] })],
      });
    case `update-available`:
      return (0, W.jsxs)(W.Fragment, {
        children: [
          b,
          (0, W.jsxs)(`div`, {
            className: J.actionRow,
            children: [
              (0, W.jsx)(B, {
                variant: `secondary`,
                size: `md`,
                className: J.actionFill,
                onClick: a.onUpdate,
                leftIcon: (0, W.jsx)(cs, {}),
                children: p(`unrealEngine:card.update`),
              }),
              S(!1),
              x,
            ],
          }),
        ],
      });
    case `installing`:
      return (0, W.jsxs)(`div`, {
        className: J.actionRow,
        children: [
          v(
            (0, W.jsx)(B, {
              variant: `primary`,
              size: `md`,
              className: J.actionFill,
              disabled: !0,
              leftIcon: _,
              children: g ?? p(`uePdp:state.installing`),
            }),
            J.progressTooltipRow,
          ),
          y,
        ],
      });
    case `in-progress`:
      return (0, W.jsxs)(W.Fragment, {
        children: [
          (0, W.jsx)(B, {
            variant: `primary`,
            size: `md`,
            disabled: !0,
            children: p(`unrealEngine:card.launch`),
          }),
          (0, W.jsxs)(`div`, {
            className: J.actionRow,
            children: [
              v(
                (0, W.jsxs)(B, {
                  variant: `secondary`,
                  size: `md`,
                  className: J.actionFill,
                  disabled: !0,
                  children: [
                    _,
                    g
                      ? (0, W.jsx)(`span`, { className: J.phaseLabel, children: g })
                      : (0, W.jsx)(cr, { children: p(`uePdp:state.updateInProgress`) }),
                  ],
                }),
                J.progressTooltipRow,
              ),
              y,
              S(!0),
              x,
            ],
          }),
        ],
      });
    case `unavailable`:
      return !t && a.onGetForLinux
        ? (0, W.jsx)(B, {
            variant: `primary`,
            size: `md`,
            onClick: a.onGetForLinux,
            "aria-label": p(`unrealEngine:engines.linux.ctaAria`, { name: m }),
            "data-testid": F.develop.ueOnLinux.pdpCta,
            children: p(`unrealEngine:engines.linux.cta`),
          })
        : (0, W.jsxs)(W.Fragment, {
            children: [
              (0, W.jsx)(B, {
                variant: `primary`,
                size: `md`,
                disabled: !0,
                children: p(t ? `unrealEngine:card.launch` : `games:state.unavailable`),
              }),
              t && (0, W.jsxs)(`div`, { className: J.actionRow, children: [S(!0), x] }),
            ],
          });
  }
}
function Is({
  status: e,
  subject: t,
  releaseLabel: n,
  hasModules: r,
  hasSource: i,
  autoUpdate: a,
  onSelect: o,
}) {
  let { t: s } = L([`uePdp`, `unrealEngine`, `downloads`]),
    { t: c } = L(`unrealEngine`),
    l = oa(`hero`, e, { hasModules: r, hasSource: i, autoUpdate: a }).map(
      ({ key: e, dividerBefore: t }) => ({
        ...sa(c, e, a),
        value: e,
        dividerBefore: t,
        testId: ra(e),
      }),
    );
  return (0, W.jsx)(Xt, {
    align: `end`,
    items: l,
    onSelect: (e) => o(e),
    "aria-label": s(`unrealEngine:card.optionsAria`, {
      name: [t.identity.name, n].filter(Boolean).join(` `),
    }),
    trigger: (0, W.jsx)(`span`, {
      className: J.iconButton,
      children: (0, W.jsx)(Nn, { width: 20, height: 20 }),
    }),
  });
}
var Y = {
    gallery: `KWGIPiuV`,
    main: `wsQVqQvJ`,
    mainImg: `_1lEUTSCR`,
    placeholder: `LIRov6Ke`,
    thumbs: `AAkINMvt`,
    thumb: `RXHHUd8M`,
    thumbActive: `l2hNIQ6l`,
    thumbImg: `Kfx3HrzX`,
    thumbFill: `F20WCXkF`,
    variant0: `CDSnnblG`,
    variant1: `p-Yu1Ofh`,
    variant2: `IaT5YHqx`,
    variant3: `_9P4o5lkT`,
  },
  Ls = [Y.variant0, Y.variant1, Y.variant2, Y.variant3],
  Rs = 4;
function zs({ coverArtUrl: e, name: t }) {
  let { t: n } = L(`unrealEngine`),
    r = [
      { id: `cover`, src: e, variant: Ls[0] },
      ...Array.from({ length: Rs }, (e, t) => ({
        id: `ph-${t}`,
        variant: Ls[(t + 1) % Ls.length],
      })),
    ],
    [i, a] = (0, U.useState)(`cover`),
    o = _r(),
    s = r.find((e) => e.id === i) ?? r[0];
  return (0, W.jsxs)(`section`, {
    className: Y.gallery,
    "aria-label": n(`pdp.mediaAria`, { name: t }),
    children: [
      (0, W.jsx)(`div`, {
        className: Y.main,
        children: s.src
          ? (0, W.jsx)(`img`, { className: Y.mainImg, src: s.src, alt: ``, draggable: !1 })
          : (0, W.jsx)(`div`, {
              className: `${Y.placeholder} ${s.variant}`,
              "aria-hidden": `true`,
            }),
      }),
      (0, W.jsx)(`div`, {
        ref: o,
        className: Y.thumbs,
        children: r.map((e, t) => {
          let r = e.id === i;
          return (0, W.jsx)(
            `button`,
            {
              type: `button`,
              className: `${Y.thumb} ${r ? Y.thumbActive : ``}`,
              "aria-label": n(`pdp.mediaThumbAria`, { index: t + 1 }),
              "aria-current": r,
              onClick: () => a(e.id),
              children: e.src
                ? (0, W.jsx)(`img`, { className: Y.thumbImg, src: e.src, alt: ``, draggable: !1 })
                : (0, W.jsx)(`span`, {
                    className: `${Y.thumbFill} ${e.variant}`,
                    "aria-hidden": `true`,
                  }),
            },
            e.id,
          );
        }),
      }),
    ],
  });
}
var Bs = `data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='40'%20height='40'%20viewBox='0%200%2040%2040'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Icon%20File%20Lines'%3e%3cg%20id='vector'%3e%3cpath%20d='M13.75%2023.3333C13.75%2022.643%2014.3096%2022.0833%2015%2022.0833H25C25.6904%2022.0833%2026.25%2022.643%2026.25%2023.3333C26.25%2024.0237%2025.6904%2024.5833%2025%2024.5833H15C14.3096%2024.5833%2013.75%2024.0237%2013.75%2023.3333Z'%20fill='url(%23paint0_linear_0_6092)'/%3e%3cpath%20d='M13.75%2028.3333C13.75%2027.643%2014.3096%2027.0833%2015%2027.0833H21.6667C22.357%2027.0833%2022.9167%2027.643%2022.9167%2028.3333C22.9167%2029.0237%2022.357%2029.5833%2021.6667%2029.5833H15C14.3096%2029.5833%2013.75%2029.0237%2013.75%2028.3333Z'%20fill='url(%23paint1_linear_0_6092)'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M10.8333%203.75C8.76227%203.75%207.08333%205.42893%207.08333%207.5V32.5C7.08333%2034.5711%208.76227%2036.25%2010.8333%2036.25H29.1667C31.2377%2036.25%2032.9167%2034.5711%2032.9167%2032.5V14.3689C32.9167%2013.3743%2032.5216%2012.4205%2031.8183%2011.7172L24.9495%204.84835C24.2462%204.14509%2023.2924%203.75%2022.2978%203.75H10.8333ZM10.8333%206.25C10.143%206.25%209.58333%206.80964%209.58333%207.5V32.5C9.58333%2033.1904%2010.143%2033.75%2010.8333%2033.75H29.1667C29.857%2033.75%2030.4167%2033.1904%2030.4167%2032.5V16.25H23.3333C21.7225%2016.25%2020.4167%2014.9442%2020.4167%2013.3333V6.25H10.8333ZM22.9167%206.41395V13.3333C22.9167%2013.5635%2023.1032%2013.75%2023.3333%2013.75H30.2527C30.1979%2013.6539%2030.1302%2013.5646%2030.0506%2013.485L23.1817%206.61612C23.1021%206.5365%2023.0128%206.46873%2022.9167%206.41395Z'%20fill='url(%23paint2_linear_0_6092)'/%3e%3c/g%3e%3c/g%3e%3cdefs%3e%3clinearGradient%20id='paint0_linear_0_6092'%20x1='32.7372'%20y1='3.75'%20x2='1.07522'%20y2='28.9172'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23F1B8DD'/%3e%3cstop%20offset='1'%20stop-color='%23868AFD'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint1_linear_0_6092'%20x1='32.7372'%20y1='3.75'%20x2='1.07522'%20y2='28.9172'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23F1B8DD'/%3e%3cstop%20offset='1'%20stop-color='%23868AFD'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint2_linear_0_6092'%20x1='32.7372'%20y1='3.75'%20x2='1.07522'%20y2='28.9172'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23F1B8DD'/%3e%3cstop%20offset='1'%20stop-color='%23868AFD'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e`,
  Vs = `data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='40'%20height='40'%20viewBox='0%200%2040%2040'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Icon%20Gamepad'%3e%3cg%20id='vector'%3e%3cpath%20d='M30%2016.6667C30%2018.5076%2028.5076%2020%2026.6667%2020C24.8257%2020%2023.3333%2018.5076%2023.3333%2016.6667C23.3333%2014.8257%2024.8257%2013.3333%2026.6667%2013.3333C28.5076%2013.3333%2030%2014.8257%2030%2016.6667Z'%20fill='url(%23paint0_linear_0_6092)'/%3e%3cpath%20d='M14.5833%2014.1667C14.5833%2013.4763%2014.0237%2012.9167%2013.3333%2012.9167C12.643%2012.9167%2012.0833%2013.4763%2012.0833%2014.1667V15.4167H10.8333C10.143%2015.4167%209.58331%2015.9763%209.58331%2016.6667C9.58331%2017.357%2010.143%2017.9167%2010.8333%2017.9167H12.0833V19.1667C12.0833%2019.857%2012.643%2020.4167%2013.3333%2020.4167C14.0237%2020.4167%2014.5833%2019.857%2014.5833%2019.1667V17.9167H15.8333C16.5237%2017.9167%2017.0833%2017.357%2017.0833%2016.6667C17.0833%2015.9763%2016.5237%2015.4167%2015.8333%2015.4167H14.5833V14.1667Z'%20fill='url(%23paint1_linear_0_6092)'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3.71744%2012.1112C4.31957%208.25754%207.63881%205.41667%2011.5392%205.41667H28.4608C32.3612%205.41667%2035.6804%208.25755%2036.2825%2012.1112L38.827%2028.3961C39.3349%2031.6467%2036.8215%2034.5833%2033.5315%2034.5833C31.986%2034.5833%2030.5157%2033.9161%2029.4979%2032.753L25.2661%2027.9167H14.7339L10.5021%2032.753C9.48431%2033.9161%208.01399%2034.5833%206.46843%2034.5833C3.17843%2034.5833%200.665018%2031.6467%201.17292%2028.3961L3.71744%2012.1112ZM11.5392%207.91667C8.87051%207.91667%206.59946%209.86043%206.18747%2012.4971L3.64295%2028.7821C3.37195%2030.5165%204.71301%2032.0833%206.46843%2032.0833C7.29308%2032.0833%208.07759%2031.7273%208.62063%2031.1067L13.2259%2025.8435C13.4633%2025.5723%2013.8062%2025.4167%2014.1666%2025.4167H25.8333C26.1938%2025.4167%2026.5367%2025.5723%2026.774%2025.8435L31.3793%2031.1067C31.9224%2031.7273%2032.7069%2032.0833%2033.5315%2032.0833C35.2869%2032.0833%2036.628%2030.5165%2036.357%2028.7821L33.8125%2012.4971C33.4005%209.86043%2031.1294%207.91667%2028.4608%207.91667H11.5392Z'%20fill='url(%23paint2_linear_0_6092)'/%3e%3c/g%3e%3c/g%3e%3cdefs%3e%3clinearGradient%20id='paint0_linear_0_6092'%20x1='38.63'%20y1='5.41667'%20x2='10.4141'%20y2='41.9699'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23FBED9C'/%3e%3cstop%20offset='1'%20stop-color='%23FE8539'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint1_linear_0_6092'%20x1='38.63'%20y1='5.41667'%20x2='10.4141'%20y2='41.9699'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23FBED9C'/%3e%3cstop%20offset='1'%20stop-color='%23FE8539'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint2_linear_0_6092'%20x1='38.63'%20y1='5.41667'%20x2='10.4141'%20y2='41.9699'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23FBED9C'/%3e%3cstop%20offset='1'%20stop-color='%23FE8539'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e`,
  Hs = `data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='40'%20height='40'%20viewBox='0%200%2040%2040'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Icon%20Location%20Drop'%3e%3cpath%20id='vector'%20d='M20%203.75C27.1337%203.75%2032.9167%209.53299%2032.9167%2016.6667C32.9167%2022.129%2029.7512%2027.0045%2026.7741%2030.4069C25.2669%2032.1293%2023.7631%2033.5251%2022.6367%2034.4906C22.0728%2034.9739%2021.6011%2035.3519%2021.2679%2035.6104C21.1012%2035.7396%2020.9677%2035.8399%2020.8757%2035.9082C20.8303%2035.9419%2020.7949%2035.9681%2020.7699%2035.9863C20.7572%2035.9955%2020.7461%2036.0023%2020.7389%2036.0075C20.7355%2036.01%2020.7329%2036.0125%2020.7308%2036.014L20.7275%2036.0156V36.0173L20%2035L20.7259%2036.0173C20.2915%2036.3273%2019.7085%2036.3273%2019.2741%2036.0173L20%2035L19.2725%2036.0173V36.0156L19.2692%2036.014C19.2671%2036.0125%2019.2645%2036.01%2019.2611%2036.0075C19.2539%2036.0023%2019.2428%2035.9955%2019.2301%2035.9863C19.2051%2035.9681%2019.1697%2035.9419%2019.1243%2035.9082C19.0323%2035.8399%2018.8988%2035.7396%2018.7321%2035.6104C18.3989%2035.3519%2017.9272%2034.9739%2017.3633%2034.4906C16.2369%2033.5251%2014.7331%2032.1293%2013.2259%2030.4069C10.2488%2027.0045%207.08333%2022.129%207.08333%2016.6667C7.08333%209.53299%2012.8663%203.75%2020%203.75ZM20%206.25C14.247%206.25%209.58333%2010.9137%209.58333%2016.6667C9.58333%2021.2043%2012.2513%2025.4956%2015.1074%2028.7598C16.5168%2030.3704%2017.9298%2031.6833%2018.9909%2032.5928C19.3816%2032.9277%2019.7253%2033.2045%2020%2033.4229C20.2747%2033.2045%2020.6184%2032.9277%2021.0091%2032.5928C22.0702%2031.6833%2023.4832%2030.3704%2024.8926%2028.7598C27.7487%2025.4956%2030.4167%2021.2043%2030.4167%2016.6667C30.4167%2010.9137%2025.753%206.25%2020%206.25ZM20%2011.25C22.9915%2011.25%2025.4167%2013.6751%2025.4167%2016.6667C25.4167%2019.6582%2022.9915%2022.0833%2020%2022.0833C17.0085%2022.0833%2014.5833%2019.6582%2014.5833%2016.6667C14.5833%2013.6751%2017.0085%2011.25%2020%2011.25ZM20%2013.75C18.3892%2013.75%2017.0833%2015.0558%2017.0833%2016.6667C17.0833%2018.2775%2018.3892%2019.5833%2020%2019.5833C21.6108%2019.5833%2022.9167%2018.2775%2022.9167%2016.6667C22.9167%2015.0558%2021.6108%2013.75%2020%2013.75Z'%20fill='url(%23paint0_linear_0_6096)'/%3e%3c/g%3e%3cdefs%3e%3clinearGradient%20id='paint0_linear_0_6096'%20x1='32.7372'%20y1='3.75'%20x2='1.0754'%20y2='28.9172'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23FCD796'/%3e%3cstop%20offset='1'%20stop-color='%23FD5E5E'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e`,
  Us = `data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='40'%20height='40'%20viewBox='0%200%2040%2040'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Icon%20Gamepad'%3e%3cg%20id='vector'%3e%3cpath%20d='M30%2016.6667C30%2018.5076%2028.5076%2020%2026.6667%2020C24.8257%2020%2023.3333%2018.5076%2023.3333%2016.6667C23.3333%2014.8257%2024.8257%2013.3333%2026.6667%2013.3333C28.5076%2013.3333%2030%2014.8257%2030%2016.6667Z'%20fill='url(%23paint0_linear_0_6092)'/%3e%3cpath%20d='M14.5833%2014.1667C14.5833%2013.4763%2014.0237%2012.9167%2013.3333%2012.9167C12.643%2012.9167%2012.0833%2013.4763%2012.0833%2014.1667V15.4167H10.8333C10.143%2015.4167%209.58331%2015.9763%209.58331%2016.6667C9.58331%2017.357%2010.143%2017.9167%2010.8333%2017.9167H12.0833V19.1667C12.0833%2019.857%2012.643%2020.4167%2013.3333%2020.4167C14.0237%2020.4167%2014.5833%2019.857%2014.5833%2019.1667V17.9167H15.8333C16.5237%2017.9167%2017.0833%2017.357%2017.0833%2016.6667C17.0833%2015.9763%2016.5237%2015.4167%2015.8333%2015.4167H14.5833V14.1667Z'%20fill='url(%23paint1_linear_0_6092)'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3.71744%2012.1112C4.31957%208.25754%207.63881%205.41667%2011.5392%205.41667H28.4608C32.3612%205.41667%2035.6804%208.25755%2036.2825%2012.1112L38.827%2028.3961C39.3349%2031.6467%2036.8215%2034.5833%2033.5315%2034.5833C31.986%2034.5833%2030.5157%2033.9161%2029.4979%2032.753L25.2661%2027.9167H14.7339L10.5021%2032.753C9.48431%2033.9161%208.01399%2034.5833%206.46843%2034.5833C3.17843%2034.5833%200.665018%2031.6467%201.17292%2028.3961L3.71744%2012.1112ZM11.5392%207.91667C8.87051%207.91667%206.59946%209.86043%206.18747%2012.4971L3.64295%2028.7821C3.37195%2030.5165%204.71301%2032.0833%206.46843%2032.0833C7.29308%2032.0833%208.07759%2031.7273%208.62063%2031.1067L13.2259%2025.8435C13.4633%2025.5723%2013.8062%2025.4167%2014.1666%2025.4167H25.8333C26.1938%2025.4167%2026.5367%2025.5723%2026.774%2025.8435L31.3793%2031.1067C31.9224%2031.7273%2032.7069%2032.0833%2033.5315%2032.0833C35.2869%2032.0833%2036.628%2030.5165%2036.357%2028.7821L33.8125%2012.4971C33.4005%209.86043%2031.1294%207.91667%2028.4608%207.91667H11.5392Z'%20fill='url(%23paint2_linear_0_6092)'/%3e%3c/g%3e%3c/g%3e%3cdefs%3e%3clinearGradient%20id='paint0_linear_0_6092'%20x1='38.63'%20y1='5.41667'%20x2='10.4141'%20y2='41.9699'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23FEB4B4'/%3e%3cstop%20offset='1'%20stop-color='%23BB6BF0'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint1_linear_0_6092'%20x1='38.63'%20y1='5.41667'%20x2='10.4141'%20y2='41.9699'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23FEB4B4'/%3e%3cstop%20offset='1'%20stop-color='%23BB6BF0'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint2_linear_0_6092'%20x1='38.63'%20y1='5.41667'%20x2='10.4141'%20y2='41.9699'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23FEB4B4'/%3e%3cstop%20offset='1'%20stop-color='%23BB6BF0'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e`,
  Ws = `data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='40'%20height='40'%20viewBox='0%200%2040%2040'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Icon%20Folder'%3e%3cpath%20id='vector'%20d='M13.9648%205.41667C14.9593%205.41677%2015.913%205.81213%2016.6162%206.5153L20.5176%2010.4167H32.5C34.5711%2010.4167%2036.25%2012.0956%2036.25%2014.1667V30.8333C36.25%2032.9044%2034.5711%2034.5833%2032.5%2034.5833H7.5C5.42893%2034.5833%203.75%2032.9044%203.75%2030.8333V9.16667C3.75%207.0956%205.42893%205.41667%207.5%205.41667H13.9648ZM7.5%207.91667C6.80964%207.91667%206.25%208.47631%206.25%209.16667V30.8333C6.25%2031.5237%206.80964%2032.0833%207.5%2032.0833H32.5C33.1904%2032.0833%2033.75%2031.5237%2033.75%2030.8333V14.1667C33.75%2013.4763%2033.1904%2012.9167%2032.5%2012.9167H20C19.6685%2012.9167%2019.3506%2012.7849%2019.1162%2012.5505L14.8486%208.28288C14.6143%208.04855%2014.2962%207.91677%2013.9648%207.91667H7.5Z'%20fill='url(%23paint0_linear_0_6096)'/%3e%3c/g%3e%3cdefs%3e%3clinearGradient%20id='paint0_linear_0_6096'%20x1='36.0242'%20y1='5.41667'%20x2='7.02747'%20y2='37.7273'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23FFC6A3'/%3e%3cstop%20offset='1'%20stop-color='%23E166B6'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e`,
  Gs = `data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='40'%20height='40'%20viewBox='0%200%2040%2040'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Icon%20Graduation%20Cap'%3e%3cpath%20id='vector'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M20%2034.5833C16.9215%2034.5833%2013.8013%2034.0734%2011.25%2033.0926V33.6678C11.9973%2034.1001%2012.5%2034.908%2012.5%2035.8333C12.5%2037.214%2011.3807%2038.3333%2010%2038.3333C8.61929%2038.3333%207.5%2037.214%207.5%2035.8333C7.5%2034.908%208.00275%2034.1001%208.75%2033.6678V31.854C6.84494%2030.6394%205.41667%2028.9236%205.41667%2026.6667V26.6043L6.18809%2018.8901L1.0681%2016.0974C0.666525%2015.8783%200.416667%2015.4574%200.416667%2015C0.416667%2014.5426%200.666525%2014.1217%201.0681%2013.9026L17.0072%205.20859C18.8727%204.19105%2021.1273%204.19105%2022.9928%205.20859L38.9319%2013.9026C39.3335%2014.1217%2039.5833%2014.5426%2039.5833%2015C39.5833%2015.4574%2039.3335%2015.8783%2038.9319%2016.0974L33.8119%2018.8901L34.5833%2026.6043V26.6667C34.5833%2029.5091%2032.3178%2031.4933%2029.6875%2032.6988C26.9868%2033.9366%2023.467%2034.5833%2020%2034.5833ZM18.2043%207.40333C19.3236%206.79281%2020.6764%206.79281%2021.7957%207.40333L35.7229%2015L21.7957%2022.5967C20.6764%2023.2072%2019.3236%2023.2072%2018.2043%2022.5967L13.1335%2019.8308L20.559%2016.118C21.1765%2015.8093%2021.4268%2015.0585%2021.118%2014.441C20.8093%2013.8235%2020.0585%2013.5732%2019.441%2013.882L10.46%2018.3725L4.27707%2015L18.2043%207.40333ZM8.5706%2020.1896L8.75%2020.2875V28.6394C8.20053%2028.0177%207.93197%2027.3677%207.9173%2026.7226L8.5706%2020.1896ZM11.25%2021.6511V30.3779C11.2844%2030.394%2011.3191%2030.4101%2011.3542%2030.4262C13.6535%2031.48%2016.8004%2032.0833%2020%2032.0833C23.1996%2032.0833%2026.3465%2031.48%2028.6458%2030.4262C30.9822%2029.3553%2032.053%2028.0288%2032.0827%2026.7226L31.4294%2020.1896L22.9928%2024.7914C21.1273%2025.8089%2018.8727%2025.8089%2017.0072%2024.7914L11.25%2021.6511Z'%20fill='url(%23paint0_linear_0_6092)'/%3e%3c/g%3e%3cdefs%3e%3clinearGradient%20id='paint0_linear_0_6092'%20x1='39.3112'%20y1='4.44544'%20x2='5.77534'%20y2='43.2052'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23DFBAF8'/%3e%3cstop%20offset='1'%20stop-color='%2333BFFF'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e`,
  Ks = {
    grid: `z5uxtsD-`,
    card: `h5xp9qfn`,
    icon: `BZ-Sl-Y-`,
    body: `_4ev8WlOZ`,
    title: `_0-YewcKq`,
    external: `vY3dSLb9`,
    description: `AqzkbdlS`,
  },
  qs = {
    tutorials: Gs,
    documentation: Bs,
    samples: Us,
    snippets: Ws,
    roadmap: Hs,
    forums: Vs,
    plugins: Ws,
    onlineLearning: Gs,
  };
function Js({ resources: e, onOpenExternal: t }) {
  let { t: n } = L(`uePdp`);
  return (0, W.jsx)(`div`, {
    className: Ks.grid,
    children: e.map((e) => {
      let r = e.url;
      return r
        ? (0, W.jsxs)(
            ai,
            {
              as: `button`,
              variant: `material`,
              padding: 16,
              radius: 16,
              gap: 16,
              className: Ks.card,
              onClick: () => t(r),
              "data-testid": `pdp-resource-${e.id}`,
              children: [
                (0, W.jsx)(`img`, { className: Ks.icon, src: qs[e.id], alt: `` }),
                (0, W.jsxs)(`span`, {
                  className: Ks.body,
                  children: [
                    (0, W.jsxs)(`span`, {
                      className: Ks.title,
                      children: [
                        n(e.titleKey),
                        (0, W.jsx)(Ln, {
                          className: Ks.external,
                          width: 14,
                          height: 14,
                          "aria-hidden": `true`,
                        }),
                      ],
                    }),
                    (0, W.jsx)(`span`, {
                      className: Ks.description,
                      children: n(e.descriptionKey),
                    }),
                  ],
                }),
              ],
            },
            e.id,
          )
        : null;
    }),
  });
}
var Ys = { row: `kcf2ENkv`, link: `jZ134Duz` },
  Xs = {
    x: { Icon: Zn, name: `X` },
    facebook: { Icon: $n, name: `Facebook` },
    instagram: { Icon: Gn, name: `Instagram` },
    youtube: { Icon: tr, name: `YouTube` },
    twitch: { Icon: nr, name: `Twitch` },
    linkedin: { Icon: In, name: `LinkedIn` },
    rss: { Icon: ar, name: `RSS` },
  };
function Zs({ social: e, subjectName: t, onOpenExternal: n }) {
  let { t: r } = L(`uePdp`);
  return (0, W.jsx)(`div`, {
    className: Ys.row,
    children: e.map(({ network: e, url: i }) => {
      let { Icon: a, name: o } = Xs[e];
      return (0, W.jsx)(
        `button`,
        {
          type: `button`,
          className: Ys.link,
          onClick: () => n(i),
          "aria-label": r(`social.followAria`, { subject: t, network: o }),
          children: (0, W.jsx)(a, { width: 28, height: 28 }),
        },
        e,
      );
    }),
  });
}
var Qs = {
    panel: `ZvcaEuEW`,
    tiers: `_-8O08hMD`,
    tier: `ldP2hy9m`,
    entry: `aMwDoTii`,
    notes: `GQcC2ym9`,
  },
  $s = { windows: `Windows`, macos: `macOS`, linux: `Linux` };
function ec(e) {
  return e.entries.some((e) => Object.keys(e.values).length > 0);
}
function tc(e) {
  return e.tiers.filter((t) => e.entries.some((e) => e.values[t] !== void 0));
}
function nc({ requirements: e }) {
  let { t } = L(`uePdp`),
    n = (0, U.useMemo)(() => e.hosts.filter(ec), [e]),
    [r, i] = (0, U.useState)(n[0]?.id);
  if (n.length === 0) return null;
  let a = n.find((e) => e.id === r) ?? n[0],
    o = (0, W.jsx)(rc, { host: a });
  return (0, W.jsx)(ai, {
    variant: `material`,
    padding: 24,
    radius: 16,
    gap: 24,
    children:
      n.length === 1
        ? o
        : (0, W.jsx)(yr, {
            tabs: n.map((e) => ({
              id: e.id,
              label: $s[e.id],
              content: (0, W.jsx)(rc, { host: e }),
            })),
            value: a.id,
            onChange: i,
            ariaLabel: t(`details.platform`),
            testIdPrefix: `sysreq-host`,
          }),
  });
}
function rc({ host: e }) {
  let { t } = L(`uePdp`),
    n = tc(e);
  return (0, W.jsxs)(`div`, {
    className: Qs.panel,
    "data-testid": `sysreq-panel-${e.id}`,
    children: [
      (0, W.jsx)(`div`, {
        className: Qs.tiers,
        children: n.map((n) =>
          (0, W.jsxs)(
            `div`,
            {
              className: Qs.tier,
              "data-testid": `sysreq-tier-${n}`,
              children: [
                (0, W.jsx)(z, {
                  variant: `body-md`,
                  weight: `bold`,
                  color: `primary`,
                  as: `span`,
                  children: t(`sysReq.tier.${n}`),
                }),
                e.entries.map((e) => {
                  let r = e.values[n];
                  return r === void 0
                    ? null
                    : (0, W.jsxs)(
                        `div`,
                        {
                          className: Qs.entry,
                          children: [
                            (0, W.jsx)(z, {
                              variant: `body-sm`,
                              color: `secondary`,
                              as: `span`,
                              children: t(`sysReq.label.${e.label}`),
                            }),
                            (0, W.jsx)(z, {
                              variant: `body-md`,
                              color: `primary`,
                              as: `span`,
                              children: r,
                            }),
                          ],
                        },
                        e.label,
                      );
                }),
              ],
            },
            n,
          ),
        ),
      }),
      e.notes.length > 0 &&
        (0, W.jsx)(`ul`, {
          className: Qs.notes,
          "data-testid": `sysreq-notes-${e.id}`,
          children: e.notes.map((e) =>
            (0, W.jsx)(
              `li`,
              {
                children: (0, W.jsx)(z, {
                  variant: `body-sm`,
                  color: `secondary`,
                  as: `span`,
                  children: t(`sysReq.note.${e}`),
                }),
              },
              e,
            ),
          ),
        }),
    ],
  });
}
var X = {
  block: `BlQ8ujj6`,
  video: `tV8HIeCt`,
  poster: `jo-cPCSr`,
  play: `T8eQMI4i`,
  articles: `NBQ5ltw-`,
  article: `-a0jLLZh`,
  articleLink: `blZWKGVQ`,
  thumb: `bSgaMTVt`,
  articleBody: `_9EFnhIhc`,
  articleTitle: `m1CsUVD0`,
  articleDesc: `_8gInwVGz`,
  articleTag: `TPYYxPlE`,
};
function ic({ whatsNew: e, releaseTitle: t, onOpenExternal: n }) {
  let { t: r } = L(`uePdp`),
    [i, a] = (0, U.useState)(),
    [o, s] = (0, U.useState)(),
    [c, l] = (0, U.useState)(e.videoUrl);
  e.videoUrl !== c && (l(e.videoUrl), s(void 0));
  let { videoUrl: u, videoPosterUrl: d } = e,
    f = u ? v(u) : null,
    p = d === i ? void 0 : d,
    m = p ? (0, W.jsx)(`img`, { className: X.poster, src: p, alt: ``, onError: () => a(p) }) : null;
  return (0, W.jsxs)(`div`, {
    className: X.block,
    children: [
      m &&
        (w(e) && u
          ? u === o && f
            ? (0, W.jsx)(`iframe`, {
                className: X.video,
                src: f,
                title: r(`whatsNew.playAria`, { release: t }),
                sandbox: `allow-scripts allow-same-origin allow-presentation`,
                allow: `autoplay; encrypted-media; picture-in-picture; fullscreen`,
                referrerPolicy: `strict-origin-when-cross-origin`,
              })
            : (0, W.jsxs)(`button`, {
                type: `button`,
                className: X.video,
                onClick: () => (f ? s(u) : n(u)),
                "aria-label": r(`whatsNew.playAria`, { release: t }),
                children: [
                  m,
                  (0, W.jsx)(`span`, {
                    className: X.play,
                    "aria-hidden": `true`,
                    children: (0, W.jsx)(Mn, { width: 20, height: 20 }),
                  }),
                ],
              })
          : (0, W.jsx)(`div`, { className: X.video, children: m })),
      (0, W.jsx)(`div`, {
        className: X.articles,
        children: e.articles.map((e) =>
          (0, W.jsx)(ac, { article: e, releaseTitle: t, onOpenExternal: n }, e.id),
        ),
      }),
    ],
  });
}
function ac({ article: e, releaseTitle: t, onOpenExternal: n }) {
  let { t: r } = L(`uePdp`),
    i = (0, W.jsxs)(W.Fragment, {
      children: [
        e.thumbnailUrl && (0, W.jsx)(`img`, { className: X.thumb, src: e.thumbnailUrl, alt: `` }),
        (0, W.jsxs)(`span`, {
          className: X.articleBody,
          children: [
            (0, W.jsxs)(`span`, {
              className: X.articleTitle,
              children: [
                (0, W.jsx)(z, {
                  variant: `heading-sm`,
                  as: `span`,
                  color: `primary`,
                  children: r(e.titleKey, { release: t }),
                }),
                e.url && (0, W.jsx)(Ln, { width: 16, height: 16, "aria-hidden": `true` }),
              ],
            }),
            e.descriptionKey &&
              (0, W.jsx)(`span`, {
                className: X.articleDesc,
                children: r(e.descriptionKey, { release: t }),
              }),
            (0, W.jsx)(`span`, {
              className: X.articleTag,
              children: (0, W.jsx)(mr, { label: r(`whatsNew.tag.${e.tag}`), size: `md` }),
            }),
          ],
        }),
      ],
    });
  if (!e.url) return (0, W.jsx)(`div`, { className: X.article, children: i });
  let a = e.url;
  return (0, W.jsx)(`button`, {
    type: `button`,
    className: `${X.article} ${X.articleLink}`,
    onClick: () => n(a),
    children: i,
  });
}
var oc = { title: `aFCTdcJP` };
function sc({ children: e, as: t = `h2`, className: n, id: r }) {
  return (0, W.jsx)(t, { id: r, className: n ? `${oc.title} ${n}` : oc.title, children: e });
}
function cc({
  appId: e,
  release: t,
  installEntryId: n,
  installer: r,
  lifecycle: i,
  toggleAutoUpdate: a,
}) {
  return (o) => {
    switch (o) {
      case `autoUpdate`:
        a();
        break;
      case `setCurrent`:
        break;
      case `installOtherVersions`:
        r.startInstall(n, `configure`);
        break;
      case `showSourceOnGitHub`:
        t.githubUrl && i.openExternal(t.githubUrl);
        break;
      case `openInstallLocation`:
        e && i.reveal(e);
        break;
      case `verify`:
        e && i.repair(e);
        break;
      case `uninstall`:
        e && i.requestUninstall(e, Tr(t.label, t.previewName));
    }
  };
}
function lc({ target: e, onLaunch: t, onOpenItem: n }) {
  let { getUeVersion: r } = u(),
    i = Wi(e),
    a = f(),
    o = e.kind === `tool` ? a.find((t) => t.id === e.id) : void 0;
  return (
    De(o?.appId, o?.status === `not-installed`),
    !i || i.releases.length === 0
      ? (0, W.jsx)(`div`, { className: q.pdp })
      : (0, W.jsx)(
          uc,
          {
            subject: i,
            initialReleaseId: e.kind === `engine` ? e.versionId : void 0,
            getUeVersion: r,
            target: e,
            onLaunch: t,
            onOpenItem: n,
          },
          `${e.kind}:${e.kind === `engine` ? e.versionId : e.id}`,
        )
  );
}
function uc({
  subject: e,
  initialReleaseId: t,
  getUeVersion: n,
  target: r,
  onLaunch: i,
  onOpenItem: a,
}) {
  let [o] = (0, U.useState)(() => S(e, t).id),
    s = r.kind === `engine` ? r.versionId : r.id,
    c = (0, U.useRef)(null);
  ui(c, `develop:pdp:${r.kind}:${s}`, { ready: !0 });
  let [l, u] = (0, U.useState)(null),
    d = S(e, o),
    f = r.kind === `tool` ? r.id : d.id,
    p = b(d.appId),
    m = p?.status ?? n(d.id)?.status ?? `not-installed`,
    h = m === `ok` || m === `update`,
    g = yt(e, d),
    _ = d.appId,
    v = Hi(d.appId, h),
    x = (0, U.useMemo)(() => {
      let e = d.id ? (n(d.id)?.sizeBytes ?? 0) : 0;
      return e > 0 ? e : null;
    }, [d.id, n]),
    C = Ci(_, g, h),
    w = Ri(_, h, g),
    T = js({
      surface: r.kind === `engine` ? `engine_page` : `tool_page`,
      onOpenDetails: a,
      modify: C,
    }),
    E = Ii(),
    D = r.kind === `engine`,
    O = Rt(_),
    te = Bt(D && _ ? bi(_) : null),
    ne = O || te,
    k = Si(D && h ? _ : void 0),
    re = kn((e) => (_ ? An(e, I(_)) : `unknown`)),
    ie = re === `running` && !D;
  Pi();
  let ae = Ht(),
    oe = ea((e) => e.open),
    A = ee(d, ae)
      ? m === `installing`
        ? re === `updating`
          ? `in-progress`
          : `installing`
        : m === `resume`
          ? `resume`
          : m === `update`
            ? `update-available`
            : m === `ok`
              ? `installed`
              : `not-installed`
      : `unavailable`,
    j = y(e, d),
    se = {
      onInstall: () => {
        T.startInstall(f, `install`);
      },
      onConfigureInstall: () => {
        T.startInstall(f, `configure`);
      },
      onResume: () => {
        _ && E.resumeIncomplete(_);
      },
      onPause: () => {
        _ && (p?.phase === `paused` ? E.resume(_) : E.pause(_));
      },
      onCancel: () => {
        _ && E.cancel(_);
      },
      onLaunch: () => {
        if (_) {
          let e = E.launch(_, g);
          D && xi(_, e);
        } else i(d.id);
      },
      onUpdate: () => {
        _ && E.update(_, g);
      },
      onOpenOptions: () => {
        h && C.available
          ? C.open()
          : D && C.availabilityResolved
            ? C.open(`plugins`)
            : T.startInstall(f, `configure`);
      },
      onGetForLinux: D && ae === `Linux` ? oe : void 0,
      onMenuSelect: cc({
        appId: _,
        release: d,
        installEntryId: f,
        installer: T,
        lifecycle: E,
        toggleAutoUpdate: k.toggle,
      }),
    },
    ce = h && (A === `installed` || A === `update-available`),
    le = ce && C.available ? () => C.open(`modules`) : void 0,
    ue = ce && w.available ? () => C.open(`plugins`) : void 0,
    de = (t) =>
      (0, W.jsx)(
        dc,
        {
          kind: t,
          subject: e,
          release: d,
          modules: v,
          recordedInstallBytes: x,
          installed: h,
          pluginManage: w,
          onOpenModules: le,
          onOpenPlugins: ue,
          autoUpdate: k,
          title: g,
          onOpenExternal: (e) => E.openExternal(e),
          onOpenAppStores: u,
        },
        t,
      ),
    fe = l ? Je.find((e) => e.id === l) : void 0,
    pe = fe?.acquisition.via === `appStores` ? fe.acquisition.stores : null;
  return (0, W.jsxs)(`div`, {
    className: q.pdp,
    children: [
      (0, W.jsx)(`div`, {
        ref: c,
        className: q.scroll,
        "data-testid": F.develop.pdpScroll,
        children: (0, W.jsxs)(`div`, {
          className: q.page,
          children: [
            (0, W.jsx)(Ms, {
              subject: e,
              release: d,
              state: A,
              installed: h,
              launching: ne,
              running: ie,
              phase: p?.phase,
              percent:
                p?.progressTotalBytes && p.progressDoneBytes != null
                  ? (p.progressDoneBytes * 100) / p.progressTotalBytes
                  : null,
              actions: se,
              autoUpdate: k.enabled,
            }),
            (0, W.jsxs)(`div`, {
              className: q.row,
              children: [
                (0, W.jsx)(`div`, { className: q.mainColumn, children: j.main.map(de) }),
                (0, W.jsx)(`aside`, { className: q.rail, children: j.rail.map(de) }),
              ],
            }),
            (0, W.jsx)(`div`, { className: q.fullBlocks, children: j.full.map(de) }),
          ],
        }),
      }),
      T.dialogs,
      fe &&
        pe &&
        (0, W.jsx)(Ko, {
          isOpen: !0,
          onClose: () => u(null),
          productName: fe.name,
          stores: pe,
          onOpenStore: E.openExternal,
        }),
      E.uninstallTarget &&
        (0, W.jsx)(wa, {
          version: E.uninstallTarget.version,
          dependentCount: 0,
          onConfirm: E.confirmUninstall,
          onClose: E.cancelUninstall,
        }),
    ],
  });
}
function dc({
  kind: e,
  subject: t,
  release: n,
  modules: r,
  recordedInstallBytes: i,
  installed: a,
  pluginManage: s,
  onOpenModules: c,
  onOpenPlugins: l,
  autoUpdate: u,
  onOpenAppStores: d,
  title: f,
  onOpenExternal: p,
}) {
  let { t: m, i18n: h } = L([`uePdp`, `unrealEngine`]),
    g = wr(),
    _ = m(`uePdp:heading.${e}`);
  switch (e) {
    case `media`:
      return (0, W.jsx)(fc, {
        heading: _,
        children: (0, W.jsx)(zs, {
          coverArtUrl: t.media?.screenshots[0]?.url,
          name: t.identity.name,
        }),
      });
    case `overview`: {
      let e = n.overviewLink;
      return (0, W.jsx)(fc, {
        heading: _,
        children: (0, W.jsx)(`div`, {
          className: q.overviewBody,
          children: n.overviewKeys?.map((t) =>
            (0, W.jsx)(
              z,
              {
                variant: `body-md`,
                color: `secondary`,
                as: `p`,
                children: e
                  ? (0, W.jsx)(Or, {
                      t: m,
                      ns: `uePdp`,
                      i18nKey: t,
                      components: {
                        storeLink: (0, W.jsx)(`button`, {
                          type: `button`,
                          className: q.inlineLink,
                          onClick: () => d(e.appStorePickerFor),
                        }),
                      },
                    })
                  : m(`uePdp:${t}`),
              },
              t,
            ),
          ),
        }),
      });
    }
    case `whatsNew`: {
      let e = n.whatsNew;
      return e
        ? (0, W.jsx)(fc, {
            heading: _,
            children: (0, W.jsx)(ic, { whatsNew: e, releaseTitle: f, onOpenExternal: p }, n.id),
          })
        : null;
    }
    case `details`: {
      let e = k(n, r.sizes),
        o = i ?? e?.installBytes ?? null;
      return (0, W.jsx)(fc, {
        heading: _,
        variant: `rail`,
        children: (0, W.jsxs)(pc, {
          children: [
            (0, W.jsxs)(`dl`, {
              className: q.facts,
              children: [
                (0, W.jsx)(hc, {
                  label: m(`uePdp:details.developer`),
                  value: t.identity.developer,
                }),
                (0, W.jsx)(hc, {
                  label: m(`uePdp:details.version`),
                  value: n.details.version,
                  dir: `ltr`,
                }),
                (0, W.jsx)(hc, {
                  label: m(`uePdp:details.releaseDate`),
                  value:
                    n.details.releaseDate &&
                    pi(n.details.releaseDate, h.language, { timeZone: `UTC` }),
                }),
                (0, W.jsx)(hc, {
                  label: m(`uePdp:details.platform`),
                  value: n.details.hostPlatforms?.join(`, `),
                }),
                a &&
                  o !== null &&
                  (0, W.jsx)(hc, { label: m(`uePdp:details.installSize`), value: g(o) }),
                a &&
                  r.installedCount !== null &&
                  r.totalCount > 0 &&
                  (0, W.jsx)(mc, {
                    label: m(`uePdp:details.modulesInstalled`),
                    value: m(`uePdp:details.modulesInstalledValue`, {
                      installed: r.installedCount,
                      total: r.totalCount,
                    }),
                    linkLabel: (e) => m(`uePdp:details.modulesManageAria`, { value: e }),
                    onOpen: c,
                    testId: F.develop.pdpModulesCount,
                  }),
                s.available &&
                  (0, W.jsx)(mc, {
                    label: m(`uePdp:details.pluginsInstalled`),
                    value: m(`uePdp:details.pluginsInstalledValue`, {
                      installed: Li(s.rows),
                      total: s.rows.length,
                    }),
                    linkLabel: (e) => m(`uePdp:details.pluginsManageAria`, { value: e }),
                    onOpen: l,
                    testId: F.develop.pdpPluginsCount,
                  }),
                e &&
                  !a &&
                  (0, W.jsxs)(W.Fragment, {
                    children: [
                      (0, W.jsx)(hc, {
                        label: m(`uePdp:details.downloadSize`),
                        value: g(e.downloadBytes),
                      }),
                      (0, W.jsx)(hc, {
                        label: m(`uePdp:details.requiredSpace`),
                        value: g(e.installBytes),
                      }),
                    ],
                  }),
                t.productUrl &&
                  (0, W.jsxs)(`div`, {
                    className: q.fact,
                    children: [
                      (0, W.jsx)(`dt`, {
                        className: q.factLabel,
                        children: m(`uePdp:details.moreInfo`),
                      }),
                      (0, W.jsx)(`dd`, {
                        className: q.factValue,
                        children: (0, W.jsx)(si, {
                          label: m(`uePdp:details.productWebsite`),
                          onClick: () => p(t.productUrl ?? ``),
                        }),
                      }),
                    ],
                  }),
              ],
            }),
            a &&
              u.enabled !== void 0 &&
              (0, W.jsxs)(`div`, {
                className: q.toggleRow,
                children: [
                  (0, W.jsxs)(`div`, {
                    className: q.toggleInfo,
                    children: [
                      (0, W.jsx)(z, {
                        variant: `body-md`,
                        as: `span`,
                        children: m(`unrealEngine:autoUpdate.title`),
                      }),
                      (0, W.jsx)(z, {
                        variant: `body-sm`,
                        color: `secondary`,
                        as: `span`,
                        children: m(`unrealEngine:autoUpdate.description`),
                      }),
                    ],
                  }),
                  (0, W.jsx)(Sr, {
                    checked: u.enabled,
                    onChange: (e) => u.set(e),
                    size: `sm`,
                    "aria-label": m(`unrealEngine:autoUpdate.title`),
                    "data-testid": F.develop.pdpAutoUpdate,
                  }),
                ],
              }),
          ],
        }),
      });
    }
    case `documentation`:
      return (0, W.jsx)(fc, {
        heading: _,
        variant: `rail`,
        children: (0, W.jsxs)(pc, {
          children: [
            n.documentation &&
              (0, W.jsx)(`div`, {
                className: q.docLinks,
                children: n.documentation.map((e) =>
                  (0, W.jsx)(
                    si,
                    {
                      label: m(`uePdp:${e.labelKey}`),
                      icon: e.external ? `external` : `chevron`,
                      onClick: () => p(e.url),
                    },
                    e.id,
                  ),
                ),
              }),
            n.documentationAllUrl &&
              (0, W.jsx)(B, {
                variant: `secondary`,
                size: `md`,
                className: q.docCta,
                onClick: () => p(n.documentationAllUrl ?? ``),
                children: m(`uePdp:link.seeAllDocumentation`),
              }),
          ],
        }),
      });
    case `resources`: {
      let e = o(t);
      return e.length === 0
        ? null
        : (0, W.jsx)(fc, {
            heading: _,
            children: (0, W.jsx)(Js, { resources: e, onOpenExternal: p }),
          });
    }
    case `social`:
      return t.social
        ? (0, W.jsx)(pc, {
            ariaLabel: _,
            children: (0, W.jsx)(Zs, {
              social: t.social,
              subjectName: t.identity.name,
              onOpenExternal: p,
            }),
          })
        : null;
    case `systemRequirements`:
      return n.systemRequirements
        ? (0, W.jsx)(fc, {
            heading: _,
            children: (0, W.jsx)(nc, { requirements: n.systemRequirements }),
          })
        : null;
  }
}
function fc({ heading: e, aside: t, trailing: n, children: r, id: i, variant: a = `page` }) {
  let o = `${(0, U.useId)()}-heading`;
  return (0, W.jsxs)(`section`, {
    className: a === `rail` ? q.railSection : q.section,
    id: i,
    "aria-labelledby": o,
    children: [
      (0, W.jsxs)(`div`, {
        className: q.sectionHeadingRow,
        children: [
          (0, W.jsx)(sc, { id: o, className: q.sectionHeading, children: e }),
          t,
          n && (0, W.jsx)(`div`, { className: q.sectionHeadingTrailing, children: n }),
        ],
      }),
      r,
    ],
  });
}
function pc({ ariaLabel: e, children: t }) {
  return (0, W.jsx)(ai, {
    as: `div`,
    variant: `material`,
    padding: 24,
    radius: 16,
    gap: 16,
    role: e ? `region` : void 0,
    "aria-label": e,
    children: t,
  });
}
function mc({ label: e, value: t, linkLabel: n, onOpen: r, testId: i }) {
  return (0, W.jsxs)(`div`, {
    className: q.fact,
    children: [
      (0, W.jsx)(`dt`, { className: q.factLabel, children: e }),
      (0, W.jsx)(`dd`, {
        className: q.factValue,
        "data-testid": r ? void 0 : i,
        children: r
          ? (0, W.jsx)(si, {
              label: t,
              icon: `none`,
              ariaLabel: n(t),
              onClick: r,
              "data-testid": i,
            })
          : t,
      }),
    ],
  });
}
function hc({ label: e, value: t, dir: n }) {
  return t
    ? (0, W.jsxs)(`div`, {
        className: q.fact,
        children: [
          (0, W.jsx)(`dt`, { className: q.factLabel, children: e }),
          (0, W.jsx)(`dd`, {
            className: q.factValue,
            children: n ? (0, W.jsx)(M, { dir: n, children: t }) : t,
          }),
        ],
      })
    : null;
}
function gc(e) {
  let { t } = L(`unrealEngine`),
    n = gt(),
    r = Ht();
  if (!e) return [];
  let i = e.uefn ?? (n ? _t(n) : null),
    a = {
      name: de,
      description: t(`engines.getStarted.uefnDescription`),
      primaryLabel: t(i ? `engines.getStarted.installUefn` : `engines.getStarted.getUefn`),
      secondaryLabel: t(`engines.getStarted.learnUefn`),
    },
    o = { id: `uefn`, item: i ?? dt, copy: a };
  return [
    ...(j(o.item.platforms, r) ? [o] : []),
    {
      id: `ue`,
      item: e.ue ?? nt,
      copy: {
        name: nt.name,
        description: t(`engines.getStarted.ueDescription`),
        primaryLabel: t(`engines.getStarted.installUe`),
        secondaryLabel: t(`engines.getStarted.learnUe`),
      },
    },
  ];
}
function _c(e) {
  return e.item;
}
function vc(e) {
  return e.item.status === `not-installed`
    ? e.id === `ue`
      ? `ue:all_versions`
      : e.item.appId
        ? `${e.id}:owned`
        : `${e.id}:unowned`
    : `${e.id}:${e.item.status}`;
}
function yc(e) {
  let n = ve(),
    r = e.installedSettled && n,
    i = t(e.installedRows, r, me),
    a = i.show ? i.subjects : null,
    o = gc(a),
    s = o.filter((t) => e.isVisible(_c(t))),
    c = o.some((e) => e.id === `uefn`),
    l = a ? Ke(e.discoveryTools, me, c) : e.discoveryTools;
  return (
    bc(i.show ? null : i.reason, o),
    {
      installedPending: !r && e.installedCount === 0,
      installedIsEmptyState: a !== null,
      visibleOffers: s,
      uefnOffered: c,
      availableTools: l,
      top: it(s.length, l.length + e.discoveryServices.length),
    }
  );
}
function bc(e, t) {
  let n = t.map(vc).join(`,`),
    r = t.length;
  (0, U.useEffect)(() => {
    e !== `pending` &&
      (e
        ? P(`debug`, `Engines.GetStartedHidden`, `Get started offers not shown: ${e}`, {
            reason: e,
          })
        : P(`debug`, `Engines.GetStartedShown`, `Get started offers shown: ${n}`, {
            count: r,
            context: { offers: n },
          }));
  }, [e, n, r]);
}
function xc(e, t) {
  return e ? `open` : t ? `handOff` : `wait`;
}
function Sc({ onOpenDetails: e }) {
  let [t, n] = (0, U.useState)(null),
    r = re(),
    i = (0, U.useMemo)(
      () => (t ? [...r.items, ...r.discoveryItems].find((e) => e.id === t) : void 0),
      [t, r.items, r.discoveryItems],
    ),
    a = Ci(i?.appId, i?.name ?? ``, !!i);
  (0, U.useEffect)(() => {
    if (t)
      switch (xc(a.available, a.availabilityResolved)) {
        case `open`:
          a.open();
          break;
        case `handOff`:
          n(null), e(t);
      }
  }, [t, a.available, a.availabilityResolved]);
  let o = (0, U.useMemo)(
    () => ({
      ...a,
      close: () => {
        a.close(), n(null);
      },
    }),
    [a],
  );
  return { openModules: n, dialogs: (0, W.jsx)(Ss, { modify: o }) };
}
var Cc = Tt();
function wc() {
  let [e, t] = (0, U.useState)(null);
  return (
    (0, U.useLayoutEffect)(() => {
      let e = document.querySelector(`[data-develop-frame]`);
      t(e?.querySelector(`:scope > [data-develop-tabbar]`) ? e : null);
    }, []),
    e
  );
}
function Tc({ name: e, value: t, options: n, onChange: r }) {
  let { t: i } = L(`library`);
  return (0, W.jsxs)(W.Fragment, {
    children: [
      (0, W.jsxs)(`div`, {
        className: C.sortGroup,
        role: `radiogroup`,
        "aria-label": i(`filters.sort`),
        children: [
          (0, W.jsx)(`span`, { className: C.sortLegend, children: i(`filters.sort`) }),
          n.map((n) =>
            (0, W.jsxs)(
              `label`,
              {
                className: C.radioLabel,
                children: [
                  (0, W.jsx)(`input`, {
                    type: `radio`,
                    name: e,
                    value: n.value,
                    className: C.radio,
                    checked: t === n.value,
                    onChange: () => r(n.value),
                  }),
                  (0, W.jsx)(`span`, { className: C.checkboxText, children: n.label }),
                ],
              },
              n.value,
            ),
          ),
        ],
      }),
      (0, W.jsx)(`div`, { className: C.divider }),
    ],
  });
}
var Ec = { belowTabBar: `wXQ1mE0E` },
  Dc = {
    ok: `installed`,
    update: `update`,
    installing: `installing`,
    resume: `resume`,
    "not-installed": `notInstalled`,
  };
function Oc({
  isOpen: e,
  onClose: t,
  filters: n,
  onToggle: r,
  activeFilterCount: i,
  onReset: a,
  versionOptions: o,
}) {
  let { t: s } = L([`unrealEngine`, `library`]),
    l = c((e) => e.sortOrder),
    u = c((e) => e.setSortOrder),
    d = [
      {
        group: `status`,
        titleKey: `engines.filters.groupStatus`,
        options: Ne.map((e) => ({ value: e, label: s(`status.${Dc[e]}`) })),
      },
      {
        group: `version`,
        titleKey: `engines.filters.groupVersion`,
        options: o.map((e) => ({ value: e, label: e })),
      },
    ],
    [f, p] = (0, U.useState)(() => new Set()),
    m = (e) => {
      p((t) => {
        let n = new Set(t);
        return n.has(e) ? n.delete(e) : n.add(e), n;
      });
    },
    h = (0, U.useRef)(null),
    g = (0, U.useRef)(null),
    _ = ct({ isOpen: e, closeRef: g, panelRef: h }),
    v = (e) => {
      _(e), t();
    };
  He({ isOpen: e, onClose: v, panelRef: h });
  let y = wc(),
    b = (0, W.jsxs)(`aside`, {
      ref: h,
      className: `${C.panel} ${y ? `` : Ec.belowTabBar} ${e ? C.panelOpen : ``}`,
      "aria-label": s(`engines.filters.panelAria`),
      "aria-hidden": !e,
      inert: !e,
      children: [
        (0, W.jsxs)(`div`, {
          className: C.header,
          children: [
            (0, W.jsx)(`span`, {
              className: C.headerTitle,
              children: s(`library:filters.titleAndSort`),
            }),
            (0, W.jsxs)(`div`, {
              className: C.headerActions,
              children: [
                (0, W.jsx)(`button`, {
                  type: `button`,
                  className: C.clearButton,
                  onClick: a,
                  disabled: i === 0,
                  children: s(`engines.filters.clear`),
                }),
                (0, W.jsx)(`button`, {
                  type: `button`,
                  ref: g,
                  className: C.closeButton,
                  onClick: () => v(`close`),
                  "aria-label": s(`engines.filters.closeAria`),
                  children: (0, W.jsx)(Qn, { width: 16, height: 16, "aria-hidden": `true` }),
                }),
              ],
            }),
          ],
        }),
        (0, W.jsx)(`div`, { className: C.divider }),
        (0, W.jsx)(Tc, {
          name: `engines-sort`,
          value: l,
          options: mt(l).map((e) => ({ value: e, label: s(`engines.sort.${e}`) })),
          onChange: u,
        }),
        d
          .filter((e) => e.options.length > 0)
          .map((e) => {
            let t = !f.has(e.group),
              i = n[e.group];
            return (0, W.jsxs)(
              `div`,
              {
                children: [
                  (0, W.jsxs)(`button`, {
                    type: `button`,
                    className: C.sectionHeader,
                    onClick: () => m(e.group),
                    "aria-expanded": t,
                    children: [
                      (0, W.jsx)(`span`, { className: C.sectionLabel, children: s(e.titleKey) }),
                      (0, W.jsx)(Yn, {
                        width: 20,
                        height: 20,
                        className: `${C.sectionChevron} ${t ? `` : C.sectionChevronCollapsed}`,
                      }),
                    ],
                  }),
                  (0, W.jsx)(`div`, {
                    className: `${C.sectionContent} ${t ? C.sectionContentOpen : ``}`,
                    children: (0, W.jsx)(`div`, {
                      className: C.sectionContentInner,
                      children: (0, W.jsx)(`div`, {
                        className: `${C.optionsGrid} ${t ? C.optionsGridVisible : ``}`,
                        children: e.options.map((t) =>
                          (0, W.jsxs)(
                            `label`,
                            {
                              className: C.checkboxLabel,
                              children: [
                                (0, W.jsx)(`input`, {
                                  type: `checkbox`,
                                  className: C.checkbox,
                                  checked: i.has(t.value),
                                  onChange: () => r(e.group, t.value),
                                }),
                                (0, W.jsx)(`span`, {
                                  className: C.checkboxText,
                                  children: t.label,
                                }),
                              ],
                            },
                            t.value,
                          ),
                        ),
                      }),
                    }),
                  }),
                  (0, W.jsx)(`div`, { className: C.divider }),
                ],
              },
              e.group,
            );
          }),
      ],
    });
  return y ? (0, Cc.createPortal)(b, y) : b;
}
var Z = {
    surface: `wW2CUSMV`,
    scrollArea: `AI4dxqQk ZTxQNQTI MElDGyMm BDLuQZWJ`,
    installedHeading: `_9Im0NMAF`,
    installedHeadingTitle: `s2Jr8P8b`,
    installedFootprint: `zuVZJ4cL`,
    gridArea: `SRgJ7bmV`,
    section: `PFigWf3b`,
    grid: `csEUzJnk`,
    list: `dENAoxxv`,
    empty: `Ei9narhY`,
  },
  kc = {
    columns: `BsACMm5s ZA91AbYw`,
    buildValue: `_4rAYBOTs`,
    withOffers: `cdXvLBlr`,
    statusCell: `avQ-xXBk`,
    statusProgress: `aX2Ls5wI`,
    rowControls: `PDQOkxV3`,
    iconButton: `VB97vIxG`,
    nameWithTag: `SvYP8Eui`,
    localPath: `hBW3-LvF`,
    tooltipLines: `HdXXMdF6`,
  },
  Ac = { columns: `Cs2mofzp ZA91AbYw`, primaryFloor: `kYNx3YgD`, reserveGlyph: `IbNQnHXz` },
  Q = {
    fixedTable: `grlBFAPZ`,
    responsiveTable: `ZA91AbYw`,
    clickableRow: `lba8rUiC`,
    titleCell: `i-HkL8wx`,
    textCaption: `_1BNDGPAj`,
    twoLineRows: `WP9NXgEE`,
    thumb: `TXDk6tGZ`,
    thumbChip: `_1hTWPJ10`,
    thumbImg: `aiY-laU1`,
    desc: `z7ZbGiea`,
    num: `QkRY6o5U`,
    actions: `A8ZDF7zF`,
    actionSlot: `SZYvAgzE`,
    iconButton: `_4xKiH0h7`,
    menuLabel: `UNWABnPw`,
    menuHint: `x9WyZLeu`,
  };
function jc({ children: e }) {
  return (0, W.jsx)(V, {
    noStretch: !0,
    children: (0, W.jsx)(`div`, { className: Q.actions, children: e }),
  });
}
function Mc({ items: e, onSelect: t, ariaLabel: n }) {
  return (0, W.jsx)(`span`, {
    "data-no-card-click": !0,
    children: (0, W.jsx)(Xt, {
      align: `end`,
      items: e,
      onSelect: t,
      "aria-label": n,
      trigger: (0, W.jsx)(`span`, {
        className: Q.iconButton,
        children: (0, W.jsx)(Nn, { width: 20, height: 20 }),
      }),
    }),
  });
}
function Nc({
  columns: e,
  hiddenIds: t,
  droppedIds: n = [],
  droppedLabel: r,
  onToggle: i,
  ariaLabel: a,
  testId: o,
}) {
  return (0, W.jsx)(Xt, {
    align: `end`,
    items: e.map((e) => {
      let t = n.includes(e.id);
      return {
        label:
          t && r
            ? (0, W.jsxs)(`span`, {
                className: Q.menuLabel,
                children: [e.label, (0, W.jsx)(`span`, { className: Q.menuHint, children: r })],
              })
            : e.label,
        value: e.id,
        testId: e.testId,
        disabled: t,
      };
    }),
    checkedValues: e.filter((e) => !t.includes(e.id)).map((e) => e.id),
    onSelect: i,
    "aria-label": a,
    trigger: (0, W.jsx)(`span`, {
      className: Q.iconButton,
      "data-testid": o,
      children: (0, W.jsx)(Un, { width: 20, height: 20 }),
    }),
  });
}
var Pc = { 5: 1256, 4: 1106, 3: 1006, 2: 896, 1: 712 },
  Fc = {
    label: `Installed tools`,
    stylesheet: `EnginesTable.module.css`,
    columns: [
      { id: `title` },
      { id: `changelist`, priority: 5 },
      { id: `status`, priority: 1 },
      { id: `size`, priority: 3 },
      { id: `usedInProjects`, priority: 4 },
      { id: `actions` },
    ],
  },
  Ic = {
    label: `More tools and services`,
    stylesheet: `MoreToolsTable.module.css`,
    columns: [
      { id: `title`, flex: !0 },
      { id: `description`, flex: !0, priority: 3 },
      { id: `category`, priority: 4 },
      { id: `actions` },
    ],
  },
  Lc = {
    label: `Projects`,
    stylesheet: `ProjectsTable.module.css`,
    columns: [
      { id: `thumbnail` },
      { id: `name`, flex: !0 },
      { id: `description`, flex: !0, priority: 5 },
      { id: `createdWith`, flex: !0 },
      { id: `lastOpened`, priority: 1 },
      { id: `size`, priority: 2 },
      { id: `visibility`, priority: 4 },
      { id: `status`, priority: 3 },
      { id: `open` },
      { id: `more` },
    ],
  },
  Rc = [],
  zc = [5, 4, 3, 2, 1];
function Bc(e, t) {
  let [n, r] = (0, U.useState)(Rc);
  return (
    (0, U.useLayoutEffect)(() => {
      let n = e.current;
      if (!n) return;
      let i = () => {
        let e = n.getBoundingClientRect().width,
          i = e === 0 ? [] : zc.filter((t) => e < Pc[t]),
          a = i.join(` `);
        (n.dataset.droppedTiers ?? ``) !== a &&
          (a ? (n.dataset.droppedTiers = a) : delete n.dataset.droppedTiers);
        let o = t.columns
          .filter((e) => e.priority !== void 0 && i.includes(e.priority))
          .map((e) => e.id);
        r((e) => (e.length === o.length && e.every((e, t) => e === o[t]) ? e : o));
      };
      i();
      let a = new ResizeObserver(i);
      return a.observe(n), () => a.disconnect();
    }, [e, t]),
    n
  );
}
function Vc(e, t, n) {
  (0, U.useLayoutEffect)(() => {
    let n = e.current;
    if (!n) return;
    let r = new Set(t.columns.filter((e) => e.flex).map((e) => e.id)),
      i = () => Hc(n, r);
    i(), document.fonts?.ready.then(i);
    let a = new ResizeObserver(i);
    return a.observe(n), () => a.disconnect();
  }, [e, t, n]);
}
function Hc(e, t) {
  let n = Array.from(e.querySelectorAll(`thead th`));
  for (let e of n)
    delete e.dataset.fit, e.style.removeProperty(`--fit-width`), (e.style.whiteSpace = `nowrap`);
  let r = [],
    i = [];
  for (let e of n) {
    let n = e.offsetWidth;
    if (n !== 0) {
      if (t.has(e.dataset.col ?? ``)) r.push(e);
      else {
        let t = Wc(e);
        t > n && i.push({ th: e, width: t });
      }
    }
  }
  for (let e of n) e.style.removeProperty(`white-space`);
  let a = e.querySelector(`table`),
    o = () => r.every((e) => e.offsetWidth >= 160) && (!a || a.offsetWidth <= e.clientWidth);
  for (let e of i) Uc(e);
  if (!(i.length === 0 || o())) {
    for (let e of i) Uc(e, !1);
    for (let e of i) Uc(e), o() || Uc(e, !1);
  }
}
function Uc({ th: e, width: t }, n = !0) {
  n
    ? ((e.dataset.fit = ``), e.style.setProperty(`--fit-width`, `${t}px`))
    : (delete e.dataset.fit, e.style.removeProperty(`--fit-width`));
}
function Wc(e) {
  let t = Array.from(e.childNodes).filter(
    (e) => !(e instanceof HTMLElement && getComputedStyle(e).position === `absolute`),
  );
  if (!t.some((e) => e.textContent?.trim())) return 0;
  let n = t[0],
    r = t[t.length - 1];
  if (!n || !r) return 0;
  let i = document.createRange();
  i.setStartBefore(n), i.setEndAfter(r);
  let a = getComputedStyle(e);
  return Math.ceil(
    i.getBoundingClientRect().width +
      Number.parseFloat(a.paddingLeft) +
      Number.parseFloat(a.paddingRight),
  );
}
function Gc(e, t) {
  return e ? { "data-testid": t } : {};
}
var Kc = `—`;
function qc(e) {
  return e.some((e) => e.internal && e.build);
}
var Jc = [`changelist`, `status`, `size`, `usedInProjects`];
function Yc(e, t) {
  let n = e.columns.find((e) => e.id === t)?.priority;
  return n === void 0 ? { "data-col": t } : { "data-col": t, "data-col-priority": String(n) };
}
function Xc({ lifecycle: e }) {
  return e.uninstallTarget
    ? (0, W.jsx)(wa, {
        version: e.uninstallTarget.version,
        dependentCount: 0,
        onConfirm: e.confirmUninstall,
        onClose: e.cancelUninstall,
      })
    : null;
}
function Zc(e) {
  let t = qc(e),
    n = Xr((e) => e.ueToolsHiddenColumns),
    r = Xr((e) => e.toggleUeToolsColumn),
    i = Jc.filter((e) => e !== `changelist` || t);
  return {
    buildColumns: t,
    hideable: i,
    columns: i.filter((e) => !n.includes(e)),
    hiddenColumns: n,
    toggleColumn: r,
  };
}
function Qc() {
  let e = c((e) => e.sortOrder),
    t = c((e) => e.setSortOrder),
    { sorted: n, onChange: r } = xr();
  (0, U.useEffect)(() => {
    if (!n || n.order === `none`) return;
    let e = Ae[n.id]?.[n.order];
    e && t(e);
  }, [n, t]);
  let i = ye(e);
  return { onChange: r, orderFor: (e) => (i?.columnId === e ? i.direction : void 0) };
}
function $c({ columns: e, orderFor: t, t: n }) {
  let r = (e, n, r = !1) =>
      (0, W.jsx)(
        H,
        {
          id: e,
          sortable: !0,
          defaultOrder: t(e),
          ...(r ? { numeric: !0, className: Q.num } : {}),
          ...Yc(Fc, e),
          children: n,
        },
        e,
      ),
    i = {
      changelist: r(`changelist`, n(`engines.table.changelist`)),
      status: (0, W.jsx)(H, { ...Yc(Fc, `status`), children: n(`engines.table.status`) }, `status`),
      size: r(`size`, n(`engines.table.size`), !0),
      usedInProjects: r(`usedInProjects`, n(`engines.table.usedInProjects`), !0),
    };
  return [r(`title`, n(`engines.table.name`)), ...e.map((e) => i[e])];
}
function el({ hideable: e, hidden: t, dropped: n, onToggle: r }) {
  let { t: i } = L(`unrealEngine`);
  return (0, W.jsx)(`div`, {
    className: Q.actions,
    children: (0, W.jsx)(Nc, {
      columns: e.map((e) => ({
        id: e,
        label: i(`engines.table.${e}`),
        testId: `${F.develop.toolsColumnOption}-${e}`,
      })),
      hiddenIds: t,
      droppedIds: n,
      droppedLabel: i(`table.notEnoughRoom`),
      onToggle: r,
      ariaLabel: i(`engines.table.columnsMenuAria`),
      testId: F.develop.toolsColumnsMenu,
    }),
  });
}
function tl({
  items: e,
  leadOffers: t = [],
  onInstallOffer: n,
  labelledBy: r,
  ariaLabel: i,
  ...a
}) {
  let { t: o, i18n: s } = L(`unrealEngine`),
    c = Ii(),
    { liveProjects: l } = oe(),
    u = (0, U.useMemo)(() => et(l), [l]),
    { buildColumns: d, hideable: f, columns: p, hiddenColumns: m, toggleColumn: h } = Zc(e),
    g = (0, U.useRef)(null),
    _ = Bc(g, Fc);
  Vc(g, Fc, `${p.join()}|${s.language}`);
  let { onChange: v, orderFor: y } = Qc(),
    b = (e) => ({
      variant: `installed`,
      item: e,
      lifecycle: c,
      usage: Pe(e, u),
      columns: p,
      buildColumns: d,
      ...a,
    });
  return (0, W.jsxs)(W.Fragment, {
    children: [
      (0, W.jsx)(`div`, {
        ref: g,
        className: t.length > 0 ? `${kc.columns} ${kc.withOffers}` : kc.columns,
        "data-testid": F.develop.installedToolsTable,
        children: (0, W.jsxs)(br, {
          className: `${Q.fixedTable} ${Q.twoLineRows}`,
          stickyHeader: !0,
          "aria-labelledby": r,
          "aria-label": r ? void 0 : i,
          onStateChange: v,
          children: [
            (0, W.jsx)(vr, {
              children: (0, W.jsxs)(dr, {
                children: [
                  $c({ columns: p, orderFor: y, t: o }),
                  (0, W.jsxs)(H, {
                    "data-col": `actions`,
                    noStretch: !0,
                    children: [
                      (0, W.jsx)(cr, { children: o(`engines.table.actionsAria`) }),
                      (0, W.jsx)(el, { hideable: f, hidden: m, dropped: _, onToggle: h }),
                    ],
                  }),
                ],
              }),
            }),
            (0, W.jsxs)(hr, {
              children: [
                t.map(({ id: e, item: t, copy: r }) =>
                  (0, W.jsx)(
                    vl,
                    { offerId: e, copy: r, ...b(t), onInstall: n ?? a.onInstall },
                    `offer-${e}`,
                  ),
                ),
                e.map((e) => (0, W.jsx)(vl, { ...b(e) }, e.id)),
              ],
            }),
          ],
        }),
      }),
      (0, W.jsx)(Xc, { lifecycle: c }),
    ],
  });
}
function nl({ items: e, labelledBy: t, ...n }) {
  let { t: r, i18n: i } = L(`unrealEngine`),
    a = Ii(),
    o = (0, U.useRef)(null);
  Bc(o, Ic), Vc(o, Ic, i.language);
  let s = (e) => Yc(Ic, e);
  return (0, W.jsxs)(W.Fragment, {
    children: [
      (0, W.jsx)(`div`, {
        ref: o,
        className: Ac.columns,
        "data-testid": F.develop.moreToolsTable,
        children: (0, W.jsxs)(br, {
          className: `${Q.fixedTable} ${Q.twoLineRows}`,
          stickyHeader: !0,
          "aria-labelledby": t,
          children: [
            (0, W.jsx)(vr, {
              children: (0, W.jsxs)(dr, {
                children: [
                  (0, W.jsx)(H, { ...s(`title`), children: r(`engines.table.name`) }),
                  (0, W.jsx)(H, { ...s(`description`), children: r(`engines.table.description`) }),
                  (0, W.jsx)(H, { ...s(`category`), children: r(`engines.table.category`) }),
                  (0, W.jsx)(H, {
                    "data-col": `actions`,
                    noStretch: !0,
                    children: (0, W.jsx)(cr, { children: r(`engines.table.actionsAria`) }),
                  }),
                ],
              }),
            }),
            (0, W.jsx)(hr, {
              children: e.map((e) =>
                (0, W.jsx)(
                  vl,
                  { variant: `discovery`, item: e, lifecycle: a, usage: null, columns: [], ...n },
                  e.id,
                ),
              ),
            }),
          ],
        }),
      }),
      (0, W.jsx)(Xc, { lifecycle: a }),
    ],
  });
}
function rl({ buildVersion: e, path: t }) {
  let n = (0, W.jsx)(z, {
    variant: `ui-sm`,
    color: `secondary`,
    as: `span`,
    truncate: !0,
    title: t ? void 0 : e,
    "data-testid": F.develop.engineBuildString,
    "data-build-version": e,
    children: (0, W.jsx)(M, { dir: `ltr`, children: e }),
  });
  return t
    ? (0, W.jsx)(pr, {
        content: (0, W.jsxs)(`span`, {
          className: kc.tooltipLines,
          children: [(0, W.jsx)(M, { dir: `ltr`, children: e }), t],
        }),
        placement: `top`,
        className: kc.localPath,
        children: n,
      })
    : n;
}
function il({
  variant: e,
  item: t,
  copy: n,
  unavailable: r,
  buildVersion: i,
  description: a,
  displayLocalPath: o,
}) {
  if (r) return (0, W.jsx)(Qo, { label: r, variant: `ui-sm` });
  if (e !== `installed`) return null;
  if (n)
    return (0, W.jsx)(z, {
      variant: `ui-sm`,
      color: `secondary`,
      as: `span`,
      truncate: !0,
      title: n.description,
      children: n.description,
    });
  let s = t.local ? (0, W.jsx)(M, { dir: `ltr`, children: o }) : null;
  return i
    ? (0, W.jsx)(rl, { buildVersion: i, path: s })
    : s
      ? (0, W.jsx)(pr, {
          content: s,
          placement: `top`,
          className: kc.localPath,
          children: (0, W.jsx)(z, {
            variant: `ui-sm`,
            color: `secondary`,
            as: `span`,
            truncate: !0,
            children: s,
          }),
        })
      : t.internal && t.build?.branch
        ? (0, W.jsx)(z, {
            variant: `ui-sm`,
            color: `secondary`,
            as: `span`,
            truncate: !0,
            title: t.build.branch,
            "data-testid": F.develop.engineBranchCell,
            "data-branch": t.build.branch,
            children: (0, W.jsx)(M, { dir: `ltr`, children: t.build.branch }),
          })
        : t.type !== `engine` && a
          ? (0, W.jsx)(z, {
              variant: `ui-sm`,
              color: `secondary`,
              as: `span`,
              truncate: !0,
              title: a,
              children: a,
            })
          : null;
}
function al({ item: e, presentation: t, failure: n, isService: r, t: i }) {
  return r
    ? null
    : t.isInstalling
      ? (0, W.jsxs)(`div`, {
          className: kc.statusProgress,
          children: [
            (0, W.jsx)(
              Cr,
              { value: t.progressPct ?? void 0, "aria-label": t.statusText },
              t.progressPhase,
            ),
            (0, W.jsx)(z, {
              variant: `body-md`,
              color: `secondary`,
              as: `span`,
              children: t.statusText,
            }),
          ],
        })
      : n
        ? (0, W.jsxs)(z, {
            variant: `body-md`,
            color: t.statusColor,
            as: `span`,
            title: n.message,
            "data-testid": F.develop.engineCardFailure,
            children: [t.statusText, ` `, (0, W.jsx)(cr, { children: n.message })],
          })
        : e.status === `update` || e.status === `resume`
          ? (0, W.jsx)(z, {
              variant: `body-md`,
              color: t.statusColor,
              as: `span`,
              children: i(
                e.status === `update`
                  ? `status.update`
                  : e.needsRepair
                    ? `status.needsRepair`
                    : `status.resume`,
              ),
            })
          : null;
}
var ol = (e) => (t) => {
  t.stopPropagation(), e();
};
function sl({ variant: e, actions: t, copy: n, offerId: r, lifecycle: i }) {
  let { item: a, trailing: o, storePicker: s, localDetails: c } = t,
    l = { variant: e, actions: t, copy: n, offerId: r };
  return (0, W.jsxs)(W.Fragment, {
    children: [
      o.kind !== `downloadControls` && (0, W.jsx)(ll, { ...l }),
      (0, W.jsx)(fl, { ...l }),
      s &&
        (0, W.jsx)(Ko, {
          isOpen: s.isOpen,
          onClose: s.close,
          productName: a.name,
          stores: s.stores,
          onOpenStore: i.openExternal,
        }),
      c && (0, W.jsx)(Oa, { item: a, isOpen: c.isOpen, onClose: c.close }),
    ],
  });
}
function cl({ actions: { item: e, primary: t, failure: n }, copy: r, offerId: i }) {
  let a = r !== void 0 && e.status === `not-installed`,
    o = a && !t.getsUeForLinux;
  return {
    label: o ? r.primaryLabel : t.label,
    offerLabel: o,
    variant: a ? `primary` : t.variant,
    testId: i ? F.develop.getStartedPrimary : n ? F.develop.engineCardRetry : void 0,
    hostCannotRun: t.unavailable !== void 0,
  };
}
function ll({ variant: e, actions: t, copy: n, offerId: r }) {
  let { primary: i, trailing: a } = t,
    o = cl({ actions: t, copy: n, offerId: r }),
    s = Xo(o.label),
    c = (0, U.useId)();
  return (0, W.jsx)(es, {
    hint: i.hint,
    children: (0, W.jsxs)(`span`, {
      className: Q.actionSlot,
      "data-no-card-click": !0,
      ref: s.ref,
      title: i.hint ? void 0 : s.title,
      ...ts(i.hint, c),
      children: [
        i.hint && (0, W.jsx)(`span`, { id: c, hidden: !0, children: i.hint }),
        i.configureInstall
          ? (0, W.jsx)(ul, { actions: t, look: o, offerId: r, configure: i.configureInstall })
          : (0, W.jsx)(dl, {
              actions: t,
              look: o,
              hintId: i.hint ? c : void 0,
              paired: e === `discovery` && a.kind === `secondary`,
            }),
      ],
    }),
  });
}
function ul({ actions: { item: e, primary: t }, look: n, offerId: r, configure: i }) {
  let { t: a } = L(`unrealEngine`);
  return (0, W.jsx)(at, {
    variant: n.variant,
    size: `sm`,
    labelTestId: r && F.develop.getStartedPrimary,
    disabled: n.hostCannotRun,
    onClick: ol(t.run),
    chevron: {
      ariaLabel: a(`card.configureInstallAria`, { name: e.name }),
      opens: `dialog`,
      testId: r && F.develop.getStartedConfigure,
      disabled: n.hostCannotRun,
      onClick: ol(i),
    },
    children: n.label,
  });
}
function dl({ actions: { primary: e }, look: t, hintId: n, paired: r }) {
  let { t: i } = L(`unrealEngine`);
  return (0, W.jsx)(B, {
    variant: t.variant,
    size: `sm`,
    className: r ? Ac.primaryFloor : void 0,
    ...is(t.testId),
    rightIcon: e.rightIcon,
    "aria-label": $i(i, e.ariaLabel, t.offerLabel ? t.label : void 0),
    "aria-describedby": n,
    disabled: e.busy || t.hostCannotRun,
    onClick: ol(e.run),
    children: (0, W.jsx)(rs, { label: t.label, reserve: e.reserve }),
  });
}
function fl({ variant: e, actions: t, copy: n, offerId: r }) {
  let { t: i } = L(`unrealEngine`),
    { item: a, trailing: o } = t;
  switch (o.kind) {
    case `menu`:
      return (0, W.jsx)(Mc, {
        items: o.items,
        onSelect: o.onSelect,
        ariaLabel: i(`card.optionsAria`, { name: a.name }),
      });
    case `downloadControls`:
      return (0, W.jsx)(pl, { controls: o });
    case `none`:
      return null;
    default:
      return (0, W.jsx)(ml, {
        variant: e,
        trailing: o,
        override: o.kind === `secondary` ? n?.secondaryLabel : void 0,
        offerId: o.kind === `secondary` ? r : void 0,
      });
  }
}
function pl({ controls: e }) {
  let { pause: t, cancel: n, disabled: r } = e;
  return (0, W.jsxs)(`div`, {
    className: kc.rowControls,
    children: [
      (0, W.jsx)(`button`, {
        type: `button`,
        className: kc.iconButton,
        onClick: ol(t.run),
        disabled: r || t.disabled,
        "aria-label": t.label,
        title: t.label,
        children: t.isPaused
          ? (0, W.jsx)(Xn, { width: 20, height: 20 })
          : (0, W.jsx)(Fn, { width: 16, height: 16 }),
      }),
      (0, W.jsx)(`button`, {
        type: `button`,
        className: kc.iconButton,
        onClick: ol(n.run),
        disabled: r,
        "aria-label": n.label,
        title: n.label,
        children: (0, W.jsx)(Qn, { width: 16, height: 16 }),
      }),
    ],
  });
}
function ml({ variant: e, trailing: t, override: n, offerId: r }) {
  let { t: i } = L(`unrealEngine`),
    a = n ?? t.label,
    o = Xo(a);
  return (0, W.jsx)(`span`, {
    className: Q.actionSlot,
    ref: o.ref,
    title: o.title,
    children: (0, W.jsx)(B, {
      variant: `outline`,
      size: `sm`,
      className: e === `discovery` && !t.rightIcon ? Ac.reserveGlyph : void 0,
      ...Gc(r, F.develop.getStartedSecondary),
      rightIcon: t.rightIcon,
      "aria-label": $i(i, t.ariaLabel, n),
      onClick: ol(t.run),
      children: a,
    }),
  });
}
function hl({
  item: e,
  columns: t,
  usage: n,
  status: r,
  isService: i,
  fmtBytes: a,
  t: o,
  language: s,
}) {
  let c = e.build?.changelist,
    l = {
      changelist: (0, W.jsx)(
        V,
        {
          ...Yc(Fc, `changelist`),
          children: c
            ? (0, W.jsx)(`span`, {
                className: kc.buildValue,
                "data-testid": F.develop.engineChangelistCell,
                "data-changelist": c,
                children: o(`card.changelist`, { changelist: String(c) }),
              })
            : Kc,
        },
        `changelist`,
      ),
      status: (0, W.jsx)(V, { ...Yc(Fc, `status`), children: r }, `status`),
      size: (0, W.jsx)(
        V,
        {
          ...Yc(Fc, `size`),
          numeric: !0,
          className: Q.num,
          children: !i && e.sizeBytes > 0 ? a(e.sizeBytes) : Kc,
        },
        `size`,
      ),
      usedInProjects: (0, W.jsx)(
        V,
        {
          ...Yc(Fc, `usedInProjects`),
          numeric: !0,
          className: Q.num,
          children: n === null ? Kc : vi(n, s),
        },
        `usedInProjects`,
      ),
    };
  return t.map((e) => l[e]);
}
function gl({ item: e, description: t, t: n }) {
  let r = d(e);
  return [
    (0, W.jsx)(
      V,
      {
        ...Yc(Ic, `description`),
        children: t ? (0, W.jsx)(`span`, { className: Q.desc, title: t, children: t }) : Kc,
      },
      `description`,
    ),
    (0, W.jsx)(
      V,
      {
        ...Yc(Ic, `category`),
        children: r
          ? (0, W.jsx)(`span`, {
              className: kc.buildValue,
              title: n(`engines.categories.${r}`),
              children: n(`engines.categories.${r}`),
            })
          : Kc,
      },
      `category`,
    ),
  ];
}
function _l({
  variant: e,
  item: t,
  copy: n,
  pendingUpdate: r,
  unavailable: i,
  buildVersion: a,
  description: o,
}) {
  let s = Gr(t.local?.path ?? ``),
    c = (t.prerelease && !t.previewName) || t.internal,
    l = (0, W.jsxs)(`span`, {
      className: kc.nameWithTag,
      children: [
        (0, W.jsx)(ls, {
          update: r,
          children: (0, W.jsx)(z, {
            variant: `ui-md`,
            color: `primary`,
            as: `span`,
            weight: `medium`,
            truncate: !0,
            children: n?.name ?? t.name,
          }),
        }),
        c && (0, W.jsx)(qo, { kind: t.kind, internal: t.internal }),
        t.local && (0, W.jsx)(Ea, { size: `sm` }),
      ],
    }),
    u = il({
      variant: e,
      item: t,
      copy: n,
      unavailable: i,
      buildVersion: a,
      description: o,
      displayLocalPath: s,
    }),
    d = t.logoUrl;
  return (0, W.jsxs)(`div`, {
    className: Q.titleCell,
    children: [
      (0, W.jsx)(`span`, {
        className: d ? Q.thumb : `${Q.thumb} ${Q.thumbChip}`,
        "aria-hidden": `true`,
        children: d
          ? (0, W.jsx)(`img`, { className: Q.thumbImg, src: d, alt: ``, draggable: !1 })
          : (0, W.jsx)(z, {
              variant: `body-sm`,
              color: `disabled`,
              as: `span`,
              weight: `bold`,
              children: t.short,
            }),
      }),
      u ? (0, W.jsxs)(`div`, { className: Q.textCaption, children: [l, u] }) : l,
    ],
  });
}
function vl({
  variant: e,
  item: t,
  copy: n,
  offerId: r,
  lifecycle: i,
  usage: a,
  columns: o,
  buildColumns: s = !1,
  onOpen: c,
  onInstall: l,
  onLaunch: u,
  onOpenModules: d,
  onOpenStoreProduct: f,
  ...p
}) {
  let { t: m, i18n: h } = L(`unrealEngine`),
    g = wr(),
    _ = Sa({
      item: t,
      lifecycle: i,
      onOpen: c,
      onInstall: l,
      onLaunch: u,
      onOpenModules: d,
      onOpenStoreProduct: f,
    }),
    { item: v, presentation: y, primary: b, pendingUpdate: x, failure: S, activate: C } = _,
    w = v.type === `service`,
    T = (e) => {
      let t = e.target;
      t.closest(`button`) || t.closest(`[data-no-card-click]`) || C();
    },
    E = n?.description ?? (v.descriptionKey ? m(v.descriptionKey) : ``);
  return (0, W.jsxs)(dr, {
    ...p,
    ...Gc(r, F.develop.getStartedRow),
    "data-offer": r,
    "data-item-id": v.id,
    className: Q.clickableRow,
    onClick: T,
    children: [
      (0, W.jsx)(V, {
        "data-col": `title`,
        children: (0, W.jsx)(_l, {
          variant: e,
          item: v,
          copy: n,
          pendingUpdate: x,
          unavailable: b.unavailable,
          buildVersion: s ? v.build?.version : void 0,
          description: E,
        }),
      }),
      e === `installed`
        ? hl({
            item: v,
            columns: o,
            usage: a,
            status: al({ item: v, presentation: y, failure: S, isService: w, t: m }),
            isService: w,
            fmtBytes: g,
            t: m,
            language: h.language,
          })
        : gl({ item: v, description: E, t: m }),
      (0, W.jsx)(jc, {
        children: (0, W.jsx)(sl, { variant: e, actions: _, copy: n, offerId: r, lifecycle: i }),
      }),
    ],
  });
}
var yl = {
    cardWrapper: `_0WJSnBIS`,
    card: `d-jFTBux`,
    content: `WXa5buPJ`,
    logo: `c4-zgJZC`,
    desc: `Wm2EW1eB`,
    actionRow: `Y7d33Dfa`,
  },
  bl = {
    layers: `sfWZmebn`,
    bleedFade: `XoXCQOPw`,
    bleed: `BGYUjihe`,
    thumb: `wizbaupi`,
    media: `_4FtfG5wn`,
    frame: `r--NPPex`,
    cover: `gexmdTpm`,
  },
  xl = 1500,
  Sl = 62,
  Cl = 33;
function wl(e, t, n) {
  let { naturalWidth: r, naturalHeight: i } = t;
  if (!t.complete || r === 0 || i === 0) return;
  let a = Math.max(Sl / r, Cl / i),
    o = r * a,
    s = i * a;
  (e.globalAlpha = n), e.drawImage(t, (Sl - o) / 2, (Cl - s) / 2, o, s), (e.globalAlpha = 1);
}
var Tl = { shown: -1, held: -1 },
  El = (e) => (t) => (t.shown === e ? t : { shown: e, held: t.shown });
function Dl({ posterUrl: e, frameUrls: t, playing: n }) {
  let r = (0, U.useRef)(null),
    i = (0, U.useRef)(null),
    a = (0, U.useRef)([]),
    [o, s] = (0, U.useState)(!1),
    [c, l] = (0, U.useState)(!1),
    [{ shown: u, held: d }, f] = (0, U.useState)(Tl),
    p = n ? u : -1,
    m = (0, U.useRef)(-1),
    h = (0, U.useRef)(-1);
  (0, U.useLayoutEffect)(() => {
    h.current = p;
  }, [p]),
    n && !o && s(!0);
  let g = (0, U.useCallback)((e) => (e < 0 ? i.current : a.current[e]), []);
  (0, U.useEffect)(() => {
    let e = r.current?.getContext(`2d`),
      t = g(p);
    if (!e || !t) return;
    let n = g(m.current),
      i = 0,
      a = performance.now(),
      o = (r) => {
        let s = Math.min(1, (r - a) / 400);
        n && n !== t && wl(e, n, 1),
          wl(e, t, n && n !== t ? s : 1),
          s < 1 ? (i = requestAnimationFrame(o)) : (m.current = p);
      };
    return (i = requestAnimationFrame(o)), () => cancelAnimationFrame(i);
  }, [p, g]),
    (0, U.useEffect)(() => {
      let e = a.current[0];
      if (!o || c || !e) return;
      let t = !1;
      return (
        (typeof e.decode == `function` ? e.decode() : Promise.resolve())
          .catch(() => void 0)
          .then(() => {
            t || (e.getBoundingClientRect(), l(!0));
          }),
        () => {
          t = !0;
        }
      );
    }, [o, c]),
    (0, U.useEffect)(() => {
      if (!n || !c || t.length === 0) return;
      f(El(0));
      let e = setInterval(() => {
        f((e) => El((e.shown + 1) % t.length)(e));
      }, xl);
      return () => clearInterval(e);
    }, [n, t.length, c]),
    (0, U.useEffect)(() => {
      if (d < 0) return;
      let e = setTimeout(() => f((e) => ({ ...e, held: -1 })), 400);
      return () => clearTimeout(e);
    }, [d]);
  let _ = !n && u < 0 && d < 0,
    v = (0, U.useCallback)(() => {
      let e = r.current?.getContext(`2d`),
        t = i.current;
      e && t && p === -1 && (wl(e, t, 1), (m.current = -1));
    }, [p]);
  return (0, W.jsxs)(`div`, {
    className: bl.layers,
    "aria-hidden": `true`,
    "data-playing": n || void 0,
    "data-resting": _ || void 0,
    children: [
      (0, W.jsx)(`div`, {
        className: bl.bleedFade,
        children: (0, W.jsx)(`canvas`, { ref: r, className: bl.bleed, width: Sl, height: Cl }),
      }),
      (0, W.jsxs)(`div`, {
        className: bl.thumb,
        children: [
          (0, W.jsx)(`img`, {
            ref: i,
            className: bl.media,
            src: e,
            alt: ``,
            draggable: !1,
            onLoad: v,
          }),
          o &&
            t.map((e, t) =>
              (0, W.jsx)(
                `img`,
                {
                  ref: (e) => {
                    a.current[t] = e;
                  },
                  className: `${bl.media} ${bl.frame}`,
                  "data-visible": t === u || void 0,
                  "data-held": t === d || void 0,
                  "data-frame": t,
                  src: e,
                  alt: ``,
                  draggable: !1,
                  decoding: `async`,
                  onLoad: (e) => {
                    let n = r.current?.getContext(`2d`);
                    n && t === h.current && (wl(n, e.currentTarget, 1), (m.current = t));
                  },
                },
                e,
              ),
            ),
          o &&
            (0, W.jsx)(`img`, {
              className: `${bl.media} ${bl.cover}`,
              "data-cover": !0,
              src: e,
              alt: ``,
              draggable: !1,
              onTransitionEnd: () => {
                n || f(Tl);
              },
            }),
        ],
      }),
    ],
  });
}
function Ol({
  item: e,
  onOpen: t,
  onInstall: n,
  onLaunch: r,
  onOpenModules: i,
  onOpenStoreProduct: a,
  ...o
}) {
  let s = Ii(),
    c = Sa({
      item: e,
      lifecycle: s,
      onOpen: t,
      onInstall: n,
      onLaunch: r,
      onOpenModules: i,
      onOpenStoreProduct: a,
    }),
    l = c.item.status === `not-installed`,
    u = l && !c.primary.getsUeForLinux;
  return (0, W.jsxs)(W.Fragment, {
    children: [
      (0, W.jsx)(kl, {
        ...o,
        activateLabel: o.secondaryLabel,
        onActivate: c.activate,
        children: (0, W.jsx)(as, {
          actions: c,
          size: `md`,
          primaryLabel: u ? o.primaryLabel : void 0,
          primaryLeftIcon: u ? o.primaryLeftIcon : void 0,
          primaryVariant: l ? `primary` : void 0,
          secondaryLabel: o.secondaryLabel,
          testIds: {
            primary: F.develop.getStartedPrimary,
            configure: F.develop.getStartedConfigure,
            secondary: F.develop.getStartedSecondary,
          },
        }),
      }),
      s.uninstallTarget &&
        (0, W.jsx)(wa, {
          version: s.uninstallTarget.version,
          dependentCount: 0,
          onConfirm: s.confirmUninstall,
          onClose: s.cancelUninstall,
        }),
    ],
  });
}
function kl({
  offerId: e,
  name: t,
  media: n,
  logoUrl: i,
  description: a,
  className: o,
  activateLabel: s,
  onActivate: c,
  children: l,
}) {
  let u = r(),
    d = (0, U.useId)(),
    f = (0, U.useId)(),
    [p, m] = (0, U.useState)(!1),
    [h, g] = (0, U.useState)(!1),
    _ = (p || h) && !u;
  return (0, W.jsx)(`div`, {
    className: o ? `${yl.cardWrapper} ${o}` : yl.cardWrapper,
    children: (0, W.jsxs)(`div`, {
      className: yl.card,
      role: `button`,
      tabIndex: 0,
      "aria-label": t,
      "data-testid": F.develop.getStartedCard,
      "data-offer": e,
      "aria-describedby": `${d} ${f}`,
      onClick: (e) => {
        let t = e.target;
        t.closest(`button`) || t.closest(`[data-no-card-click]`) || c();
      },
      onKeyDown: (e) => {
        e.target === e.currentTarget &&
          (e.key === `Enter` || e.key === ` `) &&
          (e.preventDefault(), c());
      },
      onPointerEnter: () => m(!0),
      onPointerLeave: () => m(!1),
      onFocus: (e) => {
        g(e.target.matches(`:focus-visible`));
      },
      onBlur: (e) => {
        e.currentTarget.contains(e.relatedTarget) || g(!1);
      },
      children: [
        (0, W.jsx)(Dl, { posterUrl: n.posterUrl, frameUrls: n.frameUrls, playing: _ }),
        (0, W.jsxs)(`div`, {
          className: yl.content,
          children: [
            (0, W.jsx)(`img`, { className: yl.logo, src: i, alt: t, draggable: !1 }),
            (0, W.jsx)(z, {
              id: d,
              variant: `paragraph-sm`,
              color: `secondary`,
              as: `p`,
              className: yl.desc,
              children: a,
            }),
            (0, W.jsx)(cr, { id: f, children: s }),
            l,
          ],
        }),
      ],
    }),
  });
}
var Al = { grid: `UnKA5I2F`, sideBySide: `f7q18Er2`, slotUefn: `_4iXcP6YJ`, slotUe: `CPA4Tk2P` };
function jl({ offers: e, sideBySide: t, uefnSlot: n = e.some((e) => e.id === `uefn`), ...r }) {
  return (0, W.jsx)(`div`, {
    "data-testid": F.develop.getStarted,
    children: (0, W.jsx)(`div`, {
      className: `${Al.grid} ${t ? Al.sideBySide : ``}`,
      "data-layout": t ? `row` : `stack`,
      children: e.map(({ id: e, item: t, copy: i }) => {
        let a = {
          ...i,
          offerId: e,
          media: le[e],
          logoUrl: ue[e],
          primaryLeftIcon: e === `ue` ? (0, W.jsx)(Wn, { width: 16, height: 16 }) : void 0,
          className: e === `uefn` ? Al.slotUefn : n ? Al.slotUe : void 0,
        };
        return (0, W.jsx)(Ol, { ...a, ...r, item: t }, e);
      }),
    }),
  });
}
function Ml(e) {
  let t = E(),
    n = ae();
  l(`surface:develop:ready:installed`, n);
  let r = Re(`develop-engines`, t && n);
  return we(`develop`, r), r ? (0, W.jsx)(Nl, { ...e }) : (0, W.jsx)(p, {});
}
function Nl({ onOpenItem: e, onOpenStoreProduct: t }) {
  let { t: n } = L(`unrealEngine`),
    r = wr(),
    i = re();
  Pi();
  let a = js({ surface: `tools_grid`, onOpenDetails: e, onOpenStoreProduct: t }),
    o = (e, t) => a.startInstall(e, t, `get_started`),
    s = Sc({ onOpenDetails: e }),
    c = i.items,
    {
      installedPending: l,
      installedIsEmptyState: u,
      visibleOffers: d,
      uefnOffered: f,
      availableTools: p,
      top: m,
    } = yc(i),
    h = i.viewMode === `list`,
    g =
      !u && i.installedCount > 0 && i.totalInstalledBytes > 0
        ? (0, W.jsx)(`span`, {
            className: Z.installedFootprint,
            children: n(`engines.footprint`, { size: r(i.totalInstalledBytes) }),
          })
        : void 0,
    _ = (0, U.useId)(),
    v = (0, U.useId)(),
    y = [...p, ...i.discoveryServices],
    b = (e) => {},
    x = (0, U.useRef)(null),
    { containerWidth: S } = Ce(x),
    C = us(S),
    w =
      d.length > 0 &&
      (0, W.jsx)(jl, {
        offers: d,
        uefnSlot: f,
        sideBySide: Se(C),
        onOpen: e,
        onInstall: o,
        onLaunch: b,
        onOpenModules: s.openModules,
        onOpenStoreProduct: t,
      }),
    T = (0, U.useRef)(null);
  ui(T, `develop:engines`, { ready: S > 0 });
  let E = (n, r) =>
    r.length > 0
      ? (0, W.jsxs)(`section`, {
          className: Z.section,
          children: [
            (0, W.jsx)(`div`, {
              className: Z.installedHeading,
              children: (0, W.jsx)(sc, { className: Z.installedHeadingTitle, children: n }),
            }),
            (0, W.jsx)(`div`, {
              className: Z.grid,
              style: { gridTemplateColumns: `repeat(${C}, minmax(0, 1fr))`, gap: `16px` },
              children: r.map((n) =>
                (0, W.jsx)(
                  ds,
                  {
                    item: n,
                    onOpen: e,
                    onInstall: a.startInstall,
                    onLaunch: b,
                    onOpenModules: s.openModules,
                    onOpenStoreProduct: t,
                  },
                  n.id,
                ),
              ),
            }),
          ],
        })
      : null;
  return (0, W.jsxs)(`div`, {
    className: Z.surface,
    children: [
      (0, W.jsx)(`div`, {
        ref: T,
        className: Z.scrollArea,
        "data-testid": F.develop.enginesScroll,
        children: (0, W.jsx)(`div`, {
          ref: x,
          className: Z.gridArea,
          children: h
            ? (0, W.jsxs)(W.Fragment, {
                children: [
                  u
                    ? m === `cards`
                      ? (0, W.jsx)(`section`, {
                          className: Z.section,
                          children: (0, W.jsx)(tl, {
                            items: [],
                            leadOffers: d,
                            onOpen: e,
                            onInstall: a.startInstall,
                            onInstallOffer: o,
                            onOpenModules: s.openModules,
                            onOpenStoreProduct: t,
                            onLaunch: b,
                            ariaLabel: n(`engines.title`),
                          }),
                        })
                      : m === `noMatches` &&
                        (0, W.jsx)(`section`, {
                          className: Z.section,
                          children: (0, W.jsx)(`p`, {
                            className: Z.empty,
                            children: n(`engines.empty`),
                          }),
                        })
                    : l
                      ? null
                      : (0, W.jsxs)(`section`, {
                          className: Z.section,
                          children: [
                            (0, W.jsxs)(`div`, {
                              className: Z.installedHeading,
                              children: [
                                (0, W.jsx)(sc, {
                                  id: _,
                                  className: Z.installedHeadingTitle,
                                  children: n(`engines.sectionInstalled`),
                                }),
                                g,
                              ],
                            }),
                            c.length === 0
                              ? (0, W.jsx)(`p`, {
                                  className: Z.empty,
                                  children: n(`engines.empty`),
                                })
                              : (0, W.jsx)(tl, {
                                  items: c,
                                  onOpen: e,
                                  onInstall: a.startInstall,
                                  onOpenModules: s.openModules,
                                  onOpenStoreProduct: t,
                                  onLaunch: b,
                                  labelledBy: _,
                                }),
                          ],
                        }),
                  y.length > 0 &&
                    (0, W.jsxs)(`section`, {
                      className: Z.section,
                      children: [
                        (0, W.jsx)(`div`, {
                          className: Z.installedHeading,
                          children: (0, W.jsx)(sc, {
                            id: v,
                            className: Z.installedHeadingTitle,
                            children: n(`engines.sectionToolsAndServices`),
                          }),
                        }),
                        (0, W.jsx)(nl, {
                          items: y,
                          onOpen: e,
                          onInstall: a.startInstall,
                          onOpenModules: s.openModules,
                          onOpenStoreProduct: t,
                          onLaunch: b,
                          labelledBy: v,
                        }),
                      ],
                    }),
                ],
              })
            : (0, W.jsxs)(W.Fragment, {
                children: [
                  u
                    ? m === `cards`
                      ? (0, W.jsx)(`section`, { className: Z.section, children: w })
                      : m === `noMatches` &&
                        (0, W.jsx)(`section`, {
                          className: Z.section,
                          children: (0, W.jsx)(`p`, {
                            className: Z.empty,
                            children: n(`engines.empty`),
                          }),
                        })
                    : l
                      ? null
                      : (0, W.jsxs)(`section`, {
                          className: Z.section,
                          children: [
                            (0, W.jsxs)(`div`, {
                              className: Z.installedHeading,
                              children: [
                                (0, W.jsx)(sc, {
                                  className: Z.installedHeadingTitle,
                                  children: n(`engines.sectionInstalled`),
                                }),
                                g,
                              ],
                            }),
                            c.length === 0
                              ? (0, W.jsx)(`p`, {
                                  className: Z.empty,
                                  children: n(`engines.empty`),
                                })
                              : (0, W.jsx)(`div`, {
                                  className: Z.grid,
                                  style: {
                                    gridTemplateColumns: `repeat(${C}, minmax(0, 1fr))`,
                                    gap: `16px`,
                                  },
                                  children: c.map((n) =>
                                    (0, W.jsx)(
                                      ds,
                                      {
                                        item: n,
                                        onOpen: e,
                                        onInstall: a.startInstall,
                                        onLaunch: b,
                                        onOpenModules: s.openModules,
                                        onOpenStoreProduct: t,
                                      },
                                      n.id,
                                    ),
                                  ),
                                }),
                          ],
                        }),
                  E(n(`engines.sectionTools`), p),
                  E(n(`engines.sectionServices`), i.discoveryServices),
                ],
              }),
        }),
      }),
      a.dialogs,
      s.dialogs,
      (0, W.jsx)(Oc, {
        isOpen: i.isFilterPanelOpen,
        onClose: () => i.setFilterPanelOpen(!1),
        filters: i.filters,
        onToggle: i.toggleFilter,
        activeFilterCount: i.activeFilterCount,
        onReset: i.reset,
        versionOptions: i.versionOptions,
      }),
    ],
  });
}
var Pl = `/assets/fab-key-art.webp`,
  $ = {
    surface: `iL9t4RH7`,
    scrollArea: `CLXQFMhO ZTxQNQTI MElDGyMm BDLuQZWJ`,
    content: `FH-NN6cQ`,
    samples: `_2cdcFBRt`,
    text: `LyU3e4tN`,
    copy: `dXyzwYRe`,
    eyebrow: `U2hvBcn2`,
    title: `M6v8rbT4`,
    description: `_2iEnSu7d`,
    art: `Tq4wkqHC`,
    frame: `Xk6VNboc`,
    image: `k6HNg1Xj`,
    glowBox: `xyGPTcmz`,
    glowAnchor: `_5SrjG-iB`,
    glow: `FWs2L2o4`,
  },
  Fl = `https://www.fab.com/sellers/Epic%20Games`;
function Il({ onOpenExternal: e }) {
  let { t } = L(`unrealEngine`),
    n = t(`learn.samples.action`),
    r = () => e(Fl);
  return (0, W.jsx)(`div`, {
    className: $.surface,
    children: (0, W.jsx)(`div`, {
      className: $.scrollArea,
      "data-testid": F.develop.learnScroll,
      children: (0, W.jsx)(`div`, {
        className: $.content,
        children: (0, W.jsxs)(`section`, {
          className: $.samples,
          "aria-labelledby": `learn-samples-heading`,
          "data-testid": F.develop.learnSamplesCard,
          children: [
            (0, W.jsxs)(`div`, {
              className: $.text,
              children: [
                (0, W.jsxs)(`div`, {
                  className: $.copy,
                  children: [
                    (0, W.jsx)(`p`, { className: $.eyebrow, children: t(`learn.samples.eyebrow`) }),
                    (0, W.jsx)(`h2`, {
                      id: `learn-samples-heading`,
                      className: $.title,
                      children: t(`learn.samples.heading`),
                    }),
                    (0, W.jsx)(`p`, {
                      className: $.description,
                      children: t(`learn.samples.description`),
                    }),
                  ],
                }),
                (0, W.jsx)(B, {
                  variant: `primary`,
                  size: `md`,
                  onClick: r,
                  rightIcon: (0, W.jsx)(Ln, { width: 16, height: 16, "aria-hidden": !0 }),
                  "aria-label": t(`learn.externalAria`, { name: n }),
                  "data-testid": F.develop.learnFindSamples,
                  children: n,
                }),
              ],
            }),
            (0, W.jsxs)(`button`, {
              type: `button`,
              className: $.art,
              onClick: r,
              tabIndex: -1,
              "aria-hidden": `true`,
              "data-testid": F.develop.learnArtLink,
              children: [
                (0, W.jsx)(`span`, {
                  className: $.glowBox,
                  children: (0, W.jsx)(`span`, {
                    className: $.glowAnchor,
                    children: (0, W.jsx)(`img`, { className: $.glow, src: Pl, alt: `` }),
                  }),
                }),
                (0, W.jsx)(`span`, {
                  className: $.frame,
                  children: (0, W.jsx)(`img`, { className: $.image, src: Pl, alt: `` }),
                }),
              ],
            }),
          ],
        }),
      }),
    }),
  });
}
function Ll(e) {
  return e.tags.filter((e) => e.categoryId !== null);
}
function Rl(e) {
  return e.tags.filter((e) => e.categoryId === null);
}
function zl(e) {
  if (!e.originUrl || !e.url) return null;
  try {
    return new URL(e.url, e.originUrl).toString();
  } catch {
    return null;
  }
}
var Bl = `auto_image`;
function Vl(e, t = 1200) {
  let n;
  try {
    n = new URL(e);
  } catch {
    return e;
  }
  if (n.pathname.includes(Bl)) return e;
  let r = n.pathname.split(`/`).filter(Boolean),
    i = r.pop();
  return !i || r.length === 0
    ? e
    : ((n.pathname = [...r, `resize=width:${t}`, `quality=value:90`, Bl, i].join(`/`)),
      n.searchParams.set(`width`, String(t)),
      n.toString());
}
var Hl = {
    blog: `news`,
    events: `event`,
    community: `community`,
    "tech-blog": `techBlog`,
    learning: `learning`,
    "developer-interviews": `interview`,
    interviews: `interview`,
    spotlights: `spotlight`,
  },
  Ul = {
    architecture: `architecture`,
    "automotive-transportation": `automotiveTransportation`,
    animation: `animation`,
    "broadcast-live-events": `broadcastLiveEvents`,
    "film-television": `filmTelevision`,
    games: `games`,
    simulation: `simulation`,
    "more-uses": `moreUses`,
  };
function Wl(e) {
  return e.length >= 4 ? (e[0] ?? null) : null;
}
function Gl(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t = (t * 31 + e.charCodeAt(n)) % 1e5;
  return t % 6;
}
function Kl(e) {
  let t = new Map(Ll(e).map((e) => [e.categoryId ?? ``, e.label])),
    n = [],
    r = [];
  for (let i of e.categories) {
    let e = Hl[i];
    e ? n.includes(e) || n.push(e) : r.push(t.get(i) ?? i);
  }
  return { categories: n, unmapped: r };
}
function ql(e) {
  let t = [],
    n = [];
  for (let r of Rl(e)) {
    let e = Ul[r.tagId];
    e ? t.includes(e) || t.push(e) : n.push(r);
  }
  return { useTags: t, topics: n };
}
function Jl(e, t) {
  let { categories: n, unmapped: r } = Kl(e),
    { useTags: i, topics: a } = ql(e),
    o = e.image;
  return {
    id: e.id,
    variant: t,
    title: e.title,
    excerpt: e.description ?? ``,
    dateIso: e.activeDate,
    categories: n,
    unmappedCategories: r,
    useTags: i,
    topics: a,
    pinned: e.sticky,
    imageVariant: Gl(e.id),
    coverSrc: (e) => (o ? Vl(o.url, e) : null),
    href: zl(e),
    isForumPost: e.origin === `forum`,
  };
}
function Yl(e) {
  let t = e.length >= 4;
  return e.map((e, n) => Jl(e, t && n === 0 ? `featured` : `card`));
}
var Xl = { all: [`ueNewsFeed`], page: (e, t) => [`ueNewsFeed`, e, t] },
  Zl = 9e5,
  Ql = 36e5,
  $l = { items: [], total: 0, source: `live`, unavailable: !0 };
function eu(e) {
  let { i18n: t } = L();
  return Kt({
    queryKey: Xl.page(t.language, e),
    queryFn: async () => {
      let t = await kr.getUeNewsFeed(e);
      return t.status === `error`
        ? (P(`warn`, `Engines.NewsFeedLoadFailed`, `read failed; the feed will be empty`, {
            ...Gt(t.error),
            context: { err: Wt(t.error) },
          }),
          $l)
        : t.data;
    },
    staleTime: Zl,
    gcTime: Ql,
    retry: !1,
    networkMode: `offlineFirst`,
  });
}
var tu = 100;
function nu() {
  let e = eu((0, U.useMemo)(() => ({ limit: tu }), [])),
    t = (0, U.useMemo)(() => Yl(e.data?.items ?? []), [e.data]);
  return {
    items: t,
    hero: Wl(t),
    isLoading: e.isLoading,
    source: e.data?.source ?? null,
    isUnavailable: e.data?.unavailable ?? !1,
  };
}
var ru = {
    coverPills: `zw9izmPb`,
    text: `RnwszXcH`,
    title: `qbCNkZ7w`,
    excerpt: `wTXdW1Ip`,
    variant0: `_8qhQK8es`,
    variant1: `rut0qfEl`,
    variant2: `Du-woRfq`,
    variant3: `qEareYtU`,
    variant4: `Bjn-2Uh7`,
    variant5: `_3FngoXb6`,
  },
  iu = { img: `_3yknFtft` };
function au({ item: e, width: t }) {
  let [n, r] = (0, U.useState)(!1),
    i = e.coverSrc(t);
  return n || !i
    ? null
    : (0, W.jsx)(`img`, {
        className: iu.img,
        src: i,
        alt: ``,
        loading: `lazy`,
        onError: () => r(!0),
      });
}
var ou = { pills: `_1FfRYYof`, pill: `SAqfjVGU`, star: `MRORJNrj` };
function su({ tags: e, pinned: t }) {
  let { t: n } = L(`unrealEngine`);
  return (0, W.jsxs)(`div`, {
    className: ou.pills,
    children: [
      t &&
        (0, W.jsxs)(`span`, {
          className: ou.pill,
          children: [
            (0, W.jsx)(`span`, { className: ou.star, "aria-hidden": `true`, children: `★` }),
            n(`news.featuredLabel`),
          ],
        }),
      e.map((e) => (0, W.jsx)(`span`, { className: ou.pill, children: n(`news.tags.${e}`) }, e)),
    ],
  });
}
var cu = { card: `ZWNVNbOL`, thumb: `yDNYfnhv`, scrim: `rjZbxUMR`, overlay: `-ZCxLbh0` };
function lu({ item: e, onOpen: t }) {
  let { i18n: n } = L();
  return (0, W.jsxs)(`button`, {
    type: `button`,
    className: cu.card,
    onClick: () => t(),
    "data-testid": `news-card-${e.id}`,
    children: [
      (0, W.jsxs)(`span`, {
        className: `${cu.thumb} ${ru[`variant${e.imageVariant}`]}`,
        children: [
          (0, W.jsx)(au, { item: e }),
          (0, W.jsx)(`span`, {
            className: ru.coverPills,
            children: (0, W.jsx)(su, { tags: e.categories, pinned: e.pinned }),
          }),
        ],
      }),
      (0, W.jsxs)(`span`, {
        className: ru.text,
        children: [
          (0, W.jsx)(z, {
            variant: `eyebrow`,
            color: `secondary`,
            as: `span`,
            truncate: !0,
            children: pi(e.dateIso, n.language, { timeZone: `UTC` }),
          }),
          (0, W.jsx)(z, {
            variant: `heading-sm`,
            color: `primary`,
            as: `h3`,
            className: ru.title,
            children: e.title,
          }),
          (0, W.jsx)(z, {
            variant: `body-md`,
            color: `secondary`,
            as: `p`,
            className: ru.excerpt,
            children: e.excerpt,
          }),
        ],
      }),
    ],
  });
}
var uu = {
  featured: `tkQjc36F`,
  cover: `_9U8GixCX`,
  coverPills: `FWrovmh-`,
  variant0: `Al2f6j71`,
  variant1: `oDuLn-C-`,
  variant2: `dQ5e9mST`,
  variant3: `_2s3iYPhQ`,
  variant4: `T-38UHWi`,
  variant5: `QKregOYl`,
  body: `o52PDU8s`,
  date: `f4VkLpv6`,
  title: `_7AoNQc7U`,
  excerpt: `_7aVsydfR`,
  actions: `yR2o5UQm`,
};
function du({ item: e, onOpen: t }) {
  let { t: n, i18n: r } = L(`unrealEngine`);
  return (0, W.jsxs)(`div`, {
    className: uu.featured,
    role: `button`,
    tabIndex: 0,
    "aria-label": e.title,
    onClick: (e) => {
      e.target.closest(`button`) || t();
    },
    onKeyDown: (e) => {
      (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), t());
    },
    "data-testid": `news-featured-${e.id}`,
    children: [
      (0, W.jsxs)(`div`, {
        className: `${uu.cover} ${uu[`variant${e.imageVariant}`]}`,
        children: [
          (0, W.jsx)(au, { item: e, width: 1600 }),
          (0, W.jsx)(`div`, {
            className: uu.coverPills,
            children: (0, W.jsx)(su, { tags: e.categories, pinned: e.pinned }),
          }),
        ],
      }),
      (0, W.jsxs)(`div`, {
        className: uu.body,
        children: [
          (0, W.jsx)(z, {
            variant: `body-sm`,
            color: `secondary`,
            as: `span`,
            className: uu.date,
            children: pi(e.dateIso, r.language, { timeZone: `UTC` }),
          }),
          (0, W.jsx)(z, {
            variant: `display-sm`,
            weight: `bold`,
            color: `primary`,
            as: `h2`,
            className: uu.title,
            children: e.title,
          }),
          (0, W.jsx)(z, {
            variant: `body-md`,
            color: `secondary`,
            as: `p`,
            className: uu.excerpt,
            children: e.excerpt,
          }),
          (0, W.jsx)(`div`, {
            className: uu.actions,
            children: (0, W.jsx)(B, {
              variant: `primary`,
              size: `md`,
              onClick: () => t(),
              children: n(`news.readMore`),
            }),
          }),
        ],
      }),
    ],
  });
}
var fu = {
  pagination: `LNO8U9XE`,
  page: `_4RwSJpya`,
  arrow: `XEXhOSDz`,
  pageActive: `is6xBV2I`,
  ellipsis: `_1Ac8nzSF`,
};
function pu(e, t) {
  if (t <= 7) return Array.from({ length: t }, (e, t) => t + 1);
  let n = [1],
    r = Math.max(2, e - 1),
    i = Math.min(t - 1, e + 1);
  r > 2 && n.push(`…`);
  for (let e = r; e <= i; e++) n.push(e);
  return i < t - 1 && n.push(`…`), n.push(t), n;
}
function mu({ page: e, pageCount: t, onPage: n, label: r, prevAria: i, nextAria: a, pageAria: o }) {
  return t <= 1
    ? null
    : (0, W.jsxs)(`nav`, {
        className: fu.pagination,
        "aria-label": r,
        children: [
          (0, W.jsx)(`button`, {
            type: `button`,
            className: fu.arrow,
            onClick: () => n(e - 1),
            disabled: e === 1,
            "aria-label": i,
            children: (0, W.jsx)(Vn, { width: 18, height: 18 }),
          }),
          pu(e, t).map((t, r) =>
            t === `…`
              ? (0, W.jsx)(
                  `span`,
                  { className: fu.ellipsis, "aria-hidden": `true`, children: `…` },
                  `gap-${r}`,
                )
              : (0, W.jsx)(
                  `button`,
                  {
                    type: `button`,
                    className: `${fu.page} ${t === e ? fu.pageActive : ``}`,
                    onClick: () => n(t),
                    "aria-label": o(t),
                    "aria-current": t === e ? `page` : void 0,
                    children: t,
                  },
                  t,
                ),
          ),
          (0, W.jsx)(`button`, {
            type: `button`,
            className: fu.arrow,
            onClick: () => n(e + 1),
            disabled: e === t,
            "aria-label": a,
            children: (0, W.jsx)(zn, { width: 18, height: 18 }),
          }),
        ],
      });
}
function hu({ page: e, pageCount: t, onPage: n }) {
  let { t: r } = L(`unrealEngine`);
  return (0, W.jsx)(mu, {
    page: e,
    pageCount: t,
    onPage: n,
    label: r(`news.title`),
    prevAria: r(`news.pagination.prevAria`),
    nextAria: r(`news.pagination.nextAria`),
    pageAria: (e) => r(`news.pagination.pageAria`, { page: e }),
  });
}
var gu = {
  surface: `HEP-VHo9`,
  scrollArea: `k2HRIMzJ ZTxQNQTI MElDGyMm BDLuQZWJ`,
  content: `xq9tW44K`,
  feed: `opcPp52K`,
  grid: `pfaJa38e`,
  empty: `yqfUwePx`,
};
function _u(e) {
  return e ? (e < 640 ? 1 : e < 1e3 ? 2 : 3) : 3;
}
var vu = 9;
function yu({ onOpenArticle: e }) {
  let { t } = L(`unrealEngine`),
    n = rt((e) => e.category),
    r = rt((e) => e.selectedTags),
    i = rt((e) => e.page),
    a = rt((e) => e.setPage),
    o = (t) => {
      t.href && e(t.href);
    },
    s = (0, U.useRef)(null),
    { containerWidth: c } = Ce(s),
    l = _u(c),
    { items: u, hero: d, isLoading: f } = nu(),
    p = n === `all` && r.length === 0,
    m = (0, U.useMemo)(
      () =>
        u.filter(
          (e) =>
            !(
              (n !== `all` && !e.categories.includes(n)) ||
              (r.length > 0 && !r.some((t) => e.useTags.includes(t))) ||
              (p && e.id === d?.id)
            ),
        ),
      [u, n, r, p, d?.id],
    ),
    h = Math.max(1, Math.ceil(m.length / vu)),
    g = Math.min(i, h),
    _ = m.slice((g - 1) * vu, g * vu),
    v = (0, U.useRef)(null);
  return (
    ui(v, `develop:news`, { ready: c > 0 && !f }),
    (0, W.jsx)(`div`, {
      className: gu.surface,
      children: (0, W.jsx)(`div`, {
        ref: v,
        className: gu.scrollArea,
        "data-testid": F.develop.newsScroll,
        children: (0, W.jsx)(`div`, {
          ref: s,
          className: gu.content,
          children: (0, W.jsxs)(`div`, {
            className: gu.feed,
            children: [
              p && d && (0, W.jsx)(du, { item: d, onOpen: () => o(d) }),
              f
                ? null
                : _.length === 0
                  ? (0, W.jsx)(`p`, { className: gu.empty, children: t(`news.empty`) })
                  : (0, W.jsx)(`div`, {
                      className: gu.grid,
                      style: { gridTemplateColumns: `repeat(${l}, minmax(0, 1fr))`, gap: `16px` },
                      children: _.map((e) => (0, W.jsx)(lu, { item: e, onOpen: () => o(e) }, e.id)),
                    }),
              (0, W.jsx)(hu, { page: g, pageCount: h, onPage: a }),
            ],
          }),
        }),
      }),
    })
  );
}
var bu = { body: `Xxi8yXZ6`, list: `EZG-oljV`, rowText: `_4gpKidlK`, empty: `T7N3qOkE` },
  xu = { all: [`ueLaunchEngines`] };
function Su({ project: e, onConfirm: t, onClose: n, onOpenTools: r }) {
  let { t: i } = L([`unrealEngine`, `common`]),
    {
      data: a,
      isLoading: o,
      isError: s,
      refetch: c,
    } = Kt({ queryKey: xu.all, queryFn: () => N(`list_ue_launch_engines`), enabled: e !== null }),
    [l, u] = (0, U.useState)(null),
    d = a?.[0]?.path ?? null,
    f = e?.id;
  if (
    ((0, U.useEffect)(() => {
      f && u(d);
    }, [f, d]),
    !e)
  )
    return null;
  let p = !o && !s && (a?.length ?? 0) === 0,
    m = s ? null : l;
  return (0, W.jsx)(fr, {
    isOpen: !0,
    onClose: n,
    title: i(`projects.openWith.title`, { name: e.name }),
    "data-testid": F.develop.projectOpenWithDialog,
    variant: `v2`,
    size: `w472`,
    footer: (0, W.jsxs)(gr, {
      children: [
        (0, W.jsx)(B, {
          variant: `ghost`,
          type: `button`,
          onClick: n,
          "data-testid": F.develop.projectOpenWithCancel,
          children: i(`projects.openWith.cancel`),
        }),
        (0, W.jsx)(B, {
          variant: `primary`,
          type: `button`,
          disabled: !m,
          onClick: () => {
            m && (t(e, m), n());
          },
          "data-testid": F.develop.projectOpenWithConfirm,
          children: i(`projects.openWith.open`),
        }),
      ],
    }),
    children: (0, W.jsxs)(`div`, {
      className: bu.body,
      children: [
        (0, W.jsx)(z, {
          variant: `body-md`,
          color: `secondary`,
          as: `p`,
          children: i(`projects.openWith.body`),
        }),
        s
          ? (0, W.jsxs)(`div`, {
              className: bu.empty,
              "data-testid": F.develop.projectOpenWithError,
              children: [
                (0, W.jsx)(z, {
                  variant: `body-md`,
                  color: `primary`,
                  as: `p`,
                  children: i(`projects.openWith.loadFailed`),
                }),
                (0, W.jsx)(B, {
                  variant: `secondary`,
                  size: `sm`,
                  type: `button`,
                  onClick: () => void c(),
                  "data-testid": F.develop.projectOpenWithRetry,
                  children: i(`common:actions.retry`),
                }),
              ],
            })
          : p
            ? (0, W.jsxs)(`div`, {
                className: bu.empty,
                "data-testid": F.develop.projectOpenWithEmpty,
                children: [
                  (0, W.jsx)(z, {
                    variant: `body-md`,
                    color: `primary`,
                    as: `p`,
                    children: i(`projects.openWith.empty`),
                  }),
                  (0, W.jsx)(B, {
                    variant: `secondary`,
                    size: `sm`,
                    type: `button`,
                    onClick: () => {
                      n(), r();
                    },
                    children: i(`projects.openWith.goToTools`),
                  }),
                ],
              })
            : (0, W.jsx)(`div`, {
                className: bu.list,
                role: `radiogroup`,
                "aria-label": i(`projects.openWith.listLabel`),
                children: a?.map((e) =>
                  (0, W.jsx)(
                    Cu,
                    { engine: e, checked: l === e.path, onPick: () => u(e.path) },
                    e.path,
                  ),
                ),
              }),
        !p &&
          !s &&
          (0, W.jsx)(z, {
            variant: `body-sm`,
            color: `secondary`,
            as: `p`,
            children: i(`projects.openWith.installHint`),
          }),
      ],
    }),
  });
}
function Cu({ engine: e, checked: t, onPick: n }) {
  let { t: r } = L(`unrealEngine`),
    i = Gr(e.path),
    a =
      e.identity.type === `named`
        ? e.identity.identifier
        : r(`projects.openWith.engine`, { version: e.version });
  return (0, W.jsxs)(`label`, {
    className: C.radioLabel,
    "data-testid": F.develop.projectOpenWithEngine,
    "data-engine-path": e.path,
    children: [
      (0, W.jsx)(`input`, {
        type: `radio`,
        name: `open-with-engine`,
        className: C.radio,
        checked: t,
        onChange: n,
      }),
      (0, W.jsxs)(`span`, {
        className: bu.rowText,
        children: [
          (0, W.jsxs)(z, {
            variant: `body-md`,
            color: `primary`,
            as: `span`,
            truncate: !0,
            children: [
              a,
              e.custom &&
                (0, W.jsx)(z, {
                  variant: `body-sm`,
                  color: `secondary`,
                  as: `span`,
                  children: ` · ${r(`projects.openWith.custom`)}`,
                }),
            ],
          }),
          (0, W.jsx)(z, {
            variant: `body-sm`,
            color: `secondary`,
            as: `span`,
            truncate: !0,
            title: i,
            children: i,
          }),
        ],
      }),
    ],
  });
}
var wu = { kind: `installed` },
  Tu = { kind: `installing` },
  Eu = { kind: `missing` },
  Du = { kind: `unknown` };
function Ou(e) {
  return e.kind === `installable` || e.kind === `installing` || e.kind === `missing`;
}
var ku;
function Au() {
  let { versions: e, isLoading: t } = u(),
    n = x(e),
    r = Ht(),
    i = (0, U.useMemo)(() => {
      let e = new Map();
      for (let t of n)
        t.appId &&
          t.identity?.type === `numbered` &&
          j(t.hostPlatforms, r) &&
          e.set(t.identity.majorMinor, t);
      return e;
    }, [n, r]),
    a = Yt(),
    o = n
      .filter((e) => e.appId && (e.status === `ok` || e.status === `update`))
      .map((e) => e.id)
      .sort()
      .join(`,`);
  return (
    (0, U.useEffect)(() => {
      t || (ku !== void 0 && ku !== o && a.invalidateQueries({ queryKey: A.all }), (ku = o));
    }, [o, t, a]),
    (0, U.useCallback)(
      (e) => {
        if (e.engineUnknown) return Du;
        if (!e.engineMissing) return wu;
        let t = e.engineIdentity,
          n = t?.type === `numbered` ? i.get(t.majorMinor) : void 0;
        if (!n) return Eu;
        switch (n.status) {
          case `ok`:
          case `update`:
            return wu;
          case `installing`:
            return Tu;
          default:
            return { kind: `installable`, engineId: n.id };
        }
      },
      [i],
    )
  );
}
var ju = 5e3;
function Mu(e) {
  let t = Yt(),
    n = (0, U.useRef)(e);
  (0, U.useEffect)(() => {
    n.current = e;
  }, [e]),
    (0, U.useEffect)(() => {
      let e = !1,
        r = async () => {
          if (!(e || document.visibilityState !== `visible`)) {
            e = !0;
            try {
              let { missing: e, sourcesChanged: r } = await N(`ue_missing_project_files`, {
                descriptorPaths: n.current,
              });
              (e.length > 0 || r) && (await t.invalidateQueries({ queryKey: A.all }));
            } catch (e) {
              P(`warn`, `Projects.PresenceCheckFailed`, `project presence check failed`, {
                ...Gt(e),
              });
            } finally {
              e = !1;
            }
          }
        },
        i = window.setInterval(() => void r(), ju),
        a = () => void r();
      return (
        document.addEventListener(`visibilitychange`, a),
        () => {
          window.clearInterval(i), document.removeEventListener(`visibilitychange`, a);
        }
      );
    }, [t]);
}
function Nu(e, t, n, r) {
  if (!t.contains(document.activeElement)) return;
  let i = e.indexOf(t);
  ((i < 0 ? void 0 : (e[i + 1] ?? e[i - 1]))?.querySelector(n) ?? r)?.focus();
}
var Pu = { externalItem: `z0CPKZNA`, externalIcon: `f4axvHRs` },
  Fu = `creatorPortal`,
  Iu = `https://create.fortnite.com/`;
function Lu(e) {
  return {
    label: (0, W.jsxs)(`span`, {
      className: Pu.externalItem,
      children: [
        e(`projects.creatorPortal`),
        (0, W.jsx)(Ln, {
          width: 14,
          height: 14,
          className: Pu.externalIcon,
          "aria-hidden": `true`,
        }),
      ],
    }),
    value: Fu,
  };
}
function Ru() {
  N(`open_url`, { url: Iu }).catch((e) => {
    P(`debug`, `Engines.CreatorPortalOpenFailed`, `open_url failed`, {
      context: { error: String(e) },
    });
  });
}
var zu = { label: `ox2KHBIV` };
function Bu() {
  let { t: e } = L(`unrealEngine`);
  return (0, W.jsxs)(z, {
    variant: `eyebrow-sm`,
    color: `warning`,
    as: `span`,
    className: zu.label,
    "data-testid": F.develop.projectEngineNotInstalled,
    children: [
      (0, W.jsx)(ir, { width: 10, height: 10, "aria-hidden": `true` }),
      e(`projects.notInstalled`),
    ],
  });
}
var Vu = {
    visibilityPill: `O2XXkcq8`,
    openButton: `h1BkIlzU`,
    header: `ts4HaDLK`,
    text: `oGqaAUEM`,
    ellipsisButton: `UUPPf8Wl`,
  },
  Hu = `removeFromList`;
function Uu(e) {
  let t = e.addedLocation;
  return !!t && (t === e.path || t === e.uprojectPath);
}
function Wu(e, t) {
  return Uu(e)
    ? [
        {
          label: t(`projects.card.removeFromList`),
          value: Hu,
          testId: F.develop.projectRemoveFromList,
        },
      ]
    : [];
}
var Gu = [`showInFolder`, `clone`, `showDetails`];
function Ku({
  project: e,
  onOpen: t,
  onReveal: n,
  onShowDetails: r,
  isPinned: i,
  onTogglePin: a,
  onRename: o,
  onRemoveFromList: s,
  engine: c = wu,
  onInstall: l,
}) {
  let { t: u, i18n: d } = L(`unrealEngine`),
    f = _(e.thumbUrl ? void 0 : e.path),
    p = e.thumbUrl ?? f,
    m = e.versionLabel
      ? e.versionLabel === `UEFN`
        ? `UEFN`
        : u(`projects.version`, { version: e.versionLabel })
      : u(`projects.versionUnknown`),
    h = e.kind === `uefn` ? `UEFN` : u(`projects.kind.ue`),
    g = () => t(e.id),
    v = Bt(Mt(e.id)),
    y = c.kind === `installable` ? c.engineId : null,
    b = c.kind === `installing`,
    x = c.kind === `unknown`,
    S = () => {
      y ? l?.(y) : b || g();
    },
    C = [
      ...(a ? [{ label: u(i ? `projects.card.unpin` : `projects.card.pin`), value: `pin` }] : []),
      ...(o ? [{ label: u(`projects.card.rename`), value: `rename` }] : []),
      ...Gu.map((e) => ({ label: u(`projects.card.${e}`), value: e })),
      ...(s ? Wu(e, u) : []),
      Lu(u),
    ];
  return (0, W.jsxs)(`div`, {
    className: cu.card,
    role: `button`,
    tabIndex: 0,
    "aria-label": y
      ? u(`projects.installEngineAria`, { version: e.versionLabel, name: e.name })
      : u(x ? `projects.openWith.aria` : `projects.openAria`, { name: e.name }),
    "data-testid": `project-card-${e.id}`,
    "data-project-id": e.id,
    "data-opening": v || void 0,
    "aria-busy": v || void 0,
    onClick: (e) => {
      let t = e.target;
      t.closest(`button`) || t.closest(`[data-no-card-click]`) || S();
    },
    onKeyDown: (e) => {
      e.target === e.currentTarget &&
        (e.key === `Enter` || e.key === ` `) &&
        (e.preventDefault(), S());
    },
    children: [
      (0, W.jsxs)(`div`, {
        className: cu.thumb,
        children: [
          p && (0, W.jsx)(`img`, { src: p, alt: ``, draggable: !1 }),
          e.visibility &&
            (0, W.jsx)(`span`, {
              className: Vu.visibilityPill,
              children: u(`projects.uefn.visibility.${e.visibility}`),
            }),
          (0, W.jsx)(`div`, { className: cu.scrim, "aria-hidden": `true` }),
          (0, W.jsx)(`div`, {
            className: cu.overlay,
            "aria-hidden": `true`,
            children: (0, W.jsx)(B, {
              variant: `primary`,
              size: `sm`,
              tabIndex: -1,
              className: Vu.openButton,
              "data-testid":
                y || b
                  ? F.develop.projectInstallEngine
                  : x
                    ? F.develop.projectOpenWith
                    : F.develop.projectOpen,
              leftIcon: (0, W.jsx)(Kn, { width: 16, height: 16 }),
              disabled: v || b,
              onClick: S,
              children: b
                ? u(`projects.installingEngine`)
                : y
                  ? u(`projects.installEngine`, { version: e.versionLabel })
                  : v
                    ? u(`projects.opening`)
                    : x
                      ? u(`projects.openWith.button`)
                      : u(`projects.card.openIn`, { tool: h }),
            }),
          }),
        ],
      }),
      (0, W.jsxs)(`div`, {
        className: Vu.header,
        children: [
          (0, W.jsxs)(`div`, {
            className: Vu.text,
            children: [
              (0, W.jsxs)(z, {
                variant: `eyebrow`,
                color: `secondary`,
                as: `span`,
                truncate: !0,
                children: [
                  m,
                  Ou(c) && (0, W.jsxs)(W.Fragment, { children: [` `, (0, W.jsx)(Bu, {})] }),
                ],
              }),
              (0, W.jsx)(z, {
                variant: `heading-sm`,
                color: `primary`,
                as: `h3`,
                truncate: !0,
                children: e.name,
              }),
              (0, W.jsx)(z, {
                variant: `body-md`,
                color: `secondary`,
                as: `p`,
                truncate: !0,
                children: u(`projects.opened`, { relative: hi(e.lastOpenedIso, d.language) }),
              }),
            ],
          }),
          (0, W.jsx)(`span`, {
            "data-no-card-click": !0,
            children: (0, W.jsx)(Xt, {
              align: `end`,
              items: C,
              onSelect: (t) => {
                t === `pin`
                  ? a?.(e.id)
                  : t === `rename`
                    ? o?.(e)
                    : t === `removeFromList`
                      ? s?.(e)
                      : t === `showDetails`
                        ? r(e)
                        : t === `showInFolder`
                          ? n(e.id)
                          : t === `creatorPortal` && Ru();
              },
              "aria-label": u(`projects.card.optionsAria`, { name: e.name }),
              trigger: (0, W.jsx)(`span`, {
                className: Vu.ellipsisButton,
                children: (0, W.jsx)(Nn, { width: 20, height: 20 }),
              }),
            }),
          }),
        ],
      }),
    ],
  });
}
function qu({ project: e, onClose: t }) {
  let { t: n, i18n: r } = L(`unrealEngine`),
    i = Gr(e?.path ?? ``),
    a = e?.versionLabel
      ? e.versionLabel === `UEFN`
        ? `UEFN`
        : n(`projects.version`, { version: e.versionLabel })
      : n(`projects.versionUnknown`);
  return (0, W.jsx)(fr, {
    isOpen: e !== null,
    onClose: t,
    title: e?.name ?? ``,
    size: `sm`,
    children:
      e &&
      (0, W.jsxs)(`div`, {
        className: Da.rows,
        children: [
          (0, W.jsx)(Ju, {
            label: n(`projects.details.installLocation`),
            children: (0, W.jsx)(`code`, {
              className: Da.path,
              children: (0, W.jsx)(M, { children: i }),
            }),
          }),
          e.lastOpenedIso &&
            (0, W.jsx)(Ju, {
              label: n(`projects.details.lastOpened`),
              children: pi(e.lastOpenedIso, r.language),
            }),
          (0, W.jsx)(Ju, {
            label: n(`projects.details.kind`),
            children: n(`projects.kind.${e.kind}`),
          }),
          e.visibility &&
            (0, W.jsx)(Ju, {
              label: n(`projects.details.visibility`),
              children: n(`projects.uefn.visibility.${e.visibility}`),
            }),
          e.latestState &&
            (0, W.jsx)(Ju, {
              label: n(`projects.details.latestState`),
              children: n(`projects.uefn.latestState.${e.latestState}`),
            }),
          e.kind === `ue` && (0, W.jsx)(Ju, { label: n(`projects.details.version`), children: a }),
          e.fortniteVersion &&
            (0, W.jsx)(Ju, {
              label: n(`projects.details.fortniteVersion`),
              children: (0, W.jsx)(M, { dir: `ltr`, children: e.fortniteVersion }),
            }),
        ],
      }),
  });
}
function Ju({ label: e, children: t }) {
  return (0, W.jsxs)(`div`, {
    className: Da.row,
    children: [
      (0, W.jsx)(z, {
        variant: `body-sm`,
        color: `secondary`,
        as: `span`,
        className: Da.label,
        children: e,
      }),
      (0, W.jsx)(z, {
        variant: `body-md`,
        color: `primary`,
        as: `span`,
        className: Da.value,
        children: t,
      }),
    ],
  });
}
var Yu = {
    body: `d--Dazlq`,
    list: `-KB8NtbK`,
    row: `xi37kLtv`,
    path: `xBxGh6BR`,
    empty: `sePQvnFx`,
  },
  Xu = (e) => `[data-testid="${e}"]`;
function Zu(e) {
  e?.parentElement &&
    Nu(
      Array.from(e.parentElement.children),
      e,
      Xu(F.develop.projectFolderRemove),
      e.closest(`[role="dialog"]`)?.querySelector(Xu(F.develop.projectFoldersAdd)),
    );
}
function Qu({ isOpen: e, onClose: t }) {
  let { t: n } = L(`unrealEngine`),
    r = a(e),
    i = ne(),
    o = vt();
  if (!e) return null;
  let s = r.data ?? [];
  return (0, W.jsx)(fr, {
    isOpen: !0,
    onClose: t,
    title: n(`projects.folders.title`),
    size: `md`,
    "data-testid": F.develop.projectFoldersModal,
    footer: (0, W.jsxs)(gr, {
      children: [
        (0, W.jsx)(B, {
          variant: `ghost`,
          onClick: t,
          "data-testid": F.develop.projectFoldersClose,
          children: n(`projects.folders.close`),
        }),
        (0, W.jsx)(B, {
          variant: `primary`,
          onClick: () => void i.add(),
          loading: i.pending,
          disabled: i.pending,
          "data-testid": F.develop.projectFoldersAdd,
          children: n(`projects.folders.add`),
        }),
      ],
    }),
    children: (0, W.jsxs)(`div`, {
      className: Yu.body,
      children: [
        (0, W.jsx)(z, {
          variant: `body-sm`,
          color: `secondary`,
          as: `p`,
          children: n(`projects.folders.description`),
        }),
        r.isLoading
          ? (0, W.jsx)(z, {
              variant: `body-sm`,
              color: `secondary`,
              as: `p`,
              children: n(`projects.folders.loading`),
            })
          : s.length === 0
            ? (0, W.jsx)(z, {
                variant: `body-md`,
                as: `p`,
                className: Yu.empty,
                "data-testid": F.develop.projectFoldersEmpty,
                children: n(`projects.folders.empty`),
              })
            : (0, W.jsx)(`ul`, {
                className: Yu.list,
                children: s.map((e) =>
                  (0, W.jsx)(
                    $u,
                    { path: e.path, onRemove: (t) => void o(e.path, () => Zu(t)) },
                    e.path,
                  ),
                ),
              }),
      ],
    }),
  });
}
function $u({ path: e, onRemove: t }) {
  let { t: n } = L(`unrealEngine`),
    r = Gr(e);
  return (0, W.jsxs)(`li`, {
    className: Yu.row,
    "data-testid": F.develop.projectFolderRow,
    "data-path": e,
    children: [
      (0, W.jsx)(`span`, { className: Yu.path, children: r }),
      (0, W.jsx)(B, {
        variant: `ghost`,
        size: `sm`,
        onClick: (e) => t(e.currentTarget.closest(`li`)),
        "aria-label": n(`projects.folders.removeAria`, { path: r }),
        "data-testid": F.develop.projectFolderRemove,
        children: n(`projects.folders.remove`),
      }),
    ],
  });
}
function ed(e) {
  let t = e.filter(
      (e) =>
        e.type === `engine` &&
        (e.status === `ok` || e.status === `update`) &&
        (e.appId !== void 0 || e.local !== void 0) &&
        !e.local?.folderMissing &&
        !Xe(e),
    ),
    n = (e) => [+!e.prerelease, e.versionSort, +!e.local],
    r = null;
  for (let e of t) {
    if (!r) {
      r = e;
      continue;
    }
    let t = n(e),
      i = n(r),
      a = t.findIndex((e, t) => e !== i[t]);
    a !== -1 && t[a] > i[a] && (r = e);
  }
  return r;
}
function td(e) {
  let { installed: t, installedSettled: n } = ft(),
    r = Ii(),
    i = ta(),
    a = gt(),
    o = ve(),
    s = Ht(),
    c = (0, U.useMemo)(() => ed(t), [t]),
    l = (0, U.useCallback)(() => {
      c && (c.local ? i.launch(c.local.path) : c.appId && xi(c.appId, r.launch(c.appId, c.name)));
    }, [c, r, i]),
    u = ma(c),
    d = n
      ? c
        ? { kind: `open`, run: l, engineName: c.name, status: u ? `launching` : void 0 }
        : { kind: `getFromTools`, run: e }
      : { kind: `pending` },
    f = a ? _t(a) : dt,
    p = a?.installed ? f : null,
    m = ma(p),
    h = ga(p) && !ha(f);
  return {
    project: d,
    island: j(f.platforms, s)
      ? o
        ? a?.installed
          ? {
              kind: `open`,
              run: () => void r.launch(a.item.appId, f.name),
              status: h ? `running` : m ? `launching` : void 0,
            }
          : { kind: `getFromTools`, run: e }
        : { kind: `pending` }
      : null,
  };
}
var nd = {
  root: `hIXjEWbL`,
  glyph: `pedLxQ5I`,
  textBlock: `d-IeHnU5`,
  cards: `TnfS7bhU`,
  card: `OAY39X89`,
  cardIcon: `Fh5q0CF6`,
  cardText: `_6QjlOQF4`,
  cardActions: `juLkW9rv`,
};
function rd({ icon: e, title: t, description: n, children: r, testId: i }) {
  return (0, W.jsxs)(`div`, {
    className: nd.card,
    "data-testid": i,
    children: [
      (0, W.jsx)(`span`, { className: nd.cardIcon, children: e }),
      (0, W.jsxs)(`div`, {
        className: nd.cardText,
        children: [
          (0, W.jsx)(z, { as: `h3`, variant: `ui-lg`, weight: `bold`, children: t }),
          (0, W.jsx)(z, { as: `p`, variant: `body-md`, color: `secondary`, children: n }),
        ],
      }),
      (0, W.jsx)(`div`, { className: nd.cardActions, children: r }),
    ],
  });
}
function id({ starters: e, onAdd: t, addPending: n, onManageFolders: r }) {
  let { t: i } = L(`unrealEngine`),
    { project: a, island: o } = e,
    s = { width: 24, height: 24, "aria-hidden": !0 },
    c = (e) =>
      e === `launching` ? i(`card.launching`) : e === `running` ? i(`card.running`) : void 0,
    l = a.kind === `getFromTools` && o?.kind === `getFromTools`,
    u = a.kind === `open` ? a.status : void 0,
    d = o?.kind === `open` ? o.status : void 0;
  return (0, W.jsxs)(`div`, {
    className: nd.root,
    "data-testid": F.develop.projectsEmptyState,
    role: `status`,
    children: [
      (0, W.jsx)(rr, { width: 32, height: 32, className: nd.glyph }),
      (0, W.jsxs)(`div`, {
        className: nd.textBlock,
        children: [
          (0, W.jsx)(z, {
            variant: `heading-md`,
            as: `h2`,
            children: i(`projects.emptyState.title`),
          }),
          (0, W.jsx)(z, {
            variant: `body-lg`,
            color: `secondary`,
            as: `p`,
            children: i(`projects.emptyState.message`),
          }),
        ],
      }),
      (0, W.jsxs)(`div`, {
        className: nd.cards,
        children: [
          l
            ? (0, W.jsx)(rd, {
                icon: (0, W.jsx)(Jn, { ...s }),
                title: i(`projects.emptyState.toolsTitle`),
                description: i(`projects.emptyState.toolsDescription`),
                testId: F.develop.projectsEmptyToolsCard,
                children: (0, W.jsx)(B, {
                  variant: `primary`,
                  fullWidth: !0,
                  onClick: a.run,
                  "data-testid": F.develop.projectsEmptyTools,
                  children: i(`projects.emptyState.goToTools`),
                }),
              })
            : (0, W.jsxs)(W.Fragment, {
                children: [
                  o &&
                    (0, W.jsx)(rd, {
                      icon: (0, W.jsx)(er, { ...s }),
                      title: i(`projects.emptyState.islandTitle`),
                      description:
                        o.kind === `getFromTools`
                          ? i(`projects.emptyState.islandInstallDescription`)
                          : i(`projects.emptyState.islandDescription`),
                      testId: F.develop.projectsEmptyIslandCard,
                      children: (0, W.jsx)(B, {
                        variant: `primary`,
                        fullWidth: !0,
                        onClick: o.kind === `pending` ? void 0 : o.run,
                        loading: o.kind === `pending`,
                        disabled: d !== void 0,
                        "data-starter": o.kind,
                        "data-launch": d,
                        "data-testid": F.develop.projectsEmptyIsland,
                        children:
                          c(d) ??
                          (o.kind === `getFromTools`
                            ? i(`projects.emptyState.goToTools`)
                            : i(`projects.emptyState.islandOpen`)),
                      }),
                    }),
                  (0, W.jsx)(rd, {
                    icon: (0, W.jsx)(Kn, { ...s }),
                    title: i(`projects.emptyState.createTitle`),
                    description:
                      a.kind === `open` && a.engineName
                        ? i(`projects.emptyState.createDescription`, { engine: a.engineName })
                        : a.kind === `getFromTools`
                          ? i(`projects.emptyState.createInstallDescription`)
                          : i(`projects.emptyState.createPendingDescription`),
                    testId: F.develop.projectsEmptyCreateCard,
                    children: (0, W.jsx)(B, {
                      variant: `primary`,
                      fullWidth: !0,
                      onClick: a.kind === `pending` ? void 0 : a.run,
                      loading: a.kind === `pending`,
                      disabled: u !== void 0,
                      "data-starter": a.kind,
                      "data-launch": u,
                      "data-testid": F.develop.projectsEmptyCreate,
                      children:
                        c(u) ??
                        (a.kind === `getFromTools`
                          ? i(`projects.emptyState.goToTools`)
                          : i(`projects.emptyState.createAction`)),
                    }),
                  }),
                ],
              }),
          (0, W.jsx)(rd, {
            icon: (0, W.jsx)(qn, { ...s }),
            title: i(`projects.emptyState.addTitle`),
            description: i(`projects.add.hint`),
            testId: F.develop.projectsEmptyAddCard,
            children: (0, W.jsx)(B, {
              variant: `secondary`,
              fullWidth: !0,
              leftIcon: (0, W.jsx)(Bn, { width: 16, height: 16, "aria-hidden": `true` }),
              onClick: t,
              loading: n,
              disabled: n,
              "data-testid": F.develop.projectsEmptyAdd,
              children: i(`projects.add.button`),
            }),
          }),
        ],
      }),
      r &&
        (0, W.jsx)(B, {
          variant: `ghost`,
          onClick: r,
          "data-testid": F.develop.projectsEmptyManageFolders,
          children: i(`projects.folders.manage`),
        }),
    ],
  });
}
function ad({ onOpenTools: e, ...t }) {
  return (0, W.jsx)(id, { starters: td(e), ...t });
}
function od({
  isOpen: e,
  onClose: t,
  filters: n,
  onToggle: r,
  activeFilterCount: i,
  onReset: a,
  kindOptions: o,
  visibilityOptions: s,
  latestStateOptions: c,
  versionOptions: l,
}) {
  let { t: u } = L([`unrealEngine`, `library`]),
    d = Ye((e) => e.sortOrder),
    f = Ye((e) => e.setSortOrder),
    p = Xr((e) => e.ueProjectsViewMode) !== `list`,
    m = [
      {
        group: `visibility`,
        titleKey: `projects.filters.groupVisibility`,
        options: s.map((e) => ({ value: e, label: u(`projects.uefn.visibility.${e}`) })),
      },
      {
        group: `latestState`,
        titleKey: `projects.filters.groupLatestState`,
        options: c.map((e) => ({ value: e, label: u(`projects.uefn.latestState.${e}`) })),
      },
      {
        group: `kind`,
        titleKey: `projects.filters.groupEnginesAndTools`,
        options: o.map((e) => ({ value: e, label: u(`projects.kind.${e}`) })),
      },
      {
        group: `version`,
        titleKey: `projects.filters.groupVersion`,
        options: l.map((e) => ({ value: e, label: u(`projects.version`, { version: e }) })),
      },
    ],
    [h, g] = (0, U.useState)(() => new Set()),
    _ = (e) => {
      g((t) => {
        let n = new Set(t);
        return n.has(e) ? n.delete(e) : n.add(e), n;
      });
    },
    v = (0, U.useRef)(null),
    y = (0, U.useRef)(null),
    b = ct({ isOpen: e, closeRef: y, panelRef: v }),
    x = (e) => {
      b(e), t();
    };
  He({ isOpen: e, onClose: x, panelRef: v });
  let S = wc(),
    w = (0, W.jsxs)(`aside`, {
      ref: v,
      className: `${C.panel} ${S ? `` : Ec.belowTabBar} ${e ? C.panelOpen : ``}`,
      "aria-label": u(`engines.filters.panelAria`),
      "aria-hidden": !e,
      inert: !e,
      children: [
        (0, W.jsxs)(`div`, {
          className: C.header,
          children: [
            (0, W.jsx)(`span`, {
              className: C.headerTitle,
              children: u(p ? `library:filters.titleAndSort` : `engines.filters.label`),
            }),
            (0, W.jsxs)(`div`, {
              className: C.headerActions,
              children: [
                (0, W.jsx)(`button`, {
                  type: `button`,
                  className: C.clearButton,
                  onClick: a,
                  disabled: i === 0,
                  children: u(`engines.filters.clear`),
                }),
                (0, W.jsx)(`button`, {
                  type: `button`,
                  ref: y,
                  className: C.closeButton,
                  onClick: () => x(`close`),
                  "aria-label": u(`engines.filters.closeAria`),
                  children: (0, W.jsx)(Qn, { width: 16, height: 16, "aria-hidden": `true` }),
                }),
              ],
            }),
          ],
        }),
        (0, W.jsx)(`div`, { className: C.divider }),
        p &&
          (0, W.jsx)(Tc, {
            name: `projects-sort`,
            value: d,
            options: Ie(d).map((e) => ({ value: e, label: u(`projects.sort.${e}`) })),
            onChange: f,
          }),
        m
          .filter((e) => e.options.length > 0)
          .map((e) => {
            let t = !h.has(e.group),
              i = n[e.group];
            return (0, W.jsxs)(
              `div`,
              {
                children: [
                  (0, W.jsxs)(`button`, {
                    type: `button`,
                    className: C.sectionHeader,
                    onClick: () => _(e.group),
                    "aria-expanded": t,
                    children: [
                      (0, W.jsx)(`span`, { className: C.sectionLabel, children: u(e.titleKey) }),
                      (0, W.jsx)(Yn, {
                        width: 20,
                        height: 20,
                        className: `${C.sectionChevron} ${t ? `` : C.sectionChevronCollapsed}`,
                      }),
                    ],
                  }),
                  (0, W.jsx)(`div`, {
                    className: `${C.sectionContent} ${t ? C.sectionContentOpen : ``}`,
                    children: (0, W.jsx)(`div`, {
                      className: C.sectionContentInner,
                      children: (0, W.jsx)(`div`, {
                        className: `${C.optionsGrid} ${t ? C.optionsGridVisible : ``}`,
                        children: e.options.map((t) =>
                          (0, W.jsxs)(
                            `label`,
                            {
                              className: C.checkboxLabel,
                              children: [
                                (0, W.jsx)(`input`, {
                                  type: `checkbox`,
                                  className: C.checkbox,
                                  checked: i.has(t.value),
                                  onChange: () => r(e.group, t.value),
                                }),
                                (0, W.jsx)(`span`, {
                                  className: C.checkboxText,
                                  children: t.label,
                                }),
                              ],
                            },
                            t.value,
                          ),
                        ),
                      }),
                    }),
                  }),
                  (0, W.jsx)(`div`, { className: C.divider }),
                ],
              },
              e.group,
            );
          }),
      ],
    });
  return S ? (0, Cc.createPortal)(w, S) : w;
}
var sd = {
    surface: `lS2Jq2Bj`,
    scrollArea: `eEthXH5z ZTxQNQTI MElDGyMm BDLuQZWJ`,
    gridArea: `_9Pb53eVZ`,
    headingRow: `NlbC7N1-`,
    headingTitle: `YI2-6ERO`,
    count: `rNYgkJkR`,
    pinnedSection: `ia0nDxNO`,
    grid: `JG7PeJfH`,
    empty: `NaUDDOGF`,
  },
  cd = {
    columns: `Wfbiq7Kx ZA91AbYw`,
    coverCell: `MkNC5lZa`,
    pin: `jN17NtfR`,
    createdWith: `-pXE4Sgq`,
    createdWithText: `CtjBpyep`,
  },
  ld = { draft: `default`, inReview: `blue`, approved: `amber`, failed: `red`, upToDate: `green` },
  ud = `—`,
  dd = [`showInFolder`, `clone`, `showDetails`],
  fd = [`description`, `createdWith`, `lastOpened`, `size`, `visibility`, `status`];
function pd(e) {
  let t = Lc.columns.find((t) => t.id === e)?.priority;
  return t === void 0 ? { "data-col": e } : { "data-col": e, "data-col-priority": String(t) };
}
function md(e, t, n) {
  if (e === `description`) return (0, W.jsx)(H, { ...pd(e), children: t }, e);
  let r = e === `size` ? { numeric: !0, className: Q.num } : {};
  return (0, W.jsx)(H, { id: e, sortable: !0, defaultOrder: n, ...r, ...pd(e), children: t }, e);
}
function hd({
  items: e,
  onOpen: t,
  onReveal: n,
  onShowDetails: r,
  onRename: i,
  isPinned: a,
  onTogglePin: o,
  onRemoveFromList: s,
  engineStateOf: c,
  onInstall: l,
  ariaLabel: u,
}) {
  let { t: d, i18n: f } = L(`unrealEngine`),
    p = Ye((e) => e.sortOrder),
    m = Ye((e) => e.setSortOrder),
    h = Xr((e) => e.ueProjectsHiddenColumns),
    g = Ye((e) => e.toggleColumn),
    _ = fd.filter((e) => !h.includes(e)),
    v = (0, U.useRef)(null),
    y = Bc(v, Lc);
  Vc(v, Lc, `${_.join()}|${f.language}`);
  let { sorted: b, onChange: x } = xr();
  (0, U.useEffect)(() => {
    if (!b || b.order === `none`) return;
    let e = qe[b.id];
    e && m(e[b.order]);
  }, [b, m]);
  let S = tt(p),
    C = (e) => (S?.columnId === e ? S.direction : void 0);
  return (0, W.jsx)(`div`, {
    ref: v,
    className: cd.columns,
    children: (0, W.jsxs)(br, {
      className: Q.fixedTable,
      stickyHeader: !0,
      "aria-label": u,
      onStateChange: x,
      children: [
        (0, W.jsx)(vr, {
          children: (0, W.jsxs)(dr, {
            children: [
              (0, W.jsx)(H, {
                "data-col": `thumbnail`,
                children: (0, W.jsx)(cr, { children: d(`projects.table.thumbnailAria`) }),
              }),
              (0, W.jsx)(H, {
                id: `name`,
                sortable: !0,
                defaultOrder: C(`name`),
                "data-col": `name`,
                children: d(`projects.table.name`),
              }),
              _.map((e) => md(e, d(`projects.table.${e}`), C(e))),
              (0, W.jsx)(H, {
                noStretch: !0,
                "data-col": `open`,
                children: (0, W.jsx)(cr, { children: d(`projects.table.openAria`) }),
              }),
              (0, W.jsxs)(H, {
                noStretch: !0,
                "data-col": `more`,
                children: [
                  (0, W.jsx)(cr, { children: d(`projects.table.moreAria`) }),
                  (0, W.jsx)(`div`, {
                    className: Q.actions,
                    children: (0, W.jsx)(Nc, {
                      columns: fd.map((e) => ({
                        id: e,
                        label: d(`projects.table.${e}`),
                        testId: `${F.develop.projectsColumnOption}-${e}`,
                      })),
                      hiddenIds: h,
                      droppedIds: y,
                      droppedLabel: d(`table.notEnoughRoom`),
                      onToggle: g,
                      ariaLabel: d(`projects.table.columnsMenuAria`),
                      testId: F.develop.projectsColumnsMenu,
                    }),
                  }),
                ],
              }),
            ],
          }),
        }),
        (0, W.jsx)(hr, {
          children: e.map((e) =>
            (0, W.jsx)(
              gd,
              {
                project: e,
                columns: _,
                onOpen: t,
                onReveal: n,
                onShowDetails: r,
                onRename: i,
                isPinned: a(e.id),
                onTogglePin: o,
                onRemoveFromList: s,
                engine: c?.(e) ?? wu,
                onInstall: l,
              },
              e.id,
            ),
          ),
        }),
      ],
    }),
  });
}
function gd({
  project: e,
  columns: t,
  onOpen: n,
  onReveal: r,
  onShowDetails: i,
  onRename: a,
  isPinned: o,
  onTogglePin: s,
  onRemoveFromList: c,
  engine: l,
  onInstall: u,
  ...d
}) {
  let { t: f, i18n: p } = L(`unrealEngine`),
    m = wr(),
    h = _(e.thumbUrl ? void 0 : e.path),
    g = e.thumbUrl ?? h,
    v = Bt(Mt(e.id)),
    y = l.kind === `installable` ? l.engineId : null,
    b = l.kind === `installing`,
    x = l.kind === `unknown`,
    S = e.versionLabel
      ? e.kind === `uefn`
        ? e.versionLabel
        : f(`projects.table.createdWithUe`, { version: e.versionLabel })
      : f(`projects.versionUnknown`),
    C = [
      { label: f(o ? `projects.card.unpin` : `projects.card.pin`), value: `pin` },
      { label: f(`projects.card.rename`), value: `rename` },
      ...dd.map((e) => ({ label: f(`projects.card.${e}`), value: e })),
      ...(c ? Wu(e, f) : []),
      Lu(f),
    ],
    w = (t) => {
      t === `pin`
        ? s(e.id)
        : t === `rename`
          ? a(e)
          : t === `removeFromList`
            ? c?.(e)
            : t === `showDetails`
              ? i(e)
              : t === `showInFolder`
                ? r(e.id)
                : t === `creatorPortal` && Ru();
    },
    T = e.description ?? ``,
    E = e.sizeBytes > 0 ? m(e.sizeBytes) : ud,
    D = e.lastOpenedIso ? pi(e.lastOpenedIso, p.language) : ud,
    ee = {
      description: (0, W.jsx)(
        V,
        {
          ...pd(`description`),
          children: T ? (0, W.jsx)(`span`, { className: Q.desc, title: T, children: T }) : ud,
        },
        `description`,
      ),
      createdWith: (0, W.jsx)(
        V,
        {
          ...pd(`createdWith`),
          children: (0, W.jsxs)(`div`, {
            className: cd.createdWith,
            children: [
              (0, W.jsx)(`span`, {
                className: Q.thumb,
                "aria-hidden": `true`,
                children: (0, W.jsx)(`img`, {
                  className: Q.thumbImg,
                  src: Ve,
                  alt: ``,
                  draggable: !1,
                }),
              }),
              (0, W.jsxs)(`span`, {
                className: cd.createdWithText,
                children: [
                  (0, W.jsx)(z, {
                    variant: `body-md`,
                    color: `primary`,
                    as: `span`,
                    truncate: !0,
                    children: S,
                  }),
                  Ou(l) && (0, W.jsx)(Bu, {}),
                ],
              }),
            ],
          }),
        },
        `createdWith`,
      ),
      lastOpened: (0, W.jsx)(V, { ...pd(`lastOpened`), children: D }, `lastOpened`),
      size: (0, W.jsx)(V, { ...pd(`size`), numeric: !0, className: Q.num, children: E }, `size`),
      visibility: (0, W.jsx)(
        V,
        {
          ...pd(`visibility`),
          children: e.visibility ? f(`projects.uefn.visibility.${e.visibility}`) : ud,
        },
        `visibility`,
      ),
      status: (0, W.jsx)(
        V,
        {
          ...pd(`status`),
          children: e.latestState
            ? (0, W.jsx)(mr, {
                label: f(`projects.table.statusLabels.${e.latestState}`),
                color: ld[e.latestState],
                size: `sm`,
              })
            : ud,
        },
        `status`,
      ),
    };
  return (0, W.jsxs)(dr, {
    ...d,
    "data-testid": `project-row-${e.id}`,
    "data-project-id": e.id,
    "data-opening": v || void 0,
    children: [
      (0, W.jsx)(V, {
        children: (0, W.jsx)(`div`, {
          className: `${Q.titleCell} ${cd.coverCell}`,
          children: (0, W.jsx)(`span`, {
            className: `${Q.thumb} ${Q.thumbChip}`,
            style: g ? { backgroundImage: `url(${g})` } : void 0,
            "aria-hidden": `true`,
          }),
        }),
      }),
      (0, W.jsx)(V, {
        children: (0, W.jsxs)(`div`, {
          className: Q.titleCell,
          children: [
            o &&
              (0, W.jsxs)(`span`, {
                className: cd.pin,
                title: f(`projects.table.pinnedAria`),
                children: [
                  (0, W.jsx)(Rn, { width: 14, height: 14 }),
                  (0, W.jsx)(cr, { children: f(`projects.table.pinnedAria`) }),
                ],
              }),
            (0, W.jsx)(z, {
              variant: `body-md`,
              color: `primary`,
              as: `span`,
              weight: `medium`,
              truncate: !0,
              children: e.name,
            }),
          ],
        }),
      }),
      t.map((e) => ee[e]),
      (0, W.jsx)(jc, {
        children:
          y || b
            ? (0, W.jsx)(B, {
                variant: `primary`,
                size: `sm`,
                "data-testid": F.develop.projectInstallEngine,
                disabled: b,
                onClick: () => y && u?.(y),
                children: (0, W.jsx)(rs, {
                  label: b
                    ? f(`projects.installingEngine`)
                    : f(`projects.installEngine`, { version: e.versionLabel }),
                  reserve: [
                    f(`projects.installEngine`, { version: e.versionLabel }),
                    f(`projects.installingEngine`),
                  ],
                }),
              })
            : (0, W.jsx)(B, {
                variant: `primary`,
                size: `sm`,
                "data-testid": x ? F.develop.projectOpenWith : F.develop.projectOpen,
                disabled: v,
                onClick: () => n(e.id),
                children: (0, W.jsx)(rs, {
                  label: f(
                    v ? `projects.opening` : x ? `projects.openWith.button` : `projects.card.open`,
                  ),
                  reserve: [
                    f(x ? `projects.openWith.button` : `projects.card.open`),
                    f(`projects.opening`),
                  ],
                }),
              }),
      }),
      (0, W.jsx)(jc, {
        children: (0, W.jsx)(Mc, {
          items: C,
          onSelect: w,
          ariaLabel: f(`projects.card.optionsAria`, { name: e.name }),
        }),
      }),
    ],
  });
}
var _d = {
    body: `_6Iro3o4U`,
    field: `ziaCQKIt`,
    labelRow: `Z6l99GFN`,
    label: `_0954Jhzx`,
    counter: `p6VnXLFk`,
    counterWarn: `txqngwbG`,
    input: `wYPSIPPS`,
  },
  vd = 8;
function yd({ project: e, onConfirm: t, onClose: n }) {
  let { t: r } = L(`unrealEngine`),
    [i, a] = (0, U.useState)(``),
    o = (0, U.useRef)(null),
    s = (0, U.useId)(),
    c = (0, U.useId)(),
    l = e?.id,
    u = e?.name;
  if (
    ((0, U.useEffect)(() => {
      if (!l) return;
      a(u ?? ``);
      let e = setTimeout(() => o.current?.select(), 0);
      return () => clearTimeout(e);
    }, [l, u]),
    !e)
  )
    return null;
  let d = i.trim(),
    f = d.length > 0;
  return (0, W.jsx)(fr, {
    isOpen: !0,
    onClose: n,
    title: r(`projects.rename.title`),
    "data-testid": `project-rename-modal`,
    variant: `v2`,
    size: `w472`,
    footer: (0, W.jsxs)(gr, {
      children: [
        (0, W.jsx)(B, {
          variant: `ghost`,
          type: `button`,
          onClick: n,
          children: r(`projects.rename.cancel`),
        }),
        (0, W.jsx)(B, {
          variant: `primary`,
          type: `submit`,
          form: c,
          disabled: !f,
          "data-testid": `project-rename-confirm`,
          children: r(`projects.rename.confirm`),
        }),
      ],
    }),
    children: (0, W.jsx)(`form`, {
      id: c,
      className: _d.body,
      onSubmit: (r) => {
        r.preventDefault(), f && (t(e.id, d), n());
      },
      noValidate: !0,
      children: (0, W.jsxs)(`div`, {
        className: _d.field,
        children: [
          (0, W.jsxs)(`div`, {
            className: _d.labelRow,
            children: [
              (0, W.jsx)(`label`, {
                htmlFor: s,
                className: _d.label,
                children: r(`projects.rename.fieldLabel`),
              }),
              (0, W.jsx)(`span`, {
                className: `${_d.counter} ${i.length >= 60 - vd ? _d.counterWarn : ``}`,
                children: `${i.length}/60`,
              }),
            ],
          }),
          (0, W.jsx)(`input`, {
            id: s,
            ref: o,
            className: _d.input,
            type: `text`,
            value: i,
            onChange: (e) => a(e.target.value),
            maxLength: 60,
            autoComplete: `off`,
            spellCheck: !1,
          }),
          (0, W.jsx)(z, {
            variant: `body-sm`,
            color: `secondary`,
            as: `p`,
            children: r(`projects.rename.hint`),
          }),
        ],
      }),
    }),
  });
}
function bd(e) {
  return e ? (e < 560 ? 1 : e < 860 ? 2 : e < 1200 ? 3 : e < 1600 ? 4 : 5) : 3;
}
var xd = 24;
function Sd(e, t) {
  if (!e) return;
  let n = Array.from(e.querySelectorAll(`[data-project-id]`)),
    r = n.find((e) => e.getAttribute(`data-project-id`) === t);
  r &&
    Nu(
      n,
      r,
      `[data-component="EdsDropdown"]`,
      document
        .querySelector(`[data-testid="${F.develop.projectsMoreActions}"]`)
        ?.closest(`[data-component="EdsDropdown"]`),
    );
}
function Cd({ onOpenProject: e, onRevealProject: t, onOpenTools: n, onOpenItem: r }) {
  let { t: i } = L(`unrealEngine`),
    o = Au(),
    s = js({ surface: `projects`, onOpenDetails: r }),
    c = (e) => s.startInstall(e, `configure`),
    l = wr(),
    { projects: u, liveProjects: d, isLoading: f } = oe();
  Mu((0, U.useMemo)(() => d.map((e) => e.id), [d]));
  let p = _e(u);
  $e({ context: `ue_projects`, keyword: p.keyword.trim(), resultCount: p.pinnedFirstItems.length });
  let [m, h] = (0, U.useState)(null),
    [g, _] = (0, U.useState)(null),
    v = se(),
    y = ne(),
    b = vt(),
    x = Ye((e) => e.isFoldersOpen),
    S = Ye((e) => e.setFoldersOpen),
    C = (e) => {
      e.addedLocation && b(e.addedLocation, () => Sd(le.current, e.id));
    },
    w = !f && p.projectCount === 0,
    { isFilterPanelOpen: T, setFilterPanelOpen: E } = p;
  (0, U.useEffect)(() => {
    w && T && E(!1);
  }, [w, T, E]);
  let D = (a(w).data?.length ?? 0) > 0,
    ee = (0, U.useRef)(null),
    { containerWidth: O } = Ce(ee),
    te = bd(O),
    k = p.viewMode === `list`,
    re = k ? p.pinnedFirstItems : p.items,
    { page: ie, setPage: ae } = p,
    A = Math.max(1, Math.ceil(re.length / xd)),
    j = Math.min(ie, A),
    ce = re.slice((j - 1) * xd, j * xd),
    le = (0, U.useRef)(null);
  ui(le, `develop:projects`, { ready: O > 0 && !f });
  let ue = (n) =>
    (0, W.jsx)(`div`, {
      className: sd.grid,
      style: { gridTemplateColumns: `repeat(${te}, minmax(0, 1fr))`, gap: `16px` },
      children: n.map((n) =>
        (0, W.jsx)(
          Ku,
          {
            project: n,
            onOpen: (t) => e(t, `projects_grid`),
            onReveal: t,
            onShowDetails: h,
            isPinned: p.isPinned(n.id),
            onTogglePin: p.togglePin,
            onRename: _,
            onRemoveFromList: C,
            engine: o(n),
            onInstall: c,
          },
          n.id,
        ),
      ),
    });
  return (0, W.jsxs)(`div`, {
    className: sd.surface,
    children: [
      (0, W.jsx)(`div`, {
        ref: le,
        className: sd.scrollArea,
        "data-testid": F.develop.projectsScroll,
        children: (0, W.jsxs)(`div`, {
          ref: ee,
          className: sd.gridArea,
          children: [
            !k &&
              p.pinnedItems.length > 0 &&
              (0, W.jsxs)(`section`, {
                className: sd.pinnedSection,
                children: [
                  (0, W.jsxs)(`div`, {
                    className: sd.headingRow,
                    children: [
                      (0, W.jsx)(sc, {
                        as: `h2`,
                        className: sd.headingTitle,
                        children: i(`projects.pinnedTitle`),
                      }),
                      (0, W.jsx)(`span`, {
                        className: sd.count,
                        children: i(`projects.count`, { count: p.pinnedItems.length }),
                      }),
                    ],
                  }),
                  ue(p.pinnedItems),
                ],
              }),
            p.projectCount > 0 &&
              (0, W.jsxs)(`div`, {
                className: sd.headingRow,
                children: [
                  (0, W.jsx)(sc, {
                    as: `h2`,
                    className: sd.headingTitle,
                    children: i(`projects.allTitle`),
                  }),
                  (0, W.jsx)(`span`, {
                    className: sd.count,
                    children:
                      p.totalSizeBytes > 0
                        ? i(`projects.footprint`, {
                            count: p.projectCount,
                            size: l(p.totalSizeBytes),
                          })
                        : i(`projects.count`, { count: p.projectCount }),
                  }),
                ],
              }),
            p.projectCount === 0
              ? f
                ? (0, W.jsx)(`p`, { className: sd.empty, children: i(`projects.loading`) })
                : (0, W.jsx)(ad, {
                    onAdd: () => void y.add(),
                    addPending: y.pending,
                    onManageFolders: D ? () => S(!0) : void 0,
                    onOpenTools: n,
                  })
              : re.length === 0
                ? k || p.pinnedItems.length === 0
                  ? (0, W.jsx)(ht, {
                      onResetFilters: p.reset,
                      testIds: {
                        root: F.develop.projectsNoResults,
                        reset: F.develop.projectsNoResultsReset,
                      },
                    })
                  : null
                : (0, W.jsxs)(W.Fragment, {
                    children: [
                      k
                        ? (0, W.jsx)(hd, {
                            items: ce,
                            onOpen: (t) => e(t, `projects_list`),
                            onReveal: t,
                            onShowDetails: h,
                            onRename: _,
                            isPinned: p.isPinned,
                            onTogglePin: p.togglePin,
                            onRemoveFromList: C,
                            engineStateOf: o,
                            onInstall: c,
                            ariaLabel: i(`projects.table.ariaLabel`),
                          })
                        : ue(ce),
                      (0, W.jsx)(mu, {
                        page: j,
                        pageCount: A,
                        onPage: ae,
                        label: i(`projects.title`),
                        prevAria: i(`projects.pagination.prevAria`),
                        nextAria: i(`projects.pagination.nextAria`),
                        pageAria: (e) => i(`projects.pagination.pageAria`, { page: e }),
                      }),
                    ],
                  }),
          ],
        }),
      }),
      (0, W.jsx)(od, {
        isOpen: p.isFilterPanelOpen,
        onClose: () => p.setFilterPanelOpen(!1),
        filters: p.filters,
        onToggle: p.toggleFilter,
        activeFilterCount: p.activeFilterCount,
        onReset: p.reset,
        kindOptions: p.kindOptions,
        visibilityOptions: p.visibilityOptions,
        latestStateOptions: p.latestStateOptions,
        versionOptions: p.versionOptions,
      }),
      (0, W.jsx)(qu, { project: m, onClose: () => h(null) }),
      (0, W.jsx)(yd, { project: g, onConfirm: v, onClose: () => _(null) }),
      (0, W.jsx)(Qu, { isOpen: x, onClose: () => S(!1) }),
      s.dialogs,
    ],
  });
}
var wd = { body: `Q-qDQsNe`, section: `W9L532uB`, actions: `Y3l4u6Hq` },
  Td = `https://www.unrealengine.com/ue-on-github`,
  Ed = `https://dev.epicgames.com/documentation/unreal-engine/linux-development-quickstart-for-unreal-engine`;
function Dd({ onOpenExternal: e }) {
  let { t } = L(`unrealEngine`),
    n = ea((e) => e.isOpen),
    r = ea((e) => e.close),
    i = Ge(),
    a = Ze(),
    o = (n, r, i) =>
      (0, W.jsx)(B, {
        variant: `secondary`,
        size: `sm`,
        onClick: () => e(r),
        rightIcon: (0, W.jsx)(Ln, { width: 16, height: 16, "aria-hidden": !0 }),
        "aria-label": t(`learn.externalAria`, { name: n }),
        "data-testid": i,
        children: n,
      });
  return (0, W.jsx)(fr, {
    isOpen: n,
    onClose: r,
    title: t(`engines.linux.title`),
    "data-testid": F.develop.ueOnLinux.modal,
    variant: `v2`,
    titleGap: `sm`,
    size: `w472`,
    children: (0, W.jsxs)(`div`, {
      className: wd.body,
      children: [
        (0, W.jsx)(z, {
          variant: `body-md`,
          color: `secondary`,
          as: `p`,
          children: t(`engines.linux.intro`),
        }),
        (0, W.jsxs)(`section`, {
          className: wd.section,
          children: [
            (0, W.jsx)(z, {
              variant: `heading-sm`,
              color: `primary`,
              as: `h3`,
              children: t(`engines.linux.quickstartHeading`),
            }),
            (0, W.jsx)(z, {
              variant: `body-sm`,
              color: `secondary`,
              as: `p`,
              children: t(`engines.linux.quickstartBody`),
            }),
            (0, W.jsx)(`div`, {
              className: wd.actions,
              children: o(t(`engines.linux.openQuickstart`), Ed, F.develop.ueOnLinux.quickstart),
            }),
          ],
        }),
        (0, W.jsxs)(`section`, {
          className: wd.section,
          children: [
            (0, W.jsx)(z, {
              variant: `heading-sm`,
              color: `primary`,
              as: `h3`,
              children: t(`engines.linux.sourceHeading`),
            }),
            (0, W.jsx)(z, {
              variant: `body-sm`,
              color: `secondary`,
              as: `p`,
              children: t(`engines.linux.sourceBody`),
            }),
            (0, W.jsxs)(`div`, {
              className: wd.actions,
              children: [
                o(t(`engines.linux.openSource`), be, F.develop.ueOnLinux.source),
                o(t(`engines.linux.linkAccount`), Td, F.develop.ueOnLinux.linkAccount),
              ],
            }),
          ],
        }),
        (0, W.jsxs)(`section`, {
          className: wd.section,
          children: [
            (0, W.jsx)(z, {
              variant: `heading-sm`,
              color: `primary`,
              as: `h3`,
              children: t(`engines.linux.localHeading`),
            }),
            (0, W.jsx)(z, {
              variant: `body-sm`,
              color: `secondary`,
              as: `p`,
              children: t(`engines.linux.localBody`),
            }),
            (0, W.jsxs)(`div`, {
              className: wd.actions,
              children: [
                (0, W.jsx)(B, {
                  variant: `secondary`,
                  size: `sm`,
                  disabled: a.pending,
                  onClick: () => void a.rescan(),
                  "data-testid": F.develop.ueOnLinux.rescan,
                  children: t(`engines.rescanLocal`),
                }),
                (0, W.jsx)(B, {
                  variant: `secondary`,
                  size: `sm`,
                  onClick: () => {
                    r(), i();
                  },
                  "data-testid": F.develop.ueOnLinux.addFolder,
                  children: t(`engines.addLocal`),
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
function Od({ nav: e, base: t }) {
  let { t: n } = L(`unrealEngine`),
    r = Dt(),
    { projects: i } = oe(),
    a = ri(),
    o = qt((e) => e.addToast),
    [s, c] = (0, U.useState)(null),
    l = (e) => {
      Ue(e) && r(ke(t, e));
    },
    u = (e) => {
      r(`/store/${e}`);
    },
    d = (e) => {},
    f = (e, t) => {
      let n = i.find((t) => t.id === e);
      n?.kind === `uefn` ? a(e) : n?.engineUnknown ? c({ project: n, source: t }) : p(e, t, null);
    },
    p = (e, t, r) => {
      let a = i.find((t) => t.id === e),
        s = Mt(e);
      At(s, void 0, 6e4) &&
        N(`launch_ue_project`, {
          uprojectPath: e,
          engineVersion: null,
          enginePath: r,
          source: t,
        }).catch((e) => {
          kt(s),
            P(`warn`, `Engines.ProjectLaunchFailed`, `launch_ue_project failed`, {
              ...Gt(e),
              context: { error: e },
            });
          let t = Vt(e) ? e.code : void 0;
          o(
            t === `ENGINE_VERSION_UNKNOWN`
              ? n(`projects.engineUnknown`)
              : t === `ENGINE_VERSION_NOT_INSTALLED`
                ? n(`projects.engineNotInstalled`, { version: a?.versionLabel ?? `` })
                : t === `INSTALLATION_NEEDS_REPAIR`
                  ? n(`projects.engineNeedsRepair`, { version: a?.versionLabel ?? `` })
                  : n(`projects.launchFailed`),
            `error`,
            void 0,
            { userInitiated: !0 },
          );
        });
    },
    m = (e) => {
      N(`reveal_ue_project`, { uprojectPath: e }).catch(() => {
        o(n(`projects.revealFailed`), `error`);
      });
    },
    h = (e) => {
      N(`open_url`, { url: e }).catch((t) => {
        P(`warn`, `Engines.LinkOpenFailed`, `open_url failed`, {
          ...Gt(t),
          context: { url: e, error: Wt(t) },
        });
      });
    },
    g = (e) => {
      switch (e) {
        case `engines`:
          return (0, W.jsx)(Ml, { onOpenItem: l, onOpenStoreProduct: u });
        case `projects`:
          return (0, W.jsx)(Cd, {
            onOpenProject: f,
            onRevealProject: m,
            onOpenTools: () => r(t),
            onOpenItem: l,
          });
        case `news`:
          return (0, W.jsx)(yu, { onOpenArticle: h });
        case `learn`:
          return (0, W.jsx)(Il, { onOpenExternal: h });
      }
    },
    _ = e.pdpId ? Ue(e.pdpId) : null;
  return (0, W.jsxs)(W.Fragment, {
    children: [
      _ ? (0, W.jsx)(lc, { target: _, onLaunch: d, onOpenItem: l }) : g(e.section),
      (0, W.jsx)(Dd, { onOpenExternal: h }),
      (0, W.jsx)(Su, {
        project: s?.project ?? null,
        onConfirm: (e, t) => s && p(e.id, s.source, t),
        onClose: () => c(null),
        onOpenTools: () => r(t),
      }),
    ],
  });
}
function kd() {
  let { pathname: e } = Ot(),
    { allowed: t } = st(),
    n = Me(e, pe, Ee(ut, t));
  return (
    (0, U.useEffect)(() => {
      xt(`unreal-engine`), bt(`unreal-engine`);
    }, []),
    we(`develop`),
    (0, W.jsx)(`div`, {
      className: Zr.shell,
      "data-component": `DevelopShell`,
      "data-testid": F.pages.unrealEngine,
      children: (0, W.jsx)(`div`, {
        className: Zr.content,
        children: (0, W.jsx)(`div`, {
          className: Zr.surface,
          children: (0, W.jsx)(Od, { nav: n, base: pe }),
        }),
      }),
    })
  );
}
var Ad = !1;
function jd() {
  if (Ad) return;
  Ad = !0;
  let e = [
    nt.thumbUrl,
    s,
    ...Object.values(pt).flatMap((e) => [e.thumbUrl, e.logoUrl]),
    ...Je.flatMap((e) => [e.thumbUrl, e.logoUrl]),
  ];
  for (let t of new Set(e)) {
    if (!t) continue;
    let e = new Image();
    (e.src = t), e.decode().catch(() => {});
  }
}
function Md() {
  return (0, W.jsx)(kd, {});
}
export { Md as UnrealEnginePrototypePage, jd as warmDevelopAssets };
//# sourceMappingURL=UnrealEnginePrototypePage.js.map
