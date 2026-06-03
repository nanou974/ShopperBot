import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/components/outfit/OutfitCard.jsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=d6934225"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("/app/src/components/outfit/OutfitCard.jsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
import { Card } from "/src/components/ui/card.jsx";
import { Badge } from "/src/components/ui/badge.jsx";
import { Button } from "/src/components/ui/button.jsx";
import { Heart, ExternalLink, ShoppingCart, Trash2 } from "/node_modules/.vite/deps/lucide-react.js?v=56e2d6cc";
import { cn } from "/src/lib/utils.js";
export default function OutfitCard({ outfit, onToggleFavorite, onDelete, onView, id }) {
  const itemCount = outfit.items?.length || 0;
  return /* @__PURE__ */ jsxDEV(
    Card,
    {
      "data-source-location": "components/outfit/OutfitCard:11:4",
      "data-dynamic-content": "true",
      className: "overflow-hidden group cursor-pointer hover:shadow-lg transition-all duration-300 border-border/50",
      onClick: () => onView?.(outfit),
      children: [
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/OutfitCard:16:6", "data-dynamic-content": "true", className: "relative aspect-[4/3] bg-muted overflow-hidden", children: [
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/OutfitCard:17:8", "data-dynamic-content": "true", className: "grid grid-cols-2 grid-rows-2 h-full gap-0.5 p-0.5", children: [
            (outfit.items || []).slice(0, 4).map(
              (item, i) => /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/OutfitCard:19:12", "data-dynamic-content": "true", className: "bg-secondary rounded-sm flex items-center justify-center overflow-hidden", children: item.image_url ? /* @__PURE__ */ jsxDEV("img", { "data-source-location": "components/outfit/OutfitCard:21:16", "data-dynamic-content": "true", src: item.image_url, alt: item.name, className: "w-full h-full object-cover" }, void 0, false, {
                fileName: "/app/src/components/outfit/OutfitCard.jsx",
                lineNumber: 40,
                columnNumber: 13
              }, this) : /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/outfit/OutfitCard:23:16", "data-dynamic-content": "true", className: "text-xs text-muted-foreground font-medium", "data-collection-item-field": "category", "data-collection-item-id": item?.id || item?._id, children: item.category }, void 0, false, {
                fileName: "/app/src/components/outfit/OutfitCard.jsx",
                lineNumber: 42,
                columnNumber: 13
              }, this) }, i, false, {
                fileName: "/app/src/components/outfit/OutfitCard.jsx",
                lineNumber: 38,
                columnNumber: 11
              }, this)
            ),
            Array.from({ length: Math.max(0, 4 - itemCount) }).map(
              (_, i) => /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/OutfitCard:28:12", "data-dynamic-content": "true", className: "bg-secondary/50 rounded-sm" }, `empty-${i}`, false, {
                fileName: "/app/src/components/outfit/OutfitCard.jsx",
                lineNumber: 47,
                columnNumber: 11
              }, this)
            )
          ] }, void 0, true, {
            fileName: "/app/src/components/outfit/OutfitCard.jsx",
            lineNumber: 36,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/OutfitCard:31:8", "data-dynamic-content": "true", className: "absolute top-2 right-2 flex gap-1", children: /* @__PURE__ */ jsxDEV(
            Button,
            {
              "data-source-location": "components/outfit/OutfitCard:32:10",
              "data-dynamic-content": "true",
              size: "icon",
              variant: "secondary",
              className: "h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm",
              onClick: (e) => {
                e.stopPropagation();
                onToggleFavorite?.(outfit);
              },
              children: /* @__PURE__ */ jsxDEV(Heart, { "data-source-location": "components/outfit/OutfitCard:38:12", "data-dynamic-content": "true", className: cn("w-4 h-4", outfit.is_favorite && "fill-red-500 text-red-500") }, void 0, false, {
                fileName: "/app/src/components/outfit/OutfitCard.jsx",
                lineNumber: 57,
                columnNumber: 13
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/src/components/outfit/OutfitCard.jsx",
              lineNumber: 51,
              columnNumber: 11
            },
            this
          ) }, void 0, false, {
            fileName: "/app/src/components/outfit/OutfitCard.jsx",
            lineNumber: 50,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV(Badge, { "data-source-location": "components/outfit/OutfitCard:41:8", "data-dynamic-content": "true", className: "absolute bottom-2 left-2 bg-background/80 backdrop-blur-sm text-foreground border-0", children: outfit.type === "dressing" ? "Dressing" : "Tenue" }, void 0, false, {
            fileName: "/app/src/components/outfit/OutfitCard.jsx",
            lineNumber: 60,
            columnNumber: 9
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/components/outfit/OutfitCard.jsx",
          lineNumber: 35,
          columnNumber: 7
        }, this),
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/OutfitCard:46:6", "data-dynamic-content": "true", className: "p-4", children: [
          /* @__PURE__ */ jsxDEV("h3", { "data-source-location": "components/outfit/OutfitCard:47:8", "data-dynamic-content": "true", className: "font-semibold text-sm truncate", "data-collection-item-field": "name", "data-collection-item-id": outfit?.id || outfit?._id, children: outfit.name }, void 0, false, {
            fileName: "/app/src/components/outfit/OutfitCard.jsx",
            lineNumber: 66,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/OutfitCard:48:8", "data-dynamic-content": "true", className: "flex items-center justify-between mt-2", children: [
            /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/OutfitCard:49:10", "data-dynamic-content": "true", className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/outfit/OutfitCard:50:12", "data-dynamic-content": "true", className: "text-lg font-bold text-primary", children: [
                outfit.total_price?.toFixed(2),
                " €"
              ] }, void 0, true, {
                fileName: "/app/src/components/outfit/OutfitCard.jsx",
                lineNumber: 69,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/outfit/OutfitCard:51:12", "data-dynamic-content": "true", className: "text-xs text-muted-foreground", "data-collection-item-field": "budget", "data-collection-item-id": outfit?.id || outfit?._id, children: [
                "/ ",
                outfit.budget,
                " € budget"
              ] }, void 0, true, {
                fileName: "/app/src/components/outfit/OutfitCard.jsx",
                lineNumber: 70,
                columnNumber: 13
              }, this)
            ] }, void 0, true, {
              fileName: "/app/src/components/outfit/OutfitCard.jsx",
              lineNumber: 68,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/outfit/OutfitCard:53:10", "data-dynamic-content": "true", className: "text-xs text-muted-foreground", "data-collection-item-field": "itemCount", "data-collection-item-id": id, children: [
              itemCount,
              " articles"
            ] }, void 0, true, {
              fileName: "/app/src/components/outfit/OutfitCard.jsx",
              lineNumber: 72,
              columnNumber: 11
            }, this)
          ] }, void 0, true, {
            fileName: "/app/src/components/outfit/OutfitCard.jsx",
            lineNumber: 67,
            columnNumber: 9
          }, this),
          outfit.budget && outfit.total_price && /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/OutfitCard:56:10", "data-dynamic-content": "true", className: "mt-2 h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxDEV(
            "div",
            {
              "data-source-location": "components/outfit/OutfitCard:57:12",
              "data-dynamic-content": "true",
              className: cn(
                "h-full rounded-full transition-all",
                outfit.total_price / outfit.budget > 0.9 ? "bg-destructive" : "bg-accent"
              ),
              style: { width: `${Math.min(100, outfit.total_price / outfit.budget * 100)}%` }
            },
            void 0,
            false,
            {
              fileName: "/app/src/components/outfit/OutfitCard.jsx",
              lineNumber: 76,
              columnNumber: 13
            },
            this
          ) }, void 0, false, {
            fileName: "/app/src/components/outfit/OutfitCard.jsx",
            lineNumber: 75,
            columnNumber: 9
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/components/outfit/OutfitCard.jsx",
          lineNumber: 65,
          columnNumber: 7
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/src/components/outfit/OutfitCard.jsx",
      lineNumber: 30,
      columnNumber: 5
    },
    this
  );
}
_c = OutfitCard;
var _c;
$RefreshReg$(_c, "OutfitCard");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/app/src/components/outfit/OutfitCard.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/app/src/components/outfit/OutfitCard.jsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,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d0JBQXFCO0FBQUEsY0FBcUMsd0JBQXFCO0FBQUEsY0FDdEYsV0FBVzNCO0FBQUFBLGdCQUNUO0FBQUEsZ0JBQ0FFLE9BQU95QixjQUFjekIsT0FBTzJCLFNBQVMsTUFBTSxtQkFBbUI7QUFBQSxjQUNoRTtBQUFBLGNBQ0EsT0FBTyxFQUFFQyxPQUFPLEdBQUdWLEtBQUtXLElBQUksS0FBSzdCLE9BQU95QixjQUFjekIsT0FBTzJCLFNBQVMsR0FBRyxDQUFDLElBQUk7QUFBQTtBQUFBLFlBTDVFO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxVQUs4RSxLQU5sRjtBQUFBO0FBQUE7QUFBQTtBQUFBLGlCQVFFO0FBQUEsYUFsQko7QUFBQTtBQUFBO0FBQUE7QUFBQSxlQW9CQTtBQUFBO0FBQUE7QUFBQSxJQXZERjtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsRUF3REE7QUFFSjtBQUFDRyxLQTlEdUIvQjtBQUFVLElBQUErQjtBQUFBLGFBQUFBLElBQUEiLCJuYW1lcyI6WyJDYXJkIiwiQmFkZ2UiLCJCdXR0b24iLCJIZWFydCIsIkV4dGVybmFsTGluayIsIlNob3BwaW5nQ2FydCIsIlRyYXNoMiIsImNuIiwiT3V0Zml0Q2FyZCIsIm91dGZpdCIsIm9uVG9nZ2xlRmF2b3JpdGUiLCJvbkRlbGV0ZSIsIm9uVmlldyIsImlkIiwiaXRlbUNvdW50IiwiaXRlbXMiLCJsZW5ndGgiLCJzbGljZSIsIm1hcCIsIml0ZW0iLCJpIiwiaW1hZ2VfdXJsIiwibmFtZSIsIl9pZCIsImNhdGVnb3J5IiwiQXJyYXkiLCJmcm9tIiwiTWF0aCIsIm1heCIsIl8iLCJlIiwic3RvcFByb3BhZ2F0aW9uIiwiaXNfZmF2b3JpdGUiLCJ0eXBlIiwidG90YWxfcHJpY2UiLCJ0b0ZpeGVkIiwiYnVkZ2V0Iiwid2lkdGgiLCJtaW4iLCJfYyJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlcyI6WyJPdXRmaXRDYXJkLmpzeCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBDYXJkIH0gZnJvbSAnQC9jb21wb25lbnRzL3VpL2NhcmQnO1xuaW1wb3J0IHsgQmFkZ2UgfSBmcm9tICdAL2NvbXBvbmVudHMvdWkvYmFkZ2UnO1xuaW1wb3J0IHsgQnV0dG9uIH0gZnJvbSAnQC9jb21wb25lbnRzL3VpL2J1dHRvbic7XG5pbXBvcnQgeyBIZWFydCwgRXh0ZXJuYWxMaW5rLCBTaG9wcGluZ0NhcnQsIFRyYXNoMiB9IGZyb20gJ2x1Y2lkZS1yZWFjdCc7XG5pbXBvcnQgeyBjbiB9IGZyb20gJ0AvbGliL3V0aWxzJztcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gT3V0Zml0Q2FyZCh7IG91dGZpdCwgb25Ub2dnbGVGYXZvcml0ZSwgb25EZWxldGUsIG9uVmlldywgaWQgfSkge1xuICBjb25zdCBpdGVtQ291bnQgPSBvdXRmaXQuaXRlbXM/Lmxlbmd0aCB8fCAwO1xuXG4gIHJldHVybiAoXG4gICAgPENhcmQgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9PdXRmaXRDYXJkOjExOjRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIlxuICAgIGNsYXNzTmFtZT1cIm92ZXJmbG93LWhpZGRlbiBncm91cCBjdXJzb3ItcG9pbnRlciBob3ZlcjpzaGFkb3ctbGcgdHJhbnNpdGlvbi1hbGwgZHVyYXRpb24tMzAwIGJvcmRlci1ib3JkZXIvNTBcIlxuICAgIG9uQ2xpY2s9eygpID0+IG9uVmlldz8uKG91dGZpdCl9PlxuICAgICAgXG4gICAgICB7LyogSW1hZ2UgZ3JpZCBwcmV2aWV3ICovfVxuICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L091dGZpdENhcmQ6MTY6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cInJlbGF0aXZlIGFzcGVjdC1bNC8zXSBiZy1tdXRlZCBvdmVyZmxvdy1oaWRkZW5cIj5cbiAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L091dGZpdENhcmQ6MTc6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cImdyaWQgZ3JpZC1jb2xzLTIgZ3JpZC1yb3dzLTIgaC1mdWxsIGdhcC0wLjUgcC0wLjVcIj5cbiAgICAgICAgICB7KG91dGZpdC5pdGVtcyB8fCBbXSkuc2xpY2UoMCwgNCkubWFwKChpdGVtLCBpKSA9PlxuICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9PdXRmaXRDYXJkOjE5OjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIga2V5PXtpfSBjbGFzc05hbWU9XCJiZy1zZWNvbmRhcnkgcm91bmRlZC1zbSBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBvdmVyZmxvdy1oaWRkZW5cIj5cbiAgICAgICAgICAgICAge2l0ZW0uaW1hZ2VfdXJsID9cbiAgICAgICAgICAgIDxpbWcgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9PdXRmaXRDYXJkOjIxOjE2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgc3JjPXtpdGVtLmltYWdlX3VybH0gYWx0PXtpdGVtLm5hbWV9IGNsYXNzTmFtZT1cInctZnVsbCBoLWZ1bGwgb2JqZWN0LWNvdmVyXCIgLz4gOlxuXG4gICAgICAgICAgICA8c3BhbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L091dGZpdENhcmQ6MjM6MTZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJ0ZXh0LXhzIHRleHQtbXV0ZWQtZm9yZWdyb3VuZCBmb250LW1lZGl1bVwiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWZpZWxkPVwiY2F0ZWdvcnlcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1pZD17aXRlbT8uaWQgfHwgaXRlbT8uX2lkfT57aXRlbS5jYXRlZ29yeX08L3NwYW4+XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICApfVxuICAgICAgICAgIHtBcnJheS5mcm9tKHsgbGVuZ3RoOiBNYXRoLm1heCgwLCA0IC0gaXRlbUNvdW50KSB9KS5tYXAoKF8sIGkpID0+XG4gICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L091dGZpdENhcmQ6Mjg6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBrZXk9e2BlbXB0eS0ke2l9YH0gY2xhc3NOYW1lPVwiYmctc2Vjb25kYXJ5LzUwIHJvdW5kZWQtc21cIiAvPlxuICAgICAgICAgICl9XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvT3V0Zml0Q2FyZDozMTo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiYWJzb2x1dGUgdG9wLTIgcmlnaHQtMiBmbGV4IGdhcC0xXCI+XG4gICAgICAgICAgPEJ1dHRvbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L091dGZpdENhcmQ6MzI6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIlxuICAgICAgICAgIHNpemU9XCJpY29uXCJcbiAgICAgICAgICB2YXJpYW50PVwic2Vjb25kYXJ5XCJcbiAgICAgICAgICBjbGFzc05hbWU9XCJoLTggdy04IHJvdW5kZWQtZnVsbCBiZy1iYWNrZ3JvdW5kLzgwIGJhY2tkcm9wLWJsdXItc21cIlxuICAgICAgICAgIG9uQ2xpY2s9eyhlKSA9PiB7ZS5zdG9wUHJvcGFnYXRpb24oKTtvblRvZ2dsZUZhdm9yaXRlPy4ob3V0Zml0KTt9fT5cbiAgICAgICAgICAgIFxuICAgICAgICAgICAgPEhlYXJ0IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvT3V0Zml0Q2FyZDozODoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT17Y24oXCJ3LTQgaC00XCIsIG91dGZpdC5pc19mYXZvcml0ZSAmJiBcImZpbGwtcmVkLTUwMCB0ZXh0LXJlZC01MDBcIil9IC8+XG4gICAgICAgICAgPC9CdXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8QmFkZ2UgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9PdXRmaXRDYXJkOjQxOjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJhYnNvbHV0ZSBib3R0b20tMiBsZWZ0LTIgYmctYmFja2dyb3VuZC84MCBiYWNrZHJvcC1ibHVyLXNtIHRleHQtZm9yZWdyb3VuZCBib3JkZXItMFwiPlxuICAgICAgICAgIHtvdXRmaXQudHlwZSA9PT0gJ2RyZXNzaW5nJyA/ICdEcmVzc2luZycgOiAnVGVudWUnfVxuICAgICAgICA8L0JhZGdlPlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9PdXRmaXRDYXJkOjQ2OjZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJwLTRcIj5cbiAgICAgICAgPGgzIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvT3V0Zml0Q2FyZDo0Nzo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZm9udC1zZW1pYm9sZCB0ZXh0LXNtIHRydW5jYXRlXCIgZGF0YS1jb2xsZWN0aW9uLWl0ZW0tZmllbGQ9XCJuYW1lXCIgZGF0YS1jb2xsZWN0aW9uLWl0ZW0taWQ9e291dGZpdD8uaWQgfHwgb3V0Zml0Py5faWR9PntvdXRmaXQubmFtZX08L2gzPlxuICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvT3V0Zml0Q2FyZDo0ODo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1iZXR3ZWVuIG10LTJcIj5cbiAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvT3V0Zml0Q2FyZDo0OToxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cImZsZXggaXRlbXMtY2VudGVyIGdhcC0yXCI+XG4gICAgICAgICAgICA8c3BhbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L091dGZpdENhcmQ6NTA6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJ0ZXh0LWxnIGZvbnQtYm9sZCB0ZXh0LXByaW1hcnlcIj57b3V0Zml0LnRvdGFsX3ByaWNlPy50b0ZpeGVkKDIpfSDigqw8L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L091dGZpdENhcmQ6NTE6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJ0ZXh0LXhzIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWZpZWxkPVwiYnVkZ2V0XCIgZGF0YS1jb2xsZWN0aW9uLWl0ZW0taWQ9e291dGZpdD8uaWQgfHwgb3V0Zml0Py5faWR9Pi8ge291dGZpdC5idWRnZXR9IOKCrCBidWRnZXQ8L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPHNwYW4gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9PdXRmaXRDYXJkOjUzOjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwidGV4dC14cyB0ZXh0LW11dGVkLWZvcmVncm91bmRcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1maWVsZD1cIml0ZW1Db3VudFwiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWlkPXtpZH0+e2l0ZW1Db3VudH0gYXJ0aWNsZXM8L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICB7b3V0Zml0LmJ1ZGdldCAmJiBvdXRmaXQudG90YWxfcHJpY2UgJiZcbiAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L091dGZpdENhcmQ6NTY6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJtdC0yIGgtMS41IGJnLW11dGVkIHJvdW5kZWQtZnVsbCBvdmVyZmxvdy1oaWRkZW5cIj5cbiAgICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9PdXRmaXRDYXJkOjU3OjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCJcbiAgICAgICAgICBjbGFzc05hbWU9e2NuKFxuICAgICAgICAgICAgXCJoLWZ1bGwgcm91bmRlZC1mdWxsIHRyYW5zaXRpb24tYWxsXCIsXG4gICAgICAgICAgICBvdXRmaXQudG90YWxfcHJpY2UgLyBvdXRmaXQuYnVkZ2V0ID4gMC45ID8gXCJiZy1kZXN0cnVjdGl2ZVwiIDogXCJiZy1hY2NlbnRcIlxuICAgICAgICAgICl9XG4gICAgICAgICAgc3R5bGU9e3sgd2lkdGg6IGAke01hdGgubWluKDEwMCwgb3V0Zml0LnRvdGFsX3ByaWNlIC8gb3V0Zml0LmJ1ZGdldCAqIDEwMCl9JWAgfX0gLz5cbiAgICAgICAgICBcbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgfVxuICAgICAgPC9kaXY+XG4gICAgPC9DYXJkPik7XG5cbn0iXSwiZmlsZSI6Ii9hcHAvc3JjL2NvbXBvbmVudHMvb3V0Zml0L091dGZpdENhcmQuanN4In0=