import { n as e } from "./rolldown-runtime.js";
import { d as t, h as n, m as r, y as i } from "./global.js";
var a = e({ commands: () => o }),
  o = {
    async startInstallScan(e) {
      try {
        return { status: `ok`, data: await i(`start_install_scan`, { origin: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getInstallScanState() {
      try {
        return { status: `ok`, data: await i(`get_install_scan_state`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cancelInstallScan() {
      try {
        return { status: `ok`, data: await i(`cancel_install_scan`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async installScanHasCompleted() {
      try {
        return { status: `ok`, data: await i(`install_scan_has_completed`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async installScanOwed() {
      try {
        return { status: `ok`, data: await i(`install_scan_owed`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async v1UninstallOffer(e) {
      try {
        return { status: `ok`, data: await i(`v1_uninstall_offer`, { surface: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async prepareV1Removal() {
      try {
        return { status: `ok`, data: await i(`prepare_v1_removal`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async runV1Uninstall(e) {
      try {
        return { status: `ok`, data: await i(`run_v1_uninstall`, { surface: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async declineV1Uninstall(e) {
      try {
        return { status: `ok`, data: await i(`decline_v1_uninstall`, { exitRoute: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async dismissV1OutOfTries() {
      try {
        return { status: `ok`, data: await i(`dismiss_v1_out_of_tries`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async revealPreviousLauncher() {
      try {
        return { status: `ok`, data: await i(`reveal_previous_launcher`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getExternalLibrary() {
      try {
        return { status: `ok`, data: await i(`get_external_library`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getExternalSourceStates() {
      try {
        return { status: `ok`, data: await i(`get_external_source_states`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setExternalSourceEnabled(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`set_external_source_enabled`, { source: e, enabled: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async startExternalDiscovery(e) {
      try {
        return { status: `ok`, data: await i(`start_external_discovery`, { source: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async launchExternalGame(e) {
      try {
        return { status: `ok`, data: await i(`launch_external_game`, { id: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async hideExternalItem(e) {
      try {
        return { status: `ok`, data: await i(`hide_external_item`, { id: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async unhideExternalItem(e) {
      try {
        return { status: `ok`, data: await i(`unhide_external_item`, { id: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getExternalGameMetadata(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`get_external_game_metadata`, { source: e, title: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async addManualApplication(e) {
      try {
        return { status: `ok`, data: await i(`add_manual_application`, { path: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async removeManualApplication(e) {
      try {
        return { status: `ok`, data: await i(`remove_manual_application`, { id: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getPartnerTitles() {
      try {
        return { status: `ok`, data: await i(`get_partner_titles`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async openPartnerAccountLink(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`open_partner_account_link`, { provider: e, pageStrings: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async beginPartnerClientAcquisition(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`begin_partner_client_acquisition`, { appId: e, action: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cancelPartnerClientAcquisition(e) {
      try {
        return { status: `ok`, data: await i(`cancel_partner_client_acquisition`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async endPartnerInstallWait(e) {
      try {
        return { status: `ok`, data: await i(`end_partner_install_wait`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async redeemPartnerCodes(e) {
      try {
        return { status: `ok`, data: await i(`redeem_partner_codes`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async authSignInBrowser(e, t, n) {
      try {
        return {
          status: `ok`,
          data: await i(`auth_sign_in_browser`, {
            pageStrings: e,
            createAccount: t,
            signInLink: n,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async authChangeAccount() {
      try {
        return { status: `ok`, data: await i(`auth_change_account`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async authCancelBrowserSignIn(e) {
      try {
        return { status: `ok`, data: await i(`auth_cancel_browser_sign_in`, { source: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async authForceRefresh() {
      try {
        return { status: `ok`, data: await i(`auth_force_refresh`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async authSignOut() {
      try {
        return { status: `ok`, data: await i(`auth_sign_out`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async authGetState() {
      try {
        return { status: `ok`, data: await i(`auth_get_state`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async authHasCachedSession() {
      try {
        return { status: `ok`, data: await i(`auth_has_cached_session`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async authRecheckCabinedMode() {
      try {
        return { status: `ok`, data: await i(`auth_recheck_cabined_mode`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async authOpenParentalConsent() {
      try {
        return { status: `ok`, data: await i(`auth_open_parental_consent`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getBuildBranch() {
      return await i(`get_build_branch`);
    },
    async setWindowSnapBounds(e) {
      try {
        return { status: `ok`, data: await i(`set_window_snap_bounds`, { bounds: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async listCollections() {
      try {
        return { status: `ok`, data: await i(`list_collections`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async listCollectionItems(e) {
      try {
        return { status: `ok`, data: await i(`list_collection_items`, { collectionId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async createCollection(e) {
      try {
        return { status: `ok`, data: await i(`create_collection`, { name: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async renameCollection(e, t) {
      try {
        return { status: `ok`, data: await i(`rename_collection`, { collectionId: e, name: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async deleteCollection(e) {
      try {
        return { status: `ok`, data: await i(`delete_collection`, { collectionId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async reorderCollections(e) {
      try {
        return { status: `ok`, data: await i(`reorder_collections`, { orderedCollectionIds: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setCollectionItem(e, t, n, r) {
      try {
        return {
          status: `ok`,
          data: await i(`set_collection_item`, {
            collectionId: e,
            sandbox: t,
            catalogId: n,
            member: r,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getAppConfiguration(e) {
      try {
        return { status: `ok`, data: await i(`get_app_configuration`, { parentAppId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getCatalog() {
      try {
        return { status: `ok`, data: await i(`get_catalog`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async refreshCatalogFromServer() {
      try {
        return { status: `ok`, data: await i(`refresh_catalog_from_server`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async refreshCatalogItem(e) {
      try {
        return { status: `ok`, data: await i(`refresh_catalog_item`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setAppConfiguration(e, t, n) {
      try {
        return {
          status: `ok`,
          data: await i(`set_app_configuration`, { parentAppId: e, configs: t, allowUninstall: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getDlcInstallationPools(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`get_dlc_installation_pools`, { parentAppId: e, items: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getDlcManifestSizes(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`get_dlc_manifest_sizes`, { parentAppId: e, items: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getInstalledGames() {
      try {
        return { status: `ok`, data: await i(`get_installed_games`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getLibrary(e) {
      try {
        return { status: `ok`, data: await i(`get_library`, { forceRefresh: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getLibraryBootBundle() {
      try {
        return { status: `ok`, data: await i(`get_library_boot_bundle`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getLibraryFullBundle() {
      try {
        return { status: `ok`, data: await i(`get_library_full_bundle`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getStoreProductArt(e) {
      try {
        return { status: `ok`, data: await i(`get_store_product_art`, { namespace: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getStorePageSlug(e) {
      try {
        return { status: `ok`, data: await i(`get_store_page_slug`, { namespace: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getFnDeploymentInfo(e) {
      try {
        return { status: `ok`, data: await i(`get_fn_deployment_info`, { catalogItemId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getStoreTags(e, t) {
      try {
        return { status: `ok`, data: await i(`get_store_tags`, { groupName: e, locale: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async listEngineVersions() {
      try {
        return { status: `ok`, data: await i(`list_engine_versions`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async checkEngineInstallRequirements(e) {
      try {
        return { status: `ok`, data: await i(`check_engine_install_requirements`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async checkEngineInstallRequirementsBulk(e) {
      try {
        return {
          status: `ok`,
          data: await i(`check_engine_install_requirements_bulk`, { appIds: e }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async listEnginePlugins(e) {
      try {
        return { status: `ok`, data: await i(`list_engine_plugins`, { engineAppId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setEnginePluginInstalled(e, t, n) {
      try {
        return {
          status: `ok`,
          data: await i(`set_engine_plugin_installed`, {
            engineAppId: e,
            pluginAppId: t,
            shouldBeInstalled: n,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async acquireEngineEntitlement(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`acquire_engine_entitlement`, { appId: e, eulaKey: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async listUeTools() {
      try {
        return { status: `ok`, data: await i(`list_ue_tools`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async checkToolInstallRequirementsBulk(e) {
      try {
        return {
          status: `ok`,
          data: await i(`check_tool_install_requirements_bulk`, { appIds: e }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async acquireToolEntitlement(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`acquire_tool_entitlement`, { appId: e, eulaKey: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async acquireUefnEntitlement() {
      try {
        return { status: `ok`, data: await i(`acquire_uefn_entitlement`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async launchUefnProject(e, t, n, r, a) {
      try {
        return {
          status: `ok`,
          data: await i(`launch_uefn_project`, {
            appId: e,
            descriptorPath: t,
            source: n,
            catalogRefresh: r,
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
        return { status: `ok`, data: await i(`get_ue_news_feed`, { query: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async submitFeedback(e) {
      try {
        return { status: `ok`, data: await i(`submit_feedback`, { input: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async runInstallCheck(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`run_install_check`, { locale: e, consentVersion: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async downloadDebug(e) {
      try {
        return { status: `ok`, data: await i(`download_debug`, { request: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getFeedbackHistory() {
      try {
        return { status: `ok`, data: await i(`get_feedback_history`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async clearFeedbackHistory() {
      try {
        return { status: `ok`, data: await i(`clear_feedback_history`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getPlatformAvailability() {
      try {
        return { status: `ok`, data: await i(`get_platform_availability`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async probePlatformAvailability(e) {
      try {
        return { status: `ok`, data: await i(`probe_platform_availability`, { appIds: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getPlaytime() {
      try {
        return { status: `ok`, data: await i(`get_playtime`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getLastPlayed() {
      try {
        return { status: `ok`, data: await i(`get_last_played`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getRecentlyPlayed() {
      try {
        return { status: `ok`, data: await i(`get_recently_played`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getRunningGames() {
      try {
        return { status: `ok`, data: await i(`get_running_games`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getSettings() {
      try {
        return { status: `ok`, data: await i(`get_settings`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getUiPreferences(e) {
      try {
        return { status: `ok`, data: await i(`get_ui_preferences`, { key: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setUiPreferences(e, t) {
      try {
        return { status: `ok`, data: await i(`set_ui_preferences`, { key: e, preferences: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getStaffEligibility() {
      try {
        return { status: `ok`, data: await i(`get_staff_eligibility`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getTopBar() {
      try {
        return { status: `ok`, data: await i(`get_top_bar`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async patchSettings(e) {
      try {
        return { status: `ok`, data: await i(`patch_settings`, { patch: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getEnvironmentConfig() {
      try {
        return { status: `ok`, data: await i(`get_environment_config`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setEnvironment(e) {
      try {
        return { status: `ok`, data: await i(`set_environment`, { env: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getSocialOverlayDefaults() {
      try {
        return { status: `ok`, data: await i(`get_social_overlay_defaults`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async installGame(e, t, n, r, a, o) {
      try {
        return {
          status: `ok`,
          data: await i(`install_game`, {
            appId: e,
            installPath: t,
            selectedTags: n,
            secondaryActions: r,
            operationId: a,
            surface: o,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async modifyInstall(e, t) {
      try {
        return { status: `ok`, data: await i(`modify_install`, { appId: e, newTags: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async checkForUpdates(e) {
      try {
        return { status: `ok`, data: await i(`check_for_updates`, { appIds: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async updateGame(e) {
      try {
        return { status: `ok`, data: await i(`update_game`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async pauseDownload(e) {
      try {
        return { status: `ok`, data: await i(`pause_download`, { operationId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cancelDownload(e, t) {
      try {
        return { status: `ok`, data: await i(`cancel_download`, { operationId: e, surface: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cancelAppDownloads(e, t) {
      try {
        return { status: `ok`, data: await i(`cancel_app_downloads`, { appId: e, surface: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setRetryCanceledUpdates(e) {
      try {
        return { status: `ok`, data: await i(`set_retry_canceled_updates`, { enabled: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getBuildLabel() {
      try {
        return { status: `ok`, data: await i(`get_build_label`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setBuildLabel(e) {
      try {
        return { status: `ok`, data: await i(`set_build_label`, { label: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async triggerUpdateCheck() {
      try {
        return { status: `ok`, data: await i(`trigger_update_check`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async prioritizeDownload(e) {
      try {
        return { status: `ok`, data: await i(`prioritize_download`, { operationId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async reorderDownload(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`reorder_download`, { operationId: e, targetIndex: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async deprioritizeDownload(e) {
      try {
        return { status: `ok`, data: await i(`deprioritize_download`, { operationId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async resumeDownload(e) {
      try {
        return { status: `ok`, data: await i(`resume_download`, { operationId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async resumeIncompleteInstall(e) {
      try {
        return { status: `ok`, data: await i(`resume_incomplete_install`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getDownloads(e) {
      try {
        return { status: `ok`, data: await i(`get_downloads`, { paused: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getDownloadQueueState() {
      try {
        return { status: `ok`, data: await i(`get_download_queue_state`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async isSignedOutInstall(e) {
      try {
        return { status: `ok`, data: await i(`is_signed_out_install`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async preauthInstallRequested() {
      try {
        return { status: `ok`, data: await i(`preauth_install_requested`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async pendingInstallDrivePrompt() {
      return await i(`pending_install_drive_prompt`);
    },
    async answerInstallDrivePrompt(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`answer_install_drive_prompt`, { promptId: e, root: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getManifestInfo(e, t, n) {
      try {
        return {
          status: `ok`,
          data: await i(`get_manifest_info`, { appId: e, selectedTags: t, purpose: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getInstallPathDepth(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`get_install_path_depth`, { appId: e, selectedTags: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async prefetchManifest(e, t) {
      try {
        return { status: `ok`, data: await i(`prefetch_manifest`, { appId: e, hold: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getSelectiveDownloadInfo(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`get_selective_download_info`, { appId: e, purpose: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async resolveSdSelection(e, t) {
      try {
        return { status: `ok`, data: await i(`resolve_sd_selection`, { appId: e, requested: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async launchGame(e, t, n, r, a, o) {
      try {
        return {
          status: `ok`,
          data: await i(`launch_game`, {
            appId: e,
            extraLaunchOptionId: t,
            source: n,
            catalogRefresh: r,
            prereqChoice: a,
            playOffline: o,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async openFortniteLogs(e) {
      try {
        return { status: `ok`, data: await i(`open_fortnite_logs`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cabinedGateAcknowledge(e) {
      try {
        return { status: `ok`, data: await i(`cabined_gate_acknowledge`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cloudSaveResolve(e, t, n) {
      try {
        return {
          status: `ok`,
          data: await i(`cloud_save_resolve`, { appId: e, questionId: t, choice: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cloudSaveProbe(e) {
      try {
        return { status: `ok`, data: await i(`cloud_save_probe`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cloudSaveDebugUpload(e) {
      try {
        return { status: `ok`, data: await i(`cloud_save_debug_upload`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cloudSaveState(e) {
      try {
        return { status: `ok`, data: await i(`cloud_save_state`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cloudSaveSyncNow(e) {
      try {
        return { status: `ok`, data: await i(`cloud_save_sync_now`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cloudSaveStopDownload(e) {
      try {
        return { status: `ok`, data: await i(`cloud_save_stop_download`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cloudSaveOpenFolder(e) {
      try {
        return { status: `ok`, data: await i(`cloud_save_open_folder`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setCloudSaveEnabled(e, t) {
      try {
        return { status: `ok`, data: await i(`set_cloud_save_enabled`, { appId: e, enabled: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async openInstallLocation(e) {
      try {
        return { status: `ok`, data: await i(`open_install_location`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async prefetchExchangeCode() {
      try {
        return { status: `ok`, data: await i(`prefetch_exchange_code`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setNetworkReachable(e) {
      await i(`set_network_reachable`, { reachable: e });
    },
    async uninstallGame(e, t) {
      try {
        return { status: `ok`, data: await i(`uninstall_game`, { appId: e, deleteCompatData: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getInstallDiskSizes() {
      try {
        return { status: `ok`, data: await i(`get_install_disk_sizes`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getInstallStateHealth() {
      try {
        return { status: `ok`, data: await i(`get_install_state_health`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getKeptContentNotice() {
      try {
        return { status: `ok`, data: await i(`get_kept_content_notice`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async dismissKeptContentNotice() {
      try {
        return { status: `ok`, data: await i(`dismiss_kept_content_notice`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async refreshInstallDiskSize(e) {
      try {
        return { status: `ok`, data: await i(`refresh_install_disk_size`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async refreshPartnerInstallDiskSize(e) {
      try {
        return { status: `ok`, data: await i(`refresh_partner_install_disk_size`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getStartupInfo() {
      try {
        return { status: `ok`, data: await i(`get_startup_info`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async recordFrontendStartupPhase(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`record_frontend_startup_phase`, { phase: e, ms: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getApplabel() {
      try {
        return { status: `ok`, data: await i(`get_applabel`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async perfMonitorSet(e) {
      try {
        return { status: `ok`, data: await i(`perf_monitor_set`, { enabled: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async perfMonitorGetHistory() {
      try {
        return { status: `ok`, data: await i(`perf_monitor_get_history`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeGetSignedInUser() {
      try {
        return { status: `ok`, data: await i(`bridge_get_signed_in_user`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeGetSocialUser() {
      try {
        return { status: `ok`, data: await i(`bridge_get_social_user`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeGetAccessToken() {
      try {
        return { status: `ok`, data: await i(`bridge_get_access_token`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeGetClientVersion() {
      try {
        return { status: `ok`, data: await i(`bridge_get_client_version`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeRequestPurchase(e) {
      try {
        return { status: `ok`, data: await i(`bridge_request_purchase`, { offers: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeRequestPurchaseCart(e) {
      try {
        return { status: `ok`, data: await i(`bridge_request_purchase_cart`, { cart: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeCheckoutComplete(e) {
      try {
        return { status: `ok`, data: await i(`bridge_checkout_complete`, { reason: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeCheckoutReceipt(e) {
      try {
        return { status: `ok`, data: await i(`bridge_checkout_receipt`, { receipt: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeLogWebPerf(e, t, n) {
      try {
        return {
          status: `ok`,
          data: await i(`bridge_log_web_perf`, { label: e, metric: t, ms: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeNotifyContentLoad(e) {
      try {
        return { status: `ok`, data: await i(`bridge_notify_content_load`, { started: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeNotifyContentPainted(e) {
      try {
        return { status: `ok`, data: await i(`bridge_notify_content_painted`, { label: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeNotifyStoreFirstPaint(e) {
      try {
        return { status: `ok`, data: await i(`bridge_notify_store_first_paint`, { url: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeOpenExternalUrl(e) {
      try {
        return { status: `ok`, data: await i(`bridge_open_external_url`, { url: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeOpenNativeLibrary(e, t, n, r) {
      try {
        return {
          status: `ok`,
          data: await i(`bridge_open_native_library`, {
            offerId: e,
            sandboxId: t,
            sort: n,
            url: r,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabCreateWebview(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`fab_create_webview`, { bounds: e, revealOnLoad: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabWebview(e) {
      try {
        return { status: `ok`, data: await i(`fab_webview`, { action: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabGetStatus() {
      try {
        return { status: `ok`, data: await i(`fab_get_status`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabGetNavigationState() {
      try {
        return { status: `ok`, data: await i(`fab_get_navigation_state`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglGetApiVersion() {
      try {
        return { status: `ok`, data: await i(`fab_egl_get_api_version`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglShowListingOnDisk(e) {
      try {
        return { status: `ok`, data: await i(`fab_egl_show_listing_on_disk`, { path: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglDownloadOndemand(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`fab_egl_download_ondemand`, { url: e, metadata: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglDownloadUnrealListings(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`fab_egl_download_unreal_listings`, { listings: e, metadata: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglGetListings(e, t) {
      try {
        return { status: `ok`, data: await i(`fab_egl_get_listings`, { userid: e, listings: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglSearchLocalListings(e, t, n, r, a, o) {
      try {
        return {
          status: `ok`,
          data: await i(`fab_egl_search_local_listings`, {
            userid: e,
            q: t,
            page: n,
            itemperpage: r,
            formats: a,
            sortby: o,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglExportAsset(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`fab_egl_export_asset`, { listinguid: e, metadata: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglExportBulk(e) {
      try {
        return { status: `ok`, data: await i(`fab_egl_export_bulk`, { params: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglGetSettings() {
      try {
        return { status: `ok`, data: await i(`fab_egl_get_settings`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglSaveSettings(e) {
      try {
        return { status: `ok`, data: await i(`fab_egl_save_settings`, { settings: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglShowLogs() {
      try {
        return { status: `ok`, data: await i(`fab_egl_show_logs`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglRemoveLocalListing(e) {
      try {
        return { status: `ok`, data: await i(`fab_egl_remove_local_listing`, { id: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabListLeftovers(e) {
      try {
        return { status: `ok`, data: await i(`fab_list_leftovers`, { sizes: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabRemoveLeftover(e) {
      try {
        return { status: `ok`, data: await i(`fab_remove_leftover`, { listingUid: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglPrepareAddToProject(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`fab_egl_prepare_add_to_project`, { listings: e, metadata: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglRevealListingByUid(e) {
      try {
        return { status: `ok`, data: await i(`fab_egl_reveal_listing_by_uid`, { uid: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglPickFolder() {
      try {
        return { status: `ok`, data: await i(`fab_egl_pick_folder`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabEglPlugin(e, t) {
      try {
        return { status: `ok`, data: await i(`fab_egl_plugin`, { target: e, action: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabUeCompatibleTargets(e, t, n) {
      try {
        return {
          status: `ok`,
          data: await i(`fab_ue_compatible_targets`, {
            listingUid: e,
            compatibility: t,
            distributionMethod: n,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabPlacementsForTarget(e) {
      try {
        return { status: `ok`, data: await i(`fab_placements_for_target`, { target: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabCheckUpdates(e) {
      try {
        return { status: `ok`, data: await i(`fab_check_updates`, { force: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabPlacementAction(e) {
      try {
        return { status: `ok`, data: await i(`fab_placement_action`, { action: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabDetectScan(e) {
      try {
        return { status: `ok`, data: await i(`fab_detect_scan`, { action: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabUeInstallCodePluginToEngine(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`fab_ue_install_code_plugin_to_engine`, { listingUid: e, enginePath: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabUeInstallCodePluginToProject(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`fab_ue_install_code_plugin_to_project`, { listingUid: e, projectPath: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabUeAddToProject(e, t, n, r) {
      try {
        return {
          status: `ok`,
          data: await i(`fab_ue_add_to_project`, {
            listingUid: e,
            targetKind: t,
            targetPath: n,
            options: r,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabUeProjectThumbnail(e) {
      try {
        return { status: `ok`, data: await i(`fab_ue_project_thumbnail`, { projectDir: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async listUeProjects() {
      try {
        return { status: `ok`, data: await i(`list_ue_projects`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async addUeProjectLocation(e) {
      try {
        return { status: `ok`, data: await i(`add_ue_project_location`, { path: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async listUeProjectLocations() {
      try {
        return { status: `ok`, data: await i(`list_ue_project_locations`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async removeUeProjectLocation(e) {
      try {
        return { status: `ok`, data: await i(`remove_ue_project_location`, { path: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async launchUeProject(e, t, n, r) {
      try {
        return {
          status: `ok`,
          data: await i(`launch_ue_project`, {
            uprojectPath: e,
            engineVersion: t,
            enginePath: n,
            source: r,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async revealUeProject(e) {
      try {
        return { status: `ok`, data: await i(`reveal_ue_project`, { uprojectPath: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setUeProjectEngine(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`set_ue_project_engine`, { uprojectPath: e, engineAssociation: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async deleteUeProject(e) {
      try {
        return { status: `ok`, data: await i(`delete_ue_project`, { projectDir: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async revealUeEngine(e) {
      try {
        return { status: `ok`, data: await i(`reveal_ue_engine`, { version: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async listUeLaunchEngines() {
      try {
        return { status: `ok`, data: await i(`list_ue_launch_engines`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async ueProjectsTotalSize(e) {
      try {
        return { status: `ok`, data: await i(`ue_projects_total_size`, { projectDirs: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async ueMissingProjectFiles(e) {
      try {
        return { status: `ok`, data: await i(`ue_missing_project_files`, { descriptorPaths: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async addCustomUeEngine(e) {
      try {
        return { status: `ok`, data: await i(`add_custom_ue_engine`, { path: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async listCustomUeEngines() {
      try {
        return { status: `ok`, data: await i(`list_custom_ue_engines`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async removeCustomUeEngine(e) {
      try {
        return { status: `ok`, data: await i(`remove_custom_ue_engine`, { path: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async launchUeEngine(e, t) {
      try {
        return { status: `ok`, data: await i(`launch_ue_engine`, { path: e, source: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async scanLocalUeEngines() {
      try {
        return { status: `ok`, data: await i(`scan_local_ue_engines`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async openUeEngineDir(e) {
      try {
        return { status: `ok`, data: await i(`open_ue_engine_dir`, { path: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async storeCreateWebview(e, t, n) {
      try {
        return {
          status: `ok`,
          data: await i(`store_create_webview`, { route: e, bounds: t, revealOnLoad: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async storeWebview(e) {
      try {
        return { status: `ok`, data: await i(`store_webview`, { action: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async storeNavigateTo(e) {
      try {
        return { status: `ok`, data: await i(`store_navigate_to`, { route: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async storeSetBounds(e) {
      try {
        return { status: `ok`, data: await i(`store_set_bounds`, { bounds: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async storeNav(e) {
      try {
        return { status: `ok`, data: await i(`store_nav`, { action: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async storeGetNavigationState() {
      try {
        return { status: `ok`, data: await i(`store_get_navigation_state`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async storeGetStatus() {
      try {
        return { status: `ok`, data: await i(`store_get_status`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async storeHeartbeat() {
      try {
        return { status: `ok`, data: await i(`store_heartbeat`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async egsZeroTrust(e) {
      try {
        return { status: `ok`, data: await i(`egs_zero_trust`, { action: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async postparty(e) {
      try {
        return { status: `ok`, data: await i(`postparty`, { action: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async shellNav(e) {
      try {
        return { status: `ok`, data: await i(`shell_nav`, { action: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async openUrl(e) {
      try {
        return { status: `ok`, data: await i(`open_url`, { url: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async openAccountLink(e) {
      try {
        return { status: `ok`, data: await i(`open_account_link`, { link: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async quitApp() {
      await i(`quit_app`);
    },
    async relaunch() {
      await i(`relaunch`);
    },
    async isTrayAvailable() {
      return await i(`is_tray_available`);
    },
    async updateTrayMenu(e, t) {
      await i(`update_tray_menu`, { games: e, authenticated: t });
    },
    async setMinimizeToTray(e) {
      try {
        return { status: `ok`, data: await i(`set_minimize_to_tray`, { enabled: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setBackendLocale(e) {
      try {
        return { status: `ok`, data: await i(`set_backend_locale`, { locale: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getDiskFreeSpace(e) {
      try {
        return { status: `ok`, data: await i(`get_disk_free_space`, { path: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getDisplayPath(e) {
      return await i(`get_display_path`, { path: e });
    },
    async checkInstallLocationWritable(e) {
      try {
        return { status: `ok`, data: await i(`check_install_location_writable`, { path: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async listenDiskSpace(e, t) {
      try {
        return { status: `ok`, data: await i(`listen_disk_space`, { action: e, onReading: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getPlatformCapabilities() {
      return await i(`get_platform_capabilities`);
    },
    async getEosSdkVersion() {
      return await i(`get_eos_sdk_version`);
    },
    async getLauncherPath() {
      return await i(`get_launcher_path`);
    },
    async getProcessMemory() {
      return await i(`get_process_memory`);
    },
    async getRuntimeVersions() {
      return await i(`get_runtime_versions`);
    },
    async openThirdPartyNotices() {
      try {
        return { status: `ok`, data: await i(`open_third_party_notices`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getGameSettings(e) {
      try {
        return { status: `ok`, data: await i(`get_game_settings`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setGameSettings(e, t) {
      try {
        return { status: `ok`, data: await i(`set_game_settings`, { appId: e, settings: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getRememberedLaunchChoices(e) {
      try {
        return { status: `ok`, data: await i(`get_remembered_launch_choices`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setRememberedLaunchChoice(e, t, n) {
      try {
        return {
          status: `ok`,
          data: await i(`set_remembered_launch_choice`, { appId: e, choice: t, remembered: n }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async createDesktopShortcut(e, t) {
      try {
        return { status: `ok`, data: await i(`create_desktop_shortcut`, { appId: e, title: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async planGameMove(e, t) {
      try {
        return { status: `ok`, data: await i(`plan_game_move`, { appId: e, destination: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async moveGame(e, t) {
      try {
        return { status: `ok`, data: await i(`move_game`, { appId: e, destination: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cancelGameMove(e) {
      return await i(`cancel_game_move`, { appId: e });
    },
    async describeGameFolder(e) {
      try {
        return { status: `ok`, data: await i(`describe_game_folder`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fixGameFolderPermissions(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`fix_game_folder_permissions`, { appId: e, action: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getLibrarySettings() {
      try {
        return { status: `ok`, data: await i(`get_library_settings`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setLibrarySettings(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`set_library_settings`, { settings: e, userInitiated: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setLibraryItemHidden(e, t) {
      try {
        return { status: `ok`, data: await i(`set_library_item_hidden`, { appId: e, hidden: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getAllProductStates() {
      try {
        return { status: `ok`, data: await i(`get_all_product_states`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getPreloads() {
      try {
        return { status: `ok`, data: await i(`get_preloads`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getIncompleteInstallTrees() {
      try {
        return { status: `ok`, data: await i(`get_incomplete_install_trees`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getExtraLaunchOptions(e) {
      try {
        return { status: `ok`, data: await i(`get_extra_launch_options`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async previewLaunchArgs(e) {
      try {
        return { status: `ok`, data: await i(`preview_launch_args`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async debugSentryLog(e) {
      await i(`debug_sentry_log`, { message: e });
    },
    async debugSentryTestMode() {
      return await i(`debug_sentry_test_mode`);
    },
    async debugSentryTriggerIpcError() {
      try {
        return { status: `ok`, data: await i(`debug_sentry_trigger_ipc_error`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async mockReset() {
      try {
        return { status: `ok`, data: await i(`mock_reset`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async downloadAndInstallUpdate(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`download_and_install_update`, { targetVersion: e, cdnBaseUrls: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async checkLocalUpdateBundle(e) {
      try {
        return { status: `ok`, data: await i(`check_local_update_bundle`, { buildinfoPath: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async patchToLocalBundle(e, t, n, r) {
      try {
        return {
          status: `ok`,
          data: await i(`patch_to_local_bundle`, {
            buildinfoPath: e,
            expectedVersion: t,
            lazy: n,
            run: r,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async takeLaunchPatchVersion() {
      try {
        return { status: `ok`, data: await i(`take_launch_patch_version`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async downloadForcedOnly(e, t, n, r) {
      try {
        return {
          status: `ok`,
          data: await i(`download_forced_only`, {
            targetVersion: e,
            cdnBaseUrls: t,
            userInitiated: n,
            run: r,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async downloadUpdateOnly(e, t, n, r, a) {
      try {
        return {
          status: `ok`,
          data: await i(`download_update_only`, {
            targetVersion: e,
            cdnBaseUrls: t,
            userInitiated: n,
            staffPatch: r,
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
        return { status: `ok`, data: await i(`install_pending_update`, { expectedFlow: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async discardPendingUpdate(e, t) {
      try {
        return { status: `ok`, data: await i(`discard_pending_update`, { target: e, run: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async beginSelfUpdateSession() {
      try {
        return { status: `ok`, data: await i(`begin_self_update_session`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setSelfUpdateTarget(e, t) {
      try {
        return { status: `ok`, data: await i(`set_self_update_target`, { run: e, wanted: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getPendingUpdateInfo() {
      try {
        return { status: `ok`, data: await i(`get_pending_update_info`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async applyPendingUpdateAtStartup(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`apply_pending_update_at_startup`, {
            expectedTargetVersion: e,
            expectedCdnBaseUrls: t,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getSelfUpdateDevOverride() {
      try {
        return { status: `ok`, data: await i(`get_self_update_dev_override`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getSelfUpdateDisabled() {
      try {
        return { status: `ok`, data: await i(`get_self_update_disabled`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getStableTarget() {
      try {
        return { status: `ok`, data: await i(`get_stable_target`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async checkForLauncherUpdate() {
      try {
        return { status: `ok`, data: await i(`check_for_launcher_update`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async relaunchInstalledApp() {
      try {
        return { status: `ok`, data: await i(`relaunch_installed_app`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getReleaseChannel() {
      try {
        return { status: `ok`, data: await i(`get_release_channel`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setReleaseChannel(e) {
      try {
        return { status: `ok`, data: await i(`set_release_channel`, { channel: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async installProtonRuntime(e) {
      try {
        return { status: `ok`, data: await i(`install_proton_runtime`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cancelProtonInstall() {
      try {
        return { status: `ok`, data: await i(`cancel_proton_install`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getFortniteEacReadiness() {
      try {
        return { status: `ok`, data: await i(`get_fortnite_eac_readiness`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async acknowledgeFortniteEacWarning() {
      try {
        return { status: `ok`, data: await i(`acknowledge_fortnite_eac_warning`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getCompatPrefixSize(e) {
      try {
        return { status: `ok`, data: await i(`get_compat_prefix_size`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getDownloadHistory(e) {
      try {
        return { status: `ok`, data: await i(`get_download_history`, { accountId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async archiveDownloadHistory(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`archive_download_history`, { accountId: e, entries: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async clearDownloadHistory(e) {
      try {
        return { status: `ok`, data: await i(`clear_download_history`, { accountId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getInstallActivity(e) {
      try {
        return { status: `ok`, data: await i(`get_install_activity`, { accountId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async openLogsFolder() {
      try {
        return { status: `ok`, data: await i(`open_logs_folder`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async clearCaches() {
      try {
        return { status: `ok`, data: await i(`clear_caches`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getCacheSize() {
      try {
        return { status: `ok`, data: await i(`get_cache_size`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getLauncherDataRemovalPreview() {
      try {
        return { status: `ok`, data: await i(`get_launcher_data_removal_preview`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async removeLauncherData(e, t) {
      try {
        return {
          status: `ok`,
          data: await i(`remove_launcher_data`, { deleteContent: e, surface: t }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async verifyGameFiles(e) {
      try {
        return { status: `ok`, data: await i(`verify_game_files`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cancelVerify(e) {
      try {
        return { status: `ok`, data: await i(`cancel_verify`, { appId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async deeplinkTakePending() {
      return await i(`deeplink_take_pending`);
    },
    async deeplinkTakePendingUninstall() {
      return await i(`deeplink_take_pending_uninstall`);
    },
    async deeplinkTakePendingInstall() {
      return await i(`deeplink_take_pending_install`);
    },
    async deeplinkCancelPendingLaunch(e) {
      await i(`deeplink_cancel_pending_launch`, { appId: e });
    },
    async deeplinkLaunchHeld(e) {
      return await i(`deeplink_launch_held`, { appId: e });
    },
    async fetchWhatsNew(e, t) {
      try {
        return { status: `ok`, data: await i(`fetch_whats_new`, { cdnBase: e, locale: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async detectPreviousLauncher() {
      try {
        return { status: `ok`, data: await i(`detect_previous_launcher`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async runV1Migration() {
      try {
        return { status: `ok`, data: await i(`run_v1_migration`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async previewV1SettingsMigration() {
      try {
        return { status: `ok`, data: await i(`preview_v1_settings_migration`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async runV1SettingsMigration() {
      try {
        return { status: `ok`, data: await i(`run_v1_settings_migration`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getLaunchLocale() {
      try {
        return { status: `ok`, data: await i(`get_launch_locale`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async logEmit(e, t, n, r, a) {
      try {
        return {
          status: `ok`,
          data: await i(`log_emit`, {
            level: e,
            category: t,
            message: n,
            metadataJson: r,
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
        return { status: `ok`, data: await i(`set_priority_covers`, { items: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async recacheCover(e, t) {
      try {
        return { status: `ok`, data: await i(`recache_cover`, { cdnUrl: e, md5: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async cacheDetailHero(e) {
      try {
        return { status: `ok`, data: await i(`cache_detail_hero`, { sourceUrl: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async prefetchHero(e) {
      try {
        return { status: `ok`, data: await i(`prefetch_hero`, { hero: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getHero(e) {
      try {
        return { status: `ok`, data: await i(`get_hero`, { hero: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async openShellWindow(e, t, n, r, a) {
      try {
        return {
          status: `ok`,
          data: await i(`open_shell_window`, { label: e, route: t, title: n, size: r, minSize: a }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async openWindowsGraphicsSettings() {
      try {
        return { status: `ok`, data: await i(`open_windows_graphics_settings`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialOverlay(e) {
      try {
        return { status: `ok`, data: await i(`social_overlay`, { action: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialPanelDisabled() {
      try {
        return { status: `ok`, data: await i(`social_panel_disabled`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialDockState() {
      return await i(`social_dock_state`);
    },
    async socialFocusUndockedPanel() {
      return await i(`social_focus_undocked_panel`);
    },
    async socialPanelSizeSettled(e, t) {
      await i(`social_panel_size_settled`, { width: e, reason: t });
    },
    async socialAvatarStart(e, t) {
      await i(`social_avatar_start`, { requestId: e, toastId: t });
    },
    async socialLauncherWindowState() {
      return await i(`social_launcher_window_state`);
    },
    async socialPanelFocus(e) {
      try {
        return { status: `ok`, data: await i(`social_panel_focus`, { entry: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialGetBadgeCount() {
      try {
        return { status: `ok`, data: await i(`social_get_badge_count`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialWebviewConsoleLog(e, t) {
      await i(`social_webview_console_log`, { level: e, message: t });
    },
    async socialChatFocusSelf(e) {
      try {
        return { status: `ok`, data: await i(`social_chat_focus_self`, { signal: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async gameInviteRespond(e, t) {
      try {
        return { status: `ok`, data: await i(`game_invite_respond`, { senderId: e, accept: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async debugSimulateInvite(e) {
      try {
        return { status: `ok`, data: await i(`debug_simulate_invite`, { invite: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialNotificationActioned(e) {
      try {
        return { status: `ok`, data: await i(`social_notification_actioned`, { query: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialReportNotificationOutcome(e, t, n) {
      try {
        return {
          status: `ok`,
          data: await i(`social_report_notification_outcome`, {
            notificationId: e,
            action: t,
            reason: n,
          }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async acknowledgePermissionPrealert(e) {
      try {
        return { status: `ok`, data: await i(`acknowledge_permission_prealert`, { eventId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async pendingPermissionPrealerts() {
      return await i(`pending_permission_prealerts`);
    },
    async socialBridgeGetClientToken() {
      try {
        return { status: `ok`, data: await i(`social_bridge_get_client_token`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeGetVersion() {
      try {
        return { status: `ok`, data: await i(`social_bridge_get_version`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeGetFriendsList() {
      try {
        return { status: `ok`, data: await i(`social_bridge_get_friends_list`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeGetFriendStatus(e) {
      try {
        return { status: `ok`, data: await i(`social_bridge_get_friend_status`, { args: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeHasThirdPartyAccounts(e) {
      try {
        return {
          status: `ok`,
          data: await i(`social_bridge_has_third_party_accounts`, { args: e }),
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
          data: await i(`social_bridge_get_third_party_accounts`, { args: e }),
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
          data: await i(`social_bridge_get_third_party_friends`, { args: e }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeOpenFriendLinking() {
      try {
        return { status: `ok`, data: await i(`social_bridge_open_friend_linking`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeJoinGame(e) {
      try {
        return { status: `ok`, data: await i(`social_bridge_join_game`, { args: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeDeclineGame(e) {
      try {
        return { status: `ok`, data: await i(`social_bridge_decline_game`, { args: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeSetAway() {
      try {
        return { status: `ok`, data: await i(`social_bridge_set_away`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeSetOnline() {
      try {
        return { status: `ok`, data: await i(`social_bridge_set_online`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeGetOnlineStatus() {
      try {
        return { status: `ok`, data: await i(`social_bridge_get_online_status`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeSetShowNotificationsEnabled(e) {
      try {
        return {
          status: `ok`,
          data: await i(`social_bridge_set_show_notifications_enabled`, { args: e }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeIsShowNotificationsEnabled() {
      try {
        return { status: `ok`, data: await i(`social_bridge_is_show_notifications_enabled`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeGetFeatures() {
      try {
        return { status: `ok`, data: await i(`social_bridge_get_features`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeSendIntent(e) {
      try {
        return { status: `ok`, data: await i(`social_bridge_send_intent`, { args: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeNotify(e) {
      try {
        return { status: `ok`, data: await i(`social_bridge_notify`, { notification: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeSetBadgeCounter(e) {
      try {
        return { status: `ok`, data: await i(`social_bridge_set_badge_counter`, { args: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeGetBadgeCounter() {
      try {
        return { status: `ok`, data: await i(`social_bridge_get_badge_counter`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeRegisterResponseCallback() {
      try {
        return { status: `ok`, data: await i(`social_bridge_register_response_callback`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeRegisterStatesListener(e) {
      try {
        return {
          status: `ok`,
          data: await i(`social_bridge_register_states_listener`, { args: e }),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeRegisterNotificationActioned() {
      try {
        return { status: `ok`, data: await i(`social_bridge_register_notification_actioned`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeRegisterBadgeCounterUpdateActioned() {
      try {
        return {
          status: `ok`,
          data: await i(`social_bridge_register_badge_counter_update_actioned`),
        };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeShowSocial() {
      try {
        return { status: `ok`, data: await i(`social_bridge_show_social`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeHideSocial() {
      try {
        return { status: `ok`, data: await i(`social_bridge_hide_social`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeIsSocialVisible() {
      try {
        return { status: `ok`, data: await i(`social_bridge_is_social_visible`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgeFocusLauncher(e) {
      try {
        return { status: `ok`, data: await i(`social_bridge_focus_launcher`, { direction: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async socialBridgePanelCloseRequested() {
      try {
        return { status: `ok`, data: await i(`social_bridge_panel_close_requested`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async bridgeTakePendingFocusEntry() {
      try {
        return { status: `ok`, data: await i(`bridge_take_pending_focus_entry`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async storeWebviewFocus(e) {
      try {
        return { status: `ok`, data: await i(`store_webview_focus`, { entry: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async storeBridgeFocusLauncher(e) {
      try {
        return { status: `ok`, data: await i(`store_bridge_focus_launcher`, { direction: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabWebviewFocus(e) {
      try {
        return { status: `ok`, data: await i(`fab_webview_focus`, { entry: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async fabBridgeFocusLauncher(e) {
      try {
        return { status: `ok`, data: await i(`fab_bridge_focus_launcher`, { direction: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async shellReclaimFocus() {
      try {
        return { status: `ok`, data: await i(`shell_reclaim_focus`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async setLayout(e, t, n, r, a, o) {
      try {
        return {
          status: `ok`,
          data: await i(`set_layout`, {
            contentHole: e,
            socialHole: t,
            interactive: n,
            devicePixelRatio: r,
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
      await i(`raise_shell`);
    },
    async toastHardenWindow() {
      try {
        return { status: `ok`, data: await i(`toast_harden_window`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async toastReposition(e, t) {
      try {
        return { status: `ok`, data: await i(`toast_reposition`, { width: e, height: t }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async toastFocusLauncher() {
      await i(`toast_focus_launcher`);
    },
    async getOsDoNotDisturb() {
      return await i(`get_os_do_not_disturb`);
    },
    async getFeatureFlags() {
      try {
        return { status: `ok`, data: await i(`get_feature_flags`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getFlagOverrides() {
      try {
        return { status: `ok`, data: await i(`get_flag_overrides`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getAbsentFlagKeys() {
      try {
        return { status: `ok`, data: await i(`get_absent_flag_keys`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async getExperimentAssignments() {
      try {
        return { status: `ok`, data: await i(`get_experiment_assignments`) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async acceptEula(e) {
      try {
        return { status: `ok`, data: await i(`accept_eula`, { promptId: e }) };
      } catch (e) {
        if (e instanceof Error) throw e;
        return { status: `error`, error: e };
      }
    },
    async dismissEula(e) {
      try {
        return { status: `ok`, data: await i(`dismiss_eula`, { promptId: e }) };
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
    windowSnapInteraction: `window-snap-interaction`,
  });
function c(e) {
  return new Proxy(
    {},
    {
      get: (i, a) => {
        let o = e[a];
        return new Proxy(() => {}, {
          apply: (e, t, [n]) => ({
            listen: (e) => n.listen(o, e),
            once: (e) => n.once(o, e),
            emit: (e) => n.emit(o, e),
          }),
          get: (e, i) => {
            switch (i) {
              case `listen`:
                return (e) => r(o, e);
              case `once`:
                return (e) => n(o, e);
              case `emit`:
                return (e) => t(o, e);
            }
          },
        });
      },
    },
  );
}
export { o as n, s as r, a as t };
//# sourceMappingURL=bindings.js.map
