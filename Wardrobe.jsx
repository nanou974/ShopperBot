import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/pages/Wardrobe.jsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=d6934225"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("/app/src/pages/Wardrobe.jsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
var _s = $RefreshSig$();
import __vite__cjsImport3_react from "/node_modules/.vite/deps/react.js?v=d6934225"; const useState = __vite__cjsImport3_react["useState"];
import { base44 } from "/src/api/base44Client.js";
import { useQuery, useQueryClient } from "/node_modules/.vite/deps/@tanstack_react-query.js?v=5455be95";
import { Button } from "/src/components/ui/button.jsx";
import { Card } from "/src/components/ui/card.jsx";
import { Sparkles, Loader2, LayoutGrid, ShoppingBag } from "/node_modules/.vite/deps/lucide-react.js?v=56e2d6cc";
import { motion, AnimatePresence } from "/node_modules/.vite/deps/framer-motion.js?v=d6934225";
import BudgetSelector from "/src/components/outfit/BudgetSelector.jsx";
import ItemCard from "/src/components/outfit/ItemCard.jsx";
import { toast } from "/node_modules/.vite/deps/sonner.js?v=d42aae2e";
export default function Wardrobe() {
  _s();
  const [budget, setBudget] = useState(100);
  const [generatedDressing, setGeneratedDressing] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const queryClient = useQueryClient();
  const { data: profiles } = useQuery({
    queryKey: ["userProfile"],
    queryFn: () => base44.entities.UserProfile.list(),
    initialData: []
  });
  const profile = profiles?.[0];
  const generateDressing = async () => {
    if (!profile) {
      toast.error("Veuillez d'abord créer votre profil");
      return;
    }
    setIsGenerating(true);
    setGeneratedDressing(null);
    const prompt = `Tu es un personal shopper expert en mode à petit budget en France.
Génère un dressing complet optimisé pour un budget maximum de ${budget}€.

Profil :
- Genre : ${profile.gender}
- Taille haut : ${profile.size_top}, bas : ${profile.size_bottom}, pointure : ${profile.shoe_size}
- Styles : ${profile.style?.join(", ") || "Décontracté"}
- Couleurs favorites : ${profile.favorite_colors?.join(", ") || "Toutes"}
- Couleurs à éviter : ${profile.avoided_colors?.join(", ") || "Aucune"}

Objectifs :
- Maximiser le nombre de vêtements
- Maximiser les combinaisons possibles
- Privilégier les basiques polyvalents
- Rester dans le budget

Propose un dressing avec des prix RÉALISTES de boutiques françaises accessibles (Kiabi, Primark, C&A, H&M, Decathlon, etc.).
Inclus plusieurs hauts, des bas, au moins un sweat/pull et une paire de chaussures.`;
    const result = await base44.integrations.Core.InvokeLLM({
      prompt,
      response_json_schema: {
        type: "object",
        properties: {
          dressing_name: { type: "string" },
          items: {
            type: "array",
            items: {
              type: "object",
              properties: {
                category: { type: "string" },
                name: { type: "string" },
                brand: { type: "string" },
                price: { type: "number" },
                shop: { type: "string" },
                link: { type: "string" },
                color: { type: "string" },
                size: { type: "string" }
              }
            }
          },
          total_price: { type: "number" },
          combinations_count: { type: "number" },
          tips: { type: "string" }
        }
      },
      add_context_from_internet: true
    });
    setGeneratedDressing(result);
    setIsGenerating(false);
  };
  const saveDressing = async () => {
    if (!generatedDressing) return;
    await base44.entities.Outfit.create({
      name: generatedDressing.dressing_name || "Dressing optimisé",
      budget,
      total_price: generatedDressing.total_price,
      items: generatedDressing.items,
      type: "dressing",
      status: "saved"
    });
    toast.success("Dressing sauvegardé !");
    queryClient.invalidateQueries({ queryKey: ["outfits"] });
  };
  const groupedItems = generatedDressing?.items?.reduce((acc, item) => {
    const cat = item.category || "Autre";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {}) || {};
  return /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Wardrobe:110:4", "data-dynamic-content": "true", className: "max-w-3xl mx-auto px-4 py-6 space-y-6", children: [
    /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Wardrobe:111:6", "data-dynamic-content": "false", className: "text-center space-y-2", children: [
      /* @__PURE__ */ jsxDEV("h1", { "data-source-location": "pages/Wardrobe:112:8", "data-dynamic-content": "false", className: "font-display font-bold text-2xl md:text-3xl", children: "Mode Dressing" }, void 0, false, {
        fileName: "/app/src/pages/Wardrobe.jsx",
        lineNumber: 131,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("p", { "data-source-location": "pages/Wardrobe:113:8", "data-dynamic-content": "false", className: "text-muted-foreground text-sm", children: "Constituez un dressing complet optimisé au meilleur prix" }, void 0, false, {
        fileName: "/app/src/pages/Wardrobe.jsx",
        lineNumber: 132,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/src/pages/Wardrobe.jsx",
      lineNumber: 130,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(Card, { "data-source-location": "pages/Wardrobe:118:6", "data-dynamic-content": "true", className: "p-5 border-border/50", children: /* @__PURE__ */ jsxDEV(BudgetSelector, { "data-source-location": "pages/Wardrobe:119:8", "data-dynamic-content": "true", value: budget, onChange: setBudget, mode: "dressing" }, void 0, false, {
      fileName: "/app/src/pages/Wardrobe.jsx",
      lineNumber: 138,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/src/pages/Wardrobe.jsx",
      lineNumber: 137,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(
      Button,
      {
        "data-source-location": "pages/Wardrobe:122:6",
        "data-dynamic-content": "true",
        className: "w-full h-14 text-base font-semibold rounded-xl bg-primary hover:bg-primary/90",
        onClick: generateDressing,
        disabled: isGenerating || !budget,
        children: isGenerating ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
          /* @__PURE__ */ jsxDEV(Loader2, { "data-source-location": "pages/Wardrobe:128:12", "data-dynamic-content": "false", className: "w-5 h-5 mr-2 animate-spin" }, void 0, false, {
            fileName: "/app/src/pages/Wardrobe.jsx",
            lineNumber: 147,
            columnNumber: 11
          }, this),
          "Optimisation en cours..."
        ] }, void 0, true, {
          fileName: "/app/src/pages/Wardrobe.jsx",
          lineNumber: 147,
          columnNumber: 9
        }, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
          /* @__PURE__ */ jsxDEV(LayoutGrid, { "data-source-location": "pages/Wardrobe:130:12", "data-dynamic-content": "false", className: "w-5 h-5 mr-2" }, void 0, false, {
            fileName: "/app/src/pages/Wardrobe.jsx",
            lineNumber: 149,
            columnNumber: 11
          }, this),
          "Générer un dressing pour ",
          budget,
          " €"
        ] }, void 0, true, {
          fileName: "/app/src/pages/Wardrobe.jsx",
          lineNumber: 149,
          columnNumber: 9
        }, this)
      },
      void 0,
      false,
      {
        fileName: "/app/src/pages/Wardrobe.jsx",
        lineNumber: 141,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ jsxDEV(AnimatePresence, { "data-source-location": "pages/Wardrobe:134:6", "data-dynamic-content": "true", children: isGenerating && /* @__PURE__ */ jsxDEV(
      motion.div,
      {
        "data-source-location": "pages/Wardrobe:136:10",
        "data-dynamic-content": "true",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        className: "space-y-3",
        children: ["Analyse du budget...", "Recherche des meilleures offres...", "Optimisation du dressing..."].map(
          (text, i) => /* @__PURE__ */ jsxDEV(
            motion.div,
            {
              "data-source-location": "pages/Wardrobe:143:14",
              "data-dynamic-content": "true",
              initial: { opacity: 0, x: -20 },
              animate: { opacity: 1, x: 0 },
              transition: { delay: i * 1.5 },
              className: "flex items-center gap-3 text-sm text-muted-foreground",
              "data-arr-index": i,
              children: [
                /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Wardrobe:150:16", "data-dynamic-content": "false", className: "w-2 h-2 rounded-full bg-primary animate-pulse", "data-arr-index": i }, void 0, false, {
                  fileName: "/app/src/pages/Wardrobe.jsx",
                  lineNumber: 169,
                  columnNumber: 17
                }, this),
                text
              ]
            },
            text,
            true,
            {
              fileName: "/app/src/pages/Wardrobe.jsx",
              lineNumber: 162,
              columnNumber: 11
            },
            this
          )
        )
      },
      void 0,
      false,
      {
        fileName: "/app/src/pages/Wardrobe.jsx",
        lineNumber: 155,
        columnNumber: 9
      },
      this
    ) }, void 0, false, {
      fileName: "/app/src/pages/Wardrobe.jsx",
      lineNumber: 153,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(AnimatePresence, { "data-source-location": "pages/Wardrobe:158:6", "data-dynamic-content": "true", children: generatedDressing && /* @__PURE__ */ jsxDEV(
      motion.div,
      {
        "data-source-location": "pages/Wardrobe:160:10",
        "data-dynamic-content": "true",
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
        className: "space-y-5",
        children: [
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Wardrobe:166:12", "data-dynamic-content": "true", className: "bg-muted/50 rounded-xl p-5 space-y-3", "data-collection-item-field": "tips", "data-collection-item-id": generatedDressing?.id || generatedDressing?._id, children: [
            /* @__PURE__ */ jsxDEV("h2", { "data-source-location": "pages/Wardrobe:167:14", "data-dynamic-content": "true", className: "font-display font-bold text-lg", "data-collection-item-field": "dressing_name", "data-collection-item-id": generatedDressing?.id || generatedDressing?._id, children: generatedDressing.dressing_name }, void 0, false, {
              fileName: "/app/src/pages/Wardrobe.jsx",
              lineNumber: 186,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Wardrobe:168:14", "data-dynamic-content": "true", className: "grid grid-cols-3 gap-3 text-center", children: [
              /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Wardrobe:169:16", "data-dynamic-content": "true", children: [
                /* @__PURE__ */ jsxDEV("p", { "data-source-location": "pages/Wardrobe:170:18", "data-dynamic-content": "true", className: "text-2xl font-bold text-primary", children: [
                  generatedDressing.total_price?.toFixed(2),
                  " €"
                ] }, void 0, true, {
                  fileName: "/app/src/pages/Wardrobe.jsx",
                  lineNumber: 189,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("p", { "data-source-location": "pages/Wardrobe:171:18", "data-dynamic-content": "false", className: "text-xs text-muted-foreground", children: "Total" }, void 0, false, {
                  fileName: "/app/src/pages/Wardrobe.jsx",
                  lineNumber: 190,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/src/pages/Wardrobe.jsx",
                lineNumber: 188,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Wardrobe:173:16", "data-dynamic-content": "true", children: [
                /* @__PURE__ */ jsxDEV("p", { "data-source-location": "pages/Wardrobe:174:18", "data-dynamic-content": "true", className: "text-2xl font-bold", children: generatedDressing.items?.length }, void 0, false, {
                  fileName: "/app/src/pages/Wardrobe.jsx",
                  lineNumber: 193,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("p", { "data-source-location": "pages/Wardrobe:175:18", "data-dynamic-content": "false", className: "text-xs text-muted-foreground", children: "Articles" }, void 0, false, {
                  fileName: "/app/src/pages/Wardrobe.jsx",
                  lineNumber: 194,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/src/pages/Wardrobe.jsx",
                lineNumber: 192,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Wardrobe:177:16", "data-dynamic-content": "true", children: [
                /* @__PURE__ */ jsxDEV("p", { "data-source-location": "pages/Wardrobe:178:18", "data-dynamic-content": "true", className: "text-2xl font-bold text-accent", children: generatedDressing.combinations_count || "—" }, void 0, false, {
                  fileName: "/app/src/pages/Wardrobe.jsx",
                  lineNumber: 197,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("p", { "data-source-location": "pages/Wardrobe:179:18", "data-dynamic-content": "false", className: "text-xs text-muted-foreground", children: "Combinaisons" }, void 0, false, {
                  fileName: "/app/src/pages/Wardrobe.jsx",
                  lineNumber: 198,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/src/pages/Wardrobe.jsx",
                lineNumber: 196,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/src/pages/Wardrobe.jsx",
              lineNumber: 187,
              columnNumber: 15
            }, this),
            generatedDressing.tips && /* @__PURE__ */ jsxDEV("p", { "data-source-location": "pages/Wardrobe:183:16", "data-dynamic-content": "true", className: "text-sm text-muted-foreground", "data-collection-item-field": "tips", "data-collection-item-id": generatedDressing?.id || generatedDressing?._id, children: [
              "💡 ",
              generatedDressing.tips
            ] }, void 0, true, {
              fileName: "/app/src/pages/Wardrobe.jsx",
              lineNumber: 202,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/src/pages/Wardrobe.jsx",
            lineNumber: 185,
            columnNumber: 13
          }, this),
          Object.entries(groupedItems).map(
            ([category, items]) => /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Wardrobe:189:14", "data-dynamic-content": "true", children: [
              /* @__PURE__ */ jsxDEV("h3", { "data-source-location": "pages/Wardrobe:190:16", "data-dynamic-content": "true", className: "font-semibold text-sm text-muted-foreground mb-2 uppercase tracking-wide", "data-collection-item-field": "category", children: category }, void 0, false, {
                fileName: "/app/src/pages/Wardrobe.jsx",
                lineNumber: 209,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Wardrobe:191:16", "data-dynamic-content": "true", className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: items.map(
                (item, i) => /* @__PURE__ */ jsxDEV(motion.div, { "data-source-location": "pages/Wardrobe:193:20", "data-dynamic-content": "true", initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { delay: i * 0.05 }, children: /* @__PURE__ */ jsxDEV(ItemCard, { "data-source-location": "pages/Wardrobe:194:22", "data-dynamic-content": "true", item }, void 0, false, {
                  fileName: "/app/src/pages/Wardrobe.jsx",
                  lineNumber: 213,
                  columnNumber: 23
                }, this) }, i, false, {
                  fileName: "/app/src/pages/Wardrobe.jsx",
                  lineNumber: 212,
                  columnNumber: 15
                }, this)
              ) }, void 0, false, {
                fileName: "/app/src/pages/Wardrobe.jsx",
                lineNumber: 210,
                columnNumber: 17
              }, this)
            ] }, category, true, {
              fileName: "/app/src/pages/Wardrobe.jsx",
              lineNumber: 208,
              columnNumber: 11
            }, this)
          ),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Wardrobe:201:12", "data-dynamic-content": "true", className: "flex gap-2", children: [
            /* @__PURE__ */ jsxDEV(Button, { "data-source-location": "pages/Wardrobe:202:14", "data-dynamic-content": "true", onClick: saveDressing, className: "flex-1", children: [
              /* @__PURE__ */ jsxDEV(ShoppingBag, { "data-source-location": "pages/Wardrobe:203:16", "data-dynamic-content": "false", className: "w-4 h-4 mr-1.5" }, void 0, false, {
                fileName: "/app/src/pages/Wardrobe.jsx",
                lineNumber: 222,
                columnNumber: 17
              }, this),
              "Sauvegarder le dressing"
            ] }, void 0, true, {
              fileName: "/app/src/pages/Wardrobe.jsx",
              lineNumber: 221,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(Button, { "data-source-location": "pages/Wardrobe:206:14", "data-dynamic-content": "true", variant: "outline", onClick: generateDressing, children: "Regénérer" }, void 0, false, {
              fileName: "/app/src/pages/Wardrobe.jsx",
              lineNumber: 225,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/src/pages/Wardrobe.jsx",
            lineNumber: 220,
            columnNumber: 13
          }, this)
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/src/pages/Wardrobe.jsx",
        lineNumber: 179,
        columnNumber: 9
      },
      this
    ) }, void 0, false, {
      fileName: "/app/src/pages/Wardrobe.jsx",
      lineNumber: 177,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/src/pages/Wardrobe.jsx",
    lineNumber: 129,
    columnNumber: 5
  }, this);
}
_s(Wardrobe, "mI/5Z0hFIqIERgDaKVkrJFHJu4Q=", false, function() {
  return [useQueryClient, useQuery];
});
_c = Wardrobe;
var _c;
$RefreshReg$(_c, "Wardrobe");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/app/src/pages/Wardrobe.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/app/src/pages/Wardrobe.jsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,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InVzZVN0YXRlIiwiYmFzZTQ0IiwidXNlUXVlcnkiLCJ1c2VRdWVyeUNsaWVudCIsIkJ1dHRvbiIsIkNhcmQiLCJTcGFya2xlcyIsIkxvYWRlcjIiLCJMYXlvdXRHcmlkIiwiU2hvcHBpbmdCYWciLCJtb3Rpb24iLCJBbmltYXRlUHJlc2VuY2UiLCJCdWRnZXRTZWxlY3RvciIsIkl0ZW1DYXJkIiwidG9hc3QiLCJXYXJkcm9iZSIsIl9zIiwiYnVkZ2V0Iiwic2V0QnVkZ2V0IiwiZ2VuZXJhdGVkRHJlc3NpbmciLCJzZXRHZW5lcmF0ZWREcmVzc2luZyIsImlzR2VuZXJhdGluZyIsInNldElzR2VuZXJhdGluZyIsInF1ZXJ5Q2xpZW50IiwiZGF0YSIsInByb2ZpbGVzIiwicXVlcnlLZXkiLCJxdWVyeUZuIiwiZW50aXRpZXMiLCJVc2VyUHJvZmlsZSIsImxpc3QiLCJpbml0aWFsRGF0YSIsInByb2ZpbGUiLCJnZW5lcmF0ZURyZXNzaW5nIiwiZXJyb3IiLCJwcm9tcHQiLCJnZW5kZXIiLCJzaXplX3RvcCIsInNpemVfYm90dG9tIiwic2hvZV9zaXplIiwic3R5bGUiLCJqb2luIiwiZmF2b3JpdGVfY29sb3JzIiwiYXZvaWRlZF9jb2xvcnMiLCJyZXN1bHQiLCJpbnRlZ3JhdGlvbnMiLCJDb3JlIiwiSW52b2tlTExNIiwicmVzcG9uc2VfanNvbl9zY2hlbWEiLCJ0eXBlIiwicHJvcGVydGllcyIsImRyZXNzaW5nX25hbWUiLCJpdGVtcyIsImNhdGVnb3J5IiwibmFtZSIsImJyYW5kIiwicHJpY2UiLCJzaG9wIiwibGluayIsImNvbG9yIiwic2l6ZSIsInRvdGFsX3ByaWNlIiwiY29tYmluYXRpb25zX2NvdW50IiwidGlwcyIsImFkZF9jb250ZXh0X2Zyb21faW50ZXJuZXQiLCJzYXZlRHJlc3NpbmciLCJPdXRmaXQiLCJjcmVhdGUiLCJzdGF0dXMiLCJzdWNjZXNzIiwiaW52YWxpZGF0ZVF1ZXJpZXMiLCJncm91cGVkSXRlbXMiLCJyZWR1Y2UiLCJhY2MiLCJpdGVtIiwiY2F0IiwicHVzaCIsIm9wYWNpdHkiLCJtYXAiLCJ0ZXh0IiwiaSIsIngiLCJkZWxheSIsInkiLCJpZCIsIl9pZCIsInRvRml4ZWQiLCJsZW5ndGgiLCJPYmplY3QiLCJlbnRyaWVzIiwiX2MiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZXMiOlsiV2FyZHJvYmUuanN4Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IHVzZVN0YXRlIH0gZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgYmFzZTQ0IH0gZnJvbSAnQC9hcGkvYmFzZTQ0Q2xpZW50JztcbmltcG9ydCB7IHVzZVF1ZXJ5LCB1c2VRdWVyeUNsaWVudCB9IGZyb20gJ0B0YW5zdGFjay9yZWFjdC1xdWVyeSc7XG5pbXBvcnQgeyBCdXR0b24gfSBmcm9tICdAL2NvbXBvbmVudHMvdWkvYnV0dG9uJztcbmltcG9ydCB7IENhcmQgfSBmcm9tICdAL2NvbXBvbmVudHMvdWkvY2FyZCc7XG5pbXBvcnQgeyBTcGFya2xlcywgTG9hZGVyMiwgTGF5b3V0R3JpZCwgU2hvcHBpbmdCYWcgfSBmcm9tICdsdWNpZGUtcmVhY3QnO1xuaW1wb3J0IHsgbW90aW9uLCBBbmltYXRlUHJlc2VuY2UgfSBmcm9tICdmcmFtZXItbW90aW9uJztcbmltcG9ydCBCdWRnZXRTZWxlY3RvciBmcm9tICdAL2NvbXBvbmVudHMvb3V0Zml0L0J1ZGdldFNlbGVjdG9yJztcbmltcG9ydCBJdGVtQ2FyZCBmcm9tICdAL2NvbXBvbmVudHMvb3V0Zml0L0l0ZW1DYXJkJztcbmltcG9ydCB7IHRvYXN0IH0gZnJvbSAnc29ubmVyJztcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gV2FyZHJvYmUoKSB7XG4gIGNvbnN0IFtidWRnZXQsIHNldEJ1ZGdldF0gPSB1c2VTdGF0ZSgxMDApO1xuICBjb25zdCBbZ2VuZXJhdGVkRHJlc3NpbmcsIHNldEdlbmVyYXRlZERyZXNzaW5nXSA9IHVzZVN0YXRlKG51bGwpO1xuICBjb25zdCBbaXNHZW5lcmF0aW5nLCBzZXRJc0dlbmVyYXRpbmddID0gdXNlU3RhdGUoZmFsc2UpO1xuICBjb25zdCBxdWVyeUNsaWVudCA9IHVzZVF1ZXJ5Q2xpZW50KCk7XG5cbiAgY29uc3QgeyBkYXRhOiBwcm9maWxlcyB9ID0gdXNlUXVlcnkoe1xuICAgIHF1ZXJ5S2V5OiBbJ3VzZXJQcm9maWxlJ10sXG4gICAgcXVlcnlGbjogKCkgPT4gYmFzZTQ0LmVudGl0aWVzLlVzZXJQcm9maWxlLmxpc3QoKSxcbiAgICBpbml0aWFsRGF0YTogW11cbiAgfSk7XG5cbiAgY29uc3QgcHJvZmlsZSA9IHByb2ZpbGVzPy5bMF07XG5cbiAgY29uc3QgZ2VuZXJhdGVEcmVzc2luZyA9IGFzeW5jICgpID0+IHtcbiAgICBpZiAoIXByb2ZpbGUpIHtcbiAgICAgIHRvYXN0LmVycm9yKCdWZXVpbGxleiBkXFwnYWJvcmQgY3LDqWVyIHZvdHJlIHByb2ZpbCcpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzZXRJc0dlbmVyYXRpbmcodHJ1ZSk7XG4gICAgc2V0R2VuZXJhdGVkRHJlc3NpbmcobnVsbCk7XG5cbiAgICBjb25zdCBwcm9tcHQgPSBgVHUgZXMgdW4gcGVyc29uYWwgc2hvcHBlciBleHBlcnQgZW4gbW9kZSDDoCBwZXRpdCBidWRnZXQgZW4gRnJhbmNlLlxuR8OpbsOocmUgdW4gZHJlc3NpbmcgY29tcGxldCBvcHRpbWlzw6kgcG91ciB1biBidWRnZXQgbWF4aW11bSBkZSAke2J1ZGdldH3igqwuXG5cblByb2ZpbCA6XG4tIEdlbnJlIDogJHtwcm9maWxlLmdlbmRlcn1cbi0gVGFpbGxlIGhhdXQgOiAke3Byb2ZpbGUuc2l6ZV90b3B9LCBiYXMgOiAke3Byb2ZpbGUuc2l6ZV9ib3R0b219LCBwb2ludHVyZSA6ICR7cHJvZmlsZS5zaG9lX3NpemV9XG4tIFN0eWxlcyA6ICR7cHJvZmlsZS5zdHlsZT8uam9pbignLCAnKSB8fCAnRMOpY29udHJhY3TDqSd9XG4tIENvdWxldXJzIGZhdm9yaXRlcyA6ICR7cHJvZmlsZS5mYXZvcml0ZV9jb2xvcnM/LmpvaW4oJywgJykgfHwgJ1RvdXRlcyd9XG4tIENvdWxldXJzIMOgIMOpdml0ZXIgOiAke3Byb2ZpbGUuYXZvaWRlZF9jb2xvcnM/LmpvaW4oJywgJykgfHwgJ0F1Y3VuZSd9XG5cbk9iamVjdGlmcyA6XG4tIE1heGltaXNlciBsZSBub21icmUgZGUgdsOqdGVtZW50c1xuLSBNYXhpbWlzZXIgbGVzIGNvbWJpbmFpc29ucyBwb3NzaWJsZXNcbi0gUHJpdmlsw6lnaWVyIGxlcyBiYXNpcXVlcyBwb2x5dmFsZW50c1xuLSBSZXN0ZXIgZGFucyBsZSBidWRnZXRcblxuUHJvcG9zZSB1biBkcmVzc2luZyBhdmVjIGRlcyBwcml4IFLDiUFMSVNURVMgZGUgYm91dGlxdWVzIGZyYW7Dp2Fpc2VzIGFjY2Vzc2libGVzIChLaWFiaSwgUHJpbWFyaywgQyZBLCBIJk0sIERlY2F0aGxvbiwgZXRjLikuXG5JbmNsdXMgcGx1c2lldXJzIGhhdXRzLCBkZXMgYmFzLCBhdSBtb2lucyB1biBzd2VhdC9wdWxsIGV0IHVuZSBwYWlyZSBkZSBjaGF1c3N1cmVzLmA7XG5cbiAgICBjb25zdCByZXN1bHQgPSBhd2FpdCBiYXNlNDQuaW50ZWdyYXRpb25zLkNvcmUuSW52b2tlTExNKHtcbiAgICAgIHByb21wdCxcbiAgICAgIHJlc3BvbnNlX2pzb25fc2NoZW1hOiB7XG4gICAgICAgIHR5cGU6IFwib2JqZWN0XCIsXG4gICAgICAgIHByb3BlcnRpZXM6IHtcbiAgICAgICAgICBkcmVzc2luZ19uYW1lOiB7IHR5cGU6IFwic3RyaW5nXCIgfSxcbiAgICAgICAgICBpdGVtczoge1xuICAgICAgICAgICAgdHlwZTogXCJhcnJheVwiLFxuICAgICAgICAgICAgaXRlbXM6IHtcbiAgICAgICAgICAgICAgdHlwZTogXCJvYmplY3RcIixcbiAgICAgICAgICAgICAgcHJvcGVydGllczoge1xuICAgICAgICAgICAgICAgIGNhdGVnb3J5OiB7IHR5cGU6IFwic3RyaW5nXCIgfSxcbiAgICAgICAgICAgICAgICBuYW1lOiB7IHR5cGU6IFwic3RyaW5nXCIgfSxcbiAgICAgICAgICAgICAgICBicmFuZDogeyB0eXBlOiBcInN0cmluZ1wiIH0sXG4gICAgICAgICAgICAgICAgcHJpY2U6IHsgdHlwZTogXCJudW1iZXJcIiB9LFxuICAgICAgICAgICAgICAgIHNob3A6IHsgdHlwZTogXCJzdHJpbmdcIiB9LFxuICAgICAgICAgICAgICAgIGxpbms6IHsgdHlwZTogXCJzdHJpbmdcIiB9LFxuICAgICAgICAgICAgICAgIGNvbG9yOiB7IHR5cGU6IFwic3RyaW5nXCIgfSxcbiAgICAgICAgICAgICAgICBzaXplOiB7IHR5cGU6IFwic3RyaW5nXCIgfVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSxcbiAgICAgICAgICB0b3RhbF9wcmljZTogeyB0eXBlOiBcIm51bWJlclwiIH0sXG4gICAgICAgICAgY29tYmluYXRpb25zX2NvdW50OiB7IHR5cGU6IFwibnVtYmVyXCIgfSxcbiAgICAgICAgICB0aXBzOiB7IHR5cGU6IFwic3RyaW5nXCIgfVxuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgYWRkX2NvbnRleHRfZnJvbV9pbnRlcm5ldDogdHJ1ZVxuICAgIH0pO1xuXG4gICAgc2V0R2VuZXJhdGVkRHJlc3NpbmcocmVzdWx0KTtcbiAgICBzZXRJc0dlbmVyYXRpbmcoZmFsc2UpO1xuICB9O1xuXG4gIGNvbnN0IHNhdmVEcmVzc2luZyA9IGFzeW5jICgpID0+IHtcbiAgICBpZiAoIWdlbmVyYXRlZERyZXNzaW5nKSByZXR1cm47XG4gICAgYXdhaXQgYmFzZTQ0LmVudGl0aWVzLk91dGZpdC5jcmVhdGUoe1xuICAgICAgbmFtZTogZ2VuZXJhdGVkRHJlc3NpbmcuZHJlc3NpbmdfbmFtZSB8fCAnRHJlc3Npbmcgb3B0aW1pc8OpJyxcbiAgICAgIGJ1ZGdldCxcbiAgICAgIHRvdGFsX3ByaWNlOiBnZW5lcmF0ZWREcmVzc2luZy50b3RhbF9wcmljZSxcbiAgICAgIGl0ZW1zOiBnZW5lcmF0ZWREcmVzc2luZy5pdGVtcyxcbiAgICAgIHR5cGU6ICdkcmVzc2luZycsXG4gICAgICBzdGF0dXM6ICdzYXZlZCdcbiAgICB9KTtcbiAgICB0b2FzdC5zdWNjZXNzKCdEcmVzc2luZyBzYXV2ZWdhcmTDqSAhJyk7XG4gICAgcXVlcnlDbGllbnQuaW52YWxpZGF0ZVF1ZXJpZXMoeyBxdWVyeUtleTogWydvdXRmaXRzJ10gfSk7XG4gIH07XG5cbiAgLy8gR3JvdXAgaXRlbXMgYnkgY2F0ZWdvcnlcbiAgY29uc3QgZ3JvdXBlZEl0ZW1zID0gZ2VuZXJhdGVkRHJlc3Npbmc/Lml0ZW1zPy5yZWR1Y2UoKGFjYywgaXRlbSkgPT4ge1xuICAgIGNvbnN0IGNhdCA9IGl0ZW0uY2F0ZWdvcnkgfHwgJ0F1dHJlJztcbiAgICBpZiAoIWFjY1tjYXRdKSBhY2NbY2F0XSA9IFtdO1xuICAgIGFjY1tjYXRdLnB1c2goaXRlbSk7XG4gICAgcmV0dXJuIGFjYztcbiAgfSwge30pIHx8IHt9O1xuXG4gIHJldHVybiAoXG4gICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1dhcmRyb2JlOjExMDo0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwibWF4LXctM3hsIG14LWF1dG8gcHgtNCBweS02IHNwYWNlLXktNlwiPlxuICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1dhcmRyb2JlOjExMTo2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInRleHQtY2VudGVyIHNwYWNlLXktMlwiPlxuICAgICAgICA8aDEgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9XYXJkcm9iZToxMTI6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJmb250LWRpc3BsYXkgZm9udC1ib2xkIHRleHQtMnhsIG1kOnRleHQtM3hsXCI+TW9kZSBEcmVzc2luZzwvaDE+XG4gICAgICAgIDxwIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvV2FyZHJvYmU6MTEzOjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidGV4dC1tdXRlZC1mb3JlZ3JvdW5kIHRleHQtc21cIj5cbiAgICAgICAgICBDb25zdGl0dWV6IHVuIGRyZXNzaW5nIGNvbXBsZXQgb3B0aW1pc8OpIGF1IG1laWxsZXVyIHByaXhcbiAgICAgICAgPC9wPlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxDYXJkIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvV2FyZHJvYmU6MTE4OjZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJwLTUgYm9yZGVyLWJvcmRlci81MFwiPlxuICAgICAgICA8QnVkZ2V0U2VsZWN0b3IgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9XYXJkcm9iZToxMTk6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIHZhbHVlPXtidWRnZXR9IG9uQ2hhbmdlPXtzZXRCdWRnZXR9IG1vZGU9XCJkcmVzc2luZ1wiIC8+XG4gICAgICA8L0NhcmQ+XG5cbiAgICAgIDxCdXR0b24gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9XYXJkcm9iZToxMjI6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG4gICAgICBjbGFzc05hbWU9XCJ3LWZ1bGwgaC0xNCB0ZXh0LWJhc2UgZm9udC1zZW1pYm9sZCByb3VuZGVkLXhsIGJnLXByaW1hcnkgaG92ZXI6YmctcHJpbWFyeS85MFwiXG4gICAgICBvbkNsaWNrPXtnZW5lcmF0ZURyZXNzaW5nfVxuICAgICAgZGlzYWJsZWQ9e2lzR2VuZXJhdGluZyB8fCAhYnVkZ2V0fT5cbiAgICAgICAgXG4gICAgICAgIHtpc0dlbmVyYXRpbmcgP1xuICAgICAgICA8PjxMb2FkZXIyIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvV2FyZHJvYmU6MTI4OjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInctNSBoLTUgbXItMiBhbmltYXRlLXNwaW5cIiAvPk9wdGltaXNhdGlvbiBlbiBjb3Vycy4uLjwvPiA6XG5cbiAgICAgICAgPD48TGF5b3V0R3JpZCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1dhcmRyb2JlOjEzMDoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ3LTUgaC01IG1yLTJcIiAvPkfDqW7DqXJlciB1biBkcmVzc2luZyBwb3VyIHtidWRnZXR9IOKCrDwvPlxuICAgICAgICB9XG4gICAgICA8L0J1dHRvbj5cblxuICAgICAgPEFuaW1hdGVQcmVzZW5jZSBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1dhcmRyb2JlOjEzNDo2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCI+XG4gICAgICAgIHtpc0dlbmVyYXRpbmcgJiZcbiAgICAgICAgPG1vdGlvbi5kaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9XYXJkcm9iZToxMzY6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIlxuICAgICAgICBpbml0aWFsPXt7IG9wYWNpdHk6IDAgfX1cbiAgICAgICAgYW5pbWF0ZT17eyBvcGFjaXR5OiAxIH19XG4gICAgICAgIGV4aXQ9e3sgb3BhY2l0eTogMCB9fVxuICAgICAgICBjbGFzc05hbWU9XCJzcGFjZS15LTNcIj5cbiAgICAgICAgICBcbiAgICAgICAgICAgIHtbJ0FuYWx5c2UgZHUgYnVkZ2V0Li4uJywgJ1JlY2hlcmNoZSBkZXMgbWVpbGxldXJlcyBvZmZyZXMuLi4nLCAnT3B0aW1pc2F0aW9uIGR1IGRyZXNzaW5nLi4uJ10ubWFwKCh0ZXh0LCBpKSA9PlxuICAgICAgICAgIDxtb3Rpb24uZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvV2FyZHJvYmU6MTQzOjE0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCJcbiAgICAgICAgICBrZXk9e3RleHR9XG4gICAgICAgICAgaW5pdGlhbD17eyBvcGFjaXR5OiAwLCB4OiAtMjAgfX1cbiAgICAgICAgICBhbmltYXRlPXt7IG9wYWNpdHk6IDEsIHg6IDAgfX1cbiAgICAgICAgICB0cmFuc2l0aW9uPXt7IGRlbGF5OiBpICogMS41IH19XG4gICAgICAgICAgY2xhc3NOYW1lPVwiZmxleCBpdGVtcy1jZW50ZXIgZ2FwLTMgdGV4dC1zbSB0ZXh0LW11dGVkLWZvcmVncm91bmRcIiBkYXRhLWFyci1pbmRleD17aX0+XG4gICAgICAgICAgICBcbiAgICAgICAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvV2FyZHJvYmU6MTUwOjE2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInctMiBoLTIgcm91bmRlZC1mdWxsIGJnLXByaW1hcnkgYW5pbWF0ZS1wdWxzZVwiIGRhdGEtYXJyLWluZGV4PXtpfSAvPlxuICAgICAgICAgICAgICAgIHt0ZXh0fVxuICAgICAgICAgICAgICA8L21vdGlvbi5kaXY+XG4gICAgICAgICAgKX1cbiAgICAgICAgICA8L21vdGlvbi5kaXY+XG4gICAgICAgIH1cbiAgICAgIDwvQW5pbWF0ZVByZXNlbmNlPlxuXG4gICAgICA8QW5pbWF0ZVByZXNlbmNlIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvV2FyZHJvYmU6MTU4OjZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIj5cbiAgICAgICAge2dlbmVyYXRlZERyZXNzaW5nICYmXG4gICAgICAgIDxtb3Rpb24uZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvV2FyZHJvYmU6MTYwOjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCJcbiAgICAgICAgaW5pdGlhbD17eyBvcGFjaXR5OiAwLCB5OiAzMCB9fVxuICAgICAgICBhbmltYXRlPXt7IG9wYWNpdHk6IDEsIHk6IDAgfX1cbiAgICAgICAgY2xhc3NOYW1lPVwic3BhY2UteS01XCI+XG4gICAgICAgICAgXG4gICAgICAgICAgICB7LyogU3VtbWFyeSAqL31cbiAgICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9XYXJkcm9iZToxNjY6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJiZy1tdXRlZC81MCByb3VuZGVkLXhsIHAtNSBzcGFjZS15LTNcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1maWVsZD1cInRpcHNcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1pZD17Z2VuZXJhdGVkRHJlc3Npbmc/LmlkIHx8IGdlbmVyYXRlZERyZXNzaW5nPy5faWR9PlxuICAgICAgICAgICAgICA8aDIgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9XYXJkcm9iZToxNjc6MTRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJmb250LWRpc3BsYXkgZm9udC1ib2xkIHRleHQtbGdcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1maWVsZD1cImRyZXNzaW5nX25hbWVcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1pZD17Z2VuZXJhdGVkRHJlc3Npbmc/LmlkIHx8IGdlbmVyYXRlZERyZXNzaW5nPy5faWR9PntnZW5lcmF0ZWREcmVzc2luZy5kcmVzc2luZ19uYW1lfTwvaDI+XG4gICAgICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9XYXJkcm9iZToxNjg6MTRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJncmlkIGdyaWQtY29scy0zIGdhcC0zIHRleHQtY2VudGVyXCI+XG4gICAgICAgICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1dhcmRyb2JlOjE2OToxNlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiPlxuICAgICAgICAgICAgICAgICAgPHAgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9XYXJkcm9iZToxNzA6MThcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJ0ZXh0LTJ4bCBmb250LWJvbGQgdGV4dC1wcmltYXJ5XCI+e2dlbmVyYXRlZERyZXNzaW5nLnRvdGFsX3ByaWNlPy50b0ZpeGVkKDIpfSDigqw8L3A+XG4gICAgICAgICAgICAgICAgICA8cCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1dhcmRyb2JlOjE3MToxOFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ0ZXh0LXhzIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPlRvdGFsPC9wPlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9XYXJkcm9iZToxNzM6MTZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIj5cbiAgICAgICAgICAgICAgICAgIDxwIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvV2FyZHJvYmU6MTc0OjE4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwidGV4dC0yeGwgZm9udC1ib2xkXCI+e2dlbmVyYXRlZERyZXNzaW5nLml0ZW1zPy5sZW5ndGh9PC9wPlxuICAgICAgICAgICAgICAgICAgPHAgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9XYXJkcm9iZToxNzU6MThcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidGV4dC14cyB0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5BcnRpY2xlczwvcD5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvV2FyZHJvYmU6MTc3OjE2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCI+XG4gICAgICAgICAgICAgICAgICA8cCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1dhcmRyb2JlOjE3ODoxOFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cInRleHQtMnhsIGZvbnQtYm9sZCB0ZXh0LWFjY2VudFwiPntnZW5lcmF0ZWREcmVzc2luZy5jb21iaW5hdGlvbnNfY291bnQgfHwgJ+KAlCd9PC9wPlxuICAgICAgICAgICAgICAgICAgPHAgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9XYXJkcm9iZToxNzk6MThcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidGV4dC14cyB0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5Db21iaW5haXNvbnM8L3A+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICB7Z2VuZXJhdGVkRHJlc3NpbmcudGlwcyAmJlxuICAgICAgICAgICAgPHAgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9XYXJkcm9iZToxODM6MTZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJ0ZXh0LXNtIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWZpZWxkPVwidGlwc1wiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWlkPXtnZW5lcmF0ZWREcmVzc2luZz8uaWQgfHwgZ2VuZXJhdGVkRHJlc3Npbmc/Ll9pZH0+8J+SoSB7Z2VuZXJhdGVkRHJlc3NpbmcudGlwc308L3A+XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgey8qIEl0ZW1zIGJ5IGNhdGVnb3J5ICovfVxuICAgICAgICAgICAge09iamVjdC5lbnRyaWVzKGdyb3VwZWRJdGVtcykubWFwKChbY2F0ZWdvcnksIGl0ZW1zXSkgPT5cbiAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvV2FyZHJvYmU6MTg5OjE0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIga2V5PXtjYXRlZ29yeX0+XG4gICAgICAgICAgICAgICAgPGgzIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvV2FyZHJvYmU6MTkwOjE2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZm9udC1zZW1pYm9sZCB0ZXh0LXNtIHRleHQtbXV0ZWQtZm9yZWdyb3VuZCBtYi0yIHVwcGVyY2FzZSB0cmFja2luZy13aWRlXCIgZGF0YS1jb2xsZWN0aW9uLWl0ZW0tZmllbGQ9XCJjYXRlZ29yeVwiPntjYXRlZ29yeX08L2gzPlxuICAgICAgICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9XYXJkcm9iZToxOTE6MTZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJncmlkIGdyaWQtY29scy0xIHNtOmdyaWQtY29scy0yIGdhcC0zXCI+XG4gICAgICAgICAgICAgICAgICB7aXRlbXMubWFwKChpdGVtLCBpKSA9PlxuICAgICAgICAgICAgICA8bW90aW9uLmRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1dhcmRyb2JlOjE5MzoyMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGtleT17aX0gaW5pdGlhbD17eyBvcGFjaXR5OiAwLCB5OiAxMCB9fSBhbmltYXRlPXt7IG9wYWNpdHk6IDEsIHk6IDAgfX0gdHJhbnNpdGlvbj17eyBkZWxheTogaSAqIDAuMDUgfX0+XG4gICAgICAgICAgICAgICAgICAgICAgPEl0ZW1DYXJkIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvV2FyZHJvYmU6MTk0OjIyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgaXRlbT17aXRlbX0gLz5cbiAgICAgICAgICAgICAgICAgICAgPC9tb3Rpb24uZGl2PlxuICAgICAgICAgICAgICApfVxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICApfVxuXG4gICAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvV2FyZHJvYmU6MjAxOjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZmxleCBnYXAtMlwiPlxuICAgICAgICAgICAgICA8QnV0dG9uIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvV2FyZHJvYmU6MjAyOjE0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgb25DbGljaz17c2F2ZURyZXNzaW5nfSBjbGFzc05hbWU9XCJmbGV4LTFcIj5cbiAgICAgICAgICAgICAgICA8U2hvcHBpbmdCYWcgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9XYXJkcm9iZToyMDM6MTZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidy00IGgtNCBtci0xLjVcIiAvPlxuICAgICAgICAgICAgICAgIFNhdXZlZ2FyZGVyIGxlIGRyZXNzaW5nXG4gICAgICAgICAgICAgIDwvQnV0dG9uPlxuICAgICAgICAgICAgICA8QnV0dG9uIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvV2FyZHJvYmU6MjA2OjE0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgdmFyaWFudD1cIm91dGxpbmVcIiBvbkNsaWNrPXtnZW5lcmF0ZURyZXNzaW5nfT5cbiAgICAgICAgICAgICAgICBSZWfDqW7DqXJlclxuICAgICAgICAgICAgICA8L0J1dHRvbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvbW90aW9uLmRpdj5cbiAgICAgICAgfVxuICAgICAgPC9BbmltYXRlUHJlc2VuY2U+XG4gICAgPC9kaXY+KTtcblxufSJdLCJmaWxlIjoiL2FwcC9zcmMvcGFnZXMvV2FyZHJvYmUuanN4In0=