import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/components/outfit/CategoryFilter.jsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=d6934225"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("/app/src/components/outfit/CategoryFilter.jsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
import { cn } from "/src/lib/utils.js";
const CATEGORIES = [
  { id: "haut", label: "Hauts", emoji: "👕" },
  { id: "couche_intermediaire", label: "Couches interm.", emoji: "🧥" },
  { id: "bas", label: "Bas", emoji: "👖" },
  { id: "chaussures", label: "Chaussures", emoji: "👟" }
];
export default function CategoryFilter({ selection, onChange, mode }) {
  const toggle = (id) => {
    onChange({ ...selection, [id]: !selection[id] });
  };
  return /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/CategoryFilter:17:4", "data-dynamic-content": "true", className: "space-y-2", children: [
    /* @__PURE__ */ jsxDEV("p", { "data-source-location": "components/outfit/CategoryFilter:18:6", "data-dynamic-content": "true", className: "text-sm font-semibold", children: mode === "articles" ? "Combien d'articles par catégorie ?" : "Catégories à inclure" }, void 0, false, {
      fileName: "/app/src/components/outfit/CategoryFilter.jsx",
      lineNumber: 37,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/CategoryFilter:21:6", "data-dynamic-content": "true", className: "flex flex-wrap gap-2", children: CATEGORIES.map(
      ({ id, label, emoji }) => /* @__PURE__ */ jsxDEV(
        "button",
        {
          "data-source-location": "components/outfit/CategoryFilter:23:10",
          "data-dynamic-content": "true",
          type: "button",
          onClick: () => toggle(id),
          className: cn(
            "flex items-center gap-1.5 px-3 py-2 rounded-xl border-2 text-sm font-medium transition-all",
            selection[id] ? "border-primary bg-primary/5 text-primary" : "border-border bg-background text-muted-foreground hover:border-primary/30"
          ),
          children: [
            /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/outfit/CategoryFilter:34:12", "data-dynamic-content": "true", "data-collection-item-field": "emoji", "data-collection-item-id": id, children: emoji }, void 0, false, {
              fileName: "/app/src/components/outfit/CategoryFilter.jsx",
              lineNumber: 53,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/outfit/CategoryFilter:35:12", "data-dynamic-content": "true", "data-collection-item-field": "label", "data-collection-item-id": id, children: label }, void 0, false, {
              fileName: "/app/src/components/outfit/CategoryFilter.jsx",
              lineNumber: 54,
              columnNumber: 13
            }, this)
          ]
        },
        id,
        true,
        {
          fileName: "/app/src/components/outfit/CategoryFilter.jsx",
          lineNumber: 42,
          columnNumber: 9
        },
        this
      )
    ) }, void 0, false, {
      fileName: "/app/src/components/outfit/CategoryFilter.jsx",
      lineNumber: 40,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/src/components/outfit/CategoryFilter.jsx",
    lineNumber: 36,
    columnNumber: 5
  }, this);
}
_c = CategoryFilter;
var _c;
$RefreshReg$(_c, "CategoryFilter");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/app/src/components/outfit/CategoryFilter.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/app/src/components/outfit/CategoryFilter.jsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJtYXBwaW5ncyI6IkFBaUJNOzs7Ozs7Ozs7Ozs7Ozs7O0FBakJOLFNBQVNBLFVBQVU7QUFFbkIsTUFBTUMsYUFBYTtBQUFBLEVBQ25CLEVBQUVDLElBQUksUUFBUUMsT0FBTyxTQUFTQyxPQUFPLEtBQUs7QUFBQSxFQUMxQyxFQUFFRixJQUFJLHdCQUF3QkMsT0FBTyxtQkFBbUJDLE9BQU8sS0FBSztBQUFBLEVBQ3BFLEVBQUVGLElBQUksT0FBT0MsT0FBTyxPQUFPQyxPQUFPLEtBQUs7QUFBQSxFQUN2QyxFQUFFRixJQUFJLGNBQWNDLE9BQU8sY0FBY0MsT0FBTyxLQUFLO0FBQUM7QUFJdEQsd0JBQXdCQyxlQUFlLEVBQUVDLFdBQVdDLFVBQVVDLEtBQUssR0FBRztBQUNwRSxRQUFNQyxTQUFTQSxDQUFDUCxPQUFPO0FBQ3JCSyxhQUFTLEVBQUUsR0FBR0QsV0FBVyxDQUFDSixFQUFFLEdBQUcsQ0FBQ0ksVUFBVUosRUFBRSxFQUFFLENBQUM7QUFBQSxFQUNqRDtBQUVBLFNBQ0UsdUJBQUMsU0FBSSx3QkFBcUIseUNBQXdDLHdCQUFxQixRQUFPLFdBQVUsYUFDdEc7QUFBQSwyQkFBQyxPQUFFLHdCQUFxQix5Q0FBd0Msd0JBQXFCLFFBQU8sV0FBVSx5QkFDbkdNLG1CQUFTLGFBQWEsdUNBQXdDLDBCQURqRTtBQUFBO0FBQUE7QUFBQTtBQUFBLFdBRUE7QUFBQSxJQUNBLHVCQUFDLFNBQUksd0JBQXFCLHlDQUF3Qyx3QkFBcUIsUUFBTyxXQUFVLHdCQUNyR1AscUJBQVdTO0FBQUFBLE1BQUksQ0FBQyxFQUFFUixJQUFJQyxPQUFPQyxNQUFNLE1BQ3BDO0FBQUEsUUFBQztBQUFBO0FBQUEsVUFBTyx3QkFBcUI7QUFBQSxVQUF5Qyx3QkFBcUI7QUFBQSxVQUUzRixNQUFLO0FBQUEsVUFDTCxTQUFTLE1BQU1LLE9BQU9QLEVBQUU7QUFBQSxVQUN4QixXQUFXRjtBQUFBQSxZQUNUO0FBQUEsWUFDQU0sVUFBVUosRUFBRSxJQUNaLDZDQUNBO0FBQUEsVUFDRjtBQUFBLFVBRUk7QUFBQSxtQ0FBQyxVQUFLLHdCQUFxQiwwQ0FBeUMsd0JBQXFCLFFBQU8sOEJBQTJCLFNBQVEsMkJBQXlCQSxJQUFLRSxtQkFBaks7QUFBQTtBQUFBO0FBQUE7QUFBQSxtQkFBdUs7QUFBQSxZQUN2Syx1QkFBQyxVQUFLLHdCQUFxQiwwQ0FBeUMsd0JBQXFCLFFBQU8sOEJBQTJCLFNBQVEsMkJBQXlCRixJQUFLQyxtQkFBaks7QUFBQTtBQUFBO0FBQUE7QUFBQSxtQkFBdUs7QUFBQTtBQUFBO0FBQUEsUUFYdEtEO0FBQUFBLFFBREw7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxNQWFFO0FBQUEsSUFDRixLQWhCRjtBQUFBO0FBQUE7QUFBQTtBQUFBLFdBaUJBO0FBQUEsT0FyQkY7QUFBQTtBQUFBO0FBQUE7QUFBQSxTQXNCQTtBQUVKO0FBQUNTLEtBOUJ1Qk47QUFBYyxJQUFBTTtBQUFBLGFBQUFBLElBQUEiLCJuYW1lcyI6WyJjbiIsIkNBVEVHT1JJRVMiLCJpZCIsImxhYmVsIiwiZW1vamkiLCJDYXRlZ29yeUZpbHRlciIsInNlbGVjdGlvbiIsIm9uQ2hhbmdlIiwibW9kZSIsInRvZ2dsZSIsIm1hcCIsIl9jIl0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VzIjpbIkNhdGVnb3J5RmlsdGVyLmpzeCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBjbiB9IGZyb20gJ0AvbGliL3V0aWxzJztcblxuY29uc3QgQ0FURUdPUklFUyA9IFtcbnsgaWQ6ICdoYXV0JywgbGFiZWw6ICdIYXV0cycsIGVtb2ppOiAn8J+RlScgfSxcbnsgaWQ6ICdjb3VjaGVfaW50ZXJtZWRpYWlyZScsIGxhYmVsOiAnQ291Y2hlcyBpbnRlcm0uJywgZW1vamk6ICfwn6elJyB9LFxueyBpZDogJ2JhcycsIGxhYmVsOiAnQmFzJywgZW1vamk6ICfwn5GWJyB9LFxueyBpZDogJ2NoYXVzc3VyZXMnLCBsYWJlbDogJ0NoYXVzc3VyZXMnLCBlbW9qaTogJ/CfkZ8nIH1dO1xuXG5cbi8vIEZvciBvdXRmaXQvZHJlc3Npbmc6IHRvZ2dsZSB3aGljaCBjYXRlZ29yaWVzIHRvIGluY2x1ZGVcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIENhdGVnb3J5RmlsdGVyKHsgc2VsZWN0aW9uLCBvbkNoYW5nZSwgbW9kZSB9KSB7XG4gIGNvbnN0IHRvZ2dsZSA9IChpZCkgPT4ge1xuICAgIG9uQ2hhbmdlKHsgLi4uc2VsZWN0aW9uLCBbaWRdOiAhc2VsZWN0aW9uW2lkXSB9KTtcbiAgfTtcblxuICByZXR1cm4gKFxuICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9DYXRlZ29yeUZpbHRlcjoxNzo0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwic3BhY2UteS0yXCI+XG4gICAgICA8cCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L0NhdGVnb3J5RmlsdGVyOjE4OjZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJ0ZXh0LXNtIGZvbnQtc2VtaWJvbGRcIj5cbiAgICAgICAge21vZGUgPT09ICdhcnRpY2xlcycgPyAnQ29tYmllbiBkXFwnYXJ0aWNsZXMgcGFyIGNhdMOpZ29yaWUgPycgOiAnQ2F0w6lnb3JpZXMgw6AgaW5jbHVyZSd9XG4gICAgICA8L3A+XG4gICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvQ2F0ZWdvcnlGaWx0ZXI6MjE6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cImZsZXggZmxleC13cmFwIGdhcC0yXCI+XG4gICAgICAgIHtDQVRFR09SSUVTLm1hcCgoeyBpZCwgbGFiZWwsIGVtb2ppIH0pID0+XG4gICAgICAgIDxidXR0b24gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9DYXRlZ29yeUZpbHRlcjoyMzoxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG4gICAgICAgIGtleT17aWR9XG4gICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICBvbkNsaWNrPXsoKSA9PiB0b2dnbGUoaWQpfVxuICAgICAgICBjbGFzc05hbWU9e2NuKFxuICAgICAgICAgIFwiZmxleCBpdGVtcy1jZW50ZXIgZ2FwLTEuNSBweC0zIHB5LTIgcm91bmRlZC14bCBib3JkZXItMiB0ZXh0LXNtIGZvbnQtbWVkaXVtIHRyYW5zaXRpb24tYWxsXCIsXG4gICAgICAgICAgc2VsZWN0aW9uW2lkXSA/XG4gICAgICAgICAgXCJib3JkZXItcHJpbWFyeSBiZy1wcmltYXJ5LzUgdGV4dC1wcmltYXJ5XCIgOlxuICAgICAgICAgIFwiYm9yZGVyLWJvcmRlciBiZy1iYWNrZ3JvdW5kIHRleHQtbXV0ZWQtZm9yZWdyb3VuZCBob3Zlcjpib3JkZXItcHJpbWFyeS8zMFwiXG4gICAgICAgICl9PlxuICAgICAgICAgIFxuICAgICAgICAgICAgPHNwYW4gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9DYXRlZ29yeUZpbHRlcjozNDoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWZpZWxkPVwiZW1vamlcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1pZD17aWR9PntlbW9qaX08L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L0NhdGVnb3J5RmlsdGVyOjM1OjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgZGF0YS1jb2xsZWN0aW9uLWl0ZW0tZmllbGQ9XCJsYWJlbFwiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWlkPXtpZH0+e2xhYmVsfTwvc3Bhbj5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgKX1cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2Pik7XG5cbn0iXSwiZmlsZSI6Ii9hcHAvc3JjL2NvbXBvbmVudHMvb3V0Zml0L0NhdGVnb3J5RmlsdGVyLmpzeCJ9