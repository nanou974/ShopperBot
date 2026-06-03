import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/components/outfit/OutfitDetail.jsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=d6934225"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("/app/src/components/outfit/OutfitDetail.jsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "/src/components/ui/dialog.jsx";
import { Button } from "/src/components/ui/button.jsx";
import { Badge } from "/src/components/ui/badge.jsx";
import { Heart, ShoppingCart, Download, ExternalLink, Store, Trash2 } from "/node_modules/.vite/deps/lucide-react.js?v=56e2d6cc";
import { cn } from "/src/lib/utils.js";
import ItemCard from "/src/components/outfit/ItemCard.jsx";
export default function OutfitDetail({ outfit, open, onClose, onToggleFavorite, onDelete, onExportPDF }) {
  if (!outfit) return null;
  const remaining = (outfit.budget || 0) - (outfit.total_price || 0);
  return /* @__PURE__ */ jsxDEV(Dialog, { "data-source-location": "components/outfit/OutfitDetail:14:4", "data-dynamic-content": "true", open, onOpenChange: onClose, children: /* @__PURE__ */ jsxDEV(DialogContent, { "data-source-location": "components/outfit/OutfitDetail:15:6", "data-dynamic-content": "true", className: "max-w-lg max-h-[90vh] overflow-y-auto", children: [
    /* @__PURE__ */ jsxDEV(DialogHeader, { "data-source-location": "components/outfit/OutfitDetail:16:8", "data-dynamic-content": "true", children: /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/OutfitDetail:17:10", "data-dynamic-content": "true", className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxDEV(DialogTitle, { "data-source-location": "components/outfit/OutfitDetail:18:12", "data-dynamic-content": "true", className: "font-display text-xl", "data-collection-item-field": "name", "data-collection-item-id": outfit?.id || outfit?._id, children: outfit.name }, void 0, false, {
        fileName: "/app/src/components/outfit/OutfitDetail.jsx",
        lineNumber: 37,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV(Badge, { "data-source-location": "components/outfit/OutfitDetail:19:12", "data-dynamic-content": "true", variant: outfit.type === "dressing" ? "default" : "secondary", children: outfit.type === "dressing" ? "Dressing" : "Tenue" }, void 0, false, {
        fileName: "/app/src/components/outfit/OutfitDetail.jsx",
        lineNumber: 38,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/src/components/outfit/OutfitDetail.jsx",
      lineNumber: 36,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/app/src/components/outfit/OutfitDetail.jsx",
      lineNumber: 35,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/OutfitDetail:26:8", "data-dynamic-content": "true", className: "bg-muted/50 rounded-xl p-4 space-y-2", children: [
      /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/OutfitDetail:27:10", "data-dynamic-content": "true", className: "flex justify-between text-sm", children: [
        /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/outfit/OutfitDetail:28:12", "data-dynamic-content": "false", className: "text-muted-foreground", children: "Budget" }, void 0, false, {
          fileName: "/app/src/components/outfit/OutfitDetail.jsx",
          lineNumber: 47,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/outfit/OutfitDetail:29:12", "data-dynamic-content": "true", className: "font-semibold", "data-collection-item-field": "budget", "data-collection-item-id": outfit?.id || outfit?._id, children: [
          outfit.budget,
          " €"
        ] }, void 0, true, {
          fileName: "/app/src/components/outfit/OutfitDetail.jsx",
          lineNumber: 48,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/components/outfit/OutfitDetail.jsx",
        lineNumber: 46,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/OutfitDetail:31:10", "data-dynamic-content": "true", className: "flex justify-between text-sm", children: [
        /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/outfit/OutfitDetail:32:12", "data-dynamic-content": "false", className: "text-muted-foreground", children: "Total articles" }, void 0, false, {
          fileName: "/app/src/components/outfit/OutfitDetail.jsx",
          lineNumber: 51,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/outfit/OutfitDetail:33:12", "data-dynamic-content": "true", className: "font-semibold", children: [
          outfit.total_price?.toFixed(2),
          " €"
        ] }, void 0, true, {
          fileName: "/app/src/components/outfit/OutfitDetail.jsx",
          lineNumber: 52,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/components/outfit/OutfitDetail.jsx",
        lineNumber: 50,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/OutfitDetail:35:10", "data-dynamic-content": "false", className: "h-px bg-border" }, void 0, false, {
        fileName: "/app/src/components/outfit/OutfitDetail.jsx",
        lineNumber: 54,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/OutfitDetail:36:10", "data-dynamic-content": "true", className: "flex justify-between text-sm", children: [
        /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/outfit/OutfitDetail:37:12", "data-dynamic-content": "false", className: "text-muted-foreground", children: "Restant" }, void 0, false, {
          fileName: "/app/src/components/outfit/OutfitDetail.jsx",
          lineNumber: 56,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/outfit/OutfitDetail:38:12", "data-dynamic-content": "true", className: cn("font-bold", remaining >= 0 ? "text-accent" : "text-destructive"), children: [
          remaining.toFixed(2),
          " €"
        ] }, void 0, true, {
          fileName: "/app/src/components/outfit/OutfitDetail.jsx",
          lineNumber: 57,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/components/outfit/OutfitDetail.jsx",
        lineNumber: 55,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/OutfitDetail:42:10", "data-dynamic-content": "true", className: "h-2 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxDEV(
        "div",
        {
          "data-source-location": "components/outfit/OutfitDetail:43:12",
          "data-dynamic-content": "true",
          className: cn(
            "h-full rounded-full transition-all",
            remaining < 0 ? "bg-destructive" : "bg-accent"
          ),
          style: { width: `${Math.min(100, (outfit.total_price || 0) / (outfit.budget || 1) * 100)}%` }
        },
        void 0,
        false,
        {
          fileName: "/app/src/components/outfit/OutfitDetail.jsx",
          lineNumber: 62,
          columnNumber: 13
        },
        this
      ) }, void 0, false, {
        fileName: "/app/src/components/outfit/OutfitDetail.jsx",
        lineNumber: 61,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/src/components/outfit/OutfitDetail.jsx",
      lineNumber: 45,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/OutfitDetail:54:8", "data-dynamic-content": "true", className: "space-y-2", "data-collection-id": "outfit", children: [
      /* @__PURE__ */ jsxDEV("h4", { "data-source-location": "components/outfit/OutfitDetail:55:10", "data-dynamic-content": "true", className: "font-semibold text-sm text-muted-foreground", children: [
        "Articles (",
        outfit.items?.length || 0,
        ")"
      ] }, void 0, true, {
        fileName: "/app/src/components/outfit/OutfitDetail.jsx",
        lineNumber: 74,
        columnNumber: 11
      }, this),
      outfit.items?.map(
        (item, i) => /* @__PURE__ */ jsxDEV(ItemCard, { "data-source-location": "components/outfit/OutfitDetail:57:12", "data-dynamic-content": "true", item, compact: true }, i, false, {
          fileName: "/app/src/components/outfit/OutfitDetail.jsx",
          lineNumber: 76,
          columnNumber: 11
        }, this)
      )
    ] }, void 0, true, {
      fileName: "/app/src/components/outfit/OutfitDetail.jsx",
      lineNumber: 73,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/OutfitDetail:62:8", "data-dynamic-content": "true", className: "flex flex-wrap gap-2 pt-2", children: [
      /* @__PURE__ */ jsxDEV(
        Button,
        {
          "data-source-location": "components/outfit/OutfitDetail:63:10",
          "data-dynamic-content": "true",
          variant: "outline",
          size: "sm",
          onClick: () => onToggleFavorite?.(outfit),
          children: [
            /* @__PURE__ */ jsxDEV(Heart, { "data-source-location": "components/outfit/OutfitDetail:68:12", "data-dynamic-content": "true", className: cn("w-4 h-4 mr-1.5", outfit.is_favorite && "fill-red-500 text-red-500") }, void 0, false, {
              fileName: "/app/src/components/outfit/OutfitDetail.jsx",
              lineNumber: 87,
              columnNumber: 13
            }, this),
            outfit.is_favorite ? "Retirer des favoris" : "Ajouter aux favoris"
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/src/components/outfit/OutfitDetail.jsx",
          lineNumber: 82,
          columnNumber: 11
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(Button, { "data-source-location": "components/outfit/OutfitDetail:71:10", "data-dynamic-content": "true", variant: "outline", size: "sm", onClick: () => onExportPDF?.(outfit), children: [
        /* @__PURE__ */ jsxDEV(Download, { "data-source-location": "components/outfit/OutfitDetail:72:12", "data-dynamic-content": "false", className: "w-4 h-4 mr-1.5" }, void 0, false, {
          fileName: "/app/src/components/outfit/OutfitDetail.jsx",
          lineNumber: 91,
          columnNumber: 13
        }, this),
        "Exporter PDF"
      ] }, void 0, true, {
        fileName: "/app/src/components/outfit/OutfitDetail.jsx",
        lineNumber: 90,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(Button, { "data-source-location": "components/outfit/OutfitDetail:75:10", "data-dynamic-content": "true", variant: "ghost", size: "sm", className: "text-destructive", onClick: () => onDelete?.(outfit), children: [
        /* @__PURE__ */ jsxDEV(Trash2, { "data-source-location": "components/outfit/OutfitDetail:76:12", "data-dynamic-content": "false", className: "w-4 h-4 mr-1.5" }, void 0, false, {
          fileName: "/app/src/components/outfit/OutfitDetail.jsx",
          lineNumber: 95,
          columnNumber: 13
        }, this),
        "Supprimer"
      ] }, void 0, true, {
        fileName: "/app/src/components/outfit/OutfitDetail.jsx",
        lineNumber: 94,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/src/components/outfit/OutfitDetail.jsx",
      lineNumber: 81,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/src/components/outfit/OutfitDetail.jsx",
    lineNumber: 34,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/app/src/components/outfit/OutfitDetail.jsx",
    lineNumber: 33,
    columnNumber: 5
  }, this);
}
_c = OutfitDetail;
var _c;
$RefreshReg$(_c, "OutfitDetail");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/app/src/components/outfit/OutfitDetail.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/app/src/components/outfit/OutfitDetail.jsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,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LFdBQVUsb0JBQTNHO0FBQUE7QUFBQTtBQUFBO0FBQUEsZUFBMkg7QUFBQTtBQUFBLFdBRDdIO0FBQUE7QUFBQTtBQUFBO0FBQUEsYUFHQTtBQUFBLFNBaEJGO0FBQUE7QUFBQTtBQUFBO0FBQUEsV0FpQkE7QUFBQSxPQWhFRjtBQUFBO0FBQUE7QUFBQTtBQUFBLFNBaUVBLEtBbEVGO0FBQUE7QUFBQTtBQUFBO0FBQUEsU0FtRUE7QUFFSjtBQUFDdUIsS0EzRXVCeEI7QUFBWSxJQUFBd0I7QUFBQSxhQUFBQSxJQUFBIiwibmFtZXMiOlsiRGlhbG9nIiwiRGlhbG9nQ29udGVudCIsIkRpYWxvZ0hlYWRlciIsIkRpYWxvZ1RpdGxlIiwiQnV0dG9uIiwiQmFkZ2UiLCJIZWFydCIsIlNob3BwaW5nQ2FydCIsIkRvd25sb2FkIiwiRXh0ZXJuYWxMaW5rIiwiU3RvcmUiLCJUcmFzaDIiLCJjbiIsIkl0ZW1DYXJkIiwiT3V0Zml0RGV0YWlsIiwib3V0Zml0Iiwib3BlbiIsIm9uQ2xvc2UiLCJvblRvZ2dsZUZhdm9yaXRlIiwib25EZWxldGUiLCJvbkV4cG9ydFBERiIsInJlbWFpbmluZyIsImJ1ZGdldCIsInRvdGFsX3ByaWNlIiwiaWQiLCJfaWQiLCJuYW1lIiwidHlwZSIsInRvRml4ZWQiLCJ3aWR0aCIsIk1hdGgiLCJtaW4iLCJpdGVtcyIsImxlbmd0aCIsIm1hcCIsIml0ZW0iLCJpIiwiaXNfZmF2b3JpdGUiLCJfYyJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlcyI6WyJPdXRmaXREZXRhaWwuanN4Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IERpYWxvZywgRGlhbG9nQ29udGVudCwgRGlhbG9nSGVhZGVyLCBEaWFsb2dUaXRsZSB9IGZyb20gJ0AvY29tcG9uZW50cy91aS9kaWFsb2cnO1xuaW1wb3J0IHsgQnV0dG9uIH0gZnJvbSAnQC9jb21wb25lbnRzL3VpL2J1dHRvbic7XG5pbXBvcnQgeyBCYWRnZSB9IGZyb20gJ0AvY29tcG9uZW50cy91aS9iYWRnZSc7XG5pbXBvcnQgeyBIZWFydCwgU2hvcHBpbmdDYXJ0LCBEb3dubG9hZCwgRXh0ZXJuYWxMaW5rLCBTdG9yZSwgVHJhc2gyIH0gZnJvbSAnbHVjaWRlLXJlYWN0JztcbmltcG9ydCB7IGNuIH0gZnJvbSAnQC9saWIvdXRpbHMnO1xuaW1wb3J0IEl0ZW1DYXJkIGZyb20gJy4vSXRlbUNhcmQnO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBPdXRmaXREZXRhaWwoeyBvdXRmaXQsIG9wZW4sIG9uQ2xvc2UsIG9uVG9nZ2xlRmF2b3JpdGUsIG9uRGVsZXRlLCBvbkV4cG9ydFBERiB9KSB7XG4gIGlmICghb3V0Zml0KSByZXR1cm4gbnVsbDtcblxuICBjb25zdCByZW1haW5pbmcgPSAob3V0Zml0LmJ1ZGdldCB8fCAwKSAtIChvdXRmaXQudG90YWxfcHJpY2UgfHwgMCk7XG5cbiAgcmV0dXJuIChcbiAgICA8RGlhbG9nIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvT3V0Zml0RGV0YWlsOjE0OjRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBvcGVuPXtvcGVufSBvbk9wZW5DaGFuZ2U9e29uQ2xvc2V9PlxuICAgICAgPERpYWxvZ0NvbnRlbnQgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9PdXRmaXREZXRhaWw6MTU6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cIm1heC13LWxnIG1heC1oLVs5MHZoXSBvdmVyZmxvdy15LWF1dG9cIj5cbiAgICAgICAgPERpYWxvZ0hlYWRlciBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L091dGZpdERldGFpbDoxNjo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCI+XG4gICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L091dGZpdERldGFpbDoxNzoxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cImZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlblwiPlxuICAgICAgICAgICAgPERpYWxvZ1RpdGxlIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvT3V0Zml0RGV0YWlsOjE4OjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZm9udC1kaXNwbGF5IHRleHQteGxcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1maWVsZD1cIm5hbWVcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1pZD17b3V0Zml0Py5pZCB8fCBvdXRmaXQ/Ll9pZH0+e291dGZpdC5uYW1lfTwvRGlhbG9nVGl0bGU+XG4gICAgICAgICAgICA8QmFkZ2UgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9PdXRmaXREZXRhaWw6MTk6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiB2YXJpYW50PXtvdXRmaXQudHlwZSA9PT0gJ2RyZXNzaW5nJyA/ICdkZWZhdWx0JyA6ICdzZWNvbmRhcnknfT5cbiAgICAgICAgICAgICAge291dGZpdC50eXBlID09PSAnZHJlc3NpbmcnID8gJ0RyZXNzaW5nJyA6ICdUZW51ZSd9XG4gICAgICAgICAgICA8L0JhZGdlPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L0RpYWxvZ0hlYWRlcj5cblxuICAgICAgICB7LyogQnVkZ2V0IHN1bW1hcnkgKi99XG4gICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9PdXRmaXREZXRhaWw6MjY6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cImJnLW11dGVkLzUwIHJvdW5kZWQteGwgcC00IHNwYWNlLXktMlwiPlxuICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9PdXRmaXREZXRhaWw6Mjc6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJmbGV4IGp1c3RpZnktYmV0d2VlbiB0ZXh0LXNtXCI+XG4gICAgICAgICAgICA8c3BhbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L091dGZpdERldGFpbDoyODoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5CdWRnZXQ8L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L091dGZpdERldGFpbDoyOToxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cImZvbnQtc2VtaWJvbGRcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1maWVsZD1cImJ1ZGdldFwiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWlkPXtvdXRmaXQ/LmlkIHx8IG91dGZpdD8uX2lkfT57b3V0Zml0LmJ1ZGdldH0g4oKsPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9PdXRmaXREZXRhaWw6MzE6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJmbGV4IGp1c3RpZnktYmV0d2VlbiB0ZXh0LXNtXCI+XG4gICAgICAgICAgICA8c3BhbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L091dGZpdERldGFpbDozMjoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5Ub3RhbCBhcnRpY2xlczwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvT3V0Zml0RGV0YWlsOjMzOjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZm9udC1zZW1pYm9sZFwiPntvdXRmaXQudG90YWxfcHJpY2U/LnRvRml4ZWQoMil9IOKCrDwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvT3V0Zml0RGV0YWlsOjM1OjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cImgtcHggYmctYm9yZGVyXCIgLz5cbiAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvT3V0Zml0RGV0YWlsOjM2OjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZmxleCBqdXN0aWZ5LWJldHdlZW4gdGV4dC1zbVwiPlxuICAgICAgICAgICAgPHNwYW4gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9PdXRmaXREZXRhaWw6Mzc6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCI+UmVzdGFudDwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvT3V0Zml0RGV0YWlsOjM4OjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPXtjbihcImZvbnQtYm9sZFwiLCByZW1haW5pbmcgPj0gMCA/IFwidGV4dC1hY2NlbnRcIiA6IFwidGV4dC1kZXN0cnVjdGl2ZVwiKX0+XG4gICAgICAgICAgICAgIHtyZW1haW5pbmcudG9GaXhlZCgyKX0g4oKsXG4gICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L091dGZpdERldGFpbDo0MjoxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cImgtMiBiZy1tdXRlZCByb3VuZGVkLWZ1bGwgb3ZlcmZsb3ctaGlkZGVuXCI+XG4gICAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvT3V0Zml0RGV0YWlsOjQzOjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCJcbiAgICAgICAgICAgIGNsYXNzTmFtZT17Y24oXG4gICAgICAgICAgICAgIFwiaC1mdWxsIHJvdW5kZWQtZnVsbCB0cmFuc2l0aW9uLWFsbFwiLFxuICAgICAgICAgICAgICByZW1haW5pbmcgPCAwID8gXCJiZy1kZXN0cnVjdGl2ZVwiIDogXCJiZy1hY2NlbnRcIlxuICAgICAgICAgICAgKX1cbiAgICAgICAgICAgIHN0eWxlPXt7IHdpZHRoOiBgJHtNYXRoLm1pbigxMDAsIChvdXRmaXQudG90YWxfcHJpY2UgfHwgMCkgLyAob3V0Zml0LmJ1ZGdldCB8fCAxKSAqIDEwMCl9JWAgfX0gLz5cbiAgICAgICAgICAgIFxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICB7LyogSXRlbXMgKi99XG4gICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9PdXRmaXREZXRhaWw6NTQ6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cInNwYWNlLXktMlwiIGRhdGEtY29sbGVjdGlvbi1pZD1cIm91dGZpdFwiPlxuICAgICAgICAgIDxoNCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L091dGZpdERldGFpbDo1NToxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cImZvbnQtc2VtaWJvbGQgdGV4dC1zbSB0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5BcnRpY2xlcyAoe291dGZpdC5pdGVtcz8ubGVuZ3RoIHx8IDB9KTwvaDQ+XG4gICAgICAgICAge291dGZpdC5pdGVtcz8ubWFwKChpdGVtLCBpKSA9PlxuICAgICAgICAgIDxJdGVtQ2FyZCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L091dGZpdERldGFpbDo1NzoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGtleT17aX0gaXRlbT17aXRlbX0gY29tcGFjdCAvPlxuICAgICAgICAgICl9XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIHsvKiBBY3Rpb25zICovfVxuICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvT3V0Zml0RGV0YWlsOjYyOjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJmbGV4IGZsZXgtd3JhcCBnYXAtMiBwdC0yXCI+XG4gICAgICAgICAgPEJ1dHRvbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L091dGZpdERldGFpbDo2MzoxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG4gICAgICAgICAgdmFyaWFudD1cIm91dGxpbmVcIlxuICAgICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgICAgb25DbGljaz17KCkgPT4gb25Ub2dnbGVGYXZvcml0ZT8uKG91dGZpdCl9PlxuICAgICAgICAgICAgXG4gICAgICAgICAgICA8SGVhcnQgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9PdXRmaXREZXRhaWw6Njg6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9e2NuKFwidy00IGgtNCBtci0xLjVcIiwgb3V0Zml0LmlzX2Zhdm9yaXRlICYmIFwiZmlsbC1yZWQtNTAwIHRleHQtcmVkLTUwMFwiKX0gLz5cbiAgICAgICAgICAgIHtvdXRmaXQuaXNfZmF2b3JpdGUgPyAnUmV0aXJlciBkZXMgZmF2b3JpcycgOiAnQWpvdXRlciBhdXggZmF2b3Jpcyd9XG4gICAgICAgICAgPC9CdXR0b24+XG4gICAgICAgICAgPEJ1dHRvbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L091dGZpdERldGFpbDo3MToxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIHZhcmlhbnQ9XCJvdXRsaW5lXCIgc2l6ZT1cInNtXCIgb25DbGljaz17KCkgPT4gb25FeHBvcnRQREY/LihvdXRmaXQpfT5cbiAgICAgICAgICAgIDxEb3dubG9hZCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L091dGZpdERldGFpbDo3MjoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ3LTQgaC00IG1yLTEuNVwiIC8+XG4gICAgICAgICAgICBFeHBvcnRlciBQREZcbiAgICAgICAgICA8L0J1dHRvbj5cbiAgICAgICAgICA8QnV0dG9uIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvT3V0Zml0RGV0YWlsOjc1OjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgdmFyaWFudD1cImdob3N0XCIgc2l6ZT1cInNtXCIgY2xhc3NOYW1lPVwidGV4dC1kZXN0cnVjdGl2ZVwiIG9uQ2xpY2s9eygpID0+IG9uRGVsZXRlPy4ob3V0Zml0KX0+XG4gICAgICAgICAgICA8VHJhc2gyIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvT3V0Zml0RGV0YWlsOjc2OjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInctNCBoLTQgbXItMS41XCIgLz5cbiAgICAgICAgICAgIFN1cHByaW1lclxuICAgICAgICAgIDwvQnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvRGlhbG9nQ29udGVudD5cbiAgICA8L0RpYWxvZz4pO1xuXG59Il0sImZpbGUiOiIvYXBwL3NyYy9jb21wb25lbnRzL291dGZpdC9PdXRmaXREZXRhaWwuanN4In0=