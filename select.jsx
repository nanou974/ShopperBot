import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/components/ui/select.jsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=d6934225"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("/app/src/components/ui/select.jsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
"use client";
import __vite__cjsImport3_react from "/node_modules/.vite/deps/react.js?v=d6934225"; const React = ((m) => m?.__esModule ? m : { ...typeof m === "object" && !Array.isArray(m) || typeof m === "function" ? m : {}, default: m })(__vite__cjsImport3_react);
import * as SelectPrimitive from "/node_modules/.vite/deps/@radix-ui_react-select.js?v=ba12fd94";
import { Check, ChevronDown, ChevronUp } from "/node_modules/.vite/deps/lucide-react.js?v=56e2d6cc";
import { cn } from "/src/lib/utils.js";
const Select = SelectPrimitive.Root;
const SelectGroup = SelectPrimitive.Group;
const SelectValue = SelectPrimitive.Value;
const SelectTrigger = React.forwardRef(
  _c = ({ className, children, ...props }, ref) => /* @__PURE__ */ jsxDEV(
    SelectPrimitive.Trigger,
    {
      "data-source-location": "components/ui/select:16:2",
      "data-dynamic-content": "true",
      ref,
      className: cn(
        "flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
        className
      ),
      ...props,
      children: [
        children,
        /* @__PURE__ */ jsxDEV(SelectPrimitive.Icon, { "data-source-location": "components/ui/select:24:4", "data-dynamic-content": "false", asChild: true, children: /* @__PURE__ */ jsxDEV(ChevronDown, { "data-source-location": "components/ui/select:25:6", "data-dynamic-content": "false", className: "h-4 w-4 opacity-50" }, void 0, false, {
          fileName: "/app/src/components/ui/select.jsx",
          lineNumber: 44,
          columnNumber: 7
        }, this) }, void 0, false, {
          fileName: "/app/src/components/ui/select.jsx",
          lineNumber: 43,
          columnNumber: 5
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/src/components/ui/select.jsx",
      lineNumber: 35,
      columnNumber: 1
    },
    this
  )
);
_c2 = SelectTrigger;
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;
const SelectScrollUpButton = React.forwardRef(
  _c3 = ({ className, ...props }, ref) => /* @__PURE__ */ jsxDEV(
    SelectPrimitive.ScrollUpButton,
    {
      "data-source-location": "components/ui/select:32:2",
      "data-dynamic-content": "true",
      ref,
      className: cn("flex cursor-default items-center justify-center py-1", className),
      ...props,
      children: /* @__PURE__ */ jsxDEV(ChevronUp, { "data-source-location": "components/ui/select:36:4", "data-dynamic-content": "false", className: "h-4 w-4" }, void 0, false, {
        fileName: "/app/src/components/ui/select.jsx",
        lineNumber: 55,
        columnNumber: 5
      }, this)
    },
    void 0,
    false,
    {
      fileName: "/app/src/components/ui/select.jsx",
      lineNumber: 51,
      columnNumber: 1
    },
    this
  )
);
_c4 = SelectScrollUpButton;
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName;
const SelectScrollDownButton = React.forwardRef(
  _c5 = ({ className, ...props }, ref) => /* @__PURE__ */ jsxDEV(
    SelectPrimitive.ScrollDownButton,
    {
      "data-source-location": "components/ui/select:42:2",
      "data-dynamic-content": "true",
      ref,
      className: cn("flex cursor-default items-center justify-center py-1", className),
      ...props,
      children: /* @__PURE__ */ jsxDEV(ChevronDown, { "data-source-location": "components/ui/select:46:4", "data-dynamic-content": "false", className: "h-4 w-4" }, void 0, false, {
        fileName: "/app/src/components/ui/select.jsx",
        lineNumber: 65,
        columnNumber: 5
      }, this)
    },
    void 0,
    false,
    {
      fileName: "/app/src/components/ui/select.jsx",
      lineNumber: 61,
      columnNumber: 1
    },
    this
  )
);
_c6 = SelectScrollDownButton;
SelectScrollDownButton.displayName = SelectPrimitive.ScrollDownButton.displayName;
const SelectContent = React.forwardRef(
  _c7 = ({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ jsxDEV(SelectPrimitive.Portal, { "data-source-location": "components/ui/select:53:2", "data-dynamic-content": "true", children: /* @__PURE__ */ jsxDEV(
    SelectPrimitive.Content,
    {
      "data-source-location": "components/ui/select:54:4",
      "data-dynamic-content": "true",
      ref,
      className: cn(
        "relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
        className
      ),
      position,
      ...props,
      children: [
        /* @__PURE__ */ jsxDEV(SelectScrollUpButton, { "data-source-location": "components/ui/select:64:6", "data-dynamic-content": "false" }, void 0, false, {
          fileName: "/app/src/components/ui/select.jsx",
          lineNumber: 83,
          columnNumber: 7
        }, this),
        /* @__PURE__ */ jsxDEV(
          SelectPrimitive.Viewport,
          {
            "data-source-location": "components/ui/select:65:6",
            "data-dynamic-content": "true",
            className: cn("p-1", position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"),
            children
          },
          void 0,
          false,
          {
            fileName: "/app/src/components/ui/select.jsx",
            lineNumber: 84,
            columnNumber: 7
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(SelectScrollDownButton, { "data-source-location": "components/ui/select:70:6", "data-dynamic-content": "false" }, void 0, false, {
          fileName: "/app/src/components/ui/select.jsx",
          lineNumber: 89,
          columnNumber: 7
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/src/components/ui/select.jsx",
      lineNumber: 73,
      columnNumber: 5
    },
    this
  ) }, void 0, false, {
    fileName: "/app/src/components/ui/select.jsx",
    lineNumber: 72,
    columnNumber: 1
  }, this)
);
_c8 = SelectContent;
SelectContent.displayName = SelectPrimitive.Content.displayName;
const SelectLabel = React.forwardRef(
  _c9 = ({ className, ...props }, ref) => /* @__PURE__ */ jsxDEV(
    SelectPrimitive.Label,
    {
      "data-source-location": "components/ui/select:77:2",
      "data-dynamic-content": "true",
      ref,
      className: cn("px-2 py-1.5 text-sm font-semibold", className),
      ...props
    },
    void 0,
    false,
    {
      fileName: "/app/src/components/ui/select.jsx",
      lineNumber: 96,
      columnNumber: 1
    },
    this
  )
);
_c0 = SelectLabel;
SelectLabel.displayName = SelectPrimitive.Label.displayName;
const SelectItem = React.forwardRef(
  _c1 = ({ className, children, ...props }, ref) => /* @__PURE__ */ jsxDEV(
    SelectPrimitive.Item,
    {
      "data-source-location": "components/ui/select:85:2",
      "data-dynamic-content": "true",
      ref,
      className: cn(
        "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/ui/select:92:4", "data-dynamic-content": "false", className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ jsxDEV(SelectPrimitive.ItemIndicator, { "data-source-location": "components/ui/select:93:6", "data-dynamic-content": "false", children: /* @__PURE__ */ jsxDEV(Check, { "data-source-location": "components/ui/select:94:8", "data-dynamic-content": "false", className: "h-4 w-4" }, void 0, false, {
          fileName: "/app/src/components/ui/select.jsx",
          lineNumber: 113,
          columnNumber: 9
        }, this) }, void 0, false, {
          fileName: "/app/src/components/ui/select.jsx",
          lineNumber: 112,
          columnNumber: 7
        }, this) }, void 0, false, {
          fileName: "/app/src/components/ui/select.jsx",
          lineNumber: 111,
          columnNumber: 5
        }, this),
        /* @__PURE__ */ jsxDEV(SelectPrimitive.ItemText, { "data-source-location": "components/ui/select:97:4", "data-dynamic-content": "true", children }, void 0, false, {
          fileName: "/app/src/components/ui/select.jsx",
          lineNumber: 116,
          columnNumber: 5
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/src/components/ui/select.jsx",
      lineNumber: 104,
      columnNumber: 1
    },
    this
  )
);
_c10 = SelectItem;
SelectItem.displayName = SelectPrimitive.Item.displayName;
const SelectSeparator = React.forwardRef(
  _c11 = ({ className, ...props }, ref) => /* @__PURE__ */ jsxDEV(
    SelectPrimitive.Separator,
    {
      "data-source-location": "components/ui/select:103:2",
      "data-dynamic-content": "true",
      ref,
      className: cn("-mx-1 my-1 h-px bg-muted", className),
      ...props
    },
    void 0,
    false,
    {
      fileName: "/app/src/components/ui/select.jsx",
      lineNumber: 122,
      columnNumber: 1
    },
    this
  )
);
_c12 = SelectSeparator;
SelectSeparator.displayName = SelectPrimitive.Separator.displayName;
export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  SelectScrollUpButton,
  SelectScrollDownButton
};
var _c, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c0, _c1, _c10, _c11, _c12;
$RefreshReg$(_c, "SelectTrigger$React.forwardRef");
$RefreshReg$(_c2, "SelectTrigger");
$RefreshReg$(_c3, "SelectScrollUpButton$React.forwardRef");
$RefreshReg$(_c4, "SelectScrollUpButton");
$RefreshReg$(_c5, "SelectScrollDownButton$React.forwardRef");
$RefreshReg$(_c6, "SelectScrollDownButton");
$RefreshReg$(_c7, "SelectContent$React.forwardRef");
$RefreshReg$(_c8, "SelectContent");
$RefreshReg$(_c9, "SelectLabel$React.forwardRef");
$RefreshReg$(_c0, "SelectLabel");
$RefreshReg$(_c1, "SelectItem$React.forwardRef");
$RefreshReg$(_c10, "SelectItem");
$RefreshReg$(_c11, "SelectSeparator$React.forwardRef");
$RefreshReg$(_c12, "SelectSeparator");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/app/src/components/ui/select.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/app/src/components/ui/select.jsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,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QUFBLE1BQ0EsV0FBV2IsR0FBRyw0QkFBNEJVLFNBQVM7QUFBQSxNQUNuRCxHQUFJRTtBQUFBQTtBQUFBQSxJQUhKO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxFQUdVO0FBQ1Y7QUFBRTRCLE9BTElGO0FBTU5BLGdCQUFnQnZCLGNBQWNuQixnQkFBZ0I2QyxVQUFVMUI7QUFFeEQ7QUFBQSxFQUNFZDtBQUFBQSxFQUNBRTtBQUFBQSxFQUNBRTtBQUFBQSxFQUNBRTtBQUFBQSxFQUNBa0I7QUFBQUEsRUFDQUs7QUFBQUEsRUFDQUk7QUFBQUEsRUFDQUk7QUFBQUEsRUFDQXJCO0FBQUFBLEVBQ0FJO0FBQUFBO0FBQXlCLElBQUFaLElBQUFLLEtBQUFJLEtBQUFDLEtBQUFHLEtBQUFDLEtBQUFHLEtBQUFFLEtBQUFHLEtBQUFDLEtBQUFHLEtBQUFDLE1BQUFHLE1BQUFDO0FBQUEsYUFBQS9CLElBQUE7QUFBQSxhQUFBSyxLQUFBO0FBQUEsYUFBQUksS0FBQTtBQUFBLGFBQUFDLEtBQUE7QUFBQSxhQUFBRyxLQUFBO0FBQUEsYUFBQUMsS0FBQTtBQUFBLGFBQUFHLEtBQUE7QUFBQSxhQUFBRSxLQUFBO0FBQUEsYUFBQUcsS0FBQTtBQUFBLGFBQUFDLEtBQUE7QUFBQSxhQUFBRyxLQUFBO0FBQUEsYUFBQUMsTUFBQTtBQUFBLGFBQUFHLE1BQUE7QUFBQSxhQUFBQyxNQUFBIiwibmFtZXMiOlsiUmVhY3QiLCJTZWxlY3RQcmltaXRpdmUiLCJDaGVjayIsIkNoZXZyb25Eb3duIiwiQ2hldnJvblVwIiwiY24iLCJTZWxlY3QiLCJSb290IiwiU2VsZWN0R3JvdXAiLCJHcm91cCIsIlNlbGVjdFZhbHVlIiwiVmFsdWUiLCJTZWxlY3RUcmlnZ2VyIiwiZm9yd2FyZFJlZiIsIl9jIiwiY2xhc3NOYW1lIiwiY2hpbGRyZW4iLCJwcm9wcyIsInJlZiIsIl9jMiIsImRpc3BsYXlOYW1lIiwiVHJpZ2dlciIsIlNlbGVjdFNjcm9sbFVwQnV0dG9uIiwiX2MzIiwiX2M0IiwiU2Nyb2xsVXBCdXR0b24iLCJTZWxlY3RTY3JvbGxEb3duQnV0dG9uIiwiX2M1IiwiX2M2IiwiU2Nyb2xsRG93bkJ1dHRvbiIsIlNlbGVjdENvbnRlbnQiLCJfYzciLCJwb3NpdGlvbiIsIl9jOCIsIkNvbnRlbnQiLCJTZWxlY3RMYWJlbCIsIl9jOSIsIl9jMCIsIkxhYmVsIiwiU2VsZWN0SXRlbSIsIl9jMSIsIl9jMTAiLCJJdGVtIiwiU2VsZWN0U2VwYXJhdG9yIiwiX2MxMSIsIl9jMTIiLCJTZXBhcmF0b3IiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZXMiOlsic2VsZWN0LmpzeCJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBjbGllbnRcIjtcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSBcInJlYWN0XCI7XG5pbXBvcnQgKiBhcyBTZWxlY3RQcmltaXRpdmUgZnJvbSBcIkByYWRpeC11aS9yZWFjdC1zZWxlY3RcIjtcbmltcG9ydCB7IENoZWNrLCBDaGV2cm9uRG93biwgQ2hldnJvblVwIH0gZnJvbSBcImx1Y2lkZS1yZWFjdFwiO1xuXG5pbXBvcnQgeyBjbiB9IGZyb20gXCJAL2xpYi91dGlsc1wiO1xuXG5jb25zdCBTZWxlY3QgPSBTZWxlY3RQcmltaXRpdmUuUm9vdDtcblxuY29uc3QgU2VsZWN0R3JvdXAgPSBTZWxlY3RQcmltaXRpdmUuR3JvdXA7XG5cbmNvbnN0IFNlbGVjdFZhbHVlID0gU2VsZWN0UHJpbWl0aXZlLlZhbHVlO1xuXG5jb25zdCBTZWxlY3RUcmlnZ2VyID0gUmVhY3QuZm9yd2FyZFJlZigoeyBjbGFzc05hbWUsIGNoaWxkcmVuLCAuLi5wcm9wcyB9LCByZWYpID0+XG48U2VsZWN0UHJpbWl0aXZlLlRyaWdnZXIgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3VpL3NlbGVjdDoxNjoyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCJcbnJlZj17cmVmfVxuY2xhc3NOYW1lPXtjbihcbiAgXCJmbGV4IGgtOSB3LWZ1bGwgaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlbiB3aGl0ZXNwYWNlLW5vd3JhcCByb3VuZGVkLW1kIGJvcmRlciBib3JkZXItaW5wdXQgYmctdHJhbnNwYXJlbnQgcHgtMyBweS0yIHRleHQtc20gc2hhZG93LXNtIHJpbmctb2Zmc2V0LWJhY2tncm91bmQgZGF0YS1bcGxhY2Vob2xkZXJdOnRleHQtbXV0ZWQtZm9yZWdyb3VuZCBmb2N1czpvdXRsaW5lLW5vbmUgZm9jdXM6cmluZy0xIGZvY3VzOnJpbmctcmluZyBkaXNhYmxlZDpjdXJzb3Itbm90LWFsbG93ZWQgZGlzYWJsZWQ6b3BhY2l0eS01MCBbJj5zcGFuXTpsaW5lLWNsYW1wLTFcIixcbiAgY2xhc3NOYW1lXG4pfVxuey4uLnByb3BzfT5cbiAgICB7Y2hpbGRyZW59XG4gICAgPFNlbGVjdFByaW1pdGl2ZS5JY29uIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy91aS9zZWxlY3Q6MjQ6NFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBhc0NoaWxkPlxuICAgICAgPENoZXZyb25Eb3duIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy91aS9zZWxlY3Q6MjU6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJoLTQgdy00IG9wYWNpdHktNTBcIiAvPlxuICAgIDwvU2VsZWN0UHJpbWl0aXZlLkljb24+XG4gIDwvU2VsZWN0UHJpbWl0aXZlLlRyaWdnZXI+XG4pO1xuU2VsZWN0VHJpZ2dlci5kaXNwbGF5TmFtZSA9IFNlbGVjdFByaW1pdGl2ZS5UcmlnZ2VyLmRpc3BsYXlOYW1lO1xuXG5jb25zdCBTZWxlY3RTY3JvbGxVcEJ1dHRvbiA9IFJlYWN0LmZvcndhcmRSZWYoKHsgY2xhc3NOYW1lLCAuLi5wcm9wcyB9LCByZWYpID0+XG48U2VsZWN0UHJpbWl0aXZlLlNjcm9sbFVwQnV0dG9uIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy91aS9zZWxlY3Q6MzI6MlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG5yZWY9e3JlZn1cbmNsYXNzTmFtZT17Y24oXCJmbGV4IGN1cnNvci1kZWZhdWx0IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBweS0xXCIsIGNsYXNzTmFtZSl9XG57Li4ucHJvcHN9PlxuICAgIDxDaGV2cm9uVXAgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3VpL3NlbGVjdDozNjo0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cImgtNCB3LTRcIiAvPlxuICA8L1NlbGVjdFByaW1pdGl2ZS5TY3JvbGxVcEJ1dHRvbj5cbik7XG5TZWxlY3RTY3JvbGxVcEJ1dHRvbi5kaXNwbGF5TmFtZSA9IFNlbGVjdFByaW1pdGl2ZS5TY3JvbGxVcEJ1dHRvbi5kaXNwbGF5TmFtZTtcblxuY29uc3QgU2VsZWN0U2Nyb2xsRG93bkJ1dHRvbiA9IFJlYWN0LmZvcndhcmRSZWYoKHsgY2xhc3NOYW1lLCAuLi5wcm9wcyB9LCByZWYpID0+XG48U2VsZWN0UHJpbWl0aXZlLlNjcm9sbERvd25CdXR0b24gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3VpL3NlbGVjdDo0MjoyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCJcbnJlZj17cmVmfVxuY2xhc3NOYW1lPXtjbihcImZsZXggY3Vyc29yLWRlZmF1bHQgaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIHB5LTFcIiwgY2xhc3NOYW1lKX1cbnsuLi5wcm9wc30+XG4gICAgPENoZXZyb25Eb3duIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy91aS9zZWxlY3Q6NDY6NFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJoLTQgdy00XCIgLz5cbiAgPC9TZWxlY3RQcmltaXRpdmUuU2Nyb2xsRG93bkJ1dHRvbj5cbik7XG5TZWxlY3RTY3JvbGxEb3duQnV0dG9uLmRpc3BsYXlOYW1lID1cblNlbGVjdFByaW1pdGl2ZS5TY3JvbGxEb3duQnV0dG9uLmRpc3BsYXlOYW1lO1xuXG5jb25zdCBTZWxlY3RDb250ZW50ID0gUmVhY3QuZm9yd2FyZFJlZigoeyBjbGFzc05hbWUsIGNoaWxkcmVuLCBwb3NpdGlvbiA9IFwicG9wcGVyXCIsIC4uLnByb3BzIH0sIHJlZikgPT5cbjxTZWxlY3RQcmltaXRpdmUuUG9ydGFsIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy91aS9zZWxlY3Q6NTM6MlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiPlxuICAgIDxTZWxlY3RQcmltaXRpdmUuQ29udGVudCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvdWkvc2VsZWN0OjU0OjRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIlxuICByZWY9e3JlZn1cbiAgY2xhc3NOYW1lPXtjbihcbiAgICBcInJlbGF0aXZlIHotNTAgbWF4LWgtOTYgbWluLXctWzhyZW1dIG92ZXJmbG93LWhpZGRlbiByb3VuZGVkLW1kIGJvcmRlciBiZy1wb3BvdmVyIHRleHQtcG9wb3Zlci1mb3JlZ3JvdW5kIHNoYWRvdy1tZCBkYXRhLVtzdGF0ZT1vcGVuXTphbmltYXRlLWluIGRhdGEtW3N0YXRlPWNsb3NlZF06YW5pbWF0ZS1vdXQgZGF0YS1bc3RhdGU9Y2xvc2VkXTpmYWRlLW91dC0wIGRhdGEtW3N0YXRlPW9wZW5dOmZhZGUtaW4tMCBkYXRhLVtzdGF0ZT1jbG9zZWRdOnpvb20tb3V0LTk1IGRhdGEtW3N0YXRlPW9wZW5dOnpvb20taW4tOTUgZGF0YS1bc2lkZT1ib3R0b21dOnNsaWRlLWluLWZyb20tdG9wLTIgZGF0YS1bc2lkZT1sZWZ0XTpzbGlkZS1pbi1mcm9tLXJpZ2h0LTIgZGF0YS1bc2lkZT1yaWdodF06c2xpZGUtaW4tZnJvbS1sZWZ0LTIgZGF0YS1bc2lkZT10b3BdOnNsaWRlLWluLWZyb20tYm90dG9tLTJcIixcbiAgICBwb3NpdGlvbiA9PT0gXCJwb3BwZXJcIiAmJlxuICAgIFwiZGF0YS1bc2lkZT1ib3R0b21dOnRyYW5zbGF0ZS15LTEgZGF0YS1bc2lkZT1sZWZ0XTotdHJhbnNsYXRlLXgtMSBkYXRhLVtzaWRlPXJpZ2h0XTp0cmFuc2xhdGUteC0xIGRhdGEtW3NpZGU9dG9wXTotdHJhbnNsYXRlLXktMVwiLFxuICAgIGNsYXNzTmFtZVxuICApfVxuICBwb3NpdGlvbj17cG9zaXRpb259XG4gIHsuLi5wcm9wc30+XG4gICAgICA8U2VsZWN0U2Nyb2xsVXBCdXR0b24gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3VpL3NlbGVjdDo2NDo2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIC8+XG4gICAgICA8U2VsZWN0UHJpbWl0aXZlLlZpZXdwb3J0IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy91aS9zZWxlY3Q6NjU6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG4gICAgY2xhc3NOYW1lPXtjbihcInAtMVwiLCBwb3NpdGlvbiA9PT0gXCJwb3BwZXJcIiAmJlxuICAgIFwiaC1bdmFyKC0tcmFkaXgtc2VsZWN0LXRyaWdnZXItaGVpZ2h0KV0gdy1mdWxsIG1pbi13LVt2YXIoLS1yYWRpeC1zZWxlY3QtdHJpZ2dlci13aWR0aCldXCIpfT5cbiAgICAgICAge2NoaWxkcmVufVxuICAgICAgPC9TZWxlY3RQcmltaXRpdmUuVmlld3BvcnQ+XG4gICAgICA8U2VsZWN0U2Nyb2xsRG93bkJ1dHRvbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvdWkvc2VsZWN0OjcwOjZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgLz5cbiAgICA8L1NlbGVjdFByaW1pdGl2ZS5Db250ZW50PlxuICA8L1NlbGVjdFByaW1pdGl2ZS5Qb3J0YWw+XG4pO1xuU2VsZWN0Q29udGVudC5kaXNwbGF5TmFtZSA9IFNlbGVjdFByaW1pdGl2ZS5Db250ZW50LmRpc3BsYXlOYW1lO1xuXG5jb25zdCBTZWxlY3RMYWJlbCA9IFJlYWN0LmZvcndhcmRSZWYoKHsgY2xhc3NOYW1lLCAuLi5wcm9wcyB9LCByZWYpID0+XG48U2VsZWN0UHJpbWl0aXZlLkxhYmVsIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy91aS9zZWxlY3Q6Nzc6MlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG5yZWY9e3JlZn1cbmNsYXNzTmFtZT17Y24oXCJweC0yIHB5LTEuNSB0ZXh0LXNtIGZvbnQtc2VtaWJvbGRcIiwgY2xhc3NOYW1lKX1cbnsuLi5wcm9wc30gLz5cbik7XG5TZWxlY3RMYWJlbC5kaXNwbGF5TmFtZSA9IFNlbGVjdFByaW1pdGl2ZS5MYWJlbC5kaXNwbGF5TmFtZTtcblxuY29uc3QgU2VsZWN0SXRlbSA9IFJlYWN0LmZvcndhcmRSZWYoKHsgY2xhc3NOYW1lLCBjaGlsZHJlbiwgLi4ucHJvcHMgfSwgcmVmKSA9PlxuPFNlbGVjdFByaW1pdGl2ZS5JdGVtIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy91aS9zZWxlY3Q6ODU6MlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG5yZWY9e3JlZn1cbmNsYXNzTmFtZT17Y24oXG4gIFwicmVsYXRpdmUgZmxleCB3LWZ1bGwgY3Vyc29yLWRlZmF1bHQgc2VsZWN0LW5vbmUgaXRlbXMtY2VudGVyIHJvdW5kZWQtc20gcHktMS41IHBsLTIgcHItOCB0ZXh0LXNtIG91dGxpbmUtbm9uZSBmb2N1czpiZy1hY2NlbnQgZm9jdXM6dGV4dC1hY2NlbnQtZm9yZWdyb3VuZCBkYXRhLVtkaXNhYmxlZF06cG9pbnRlci1ldmVudHMtbm9uZSBkYXRhLVtkaXNhYmxlZF06b3BhY2l0eS01MFwiLFxuICBjbGFzc05hbWVcbil9XG57Li4ucHJvcHN9PlxuICAgIDxzcGFuIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy91aS9zZWxlY3Q6OTI6NFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJhYnNvbHV0ZSByaWdodC0yIGZsZXggaC0zLjUgdy0zLjUgaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyXCI+XG4gICAgICA8U2VsZWN0UHJpbWl0aXZlLkl0ZW1JbmRpY2F0b3IgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3VpL3NlbGVjdDo5Mzo2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiPlxuICAgICAgICA8Q2hlY2sgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3VpL3NlbGVjdDo5NDo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cImgtNCB3LTRcIiAvPlxuICAgICAgPC9TZWxlY3RQcmltaXRpdmUuSXRlbUluZGljYXRvcj5cbiAgICA8L3NwYW4+XG4gICAgPFNlbGVjdFByaW1pdGl2ZS5JdGVtVGV4dCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvdWkvc2VsZWN0Ojk3OjRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIj57Y2hpbGRyZW59PC9TZWxlY3RQcmltaXRpdmUuSXRlbVRleHQ+XG4gIDwvU2VsZWN0UHJpbWl0aXZlLkl0ZW0+XG4pO1xuU2VsZWN0SXRlbS5kaXNwbGF5TmFtZSA9IFNlbGVjdFByaW1pdGl2ZS5JdGVtLmRpc3BsYXlOYW1lO1xuXG5jb25zdCBTZWxlY3RTZXBhcmF0b3IgPSBSZWFjdC5mb3J3YXJkUmVmKCh7IGNsYXNzTmFtZSwgLi4ucHJvcHMgfSwgcmVmKSA9PlxuPFNlbGVjdFByaW1pdGl2ZS5TZXBhcmF0b3IgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3VpL3NlbGVjdDoxMDM6MlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG5yZWY9e3JlZn1cbmNsYXNzTmFtZT17Y24oXCItbXgtMSBteS0xIGgtcHggYmctbXV0ZWRcIiwgY2xhc3NOYW1lKX1cbnsuLi5wcm9wc30gLz5cbik7XG5TZWxlY3RTZXBhcmF0b3IuZGlzcGxheU5hbWUgPSBTZWxlY3RQcmltaXRpdmUuU2VwYXJhdG9yLmRpc3BsYXlOYW1lO1xuXG5leHBvcnQge1xuICBTZWxlY3QsXG4gIFNlbGVjdEdyb3VwLFxuICBTZWxlY3RWYWx1ZSxcbiAgU2VsZWN0VHJpZ2dlcixcbiAgU2VsZWN0Q29udGVudCxcbiAgU2VsZWN0TGFiZWwsXG4gIFNlbGVjdEl0ZW0sXG4gIFNlbGVjdFNlcGFyYXRvcixcbiAgU2VsZWN0U2Nyb2xsVXBCdXR0b24sXG4gIFNlbGVjdFNjcm9sbERvd25CdXR0b24gfTsiXSwiZmlsZSI6Ii9hcHAvc3JjL2NvbXBvbmVudHMvdWkvc2VsZWN0LmpzeCJ9