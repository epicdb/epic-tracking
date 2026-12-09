import { n as e } from "./rolldown-runtime.js";
import { a as t, i as n, n as r, o as i, s as a, t as o } from "./window.js";
import { d as s, f as c, h as l, m as u, u as d, y as f } from "./global.js";
var p = e({ getCurrentWebview: () => m });
function m() {
  return new _(r(), window.__TAURI_INTERNALS__.metadata.currentWebview.label, { skip: !0 });
}
async function h() {
  return f(`plugin:webview|get_all_webviews`).then((e) =>
    e.map((e) => new _(new o(e.windowLabel, { skip: !0 }), e.label, { skip: !0 })),
  );
}
var g = [`tauri://created`, `tauri://error`],
  _ = class {
    constructor(e, t, n) {
      (this.window = e),
        (this.label = t),
        (this.listeners = Object.create(null)),
        n?.skip ||
          f(`plugin:webview|create_webview`, { windowLabel: e.label, options: { ...n, label: t } })
            .then(async () => this.emit(`tauri://created`))
            .catch(async (e) => this.emit(`tauri://error`, e));
    }
    static async getByLabel(e) {
      return (await h()).find((t) => t.label === e) ?? null;
    }
    static getCurrent() {
      return m();
    }
    static async getAll() {
      return h();
    }
    async listen(e, t) {
      return this._handleTauriEvent(e, t)
        ? () => {
            let n = this.listeners[e];
            n.splice(n.indexOf(t), 1);
          }
        : u(e, t, { target: { kind: `Webview`, label: this.label } });
    }
    async once(e, t) {
      return this._handleTauriEvent(e, t)
        ? () => {
            let n = this.listeners[e];
            n.splice(n.indexOf(t), 1);
          }
        : l(e, t, { target: { kind: `Webview`, label: this.label } });
    }
    async emit(e, t) {
      if (g.includes(e)) for (let n of this.listeners[e] || []) n({ event: e, id: -1, payload: t });
      else return s(e, t);
    }
    async emitTo(e, t, n) {
      if (g.includes(t)) for (let e of this.listeners[t] || []) e({ event: t, id: -1, payload: n });
      else return c(e, t, n);
    }
    _handleTauriEvent(e, t) {
      return g.includes(e)
        ? (e in this.listeners ? this.listeners[e].push(t) : (this.listeners[e] = [t]), !0)
        : !1;
    }
    async position() {
      return f(`plugin:webview|webview_position`, { label: this.label }).then((e) => new n(e));
    }
    async size() {
      return f(`plugin:webview|webview_size`, { label: this.label }).then((e) => new t(e));
    }
    async close() {
      return f(`plugin:webview|webview_close`, { label: this.label });
    }
    async setSize(e) {
      return f(`plugin:webview|set_webview_size`, {
        label: this.label,
        value: e instanceof a ? e : new a(e),
      });
    }
    async setPosition(e) {
      return f(`plugin:webview|set_webview_position`, {
        label: this.label,
        value: e instanceof i ? e : new i(e),
      });
    }
    async setFocus() {
      return f(`plugin:webview|set_webview_focus`, { label: this.label });
    }
    async setAutoResize(e) {
      return f(`plugin:webview|set_webview_auto_resize`, { label: this.label, value: e });
    }
    async hide() {
      return f(`plugin:webview|webview_hide`, { label: this.label });
    }
    async show() {
      return f(`plugin:webview|webview_show`, { label: this.label });
    }
    async setZoom(e) {
      return f(`plugin:webview|set_webview_zoom`, { label: this.label, value: e });
    }
    async reparent(e) {
      return f(`plugin:webview|reparent`, {
        label: this.label,
        window: typeof e == `string` ? e : e.label,
      });
    }
    async clearAllBrowsingData() {
      return f(`plugin:webview|clear_all_browsing_data`);
    }
    async setBackgroundColor(e) {
      return f(`plugin:webview|set_webview_background_color`, { label: this.label, value: e });
    }
    async onDragDropEvent(e) {
      let t = await this.listen(d.DRAG_ENTER, (t) => {
          e({
            ...t,
            payload: { type: `enter`, paths: t.payload.paths, position: new n(t.payload.position) },
          });
        }),
        r = await this.listen(d.DRAG_OVER, (t) => {
          e({ ...t, payload: { type: `over`, position: new n(t.payload.position) } });
        }),
        i = await this.listen(d.DRAG_DROP, (t) => {
          e({
            ...t,
            payload: { type: `drop`, paths: t.payload.paths, position: new n(t.payload.position) },
          });
        }),
        a = await this.listen(d.DRAG_LEAVE, (t) => {
          e({ ...t, payload: { type: `leave` } });
        });
      return async () => {
        await Promise.all([t(), i(), r(), a()]);
      };
    }
  };
export { m as n, p as r, _ as t };
//# sourceMappingURL=webview.js.map
