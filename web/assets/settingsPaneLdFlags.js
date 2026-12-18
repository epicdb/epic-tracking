import { r as e } from "./rolldown-runtime.js";
import { R as t, f as n } from "./eds.js";
import { Lt as r, R as i, Rt as a } from "./notificationStore.js";
import { n as o, t as s } from "./linux-unavailable-apps.js";
import { C as c, S as l, l as u } from "./global.js";
import { B as d } from "./EdsViewModeSelect.js";
import { n as f } from "./bindings.js";
import { n as p } from "./unwrapResult.js";
import { a as m, i as h } from "./SettingsModal.js";
var g = [
    {
      key: `developer-mode`,
      type: `boolean`,
      defaultValue: !1,
      description: `Unlocks the developer settings section and the build/channel/environment pills. Internal (non-release) builds always qualify regardless, and a release build ignores this override.`,
      owner: `hooks/useDeveloperMode.ts`,
    },
    {
      key: `whats-new-modal-enabled`,
      type: `boolean`,
      defaultValue: !1,
      description: `Kill-switch for the What's New modal at startup.`,
      owner: `features/updates/components/WhatsNewStartupHost.tsx`,
    },
    {
      key: `feedback-enabled`,
      type: `boolean`,
      defaultValue: !1,
      description: `Kill-switch for the in-app log-sharing flow. When on, a "Send feedback" item appears in the shell menu, letting a player upload PII-scrubbed launcher logs to Epic and get a reference code for support.`,
      owner: `app/ShellMenu.tsx`,
    },
    {
      key: `preloads-enabled`,
      type: `boolean`,
      defaultValue: !1,
      description: `Gate for starting a new preload (#5427), of a new title or an installed game's next build. Off until Business signs off new preloads. A preload already on the machine keeps downloading, resuming and unlocking.`,
      owner: `backend/src/download/preload_download.rs (preloads_enabled); frontend useResolvedProductState`,
    },
    {
      key: `in-place-updates-enabled`,
      type: `boolean`,
      defaultValue: !0,
      description: `Kill switch for in-place updates (#7051): on patches changed files where they sit, off stages every changed file whole beside the old one. An update already patching in place finishes in place.`,
      owner: `backend/src/download/in_place.rs (enabled)`,
    },
    {
      key: `in-place-parallel-giants-enabled`,
      type: `boolean`,
      defaultValue: !0,
      description: `Kill switch for building two large files at once during an in-place update (#9043): on, an update on a solid-state drive rebuilds two files over 1 GiB side by side when the drive holds the room for both; off, one at a time on every drive. HDDs always build one at a time. Read when an update plans its disk room.`,
      owner: `backend/src/download/temp_gate.rs (parallel_giants_enabled)`,
    },
    {
      key: `v1-demolition-enabled`,
      type: `boolean`,
      defaultValue: !1,
      description:
        "Gate for the EGLv1 demolition (#8182, ADR-0160): on, a `missing` pre-check verdict removes EGLv1 by hand when its installer is gone; off, it falls through to the ordinary `msiexec /x` path byte for byte. Off by default and when LaunchDarkly is silent: the removal is destructive, so it runs only where the flag is served on.",
      owner:
        "backend/src/import_scan/v1_uninstall.rs (routes a `missing` verdict to the demolition)",
    },
    {
      key: `install-disk-profile-enabled`,
      type: `boolean`,
      defaultValue: !0,
      description: `Kill switch for the install disk profile (#7071): on, a fresh install records its resume checkpoint without a flush on an internal fixed disk and writes at an HDD's pace on one; off, every record is flushed and the writers follow the core count. Read when an install starts.`,
      owner: `backend/src/download/assembler.rs (disk_profile_enabled)`,
    },
    {
      key: `exp-download-repair-local-reuse`,
      type: `json`,
      defaultValue: null,
      description:
        "A/B experiment (ADR-0155): automatic repair's local reuse holdout (#9380). Bucket `on` makes a repair after an install or update rebuild a bad file's chunks that are still intact on disk and download only the rest; `control`, and every machine not enrolled, downloads every chunk of the bad file. Read once per repair attempt.",
      owner: `backend/src/experiments (read in backend/src/download/perf_flags.rs)`,
    },
    {
      key: `exp-download-reuse-hash`,
      type: `json`,
      defaultValue: null,
      description:
        "A/B experiment (ADR-0155): the update reuse hash check's holdout (#9381). Bucket `on` hashes every chunk an update reuses from the old install before reading it into a new file, and downloads one that fails instead; `control`, and every machine not enrolled, reuses a chunk when the old file is long enough. Read once per update.",
      owner: `backend/src/experiments (read in backend/src/download/perf_flags.rs)`,
    },
    {
      key: `exp-download-slot-release`,
      type: `json`,
      defaultValue: null,
      description:
        "A/B experiment (ADR-0155): the slot release holdout (#9320). Bucket `on` gives a chunk request's concurrency slot back when its body arrives, and decodes and stores the chunk after; `control`, and every machine not enrolled, holds the slot until the chunk is stored. Read once per download.",
      owner: `backend/src/experiments (read in backend/src/download/perf_flags.rs)`,
    },
    {
      key: `exp-h2-ping-wake-rebuild`,
      type: `json`,
      defaultValue: null,
      description:
        "A/B experiment config (ADR-0155, #9163). Bucket `on` makes the download clients PING their HTTP/2 connections every 10 s and drop one unanswered for 5 s, and replaces the clients after the machine wakes or a network wait ends, sending the requests in flight again. Control keeps one unPINGed client. Read when a chunk download starts.",
      owner: `backend/src/download/perf_flags.rs (PerfFlags::read)`,
    },
    {
      key: `feedback-ingest-url`,
      type: `string`,
      defaultValue: ``,
      description: `Prod-only override for the feedback ingest slot-request URL (the full URL, path included, used verbatim), so the edge can move without a client release. Empty uses the built-in per-environment endpoint. Must be https on an Epic or AWS host.`,
      owner: `backend/src/commands/feedback.rs (backend-evaluated)`,
    },
    {
      key: `presence-mode`,
      type: `string`,
      defaultValue: `social-overlay`,
      description: `Which sink publishes the user's idle presence. One of 'epic-connect' (launcher-owned Epic Connect transport) or 'social-overlay' (default; the launcher self-publishes nothing and the social overlay app owns the publish). Unknown values coerce to the default.`,
      owner: `backend/src/launchdarkly (idle presence sink; backend-evaluated)`,
    },
    {
      key: `social-panel`,
      type: `boolean`,
      defaultValue: !0,
      description: `Master gate for the docked social panel feature. Default on. Set false to disable it: the native panel is never shown and the column says Epic Social is down for maintenance (Windows/macOS/Linux). Distinct from the per-session -disable-social-panel CLI/env kill switch.`,
      owner: `features/social/socialPanel.ts`,
    },
    {
      key: `game-invites-party-ping`,
      type: `boolean`,
      defaultValue: !0,
      description: `Gate for the party-ping game-invite transport (party.v0.PING). Checked per inbound message; flip live without a restart.`,
      owner: `backend/src/launchdarkly/flag_bridge.rs (game-invite transport gates; backend-evaluated)`,
    },
    {
      key: `game-invites-legacy`,
      type: `boolean`,
      defaultValue: !0,
      description: `Gate for the legacy matchmaking game-invite transport (Borderlands 3 era). Checked per inbound message.`,
      owner: `backend/src/launchdarkly/flag_bridge.rs (game-invite transport gates; backend-evaluated)`,
    },
    {
      key: `game-invites-weblink`,
      type: `boolean`,
      defaultValue: !1,
      description: `Gate for the URI/weblink (Sony weblinks) game-invite transport. Checked at deep-link processing time.`,
      owner: `backend/src/launchdarkly/flag_bridge.rs (game-invite transport gates; backend-evaluated)`,
    },
    {
      key: `self-update-mode`,
      type: `string`,
      defaultValue: `disabled`,
      description: `Self-update behavior for the launcher itself: 'encouraged' (bottom-bar update and restart button), 'forced' (required update), or 'disabled'. Any other value counts as 'disabled'.`,
      owner: `features/updates/hooks/useSelfUpdateFlags.ts`,
    },
    {
      key: `self-update-target-version`,
      type: `string`,
      defaultValue: ``,
      description: `The version the launcher updates to, including the +g hash; it must differ from the running version exactly. Older versions roll back. Empty string means no update.`,
      owner: `features/updates/hooks/useSelfUpdateFlags.ts`,
    },
    {
      key: `self-update-cdn-base-urls`,
      type: `json`,
      defaultValue: [],
      description: `Array of CDN base URLs the self-update download tries, in order. Empty array means no update, unless the stable-target emergency override is on, which supplies its own CDN.`,
      owner: `features/updates/hooks/useSelfUpdateFlags.ts`,
    },
    {
      key: `self-update-forced-hold-minutes`,
      type: `number`,
      defaultValue: 15,
      description: `How long a client already running may wait before starting a forced update download. Each client picks a random point in 0 to this many minutes, so a flag flip does not make the whole install base download at once. Set to 0 for an emergency deprecation that has to move now.`,
      owner: `features/updates/hooks/useSelfUpdateFlags.ts`,
    },
    {
      key: `self-update-lazy-hold-minutes`,
      type: `number`,
      defaultValue: 60,
      description: `How long a client may wait before starting a lazy (encouraged) update download. Each client picks a random point in 0 to this many minutes. Wider than the forced window because nothing is on screen during the wait. Set to 0 to start every client at once.`,
      owner: `features/updates/hooks/useSelfUpdateFlags.ts`,
    },
    {
      key: `self-update-idle-apply-minutes`,
      type: `number`,
      defaultValue: 0,
      description: `How long the machine must be idle, with no launcher window in front, before a downloaded lazy update installs itself (Windows and macOS). 0, the default, turns idle apply off, and so does a missing or unusable value. A positive value is clamped to 5 to 1440 minutes.`,
      owner: `backend/src/commands/updater/idle_apply.rs (backend-evaluated)`,
    },
    {
      key: `game-update-check-interval`,
      type: `number`,
      defaultValue: 20,
      description: `Minutes between automatic game update checks.`,
      owner: `backend/src/launchdarkly (update-check cadence; backend-evaluated)`,
    },
    {
      key: `game-update-check-jitter`,
      type: `number`,
      defaultValue: 1.5,
      description: `Randomization multiplier applied to the update-check interval so machines don't all poll at once.`,
      owner: `backend/src/launchdarkly (update-check cadence; backend-evaluated)`,
    },
    {
      key: `game-update-check-exit-spread-minutes`,
      type: `number`,
      defaultValue: 5,
      description: `Longest wait, in minutes, between a game exiting and the update check it triggers. Each client picks a random point between 30 seconds and this, so players kicked together don't all check at once. 0 turns game-exit checks off.`,
      owner: `backend/src/launchdarkly (update-check cadence; backend-evaluated)`,
    },
    {
      key: `launch-code-wait-seconds`,
      type: `number`,
      defaultValue: 30,
      description: `How long a game launch keeps trying to get its sign-in code, in seconds, before it is refused with the Can't reach Epic's servers dialog. 10 to 120; any other value counts as 30.`,
      owner: `backend/src/launch_code.rs (via flag_bridge; backend-evaluated)`,
    },
    {
      key: `game-update-check-retry-enabled`,
      type: `boolean`,
      defaultValue: !0,
      description: `Retry an update check that got no answer after 1, 2, 4, 8 and 16 minutes instead of waiting out the regular interval. Turn off if the update service is down and the retries add load.`,
      owner: `backend/src/launchdarkly (update-check cadence; backend-evaluated)`,
    },
    {
      key: `game-update-check-at-launch-enabled`,
      type: `boolean`,
      defaultValue: !0,
      description: `Ask the update service for a game's current build when Play is pressed. Any update it finds is started and the game waits for it, whatever the auto-update setting. Turn off to stop the request on every launch; a game already showing an update is still updated first, and an add-on running its own build still waits for its parent's update.`,
      owner: `backend/src/launchdarkly (update-check cadence; backend-evaluated)`,
    },
    {
      key: `game-auto-update-inactivity`,
      type: `json`,
      defaultValue: null,
      description: `Games not played or used in this many days do not auto-update; they show Update, and Play updates them first. Shape: {"days": 7, "exemptCatalogItems": [...], "exemptNamespaces": [...]}. Each field falls back to the built-in value on its own; null is the built-in policy (7 days; the public Fortnite and UEFN items, Rocket League and Fall Guys exempt). "days": 0 turns the rule off.`,
      owner: `backend/src/download/auto_update (backend-evaluated)`,
    },
    {
      key: `dev-build-polling-tiers`,
      type: `json`,
      defaultValue: null,
      description: `Developer-only override of the build-polling tier timings. null means use the built-in tiers.`,
      owner: `features/updates/buildPollingTiers.ts`,
    },
    {
      key: `flag-poll-interval-minutes`,
      type: `number`,
      defaultValue: 15,
      description: `How often the launcher polls the flag relay, in minutes. Clamped to 1 minute to 6 hours; a broken value falls back to 15.`,
      owner: `backend/src/launchdarkly/relay_actor.rs (relay transport; backend-evaluated)`,
    },
    {
      key: `telemetry-datarouter-sample-rate`,
      type: `number`,
      defaultValue: 1,
      description: `Share of machines, 0 to 1, that send analytics events and logs to Data Router at all. 0 sends from none, 1 from every machine.`,
      owner: `backend/src/telemetry (sink gates; backend-evaluated)`,
    },
    {
      key: `telemetry-datarouter-log-levels`,
      type: `json`,
      defaultValue: [`event`, `info`, `warn`, `error`, `fatal`],
      description: `Array of log levels that may reach Data Router as Launcher.Log rows. A level left out stops sending from every machine; "debug" never sends. Named analytics events and Sentry are not affected ("event" gates only the Launcher.Log row that mirrors an event). An empty array sends no log rows; a value that is not an array reads as every level.`,
      owner: `backend/src/telemetry/logrouter (routing table; backend-evaluated)`,
    },
    {
      key: `telemetry-datarouter-log-sample-rate`,
      type: `number`,
      defaultValue: 0.05,
      description: `Of the machines that send to Data Router, the share, 0 to 1, that also send Launcher.Log rows (plain logs and the row mirroring each user-driven event). Applied inside telemetry-datarouter-sample-rate, so 0.5 there and 0.8 here sends logs from 40% of machines. Named analytics events and Sentry are not affected. Staff machines ignore it while telemetry-datarouter-log-staff-force-send-enabled is on.`,
      owner: `backend/src/telemetry (sink gates; backend-evaluated)`,
    },
    {
      key: `telemetry-datarouter-log-staff-force-send-enabled`,
      type: `boolean`,
      defaultValue: !0,
      description: `On: a machine that is staff right now (an internal build, a verified Epic email this session, or a live developer-mode) sends every Launcher.Log row, ignoring telemetry-datarouter-log-sample-rate. Off: staff follow that rate like everyone else. The launcher decides who is staff itself, because the flag relay sends no identity. Switches live when staff status changes.`,
      owner: `backend/src/telemetry (sink gates; backend-evaluated)`,
    },
    {
      key: `telemetry-eos-datarouter-sample-rate`,
      type: `number`,
      defaultValue: 1,
      description: `Share of machines, 0 to 1, that send the v1-parity eos.social.* stream to the EOS Data Router, whole sessions at a time.`,
      owner: `backend/src/telemetry (sink gates; backend-evaluated)`,
    },
    {
      key: `telemetry-sentry-sample-rate`,
      type: `number`,
      defaultValue: 1,
      description: `Share of machines, 0 to 1, that send crash reports and errors to Sentry at all, frontend included. Not closed by consent or -disable-telemetry.`,
      owner: `backend/src/telemetry (sink gates; backend-evaluated)`,
    },
    {
      key: `telemetry-heartbeat-interval-secs`,
      type: `number`,
      defaultValue: 300,
      description: `Seconds between App.Heartbeat events. Used only within 15 to 3600; anything else falls back to 300. A change re-arms the heartbeat timer without a relaunch.`,
      owner: `app/useHeartbeat.ts`,
    },
    {
      key: `develop-news-enabled`,
      type: `boolean`,
      defaultValue: !1,
      description: `Whether Develop's News section is offered on a release build. Default off: the live Unreal Engine feed is unreachable until Web Framework supplies the Cloudflare auth-token header (#3027), so a release build has no content source for it. Internal (non-release) builds always show the section regardless. When off, the section tab, its route and its top-bar entry are all withheld; a stored top-bar layout keeps the entry and it returns when this flips.`,
      owner: `hooks/useDevelopSectionGate.ts`,
    },
    {
      key: `clips-enabled`,
      type: `boolean`,
      defaultValue: !1,
      description: `Whether Clips is offered on a release build. Internal (non-release) builds always offer it regardless, and Linux never does. When off, the backend refuses every postparty command and sends nothing to the Gallery service. The Settings > EG Staff Clips override beats this flag on any build.`,
      owner: `backend/src/postparty/gate.rs`,
    },
    {
      key: `cloud-saves-enabled`,
      type: `boolean`,
      defaultValue: !1,
      description: `Launcher-managed cloud saves: pull a game's saves before it launches and after it installs. Default off; on in dev and QA through LaunchDarkly targeting.`,
      owner: `backend/src/cloud_saves (backend-evaluated)`,
    },
    {
      key: `cloud-saves-background-download`,
      type: `boolean`,
      defaultValue: !1,
      description: `Cloud save downloads carry on in the background after a launch's two-minute wait, and are applied only while no game runs. Needs cloud-saves-enabled. Default off: every pull runs in one go before the launch.`,
      owner: `backend/src/cloud_saves/background.rs (backend-evaluated)`,
    },
    {
      key: `partner-ea-uri-scheme`,
      type: `string`,
      defaultValue: `auto`,
      description: `Selects the URI scheme used to hand off to the EA app, for every EA game. One of 'auto' (default; follows each game's EAUriScheme catalog attribute, link2ea when it is not set), 'link2ea' or 'epic2ea' (forces that scheme for every game, falling back to the other when only that one is registered). Any other value behaves as 'auto'. REQ-PARTNER-164, #4227, #6840.`,
      owner: `backend/src/partner (backend-evaluated)`,
    },
    {
      key: `dpop-nonce-enabled`,
      type: `boolean`,
      defaultValue: !0,
      description: `Fleet rollback for DPoP nonce handling and the ens proof claim (ADR-0066). Default on. Set false to turn both off on every launcher; proof of possession itself stays on. Takes effect from the next token request. Never delete the flag in LaunchDarkly: an absent flag reads on. Distinct from the per-machine -disable-dpop-nonce CLI/env switch, which forces it off even when this is true.`,
      owner: `backend/src/auth/dpop_nonce_gate.rs (backend-evaluated)`,
    },
    {
      key: `fortnite-linux-unavailable`,
      type: `boolean`,
      defaultValue: !0,
      description: `Refuses installing, resuming and launching the Fortnite family on Linux (namespace fn: Fortnite, UEFN and the add-ons) and explains why in a modal, because Easy Anti-Cheat's backend rejects Fortnite under Proton and UEFN is Windows-only. Uninstall, cancel and pause are never refused. Default on. Set false to let them install and launch through Proton again; a Linux machine that does not meet Easy Anti-Cheat's requirements then gets a warning it can continue past first. Other games are unaffected. Takes effect on the next install, resume or Play.`,
      owner: `backend/src/compat/fortnite_gate.rs (backend-evaluated); frontend FortniteLinuxUnavailableHost and install pre-checks`,
    },
    {
      key: o,
      type: `json`,
      defaultValue: s,
      description: `Array of Fortnite-family apps (namespace fn) refused on Linux even with fortnite-linux-unavailable off, each as namespace:itemId:artifactId. Installing, resuming and launching them is refused with a notice naming the app, and on Linux their library tile is hidden unless the app is on disk, so Uninstall stays reachable. Empty by default: LaunchDarkly lists the apps per environment (for #8735, the Coronado beta FortniteRainbow, its TestExe and its two UEFN builds). An entry that is not namespace:itemId:artifactId is skipped, and a value that is not an array lists nothing. Other hosts are unaffected. Takes effect on the next install, resume or Play; the library follows at once.`,
      owner: `backend/src/compat/fortnite_gate.rs (backend-evaluated); frontend useLibrary, FortniteLinuxUnavailableHost and install pre-checks`,
    },
    {
      key: `quiet-hours-enabled`,
      type: `boolean`,
      defaultValue: !0,
      description: `Kill switch for quiet hours (no toast and no message chime from 22:00 to 06:00 for accounts under 18, a legal requirement). Default on. Set false to lift quiet hours for every account; with them off no Notification.QuietTimeToastResolved event is sent either. Never delete the flag in LaunchDarkly: an absent flag reads on. REQ-NOTIF-056, #6720.`,
      owner: `hooks/useQuietHoursAccountSync.ts and backend/src/quiet_hours.rs`,
    },
    {
      key: `library-home-enabled`,
      type: `boolean`,
      defaultValue: !0,
      description: `Kill switch for the Library Home tab. Default on. Set false to hide the Home tab and its blade pages; the Library then opens on Games. Takes effect without a relaunch.`,
      owner: `features/library/home/libraryHomeFlag.ts`,
    },
    {
      key: `social-avatars`,
      type: `json`,
      defaultValue: { enabled: !1 },
      description: `Social toast avatar images (REQ-AVATAR-200..205). One object: the switches enabled, overlayUrls, groupImages, diskCache, formatRewrite, lookups, overlayLookups and errorTelemetry (each on unless false), the rollout fractions overlayUrlsFraction and lookupsFraction (0 to 1, default 1: the share of machines, by a CityHash32 bucket of the LoginID), imageAllowlist (hosts, or .domain with three or more labels), and the caps maxImageKiB, maxImageSide, imageTimeoutSecs, maxDownloads, maxQueuedDownloads, memoryImages, diskCacheMiB, diskCacheMaxAgeHours, diskWriteBudgetMiB, rejectionMemorySecs, refusalMemorySecs, transientMemorySecs, breakerThreshold, breakerHoldSecs, breakerMaxHoldSecs, lookupImageHeight, lookupBatchSize, answerCacheSecs, lookupRetrySecs, lookupTimeoutSecs and errorTelemetryRepeatSecs, each clamped to the spec's range. The default ships it dark; an empty object turns everything on at the spec defaults, and a value that is not an object (false, null) turns it off.`,
      owner: `backend/src/social/avatars/config.rs (backend-evaluated)`,
    },
    {
      key: `social-avatars-backend`,
      type: `json`,
      defaultValue: {},
      description: `Where the Avatar Service is, for the avatar lookups on Prod (REQ-AVATAR-060..064); GameDev and CI read social-avatars-backend.gamedev instead, never this key. host (a host name under .epicgames.com, .epicgames.net or .epicgames.dev, never the launcher service's own host; https only), deploymentId (32 hex) and an optional assignmentsRoute (default /epic/avatar/v1/{deploymentId}/assignments/friends). The default names no host, so the lookups are dormant; anything unusable is dormant too, its reason logged once with the key read (Social.Avatar.BackendDormant). Re-read at most every 60 s.`,
      owner: `backend/src/social/avatars/backend.rs (backend-evaluated)`,
    },
    {
      key: `social-avatars-backend.gamedev`,
      type: `json`,
      defaultValue: {},
      description: `Where the Avatar Service is, for the avatar lookups on GameDev and CI (-epicenv=gamedev or ci; REQ-AVATAR-060..064, #7844). Same shape and checks as social-avatars-backend, which only Prod reads: one key per backend environment, because the GameDev flag relay serves LaunchDarkly's Prod values, and no fallback between them. GameDev's value: host api-gamedev.ol.epicgames.net, deploymentId 2f04ae9bce2d4165b39e219aaaa75114 (Fortnite ReleaseTesting). The default names no host, so the lookups are dormant (Social.Avatar.BackendDormant names the key). Re-read at most every 60 s.`,
      owner: `backend/src/social/avatars/backend.rs (backend-evaluated)`,
    },
    {
      key: `pc-bang-namespaces`,
      type: `json`,
      defaultValue: [],
      description: `Array of catalog namespaces that launch in PC bang (internet cafe) mode, with -enablepcbang, on a Windows PC where the cafe's registration script left PCBIndicatorFile in the previous launcher's ProgramData folder. Empty array means no game does. Takes effect on the next Play.`,
      owner: `backend/src/pc_bang.rs (backend-evaluated)`,
    },
    {
      key: `preauth-install-enabled`,
      type: `boolean`,
      defaultValue: !1,
      description: `Gate for the installer tag's game request. On: the game a tagged installer names downloads at the launcher's first start, signed out too when its catalog item is AppAccessType Public. Off: the request is recorded as skipped and nothing downloads. #7951.`,
      owner: `backend/src/preauth_install.rs (backend-evaluated)`,
    },
    {
      key: `staff-cdn-mirrors`,
      type: `json`,
      defaultValue: [],
      description: `The CDN mirrors the EG Staff "Preferred CDN" picker offers, as an array of {"label": "...", "origin": "https://host"}. A picked mirror is asked first by new and resumed game downloads, ahead of the CDN order the service returns; a saved pick no longer in this list is ignored. Entries that are not an http(s) origin with no path are dropped. Staff only; builds that use signed chunk URLs ignore the pick. Empty offers none. Every launcher receives this value: the flag relay sends no identity, so it cannot be targeted to staff. List public CDN hosts only, never the internal patcher caches. #8250.`,
      owner: `backend/src/download/preferred_cdn.rs (backend-evaluated)`,
    },
    {
      key: `epicinput-disabled-products`,
      type: `json`,
      defaultValue: [],
      description: `Kill switch for EpicInput, the controller-settings DLL the launcher injects into a game: an array of Epic product ids (from the EpicInput product table) that are launched with nothing injected, or ["*"] for every product. A value that is not an array of strings stops every product. Empty stops none. Takes effect on the next Play once the launcher has the value. #8177.`,
      owner: `backend/src/child_launch/input_kill_switch.rs (backend-evaluated)`,
    },
    {
      key: `epicinput-player-products`,
      type: `json`,
      defaultValue: {},
      description: `Controller settings for players: an object mapping an Epic product id to the percent (0 to 100) of machines whose players get controller settings for that game, e.g. {"e6bcca5b37d0457ca881aec508205542": 10} for Rocket League. Only a product the EpicInput product table marks for players counts (Rocket League only); anything else, or a value that does not read, gives nothing. The launcher places itself in the share from its device id, which is not sent. Empty gives no player anything; staff keep the Debug switch. Takes effect at once. #8183.`,
      owner: `backend/src/settings/controller_settings/players.rs (backend-evaluated)`,
    },
    {
      key: `preauth-free-claim-offers`,
      type: `json`,
      defaultValue: {},
      description: `The free offer a tagged install claims for its game, as an object keyed by "<namespace>:<itemId>", each value {"offerId": "<32 hex>", "namespace": "<the same namespace as the game>"}. The claim reads the title agreements from its catalog item. Signed in, the claim runs before the install is queued; signed out, at the next sign-in. A game not listed, or an entry that is not well formed, is not claimed. Only read while preauth-install-enabled is on. #8518.`,
      owner: `backend/src/preauth_install.rs (backend-evaluated)`,
    },
    {
      key: `exp-download-chunk-connections`,
      type: `json`,
      defaultValue: null,
      description:
        "A/B experiment (ADR-0155): the chunk connection pool's holdout. Bucket `pool` opens download-chunk-connections HTTP/2 connections to each CDN host; `control`, and every machine not enrolled, opens one, the behaviour before #9164. Decided by the session's first chunk download and kept. ADR-0184.",
      owner: `backend/src/experiments (read in backend/src/download/chunk_connections.rs)`,
    },
    {
      key: `download-chunk-connections`,
      type: `number`,
      defaultValue: 0,
      description:
        "How many HTTP/2 connections a game download in the exp-download-chunk-connections `pool` bucket opens to each CDN host. 0 is the platform default, 4, or 8 on macOS; 1 to 32 is that many. Values over 32 count as 32; anything not a whole number counts as the default. Has no effect outside the `pool` bucket. #9164, ADR-0184.",
      owner: `backend/src/download/chunk_connections.rs (backend-evaluated)`,
    },
    {
      key: `exp-download-adaptive-concurrency`,
      type: `json`,
      defaultValue: null,
      description:
        "A/B experiment (ADR-0155): the download manager's holdout. Bucket `adaptive` runs one app-wide manager that sets the chunk requests in flight (24 to 256) and the HTTP/2 connections per CDN host (from 4, or 8 on macOS, up to download-chunk-connections-max) from measured goodput and round trip, across every running download; `control`, and every machine not enrolled, keeps each download's own controller and the connection pool's count. Decided by the session's first chunk download and kept. #9555.",
      owner: `backend/src/experiments (read in backend/src/download/perf_flags.rs)`,
    },
    {
      key: `download-chunk-connections-max`,
      type: `number`,
      defaultValue: 0,
      description:
        "The most HTTP/2 connections per CDN host the download manager (exp-download-adaptive-concurrency bucket `adaptive`) opens: a lever for a CDN's per-address limits. 0 is 32; 1 to 32 is that many; values over 32 count as 32; anything not a whole number counts as 32. Read at each chunk download's start; has no effect outside the `adaptive` bucket. #9555.",
      owner: `backend/src/download/chunk_connections.rs (backend-evaluated)`,
    },
  ],
  _ = e(c(), 1),
  v = { valueLine: `H2qNxmo9`, value: `-u-aVIbP` },
  y = l();
