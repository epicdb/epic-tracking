import { n as e } from "./rolldown-runtime.js";
import { y as t } from "./global.js";
var n = e({
  arch: () => c,
  eol: () => r,
  exeExtension: () => l,
  family: () => o,
  hostname: () => d,
  locale: () => u,
  platform: () => i,
  type: () => s,
  version: () => a,
});
function r() {
  return window.__TAURI_OS_PLUGIN_INTERNALS__.eol;
}
function i() {
  return window.__TAURI_OS_PLUGIN_INTERNALS__.platform;
}
function a() {
  return window.__TAURI_OS_PLUGIN_INTERNALS__.version;
}
function o() {
  return window.__TAURI_OS_PLUGIN_INTERNALS__.family;
}
function s() {
  return window.__TAURI_OS_PLUGIN_INTERNALS__.os_type;
}
function c() {
  return window.__TAURI_OS_PLUGIN_INTERNALS__.arch;
}
function l() {
  return window.__TAURI_OS_PLUGIN_INTERNALS__.exe_extension;
}
async function u() {
  return await t(`plugin:os|locale`);
}
async function d() {
  return await t(`plugin:os|hostname`);
}
export { i as n, n as t };
//# sourceMappingURL=dist-js-Bi_dVJDy.js.map
