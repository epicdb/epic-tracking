const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/tauri.js",
      "assets/productStateStore.js",
      "assets/rolldown-runtime.js",
      "assets/global.js",
      "assets/global.css",
      "assets/notificationStore.js",
      "assets/downloadStore.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, r as t } from "./rolldown-runtime.js";
import { C as n, _ as r, b as i, i as a, n as o, o as s, u as c } from "./global.js";
var l = (e) => !!e.dispatchFromDevtools && typeof e.dispatch == `function`,
  u = new Map(),
  d = (e) => {
    let t = u.get(e);
    return t ? Object.fromEntries(Object.entries(t.stores).map(([e, t]) => [e, t.getState()])) : {};
  },
  f = (e, t, n) => {
    if (e === void 0) return { type: `untracked`, connection: t.connect(n) };
    let r = u.get(n.name);
    if (r) return { type: `tracked`, store: e, ...r };
    let i = { connection: t.connect(n), stores: {} };
    return u.set(n.name, i), { type: `tracked`, store: e, ...i };
  },
  p = (e, t) => {
    if (t === void 0) return;
    let n = u.get(e);
    n && (delete n.stores[t], Object.keys(n.stores).length === 0 && u.delete(e));
  },
  m = (e) => {
    if (!e) return;
    let t = e.split(`
`),
      n = t.findIndex((e) => e.includes(`api.setState`));
    if (n < 0) return;
    let r = t[n + 1]?.trim() || ``;
    return /.+ (.+) .+/.exec(r)?.[1];
  },
  h =
    (e, t = {}) =>
    (n, r, i) => {
      let { enabled: a, anonymousActionType: o, store: s, ...c } = t,
        u;
      try {
        u = (a ?? !1) && window.__REDUX_DEVTOOLS_EXTENSION__;
      } catch {}
      if (!u) return e(n, r, i);
      let { connection: h, ..._ } = f(s, u, c),
        v = !0;
      (i.setState = (e, t, a) => {
        let l = n(e, t);
        if (!v) return l;
        let u =
          a === void 0
            ? { type: o || m(Error().stack) || `anonymous` }
            : typeof a == `string`
              ? { type: a }
              : a;
        return s === void 0
          ? (h?.send(u, r()), l)
          : (h?.send({ ...u, type: `${s}/${u.type}` }, { ...d(c.name), [s]: i.getState() }), l);
      }),
        (i.devtools = {
          cleanup: () => {
            h && typeof h.unsubscribe == `function` && h.unsubscribe(), p(c.name, s);
          },
        });
      let y = (...e) => {
          let t = v;
          (v = !1), n(...e), (v = t);
        },
        b = e(i.setState, r, i);
      if (
        (_.type === `untracked`
          ? h?.init(b)
          : ((_.stores[_.store] = i),
            h?.init(
              Object.fromEntries(
                Object.entries(_.stores).map(([e, t]) => [e, e === _.store ? b : t.getState()]),
              ),
            )),
        l(i))
      ) {
        let e = i.dispatch;
        i.dispatch = (...t) => {
          e(...t);
        };
      }
      return (
        h.subscribe((e) => {
          switch (e.type) {
            case `ACTION`:
              if (typeof e.payload != `string`) {
                console.error(`[zustand devtools middleware] Unsupported action format`);
                return;
              }
              return g(e.payload, (e) => {
                if (e.type === `__setState`) {
                  if (s === void 0) {
                    y(e.state);
                    return;
                  }
                  Object.keys(e.state).length !== 1 &&
                    console.error(`
                    [zustand devtools middleware] Unsupported __setState action format.
                    When using 'store' option in devtools(), the 'state' should have only one key, which is a value of 'store' that was passed in devtools(),
                    and value of this only key should be a state object. Example: { "type": "__setState", "state": { "abc123Store": { "foo": "bar" } } }
                    `);
                  let t = e.state[s];
                  if (t == null) return;
                  JSON.stringify(i.getState()) !== JSON.stringify(t) && y(t);
                } else l(i) && i.dispatch(e);
              });
            case `DISPATCH`:
              switch (e.payload.type) {
                case `RESET`:
                  return y(b), s === void 0 ? h?.init(i.getState()) : h?.init(d(c.name));
                case `COMMIT`:
                  if (s === void 0) {
                    h?.init(i.getState());
                    return;
                  }
                  return h?.init(d(c.name));
                case `ROLLBACK`:
                  return g(e.state, (e) => {
                    s === void 0 ? (y(e), h?.init(i.getState())) : (y(e[s]), h?.init(d(c.name)));
                  });
                case `JUMP_TO_STATE`:
                case `JUMP_TO_ACTION`:
                  return g(e.state, (e) => {
                    s === void 0
                      ? y(e)
                      : JSON.stringify(i.getState()) !== JSON.stringify(e[s]) && y(e[s]);
                  });
                case `IMPORT_STATE`: {
                  let { nextLiftedState: t } = e.payload,
                    n = t.computedStates.slice(-1)[0]?.state;
                  if (!n) return;
                  y(s === void 0 ? n : n[s]), h?.send(null, t);
                  return;
                }
                case `PAUSE_RECORDING`:
                  return (v = !v);
              }
              return;
          }
        }),
        b
      );
    },
  g = (e, t) => {
    let n;
    try {
      n = JSON.parse(e);
    } catch (e) {
      console.error(`[zustand devtools middleware] Could not parse the received json`, e);
    }
    n !== void 0 && t(n);
  };
