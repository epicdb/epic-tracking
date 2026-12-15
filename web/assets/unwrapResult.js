import { Ft as e, L as t } from "./notificationStore.js";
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
  return r instanceof Error ? r : t(r) ? new n(r) : Error(e(r));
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
