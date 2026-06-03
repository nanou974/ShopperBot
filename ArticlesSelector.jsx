import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/components/outfit/ArticlesSelector.jsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=d6934225"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import * as RefreshRuntime from "/@react-refresh";
const inWebWorker = typeof WorkerGlobalScope !== "undefined" && self instanceof WorkerGlobalScope;
let prevRefreshReg;
let prevRefreshSig;
if (import.meta.hot && !inWebWorker) {
  if (!window.$RefreshReg$) {
    throw new Error(
      "@vitejs/plugin-react can't detect preamble. Something is wrong."
    );
  }
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("/app/src/components/outfit/ArticlesSelector.jsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
import { Button } from "/src/components/ui/button.jsx";
import { Plus, Minus } from "/node_modules/.vite/deps/lucide-react.js?v=56e2d6cc";
const CATEGORIES = [
  { id: "haut", label: "Hauts", emoji: "👕" },
  { id: "couche_intermediaire", label: "Couches interm.", emoji: "🧥" },
  { id: "bas", label: "Bas", emoji: "👖" },
  { id: "chaussures", label: "Chaussures", emoji: "👟" }
];
export default function ArticlesSelector({ selection, onChange, id }) {
  const update = (id2, delta) => {
    const current = selection[id2] || 0;
    const next = Math.max(0, current + delta);
    onChange({ ...selection, [id2]: next });
  };
  const total = Object.values(selection).reduce((a, b) => a + b, 0);
  return /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/ArticlesSelector:21:4", "data-dynamic-content": "true", className: "space-y-3", children: [
    /* @__PURE__ */ jsxDEV("p", { "data-source-location": "components/outfit/ArticlesSelector:22:6", "data-dynamic-content": "false", className: "text-sm font-semibold", children: "Quels articles souhaitez-vous ?" }, void 0, false, {
      fileName: "/app/src/components/outfit/ArticlesSelector.jsx",
      lineNumber: 41,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/ArticlesSelector:23:6", "data-dynamic-content": "true", className: "grid grid-cols-2 gap-2", children: CATEGORIES.map(({ id: id2, label, emoji }) => {
      const count = selection[id2] || 0;
      return /* @__PURE__ */ jsxDEV(
        "div",
        {
          "data-source-location": "components/outfit/ArticlesSelector:27:12",
          "data-dynamic-content": "true",
          className: `flex items-center justify-between px-3 py-2.5 rounded-xl border-2 transition-all ${count > 0 ? "border-primary bg-primary/5" : "border-border bg-background"}`,
          children: [
            /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/outfit/ArticlesSelector:33:14", "data-dynamic-content": "true", className: "text-sm font-medium flex items-center gap-1.5", "data-collection-item-field": "label", "data-collection-item-id": id2, children: [
              /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/outfit/ArticlesSelector:34:16", "data-dynamic-content": "true", "data-collection-item-field": "emoji", "data-collection-item-id": id2, children: emoji }, void 0, false, {
                fileName: "/app/src/components/outfit/ArticlesSelector.jsx",
                lineNumber: 53,
                columnNumber: 17
              }, this),
              " ",
              label
            ] }, void 0, true, {
              fileName: "/app/src/components/outfit/ArticlesSelector.jsx",
              lineNumber: 52,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/ArticlesSelector:36:14", "data-dynamic-content": "true", className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  "data-source-location": "components/outfit/ArticlesSelector:37:16",
                  "data-dynamic-content": "true",
                  type: "button",
                  onClick: () => update(id2, -1),
                  disabled: count === 0,
                  className: "w-6 h-6 rounded-full bg-muted flex items-center justify-center disabled:opacity-30 hover:bg-muted/80 transition",
                  children: /* @__PURE__ */ jsxDEV(Minus, { "data-source-location": "components/outfit/ArticlesSelector:43:18", "data-dynamic-content": "false", className: "w-3 h-3" }, void 0, false, {
                    fileName: "/app/src/components/outfit/ArticlesSelector.jsx",
                    lineNumber: 62,
                    columnNumber: 19
                  }, this)
                },
                void 0,
                false,
                {
                  fileName: "/app/src/components/outfit/ArticlesSelector.jsx",
                  lineNumber: 56,
                  columnNumber: 17
                },
                this
              ),
              /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/outfit/ArticlesSelector:45:16", "data-dynamic-content": "true", className: "w-5 text-center text-sm font-bold", "data-collection-item-field": "count", "data-collection-item-id": id2, children: count }, void 0, false, {
                fileName: "/app/src/components/outfit/ArticlesSelector.jsx",
                lineNumber: 64,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  "data-source-location": "components/outfit/ArticlesSelector:46:16",
                  "data-dynamic-content": "true",
                  type: "button",
                  onClick: () => update(id2, 1),
                  className: "w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/80 transition",
                  children: /* @__PURE__ */ jsxDEV(Plus, { "data-source-location": "components/outfit/ArticlesSelector:51:18", "data-dynamic-content": "false", className: "w-3 h-3" }, void 0, false, {
                    fileName: "/app/src/components/outfit/ArticlesSelector.jsx",
                    lineNumber: 70,
                    columnNumber: 19
                  }, this)
                },
                void 0,
                false,
                {
                  fileName: "/app/src/components/outfit/ArticlesSelector.jsx",
                  lineNumber: 65,
                  columnNumber: 17
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/src/components/outfit/ArticlesSelector.jsx",
              lineNumber: 55,
              columnNumber: 15
            }, this)
          ]
        },
        id2,
        true,
        {
          fileName: "/app/src/components/outfit/ArticlesSelector.jsx",
          lineNumber: 46,
          columnNumber: 13
        },
        this
      );
    }) }, void 0, false, {
      fileName: "/app/src/components/outfit/ArticlesSelector.jsx",
      lineNumber: 42,
      columnNumber: 7
    }, this),
    total === 0 && /* @__PURE__ */ jsxDEV("p", { "data-source-location": "components/outfit/ArticlesSelector:59:8", "data-dynamic-content": "false", className: "text-xs text-muted-foreground", children: "Sélectionnez au moins une catégorie." }, void 0, false, {
      fileName: "/app/src/components/outfit/ArticlesSelector.jsx",
      lineNumber: 78,
      columnNumber: 7
    }, this),
    total > 0 && /* @__PURE__ */ jsxDEV("p", { "data-source-location": "components/outfit/ArticlesSelector:62:8", "data-dynamic-content": "true", className: "text-xs text-primary font-medium", "data-collection-item-field": "total", "data-collection-item-id": id, children: [
      total,
      " article",
      total > 1 ? "s" : "",
      " sélectionné",
      total > 1 ? "s" : ""
    ] }, void 0, true, {
      fileName: "/app/src/components/outfit/ArticlesSelector.jsx",
      lineNumber: 81,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/src/components/outfit/ArticlesSelector.jsx",
    lineNumber: 40,
    columnNumber: 5
  }, this);
}
_c = ArticlesSelector;
var _c;
$RefreshReg$(_c, "ArticlesSelector");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/app/src/components/outfit/ArticlesSelector.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/app/src/components/outfit/ArticlesSelector.jsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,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QSxrQkFBMkMsd0JBQXFCO0FBQUEsa0JBQzdGLE1BQUs7QUFBQSxrQkFDTCxTQUFTLE1BQU1iLE9BQU9OLEtBQUksQ0FBRTtBQUFBLGtCQUM1QixXQUFVO0FBQUEsa0JBRVIsaUNBQUMsUUFBSyx3QkFBcUIsNENBQTJDLHdCQUFxQixTQUFRLFdBQVUsYUFBN0c7QUFBQTtBQUFBO0FBQUE7QUFBQSx5QkFBc0g7QUFBQTtBQUFBLGdCQUx4SDtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsY0FNQTtBQUFBLGlCQWhCRjtBQUFBO0FBQUE7QUFBQTtBQUFBLG1CQWlCQTtBQUFBO0FBQUE7QUFBQSxRQXpCR0E7QUFBQUEsUUFETDtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLE1BMkJBO0FBQUEsSUFFSixDQUFDLEtBakNIO0FBQUE7QUFBQTtBQUFBO0FBQUEsV0FrQ0E7QUFBQSxJQUNDWSxVQUFVLEtBQ1gsdUJBQUMsT0FBRSx3QkFBcUIsMkNBQTBDLHdCQUFxQixTQUFRLFdBQVUsaUNBQWdDLG9EQUF6STtBQUFBO0FBQUE7QUFBQTtBQUFBLFdBQTZLO0FBQUEsSUFFNUtBLFFBQVEsS0FDVCx1QkFBQyxPQUFFLHdCQUFxQiwyQ0FBMEMsd0JBQXFCLFFBQU8sV0FBVSxvQ0FBbUMsOEJBQTJCLFNBQVEsMkJBQXlCWixJQUFLWTtBQUFBQTtBQUFBQSxNQUFNO0FBQUEsTUFBU0EsUUFBUSxJQUFJLE1BQU07QUFBQSxNQUFHO0FBQUEsTUFBYUEsUUFBUSxJQUFJLE1BQU07QUFBQSxTQUEvUTtBQUFBO0FBQUE7QUFBQTtBQUFBLFdBQWtSO0FBQUEsT0F6Q3BSO0FBQUE7QUFBQTtBQUFBO0FBQUEsU0EyQ0E7QUFFSjtBQUFDUSxLQXZEdUJqQjtBQUFnQixJQUFBaUI7QUFBQSxhQUFBQSxJQUFBIiwibmFtZXMiOlsiQnV0dG9uIiwiUGx1cyIsIk1pbnVzIiwiQ0FURUdPUklFUyIsImlkIiwibGFiZWwiLCJlbW9qaSIsIkFydGljbGVzU2VsZWN0b3IiLCJzZWxlY3Rpb24iLCJvbkNoYW5nZSIsInVwZGF0ZSIsImRlbHRhIiwiY3VycmVudCIsIm5leHQiLCJNYXRoIiwibWF4IiwidG90YWwiLCJPYmplY3QiLCJ2YWx1ZXMiLCJyZWR1Y2UiLCJhIiwiYiIsIm1hcCIsImNvdW50IiwiX2MiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZXMiOlsiQXJ0aWNsZXNTZWxlY3Rvci5qc3giXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQnV0dG9uIH0gZnJvbSAnQC9jb21wb25lbnRzL3VpL2J1dHRvbic7XG5pbXBvcnQgeyBQbHVzLCBNaW51cyB9IGZyb20gJ2x1Y2lkZS1yZWFjdCc7XG5cbmNvbnN0IENBVEVHT1JJRVMgPSBbXG57IGlkOiAnaGF1dCcsIGxhYmVsOiAnSGF1dHMnLCBlbW9qaTogJ/CfkZUnIH0sXG57IGlkOiAnY291Y2hlX2ludGVybWVkaWFpcmUnLCBsYWJlbDogJ0NvdWNoZXMgaW50ZXJtLicsIGVtb2ppOiAn8J+npScgfSxcbnsgaWQ6ICdiYXMnLCBsYWJlbDogJ0JhcycsIGVtb2ppOiAn8J+RlicgfSxcbnsgaWQ6ICdjaGF1c3N1cmVzJywgbGFiZWw6ICdDaGF1c3N1cmVzJywgZW1vamk6ICfwn5GfJyB9XTtcblxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBBcnRpY2xlc1NlbGVjdG9yKHsgc2VsZWN0aW9uLCBvbkNoYW5nZSwgaWQgfSkge1xuICBjb25zdCB1cGRhdGUgPSAoaWQsIGRlbHRhKSA9PiB7XG4gICAgY29uc3QgY3VycmVudCA9IHNlbGVjdGlvbltpZF0gfHwgMDtcbiAgICBjb25zdCBuZXh0ID0gTWF0aC5tYXgoMCwgY3VycmVudCArIGRlbHRhKTtcbiAgICBvbkNoYW5nZSh7IC4uLnNlbGVjdGlvbiwgW2lkXTogbmV4dCB9KTtcbiAgfTtcblxuICBjb25zdCB0b3RhbCA9IE9iamVjdC52YWx1ZXMoc2VsZWN0aW9uKS5yZWR1Y2UoKGEsIGIpID0+IGEgKyBiLCAwKTtcblxuICByZXR1cm4gKFxuICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9BcnRpY2xlc1NlbGVjdG9yOjIxOjRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJzcGFjZS15LTNcIj5cbiAgICAgIDxwIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvQXJ0aWNsZXNTZWxlY3RvcjoyMjo2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInRleHQtc20gZm9udC1zZW1pYm9sZFwiPlF1ZWxzIGFydGljbGVzIHNvdWhhaXRlei12b3VzID88L3A+XG4gICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvQXJ0aWNsZXNTZWxlY3RvcjoyMzo2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZ3JpZCBncmlkLWNvbHMtMiBnYXAtMlwiPlxuICAgICAgICB7Q0FURUdPUklFUy5tYXAoKHsgaWQsIGxhYmVsLCBlbW9qaSB9KSA9PiB7XG4gICAgICAgICAgY29uc3QgY291bnQgPSBzZWxlY3Rpb25baWRdIHx8IDA7XG4gICAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9BcnRpY2xlc1NlbGVjdG9yOjI3OjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCJcbiAgICAgICAgICAgIGtleT17aWR9XG4gICAgICAgICAgICBjbGFzc05hbWU9e2BmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gcHgtMyBweS0yLjUgcm91bmRlZC14bCBib3JkZXItMiB0cmFuc2l0aW9uLWFsbCAke1xuICAgICAgICAgICAgY291bnQgPiAwID8gJ2JvcmRlci1wcmltYXJ5IGJnLXByaW1hcnkvNScgOiAnYm9yZGVyLWJvcmRlciBiZy1iYWNrZ3JvdW5kJ31gXG4gICAgICAgICAgICB9PlxuICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgPHNwYW4gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9BcnRpY2xlc1NlbGVjdG9yOjMzOjE0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwidGV4dC1zbSBmb250LW1lZGl1bSBmbGV4IGl0ZW1zLWNlbnRlciBnYXAtMS41XCIgZGF0YS1jb2xsZWN0aW9uLWl0ZW0tZmllbGQ9XCJsYWJlbFwiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWlkPXtpZH0+XG4gICAgICAgICAgICAgICAgPHNwYW4gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9BcnRpY2xlc1NlbGVjdG9yOjM0OjE2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgZGF0YS1jb2xsZWN0aW9uLWl0ZW0tZmllbGQ9XCJlbW9qaVwiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWlkPXtpZH0+e2Vtb2ppfTwvc3Bhbj4ge2xhYmVsfVxuICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9BcnRpY2xlc1NlbGVjdG9yOjM2OjE0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZmxleCBpdGVtcy1jZW50ZXIgZ2FwLTEuNVwiPlxuICAgICAgICAgICAgICAgIDxidXR0b24gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9BcnRpY2xlc1NlbGVjdG9yOjM3OjE2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCJcbiAgICAgICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgICAgICBvbkNsaWNrPXsoKSA9PiB1cGRhdGUoaWQsIC0xKX1cbiAgICAgICAgICAgICAgICBkaXNhYmxlZD17Y291bnQgPT09IDB9XG4gICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwidy02IGgtNiByb3VuZGVkLWZ1bGwgYmctbXV0ZWQgZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgZGlzYWJsZWQ6b3BhY2l0eS0zMCBob3ZlcjpiZy1tdXRlZC84MCB0cmFuc2l0aW9uXCI+XG4gICAgICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICAgIDxNaW51cyBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L0FydGljbGVzU2VsZWN0b3I6NDM6MThcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidy0zIGgtM1wiIC8+XG4gICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgPHNwYW4gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9BcnRpY2xlc1NlbGVjdG9yOjQ1OjE2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwidy01IHRleHQtY2VudGVyIHRleHQtc20gZm9udC1ib2xkXCIgZGF0YS1jb2xsZWN0aW9uLWl0ZW0tZmllbGQ9XCJjb3VudFwiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWlkPXtpZH0+e2NvdW50fTwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8YnV0dG9uIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvQXJ0aWNsZXNTZWxlY3Rvcjo0NjoxNlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG4gICAgICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4gdXBkYXRlKGlkLCArMSl9XG4gICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwidy02IGgtNiByb3VuZGVkLWZ1bGwgYmctcHJpbWFyeSB0ZXh0LXByaW1hcnktZm9yZWdyb3VuZCBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBob3ZlcjpiZy1wcmltYXJ5LzgwIHRyYW5zaXRpb25cIj5cbiAgICAgICAgICAgICAgICAgIFxuICAgICAgICAgICAgICAgICAgPFBsdXMgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9BcnRpY2xlc1NlbGVjdG9yOjUxOjE4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInctMyBoLTNcIiAvPlxuICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2Pik7XG5cbiAgICAgICAgfSl9XG4gICAgICA8L2Rpdj5cbiAgICAgIHt0b3RhbCA9PT0gMCAmJlxuICAgICAgPHAgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9BcnRpY2xlc1NlbGVjdG9yOjU5OjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidGV4dC14cyB0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5Tw6lsZWN0aW9ubmV6IGF1IG1vaW5zIHVuZSBjYXTDqWdvcmllLjwvcD5cbiAgICAgIH1cbiAgICAgIHt0b3RhbCA+IDAgJiZcbiAgICAgIDxwIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvQXJ0aWNsZXNTZWxlY3Rvcjo2Mjo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwidGV4dC14cyB0ZXh0LXByaW1hcnkgZm9udC1tZWRpdW1cIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1maWVsZD1cInRvdGFsXCIgZGF0YS1jb2xsZWN0aW9uLWl0ZW0taWQ9e2lkfT57dG90YWx9IGFydGljbGV7dG90YWwgPiAxID8gJ3MnIDogJyd9IHPDqWxlY3Rpb25uw6l7dG90YWwgPiAxID8gJ3MnIDogJyd9PC9wPlxuICAgICAgfVxuICAgIDwvZGl2Pik7XG5cbn0iXSwiZmlsZSI6Ii9hcHAvc3JjL2NvbXBvbmVudHMvb3V0Zml0L0FydGljbGVzU2VsZWN0b3IuanN4In0=