function _(e, t) {
  let n;
  try {
    n = e();
  } catch {
    return;
  }
  return {
    getItem: (e) => {
      let r = (e) => (e === null ? null : JSON.parse(e, t?.reviver)),
        i = n.getItem(e) ?? null;
      return i instanceof Promise ? i.then(r) : r(i);
    },
    setItem: (e, r) => n.setItem(e, JSON.stringify(r, t?.replacer)),
    removeItem: (e) => n.removeItem(e),
  };
}
var v = (e) => (t) => {
    try {
      let n = e(t);
      return n instanceof Promise
        ? n
        : {
            then(e) {
              return v(e)(n);
            },
            catch(e) {
              return this;
            },
          };
    } catch (e) {
      return {
        then(e) {
          return this;
        },
        catch(t) {
          return v(t)(e);
        },
      };
    }
  },
  y = (e, t) => (n, r, i) => {
    let a = {
        storage: _(() => window.localStorage),
        partialize: (e) => e,
        version: 0,
        merge: (e, t) => ({ ...t, ...e }),
        ...t,
      },
      o = !1,
      s = 0,
      c = new Set(),
      l = new Set(),
      u = a.storage;
    if (!u)
      return e(
        (...e) => {
          console.warn(
            `[zustand persist middleware] Unable to update item '${a.name}', the given storage is currently unavailable.`,
          ),
            n(...e);
        },
        r,
        i,
      );
    let d = () => {
        let e = a.partialize({ ...r() });
        return u.setItem(a.name, { state: e, version: a.version });
      },
      f = i.setState;
    i.setState = (e, t) => (f(e, t), d());
    let p = e((...e) => (n(...e), d()), r, i);
    i.getInitialState = () => p;
    let m,
      h = () => {
        if (!u) return;
        let e = ++s;
        (o = !1), c.forEach((e) => e(r() ?? p));
        let t = a.onRehydrateStorage?.call(a, r() ?? p) || void 0;
        return v(u.getItem.bind(u))(a.name)
          .then((e) => {
            if (e) {
              if (typeof e.version == `number` && e.version !== a.version) {
                if (a.migrate) {
                  let t = a.migrate(e.state, e.version);
                  return t instanceof Promise ? t.then((e) => [!0, e]) : [!0, t];
                }
                console.error(
                  `State loaded from storage couldn't be migrated since no migrate function was provided`,
                );
              } else return [!1, e.state];
            }
            return [!1, void 0];
          })
          .then((t) => {
            if (e !== s) return;
            let [i, o] = t;
            if (((m = a.merge(o, r() ?? p)), n(m, !0), i)) return d();
          })
          .then(() => {
            e === s && (t?.(r(), void 0), (m = r()), (o = !0), l.forEach((e) => e(m)));
          })
          .catch((n) => {
            e === s && t?.(void 0, n);
          });
      };
    return (
      (i.persist = {
        setOptions: (e) => {
          (a = { ...a, ...e }), e.storage && (u = e.storage);
        },
        clearStorage: () => {
          u?.removeItem(a.name);
        },
        getOptions: () => a,
        rehydrate: () => h(),
        hasHydrated: () => o,
        onHydrate: (e) => (
          c.add(e),
          () => {
            c.delete(e);
          }
        ),
        onFinishHydration: (e) => (
          l.add(e),
          () => {
            l.delete(e);
          }
        ),
      }),
      a.skipHydration || h(),
      m || p
    );
  },
  b = `recentlyPlayed`,
  ee = {
    recentlyPlayed: {
      field: `recentlyPlayed`,
      direction: `desc`,
      label: `Recently played`,
      labelKey: `sort.recentlyPlayed`,
    },
    recentlyPurchased: {
      field: `acquisitionDate`,
      direction: `desc`,
      label: `Recently purchased`,
      labelKey: `sort.recentlyPurchased`,
    },
    "alphabeticalA-Z": {
      field: `name`,
      direction: `asc`,
      label: `Alphabetical A-Z`,
      labelKey: `sort.alphabeticalA-Z`,
    },
    "alphabeticalZ-A": {
      field: `name`,
      direction: `desc`,
      label: `Alphabetical Z-A`,
      labelKey: `sort.alphabeticalZ-A`,
    },
    timePlayed: {
      field: `timePlayed`,
      direction: `desc`,
      label: `Time played`,
      labelKey: `sort.timePlayed`,
    },
  },
  x = `user`;
