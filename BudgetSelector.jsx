import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/components/outfit/BudgetSelector.jsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=d6934225"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("/app/src/components/outfit/BudgetSelector.jsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
import { Input } from "/src/components/ui/input.jsx";
import { Label } from "/src/components/ui/label.jsx";
import { Euro } from "/node_modules/.vite/deps/lucide-react.js?v=56e2d6cc";
export default function BudgetSelector({ value, onChange, "data-collection-item-id": __dataCollectionItemId }) {
  return /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/BudgetSelector:7:4", "data-dynamic-content": "true", className: "space-y-2", "data-collection-item-id": __dataCollectionItemId, children: [
    /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "components/outfit/BudgetSelector:8:6", "data-dynamic-content": "false", className: "text-sm font-semibold flex items-center gap-1.5", children: [
      /* @__PURE__ */ jsxDEV(Euro, { "data-source-location": "components/outfit/BudgetSelector:9:8", "data-dynamic-content": "false", className: "w-4 h-4 text-primary" }, void 0, false, {
        fileName: "/app/src/components/outfit/BudgetSelector.jsx",
        lineNumber: 28,
        columnNumber: 9
      }, this),
      "Budget maximum"
    ] }, void 0, true, {
      fileName: "/app/src/components/outfit/BudgetSelector.jsx",
      lineNumber: 27,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/BudgetSelector:12:6", "data-dynamic-content": "true", className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxDEV(
        Input,
        {
          "data-source-location": "components/outfit/BudgetSelector:13:8",
          "data-dynamic-content": "true",
          type: "number",
          min: "5",
          max: "2000",
          placeholder: "Ex: 80",
          value: value || "",
          onChange: (e) => onChange(Number(e.target.value)),
          className: "w-40 h-11 text-base font-semibold"
        },
        void 0,
        false,
        {
          fileName: "/app/src/components/outfit/BudgetSelector.jsx",
          lineNumber: 32,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/outfit/BudgetSelector:22:8", "data-dynamic-content": "false", className: "text-lg font-semibold text-muted-foreground", children: "€" }, void 0, false, {
        fileName: "/app/src/components/outfit/BudgetSelector.jsx",
        lineNumber: 41,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/src/components/outfit/BudgetSelector.jsx",
      lineNumber: 31,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/src/components/outfit/BudgetSelector.jsx",
    lineNumber: 26,
    columnNumber: 5
  }, this);
}
_c = BudgetSelector;
var _c;
$RefreshReg$(_c, "BudgetSelector");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/app/src/components/outfit/BudgetSelector.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/app/src/components/outfit/BudgetSelector.jsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJtYXBwaW5ncyI6IkFBUVE7Ozs7Ozs7Ozs7Ozs7Ozs7QUFSUixTQUFTQSxhQUFhO0FBQ3RCLFNBQVNDLGFBQWE7QUFDdEIsU0FBU0MsWUFBWTtBQUVyQix3QkFBd0JDLGVBQWUsRUFBRUMsT0FBT0MsVUFBVSwyQkFBMkJDLHVCQUF1QixHQUFHO0FBQzdHLFNBQ0UsdUJBQUMsU0FBSSx3QkFBcUIsd0NBQXVDLHdCQUFxQixRQUFPLFdBQVUsYUFBWSwyQkFBeUJBLHdCQUMxSTtBQUFBLDJCQUFDLFNBQU0sd0JBQXFCLHdDQUF1Qyx3QkFBcUIsU0FBUSxXQUFVLG1EQUN4RztBQUFBLDZCQUFDLFFBQUssd0JBQXFCLHdDQUF1Qyx3QkFBcUIsU0FBUSxXQUFVLDBCQUF6RztBQUFBO0FBQUE7QUFBQTtBQUFBLGFBQStIO0FBQUE7QUFBQSxTQURqSTtBQUFBO0FBQUE7QUFBQTtBQUFBLFdBR0E7QUFBQSxJQUNBLHVCQUFDLFNBQUksd0JBQXFCLHlDQUF3Qyx3QkFBcUIsUUFBTyxXQUFVLDJCQUN0RztBQUFBO0FBQUEsUUFBQztBQUFBO0FBQUEsVUFBTSx3QkFBcUI7QUFBQSxVQUF3Qyx3QkFBcUI7QUFBQSxVQUN6RixNQUFLO0FBQUEsVUFDTCxLQUFJO0FBQUEsVUFDSixLQUFJO0FBQUEsVUFDSixhQUFZO0FBQUEsVUFDWixPQUFPRixTQUFTO0FBQUEsVUFDaEIsVUFBVSxDQUFDRyxNQUFNRixTQUFTRyxPQUFPRCxFQUFFRSxPQUFPTCxLQUFLLENBQUM7QUFBQSxVQUNoRCxXQUFVO0FBQUE7QUFBQSxRQVBWO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxNQU82QztBQUFBLE1BRTdDLHVCQUFDLFVBQUssd0JBQXFCLHlDQUF3Qyx3QkFBcUIsU0FBUSxXQUFVLCtDQUE4QyxpQkFBeEo7QUFBQTtBQUFBO0FBQUE7QUFBQSxhQUF5SjtBQUFBLFNBVjNKO0FBQUE7QUFBQTtBQUFBO0FBQUEsV0FXQTtBQUFBLE9BaEJGO0FBQUE7QUFBQTtBQUFBO0FBQUEsU0FpQkE7QUFFSjtBQUFDTSxLQXJCdUJQO0FBQWMsSUFBQU87QUFBQSxhQUFBQSxJQUFBIiwibmFtZXMiOlsiSW5wdXQiLCJMYWJlbCIsIkV1cm8iLCJCdWRnZXRTZWxlY3RvciIsInZhbHVlIiwib25DaGFuZ2UiLCJfX2RhdGFDb2xsZWN0aW9uSXRlbUlkIiwiZSIsIk51bWJlciIsInRhcmdldCIsIl9jIl0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VzIjpbIkJ1ZGdldFNlbGVjdG9yLmpzeCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBJbnB1dCB9IGZyb20gJ0AvY29tcG9uZW50cy91aS9pbnB1dCc7XG5pbXBvcnQgeyBMYWJlbCB9IGZyb20gJ0AvY29tcG9uZW50cy91aS9sYWJlbCc7XG5pbXBvcnQgeyBFdXJvIH0gZnJvbSAnbHVjaWRlLXJlYWN0JztcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gQnVkZ2V0U2VsZWN0b3IoeyB2YWx1ZSwgb25DaGFuZ2UsIFwiZGF0YS1jb2xsZWN0aW9uLWl0ZW0taWRcIjogX19kYXRhQ29sbGVjdGlvbkl0ZW1JZCB9KSB7XG4gIHJldHVybiAoXG4gICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L0J1ZGdldFNlbGVjdG9yOjc6NFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cInNwYWNlLXktMlwiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWlkPXtfX2RhdGFDb2xsZWN0aW9uSXRlbUlkfT5cbiAgICAgIDxMYWJlbCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L0J1ZGdldFNlbGVjdG9yOjg6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ0ZXh0LXNtIGZvbnQtc2VtaWJvbGQgZmxleCBpdGVtcy1jZW50ZXIgZ2FwLTEuNVwiPlxuICAgICAgICA8RXVybyBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L0J1ZGdldFNlbGVjdG9yOjk6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ3LTQgaC00IHRleHQtcHJpbWFyeVwiIC8+XG4gICAgICAgIEJ1ZGdldCBtYXhpbXVtXG4gICAgICA8L0xhYmVsPlxuICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L0J1ZGdldFNlbGVjdG9yOjEyOjZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJmbGV4IGl0ZW1zLWNlbnRlciBnYXAtMlwiPlxuICAgICAgICA8SW5wdXQgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9CdWRnZXRTZWxlY3RvcjoxMzo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCJcbiAgICAgICAgdHlwZT1cIm51bWJlclwiXG4gICAgICAgIG1pbj1cIjVcIlxuICAgICAgICBtYXg9XCIyMDAwXCJcbiAgICAgICAgcGxhY2Vob2xkZXI9XCJFeDogODBcIlxuICAgICAgICB2YWx1ZT17dmFsdWUgfHwgJyd9XG4gICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gb25DaGFuZ2UoTnVtYmVyKGUudGFyZ2V0LnZhbHVlKSl9XG4gICAgICAgIGNsYXNzTmFtZT1cInctNDAgaC0xMSB0ZXh0LWJhc2UgZm9udC1zZW1pYm9sZFwiIC8+XG4gICAgICAgIFxuICAgICAgICA8c3BhbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L0J1ZGdldFNlbGVjdG9yOjIyOjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidGV4dC1sZyBmb250LXNlbWlib2xkIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPuKCrDwvc3Bhbj5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2Pik7XG5cbn0iXSwiZmlsZSI6Ii9hcHAvc3JjL2NvbXBvbmVudHMvb3V0Zml0L0J1ZGdldFNlbGVjdG9yLmpzeCJ9