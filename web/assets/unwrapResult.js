import { F as e, Nt as t } from "./notificationStore.js";
var n = class extends Error {
  code;
  stage;
  spawnCause;
  osErrorCode;
  constructor(e) {
    super(e.message),
      (this.name = `IpcError`),
      (this.code = e.code),
      (this.stage = e.stage),
      (this.spawnCause = e.spawnCause),
      (this.osErrorCode = e.osErrorCode);
  }
};
function r(r) {
  return r instanceof Error ? r : e(r) ? new n(r) : Error(t(r));
}
function i(e) {
  if (e.status === `error`) throw r(e.error);
  return e.data;
}
async function a(e) {
  return i(await e);
}
export { i as n, a as r, n as t };
//# sourceMappingURL=unwrapResult.js.map