function te(e) {
  let t = x;
  x = `launcher`;
  try {
    return e();
  } finally {
    x = t;
  }
}
function S(e) {
  c(x === `launcher` ? `Library.SortChanged` : `User.LibrarySortChanged`, e);
}
function C(e) {
  c(x === `launcher` ? `Library.FilterChanged` : `User.LibraryFilterChanged`, e);
}
var ne = {
    viewMode: `grid`,
    lastChangeOrigin: `user`,
    keywordOrigin: `user`,
    sortOrder: b,
    isFilterPanelOpen: !1,
    keywordFilter: ``,
    installedOnly: !1,
    platformFilters: [],
    hasInitializedPlatformDefault: !1,
    genreFilters: [],
    featureFilters: [],
    sourceFilters: [],
    hiddenItems: [],
    hiddenExternalItems: [],
    showHiddenItems: !1,
    hiddenRevealedForSearch: !1,
    currentPage: 1,
    pageSize: 24,
    activeCollection: `games`,
    librarySettingsHydrated: !1,
    libraryAuthoritativeReceived: !1,
    libraryRefreshFailed: !1,
    catalogAuthoritativeReceived: !1,
    coldCatalogHold: `idle`,
    selectedEntry: null,
    selectedEntryAutomatic: !1,
  },
  w = a()(
    h(
      (e, t) => ({
        ...ne,
        setViewMode: (n) => {
          e({ viewMode: n, lastChangeOrigin: x }, !1, `libraryUi/setViewMode`),
            S({ sort_order: t().sortOrder, view_mode: n });
        },
        setSortOrder: (n) => {
          e({ sortOrder: n, currentPage: 1, lastChangeOrigin: x }, !1, `libraryUi/setSortOrder`),
            S({ sort_order: n, view_mode: t().viewMode });
        },
        setFilterPanelOpen: (t) => e({ isFilterPanelOpen: t }, !1, `libraryUi/setFilterPanelOpen`),
        toggleFilterPanel: () =>
          e(
            (e) => ({ isFilterPanelOpen: !e.isFilterPanelOpen }),
            !1,
            `libraryUi/toggleFilterPanel`,
          ),
        setKeywordFilter: (t) =>
          e(
            (e) => ({
              keywordFilter: t,
              keywordOrigin: x,
              currentPage: 1,
              hiddenRevealedForSearch: t.trim() !== `` && e.hiddenRevealedForSearch,
            }),
            !1,
            `libraryUi/setKeywordFilter`,
          ),
        setInstalledOnly: (n) => {
          e(
            { installedOnly: n, currentPage: 1, lastChangeOrigin: x },
            !1,
            `libraryUi/setInstalledOnly`,
          ),
            C({ filter: `installed_only`, value: n, ...T(t()) });
        },
        setPlatformFilters: (n) => {
          e(
            {
              platformFilters: n,
              hasInitializedPlatformDefault: !0,
              currentPage: 1,
              lastChangeOrigin: x,
            },
            !1,
            `libraryUi/setPlatformFilters`,
          ),
            C({ filter: `platform`, values: n.join(`,`), ...T(t()) });
        },
        togglePlatformFilter: (n) => {
          e(
            (e) => ({
              platformFilters: e.platformFilters.includes(n)
                ? e.platformFilters.filter((e) => e !== n)
                : [...e.platformFilters, n],
              hasInitializedPlatformDefault: !0,
              currentPage: 1,
              lastChangeOrigin: x,
            }),
            !1,
            `libraryUi/togglePlatformFilter`,
          ),
            C({ filter: `platform`, values: t().platformFilters.join(`,`), ...T(t()) });
        },
        toggleGenreFilter: (n) => {
          e(
            (e) => ({
              genreFilters: e.genreFilters.includes(n)
                ? e.genreFilters.filter((e) => e !== n)
                : [...e.genreFilters, n],
              currentPage: 1,
              lastChangeOrigin: x,
            }),
            !1,
            `libraryUi/toggleGenreFilter`,
          ),
            C({ filter: `genre`, values: t().genreFilters.join(`,`), ...T(t()) });
        },
        setGenreFilters: (t) =>
          e(
            { genreFilters: t, currentPage: 1, lastChangeOrigin: x },
            !1,
            `libraryUi/setGenreFilters`,
          ),
        toggleFeatureFilter: (n) => {
          e(
            (e) => ({
              featureFilters: e.featureFilters.includes(n)
                ? e.featureFilters.filter((e) => e !== n)
                : [...e.featureFilters, n],
              currentPage: 1,
              lastChangeOrigin: x,
            }),
            !1,
            `libraryUi/toggleFeatureFilter`,
          ),
            C({ filter: `feature`, values: t().featureFilters.join(`,`), ...T(t()) });
        },
        toggleSourceFilter: (t) => {
          e(
            (e) => ({
              sourceFilters: e.sourceFilters.includes(t)
                ? e.sourceFilters.filter((e) => e !== t)
                : [...e.sourceFilters, t],
              currentPage: 1,
            }),
            !1,
            `libraryUi/toggleSourceFilter`,
          );
        },
        setSourceFilters: (t) =>
          e({ sourceFilters: t, currentPage: 1 }, !1, `libraryUi/setSourceFilters`),
        setFeatureFilters: (t) =>
          e(
            { featureFilters: t, currentPage: 1, lastChangeOrigin: x },
            !1,
            `libraryUi/setFeatureFilters`,
          ),
        clearTagFilters: () => {
          let { genreFilters: n, featureFilters: r } = t();
          if (n.length === 0 && r.length === 0) return;
          e(
            { genreFilters: [], featureFilters: [], currentPage: 1, lastChangeOrigin: x },
            !1,
            `libraryUi/clearTagFilters`,
          );
          let i = T(t());
          n.length > 0 && C({ filter: `genre`, values: ``, ...i }),
            r.length > 0 && C({ filter: `feature`, values: ``, ...i });
        },
        setShowHiddenItems: (n) => {
          e(
            { showHiddenItems: n, currentPage: 1, lastChangeOrigin: x },
            !1,
            `libraryUi/setShowHiddenItems`,
          ),
            C({ filter: `show_hidden_items`, value: n, ...T(t()) });
        },
        revealHiddenForSearch: () =>
          e({ hiddenRevealedForSearch: !0, currentPage: 1 }, !1, `libraryUi/revealHiddenForSearch`),
        endHiddenReveal: () => {
          t().hiddenRevealedForSearch &&
            e({ hiddenRevealedForSearch: !1 }, !1, `libraryUi/endHiddenReveal`);
        },
        setHiddenItems: (t) => e({ hiddenItems: t }, !1, `libraryUi/setHiddenItems`),
        setHiddenExternalItems: (t) =>
          e({ hiddenExternalItems: t }, !1, `libraryUi/setHiddenExternalItems`),
        setCurrentPage: (t) => e({ currentPage: t }, !1, `libraryUi/setCurrentPage`),
        setPageSize: (t) => e({ pageSize: t, currentPage: 1 }, !1, `libraryUi/setPageSize`),
        setLibraryAuthoritativeReceived: (t) =>
          e({ libraryAuthoritativeReceived: t }, !1, `libraryUi/setLibraryAuthoritativeReceived`),
        setLibraryRefreshFailed: (t) =>
          e({ libraryRefreshFailed: t }, !1, `libraryUi/setLibraryRefreshFailed`),
        setCatalogAuthoritativeReceived: (t) =>
          e({ catalogAuthoritativeReceived: t }, !1, `libraryUi/setCatalogAuthoritativeReceived`),
        armColdCatalogHold: () => {
          t().coldCatalogHold === `idle` &&
            e({ coldCatalogHold: `holding` }, !1, `libraryUi/armColdCatalogHold`);
        },
        releaseColdCatalogHold: () => {
          t().coldCatalogHold !== `released` &&
            e({ coldCatalogHold: `released` }, !1, `libraryUi/releaseColdCatalogHold`);
        },
        resetColdCatalogHold: () => {
          t().coldCatalogHold !== `idle` &&
            e({ coldCatalogHold: `idle` }, !1, `libraryUi/resetColdCatalogHold`);
        },
        resetFilters: () => {
          e(
            {
              keywordFilter: ``,
              installedOnly: !1,
              platformFilters: [],
              hasInitializedPlatformDefault: !0,
              genreFilters: [],
              featureFilters: [],
              sourceFilters: [],
              hiddenRevealedForSearch: !1,
              currentPage: 1,
              keywordOrigin: x,
              lastChangeOrigin: x,
            },
            !1,
            `libraryUi/resetFilters`,
          ),
            C({ filter: `reset`, ...T(t()) });
        },
        resetForAccountChange: () => e({ ...ne }, !1, `libraryUi/resetForAccountChange`),
        resetPage: () => e({ currentPage: 1 }, !1, `libraryUi/resetPage`),
        setActiveCollection: (t) =>
          e(
            (e) => ({
              activeCollection: t,
              currentPage: 1,
              hiddenRevealedForSearch: t === e.activeCollection && e.hiddenRevealedForSearch,
            }),
            !1,
            `libraryUi/setActiveCollection`,
          ),
        setSelectedEntry: (t) =>
          e({ selectedEntry: t, selectedEntryAutomatic: !1 }, !1, `libraryUi/setSelectedEntry`),
        seedSelectedEntry: (t) =>
          e({ selectedEntry: t, selectedEntryAutomatic: !0 }, !1, `libraryUi/seedSelectedEntry`),
      }),
      { name: `library-ui-store` },
    ),
  );
