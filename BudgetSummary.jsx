import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/components/outfit/BudgetSummary.jsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=d6934225"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("/app/src/components/outfit/BudgetSummary.jsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
import { TrendingDown, TrendingUp } from "/node_modules/.vite/deps/lucide-react.js?v=56e2d6cc";
import { cn } from "/src/lib/utils.js";
export default function BudgetSummary({ total, budget, "data-collection-item-id": __dataCollectionItemId }) {
  if (!total || !budget) return null;
  const diff = budget - total;
  const isOver = diff < 0;
  return /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/BudgetSummary:10:4", "data-dynamic-content": "true", className: cn(
    "rounded-xl border-2 p-4 flex items-center justify-between",
    isOver ? "border-destructive/40 bg-destructive/5" : "border-accent/40 bg-accent/5"
  ), "data-collection-item-id": __dataCollectionItemId, children: [
    /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/BudgetSummary:14:6", "data-dynamic-content": "true", className: "space-y-0.5", children: [
      /* @__PURE__ */ jsxDEV("p", { "data-source-location": "components/outfit/BudgetSummary:15:8", "data-dynamic-content": "false", className: "text-xs text-muted-foreground font-medium", children: "Budget" }, void 0, false, {
        fileName: "/app/src/components/outfit/BudgetSummary.jsx",
        lineNumber: 34,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("p", { "data-source-location": "components/outfit/BudgetSummary:16:8", "data-dynamic-content": "true", className: "font-bold text-lg", children: [
        budget.toFixed(2),
        " €"
      ] }, void 0, true, {
        fileName: "/app/src/components/outfit/BudgetSummary.jsx",
        lineNumber: 35,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/src/components/outfit/BudgetSummary.jsx",
      lineNumber: 33,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/BudgetSummary:18:6", "data-dynamic-content": "true", className: "text-center", children: /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/BudgetSummary:19:8", "data-dynamic-content": "true", className: cn(
      "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-bold",
      isOver ? "bg-destructive/10 text-destructive" : "bg-accent/10 text-accent"
    ), children: [
      isOver ? /* @__PURE__ */ jsxDEV(TrendingUp, { "data-source-location": "components/outfit/BudgetSummary:23:20", "data-dynamic-content": "false", className: "w-4 h-4" }, void 0, false, {
        fileName: "/app/src/components/outfit/BudgetSummary.jsx",
        lineNumber: 42,
        columnNumber: 21
      }, this) : /* @__PURE__ */ jsxDEV(TrendingDown, { "data-source-location": "components/outfit/BudgetSummary:23:57", "data-dynamic-content": "false", className: "w-4 h-4" }, void 0, false, {
        fileName: "/app/src/components/outfit/BudgetSummary.jsx",
        lineNumber: 42,
        columnNumber: 148
      }, this),
      isOver ? `Dépassement : +${Math.abs(diff).toFixed(2)} €` : `Économie : ${diff.toFixed(2)} €`
    ] }, void 0, true, {
      fileName: "/app/src/components/outfit/BudgetSummary.jsx",
      lineNumber: 38,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/src/components/outfit/BudgetSummary.jsx",
      lineNumber: 37,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/BudgetSummary:27:6", "data-dynamic-content": "true", className: "space-y-0.5 text-right", children: [
      /* @__PURE__ */ jsxDEV("p", { "data-source-location": "components/outfit/BudgetSummary:28:8", "data-dynamic-content": "false", className: "text-xs text-muted-foreground font-medium", children: "Total" }, void 0, false, {
        fileName: "/app/src/components/outfit/BudgetSummary.jsx",
        lineNumber: 47,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("p", { "data-source-location": "components/outfit/BudgetSummary:29:8", "data-dynamic-content": "true", className: cn("font-bold text-lg", isOver ? "text-destructive" : "text-foreground"), children: [
        total.toFixed(2),
        " €"
      ] }, void 0, true, {
        fileName: "/app/src/components/outfit/BudgetSummary.jsx",
        lineNumber: 48,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/src/components/outfit/BudgetSummary.jsx",
      lineNumber: 46,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/src/components/outfit/BudgetSummary.jsx",
    lineNumber: 29,
    columnNumber: 5
  }, this);
}
_c = BudgetSummary;
var _c;
$RefreshReg$(_c, "BudgetSummary");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/app/src/components/outfit/BudgetSummary.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/app/src/components/outfit/BudgetSummary.jsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJtYXBwaW5ncyI6IkFBY1E7Ozs7Ozs7Ozs7Ozs7Ozs7QUFkUixTQUFTQSxjQUFjQyxrQkFBa0I7QUFDekMsU0FBU0MsVUFBVTtBQUVuQix3QkFBd0JDLGNBQWMsRUFBRUMsT0FBT0MsUUFBUSwyQkFBMkJDLHVCQUF1QixHQUFHO0FBQzFHLE1BQUksQ0FBQ0YsU0FBUyxDQUFDQyxPQUFRLFFBQU87QUFDOUIsUUFBTUUsT0FBT0YsU0FBU0Q7QUFDdEIsUUFBTUksU0FBU0QsT0FBTztBQUV0QixTQUNFLHVCQUFDLFNBQUksd0JBQXFCLHdDQUF1Qyx3QkFBcUIsUUFBTyxXQUFXTDtBQUFBQSxJQUN0RztBQUFBLElBQ0FNLFNBQVMsMkNBQTJDO0FBQUEsRUFDdEQsR0FBRywyQkFBeUJGLHdCQUMxQjtBQUFBLDJCQUFDLFNBQUksd0JBQXFCLHdDQUF1Qyx3QkFBcUIsUUFBTyxXQUFVLGVBQ3JHO0FBQUEsNkJBQUMsT0FBRSx3QkFBcUIsd0NBQXVDLHdCQUFxQixTQUFRLFdBQVUsNkNBQTRDLHNCQUFsSjtBQUFBO0FBQUE7QUFBQTtBQUFBLGFBQXdKO0FBQUEsTUFDeEosdUJBQUMsT0FBRSx3QkFBcUIsd0NBQXVDLHdCQUFxQixRQUFPLFdBQVUscUJBQXFCRDtBQUFBQSxlQUFPSSxRQUFRLENBQUM7QUFBQSxRQUFFO0FBQUEsV0FBNUk7QUFBQTtBQUFBO0FBQUE7QUFBQSxhQUE4STtBQUFBLFNBRmhKO0FBQUE7QUFBQTtBQUFBO0FBQUEsV0FHQTtBQUFBLElBQ0EsdUJBQUMsU0FBSSx3QkFBcUIsd0NBQXVDLHdCQUFxQixRQUFPLFdBQVUsZUFDckcsaUNBQUMsU0FBSSx3QkFBcUIsd0NBQXVDLHdCQUFxQixRQUFPLFdBQVdQO0FBQUFBLE1BQ3RHO0FBQUEsTUFDQU0sU0FBUyx1Q0FBdUM7QUFBQSxJQUNsRCxHQUNHQTtBQUFBQSxlQUFTLHVCQUFDLGNBQVcsd0JBQXFCLHlDQUF3Qyx3QkFBcUIsU0FBUSxXQUFVLGFBQWhIO0FBQUE7QUFBQTtBQUFBO0FBQUEsYUFBeUgsSUFBTSx1QkFBQyxnQkFBYSx3QkFBcUIseUNBQXdDLHdCQUFxQixTQUFRLFdBQVUsYUFBbEg7QUFBQTtBQUFBO0FBQUE7QUFBQSxhQUEySDtBQUFBLE1BQ25RQSxTQUFTLGtCQUFrQkUsS0FBS0MsSUFBSUosSUFBSSxFQUFFRSxRQUFRLENBQUMsQ0FBQyxPQUFPLGNBQWNGLEtBQUtFLFFBQVEsQ0FBQyxDQUFDO0FBQUEsU0FMM0Y7QUFBQTtBQUFBO0FBQUE7QUFBQSxXQU1BLEtBUEY7QUFBQTtBQUFBO0FBQUE7QUFBQSxXQVFBO0FBQUEsSUFDQSx1QkFBQyxTQUFJLHdCQUFxQix3Q0FBdUMsd0JBQXFCLFFBQU8sV0FBVSwwQkFDckc7QUFBQSw2QkFBQyxPQUFFLHdCQUFxQix3Q0FBdUMsd0JBQXFCLFNBQVEsV0FBVSw2Q0FBNEMscUJBQWxKO0FBQUE7QUFBQTtBQUFBO0FBQUEsYUFBdUo7QUFBQSxNQUN2Six1QkFBQyxPQUFFLHdCQUFxQix3Q0FBdUMsd0JBQXFCLFFBQU8sV0FBV1AsR0FBRyxxQkFBcUJNLFNBQVMscUJBQXFCLGlCQUFpQixHQUMxS0o7QUFBQUEsY0FBTUssUUFBUSxDQUFDO0FBQUEsUUFBRTtBQUFBLFdBRHBCO0FBQUE7QUFBQTtBQUFBO0FBQUEsYUFFQTtBQUFBLFNBSkY7QUFBQTtBQUFBO0FBQUE7QUFBQSxXQUtBO0FBQUEsT0F0QkY7QUFBQTtBQUFBO0FBQUE7QUFBQSxTQXVCQTtBQUVKO0FBQUNHLEtBL0J1QlQ7QUFBYSxJQUFBUztBQUFBLGFBQUFBLElBQUEiLCJuYW1lcyI6WyJUcmVuZGluZ0Rvd24iLCJUcmVuZGluZ1VwIiwiY24iLCJCdWRnZXRTdW1tYXJ5IiwidG90YWwiLCJidWRnZXQiLCJfX2RhdGFDb2xsZWN0aW9uSXRlbUlkIiwiZGlmZiIsImlzT3ZlciIsInRvRml4ZWQiLCJNYXRoIiwiYWJzIiwiX2MiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZXMiOlsiQnVkZ2V0U3VtbWFyeS5qc3giXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgVHJlbmRpbmdEb3duLCBUcmVuZGluZ1VwIH0gZnJvbSAnbHVjaWRlLXJlYWN0JztcbmltcG9ydCB7IGNuIH0gZnJvbSAnQC9saWIvdXRpbHMnO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBCdWRnZXRTdW1tYXJ5KHsgdG90YWwsIGJ1ZGdldCwgXCJkYXRhLWNvbGxlY3Rpb24taXRlbS1pZFwiOiBfX2RhdGFDb2xsZWN0aW9uSXRlbUlkIH0pIHtcbiAgaWYgKCF0b3RhbCB8fCAhYnVkZ2V0KSByZXR1cm4gbnVsbDtcbiAgY29uc3QgZGlmZiA9IGJ1ZGdldCAtIHRvdGFsO1xuICBjb25zdCBpc092ZXIgPSBkaWZmIDwgMDtcblxuICByZXR1cm4gKFxuICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9CdWRnZXRTdW1tYXJ5OjEwOjRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9e2NuKFxuICAgICAgXCJyb3VuZGVkLXhsIGJvcmRlci0yIHAtNCBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW5cIixcbiAgICAgIGlzT3ZlciA/IFwiYm9yZGVyLWRlc3RydWN0aXZlLzQwIGJnLWRlc3RydWN0aXZlLzVcIiA6IFwiYm9yZGVyLWFjY2VudC80MCBiZy1hY2NlbnQvNVwiXG4gICAgKX0gZGF0YS1jb2xsZWN0aW9uLWl0ZW0taWQ9e19fZGF0YUNvbGxlY3Rpb25JdGVtSWR9PlxuICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L0J1ZGdldFN1bW1hcnk6MTQ6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cInNwYWNlLXktMC41XCI+XG4gICAgICAgIDxwIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvQnVkZ2V0U3VtbWFyeToxNTo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInRleHQteHMgdGV4dC1tdXRlZC1mb3JlZ3JvdW5kIGZvbnQtbWVkaXVtXCI+QnVkZ2V0PC9wPlxuICAgICAgICA8cCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L0J1ZGdldFN1bW1hcnk6MTY6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cImZvbnQtYm9sZCB0ZXh0LWxnXCI+e2J1ZGdldC50b0ZpeGVkKDIpfSDigqw8L3A+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9CdWRnZXRTdW1tYXJ5OjE4OjZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJ0ZXh0LWNlbnRlclwiPlxuICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvQnVkZ2V0U3VtbWFyeToxOTo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPXtjbihcbiAgICAgICAgICBcImZsZXggaXRlbXMtY2VudGVyIGdhcC0xLjUgcHgtMyBweS0xLjUgcm91bmRlZC1mdWxsIHRleHQtc20gZm9udC1ib2xkXCIsXG4gICAgICAgICAgaXNPdmVyID8gXCJiZy1kZXN0cnVjdGl2ZS8xMCB0ZXh0LWRlc3RydWN0aXZlXCIgOiBcImJnLWFjY2VudC8xMCB0ZXh0LWFjY2VudFwiXG4gICAgICAgICl9PlxuICAgICAgICAgIHtpc092ZXIgPyA8VHJlbmRpbmdVcCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L0J1ZGdldFN1bW1hcnk6MjM6MjBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidy00IGgtNFwiIC8+IDogPFRyZW5kaW5nRG93biBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L0J1ZGdldFN1bW1hcnk6MjM6NTdcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidy00IGgtNFwiIC8+fVxuICAgICAgICAgIHtpc092ZXIgPyBgRMOpcGFzc2VtZW50IDogKyR7TWF0aC5hYnMoZGlmZikudG9GaXhlZCgyKX0g4oKsYCA6IGDDiWNvbm9taWUgOiAke2RpZmYudG9GaXhlZCgyKX0g4oKsYH1cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9CdWRnZXRTdW1tYXJ5OjI3OjZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJzcGFjZS15LTAuNSB0ZXh0LXJpZ2h0XCI+XG4gICAgICAgIDxwIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvQnVkZ2V0U3VtbWFyeToyODo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInRleHQteHMgdGV4dC1tdXRlZC1mb3JlZ3JvdW5kIGZvbnQtbWVkaXVtXCI+VG90YWw8L3A+XG4gICAgICAgIDxwIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvQnVkZ2V0U3VtbWFyeToyOTo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPXtjbihcImZvbnQtYm9sZCB0ZXh0LWxnXCIsIGlzT3ZlciA/IFwidGV4dC1kZXN0cnVjdGl2ZVwiIDogXCJ0ZXh0LWZvcmVncm91bmRcIil9PlxuICAgICAgICAgIHt0b3RhbC50b0ZpeGVkKDIpfSDigqxcbiAgICAgICAgPC9wPlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+KTtcblxufSJdLCJmaWxlIjoiL2FwcC9zcmMvY29tcG9uZW50cy9vdXRmaXQvQnVkZ2V0U3VtbWFyeS5qc3gifQ==