function b(e, t, n) {
  return e.overridden
    ? `overridden`
    : t?.has(e.name)
      ? `absent`
      : e.equalsDefault
        ? t && n
          ? `servedDefault`
          : `matchesDefault`
        : `remote`;
}
var x = new Map(g.map((e) => [e.key, e.defaultValue]));
function S(e, t) {
  return x.has(e) ? JSON.stringify(x.get(e)) === JSON.stringify(t) : !1;
}
var C = {
    overridden: { label: `developer.flagOverridden`, color: `amber` },
    absent: { label: `developer.flagNotInSource`, color: `purple` },
    remote: { label: `developer.flagFromSource`, color: `blue` },
    servedDefault: { label: `developer.flagFromSourceSameAsDefault`, color: `default` },
    matchesDefault: { label: `developer.flagMatchesDefault`, color: `default` },
  },
  w = {
    relay: {
      label: `developer.flagSourceRelay`,
      description: `developer.flagSourceRelayDescription`,
    },
    direct: {
      label: `developer.flagSourceDirect`,
      description: `developer.flagSourceDirectDescription`,
    },
    defaults: {
      label: `developer.flagSourceDefaults`,
      description: `developer.flagSourceDefaultsDescription`,
    },
  };
function T() {
  let { t: e } = d(`settings`),
    [o, s] = (0, _.useState)(null),
    [c, l] = (0, _.useState)(null),
    [g, x] = (0, _.useState)(null),
    [T, E] = (0, _.useState)(!1),
    [D, O] = (0, _.useState)(!0);
  return (
    (0, _.useEffect)(() => {
      let e = !1;
      return (
        (async () => {
          u(`info`, `Settings.Staff.FlagViewerOpened`, `user opened LD flag viewer in Settings`);
          try {
            let [t, n] = await Promise.all([f.getFeatureFlags(), f.getFlagOverrides()]),
              r = p(t),
              i = r.flags,
              a = n.status === `ok` && n.data.armed ? n.data.overrides : {},
              o = new Set(Object.keys(i)),
              c = new Set(Object.keys(a)),
              d = [...new Set([...o, ...c])]
                .map((e) => {
                  let t = o.has(e) ? i[e] : a[e];
                  return {
                    name: e,
                    value: JSON.stringify(t),
                    overridden: c.has(e),
                    equalsDefault: S(e, t),
                  };
                })
                .sort((e, t) => e.name.localeCompare(t.name));
            u(`info`, `Settings.Staff.FlagViewerLoaded`, `LD flag viewer populated`, {
              count: d.length,
              status: r.status,
              context: {
                overriddenCount: d.filter((e) => e.overridden).length,
                matchesDefaultCount: d.filter((e) => !e.overridden && e.equalsDefault).length,
                remoteCount: d.filter((e) => !e.overridden && !e.equalsDefault).length,
                source: r.source,
                flagKeys: d.map((e) => e.name).join(`,`),
              },
            }),
              e || (s(d), l(r.source), E(r.live));
          } catch (t) {
            u(
              i(t) ? `warn` : `error`,
              `Settings.Staff.FlagViewerReadFailed`,
              `LD flag viewer: failed to read flags from backend`,
              { ...a(t), context: { error: r(t) } },
            ),
              e || s([]);
          } finally {
            e || O(!1);
          }
        })(),
        (async () => {
          try {
            let t = p(await f.getAbsentFlagKeys());
            if (e || !t) return;
            u(`info`, `Settings.Staff.FlagViewerPresenceChecked`, `LD flag presence checked`, {
              count: t.length,
              context: { absentKeys: t.join(`,`) },
            }),
              e || x(new Set(t));
          } catch (t) {
            if (e) return;
            u(
              `warn`,
              `Settings.Staff.FlagViewerPresenceCheckFailed`,
              `LD flag presence check failed`,
              { ...a(t), context: { error: r(t) } },
            );
          }
        })(),
        () => {
          e = !0;
        }
      );
    }, []),
    D
      ? (0, y.jsx)(t, {
          as: `p`,
          variant: `ui-md`,
          color: `secondary`,
          children: e(`developer.loadingFlags`),
        })
      : !o || o.length === 0
        ? (0, y.jsx)(t, {
            as: `p`,
            variant: `ui-md`,
            color: `secondary`,
            children: e(`developer.noFlagsFound`),
          })
        : (0, y.jsxs)(h, {
            "data-testid": `ld-flags-list`,
            children: [
              c &&
                (0, y.jsx)(m, {
                  "data-testid": `ld-flags-source`,
                  label: e(`developer.flagSourceLabel`),
                  description: e(w[c].description),
                  children: (0, y.jsx)(n, {
                    color: c === `defaults` ? `amber` : `blue`,
                    label: e(w[c].label),
                  }),
                }),
              o.map((r) => {
                let i = b(r, g, T);
                return (0, y.jsx)(
                  m,
                  {
                    label: r.name,
                    descriptionNode: (0, y.jsxs)(`span`, {
                      className: v.valueLine,
                      children: [
                        (0, y.jsx)(t, {
                          as: `span`,
                          variant: `ui-sm`,
                          color: `secondary`,
                          className: v.value,
                          children: r.value,
                        }),
                        (0, y.jsx)(n, { color: C[i].color, size: `sm`, label: e(C[i].label) }),
                      ],
                    }),
                  },
                  r.name,
                );
              }),
            ],
          })
  );
}
export { T as default };
//# sourceMappingURL=settingsPaneLdFlags.js.map