function re(e) {
  return e.showHiddenItems || e.hiddenRevealedForSearch;
}
function ie(e) {
  let t = 0;
  return (
    (t += e.platformFilters.length),
    (t += e.genreFilters.length),
    (t += e.featureFilters.length),
    (t += e.sourceFilters.length),
    e.installedOnly && (t += 1),
    t
  );
}
function T(e) {
  let t = e.keywordFilter.trim();
  return {
    active_installed_only: e.installedOnly,
    active_platform_filter_count: e.platformFilters.length,
    active_platform_filters: e.platformFilters.join(`,`),
    active_has_keyword: t.length > 0,
    active_keyword_length: t.length,
    active_show_hidden_items: e.showHiddenItems,
    active_hidden_count: e.hiddenItems.length,
  };
}
var ae = t(n(), 1),
  oe = 5e3,
  E = new Set(),
  D = new Set(),
  O,
  k = !1;
function A() {
  for (let e of D) e();
}
function j(e) {
  E.has(e) || (E.add(e), A());
}
function M(e) {
  return k || E.has(e);
}
function se(e) {
  return E.has(e);
}
function ce(e) {
  return (
    D.add(e),
    !O &&
      !k &&
      (O = setTimeout(() => {
        (k = !0), A();
      }, oe)),
    () => {
      D.delete(e);
    }
  );
}
function le(e) {
  return (0, ae.useSyncExternalStore)(ce, () => e.every(M));
}
function ue(e, t) {
  return M(e)
    ? Promise.resolve()
    : new Promise((n) => {
        let r = () => {
            clearTimeout(a), D.delete(i), n();
          },
          i = () => {
            M(e) && r();
          },
          a = setTimeout(r, t);
        D.add(i);
      });
}
var N = [o.libraryGrid.card, o.libraryGrid.listRow]
  .map((e) => `[data-testid="${e}"] img`)
  .join(`, `);
