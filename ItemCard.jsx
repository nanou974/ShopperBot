import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/components/outfit/ItemCard.jsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=d6934225"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("/app/src/components/outfit/ItemCard.jsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
import { Card } from "/src/components/ui/card.jsx";
import { Badge } from "/src/components/ui/badge.jsx";
import { Button } from "/src/components/ui/button.jsx";
import { ExternalLink, Heart, Store, ShoppingCart, Shirt, Footprints } from "/node_modules/.vite/deps/lucide-react.js?v=56e2d6cc";
import { cn } from "/src/lib/utils.js";
const CATEGORY_ICONS = {
  "haut": Shirt,
  "t-shirt": Shirt,
  "polo": Shirt,
  "chemise": Shirt,
  "sweat": Shirt,
  "pull": Shirt,
  "veste": Shirt,
  "bas": ShoppingCart,
  "jean": ShoppingCart,
  "pantalon": ShoppingCart,
  "chaussures": Footprints,
  "baskets": Footprints,
  "sneakers": Footprints
};
function getCategoryIcon(category) {
  if (!category) return Shirt;
  const lower = category.toLowerCase();
  for (const [key, Icon] of Object.entries(CATEGORY_ICONS)) {
    if (lower.includes(key)) return Icon;
  }
  return Shirt;
}
export default function ItemCard({ item, onFavorite, isFavorite, compact }) {
  const Icon = getCategoryIcon(item.category);
  return /* @__PURE__ */ jsxDEV(Card, { "data-source-location": "components/outfit/ItemCard:36:4", "data-dynamic-content": "true", className: cn(
    "overflow-hidden group hover:shadow-md transition-all border-border/50",
    compact && "flex flex-row"
  ), children: [
    /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/ItemCard:41:6", "data-dynamic-content": "true", className: cn(
      "bg-gradient-to-br from-muted to-muted/60 flex items-center justify-center overflow-hidden relative",
      compact ? "w-24 h-24 shrink-0" : "aspect-[4/3]"
    ), children: [
      item.image_url && !item.image_url.includes("google.com/search") ? /* @__PURE__ */ jsxDEV(
        "img",
        {
          "data-source-location": "components/outfit/ItemCard:46:10",
          "data-dynamic-content": "true",
          src: item.image_url,
          alt: item.name,
          className: "w-full h-full object-cover",
          onError: (e) => {
            e.target.style.display = "none";
            e.target.nextSibling.style.display = "flex";
          }
        },
        void 0,
        false,
        {
          fileName: "/app/src/components/outfit/ItemCard.jsx",
          lineNumber: 65,
          columnNumber: 9
        },
        this
      ) : null,
      /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/ItemCard:53:8", "data-dynamic-content": "true", className: cn(
        "absolute inset-0 flex flex-col items-center justify-center gap-1",
        item.image_url && !item.image_url.includes("google.com/search") ? "hidden" : "flex"
      ), children: [
        /* @__PURE__ */ jsxDEV(Icon, { "data-source-location": "components/outfit/ItemCard:57:10", "data-dynamic-content": "false", className: "w-8 h-8 text-muted-foreground/50" }, void 0, false, {
          fileName: "/app/src/components/outfit/ItemCard.jsx",
          lineNumber: 76,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/outfit/ItemCard:58:10", "data-dynamic-content": "true", className: "text-[10px] text-muted-foreground font-medium capitalize", "data-collection-item-field": "category", "data-collection-item-id": item?.id || item?._id, children: item.category }, void 0, false, {
          fileName: "/app/src/components/outfit/ItemCard.jsx",
          lineNumber: 77,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/components/outfit/ItemCard.jsx",
        lineNumber: 72,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/ItemCard:61:8", "data-dynamic-content": "true", className: "absolute bottom-1.5 right-1.5 bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5 rounded-full shadow", children: [
        item.price?.toFixed(2),
        " €"
      ] }, void 0, true, {
        fileName: "/app/src/components/outfit/ItemCard.jsx",
        lineNumber: 80,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/src/components/outfit/ItemCard.jsx",
      lineNumber: 60,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/ItemCard:67:6", "data-dynamic-content": "true", className: cn("p-3 flex-1", compact && "flex items-center justify-between"), children: [
      /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/ItemCard:68:8", "data-dynamic-content": "true", className: compact ? "flex-1 min-w-0 pr-2" : "", children: [
        /* @__PURE__ */ jsxDEV("p", { "data-source-location": "components/outfit/ItemCard:69:10", "data-dynamic-content": "true", className: "font-semibold text-sm leading-tight", "data-collection-item-field": "name", "data-collection-item-id": item?.id || item?._id, children: item.name }, void 0, false, {
          fileName: "/app/src/components/outfit/ItemCard.jsx",
          lineNumber: 88,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/ItemCard:70:10", "data-dynamic-content": "true", className: "flex items-center gap-2 mt-1", "data-collection-item-field": "brand", "data-collection-item-id": item?.id || item?._id, children: [
          item.brand && /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/outfit/ItemCard:71:27", "data-dynamic-content": "true", className: "text-xs text-muted-foreground", "data-collection-item-field": "brand", "data-collection-item-id": item?.id || item?._id, children: item.brand }, void 0, false, {
            fileName: "/app/src/components/outfit/ItemCard.jsx",
            lineNumber: 90,
            columnNumber: 28
          }, this),
          item.size && /* @__PURE__ */ jsxDEV(Badge, { "data-source-location": "components/outfit/ItemCard:72:26", "data-dynamic-content": "true", variant: "outline", className: "text-xs px-1.5 py-0", "data-collection-item-field": "size", "data-collection-item-id": item?.id || item?._id, children: item.size }, void 0, false, {
            fileName: "/app/src/components/outfit/ItemCard.jsx",
            lineNumber: 91,
            columnNumber: 27
          }, this),
          item.color && /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/outfit/ItemCard:73:27", "data-dynamic-content": "true", className: "text-xs text-muted-foreground italic", "data-collection-item-field": "color", "data-collection-item-id": item?.id || item?._id, children: item.color }, void 0, false, {
            fileName: "/app/src/components/outfit/ItemCard.jsx",
            lineNumber: 92,
            columnNumber: 28
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/components/outfit/ItemCard.jsx",
          lineNumber: 89,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/ItemCard:75:10", "data-dynamic-content": "true", className: "flex items-center gap-1.5 mt-1", children: [
          /* @__PURE__ */ jsxDEV(Store, { "data-source-location": "components/outfit/ItemCard:76:12", "data-dynamic-content": "false", className: "w-3 h-3 text-muted-foreground shrink-0" }, void 0, false, {
            fileName: "/app/src/components/outfit/ItemCard.jsx",
            lineNumber: 95,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/outfit/ItemCard:77:12", "data-dynamic-content": "true", className: "text-xs text-muted-foreground truncate", children: item.shop || "Non renseigné" }, void 0, false, {
            fileName: "/app/src/components/outfit/ItemCard.jsx",
            lineNumber: 96,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/components/outfit/ItemCard.jsx",
          lineNumber: 94,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/components/outfit/ItemCard.jsx",
        lineNumber: 87,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/ItemCard:81:8", "data-dynamic-content": "true", className: cn("flex items-center justify-between gap-2", !compact && "mt-3"), children: [
        !compact && /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/outfit/ItemCard:82:23", "data-dynamic-content": "true", className: "font-bold text-primary text-base", children: [
          item.price?.toFixed(2),
          " €"
        ] }, void 0, true, {
          fileName: "/app/src/components/outfit/ItemCard.jsx",
          lineNumber: 101,
          columnNumber: 24
        }, this),
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/outfit/ItemCard:83:10", "data-dynamic-content": "true", className: "flex gap-1 ml-auto", "data-collection-item-field": "link", "data-collection-item-id": item?.id || item?._id, children: [
          onFavorite && /* @__PURE__ */ jsxDEV(Button, { "data-source-location": "components/outfit/ItemCard:85:14", "data-dynamic-content": "true", size: "icon", variant: "ghost", className: "h-7 w-7", onClick: (e) => {
            e.stopPropagation();
            onFavorite(item);
          }, children: /* @__PURE__ */ jsxDEV(Heart, { "data-source-location": "components/outfit/ItemCard:86:16", "data-dynamic-content": "true", className: cn("w-3.5 h-3.5", isFavorite && "fill-red-500 text-red-500") }, void 0, false, {
            fileName: "/app/src/components/outfit/ItemCard.jsx",
            lineNumber: 105,
            columnNumber: 17
          }, this) }, void 0, false, {
            fileName: "/app/src/components/outfit/ItemCard.jsx",
            lineNumber: 104,
            columnNumber: 13
          }, this),
          item.link && /* @__PURE__ */ jsxDEV(Button, { "data-source-location": "components/outfit/ItemCard:90:14", "data-dynamic-content": "true", size: "sm", variant: "outline", className: "h-7 px-2 text-xs gap-1", asChild: true, children: /* @__PURE__ */ jsxDEV("a", { "data-source-location": "components/outfit/ItemCard:91:16", "data-dynamic-content": "true", href: item.link, target: "_blank", rel: "noopener noreferrer", onClick: (e) => e.stopPropagation(), children: [
            /* @__PURE__ */ jsxDEV(ExternalLink, { "data-source-location": "components/outfit/ItemCard:92:18", "data-dynamic-content": "false", className: "w-3 h-3" }, void 0, false, {
              fileName: "/app/src/components/outfit/ItemCard.jsx",
              lineNumber: 111,
              columnNumber: 19
            }, this),
            !compact && "Voir"
          ] }, void 0, true, {
            fileName: "/app/src/components/outfit/ItemCard.jsx",
            lineNumber: 110,
            columnNumber: 17
          }, this) }, void 0, false, {
            fileName: "/app/src/components/outfit/ItemCard.jsx",
            lineNumber: 109,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/components/outfit/ItemCard.jsx",
          lineNumber: 102,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/components/outfit/ItemCard.jsx",
        lineNumber: 100,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/src/components/outfit/ItemCard.jsx",
      lineNumber: 86,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/src/components/outfit/ItemCard.jsx",
    lineNumber: 55,
    columnNumber: 5
  }, this);
}
_c = ItemCard;
var _c;
$RefreshReg$(_c, "ItemCard");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/app/src/components/outfit/ItemCard.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/app/src/components/outfit/ItemCard.jsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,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LGlCQUFtSyxLQUR2SztBQUFBO0FBQUE7QUFBQTtBQUFBLGlCQUVFO0FBQUEsVUFFREYsS0FBS29CLFFBQ04sdUJBQUMsVUFBTyx3QkFBcUIsb0NBQW1DLHdCQUFxQixRQUFPLE1BQUssTUFBSyxTQUFRLFdBQVUsV0FBVSwwQkFBeUIsU0FBTyxNQUM5SixpQ0FBQyxPQUFFLHdCQUFxQixvQ0FBbUMsd0JBQXFCLFFBQU8sTUFBTXBCLEtBQUtvQixNQUFNLFFBQU8sVUFBUyxLQUFJLHVCQUFzQixTQUFTLENBQUNkLE1BQU1BLEVBQUVhLGdCQUFnQixHQUNsTDtBQUFBLG1DQUFDLGdCQUFhLHdCQUFxQixvQ0FBbUMsd0JBQXFCLFNBQVEsV0FBVSxhQUE3RztBQUFBO0FBQUE7QUFBQTtBQUFBLG1CQUFzSDtBQUFBLFlBQ3JILENBQUNoQixXQUFXO0FBQUEsZUFGZjtBQUFBO0FBQUE7QUFBQTtBQUFBLGlCQUdBLEtBSko7QUFBQTtBQUFBO0FBQUE7QUFBQSxpQkFLRTtBQUFBLGFBWko7QUFBQTtBQUFBO0FBQUE7QUFBQSxlQWNBO0FBQUEsV0FoQkY7QUFBQTtBQUFBO0FBQUE7QUFBQSxhQWlCQTtBQUFBLFNBL0JGO0FBQUE7QUFBQTtBQUFBO0FBQUEsV0FnQ0E7QUFBQSxPQS9ERjtBQUFBO0FBQUE7QUFBQTtBQUFBLFNBZ0VBO0FBRUo7QUFBQ2tCLEtBdEV1QnRCO0FBQVEsSUFBQXNCO0FBQUEsYUFBQUEsSUFBQSIsIm5hbWVzIjpbIkNhcmQiLCJCYWRnZSIsIkJ1dHRvbiIsIkV4dGVybmFsTGluayIsIkhlYXJ0IiwiU3RvcmUiLCJTaG9wcGluZ0NhcnQiLCJTaGlydCIsIkZvb3RwcmludHMiLCJjbiIsIkNBVEVHT1JZX0lDT05TIiwiZ2V0Q2F0ZWdvcnlJY29uIiwiY2F0ZWdvcnkiLCJsb3dlciIsInRvTG93ZXJDYXNlIiwia2V5IiwiSWNvbiIsIk9iamVjdCIsImVudHJpZXMiLCJpbmNsdWRlcyIsIkl0ZW1DYXJkIiwiaXRlbSIsIm9uRmF2b3JpdGUiLCJpc0Zhdm9yaXRlIiwiY29tcGFjdCIsImltYWdlX3VybCIsIm5hbWUiLCJlIiwidGFyZ2V0Iiwic3R5bGUiLCJkaXNwbGF5IiwibmV4dFNpYmxpbmciLCJpZCIsIl9pZCIsInByaWNlIiwidG9GaXhlZCIsImJyYW5kIiwic2l6ZSIsImNvbG9yIiwic2hvcCIsInN0b3BQcm9wYWdhdGlvbiIsImxpbmsiLCJfYyJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlcyI6WyJJdGVtQ2FyZC5qc3giXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQ2FyZCB9IGZyb20gJ0AvY29tcG9uZW50cy91aS9jYXJkJztcbmltcG9ydCB7IEJhZGdlIH0gZnJvbSAnQC9jb21wb25lbnRzL3VpL2JhZGdlJztcbmltcG9ydCB7IEJ1dHRvbiB9IGZyb20gJ0AvY29tcG9uZW50cy91aS9idXR0b24nO1xuaW1wb3J0IHsgRXh0ZXJuYWxMaW5rLCBIZWFydCwgU3RvcmUsIFNob3BwaW5nQ2FydCwgU2hpcnQsIEZvb3RwcmludHMgfSBmcm9tICdsdWNpZGUtcmVhY3QnO1xuaW1wb3J0IHsgY24gfSBmcm9tICdAL2xpYi91dGlscyc7XG5cbmNvbnN0IENBVEVHT1JZX0lDT05TID0ge1xuICAnaGF1dCc6IFNoaXJ0LFxuICAndC1zaGlydCc6IFNoaXJ0LFxuICAncG9sbyc6IFNoaXJ0LFxuICAnY2hlbWlzZSc6IFNoaXJ0LFxuICAnc3dlYXQnOiBTaGlydCxcbiAgJ3B1bGwnOiBTaGlydCxcbiAgJ3Zlc3RlJzogU2hpcnQsXG4gICdiYXMnOiBTaG9wcGluZ0NhcnQsXG4gICdqZWFuJzogU2hvcHBpbmdDYXJ0LFxuICAncGFudGFsb24nOiBTaG9wcGluZ0NhcnQsXG4gICdjaGF1c3N1cmVzJzogRm9vdHByaW50cyxcbiAgJ2Jhc2tldHMnOiBGb290cHJpbnRzLFxuICAnc25lYWtlcnMnOiBGb290cHJpbnRzXG59O1xuXG5mdW5jdGlvbiBnZXRDYXRlZ29yeUljb24oY2F0ZWdvcnkpIHtcbiAgaWYgKCFjYXRlZ29yeSkgcmV0dXJuIFNoaXJ0O1xuICBjb25zdCBsb3dlciA9IGNhdGVnb3J5LnRvTG93ZXJDYXNlKCk7XG4gIGZvciAoY29uc3QgW2tleSwgSWNvbl0gb2YgT2JqZWN0LmVudHJpZXMoQ0FURUdPUllfSUNPTlMpKSB7XG4gICAgaWYgKGxvd2VyLmluY2x1ZGVzKGtleSkpIHJldHVybiBJY29uO1xuICB9XG4gIHJldHVybiBTaGlydDtcbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gSXRlbUNhcmQoeyBpdGVtLCBvbkZhdm9yaXRlLCBpc0Zhdm9yaXRlLCBjb21wYWN0IH0pIHtcbiAgY29uc3QgSWNvbiA9IGdldENhdGVnb3J5SWNvbihpdGVtLmNhdGVnb3J5KTtcblxuICByZXR1cm4gKFxuICAgIDxDYXJkIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvSXRlbUNhcmQ6MzY6NFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT17Y24oXG4gICAgICBcIm92ZXJmbG93LWhpZGRlbiBncm91cCBob3ZlcjpzaGFkb3ctbWQgdHJhbnNpdGlvbi1hbGwgYm9yZGVyLWJvcmRlci81MFwiLFxuICAgICAgY29tcGFjdCAmJiBcImZsZXggZmxleC1yb3dcIlxuICAgICl9PlxuICAgICAgey8qIEltYWdlIHpvbmUgKi99XG4gICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvSXRlbUNhcmQ6NDE6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT17Y24oXG4gICAgICAgIFwiYmctZ3JhZGllbnQtdG8tYnIgZnJvbS1tdXRlZCB0by1tdXRlZC82MCBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBvdmVyZmxvdy1oaWRkZW4gcmVsYXRpdmVcIixcbiAgICAgICAgY29tcGFjdCA/IFwidy0yNCBoLTI0IHNocmluay0wXCIgOiBcImFzcGVjdC1bNC8zXVwiXG4gICAgICApfT5cbiAgICAgICAge2l0ZW0uaW1hZ2VfdXJsICYmICFpdGVtLmltYWdlX3VybC5pbmNsdWRlcygnZ29vZ2xlLmNvbS9zZWFyY2gnKSA/XG4gICAgICAgIDxpbWcgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9JdGVtQ2FyZDo0NjoxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG4gICAgICAgIHNyYz17aXRlbS5pbWFnZV91cmx9XG4gICAgICAgIGFsdD17aXRlbS5uYW1lfVxuICAgICAgICBjbGFzc05hbWU9XCJ3LWZ1bGwgaC1mdWxsIG9iamVjdC1jb3ZlclwiXG4gICAgICAgIG9uRXJyb3I9eyhlKSA9PiB7ZS50YXJnZXQuc3R5bGUuZGlzcGxheSA9ICdub25lJztlLnRhcmdldC5uZXh0U2libGluZy5zdHlsZS5kaXNwbGF5ID0gJ2ZsZXgnO319IC8+IDpcblxuICAgICAgICBudWxsfVxuICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvSXRlbUNhcmQ6NTM6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT17Y24oXG4gICAgICAgICAgXCJhYnNvbHV0ZSBpbnNldC0wIGZsZXggZmxleC1jb2wgaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIGdhcC0xXCIsXG4gICAgICAgICAgaXRlbS5pbWFnZV91cmwgJiYgIWl0ZW0uaW1hZ2VfdXJsLmluY2x1ZGVzKCdnb29nbGUuY29tL3NlYXJjaCcpID8gXCJoaWRkZW5cIiA6IFwiZmxleFwiXG4gICAgICAgICl9PlxuICAgICAgICAgIDxJY29uIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvSXRlbUNhcmQ6NTc6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidy04IGgtOCB0ZXh0LW11dGVkLWZvcmVncm91bmQvNTBcIiAvPlxuICAgICAgICAgIDxzcGFuIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvSXRlbUNhcmQ6NTg6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJ0ZXh0LVsxMHB4XSB0ZXh0LW11dGVkLWZvcmVncm91bmQgZm9udC1tZWRpdW0gY2FwaXRhbGl6ZVwiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWZpZWxkPVwiY2F0ZWdvcnlcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1pZD17aXRlbT8uaWQgfHwgaXRlbT8uX2lkfT57aXRlbS5jYXRlZ29yeX08L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICB7LyogUHJpY2UgYmFkZ2Ugb3ZlcmxheSAqL31cbiAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L0l0ZW1DYXJkOjYxOjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJhYnNvbHV0ZSBib3R0b20tMS41IHJpZ2h0LTEuNSBiZy1wcmltYXJ5IHRleHQtcHJpbWFyeS1mb3JlZ3JvdW5kIHRleHQteHMgZm9udC1ib2xkIHB4LTIgcHktMC41IHJvdW5kZWQtZnVsbCBzaGFkb3dcIj5cbiAgICAgICAgICB7aXRlbS5wcmljZT8udG9GaXhlZCgyKX0g4oKsXG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIHsvKiBDb250ZW50ICovfVxuICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L0l0ZW1DYXJkOjY3OjZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9e2NuKFwicC0zIGZsZXgtMVwiLCBjb21wYWN0ICYmIFwiZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1iZXR3ZWVuXCIpfT5cbiAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L0l0ZW1DYXJkOjY4OjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9e2NvbXBhY3QgPyBcImZsZXgtMSBtaW4tdy0wIHByLTJcIiA6IFwiXCJ9PlxuICAgICAgICAgIDxwIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvSXRlbUNhcmQ6Njk6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJmb250LXNlbWlib2xkIHRleHQtc20gbGVhZGluZy10aWdodFwiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWZpZWxkPVwibmFtZVwiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWlkPXtpdGVtPy5pZCB8fCBpdGVtPy5faWR9PntpdGVtLm5hbWV9PC9wPlxuICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9JdGVtQ2FyZDo3MDoxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cImZsZXggaXRlbXMtY2VudGVyIGdhcC0yIG10LTFcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1maWVsZD1cImJyYW5kXCIgZGF0YS1jb2xsZWN0aW9uLWl0ZW0taWQ9e2l0ZW0/LmlkIHx8IGl0ZW0/Ll9pZH0+XG4gICAgICAgICAgICB7aXRlbS5icmFuZCAmJiA8c3BhbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L0l0ZW1DYXJkOjcxOjI3XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwidGV4dC14cyB0ZXh0LW11dGVkLWZvcmVncm91bmRcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1maWVsZD1cImJyYW5kXCIgZGF0YS1jb2xsZWN0aW9uLWl0ZW0taWQ9e2l0ZW0/LmlkIHx8IGl0ZW0/Ll9pZH0+e2l0ZW0uYnJhbmR9PC9zcGFuPn1cbiAgICAgICAgICAgIHtpdGVtLnNpemUgJiYgPEJhZGdlIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvSXRlbUNhcmQ6NzI6MjZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiB2YXJpYW50PVwib3V0bGluZVwiIGNsYXNzTmFtZT1cInRleHQteHMgcHgtMS41IHB5LTBcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1maWVsZD1cInNpemVcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1pZD17aXRlbT8uaWQgfHwgaXRlbT8uX2lkfT57aXRlbS5zaXplfTwvQmFkZ2U+fVxuICAgICAgICAgICAge2l0ZW0uY29sb3IgJiYgPHNwYW4gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9JdGVtQ2FyZDo3MzoyN1wiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cInRleHQteHMgdGV4dC1tdXRlZC1mb3JlZ3JvdW5kIGl0YWxpY1wiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWZpZWxkPVwiY29sb3JcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1pZD17aXRlbT8uaWQgfHwgaXRlbT8uX2lkfT57aXRlbS5jb2xvcn08L3NwYW4+fVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9JdGVtQ2FyZDo3NToxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cImZsZXggaXRlbXMtY2VudGVyIGdhcC0xLjUgbXQtMVwiPlxuICAgICAgICAgICAgPFN0b3JlIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvSXRlbUNhcmQ6NzY6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidy0zIGgtMyB0ZXh0LW11dGVkLWZvcmVncm91bmQgc2hyaW5rLTBcIiAvPlxuICAgICAgICAgICAgPHNwYW4gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9JdGVtQ2FyZDo3NzoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cInRleHQteHMgdGV4dC1tdXRlZC1mb3JlZ3JvdW5kIHRydW5jYXRlXCI+e2l0ZW0uc2hvcCB8fCAnTm9uIHJlbnNlaWduw6knfTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L0l0ZW1DYXJkOjgxOjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9e2NuKFwiZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1iZXR3ZWVuIGdhcC0yXCIsICFjb21wYWN0ICYmIFwibXQtM1wiKX0+XG4gICAgICAgICAgeyFjb21wYWN0ICYmIDxzcGFuIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9vdXRmaXQvSXRlbUNhcmQ6ODI6MjNcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJmb250LWJvbGQgdGV4dC1wcmltYXJ5IHRleHQtYmFzZVwiPntpdGVtLnByaWNlPy50b0ZpeGVkKDIpfSDigqw8L3NwYW4+fVxuICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9JdGVtQ2FyZDo4MzoxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cImZsZXggZ2FwLTEgbWwtYXV0b1wiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWZpZWxkPVwibGlua1wiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWlkPXtpdGVtPy5pZCB8fCBpdGVtPy5faWR9PlxuICAgICAgICAgICAge29uRmF2b3JpdGUgJiZcbiAgICAgICAgICAgIDxCdXR0b24gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9JdGVtQ2FyZDo4NToxNFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIHNpemU9XCJpY29uXCIgdmFyaWFudD1cImdob3N0XCIgY2xhc3NOYW1lPVwiaC03IHctN1wiIG9uQ2xpY2s9eyhlKSA9PiB7ZS5zdG9wUHJvcGFnYXRpb24oKTtvbkZhdm9yaXRlKGl0ZW0pO319PlxuICAgICAgICAgICAgICAgIDxIZWFydCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvb3V0Zml0L0l0ZW1DYXJkOjg2OjE2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPXtjbihcInctMy41IGgtMy41XCIsIGlzRmF2b3JpdGUgJiYgXCJmaWxsLXJlZC01MDAgdGV4dC1yZWQtNTAwXCIpfSAvPlxuICAgICAgICAgICAgICA8L0J1dHRvbj5cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHtpdGVtLmxpbmsgJiZcbiAgICAgICAgICAgIDxCdXR0b24gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9JdGVtQ2FyZDo5MDoxNFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIHNpemU9XCJzbVwiIHZhcmlhbnQ9XCJvdXRsaW5lXCIgY2xhc3NOYW1lPVwiaC03IHB4LTIgdGV4dC14cyBnYXAtMVwiIGFzQ2hpbGQ+XG4gICAgICAgICAgICAgICAgPGEgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9JdGVtQ2FyZDo5MToxNlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGhyZWY9e2l0ZW0ubGlua30gdGFyZ2V0PVwiX2JsYW5rXCIgcmVsPVwibm9vcGVuZXIgbm9yZWZlcnJlclwiIG9uQ2xpY2s9eyhlKSA9PiBlLnN0b3BQcm9wYWdhdGlvbigpfT5cbiAgICAgICAgICAgICAgICAgIDxFeHRlcm5hbExpbmsgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL291dGZpdC9JdGVtQ2FyZDo5MjoxOFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ3LTMgaC0zXCIgLz5cbiAgICAgICAgICAgICAgICAgIHshY29tcGFjdCAmJiAnVm9pcid9XG4gICAgICAgICAgICAgICAgPC9hPlxuICAgICAgICAgICAgICA8L0J1dHRvbj5cbiAgICAgICAgICAgIH1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICA8L0NhcmQ+KTtcblxufSJdLCJmaWxlIjoiL2FwcC9zcmMvY29tcG9uZW50cy9vdXRmaXQvSXRlbUNhcmQuanN4In0=