import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/pages/HistoryPage.jsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=d6934225"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("/app/src/pages/HistoryPage.jsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
var _s = $RefreshSig$();
import { base44 } from "/src/api/base44Client.js";
import { useQuery, useQueryClient } from "/node_modules/.vite/deps/@tanstack_react-query.js?v=5455be95";
import { Loader2, History, Trash2 } from "/node_modules/.vite/deps/lucide-react.js?v=56e2d6cc";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "/src/components/ui/tabs.jsx";
import OutfitCard from "/src/components/outfit/OutfitCard.jsx";
import OutfitDetail from "/src/components/outfit/OutfitDetail.jsx";
import __vite__cjsImport9_react from "/node_modules/.vite/deps/react.js?v=d6934225"; const useState = __vite__cjsImport9_react["useState"];
import { toast } from "/node_modules/.vite/deps/sonner.js?v=d42aae2e";
import { format } from "/node_modules/.vite/deps/date-fns.js?v=82ee26c4";
import { fr } from "/node_modules/.vite/deps/date-fns_locale.js?v=b6f81031";
import jsPDF from "/node_modules/.vite/deps/jspdf.js?v=1618ba5b";
export default function HistoryPage() {
  _s();
  const [selectedOutfit, setSelectedOutfit] = useState(null);
  const queryClient = useQueryClient();
  const { data: outfits, isLoading } = useQuery({
    queryKey: ["outfits"],
    queryFn: () => base44.entities.Outfit.list("-created_date"),
    initialData: []
  });
  const toggleFavorite = async (outfit) => {
    await base44.entities.Outfit.update(outfit.id, { is_favorite: !outfit.is_favorite });
    queryClient.invalidateQueries({ queryKey: ["outfits"] });
    queryClient.invalidateQueries({ queryKey: ["favoriteOutfits"] });
    toast.success(outfit.is_favorite ? "Retiré des favoris" : "Ajouté aux favoris");
  };
  const deleteOutfit = async (outfit) => {
    await base44.entities.Outfit.delete(outfit.id);
    setSelectedOutfit(null);
    queryClient.invalidateQueries({ queryKey: ["outfits"] });
    queryClient.invalidateQueries({ queryKey: ["favoriteOutfits"] });
    toast.success("Supprimé");
  };
  const exportPDF = (outfit) => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text(outfit.name || "Tenue", 20, 25);
    doc.setFontSize(11);
    doc.text(`Budget: ${outfit.budget} € | Total: ${outfit.total_price?.toFixed(2)} €`, 20, 35);
    doc.text(`Date: ${format(new Date(outfit.created_date), "dd MMMM yyyy", { locale: fr })}`, 20, 42);
    let y = 55;
    doc.setFontSize(13);
    doc.text("Articles", 20, y);
    y += 10;
    outfit.items?.forEach((item, i) => {
      doc.setFontSize(10);
      doc.text(`${i + 1}. ${item.name}`, 20, y);
      doc.text(`${item.price?.toFixed(2)} €`, 160, y);
      y += 6;
      doc.setFontSize(8);
      doc.setTextColor(120);
      doc.text(`   ${item.brand || ""} - ${item.shop || ""} - Taille: ${item.size || "N/A"}`, 20, y);
      if (item.link) {
        y += 5;
        doc.text(`   ${item.link}`, 20, y);
      }
      doc.setTextColor(0);
      y += 8;
    });
    doc.save(`${outfit.name || "tenue"}.pdf`);
    toast.success("PDF téléchargé");
  };
  const outfitsList = outfits.filter((o) => o.type === "outfit");
  const dressingsList = outfits.filter((o) => o.type === "dressing");
  return /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/HistoryPage:75:4", "data-dynamic-content": "true", className: "max-w-3xl mx-auto px-4 py-6 space-y-6", children: [
    /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/HistoryPage:76:6", "data-dynamic-content": "false", className: "text-center space-y-2", children: [
      /* @__PURE__ */ jsxDEV("h1", { "data-source-location": "pages/HistoryPage:77:8", "data-dynamic-content": "false", className: "font-display font-bold text-2xl md:text-3xl", children: "Historique" }, void 0, false, {
        fileName: "/app/src/pages/HistoryPage.jsx",
        lineNumber: 96,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("p", { "data-source-location": "pages/HistoryPage:78:8", "data-dynamic-content": "false", className: "text-muted-foreground text-sm", children: "Retrouvez toutes vos recherches" }, void 0, false, {
        fileName: "/app/src/pages/HistoryPage.jsx",
        lineNumber: 97,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/src/pages/HistoryPage.jsx",
      lineNumber: 95,
      columnNumber: 7
    }, this),
    isLoading ? /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/HistoryPage:82:8", "data-dynamic-content": "false", className: "flex justify-center py-12", children: /* @__PURE__ */ jsxDEV(Loader2, { "data-source-location": "pages/HistoryPage:83:10", "data-dynamic-content": "false", className: "w-6 h-6 animate-spin text-primary" }, void 0, false, {
      fileName: "/app/src/pages/HistoryPage.jsx",
      lineNumber: 102,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/app/src/pages/HistoryPage.jsx",
      lineNumber: 101,
      columnNumber: 7
    }, this) : outfits.length === 0 ? /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/HistoryPage:86:8", "data-dynamic-content": "false", className: "text-center py-12 text-muted-foreground", children: [
      /* @__PURE__ */ jsxDEV(History, { "data-source-location": "pages/HistoryPage:87:10", "data-dynamic-content": "false", className: "w-12 h-12 mx-auto mb-3 opacity-20" }, void 0, false, {
        fileName: "/app/src/pages/HistoryPage.jsx",
        lineNumber: 106,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("p", { "data-source-location": "pages/HistoryPage:88:10", "data-dynamic-content": "false", children: "Aucun historique pour le moment" }, void 0, false, {
        fileName: "/app/src/pages/HistoryPage.jsx",
        lineNumber: 107,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("p", { "data-source-location": "pages/HistoryPage:89:10", "data-dynamic-content": "false", className: "text-sm mt-1", children: "Générez votre première tenue !" }, void 0, false, {
        fileName: "/app/src/pages/HistoryPage.jsx",
        lineNumber: 108,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/src/pages/HistoryPage.jsx",
      lineNumber: 105,
      columnNumber: 7
    }, this) : /* @__PURE__ */ jsxDEV(Tabs, { "data-source-location": "pages/HistoryPage:92:8", "data-dynamic-content": "true", defaultValue: "all", children: [
      /* @__PURE__ */ jsxDEV(TabsList, { "data-source-location": "pages/HistoryPage:93:10", "data-dynamic-content": "true", className: "w-full", children: [
        /* @__PURE__ */ jsxDEV(TabsTrigger, { "data-source-location": "pages/HistoryPage:94:12", "data-dynamic-content": "true", value: "all", className: "flex-1", children: [
          "Tout (",
          outfits.length,
          ")"
        ] }, void 0, true, {
          fileName: "/app/src/pages/HistoryPage.jsx",
          lineNumber: 113,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(TabsTrigger, { "data-source-location": "pages/HistoryPage:95:12", "data-dynamic-content": "true", value: "outfits", className: "flex-1", children: [
          "Tenues (",
          outfitsList.length,
          ")"
        ] }, void 0, true, {
          fileName: "/app/src/pages/HistoryPage.jsx",
          lineNumber: 114,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(TabsTrigger, { "data-source-location": "pages/HistoryPage:96:12", "data-dynamic-content": "true", value: "dressings", className: "flex-1", children: [
          "Dressings (",
          dressingsList.length,
          ")"
        ] }, void 0, true, {
          fileName: "/app/src/pages/HistoryPage.jsx",
          lineNumber: 115,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/pages/HistoryPage.jsx",
        lineNumber: 112,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(TabsContent, { "data-source-location": "pages/HistoryPage:99:10", "data-dynamic-content": "true", value: "all", className: "mt-4", children: /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/HistoryPage:100:12", "data-dynamic-content": "true", className: "grid grid-cols-1 sm:grid-cols-2 gap-4", "data-collection-id": "Outfit", children: outfits.map(
        (outfit) => /* @__PURE__ */ jsxDEV(
          OutfitCard,
          {
            "data-source-location": "pages/HistoryPage:102:16",
            "data-dynamic-content": "true",
            outfit,
            onToggleFavorite: toggleFavorite,
            onView: setSelectedOutfit,
            onDelete: deleteOutfit,
            "data-collection-item-id": outfit?.id
          },
          outfit.id,
          false,
          {
            fileName: "/app/src/pages/HistoryPage.jsx",
            lineNumber: 121,
            columnNumber: 13
          },
          this
        )
      ) }, void 0, false, {
        fileName: "/app/src/pages/HistoryPage.jsx",
        lineNumber: 119,
        columnNumber: 13
      }, this) }, void 0, false, {
        fileName: "/app/src/pages/HistoryPage.jsx",
        lineNumber: 118,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(TabsContent, { "data-source-location": "pages/HistoryPage:113:10", "data-dynamic-content": "true", value: "outfits", className: "mt-4", children: /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/HistoryPage:114:12", "data-dynamic-content": "true", className: "grid grid-cols-1 sm:grid-cols-2 gap-4", "data-collection-id": "Outfit", children: outfitsList.map(
        (outfit) => /* @__PURE__ */ jsxDEV(OutfitCard, { "data-source-location": "pages/HistoryPage:116:16", "data-dynamic-content": "true", outfit, onToggleFavorite: toggleFavorite, onView: setSelectedOutfit, "data-collection-item-id": outfit?.id }, outfit.id, false, {
          fileName: "/app/src/pages/HistoryPage.jsx",
          lineNumber: 135,
          columnNumber: 13
        }, this)
      ) }, void 0, false, {
        fileName: "/app/src/pages/HistoryPage.jsx",
        lineNumber: 133,
        columnNumber: 13
      }, this) }, void 0, false, {
        fileName: "/app/src/pages/HistoryPage.jsx",
        lineNumber: 132,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(TabsContent, { "data-source-location": "pages/HistoryPage:121:10", "data-dynamic-content": "true", value: "dressings", className: "mt-4", children: /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/HistoryPage:122:12", "data-dynamic-content": "true", className: "grid grid-cols-1 sm:grid-cols-2 gap-4", "data-collection-id": "Outfit", children: dressingsList.map(
        (outfit) => /* @__PURE__ */ jsxDEV(OutfitCard, { "data-source-location": "pages/HistoryPage:124:16", "data-dynamic-content": "true", outfit, onToggleFavorite: toggleFavorite, onView: setSelectedOutfit, "data-collection-item-id": outfit?.id }, outfit.id, false, {
          fileName: "/app/src/pages/HistoryPage.jsx",
          lineNumber: 143,
          columnNumber: 13
        }, this)
      ) }, void 0, false, {
        fileName: "/app/src/pages/HistoryPage.jsx",
        lineNumber: 141,
        columnNumber: 13
      }, this) }, void 0, false, {
        fileName: "/app/src/pages/HistoryPage.jsx",
        lineNumber: 140,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/src/pages/HistoryPage.jsx",
      lineNumber: 111,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(
      OutfitDetail,
      {
        "data-source-location": "pages/HistoryPage:131:6",
        "data-dynamic-content": "true",
        outfit: selectedOutfit,
        open: !!selectedOutfit,
        onClose: () => setSelectedOutfit(null),
        onToggleFavorite: toggleFavorite,
        onDelete: deleteOutfit,
        onExportPDF: exportPDF
      },
      void 0,
      false,
      {
        fileName: "/app/src/pages/HistoryPage.jsx",
        lineNumber: 150,
        columnNumber: 7
      },
      this
    )
  ] }, void 0, true, {
    fileName: "/app/src/pages/HistoryPage.jsx",
    lineNumber: 94,
    columnNumber: 5
  }, this);
}
_s(HistoryPage, "qRDX35hCfun3csfQCNxqjB8U0ao=", false, function() {
  return [useQueryClient, useQuery];
});
_c = HistoryPage;
var _c;
$RefreshReg$(_c, "HistoryPage");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/app/src/pages/HistoryPage.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/app/src/pages/HistoryPage.jsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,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d0JBQXFCLDRCQUEyQix3QkFBcUIsUUFBTyxXQUFVLHlDQUF3QyxzQkFBbUIsVUFDbkppQyx3QkFBY0U7QUFBQUEsUUFBSSxDQUFDckMsV0FDdEIsdUJBQUMsY0FBVyx3QkFBcUIsNEJBQTJCLHdCQUFxQixRQUF1QixRQUFnQixrQkFBa0JELGdCQUFnQixRQUFRWCxtQkFBbUIsMkJBQXlCWSxRQUFRRSxNQUF6SEYsT0FBT0UsSUFBcEc7QUFBQTtBQUFBO0FBQUE7QUFBQSxlQUF5TjtBQUFBLE1BQ3pOLEtBSEE7QUFBQTtBQUFBO0FBQUE7QUFBQSxhQUlBLEtBTEY7QUFBQTtBQUFBO0FBQUE7QUFBQSxhQU1BO0FBQUEsU0FuQ0o7QUFBQTtBQUFBO0FBQUE7QUFBQSxXQW9DRTtBQUFBLElBR0Y7QUFBQSxNQUFDO0FBQUE7QUFBQSxRQUFhLHdCQUFxQjtBQUFBLFFBQTBCLHdCQUFxQjtBQUFBLFFBQ2xGLFFBQVFmO0FBQUFBLFFBQ1IsTUFBTSxDQUFDLENBQUNBO0FBQUFBLFFBQ1IsU0FBUyxNQUFNQyxrQkFBa0IsSUFBSTtBQUFBLFFBQ3JDLGtCQUFrQlc7QUFBQUEsUUFDbEIsVUFBVU87QUFBQUEsUUFDVixhQUFhRTtBQUFBQTtBQUFBQSxNQU5iO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxJQU11QjtBQUFBLE9BOUR6QjtBQUFBO0FBQUE7QUFBQTtBQUFBLFNBZ0VBO0FBRUo7QUFBQ3RCLEdBaEl1QkQsYUFBVztBQUFBLFVBRWJmLGdCQUVpQkQsUUFBUTtBQUFBO0FBQUEsS0FKdkJnQjtBQUFXLElBQUFxRDtBQUFBLGFBQUFBLElBQUEiLCJuYW1lcyI6WyJiYXNlNDQiLCJ1c2VRdWVyeSIsInVzZVF1ZXJ5Q2xpZW50IiwiTG9hZGVyMiIsIkhpc3RvcnkiLCJUcmFzaDIiLCJUYWJzIiwiVGFic0NvbnRlbnQiLCJUYWJzTGlzdCIsIlRhYnNUcmlnZ2VyIiwiT3V0Zml0Q2FyZCIsIk91dGZpdERldGFpbCIsInVzZVN0YXRlIiwidG9hc3QiLCJmb3JtYXQiLCJmciIsImpzUERGIiwiSGlzdG9yeVBhZ2UiLCJfcyIsInNlbGVjdGVkT3V0Zml0Iiwic2V0U2VsZWN0ZWRPdXRmaXQiLCJxdWVyeUNsaWVudCIsImRhdGEiLCJvdXRmaXRzIiwiaXNMb2FkaW5nIiwicXVlcnlLZXkiLCJxdWVyeUZuIiwiZW50aXRpZXMiLCJPdXRmaXQiLCJsaXN0IiwiaW5pdGlhbERhdGEiLCJ0b2dnbGVGYXZvcml0ZSIsIm91dGZpdCIsInVwZGF0ZSIsImlkIiwiaXNfZmF2b3JpdGUiLCJpbnZhbGlkYXRlUXVlcmllcyIsInN1Y2Nlc3MiLCJkZWxldGVPdXRmaXQiLCJkZWxldGUiLCJleHBvcnRQREYiLCJkb2MiLCJzZXRGb250U2l6ZSIsInRleHQiLCJuYW1lIiwiYnVkZ2V0IiwidG90YWxfcHJpY2UiLCJ0b0ZpeGVkIiwiRGF0ZSIsImNyZWF0ZWRfZGF0ZSIsImxvY2FsZSIsInkiLCJpdGVtcyIsImZvckVhY2giLCJpdGVtIiwiaSIsInByaWNlIiwic2V0VGV4dENvbG9yIiwiYnJhbmQiLCJzaG9wIiwic2l6ZSIsImxpbmsiLCJzYXZlIiwib3V0Zml0c0xpc3QiLCJmaWx0ZXIiLCJvIiwidHlwZSIsImRyZXNzaW5nc0xpc3QiLCJsZW5ndGgiLCJtYXAiLCJfYyJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlcyI6WyJIaXN0b3J5UGFnZS5qc3giXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgYmFzZTQ0IH0gZnJvbSAnQC9hcGkvYmFzZTQ0Q2xpZW50JztcbmltcG9ydCB7IHVzZVF1ZXJ5LCB1c2VRdWVyeUNsaWVudCB9IGZyb20gJ0B0YW5zdGFjay9yZWFjdC1xdWVyeSc7XG5pbXBvcnQgeyBMb2FkZXIyLCBIaXN0b3J5LCBUcmFzaDIgfSBmcm9tICdsdWNpZGUtcmVhY3QnO1xuaW1wb3J0IHsgVGFicywgVGFic0NvbnRlbnQsIFRhYnNMaXN0LCBUYWJzVHJpZ2dlciB9IGZyb20gJ0AvY29tcG9uZW50cy91aS90YWJzJztcbmltcG9ydCBPdXRmaXRDYXJkIGZyb20gJ0AvY29tcG9uZW50cy9vdXRmaXQvT3V0Zml0Q2FyZCc7XG5pbXBvcnQgT3V0Zml0RGV0YWlsIGZyb20gJ0AvY29tcG9uZW50cy9vdXRmaXQvT3V0Zml0RGV0YWlsJztcbmltcG9ydCB7IHVzZVN0YXRlIH0gZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgdG9hc3QgfSBmcm9tICdzb25uZXInO1xuaW1wb3J0IHsgZm9ybWF0IH0gZnJvbSAnZGF0ZS1mbnMnO1xuaW1wb3J0IHsgZnIgfSBmcm9tICdkYXRlLWZucy9sb2NhbGUnO1xuaW1wb3J0IGpzUERGIGZyb20gJ2pzcGRmJztcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gSGlzdG9yeVBhZ2UoKSB7XG4gIGNvbnN0IFtzZWxlY3RlZE91dGZpdCwgc2V0U2VsZWN0ZWRPdXRmaXRdID0gdXNlU3RhdGUobnVsbCk7XG4gIGNvbnN0IHF1ZXJ5Q2xpZW50ID0gdXNlUXVlcnlDbGllbnQoKTtcblxuICBjb25zdCB7IGRhdGE6IG91dGZpdHMsIGlzTG9hZGluZyB9ID0gdXNlUXVlcnkoe1xuICAgIHF1ZXJ5S2V5OiBbJ291dGZpdHMnXSxcbiAgICBxdWVyeUZuOiAoKSA9PiBiYXNlNDQuZW50aXRpZXMuT3V0Zml0Lmxpc3QoJy1jcmVhdGVkX2RhdGUnKSxcbiAgICBpbml0aWFsRGF0YTogW11cbiAgfSk7XG5cbiAgY29uc3QgdG9nZ2xlRmF2b3JpdGUgPSBhc3luYyAob3V0Zml0KSA9PiB7XG4gICAgYXdhaXQgYmFzZTQ0LmVudGl0aWVzLk91dGZpdC51cGRhdGUob3V0Zml0LmlkLCB7IGlzX2Zhdm9yaXRlOiAhb3V0Zml0LmlzX2Zhdm9yaXRlIH0pO1xuICAgIHF1ZXJ5Q2xpZW50LmludmFsaWRhdGVRdWVyaWVzKHsgcXVlcnlLZXk6IFsnb3V0Zml0cyddIH0pO1xuICAgIHF1ZXJ5Q2xpZW50LmludmFsaWRhdGVRdWVyaWVzKHsgcXVlcnlLZXk6IFsnZmF2b3JpdGVPdXRmaXRzJ10gfSk7XG4gICAgdG9hc3Quc3VjY2VzcyhvdXRmaXQuaXNfZmF2b3JpdGUgPyAnUmV0aXLDqSBkZXMgZmF2b3JpcycgOiAnQWpvdXTDqSBhdXggZmF2b3JpcycpO1xuICB9O1xuXG4gIGNvbnN0IGRlbGV0ZU91dGZpdCA9IGFzeW5jIChvdXRmaXQpID0+IHtcbiAgICBhd2FpdCBiYXNlNDQuZW50aXRpZXMuT3V0Zml0LmRlbGV0ZShvdXRmaXQuaWQpO1xuICAgIHNldFNlbGVjdGVkT3V0Zml0KG51bGwpO1xuICAgIHF1ZXJ5Q2xpZW50LmludmFsaWRhdGVRdWVyaWVzKHsgcXVlcnlLZXk6IFsnb3V0Zml0cyddIH0pO1xuICAgIHF1ZXJ5Q2xpZW50LmludmFsaWRhdGVRdWVyaWVzKHsgcXVlcnlLZXk6IFsnZmF2b3JpdGVPdXRmaXRzJ10gfSk7XG4gICAgdG9hc3Quc3VjY2VzcygnU3VwcHJpbcOpJyk7XG4gIH07XG5cbiAgY29uc3QgZXhwb3J0UERGID0gKG91dGZpdCkgPT4ge1xuICAgIGNvbnN0IGRvYyA9IG5ldyBqc1BERigpO1xuICAgIGRvYy5zZXRGb250U2l6ZSgxOCk7XG4gICAgZG9jLnRleHQob3V0Zml0Lm5hbWUgfHwgJ1RlbnVlJywgMjAsIDI1KTtcbiAgICBkb2Muc2V0Rm9udFNpemUoMTEpO1xuICAgIGRvYy50ZXh0KGBCdWRnZXQ6ICR7b3V0Zml0LmJ1ZGdldH0g4oKsIHwgVG90YWw6ICR7b3V0Zml0LnRvdGFsX3ByaWNlPy50b0ZpeGVkKDIpfSDigqxgLCAyMCwgMzUpO1xuICAgIGRvYy50ZXh0KGBEYXRlOiAke2Zvcm1hdChuZXcgRGF0ZShvdXRmaXQuY3JlYXRlZF9kYXRlKSwgJ2RkIE1NTU0geXl5eScsIHsgbG9jYWxlOiBmciB9KX1gLCAyMCwgNDIpO1xuXG4gICAgbGV0IHkgPSA1NTtcbiAgICBkb2Muc2V0Rm9udFNpemUoMTMpO1xuICAgIGRvYy50ZXh0KCdBcnRpY2xlcycsIDIwLCB5KTtcbiAgICB5ICs9IDEwO1xuXG4gICAgb3V0Zml0Lml0ZW1zPy5mb3JFYWNoKChpdGVtLCBpKSA9PiB7XG4gICAgICBkb2Muc2V0Rm9udFNpemUoMTApO1xuICAgICAgZG9jLnRleHQoYCR7aSArIDF9LiAke2l0ZW0ubmFtZX1gLCAyMCwgeSk7XG4gICAgICBkb2MudGV4dChgJHtpdGVtLnByaWNlPy50b0ZpeGVkKDIpfSDigqxgLCAxNjAsIHkpO1xuICAgICAgeSArPSA2O1xuICAgICAgZG9jLnNldEZvbnRTaXplKDgpO1xuICAgICAgZG9jLnNldFRleHRDb2xvcigxMjApO1xuICAgICAgZG9jLnRleHQoYCAgICR7aXRlbS5icmFuZCB8fCAnJ30gLSAke2l0ZW0uc2hvcCB8fCAnJ30gLSBUYWlsbGU6ICR7aXRlbS5zaXplIHx8ICdOL0EnfWAsIDIwLCB5KTtcbiAgICAgIGlmIChpdGVtLmxpbmspIHtcbiAgICAgICAgeSArPSA1O1xuICAgICAgICBkb2MudGV4dChgICAgJHtpdGVtLmxpbmt9YCwgMjAsIHkpO1xuICAgICAgfVxuICAgICAgZG9jLnNldFRleHRDb2xvcigwKTtcbiAgICAgIHkgKz0gODtcbiAgICB9KTtcblxuICAgIGRvYy5zYXZlKGAke291dGZpdC5uYW1lIHx8ICd0ZW51ZSd9LnBkZmApO1xuICAgIHRvYXN0LnN1Y2Nlc3MoJ1BERiB0w6lsw6ljaGFyZ8OpJyk7XG4gIH07XG5cbiAgY29uc3Qgb3V0Zml0c0xpc3QgPSBvdXRmaXRzLmZpbHRlcigobykgPT4gby50eXBlID09PSAnb3V0Zml0Jyk7XG4gIGNvbnN0IGRyZXNzaW5nc0xpc3QgPSBvdXRmaXRzLmZpbHRlcigobykgPT4gby50eXBlID09PSAnZHJlc3NpbmcnKTtcblxuICByZXR1cm4gKFxuICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9IaXN0b3J5UGFnZTo3NTo0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwibWF4LXctM3hsIG14LWF1dG8gcHgtNCBweS02IHNwYWNlLXktNlwiPlxuICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0hpc3RvcnlQYWdlOjc2OjZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidGV4dC1jZW50ZXIgc3BhY2UteS0yXCI+XG4gICAgICAgIDxoMSBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0hpc3RvcnlQYWdlOjc3OjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwiZm9udC1kaXNwbGF5IGZvbnQtYm9sZCB0ZXh0LTJ4bCBtZDp0ZXh0LTN4bFwiPkhpc3RvcmlxdWU8L2gxPlxuICAgICAgICA8cCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0hpc3RvcnlQYWdlOjc4OjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidGV4dC1tdXRlZC1mb3JlZ3JvdW5kIHRleHQtc21cIj5SZXRyb3V2ZXogdG91dGVzIHZvcyByZWNoZXJjaGVzPC9wPlxuICAgICAgPC9kaXY+XG5cbiAgICAgIHtpc0xvYWRpbmcgP1xuICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0hpc3RvcnlQYWdlOjgyOjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwiZmxleCBqdXN0aWZ5LWNlbnRlciBweS0xMlwiPlxuICAgICAgICAgIDxMb2FkZXIyIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSGlzdG9yeVBhZ2U6ODM6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidy02IGgtNiBhbmltYXRlLXNwaW4gdGV4dC1wcmltYXJ5XCIgLz5cbiAgICAgICAgPC9kaXY+IDpcbiAgICAgIG91dGZpdHMubGVuZ3RoID09PSAwID9cbiAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9IaXN0b3J5UGFnZTo4Njo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInRleHQtY2VudGVyIHB5LTEyIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgIDxIaXN0b3J5IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSGlzdG9yeVBhZ2U6ODc6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidy0xMiBoLTEyIG14LWF1dG8gbWItMyBvcGFjaXR5LTIwXCIgLz5cbiAgICAgICAgICA8cCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0hpc3RvcnlQYWdlOjg4OjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiPkF1Y3VuIGhpc3RvcmlxdWUgcG91ciBsZSBtb21lbnQ8L3A+XG4gICAgICAgICAgPHAgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9IaXN0b3J5UGFnZTo4OToxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ0ZXh0LXNtIG10LTFcIj5Hw6luw6lyZXogdm90cmUgcHJlbWnDqHJlIHRlbnVlICE8L3A+XG4gICAgICAgIDwvZGl2PiA6XG5cbiAgICAgIDxUYWJzIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSGlzdG9yeVBhZ2U6OTI6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGRlZmF1bHRWYWx1ZT1cImFsbFwiPlxuICAgICAgICAgIDxUYWJzTGlzdCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0hpc3RvcnlQYWdlOjkzOjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwidy1mdWxsXCI+XG4gICAgICAgICAgICA8VGFic1RyaWdnZXIgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9IaXN0b3J5UGFnZTo5NDoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIHZhbHVlPVwiYWxsXCIgY2xhc3NOYW1lPVwiZmxleC0xXCI+VG91dCAoe291dGZpdHMubGVuZ3RofSk8L1RhYnNUcmlnZ2VyPlxuICAgICAgICAgICAgPFRhYnNUcmlnZ2VyIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSGlzdG9yeVBhZ2U6OTU6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiB2YWx1ZT1cIm91dGZpdHNcIiBjbGFzc05hbWU9XCJmbGV4LTFcIj5UZW51ZXMgKHtvdXRmaXRzTGlzdC5sZW5ndGh9KTwvVGFic1RyaWdnZXI+XG4gICAgICAgICAgICA8VGFic1RyaWdnZXIgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9IaXN0b3J5UGFnZTo5NjoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIHZhbHVlPVwiZHJlc3NpbmdzXCIgY2xhc3NOYW1lPVwiZmxleC0xXCI+RHJlc3NpbmdzICh7ZHJlc3NpbmdzTGlzdC5sZW5ndGh9KTwvVGFic1RyaWdnZXI+XG4gICAgICAgICAgPC9UYWJzTGlzdD5cblxuICAgICAgICAgIDxUYWJzQ29udGVudCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0hpc3RvcnlQYWdlOjk5OjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgdmFsdWU9XCJhbGxcIiBjbGFzc05hbWU9XCJtdC00XCI+XG4gICAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSGlzdG9yeVBhZ2U6MTAwOjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZ3JpZCBncmlkLWNvbHMtMSBzbTpncmlkLWNvbHMtMiBnYXAtNFwiIGRhdGEtY29sbGVjdGlvbi1pZD1cIk91dGZpdFwiPlxuICAgICAgICAgICAgICB7b3V0Zml0cy5tYXAoKG91dGZpdCkgPT5cbiAgICAgICAgICAgIDxPdXRmaXRDYXJkIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSGlzdG9yeVBhZ2U6MTAyOjE2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCJcbiAgICAgICAgICAgIGtleT17b3V0Zml0LmlkfVxuICAgICAgICAgICAgb3V0Zml0PXtvdXRmaXR9XG4gICAgICAgICAgICBvblRvZ2dsZUZhdm9yaXRlPXt0b2dnbGVGYXZvcml0ZX1cbiAgICAgICAgICAgIG9uVmlldz17c2V0U2VsZWN0ZWRPdXRmaXR9XG4gICAgICAgICAgICBvbkRlbGV0ZT17ZGVsZXRlT3V0Zml0fSBkYXRhLWNvbGxlY3Rpb24taXRlbS1pZD17b3V0Zml0Py5pZH0gLz5cblxuICAgICAgICAgICAgKX1cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvVGFic0NvbnRlbnQ+XG5cbiAgICAgICAgICA8VGFic0NvbnRlbnQgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9IaXN0b3J5UGFnZToxMTM6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiB2YWx1ZT1cIm91dGZpdHNcIiBjbGFzc05hbWU9XCJtdC00XCI+XG4gICAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSGlzdG9yeVBhZ2U6MTE0OjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZ3JpZCBncmlkLWNvbHMtMSBzbTpncmlkLWNvbHMtMiBnYXAtNFwiIGRhdGEtY29sbGVjdGlvbi1pZD1cIk91dGZpdFwiPlxuICAgICAgICAgICAgICB7b3V0Zml0c0xpc3QubWFwKChvdXRmaXQpID0+XG4gICAgICAgICAgICA8T3V0Zml0Q2FyZCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0hpc3RvcnlQYWdlOjExNjoxNlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGtleT17b3V0Zml0LmlkfSBvdXRmaXQ9e291dGZpdH0gb25Ub2dnbGVGYXZvcml0ZT17dG9nZ2xlRmF2b3JpdGV9IG9uVmlldz17c2V0U2VsZWN0ZWRPdXRmaXR9IGRhdGEtY29sbGVjdGlvbi1pdGVtLWlkPXtvdXRmaXQ/LmlkfSAvPlxuICAgICAgICAgICAgKX1cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvVGFic0NvbnRlbnQ+XG5cbiAgICAgICAgICA8VGFic0NvbnRlbnQgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9IaXN0b3J5UGFnZToxMjE6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiB2YWx1ZT1cImRyZXNzaW5nc1wiIGNsYXNzTmFtZT1cIm10LTRcIj5cbiAgICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9IaXN0b3J5UGFnZToxMjI6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJncmlkIGdyaWQtY29scy0xIHNtOmdyaWQtY29scy0yIGdhcC00XCIgZGF0YS1jb2xsZWN0aW9uLWlkPVwiT3V0Zml0XCI+XG4gICAgICAgICAgICAgIHtkcmVzc2luZ3NMaXN0Lm1hcCgob3V0Zml0KSA9PlxuICAgICAgICAgICAgPE91dGZpdENhcmQgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9IaXN0b3J5UGFnZToxMjQ6MTZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBrZXk9e291dGZpdC5pZH0gb3V0Zml0PXtvdXRmaXR9IG9uVG9nZ2xlRmF2b3JpdGU9e3RvZ2dsZUZhdm9yaXRlfSBvblZpZXc9e3NldFNlbGVjdGVkT3V0Zml0fSBkYXRhLWNvbGxlY3Rpb24taXRlbS1pZD17b3V0Zml0Py5pZH0gLz5cbiAgICAgICAgICAgICl9XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L1RhYnNDb250ZW50PlxuICAgICAgICA8L1RhYnM+XG4gICAgICB9XG5cbiAgICAgIDxPdXRmaXREZXRhaWwgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9IaXN0b3J5UGFnZToxMzE6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG4gICAgICBvdXRmaXQ9e3NlbGVjdGVkT3V0Zml0fVxuICAgICAgb3Blbj17ISFzZWxlY3RlZE91dGZpdH1cbiAgICAgIG9uQ2xvc2U9eygpID0+IHNldFNlbGVjdGVkT3V0Zml0KG51bGwpfVxuICAgICAgb25Ub2dnbGVGYXZvcml0ZT17dG9nZ2xlRmF2b3JpdGV9XG4gICAgICBvbkRlbGV0ZT17ZGVsZXRlT3V0Zml0fVxuICAgICAgb25FeHBvcnRQREY9e2V4cG9ydFBERn0gLz5cbiAgICAgIFxuICAgIDwvZGl2Pik7XG5cbn0iXSwiZmlsZSI6Ii9hcHAvc3JjL3BhZ2VzL0hpc3RvcnlQYWdlLmpzeCJ9