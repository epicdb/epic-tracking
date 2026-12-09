import { c as e, i as t } from "./global.js";
import { Pt as n } from "./notificationStore.js";
import { j as r } from "./ipc.js";
import { n as i } from "./bindings.js";
import { n as a, t as o } from "./unwrapResult.js";
var s = {
  sidebarSelection: `library`,
  isDownloadIndicatorVisible: !1,
  theme: `dark`,
  accountId: null,
  ueSectionCollapsed: {},
  pinnedProjects: [],
  projectRenames: {},
  desktopShortcutOnInstall: !0,
  ueModuleViewMode: `grid`,
  fabAddToProjectViewMode: `list`,
  ueToolsViewMode: `grid`,
  ueProjectsViewMode: `grid`,
  ueProjectsHiddenColumns: [],
  ueToolsHiddenColumns: [],
  clipsShown: !1,
  clipsExpiryReminderShown: !1,
};
function c(e, t) {
  return `${e}_${t ?? `anonymous`}`;
}
var l = `EGS_UI_PREFS`;
function u(t, r, i) {
  e(i instanceof o ? `warn` : `debug`, t, r, n(i));
}
function d(e) {
  return {
    sidebarSelection: e.sidebarSelection,
    theme: e.theme,
    isDownloadIndicatorVisible: e.isDownloadIndicatorVisible,
    ueSectionCollapsed: e.ueSectionCollapsed,
    pinnedProjects: e.pinnedProjects,
    projectRenames: e.projectRenames,
    desktopShortcutOnInstall: e.desktopShortcutOnInstall,
    ueModuleViewMode: e.ueModuleViewMode,
    fabAddToProjectViewMode: e.fabAddToProjectViewMode,
    ueToolsViewMode: e.ueToolsViewMode,
    ueProjectsViewMode: e.ueProjectsViewMode,
    ueProjectsHiddenColumns: e.ueProjectsHiddenColumns,
    ueToolsHiddenColumns: e.ueToolsHiddenColumns,
    clipsShown: e.clipsShown,
    clipsExpiryReminderShown: e.clipsExpiryReminderShown,
  };
}
var f = t()(
  r(
    (e) => ({
      ...s,
      preferencesLoaded: !1,
      preferencesAccountId: null,
      setSidebarSelection: (t) => e({ sidebarSelection: t }),
      setDownloadIndicatorVisible: (t) => e({ isDownloadIndicatorVisible: t }),
      setTheme: (t) => e({ theme: t }),
      setAccountId: (t) => e({ accountId: t }),
      toggleUeSection: (t) =>
        e((e) => ({
          ueSectionCollapsed: { ...e.ueSectionCollapsed, [t]: !e.ueSectionCollapsed[t] },
        })),
      renameProject: (t, n) =>
        e((e) => {
          let r = n.trim(),
            i = { ...e.projectRenames };
          return r ? (i[t] = r) : delete i[t], { projectRenames: i };
        }),
      togglePinnedProject: (t) =>
        e((e) => ({
          pinnedProjects: e.pinnedProjects.includes(t)
            ? e.pinnedProjects.filter((e) => e !== t)
            : [...e.pinnedProjects, t],
        })),
      setDesktopShortcutOnInstall: (t) => e({ desktopShortcutOnInstall: t }),
      setUeModuleViewMode: (t) => e({ ueModuleViewMode: t }),
      setFabAddToProjectViewMode: (t) => e({ fabAddToProjectViewMode: t }),
      setUeToolsViewMode: (t) => e({ ueToolsViewMode: t }),
      setUeProjectsViewMode: (t) => e({ ueProjectsViewMode: t }),
      setClipsShown: (t) => e({ clipsShown: t }),
      markClipsExpiryReminderShown: () => e({ clipsExpiryReminderShown: !0 }),
      toggleUeProjectsColumn: (t) =>
        e((e) => ({
          ueProjectsHiddenColumns: e.ueProjectsHiddenColumns.includes(t)
            ? e.ueProjectsHiddenColumns.filter((e) => e !== t)
            : [...e.ueProjectsHiddenColumns, t],
        })),
      toggleUeToolsColumn: (t) =>
        e((e) => ({
          ueToolsHiddenColumns: e.ueToolsHiddenColumns.includes(t)
            ? e.ueToolsHiddenColumns.filter((e) => e !== t)
            : [...e.ueToolsHiddenColumns, t],
        })),
    }),
    { name: `ui-store` },
  ),
);
async function p() {
  try {
    let e = f.getState(),
      t = c(l, e.accountId);
    a(await i.setUiPreferences(t, d(e)));
  } catch (e) {
    u(`App.UiStateSaveFailed`, `Failed to persist UI state`, e);
  }
}
var m = 0;
async function h(t) {
  let r = ++m;
  try {
    let n = c(l, t),
      o = a(await i.getUiPreferences(n));
    if (r !== m) {
      e(
        `debug`,
        `App.UiStateLoadSuperseded`,
        `dropped a UI preferences load an account switch overtook`,
      );
      return;
    }
    f.setState({ ...s, ...o, accountId: t, preferencesLoaded: !0, preferencesAccountId: t });
  } catch (i) {
    if (r !== m) {
      e(
        `debug`,
        `App.UiStateLoadSuperseded`,
        `dropped a failed UI preferences load an account switch overtook`,
        n(i),
      );
      return;
    }
    f.setState({ ...s, accountId: t, preferencesLoaded: !0, preferencesAccountId: null }),
      u(`App.UiStateLoadFailed`, `Failed to load persisted UI state (expected in browser mode)`, i);
  }
}
function g() {
  let e = null,
    t = f.subscribe(() => {
      e && clearTimeout(e),
        (e = setTimeout(() => {
          (e = null), p();
        }, 500));
    });
  return () => {
    t(), e !== null && (clearTimeout(e), (e = null), p());
  };
}
export { h as n, f as r, g as t };
//# sourceMappingURL=uiStore.js.map