function P(e) {
  let t = e.getBoundingClientRect();
  return (
    t.width > 0 &&
    t.height > 0 &&
    t.bottom > 0 &&
    t.right > 0 &&
    t.top < window.innerHeight &&
    t.left < window.innerWidth
  );
}
var de = 250,
  F = new Set();
function fe() {
  if (typeof document > `u`) return;
  for (let e of F) e();
  let e = [...document.querySelectorAll(N)].filter((e) => !e.complete && P(e)),
    t = e.length;
  if (t === 0) {
    j(`covers`);
    return;
  }
  let n = () => {
    --t, t === 0 && j(`covers`);
  };
  for (let t of e)
    t.addEventListener(`load`, n, { once: !0 }), t.addEventListener(`error`, n, { once: !0 });
}
var pe = `[data-testid="${o.libraryGrid.card}"][data-cover-pending]`;
function I() {
  return !se(`landing`) ||
    w.getState().coldCatalogHold === `holding` ||
    [...document.querySelectorAll(pe)].some(P)
    ? !1
    : [...document.querySelectorAll(N)].every((e) => e.complete || !P(e));
}
function me(e) {
  return typeof document > `u` || I()
    ? Promise.resolve()
    : new Promise((t) => {
        let n = he(() => a()),
          r = ge(n.recheck),
          i = setTimeout(a, e);
        function a() {
          clearTimeout(i), n.cancel(), r(), t();
        }
      });
}
function he(e) {
  let t = null,
    n = null,
    r = -1 / 0,
    i = () => {
      (n = null), (r = Date.now()), I() && e();
    };
  return {
    recheck: () => {
      if (t !== null || n !== null) return;
      let e = Math.max(0, r + de - Date.now());
      t = setTimeout(() => {
        (t = null), (n = requestAnimationFrame(i));
      }, e);
    },
    cancel: () => {
      t !== null && clearTimeout(t), n !== null && cancelAnimationFrame(n);
    },
  };
}
var L = [`load`, `error`, `scroll`];
function ge(e) {
  let t = new MutationObserver(e);
  t.observe(document.body, {
    subtree: !0,
    childList: !0,
    attributes: !0,
    attributeFilter: [`src`, `data-cover-pending`],
  });
  for (let t of L) document.addEventListener(t, e, !0);
  window.addEventListener(`resize`, e);
  let n = w.subscribe((t, n) => {
    t.coldCatalogHold !== n.coldCatalogHold && e();
  });
  return (
    F.add(e),
    () => {
      t.disconnect();
      for (let t of L) document.removeEventListener(t, e, !0);
      window.removeEventListener(`resize`, e), n(), F.delete(e);
    }
  );
}
var _e = {
  STARTUP_PROCESS_START: `startup:process-start`,
  STARTUP_WEBVIEW_CREATED: `startup:webview-created`,
  STARTUP_FIRST_IPC: `startup:first-ipc`,
  STARTUP_CACHE_READ_START: `startup:cache-read:start`,
  STARTUP_CACHE_READ_END: `startup:cache-read:end`,
  STARTUP_AUTH_CHECK_START: `startup:auth-check:start`,
  STARTUP_AUTH_CHECK_END: `startup:auth-check:end`,
  STARTUP_FMP: `startup:fmp`,
  STARTUP_JS_PARSE: `startup:js-parse`,
  STARTUP_REACT_RENDER: `startup:react-render`,
  STARTUP_COLD_START_TOTAL: `startup:cold-start-total`,
  INPUT_KEYSTROKE_SEARCH: `input:keystroke:search`,
  INPUT_PAINT_SEARCH: `input:paint:search`,
  SCROLL_FRAME_DROP: `scroll:frame-drop`,
  SCROLL_SESSION_START: `scroll:session:start`,
  SCROLL_SESSION_END: `scroll:session:end`,
  SORT_START: `sort:start`,
  SORT_PAINT: `sort:paint`,
  FILTER_START: `filter:start`,
  FILTER_PAINT: `filter:paint`,
  MEMORY_SAMPLE: `memory:sample`,
  BUDGET_VIOLATION_RENDER: `budget:violation:render`,
  BUDGET_VIOLATION_IPC: `budget:violation:ipc`,
  BUDGET_VIOLATION_MEMORY: `budget:violation:memory`,
};
function R(e, t) {
  if (typeof performance > `u` || typeof performance.mark != `function`) return !1;
  try {
    return performance.mark(e, t), !0;
  } catch {
    return !1;
  }
}
function z(e, t, n) {
  if (typeof performance > `u` || typeof performance.measure != `function`) return null;
  try {
    return typeof t == `string` ? performance.measure(e, t, n) : performance.measure(e, t);
  } catch {
    return null;
  }
}
var ve = [
  `process-start`,
  `html-loaded`,
  `webview-init`,
  `js-parse`,
  `react-render`,
  `react-commit`,
  `fmp`,
  `landing-content`,
  `landing-painted`,
  `auth-restore-complete`,
  `library-data-loaded`,
  `first-grid-render`,
];
function B() {
  return (
    typeof performance < `u` &&
    typeof performance.mark == `function` &&
    typeof performance.measure == `function`
  );
}
var V = null,
  H = !1,
  U = null;
