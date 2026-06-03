import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/pages/Favorites.jsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=d6934225"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("/app/src/pages/Favorites.jsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
var _s = $RefreshSig$();
import { base44 } from "/src/api/base44Client.js";
import { useQuery, useQueryClient } from "/node_modules/.vite/deps/@tanstack_react-query.js?v=5455be95";
import { Loader2, Heart } from "/node_modules/.vite/deps/lucide-react.js?v=56e2d6cc";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "/src/components/ui/tabs.jsx";
import OutfitCard from "/src/components/outfit/OutfitCard.jsx";
import OutfitDetail from "/src/components/outfit/OutfitDetail.jsx";
import ItemCard from "/src/components/outfit/ItemCard.jsx";
import __vite__cjsImport10_react from "/node_modules/.vite/deps/react.js?v=d6934225"; const useState = __vite__cjsImport10_react["useState"];
import { toast } from "/node_modules/.vite/deps/sonner.js?v=d42aae2e";
export default function Favorites() {
  _s();
  const [selectedOutfit, setSelectedOutfit] = useState(null);
  const queryClient = useQueryClient();
  const { data: outfits, isLoading: outfitsLoading } = useQuery({
    queryKey: ["favoriteOutfits"],
    queryFn: () => base44.entities.Outfit.filter({ is_favorite: true }),
    initialData: []
  });
  const { data: favoriteItems, isLoading: itemsLoading } = useQuery({
    queryKey: ["favoriteItems"],
    queryFn: () => base44.entities.FavoriteItem.list(),
    initialData: []
  });
  const toggleFavorite = async (outfit) => {
    await base44.entities.Outfit.update(outfit.id, { is_favorite: !outfit.is_favorite });
    queryClient.invalidateQueries({ queryKey: ["favoriteOutfits"] });
    queryClient.invalidateQueries({ queryKey: ["outfits"] });
    toast.success(outfit.is_favorite ? "Retiré des favoris" : "Ajouté aux favoris");
  };
  const deleteOutfit = async (outfit) => {
    await base44.entities.Outfit.delete(outfit.id);
    setSelectedOutfit(null);
    queryClient.invalidateQueries({ queryKey: ["favoriteOutfits"] });
    queryClient.invalidateQueries({ queryKey: ["outfits"] });
    toast.success("Supprimé");
  };
  const removeFavoriteItem = async (item) => {
    await base44.entities.FavoriteItem.delete(item.id);
    queryClient.invalidateQueries({ queryKey: ["favoriteItems"] });
    toast.success("Article retiré des favoris");
  };
  const isLoading = outfitsLoading || itemsLoading;
  return /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Favorites:51:4", "data-dynamic-content": "true", className: "max-w-3xl mx-auto px-4 py-6 space-y-6", children: [
    /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Favorites:52:6", "data-dynamic-content": "false", className: "text-center space-y-2", children: [
      /* @__PURE__ */ jsxDEV("h1", { "data-source-location": "pages/Favorites:53:8", "data-dynamic-content": "false", className: "font-display font-bold text-2xl md:text-3xl", children: "Favoris" }, void 0, false, {
        fileName: "/app/src/pages/Favorites.jsx",
        lineNumber: 72,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("p", { "data-source-location": "pages/Favorites:54:8", "data-dynamic-content": "false", className: "text-muted-foreground text-sm", children: "Vos tenues et articles sauvegardés" }, void 0, false, {
        fileName: "/app/src/pages/Favorites.jsx",
        lineNumber: 73,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/src/pages/Favorites.jsx",
      lineNumber: 71,
      columnNumber: 7
    }, this),
    isLoading ? /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Favorites:58:8", "data-dynamic-content": "false", className: "flex justify-center py-12", children: /* @__PURE__ */ jsxDEV(Loader2, { "data-source-location": "pages/Favorites:59:10", "data-dynamic-content": "false", className: "w-6 h-6 animate-spin text-primary" }, void 0, false, {
      fileName: "/app/src/pages/Favorites.jsx",
      lineNumber: 78,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/app/src/pages/Favorites.jsx",
      lineNumber: 77,
      columnNumber: 7
    }, this) : /* @__PURE__ */ jsxDEV(Tabs, { "data-source-location": "pages/Favorites:62:8", "data-dynamic-content": "true", defaultValue: "outfits", children: [
      /* @__PURE__ */ jsxDEV(TabsList, { "data-source-location": "pages/Favorites:63:10", "data-dynamic-content": "true", className: "w-full", children: [
        /* @__PURE__ */ jsxDEV(TabsTrigger, { "data-source-location": "pages/Favorites:64:12", "data-dynamic-content": "true", value: "outfits", className: "flex-1", children: [
          "Tenues (",
          outfits.length,
          ")"
        ] }, void 0, true, {
          fileName: "/app/src/pages/Favorites.jsx",
          lineNumber: 83,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(TabsTrigger, { "data-source-location": "pages/Favorites:65:12", "data-dynamic-content": "true", value: "items", className: "flex-1", children: [
          "Articles (",
          favoriteItems.length,
          ")"
        ] }, void 0, true, {
          fileName: "/app/src/pages/Favorites.jsx",
          lineNumber: 84,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/pages/Favorites.jsx",
        lineNumber: 82,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(TabsContent, { "data-source-location": "pages/Favorites:68:10", "data-dynamic-content": "true", value: "outfits", className: "mt-4", children: outfits.length === 0 ? /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Favorites:70:14", "data-dynamic-content": "false", className: "text-center py-12 text-muted-foreground", children: [
        /* @__PURE__ */ jsxDEV(Heart, { "data-source-location": "pages/Favorites:71:16", "data-dynamic-content": "false", className: "w-12 h-12 mx-auto mb-3 opacity-20" }, void 0, false, {
          fileName: "/app/src/pages/Favorites.jsx",
          lineNumber: 90,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("p", { "data-source-location": "pages/Favorites:72:16", "data-dynamic-content": "false", children: "Aucune tenue en favoris" }, void 0, false, {
          fileName: "/app/src/pages/Favorites.jsx",
          lineNumber: 91,
          columnNumber: 17
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/pages/Favorites.jsx",
        lineNumber: 89,
        columnNumber: 11
      }, this) : /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Favorites:75:14", "data-dynamic-content": "true", className: "grid grid-cols-1 sm:grid-cols-2 gap-4", "data-collection-id": "Outfit", children: outfits.map(
        (outfit) => /* @__PURE__ */ jsxDEV(
          OutfitCard,
          {
            "data-source-location": "pages/Favorites:77:18",
            "data-dynamic-content": "true",
            outfit,
            onToggleFavorite: toggleFavorite,
            onView: setSelectedOutfit,
            "data-collection-item-id": outfit?.id
          },
          outfit.id,
          false,
          {
            fileName: "/app/src/pages/Favorites.jsx",
            lineNumber: 96,
            columnNumber: 13
          },
          this
        )
      ) }, void 0, false, {
        fileName: "/app/src/pages/Favorites.jsx",
        lineNumber: 94,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/src/pages/Favorites.jsx",
        lineNumber: 87,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(TabsContent, { "data-source-location": "pages/Favorites:88:10", "data-dynamic-content": "true", value: "items", className: "mt-4", children: favoriteItems.length === 0 ? /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Favorites:90:14", "data-dynamic-content": "false", className: "text-center py-12 text-muted-foreground", children: [
        /* @__PURE__ */ jsxDEV(Heart, { "data-source-location": "pages/Favorites:91:16", "data-dynamic-content": "false", className: "w-12 h-12 mx-auto mb-3 opacity-20" }, void 0, false, {
          fileName: "/app/src/pages/Favorites.jsx",
          lineNumber: 110,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("p", { "data-source-location": "pages/Favorites:92:16", "data-dynamic-content": "false", children: "Aucun article en favoris" }, void 0, false, {
          fileName: "/app/src/pages/Favorites.jsx",
          lineNumber: 111,
          columnNumber: 17
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/pages/Favorites.jsx",
        lineNumber: 109,
        columnNumber: 11
      }, this) : /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Favorites:95:14", "data-dynamic-content": "true", className: "grid grid-cols-1 sm:grid-cols-2 gap-3", "data-collection-id": "FavoriteItem", children: favoriteItems.map(
        (item) => /* @__PURE__ */ jsxDEV(ItemCard, { "data-source-location": "pages/Favorites:97:18", "data-dynamic-content": "true", item, onFavorite: removeFavoriteItem, isFavorite: true, "data-collection-item-id": item?.id }, item.id, false, {
          fileName: "/app/src/pages/Favorites.jsx",
          lineNumber: 116,
          columnNumber: 13
        }, this)
      ) }, void 0, false, {
        fileName: "/app/src/pages/Favorites.jsx",
        lineNumber: 114,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/src/pages/Favorites.jsx",
        lineNumber: 107,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/src/pages/Favorites.jsx",
      lineNumber: 81,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(
      OutfitDetail,
      {
        "data-source-location": "pages/Favorites:105:6",
        "data-dynamic-content": "true",
        outfit: selectedOutfit,
        open: !!selectedOutfit,
        onClose: () => setSelectedOutfit(null),
        onToggleFavorite: toggleFavorite,
        onDelete: deleteOutfit
      },
      void 0,
      false,
      {
        fileName: "/app/src/pages/Favorites.jsx",
        lineNumber: 124,
        columnNumber: 7
      },
      this
    )
  ] }, void 0, true, {
    fileName: "/app/src/pages/Favorites.jsx",
    lineNumber: 70,
    columnNumber: 5
  }, this);
}
_s(Favorites, "Nr97UFTOvmvfcmHHVsf+v2z8oOw=", false, function() {
  return [useQueryClient, useQuery, useQuery];
});
_c = Favorites;
var _c;
$RefreshReg$(_c, "Favorites");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/app/src/pages/Favorites.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/app/src/pages/Favorites.jsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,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QUE7QUFBQTtBQUFBLGFBSUksS0FYSjtBQUFBO0FBQUE7QUFBQTtBQUFBLGFBYUE7QUFBQSxTQXZDSjtBQUFBO0FBQUE7QUFBQTtBQUFBLFdBd0NFO0FBQUEsSUFHRjtBQUFBLE1BQUM7QUFBQTtBQUFBLFFBQWEsd0JBQXFCO0FBQUEsUUFBd0Isd0JBQXFCO0FBQUEsUUFDaEYsUUFBUXJCO0FBQUFBLFFBQ1IsTUFBTSxDQUFDLENBQUNBO0FBQUFBLFFBQ1IsU0FBUyxNQUFNQyxrQkFBa0IsSUFBSTtBQUFBLFFBQ3JDLGtCQUFrQmlCO0FBQUFBLFFBQ2xCLFVBQVVNO0FBQUFBO0FBQUFBLE1BTFY7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLElBS3VCO0FBQUEsT0EzRHpCO0FBQUE7QUFBQTtBQUFBO0FBQUEsU0E2REE7QUFFSjtBQUFDekIsR0F2R3VCRCxXQUFTO0FBQUEsVUFFWFosZ0JBRWlDRCxVQU1JQSxRQUFRO0FBQUE7QUFBQSxLQVYzQ2E7QUFBUyxJQUFBZ0M7QUFBQSxhQUFBQSxJQUFBIiwibmFtZXMiOlsiYmFzZTQ0IiwidXNlUXVlcnkiLCJ1c2VRdWVyeUNsaWVudCIsIkxvYWRlcjIiLCJIZWFydCIsIlRhYnMiLCJUYWJzQ29udGVudCIsIlRhYnNMaXN0IiwiVGFic1RyaWdnZXIiLCJPdXRmaXRDYXJkIiwiT3V0Zml0RGV0YWlsIiwiSXRlbUNhcmQiLCJ1c2VTdGF0ZSIsInRvYXN0IiwiRmF2b3JpdGVzIiwiX3MiLCJzZWxlY3RlZE91dGZpdCIsInNldFNlbGVjdGVkT3V0Zml0IiwicXVlcnlDbGllbnQiLCJkYXRhIiwib3V0Zml0cyIsImlzTG9hZGluZyIsIm91dGZpdHNMb2FkaW5nIiwicXVlcnlLZXkiLCJxdWVyeUZuIiwiZW50aXRpZXMiLCJPdXRmaXQiLCJmaWx0ZXIiLCJpc19mYXZvcml0ZSIsImluaXRpYWxEYXRhIiwiZmF2b3JpdGVJdGVtcyIsIml0ZW1zTG9hZGluZyIsIkZhdm9yaXRlSXRlbSIsImxpc3QiLCJ0b2dnbGVGYXZvcml0ZSIsIm91dGZpdCIsInVwZGF0ZSIsImlkIiwiaW52YWxpZGF0ZVF1ZXJpZXMiLCJzdWNjZXNzIiwiZGVsZXRlT3V0Zml0IiwiZGVsZXRlIiwicmVtb3ZlRmF2b3JpdGVJdGVtIiwiaXRlbSIsImxlbmd0aCIsIm1hcCIsIl9jIl0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VzIjpbIkZhdm9yaXRlcy5qc3giXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgYmFzZTQ0IH0gZnJvbSAnQC9hcGkvYmFzZTQ0Q2xpZW50JztcbmltcG9ydCB7IHVzZVF1ZXJ5LCB1c2VRdWVyeUNsaWVudCB9IGZyb20gJ0B0YW5zdGFjay9yZWFjdC1xdWVyeSc7XG5pbXBvcnQgeyBMb2FkZXIyLCBIZWFydCB9IGZyb20gJ2x1Y2lkZS1yZWFjdCc7XG5pbXBvcnQgeyBUYWJzLCBUYWJzQ29udGVudCwgVGFic0xpc3QsIFRhYnNUcmlnZ2VyIH0gZnJvbSAnQC9jb21wb25lbnRzL3VpL3RhYnMnO1xuaW1wb3J0IE91dGZpdENhcmQgZnJvbSAnQC9jb21wb25lbnRzL291dGZpdC9PdXRmaXRDYXJkJztcbmltcG9ydCBPdXRmaXREZXRhaWwgZnJvbSAnQC9jb21wb25lbnRzL291dGZpdC9PdXRmaXREZXRhaWwnO1xuaW1wb3J0IEl0ZW1DYXJkIGZyb20gJ0AvY29tcG9uZW50cy9vdXRmaXQvSXRlbUNhcmQnO1xuaW1wb3J0IHsgdXNlU3RhdGUgfSBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyB0b2FzdCB9IGZyb20gJ3Nvbm5lcic7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIEZhdm9yaXRlcygpIHtcbiAgY29uc3QgW3NlbGVjdGVkT3V0Zml0LCBzZXRTZWxlY3RlZE91dGZpdF0gPSB1c2VTdGF0ZShudWxsKTtcbiAgY29uc3QgcXVlcnlDbGllbnQgPSB1c2VRdWVyeUNsaWVudCgpO1xuXG4gIGNvbnN0IHsgZGF0YTogb3V0Zml0cywgaXNMb2FkaW5nOiBvdXRmaXRzTG9hZGluZyB9ID0gdXNlUXVlcnkoe1xuICAgIHF1ZXJ5S2V5OiBbJ2Zhdm9yaXRlT3V0Zml0cyddLFxuICAgIHF1ZXJ5Rm46ICgpID0+IGJhc2U0NC5lbnRpdGllcy5PdXRmaXQuZmlsdGVyKHsgaXNfZmF2b3JpdGU6IHRydWUgfSksXG4gICAgaW5pdGlhbERhdGE6IFtdXG4gIH0pO1xuXG4gIGNvbnN0IHsgZGF0YTogZmF2b3JpdGVJdGVtcywgaXNMb2FkaW5nOiBpdGVtc0xvYWRpbmcgfSA9IHVzZVF1ZXJ5KHtcbiAgICBxdWVyeUtleTogWydmYXZvcml0ZUl0ZW1zJ10sXG4gICAgcXVlcnlGbjogKCkgPT4gYmFzZTQ0LmVudGl0aWVzLkZhdm9yaXRlSXRlbS5saXN0KCksXG4gICAgaW5pdGlhbERhdGE6IFtdXG4gIH0pO1xuXG4gIGNvbnN0IHRvZ2dsZUZhdm9yaXRlID0gYXN5bmMgKG91dGZpdCkgPT4ge1xuICAgIGF3YWl0IGJhc2U0NC5lbnRpdGllcy5PdXRmaXQudXBkYXRlKG91dGZpdC5pZCwgeyBpc19mYXZvcml0ZTogIW91dGZpdC5pc19mYXZvcml0ZSB9KTtcbiAgICBxdWVyeUNsaWVudC5pbnZhbGlkYXRlUXVlcmllcyh7IHF1ZXJ5S2V5OiBbJ2Zhdm9yaXRlT3V0Zml0cyddIH0pO1xuICAgIHF1ZXJ5Q2xpZW50LmludmFsaWRhdGVRdWVyaWVzKHsgcXVlcnlLZXk6IFsnb3V0Zml0cyddIH0pO1xuICAgIHRvYXN0LnN1Y2Nlc3Mob3V0Zml0LmlzX2Zhdm9yaXRlID8gJ1JldGlyw6kgZGVzIGZhdm9yaXMnIDogJ0Fqb3V0w6kgYXV4IGZhdm9yaXMnKTtcbiAgfTtcblxuICBjb25zdCBkZWxldGVPdXRmaXQgPSBhc3luYyAob3V0Zml0KSA9PiB7XG4gICAgYXdhaXQgYmFzZTQ0LmVudGl0aWVzLk91dGZpdC5kZWxldGUob3V0Zml0LmlkKTtcbiAgICBzZXRTZWxlY3RlZE91dGZpdChudWxsKTtcbiAgICBxdWVyeUNsaWVudC5pbnZhbGlkYXRlUXVlcmllcyh7IHF1ZXJ5S2V5OiBbJ2Zhdm9yaXRlT3V0Zml0cyddIH0pO1xuICAgIHF1ZXJ5Q2xpZW50LmludmFsaWRhdGVRdWVyaWVzKHsgcXVlcnlLZXk6IFsnb3V0Zml0cyddIH0pO1xuICAgIHRvYXN0LnN1Y2Nlc3MoJ1N1cHByaW3DqScpO1xuICB9O1xuXG4gIGNvbnN0IHJlbW92ZUZhdm9yaXRlSXRlbSA9IGFzeW5jIChpdGVtKSA9PiB7XG4gICAgYXdhaXQgYmFzZTQ0LmVudGl0aWVzLkZhdm9yaXRlSXRlbS5kZWxldGUoaXRlbS5pZCk7XG4gICAgcXVlcnlDbGllbnQuaW52YWxpZGF0ZVF1ZXJpZXMoeyBxdWVyeUtleTogWydmYXZvcml0ZUl0ZW1zJ10gfSk7XG4gICAgdG9hc3Quc3VjY2VzcygnQXJ0aWNsZSByZXRpcsOpIGRlcyBmYXZvcmlzJyk7XG4gIH07XG5cbiAgY29uc3QgaXNMb2FkaW5nID0gb3V0Zml0c0xvYWRpbmcgfHwgaXRlbXNMb2FkaW5nO1xuXG4gIHJldHVybiAoXG4gICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0Zhdm9yaXRlczo1MTo0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwibWF4LXctM3hsIG14LWF1dG8gcHgtNCBweS02IHNwYWNlLXktNlwiPlxuICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0Zhdm9yaXRlczo1Mjo2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInRleHQtY2VudGVyIHNwYWNlLXktMlwiPlxuICAgICAgICA8aDEgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9GYXZvcml0ZXM6NTM6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJmb250LWRpc3BsYXkgZm9udC1ib2xkIHRleHQtMnhsIG1kOnRleHQtM3hsXCI+RmF2b3JpczwvaDE+XG4gICAgICAgIDxwIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvRmF2b3JpdGVzOjU0OjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidGV4dC1tdXRlZC1mb3JlZ3JvdW5kIHRleHQtc21cIj5Wb3MgdGVudWVzIGV0IGFydGljbGVzIHNhdXZlZ2FyZMOpczwvcD5cbiAgICAgIDwvZGl2PlxuXG4gICAgICB7aXNMb2FkaW5nID9cbiAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9GYXZvcml0ZXM6NTg6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJmbGV4IGp1c3RpZnktY2VudGVyIHB5LTEyXCI+XG4gICAgICAgICAgPExvYWRlcjIgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9GYXZvcml0ZXM6NTk6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidy02IGgtNiBhbmltYXRlLXNwaW4gdGV4dC1wcmltYXJ5XCIgLz5cbiAgICAgICAgPC9kaXY+IDpcblxuICAgICAgPFRhYnMgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9GYXZvcml0ZXM6NjI6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGRlZmF1bHRWYWx1ZT1cIm91dGZpdHNcIj5cbiAgICAgICAgICA8VGFic0xpc3QgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9GYXZvcml0ZXM6NjM6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJ3LWZ1bGxcIj5cbiAgICAgICAgICAgIDxUYWJzVHJpZ2dlciBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0Zhdm9yaXRlczo2NDoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIHZhbHVlPVwib3V0Zml0c1wiIGNsYXNzTmFtZT1cImZsZXgtMVwiPlRlbnVlcyAoe291dGZpdHMubGVuZ3RofSk8L1RhYnNUcmlnZ2VyPlxuICAgICAgICAgICAgPFRhYnNUcmlnZ2VyIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvRmF2b3JpdGVzOjY1OjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgdmFsdWU9XCJpdGVtc1wiIGNsYXNzTmFtZT1cImZsZXgtMVwiPkFydGljbGVzICh7ZmF2b3JpdGVJdGVtcy5sZW5ndGh9KTwvVGFic1RyaWdnZXI+XG4gICAgICAgICAgPC9UYWJzTGlzdD5cblxuICAgICAgICAgIDxUYWJzQ29udGVudCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0Zhdm9yaXRlczo2ODoxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIHZhbHVlPVwib3V0Zml0c1wiIGNsYXNzTmFtZT1cIm10LTRcIj5cbiAgICAgICAgICAgIHtvdXRmaXRzLmxlbmd0aCA9PT0gMCA/XG4gICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0Zhdm9yaXRlczo3MDoxNFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ0ZXh0LWNlbnRlciBweS0xMiB0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICA8SGVhcnQgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9GYXZvcml0ZXM6NzE6MTZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidy0xMiBoLTEyIG14LWF1dG8gbWItMyBvcGFjaXR5LTIwXCIgLz5cbiAgICAgICAgICAgICAgICA8cCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0Zhdm9yaXRlczo3MjoxNlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIj5BdWN1bmUgdGVudWUgZW4gZmF2b3JpczwvcD5cbiAgICAgICAgICAgICAgPC9kaXY+IDpcblxuICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9GYXZvcml0ZXM6NzU6MTRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJncmlkIGdyaWQtY29scy0xIHNtOmdyaWQtY29scy0yIGdhcC00XCIgZGF0YS1jb2xsZWN0aW9uLWlkPVwiT3V0Zml0XCI+XG4gICAgICAgICAgICAgICAge291dGZpdHMubWFwKChvdXRmaXQpID0+XG4gICAgICAgICAgICA8T3V0Zml0Q2FyZCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0Zhdm9yaXRlczo3NzoxOFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG4gICAgICAgICAgICBrZXk9e291dGZpdC5pZH1cbiAgICAgICAgICAgIG91dGZpdD17b3V0Zml0fVxuICAgICAgICAgICAgb25Ub2dnbGVGYXZvcml0ZT17dG9nZ2xlRmF2b3JpdGV9XG4gICAgICAgICAgICBvblZpZXc9e3NldFNlbGVjdGVkT3V0Zml0fSBkYXRhLWNvbGxlY3Rpb24taXRlbS1pZD17b3V0Zml0Py5pZH0gLz5cblxuICAgICAgICAgICAgKX1cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgfVxuICAgICAgICAgIDwvVGFic0NvbnRlbnQ+XG5cbiAgICAgICAgICA8VGFic0NvbnRlbnQgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9GYXZvcml0ZXM6ODg6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiB2YWx1ZT1cIml0ZW1zXCIgY2xhc3NOYW1lPVwibXQtNFwiPlxuICAgICAgICAgICAge2Zhdm9yaXRlSXRlbXMubGVuZ3RoID09PSAwID9cbiAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvRmF2b3JpdGVzOjkwOjE0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInRleHQtY2VudGVyIHB5LTEyIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgIDxIZWFydCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0Zhdm9yaXRlczo5MToxNlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ3LTEyIGgtMTIgbXgtYXV0byBtYi0zIG9wYWNpdHktMjBcIiAvPlxuICAgICAgICAgICAgICAgIDxwIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvRmF2b3JpdGVzOjkyOjE2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiPkF1Y3VuIGFydGljbGUgZW4gZmF2b3JpczwvcD5cbiAgICAgICAgICAgICAgPC9kaXY+IDpcblxuICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9GYXZvcml0ZXM6OTU6MTRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJncmlkIGdyaWQtY29scy0xIHNtOmdyaWQtY29scy0yIGdhcC0zXCIgZGF0YS1jb2xsZWN0aW9uLWlkPVwiRmF2b3JpdGVJdGVtXCI+XG4gICAgICAgICAgICAgICAge2Zhdm9yaXRlSXRlbXMubWFwKChpdGVtKSA9PlxuICAgICAgICAgICAgPEl0ZW1DYXJkIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvRmF2b3JpdGVzOjk3OjE4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIga2V5PXtpdGVtLmlkfSBpdGVtPXtpdGVtfSBvbkZhdm9yaXRlPXtyZW1vdmVGYXZvcml0ZUl0ZW19IGlzRmF2b3JpdGUgZGF0YS1jb2xsZWN0aW9uLWl0ZW0taWQ9e2l0ZW0/LmlkfSAvPlxuICAgICAgICAgICAgKX1cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgfVxuICAgICAgICAgIDwvVGFic0NvbnRlbnQ+XG4gICAgICAgIDwvVGFicz5cbiAgICAgIH1cblxuICAgICAgPE91dGZpdERldGFpbCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0Zhdm9yaXRlczoxMDU6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG4gICAgICBvdXRmaXQ9e3NlbGVjdGVkT3V0Zml0fVxuICAgICAgb3Blbj17ISFzZWxlY3RlZE91dGZpdH1cbiAgICAgIG9uQ2xvc2U9eygpID0+IHNldFNlbGVjdGVkT3V0Zml0KG51bGwpfVxuICAgICAgb25Ub2dnbGVGYXZvcml0ZT17dG9nZ2xlRmF2b3JpdGV9XG4gICAgICBvbkRlbGV0ZT17ZGVsZXRlT3V0Zml0fSAvPlxuICAgICAgXG4gICAgPC9kaXY+KTtcblxufSJdLCJmaWxlIjoiL2FwcC9zcmMvcGFnZXMvRmF2b3JpdGVzLmpzeCJ9