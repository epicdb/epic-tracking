import { r as e } from "./rolldown-runtime.js";
import { P as t, R as n, b as r } from "./eds.js";
import { C as i, S as a, l as o, n as s } from "./global.js";
import { Lt as c, Rt as l } from "./notificationStore.js";
import { Jn as u, qn as d } from "./main.js";
import { n as f, r as p, t as m } from "./purify.es.js";
import { B as h } from "./EdsViewModeSelect.js";
import { n as g } from "./bindings.js";
var _ = e(i(), 1),
  v = {
    body: `rV6weM99`,
    agreement: `t4SRLX6k`,
    company: `-g9K0-GR`,
    eula: `xIBO67g9`,
    agree: `tTjp4oKQ`,
    agreeInput: `_8mtme43w`,
    actions: `_4QYDQOP6`,
  },
  y = a(),
  b = () => {};
function x() {
  let { t: e } = h(`eula`),
    i = d(),
    a = u((e) => e.isBusy),
    x = u((e) => e.setBusy),
    S = u((e) => e.dropPrompt),
    [C, w] = (0, _.useState)(!1),
    T = i?.promptId ?? null;
  (0, _.useEffect)(() => {
    w(!1);
  }, [T]);
  let E = i?.body ?? ``,
    D = E.trim().length > 0,
    O = (0, _.useMemo)(() => (E.trim().length > 0 ? m.sanitize(f(E)) : ``), [E]),
    k = (0, _.useRef)(!1),
    A = (0, _.useRef)(null);
  if (
    ((0, _.useEffect)(() => {
      let e = A.current;
      if (!e) return;
      let t = (e) => {
        let t = e.target?.closest(`a`);
        if (!t) return;
        e.preventDefault();
        let n = t.getAttribute(`href`);
        if (!n) return;
        let r = n.replace(/^http:\/\//i, `https://`);
        g.openUrl(r).then((e) => {
          e.status === `error` &&
            o(`warn`, `Eula.LinkOpenFailed`, `Failed to open EULA link in browser`, {
              ...l(e.error),
              context: { url: r, error: c(e.error) },
            });
        });
      };
      return e.addEventListener(`click`, t), () => e.removeEventListener(`click`, t);
    }, [O]),
    !i)
  )
    return null;
  let j = p(i.title ?? ``),
    M = async (e) => {
      if (!k.current) {
        (k.current = !0), x(!0);
        try {
          let t = e === `accept` ? await g.acceptEula(i.promptId) : await g.dismissEula(i.promptId);
          t.status === `error` &&
            o(`warn`, `Eula.DecisionFailed`, `Failed to ${e} EULA prompt`, {
              ...l(t.error),
              operation_kind: e,
              context: { error: c(t.error) },
            });
        } catch (t) {
          o(`error`, `Eula.DecisionFailed`, `Failed to ${e} EULA prompt`, {
            ...l(t),
            operation_kind: e,
            context: { error: c(t) },
          });
        } finally {
          S(i.promptId), (k.current = !1);
        }
      }
    };
  return (0, y.jsx)(r, {
    isOpen: !0,
    onClose: b,
    showCloseButton: !1,
    title: e(`title`),
    size: `lg`,
    "data-testid": s.eulaModal.root,
    children: (0, y.jsxs)(`div`, {
      className: v.body,
      children: [
        (0, y.jsx)(n, { variant: `body-md`, as: `p`, children: e(`intro`) }),
        (0, y.jsxs)(`section`, {
          className: v.agreement,
          "data-testid": s.eulaModal.body,
          tabIndex: 0,
          "aria-label": e(`title`),
          children: [
            j
              ? (0, y.jsx)(`div`, {
                  className: v.company,
                  children: (0, y.jsx)(n, { variant: `body-md`, as: `p`, children: j }),
                })
              : null,
            D
              ? (0, y.jsx)(`div`, {
                  ref: A,
                  className: v.eula,
                  dangerouslySetInnerHTML: { __html: O },
                })
              : (0, y.jsx)(n, {
                  variant: `body-md`,
                  color: `secondary`,
                  as: `p`,
                  children: e(`placeholder`),
                }),
          ],
        }),
        (0, y.jsxs)(`label`, {
          className: v.agree,
          children: [
            (0, y.jsx)(`input`, {
              type: `checkbox`,
              className: v.agreeInput,
              checked: C,
              onChange: (e) => w(e.target.checked),
              disabled: a,
              "data-testid": s.eulaModal.agreeCheckbox,
            }),
            (0, y.jsx)(n, { variant: `body-md`, as: `span`, children: e(`readAndAgree`) }),
          ],
        }),
        (0, y.jsxs)(`div`, {
          className: v.actions,
          children: [
            (0, y.jsx)(t, {
              variant: `secondary`,
              size: `md`,
              onClick: () => void M(`dismiss`),
              disabled: a,
              "data-testid": s.eulaModal.dismiss,
              children: e(`dismiss`),
            }),
            (0, y.jsx)(t, {
              variant: `primary`,
              size: `md`,
              onClick: () => void M(`accept`),
              disabled: !C,
              busy: a,
              "data-testid": s.eulaModal.accept,
              children: e(a ? `accepting` : `accept`),
            }),
          ],
        }),
      ],
    }),
  });
}
export { x as EulaModal };
//# sourceMappingURL=EulaModal.js.map