async function ye() {
  if (!H) {
    try {
      let { invoke: e } = await s(
          async () => {
            let { invoke: e } = await Promise.resolve().then(() => Q);
            return { invoke: e };
          },
          void 0,
        ),
        t = await e(`get_startup_info`),
        n = Date.now();
      (V = performance.now() - (n - t.processStartMs)), (H = !0);
    } catch {
      (V = 0), (H = !0);
    }
    Ae();
  }
}
function be() {
  if (!B() || V === null) return null;
  if (U !== null) return U;
  try {
    let e = performance.now();
    return (U = e - V), z(_e.STARTUP_COLD_START_TOTAL, { start: V, end: e }), U;
  } catch {
    return null;
  }
}
function W(e) {
  if (!B() || V === null) return;
  let t = performance.getEntriesByName(`startup:${e}`)[0];
  if (!t) return;
  let n = t.startTime - V;
  return Number.isFinite(n) && n >= 0 ? n : void 0;
}
function xe() {
  if (V === null) return null;
  let e = {},
    t = W(`landing-content`),
    n = W(`fmp`),
    r = t === void 0 ? (U ?? void 0) : Math.max(t, n ?? t);
  r !== void 0 && (e.cold_start_ms = Math.round(r)), n !== void 0 && (e.fmp_ms = Math.round(n));
  let i = W(`react-render`);
  i !== void 0 && (e.react_render_ms = Math.round(i));
  let a = W(`js-parse`);
  return a !== void 0 && (e.js_parse_ms = Math.round(a)), e;
}
function G() {
  return B() ? performance.getEntriesByName(`startup:landing-content`).length > 0 : !1;
}
function Se() {
  return B() ? performance.getEntriesByName(`startup:fmp`).length > 0 : !1;
}
var Ce = new Set([`library`, `ftue`, `sisu`, `store`, `develop`, `fab`]);
function we(e) {
  return Ce.has(e);
}
var K = null,
  q = !1;
