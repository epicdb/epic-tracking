import { n as e } from "./rolldown-runtime.js";
import { b as t, f as n, g as r, h as i } from "./global.js";
var a = e({ commands: () => o }),
  o = {
    async startInstallScan(e) {
      try {
        return { status: `ok`, data: await t(`start_install_scan`, { origin: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getInstallScanState() {
      try {
        return { status: `ok`, data: await t(`get_install_scan_state`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cancelInstallScan() {
      try {
        return { status: `ok`, data: await t(`cancel_install_scan`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async installScanHasCompleted() {
      try {
        return { status: `ok`, data: await t(`install_scan_has_completed`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async installScanOwed() {
      try {
        return { status: `ok`, data: await t(`install_scan_owed`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async v1UninstallOffer(e) {
      try {
        return { status: `ok`, data: await t(`v1_uninstall_offer`, { surface: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async prepareV1Removal() {
      try {
        return { status: `ok`, data: await t(`prepare_v1_removal`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async runV1Uninstall(e) {
      try {
        return { status: `ok`, data: await t(`run_v1_uninstall`, { surface: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async declineV1Uninstall(e) {
      try {
        return { status: `ok`, data: await t(`decline_v1_uninstall`, { exitRoute: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async dismissV1OutOfTries() {
      try {
        return { status: `ok`, data: await t(`dismiss_v1_out_of_tries`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async revealPreviousLauncher() {
      try {
        return { status: `ok`, data: await t(`reveal_previous_launcher`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getExternalLibrary() {
      try {
        return { status: `ok`, data: await t(`get_external_library`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getExternalSourceStates() {
      try {
        return { status: `ok`, data: await t(`get_external_source_states`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setExternalSourceEnabled(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`set_external_source_enabled`, { source: e, enabled: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async startExternalDiscovery(e) {
      try {
        return { status: `ok`, data: await t(`start_external_discovery`, { source: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async launchExternalGame(e) {
      try {
        return { status: `ok`, data: await t(`launch_external_game`, { id: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async hideExternalItem(e) {
      try {
        return { status: `ok`, data: await t(`hide_external_item`, { id: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async unhideExternalItem(e) {
      try {
        return { status: `ok`, data: await t(`unhide_external_item`, { id: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getExternalGameMetadata(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`get_external_game_metadata`, { source: e, title: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async addManualApplication(e) {
      try {
        return { status: `ok`, data: await t(`add_manual_application`, { path: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async removeManualApplication(e) {
      try {
        return { status: `ok`, data: await t(`remove_manual_application`, { id: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getPartnerTitles() {
      try {
        return { status: `ok`, data: await t(`get_partner_titles`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async openPartnerAccountLink(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`open_partner_account_link`, { provider: e, pageStrings: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async beginPartnerClientAcquisition(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`begin_partner_client_acquisition`, { appId: e, action: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cancelPartnerClientAcquisition(e) {
      try {
        return { status: `ok`, data: await t(`cancel_partner_client_acquisition`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async endPartnerInstallWait(e, n) {
      try {
        return { status: `ok`, data: await t(`end_partner_install_wait`, { appId: e, reason: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async redeemPartnerCodes(e) {
      try {
        return { status: `ok`, data: await t(`redeem_partner_codes`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async authSignInBrowser(e, n, r) {
      try {
        return {
          status: `ok`,
          data: await t(`auth_sign_in_browser`, {
            pageStrings: e,
            createAccount: n,
            signInLink: r,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async authChangeAccount() {
      try {
        return { status: `ok`, data: await t(`auth_change_account`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async authCancelBrowserSignIn(e) {
      try {
        return { status: `ok`, data: await t(`auth_cancel_browser_sign_in`, { source: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async authForceRefresh() {
      try {
        return { status: `ok`, data: await t(`auth_force_refresh`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async authSignOut() {
      try {
        return { status: `ok`, data: await t(`auth_sign_out`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async authGetState() {
      try {
        return { status: `ok`, data: await t(`auth_get_state`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async authHasCachedSession() {
      try {
        return { status: `ok`, data: await t(`auth_has_cached_session`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async authRecheckCabinedMode() {
      try {
        return { status: `ok`, data: await t(`auth_recheck_cabined_mode`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async authOpenParentalConsent() {
      try {
        return { status: `ok`, data: await t(`auth_open_parental_consent`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getBuildBranch() {
      return await t(`get_build_branch`);
    },
    async setWindowSnapBounds(e) {
      try {
        return { status: `ok`, data: await t(`set_window_snap_bounds`, { bounds: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async listCollections() {
      try {
        return { status: `ok`, data: await t(`list_collections`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async listCollectionItems(e) {
      try {
        return { status: `ok`, data: await t(`list_collection_items`, { collectionId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async createCollection(e) {
      try {
        return { status: `ok`, data: await t(`create_collection`, { name: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async renameCollection(e, n) {
      try {
        return { status: `ok`, data: await t(`rename_collection`, { collectionId: e, name: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async deleteCollection(e) {
      try {
        return { status: `ok`, data: await t(`delete_collection`, { collectionId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async reorderCollections(e) {
      try {
        return { status: `ok`, data: await t(`reorder_collections`, { orderedCollectionIds: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setCollectionItem(e, n, r, i) {
      try {
        return {
          status: `ok`,
          data: await t(`set_collection_item`, {
            collectionId: e,
            sandbox: n,
            catalogId: r,
            member: i,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getAppConfiguration(e) {
      try {
        return { status: `ok`, data: await t(`get_app_configuration`, { parentAppId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getCatalog() {
      try {
        return { status: `ok`, data: await t(`get_catalog`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async refreshCatalogFromServer() {
      try {
        return { status: `ok`, data: await t(`refresh_catalog_from_server`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async refreshCatalogItem(e) {
      try {
        return { status: `ok`, data: await t(`refresh_catalog_item`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setAppConfiguration(e, n, r) {
      try {
        return {
          status: `ok`,
          data: await t(`set_app_configuration`, { parentAppId: e, configs: n, allowUninstall: r }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getDlcInstallationPools(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`get_dlc_installation_pools`, { parentAppId: e, items: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getDlcManifestSizes(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`get_dlc_manifest_sizes`, { parentAppId: e, items: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getInstalledGames() {
      try {
        return { status: `ok`, data: await t(`get_installed_games`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getLibrary(e) {
      try {
        return { status: `ok`, data: await t(`get_library`, { forceRefresh: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getLibraryBootBundle() {
      try {
        return { status: `ok`, data: await t(`get_library_boot_bundle`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getLibraryFullBundle() {
      try {
        return { status: `ok`, data: await t(`get_library_full_bundle`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getStoreProductArt(e) {
      try {
        return { status: `ok`, data: await t(`get_store_product_art`, { namespace: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getHomeHeroArt(e) {
      try {
        return { status: `ok`, data: await t(`get_home_hero_art`, { namespace: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getStoreNews() {
      try {
        return { status: `ok`, data: await t(`get_store_news`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getTopFreeToPlay() {
      try {
        return { status: `ok`, data: await t(`get_top_free_to_play`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getStorePageSlug(e) {
      try {
        return { status: `ok`, data: await t(`get_store_page_slug`, { namespace: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getFnDeploymentInfo(e) {
      try {
        return { status: `ok`, data: await t(`get_fn_deployment_info`, { catalogItemId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getStoreTags(e, n) {
      try {
        return { status: `ok`, data: await t(`get_store_tags`, { groupName: e, locale: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async listEngineVersions() {
      try {
        return { status: `ok`, data: await t(`list_engine_versions`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async checkEngineInstallRequirements(e) {
      try {
        return { status: `ok`, data: await t(`check_engine_install_requirements`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async checkEngineInstallRequirementsBulk(e) {
      try {
        return {
          status: `ok`,
          data: await t(`check_engine_install_requirements_bulk`, { appIds: e }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async listEnginePlugins(e) {
      try {
        return { status: `ok`, data: await t(`list_engine_plugins`, { engineAppId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setEnginePluginInstalled(e, n, r) {
      try {
        return {
          status: `ok`,
          data: await t(`set_engine_plugin_installed`, {
            engineAppId: e,
            pluginAppId: n,
            shouldBeInstalled: r,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async acquireEngineEntitlement(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`acquire_engine_entitlement`, { appId: e, eulaKey: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async listUeTools() {
      try {
        return { status: `ok`, data: await t(`list_ue_tools`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async checkToolInstallRequirementsBulk(e) {
      try {
        return {
          status: `ok`,
          data: await t(`check_tool_install_requirements_bulk`, { appIds: e }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async acquireToolEntitlement(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`acquire_tool_entitlement`, { appId: e, eulaKey: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async acquireUefnEntitlement() {
      try {
        return { status: `ok`, data: await t(`acquire_uefn_entitlement`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async launchUefnProject(e, n, r, i, a) {
      try {
        return {
          status: `ok`,
          data: await t(`launch_uefn_project`, {
            appId: e,
            descriptorPath: n,
            source: r,
            catalogRefresh: i,
            prereqChoice: a,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getUeNewsFeed(e) {
      try {
        return { status: `ok`, data: await t(`get_ue_news_feed`, { query: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async submitFeedback(e) {
      try {
        return { status: `ok`, data: await t(`submit_feedback`, { input: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async runInstallCheck(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`run_install_check`, { locale: e, consentVersion: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async downloadDebug(e) {
      try {
        return { status: `ok`, data: await t(`download_debug`, { request: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getFeedbackHistory() {
      try {
        return { status: `ok`, data: await t(`get_feedback_history`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async clearFeedbackHistory() {
      try {
        return { status: `ok`, data: await t(`clear_feedback_history`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async controllerSettings(e) {
      try {
        return { status: `ok`, data: await t(`controller_settings`, { request: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async controllerPoll(e) {
      try {
        return { status: `ok`, data: await t(`controller_poll`, { request: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async controllerPlayerProducts() {
      try {
        return { status: `ok`, data: await t(`controller_player_products`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getPlatformAvailability() {
      try {
        return { status: `ok`, data: await t(`get_platform_availability`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async probePlatformAvailability(e) {
      try {
        return { status: `ok`, data: await t(`probe_platform_availability`, { appIds: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getPlaytime() {
      try {
        return { status: `ok`, data: await t(`get_playtime`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getLastPlayed() {
      try {
        return { status: `ok`, data: await t(`get_last_played`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getRecentlyPlayed() {
      try {
        return { status: `ok`, data: await t(`get_recently_played`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getRunningGames() {
      try {
        return { status: `ok`, data: await t(`get_running_games`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getSettings() {
      try {
        return { status: `ok`, data: await t(`get_settings`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getUiPreferences(e) {
      try {
        return { status: `ok`, data: await t(`get_ui_preferences`, { key: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setUiPreferences(e, n) {
      try {
        return { status: `ok`, data: await t(`set_ui_preferences`, { key: e, preferences: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getStaffEligibility() {
      try {
        return { status: `ok`, data: await t(`get_staff_eligibility`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getTopBar() {
      try {
        return { status: `ok`, data: await t(`get_top_bar`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async patchSettings(e) {
      try {
        return { status: `ok`, data: await t(`patch_settings`, { patch: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getEnvironmentConfig() {
      try {
        return { status: `ok`, data: await t(`get_environment_config`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setEnvironment(e) {
      try {
        return { status: `ok`, data: await t(`set_environment`, { env: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getSocialOverlayDefaults() {
      try {
        return { status: `ok`, data: await t(`get_social_overlay_defaults`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async installGame(e, n, r, i, a, o) {
      try {
        return {
          status: `ok`,
          data: await t(`install_game`, {
            appId: e,
            installPath: n,
            selectedTags: r,
            secondaryActions: i,
            operationId: a,
            surface: o,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async modifyInstall(e, n) {
      try {
        return { status: `ok`, data: await t(`modify_install`, { appId: e, newTags: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async checkForUpdates(e) {
      try {
        return { status: `ok`, data: await t(`check_for_updates`, { appIds: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async updateGame(e) {
      try {
        return { status: `ok`, data: await t(`update_game`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async pauseDownload(e) {
      try {
        return { status: `ok`, data: await t(`pause_download`, { operationId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cancelDownload(e, n) {
      try {
        return { status: `ok`, data: await t(`cancel_download`, { operationId: e, surface: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cancelAppDownloads(e, n) {
      try {
        return { status: `ok`, data: await t(`cancel_app_downloads`, { appId: e, surface: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setRetryCanceledUpdates(e) {
      try {
        return { status: `ok`, data: await t(`set_retry_canceled_updates`, { enabled: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getBuildLabel() {
      try {
        return { status: `ok`, data: await t(`get_build_label`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setBuildLabel(e) {
      try {
        return { status: `ok`, data: await t(`set_build_label`, { label: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async triggerUpdateCheck() {
      try {
        return { status: `ok`, data: await t(`trigger_update_check`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async prioritizeDownload(e) {
      try {
        return { status: `ok`, data: await t(`prioritize_download`, { operationId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async reorderDownload(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`reorder_download`, { operationId: e, targetIndex: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async deprioritizeDownload(e) {
      try {
        return { status: `ok`, data: await t(`deprioritize_download`, { operationId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async resumeDownload(e) {
      try {
        return { status: `ok`, data: await t(`resume_download`, { operationId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async resumeIncompleteInstall(e) {
      try {
        return { status: `ok`, data: await t(`resume_incomplete_install`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getInterruptedUpdateSize(e) {
      try {
        return { status: `ok`, data: await t(`get_interrupted_update_size`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getDownloads(e) {
      try {
        return { status: `ok`, data: await t(`get_downloads`, { paused: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getDownloadQueueState() {
      try {
        return { status: `ok`, data: await t(`get_download_queue_state`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async isSignedOutInstall(e) {
      try {
        return { status: `ok`, data: await t(`is_signed_out_install`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async preauthSkipsWelcome() {
      try {
        return { status: `ok`, data: await t(`preauth_skips_welcome`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async pendingInstallDrivePrompt() {
      return await t(`pending_install_drive_prompt`);
    },
    async answerInstallDrivePrompt(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`answer_install_drive_prompt`, { promptId: e, root: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getManifestInfo(e, n, r) {
      try {
        return {
          status: `ok`,
          data: await t(`get_manifest_info`, { appId: e, selectedTags: n, purpose: r }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getInstallPathDepth(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`get_install_path_depth`, { appId: e, selectedTags: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async prefetchManifest(e, n) {
      try {
        return { status: `ok`, data: await t(`prefetch_manifest`, { appId: e, hold: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getSelectiveDownloadInfo(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`get_selective_download_info`, { appId: e, purpose: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async resolveSdSelection(e, n) {
      try {
        return { status: `ok`, data: await t(`resolve_sd_selection`, { appId: e, requested: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async launchGame(e, n, r, i, a, o, s) {
      try {
        return {
          status: `ok`,
          data: await t(`launch_game`, {
            appId: e,
            extraLaunchOptionId: n,
            source: r,
            catalogRefresh: i,
            prereqChoice: a,
            playOffline: o,
            ownershipRetry: s,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async launchOwnershipTakePending() {
      return await t(`launch_ownership_take_pending`);
    },
    async claimFreeGame(e) {
      try {
        return { status: `ok`, data: await t(`claim_free_game`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async launchAuthUnavailableTakePending() {
      return await t(`launch_auth_unavailable_take_pending`);
    },
    async cabinedLaunchBlockedTakePending() {
      return await t(`cabined_launch_blocked_take_pending`);
    },
    async openFortniteLogs(e) {
      try {
        return { status: `ok`, data: await t(`open_fortnite_logs`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cabinedGateAcknowledge(e) {
      try {
        return { status: `ok`, data: await t(`cabined_gate_acknowledge`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cloudSaveResolve(e, n, r) {
      try {
        return {
          status: `ok`,
          data: await t(`cloud_save_resolve`, { appId: e, questionId: n, choice: r }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cloudSaveProbe(e) {
      try {
        return { status: `ok`, data: await t(`cloud_save_probe`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cloudSaveDebugUpload(e) {
      try {
        return { status: `ok`, data: await t(`cloud_save_debug_upload`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cloudSaveState(e) {
      try {
        return { status: `ok`, data: await t(`cloud_save_state`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cloudSaveSyncNow(e) {
      try {
        return { status: `ok`, data: await t(`cloud_save_sync_now`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cloudSaveStopDownload(e) {
      try {
        return { status: `ok`, data: await t(`cloud_save_stop_download`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cloudSaveOpenFolder(e) {
      try {
        return { status: `ok`, data: await t(`cloud_save_open_folder`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setCloudSaveEnabled(e, n) {
      try {
        return { status: `ok`, data: await t(`set_cloud_save_enabled`, { appId: e, enabled: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async openInstallLocation(e) {
      try {
        return { status: `ok`, data: await t(`open_install_location`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async prefetchExchangeCode() {
      try {
        return { status: `ok`, data: await t(`prefetch_exchange_code`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setNetworkReachable(e) {
      await t(`set_network_reachable`, { reachable: e });
    },
    async uninstallGame(e, n) {
      try {
        return { status: `ok`, data: await t(`uninstall_game`, { appId: e, deleteCompatData: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getInstallDiskSizes() {
      try {
        return { status: `ok`, data: await t(`get_install_disk_sizes`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getInstallStateHealth() {
      try {
        return { status: `ok`, data: await t(`get_install_state_health`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getKeptContentNotice() {
      try {
        return { status: `ok`, data: await t(`get_kept_content_notice`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async dismissKeptContentNotice() {
      try {
        return { status: `ok`, data: await t(`dismiss_kept_content_notice`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async refreshInstallDiskSize(e) {
      try {
        return { status: `ok`, data: await t(`refresh_install_disk_size`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async refreshPartnerInstallDiskSize(e) {
      try {
        return { status: `ok`, data: await t(`refresh_partner_install_disk_size`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getStartupInfo() {
      try {
        return { status: `ok`, data: await t(`get_startup_info`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async recordFrontendStartupPhase(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`record_frontend_startup_phase`, { phase: e, ms: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getApplabel() {
      try {
        return { status: `ok`, data: await t(`get_applabel`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async perfMonitorSet(e) {
      try {
        return { status: `ok`, data: await t(`perf_monitor_set`, { enabled: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async perfMonitorGetHistory() {
      try {
        return { status: `ok`, data: await t(`perf_monitor_get_history`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeGetSignedInUser() {
      try {
        return { status: `ok`, data: await t(`bridge_get_signed_in_user`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeGetSocialUser() {
      try {
        return { status: `ok`, data: await t(`bridge_get_social_user`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeGetAccessToken() {
      try {
        return { status: `ok`, data: await t(`bridge_get_access_token`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeGetClientVersion() {
      try {
        return { status: `ok`, data: await t(`bridge_get_client_version`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeRequestPurchase(e) {
      try {
        return { status: `ok`, data: await t(`bridge_request_purchase`, { offers: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeRequestPurchaseCart(e) {
      try {
        return { status: `ok`, data: await t(`bridge_request_purchase_cart`, { cart: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeCheckoutComplete(e) {
      try {
        return { status: `ok`, data: await t(`bridge_checkout_complete`, { reason: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeCheckoutReceipt(e) {
      try {
        return { status: `ok`, data: await t(`bridge_checkout_receipt`, { receipt: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeLogWebPerf(e, n, r) {
      try {
        return {
          status: `ok`,
          data: await t(`bridge_log_web_perf`, { label: e, metric: n, ms: r }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeNotifyContentLoad(e) {
      try {
        return { status: `ok`, data: await t(`bridge_notify_content_load`, { started: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeNotifyContentPainted(e) {
      try {
        return { status: `ok`, data: await t(`bridge_notify_content_painted`, { label: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeNotifyStoreFirstPaint(e) {
      try {
        return { status: `ok`, data: await t(`bridge_notify_store_first_paint`, { url: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeOpenExternalUrl(e) {
      try {
        return { status: `ok`, data: await t(`bridge_open_external_url`, { url: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeOpenNativeLibrary(e, n, r, i) {
      try {
        return {
          status: `ok`,
          data: await t(`bridge_open_native_library`, {
            offerId: e,
            sandboxId: n,
            sort: r,
            url: i,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabCreateWebview(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`fab_create_webview`, { bounds: e, revealOnLoad: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabWebview(e) {
      try {
        return { status: `ok`, data: await t(`fab_webview`, { action: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabGetStatus() {
      try {
        return { status: `ok`, data: await t(`fab_get_status`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabGetNavigationState() {
      try {
        return { status: `ok`, data: await t(`fab_get_navigation_state`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglGetApiVersion() {
      try {
        return { status: `ok`, data: await t(`fab_egl_get_api_version`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglShowListingOnDisk(e) {
      try {
        return { status: `ok`, data: await t(`fab_egl_show_listing_on_disk`, { path: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglDownloadOndemand(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`fab_egl_download_ondemand`, { url: e, metadata: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglDownloadUnrealListings(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`fab_egl_download_unreal_listings`, { listings: e, metadata: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglGetListings(e, n) {
      try {
        return { status: `ok`, data: await t(`fab_egl_get_listings`, { userid: e, listings: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglSearchLocalListings(e, n, r, i, a, o) {
      try {
        return {
          status: `ok`,
          data: await t(`fab_egl_search_local_listings`, {
            userid: e,
            q: n,
            page: r,
            itemperpage: i,
            formats: a,
            sortby: o,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglExportAsset(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`fab_egl_export_asset`, { listinguid: e, metadata: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglExportBulk(e) {
      try {
        return { status: `ok`, data: await t(`fab_egl_export_bulk`, { params: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglGetSettings() {
      try {
        return { status: `ok`, data: await t(`fab_egl_get_settings`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglSaveSettings(e) {
      try {
        return { status: `ok`, data: await t(`fab_egl_save_settings`, { settings: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglShowLogs() {
      try {
        return { status: `ok`, data: await t(`fab_egl_show_logs`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglRemoveLocalListing(e) {
      try {
        return { status: `ok`, data: await t(`fab_egl_remove_local_listing`, { id: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabListLeftovers(e) {
      try {
        return { status: `ok`, data: await t(`fab_list_leftovers`, { sizes: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabRemoveLeftover(e) {
      try {
        return { status: `ok`, data: await t(`fab_remove_leftover`, { listingUid: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglPrepareAddToProject(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`fab_egl_prepare_add_to_project`, { listings: e, metadata: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglRevealListingByUid(e) {
      try {
        return { status: `ok`, data: await t(`fab_egl_reveal_listing_by_uid`, { uid: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglPickFolder() {
      try {
        return { status: `ok`, data: await t(`fab_egl_pick_folder`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglPlugin(e, n) {
      try {
        return { status: `ok`, data: await t(`fab_egl_plugin`, { target: e, action: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabUeCompatibleTargets(e, n, r) {
      try {
        return {
          status: `ok`,
          data: await t(`fab_ue_compatible_targets`, {
            listingUid: e,
            compatibility: n,
            distributionMethod: r,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabPlacementsForTarget(e) {
      try {
        return { status: `ok`, data: await t(`fab_placements_for_target`, { target: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabCheckUpdates(e) {
      try {
        return { status: `ok`, data: await t(`fab_check_updates`, { force: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabPlacementAction(e) {
      try {
        return { status: `ok`, data: await t(`fab_placement_action`, { action: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabDetectScan(e) {
      try {
        return { status: `ok`, data: await t(`fab_detect_scan`, { action: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabUeInstallCodePluginToEngine(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`fab_ue_install_code_plugin_to_engine`, { listingUid: e, enginePath: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabUeInstallCodePluginToProject(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`fab_ue_install_code_plugin_to_project`, { listingUid: e, projectPath: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabUeAddToProject(e, n, r, i) {
      try {
        return {
          status: `ok`,
          data: await t(`fab_ue_add_to_project`, {
            listingUid: e,
            targetKind: n,
            targetPath: r,
            options: i,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabUeProjectThumbnail(e) {
      try {
        return { status: `ok`, data: await t(`fab_ue_project_thumbnail`, { projectDir: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async listUeProjects() {
      try {
        return { status: `ok`, data: await t(`list_ue_projects`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async addUeProjectLocation(e) {
      try {
        return { status: `ok`, data: await t(`add_ue_project_location`, { path: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async listUeProjectLocations() {
      try {
        return { status: `ok`, data: await t(`list_ue_project_locations`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async removeUeProjectLocation(e) {
      try {
        return { status: `ok`, data: await t(`remove_ue_project_location`, { path: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async launchUeProject(e, n, r, i) {
      try {
        return {
          status: `ok`,
          data: await t(`launch_ue_project`, {
            uprojectPath: e,
            engineVersion: n,
            enginePath: r,
            source: i,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async revealUeProject(e) {
      try {
        return { status: `ok`, data: await t(`reveal_ue_project`, { uprojectPath: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setUeProjectEngine(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`set_ue_project_engine`, { uprojectPath: e, engineAssociation: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async deleteUeProject(e) {
      try {
        return { status: `ok`, data: await t(`delete_ue_project`, { projectDir: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async revealUeEngine(e) {
      try {
        return { status: `ok`, data: await t(`reveal_ue_engine`, { version: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async listUeLaunchEngines() {
      try {
        return { status: `ok`, data: await t(`list_ue_launch_engines`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async ueProjectsTotalSize(e) {
      try {
        return { status: `ok`, data: await t(`ue_projects_total_size`, { projectDirs: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async ueMissingProjectFiles(e) {
      try {
        return { status: `ok`, data: await t(`ue_missing_project_files`, { descriptorPaths: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async addCustomUeEngine(e) {
      try {
        return { status: `ok`, data: await t(`add_custom_ue_engine`, { path: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async listCustomUeEngines() {
      try {
        return { status: `ok`, data: await t(`list_custom_ue_engines`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async removeCustomUeEngine(e) {
      try {
        return { status: `ok`, data: await t(`remove_custom_ue_engine`, { path: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async launchUeEngine(e, n) {
      try {
        return { status: `ok`, data: await t(`launch_ue_engine`, { path: e, source: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async scanLocalUeEngines() {
      try {
        return { status: `ok`, data: await t(`scan_local_ue_engines`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async openUeEngineDir(e) {
      try {
        return { status: `ok`, data: await t(`open_ue_engine_dir`, { path: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async storeCreateWebview(e, n, r) {
      try {
        return {
          status: `ok`,
          data: await t(`store_create_webview`, { route: e, bounds: n, revealOnLoad: r }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async storeWebview(e) {
      try {
        return { status: `ok`, data: await t(`store_webview`, { action: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async storeNavigateTo(e) {
      try {
        return { status: `ok`, data: await t(`store_navigate_to`, { route: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async storeNav(e) {
      try {
        return { status: `ok`, data: await t(`store_nav`, { action: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async storeGetNavigationState() {
      try {
        return { status: `ok`, data: await t(`store_get_navigation_state`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async storeGetStatus() {
      try {
        return { status: `ok`, data: await t(`store_get_status`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async storeHeartbeat() {
      try {
        return { status: `ok`, data: await t(`store_heartbeat`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async egsZeroTrust(e) {
      try {
        return { status: `ok`, data: await t(`egs_zero_trust`, { action: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async postparty(e) {
      try {
        return { status: `ok`, data: await t(`postparty`, { action: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async shellNav(e) {
      try {
        return { status: `ok`, data: await t(`shell_nav`, { action: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async openUrl(e) {
      try {
        return { status: `ok`, data: await t(`open_url`, { url: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async openAccountLink(e) {
      try {
        return { status: `ok`, data: await t(`open_account_link`, { link: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async quitApp() {
      await t(`quit_app`);
    },
    async relaunch() {
      await t(`relaunch`);
    },
    async isTrayAvailable() {
      return await t(`is_tray_available`);
    },
    async updateTrayMenu(e, n) {
      await t(`update_tray_menu`, { games: e, authenticated: n });
    },
    async setMinimizeToTray(e) {
      try {
        return { status: `ok`, data: await t(`set_minimize_to_tray`, { enabled: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setBackendLocale(e) {
      try {
        return { status: `ok`, data: await t(`set_backend_locale`, { locale: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getDiskFreeSpace(e) {
      try {
        return { status: `ok`, data: await t(`get_disk_free_space`, { path: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getDisplayPath(e) {
      return await t(`get_display_path`, { path: e });
    },
    async checkInstallLocationWritable(e) {
      try {
        return { status: `ok`, data: await t(`check_install_location_writable`, { path: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async listenDiskSpace(e, n) {
      try {
        return { status: `ok`, data: await t(`listen_disk_space`, { action: e, onReading: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getPlatformCapabilities() {
      return await t(`get_platform_capabilities`);
    },
    async getEosSdkVersion() {
      return await t(`get_eos_sdk_version`);
    },
    async getLauncherPath() {
      return await t(`get_launcher_path`);
    },
    async getProcessMemory() {
      return await t(`get_process_memory`);
    },
    async getRuntimeVersions() {
      return await t(`get_runtime_versions`);
    },
    async openThirdPartyNotices() {
      try {
        return { status: `ok`, data: await t(`open_third_party_notices`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getGameSettings(e) {
      try {
        return { status: `ok`, data: await t(`get_game_settings`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setGameSettings(e, n) {
      try {
        return { status: `ok`, data: await t(`set_game_settings`, { appId: e, settings: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getRememberedLaunchChoices(e) {
      try {
        return { status: `ok`, data: await t(`get_remembered_launch_choices`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setRememberedLaunchChoice(e, n, r) {
      try {
        return {
          status: `ok`,
          data: await t(`set_remembered_launch_choice`, { appId: e, choice: n, remembered: r }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async createDesktopShortcut(e, n) {
      try {
        return { status: `ok`, data: await t(`create_desktop_shortcut`, { appId: e, title: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async planGameMove(e, n) {
      try {
        return { status: `ok`, data: await t(`plan_game_move`, { appId: e, destination: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async moveGame(e, n) {
      try {
        return { status: `ok`, data: await t(`move_game`, { appId: e, destination: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cancelGameMove(e) {
      return await t(`cancel_game_move`, { appId: e });
    },
    async describeGameFolder(e) {
      try {
        return { status: `ok`, data: await t(`describe_game_folder`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fixGameFolderPermissions(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`fix_game_folder_permissions`, { appId: e, action: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getLibrarySettings() {
      try {
        return { status: `ok`, data: await t(`get_library_settings`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setLibrarySettings(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`set_library_settings`, { settings: e, userInitiated: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setLibraryItemHidden(e, n) {
      try {
        return { status: `ok`, data: await t(`set_library_item_hidden`, { appId: e, hidden: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getAllProductStates() {
      try {
        return { status: `ok`, data: await t(`get_all_product_states`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getPreloads() {
      try {
        return { status: `ok`, data: await t(`get_preloads`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getIncompleteInstallTrees() {
      try {
        return { status: `ok`, data: await t(`get_incomplete_install_trees`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getExtraLaunchOptions(e) {
      try {
        return { status: `ok`, data: await t(`get_extra_launch_options`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async previewLaunchArgs(e) {
      try {
        return { status: `ok`, data: await t(`preview_launch_args`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async debugSentryLog(e) {
      await t(`debug_sentry_log`, { message: e });
    },
    async debugSentryTestMode() {
      return await t(`debug_sentry_test_mode`);
    },
    async debugSentryTriggerIpcError() {
      try {
        return { status: `ok`, data: await t(`debug_sentry_trigger_ipc_error`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async mockReset() {
      try {
        return { status: `ok`, data: await t(`mock_reset`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async downloadAndInstallUpdate(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`download_and_install_update`, { targetVersion: e, cdnBaseUrls: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async checkLocalUpdateBundle(e) {
      try {
        return { status: `ok`, data: await t(`check_local_update_bundle`, { buildinfoPath: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async patchToLocalBundle(e, n, r, i) {
      try {
        return {
          status: `ok`,
          data: await t(`patch_to_local_bundle`, {
            buildinfoPath: e,
            expectedVersion: n,
            lazy: r,
            run: i,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async takeLaunchPatchVersion() {
      try {
        return { status: `ok`, data: await t(`take_launch_patch_version`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async downloadForcedOnly(e, n, r, i) {
      try {
        return {
          status: `ok`,
          data: await t(`download_forced_only`, {
            targetVersion: e,
            cdnBaseUrls: n,
            userInitiated: r,
            run: i,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async downloadUpdateOnly(e, n, r, i, a) {
      try {
        return {
          status: `ok`,
          data: await t(`download_update_only`, {
            targetVersion: e,
            cdnBaseUrls: n,
            userInitiated: r,
            staffPatch: i,
            run: a,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async installPendingUpdate(e) {
      try {
        return { status: `ok`, data: await t(`install_pending_update`, { expectedFlow: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async discardPendingUpdate(e, n) {
      try {
        return { status: `ok`, data: await t(`discard_pending_update`, { target: e, run: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async beginSelfUpdateSession() {
      try {
        return { status: `ok`, data: await t(`begin_self_update_session`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setSelfUpdateTarget(e, n) {
      try {
        return { status: `ok`, data: await t(`set_self_update_target`, { run: e, wanted: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getPendingUpdateInfo() {
      try {
        return { status: `ok`, data: await t(`get_pending_update_info`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async applyPendingUpdateAtStartup(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`apply_pending_update_at_startup`, {
            expectedTargetVersion: e,
            expectedCdnBaseUrls: n,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getSelfUpdateDevOverride() {
      try {
        return { status: `ok`, data: await t(`get_self_update_dev_override`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getSelfUpdateDisabled() {
      try {
        return { status: `ok`, data: await t(`get_self_update_disabled`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getStableTarget() {
      try {
        return { status: `ok`, data: await t(`get_stable_target`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async checkForLauncherUpdate() {
      try {
        return { status: `ok`, data: await t(`check_for_launcher_update`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async relaunchInstalledApp() {
      try {
        return { status: `ok`, data: await t(`relaunch_installed_app`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getReleaseChannel() {
      try {
        return { status: `ok`, data: await t(`get_release_channel`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setReleaseChannel(e) {
      try {
        return { status: `ok`, data: await t(`set_release_channel`, { channel: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async installProtonRuntime(e) {
      try {
        return { status: `ok`, data: await t(`install_proton_runtime`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cancelProtonInstall() {
      try {
        return { status: `ok`, data: await t(`cancel_proton_install`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getFortniteEacReadiness() {
      try {
        return { status: `ok`, data: await t(`get_fortnite_eac_readiness`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async acknowledgeFortniteEacWarning() {
      try {
        return { status: `ok`, data: await t(`acknowledge_fortnite_eac_warning`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getCompatPrefixSize(e) {
      try {
        return { status: `ok`, data: await t(`get_compat_prefix_size`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getDownloadHistory(e) {
      try {
        return { status: `ok`, data: await t(`get_download_history`, { accountId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async archiveDownloadHistory(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`archive_download_history`, { accountId: e, entries: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async clearDownloadHistory(e) {
      try {
        return { status: `ok`, data: await t(`clear_download_history`, { accountId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getInstallActivity(e) {
      try {
        return { status: `ok`, data: await t(`get_install_activity`, { accountId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async openLogsFolder() {
      try {
        return { status: `ok`, data: await t(`open_logs_folder`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async clearCaches() {
      try {
        return { status: `ok`, data: await t(`clear_caches`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getCacheSize() {
      try {
        return { status: `ok`, data: await t(`get_cache_size`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getLauncherDataRemovalPreview() {
      try {
        return { status: `ok`, data: await t(`get_launcher_data_removal_preview`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async removeLauncherData(e, n) {
      try {
        return {
          status: `ok`,
          data: await t(`remove_launcher_data`, { deleteContent: e, surface: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async verifyGameFiles(e) {
      try {
        return { status: `ok`, data: await t(`verify_game_files`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cancelVerify(e) {
      try {
        return { status: `ok`, data: await t(`cancel_verify`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async deeplinkTakePending() {
      return await t(`deeplink_take_pending`);
    },
    async deeplinkTakePendingUninstall() {
      return await t(`deeplink_take_pending_uninstall`);
    },
    async deeplinkTakePendingInstall() {
      return await t(`deeplink_take_pending_install`);
    },
    async deeplinkCancelPendingLaunch(e) {
      await t(`deeplink_cancel_pending_launch`, { appId: e });
    },
    async deeplinkLaunchHeld(e) {
      return await t(`deeplink_launch_held`, { appId: e });
    },
    async fetchWhatsNew(e, n) {
      try {
        return { status: `ok`, data: await t(`fetch_whats_new`, { cdnBase: e, locale: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async detectPreviousLauncher() {
      try {
        return { status: `ok`, data: await t(`detect_previous_launcher`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async runV1Migration() {
      try {
        return { status: `ok`, data: await t(`run_v1_migration`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async previewV1SettingsMigration() {
      try {
        return { status: `ok`, data: await t(`preview_v1_settings_migration`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async runV1SettingsMigration() {
      try {
        return { status: `ok`, data: await t(`run_v1_settings_migration`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getLaunchLocale() {
      try {
        return { status: `ok`, data: await t(`get_launch_locale`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async logEmit(e, n, r, i, a) {
      try {
        return {
          status: `ok`,
          data: await t(`log_emit`, {
            level: e,
            category: n,
            message: r,
            metadataJson: i,
            callSite: a,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setPriorityCovers(e) {
      try {
        return { status: `ok`, data: await t(`set_priority_covers`, { items: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async recacheCover(e, n) {
      try {
        return { status: `ok`, data: await t(`recache_cover`, { cdnUrl: e, md5: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cacheDetailHero(e) {
      try {
        return { status: `ok`, data: await t(`cache_detail_hero`, { sourceUrl: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async prefetchHero(e) {
      try {
        return { status: `ok`, data: await t(`prefetch_hero`, { hero: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getHero(e) {
      try {
        return { status: `ok`, data: await t(`get_hero`, { hero: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async openShellWindow(e, n, r, i, a) {
      try {
        return {
          status: `ok`,
          data: await t(`open_shell_window`, { label: e, route: n, title: r, size: i, minSize: a }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async openWindowsGraphicsSettings() {
      try {
        return { status: `ok`, data: await t(`open_windows_graphics_settings`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialOverlay(e) {
      try {
        return { status: `ok`, data: await t(`social_overlay`, { action: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialPanelDisabled() {
      try {
        return { status: `ok`, data: await t(`social_panel_disabled`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialDockState() {
      return await t(`social_dock_state`);
    },
    async socialPanelSetReserved(e) {
      try {
        return { status: `ok`, data: await t(`social_panel_set_reserved`, { reserved: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialFocusUndockedPanel() {
      return await t(`social_focus_undocked_panel`);
    },
    async socialPanelSizeSettled(e, n) {
      await t(`social_panel_size_settled`, { width: e, reason: n });
    },
    async socialAvatarStart(e, n) {
      await t(`social_avatar_start`, { requestId: e, toastId: n });
    },
    async socialLauncherWindowState() {
      return await t(`social_launcher_window_state`);
    },
    async socialPanelFocus(e) {
      try {
        return { status: `ok`, data: await t(`social_panel_focus`, { entry: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialGetBadgeCount() {
      try {
        return { status: `ok`, data: await t(`social_get_badge_count`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialWebviewConsoleLog(e, n) {
      await t(`social_webview_console_log`, { level: e, message: n });
    },
    async socialChatFocusSelf(e) {
      try {
        return { status: `ok`, data: await t(`social_chat_focus_self`, { signal: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async gameInviteRespond(e, n) {
      try {
        return { status: `ok`, data: await t(`game_invite_respond`, { senderId: e, accept: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async debugSimulateInvite(e) {
      try {
        return { status: `ok`, data: await t(`debug_simulate_invite`, { invite: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialNotificationActioned(e) {
      try {
        return { status: `ok`, data: await t(`social_notification_actioned`, { query: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialReportNotificationOutcome(e, n, r) {
      try {
        return {
          status: `ok`,
          data: await t(`social_report_notification_outcome`, {
            notificationId: e,
            action: n,
            reason: r,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async acknowledgePermissionPrealert(e) {
      try {
        return { status: `ok`, data: await t(`acknowledge_permission_prealert`, { eventId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async pendingPermissionPrealerts() {
      return await t(`pending_permission_prealerts`);
    },
    async socialBridgeGetClientToken() {
      try {
        return { status: `ok`, data: await t(`social_bridge_get_client_token`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeGetVersion() {
      try {
        return { status: `ok`, data: await t(`social_bridge_get_version`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeGetFriendsList() {
      try {
        return { status: `ok`, data: await t(`social_bridge_get_friends_list`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeGetFriendStatus(e) {
      try {
        return { status: `ok`, data: await t(`social_bridge_get_friend_status`, { args: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeHasThirdPartyAccounts(e) {
      try {
        return {
          status: `ok`,
          data: await t(`social_bridge_has_third_party_accounts`, { args: e }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeGetThirdPartyAccounts(e) {
      try {
        return {
          status: `ok`,
          data: await t(`social_bridge_get_third_party_accounts`, { args: e }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeGetThirdPartyFriends(e) {
      try {
        return {
          status: `ok`,
          data: await t(`social_bridge_get_third_party_friends`, { args: e }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeOpenFriendLinking() {
      try {
        return { status: `ok`, data: await t(`social_bridge_open_friend_linking`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeJoinGame(e) {
      try {
        return { status: `ok`, data: await t(`social_bridge_join_game`, { args: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeDeclineGame(e) {
      try {
        return { status: `ok`, data: await t(`social_bridge_decline_game`, { args: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeSetAway() {
      try {
        return { status: `ok`, data: await t(`social_bridge_set_away`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeSetOnline() {
      try {
        return { status: `ok`, data: await t(`social_bridge_set_online`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeGetOnlineStatus() {
      try {
        return { status: `ok`, data: await t(`social_bridge_get_online_status`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeSetShowNotificationsEnabled(e) {
      try {
        return {
          status: `ok`,
          data: await t(`social_bridge_set_show_notifications_enabled`, { args: e }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeIsShowNotificationsEnabled() {
      try {
        return { status: `ok`, data: await t(`social_bridge_is_show_notifications_enabled`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeGetFeatures() {
      try {
        return { status: `ok`, data: await t(`social_bridge_get_features`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeSendIntent(e) {
      try {
        return { status: `ok`, data: await t(`social_bridge_send_intent`, { args: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeNotify(e) {
      try {
        return { status: `ok`, data: await t(`social_bridge_notify`, { notification: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeSetBadgeCounter(e) {
      try {
        return { status: `ok`, data: await t(`social_bridge_set_badge_counter`, { args: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeGetBadgeCounter() {
      try {
        return { status: `ok`, data: await t(`social_bridge_get_badge_counter`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeRegisterResponseCallback() {
      try {
        return { status: `ok`, data: await t(`social_bridge_register_response_callback`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeRegisterStatesListener(e) {
      try {
        return {
          status: `ok`,
          data: await t(`social_bridge_register_states_listener`, { args: e }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeRegisterNotificationActioned() {
      try {
        return { status: `ok`, data: await t(`social_bridge_register_notification_actioned`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeRegisterBadgeCounterUpdateActioned() {
      try {
        return {
          status: `ok`,
          data: await t(`social_bridge_register_badge_counter_update_actioned`),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeShowSocial() {
      try {
        return { status: `ok`, data: await t(`social_bridge_show_social`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeHideSocial() {
      try {
        return { status: `ok`, data: await t(`social_bridge_hide_social`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeIsSocialVisible() {
      try {
        return { status: `ok`, data: await t(`social_bridge_is_social_visible`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeFocusLauncher(e) {
      try {
        return { status: `ok`, data: await t(`social_bridge_focus_launcher`, { direction: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgePanelCloseRequested() {
      try {
        return { status: `ok`, data: await t(`social_bridge_panel_close_requested`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeTakePendingFocusEntry() {
      try {
        return { status: `ok`, data: await t(`bridge_take_pending_focus_entry`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async storeWebviewFocus(e) {
      try {
        return { status: `ok`, data: await t(`store_webview_focus`, { entry: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async storeBridgeFocusLauncher(e) {
      try {
        return { status: `ok`, data: await t(`store_bridge_focus_launcher`, { direction: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabWebviewFocus(e) {
      try {
        return { status: `ok`, data: await t(`fab_webview_focus`, { entry: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabBridgeFocusLauncher(e) {
      try {
        return { status: `ok`, data: await t(`fab_bridge_focus_launcher`, { direction: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async shellReclaimFocus() {
      try {
        return { status: `ok`, data: await t(`shell_reclaim_focus`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setLayout(e, n, r, i, a, o) {
      try {
        return {
          status: `ok`,
          data: await t(`set_layout`, {
            contentHole: e,
            socialHole: n,
            interactive: r,
            devicePixelRatio: i,
            cssViewportWidth: a,
            cssViewportHeight: o,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async raiseShell() {
      await t(`raise_shell`);
    },
    async toastHardenWindow() {
      try {
        return { status: `ok`, data: await t(`toast_harden_window`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async toastReposition(e, n) {
      try {
        return { status: `ok`, data: await t(`toast_reposition`, { width: e, height: n }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async toastFocusLauncher() {
      await t(`toast_focus_launcher`);
    },
    async toastReveal() {
      await t(`toast_reveal`);
    },
    async getOsDoNotDisturb() {
      return await t(`get_os_do_not_disturb`);
    },
    async getFeatureFlags() {
      try {
        return { status: `ok`, data: await t(`get_feature_flags`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getFlagOverrides() {
      try {
        return { status: `ok`, data: await t(`get_flag_overrides`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getAbsentFlagKeys() {
      try {
        return { status: `ok`, data: await t(`get_absent_flag_keys`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getExperimentAssignments() {
      try {
        return { status: `ok`, data: await t(`get_experiment_assignments`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async acceptEula(e) {
      try {
        return { status: `ok`, data: await t(`accept_eula`, { promptId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async dismissEula(e) {
      try {
        return { status: `ok`, data: await t(`dismiss_eula`, { promptId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
  },
  s = c({
    authStateChangedEvent: `auth-state-changed-event`,
    cabinedLaunchBlockedEvent: `cabined-launch-blocked-event`,
    cabinedModeChangedEvent: `cabined-mode-changed-event`,
    catalogItemCachedEvent: `catalog-item-cached-event`,
    catalogUpdatedEvent: `catalog-updated-event`,
    checkoutOverlayVisibilityEvent: `checkout-overlay-visibility-event`,
    cloudSaveDecisionRequiredEvent: `cloud-save-decision-required-event`,
    cloudSaveDownloadEvent: `cloud-save-download-event`,
    cloudSaveSyncStateEvent: `cloud-save-sync-state-event`,
    cloudSaveUploadStateEvent: `cloud-save-upload-state-event`,
    controllerPlayerProductsChangedEvent: `controller-player-products-changed-event`,
    customEnginesUpdatedEvent: `custom-engines-updated-event`,
    deepLinkInstallEvent: `deep-link-install-event`,
    deepLinkNavigateEvent: `deep-link-navigate-event`,
    deepLinkUninstallEvent: `deep-link-uninstall-event`,
    deferredLaunchFailedEvent: `deferred-launch-failed-event`,
    downloadProgressEvent: `download-progress-event`,
    downloadQueueStateEvent: `download-queue-state-event`,
    driveFullEvent: `drive-full-event`,
    enginesUpdatedEvent: `engines-updated-event`,
    eulaPromptClosedEvent: `eula-prompt-closed-event`,
    eulaPromptEvent: `eula-prompt-event`,
    experimentAssignmentsChangedEvent: `experiment-assignments-changed-event`,
    externalLibraryUpdatedEvent: `external-library-updated-event`,
    flagChangedEvent: `flag-changed-event`,
    folderUpdateHeldEvent: `folder-update-held-event`,
    fortniteEacWarningEvent: `fortnite-eac-warning-event`,
    fortniteLinuxUnavailableEvent: `fortnite-linux-unavailable-event`,
    frontendDebugWantedChanged: `frontend-debug-wanted-changed`,
    gameMoveProgressEvent: `game-move-progress-event`,
    gameNotOwnedEvent: `game-not-owned-event`,
    gameStateChangedEvent: `game-state-changed-event`,
    globalSettingsChangedEvent: `global-settings-changed-event`,
    idleStateChangedEvent: `idle-state-changed-event`,
    imageCachedEvent: `image-cached-event`,
    imageMirrorDetectedEvent: `image-mirror-detected-event`,
    installDiskSizesUpdatedEvent: `install-disk-sizes-updated-event`,
    installDrivePromptEvent: `install-drive-prompt-event`,
    installScanCompletedEvent: `install-scan-completed-event`,
    installScanProgressEvent: `install-scan-progress-event`,
    lastPlayedRekeyedEvent: `last-played-rekeyed-event`,
    lateBrowserSignInEvent: `late-browser-sign-in-event`,
    launchAuthUnavailableEvent: `launch-auth-unavailable-event`,
    launchOwnershipCheckingEvent: `launch-ownership-checking-event`,
    ldStatusChangedEvent: `ld-status-changed-event`,
    libraryUpdatedEvent: `library-updated-event`,
    openNativeLibraryEvent: `open-native-library-event`,
    osDoNotDisturbChangedEvent: `os-do-not-disturb-changed-event`,
    partnerAccountLinkCompletedEvent: `partner-account-link-completed-event`,
    partnerInstallDispatchedEvent: `partner-install-dispatched-event`,
    partnerTitleStateChangedEvent: `partner-title-state-changed-event`,
    partnerTitlesStaleEvent: `partner-titles-stale-event`,
    permissionPreAlertCanceledEvent: `permission-pre-alert-canceled-event`,
    permissionPreAlertEvent: `permission-pre-alert-event`,
    platformAvailabilityEvent: `platform-availability-event`,
    playHistoryCarriedEvent: `play-history-carried-event`,
    playtimePublishedEvent: `playtime-published-event`,
    postpartyThumbnailReady: `postparty-thumbnail-ready`,
    postpartyVideoProgress: `postparty-video-progress`,
    preloadsChangedEvent: `preloads-changed-event`,
    prereqFailedEvent: `prereq-failed-event`,
    productStateChangedEvent: `product-state-changed-event`,
    protonInstallProgressEvent: `proton-install-progress-event`,
    protonRuntimeRequiredEvent: `proton-runtime-required-event`,
    releaseChannelChangedEvent: `release-channel-changed-event`,
    selectiveDownloadInfoUpdatedEvent: `selective-download-info-updated-event`,
    selfUpdateDownloadProgressEvent: `self-update-download-progress-event`,
    stableTargetChangedEvent: `stable-target-changed-event`,
    staffEligibilityChangedEvent: `staff-eligibility-changed-event`,
    storeAuthInjectedEvent: `store-auth-injected-event`,
    toolsUpdatedEvent: `tools-updated-event`,
    ueGatesUpdatedEvent: `ue-gates-updated-event`,
    ueProjectsMeasuredEvent: `ue-projects-measured-event`,
    verifyRepairStartedEvent: `verify-repair-started-event`,
    wholeBuildSizeChangedEvent: `whole-build-size-changed-event`,
    windowSnapInteraction: `window-snap-interaction`,
  });
function c(e) {
  return new Proxy(
    {},
    {
      get: (t, a) => {
        let o = e[a];
        return new Proxy(() => {}, {
          apply: (e, t, [n]) => ({
            listen: (e) => n.listen(o, e),
            once: (e) => n.once(o, e),
            emit: (e) => n.emit(o, e),
          }),
          get: (e, t) => {
            switch (t) {
              case `listen`:
                return (e) => i(o, e);
              case `once`:
                return (e) => r(o, e);
              case `emit`:
                return (e) => n(o, e);
            }
          },
        });
      },
    },
  );
}
export { o as n, s as r, a as t };
//# sourceMappingURL=bindings.js.map
