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
      "assets/applyEdit.js",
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
  ee = (e, t, n) => {
    if (e === void 0) return { type: `untracked`, connection: t.connect(n) };
    let r = u.get(n.name);
    if (r) return { type: `tracked`, store: e, ...r };
    let i = { connection: t.connect(n), stores: {} };
    return u.set(n.name, i), { type: `tracked`, store: e, ...i };
  },
  f = (e, t) => {
    if (t === void 0) return;
    let n = u.get(e);
    n && (delete n.stores[t], Object.keys(n.stores).length === 0 && u.delete(e));
  },
  p = (e) => {
    if (!e) return;
    let t = e.split(`
`),
      n = t.findIndex((e) => e.includes(`api.setState`));
    if (n < 0) return;
    let r = t[n + 1]?.trim() || ``;
    return /.+ (.+) .+/.exec(r)?.[1];
  },
  m =
    (e, t = {}) =>
    (n, r, i) => {
      let { enabled: a, anonymousActionType: o, store: s, ...c } = t,
        u;
      try {
        u = (a ?? !1) && window.__REDUX_DEVTOOLS_EXTENSION__;
      } catch {}
      if (!u) return e(n, r, i);
      let { connection: m, ...g } = ee(s, u, c),
        _ = !0;
      (i.setState = (e, t, a) => {
        let l = n(e, t);
        if (!_) return l;
        let u =
          a === void 0
            ? { type: o || p(Error().stack) || `anonymous` }
            : typeof a == `string`
              ? { type: a }
              : a;
        return s === void 0
          ? (m?.send(u, r()), l)
          : (m?.send({ ...u, type: `${s}/${u.type}` }, { ...d(c.name), [s]: i.getState() }), l);
      }),
        (i.devtools = {
          cleanup: () => {
            m && typeof m.unsubscribe == `function` && m.unsubscribe(), f(c.name, s);
          },
        });
      let v = (...e) => {
          let t = _;
          (_ = !1), n(...e), (_ = t);
        },
        y = e(i.setState, r, i);
      if (
        (g.type === `untracked`
          ? m?.init(y)
          : ((g.stores[g.store] = i),
            m?.init(
              Object.fromEntries(
                Object.entries(g.stores).map(([e, t]) => [e, e === g.store ? y : t.getState()]),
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
        m.subscribe((e) => {
          switch (e.type) {
            case `ACTION`:
              if (typeof e.payload != `string`) {
                console.error(`[zustand devtools middleware] Unsupported action format`);
                return;
              }
              return h(e.payload, (e) => {
                if (e.type === `__setState`) {
                  if (s === void 0) {
                    v(e.state);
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
                  JSON.stringify(i.getState()) !== JSON.stringify(t) && v(t);
                } else l(i) && i.dispatch(e);
              });
            case `DISPATCH`:
              switch (e.payload.type) {
                case `RESET`:
                  return v(y), s === void 0 ? m?.init(i.getState()) : m?.init(d(c.name));
                case `COMMIT`:
                  if (s === void 0) {
                    m?.init(i.getState());
                    return;
                  }
                  return m?.init(d(c.name));
                case `ROLLBACK`:
                  return h(e.state, (e) => {
                    s === void 0 ? (v(e), m?.init(i.getState())) : (v(e[s]), m?.init(d(c.name)));
                  });
                case `JUMP_TO_STATE`:
                case `JUMP_TO_ACTION`:
                  return h(e.state, (e) => {
                    s === void 0
                      ? v(e)
                      : JSON.stringify(i.getState()) !== JSON.stringify(e[s]) && v(e[s]);
                  });
                case `IMPORT_STATE`: {
                  let { nextLiftedState: t } = e.payload,
                    n = t.computedStates.slice(-1)[0]?.state;
                  if (!n) return;
                  v(s === void 0 ? n : n[s]), m?.send(null, t);
                  return;
                }
                case `PAUSE_RECORDING`:
                  return (_ = !_);
              }
              return;
          }
        }),
        y
      );
    },
  h = (e, t) => {
    let n;
    try {
      n = JSON.parse(e);
    } catch (e) {
      console.error(`[zustand devtools middleware] Could not parse the received json`, e);
    }
    n !== void 0 && t(n);
  };
function g(e, t) {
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
var _ = (e) => (t) => {
    try {
      let n = e(t);
      return n instanceof Promise
        ? n
        : {
            then(e) {
              return _(e)(n);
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
          return _(t)(e);
        },
      };
    }
  },
  v = (e, t) => (n, r, i) => {
    let a = {
        storage: g(() => window.localStorage),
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
      ee = i.setState;
    i.setState = (e, t) => (ee(e, t), d());
    let f = e((...e) => (n(...e), d()), r, i);
    i.getInitialState = () => f;
    let p,
      m = () => {
        if (!u) return;
        let e = ++s;
        (o = !1), c.forEach((e) => e(r() ?? f));
        let t = a.onRehydrateStorage?.call(a, r() ?? f) || void 0;
        return _(u.getItem.bind(u))(a.name)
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
            if (((p = a.merge(o, r() ?? f)), n(p, !0), i)) return d();
          })
          .then(() => {
            e === s && (t?.(r(), void 0), (p = r()), (o = !0), l.forEach((e) => e(p)));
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
        rehydrate: () => m(),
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
      a.skipHydration || m(),
      p || f
    );
  },
  y = `recentlyPlayed`,
  te = {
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
  b = `user`;
function ne(e) {
  let t = b;
  b = `launcher`;
  try {
    return e();
  } finally {
    b = t;
  }
}
function x(e) {
  c(b === `launcher` ? `Library.SortChanged` : `User.LibrarySortChanged`, e);
}
function S(e) {
  c(b === `launcher` ? `Library.FilterChanged` : `User.LibraryFilterChanged`, e);
}
var C = {
  viewMode: `grid`,
  lastChangeOrigin: `user`,
  keywordOrigin: `user`,
  sortOrder: y,
  keepItemOrder: !1,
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
  activeCollection: `home`,
  librarySettingsHydrated: !1,
  libraryAuthoritativeReceived: !1,
  libraryRefreshFailed: !1,
  catalogAuthoritativeReceived: !1,
  coldCatalogHold: `idle`,
  selectedEntry: null,
  selectedEntryAutomatic: !1,
};
function w(e, t = `library-ui-store`) {
  return a()(
    m(
      (t, n) => ({
        ...C,
        ...e,
        setViewMode: (e) => {
          t({ viewMode: e, lastChangeOrigin: b }, !1, `libraryUi/setViewMode`),
            x({ sort_order: n().sortOrder, view_mode: e });
        },
        setSortOrder: (e) => {
          t(
            { sortOrder: e, keepItemOrder: !1, currentPage: 1, lastChangeOrigin: b },
            !1,
            `libraryUi/setSortOrder`,
          ),
            x({ sort_order: e, view_mode: n().viewMode });
        },
        setFilterPanelOpen: (e) => t({ isFilterPanelOpen: e }, !1, `libraryUi/setFilterPanelOpen`),
        toggleFilterPanel: () =>
          t(
            (e) => ({ isFilterPanelOpen: !e.isFilterPanelOpen }),
            !1,
            `libraryUi/toggleFilterPanel`,
          ),
        setKeywordFilter: (e) =>
          t(
            (t) => ({
              keywordFilter: e,
              keywordOrigin: b,
              currentPage: 1,
              hiddenRevealedForSearch: e.trim() !== `` && t.hiddenRevealedForSearch,
            }),
            !1,
            `libraryUi/setKeywordFilter`,
          ),
        setInstalledOnly: (e) => {
          t(
            { installedOnly: e, currentPage: 1, lastChangeOrigin: b },
            !1,
            `libraryUi/setInstalledOnly`,
          ),
            S({ filter: `installed_only`, value: e, ...E(n()) });
        },
        setPlatformFilters: (e) => {
          t(
            {
              platformFilters: e,
              hasInitializedPlatformDefault: !0,
              currentPage: 1,
              lastChangeOrigin: b,
            },
            !1,
            `libraryUi/setPlatformFilters`,
          ),
            S({ filter: `platform`, values: e.join(`,`), ...E(n()) });
        },
        togglePlatformFilter: (e) => {
          t(
            (t) => ({
              platformFilters: t.platformFilters.includes(e)
                ? t.platformFilters.filter((t) => t !== e)
                : [...t.platformFilters, e],
              hasInitializedPlatformDefault: !0,
              currentPage: 1,
              lastChangeOrigin: b,
            }),
            !1,
            `libraryUi/togglePlatformFilter`,
          ),
            S({ filter: `platform`, values: n().platformFilters.join(`,`), ...E(n()) });
        },
        toggleGenreFilter: (e) => {
          t(
            (t) => ({
              genreFilters: t.genreFilters.includes(e)
                ? t.genreFilters.filter((t) => t !== e)
                : [...t.genreFilters, e],
              currentPage: 1,
              lastChangeOrigin: b,
            }),
            !1,
            `libraryUi/toggleGenreFilter`,
          ),
            S({ filter: `genre`, values: n().genreFilters.join(`,`), ...E(n()) });
        },
        setGenreFilters: (e) =>
          t(
            { genreFilters: e, currentPage: 1, lastChangeOrigin: b },
            !1,
            `libraryUi/setGenreFilters`,
          ),
        toggleFeatureFilter: (e) => {
          t(
            (t) => ({
              featureFilters: t.featureFilters.includes(e)
                ? t.featureFilters.filter((t) => t !== e)
                : [...t.featureFilters, e],
              currentPage: 1,
              lastChangeOrigin: b,
            }),
            !1,
            `libraryUi/toggleFeatureFilter`,
          ),
            S({ filter: `feature`, values: n().featureFilters.join(`,`), ...E(n()) });
        },
        toggleSourceFilter: (e) => {
          t(
            (t) => ({
              sourceFilters: t.sourceFilters.includes(e)
                ? t.sourceFilters.filter((t) => t !== e)
                : [...t.sourceFilters, e],
              currentPage: 1,
            }),
            !1,
            `libraryUi/toggleSourceFilter`,
          );
        },
        setSourceFilters: (e) =>
          t({ sourceFilters: e, currentPage: 1 }, !1, `libraryUi/setSourceFilters`),
        setFeatureFilters: (e) =>
          t(
            { featureFilters: e, currentPage: 1, lastChangeOrigin: b },
            !1,
            `libraryUi/setFeatureFilters`,
          ),
        clearTagFilters: () => {
          let { genreFilters: e, featureFilters: r } = n();
          if (e.length === 0 && r.length === 0) return;
          t(
            { genreFilters: [], featureFilters: [], currentPage: 1, lastChangeOrigin: b },
            !1,
            `libraryUi/clearTagFilters`,
          );
          let i = E(n());
          e.length > 0 && S({ filter: `genre`, values: ``, ...i }),
            r.length > 0 && S({ filter: `feature`, values: ``, ...i });
        },
        setShowHiddenItems: (e) => {
          t(
            { showHiddenItems: e, currentPage: 1, lastChangeOrigin: b },
            !1,
            `libraryUi/setShowHiddenItems`,
          ),
            S({ filter: `show_hidden_items`, value: e, ...E(n()) });
        },
        revealHiddenForSearch: () =>
          t({ hiddenRevealedForSearch: !0, currentPage: 1 }, !1, `libraryUi/revealHiddenForSearch`),
        endHiddenReveal: () => {
          n().hiddenRevealedForSearch &&
            t({ hiddenRevealedForSearch: !1 }, !1, `libraryUi/endHiddenReveal`);
        },
        setHiddenItems: (e) => t({ hiddenItems: e }, !1, `libraryUi/setHiddenItems`),
        setHiddenExternalItems: (e) =>
          t({ hiddenExternalItems: e }, !1, `libraryUi/setHiddenExternalItems`),
        setCurrentPage: (e) => t({ currentPage: e }, !1, `libraryUi/setCurrentPage`),
        setPageSize: (e) => t({ pageSize: e, currentPage: 1 }, !1, `libraryUi/setPageSize`),
        setLibraryAuthoritativeReceived: (e) =>
          t({ libraryAuthoritativeReceived: e }, !1, `libraryUi/setLibraryAuthoritativeReceived`),
        setLibraryRefreshFailed: (e) =>
          t({ libraryRefreshFailed: e }, !1, `libraryUi/setLibraryRefreshFailed`),
        setCatalogAuthoritativeReceived: (e) =>
          t({ catalogAuthoritativeReceived: e }, !1, `libraryUi/setCatalogAuthoritativeReceived`),
        armColdCatalogHold: () => {
          n().coldCatalogHold === `idle` &&
            t({ coldCatalogHold: `holding` }, !1, `libraryUi/armColdCatalogHold`);
        },
        releaseColdCatalogHold: () => {
          n().coldCatalogHold !== `released` &&
            t({ coldCatalogHold: `released` }, !1, `libraryUi/releaseColdCatalogHold`);
        },
        resetColdCatalogHold: () => {
          n().coldCatalogHold !== `idle` &&
            t({ coldCatalogHold: `idle` }, !1, `libraryUi/resetColdCatalogHold`);
        },
        resetFilters: () => {
          t(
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
              keywordOrigin: b,
              lastChangeOrigin: b,
            },
            !1,
            `libraryUi/resetFilters`,
          ),
            S({ filter: `reset`, ...E(n()) });
        },
        resetForAccountChange: () => t({ ...C }, !1, `libraryUi/resetForAccountChange`),
        resetPage: () => t({ currentPage: 1 }, !1, `libraryUi/resetPage`),
        setActiveCollection: (e) =>
          t(
            (t) => ({
              activeCollection: e,
              currentPage: 1,
              hiddenRevealedForSearch: e === t.activeCollection && t.hiddenRevealedForSearch,
            }),
            !1,
            `libraryUi/setActiveCollection`,
          ),
        setSelectedEntry: (e) =>
          t({ selectedEntry: e, selectedEntryAutomatic: !1 }, !1, `libraryUi/setSelectedEntry`),
        seedSelectedEntry: (e) =>
          t({ selectedEntry: e, selectedEntryAutomatic: !0 }, !1, `libraryUi/seedSelectedEntry`),
      }),
      { name: t },
    ),
  );
}
var T = w();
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
function E(e) {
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
  D = new Set(),
  O = new Set(),
  k,
  A = !1;
function se() {
  for (let e of O) e();
}
function j(e) {
  D.has(e) || (D.add(e), se());
}
function M(e) {
  return A || D.has(e);
}
function ce(e) {
  return D.has(e);
}
function le(e) {
  return (
    O.add(e),
    !k &&
      !A &&
      (k = setTimeout(() => {
        (A = !0), se();
      }, oe)),
    () => {
      O.delete(e);
    }
  );
}
function ue(e) {
  return (0, ae.useSyncExternalStore)(le, () => e.every(M));
}
function de(e, t) {
  return M(e)
    ? Promise.resolve()
    : new Promise((n) => {
        let r = () => {
            clearTimeout(a), O.delete(i), n();
          },
          i = () => {
            M(e) && r();
          },
          a = setTimeout(r, t);
        O.add(i);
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
var fe = 250,
  F = new Set();
function pe() {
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
var me = `[data-testid="${o.libraryGrid.card}"][data-cover-pending]`;
function he() {
  return !ce(`landing`) ||
    T.getState().coldCatalogHold === `holding` ||
    [...document.querySelectorAll(me)].some(P)
    ? !1
    : [...document.querySelectorAll(N)].every((e) => e.complete || !P(e));
}
function ge(e) {
  return typeof document > `u` || he()
    ? Promise.resolve()
    : new Promise((t) => {
        let n = _e(() => a()),
          r = ve(n.recheck),
          i = setTimeout(a, e);
        function a() {
          clearTimeout(i), n.cancel(), r(), t();
        }
      });
}
function _e(e) {
  let t = null,
    n = null,
    r = -1 / 0,
    i = () => {
      (n = null), (r = Date.now()), he() && e();
    };
  return {
    recheck: () => {
      if (t !== null || n !== null) return;
      let e = Math.max(0, r + fe - Date.now());
      t = setTimeout(() => {
        (t = null), (n = requestAnimationFrame(i));
      }, e);
    },
    cancel: () => {
      t !== null && clearTimeout(t), n !== null && cancelAnimationFrame(n);
    },
  };
}
var I = [`load`, `error`, `scroll`];
function ve(e) {
  let t = new MutationObserver(e);
  t.observe(document.body, {
    subtree: !0,
    childList: !0,
    attributes: !0,
    attributeFilter: [`src`, `data-cover-pending`],
  });
  for (let t of I) document.addEventListener(t, e, !0);
  window.addEventListener(`resize`, e);
  let n = T.subscribe((t, n) => {
    t.coldCatalogHold !== n.coldCatalogHold && e();
  });
  return (
    F.add(e),
    () => {
      t.disconnect();
      for (let t of I) document.removeEventListener(t, e, !0);
      window.removeEventListener(`resize`, e), n(), F.delete(e);
    }
  );
}
var ye = {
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
function L(e, t) {
  if (typeof performance > `u` || typeof performance.mark != `function`) return !1;
  try {
    return performance.mark(e, t), !0;
  } catch {
    return !1;
  }
}
function R(e, t, n) {
  if (typeof performance > `u` || typeof performance.measure != `function`) return null;
  try {
    return typeof t == `string` ? performance.measure(e, t, n) : performance.measure(e, t);
  } catch {
    return null;
  }
}
var be = [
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
function z() {
  return (
    typeof performance < `u` &&
    typeof performance.mark == `function` &&
    typeof performance.measure == `function`
  );
}
var B = null,
  V = !1,
  H = null;
async function xe() {
  if (!V) {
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
      (B = performance.now() - (n - t.processStartMs)), (V = !0);
    } catch {
      (B = 0), (V = !0);
    }
    je();
  }
}
function Se() {
  if (!z() || B === null) return null;
  if (H !== null) return H;
  try {
    let e = performance.now();
    return (H = e - B), R(ye.STARTUP_COLD_START_TOTAL, { start: B, end: e }), H;
  } catch {
    return null;
  }
}
function U(e) {
  if (!z() || B === null) return;
  let t = performance.getEntriesByName(`startup:${e}`)[0];
  if (!t) return;
  let n = t.startTime - B;
  return Number.isFinite(n) && n >= 0 ? n : void 0;
}
function Ce() {
  if (B === null) return null;
  let e = {},
    t = U(`landing-content`),
    n = U(`fmp`),
    r = t === void 0 ? (H ?? void 0) : Math.max(t, n ?? t);
  r !== void 0 && (e.cold_start_ms = Math.round(r)), n !== void 0 && (e.fmp_ms = Math.round(n));
  let i = U(`react-render`);
  i !== void 0 && (e.react_render_ms = Math.round(i));
  let a = U(`js-parse`);
  return a !== void 0 && (e.js_parse_ms = Math.round(a)), e;
}
function W() {
  return z() ? performance.getEntriesByName(`startup:landing-content`).length > 0 : !1;
}
function we() {
  return z() ? performance.getEntriesByName(`startup:fmp`).length > 0 : !1;
}
var Te = new Set([`library`, `ftue`, `sisu`, `store`, `develop`, `fab`]);
function Ee(e) {
  return Te.has(e);
}
var G = null,
  K = !1;
function De(e) {
  G === null && !K && (G = e);
}
function Oe() {
  K = !0;
}
function ke() {
  return G;
}
function Ae(e) {
  G !== e || W() || Z(`landing-content`);
}
var q = new Set(be.filter((e) => e !== `process-start` && e !== `webview-init`)),
  J = [],
  Y = new Set();
function X(e) {
  if (!q.has(e) || Y.has(e)) return;
  if (B === null) {
    J.push(e);
    return;
  }
  let t = performance.getEntriesByName(`startup:${e}`)[0];
  if (!t) return;
  let n = t.startTime - B;
  !Number.isFinite(n) ||
    n < 0 ||
    (Y.add(e),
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
function je() {
  let e = J.splice(0, J.length);
  for (let t of e) X(t);
  if (typeof performance < `u` && typeof performance.getEntriesByName == `function`)
    for (let e of q) performance.getEntriesByName(`startup:${e}`).length > 0 && X(e);
}
function Z(e) {
  L(`startup:${e}`),
    e === `fmp` && Se(),
    e === `landing-content` && Pe(() => Z(`landing-painted`)),
    X(e);
}
var Me = !1;
function Ne() {
  Me || ((Me = !0), j(`landing`), Pe(pe));
}
function Pe(e) {
  typeof requestAnimationFrame == `function` &&
    typeof MessageChannel == `function` &&
    requestAnimationFrame(() => {
      let t = new MessageChannel();
      (t.port1.onmessage = () => e()), t.port2.postMessage(null);
    });
}
var Fe = !1;
function Ie() {
  Fe || ((Fe = !0), Z(`react-commit`));
}
function Le(e) {
  L(`nav:start:${e}`);
}
function Re(e) {
  let t = `nav:start:${e}`,
    n = `nav:end:${e}`,
    r = `nav:duration:${e}`;
  L(n),
    R(r, t, n),
    ze(() => {
      performance.clearMarks(t), performance.clearMarks(n), performance.clearMeasures(r);
    });
}
function ze(e) {
  if (typeof performance < `u` && typeof performance.clearMarks == `function`)
    try {
      e();
    } catch {}
}
function Be(e) {
  if (!z()) return () => {};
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
function Ve(e) {
  L(`render:complete:${e}`);
}
function He(e) {
  L(`error:${e}`);
}
var Q = e({ invoke: () => We });
function $() {
  if (!(`__TAURI_INTERNALS__` in window)) return !1;
  let e = window.__TAURI_INTERNALS__;
  return !(typeof e == `object` && e && e.__eglMockShim === !0);
}
function Ue(e) {
  return $() ? new r(e) : void 0;
}
async function We(e, t) {
  let n = Be(e);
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
        __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
      ),
      a = r(e, t);
    return n(), a;
  } catch (e) {
    throw (n(), e);
  }
}
export {
  T as A,
  ue as C,
  w as D,
  ne as E,
  m as M,
  v as N,
  ie as O,
  j as S,
  te as T,
  Ie as _,
  De as a,
  Ne as b,
  xe as c,
  Ee as d,
  W as f,
  Le as g,
  Re as h,
  $ as i,
  g as j,
  re as k,
  we as l,
  Ae as m,
  We as n,
  Oe as o,
  He as p,
  Q as r,
  Ce as s,
  Ue as t,
  ke as u,
  Ve as v,
  de as w,
  ge as x,
  Z as y,
};
//# sourceMappingURL=ipc.js.map
