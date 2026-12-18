import { r as e } from "./rolldown-runtime.js";
import { t } from "./PageHeader.js";
import { N as n, P as r } from "./useOpenInstallLocation.js";
import { C as i, f as a, h as o, m as s } from "./productStateStore.js";
import {
  C as c,
  Cr as l,
  Fr as u,
  Ir as d,
  S as f,
  Sr as p,
  T as m,
  a as h,
  i as g,
  x as _,
} from "./main.js";
import { n as v } from "./useLibrary.js";
import { A as y } from "./ipc.js";
import { ht as b } from "./useLaunchArgsPreview.js";
import { C as x, S } from "./global.js";
import { B as C } from "./EdsViewModeSelect.js";
import { l as w, p as T } from "./hooks.js";
import { n as E, t as D } from "./LibraryItemsPage.js";
var O = e(x(), 1),
  k = S();
function A() {
  let { t: e } = C(`library`),
    x = w(),
    { id: S } = T(),
    A = y((e) => e.setActiveCollection),
    j = y((e) => e.viewMode),
    { isSuccess: M } = o(),
    N = i(),
    P = a(N, S),
    F = P?.collectionId ?? S,
    { data: I } = s(F),
    { data: L } = v(),
    R = g(),
    { refresh: z, isRefreshing: B } = m(),
    V = (0, O.useCallback)(() => z(`manual`), [z]),
    H = b(),
    U = (0, O.useMemo)(() => n(r(L ?? [], H), H), [L, H]),
    W = (0, O.useMemo)(() => (!P || !I ? [] : h(I, U)), [P, I, U]),
    G = (0, O.useMemo)(() => (P ? { id: P.collectionId, name: P.name } : null), [P]),
    K = (0, O.useRef)(null);
  l(f, () => K.current ?? (M ? null : `pending`));
  let q = (0, O.useCallback)(() => {
      A(`collections`), p(_, F), x(`/library?view=collections`);
    }, [x, A, F]),
    J = P && P.collectionId !== P.name ? P.collectionId : null;
  (0, O.useEffect)(() => {
    j === `list` && J && (p(f, J), x(u(J), { replace: !0 }));
  }, [j, J, x]);
  let Y = (0, O.useCallback)(() => {
    A(`games`), x(d(`games`));
  }, [x, A]);
  return P
    ? (0, k.jsx)(D, {
        items: W,
        title: P.name,
        titleRef: K,
        back: { onClick: q, ariaLabel: e(`collectionDetail.backAria`) },
        searchPlaceholder: e(`collections.searchItemsPlaceholder`),
        searchAria: e(`collections.searchItemsAria`),
        emptyState: (I?.length ?? 0) === 0 ? (0, k.jsx)(c, { onBrowseLibrary: Y }) : void 0,
        currentCollection: G,
        onRefresh: L !== void 0 && (R || B) ? V : void 0,
        isRefreshing: B,
        surface: `collection`,
        componentName: `CollectionDetailPage`,
      })
    : (0, k.jsx)(`div`, {
        className: E.page,
        children: (0, k.jsxs)(`div`, {
          className: E.scrollArea,
          children: [
            (0, k.jsx)(t, {
              title: ``,
              backButton: { onClick: q, ariaLabel: e(`collectionDetail.backAria`) },
            }),
            M &&
              (0, k.jsx)(`div`, {
                className: E.emptyMessage,
                children: (0, k.jsx)(`span`, { children: e(`collectionDetail.notFound`) }),
              }),
          ],
        }),
      });
}
export { A as CollectionDetailPage };
//# sourceMappingURL=CollectionDetailPage.js.map