function Te(e) {
  K === null && !q && (K = e);
}
function Ee() {
  q = !0;
}
function De() {
  return K;
}
function Oe(e) {
  K !== e || G() || Z(`landing-content`);
}
var J = new Set(ve.filter((e) => e !== `process-start` && e !== `webview-init`)),
  Y = [],
  ke = new Set();
function X(e) {
  if (!J.has(e) || ke.has(e)) return;
  if (V === null) {
    Y.push(e);
    return;
  }
  let t = performance.getEntriesByName(`startup:${e}`)[0];
  if (!t) return;
  let n = t.startTime - V;
  !Number.isFinite(n) ||
    n < 0 ||
    (ke.add(e),
    (async () => {
      try {
        let { invoke: t } = await s(
          async () => {
            let { invoke: e } = await Promise.resolve().then(() => Q);
            return { invoke: e };
          },
          void 0,
        );
        await t(`record_frontend_startup_phase`, { phase: e, ms: n });
      } catch {}
    })());
}
function Ae() {
  let e = Y.splice(0, Y.length);
  for (let t of e) X(t);
  if (typeof performance < `u` && typeof performance.getEntriesByName == `function`)
    for (let e of J) performance.getEntriesByName(`startup:${e}`).length > 0 && X(e);
}
function Z(e) {
  R(`startup:${e}`),
    e === `fmp` && be(),
    e === `landing-content` && Ne(() => Z(`landing-painted`)),
    X(e);
}
var je = !1;
function Me() {
  je || ((je = !0), j(`landing`), Ne(fe));
}
function Ne(e) {
  typeof requestAnimationFrame == `function` &&
    typeof MessageChannel == `function` &&
    requestAnimationFrame(() => {
      let t = new MessageChannel();
      (t.port1.onmessage = () => e()), t.port2.postMessage(null);
    });
}
var Pe = !1;
function Fe() {
  Pe || ((Pe = !0), Z(`react-commit`));
}
function Ie(e) {
  R(`nav:start:${e}`);
}
function Le(e) {
  let t = `nav:start:${e}`,
    n = `nav:end:${e}`,
    r = `nav:duration:${e}`;
  R(n),
    z(r, t, n),
    Re(() => {
      performance.clearMarks(t), performance.clearMarks(n), performance.clearMeasures(r);
    });
}
function Re(e) {
  if (typeof performance < `u` && typeof performance.clearMarks == `function`)
    try {
      e();
    } catch {}
}
function ze(e) {
  if (!B()) return () => {};
  let t = `ipc:${e}`,
    n = performance.now();
  return () => {
    try {
      performance.measure(t, { start: n, end: performance.now() });
    } catch {
    } finally {
      try {
        performance.clearMeasures(t);
      } catch {}
    }
  };
}
function Be(e) {
  R(`render:complete:${e}`);
}
function Ve(e) {
  R(`error:${e}`);
}
var Q = e({ invoke: () => Ue });
function $() {
  if (!(`__TAURI_INTERNALS__` in window)) return !1;
  let e = window.__TAURI_INTERNALS__;
  return !(typeof e == `object` && e && e.__eglMockShim === !0);
}
function He(e) {
  return $() ? new r(e) : void 0;
}
async function Ue(e, t) {
  let n = ze(e);
  try {
    if ($()) {
      let r = await i(e, t);
      return n(), r;
    }
    let { handleMockCommand: r } = await s(
        async () => {
          let { handleMockCommand: e } = await import(`./tauri.js`);
          return { handleMockCommand: e };
        },
        __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
      ),
      a = r(e, t);
    return n(), a;
  } catch (e) {
    throw (n(), e);
  }
}
export {
  _ as A,
  le as C,
  ie as D,
  te as E,
  y as M,
  re as O,
  j as S,
  ee as T,
  Fe as _,
  Te as a,
  Me as b,
  ye as c,
  we as d,
  G as f,
  Ie as g,
  Le as h,
  $ as i,
  h as j,
  w as k,
  Se as l,
  Oe as m,
  Ue as n,
  Ee as o,
  Ve as p,
  Q as r,
  xe as s,
  He as t,
  De as u,
  Be as v,
  ue as w,
  me as x,
  Z as y,
};
//# sourceMappingURL=ipc.js.map
