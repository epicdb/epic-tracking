import { n as e } from "./ipc.js";
async function t() {
  await e(`auth_sign_out`);
}
async function n() {
  await e(`auth_change_account`);
}
async function r() {
  return e(`auth_get_state`);
}
export { r as n, t as r, n as t };
//# sourceMappingURL=authApi.js.map
