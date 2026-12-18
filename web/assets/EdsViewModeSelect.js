const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/locale-ar.js",
      "assets/rolldown-runtime.js",
      "assets/locale-bg.js",
      "assets/locale-cs.js",
      "assets/locale-da.js",
      "assets/locale-de.js",
      "assets/locale-es.js",
      "assets/locale-es-MX.js",
      "assets/locale-fi.js",
      "assets/locale-fil.js",
      "assets/locale-fr.js",
      "assets/locale-hi.js",
      "assets/locale-hu.js",
      "assets/locale-id.js",
      "assets/locale-it.js",
      "assets/locale-ja.js",
      "assets/locale-ko.js",
      "assets/locale-ms.js",
      "assets/locale-nl.js",
      "assets/locale-no.js",
      "assets/locale-pl.js",
      "assets/locale-pt.js",
      "assets/locale-pt-BR.js",
      "assets/locale-ro.js",
      "assets/locale-ru.js",
      "assets/locale-sv.js",
      "assets/locale-th.js",
      "assets/locale-tr.js",
      "assets/locale-uk.js",
      "assets/locale-vi.js",
      "assets/locale-zh-CN.js",
      "assets/locale-zh-Hant.js",
      "assets/bindings.js",
      "assets/global.js",
      "assets/global.css",
      "assets/ipc.js",
      "assets/dist-js-BnJI2btA.js",
      "assets/refetchForLocaleChange.js",
      "assets/useLaunchArgsPreview.js",
      "assets/notificationStore.js",
      "assets/productStateStore.js",
      "assets/unwrapResult.js",
    ]),
) => i.map((i) => d[i]);
import { r as e } from "./rolldown-runtime.js";
import { C as t, S as n, c as r, i, l as a, n as o, o as s, r as c, s as l } from "./global.js";
import { G as u, Rt as d, it as f, zt as p } from "./icons.js";
var m = e(t()),
  h = (e, t, n, r) => {
    let i = [n, { code: t, ...(r || {}) }];
    if (e?.services?.logger?.forward)
      return e.services.logger.forward(i, `warn`, `react-i18next::`, !0);
    w(i[0]) && (i[0] = `react-i18next:: ${i[0]}`),
      e?.services?.logger?.warn
        ? e.services.logger.warn(...i)
        : console?.warn && console.warn(...i);
  },
  g = new WeakMap(),
  _ = new Set(),
  v = (e, t, n, r) => {
    if (w(n)) {
      let t = _,
        r = e?.services?.logger || e;
      if ((T(r) && ((t = g.get(r)), t || g.set(r, (t = new Set()))), t.has(n))) return;
      t.add(n);
    }
    h(e, t, n, r);
  },
  y = () => {
    try {
      return !1;
    } catch {
      return !1;
    }
  },
  b = (e, t) => () => {
    e.isInitialized ? t() : e.once(`initialized`, () => t());
  },
  x = (e, t, n) => {
    e.loadNamespaces(t, b(e, n));
  },
  S = (e, t, n, r) => {
    if ((w(n) && (n = [n]), e.options.preload && e.options.preload.indexOf(t) > -1))
      return x(e, n, r);
    n.forEach((t) => {
      e.options.ns.indexOf(t) < 0 && e.options.ns.push(t);
    }),
      e.loadLanguages(t, b(e, r));
  },
  C = (e, t, n = {}) =>
    !t.languages || !t.languages.length
      ? (v(t, `NO_LANGUAGES`, `i18n.languages were undefined or empty`, { languages: t.languages }),
        !0)
      : t.hasLoadedNamespace(e, {
          lng: n.lng,
          precheck: (t, r) => {
            if (
              n.bindI18n &&
              n.bindI18n.indexOf(`languageChanging`) > -1 &&
              t.services.backendConnector.backend &&
              t.isLanguageChangingTo &&
              !r(t.isLanguageChangingTo, e)
            )
              return !1;
          },
        }),
  w = (e) => typeof e == `string`,
  T = (e) => typeof e == `object` && !!e,
  E = (e) => {
    let t = e?.services?.i18nFormat;
    return typeof t?.parse == `function` ? t : void 0;
  },
  D = { "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;`, "'": `&#39;` },
  ee = (e) => {
    if (!e) return e;
    let t = {};
    return (
      Object.keys(e).forEach((n) => {
        let r = e[n];
        t[n] = w(r) ? r.replace(/[&<>"']/g, (e) => D[e]) : r;
      }),
      t
    );
  },
  O =
    /&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);/g,
  k = {
    "&amp;": `&`,
    "&#38;": `&`,
    "&lt;": `<`,
    "&#60;": `<`,
    "&gt;": `>`,
    "&#62;": `>`,
    "&apos;": `'`,
    "&#39;": `'`,
    "&quot;": `"`,
    "&#34;": `"`,
    "&nbsp;": `\xA0`,
    "&#160;": `\xA0`,
    "&copy;": `©`,
    "&#169;": `©`,
    "&reg;": `®`,
    "&#174;": `®`,
    "&hellip;": `…`,
    "&#8230;": `…`,
    "&#x2F;": `/`,
    "&#47;": `/`,
  },
  A = (e) => k[e],
  j = {
    bindI18n: `languageChanged`,
    bindI18nStore: ``,
    transEmptyNodeValue: ``,
    transSupportBasicHtmlNodes: !0,
    transWrapTextNodes: ``,
    transKeepBasicHtmlNodesFor: [`br`, `strong`, `i`, `p`],
    useSuspense: !0,
    unescape: (e) => e.replace(O, A),
    transDefaultProps: void 0,
  },
  M = () => j,
  N,
  P = (e) => {
    N = e;
  },
  F = () => N,
  te = {
    type: `3rdParty`,
    init(e) {
      P(e);
    },
  },
  ne = (0, m.createContext)(),
  re = class {
    constructor() {
      this.usedNamespaces = {};
    }
    addUsedNamespaces(e) {
      e.forEach((e) => {
        this.usedNamespaces[e] || (this.usedNamespaces[e] = !0);
      });
    }
    getUsedNamespaces() {
      return Object.keys(this.usedNamespaces);
    }
  },
  ie = (e, t) => {
    if (w(t)) return t;
    if (T(t) && w(t.defaultValue)) return t.defaultValue;
    if (typeof e == `function`) return ``;
    if (Array.isArray(e)) {
      let t = e[e.length - 1];
      return typeof t == `function` ? `` : t;
    }
    return e;
  },
  ae = (e) => `${e.language}|${e.resolvedLanguage}|${e.languages?.join(`,`)}`,
  oe = (e) => new Proxy(e, { get: (e, t) => (t === `__original` ? e : Reflect.get(e, t)) }),
  se = { t: ie, ready: !1 },
  ce = () => () => {},
  le = (e, { bindI18n: t, bindI18nStore: n }, r) => (
    t && e.on(t, r),
    n && e.store.on(n, r),
    () => {
      t && e.off(t, r), n && e.store.off(n, r);
    }
  ),
  ue = (e) => {
    let { bindI18n: t, bindI18nStore: n } = { ...M(), ...e?.options?.react },
      r = (0, m.useRef)(0),
      i = (0, m.useCallback)(
        (i) =>
          e
            ? le(e, { bindI18n: t, bindI18nStore: n }, () => {
                (r.current += 1), i();
              })
            : () => {},
        [e, t, n],
      ),
      a = () => (t && e ? `${r.current}|${ae(e)}` : String(r.current));
    (0, m.useSyncExternalStore)(i, a, a);
  },
  I = (e, t = {}) => {
    let { i18n: n } = t,
      { i18n: i, defaultNS: a } = (0, m.useContext)(ne) || {},
      o = n || i || F();
    o && !o.reportNamespaces && (o.reportNamespaces = new re()),
      o ||
        v(
          o,
          `NO_I18NEXT_INSTANCE`,
          `useTranslation: You will need to pass in an i18next instance by using initReactI18next or by passing it via props or context. In monorepo setups, make sure there is only one instance of react-i18next.`,
        );
    let s = (0, m.useMemo)(() => ({ ...M(), ...o?.options?.react, ...t }), [o, t]),
      { useSuspense: c, keyPrefix: l, bindI18n: u, bindI18nStore: d } = s,
      f = e || a || o?.options?.defaultNS,
      p = w(f) ? [f] : f || [`translation`],
      h = JSON.stringify(p),
      g = (0, m.useMemo)(() => p, [h]);
    o?.reportNamespaces?.addUsedNamespaces?.(g);
    let _ = (0, m.useRef)(0),
      b = (0, m.useCallback)(
        (e) =>
          o
            ? le(o, { bindI18n: u, bindI18nStore: d }, () => {
                (_.current += 1), e();
              })
            : ce,
        [o, u, d],
      ),
      T = (0, m.useRef)(),
      E = (0, m.useCallback)(() => {
        if (!o) return se;
        let e = !!(o.isInitialized || o.initializedStoreOnce) && g.every((e) => C(e, o, s)),
          n = t.lng || o.language,
          i = _.current,
          a = typeof l == `function` ? r(l, { ...o.options, ns: g }) : l,
          c = T.current;
        if (
          c &&
          c.i18n === o &&
          c.ready === e &&
          c.lng === n &&
          c.namespaces === g &&
          c.keyPrefix === a &&
          c.revision === i
        )
          return c;
        let u = {
          t: o.getFixedT(n, s.nsMode === `fallback` ? g : g[0], l, { scopeNs: g }),
          i18n: o,
          ready: e,
          lng: n,
          namespaces: g,
          keyPrefix: a,
          revision: i,
        };
        return (T.current = u), u;
      }, [o, g, l, s, t.lng]),
      [D, ee] = (0, m.useState)(0),
      { t: O, ready: k } = (0, m.useSyncExternalStore)(b, E, E),
      A;
    o &&
      c &&
      !k &&
      ((A = new Promise((e) => {
        let n = () => e();
        t.lng ? S(o, t.lng, g, n) : x(o, g, n);
      })),
      ({ t: O, ready: k } = E())),
      (0, m.useEffect)(() => {
        if (o && !k && !c) {
          let e = () => ee((e) => e + 1);
          t.lng ? S(o, t.lng, g, e) : x(o, g, e);
        }
      }, [o, t.lng, g, k, c, D]);
    let j = o || {},
      N = (0, m.useRef)(null),
      P = (0, m.useMemo)(() => {
        let e = j,
          t = ae(e);
        (N.current?.original !== e || N.current.lang !== t) &&
          (N.current = { original: e, lang: t, wrapper: oe(e) });
        let n = N.current.wrapper,
          r =
            !k && !c
              ? (...e) => (
                  v(
                    o,
                    `USE_T_BEFORE_READY`,
                    `useTranslation: t was called before ready. When using useSuspense: false, make sure to check the ready flag before using t.`,
                  ),
                  O(...e)
                )
              : O,
          i = [r, n, k];
        return (i.t = r), (i.i18n = n), (i.ready = k), i;
      }, [O, j, k, j.resolvedLanguage, j.language, j.languages]);
    if (o && c && !k)
      throw (
        (y() &&
          v(
            o,
            `SUSPENDED_WHILE_LOADING`,
            `useTranslation: suspended while translations are loading (useSuspense is true by default). Add a <Suspense> boundary above this component, or set react.useSuspense: false in the i18next init options. https://react.i18next.com/latest/usetranslation-hook`,
          ),
        A)
      );
    return P;
  },
  de = {
    brand: { epicGames: `EPIC GAMES`, launcher: `Epic Games Launcher` },
    errorBoundary: {
      copyDetails: `Copy Error Details`,
      reload: `Reload`,
      reloadPrompt: `An unexpected error occurred. Please try reloading.`,
      title: `Something went wrong`,
      unexpected: `An unexpected error occurred`,
    },
    storeWebview: { createFailed: `The Store couldn't be opened. Try again in a moment.` },
    fabWebview: { createFailed: `Fab couldn't be opened. Try again in a moment.` },
    keptContent: {
      restoredNotice: `The games and apps you kept when you uninstalled the launcher are back in your library.`,
    },
    loading: `Loading...`,
    navigation: {
      communities: `Communities`,
      develop: `Develop`,
      engines: `Tools`,
      projects: `Projects`,
      autoAddedNotice: `{{label}} was added to your top bar`,
      autoAddedNoticeAction: `Customize`,
      clips: `Clips`,
      developerNews: `Developer news`,
      learn: `Learn`,
      fab: `Fab`,
      goBack: `Go back`,
      goForward: `Go forward`,
      library: `Library`,
      moreAria: `More navigation`,
      moreMenuAria: `More navigation entries`,
      settings: `Settings`,
      store: `Store`,
      trimmedNotice: `Some top bar entries are past the limit and aren't shown. Editing the top bar removes them.`,
      trimmedNoticeAction: `Edit top bar`,
      trimmedRemovedNotice: `Some top bar entries were past the limit and were removed when you saved the top bar.`,
      unrealEngine: `Unreal Engine`,
    },
    clips: JSON.parse(
      `{"accountBanned":"Clips isn't available for this account","accountBannedBody":"This Epic account can't save or watch clips right now. If you think this is a mistake, contact Player Support.","accountBannedSupport":"Contact Player Support","addSticker":"Add sticker","banner":{"title":"Clipping available","noLinks":"Clipping is now available in Fortnite. Clip on PC with this Epic account, or link your PlayStation, Xbox or Nintendo account to it to clip on console too.","crossPlatform":"Your clips go wherever you play: clips you record on your phone or console show up here too.","connectedAccount":"Connected account","hint":"Create a clip to dismiss this message","xbox":"Xbox","playStation":"PlayStation","nintendo":"Nintendo","pc":"PC"},"bringToFront":"Bring to front","clearFilters":"Clear filters","composeCancel":"Cancel highlight reel","delete":"Delete clip","deleteAccept":"Delete","deleteBody":"Are you sure you want to delete this clip? Deleting it can't be undone.","deleteCancel":"Cancel","deleteFailed":"Couldn't delete the clip. Try again.","deleteManyBody":"Are you sure you want to delete these clips? Deleting them can't be undone.","deleteManyFailed":"Couldn't delete the clips. Try again.","deleteManyTitle":"{count, plural, one {Delete # clip?} other {Delete # clips?}}","deleteManyWithReelsBody":"Are you sure you want to delete these clips? Highlight reels that use them are deleted with them. Deleting can't be undone.","deleteManyWithReelsTitle":"{count, plural, one {Delete # clip and highlight reels?} other {Delete # clips and highlight reels?}}","deleteSelected":"Delete","deleteTitle":"Delete clip?","deleteWithReelsBody":"Are you sure you want to delete this clip? Highlight reels that use it are deleted with it. Deleting can't be undone.","deleteWithReelsCount":"{count, plural, one {This also deletes # highlight reel.} other {This also deletes # highlight reels.}}","deleteWithReelsTitle":"Delete clip and highlight reels?","displayMode":"Change clip display mode","edit":"Edit","edited":"Edited","editorCancel":"Cancel","editorDiscard":"Discard","editorDiscardBody":"Your edits to this clip will be lost.","editorDiscardTitle":"Discard changes?","editorKeep":"Keep editing","editorSave":"Save","editorSaveFailed":"Couldn't save your edit. Try again.","empty":"No clips","emptyCombined":"Filter empty","emptyCombinedDescription":"There are no clips in this filter.","emptyDescription":"Create clips in game and they'll appear here.","emptyFavorites":"No favorites","emptyFavoritesDescription":"Select the heart on a clip to add it to your favorites.","emptyFortnite":"No Fortnite clips","emptyFortniteDescription":"Create clips in Fortnite to add them to this filter.","emptyReels":"No highlight reels","emptyReelsDescription":"Select Create highlight reel to make one from your clips.","emptyRocketLeague":"No Rocket League clips","emptyRocketLeagueDescription":"Create clips in Rocket League to add them to this filter.","emptyUnseen":"Up to date","emptyUnseenDescription":"You've watched all the clips in your library. Create more clips in game!","eventElimination":"Elimination","eventGoal":"Goal","eventVictoryRoyale":"Victory Royale","expiresIn":"{count, plural, one {Expires in # day} other {Expires in # days}}","expiry":{"title":"Expiring clips","body":"{count, plural, one {Attention! Your unwatched clips will expire after # day. Watch your clips to ensure they're saved!} other {Attention! Your unwatched clips will expire after # days. Watch your clips to ensure they're saved!}}","ok":"OK"},"export":"Export","exportCancel":"Cancel export","exportFailed":"Couldn't export this clip.","exported":"Exported","favoriteAria":"Add {{game}} clip to favorites","favoriteFailed":"Couldn't update favorites. Try again.","filterClear":"Clear","filterClose":"Close filters","filterFavorites":"Favorites","filterGame":"Game","filterPanel":"Clip filters","filterReels":"Highlight reels","filterShow":"Show","filterUnseen":"Unseen","filters":"Filters","forbidden":"This account can't see clips","gameFortnite":"Fortnite","gameRocketLeague":"Rocket League","island":{"label":"Play the island in the clip here:"},"listFailed":"Couldn't load your clips","loadMoreFailed":"Couldn't load more clips","loadingMore":"Loading more clips","more":"More clip actions","mute":"Mute","newCountMany":"More than 9 new clips","newCount":"{count, plural, one {# new clip} other {# new clips}}","newTag":"New","next":"Next clip","pause":"Pause","play":"Play","playFailed":"This clip can't be played.","previous":"Previous clip","processingBanner":{"title":"{count, plural, one {# clip processing…} other {# clips processing…}}","description":"May take several minutes to receive clips"},"progressCompose":"Creating highlight reel","progressExport":"Exporting clip","progressMore":"+{{more}}","recordHint":"On PC, hold Esc in game to save a clip. You can change the key in the game's settings, under Controls.","reel":"Highlight reel","reelBuild":"Create highlight reel","reelCreate":"Create highlight reel","reelCreateAction":"Create","reelCreateFailed":"Couldn't create the highlight reel.","reelFailed":"Couldn't create this highlight reel.","reelHint":"Pick {{min}} to {{max}} clips","reelMoveDown":"Move down","reelMoveUp":"Move up","reelOrder":"Highlight reel order","reelPickedClip":"{{clip}}, number {{position}} in the reel","reelPreviewClip":"Play clip {{index}} of {{count}}","reelPreviewEmpty":"Pick clips to preview your highlight reel","reelRemove":"Remove","reelSummary":"{{picked}} of {{max}} clips · {{duration}}","refresh":"Refresh","refreshFailed":"Couldn't refresh your clips","removeSticker":"Remove sticker","replay":"Replay","retry":"Try again","seek":"Seek","select":"Select","selectCancel":"Cancel","selectedCount":"{count, plural, one {# selected} other {# selected}}","showInFolder":"Show in folder","staff":{"heading":"Clips","mockClipsLabel":"Mock clips","mockClipsDescription":"Adds mock tiles made from your newest loaded clip that can play: a basic one, one per upload status, one whose media won't load, unseen, seen and favorite, edited, each event, three near expiry and three highlight reels (not composed, composed, compose fails). You can favorite and delete the mock tiles; that changes only the mocks. They can't be put in a highlight reel. With no such clip loaded, it adds nothing.","mockExpiryReminderLabel":"Mock expiring clips reminder","mockExpiryReminderDescription":"From your next Clips visit on, shows the one-time expiring clips reminder 3 seconds after Clips opens, every time, as if it had never been shown. It is never saved as shown.","mockLatencyLabel":"Mock slow network","mockLatencyDescription":"Waits this long before every Gallery request. Takes effect on the next request; refresh to see it on the list.","mockListFailureLabel":"Mock list failure","mockListFailureDescription":"The first page of the clip list fails. Refresh to see it.","mockNextPageLabel":"Mock next page failure","mockNextPageDescription":"Every page after the first fails, so scrolling down shows the retry. Needs more than one page of clips.","mockListLoadingLabel":"Mock loading list","mockListLoadingDescription":"Holds the clip list on its loading skeleton while this is on.","mockPlayFailureLabel":"Mock playback failure","mockPlayFailureDescription":"Every clip fails to play in the viewer.","mockOfflineLabel":"Mock offline","mockOfflineDescription":"Every Gallery request fails as if the network were down. Loaded clips stay; refresh to see the failure.","mockActionsLabel":"Mock clip action failures","mockActionsDescription":"Favorite, mark as viewed, delete, save edit and create highlight reel fail for every clip, mock clips included.","mockStickersLabel":"Mock stickers","mockStickersDescription":"The editor's sticker list comes back empty or fails to load. Custom also shows its first three stickers as the clip's own, under For this clip.","mockVideoLabel":"Mock export failure","mockVideoDescription":"Saving a clip to this computer and composing a highlight reel fail for this reason.","mockOption":{"custom":"Custom","download":"Download","empty":"Empty","failed":"Failed","forbidden":"Forbidden (403)","off":"Off","render":"Render","unavailable":"Unavailable","unsupported":"Unsupported","write":"Write"},"mockSeconds":"{{count}} s","mockTile":{"basic":"Basic clip","broken":"Media won't load","caption":"Mock: {{what}}","edited":"Edited","elimination":"Elimination","expiryToday":"Expires today","expiryUrgent":"Expires tomorrow","expiryWarning":"Expires in 4 days","favorite":"Seen and favorite","goal":"Goal","reelFails":"Highlight reel, compose fails","reelNew":"Highlight reel, not composed","reelReady":"Highlight reel, composed","statusBlocked":"Blocked","statusPendingModeration":"Pending moderation","statusProcessing":"Processing","statusQueued":"Queued","statusUnknown":"Unknown status","unseen":"Unseen","victory":"Victory Royale"},"linkLabel":"Postparty link","linkState":{"linked":"Linked","notLinked":"Not linked","unknown":"Unknown"},"linkStatus":"{{state}} · {{accountId}}","unlinkLabel":"Postparty connection","unlinkDescription":"Unlinks this account from Postparty. Clips are kept.","unlinkButton":"Unlink","unlinkTitle":"Unlink Postparty?","unlinkBody":"Your clips are kept. The launcher won't link this account again until you sign in again or restart it.","unlinkCancel":"Cancel","unlinkConfirm":"Unlink","unlinkRateLimited":"Postparty allows one unlink a minute. Try again in a minute.","unlinkFailed":"The account couldn't be unlinked. Try again.","testClipLabel":"Test clip","testClipButton":"Create test clip","testClipOutcome":{"idle":"Asks Postparty for its test clip. Needs the QA entitlement on this account.","requested":"Test clip requested. It shows in Clips while it processes.","notAllowed":"Postparty refused. The account needs the QA entitlement, and this launcher needs permission to create clips.","failed":"The test clip couldn't be requested. Try again.","signedOut":"Sign in to request a test clip."},"mockBanLabel":"Mock account ban","mockBanDescription":"Shows the ban notice in place of the library, as if the account link answered banned. Nothing is signed out.","mockConsolesLabel":"Mock linked consoles","mockConsolesDescription":"The clipping available banner lists an Xbox, a PlayStation and a Nintendo account. The banner shows only with no clips."},"stickerLimit":"{count, plural, one {You can add up to # sticker} other {You can add up to # stickers}}","stickersAll":"Stickers","stickersCustom":"For this clip","stickersEmpty":"No stickers available","stickersFailed":"Something went wrong. Stickers couldn't be loaded.","title":"Clips","trimEndLabel":"Trim end","trimRange":"{{start}} – {{end}} · {{length}}s","trimStartLabel":"Trim start","unavailable":"Clips couldn't load.","unavailableRefused":"Clips isn't available for this account.","unfavoriteAria":"Remove {{game}} clip from favorites","unmute":"Unmute","uploadStatus":{"queued":"Queued","processing":"Processing","pendingModeration":"Pending moderation","blocked":"Blocked","unknown":"Unknown status"}}`,
    ),
    shellMenu: {
      triggerAria: `Open shell menu`,
      menuAria: `Shell menu`,
      settings: `Settings`,
      submitFeedback: `Give feedback`,
      account: `My account`,
      redeemCode: `Redeem code`,
      gifts: `Gifts`,
      epicRewards: `Epic rewards`,
      accountBalance: `Account balance`,
      coupons: `Coupons`,
      rewardsBalance: `Rewards and balance`,
      termsPolicies: `Terms and policies`,
      termsOfService: `Terms of service`,
      privacyPolicy: `Privacy policy`,
      storeRefundPolicy: `Store refund policy`,
      fabRefundPolicy: `Fab refund policy`,
      publisherIndex: `Publisher index`,
      changeAccount: `Switch account`,
      signOut: `Sign out`,
      exit: `Exit`,
      quit: `Quit`,
      signIn: `Sign in`,
    },
    recent: {
      emptyBody: `Games and apps you launch will appear here.`,
      emptyTitle: `No recent launches`,
      itemAria: `{{title}}`,
      launchAria: `Launch {{title}}`,
      resumeAria: `Resume installing {{title}}`,
      status: {
        installed: `Installed`,
        notInstalled: `Not installed`,
        resume: `Resume`,
        running: `Running`,
      },
      title: `Recent`,
      triggerAria: `Recently played games`,
    },
    update: {
      applyingHint: `This may take a moment`,
      applyingTitle: `Installing update`,
      applyingVersionLine: `Version {{version}}`,
      available: `Update available`,
      availableTooltip: `Download it now`,
      diskSpaceFailure: `Not enough disk space to update the launcher. Free up space, then try again.`,
      downloadLatestLauncher: `Download the latest launcher`,
      downloadProgress: `{{received}} of {{total}} ({{percent}})`,
      downloadProgressUnknownTotal: `{{received}} downloaded`,
      downloadedMessage: `We've found and downloaded an update. Would you like to restart to install it?`,
      downloadedTitle: `Update downloaded`,
      downloading: `Downloading update`,
      downloadingPercent: `Downloading update <percent>{{percent}}</percent>`,
      downloadingTitle: `Downloading update`,
      failedTitle: `Update failed`,
      forcedCountdownMessage: `The launcher will restart in {{seconds}} seconds to apply a required update.`,
      forcedCountdownTitle: `Update required`,
      forcedMessage: `An update is required to continue using Epic Games Launcher. The new version has been downloaded; restart now to install it.`,
      forcedTitle: `Update required`,
      genericFailureManual: `We found an update but couldn't download it automatically. Select {{action}} to update manually.`,
      networkFailure: `We couldn't reach the update server. Check your internet connection, then retry. You can keep using the launcher in the meantime.`,
      notPublishedFailure: `This update isn't available for your installation of the launcher yet. You can keep using the launcher, and it will try again the next time it starts.`,
      notWritableFailure: `Epic Games Launcher needs an administrator's permission to update in the folder it's installed in. Select Retry and ask an administrator to approve, or move the launcher to the Applications folder in your home folder (~/Applications) and open it from there.`,
      preparingTitle: `Preparing update`,
      relaunchFailed: `Restart failed. Close and reopen the launcher to apply the update.`,
      restartAndUpdate: `Restart and update`,
      restartLater: `Restart later`,
      restartNowCombined: `Restart now`,
      restartToUpdate: `Restart to update`,
      restarting: `Restarting…`,
      retryDownload: `Retry update`,
      retryDownloadBlockedTooltip: `This update couldn't install after several tries. Something on your PC may be blocking it — try again, or restart your PC.`,
      retryDownloadTooltip: `The update download failed. Try again.`,
      versionLine: `Your version: {{current}} -- Latest: {{latest}}`,
    },
    window: {
      close: `Close window`,
      maximize: `Maximize window`,
      minimize: `Minimize window`,
      restore: `Restore window`,
    },
    windowMenu: { close: `Close`, maximize: `Maximize`, minimize: `Minimize`, restore: `Restore` },
  },
  fe = {
    account: {
      fallback: `Account`,
      settings: `Settings`,
      signOut: `Sign Out`,
      status: { away: `Away`, online: `Online` },
      unknown: `Unknown`,
    },
    cabinedContentGate: {
      title: `Content unavailable`,
      message: `To access restricted features and parental controls, your parent or guardian needs to complete your account setup. Please ask them to check their email.`,
      goToEnginesCta: `Go to tools`,
      goToLibraryCta: `Go to library`,
      requestPermissionCta: `Request permission`,
    },
    login: {
      back: `Back`,
      browserHint: `We'll open your browser.`,
      copyLink: `Copy sign-in link`,
      copyLinkHint: `Browser didn't open? Copy the sign-in link and paste it into your browser.`,
      createAccount: `Create account`,
      environmentNotice: `You're on the {{environment}} environment.`,
      errorBody: `Sign-in didn't complete. Head back to the Epic Games Launcher and try again.`,
      errorTitle: `Something went wrong`,
      failed: `Sign-in failed`,
      linkCopied: `Link copied`,
      linkCopyFailed: `Couldn't copy the link. Try again.`,
      loading: `Loading`,
      signIn: `Sign in`,
      signInPrompt: `Played on another device? {{label}} to access your existing progress and purchases.`,
      skip: `Skip for now`,
      subtitleError: `Sign-in didn't complete. Try again?`,
      successBody: `You're signed in. Close this tab and go back to the Epic Games Launcher.`,
      successTitle: `You're all set`,
      switchToProduction: `Switch back to Production`,
      switchToProductionFailed: `Couldn't save Production. Your environment is unchanged. Try again.`,
      switchToProductionRestartNeeded: `Production is saved. Restart the launcher to finish.`,
      timedOut: `Your sign-in attempt timed out. Try again when you're ready.`,
      title: `Sign in to Epic Games`,
      tryAgain: `Try Again`,
      waitingBody: `Finish signing in, then come back here.`,
      waitingTitle: `Continue in your browser`,
    },
  },
  pe = {
    actions: {
      cancel: `Cancel`,
      change: `Change`,
      clearSearch: `Clear search`,
      close: `Close`,
      closeDialog: `Close dialog`,
      confirm: `Confirm`,
      dismissNotification: `Dismiss notification`,
      dismissQueuedNotifications: `{count, plural, one {Dismiss # more notification} other {Dismiss # more notifications}}`,
      ok: `OK`,
      open: `Open`,
      retry: `Retry`,
      save: `Save`,
      view: `View`,
      backTo: `Back to {{parent}}`,
    },
    badges: {
      giveFeedback: `Give feedback`,
      giveFeedbackHint: `Report a bug or share feedback`,
      openBuildDetails: `Open build details`,
      openSettings: `Open settings…`,
      previewFeedbackNotice: `You're using a preview version of the Epic Games Launcher. You can report any issues or submit suggestions using the ‘{{label}}’ button.`,
      previewReleaseNotesHint: `Click to view what's changed in each version.`,
      previewShort: `P`,
      previewShortVersion: `P {{version}}`,
      previewShortVersionOs: `P {{version}} ({{os}})`,
      switchEnvironment: `Switch environment`,
      switchReleaseChannel: `Switch release channel`,
    },
    buildBranches: { local: `Local build` },
    releaseChannels: {
      stable: `Stable channel`,
      stage: `Staging channel`,
      canary: `Canary channel`,
      manual: `Manual channel`,
    },
    states: {
      error: `Something went wrong`,
      loading: `Loading...`,
      offlineCached: `Offline -- showing cached data`,
    },
    viewMode: { ariaLabel: `Select view mode`, grid: `Grid`, list: `List` },
    webviewFocus: {
      storeStart: `Store content`,
      storeEnd: `End of store content`,
      fabStart: `Fab content`,
      fabEnd: `End of Fab content`,
    },
    toastSummary: {
      moreNotifications: `{count, plural, one {# more notification} other {# more notifications}}`,
    },
    toastWindow: { title: `Notifications` },
    punctuation: { colon: `:` },
  },
  me = {
    page: {
      loadError: `Couldn't load controller settings. Try again in a moment.`,
      resetAll: `Reset to defaults`,
      resetDone: `Controller settings for {{game}} are back to their defaults.`,
      undo: `Undo`,
      projectionNotice: `Saved, but {{game}} hasn't received this change yet. The launcher will try again.`,
      unconfiguredPad: `The connected controller isn't calibrated, so {{game}} gets it unchanged. Calibrate it in Controllers to use these settings.`,
      noControllerSetUp: `No controller is calibrated yet, so these settings have nothing to apply to. Calibrate one in Controllers: the launcher remembers it.`,
      openControllerSetup: `Go to Controllers`,
      tryAgain: `Try again`,
      dismiss: `Dismiss`,
      controllerStatus: {
        unread: `{{name}} is connected, but the launcher can't read it yet. Press a button on it with the launcher in front. If it still isn't read, turn the controller off and on again.`,
      },
    },
    status: {
      live: `Running`,
      liveNoController: `Running (no controller)`,
      off: `Running (settings off)`,
      runningNotInEffect: `Running (not applied)`,
      notRunning: `Not running`,
      notRunningInfo: `Changes reach {{game}} within a quarter of a second, even mid-match.`,
    },
    game: {
      enabled: `Use these settings in {{game}}`,
      enabledDescription: `When off, {{game}} gets your controller exactly as it is.`,
      enabledInfo: `While this is off, {{game}} gets your controller unchanged. Changes you make here are still saved, and apply when you turn it on.`,
      autoEnabled: `Turned on for {{game}} because you changed a setting.`,
    },
    tabs: {
      label: `Controller settings sections`,
      triggers: `Triggers`,
      buttons: `Buttons`,
      rumble: `Rumble`,
    },
    side: {
      leftStick: `Left stick`,
      rightStick: `Right stick`,
      leftTrigger: `Left trigger`,
      rightTrigger: `Right trigger`,
    },
    stick: {
      gameDeadzoneHint: `Set {{game}}'s in-game controller deadzone to 0 so these settings are what you feel.`,
      preset: `Preset`,
      presetDescription: `A starting point. Change anything below to fine-tune it.`,
      presets: {
        default: `Default`,
        squarePro: `Square output (pro)`,
        wornStick: `Worn stick (reach the edge)`,
        custom: `Custom`,
      },
      innerDeadzone: `Inner deadzone`,
      innerDeadzoneDescription: `Movement inside this ring is ignored. Raise it if your stick drifts. A game whose own deadzone uses a 0–1 scale reads 0.07 as 7% here.`,
      outerDeadzone: `Outer deadzone`,
      outerDeadzoneDescription: `Pushing this far counts as full. Lower it if a worn stick can't reach the edge.`,
      shape: `Deadzone shape`,
      shapeDescription: `Shapes only the dead area in the middle. Circle ignores small pushes in every direction, Cross ignores small sideways drift on straight pushes, Square ignores each axis on its own. For full diagonals, turn on Square output.`,
      shapeSquareWarning: `Square shape doesn't reach the corners on its own. Turn on Square output for full diagonals.`,
      turnOnSquareOutput: `Turn on Square output`,
      shapes: { circle: `Circle`, cross: `Cross`, square: `Square` },
      output: `Square output`,
      outputDescription: `Stretches diagonals to the corners, so a full diagonal reads 100% on both axes instead of about 71%. Players often call this a square deadzone.`,
      outputs: { native: `Off`, square: `On` },
      antiDeadzone: `Anti-deadzone`,
      antiDeadzoneDescription: `The smallest output once you leave the deadzone. Use it to get past a game's own deadzone.`,
      curve: `Response curve`,
      curveDescription: `How output grows as you push. Aggressive reacts sooner; relaxed and wide give finer control near the centre.`,
      curves: {
        linear: `Linear`,
        aggressive: `Aggressive`,
        relaxed: `Relaxed`,
        wide: `Wide`,
        extraWide: `Extra wide`,
        custom: `Custom`,
      },
      exponent: `Curve strength`,
      exponentDescription: `Below 1 reacts sooner, above 1 gives more control near the centre.`,
      curveStyle: `Curve applies`,
      curveStyleDescription: `Circular keeps your direction. Per axis shapes each axis on its own, like older Steam configs.`,
      curveStyles: { circular: `Circular`, perAxis: `Per axis` },
      invertX: `Invert horizontal`,
      invertY: `Invert vertical`,
    },
    visualizer: {
      label: `Live preview of the {{side}}`,
      raw: `Your stick`,
      output: `Game sees`,
      diagonalReach: `Diagonal reach`,
      diagonalReachDescription: `How far a full diagonal push goes on each axis.`,
      furthestHint: `Furthest push since you opened this page: {{raw}}, game sees {{out}}.`,
      dragHint: `No controller? Drag the white dot.`,
    },
    trigger: {
      deadzone: `Deadzone`,
      deadzoneDescription: `Light pulls below this are ignored.`,
      maxThreshold: `Full pull at`,
      maxThresholdDescription: `Pulling this far counts as fully pressed. Lower it for a shorter trigger.`,
      mode: `Mode`,
      modeDescription: `Digital makes the trigger a plain on/off button, like a hair trigger.`,
      modes: { analog: `Analog`, digital: `Digital` },
      digitalThreshold: `Fires at`,
      digitalThresholdDescription: `How far you pull before a digital trigger counts as pressed.`,
      preview: `Pull`,
      previewOutput: `Game sees`,
    },
    rumble: {
      enabled: `Rumble`,
      enabledDescription: `Lets the game vibrate your controller.`,
      intensity: `Intensity`,
      intensityDescription: `Scales every vibration. Rumble works on Xbox-style (XInput) controllers only.`,
    },
    entry: {
      manageRow: `Controller settings`,
      manageRowDescription: `Deadzones, square output, curves, remaps and rumble for this game.`,
      open: `Open`,
      actionRowLabel: `Controller settings for {{game}}`,
    },
    calibration: {
      stepCount: `Step {{current}} of {{total}}`,
      advanceHint: `When this step is done, press {{button}} on your controller to go on, or choose Next.`,
      finishHint: `Press {{button}} on your controller to finish, or choose Done.`,
      aGoesOnHint: `Press {{button}} on your controller to go on, or choose {{next}}.`,
      aSkipsHint: `Press {{button}} on your controller to skip this step, or choose {{skip}}.`,
      aUsesReadingHint: `Press {{button}} on your controller to use this reading, or choose {{use}}.`,
      steps: {
        connect: `Connect`,
        buttons: `Buttons`,
        rest: `Hands off`,
        leftStick: `Left stick`,
        rightStick: `Right stick`,
        leftTrigger: `Left trigger`,
        rightTrigger: `Right trigger`,
        review: `Review`,
      },
      back: `Back`,
      next: `Next`,
      skip: `Skip`,
      discard: {
        title: `Discard this calibration?`,
        body: `What you've measured so far won't be saved. Your controller keeps its last calibration.`,
        keep: `Keep calibrating`,
        confirm: `Discard`,
      },
      connectBody: `Press any button on {{name}}.`,
      connectWaiting: `Waiting for a button press.`,
      connectFound: `Found it. This is the controller being calibrated.`,
      lost: `The controller disconnected. Reconnect it and press any button.`,
      buttonsBody: `Press each button when it's asked for. To skip a button your controller doesn't have, such as a paddle, press {{skipButton}} again or choose Skip.`,
      buttonPrompt: `Press {{button}}`,
      buttonSkipHint: `Don't have this button? Press {{skipButton}} to skip it.`,
      buttonProgress: `Button {{current}} of {{total}}`,
      buttonsComplete: `Every button is checked.`,
      learningNote: `This controller doesn't report a standard layout, so its buttons, sticks and triggers are learned as you go. Use the one each step asks for.`,
      restBody: `Put the controller down and let go of both sticks and both triggers. This measures where they rest.`,
      restWaitingTitle: `Waiting for a controller`,
      restWaitingBody: `Connect or wake the controller to measure where it rests.`,
      restMeasuringTitle: `Measuring where everything rests`,
      restMeasuringBody: `Keep your hands off for {{seconds}} seconds.`,
      restMovedTitle: `Something moved`,
      restMovedBody: `Let go of the controller and the measurement starts again.`,
      restDoneTitle: `Rest points measured`,
      restDoneBody: `Everything sits inside the at-rest ring.`,
      restOffCentre: `{{value}} off centre`,
      restAt: `At {{value}}`,
      restUnknown: `—`,
      restStuckHint: `Hands off but still moving? A worn stick or trigger can drift on its own. You can take where it sits now as the reading and go on.`,
      restUseReading: `Use this reading`,
      stickBodyLeft: `Rotate the left stick slowly around its edge, pushed all the way out, two or three times.`,
      stickBodyRight: `Rotate the right stick slowly around its edge, pushed all the way out, two or three times.`,
      stickFinding: `Push the stick all the way out in a few directions so it can be found.`,
      stickReachedOf: `of {{total}} directions reached`,
      legendReached: `Direction reached`,
      legendUnreached: `Not reached yet`,
      legendFurthest: `Furthest your stick has gone`,
      startOver: `Start this stick again`,
      unreachedHint: `Not reached yet: {{directions}}. You can skip this step and go on without them.`,
      directions: {
        right: `right`,
        "up-right": `up-right`,
        up: `up`,
        "up-left": `up-left`,
        left: `left`,
        "down-left": `down-left`,
        down: `down`,
        "down-right": `down-right`,
      },
      triggerBodyLeft: `Pull the left trigger all the way, then let go.`,
      triggerBodyRight: `Pull the right trigger all the way, then let go.`,
      triggerKeepPulling: `Keep pulling until it stops`,
      triggerFull: `Full pull reached`,
      legendPulled: `Pulled now`,
      legendFurthestPull: `Furthest: {{value}}`,
      legendFullPull: `Counts as a full pull`,
      legendRest: `Rests at {{value}}`,
      unpulledHint: `You can skip this step and go on without measuring this trigger.`,
      findingsHeading: `What was measured`,
      resultRestOffCentre: `Rests {{value}} off centre`,
      resultReach: `Reaches {{value}}`,
      resultReachNotMeasured: `Reach not measured`,
      resultRestAt: `Rests at {{value}}`,
      resultPull: `Pulls to {{value}}`,
      resultPullNotMeasured: `Pull not measured`,
      buttonsResponded: `{{responded}} of {{total}} buttons responded.`,
      buttonsSkippedList: `Skipped: {{buttons}}.`,
      stepsSkipped: `{count, plural, one {# step was skipped: {steps}.} other {# steps were skipped: {steps}.}}`,
      unreachedLeftStick: `The left stick didn't reach: {{directions}}.`,
      unreachedRightStick: `The right stick didn't reach: {{directions}}.`,
      layout: {
        willSave: `Saving also keeps this controller's layout, so every screen names its buttons, sticks and triggers correctly. You can forget it from Settings ▸ Controllers ▸ Test.`,
        unidentified: `This controller doesn't report its model, so its layout can't be saved.`,
      },
      saveError: `Couldn't save the calibration. Try again.`,
      reviewBody: `Done saves this calibration for {{name}}, so it is ready every time the launcher starts. A game whose controller settings are on corrects this controller for what was measured the next time the game starts.`,
      done: `Done`,
      nameLabel: `Name`,
      labelStyle: `Button labels`,
      labelStyles: { xbox: `Xbox`, playstation: `PlayStation` },
    },
  },
  he = {
    buttons: {
      description: `Remap any button to another button, a key or a mouse button.`,
      jumpHint: `Press a button on your controller to jump to it.`,
      paddlesNotReported: `Your {{pad}} doesn't send its back paddles to games. Map each paddle to a spare button in the Xbox Accessories app, then remap that button here.`,
      paddleNotSent: `Not sent by {{pad}}`,
      paddleNotSentTooltip: `Map this paddle to a spare button in Xbox Accessories, then remap that button.`,
      groups: {
        paddles: `Paddles and extra buttons`,
        face: `Face buttons`,
        bumpers: `Bumpers and stick clicks`,
        dpad: `D-pad`,
        system: `System`,
      },
      unchanged: `Unchanged`,
      disabled: `Disabled`,
      change: `Change`,
      sendNothing: `Send nothing`,
      restore: `Reset {{button}}`,
      restoreShort: `Reset`,
      activatorFor: `Activation for {{button}}`,
      activators: {
        regular: `Regular`,
        toggle: `Toggle`,
        turbo: `Turbo`,
        longPress: `Long press`,
        startPress: `Start press`,
        releasePress: `Release press`,
      },
      activatorsInline: {
        regular: `regular`,
        toggle: `toggle`,
        turbo: `turbo`,
        longPress: `long press`,
        startPress: `start press`,
        releasePress: `release press`,
      },
      turboRate: `Turbo rate`,
      turboRateValue: `{{rate}} per second`,
      longPressTime: `Hold for`,
      longPressOutput: `Long press sends`,
      bindingGamepad: `{{button}} button`,
      bindingKey: `Key {{key}}`,
      bindingMouse: `{{button}} mouse button`,
      mouse: { Left: `Left`, Right: `Right`, Middle: `Middle`, X1: `Back`, X2: `Forward` },
    },
    buttonNames: {
      A: `A`,
      B: `B`,
      X: `X`,
      Y: `Y`,
      LB: `LB`,
      RB: `RB`,
      LS: `Left stick click`,
      RS: `Right stick click`,
      DUp: `D-pad up`,
      DDown: `D-pad down`,
      DLeft: `D-pad left`,
      DRight: `D-pad right`,
      Back: `View`,
      Start: `Menu`,
      Guide: `Guide`,
      P1: `Paddle 1`,
      P2: `Paddle 2`,
      P3: `Paddle 3`,
      P4: `Paddle 4`,
    },
    playstationButtonNames: {
      A: `Cross`,
      B: `Circle`,
      X: `Square`,
      Y: `Triangle`,
      LB: `L1`,
      RB: `R1`,
      LS: `L3`,
      RS: `R3`,
      DUp: `D-pad up`,
      DDown: `D-pad down`,
      DLeft: `D-pad left`,
      DRight: `D-pad right`,
      Back: `Create`,
      Start: `Options`,
      Guide: `PS`,
      P1: `Touchpad click`,
      P2: `Mute`,
      P3: `Left back button`,
      P4: `Right back button`,
    },
    inputView: {
      diagramLabel: `The controller, with each button, stick and trigger lit as you use it`,
      diagramLabels: {
        xbox: { A: `A`, B: `B`, X: `X`, Y: `Y`, LB: `LB`, RB: `RB`, LT: `LT`, RT: `RT` },
        playstation: { A: `✕`, B: `○`, X: `□`, Y: `△`, LB: `L1`, RB: `R1`, LT: `L2`, RT: `R2` },
      },
      leftStick: `Left stick`,
      rightStick: `Right stick`,
      stickReadout: `{{x}}, {{y}}`,
      layoutStandard: `Standard layout`,
      layoutDevice: `Device's own layout`,
      layoutSaved: `Layout saved from calibration`,
      layoutBuiltin: `Known controller layout`,
      forgetLayout: `Forget saved layout`,
      deviceLayoutNote: `This controller doesn't report a standard layout, so its sticks and triggers are placed by a best guess, and its buttons may light under the wrong names until calibration learns them. The raw inputs below show exactly what it sends.`,
      rawHeading: `Raw input`,
      rawDescription: `Every button and axis exactly as the controller reports it, by number.`,
      rawButton: `B{{index}}`,
      rawAxis: `Axis {{index}}`,
      rawDrift: `Off centre`,
      driftLeft: `The left stick rests {{value}} off centre, so a game sees it pushed when you let go. Calibrate controller sets an inner deadzone that hides it.`,
      driftRight: `The right stick rests {{value}} off centre, so a game sees it pushed when you let go. Calibrate controller sets an inner deadzone that hides it.`,
    },
    listen: {
      waiting: `Waiting for a button or key…`,
      capturePrompt: `Press a button or key…`,
      instructions: `Press a controller button or a keyboard key to send it when you press {{button}}. Tab moves to the options below. Press Esc to cancel.`,
      instructionsLongPress: `Press a controller button or a keyboard key to send it when you hold {{button}}. Tab moves to the options below. Press Esc to cancel.`,
      unsupportedKey: `That key can't be sent. Try a letter, number, F-key, arrow, Space, Enter, Tab, left Shift, left Ctrl or left Alt.`,
      sendTab: `Send Tab`,
      sendEsc: `Send Esc`,
      sendMouse: `Send a mouse button`,
      sendButton: `Send a controller button`,
      cancel: `Cancel`,
    },
    keys: {
      numpadDigit: `Num {{digit}}`,
      Space: `Space`,
      Enter: `Enter`,
      Tab: `Tab`,
      Escape: `Esc`,
      Backspace: `Backspace`,
      LShift: `Left Shift`,
      RShift: `Right Shift`,
      LCtrl: `Left Ctrl`,
      RCtrl: `Right Ctrl`,
      LAlt: `Left Alt`,
      RAlt: `Right Alt`,
      CapsLock: `Caps Lock`,
      Up: `Up arrow`,
      Down: `Down arrow`,
      Left: `Left arrow`,
      Right: `Right arrow`,
      Insert: `Insert`,
      Delete: `Delete`,
      Home: `Home`,
      End: `End`,
      PageUp: `Page Up`,
      PageDown: `Page Down`,
      NumAdd: `Num +`,
      NumSubtract: `Num -`,
      NumMultiply: `Num *`,
      NumDivide: `Num /`,
      NumDecimal: `Num .`,
      IntlBackslash: `ISO \\ (beside Left Shift)`,
    },
  },
  ge = {
    rowLabel: `Import from Steam`,
    rowDescription: `Bring your {{game}} Steam Input stick, trigger and button settings across. You see every change before anything is saved.`,
    open: `Import`,
    title: `Import from Steam`,
    loading: `Looking for your Steam Input settings`,
    loadingDescription: `This takes a few seconds.`,
    loadError: `Couldn't read your Steam settings`,
    loadErrorDescription: `Try again in a moment.`,
    notFoundTitle: `No Steam Input settings found`,
    notFound: `No Steam Input settings for {{game}} were found on this PC. Set up {{game}}'s controller in Steam, then check again.`,
    notFoundNoSteamTitle: `Steam isn't installed`,
    notFoundNoSteam: `Steam isn't installed on this PC, so there's nothing to import.`,
    notOnSteamTitle: `{{game}} isn't on Steam`,
    notOnSteam: `{{game}} has no Steam version to import settings from.`,
    unreadable: `{count, plural, one {# Steam config file couldn't be read.} other {# Steam config files couldn't be read.}}`,
    retry: `Try again`,
    checks: { steam: `Steam`, game: `{{game}} on Steam`, settings: `Steam Input settings` },
    checkStates: {
      installed: `Installed`,
      notInstalled: `Not installed on this PC`,
      checking: `Checking…`,
      waiting: `Waiting`,
      found: `Found`,
      noSteamVersion: `No Steam version`,
      notChecked: `Not checked`,
      noneOnPc: `None on this PC`,
      couldntRead: `Couldn't be read`,
    },
    layoutLabel: `Steam layout`,
    layoutYours: `Yours for {{game}}, last changed {{date}}`,
    layoutYoursUndated: `Yours for {{game}}`,
    layoutTemplate: `Steam's defaults for {{controller}} controllers`,
    layoutTemplateGeneric: `Steam's defaults for other controllers`,
    templateNoteTitle: `These are Steam's defaults`,
    templateNoteBody: `Steam has no settings of your own for {{game}}. Applying this replaces your current values with Steam's defaults, including any paddle binds you set here.`,
    controllerTypes: {
      controller_xboxone: `Xbox`,
      controller_xbox360: `Xbox 360`,
      controller_ps4: `PlayStation 4`,
      controller_ps5: `PlayStation 5`,
      controller_switch_pro: `Switch Pro`,
      controller_generic: `Other controllers`,
      other: `{{type}}`,
    },
    countChanges: `{count, plural, one {<n>#</n> will change} other {<n>#</n> will change}}`,
    countApproximated: `{count, plural, one {<n>#</n> approximated} other {<n>#</n> approximated}}`,
    countSkipped: `{count, plural, one {<n>#</n> not imported} other {<n>#</n> not imported}}`,
    noChangesCount: `No changes`,
    changesHeading: `Changes to your settings`,
    noChanges: `Your settings already match Steam's, so nothing would change.`,
    skippedHeading: `Not imported`,
    skippedDescription: `Steam has these, but they have no equivalent here. Your current values stay.`,
    notSetNote: `Anything your Steam config doesn't set keeps its current value. Rumble isn't part of a Steam game config, so it stays as it is.`,
    sendsItself: `{count, plural, one {# button sends itself in Steam and stays as it is.} other {# buttons send themselves in Steam and stay as they are.}}`,
    apply: `Apply`,
    applyDefaults: `Use Steam's defaults`,
    appliedToast: `{count, plural, one {Imported # setting from Steam.} other {Imported # settings from Steam.}}`,
    approximatedReason: `Approximated: {{reason}}`,
    activatorRemovedReason: `{{activator}} removed: {{reason}}`,
    cancel: `Cancel`,
    close: `Close`,
    applyError: `Couldn't save the imported settings. Try again.`,
    groups: {
      stickLeft: `Left stick`,
      stickRight: `Right stick`,
      triggers: `Triggers`,
      buttons: `Buttons`,
      config: `Whole config`,
    },
    fields: {
      mode: `Input`,
      innerDeadzone: `Inner deadzone`,
      outerDeadzone: `Outer deadzone`,
      deadzoneShape: `Deadzone shape`,
      outputMapping: `Square output`,
      antiDeadzone: `Anti-deadzone`,
      curve: `Response curve`,
      curveStyle: `Curve applies`,
      invertX: `Invert horizontal`,
      invertY: `Invert vertical`,
    },
    triggerRows: {
      left: {
        mode: `Left trigger mode`,
        deadzone: `Left trigger deadzone`,
        maxThreshold: `Left trigger full pull at`,
        digitalThreshold: `Left trigger fires at`,
      },
      right: {
        mode: `Right trigger mode`,
        deadzone: `Right trigger deadzone`,
        maxThreshold: `Right trigger full pull at`,
        digitalThreshold: `Right trigger fires at`,
      },
    },
    values: {
      on: `On`,
      off: `Off`,
      curveCustom: `Custom ({{exponent}})`,
      bindingWithActivator: `{{binding}}, {{activator}}`,
    },
    activators: {
      turbo: `turbo`,
      toggle: `toggle`,
      delay: `a delay`,
      long_press: `long press`,
      double_press: `double press`,
      start_press: `start press`,
      release: `release`,
      chord: `a chord`,
      soft_press: `soft press`,
      other: `{{activator}}`,
    },
    reasons: {
      scaledFromShort: `Steam stores this from 0 to 32,767, so it's divided by 32,767.`,
      sameChoice: `The same setting in Steam.`,
      deadzoneDisabled: `Steam's deadzone is off, so there's none here either.`,
      calibrationDeadzone: `Steam uses your controller's calibration deadzone, which isn't part of the game's config.`,
      curveByName: `Steam doesn't publish its curve shapes, so this uses the curve of the same name here (strength {{exponent}}).`,
      customCurveScaleUnknown: `Steam's custom curve slider has no published scale, so it can't be converted.`,
      antiDeadzoneScaleAssumed: `Steam doesn't document this setting's scale. It's read from 0 to 32,767, like Steam's deadzones.`,
      antiDeadzoneBuffer: `Steam's anti-deadzone buffer has no equivalent here.`,
      noSquareOutput: `Steam has no square output setting. Players get full diagonals in Steam by lowering the outer deadzone, which does import.`,
      axisScale: `Separate horizontal and vertical sensitivity has no equivalent here.`,
      singleAxisOutput: `Steam sends only one axis of this stick, which has no equivalent here.`,
      outerRingCommand: `Steam's outer ring command has no equivalent here.`,
      inputStyleUnsupported: `Steam uses this as “{{mode}}”, which has no equivalent here.`,
      outputSwapped: `Steam sends this to the other side. Swapping sides isn't supported here.`,
      outputMouse: `Steam turns this stick into a mouse, which isn't supported here.`,
      analogOutputOff: `Steam's analog output is off, so this becomes a digital trigger.`,
      fullPullOnly: `Steam fires it only at a full pull, so it fires at 100%.`,
      hairTrigger: `Steam's hair trigger fires again on any extra pull. Here it fires at one point.`,
      hipFire: `Steam's hip fire treats short and long pulls differently. Here it fires at one point.`,
      softPullWithAnalogOutput: `This only changes Steam's soft pull command. {{game}} reads the analog trigger, which it doesn't affect.`,
      triggerCurve: `Steam's trigger response curve has no equivalent here.`,
      triggerRemapped: `Steam sends something other than the trigger. Triggers can't be remapped here.`,
      remapped: `A one-to-one remap.`,
      sendsItself: `Sends itself.`,
      disabled: `Steam sends nothing for this button.`,
      macroActivator: `Steam fires this with {{activator}}, not a plain press. Only plain presses import.`,
      multipleBindings: `One press sends several things in Steam, so it doesn't import.`,
      unsupportedCommand: `Steam binds a Steam action ({{command}}) that has no equivalent here.`,
      unsupportedKey: `Steam sends the {{key}} key, which can't be sent here.`,
      buttonToTrigger: `Steam sends a trigger from this button. Buttons can't send triggers here.`,
      unknownValue: `This version doesn't understand Steam's value.`,
      notInSteamConfig: `Your Steam config doesn't set this.`,
      actionSets: `{count, plural, one {Your Steam config has # more action set. Only the default one imports.} other {Your Steam config has # more action sets. Only the default one imports.}}`,
      actionLayers: `{count, plural, one {# action layer doesn't import.} other {# action layers don't import.}}`,
      modeShifts: `{count, plural, one {# mode shift doesn't import.} other {# mode shifts don't import.}}`,
      gyro: `Gyro doesn't import.`,
      trackpad: `Touchpad and trackpad modes don't import.`,
    },
  },
  _e = {
    connected: {
      heading: `Connected controllers`,
      description: `Controllers plugged in or paired with this PC. Calibrate one to check its buttons, sticks and triggers.`,
      empty: `No controller connected. Plug one in or pair it over Bluetooth.`,
      error: `Couldn't list your controllers. Try again in a moment.`,
      kinds: {
        xbox: `Xbox-style`,
        microsoftXbox: `Xbox`,
        playstation: `PlayStation`,
        nintendo: `Nintendo`,
        unsupported: `Other`,
      },
      genericName: {
        xbox: `Xbox-style controller`,
        microsoftXbox: `Xbox controller`,
        playstation: `PlayStation controller`,
        nintendo: `Nintendo controller`,
        unsupported: `Game controller`,
      },
      connections: { usb: `USB`, bluetooth: `Bluetooth`, unknown: `Connected` },
      statuses: {
        calibrated: `Calibrated`,
        needsRecalibrating: `Needs recalibrating`,
        notCalibrated: `Not calibrated`,
      },
      needsRecalibratingInfo: `Added before calibration was available. Recalibrate it to use it.`,
      calibrate: `Calibrate`,
      calibrateLabel: `Calibrate {{name}}`,
      test: `Test`,
      testLabel: `Test {{name}}`,
      moreLabel: `More actions for {{name}}`,
      rename: `Rename`,
      recalibrate: `Recalibrate`,
      rowDescription: `{{status}}, {{kind}}, {{connection}}`,
    },
    games: {
      heading: `Games with controller settings`,
      description: `Deadzones, square output, remaps, paddles, turbo and rumble for each game.`,
      empty: `No game has controller settings yet. In your Library, open a game's menu and choose Controller settings.`,
      projectionFailed: `Saved, but your games haven't received this change yet. The launcher will try again.`,
      open: `Open`,
      openLabel: `Open controller settings for {{game}}`,
      delete: `Delete`,
      deleteLabel: `Delete controller settings for {{game}}`,
    },
    deleteGame: {
      title: `Delete controller settings?`,
      body: `This deletes your custom sticks, triggers, buttons, and rumble settings for {{game}}. Your controller will still work, but you'll need to set up these settings again from your Library. You can't undo this action.`,
      cancel: `Cancel`,
      confirm: `Delete`,
      error: `Couldn't delete these settings. Try again in a moment.`,
    },
    wizard: { title: `Calibrate {{name}}` },
    testView: {
      title: `Test {{name}}`,
      pressAnyButton: `Press any button on {{name}} to start the test.`,
    },
    rename: {
      label: `Rename {{name}}`,
      save: `Save`,
      cancel: `Cancel`,
      error: `Couldn't rename the controller. Try again.`,
    },
  },
  ve = {
    actions: {
      cancel: `Cancel`,
      launch: `Launch`,
      pause: `Pause`,
      resume: `Resume`,
      start: `Start`,
      install: `Install`,
      clearRecent: `Clear list`,
      clearHistoryForever: `Delete history`,
      viewDownloads: `View downloads`,
    },
    artifact: {
      productBuildVersion: `{{product}} build {{version}}`,
      buildVersion: `Build {{version}}`,
      productBuild: `{{product}} build`,
    },
    aria: {
      activeDownload: `Active download: {{title}}`,
      cancelDownloadFor: `Cancel download for {{title}}`,
      cancelVerifyFor: `Cancel verification for {{title}}`,
      preparingFor: `Preparing {{title}}`,
      clearCompleted: `Clear completed downloads`,
      clearHistory: `Clear download history`,
      expandHistory: `Expand download history`,
      collapseHistory: `Collapse download history`,
      changeInstallLocation: `Change default install location`,
      downloadNowFor: `Download now — {{title}}`,
      installProgress: `Install progress: {{percent}}%`,
      launch: `Launch {{title}}`,
      pauseDownload: `Pause download for {{title}}`,
      pauseWaitingFor: `Pause {{title}}, which is waiting for a game to exit`,
      resumeDownload: `Resume download for {{title}}`,
      startVerify: `Start verifying {{title}}`,
      statusProgress: `{{status}} progress: {{percent}}%`,
      statusProgressUnknown: `{{status}}: {{title}} — total download size unknown`,
      statusProgressIndeterminate: `{{status}}: {{title}}`,
      uninstallProgress: `Reclaiming disk space from {{title}}`,
      verifyProgress: `Verifying files: {{percent}}%`,
      speedSeriesDownload: `Download speed graph`,
      speedSeriesRead: `Read speed graph`,
      speedSeriesWrite: `Write speed graph`,
      install: `Install {{title}}`,
      showActions: `Show what the {{title}} download includes`,
      hideActions: `Hide what the {{title}} download includes`,
      actionsList: `Items in the {{title}} download`,
      actionProgress: `{{title}}: {{percent}}%`,
    },
    tooltip: {
      cancel: `Cancel`,
      cancelNeedsPause: `Pause to cancel`,
      cancelVerify: `Cancel verification`,
      pause: `Pause`,
      resume: `Resume`,
    },
    empty: {
      hint: `Downloads and updates will appear here when they’re in progress.`,
      title: `No active downloads`,
    },
    eta: { calculating: `Calculating...`, complete: `Complete` },
    indicator: {
      ariaInProgress: `{{status}}: {{name}} {{percent}}%`,
      ariaInProgressUnknown: `{{status}}: {{name}} — progress unknown`,
      ariaProgressBar: `Download progress`,
      downloading: `Downloading...`,
    },
    manage: { label: `Downloads` },
    meta: {
      downloaded: `Downloaded`,
      sizeUnknown: `Total size unknown`,
      written: `Written`,
      verified: `Verified`,
      verifyLabel: `Verifying files`,
      verifyProgress: `{{verified}} / {{total}} verified`,
    },
    panels: {
      downloadSpeed: `Download speed`,
      verifyingNote: `Verifying installed files — no network activity.`,
      series: { download: `Download`, read: `Read`, write: `Write` },
    },
    relativeTime: { justNow: `just now` },
    pageTitle: `Downloads`,
    rowActions: {
      moreActions: `More actions for {{title}}`,
      viewInLibrary: `View in library`,
      viewInDevelop: `View in Develop`,
      downloadNow: `Download now`,
      moveToTop: `Move to top`,
      moveUp: `Move up`,
      moveDown: `Move down`,
    },
    sections: {
      downloading: `Downloading`,
      downloadHistory: `Download history`,
      failed: `Failed`,
      queued: `Queued`,
      recentlyUpdated: `Recently completed`,
      scheduled: `Scheduled`,
    },
    toasts: {
      driveFull: `{{drive}} is full. Free up space, then resume your downloads.`,
      dataDriveFull: `{{drive}} is full. The launcher needs space there for its own files, so your downloads are paused. Free up space, then resume them.`,
    },
    storage: {
      title: `Storage`,
      localDisk: `Local Disk`,
      usage: `{{used}} / {{total}} used`,
      free: `{{free}} free of {{total}}`,
      barLabel: `{{name}} — {{usage}}`,
      defaultInstallLocation: `Install location for games`,
      toolsInstallLocation: `Install location for developer tools`,
      gamesAndToolsInstallLocation: `Install location for games and developer tools`,
      queuedNeed: `Queued downloads need about {{needed}}. {{drive}} has {{free}} available.`,
      driveFull: `{count, plural, one {{drive} is full. # download is waiting. Free up space, then resume your downloads.} other {{drive} is full. # downloads are waiting. Free up space, then resume your downloads.}}`,
      dataDriveFull: `{count, plural, one {{drive} is full. # download is paused. Free up space, then resume it.} other {{drive} is full. # downloads are paused. Free up space, then resume them.}}`,
    },
    status: {
      preparing: `Preparing`,
      completed: `Completed`,
      downloading: `Downloading`,
      driveNotResponding: `Drive not responding`,
      driveNotRespondingDetail: `The install drive isn't responding. Check that it's connected and working.`,
      retryingChunk: `Retrying a part of this download`,
      finalizing: `Finalizing`,
      waitingForExit: `Waiting for the game to close`,
      waitingForGameExit: `Waiting for {{game}} to exit`,
      waitingForNetwork: `Waiting for network`,
      waitingForDiskSpace: `Waiting for disk space`,
      diskFullDetail: `{{drive}} is full`,
      dataDriveFullDetail: `{{drive}} is full. The launcher needs space there.`,
      needsSpaceDetail: `Needs {{need}}, {{free}} available`,
      installingFiles: `Installing files`,
      paused: `Paused`,
      pausing: `Pausing…`,
      percent: `{{percent}}%`,
      queued: `Queued`,
      queuedDetailBehind: `Waiting for current download`,
      queuedDetailPaused: `Current download is paused`,
      queuedVerify: `Queued — verify files`,
      reclaimed: `{{reclaimed}} / {{total}} reclaimed`,
      repairing: `Repairing`,
      starting: `Starting…`,
      uninstalling: `Reclaiming space`,
      verifying: `Verifying`,
    },
    header: {
      settingsAria: `Open settings`,
      detachAria: `Open downloads in a new window`,
      collapseAria: `Return downloads to the main window`,
    },
    operation: {
      itemCount: `{count, plural, one {# item} other {# items}}`,
      sizeAndPercent: `{{size}} | {{percent}}%`,
      verb: {
        installing: `Installing {{title}}`,
        updating: `Updating {{title}}`,
        repairing: `Repairing {{title}}`,
        uninstalling: `Uninstalling {{title}}`,
      },
    },
  },
  ye = {
    byCode: {
      ADDON_NOT_READY: `Part of this game isn't installed or up to date yet. Resume or update the game, or turn off the add-on under {{label}}, then try again.`,
      ALREADY_INSTALLING: `This is already installing or installed.`,
      ARTIFACT_NOT_RELEASED: `This title isn't available yet. Check back closer to its release date.`,
      AUTH_ERROR: `Sign-in failed. Please sign in again.`,
      BUILD_NEEDS_NEWER_LAUNCHER: `This version of the game needs a newer version of the launcher. Update the launcher, then try again.`,
      BUILD_TOO_OLD: `This version of the game is too old for this launcher. Its publisher needs to release it again.`,
      CACHE_CORRUPTED: `Local data was corrupted and has been reset.`,
      COMPONENT_LIST_UNAVAILABLE: `Couldn't read this game's install options. Check your connection and try again.`,
      DOWNLOAD_ERROR: `The download could not be completed.`,
      DOWNLOAD_NOT_PERMITTED: `This title can't be downloaded with this account right now.`,
      ENGINE_EDITOR_RUNNING: `An Unreal Editor is using these files. Close it and try again.`,
      EOS_ERROR: `An Epic Online Services feature isn't responding. Some social and in-game features may be unavailable.`,
      EULA_DECLINED: `You need to accept the license agreement to continue.`,
      EULA_UNVERIFIED: `This game's license agreement couldn't be checked. Connect to the internet, then try again.`,
      NOT_ENTITLED: `This isn't in your account yet. Try again to accept its license and add it.`,
      PRODUCT_NOT_AVAILABLE: `This product isn't available for your account.`,
      UPDATE_REQUIRED: `This game is updating. You can play when the update finishes.`,
      FAB_ANOTHER_BUILD_OFFLINE: `You're currently offline. Your downloaded copy of this item isn't compatible with this engine version. Please reconnect to the Internet to continue.`,
      FAB_ERROR: `Fab couldn't complete that. Try again in a moment.`,
      FEEDBACK_REJECTED: `The feedback service refused this report. This isn't a sign-in problem, so signing in again won't help. Try a different network if it keeps happening.`,
      FEEDBACK_TOO_LARGE: `This report is too large to send. Try a smaller screenshot, or send it without one.`,
      FEEDBACK_CONTENT_REJECTED: `We're sorry, we can't submit this feedback because it contains inappropriate language, images, or personal information. Please re-phrase your feedback or remove the screenshot.`,
      FILES_IN_USE: `Some files are in use, so this couldn't finish. Close the programs using them, then retry.`,
      PROCESS_RUNNING_FROM_FOLDER: `A program is still running from this folder. Close it and try again.`,
      FILES_STAY_DAMAGED: `Some of this game's files were still damaged after being downloaded again several times. That usually means something on this computer is changing them, such as antivirus, memory or the drive. Check those, or install the game to a different drive.`,
      INSTALLATION_NEEDS_REPAIR: `This game needs a required component installed, and its installation data is incomplete. Repair the installation, then try again.`,
      INSTALL_DRIVE_CORRUPT: `The drive this game is installed on has errors. Check the drive for errors, or install the game to a different drive.`,
      INSTALL_DRIVE_NO_SYMLINKS: `This game can't be installed on this drive because the drive's format doesn't support the links the game needs. Install it to a different drive.`,
      INSTALL_FOLDER_NOT_WRITABLE: `The launcher doesn't have permission to change files in this game's folder because it's read-only or protected.`,
      INSTALL_FOLDER_REMOVED: `This game's install folder is gone. Install it again to play.`,
      INSTALL_LOCATION_OCCUPIED: `Another installation is already in that folder. Choose a different location.`,
      INSTALL_LOCATION_NOT_RESPONDING: `The install drive stopped responding. Check that it's connected and working, then try again.`,
      INSTALL_LOCATION_UNAVAILABLE: `The install location isn't available. Reconnect the drive, or choose a different location, and try again.`,
      INSTALL_PATH_IS_LINK: `This game's folder is a link to another location, and the launcher can't write through a link. Move the files back into the folder, or uninstall and install again at the new location.`,
      INSUFFICIENT_DISK_SPACE: `Not enough disk space. Free up space, then try again.`,
      DATA_DRIVE_FULL: `The drive with the launcher's data is full. Free up space there, then try again.`,
      LAUNCHER_DATA_ACCESS_DENIED: `The launcher can't write to its own data folder. Check that folder's permissions, then try again.`,
      LAUNCHER_DATA_WRITE_FAILED: `The launcher couldn't save to its own data folder. Try again.`,
      INSTALL_SELECTION_MATCHED_NOTHING: `None of the selected components are in this build, so there was nothing to download. Open the install options and choose again.`,
      INVALID_INPUT: `The information provided isn't valid.`,
      INVALID_STATE: `The launcher is in an unexpected state. Please restart.`,
      IO_ERROR: `A file system error occurred.`,
      LOOPBACK_BIND_FAILED: `Signing in needs a local port that couldn't be opened on this computer. Try again, and restart your computer if it keeps happening.`,
      LOOPBACK_BIND_NOT_PERMITTED: `Signing in needs a local port, and security software on this computer is blocking it. Check your firewall settings and try again.`,
      LOOPBACK_PORT_UNAVAILABLE: `This computer had no local port free to finish signing in. Try again in a moment, or restart your computer if it keeps happening.`,
      LAUNCHER_DATA_REMOVAL_REFUSED: `Something is still running. Close it, then try again.`,
      LAUNCHER_DATA_REMOVAL_ISOLATED_DEFAULT_ROOT: `Launcher data can't be removed while isolated credentials use your normal data folder.`,
      LAUNCHER_DATA_REMOVAL_IN_PROGRESS: `Launcher data is already being removed.`,
      LAUNCHER_DATA_REMOVED: `Launcher data was removed. Restart the launcher to continue.`,
      NETWORK_ERROR: `Network error. Check your connection and try again.`,
      NOT_FOUND: `The requested item could not be found.`,
      PARENT_DIRECTORY_MISMATCH: `This add-on can only be installed into its game's folder. Install it from that game instead.`,
      INSTALL_TREE_INCOMPLETE: `This game or one of its add-ons hasn't finished installing or updating. Resume it, then try again.`,
      GAME_IN_ACTIVE_OPERATION: `This game is being installed, updated or verified. Try again when it finishes.`,
      IMPORTED_SELECTION_UNAVAILABLE: `The previous launcher's install data for this game is missing, so its download can't be resumed. Uninstall the game and install it again.`,
      PARENT_INSTALL_STARTING: `The game this runs inside is still starting its install. Try again in a moment.`,
      PARENT_NOT_INSTALLED: `This runs inside a game that isn't installed. Install that game, then try again.`,
      PLATFORM_UNAVAILABLE: `This title isn't available on your platform.`,
      PREREQ_INSTALL_FAILED: `A component this game requires couldn't be installed, so the game can't start. Try again, or repair the installation.`,
      PROJECT_UNAVAILABLE: `This project was moved or deleted, or its file can't be read.`,
      PROJECT_NAME_TAKEN: `A folder with this project name already exists there. Choose another name or location.`,
      RATE_LIMITED: `You're doing that too often. Please wait a moment and try again.`,
      SELF_UPDATE_NOT_WRITABLE: `You don't have permission to update the launcher in its current folder. Ask an administrator to install the update, or move the launcher to a folder you own.`,
      SELF_UPDATE_UNAVAILABLE: `No launcher update is available to install right now. Try again later.`,
      SERIALIZATION_ERROR: `The launcher received unexpected data from a service.`,
      SERVER_ERROR: `A service is unavailable. Please try again shortly.`,
      SIGN_IN_ALREADY_IN_PROGRESS: `Sign-in is still finishing. Wait a moment and try again.`,
    },
    byCodeOnWindows: {
      FILES_STAY_DAMAGED: `Some of this game's files were still damaged after being downloaded again several times. That usually means something on this computer is changing them. Run Windows Memory Diagnostic, check your antivirus, or install the game to a different drive.`,
      INSTALL_DRIVE_CORRUPT: `The drive this game is installed on has errors. Fix it with the Windows Check Disk tool, or install the game to a different drive.`,
    },
    byCodeOnMac: {
      INSTALL_DRIVE_CORRUPT: `The drive this game is installed on has errors. Fix it with First Aid in the macOS Disk Utility app, or install the game to a different drive.`,
    },
    byStage: {
      not_authenticated: `You need to be signed in to do that.`,
      user_cancelled: `Sign-in was cancelled.`,
      session_expired: `Your session expired. Please sign in again.`,
      credential_rejected: `Your sign-in was rejected. Please sign in again.`,
      refresh_transient: `We couldn't reach your Epic account. Check your connection and try again.`,
      session_cap_reached: `Your account has too many active sessions right now. Try again in a few minutes.`,
      forbidden: `Your account doesn't have access to this.`,
    },
    navFailure: {
      title: `We couldn't load this page`,
      body: `Check your internet connection and reload the page.`,
      reload: `Reload`,
      reloading: `Reloading`,
    },
    unknown: `Something went wrong. Please try again.`,
  },
  be = {
    title: `End User License Agreement`,
    intro: `Review and accept the agreement below to continue.`,
    placeholder: `The full agreement is available on the Epic Games website. Continuing means you accept its terms.`,
    readAndAgree: `I have read and agree with the End User License Agreement`,
    accept: `Accept`,
    accepting: `Accepting…`,
    dismiss: `Dismiss`,
  },
  xe = {
    badge: { aria: `Managed by {{store}}. Updates are not managed by Epic Games.` },
    unavailable: {
      note: `Manage in {{store}}`,
      tooltip: `{{store}} installed this game and manages it. Open {{store}} to install, update, or repair it.`,
    },
    launch: {
      failed: `We couldn't hand this game to {{store}}. Open {{store}} and launch it from there.`,
    },
    filters: { source: `Source` },
    settings: {
      storesDisclaimer: `Epic only scans supported {{stores}} game folders. Changes update automatically, and launching a game also opens its {{storesOr}} launcher.`,
      storesDisclaimerTitle: `{{stores}} game folders`,
      title: `Show {{store}} games`,
      description: `Show installed {{store}} games in your library`,
      result: {
        found: `{count, plural, =0 {No games found.} one {Found # game.} other {Found # games.}}`,
      },
      error: {
        recordsUnreadable: `We couldn't read {{store}}'s records, so nothing was added. Try again later.`,
        permissionDenied: `We don't have permission to read {{store}}'s records, so nothing was added.`,
        internal: `Something went wrong looking for {{store}} games, so nothing was added.`,
        generic: `We couldn't finish looking for {{store}} games. Try again.`,
      },
    },
    metadata: { attribution: `Metadata provided by IGDB.com` },
    manual: {
      sourceLabel: `Local apps`,
      badgeDescription: `Added by you. Epic Games doesn't manage or update this app.`,
      settingsRow: {
        title: `Add an app`,
        description: `Add an app on this device to your library. Epic Games launches it but doesn't manage or update it.`,
        browse: `Browse`,
        dialogFilterName: `Applications`,
        added: `Added {{title}} to your library.`,
        rejected: {
          notAnApplication: `That file isn't an app this device can run. Choose a different file.`,
          notExecutable: `That file can't be run. Choose a file you have permission to run.`,
          unreadable: `We couldn't read that file. Check it still exists and try again.`,
          isTheLauncher: `That's the Epic Games Launcher, which is already open. Choose a different app.`,
          installedByEpic: `That file is part of a game or app the Epic Games Launcher installed, so it's already in your library. Start it from there.`,
        },
        failed: `We couldn't add that app. Try again.`,
      },
      unavailable: {
        note: `File not found`,
        tooltip: `The file wasn't found where it was added. Remove it from your library, or put the file back.`,
      },
      unreachable: {
        note: `Can't reach file`,
        tooltip: `It may still be where it was added, but it can't be reached right now. Check the drive, network share or permissions.`,
      },
      launchFailed: {
        notFound: `We couldn't find this app where it was added. You can remove it from your library.`,
        needsElevation: `This app needs administrator rights, so we couldn't start it. Start it outside the launcher instead.`,
        startFailed: `We couldn't start this app. Try again, or start it outside the launcher.`,
        notExecutable: `This app can't be run. Check you have permission to run the file.`,
        notAnApplication: `This file isn't an app this device can run.`,
        unreadable: `We couldn't read this app's file. Check it still exists and try again.`,
      },
      remove: {
        action: `Remove from library`,
        title: `Remove {{title}}?`,
        body: `{{title}} will be removed from your library. Nothing on your device is deleted, and you can add it again from Settings.`,
        confirm: `Remove`,
        cancel: `Cancel`,
      },
      activity: {
        title: `Activity isn't tracked for apps you add`,
        message: `Epic Games doesn't see any data from apps you add yourself.`,
      },
      fileSize: `File size`,
    },
  },
  Se = {
    addToProject: {
      title: `Add to project`,
      filterPlaceholder: `Filter projects`,
      filterAriaLabel: `Filter projects`,
      sort: {
        label: `Sort`,
        ariaLabel: `Sort projects`,
        version: `Version`,
        modified: `Last modified`,
        alphabetical: `Alphabetical`,
      },
      loading: `Finding compatible targets…`,
      noProjects: `No Unreal Engine projects found`,
      noProjectsHint: `Open a project in Unreal Engine, then try again.`,
      notListed: `Project not listed?`,
      noEngines: `No compatible Unreal Engine installations found`,
      noEnginesHint: `Install a compatible Unreal Engine version, then try again.`,
      noneCompatible: `None of your targets match this asset's engine versions. You can still add it below.`,
      noMatches: `No targets match "{{query}}"`,
      engineVersion: `UE {{version}}`,
      engineUnknown: `Engine unknown`,
      engineRow: `Unreal Engine {{version}}`,
      engineInstall: `Installation`,
      location: {
        createIn: `Create new project in`,
        change: `Change…`,
        defaultUnknown: `Default Unreal Projects folder`,
        pickFailed: `Couldn't open the folder picker. Try again.`,
      },
      incompatibleNote: `This project's engine version may not be compatible — the asset could fail to load.`,
      cancel: `Cancel`,
      deploy: `Add to project`,
      deploying: `Adding…`,
      status: {
        compatible: `Compatible`,
        lenient: `May work`,
        incompatible: `Incompatible`,
        engineNotFound: `Engine not found`,
      },
      plugin: {
        title: `Install plugin`,
        install: `Install`,
        resume: `Resume`,
        starting: `Starting…`,
        engineSecondary: `Installation · {{compat}}`,
        status: {
          installed: `Installed`,
          incomplete: `Resume`,
          absent: `Install`,
          elsewhere: `Installed in {{engine}}`,
          elsewhereUnknown: `Installed in another engine`,
        },
        noTargets: `Nowhere to install this plugin`,
        noTargetsHint: `This plugin installs into an Unreal Engine version the launcher installed. Install one from the Unreal Engine tab, then try again.`,
        projectEngineUnknown: `Can't determine this project's engine version. This project doesn't identify which Unreal Engine version it uses, so we can't tell which build of this plugin to download. Install the plugin to an engine instead, then copy it into your project manually.`,
        projectEngineUnsupported: `This plugin ships no build for Unreal Engine {{version}}. Pick a project on a supported engine version, or install the plugin to an engine instead.`,
        buildsUnknown: `Can't tell which Unreal Engine versions this plugin supports. Re-open it from the Fab tab and try again.`,
      },
      createProject: {
        title: `Create project`,
        create: `Create project`,
        creating: `Creating…`,
        nameLabel: `Project name`,
        nameProblem: {
          empty: `Enter a project name.`,
          tooLong: `Use {{max}} characters or fewer.`,
          badFirstChar: `Start the name with a letter.`,
          badChar: `Use only letters, numbers and underscores.`,
        },
      },
      toasts: { added: `Added to {{name}}`, failed: `Couldn't add to project` },
    },
    reveal: { onDisk: `Reveal on disk` },
    downloadError: {
      expired: `This Fab download link expired. Re-open the asset from the Fab tab to download it again.`,
      failed: `A Fab download failed. Try again from the Fab tab.`,
    },
    export: {
      success: `Exported to {{app}}`,
      warning: `Exported to {{app}} with warnings`,
      error: `Couldn't export to {{app}}`,
      genericTarget: `your app`,
      bulkSummary: `Exported {{ok}} of {{total}} to {{app}}`,
      bulkNone: `Couldn't export to {{app}}`,
    },
  },
  Ce = {
    modalTitle: `Give feedback`,
    description: {
      label: `Tell us what's on your mind`,
      placeholder: `Report a bug, request a feature, or tell us what you’d like to see and why.`,
      charCount: `{{current}} / {{max}}`,
      charCountAria: `{{current}} of {{max}} characters used`,
    },
    personalDataNotice: `Don’t include personal information in feedback or screenshots`,
    screenshot: {
      attach: `Attach screenshot`,
      change: `Replace screenshot`,
      remove: `Remove screenshot`,
      removeShort: `Remove`,
      pastedName: `Pasted screenshot`,
      dragHint: `or drag one here`,
      dropOverlay: `Drop screenshot to attach`,
      pasteFailed: `Couldn't read that image. Try attaching it instead.`,
      tooLarge: `That image is too large. Try a smaller one.`,
    },
    uploadLogs: { label: `Include launcher logs and install records` },
    consent: `The information you include is sent to Epic`,
    submit: `Submit`,
    cancel: `Cancel`,
    submitting: `Submitting…`,
    submittingHelp: `This may take a little while.`,
    success: {
      title: `Thanks for your feedback`,
      body: `Working with Epic Games support? Give them this code. If not, you're all set.`,
      copy: `Copy code`,
      copied: `Copied`,
      done: `Done`,
    },
    error: { title: `Couldn't submit your feedback` },
    history: {
      settingLabel: `Feedback history`,
      title: `Feedback history`,
      help: `Your recent codes are saved on this device.`,
      emptyTitle: `No feedback yet`,
      emptyDescription: `Your feedback will appear here after you send it`,
      loadFailed: `Couldn't load your feedback history.`,
      copyFailed: `Couldn't copy. Your code is {{code}}.`,
      showMore: `Show more`,
      showLess: `Show less`,
      clear: `Clear history`,
      clearConfirmTitle: `Clear feedback history?`,
      clearConfirmBody: `You won't be able to get it back.`,
      clearConfirmAction: `Clear`,
      clearFailed: `Couldn't clear your feedback history.`,
    },
  },
  we = {
    welcome: {
      title: `The Epic Games Launcher has evolved`,
      body: `Faster performance, smoother navigation, and a redesigned experience for how you play and create.`,
      getStarted: `Get started`,
      step: {
        checking: `Checking your previous launcher`,
        migrating: `Bringing your settings and sign-in across`,
        importing: `Adding your installed games`,
      },
      stepHint: { migrating: `This may take a moment`, importing: `This may take a few minutes` },
    },
    removeV1: {
      title: `Uninstall the old Epic Games Launcher`,
      progressTitle: `Uninstalling the old Epic Games Launcher`,
      intro: `To use the new Epic Games Launcher, you need to uninstall the old one.`,
      pointsLead: `When you uninstall:`,
      points: {
        closeV1: `If the old Epic Games Launcher is open, it will be closed.`,
        importGames: `Your installed games are brought into the new launcher first.`,
        permission: `Windows may ask for your permission.`,
        relaunch: `The new launcher will close and reopen during removal. A small window will show the progress.`,
        trash: `The old Epic Games Launcher will be uninstalled.`,
        games: `Your installed games stay on your disk.`,
        developTab: `If you use Unreal Engine or Fab, your engine versions, projects and assets are now in the new ‘{{tab}}’ tab.`,
      },
      remove: `Uninstall`,
      notNow: `Not now`,
      step: {
        closingV1: `Closing the old Epic Games Launcher`,
        importing: `Adding your installed games`,
        removing: `Starting the uninstall`,
        removingTrash: `Moving the old launcher to the Trash`,
        handedOff: `Closing the launcher`,
      },
      stepHint: {
        closingV1: `This may take a moment`,
        importing: `This may take a few minutes`,
        removing: `This will only take a moment`,
        handedOff: `It will reopen when the uninstall is finished`,
      },
      blocked: {
        downloadInProgress: `A download or repair in the old Epic Games Launcher is still stopping. Wait a moment, then select {{label}} again.`,
        notMovedWarning: `The old launcher’s games and engines haven’t been moved to the new launcher yet. Uninstalling it another way now will also uninstall them.`,
        processRunning: `{{title}} is running ({{process}}). It was installed with the old Epic Games Launcher. Close it, then select {{label}} again.`,
        v1NotClosed: `The old Epic Games Launcher couldn’t be closed. Close it manually, then select {{label}} again.`,
      },
      notice: {
        dismiss: `Got it`,
        notNow: `Not now`,
        tryAgain: `Try again`,
        showInFinder: `Show in Finder`,
        windowsSettings: `You can uninstall it from Windows Settings.`,
        removed: {
          title: `Migration complete`,
          body: `The old Epic Games Launcher has been removed. Your installed games are still on your device and are now available in the new launcher.`,
          dismiss: `Continue`,
        },
        removedNoGames: {
          title: `Old launcher removed`,
          body: `The old Epic Games Launcher has been removed. No games were brought into the new launcher.`,
        },
        removedPendingRestart: {
          title: `Restart to finish removing the old launcher`,
          body: `The old Epic Games Launcher has been uninstalled, but Windows needs to restart to finish removing its files.`,
        },
        notInstalled: {
          title: `Old launcher already removed`,
          body: `The old Epic Games Launcher is no longer installed on your computer.`,
        },
        notRemoved: {
          title: `Old launcher not removed`,
          body: `The old Epic Games Launcher is still installed.`,
        },
        elevationDeclined: {
          title: `Old launcher not removed`,
          body: `Permission wasn’t given in the Windows prompt, so the old Epic Games Launcher is still installed.`,
        },
        outOfTries: {
          title: `Old launcher still installed`,
          body: `We couldn’t remove the old Epic Games Launcher, and we won’t ask again.`,
        },
        couldNotStart: {
          title: `Couldn’t start uninstalling`,
          body: `The old Epic Games Launcher is still installed. You can uninstall it from Windows Settings.`,
        },
        v1NotClosed: {
          title: `Close the old launcher`,
          body: `The old Epic Games Launcher couldn’t be closed. Close it manually, then try uninstalling again.`,
        },
        keptToProtectGames: {
          title: `Old launcher kept to protect your games`,
          message: `Some installed games couldn’t be moved to the new launcher, so the old Epic Games Launcher wasn’t removed.`,
          warning: `Uninstalling it manually will also uninstall any games it still manages.`,
        },
        trashPermissionDenied: {
          title: `Finish removing the old launcher`,
          body: `Select Show in Finder, then move the old Epic Games Launcher to the Trash. macOS may ask for your password.`,
        },
        trashNotRemoved: {
          title: `Couldn’t remove the old launcher`,
          body: `The old Epic Games Launcher is still installed.`,
          quitFirst: `If it’s open, quit it, then select {{button}}.`,
          detail: `You can also remove it manually using Finder.`,
        },
        trashOutOfTries: {
          title: `Old launcher still installed`,
          body: `We couldn’t remove the old Epic Games Launcher, and we won’t ask again.`,
          detail: `You can remove it yourself by moving it from Applications to the Trash.`,
        },
      },
    },
  },
  Te = {
    actions: {
      addToCollection: `Add to collection`,
      addToFavorites: `Add to favorites`,
      createNewCollection: `Create new collection`,
      apply: `Apply`,
      applyChanges: `Apply changes`,
      browse: `Browse`,
      browseStore: `Browse store`,
      cancelDownload: `Cancel download`,
      cancelRepair: `Cancel repair`,
      cancelVerify: `Cancel verify`,
      create: `Create`,
      exploreAddons: `Explore add-ons`,
      gameAchievements: `Game achievements`,
      goToStorePage: `Go to store page`,
      signInWithAnotherAccount: `Sign in with another account`,
      hideFromLibrary: `Hide from library`,
      install: `Install`,
      launch: `Launch`,
      manage: `Manage`,
      manageAddons: `Manage add-ons`,
      moveToTopOfQueue: `Move to top of queue`,
      openInstallLocation: `Open install location`,
      options: `Options`,
      pause: `Pause`,
      pauseWhileWaitingForNetworkAria: `Waiting for network, pause download`,
      pauseWhileWaitingForDiskSpaceAria: `Waiting for disk space, pause download`,
      pauseWhileDriveNotRespondingAria: `Waiting for the install drive, pause download`,
      play: `Play`,
      refreshBuildCatalogInfo: `Refresh info`,
      removeFromFavorites: `Remove from favorites`,
      repair: `Repair`,
      resume: `Resume`,
      resumeUpdate: `Resume update`,
      seeAvailableAddons: `See available add-ons`,
      showFortniteLogs: `Show Fortnite logs`,
      unhide: `Unhide`,
      uninstall: `Uninstall`,
      update: `Update`,
      verify: `Verify`,
      view: `View`,
      move: `Move`,
      cancelMove: `Cancel move`,
    },
    addons: {
      availabilityAndPresence: `{{availability}} · {{presence}}`,
      calculating: `Calculating...`,
      empty: `No add-ons available for this game.`,
      notOnThisPlatform: `Not available on this platform`,
      onDisk: `Installed`,
      sizeUnavailable: `Size unavailable`,
      title: `Manage add-ons: {{title}}`,
      toggle: `Toggle {{title}}`,
      toInstall: `{count, plural, one {# add-on to install} other {# add-ons to install}}`,
      toUninstall: `{count, plural, one {# add-on to uninstall} other {# add-ons to uninstall}}`,
      wantedNotOnDisk: `Selected, not installed`,
      viewTitle: `Available add-ons: {{title}}`,
      viewHint: `Install this game to add or remove its add-ons.`,
    },
    card: {
      addToFavoritesAria: `Add {{title}} to favorites`,
      downloadProgressAria: `{{title}} download progress`,
      downloadWaitingForNetworkAria: `{{title}} download waiting for network`,
      downloadWaitingForDiskSpaceAria: `{{title}} download waiting for disk space`,
      downloadDriveNotRespondingAria: `{{title}} download waiting for the install drive`,
      hiddenBadge: `Hidden`,
      hiddenLabel: `{{title}} - hidden`,
      sandboxLabel: `{{title}} ({{sandbox}} build)`,
      optionsAria: `{{title}} options`,
      removeFromFavoritesAria: `Remove {{title}} from favorites`,
    },
    contextMenu: {
      copyVersion: `Copy version`,
      gameActions: `Game actions`,
      version: `Version`,
      versionCopied: `Version copied`,
      viewDebugInfo: `View debug info`,
    },
    installDialog: {
      addonsTitle: `Add-ons`,
      addonsSelectAll: `Select all`,
      addonsChooseHint: `Choose which add-ons to install with this game`,
      addonsLoading: `Loading add-ons…`,
      addonRequiresBase: `{{addon}} is part of {{game}}, so {{game}} is installed too. The location and totals below cover both.`,
      alreadyInstalledOrInstalling: `This version is already installed or being installed.`,
      availableSpace: `Available space`,
      calculating: `Calculating...`,
      createShortcut: `Create desktop shortcut`,
      downloadInfoError: `Couldn't fetch download info. Try again later.`,
      downloadSize: `Download size`,
      installLocation: `Install location`,
      locationNotWritable: `You can't install in this folder because it's read-only or protected. Choose a different folder.`,
      locationUnavailable: `This location isn't available. Reconnect the drive or choose a different folder.`,
      locationTooLong: `This folder is too deep for some of these files. Paths of {{limit}} characters or more can make prerequisites and tools fail after install. Choose a folder with a shorter path.`,
      notEnoughSpace: `Not enough disk space. Needs {{required}}, {{available}} available.`,
      optionsTitle: `Install options`,
      requiredSpace: `Required space`,
      requiredTag: `Required`,
      serversUnavailable: `Epic's servers aren't responding right now. Your installed games aren't affected. Try again in a few minutes.`,
      tightSpace: `Only {{available}} free — install will use most of the available space.`,
      title: `Install {{title}}`,
      titleWithAddon: `Install {{addon}} and {{title}}`,
      unavailable: `Unavailable`,
    },
    manageDialog: {
      additionalCommandLineArguments: `Additional command line arguments`,
      additionalCommandLineArgumentsDescription: `Pass custom arguments when launching this game`,
      autoUpdate: `Auto update`,
      autoUpdateDescription: `Automatically download updates when available`,
      changeComponentsDisabledRunning: `Close the game before changing its components`,
      commandLineArguments: `Command line arguments`,
      createDesktopShortcut: `Create desktop shortcut`,
      createDesktopShortcutDescription: `Add a shortcut to your desktop for quick access`,
      createDesktopShortcutResult: {
        created: `Shortcut added to your desktop.`,
        owed: `The shortcut will be added to your desktop when the install finishes.`,
        failed: `Couldn't create the shortcut. Try again later.`,
      },
      enableLaunchOptions: `Enable launch options`,
      installationDetails: `Installation details`,
      installedComponents: `Installed components`,
      installedComponentsChecking: `Checking for optional components…`,
      installedComponentsDescription: `Choose which optional parts are installed`,
      installedComponentsNone: `This game has no optional components`,
      installedComponentsUnavailable: `Couldn't check for optional components`,
      installedComponentsRemovalWarning: `Components you turn off are deleted from this computer when you apply.`,
      installSize: `Install size`,
      installSizeUpdating: `(updating…)`,
      launchArgsPlaceholder: `e.g. -windowed -ResX=1920 -ResY=1080`,
      launchArgsReservedError: `Arguments starting with -eglv2 are reserved by the launcher and can't be set here. Remove it to save your launch arguments — other settings on this screen still save.`,
      launchOptions: `Launch options`,
      rememberedLaunchChoice: `Remembered offline choices`,
      rememberedLaunchChoiceDescription: `Starts without asking when saves can't sync or Epic's servers can't be reached`,
      rememberedLaunchChoiceReset: `Reset`,
      priorityDownloads: `Priority downloads`,
      priorityDownloadsDescription: `Prioritize this game's downloads over other games`,
      uninstallDisabledRunning: `Close the game before uninstalling`,
      verifyDisabledRunning: `Close the game before verifying files`,
      verifyFiles: `Verify files`,
      verifyFilesDescription: `Check game files for corruption and re-download if needed`,
      cloudSaves: `Cloud saves`,
      cloudSavesDescription: `Sync this game's saves with your Epic account`,
      syncSavesNowAction: `Sync now`,
      syncSavesBusy: `Close the game and wait for its download to finish`,
      syncSavesResult: {
        upToDate: `Your saves are up to date.`,
        pulled: `Downloaded your cloud saves.`,
        offline: `You're offline. Try again when you're back online.`,
        failed: `Couldn't download your saves. Try again later.`,
        unavailable: `Cloud saves are off for this game.`,
        stopped: `The save download stopped.`,
      },
      openSaveFolderAction: `Open folder`,
      openSaveFolderResult: {
        noSaves: `This game hasn't saved anything on this PC yet.`,
        failed: `Couldn't open the save folder. Try again later.`,
      },
      openInstallLocationResult: {
        notFound: `The install folder isn't on this PC yet.`,
        failed: `Couldn't open the install folder. Try again later.`,
      },
      moveDisabledRunning: `Close the game before moving it`,
    },
    selectiveInstall: {
      componentAria: `{{title}}`,
      componentsAria: `Install components`,
      baselineUnknown: `This install didn't record which components it has, so what's on disk can't be shown. The sizes below describe the install this selection will produce, and anything left off may be removed.`,
      diskAdds: `Adds {{size}} to disk`,
      diskFrees: `Frees {{size}} of disk space`,
      diskNoChange: `No change to disk usage`,
      downloadSize: `Download Size: {{size}}`,
      groupExpandAria: `Show the options in {{title}}`,
      groupRequiredError: `Select at least one option in {{group}}.`,
      modifyingAria: `Modifying {{title}}`,
      required: `(Required)`,
      requiredAria: `{{title}} (required)`,
      requiredStorage: `Required Storage Space: {{size}}`,
    },
    state: {
      availabilityUnknown: `Availability unknown`,
      comingSoon: `Coming soon`,
      installed: `Installed`,
      installing: `Installing...`,
      installingPrereqs: `Installing prereqs`,
      loading: `Loading...`,
      paused: `Paused`,
      preload: `Preload`,
      preloaded: `Preloaded`,
      preloading: `Preloading`,
      queued: `Queued`,
      repairing: `Repairing...`,
      running: `Running`,
      signIn: `Sign in`,
      subscribed: `Active`,
      unavailable: `Not compatible`,
      updateAvailable: `Update available`,
      updating: `Updating...`,
      verifying: `Verifying...`,
      waitingForGameExit: `Waiting for {{game}} to exit`,
      waitingForNetwork: `Waiting`,
      waitingForNetworkAria: `Waiting for network`,
      waitingForDiskSpace: `Waiting`,
      waitingForDiskSpaceAria: `Waiting for disk space`,
      driveNotResponding: `Waiting`,
      driveNotRespondingAria: `Waiting for the install drive`,
      moving: `Moving`,
      fixingPermissions: `Fixing permissions`,
      uninstalling: `Uninstalling`,
    },
    uninstallConfirm: {
      title: `Uninstall {{title}}?`,
      messageWithSize: `This permanently deletes {{size}} of installed files from your device. You'll need to download and reinstall {{title}} to play again.`,
      message: `This permanently deletes the installed files from your device. You'll need to download and reinstall {{title}} to play again.`,
      confirmCta: `Uninstall`,
      deleteCompatData: `Also delete compatibility data`,
      deleteCompatDataNote: `This can include saved games that aren't backed up to the cloud.`,
      deleteCompatDataNoteWithSize: `Frees {{size}}. This can include saved games that aren't backed up to the cloud.`,
    },
    cabinedLaunchGate: {
      title: `Ask your parent or guardian for permission`,
      messageOne: `Due to your age, some features are unavailable until your parent or guardian gives you permission to use them.`,
      messageTwo: `You may encounter an error when trying to launch this content.`,
      launchCta: `Launch`,
      requestPermissionCta: `Request permission`,
    },
    protonRuntimeGate: {
      title: `One-time setup`,
      setupMessage: `To play Windows games on Linux, we need to install a few extra components. This is a one-time setup, and every Windows game you play afterward will use it.`,
      downloadCta: `Install and play`,
      retryCta: `Try again`,
      progressLabel: `Prerequisite install progress`,
      downloading: `Downloading {{downloaded}} of {{total}}`,
      phase: {
        downloading: `Downloading`,
        verifying: `Verifying the download`,
        extracting: `Unpacking the files`,
      },
      installFailed: `We couldn't finish the setup. Check your connection and try again.`,
    },
    fortniteLinuxUnavailable: {
      title: `Fortnite is not available on Linux yet`,
      body: `You can't install or play Fortnite, its add-ons or Unreal Editor for Fortnite on Linux for now.`,
      learnMore: `Learn more`,
      onDisk: `You can uninstall it to free up disk space.`,
      appTitle: `{{title}} is not available on Linux`,
      appBody: `You can't install or play {{title}} on Linux.`,
    },
    fortniteEacWarning: {
      title: `Additional setup required`,
      intro: `Fortnite uses Easy Anti-Cheat, which requires that your computer be configured in a particular way. Please review the <guide>Easy Anti-Cheat setup guide for Linux</guide> and apply any changes described within.`,
      outro: `If you continue anyway, Fortnite might not launch successfully.`,
      continueAnyway: `Continue anyway`,
      pressAgain: `Okay. Press the button for {{title}} again to continue.`,
    },
    prereqFailure: { tryAgain: `Try again`, launchAnyway: `Launch anyway` },
    gameNotOwned: {
      title: `Application Not Owned`,
      body: `This account does not have ownership of {{title}}. If you wish to play this game please purchase it in the store or log in with an account that does have ownership.`,
      cantVerifyTitle: `Can't verify ownership`,
      cantVerifyBody: `We can't seem to verify the game entitlement for your account. Please try again later, make sure that you are connected to the internet and contact the Support team if the problem persists.`,
      get: `Get`,
      dismiss: `Dismiss`,
      checking: `Checking your library…`,
      claimFailed: `Couldn't get {{title}}. Try again later.`,
    },
    launchAuthUnavailable: {
      title: `Can't reach Epic's servers`,
      body: `The launcher couldn't connect to Epic to sign you in to {{title}}. Check your internet connection and try again, or play offline. Some games don't work offline.`,
      playOffline: `Play offline`,
      tryAgain: `Try again`,
      cancel: `Cancel launch`,
      signedOutTitle: `Sign in again to play`,
      signedOutBody: `Your session has expired. Sign in to your Epic Games account again to start {{title}}.`,
      signIn: `Sign in`,
      remember: `Remember my choice for this game`,
    },
    installDrivePrompt: {
      title: `Choose where to install {{title}}`,
      requiredSpace: `Required storage space: {{size}}`,
      message: `Your {{drive}} drive needs {{required}} of free space in order to install {{title}}, but only has {{free}}. We found other drives on your device that have enough space. Choose one to continue.`,
      noSpaceMessage: `None of the drives we can install to has the {{required}} needed. Please free up space, then try installing again.`,
      noPermissionMessage: `{{drive}} has the {{required}} needed, but you don't have permission to install there. Free up space on {{defaultDrive}}, or ask whoever manages this PC for access.`,
      driveLabel: `{{name}} ({{drive}})`,
      driveFree: `{{size}} free`,
      continue: `Continue`,
      notNow: `Not now`,
    },
    toasts: {
      allFilesVerified: `All files verified`,
      launchWhenReady: `{{title}} will start when it's ready`,
      addonsApplyFailed: `Couldn't apply your add-on changes for {{title}}. Your selections are unchanged — try again.`,
      addonsConfigNotPersisted: `Your add-on changes for {{title}} were started, but the selection itself couldn't be saved, so it may not be remembered next time — try applying again.`,
      addonsDispatched: `Add-on changes applied for {{title}}. New add-ons are queued on the Downloads page.`,
      addonsDispatchFailed: `Some add-ons for {{title}} couldn't be queued. Your selections were saved — try applying again.`,
      addonsPersistedOnly: `Your add-on selections for {{title}} were saved, but nothing could be queued. Make sure {{title}} is installed, then try again.`,
      closedBesideRunningGame: `{count, plural, one {{title} closed right after it started. {others} is still running, and some games can't run at the same time. Close it, then start {title} again.} other {{title} closed right after it started. {others} are still running, and some games can't run at the same time. Close them, then start {title} again.}}`,
      alreadyInstalling: `{{title}} is already installing or installed. Check the Downloads page for its status.`,
      downloadCancelled: `Download cancelled for {{title}}`,
      downloadFailed: `Download failed for {{title}}. Check your connection and try again.`,
      downloadFailedLocationUnavailable: `Download failed for {{title}}. The install drive is no longer available — reconnect it or choose another location, then try again.`,
      downloadFailedDiskFull: `Couldn't download {{title}}. Free up space, then try again.`,
      downloadFailedDataDriveFull: `Couldn't download {{title}}. {{drive}} is full. Free up space, then resume your downloads.`,
      downloadFailedDataDriveFullAlone: `Couldn't download {{title}}. {{drive}} is full. Free up space, then resume it.`,
      downloadFailedWithCause: `{{title}} didn't finish. {{cause}}`,
      downloadsFailedMany: `{{count}} downloads failed. Check your connection and try again.`,
      installFailed: `Failed to install {{title}}: {{message}}`,
      installFinished: `{{title}} has finished installing.`,
      installLocationOccupied: `{{title}} can't be installed there because another installation is already in that folder. Choose a different location.`,
      installLocationNotWritable: `Couldn't start installing {{title}}. That folder is read-only or protected. Choose a different location, then try again.`,
      installLocationUnavailable: `Couldn't start installing {{title}}. The install location isn't available — reconnect the drive or pick a different folder, then try again.`,
      launchAccessDenied: `{{title}} couldn't start: access to its program was denied. Your antivirus or the game folder's permissions may be blocking it.`,
      launchBlockedByAntivirus: `Your antivirus blocked {{title}} from starting.`,
      launchBlockedByAppControl: `Windows App Control blocked {{title}}. To allow it, open Windows Security > App & browser control, or ask your organization's administrator.`,
      launchBlockedByPolicy: `A policy on this PC blocks {{title}}. Ask the PC's administrator to allow it.`,
      launchCorrupted: `Unable to launch {{title}}. Game files may be corrupted. Try verifying the game files.`,
      launchCouldNotStart: `{{title}} couldn't start.`,
      launchCouldNotStartCode: `{{title}} couldn't start (error {{code}}).`,
      launchFailed: `Failed to launch {{title}}: {{message}}`,
      launchFolderRemoved: `{{title}}'s install folder is gone. Install it again to play.`,
      launchNeedsElevation: `{{title}} needs administrator permission to start.`,
      launchNeedsUpdate: `{{title}} is updating. It will start when the update finishes.`,
      launchOwnershipTokenUnwritable: `{{title}} couldn't start: the launcher couldn't save the file the game uses to check that you own it.`,
      modifyFailed: `Couldn't change the components of {{title}}: {{message}}`,
      optionsBusy: `Couldn't change the options of {{title}} while it's downloading or waiting in the queue. Try again once it finishes.`,
      fortniteLogsFailed: `Couldn't open the Fortnite log folder: {{message}}`,
      fortniteLogsMissing: `No Fortnite log folder was found on this machine.`,
      fortniteLogsWindowsOnly: `Fortnite logs are only available on Windows.`,
      prereqDeclined: `{{title}} needs {{name}}, and its administrator prompt was declined.`,
      prereqDeclinedGeneric: `{{title}} needs a required component, and its administrator prompt was declined.`,
      prereqFailed: `{{title}}: couldn't install a required component ({{name}}).`,
      prereqFailedCode: `{{title}}: {{name}} setup didn't finish (code {{code}}).`,
      prereqFailedGeneric: `{{title}}: couldn't install a required component.`,
      refreshInfoBuildCheckFailed: `Couldn't check for a build update for {{title}}: {{message}} The catalog info still refreshed.`,
      refreshInfoCatalogFailedNoUpdate: `Couldn't refresh catalog info for {{title}}: {{message}} The build check still succeeded — no update available.`,
      refreshInfoCatalogFailedUpdateAvailable: `Couldn't refresh catalog info for {{title}}: {{message}} The build check still succeeded — an update is available.`,
      refreshInfoCatalogFailedUpdateStarted: `Couldn't refresh catalog info for {{title}}: {{message}} The build check still succeeded — an update was found and is downloading.`,
      refreshInfoFailed: `Failed to refresh info for {{title}}: {{message}}`,
      refreshInfoStarted: `Refreshing info for {{title}}...`,
      refreshInfoSuccess: `{{title}}: info refreshed — no update available.`,
      refreshInfoUpdateAvailable: `{{title}}: info refreshed — an update is available.`,
      refreshInfoUpdateStarted: `{{title}}: info refreshed — an update was found and is downloading.`,
      uninstalled: `{{title}} has been uninstalled`,
      uninstallFailed: `Failed to uninstall {{title}}: {{message}}`,
      uninstallFilesInUse: `Couldn't uninstall {{title}}. Some files may be open in another app — close it and try again.`,
      uninstallProgramRunning: `{{process}} is still running from {{title}}. Close it and try again.`,
      uninstallKeptFiles: `{count, plural, one {{title} was uninstalled, but 1 file it didn't install was kept in its folder.} other {{title} was uninstalled, but # files it didn't install were kept in its folder.}}`,
      uninstallKeptFilesAction: `Open folder`,
      unknownError: `Unknown error`,
      untitledGame: `Your game`,
      updateFailed: `Failed to update {{title}}: {{message}}`,
      updating: `Updating {{title}}...`,
      verifyRepairStarted: `{count, plural, one {{title}: found 1 corrupted file on disk, repairing it} other {{title}: found # corrupted files on disk, repairing them}}`,
      moved: `{{title}} moved to {{path}}`,
      moveFailed: `Couldn't move {{title}}. It's still in its original folder.`,
      moveFailedNotEnoughSpace: `Couldn't move {{title}}: the drive ran out of space. It's still in its original folder.`,
      moveFailedFilesInUse: `Couldn't move {{title}}: some files are open in another app. Close it and try again.`,
      moveFailedOperationStarted: `Couldn't move {{title}}: an update or download started on it. It's still in its original folder.`,
      moveFailedRestartNeeded: `Couldn't finish moving {{title}}. Restart the launcher to complete the move.`,
      moveFailedAccessDenied: `Couldn't move {{title}}: the launcher wasn't allowed to write to that folder. On a Mac, check Privacy & Security in System Settings. It's still in its original folder.`,
      moveFailedDriveCannotRunPrograms: `Couldn't move {{title}}: that drive can't keep its files runnable. Choose another drive. It's still in its original folder.`,
      moveFailedLinksUnsupported: `Couldn't move {{title}}: that drive's format can't hold the links the game needs. Choose a drive formatted as APFS or Mac OS Extended. It's still in its original folder.`,
      movedOldCopyLeft: `{{title}} moved to {{path}}. The launcher wasn't allowed to delete the old folder, {{oldPath}}, so an administrator needs to delete it.`,
      updateHeldFolderNotWritable: `{{title}} can't update because its folder is read-only or protected.`,
    },
    failure: {
      title: `Didn't finish`,
      filesInUse: `Some files are in use. Close programs using {{title}}, then retry.`,
      filesInUseEngine: `Close the Unreal Editor and anything else using this engine, then retry.`,
      location: `The launcher can't write to the install location. Reconnect the drive or check the folder's permissions, then retry.`,
      driveNotResponding: `The install drive stopped responding. Check that it's connected and working, then retry.`,
      diskFull: `Not enough disk space. Free up space, then try again.`,
      dataDriveFull: `The drive with the launcher's data is full. Free up space there, then resume.`,
      launcherDataAccessDenied: `The launcher can't write to its own data folder, so it couldn't record this install. Check that folder's permissions, then try again.`,
      launcherDataWriteFailed: `The launcher couldn't save its install records to its own data folder.`,
      componentListUnavailableAddon: `Couldn't read {{addon}}'s install options. Check your connection and try again.`,
      importedSelectionUnavailableAddon: `The previous launcher's install data for {{addon}} is missing, so this download can't continue. Uninstall {{addon}} and install it again.`,
      notEntitled: `It isn't in your account yet. Retry to accept its license and add it.`,
      generic: `Something went wrong. Retry, and if it keeps failing, uninstall and install again.`,
    },
    tooltip: {
      availabilityAccountRestricted: `We couldn't confirm this game is available to your account. Try again later.`,
      availabilityUnknown: `We couldn't check whether this game is available. Try again later.`,
      clickToPause: `Click to pause`,
      clickToResumeDownload: `Click to resume download`,
      clickToResumeInstall: `This install was interrupted — click to continue it`,
      clickToResumeUpdate: `This update was interrupted. Your game is still installed at its previous version — click to continue the update`,
      clickToResumeUpdateSize: `This update was interrupted. Your game is still installed at its previous version — click to continue the update ({{size}} left)`,
      installTreeInProgress: `Can't launch until this game and its add-ons finish installing or updating`,
      clickToResumePreload: `Click to resume the preload`,
      clickToResumeRepair: `Click to resume repair`,
      downloadBeforeRelease: `Download before release`,
      downloadNotPermitted: `This title can't be downloaded with this account right now. Check its store page or your account for details.`,
      downloadedAwaitingRelease: `Downloaded -- awaiting release`,
      notAvailablePlatform: `Not compatible with this platform`,
      notReleased: `This game hasn't been released yet`,
      preloadSoon: `Preload will be available soon`,
      preloadingClickToPause: `Preloading before release. Click to pause`,
      updateAvailable: `An update is available`,
      waitingDownloads: `Waiting for other downloads to complete`,
      waitingForNetwork: `We detected a network problem. The download will continue on its own when the connection comes back`,
      waitingForNetworkClickToPause: `We detected a network problem. The download will continue on its own when the connection comes back. Click to pause`,
      waitingForDiskSpace: `Waiting for disk space`,
      waitingForDiskSpaceClickToPause: `Waiting for disk space. Click to pause`,
      waitingForDiskSpaceFull: `{{drive}} is full. Free up space, then resume the download`,
      waitingForDiskSpaceFullClickToPause: `{{drive}} is full. Free up space, then resume the download. Click to pause`,
      waitingForDiskSpaceFullAuto: `{{drive}} is full. The download continues when there is space`,
      waitingForDiskSpaceFullAutoClickToPause: `{{drive}} is full. The download continues when there is space. Click to pause`,
      waitingForDiskSpaceNeeds: `Needs {{need}}, {{free}} available. The download continues when there is space`,
      waitingForDiskSpaceNeedsClickToPause: `Needs {{need}}, {{free}} available. The download continues when there is space. Click to pause`,
      driveNotResponding: `The install drive isn't responding. Check that it's connected and working`,
      driveNotRespondingClickToPause: `The install drive isn't responding. Check that it's connected and working. Click to pause`,
      moving: `Moving files. You can play once the move finishes.`,
      fixingPermissions: `Changing the game folder's permissions. You can play once it finishes.`,
      uninstalling: `Removing files. You can install it again once the uninstall finishes.`,
    },
    cloudSaves: {
      status: {
        syncing: `Syncing saves`,
        error: `Save sync failed`,
        errorDetail: `Save sync failed. We'll keep trying.`,
        downloading: `Saves downloading`,
        waiting: `Waiting to download saves`,
        paused: `Save download paused`,
      },
      download: {
        launching: `Downloading your cloud save`,
        timeLeft: `About {{time}} left`,
        progressLabel: `Cloud save download progress`,
        stop: `Stop download`,
        pausedNetwork: `Save download paused. Waiting for network`,
        pausedDiskSpace: `Save download paused. Not enough disk space (needs about {{size}})`,
        pausedDiskSpaceUnknown: `Save download paused. Not enough disk space`,
        freeUpSpace: `Free up space`,
      },
      stillDownloading: {
        title: `Your saves are still downloading`,
        keepDownloading: `Keep downloading`,
        noSavesTitle: `No saves on this device`,
        noSavesMessage: `If you play now, the game starts without your progress.`,
      },
      playedWhileDownloading: {
        title: `You played with this device's saves`,
        message: `Your cloud saves were still downloading when you started. Choose which copy to keep.`,
        localConsequence: `Replaces your cloud saves. Stops the download.`,
        cloudConsequence: `Used as soon as it arrives.`,
      },
      ready: { message: `Your cloud save is ready` },
      conflict: {
        title: `Cloud sync conflict`,
        message: `The saves on this device and the saves in the cloud don't match. Choose which copy to play with.`,
        localConsequence: `Replaces your cloud saves after you play.`,
        cloudConsequence: `Replaces the saves on this device. Your local saves are backed up first.`,
        local: `On this device`,
        cloud: `In the cloud`,
        noSaves: `No saves`,
        newer: `Newer`,
        older: `Older`,
        same: `Same`,
        unknownDate: `Last change unknown`,
        useLocal: `Use local saves`,
        useCloud: `Use cloud saves`,
        cancel: `Cancel launch`,
      },
      pullFailed: {
        title: `Couldn't sync your saves`,
        message: `Your cloud saves couldn't be downloaded. Try again, or play with the saves on this device.`,
        retry: `Try again`,
        playAnyway: `Play anyway`,
        cancel: `Cancel launch`,
        remember: `Remember my choice for this game`,
      },
      exitConflict: {
        title: `Your cloud saves changed while you played`,
        message: `Another device saved to the cloud during this session, so your saves weren't uploaded. Choose which copy to keep.`,
        localConsequence: `Replaces your cloud saves.`,
        useLocal: `Keep this device's saves`,
        useCloud: `Use cloud saves`,
        later: `Decide later`,
      },
      syncConflict: {
        title: `Your saves don't match`,
        message: `The saves on this device and the saves in the cloud don't match. Choose which copy to keep.`,
        localConsequence: `Keeps the saves on this device. Nothing is downloaded.`,
        useLocal: `Keep this device's saves`,
        cancel: `Cancel`,
      },
    },
    note: {
      preloadOpensOn: `Preload opens
{{date}}`,
      releasesOn: `Releases
{{date}}`,
      preloadOpensOnDate: `Preload opens {{date}}`,
      updatePreloaded: `Update preloaded`,
      ownedByAnotherAccount: `Owned by another Epic account`,
      ownedByAnotherAccountAria: `{{label}}. {{note}}`,
      updateNeedsAttention: `Folder is read-only or protected`,
      updateNeedsAttentionAria: `Update. {{note}}`,
      updateSizeLeft: `{{size}} left to update`,
      resumeUpdateAria: `{{action}}. {{note}}`,
    },
    moveDialog: {
      title: `Move {{title}}`,
      currentLocation: `Current location`,
      newLocation: `New location`,
      newLocationPlaceholder: `Select a folder`,
      sizeLine: `Installation size: {{size}}`,
      includesAddons: `{count, plural, one {Includes # add-on, which moves with it} other {Includes # add-ons, which move with them}}`,
      checking: `Checking…`,
      confirmCta: `Move`,
      problem: {
        notInstalled: `{{title}} isn't fully installed, so it can't be moved.`,
        addOn: `Add-ons move with their game. Move the game instead.`,
        notMovable: `This item can't be moved.`,
        running: `Close {{title}} to move it.`,
        busy: `Finish or cancel the download, update or verify on {{title}} first.`,
        anotherMove: `Another game is being moved. Try again when it finishes.`,
        restartNeeded: `A move didn't finish. Restart the launcher to complete it, then try again.`,
        sameFolder: `{{title}} is already in this folder.`,
        insideCurrentFolder: `This folder is inside {{title}}'s current folder.`,
        folderNotEmpty: `This folder already has a {{folder}} folder with files in it.`,
        insideAnotherGame: `This folder is part of another game's install. Choose another one.`,
        invalidFolder: `Choose a full folder path.`,
        driveUnavailable: `This drive isn't connected.`,
        notWritable: `This folder is protected or read-only. Choose another one.`,
        notEnoughSpace: `Not enough space in the selected folder`,
        driveCannotRunPrograms: `This drive is set up so it can't run programs, so {{title}} wouldn't start from it. Choose another drive.`,
      },
    },
    folderPermission: {
      title: `Folder is read-only or protected`,
      bodyChange: `The launcher doesn't have permission to change files in this game's folder because it's read-only or protected.`,
      bodyDelete: `The launcher doesn't have permission to delete this game's folder because it's read-only or protected.`,
      adminNeeded: `If its permissions can't be changed, an administrator needs to delete the folder.`,
      adminDeleteOrChange: `An administrator needs to delete or change this folder.`,
      windowsWillAsk: `Windows will ask you to allow "icacls", a Windows tool from Microsoft, to change this folder's permissions.`,
      fix: `Fix permissions`,
      working: `Changing the folder's permissions…`,
      failed: `The folder's permissions couldn't be changed.`,
      fixedTryAgain: `The folder's permissions were fixed. Try again.`,
      details: `Details`,
      refused: {
        driveRoot: `The launcher doesn't change permissions on a whole drive.`,
        systemFolder: `The launcher doesn't change permissions on a Windows system folder.`,
        networkFolder: `The launcher doesn't change permissions on a folder on another computer or a network drive.`,
        noInstallRecord: `This isn't a folder the launcher installed a game in, so its permissions weren't changed.`,
        linkInPath: `This folder contains something the launcher can't safely change permissions on, such as a link, a file it can't inspect or a folder your account owns, so its permissions weren't changed.`,
      },
    },
  },
  Ee = {
    toast: {
      imported: `{count, plural, =0 {No items imported} one {# item imported} other {# items imported}}`,
      failed: `{count, plural, one {# item failed to import.} other {# items failed to import.}}`,
      fabImported: `{count, plural, one {# Fab item imported} other {# Fab items imported}}`,
      fabFailed: `{count, plural, one {# Fab item failed to import.} other {# Fab items failed to import.}}`,
      fabSourceUnusable: `Part of your previous launcher's Fab library couldn't be read, so some items weren't imported.`,
      didNotStart: `Your installed games couldn't be imported. We'll try again the next time you open the launcher.`,
    },
    scanning: {
      phase: {
        readingPreviousLauncherData: `Checking your previous launcher`,
        resolvingGameDetails: `Finding game details`,
        checkingLibrary: `Checking your library`,
        importingFabContent: `Importing your Fab library`,
      },
    },
    settings: {
      title: `Scan for installed games`,
      description: `Find them on this device and add them to your library`,
      action: `Scan`,
      busy: `Scanning`,
      busyAria: `Scanning for installed games`,
    },
    bottomBar: {
      scanning: `Scanning for games`,
      found: `{count, plural, =0 {No games yet} one {# game found} other {# games found}}`,
      scanningAria: `Scanning for installed games, {{count}} found so far. Opens Settings.`,
    },
  },
  De = {
    installRecords: {
      recovered: {
        title: `Your library has been restored`,
        body: `We ran into a problem reading your list of installed games, so we've restored it as it was on {{when}}. Games you installed or removed after that may be missing or out of date.`,
        bodyNoDate: `We ran into a problem reading your list of installed games, so we've restored as much of it as we could read. Some games may be missing or out of date.`,
      },
      reset: {
        title: `We had to reset your library`,
        body: `We ran into a problem reading your list of installed games and couldn't recover it, so your library is starting over empty.`,
      },
      gamesAreSafe: `Your games themselves are untouched — they're still on your disk. If one is missing, install it again to the same folder and we'll check the files you already have instead of downloading them over.`,
      learnMore: `Learn more about this problem`,
      referenceCode: `Reference code: {{code}}`,
      copy: `Copy code`,
      copied: `Copied`,
    },
    card: { untitledSubscription: `Subscription` },
    focus: {
      adding: `Adding to your library…`,
      addingTitle: `Adding {{title}} to your library…`,
      stillAdding: `Still adding {{title}} to your library. It will appear here shortly.`,
      stillAddingUntitled: `Still adding your game to your library. It will appear here shortly.`,
      untitled: `Your new game`,
    },
    detail: {
      addToCollection: `Add to collection`,
      hiddenFactsCount: `+{{count}}`,
      hiddenFacts: `{count, plural, one {# more detail: {list}} other {# more details: {list}}}`,
      addFavorite: `Add {{title}} to favorites`,
      removeFavorite: `Remove {{title}} from favorites`,
      moreOptions: `{{title}} options`,
      moreGameActions: `More actions for {{title}}`,
      installOptions: `Install options for {{title}}`,
      refreshingInfo: `Refreshing catalog and build info…`,
      upToDate: `Game is up to date`,
      readyToInstall: `Ready to install`,
      updateAvailable: `Update available`,
      notInstalled: `Not installed`,
      install: `Install {{title}}`,
      playNow: `Play now`,
      play: `Play {{title}}`,
      update: `Update {{title}}`,
      downloading: `Downloading {{percent}}%`,
      verifying: `Verifying {{percent}}%`,
      preparing: `Preparing download`,
      downloadPausedLabel: `Download paused`,
      detailsTitle: `Details`,
      platform: `Platform`,
      platformWindows: `Windows`,
      platformMac: `Mac`,
      platformIos: `iOS`,
      platformAndroid: `Android`,
      platformLinux: `Linux`,
      version: `Version`,
      lastUpdated: `Last updated`,
      installSize: `Install size`,
      downloadSize: `Download size`,
      requiredSpace: `Required space`,
      sizeOnDisk: `Size on disk`,
      notAvailable: `Not available`,
      developer: `Developer`,
      releaseDate: `Release date`,
      additionalCommandLine: `Launch arguments`,
      commandLineManifestSource: `Game build`,
      commandLineCatalogSourceLink: `<pfa>Catalog item</pfa>`,
      commandLineOpenInPfa: `Open this catalog item in PFA`,
      commandLineUserSource: `Your custom options`,
      commandLineUserSourceNote: `Set in <manage>Manage</manage>`,
      commandLineUserDisabled: `Off, so not used`,
      commandLineLaunchOptionsSource: `Launch menu presets`,
      commandLineLaunchOptionsSourceNote: `Optional, per launch`,
      commandLineLaunchOptionsMeta: `{count, plural, one {# preset} other {# presets}}`,
      commandLineShowLauncherArgs: `Show standard launcher arguments`,
      commandLinePrecedenceNote: `The top line is what the game gets, built from the rows below. If two rows set the same thing, the higher row wins.`,
      commandLineShowLauncherArgsTip: `What the launcher adds every time, like your sign-in and language.`,
      commandLineLaunchOptionsTip: `Other ways to start this game, from its Launch menu. Each one adds its arguments only when you pick it.`,
      commandLineUserTip: `Arguments you added yourself in Manage. They're used every time you press Play while the switch there is on.`,
      commandLineCatalogTip: `Arguments set on this build in the catalog. Everyone who plays it gets them. Click to open it in PFA.`,
      commandLineManifestTip: `Arguments built into this version of the game.`,
      commandLineNone: `None`,
      commandLineNotInstalled: `Not installed`,
      deploymentTitle: `Backend MCP deployment`,
      deploymentLoading: `Fetching build information…`,
      deploymentUnreachable: `Couldn't reach build information right now.`,
      deploymentNoRecord: `No deployment record was found for this build.`,
      deploymentChangelist: `Changelist`,
      deploymentBuildNumber: `Build number`,
      deploymentBranch: `Branch`,
      deploymentProductVersion: `Product version`,
      deploymentCalendarOffset: `Calendar offset`,
      deploymentCalendarOffsetValue: `{{minutes}} ({{days}})`,
      deploymentCalendarTime: `Calendar time`,
      deploymentCalendarTimeHint: `The current time plus the calendar offset. Updates as time passes.`,
      deploymentBuildUnavailable: `Couldn't load build details right now.`,
      deploymentNoBuildInfo: `This deployment doesn't publish build details.`,
      deploymentControlPanel: `Admin control panel`,
      backToList: `Back to list`,
      heroImages: `Product images`,
      heroPrevImage: `Previous image`,
      heroNextImage: `Next image`,
      heroGoToImage: `Go to image {{index}} of {{total}}`,
      heroPlayTrailer: `Play trailer`,
      heroPauseTrailer: `Pause trailer`,
      heroTrailerProgress: `Trailer progress`,
      activityTitle: `Activity`,
      activityDownloaded: `Downloaded`,
      activityUpdated: `Game updated`,
      activityUpdatedApp: `App updated`,
      activityLastPlayed: `Last played`,
      activityLastPlayedApp: `Last launched`,
      activityTotalPlayTime: `Total play time`,
      activityTotalPlayTimeApp: `Total time`,
      activityInstalled: `Installed`,
      activityPurchased: `Purchased`,
      activityNoInstalls: `No installs recorded`,
      activityNoUpdates: `No updates yet`,
      activityNeverPlayed: `Never played`,
      activityNeverPlayedApp: `Never launched`,
      activityEmptyTitle: `No activity yet`,
      activityEmptyMessage: `Once you install and play this game, your play time, updates, and installs will show up here.`,
      activityEmptyMessageApp: `Once you install and launch this app, your usage, updates, and installs will show up here.`,
      activityUnavailableTitle: `This game is managed by {{source}}`,
      activityUnavailableMessage: `Epic Games does not see any of the data related to this title. Game activity is only available for games acquired through the Epic Games Store.`,
      activityUnavailableMessageApp: `Epic Games does not see any of the data related to this title. Activity is only available for apps acquired through the Epic Games Store.`,
      shortcutBanner: `Shortcut from {{source}} library`,
      getInStore: `Get in Store`,
      getInStoreUnavailable: `This game doesn't have an Epic Games Store page.`,
      addonsTitle: `Add-ons`,
      addonLabel: `Add on`,
      available: `Available`,
      owned: `Owned`,
      noOwnedAddons: `You don't own any add-ons for this game yet.`,
      achievementsTitle: `Achievement Progress`,
      achievementCount: `{{unlocked}} of {{total}}`,
      achievementXp: `{{xp}} XP`,
      achievementRarity: `{{rarity}}%`,
      recentlyUnlocked: `Recently unlocked`,
      viewAll: `View all`,
      upgradesTitle: `Upgrades`,
      baseGame: `Base game`,
      ownedEditionNote: `You own the base edition of this game.`,
      versionLabel: `Version {{version}}`,
      versionNotAvailable: `Version not available`,
      mediaGalleryTitle: `{{title}} media`,
      mediaFrameAlt: `{{title}} screenshot {{index}} of {{count}}`,
      mediaPrevious: `Previous`,
      mediaNext: `Next`,
      mediaPosition: `{{index}} of {{count}}`,
      mediaCount: `{count, plural, one {# media item} other {# media items}}`,
      heroMute: `Mute`,
      heroUnmute: `Unmute`,
    },
    count: {
      filtered: `({{filtered}} of {{total}} games)`,
      games: `{count, plural, one {(# game)} other {(# games)}}`,
      itemRange: `{count, plural, one {{filtered}/{total} item} other {{filtered}/{total} items}}`,
      items: `{count, plural, one {# item} other {# items}}`,
      showing: `Showing {{filtered}} of {{total}} games`,
    },
    empty: {
      cta: `Browse store`,
      message: `Get started by browsing games, apps, and more.`,
      title: `Nothing here yet`,
      libraryEmptyTitle: `Your library is empty`,
      collectionsLibraryEmptyMessage: `Add games and apps to your library before creating collections.`,
      favoritesLibraryEmptyMessage: `Add games and apps to your library before adding favorites.`,
    },
    collectionDetail: {
      backAria: `Back to collections`,
      emptyTitle: `No items yet`,
      emptyMessage: `Browse your library and add games or apps to this collection`,
      emptyCta: `Browse library`,
      notFound: `Collection not found.`,
    },
    favorites: {
      emptyTitle: `No favorites yet`,
      emptyMessage: `Select the heart on an item to add it here`,
      emptyCta: `Browse your library`,
    },
    pageHeader: {
      title: `My content`,
      titleCollections: `Collections`,
      titleLibrary: `Library`,
      friendsAriaCount: `{count, plural, one {# friend online} other {# friends online}}`,
    },
    results: { count: `{count, plural, one {# result} other {# results}}` },
    segments: {
      allContent: `All content`,
      games: `Games`,
      apps: `Apps and editors`,
      favorites: `Favorites`,
    },
    unified: {
      categoryGroupAria: `Filter by category`,
      category: { all: `All`, games: `Games`, apps: `Apps and editors`, favorites: `Favorites` },
      installedChip: `Installed only`,
      clearAll: `Clear all`,
    },
    filters: {
      aria: `Library filters`,
      clear: `Clear`,
      clearAll: `Clear filters`,
      closeAria: `Close filters`,
      features: `Features`,
      genre: `Genre`,
      installed: `Installed`,
      installedPill: `Installed only`,
      installedScopePill: `Installed`,
      scopeAria: `Scope filters`,
      keyword: `Keyword`,
      keywordAria: `Filter games by keyword`,
      moreFiltersAria: `More filters`,
      keywordPlaceholder: `Filter by name...`,
      platform: `Platform`,
      reset: `Reset`,
      showInstalledOnly: `Show installed only`,
      showInstalledOnlyAria: `Show only installed games`,
      sort: `Sort`,
      status: `Status`,
      tagsError: `Couldn't load these filter options.`,
      tagsPartialError: `Some options couldn't load.`,
      tagsRetryAria: `Try loading the {{section}} filter options again`,
      title: `Filters`,
      titleAndSort: `Filter and sort`,
    },
    hidden: {
      errors: {
        hideFailed: `Couldn't hide {{title}}. Please try again.`,
        unhideFailed: `Couldn't unhide {{title}}. Please try again.`,
      },
    },
    home: {
      blade: { next: `Next`, previous: `Previous`, viewAll: `View all` },
      bladePage: {
        backAria: `Back to Home`,
        searchAria: `Search {{blade}}`,
        searchPlaceholder: `Search {{blade}}`,
      },
      blades: {
        jumpBackIn: `Jump back in`,
        newsAndUpdates: `News and updates`,
        recentlyUpdated: `Recently updated`,
        recentlyAdded: `Recently added`,
        heavyRotation: `Heavy rotation`,
        rediscoverYourLibrary: `Rediscover your library`,
        freeToPlay: `Free to play`,
      },
      emptyLibrary: {
        title: `Every library starts somewhere`,
        message: `Find something you love and it'll show up here.`,
        exploreStore: `Explore the store`,
        freeToPlay: `Start playing for free`,
      },
      mostPlayed: { hours: `{count, plural, one {# hr} other {# hrs}}` },
      freeToPlay: { viewGame: `View game` },
      tile: {
        lastPlayed: `<label>Last played</label> {{when}}`,
        totalPlayed: `Total {{duration}}`,
      },
    },
    lastPlayed: { justNow: `Just now` },
    list: { railAria: `Library games` },
    search: {
      aria: `Search library by name`,
      clearAria: `Clear search`,
      filterAria: `Filter library by name`,
      filterPlaceholder: `Filter by title`,
      headerPlaceholder: `Search library...`,
      placeholder: `Search library`,
    },
    narrowByTag: {
      addedCount: `+{{value}}`,
      appliedLabel: `Filtered by:`,
      applyAddsAria: `{count, plural, one {Add the {tag} filter, adds # game} other {Add the {tag} filter, adds # games}}`,
      applyAria: `{count, plural, one {Add the {tag} filter, # game} other {Add the {tag} filter, # games}}`,
      clearAll: `Clear all`,
      clearAllAria: `Clear all tag filters`,
      label: `Suggested filters:`,
      noResultsAddsLine: `{count, plural, one {The {tag} filter adds # game} other {The {tag} filter adds # games}}`,
      noResultsLine: `{count, plural, one {# game has the {tag} tag} other {# games have the {tag} tag}}`,
      removeAria: `Remove the {{tag}} filter`,
    },
    sort: {
      "alphabeticalA-Z": `Alphabetical A-Z`,
      "alphabeticalZ-A": `Alphabetical Z-A`,
      aria: `Sort library`,
      fallback: `Sort`,
      recentlyPlayed: `Recently played`,
      recentlyPurchased: `Recently purchased`,
      timePlayed: `Time played`,
    },
    states: {
      emptyCategory: `No items in this category.`,
      emptyUserCollection: `No items in this collection yet.`,
      errorMessage: `We couldn't load your library. Please try again.`,
      errorTitle: `Something went wrong`,
      noFavorites: `No favorites yet. Click the heart on a library card to add it to Favorites.`,
      noResultsHiddenMessage: `{count, plural, one {# item in this view is hidden.} other {# items in this view are hidden.}}`,
      noResultsHiddenOnlyMessage: `{count, plural, one {The only item in this view is hidden.} other {All # items in this view are hidden.}}`,
      noResultsHiddenOnlyTitle: `Everything here is hidden`,
      noResultsMessage: `Try different search terms or clear your filters`,
      noResultsTitle: `No results found`,
      offlineMessage: `Connect to the internet to load your game library.`,
      offlineTitle: `You're offline`,
      resetFilters: `Clear filters`,
      showHiddenItems: `Show hidden items`,
    },
    tabs: {
      all: `All`,
      apps: `Apps & Editors`,
      appsAndEditors: `Apps and editors`,
      aria: `Library tabs`,
      collections: `Collections`,
      favorites: `Favorites`,
      filteredCount: `{{filtered}} of {{total}} match your filters`,
      games: `Games`,
      home: `Home`,
      moreAria: `More collections`,
      myContent: `My content`,
      viewModeAria: `View mode`,
    },
    title: `Library`,
    toolbar: {
      filterAndSort: `Filter and sort`,
      filters: `Filter`,
      gridView: `Grid`,
      installedTooltip: `Installed`,
      listView: `Details`,
      platformQuickFilter: `Show only {{platform}} games`,
      refresh: `Refresh library`,
      showInstalledOnly: `Show installed only`,
      toggleFilterAndSort: `Toggle filter and sort`,
      toggleFilters: `Toggle filters`,
      viewModeMenuAria: `Select view mode`,
    },
    collections: {
      newCta: `New collection`,
      searchPlaceholder: `Search collections`,
      searchAria: `Search collections`,
      searchItemsPlaceholder: `Search collection`,
      searchItemsAria: `Search collection`,
      sortAria: `Sort collections`,
      emptyTitle: `No collections yet`,
      emptyMessage: `Group your games and apps into collections to keep your library organized.`,
      emptyCta: `Create collection`,
      createTitle: `Create collection`,
      fieldLabel: `Collection name`,
      fieldPlaceholder: `Multiplayer games`,
      cancelCta: `Cancel`,
      createCta: `Create`,
      renameTitle: `Rename collection`,
      renameCta: `Rename`,
      deleteCta: `Delete`,
      deleteConfirmation: {
        title: `Delete collection`,
        warning: `Delete "{{name}}"? Deleting this grouping cannot be undone. Your games remain owned and installed.`,
      },
      removeFromCollection: `Remove from collection`,
      atMaximum: `Maximum of {{max}} collections reached`,
      backToCollections: `Back to collections`,
      searchInCollection: `Search {{name}}`,
      railEmpty: `Nothing in this collection yet.`,
      railNoMatches: `No games match your search.`,
      errors: {
        duplicateName: `A collection with this name already exists`,
        createFailed: `Couldn't create the collection. Please try again.`,
        renameFailed: `Couldn't rename {{name}}. Please try again.`,
        deleteFailed: `Couldn't delete {{name}}. Please try again.`,
        addItemFailed: `Couldn't add to {{name}}. Please try again.`,
        removeItemFailed: `Couldn't remove from {{name}}. Please try again.`,
        reorderFailed: `Couldn't save the new collection order. Please try again.`,
      },
      sort: { dateCreated: `Date Created` },
      card: {
        itemCount: `{count, plural, one {# item} other {# items}}`,
        menuAria: `{{name}} options`,
      },
    },
  },
  Oe = {
    state: {
      waitingForClient: `Waiting for {{client}}…`,
      awaitingInstall: `Waiting for install…`,
      accountLinkRequired: `{{client}} login required`,
      redemptionRequired: `{{client}} redeem required`,
    },
    actions: {
      getClient: `Get {{client}}`,
      stopWaiting: `Stop waiting (install continues in {{client}})`,
      stopWaitingAria: `Stop waiting (install continues in {{client}}): {{title}}`,
      linkAccount: `Link your accounts`,
      redeem: `Redeem`,
    },
    tooltip: {
      installsThrough: `Installs and runs through {{client}}.`,
      runsThrough: `Runs through {{client}}.`,
      clientUnavailableHere: `{{client}} isn't available on this platform.`,
      awaitingInstall: `Waiting for {{client}} to finish installing this game.`,
      accountLinkRequired: `Link your Epic account to {{client}} to install or play this game.`,
      redemptionRequired: `Redeem this game's {{client}} codes to install or play it.`,
    },
    activity: {
      unavailableTitle: `Activity isn't available`,
      unavailableMessage: `{{client}} manages this game, so play and install history isn't recorded here.`,
    },
    toasts: {
      acquisitionStarted: `Finish installing {{client}} in its installer, then {{title}} starts installing automatically.`,
      acquisitionStartedForPlay: `Finish installing {{client}} in its installer, then {{title}} starts automatically.`,
      installStarted: `Opening {{client}} to install {{title}}.`,
      launchStarted: `Launching {{title}} through {{client}}.`,
      acquisitionFailed: `Couldn't run the installer for {{client}}. Check your connection and try again.`,
      elevationDeclined: `The installer for {{client}} needs your permission to run. Try again and choose Yes when Windows asks.`,
      elevationDeclinedUnknownClient: `Installing the app this game needs requires your permission. Try again and choose Yes when Windows asks.`,
      signInRequired: `Sign in to your Epic account to play {{title}} through {{client}}.`,
      handoffFailed: `Couldn't hand {{title}} to {{client}}. Make sure it's installed, then try again.`,
      authFailed: `Couldn't verify your Epic account with {{client}}. Try again in a moment.`,
      inviteUnsupported: `{{title}} runs through {{client}}, so game invites can't be joined from here. Start the game in {{client}} and join from there.`,
      waitEnded: `Stopped waiting for {{title}}. Any install in {{client}} keeps going.`,
      waitTimedOut: `{{client}} hasn't reported installing {{title}}. If the install didn't start, open {{client}} to check its downloads, then try again.`,
      waitTimedOutUnknownClient: `The partner app hasn't reported installing {{title}}. If the install didn't start, open it to check its downloads, then try again.`,
      accountNotLinked: `Your Epic account isn't linked to {{client}}. Link it once, then try again.`,
      accountNotLinkedUnknownClient: `Your Epic account isn't linked to the partner account this game needs. Link your accounts once, then try again.`,
      accountLinkUndetermined: `We couldn't check whether your Epic account is linked to {{client}}. Opening it anyway — you may be asked to sign in there.`,
      accountLinkUnresolved: `We couldn't work out which account to link this game to. Try again in a moment.`,
      accountLinkOpenFailed: `Couldn't open the page to link your Epic and {{client}} accounts. Try again in a moment.`,
      redemptionRequired: `This game's {{client}} codes need to be redeemed before you can install or play it. Redeem them to continue.`,
      redeemed: `Your {{client}} codes are redeemed. You can play now.`,
      redeemPartial: `Couldn't redeem {{client}} codes for {{items}}. Try Redeem again.`,
      redeemUnnamedItem: `an unnamed item`,
      redeemFailedGeneric: `Couldn't redeem your {{client}} codes. Try again.`,
      codesHeldElsewhere: `This game's {{client}} codes aren't on your linked {{client}} account. Contact Epic Games Player Support for help.`,
    },
    browserPage: {
      successTitle: `Your accounts are linked`,
      successBody: `You can close this tab and return to the Epic Games Launcher.`,
      errorTitle: `Something went wrong`,
      errorBody: `Your accounts weren't linked. Head back to the Epic Games Launcher and try again.`,
    },
  },
  ke = {
    about: {
      cachedData: {
        title: `Cached data`,
        description: `Clears temporary files, then restarts`,
        measuring: `Calculating…`,
        action: `Clear and restart`,
        error: `Couldn't clear the cached data. Something is still using it. Try again.`,
      },
      removeLauncherData: {
        title: `Remove launcher data`,
        description: `Signs you out and resets the launcher to a first run`,
        action: `Remove`,
        dialog: {
          title: `Remove launcher data?`,
          intro: `This signs you out and deletes the launcher's own data from this computer. The launcher stays installed.`,
          removedHeading: `What's removed`,
          keptHeading: `What stays`,
          contentHeading: `Your installed games and other content`,
          confirmExit: `Remove and exit`,
        },
        loading: `Checking your installed games and apps…`,
        removeContent: `Also delete my games, apps and other content listed below`,
        keptNote: `Your games, apps and other content listed below stay on this computer, and {{appName}} finds them again the next time it starts.`,
        removed: {
          dataRoot: `Settings, logs, caches and saved data`,
          artCaches: `Cached game art`,
          browserData: `Browser data, such as cookies and site storage`,
          appPreferences: `App preferences and saved window state`,
          fabLibrary: `Fab library downloads`,
          autostartEntry: `Start-at-login entry`,
          sessionToken: `Saved sign-in`,
          sessionTokenEnvironment: `Saved sign-in ({{environment}})`,
          proofOfPossessionKey: `Sign-in security key`,
        },
        kept: {
          isolatedRun: `Kept because this launcher was started with isolated credentials, and an isolated run doesn't touch anything outside its own data folder.`,
          outsideDataRoot: `It's in a folder you chose, so it stays.`,
        },
        content: {
          fabLibrary: `Fab library downloads`,
          compatPrefix: `Compatibility data for {{title}}`,
          orphanCompatPrefix: `Compatibility data for a game that's no longer installed ({{folder}})`,
        },
        refusal: {
          gameRunning: `Close {{title}} to continue.`,
          editorRunning: `Close the editor for {{title}} to continue.`,
          savesSyncing: `Wait for {{title}} to finish syncing its saves.`,
          isolatedOnDefaultRoot: `The launcher was started with isolated credentials but is using your normal data folder, so removing its data would remove your normal profile's too. Start it with a separate data folder first.`,
          sweepRunning: `An earlier removal is still finishing. Try again in a moment.`,
        },
        packageRemoval: {
          deb: `To remove the launcher itself, run:`,
          appImage: `To remove the launcher itself, delete:`,
        },
      },
      checkForUpdates: `Check for updates`,
      checkNow: `Check now`,
      checkFailed: `Check failed`,
      checking: `Checking…`,
      logs: `Logs`,
      newVersionAvailable: `New version available ({{version}})`,
      openLogsFolder: `Open folder`,
      retry: `Retry`,
      showNotifications: `Show notifications`,
      silenceWhileGaming: `Silence notifications while running games or applications`,
      updateStatus: {
        buildUnavailable: `Build unavailable`,
        downloadBlocked: `Couldn't install after several tries — something on your PC may be blocking it`,
        downloaded: `Downloaded, restart to apply`,
        downloadFailed: `Download failed`,
        notWritable: `Couldn't install: you don't have permission to update the launcher's folder`,
        ready: `Ready`,
        restartToUpdate: `New version available, restart the launcher to update`,
      },
      upToDate: `Up to date`,
      version: `Version`,
      releaseNotesDescription: `Read about changes in this version`,
      logsDescription: `Open launcher logs for troubleshooting`,
      feedbackHistoryDescription: `View feedback you've sent`,
      updateAvailable: `New version available`,
      eosSdkVersion: `EOS SDK version`,
      attributions: {
        label: `Third-party notices`,
        description: `Open-source software included in the launcher`,
        openFailed: `Could not open the third-party notices file.`,
      },
    },
    developer: JSON.parse(
      `{"buildDetails":{"version":"Version","buildType":"Build type","launcherPath":"Launcher path","environment":"Environment","releaseChannel":"Release channel","selfUpdate":"Self-update","decision":"Update decision","platform":"Platform","osVersion":"OS version","tauriVersion":"Tauri version","webviewVersion":"WebView version","eosSdkVersion":"EOS SDK version","overlay":"EOS overlay","locale":"Locale","copy":"Copy details","copied":"Copied"},"buildPolling":{"label":"Update checks","description":"How often we check for new game builds","options":{"normal":"Normal (every {{min}}–{{max}} min)","fast":"Fast (every {{minutes}} min)","turbo":"Turbo (every {{minutes}} min)"}},"cliOverride":"(Set via command-line argument)","environment":"Environment","environmentOptions":{"gamedev":"Gamedev","prod":"Production","ci":"CI"},"socialOverlay":{"build":"Social overlay build","description":"Load the overlay from this URL instead of the build hosted for your environment. Epic hosts only (*.epicgames.dev, *.ol.epicgames.net) or localhost, and the launcher must be running with -debugtools. Leave it blank to use the hosted build. The launcher restarts when you apply a change.","load":"Load","error":"That URL was refused. Use an absolute https URL on an Epic host (*.epicgames.dev or *.ol.epicgames.net), or localhost."},"launchDarklyConfigs":"LaunchDarkly config","loadingFlags":"Loading flags...","noFlagsFound":"No flags found.","flagOverridden":"Overridden","flagFromSource":"From LaunchDarkly","flagFromSourceSameAsDefault":"From LaunchDarkly, same as default","flagNotInSource":"Not in LaunchDarkly","flagMatchesDefault":"Matches default","flagLdValueLabel":"LD value: {{value}}","flagLdValueAbsent":"Not set in LaunchDarkly","flagSourceLabel":"Source","flagSourceRelay":"Relay","flagSourceRelayDescription":"Polled from the flag relay we run, which holds the one connection to LaunchDarkly.","flagSourceDirect":"Direct","flagSourceDirectDescription":"Read straight from LaunchDarkly by the in-process SDK.","flagSourceDefaults":"Defaults only","flagSourceDefaultsDescription":"Nothing was fetched. These are the values compiled into this build, plus any overrides.","patch":"Patch","patchBrowse":"Browse…","patchBuildinfoFilter":"Launcher build info","patchError":{"alreadyCurrent":"You're already running that version.","failed":"Patch failed. Check your connection and the logs for details.","input":"Enter a published build version — a release build like 0.40.0+gf18ca21, or a dev build like 0.40.1-RC.393.","localFailed":"Couldn't patch from that file. Check the logs for details.","invalidBuildinfo":"That file isn't the build info of a published launcher build. Pick the platform's buildinfo JSON.","bundleMissing":"Couldn't find {{fileName}} next to the build info. Put that file in the same folder.","notFound":"Couldn't fetch that version. Check the version string and your connection, then try again.","noPlatformEntry":"That build info has no launcher update for this platform.","signatureMismatch":"The update file's signature doesn't match this launcher's update key.","unavailableThisSession":"Self-update isn't available this session. Restart the launcher and try again.","versionMismatch":"The update file is signed for a different version than the build info names."},"patchDownloading":"Downloading {{percent}}","patchLazy":"Install as a lazy update","patchLazyStaged":"Downloaded. Click {{label}} in the bottom bar to install it, or it installs the next time the launcher starts.","patchLocalPlaceholder":"No file chosen","patchLocalStaged":"Ready. Click {{label}} in the bottom bar to install it.","patchPlaceholder":"e.g. 0.40.0+gf18ca21 or 0.40.1-RC.393","patchSource":{"label":"Patch from","localFile":"Local buildinfo","version":"Cloud version"},"patchSwitchesToManual":"Switches the release channel to Manual","patchToTag":"Switch to specific build","whatsNewPopup":{"label":"Show 'What's New' popup","description":"Opens the popup people see after an update, with the newest release notes. Doesn't change what they'll see next time."},"retryCanceledUpdates":{"label":"Retry cancelled updates","description":"Retry when a different build is available"},"autoUpdateInactiveTitles":{"label":"Keep titles you haven't played up to date","description":"By default, titles you haven't played recently don't update automatically. They update the next time you launch them. Turn this on to keep every installed title up to date. Your other automatic update settings still apply."},"show":"Show","developerModeEnabled":"Show advanced tools","developerModeEnabledDescription":"Advanced tools for Epic Games staff. Turn it off to hide the build badges, overlays, and the rest of this section.","externalRescan":{"label":"Check other stores","description":"How often we look for new games from other stores","options":{"slow":"Slow (every {{minutes}} min)","normal":"Normal (every {{minutes}} min)","fast":"Fast (every {{minutes}} min)","turbo":"Turbo (every {{minutes}} min)"},"option":"Every {{minutes}} min"},"groups":{"build":"Launcher build","downloads":"Downloads","storeAndFab":"Store and Fab","social":"Social","controllers":"Controllers","performance":"Performance","diagnostics":"Diagnostics","tools":"Tools"},"forceRtl":"Flip the UI for RTL","forceRtlDescription":"Mirror the launcher UI right-to-left while keeping the current language, to test RTL without reading Arabic. Only the launcher UI flips. Embedded webviews like the store and Fab keep their own direction unless a true RTL locale is selected. Reloads the window.","showBuildBadges":"Show build badges","showBuildBadgesDescription":"Show build, channel, and environment","showPerformanceOverlay":"Show performance overlay","showDownloadDebugInfo":"Enable download debug info","preferredCdn":{"label":"Preferred CDN","description":"New and resumed downloads try this CDN first. For builds that need signed download links, the download service still picks the CDN.","default":"Automatic"},"showLogConsole":"Show log console","showLogConsoleDescription":"Open a separate window that shows the launcher log as it's written. Closing the window doesn't close the launcher.","clipsDebugOverride":{"label":"Clips","description":"Force Clips on or off on this build, whatever the clips-enabled flag says. Show Clips in Navigation still decides whether the Clips tab shows.","options":{"follow":"Follow flag","on":"On","off":"Off"}},"fabStyleOverrides":"Fab style overrides","fabStyleOverridesDescription":"Match Fab's look to the launcher. Turn off to see Fab's own styling.","hideSocialPanel":"Hide social panel","hideSocialPanelDescription":"Hide the docked friends and chat panel","controllerSupport":"Controller support","controllerSupportDescription":"Shows Controllers in Settings and controller settings for each installed game in the Library. When off, every game gets your controller unchanged.","controllerAllGames":"Enable controllers for all games","controllerAllGamesDescription":"Applies controller settings to any game with its controller settings on, including games not yet tested with them. Takes effect the next time you launch a game.","egsZeroTrust":{"label":"Use EGS Zero Trust","description":"Signs you in to Epic Zero Trust, which the store needs to show EGS v2","status":{"active":"Active for {{env}} until {{time}}","expired":"Expired. Sign in again.","none":"No token for {{env}}","audMismatch":"This token is for another environment. Sign in again for {{env}}."},"signIn":{"label":"Zero Trust sign-in","description":"Opens a sign-in window that closes itself once you're signed in","action":"Sign in with Zero Trust","cancelled":"The sign-in window was closed before sign-in finished.","timedOut":"Sign-in timed out. Try again.","error":"Couldn't sign in. Check the logs and try again."},"paste":{"label":"Paste a token instead","description":"Sign in to the Zero Trust page in your browser, then paste the page's JSON or the token here.","placeholder":"Paste the JSON or token","apply":"Apply","openInBrowser":"Open in browser","error":"That token couldn't be applied.","errors":{"empty":"Paste the Zero Trust page's JSON or its token.","notAToken":"That isn't a Zero Trust token. Paste the whole Zero Trust page or its token.","wrongIssuer":"That token wasn't issued by Epic's Zero Trust sign-in.","noExpiry":"That token has no expiry date, so it can't be used.","expired":"That token has expired. Get a new one from the Zero Trust page."}}},"view":"View","replayFirstRun":{"heading":"Start over","label":"Reset and trigger FTUE","description":"Sign out, turn off every other store and drop the games it brought in, and restart so the first-time experience (FTUE) — the previous-launcher migration and sign-in — runs again from the top.","action":"Reset and restart","error":"Couldn't reset the FTUE. Check the logs and try again."},"restart":{"label":"Restart the launcher","description":"Close and reopen the launcher","action":"Restart","error":"Couldn't restart. Check the logs and try again."},"v1Migration":{"label":"Migrate from the previous launcher","description":"Run the previous-launcher migration by hand, one step at a time","heading":"Migrate from the previous launcher","run":"Run migration","preview":"Preview changes","noConfigFound":"No previous launcher found on this machine, so nothing was changed.","nothingToCarry":"The previous launcher's settings were readable but held nothing we carry over.","saveFailed":"The previous launcher's settings were read, but saving them failed. Nothing was changed.","previewSummary":"{count, plural, one {# setting would come across.} other {# settings would come across.}}","appliedSummary":"{count, plural, one {# setting came across.} other {# settings came across.}}","severalAccounts":"This machine has more than one previous-launcher account and nothing says which one signs in here, so account-specific settings were skipped.","failed":"The migration could not run: {{error}}","status":{"carried":"Carried over","noEquivalent":"No equivalent here","notSet":"Never set","unreadable":"Could not be read","accountUnknown":"Account unknown","declined":"Kept our default"},"steps":{"settings":{"label":"Settings","description":"Install location, language, notifications, download limits and auto-update"},"games":{"label":"Installed games","description":"Bring the previous launcher's installed games across without re-downloading","start":"Import games","disabledReason":"Turn on the previous-launcher content setting to import games.","scanning":"Scanning for installed games…","importedSummary":"{count, plural, one {# game imported.} other {# games imported.}}","noneImported":"No previous-launcher games were found to import.","failed":"The import could not run: {{error}}"}}},"installCheck":{"title":"Check install data","description":"Checks the launcher's install records, fixes what's inconsistent, and uploads the evidence when it finds anything. Game files are never read or changed.","action":"Check","busy":"Checking…","busyAria":"Checking install data","modalTitle":"Install data check","allClearTitle":"Install data is consistent","allClearBody":"Nothing needed fixing, so nothing was uploaded.","refusedTitle":"Can't check right now","refusedBody":"A download, update, or uninstall is in progress. Finish or cancel it, then try again.","failedTitle":"The check didn't run","problemsTitle":"Problems and fixes","row":"{{problem}} → {{action}}","repairTitle":"Games to repair","repairBody":"Run Repair on each of these games so their files match the fixed records.","repairGame":"{{title}} ({{artifactId}})","repairFolder":"Folder: {{dir}}","uploadTitle":"Upload code","uploadBody":"Give this code to support. The logs, the install records before and after the fixes, and the check report were uploaded with it.","uploadFailed":"The evidence wasn't uploaded, but the fixes were kept. {{error}}","copy":"Copy","copied":"Copied","close":"Close","problem":{"fileHeaderUnreadable":"{{subject}}: header unreadable at startup ({{detail}})","fileUnparsableLines":"{{subject}}: {{detail}} lines don't parse","fileLeftover":"Leftover file {{subject}}","missingField":"Installation {{subject}} ({{artifactId}}) is missing {{detail}}","duplicateAppId":"Installation {{subject}} ({{artifactId}}) duplicates {{detail}}","folderMissing":"Installation {{subject}} ({{artifactId}}) folder is missing","manifestMissing":"Installation {{subject}} ({{artifactId}}) missing manifest","manifestUnreadable":"Installation {{subject}} ({{artifactId}}) manifest unreadable","manifestVersionMismatch":"Installation {{subject}} ({{artifactId}}) version differs from its manifest","stuckIncomplete":"Installation {{subject}} ({{artifactId}}) stuck incomplete","parentMissing":"Installation {{subject}} ({{artifactId}}) parent doesn't exist","parentInOtherFolder":"Installation {{subject}} ({{artifactId}}) parent is in another folder","parentInvalid":"Installation {{subject}} ({{artifactId}}) has an invalid parent link","missingParentLink":"Installation {{subject}} ({{artifactId}}) missing parent link","orphanAddOn":"Installation {{subject}} ({{artifactId}}) is an add-on with no base game in its folder","twoBaseGamesInFolder":"Two base games in {{subject}}: {{detail}}","addOnNotOnLatestBuild":"Installation {{subject}} ({{artifactId}}) is not on its latest build","folderSpelledDifferently":"Folder written more than one way: {{detail}}","unownedManifest":"Manifest {{subject}} in {{detail}} has no record","staleQueueEntry":"Download queue entry for {{subject}} has no record","stalePendingUninstall":"Pending uninstall {{subject}} no longer exists","staleManifestSummary":"Manifest summary {{subject}} has no record","arpEntryWithoutRecord":"Add/Remove Programs entry {{subject}} has no record","recordWithoutArpEntry":"Installation {{subject}} ({{artifactId}}) has no Add/Remove Programs entry","fabPluginWithoutEngine":"Fab plugin {{subject}} ({{artifactId}}) engine isn't installed","sdmetaFetchFailed":"Installation {{subject}} ({{artifactId}}) couldn't get the latest component list ({{detail}})","componentSelectionMissing":"Installation {{subject}} ({{artifactId}}) has no component selection","componentSelectionStale":"Installation {{subject}} ({{artifactId}}) component selection is out of date","componentsNoLongerExist":"Installation {{subject}} ({{artifactId}}) selects removed components: {{detail}}","requiredComponentsMissing":"Installation {{subject}} ({{artifactId}}) is missing required components: {{detail}}","unexplainedTags":"Installation {{subject}} ({{artifactId}}) has tags no component explains: {{detail}}","noSdmetaForTags":"Installation {{subject}} ({{artifactId}}) has tags but its build has no component list","pendingTagsDisagree":"Installation {{subject}} ({{artifactId}}) pending components differ from the current list"},"fix":{"reportOnly":"reported only","recordDeleted":"record deleted","recordAndAddOnsDeleted":"record and add-on records deleted","linkedToParent":"linked to {{detail}}","versionSet":"version set to {{detail}}","fileRewritten":"file rewritten","entryDropped":"entry dropped","cacheRemoved":"removed","arpEntryRemoved":"entry removed","arpEntryAdded":"entry added","componentsUpdated":"components updated","keptNewest":"kept {{detail}}","addedToRepair":"added to Games to repair","notChanged":"not changed"}}}`,
    ),
    downloads: {
      defaultInstallDirectory: `Install location for games`,
      speedUnit: {
        title: `Speed display`,
        description: `Choose how download and disk speeds are shown`,
        bits: `Megabits per second`,
        bytes: `Megabytes per second`,
      },
      speedLimit: {
        title: `Download speed limit`,
        description: `Leave empty for no limit`,
        unlimited: `Unlimited`,
      },
      gameplayLimit: {
        title: `Active download speed limit`,
        description: `Applies while games or apps are running`,
        unlimited: `Unlimited`,
      },
      verifyFilesOnDrive: {
        title: `Verify files on the drive itself`,
        description: `Reads each written file back from the drive rather than from memory, to catch failing storage. Slower on hard drives.`,
      },
      verifyAllFilesOnUpdate: {
        title: `Verify all files during updates`,
        description: `Also checks the files an update doesn't change (this can take longer)`,
      },
      updateGamesWhilePlaying: {
        title: `Download updates while a game is running`,
        description: `Downloads at the active download speed limit and finishes when you close the game. Needs free space for a temporary copy of the changed files. You can't start the game again until the update is done`,
      },
      inPlaceEngineUpdates: {
        title: `Update Unreal Engine in place`,
        description: `Uses less disk space and should make updates quicker, but local installs can stop working until the update finishes`,
      },
      memoryLimit: {
        title: `Allowed RAM during downloads`,
        description: `How much memory downloads may use before writing to disk, from {{min}} to {{max}} MB on this computer`,
        descriptionUnknownMax: `How much memory downloads may use before writing to disk`,
        info: `This can impact install and update speeds: with less memory, more of a download is written to disk and read back`,
        unit: `MB`,
      },
      automaticDownloads: {
        title: `Automatically update recently active titles`,
        description: `Titles you haven't used in a while update when you launch them`,
      },
      downloadSchedule: {
        title: `Scheduled downloads`,
        description: `Download only during scheduled hours`,
        startTime: `Start time`,
        endTime: `End time`,
        equalTimesError: `Start and end times can't be the same. Pick different times.`,
      },
      autoLaunchOnDownloadComplete: {
        title: `Launch games after installation`,
        description: `Launch games and apps when installation finishes`,
      },
      changeInstallDirectory: `Change`,
      toolsInstallDirectory: `Install location for developer tools`,
      fab: {
        heading: `Fab`,
        leftovers: {
          title: `Unfinished Fab downloads`,
          description: `{{size}} used by Fab downloads that didn't finish`,
          calculating: `Calculating size…`,
          removing: `Removing…`,
          toast: {
            removed: `{count, plural, one {Removed # unfinished Fab download} other {Removed # unfinished Fab downloads}}`,
            removedFreed: `{count, plural, one {Removed # unfinished Fab download and freed {size}} other {Removed # unfinished Fab downloads and freed {size}}}`,
            failed: `Couldn't remove an unfinished Fab download: {{error}}`,
          },
          action: `Review`,
          dialog: {
            title: `Unfinished Fab downloads`,
            description: `Fab downloads that didn't finish. Removing them frees disk space without changing your projects.`,
            remove: `Remove`,
            removeAll: `Remove all`,
            freed: `Freed {{size}}`,
            removed: `{count, plural, one {Removed # download} other {Removed # downloads}}`,
            nothingLeft: `No unfinished Fab downloads left.`,
          },
        },
      },
    },
    errors: { saveFailed: `We couldn't save that setting. Check your connection and try again.` },
    general: {
      launchOnStartup: `Run launcher on startup`,
      launchOnStartupDescription: `Start the launcher when you start your computer`,
      minimizeToTray: `Keep launcher running when closed`,
      minimizeToTrayMac: `Keep launcher running when closed`,
      startUpLocation: `Startup tab`,
      startUpLocationDefault: `Last used`,
      startUpLocationDescription: `Choose which tab opens at startup`,
      minimizeToTrayDescription: `Keep the launcher running in the system tray`,
      minimizeToTrayDescriptionMac: `Keep the launcher running in the menu bar`,
      cloudSaves: `Cloud saves`,
      cloudSavesDescription: `Sync game saves with your Epic account, for games that support it`,
      verboseLogs: `Verbose logs`,
      verboseLogsDescription: `Records extra detail in the launcher's log files to help diagnose problems.`,
    },
    language: {
      description: `Choose the language used throughout the launcher.`,
      system: `System default`,
      title: `Language`,
    },
    library: {
      manageHiddenItemsEmpty: `Manage hidden items — none hidden`,
      manageHiddenItems: `{count, plural, one {Manage hidden items (#)} other {Manage hidden items (#)}}`,
      showHiddenItems: `Show hidden items`,
      showHiddenItemsFailed: `Couldn't save that setting. Please try again.`,
    },
    navigation: {
      addTabs: { description: `Select or drag items to add them`, title: `Add to your tabs` },
      contextMenu: {
        customize: `Customize top bar…`,
        moveLeft: `Move left`,
        moveRight: `Move right`,
        remove: `Remove from top bar`,
        unpin: `Unpin from top bar`,
      },
      editCue: {
        body: `Choose what appears in your top bar and change the order. You can also right-click the top bar for more options.`,
        dismiss: `Dismiss`,
        edit: `Edit top bar`,
        title: `Customize your top bar`,
      },
      gamePicker: {
        empty: `No games found`,
        searchPlaceholder: `Search your library`,
        title: `Pin a game`,
      },
      hideLabels: `Hide labels`,
      hideLabelsDescription: `Show icons only in the top bar`,
      showClips: `Show Clips`,
      showClipsDescription: `Add Clips to the top bar to watch and edit your Fortnite and Rocket League clips`,
      items: { divider: `Divider`, game: `Pin a game` },
      limitGames: `You can pin up to {{max}} games. Remove a pinned game to pin another.`,
      limitItems: `The top bar is full. It holds up to {{max}} entries. Remove one to add another.`,
      resetToDefault: `Restore defaults`,
      resetConfirm: {
        body: `Your top bar goes back to the Epic default, and your custom layout is removed.`,
        cancel: `Cancel`,
        confirm: `Restore defaults`,
        title: `Restore the default top bar?`,
      },
      presets: {
        both: `Player and Developer`,
        bothDescription: `Default layout`,
        custom: `Custom`,
        customDescription: `Your own layout`,
        customOverflow: `+{{count}}`,
        developer: `Developer`,
        developerDescription: `Every Develop section`,
        player: `Player`,
        playerDescription: `Store and Library`,
      },
      removeItem: `Remove {{item}}`,
      setupDescription: `You can fine-tune it below`,
      setupTitle: `Customize your top bar`,
      yourTabs: { description: `Drag to reorder`, title: `Your tabs` },
    },
    pageTitle: `Settings`,
    performanceProfile: {
      readonlyHint: `Switch to Custom to edit individual flags.`,
      preset: {
        groupLabel: `Performance profile`,
        heading: `Performance profile`,
        default: { label: `Default`, description: `Keeps background tabs loaded` },
        lowResources: {
          label: `Low resources`,
          description: `Reduces memory use by reloading background tabs and limiting background features`,
        },
        custom: { label: `Custom`, description: `Use individual performance settings` },
        editHint: `Select Custom to edit the options below`,
        lockedTooltip: `Set Performance profile to Custom to edit this option`,
      },
      destroyMode: {
        heading: `Destroy backgrounded tabs`,
        description: `Tear down the Store webview after you navigate away. Applies live — no restart needed.`,
        never: `Never`,
        fiveMinutes: `After 5 minutes`,
        thirtySeconds: `After 30 seconds`,
        immediate: `Immediately`,
      },
      advanced: {
        title: `Advanced flags`,
        warning: `Settings below may affect Store or sign-in functionality`,
        warningTitle: `Experimental settings`,
      },
      advancedOptions: {
        label: `Advanced options`,
        description: `Override individual performance settings`,
        button: `Open`,
        modalTitle: `Advanced options`,
      },
      indicator: {
        tooltipCustom: `Custom performance profile is active. Click to open performance settings.`,
        tooltipLowResources: `Low resources profile is active. Click to open performance settings.`,
      },
      hybridGpu: {
        title: `Hybrid graphics laptops`,
        description: `Use Windows to choose the launcher GPU`,
        openSettings: `Open settings`,
        label: `Windows graphics settings`,
      },
      pending: {
        restartLabel: `Restart to apply`,
        restartingLabel: `Restarting…`,
        tooltip: `Restart to apply your performance settings.`,
      },
      flags: {
        prewarmStore: {
          label: `Preload Store`,
          tooltip: `Load the store in the background after sign-in so it opens instantly. Turn off to save memory.`,
        },
        disableGpu: {
          label: `Disable GPU acceleration`,
          tooltip: `Force CPU rendering. Cuts VRAM at the cost of CPU.`,
        },
        inProcessGpu: {
          label: `Run GPU in process`,
          tooltip: `Collapse the GPU process into the renderer. Fewer processes, lower baseline RAM.`,
        },
        aggressiveDomstorageFlushing: {
          label: `Flush local storage aggressively`,
          tooltip: `Persist DOM storage on every write. Slightly higher disk activity.`,
        },
        lowEndDeviceMode: {
          label: `Low-end device mode`,
          tooltip: `Tell Chromium this is a low-resource device. Reduces internal caches and prefetch.`,
        },
        killAudioServiceOop: {
          label: `Disable out-of-process audio`,
          tooltip: `Run audio in the main process. One fewer renderer at the cost of audio isolation.`,
        },
        killTranslate: {
          label: `Disable page translation`,
          tooltip: `Disable Chromium's built-in translate component.`,
        },
        killMediaRouter: {
          label: `Disable media router`,
          tooltip: `Disable Cast / media routing components.`,
        },
        killOptimizationHints: {
          label: `Disable optimization hints`,
          tooltip: `Disable Chromium's prefetch / loading hints.`,
        },
        killOptimizationGuide: {
          label: `Disable optimization guide`,
          tooltip: `Disable Chromium's optimization guide service.`,
        },
        killInterestCohort: {
          label: `Disable interest cohort`,
          tooltip: `Disable FLoC / Topics API.`,
        },
        killPrivacySandboxAds: {
          label: `Disable Privacy Sandbox ads APIs`,
          tooltip: `Disable Chromium's Privacy Sandbox advertising components.`,
        },
        disableBackgroundNetworking: {
          label: `Disable background networking`,
          tooltip: `Block Chromium's background HTTP traffic.`,
          description: `Background updates won't run`,
        },
        disableComponentUpdate: {
          label: `Disable Chromium component updates`,
          tooltip: `Skip background updates of Chromium components.`,
        },
        disableDomainReliability: {
          label: `Disable domain reliability monitoring`,
          tooltip: `Skip Chromium's per-domain error reporting.`,
        },
        aggressiveCacheDiscard: {
          label: `Discard caches aggressively`,
          tooltip: `Drop renderer caches under memory pressure.`,
          description: `Lowers RAM at the cost of CPU and disk: pages re-fetch and re-decode assets when memory is reclaimed.`,
        },
        jitless: {
          label: `Run V8 without JIT`,
          tooltip: `Disable just-in-time compilation in V8.`,
          description: `Uses less memory but may reduce performance`,
        },
        capV8Heap128Mb: {
          label: `Limit V8 heap to 128 MB`,
          tooltip: `Limit each renderer's V8 heap.`,
          description: `Complex pages may run out of memory`,
        },
        tightenDiskCache: {
          label: `Tighten HTTP disk cache`,
          tooltip: `Shrink Chromium's on-disk HTTP cache.`,
        },
        tightenMediaCache: {
          label: `Tighten media cache`,
          tooltip: `Shrink Chromium's on-disk media cache.`,
        },
      },
      unloadAfter: {
        label: `Unload Store and Fab after`,
        options: {
          never: `Never`,
          thirtySeconds: `30 seconds`,
          fiveMinutes: `5 minutes`,
          immediate: `Immediately`,
        },
      },
      preloadStore: { label: `Preload the Store` },
      destroyBackgroundedTabs: {
        label: `Close background tabs`,
        description: `Close Store tab after you leave it`,
      },
    },
    releaseChannel: {
      heading: `Release channel`,
      helperIntro: `Pick which release track you follow.`,
      channelLines: {
        stable: `Stable: Production releases`,
        stage: `Staging: Pre-release builds`,
        canary: `Canary: Latest features, may be unstable`,
        manual: `Manual: Stay on the current build until you switch channels or patch manually`,
      },
      options: { stable: `Stable`, stage: `Staging`, canary: `Canary`, manual: `Manual` },
      updating: `Updating...`,
    },
    sections: {
      about: `About`,
      developerDebug: `Debug and diagnostics`,
      developerEnvironment: `Environment and self-updates`,
      developerExperimental: `Experimental features`,
      developerBuildDetails: `Build details`,
      developerGameUpdates: `Game updates`,
      downloads: `Downloads`,
      languageAndStartup: `Language and startup`,
      library: `Library`,
      navigation: `Navigation`,
      notificationsAndWindow: `Notifications and window`,
      performance: `Performance`,
      developerBuild: `Build details`,
    },
    title: `Settings`,
    nav: {
      general: `General`,
      navigation: `Navigation`,
      notifications: `Notifications`,
      library: `Library`,
      controllers: `Controllers`,
      downloads: `Downloads`,
      system: `System`,
      about: `About`,
      debug: `Debug`,
    },
    search: { placeholder: `Search`, label: `Search settings`, noResults: `No results found` },
    system: {
      network: `Network`,
      proxy: `Use proxy`,
      proxyDescription: `Route launcher pages and downloads through a proxy. Your external browser uses its own settings.`,
      proxyAddress: `Proxy address`,
      proxyPlaceholder: `http://proxy.example.com:8080`,
      proxyInvalid: `Enter an HTTP proxy host and port without a username or password, for example proxy.example.com:8080.`,
      proxySavedInvalid: `The saved proxy address is invalid and isn’t in use. Enter an HTTP proxy host and port or turn off Use proxy.`,
      proxyApply: `Save and restart`,
      proxyRestartHint: `Restart the launcher to apply changes.`,
      proxySaveFailed: `We couldn't save your proxy settings. Try again.`,
      proxyRestartFailed: `Your proxy settings were saved. Restart the launcher to apply them.`,
      rendering: `Rendering`,
      cpuRendering: `Use CPU rendering`,
      cpuRenderingDescription: `Renders the launcher on your processor instead of your graphics card. Try this if pages in the launcher show up blank, black or garbled. Takes effect after a restart.`,
      cpuRenderingDescriptionOverridden: `Renders the launcher on your processor instead of your graphics card. This setting is not in effect: a launch option or your system's graphics setup is choosing how the launcher renders.`,
      restartNow: `Restart now`,
      restarting: `Restarting…`,
    },
    info: { moreInfo: `More information` },
  },
  Ae = {
    gameInvites: {
      toastMessage: `Game invite from {{name}}`,
      accept: `Accept`,
      decline: `Decline`,
    },
    micPermissionPreAlert: {
      title: `Allow microphone access`,
      body: `To talk in party voice chat, Epic Games Launcher needs access to your microphone. Select {{ok}}, then allow access when your system asks.`,
    },
    panel: {
      keyboardEntry: `Social panel`,
      keyboardEntryEnd: `End of social panel`,
      loading: `Loading social panel`,
      maintenance: `Epic Social is currently down for maintenance`,
      loadError: {
        title: `Couldn't load the social panel`,
        message: `Check your connection and try again.`,
        retry: `Try again`,
      },
    },
  },
  je = {
    achievements_19847: `trophies, trophy, achievments, acheivements`,
    action_1216: `actions, aciton, actoin, hackandslash`,
    actionadventure_1336: `adventureaction, actionadventures`,
    adventure_1117: `adventures, advanture, adveture, adventrue`,
    alexagamecontrol_27343: `voicecontrolled`,
    cardgame_1181: `cards, deckbuilders, deckbuilding, ccg, tcg, solitaire, poker`,
    casual_1296: `casaul, casul`,
    citybuilder_1146: `city builders, city building, town builder`,
    comedy_1116: `funny, humorous, humour, hilarious, comedic, parody`,
    competitive_1299: `pvp, competetive`,
    controllersupport_9549: `joypads, controler, contoller`,
    coop_1264: `cooperative, cooperation, coopertive`,
    dungeoncrawler_1265: `dungeons, dungen, crawlers`,
    exploration_1381: `explorer, exploring, explorers`,
    fantasy_1287: `fantacy, fantasies, fantsy, fanatsy`,
    fighting_1344: `fighters, fgc`,
    firstperson_1294: `fpp, 1stperson`,
    horror_1218: `scary, spooky, creepy, horor, horrer, horrors, slasher`,
    indie_1263: `indies, independent`,
    localmultiplayer_1183: `couch, sofa, splitscreen`,
    mmo_22775: `mmos, mmorpg`,
    moba_1275: `mobas`,
    multiplayer_1203: `2players, mp, mutliplayer, mulitplayer, multiplyer, multiplayers`,
    music_1129: `musical, muisc, msuic, musicals, karaoke, dj`,
    narration_1395: `narrative, narative, choicesmatter, visual novels, vn`,
    onlinemultiplayer_29088: `onlineplay, netplay`,
    openworld_1307: `openwolrd, openwrld`,
    party_1110: `parties, minigames, social deduction`,
    platformer_1151: `platforming, platformers, platfomer, platformr`,
    puzzle_1298: `puzzles, puzzler, puzzel, brainteasers, puzle, riddles, match 3, hiddenobject, jigsaw, sudoku`,
    racing_1212: `races, racers, raceing, drifting, karts, rally, motorsports`,
    retro_1198: `oldschool, 8bit, 16bit`,
    rhythm_1158: `rythm, rhytm, rhythmic, rythym`,
    roguelite_1083: `roguelikes, roguelites, rougelikes, rougelites, roguevania`,
    rpg_1367: `roleplaying, rpgs, jrpg, arpg, crpg, wrpg`,
    rts_1120: `realtimestrategy`,
    shooter_1210: `shooters, shooting, fps, tps, shmup, shootemup`,
    simulation_1393: `simulator, simulations, simulators, similation, simulater, simualtion, tycoon`,
    singleplayer_1370: `solo, soloplayer, 1player, 1p`,
    space_1121: `spaceships, spacecraft`,
    sports_1283: `sporting, sprots`,
    stealth_1084: `sneaking, sneaky, stealthy, espionage`,
    strategy_1115: `strategic, strategies, stratergy, stratagy, 4x`,
    survival_1080: `survive, survial, surival`,
    towerdefense_1170: `td, tower defence`,
    trivia_1318: `quizzes, quizes, triva`,
    turnbased_1386: `turns, turn by turn`,
    turnbasedstrategy_1088: `tbs, turnbasedstrategies, srpg`,
    vr_1179: `virtualreality, pcvr`,
  },
  Me = {
    back: `Back to tools`,
    heading: {
      media: `Media`,
      overview: `Overview`,
      whatsNew: `What's new`,
      details: `Details`,
      documentation: `Documentation`,
      resources: `Resources`,
      social: `Follow`,
      systemRequirements: `System requirements`,
    },
    link: {
      announcement: `Announcement`,
      community: `Community`,
      documentation: `Documentation`,
      fullReleaseNotes: `Full release notes`,
      seeAllDocumentation: `View all documentation`,
      docNewUsers: `Unreal Engine for New Users`,
      docBasics: `Understanding the Basics`,
      docContent: `Working with Content`,
      docCpp: `Programming with C++`,
      docPipeline: `Setting Up Your Production Pipeline`,
    },
    details: {
      developer: `Developer`,
      platform: `Platform`,
      releaseDate: `Release date`,
      version: `Version`,
      installSize: `Install size`,
      modulesInstalled: `Modules installed`,
      modulesInstalledValue: `{{installed}} of {{total}}`,
      modulesManageAria: `Manage modules, {{value}} installed`,
      pluginsInstalled: `Plugins installed`,
      pluginsInstalledValue: `{{installed}} of {{total}}`,
      pluginsManageAria: `Manage plugins, {{value}} installed`,
      downloadSize: `Download size`,
      requiredSpace: `Required space`,
      moreInfo: `More info`,
      productWebsite: `Product website`,
    },
    state: {
      updateAvailable: `Update available`,
      updateInProgress: `Update in progress`,
      installing: `Installing…`,
      notCompatible: `Not compatible with this platform`,
    },
    versionPicker: {
      label: `Choose version`,
      latest: `Latest stable`,
      preview: `Preview`,
      unstable: `Unstable`,
      internal: `Internal`,
      aria: `Choose a version of {{name}}`,
      groupUe5: `Unreal Engine 5`,
      groupUe4: `Unreal Engine 4`,
      groupOther: `Other builds`,
    },
    overview: {
      ue59Release: `Create faster in Unreal Engine 5.9 with expanded Python scripting, AI agent workflows through Unreal Assistant and Unreal MCP, and asset generation in Unreal Canvas. Explore animation, rendering, and world building tools, and build and ship web browser projects.`,
      ue58: `The release of Unreal Engine 5.8 brings further improvements to the UE5 toolset. This release delivers improvements in a wide variety of areas, including Rendering, Character and Animation, Worldbuilding, PCG, and more.`,
      ue57: `The release of Unreal Engine 5.7 brings further improvements to the UE5 toolset. This release delivers improvements in a wide variety of areas, including Rendering, Character and Animation, Worldbuilding, PCG, and more.`,
      ue56: `The release of Unreal Engine 5.6 continues to improve the UE5 toolset. This release delivers improvements in a wide variety of areas, including Rendering, World Building, Animation, MetaHuman, PCG, and more.`,
      ue55: `The release of Unreal Engine 5.5 continues to improve the UE5 toolset. This release delivers improvements in a wide variety of areas, including Animation, Rendering, Virtual Production, Motion Design, and more.`,
      ue54: `Unreal Engine 5.4 brings further improvement to the core UE5 toolset. This release delivers improvements in a wide variety of areas, including Rendering, Worldbuilding, Procedural Content Generation (PCG), Animation and Modeling tools, Virtual Production, Simulation, and more.`,
      ue53: `Unreal Engine 5.3 brings further improvement to the core UE5 toolset. This release delivers improvements in a wide variety of areas, including Rendering, Worldbuilding, Procedural Content Generation (PCG), Animation and Modeling tools, Virtual Production, Simulation, and more.`,
      ue52: `Unreal Engine 5.2 continues to build on the framework and features of 5.0 and 5.1, bringing even more new tools to users. The 5.2 release delivers further updates and improvements to facilitate the creation of next-generation, real-time 3D content and experiences. We continue to focus on making our feature set robust, workflow-friendly, and versatile, while keeping the needs of different sectors in mind.`,
      ue51: `Unreal Engine 5.0 was a groundbreaking release, bringing a whole slate of new tools to users. 5.1 is building upon the framework of 5.0, delivering updates and improvements to facilitate the creation of next-generation, real-time 3D content and experiences even further. Our focus was on making our feature set robust, workflow-friendly, and versatile, with the needs of different sectors in mind.`,
      ue50: `Unreal Engine 5.0 enables game developers and creators across industries to realize next-generation real-time 3D content and experiences with greater freedom, fidelity, and flexibility than ever before.`,
      ue427: `Unreal Engine 4.27 brings features and updates for all creators offering a production ready feature set for Virtual Production and newly added functionality for AEC and manufacturing users which continues to put Unreal Engine at the forefront of technology. Unreal Engine 4.27 provides the right tools and workflows to get the job done.`,
      ue427Features: `GPU Lightmass provides high-speed baking for same day lighting and layout changes and Multi-GPU support enables wider camera and simultaneous dual camera shooting scenarios for In Camera VFX. Production ready pixel-streaming gives our users greater creative freedom and more choice over how to deploy Unreal Engine. RAD Game Tools has joined Epic Games, and the Oodle Compression Suite and Bink Video are now included for all Unreal Engine developers.`,
      twinmotionDocs: `Twinmotion is a real-time visualization tool powered by Unreal Engine that anyone—from architects, urban planners, and landscaping professionals, to designers working on consumer products, transportation, or even fashion, and beyond—can use to quickly and easily produce high-quality images, panoramas, standard or 360° VR videos, and interactive presentations from design data.`,
      realityscan22: `RealityScan 2.2 brings long-awaited support for AMD GPUs.`,
      realityscan211: `The new RealityScan 2.1.1 version brings you updates to COLMAP import and export, updates to the XMP and image list exporters, along with several bug fixes.`,
      realityscan21: `The new RealityScan 2.1 version brings you automation improvements and interesting updates to the LiDAR import and workflow.`,
      realityscanMobile: `Its companion app, <storeLink>RealityScan Mobile</storeLink>, puts the power of RealityScan in your pocket.`,
      metahuman: `MetaHuman is a complete framework that gives any creator the power to create, animate and use fully rigged, photorealistic digital humans in a variety of projects powered by Unreal Engine 5.`,
    },
    whatsNew: { playAria: `Play the {{release}} video`, tag: { news: `News`, release: `Release` } },
    article: {
      title: { whatsNew: `What's new in {{release}}`, fullReleaseNotes: `Full release notes` },
      desc: {
        fullReleaseNotes: `Just some of what's new in {{release}}. View the release notes for the full list.`,
        realityscan22: `RealityScan 2.2 is now ready for download, bringing one of the most-requested features—AMD GPU support—to creators across industries.`,
      },
    },
    resource: {
      title: {
        tutorials: `Tutorials`,
        documentation: `Documentation`,
        samples: `Sample projects`,
        snippets: `Snippets`,
        roadmap: `Roadmap`,
        forums: `Forums`,
        plugins: `Plugins`,
        onlineLearning: `Online learning`,
      },
      desc: {
        tutorials: `The latest tutorials and courses from our experts.`,
        documentation: `Complete resources for learning Unreal Engine.`,
        samples: `Explore Unreal Engine through example content.`,
        snippets: `Chunks of code or script you can use in your project.`,
        roadmap: `For a glimpse of what features and updates are coming to Unreal Engine.`,
        community: `Ask questions and share what you're building with other developers.`,
        onlineLearning: `Guided courses and tutorials for getting started.`,
        plugins: `Download plugins that connect your other tools to this one.`,
        datasets: `Example projects and datasets to explore and learn from.`,
      },
    },
    module: {
      summary: {
        blurb: `Modules add target platforms, sample content and engine source to this version.`,
        installedLabel: `Modules installed`,
        availableLabel: `Modules available`,
        installedCount: `{{installed}} of {{total}}`,
        installedUnknown: `Not recorded`,
        availableCount: `{{total}}`,
        onDiskLabel: `Size on disk`,
        requiredLabel: `Required space`,
        manage: `Manage modules`,
        configure: `Configure modules`,
        unavailable: `Module details aren't available for this install, so they can't be changed here.`,
      },
    },
    plugin: {
      remove: {
        title: `Remove {{plugin}}?`,
        body: `This deletes {{plugin}} from this engine version. You can install it again later, which downloads it from scratch.`,
        bodyMarketplace: `This deletes {{plugin}} from this engine version. To get it back, install it again from Fab.`,
        cancel: `Cancel`,
        confirm: `Remove`,
      },
      toast: {
        installFailed: `Couldn't install {{plugin}}. Try again.`,
        removeFailed: `Couldn't remove {{plugin}}. Try again.`,
        removeBlockedEditorRunning: `Close {{engine}} before removing {{plugin}}.`,
      },
    },
    social: { followAria: `Follow {{subject}} on {{network}}` },
    sysReq: {
      label: {
        os: `OS`,
        compiler: `Compiler`,
        processor: `Processor`,
        memory: `Memory`,
        vram: `Graphics memory`,
        graphics: `Graphics`,
        graphicsDriver: `Graphics driver`,
        cudaCapability: `CUDA compute capability`,
        storage: `Storage`,
      },
      tier: { minimum: `Minimum`, recommended: `Recommended`, highEnd: `High-end` },
      note: {
        ueVsNintendo: `Visual Studio 2022 is required for Nintendo development, and for AGDE below v26.1.102.`,
        ueXcode264: `Xcode 26.4 is not compatible with this version.`,
        ueGlibc: `Requires glibc 2.28 or newer. If the editor or an installed game is very slow to start, check that glibc is 2.35 or newer, because earlier versions have a slow implementation of dlopen.`,
        ueAppleSilicon: `Apple silicon support is preliminary in 5.0, and experimental for the editor in 5.1. Some SDKs do not yet include ARM64 slices.`,
        ueLumenSoftwarePc: `Lumen with software ray tracing needs a video card that supports DirectX 11 with Shader Model 5.`,
        ueLumenSoftwareMac: `Lumen with software ray tracing needs a Mac with an Intel or AMD GPU, or Apple silicon M1 or newer.`,
        ueLumenHardwarePc: `Lumen with hardware ray tracing needs Shader Model 6 enabled, and an NVIDIA RTX 20-series, AMD RX 6000 series, or Intel Arc A-series card, or newer.`,
        ueLumenHardwareMac: `Lumen with hardware ray tracing is not currently supported on macOS.`,
        ueNanitePc: `Nanite needs DirectX 12 with Shader Model 6.6 atomics, or Vulkan with VK_KHR_shader_atomic_int64, and the latest graphics drivers.`,
        ueNaniteMac: `Nanite needs Apple M2 or newer, and is in beta on macOS.`,
        ueVirtualShadowMapsPc: `Virtual Shadow Maps have the same requirements as Nanite: DirectX 12 with Shader Model 6.6 atomics, or Vulkan with VK_KHR_shader_atomic_int64.`,
        ueVirtualShadowMapsMac: `Virtual Shadow Maps need Apple silicon M2 or newer, and are in beta on macOS.`,
        ueMegaLightsPc: `MegaLights has the same requirements as Lumen with hardware ray tracing: Shader Model 6, and an NVIDIA RTX 20-series, AMD RX 6000 series, or Intel Arc A-series card, or newer.`,
        ueMegaLightsMac: `MegaLights is not currently supported on macOS.`,
        twinmotionProjectSize: `The minimum tier suits projects under 1 GB of geometry and data. Larger projects, such as big buildings, cities, or landscapes, need the high-end tier.`,
        twinmotionPathTracingVram: `A minimum of 8 GB of VRAM is recommended to use the path tracer.`,
        twinmotionDirectXRuntime: `DirectX End-User Runtimes (June 2010) is required.`,
        twinmotionIntelArc: `Intel Arc graphics cards are not officially supported.`,
        twinmotionStudioDriver: `On an NVIDIA RTX 5090, use the Studio Driver rather than the Game Ready Driver.`,
        twinmotionSsd: `An SSD or a hard drive both work, even for very large projects, but projects stored on an SSD load and save faster.`,
        twinmotionLegacyWindows: `Windows 7 and 8.1 (64-bit) can run Twinmotion, but they are not officially supported now that Microsoft has ended support for them.`,
        twinmotionMacXcode: `From Twinmotion 2026.1 onwards, Apple requires Xcode to be installed.`,
        twinmotionMacNoPathTracer: `The path tracer is not supported on macOS.`,
        twinmotionMacNoVr: `VR mode is not supported on macOS, because of hardware and driver limitations on Macs.`,
        twinmotionMacLumen: `On macOS, Lumen supports software ray tracing only, which can affect how a scene looks.`,
        twinmotionMacLegacyOs: `Versions of macOS older than 14.6.1 can run Twinmotion, but they are not officially supported.`,
        realityscanLinuxCli: `RealityScan runs primarily on Windows. The Linux build is recommended for command-line workflows only.`,
        realityscanNoGpu: `Without a compatible NVIDIA card, RealityScan still runs and can register images, but cannot create models or textures.`,
        realityscanSse42: `The processor must support SSE4.2 or newer.`,
        realityscanWindowsN: `Windows N editions need the Media Feature Pack. Windows Server editions need the Media Foundation feature enabled.`,
        realityscanOutOfCore: `Most processing is out of core, so memory is not a limiting factor. 16 GB handles thousands of high-resolution images.`,
      },
    },
  },
  Ne = {
    develop: {
      navAria: `Develop sections`,
      tabs: { engines: `Tools`, projects: `Projects`, fab: `Fab`, news: `News`, learn: `Learn` },
    },
    chrome: {
      forums: `Forums`,
      documentation: `Documentation`,
      tutorials: `Tutorials`,
      roadmap: `Roadmap`,
    },
    status: {
      installed: `Installed`,
      update: `Update available`,
      installing: `Installing`,
      resume: `Interrupted`,
      needsRepair: `Needs repair`,
      failed: `Didn't finish`,
      notInstalled: `Not installed`,
    },
    type: { engine: `Engine`, uefn: `UEFN`, tool: `Creator tool`, service: `Service` },
    table: { notEnoughRoom: `Not enough room` },
    autoUpdate: {
      title: `Automatic updates`,
      description: `Download updates for this version automatically when they're available`,
      saveFailed: `Couldn't save the automatic updates setting. Try again.`,
    },
    card: {
      installedSeparately: `Installed separately`,
      installedSeparatelyHint: `The launcher didn't install this build, so it can't update, repair, or uninstall it`,
      changelist: `CL-{{changelist}}`,
      forgetLocal: `Remove from list`,
      forgetLocalHint: `Your files stay where they are`,
      forgetLocalDone: `{{name}} removed from list`,
      forgetLocalFailed: `Couldn't remove that engine from the list. Try again.`,
      showLocalDetails: `Show details`,
      manage: `Manage modules`,
      manageModulesAndPlugins: `Manage modules and plugins`,
      installOtherVersions: `Install other versions`,
      turnOnAutoUpdate: `Turn on automatic updates`,
      turnOffAutoUpdate: `Turn off automatic updates`,
      launch: `Launch`,
      launching: `Launching…`,
      running: `Running`,
      uninstalling: `Uninstalling`,
      notBuilt: `Editor not built`,
      notBuiltHint: `Compile the editor to launch this build`,
      folderMissing: `Folder not found`,
      folderMissingHint: `Move the folder back, or remove this build from the list`,
      localEngineName: `Unreal Engine {{version}}`,
      internalBuildName: `Unreal Engine {{version}} {{name}}`,
      update: `Update`,
      get: `Get`,
      getWithFortnite: `Get with Fortnite`,
      open: `Open`,
      install: `Install`,
      configureInstallAria: `Configure install for {{name}}`,
      moreInfo: `More info`,
      openInBrowser: `Open in browser`,
      getApp: `Get app`,
      pause: `Pause`,
      verify: `Verify and repair`,
      uninstall: `Uninstall`,
      cancel: `Cancel`,
      resume: `Resume`,
      retry: `Retry`,
      repair: `Repair`,
      optionsAria: `More options for {{name}}`,
      upToDate: `Up to date · {{size}}`,
      updateAvailable: `Update available · +{{size}}`,
      updateAvailablePlain: `Update available`,
      parentUpdateAvailable: `{{name}} update available`,
      updateParent: `Update {{name}}`,
      nameWithUpdate: `{{name}} - {{update}}`,
      percentComplete: `{{percent}}% complete`,
      installed: `Installed · {{type}}`,
      installedSize: `Installed · {{size}}`,
      interrupted: `Interrupted`,
      missingFiles: `Missing files`,
      notInstalled: `Not installed · {{type}}`,
      notInstalledPlain: `Not installed`,
      allVersions: `All versions`,
      openInstallLocation: `Open install location`,
      openInstallLocationNotFound: `Couldn't find the install folder. It may have been moved or deleted.`,
      openInstallLocationFailed: `Couldn't open the install folder. Try again later.`,
      goToProductPage: `Go to product page`,
      setCurrent: `Set as current version`,
      showSourceOnGitHub: `Show source on GitHub`,
    },
    stores: {
      title: `Get {{name}}`,
      subtitle: `Choose a store to get the {{name}} app.`,
      download: `Download {{name}} on {{store}}`,
      appleCredit: `Apple, the Apple logo, and App Store are trademarks of Apple Inc., registered in the U.S. and other countries.`,
    },
    install: {
      autoLaunchLabel: `Launch when the install finishes`,
      autoUpdateLabel: `Automatically download updates when available`,
      goToStorePage: `Go to store page`,
      manageTabsAria: `Modules and plugins for {{title}}`,
      manageTitle: `{{title}} modules and plugins`,
      modulesHint: `Choose what modules to install with this version. You can install or remove modules later.`,
      reviewLicense: `Review license`,
      licenseHint: `Modules and sizes appear once you review and accept the license.`,
      modulesNoMatch: `No modules match “{{query}}”.`,
      modulesSearchLabel: `Search modules`,
      modulesSelected: `{{selected}} of {{total}} selected`,
      moreInfo: `More info about this version`,
      prepareFailed: `Couldn't prepare this install. Please try again.`,
      productNotAvailable: `This product isn't available for your account.`,
      summaryHeading: `Included with this version`,
      summaryNoPlugins: `None included`,
      summarySelectModules: `Select modules`,
      summarySelectPlugins: `Select plugins`,
      summarySelectedWithSize: `{{selected}} of {{total}} selected · {{size}}`,
      summaryViewPlugins: `View plugins`,
      tabModules: `Modules`,
      tabPlugins: `Plugins`,
      tabSettings: `Settings`,
      tabsAria: `Install options for {{title}}`,
      versionLabel: `Version`,
      whatsNewLink: `Check what's new and release notes`,
    },
    localDetails: {
      path: `Path`,
      buildVersion: `Build version`,
      branch: `Branch`,
      size: `Size`,
      added: `Added`,
      addedByYou: `By you`,
      addedFound: `Found automatically`,
      buildType: `Build type`,
      buildTypeSource: `Source build`,
      buildTypeBinary: `Binary build`,
    },
    engines: {
      title: `Tools`,
      footprint: `{{size}}`,
      sectionInstalled: `Installed tools`,
      rescanLocal: `Find engines on this device`,
      rescanFound: `{count, plural, one {Found # new engine} other {Found # new engines}}`,
      rescanNone: `No new engines found`,
      rescanFailed: `Couldn't find engines. Try again.`,
      linux: {
        cta: `Get for Linux`,
        ctaAria: `Get {{name}} for Linux`,
        title: `Unreal Engine on Linux`,
        intro: `The launcher doesn't install Unreal Engine on Linux, but it can open an engine you set up yourself and your projects with it.`,
        quickstartHeading: `Download a Linux build`,
        quickstartBody: `Epic's Linux quickstart explains how to download Unreal Engine for Linux and get it running.`,
        openQuickstart: `Linux quickstart`,
        sourceHeading: `Build from source`,
        sourceBody: `The source code is on GitHub. You can see the repository once your Epic Games account is linked to GitHub.`,
        openSource: `Unreal Engine on GitHub`,
        linkAccount: `Link your account to GitHub`,
        localHeading: `Already have it?`,
        localBody: `The launcher finds an engine once its editor has run. You can also look for engines now or add an engine's folder yourself.`,
      },
      addLocal: `Add an engine folder…`,
      addLocalDone: `{{name}} added`,
      addLocalNotEngine: `That folder isn't an Unreal Engine build. Choose the folder that contains Engine.`,
      addLocalDuplicate: `That engine is already in your list`,
      addLocalFailed: `Couldn't add that engine. Try again.`,
      moreActionsAria: `More tool actions`,
      sectionTools: `More tools`,
      sectionServices: `Services`,
      sectionToolsAndServices: `More tools and services`,
      getStarted: {
        uefnDescription: `Every day, millions of players come to Fortnite to access an ever-growing library of games from indie developers and professional studios, spanning action, survival, social roleplay, horror, and more. Start building yours today!`,
        ueDescription: `From design visualizations and cinematic experiences to high-quality games across PC, console, mobile, VR, and AR, Unreal Engine gives you everything you need to start, ship, grow, and stand out from the crowd.`,
        getUefn: `Get Unreal Editor for Fortnite`,
        installUefn: `Install Unreal Editor for Fortnite`,
        learnUefn: `Learn about UEFN`,
        installUe: `Install Unreal Engine`,
        learnUe: `Learn about UE`,
      },
      eula: {
        heading: `{{title}} license agreement`,
        intro: `To install {{title}}, review and accept its end user license agreement.`,
        placeholder: `By continuing, you accept the end user license agreement for this product.`,
        acceptLicense: `Accept`,
        refuse: `Refuse`,
        acceptingLicense: `Accepting…`,
      },
      uninstallGuard: {
        title: `Uninstall Unreal Engine {{version}}?`,
        bodyPlain: `This removes Unreal Engine {{version}} from your machine. You can reinstall it anytime.`,
        body: `{count, plural, one {# local project depends on Unreal Engine {version}. Uninstalling means it can't be opened until you reinstall.} other {# local projects depend on Unreal Engine {version}. Uninstalling means they can't be opened until you reinstall.}}`,
        cancel: `Cancel`,
        confirm: `Uninstall`,
      },
      search: `Search tools`,
      searchClearAria: `Clear search`,
      table: {
        name: `Name`,
        changelist: `Changelist`,
        description: `Description`,
        status: `Status`,
        size: `Size`,
        usedInProjects: `Used in projects`,
        category: `Category`,
        actionsAria: `Actions`,
        columnsMenuAria: `Choose columns`,
      },
      filterAndSort: `Filter and sort`,
      toggleFilterAndSortAria: `Toggle filter and sort`,
      controlValueAria: `{{control}}: {{value}}`,
      sort: {
        recent: `Recently launched`,
        nameAsc: `Name A-Z`,
        versionNewest: `Version (newest)`,
        versionOldest: `Version (oldest)`,
        size: `Install size`,
        nameDesc: `Name Z-A`,
        sizeSmallest: `Install size (smallest)`,
        changelistNewest: `Changelist (newest)`,
        changelistOldest: `Changelist (oldest)`,
        usageMost: `Most used in projects`,
        usageLeast: `Least used in projects`,
      },
      categories: {
        dropdownAria: `Category`,
        all: `All tools`,
        gameDevelopment: `Game development`,
        contentCreation: `Content creation`,
        onlineServices: `Online services`,
        publishing: `Publishing`,
        addedFromDisk: `Installed separately`,
      },
      filters: {
        label: `Filters`,
        toggleAria: `Toggle filters`,
        panelAria: `Engine filters`,
        clear: `Clear`,
        closeAria: `Close`,
        groupStatus: `Status`,
        groupVersion: `Version`,
      },
      empty: `No tools match your filters.`,
    },
    tools: {
      tagline: {
        twinmotion: `Fast, easy real-time 3D visualization`,
        realityscan: `A leading solution for advanced photogrammetry`,
        uefnBuild: `Everything you need to build your next game in Fortnite`,
      },
      fallbackTitle: `Epic tool`,
    },
    news: {
      title: `News`,
      featuredLabel: `Featured`,
      readMore: `Read more`,
      empty: `No stories match your filters.`,
      categories: {
        all: `All`,
        news: `News`,
        events: `Events`,
        community: `Community`,
        spotlights: `Spotlights`,
        techBlogs: `Tech blogs`,
        interviews: `Interviews`,
        learning: `Learning`,
      },
      useTags: {
        architecture: `Architecture`,
        automotiveTransportation: `Automotive and transportation`,
        animation: `Animation`,
        broadcastLiveEvents: `Broadcast and live events`,
        filmTelevision: `Film and television`,
        games: `Games`,
        simulation: `Simulation`,
        moreUses: `More uses`,
      },
      categorySelect: { label: `Category` },
      tagSelect: {
        label: `Filter by tag`,
        searchPlaceholder: `Search tags`,
        empty: `No tags found`,
      },
      pagination: { prevAria: `Previous page`, nextAria: `Next page`, pageAria: `Page {{page}}` },
      tags: {
        news: `News`,
        event: `Event`,
        community: `Community`,
        spotlight: `Spotlight`,
        techBlog: `Tech Blog`,
        interview: `Interview`,
        learning: `Learning`,
      },
    },
    learn: {
      title: `Learn`,
      samples: {
        eyebrow: `The perfect starting point for every developer`,
        heading: `Find sample projects from Epic Games`,
        description: `Explore sample games, showcases, and educator resources from Epic Games. Learn from them, reference them, or kickstart your own project.`,
        action: `Find samples on Fab`,
      },
      externalAria: `{{name}} (opens in your browser)`,
    },
    projects: {
      title: `Projects`,
      allTitle: `All projects`,
      search: `Search projects`,
      searchClearAria: `Clear search`,
      count: `{count, plural, one {# project} other {# projects}}`,
      footprint: `{count, plural, one {# project · {size}} other {# projects · {size}}}`,
      emptyState: {
        title: `No projects yet`,
        message: `Start something new, or show the launcher where your projects live.`,
        createTitle: `Create a project`,
        createDescription: `Start a new project in {{engine}}.`,
        createInstallDescription: `Install Unreal Engine to start your first project.`,
        createPendingDescription: `Start a new project in Unreal Engine.`,
        createAction: `Create project`,
        islandTitle: `Create an island`,
        islandDescription: `Build your own game in Fortnite with Unreal Editor for Fortnite.`,
        islandInstallDescription: `Install Unreal Editor for Fortnite to build your first island.`,
        islandOpen: `Open UEFN`,
        toolsTitle: `Install a tool to start creating`,
        toolsDescription: `Get Unreal Engine to make your first project, or Unreal Editor for Fortnite to build Fortnite islands.`,
        goToTools: `Go to Tools`,
        addTitle: `Add an existing project`,
      },
      loading: `Loading projects…`,
      version: `UE {{version}}`,
      versionUnknown: `Unknown version`,
      lastOpened: `Last opened {{date}}`,
      opened: `Opened {{relative}}`,
      opening: `Opening…`,
      openAria: `Open {{name}}`,
      pinnedTitle: `Pinned`,
      creatorPortal: `Manage projects in Fortnite Creator Portal`,
      pagination: { prevAria: `Previous page`, nextAria: `Next page`, pageAria: `Page {{page}}` },
      sort: {
        recent: `Last opened (newest)`,
        nameAsc: `Name A-Z`,
        versionNewest: `Version (newest)`,
        versionOldest: `Version (oldest)`,
        oldest: `Last opened (oldest)`,
        nameDesc: `Name Z-A`,
        sizeLargest: `Size (largest)`,
        sizeSmallest: `Size (smallest)`,
        visibilityAsc: `Visibility (listed first)`,
        visibilityDesc: `Visibility (unpublished first)`,
        statusAsc: `Status (draft first)`,
        statusDesc: `Status (up to date first)`,
      },
      kind: { ue: `Unreal Engine`, uefn: `Unreal Editor for Fortnite` },
      uefn: {
        visibility: { listed: `Listed`, unlisted: `Unlisted`, unpublished: `Unpublished` },
        latestState: {
          draft: `Draft`,
          inReview: `In review`,
          approved: `Approved (awaiting push)`,
          failed: `Failed`,
          upToDate: `Up to date`,
        },
        notInstalled: `Install Unreal Editor for Fortnite to open this island.`,
        incomplete: `Finish installing Unreal Editor for Fortnite to open this island.`,
        alreadyRunning: `Unreal Editor for Fortnite is already running. Open this island from its project browser, or close the editor and try again.`,
        busy: `Unreal Editor for Fortnite can't open islands while it or Fortnite is installing, updating or being repaired. Try again when that finishes.`,
        updateRequired: `Update Unreal Editor for Fortnite to open this island.`,
      },
      filters: {
        groupVisibility: `Visibility`,
        groupLatestState: `Latest state`,
        groupEnginesAndTools: `Created with`,
        groupVersion: `Engine version`,
      },
      card: {
        open: `Open`,
        openIn: `Open in {{tool}}`,
        pin: `Pin to top`,
        unpin: `Unpin from top`,
        rename: `Rename`,
        showInFolder: `Show in folder`,
        clone: `Clone`,
        showDetails: `Show details`,
        removeFromList: `Remove from list`,
        optionsAria: `More options for {{name}}`,
      },
      rename: {
        title: `Rename project`,
        fieldLabel: `Project name`,
        hint: `This changes the name shown in the launcher. Files on disk are not renamed.`,
        cancel: `Cancel`,
        confirm: `Rename`,
      },
      details: {
        installLocation: `Path`,
        lastOpened: `Last opened`,
        kind: `Created with`,
        visibility: `Visibility`,
        latestState: `Latest state`,
        version: `Engine version`,
        fortniteVersion: `Fortnite version`,
      },
      table: {
        thumbnailAria: `Thumbnail`,
        name: `Project name`,
        pinnedAria: `Pinned`,
        description: `Description`,
        createdWith: `Created with`,
        createdWithUe: `Unreal Engine {{version}}`,
        lastOpened: `Last opened`,
        size: `Size`,
        visibility: `Visibility`,
        status: `Status`,
        openAria: `Open project`,
        moreAria: `More options`,
        columnsMenuAria: `Choose columns`,
        ariaLabel: `Projects`,
        statusLabels: {
          draft: `Draft`,
          inReview: `In review`,
          approved: `Approved`,
          failed: `Failed`,
          upToDate: `Up to date`,
        },
      },
      launchFailed: `Could not open this project.`,
      engineNeedsRepair: `Unreal Engine {{version}} is missing files. Repair it from Engines to open this project.`,
      revealFailed: `Could not open this folder.`,
      engineUnknown: `This project's Unreal Engine version is unknown. Use Open with… to pick an installed engine.`,
      engineNotInstalled: `This project needs Unreal Engine {{version}}, which isn't installed.`,
      notInstalled: `Not installed`,
      installEngine: `Install UE {{version}}`,
      installEngineAria: `Install Unreal Engine {{version}} for {{name}}`,
      installingEngine: `Installing…`,
      openWith: {
        button: `Open with…`,
        aria: `Open {{name}} with an installed engine`,
        title: `Open {{name}} with…`,
        body: `This project's Unreal Engine version is unknown. Choose an installed engine to open it with this time.`,
        listLabel: `Installed engines`,
        engine: `Unreal Engine {{version}}`,
        custom: `Source or custom build`,
        installHint: `You can install any other Unreal Engine version from the Tools tab.`,
        empty: `No Unreal Engine is installed on this computer.`,
        goToTools: `Go to Tools`,
        loadFailed: `Couldn't list the engines installed on this computer.`,
        open: `Open`,
        cancel: `Cancel`,
      },
      add: {
        button: `Add project`,
        menuItem: `Add a project folder…`,
        hint: `Pick a project folder, or a folder that contains your projects.`,
        added: `{count, plural, one {Added # project} other {Added # projects}}`,
        alreadyAdded: `That folder is already in your list`,
        noProjects: `No Unreal Engine or UEFN projects found in that folder`,
        failed: `Couldn't add that folder. Try again.`,
      },
      folders: {
        moreActionsAria: `More project actions`,
        manage: `Manage project folders`,
        title: `Project folders`,
        description: `Besides the usual locations, the launcher looks for projects in these folders.`,
        loading: `Loading folders…`,
        empty: `No folders added yet.`,
        remove: `Remove`,
        removeAria: `Remove {{path}}`,
        add: `Add folder`,
        close: `Close`,
        removeFailed: `Couldn't remove that folder. Try again.`,
      },
    },
    components: {
      core: `Core components`,
      "starter-content": `Starter content`,
      templates: `Templates and feature packs`,
      "engine-source": `Engine source`,
      "debug-symbols": `Editor symbols for debugging`,
      metahuman: `MetaHuman Creator core data`,
    },
    platforms: {
      Windows: `Windows`,
      Android: `Android`,
      iOS: `iOS`,
      Linux: `Linux`,
      LinuxArm64: `Linux Arm64`,
      macOS: `macOS`,
      tvOS: `tvOS`,
      visionOS: `visionOS`,
      Win32: `Win32`,
      WinArm64: `Windows Arm64`,
    },
    pdp: {
      mediaAria: `{{name}} media gallery`,
      mediaThumbAria: `Show media {{index}}`,
      modifyComponents: `Modify components`,
      modifyComponentsApply: `Modify`,
      channel: { stable: `Stable`, archived: `Archived` },
      breakWarning: `Removing this may break existing projects`,
    },
    description: {
      unrealEngine: `The world's most open and advanced real-time creation tool`,
      metahuman: `A complete framework for high-fidelity digital humans`,
      realityscanMobileOnTheGo: `Your pocket app for photogrammetry on the go`,
      lore: `Next-generation open source version control`,
      eos: `An open and modular set of services for game development`,
      kws: `Tools to help developers manage young audiences at scale`,
      publishEgs: `Self-service publishing tools for distributing PC games`,
      epicDeveloperPortalManage: `Everything you need to manage your organization and products`,
      easyAntiCheat: `The industry-leading anti-cheat service for multiplayer games`,
    },
    moduleDescriptions: {
      __ue_core: `Required components needed for the installation.`,
      editor_symbols: `Includes symbols to allow debugging C++ projects in the editor.`,
      engine_source: `Install Engine source .cpp files to make browsing/debugging code easier, cannot be modified and rebuilt.`,
      metahuman_content: `Core data needed by the MetaHuman Creator plugin.`,
      platform_Android: `Includes Binaries for Android.`,
      platform_IOS: `Includes binaries for iOS.`,
      platform_TVOS: `Includes binaries for tvOS. Requires iOS target platform module.`,
      platform_VOS: `Includes binaries for visionOS. Requires iOS target platform module.`,
      platform_WinARM64: `Includes binaries for Windows ARM64.`,
      starter_content: `Includes high quality assets that can be added to new projects.`,
      templates: `Install templates and feature packs that can be used as a starting point for new projects.`,
    },
    module: {
      categoryComponent: `Component`,
      categoryTargetPlatform: `Target platform`,
      descriptionMissing: `No description for this module yet.`,
      filterAll: `All`,
      filterAria: `Filter modules by install state`,
      filterInstalled: `Installed`,
      filterNotInstalled: `Not installed`,
      removeWarning: `May break projects`,
      requires: `Requires {{modules}}`,
    },
    plugin: {
      categoryIncluded: `Included plugin`,
      categoryFab: `From Fab`,
      descriptionFab: `Find assets that work in your project and drag them straight into your scene.`,
      descriptionQuixelBridge: `Bring Megascans assets into your project without leaving the editor.`,
      hintInstall: `Choose what plugins to install with this version. You can install or remove plugins later.`,
      hintManage: `Installing or removing a plugin starts right away, separately from your module changes.`,
      installedCount: `{{installed}} of {{total}} installed`,
      getMore: `Get more plugins`,
      emptyInstall: `No plugins come with this engine version.`,
      emptyManage: `No plugins are installed in this engine version.`,
      noMatch: `No plugins match “{{query}}”.`,
      searchLabel: `Search plugins`,
      stateInstalled: `Installed`,
      stateInstalling: `Installing`,
      stateIncomplete: `Partly installed`,
      stateNotInstalled: `Not installed`,
      stateUpdating: `Updating`,
      updateTooltip: `Update available. Click to update.`,
      updateAria: `Update {{plugin}}`,
      remove: `Remove`,
      removeAria: `Remove {{plugin}}`,
    },
  },
  Pe = {
    releaseHeading: `<version>Version {{version}}</version><date>{{date}}</date>`,
    category: { update: `Update`, fix: `Bug fix` },
    doNotShowAgain: `Don't show again`,
    close: `Close`,
    feedback: { link: `Report a bug, request a feature, or share a thought` },
    empty: `No release notes to show yet.`,
    showOnStartup: `Show what's new after updates`,
    releaseNotes: `Release notes`,
    versionRail: `Versions`,
  },
  Fe = /\{\s*[A-Za-z_]\w*\s*,\s*plural\s*,/,
  Ie = /^\s*\{\s*([A-Za-z_]\w*)\s*,\s*plural\s*,/,
  L = /=\d+|zero|one|two|few|many|other/y,
  R = /\{\s*([A-Za-z_]\w*)\s*(?:,\s*number\s*)?\}/y,
  z = 1e3,
  Le = /^(.*)_(zero|one|two|few|many|other)$/;
function Re(e) {
  return typeof e == `string` && Fe.test(e);
}
function B(e, t) {
  for (; t < e.length && /\s/.test(e[t]); ) t++;
  return t;
}
function ze(e, t) {
  let n = ``,
    r = t;
  for (; r < e.length; ) {
    let t = e[r];
    if (t === `'`) {
      let t = e[r + 1];
      if (t === `'`) (n += `'`), (r += 2);
      else if (t !== void 0 && `{}#`.includes(t)) {
        for (r++; r < e.length && (e[r] !== `'` || e[r + 1] === `'`); )
          (n += e[r]), (r += e[r] === `'` ? 2 : 1);
        if (r >= e.length) return null;
        r++;
      } else (n += `'`), r++;
    } else if (t === `#`) (n += `{{count}}`), r++;
    else if (t === `{`) {
      R.lastIndex = r;
      let t = R.exec(e);
      if (!t) return null;
      (n += `{{${t[1]}}}`), (r = R.lastIndex);
    } else if (t === `}`) return { text: n, end: r + 1 };
    else (n += t), r++;
  }
  return null;
}
function Be(e) {
  let t = Ie.exec(e);
  if (!t || t[1] !== `count`) return null;
  let n = {},
    r = t[0].length;
  for (; (r = B(e, r)), e[r] !== `}`; ) {
    L.lastIndex = r;
    let t = L.exec(e);
    if (!t || ((r = B(e, L.lastIndex)), e[r] !== `{`)) return null;
    let i = ze(e, r + 1);
    if (!i) return null;
    (n[t[0]] = i.text), (r = i.end);
  }
  return B(e, r + 1) !== e.length || n.other === void 0 ? null : n;
}
var Ve = new Map();
function He(e) {
  let t = Ve.get(e);
  if (t) return t;
  let n = null;
  try {
    n = new Intl.PluralRules(e);
  } catch {}
  let r = n?.resolvedOptions().pluralCategories ?? [`other`],
    i = new Map();
  for (let e = 0; n && e <= z; e++) {
    let t = n.select(e);
    i.set(t, (i.get(t) ?? 0) + 1);
  }
  let a = {
    categories: r,
    exactCategory: (e) => {
      if (e === 0 && !r.includes(`zero`)) return `zero`;
      if (!n || e > z) return null;
      let t = n.select(e);
      return i.get(t) === 1 ? t : null;
    },
  };
  return Ve.set(e, a), a;
}
function Ue(e, t, n) {
  let r = He(e),
    i = [],
    a = t === void 0 ? null : Be(t);
  if (a) {
    let e = {};
    for (let t of r.categories) e[t] = a[t] ?? a.other;
    for (let [t, n] of Object.entries(a)) {
      if (!t.startsWith(`=`)) continue;
      let a = r.exactCategory(Number(t.slice(1)));
      a ? (e[a] = n) : i.push(t);
    }
    return { forms: e, problems: i };
  }
  t !== void 0 && i.push(`unreadable`);
  let o = { ...n };
  if (n.other !== void 0) for (let e of r.categories) o[e] ??= n.other;
  return { forms: o, problems: i };
}
function We(e, t) {
  let n = {},
    r = new Map(),
    i = (e) => {
      let t = r.get(e);
      if (t) return t;
      let n = { suffixes: {} };
      return r.set(e, n), n;
    };
  for (let [e, r] of t) {
    if (Re(r)) {
      i(e).icu = r;
      continue;
    }
    let t = typeof r == `string` ? Le.exec(e) : null;
    t ? (i(t[1]).suffixes[t[2]] = r) : (n[e] = r);
  }
  let a = [];
  for (let [t, { icu: i, suffixes: o }] of r) {
    let r = Ue(e, i, o);
    for (let [e, i] of Object.entries(r.forms)) n[`${t}_${e}`] = i;
    for (let e of r.problems) a.push({ base: t, problem: e });
  }
  return { out: n, problems: a };
}
function Ge(e, t, n = ``, r = []) {
  let i = {},
    a = [];
  for (let [o, s] of Object.entries(t))
    typeof s == `object` && s && !Array.isArray(s)
      ? (i[o] = Ge(e, s, `${n}${o}.`, r).catalog)
      : a.push([o, s]);
  let o = We(e, a);
  for (let { base: e, problem: t } of o.problems)
    r.push(t === `unreadable` ? `${n}${e}` : `${n}${e} ${t}`);
  return { catalog: { ...i, ...o.out }, problems: r };
}
function Ke(e, t, n) {
  let { catalog: r, problems: i } = Ge(e, n);
  return (
    i.length > 0 &&
      a(`warn`, `I18n.PluralUnreadable`, `unusable plural strings or branches in ${e}/${t}`, {
        count: i.length,
        context: { locale: e, namespace: t, keys: i.join(`,`) },
      }),
    r
  );
}
var qe = [],
  Je = `common`,
  Ye = {
    en: Object.fromEntries(
      Object.entries({
        app: de,
        auth: fe,
        common: pe,
        controller: me,
        controllerButtons: he,
        controllerImport: ge,
        controllerPane: _e,
        downloads: ve,
        errors: ye,
        eula: be,
        externalLibrary: xe,
        fab: Se,
        feedback: Ce,
        ftue: we,
        games: Te,
        importScan: Ee,
        library: De,
        partner: Oe,
        settings: ke,
        social: Ae,
        tagSynonyms: je,
        uePdp: Me,
        unrealEngine: Ne,
        whatsNew: Pe,
      }).map(([e, t]) => [e, Ke(`en`, e, t)]),
    ),
  },
  Xe = [
    `app`,
    `auth`,
    `common`,
    `controller`,
    `controllerButtons`,
    `controllerImport`,
    `controllerPane`,
    `downloads`,
    `errors`,
    `eula`,
    `externalLibrary`,
    `fab`,
    `feedback`,
    `ftue`,
    `games`,
    `importScan`,
    `library`,
    `partner`,
    `settings`,
    `social`,
    `tagSynonyms`,
    `uePdp`,
    `unrealEngine`,
    `whatsNew`,
  ],
  V =
    `ar.bg.cs.da.de.en.es.es-MX.fi.fil.fr.hi.hu.id.it.ja.ko.ms.nl.no.pl.pt.pt-BR.ro.ru.sv.th.tr.uk.vi.zh-CN.zh-Hant`.split(
      `.`,
    );
function Ze(e) {
  return V.includes(e);
}
var Qe = V.filter((e) => qe.includes(e));
function $e(e) {
  return !Qe.includes(e);
}
var et = V.filter($e),
  tt = {
    ar: `rtl`,
    bg: `ltr`,
    cs: `ltr`,
    da: `ltr`,
    de: `ltr`,
    en: `ltr`,
    es: `ltr`,
    "es-MX": `ltr`,
    fi: `ltr`,
    fil: `ltr`,
    fr: `ltr`,
    hi: `ltr`,
    hu: `ltr`,
    id: `ltr`,
    it: `ltr`,
    ja: `ltr`,
    ko: `ltr`,
    ms: `ltr`,
    nl: `ltr`,
    no: `ltr`,
    pl: `ltr`,
    pt: `ltr`,
    "pt-BR": `ltr`,
    ro: `ltr`,
    ru: `ltr`,
    sv: `ltr`,
    th: `ltr`,
    tr: `ltr`,
    uk: `ltr`,
    vi: `ltr`,
    "zh-CN": `ltr`,
    "zh-Hant": `ltr`,
  };
V.filter((e) => tt[e] === `rtl`);
function nt(e) {
  let t = G(e);
  return t ? tt[t] : `ltr`;
}
function rt() {
  return typeof document > `u` ? null : document.documentElement.dir === `rtl` ? `rtl` : `ltr`;
}
var H = `debug.forceDirection`;
function it() {
  try {
    let e = localStorage.getItem(H);
    return e === `rtl` || e === `ltr` ? e : null;
  } catch {
    return null;
  }
}
function at(e) {
  try {
    e === null ? localStorage.removeItem(H) : localStorage.setItem(H, e);
  } catch {}
}
function U(e) {
  return it() ?? nt(e);
}
function W(e) {
  let t = U(e);
  if (typeof document > `u`) return t;
  let n = document.documentElement,
    r = G(e) ?? `en`;
  return n.lang !== r && (n.lang = r), n.dir !== t && (n.dir = t), t;
}
var ot = {
    ar: `العربية`,
    bg: `Български`,
    cs: `Čeština`,
    da: `Dansk`,
    de: `Deutsch`,
    en: `English`,
    es: `Español - España`,
    "es-MX": `Español - Latinoamérica`,
    fi: `Suomi`,
    fil: `Filipino`,
    fr: `Français`,
    hi: `हिन्दी`,
    hu: `Magyar`,
    id: `Bahasa Indonesia`,
    it: `Italiano`,
    ja: `日本語`,
    ko: `한국어`,
    ms: `Bahasa Melayu`,
    nl: `Nederlands`,
    no: `Norsk bokmål`,
    pl: `Polski`,
    pt: `Português - Portugal`,
    "pt-BR": `Português - Brasil`,
    ro: `Română`,
    ru: `Русский`,
    sv: `Svenska`,
    th: `ไทย`,
    tr: `Türkçe`,
    uk: `Українська`,
    vi: `Tiếng Việt`,
    "zh-CN": `简体中文`,
    "zh-Hant": `繁體中文`,
  },
  st = `i18n.lastApplied`,
  ct = Object.assign({
    "./locales/ar/app.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/auth.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/common.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/controller.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/controllerButtons.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/controllerImport.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/controllerPane.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/downloads.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/errors.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/eula.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/externalLibrary.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/fab.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/feedback.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/ftue.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/games.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/importScan.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/installer.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/library.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/macos.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/partner.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/settings.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/social.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/system.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/tagSynonyms.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/uePdp.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/unrealEngine.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/ar/whatsNew.json": () =>
      s(
        () => import(`./locale-ar.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([0, 1]),
      ),
    "./locales/bg/app.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/auth.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/common.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/controller.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/controllerButtons.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/controllerImport.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/controllerPane.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/downloads.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/errors.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/eula.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/externalLibrary.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/fab.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/feedback.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/ftue.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/games.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/importScan.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/installer.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/library.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/macos.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/partner.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/settings.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/social.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/system.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/tagSynonyms.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/uePdp.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/unrealEngine.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/bg/whatsNew.json": () =>
      s(
        () => import(`./locale-bg.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([2, 1]),
      ),
    "./locales/cs/app.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/auth.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/common.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/controller.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/controllerButtons.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/controllerImport.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/controllerPane.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/downloads.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/errors.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/eula.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/externalLibrary.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/fab.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/feedback.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/ftue.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/games.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/importScan.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/installer.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/library.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/macos.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/partner.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/settings.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/social.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/system.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/tagSynonyms.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/uePdp.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/unrealEngine.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/cs/whatsNew.json": () =>
      s(
        () => import(`./locale-cs.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([3, 1]),
      ),
    "./locales/da/app.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/auth.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/common.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/controller.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/controllerButtons.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/controllerImport.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/controllerPane.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/downloads.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/errors.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/eula.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/externalLibrary.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/fab.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/feedback.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/ftue.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/games.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/importScan.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/installer.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/library.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/macos.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/partner.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/settings.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/social.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/system.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/tagSynonyms.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/uePdp.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/unrealEngine.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/da/whatsNew.json": () =>
      s(
        () => import(`./locale-da.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([4, 1]),
      ),
    "./locales/de/app.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/auth.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/common.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/controller.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/controllerButtons.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/controllerImport.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/controllerPane.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/downloads.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/errors.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/eula.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/externalLibrary.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/fab.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/feedback.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/ftue.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/games.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/importScan.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/installer.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/library.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/macos.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/partner.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/settings.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/social.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/system.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/tagSynonyms.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/uePdp.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/unrealEngine.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/de/whatsNew.json": () =>
      s(
        () => import(`./locale-de.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([5, 1]),
      ),
    "./locales/es/app.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/auth.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/common.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/controller.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/controllerButtons.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/controllerImport.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/controllerPane.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/downloads.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/errors.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/eula.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/externalLibrary.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/fab.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/feedback.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/ftue.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/games.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/importScan.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/installer.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/library.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/macos.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/partner.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/settings.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/social.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/system.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/tagSynonyms.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/uePdp.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/unrealEngine.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es/whatsNew.json": () =>
      s(
        () => import(`./locale-es.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([6, 1]),
      ),
    "./locales/es-MX/app.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/auth.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/common.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/controller.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/controllerButtons.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/controllerImport.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/controllerPane.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/downloads.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/errors.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/eula.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/externalLibrary.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/fab.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/feedback.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/ftue.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/games.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/importScan.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/installer.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/library.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/macos.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/partner.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/settings.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/social.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/system.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/tagSynonyms.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/uePdp.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/unrealEngine.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/es-MX/whatsNew.json": () =>
      s(
        () => import(`./locale-es-MX.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([7, 1]),
      ),
    "./locales/fi/app.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/auth.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/common.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/controller.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/controllerButtons.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/controllerImport.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/controllerPane.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/downloads.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/errors.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/eula.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/externalLibrary.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/fab.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/feedback.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/ftue.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/games.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/importScan.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/installer.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/library.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/macos.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/partner.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/settings.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/social.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/system.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/tagSynonyms.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/uePdp.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/unrealEngine.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fi/whatsNew.json": () =>
      s(
        () => import(`./locale-fi.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([8, 1]),
      ),
    "./locales/fil/app.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/auth.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/common.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/controller.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/controllerButtons.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/controllerImport.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/controllerPane.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/downloads.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/errors.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/eula.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/externalLibrary.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/fab.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/feedback.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/ftue.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/games.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/importScan.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/installer.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/library.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/macos.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/partner.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/settings.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/social.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/system.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/tagSynonyms.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/uePdp.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/unrealEngine.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fil/whatsNew.json": () =>
      s(
        () => import(`./locale-fil.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([9, 1]),
      ),
    "./locales/fr/app.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/auth.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/common.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/controller.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/controllerButtons.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/controllerImport.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/controllerPane.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/downloads.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/errors.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/eula.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/externalLibrary.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/fab.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/feedback.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/ftue.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/games.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/importScan.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/installer.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/library.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/macos.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/partner.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/settings.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/social.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/system.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/tagSynonyms.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/uePdp.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/unrealEngine.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/fr/whatsNew.json": () =>
      s(
        () => import(`./locale-fr.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([10, 1]),
      ),
    "./locales/hi/app.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/auth.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/common.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/controller.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/controllerButtons.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/controllerImport.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/controllerPane.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/downloads.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/errors.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/eula.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/externalLibrary.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/fab.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/feedback.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/ftue.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/games.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/importScan.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/installer.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/library.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/macos.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/partner.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/settings.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/social.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/system.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/tagSynonyms.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/uePdp.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/unrealEngine.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hi/whatsNew.json": () =>
      s(
        () => import(`./locale-hi.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([11, 1]),
      ),
    "./locales/hu/app.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/auth.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/common.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/controller.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/controllerButtons.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/controllerImport.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/controllerPane.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/downloads.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/errors.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/eula.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/externalLibrary.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/fab.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/feedback.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/ftue.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/games.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/importScan.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/installer.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/library.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/macos.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/partner.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/settings.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/social.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/system.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/tagSynonyms.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/uePdp.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/unrealEngine.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/hu/whatsNew.json": () =>
      s(
        () => import(`./locale-hu.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([12, 1]),
      ),
    "./locales/id/app.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/auth.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/common.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/controller.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/controllerButtons.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/controllerImport.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/controllerPane.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/downloads.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/errors.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/eula.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/externalLibrary.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/fab.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/feedback.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/ftue.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/games.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/importScan.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/installer.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/library.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/macos.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/partner.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/settings.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/social.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/system.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/tagSynonyms.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/uePdp.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/unrealEngine.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/id/whatsNew.json": () =>
      s(
        () => import(`./locale-id.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([13, 1]),
      ),
    "./locales/it/app.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/auth.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/common.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/controller.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/controllerButtons.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/controllerImport.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/controllerPane.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/downloads.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/errors.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/eula.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/externalLibrary.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/fab.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/feedback.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/ftue.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/games.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/importScan.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/installer.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/library.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/macos.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/partner.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/settings.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/social.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/system.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/tagSynonyms.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/uePdp.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/unrealEngine.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/it/whatsNew.json": () =>
      s(
        () => import(`./locale-it.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([14, 1]),
      ),
    "./locales/ja/app.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/auth.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/common.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/controller.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/controllerButtons.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/controllerImport.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/controllerPane.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/downloads.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/errors.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/eula.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/externalLibrary.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/fab.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/feedback.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/ftue.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/games.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/importScan.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/installer.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/library.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/macos.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/partner.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/settings.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/social.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/system.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/tagSynonyms.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/uePdp.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/unrealEngine.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ja/whatsNew.json": () =>
      s(
        () => import(`./locale-ja.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([15, 1]),
      ),
    "./locales/ko/app.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/auth.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/common.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/controller.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/controllerButtons.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/controllerImport.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/controllerPane.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/downloads.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/errors.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/eula.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/externalLibrary.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/fab.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/feedback.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/ftue.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/games.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/importScan.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/installer.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/library.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/macos.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/partner.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/settings.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/social.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/system.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/tagSynonyms.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/uePdp.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/unrealEngine.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ko/whatsNew.json": () =>
      s(
        () => import(`./locale-ko.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([16, 1]),
      ),
    "./locales/ms/app.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/auth.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/common.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/controller.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/controllerButtons.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/controllerImport.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/controllerPane.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/downloads.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/errors.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/eula.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/externalLibrary.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/fab.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/feedback.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/ftue.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/games.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/importScan.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/installer.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/library.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/macos.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/partner.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/settings.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/social.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/system.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/tagSynonyms.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/uePdp.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/unrealEngine.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/ms/whatsNew.json": () =>
      s(
        () => import(`./locale-ms.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([17, 1]),
      ),
    "./locales/nl/app.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/auth.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/common.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/controller.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/controllerButtons.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/controllerImport.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/controllerPane.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/downloads.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/errors.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/eula.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/externalLibrary.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/fab.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/feedback.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/ftue.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/games.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/importScan.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/installer.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/library.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/macos.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/partner.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/settings.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/social.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/system.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/tagSynonyms.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/uePdp.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/unrealEngine.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/nl/whatsNew.json": () =>
      s(
        () => import(`./locale-nl.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([18, 1]),
      ),
    "./locales/no/app.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/auth.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/common.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/controller.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/controllerButtons.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/controllerImport.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/controllerPane.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/downloads.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/errors.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/eula.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/externalLibrary.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/fab.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/feedback.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/ftue.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/games.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/importScan.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/installer.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/library.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/macos.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/partner.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/settings.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/social.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/system.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/tagSynonyms.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/uePdp.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/unrealEngine.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/no/whatsNew.json": () =>
      s(
        () => import(`./locale-no.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([19, 1]),
      ),
    "./locales/pl/app.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/auth.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/common.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/controller.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/controllerButtons.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/controllerImport.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/controllerPane.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/downloads.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/errors.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/eula.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/externalLibrary.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/fab.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/feedback.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/ftue.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/games.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/importScan.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/installer.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/library.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/macos.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/partner.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/settings.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/social.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/system.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/tagSynonyms.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/uePdp.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/unrealEngine.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pl/whatsNew.json": () =>
      s(
        () => import(`./locale-pl.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([20, 1]),
      ),
    "./locales/pt/app.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/auth.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/common.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/controller.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/controllerButtons.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/controllerImport.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/controllerPane.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/downloads.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/errors.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/eula.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/externalLibrary.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/fab.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/feedback.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/ftue.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/games.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/importScan.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/installer.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/library.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/macos.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/partner.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/settings.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/social.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/system.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/tagSynonyms.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/uePdp.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/unrealEngine.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt/whatsNew.json": () =>
      s(
        () => import(`./locale-pt.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([21, 1]),
      ),
    "./locales/pt-BR/app.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/auth.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/common.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/controller.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/controllerButtons.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/controllerImport.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/controllerPane.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/downloads.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/errors.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/eula.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/externalLibrary.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/fab.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/feedback.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/ftue.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/games.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/importScan.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/installer.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/library.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/macos.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/partner.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/settings.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/social.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/system.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/tagSynonyms.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/uePdp.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/unrealEngine.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/pt-BR/whatsNew.json": () =>
      s(
        () => import(`./locale-pt-BR.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([22, 1]),
      ),
    "./locales/ro/app.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/auth.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/common.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/controller.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/controllerButtons.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/controllerImport.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/controllerPane.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/downloads.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/errors.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/eula.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/externalLibrary.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/fab.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/feedback.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/ftue.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/games.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/importScan.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/installer.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/library.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/macos.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/partner.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/settings.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/social.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/system.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/tagSynonyms.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/uePdp.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/unrealEngine.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ro/whatsNew.json": () =>
      s(
        () => import(`./locale-ro.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([23, 1]),
      ),
    "./locales/ru/app.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/auth.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/common.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/controller.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/controllerButtons.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/controllerImport.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/controllerPane.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/downloads.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/errors.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/eula.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/externalLibrary.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/fab.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/feedback.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/ftue.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/games.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/importScan.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/installer.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/library.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/macos.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/partner.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/settings.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/social.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/system.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/tagSynonyms.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/uePdp.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/unrealEngine.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/ru/whatsNew.json": () =>
      s(
        () => import(`./locale-ru.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([24, 1]),
      ),
    "./locales/sv/app.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/auth.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/common.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/controller.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/controllerButtons.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/controllerImport.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/controllerPane.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/downloads.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/errors.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/eula.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/externalLibrary.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/fab.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/feedback.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/ftue.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/games.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/importScan.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/installer.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/library.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/macos.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/partner.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/settings.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/social.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/system.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/tagSynonyms.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/uePdp.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/unrealEngine.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/sv/whatsNew.json": () =>
      s(
        () => import(`./locale-sv.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([25, 1]),
      ),
    "./locales/th/app.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/auth.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/common.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/controller.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/controllerButtons.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/controllerImport.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/controllerPane.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/downloads.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/errors.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/eula.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/externalLibrary.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/fab.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/feedback.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/ftue.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/games.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/importScan.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/installer.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/library.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/macos.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/partner.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/settings.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/social.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/system.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/tagSynonyms.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/uePdp.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/unrealEngine.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/th/whatsNew.json": () =>
      s(
        () => import(`./locale-th.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([26, 1]),
      ),
    "./locales/tr/app.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/auth.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/common.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/controller.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/controllerButtons.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/controllerImport.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/controllerPane.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/downloads.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/errors.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/eula.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/externalLibrary.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/fab.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/feedback.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/ftue.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/games.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/importScan.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/installer.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/library.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/macos.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/partner.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/settings.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/social.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/system.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/tagSynonyms.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/uePdp.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/unrealEngine.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/tr/whatsNew.json": () =>
      s(
        () => import(`./locale-tr.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([27, 1]),
      ),
    "./locales/uk/app.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/auth.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/common.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/controller.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/controllerButtons.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/controllerImport.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/controllerPane.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/downloads.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/errors.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/eula.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/externalLibrary.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/fab.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/feedback.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/ftue.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/games.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/importScan.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/installer.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/library.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/macos.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/partner.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/settings.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/social.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/system.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/tagSynonyms.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/uePdp.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/unrealEngine.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/uk/whatsNew.json": () =>
      s(
        () => import(`./locale-uk.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([28, 1]),
      ),
    "./locales/vi/app.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/auth.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/common.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/controller.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/controllerButtons.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/controllerImport.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/controllerPane.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/downloads.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/errors.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/eula.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/externalLibrary.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/fab.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/feedback.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/ftue.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/games.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/importScan.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/installer.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/library.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/macos.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/partner.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/settings.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/social.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/system.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/tagSynonyms.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/uePdp.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/unrealEngine.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/vi/whatsNew.json": () =>
      s(
        () => import(`./locale-vi.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([29, 1]),
      ),
    "./locales/zh-CN/app.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/auth.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/common.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/controller.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/controllerButtons.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/controllerImport.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/controllerPane.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/downloads.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/errors.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/eula.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/externalLibrary.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/fab.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/feedback.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/ftue.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/games.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/importScan.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/installer.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/library.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/macos.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/partner.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/settings.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/social.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/system.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/tagSynonyms.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/uePdp.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/unrealEngine.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-CN/whatsNew.json": () =>
      s(
        () => import(`./locale-zh-CN.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([30, 1]),
      ),
    "./locales/zh-Hant/app.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.D).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/auth.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.E).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/common.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.T).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/controller.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.w).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/controllerButtons.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.C).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/controllerImport.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.S).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/controllerPane.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.x).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/downloads.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.b).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/errors.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.y).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/eula.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.v).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/externalLibrary.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e._).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/fab.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.g).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/feedback.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.h).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/ftue.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.m).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/games.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.p).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/importScan.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.f).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/installer.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.d).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/library.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.u).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/macos.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.l).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/partner.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.c).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/settings.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.s).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/social.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.o).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/system.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.a).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/tagSynonyms.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.i).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/uePdp.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.r).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/unrealEngine.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.n).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
    "./locales/zh-Hant/whatsNew.json": () =>
      s(
        () => import(`./locale-zh-Hant.js`).then((e) => e.t).then((e) => e.default),
        __vite__mapDeps([31, 1]),
      ),
  });
function G(e) {
  if (!e) return null;
  let t = e.toLowerCase();
  for (let e of V) if (e.toLowerCase() === t) return e;
  let n = t.split(`-`)[0];
  for (let e of V) if (e.toLowerCase() === n) return e;
  return null;
}
l.isInitialized ||
  l
    .use({
      type: `backend`,
      init: () => {},
      read(e, t, n) {
        let r = ct[`./locales/${e}/${t}.json`];
        r
          ? r()
              .then((r) => n(null, Ke(e, t, r)))
              .catch((e) => n(e, null))
          : n(null, null);
      },
    })
    .use(te)
    .init({
      resources: Ye,
      partialBundledLanguages: !0,
      lng: `en`,
      fallbackLng: `en`,
      supportedLngs: [...V],
      defaultNS: Je,
      ns: [...Xe],
      interpolation: { escapeValue: !1 },
      returnNull: !1,
      missingKeyHandler: void 0,
    });
async function lt() {
  let e = G(typeof window < `u` ? window.__BOOT_LOCALE__ : null);
  e && e !== `en` && (await l.changeLanguage(e));
}
function K(e) {
  return e ? e.toLowerCase() : null;
}
function ut(e) {
  let t = K(e),
    n = G(t);
  return n && !$e(n) ? null : t;
}
async function dt() {
  try {
    let { commands: e } = await s(
        async () => {
          let { commands: e } = await import(`./bindings.js`).then((e) => e.t);
          return { commands: e };
        },
        __vite__mapDeps([32, 1, 33, 34]),
      ),
      t = await e.getLaunchLocale();
    return t.status !== `ok` || !t.data ? null : Ze(t.data) ? K(t.data) : null;
  } catch {
    return null;
  }
}
async function ft() {
  try {
    let { invoke: e } = await s(
      async () => {
        let { invoke: e } = await import(`./ipc.js`).then((e) => e.r);
        return { invoke: e };
      },
      __vite__mapDeps([35, 1, 33, 34]),
    );
    return K((await e(`get_settings`)).locale ?? null);
  } catch {
    return null;
  }
}
async function pt() {
  try {
    let { locale: e } = await s(
      async () => {
        let { locale: e } = await import(`./dist-js-BnJI2btA.js`).then((e) => e.t);
        return { locale: e };
      },
      __vite__mapDeps([36, 1, 33, 34]),
    );
    return ut(await e());
  } catch {
    return null;
  }
}
function mt() {
  return typeof navigator > `u` ? null : ut(navigator.language);
}
async function ht() {
  return (await dt()) ?? (await ft()) ?? (await pt()) ?? mt() ?? `en`;
}
async function gt() {
  let e = G(await ht()) ?? `en`;
  e !== l.language && (await l.changeLanguage(e));
  let t = rt();
  if (t !== null && t !== U(e)) {
    if ((q(e), vt() === e)) {
      window.location.reload();
      return;
    }
    a(
      `warn`,
      `I18n.DirectionReloadSkipped`,
      `locale hint did not persist; mirroring ${e} in place`,
    );
  }
  W(e);
  let n = vt();
  q(e);
  try {
    let { invoke: t } = await s(
      async () => {
        let { invoke: e } = await import(`./ipc.js`).then((e) => e.r);
        return { invoke: e };
      },
      __vite__mapDeps([35, 1, 33, 34]),
    );
    await t(`set_backend_locale`, { locale: e });
  } catch {}
  n !== null && n !== e && (await _t());
}
async function _t() {
  try {
    let { refetchForLocaleChange: e } = await s(
      async () => {
        let { refetchForLocaleChange: e } = await import(`./refetchForLocaleChange.js`);
        return { refetchForLocaleChange: e };
      },
      __vite__mapDeps([37, 38, 1, 33, 34, 39, 35, 40, 32, 41]),
    );
    e();
  } catch {}
}
function vt() {
  try {
    return localStorage.getItem(st);
  } catch {
    return null;
  }
}
function q(e) {
  try {
    localStorage.setItem(st, e);
  } catch {}
}
async function yt(e) {
  let t = U(l.language);
  await l.changeLanguage(e), q(e), W(e);
  try {
    let { invoke: t } = await s(
      async () => {
        let { invoke: e } = await import(`./ipc.js`).then((e) => e.r);
        return { invoke: e };
      },
      __vite__mapDeps([35, 1, 33, 34]),
    );
    await t(`patch_settings`, { patch: { locale: e } });
  } catch {}
  U(e) === t ? await _t() : window.location.reload();
}
function bt() {
  let { i18n: e } = I();
  return nt(e.language);
}
function xt() {
  return typeof document > `u`
    ? `ltr`
    : document.documentElement.dataset.osDir === `rtl`
      ? `rtl`
      : `ltr`;
}
function St(e, t) {
  return (
    e !== void 0 &&
    e.length === t.length &&
    e.every(
      (e, n) =>
        e.x === t[n].x && e.y === t[n].y && e.width === t[n].width && e.height === t[n].height,
    )
  );
}
var J = i((e) => ({
    rects: {},
    radii: {},
    contentHoleOpen: !1,
    socialPanelSpan: null,
    windowCovers: {},
    setOverlayRects: (t, n, r = 8) =>
      e((e) => {
        if (n.length === 0) {
          if (!(t in e.rects)) return e;
          let n = { ...e.rects },
            r = { ...e.radii };
          return delete n[t], delete r[t], { rects: n, radii: r };
        }
        return e.radii[t] === r && St(e.rects[t], n)
          ? e
          : { rects: { ...e.rects, [t]: n }, radii: { ...e.radii, [t]: r } };
      }),
    clearOverlayRects: (t) =>
      e((e) => {
        if (!(t in e.rects)) return e;
        let n = { ...e.rects },
          r = { ...e.radii };
        return delete n[t], delete r[t], { rects: n, radii: r };
      }),
    setHoleOpen: (t) => e((e) => (e.contentHoleOpen === t ? e : { contentHoleOpen: t })),
    setSocialPanelSpan: (t) =>
      e((e) => {
        let n = e.socialPanelSpan;
        return n === t || (n && t && n.left === t.left && n.right === t.right)
          ? e
          : { socialPanelSpan: t };
      }),
    setWindowCover: (t, n) =>
      e((e) => {
        if (t in e.windowCovers === n) return e;
        let r = { ...e.windowCovers };
        return n ? (r[t] = !0) : delete r[t], { windowCovers: r };
      }),
  })),
  Ct = (e) => Object.keys(e.windowCovers).length > 0;
function wt(e) {
  let {
      anchor: t,
      placement: n = `bottom`,
      align: r = `start`,
      gap: i = 4,
      padding: a = 8,
      matchAnchorWidth: o = !1,
      capHeightToViewport: s = !1,
      crossAxisLift: c = 0,
    } = e,
    l = (0, m.useRef)(null),
    [u, d] = (0, m.useState)({ left: 0, top: 0 }),
    [f, p] = (0, m.useState)(!1),
    h = bt() === `rtl`,
    g = t.type === `point`,
    _ = J((e) => (g ? e.socialPanelSpan?.left : void 0)),
    v = J((e) => (g ? e.socialPanelSpan?.right : void 0)),
    y = t.type === `point` ? t.x : 0,
    b = t.type === `point` ? t.y : 0,
    x = t.type === `rect` ? t.rect.top : 0,
    S = t.type === `rect` ? t.rect.left : 0,
    C = t.type === `rect` ? t.rect.right : 0,
    w = t.type === `rect` ? t.rect.bottom : 0,
    T = t.type === `rect` ? t.rect.width : 0;
  return (
    (0, m.useLayoutEffect)(() => {
      let e = () => {
        let e = l.current;
        if (!e) {
          p(!0);
          return;
        }
        let t = e.getBoundingClientRect(),
          u = t.width,
          f = t.height,
          { innerWidth: m, innerHeight: E } = window,
          D;
        if (g) {
          let e = (r !== `end`) !== h,
            t = e ? y : y - u;
          if (_ !== void 0 && v !== void 0) {
            let n = (e) => e < v + a && e + u > _ - a,
              r = e ? y - u : y;
            n(t) && !n(r) && ((e) => e >= a && e + u <= m - a)(r) && (t = r);
          }
          let n = b;
          t + u > m - a && (t = m - u - a),
            t < a && (t = a),
            n + f > E && (n = E - f - a),
            (D = { left: Math.max(0, t), top: Math.max(0, n) });
        } else if (n === `right` || n === `left`) {
          let e = (n === `right`) !== h,
            t = C + i,
            r = S - u - i,
            s;
          e ? ((s = t), s + u > m - a && (s = r)) : ((s = r), s < a && (s = t)),
            (s = Math.max(a, s));
          let l = x - c;
          (l = Math.min(l, E - f - a)),
            (l = Math.max(a, l)),
            (D = { left: s, top: l }),
            o && (D.width = T);
        } else {
          let e = E - w - i - a,
            t = x - i - a,
            c = n === `bottom`,
            l = (c ? e : t) >= f ? c : e >= t,
            d = Math.max(0, l ? e : t),
            p = Math.min(f, d),
            g,
            _;
          g = l ? w + i : x - p - i;
          let v = o ? T : u;
          (_ = r === `center` ? S + T / 2 - v / 2 : (r === `start`) === h ? C - v : S),
            (_ = Math.max(a, Math.min(_, m - v - a))),
            (g = Math.max(a, Math.min(g, E - p - a))),
            (D = { left: _, top: g }),
            s && (D.maxHeight = d),
            o && (D.width = T);
        }
        d(D), p(!0);
      };
      return (
        e(), window.addEventListener(`resize`, e), () => window.removeEventListener(`resize`, e)
      );
    }, [g, y, b, x, S, C, w, T, n, r, i, a, o, s, c, h, _, v]),
    { ref: l, style: { ...u, visibility: f ? void 0 : `hidden` }, isPositioned: f }
  );
}
var Tt = m.createContext(null);
Tt.displayName = `DataRouter`;
var Et = m.createContext(null);
Et.displayName = `DataRouterState`;
var Dt = m.createContext(null);
Dt.displayName = `DataRouterData`;
var Ot = m.createContext(null);
Ot.displayName = `DataRouterNavigation`;
var kt = m.createContext(!1);
function At() {
  return m.useContext(kt);
}
var jt = m.createContext({ isTransitioning: !1 });
jt.displayName = `ViewTransition`;
var Mt = m.createContext(null);
Mt.displayName = `Fetchers`;
var Nt = m.createContext(null);
Nt.displayName = `Await`;
var Pt = m.createContext(null);
Pt.displayName = `Navigation`;
var Y = m.createContext(null);
Y.displayName = `Location`;
var Ft = m.createContext({ outlet: null, matches: [], isDataRoute: !1 });
Ft.displayName = `Route`;
var It = m.createContext(!1);
It.displayName = `IsDataRoute`;
var X = m.createContext(void 0);
X.displayName = `RouteId`;
var Lt = m.createContext(null);
Lt.displayName = `RouteError`;
function Rt(e) {
  let t = (0, m.useContext)(Y)?.location.pathname,
    [n] = (0, m.useState)(t),
    [r, i] = (0, m.useState)(!1);
  !r && t !== n && i(!0);
  let a = (0, m.useRef)(e);
  return (
    (a.current = e),
    (0, m.useLayoutEffect)(() => {
      r && a.current();
    }, [r]),
    r
  );
}
function zt(e, t, n) {
  let r = (0, m.useRef)({ onDismiss: t, insideRefs: n });
  (r.current = { onDismiss: t, insideRefs: n }),
    (0, m.useEffect)(() => {
      if (!e) return;
      let t = (e) => {
          let t = e.target;
          if (t instanceof Node) {
            for (let e of r.current.insideRefs) if (e.current?.contains(t)) return;
          }
          r.current.onDismiss();
        },
        n = requestAnimationFrame(() => {
          window.addEventListener(`scroll`, t, { capture: !0, passive: !0 });
        });
      return () => {
        cancelAnimationFrame(n), window.removeEventListener(`scroll`, t, { capture: !0 });
      };
    }, [e]);
}
function Bt(e, t) {
  let n = t?.openDelay ?? 120,
    r = t?.closeDelay ?? 200,
    i = (0, m.useRef)(e);
  i.current = e;
  let a = (0, m.useRef)(null),
    o = (0, m.useRef)(null),
    s = (0, m.useCallback)(() => {
      a.current &&= (clearTimeout(a.current), null);
    }, []),
    c = (0, m.useCallback)(() => {
      o.current &&= (clearTimeout(o.current), null);
    }, []),
    l = (0, m.useCallback)(
      (e) => {
        s(), c(), (a.current = setTimeout(() => i.current.onOpen(e), n));
      },
      [s, c, n],
    ),
    u = (0, m.useCallback)(() => {
      s(), c(), (o.current = setTimeout(() => i.current.onClose(), r));
    }, [s, c, r]),
    d = (0, m.useCallback)(() => c(), [c]),
    f = (0, m.useCallback)(
      (e) => {
        s(), c(), i.current.onOpen(e);
      },
      [s, c],
    ),
    p = (0, m.useCallback)(() => {
      s(), c();
    }, [s, c]);
  return (
    (0, m.useEffect)(() => p, [p]),
    { scheduleOpen: l, scheduleClose: u, cancelClose: d, openNow: f, clear: p }
  );
}
var Vt = c(),
  Z = {
    trigger: `_41wjZSls`,
    menu: `k6H5QuqN`,
    menuVisible: `_1G4FjgWH`,
    item: `zSca1-QY`,
    highlighted: `WlU0P4fR`,
    triggerDisabled: `WZrVq7F8`,
    itemDisabled: `_3fOeo5Pr`,
    itemIcon: `YQs31-RY`,
    itemCheck: `GhWz6TDV`,
    divider: `kj4v1wb7`,
  },
  Q = n();
function Ht({
  triggerRect: e,
  placement: t,
  align: n,
  matchTriggerWidth: r,
  menuClassName: i,
  ariaLabel: a,
  items: o,
  selectedValue: s,
  checkedValues: c,
  highlightedIndex: l,
  setHighlightedIndex: u,
  selectItem: d,
  onKeyDown: f,
  triggerRef: h,
  close: g,
}) {
  let _ = wt({
    anchor: { type: `rect`, rect: e },
    placement: t,
    align: n,
    gap: 8,
    padding: 8,
    matchAnchorWidth: r,
    capHeightToViewport: !0,
  });
  return (
    (0, m.useEffect)(() => {
      let e = (e) => {
        h.current?.contains(e.target) || _.ref.current?.contains(e.target) || g();
      };
      return (
        document.addEventListener(`mousedown`, e, !0),
        () => document.removeEventListener(`mousedown`, e, !0)
      );
    }, [g, h, _.ref]),
    zt(!0, g, [_.ref, h]),
    (0, Q.jsx)(`div`, {
      ref: _.ref,
      className: [Z.menu, Z.menuVisible, i].filter(Boolean).join(` `),
      role: `menu`,
      "aria-label": a,
      style: _.style,
      onKeyDown: f,
      "data-testid": `eds-dropdown-menu`,
      children: o.map((e, t) => {
        let n = c !== void 0 && !e.keepOpenOnClick,
          r = n || (s !== void 0 && !e.keepOpenOnClick),
          i = n ? c.includes(e.value) : r && e.value === s,
          a = r
            ? { role: n ? `menuitemcheckbox` : `menuitemradio`, "aria-checked": i }
            : { role: `menuitem` };
        return (0, Q.jsxs)(
          m.Fragment,
          {
            children: [
              e.dividerBefore && (0, Q.jsx)(`hr`, { className: Z.divider }),
              (0, Q.jsxs)(`button`, {
                type: `button`,
                className: `${Z.item} ${e.disabled ? Z.itemDisabled : ``} ${t === l ? Z.highlighted : ``}`,
                ...a,
                "aria-label": e.ariaLabel,
                "aria-expanded": e.expanded,
                onClick: () => d(e),
                disabled: e.disabled,
                tabIndex: -1,
                onMouseEnter: () => u(t),
                "data-testid": e.testId,
                children: [
                  e.icon && (0, Q.jsx)(`span`, { className: Z.itemIcon, children: e.icon }),
                  e.label,
                  n &&
                    (0, Q.jsx)(`span`, {
                      className: Z.itemCheck,
                      "aria-hidden": `true`,
                      "data-testid": `eds-dropdown-check`,
                      children: i && (0, Q.jsx)(p, { width: 16, height: 16 }),
                    }),
                ],
              }),
            ],
          },
          e.value,
        );
      }),
    })
  );
}
var Ut = new Set([`ArrowDown`, `ArrowUp`, `Home`, `End`, `Enter`, ` `]);
function Wt({
  trigger: e,
  items: t,
  placement: n = `bottom`,
  align: r = `start`,
  onSelect: i,
  selectedValue: a,
  checkedValues: o,
  "aria-label": s,
  "aria-labelledby": c,
  "aria-describedby": l,
  disabled: u = !1,
  matchTriggerWidth: d = !1,
  menuClassName: f,
  triggerDataValue: p,
}) {
  let [h, g] = (0, m.useState)(!1),
    [_, v] = (0, m.useState)(-1),
    [y, b] = (0, m.useState)(null),
    x = (0, m.useRef)(null),
    S = (0, m.useCallback)(() => {
      let e = x.current;
      if (e) {
        let t = e.getBoundingClientRect();
        b({
          top: t.top,
          left: t.left,
          right: t.right,
          bottom: t.bottom,
          width: t.width,
          height: t.height,
        });
      }
      g(!0), v(-1);
    }, []),
    C = (0, m.useCallback)(() => {
      g(!1), v(-1);
    }, []),
    w = (0, m.useCallback)(
      (e) => {
        e.disabled ||
          (e.keepOpenOnClick
            ? e.onClick?.()
            : o === void 0
              ? (e.onClick?.(), x.current?.focus(), i?.(e.value), C())
              : (e.onClick?.(), i?.(e.value)));
      },
      [i, C, o],
    ),
    T = (0, m.useCallback)(
      (e) => {
        if (!u) {
          if (!h)
            (e.key === `ArrowDown` || e.key === `Enter` || e.key === ` `) &&
              (e.preventDefault(), e.stopPropagation(), S());
          else
            switch ((Ut.has(e.key) && e.stopPropagation(), e.key)) {
              case `ArrowDown`: {
                e.preventDefault();
                let n = _ + 1;
                v(n >= t.length ? 0 : n);
                break;
              }
              case `ArrowUp`: {
                e.preventDefault();
                let n = _ - 1;
                v(n < 0 ? t.length - 1 : n);
                break;
              }
              case `Home`:
                e.preventDefault(), v(0);
                break;
              case `End`:
                e.preventDefault(), v(t.length - 1);
                break;
              case `Enter`:
              case ` `: {
                e.preventDefault();
                let n = t[_];
                n && !n.disabled && w(n);
                break;
              }
              case `Escape`:
              case `Tab`:
                e.preventDefault(), e.stopPropagation(), C(), x.current?.focus();
            }
        }
      },
      [u, h, t, _, S, C, w],
    );
  return (0, Q.jsxs)(Q.Fragment, {
    children: [
      (0, Q.jsx)(`div`, {
        ref: x,
        className: [Z.trigger, u ? Z.triggerDisabled : ``].filter(Boolean).join(` `),
        onClick: () => !u && (h ? C() : S()),
        onKeyDown: T,
        role: `button`,
        "aria-expanded": h,
        "aria-haspopup": `menu`,
        "aria-label": s,
        "aria-labelledby": c,
        "aria-describedby": l,
        "aria-disabled": u,
        tabIndex: u ? -1 : 0,
        "data-component": `EdsDropdown`,
        "data-testid": `eds-dropdown-trigger`,
        "data-value": p,
        children: typeof e == `function` ? e(h) : e,
      }),
      h &&
        y &&
        (0, Vt.createPortal)(
          (0, Q.jsx)(Ht, {
            triggerRect: y,
            placement: n,
            align: r,
            matchTriggerWidth: d,
            menuClassName: f,
            ariaLabel: s,
            items: t,
            selectedValue: a,
            checkedValues: o,
            highlightedIndex: _,
            setHighlightedIndex: v,
            selectItem: w,
            onKeyDown: T,
            triggerRef: x,
            close: C,
          }),
          document.body,
        ),
    ],
  });
}
var $ = { pill: `kFwd4zGN`, chevron: `EK99-w44`, chevronOpen: `e8khM0jh` };
function Gt(e) {
  return e === `grid` || e === `list`;
}
function Kt({
  value: e,
  onChange: t,
  labels: n,
  icons: r,
  testIds: i,
  align: a = `end`,
  "aria-label": s,
}) {
  let { t: c } = I(`common`),
    l = r?.grid ?? (0, Q.jsx)(f, { width: 20, height: 20 }),
    p = r?.list ?? (0, Q.jsx)(u, { width: 20, height: 20 });
  return (0, Q.jsx)(Wt, {
    "aria-label": s ?? c(`viewMode.ariaLabel`),
    align: a,
    selectedValue: e,
    onSelect: (e) => {
      Gt(e) && t(e);
    },
    items: [
      {
        label: n?.grid ?? c(`viewMode.grid`),
        value: `grid`,
        icon: l,
        testId: i?.grid ?? o.viewModeSelect.optionGrid,
      },
      {
        label: n?.list ?? c(`viewMode.list`),
        value: `list`,
        icon: p,
        testId: i?.list ?? o.viewModeSelect.optionList,
      },
    ],
    trigger: (t) =>
      (0, Q.jsxs)(`span`, {
        className: $.pill,
        "data-testid": i?.trigger ?? o.viewModeSelect.trigger,
        "data-value": e,
        children: [
          e === `list` ? p : l,
          (0, Q.jsx)(d, {
            width: 12,
            height: 12,
            className: `${$.chevron} ${t ? $.chevronOpen : ``}`,
          }),
        ],
      }),
  });
}
export {
  lt as A,
  I as B,
  Ct as C,
  ot as D,
  bt as E,
  it as F,
  E as G,
  F as H,
  rt as I,
  w as J,
  y as K,
  yt as L,
  gt as M,
  Ze as N,
  et as O,
  G as P,
  at as R,
  wt as S,
  xt as T,
  M as U,
  ne as V,
  ee as W,
  v as X,
  h as Y,
  Ft as _,
  zt as a,
  jt as b,
  Tt as c,
  Et as d,
  Mt as f,
  kt as g,
  Pt as h,
  Bt as i,
  W as j,
  V as k,
  Dt as l,
  Y as m,
  Gt as n,
  Rt as o,
  It as p,
  T as q,
  Wt as r,
  Nt as s,
  Kt as t,
  Ot as u,
  Lt as v,
  J as w,
  At as x,
  X as y,
  ue as z,
};
//# sourceMappingURL=EdsViewModeSelect.js.map
