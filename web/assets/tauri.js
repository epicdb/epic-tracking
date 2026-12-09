import { c as e, l as t, o as n } from "./productStateStore.js";
import { x as r } from "./downloadStore.js";
import { A as i } from "./notificationStore.js";
var a = 12e3,
  o = 1e3,
  s = 300,
  c = 2e3,
  l = new Map();
function u() {
  let [e, ...t] = [...l.values()].map((e) => e.appId).sort((e, t) => i(e).localeCompare(i(t)));
  return { active: e ?? null, activeEntry: e ? d(e) : null, queued: t.map(d), awaitingResume: [] };
}
function d(e) {
  return {
    appId: e,
    kind: `Install`,
    operation: {
      operationId: i(e),
      driveNotResponding: !1,
      actions: { primary: { appId: e, tags: null }, secondary: [], implicit: [] },
    },
  };
}
function f(e, t, n) {
  return {
    appId: e,
    status: t,
    bytesDownloaded: n,
    totalDownloadBytes: a,
    bytesInstalled: t === `completed` ? a : 0,
    totalInstallBytes: a,
    networkBps: t === `downloading` ? 25e6 : 0,
    diskReadBps: 0,
    diskWriteBps: t === `downloading` ? 25e6 : 0,
    peakNetworkBps: 25e6,
    etaSeconds: t === `downloading` ? Math.ceil((a - n) / o) : null,
    operationKind: `Install`,
  };
}
function p(e, t, n) {
  return {
    ...f(e, `preparing`, 0),
    totalDownloadBytes: 0,
    totalInstallBytes: 0,
    bytesChecked: t,
    totalCheckBytes: n,
  };
}
function m(e, t) {
  let u = i(e);
  if (l.has(u)) return;
  let d = r.getState();
  d.setQueueTopology({ active: e, queued: [], awaitingResume: [] }), d.updateProgress(p(e, 0, 0));
  let m = 0,
    h = 0,
    g = setInterval(() => {
      m < 2
        ? ((m += 1), r.getState().updateProgress(m === 1 ? p(e, c / 2, c) : f(e, `downloading`, 0)))
        : ((h += o),
          h < a
            ? r.getState().updateProgress(f(e, `downloading`, h))
            : (clearInterval(g),
              l.delete(u),
              t?.(),
              n.getState().setProductState(u, `canLaunch`),
              n.getState().clearOptimistic(u),
              r.getState().updateProgress(f(e, `completed`, a)),
              r.getState().setQueueTopology({ active: null, queued: [], awaitingResume: [] })));
    }, s);
  l.set(u, { handle: g, appId: e });
}
function h(e) {
  return l.get(e)?.appId ?? null;
}
function g(e) {
  let t = i(e),
    a = l.get(t),
    o = a !== void 0;
  a && (clearInterval(a.handle), l.delete(t)),
    r.getState().removeActiveDownload(e),
    r.getState().setQueueTopology({ active: null, queued: [], awaitingResume: [] }),
    n.getState().setProductState(t, o ? `canResumeInstall` : `canInstall`),
    n.getState().clearOptimistic(t);
}
var _ = {
  authState: {
    authenticationStatus: `unauthenticated`,
    accountId: null,
    displayName: null,
    cabinedMode: !0,
    quietHoursApply: !0,
  },
  settings: {
    defaultInstallDir: `C:\\Program Files\\Epic Games`,
    toolsInstallDir: null,
    minimizeToTray: !0,
    startOnBoot: !1,
    enableNotifications: !0,
    suppressNotificationsWhileGaming: !0,
    maxConcurrentDownloads: 3,
    downloadSpeedLimit: null,
    downloadSpeedLimitGameplay: null,
    locale: `en`,
    releaseChannel: `stable`,
    defaultMainTab: null,
    lastVisitedTab: null,
    idleTimeoutMinutes: 15,
    downloadMemoryLimitMb: 2048,
    ftueSeen: !0,
  },
  library: {
    items: [
      {
        relationshipId: `fn:catalog-1:Fortnite`,
        appId: { namespaceId: `fn`, itemId: `catalog-1`, appName: `Fortnite` },
        recordType: `APPLICATION`,
        acquisitionDate: `2024-01-15T00:00:00.000Z`,
        tags: null,
        owned: !0,
      },
      {
        relationshipId: `rl:catalog-2:RocketLeague`,
        appId: { namespaceId: `rl`, itemId: `catalog-2`, appName: `RocketLeague` },
        recordType: `APPLICATION`,
        acquisitionDate: `2023-06-10T00:00:00.000Z`,
        tags: null,
        owned: !0,
      },
      {
        relationshipId: `fg:catalog-3:FallGuys`,
        appId: { namespaceId: `fg`, itemId: `catalog-3`, appName: `FallGuys` },
        recordType: `APPLICATION`,
        acquisitionDate: `2023-08-20T00:00:00.000Z`,
        tags: null,
        owned: !0,
      },
    ],
    fromCache: !1,
    cachedAt: null,
  },
  catalog: {
    "catalog-1": {
      id: `catalog-1`,
      namespace: `fn`,
      title: `Fortnite`,
      keyImages: [
        {
          type: `DieselGameBoxTall`,
          url: `https://cdn1.epicgames.com/offer/fn/Fortnite_GameBoxTall.jpg`,
        },
      ],
      categories: [{ path: `games` }],
      releaseInfo: [{ appId: `Fortnite`, platform: [`Windows`] }],
      mainGameItem: null,
    },
    "catalog-2": {
      id: `catalog-2`,
      namespace: `rl`,
      title: `Rocket League`,
      keyImages: [
        {
          type: `DieselGameBoxTall`,
          url: `https://cdn1.epicgames.com/offer/rl/RocketLeague_GameBoxTall.jpg`,
        },
      ],
      categories: [{ path: `games` }],
      releaseInfo: [{ appId: `RocketLeague`, platform: [`Windows`] }],
      mainGameItem: null,
    },
    "catalog-3": {
      id: `catalog-3`,
      namespace: `fg`,
      title: `Fall Guys`,
      keyImages: [
        {
          type: `DieselGameBoxTall`,
          url: `https://cdn1.epicgames.com/offer/fg/FallGuys_GameBoxTall.jpg`,
        },
      ],
      categories: [{ path: `games` }],
      releaseInfo: [{ appId: `FallGuys`, platform: [`Windows`] }],
      mainGameItem: null,
    },
  },
  installedGames: [
    {
      appId: { namespaceId: `fn`, itemId: `catalog-1`, appName: `Fortnite` },
      version: `29.10`,
      installPath: `C:\\Program Files\\Epic Games\\Fortnite`,
      executable: `FortniteClient-Win64-Shipping.exe`,
      platform: `Windows`,
      launchCommand: ``,
    },
    {
      appId: { namespaceId: `rl`, itemId: `catalog-2`, appName: `RocketLeague` },
      version: `2.38`,
      installPath: `C:\\Program Files\\Epic Games\\RocketLeague`,
      executable: `RocketLeague.exe`,
      platform: `Windows`,
      launchCommand: ``,
    },
  ],
  recentlyPlayed: [`fn:catalog-1:Fortnite`, `rl:catalog-2:RocketLeague`],
  runningGames: [],
  startupInfo: {
    processStartMs: Date.now() - 500,
    logSetupMs: 5,
    logPruningMs: 7,
    installSourceMs: 10,
    sysinfoMs: 15,
    tracingInitMs: 20,
    bootstrapMs: 30,
    tauriPluginsMs: 40,
    pluginInitMs: 45,
    mainWindowBuiltMs: 48,
    cacheOpenMs: 50,
    setupCompleteMs: 60,
    rustSetupMs: 30,
    htmlLoadedMs: null,
    jsParseMs: null,
    reactRenderMs: null,
    fmpMs: null,
    landingContentMs: null,
  },
  playtime: [
    { accountId: `mock-account-id`, artifactId: `Fortnite`, totalTime: 36e3 },
    { accountId: `mock-account-id`, artifactId: `RocketLeague`, totalTime: 7200 },
    { accountId: `mock-account-id`, artifactId: `FallGuys`, totalTime: 1800 },
  ],
  collections: [
    { collectionId: e, name: t, libraryItemContentVersion: 0 },
    {
      collectionId: `mock-collection-game-night`,
      name: `Game night`,
      libraryItemContentVersion: 0,
    },
    {
      collectionId: `mock-collection-must-finish`,
      name: `Must finish`,
      libraryItemContentVersion: 0,
    },
  ],
  collectionItems: {
    [e]: [],
    "mock-collection-game-night": [
      { sandbox: `rl`, catalogId: `catalog-2` },
      { sandbox: `fg`, catalogId: `catalog-3` },
    ],
    "mock-collection-must-finish": [],
  },
  storeProductArt: {
    fn: {
      slug: `fall-guys`,
      logoUrl: `https://cdn2.unrealengine.com/fgss04-logo-400x400-400x400-506f241c8954.png`,
      landscapeUrl: `https://cdn2.unrealengine.com/fgss04-keyart-storefrontimagelandscape-2560x1440-2560x1440-175537e580a8.jpg`,
      portraitUrl: null,
      media: [
        `https://cdn2.unrealengine.com/fgss04-keyart-offerimagelandscape-2560x1440-2560x1440-89c8edd4ffe307f5d760f286a28c3404-2560x1440-e9d811eebce7.jpg`,
        `https://cdn2.unrealengine.com/egs-fallguys-mediatonic-g1a-01-1920x1080-97cd3dd7370b.jpg`,
        `https://cdn2.unrealengine.com/egs-fallguys-mediatonic-g1a-02-1920x1080-525dae18d89b.jpg`,
        `https://cdn2.unrealengine.com/egs-fallguys-mediatonic-g1a-03-1920x1080-a9a882b3e322.jpg`,
      ],
      releaseDate: `2020-08-04T00:00:00.000Z`,
      developer: `Mediatonic`,
      videoUrl: `https://epic-games-store-cdn.qstv.on.epicgames.com/output/1898c34d-0a8e-45b1-b81c-e43c94c996f6/output.mp4`,
    },
    rl: {
      slug: `rocket-league`,
      logoUrl: `https://cdn2.unrealengine.com/egs-rocketleaguejgerpack-psyonixllc-dlc-ic1-400x400-848074388.png`,
      landscapeUrl: null,
      portraitUrl: null,
      media: [
        `https://cdn2.unrealengine.com/egs-rocketleaguejgerpack-psyonixllc-dlc-g1a-00-1920x1080-708283863.jpg`,
      ],
      releaseDate: `2020-09-23T22:00:00.000Z`,
      developer: `Psyonix LLC`,
      videoUrl: null,
    },
    fg: null,
  },
  diskUsage: [
    {
      mountPoint: `C:\\`,
      volumeName: `Local Disk`,
      totalBytes: 5e11,
      availableBytes: 25e10,
      isRemovable: !1,
    },
    {
      mountPoint: `D:\\`,
      volumeName: `Games`,
      totalBytes: 2e12,
      availableBytes: 12e11,
      isRemovable: !1,
    },
  ],
};
function v(e) {
  return `${e.namespaceId}:${e.itemId}:${e.appName}`;
}
function y(e) {
  let t = e?.appId;
  return t?.itemId ? t : null;
}
var b = [];
function x(e) {
  let t = y(e);
  t &&
    (_.installedGames.some((e) => v(e.appId) === v(t)) ||
      (_.installedGames = [
        ..._.installedGames,
        {
          appId: t,
          version: `1.0.0`,
          installPath: `C:\\Program Files\\Epic Games\\${t.appName}`,
          executable: `${t.appName}.exe`,
          platform: `Windows`,
          launchCommand: ``,
        },
      ]));
}
function S(e) {
  let t = y(e);
  if (!t) return;
  let n = v(t);
  _.runningGames.includes(n) || _.runningGames.push(n),
    (_.recentlyPlayed = [n, ..._.recentlyPlayed.filter((e) => e !== n)]);
}
function C(e) {
  let t = y(e);
  if (!t) return;
  let n = v(t);
  _.installedGames = _.installedGames.filter((e) => v(e.appId) !== n);
}
function w() {
  let e = {};
  for (let t of _.installedGames) e[v(t.appId)] = `canLaunch`;
  for (let t of _.runningGames) e[t] = `running`;
  return e[T] && (e[T] = `update`), e;
}
var T = `fn:catalog-1:Fortnite`;
function E(e) {
  let t = e.trim();
  if (!t) throw Error(`Collection name cannot be empty`);
  let n = `mock-collection-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    r = { collectionId: n, name: t, libraryItemContentVersion: 0 };
  return (
    (_.collections = [..._.collections, r]),
    (_.collectionItems = { ..._.collectionItems, [n]: [] }),
    r
  );
}
function D(e, t) {
  let n = t.trim(),
    r = _.collections.find((t) => t.collectionId === e);
  if (!r) throw Error(`Collection not found: ${e}`);
  let i = { ...r, name: n, libraryItemContentVersion: r.libraryItemContentVersion + 1 };
  return (_.collections = _.collections.map((t) => (t.collectionId === e ? i : t))), i;
}
function O(e) {
  _.collections = _.collections.filter((t) => t.collectionId !== e);
  let { [e]: t, ...n } = _.collectionItems;
  _.collectionItems = n;
}
function k(e) {
  let t = new Map(_.collections.map((e) => [e.collectionId, e])),
    n = e.map((e) => t.get(e)).filter((e) => !!e);
  for (let t of _.collections) e.includes(t.collectionId) || n.push(t);
  _.collections = n;
}
function A(e, t, n) {
  let r = _.collections.find((t) => t.collectionId === e);
  if (!r) throw Error(`Collection not found: ${e}`);
  let i = _.collectionItems[e] ?? [];
  i.some((e) => e.sandbox === t && e.catalogId === n) ||
    (_.collectionItems = { ..._.collectionItems, [e]: [...i, { sandbox: t, catalogId: n }] });
  let a = { ...r, libraryItemContentVersion: r.libraryItemContentVersion + 1 };
  return (_.collections = _.collections.map((t) => (t.collectionId === e ? a : t))), a;
}
function j(e, t, n) {
  let r = _.collections.find((t) => t.collectionId === e);
  if (!r) throw Error(`Collection not found: ${e}`);
  let i = _.collectionItems[e] ?? [];
  _.collectionItems = {
    ..._.collectionItems,
    [e]: i.filter((e) => e.sandbox !== t || e.catalogId !== n),
  };
  let a = { ...r, libraryItemContentVersion: r.libraryItemContentVersion + 1 };
  return (_.collections = _.collections.map((t) => (t.collectionId === e ? a : t))), a;
}
function M() {
  return {
    "fn:catalog-1:Fortnite": new Date(Date.now() - 3e5).toISOString(),
    "rl:catalog-2:RocketLeague": new Date(Date.now() - 2592e5).toISOString(),
  };
}
function N(e, t) {
  switch (e) {
    case `get_os_do_not_disturb`:
      return !1;
    case `auth_get_state`:
      return _.authState;
    case `auth_sign_out`:
      return (
        (_.authState = {
          authenticationStatus: `unauthenticated`,
          accountId: null,
          displayName: null,
          cabinedMode: !0,
          quietHoursApply: !0,
        }),
        null
      );
    case `auth_sign_in_browser`:
      return (
        (_.authState = {
          authenticationStatus: `authenticated`,
          accountId: `mock-account-id`,
          displayName: `MockUser`,
          cabinedMode: !1,
          quietHoursApply: !1,
        }),
        _.authState
      );
    case `auth_cancel_browser_sign_in`:
      return null;
    case `auth_change_account`:
      return null;
    case `get_library`:
      return _.library;
    case `get_catalog`:
      return _.catalog;
    case `get_playtime`:
      return _.playtime;
    case `get_last_played`:
      return M();
    case `get_installed_games`:
      return _.installedGames;
    case `get_store_product_art`: {
      let e = t?.namespace ?? ``;
      return _.storeProductArt[e] ?? null;
    }
    case `get_store_page_slug`: {
      let e = t?.namespace ?? ``;
      return _.storeProductArt[e]?.slug ?? null;
    }
    case `get_dlc_installation_pools`:
      return [];
    case `get_dlc_manifest_sizes`:
      return [];
    case `get_install_disk_sizes`:
      return [];
    case `refresh_install_disk_size`: {
      let e = t?.appId ?? {};
      return _.installedGames.some((t) => t.appId.appName === e.appName) ? 65e9 : 0;
    }
    case `get_app_configuration`:
      return [];
    case `set_app_configuration`:
      return {
        status: `MOCK_NO_OP`,
        configPersisted: !0,
        installsRequested: (t?.configs ?? []).filter((e) => e.shouldBeInstalled).length,
        installsDispatched: 0,
        uninstallsDispatched: 0,
      };
    case `get_recently_played`:
      return _.recentlyPlayed;
    case `get_running_games`:
      return _.runningGames;
    case `get_all_product_states`:
      return w();
    case `get_downloads`:
      return [];
    case `get_download_queue_state`:
      return u();
    case `listen_disk_space`:
      return t?.action === `start` ? _.diskUsage : [];
    case `get_disk_free_space`: {
      let e = t?.path ?? ``;
      return (
        _.diskUsage.find((t) => e.toLowerCase().startsWith(t.mountPoint.toLowerCase()))
          ?.availableBytes ??
        _.diskUsage[0]?.availableBytes ??
        0
      );
    }
    case `check_install_location_writable`:
      return `writable`;
    case `get_display_path`:
      return t?.path ?? ``;
    case `get_install_path_depth`:
      return { deepestSuffixLen: 0, pathLimit: null };
    case `get_settings`:
      return _.settings;
    case `get_top_bar`:
      return {
        settings: {
          version: 1,
          hideLabels: !1,
          items: [{ id: `store` }, { id: `library` }, { id: `develop` }],
        },
        trimmed: !1,
      };
    case `patch_settings`:
      return null;
    case `get_startup_info`:
      return _.startupInfo;
    case `get_platform_capabilities`:
      return {
        platform: `Windows`,
        supportsPerfMonitor: !0,
        supportsDesktopShortcut: !0,
        cpuRenderingAtStart: null,
      };
    case `get_library_settings`:
      return {
        installedOnly: !1,
        keywordFilter: ``,
        sortOrder: `recentlyPlayed`,
        viewMode: `grid`,
        hiddenItems: [...b],
        showHiddenItems: !1,
      };
    case `get_library_boot_bundle`:
    case `get_library_full_bundle`:
      return {
        accountId: `mock-account-id`,
        library: _.library,
        catalog: _.catalog,
        collections: _.collections,
        installedGames: _.installedGames,
        recentlyPlayed: _.recentlyPlayed,
        lastPlayed: M(),
        productStates: w(),
        incompatibleOnPlatform: [],
        availabilityFailures: [],
        pendingOnPlatform: [],
        librarySettings: {
          installedOnly: !1,
          keywordFilter: ``,
          sortOrder: `recentlyPlayed`,
          viewMode: `grid`,
          hiddenItems: [...b],
          showHiddenItems: !1,
        },
        globalAppSettings: _.settings,
      };
    case `auth_has_cached_session`:
      return !1;
    case `set_library_settings`:
      return null;
    case `set_library_item_hidden`: {
      let e = t?.appId,
        n = t?.hidden !== !1;
      if (typeof e == `string`) {
        let t = b.indexOf(e);
        n && t === -1 && b.push(e), !n && t !== -1 && b.splice(t, 1);
      }
      return [...b];
    }
    case `check_for_updates`:
      return { manualUpdates: [], autoStarted: [] };
    case `update_game`:
      return null;
    case `install_game`: {
      let e = y(t);
      return e && m(e, () => x(t)), null;
    }
    case `launch_game`:
      return S(t), null;
    case `uninstall_game`: {
      C(t);
      let e = y(t);
      return e && n.getState().setProductState(v(e), `canInstall`), null;
    }
    case `cancel_download`: {
      let e = t?.operationId,
        n = e ? h(e) : null;
      return n && g(n), null;
    }
    case `cancel_app_downloads`: {
      let e = y(t);
      return e && g(e), null;
    }
    case `pause_download`:
      return null;
    case `get_exchange_code`:
      return `mock-exchange-code`;
    case `open_install_location`:
    case `verify_game_files`:
    case `create_desktop_shortcut`:
    case `prioritize_download`:
    case `get_manifest_info`:
      return { downloadSize: 5e10, installSize: 95e9 };
    case `get_selective_download_info`:
      return F();
    case `resolve_sd_selection`:
      return I(t);
    case `get_extra_launch_options`:
      return [
        { id: `0`, name: `Launch with Core Mode`, args: `-CoreMode` },
        { id: `1`, name: `Launch with Performance Mode`, args: `-PerformanceMode` },
      ];
    case `store_create_webview`:
      return !1;
    case `store_webview`:
    case `store_nav`:
    case `store_navigate_to`:
    case `open_account_link`:
    case `store_set_bounds`:
      return null;
    case `store_heartbeat`:
      return !1;
    case `fab_create_webview`:
      return !0;
    case `fab_webview`:
      return null;
    case `fab_get_status`:
      return { exists: !1, revealed: !1, warmed: !1, painted: !1 };
    case `store_get_navigation_state`:
      return { canGoBack: !1, canGoForward: !1, currentUrl: null, landingUrl: null };
    case `perf_monitor_set`:
    case `record_frontend_startup_phase`:
      return null;
    case `perf_monitor_get_history`:
      return [];
    case `perf_monitor_get_interval`:
    case `perf_monitor_set_interval`:
      return 250;
    case `log_emit`:
      return !1;
    case `set_minimize_to_tray`:
      return null;
    case `list_collections`:
      return _.collections;
    case `list_collection_items`: {
      let e = t?.collectionId;
      return e ? (_.collectionItems[e] ?? []) : [];
    }
    case `create_collection`:
      return E(t?.name ?? ``);
    case `rename_collection`: {
      let { collectionId: e, name: n } = t ?? {};
      if (!e || !n) throw Error(`rename_collection: missing args`);
      return D(e, n);
    }
    case `delete_collection`: {
      let e = t?.collectionId;
      return e && O(e), null;
    }
    case `reorder_collections`:
      return k(t?.orderedCollectionIds ?? []), null;
    case `set_collection_item`: {
      let { collectionId: e, sandbox: n, catalogId: r, member: i } = t ?? {};
      if (!e || !n || !r) throw Error(`set_collection_item: missing args`);
      return i === !1 ? j(e, n, r) : A(e, n, r);
    }
    case `get_cache_size`:
      return 1234567890;
    case `get_launcher_data_removal_preview`:
      return {
        refusals: [],
        removed: [
          {
            kind: { kind: `dataRoot` },
            path: `C:\\Users\\player\\AppData\\Local\\com.epicgames.eglv2`,
            entryName: null,
          },
          {
            kind: { kind: `credential`, credential: { kind: `sessionToken`, environment: `prod` } },
            path: null,
            entryName: `com.epicgames.eglv2.prod`,
          },
        ],
        kept: [],
        content: [
          {
            kind: `game`,
            title: `Fortnite`,
            path: `C:\\Program Files\\Epic Games\\Fortnite`,
            sizeBytes: 98765432100,
          },
        ],
        packageRemoval: null,
      };
    case `remove_launcher_data`:
      return null;
    case `get_eos_sdk_version`:
      return `1.19.4230.0-57369261`;
    case `get_runtime_versions`:
      return { webview: `131.0.2903.112`, overlayVersion: `1.19.4230.0`, overlayOwner: `v2` };
    case `get_launcher_path`:
      return `C:\\dev\\egl-v2\\backend\\target\\local\\EpicGamesLauncher.exe`;
    default:
      return console.warn(`[Mock IPC] Unknown command: ${e}`), null;
  }
}
typeof window < `u` && ((window.__MOCK_INVOKE__ = N), (window.__RESET_MOCK_STATE__ = P));
function P() {
  (_.installedGames = [
    {
      appId: { namespaceId: `fn`, itemId: `catalog-1`, appName: `Fortnite` },
      version: `29.10`,
      installPath: `C:\\Program Files\\Epic Games\\Fortnite`,
      executable: `FortniteClient-Win64-Shipping.exe`,
      platform: `Windows`,
      launchCommand: ``,
    },
    {
      appId: { namespaceId: `rl`, itemId: `catalog-2`, appName: `RocketLeague` },
      version: `2.38`,
      installPath: `C:\\Program Files\\Epic Games\\RocketLeague`,
      executable: `RocketLeague.exe`,
      platform: `Windows`,
      launchCommand: ``,
    },
  ]),
    (_.runningGames = []),
    (_.recentlyPlayed = [`fn:catalog-1:Fortnite`, `rl:catalog-2:RocketLeague`]),
    (_.collections = [{ collectionId: e, name: t, libraryItemContentVersion: 0 }]),
    (_.collectionItems = { [e]: [] }),
    (b.length = 0);
}
function F() {
  return {
    components: [
      {
        title: `Core Game Files`,
        titleTranslate: !1,
        description: `Required base game files.`,
        isRequired: !0,
        uniqueId: `MOCK_CORE_001`,
        isDefaultSelected: !0,
        tags: [`Core`],
        invisible: !1,
        downloadSize: 382e8,
      },
      {
        title: `Bonus Story DLC`,
        titleTranslate: !1,
        description: `Additional story content and missions.`,
        isRequired: !1,
        uniqueId: `MOCK_DLC_002`,
        isDefaultSelected: !1,
        tags: [`DLC`, `Story`],
        invisible: !1,
        downloadSize: 51e8,
      },
      {
        title: `High Resolution Textures`,
        titleTranslate: !1,
        description: `4K texture pack for enhanced visuals.`,
        isRequired: !1,
        uniqueId: `MOCK_HIRES_003`,
        isDefaultSelected: !1,
        tags: [`HiRes`],
        invisible: !1,
        downloadSize: 168e8,
      },
    ],
  };
}
function I(e) {
  let { requested: t, mode: n } = e ?? {},
    r = F().components,
    i = new Set(t ?? []),
    a = r.filter(
      (e) => e.isRequired || (t ? i.has(e.uniqueId) : n !== `requiredOnly` && e.isDefaultSelected),
    );
  return {
    selected: a.map((e) => e.uniqueId),
    locked: a.filter((e) => e.isRequired).map((e) => e.uniqueId),
    tags: [``, ...new Set(a.flatMap((e) => e.tags))],
    groupErrors: [],
    hasRules: !1,
    rowSizes: [],
    installSize: null,
    downloadSize: null,
  };
}
export { N as handleMockCommand };
//# sourceMappingURL=tauri.js.map
