import { n as e, t } from "./webview.js";
import { t as n } from "./window.js";
import { b as r, g as i, h as a } from "./global.js";
function o() {
  return new c(e().label, { skip: !0 });
}
async function s() {
  return r(`plugin:window|get_all_windows`).then((e) => e.map((e) => new c(e, { skip: !0 })));
}
var c = class e {
  constructor(e, t = {}) {
    (this.label = e),
      (this.listeners = Object.create(null)),
      t?.skip ||
        r(`plugin:webview|create_webview_window`, {
          options: {
            ...t,
            parent: typeof t.parent == `string` ? t.parent : t.parent?.label,
            label: e,
          },
        })
          .then(async () => this.emit(`tauri://created`))
          .catch(async (e) => this.emit(`tauri://error`, e));
  }
  static async getByLabel(t) {
    let n = (await s()).find((e) => e.label === t) ?? null;
    return n ? new e(n.label, { skip: !0 }) : null;
  }
  static getCurrent() {
    return o();
  }
  static async getAll() {
    return s();
  }
  async listen(e, t) {
    return this._handleTauriEvent(e, t)
      ? () => {
          let n = this.listeners[e];
          n.splice(n.indexOf(t), 1);
        }
      : a(e, t, { target: { kind: `WebviewWindow`, label: this.label } });
  }
  async once(e, t) {
    return this._handleTauriEvent(e, t)
      ? () => {
          let n = this.listeners[e];
          n.splice(n.indexOf(t), 1);
        }
      : i(e, t, { target: { kind: `WebviewWindow`, label: this.label } });
  }
  async setBackgroundColor(e) {
    return r(`plugin:window|set_background_color`, { label: this.label, value: e }).then(() =>
      r(`plugin:webview|set_webview_background_color`, { label: this.label, value: e }),
    );
  }
};
l(c, [n, t]);
function l(e, t) {
  (Array.isArray(t) ? t : [t]).forEach((t) => {
    Object.getOwnPropertyNames(t.prototype).forEach((n) => {
      (typeof e.prototype == `object` && e.prototype && n in e.prototype) ||
        Object.defineProperty(
          e.prototype,
          n,
          Object.getOwnPropertyDescriptor(t.prototype, n) ?? Object.create(null),
        );
    });
  });
}
export { c as WebviewWindow, o as getCurrentWebviewWindow };
//# sourceMappingURL=webviewWindow.js.map
