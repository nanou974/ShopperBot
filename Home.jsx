import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/pages/Home.jsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=d6934225"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("/app/src/pages/Home.jsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
var _s = $RefreshSig$();
import __vite__cjsImport3_react from "/node_modules/.vite/deps/react.js?v=d6934225"; const useState = __vite__cjsImport3_react["useState"];
import { base44 } from "/src/api/base44Client.js";
import { useQuery, useQueryClient } from "/node_modules/.vite/deps/@tanstack_react-query.js?v=5455be95";
import { Button } from "/src/components/ui/button.jsx";
import { Card } from "/src/components/ui/card.jsx";
import { Sparkles, Loader2, RefreshCw, ShoppingBag, Shirt, Package, RefreshCcw } from "/node_modules/.vite/deps/lucide-react.js?v=56e2d6cc";
import { motion, AnimatePresence } from "/node_modules/.vite/deps/framer-motion.js?v=d6934225";
import BudgetSelector from "/src/components/outfit/BudgetSelector.jsx";
import BudgetSummary from "/src/components/outfit/BudgetSummary.jsx";
import ItemCard from "/src/components/outfit/ItemCard.jsx";
import ArticlesSelector from "/src/components/outfit/ArticlesSelector.jsx";
import CategoryFilter from "/src/components/outfit/CategoryFilter.jsx";
import InlineProfile from "/src/components/profile/InlineProfile.jsx";
import { cn } from "/src/lib/utils.js";
import { toast } from "/node_modules/.vite/deps/sonner.js?v=d42aae2e";
import { useKidsMode } from "/src/lib/KidsModeContext.jsx";
const DEFAULT_CATEGORY_SELECTION = { haut: true, couche_intermediaire: true, bas: true, chaussures: true };
const DEFAULT_ARTICLES_SELECTION = { haut: 0, couche_intermediaire: 0, bas: 0, chaussures: 0 };
export default function Home() {
  _s();
  const [budget, setBudget] = useState("");
  const [mode, setMode] = useState("outfit");
  const [categoryFilter, setCategoryFilter] = useState(DEFAULT_CATEGORY_SELECTION);
  const [articlesSelection, setArticlesSelection] = useState(DEFAULT_ARTICLES_SELECTION);
  const [generatedOutfit, setGeneratedOutfit] = useState(null);
  const [outfitPreviewUrl, setOutfitPreviewUrl] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [replacingIndex, setReplacingIndex] = useState(null);
  const queryClient = useQueryClient();
  const { kidsMode } = useKidsMode();
  const { data: profiles, isLoading: profileLoading } = useQuery({
    queryKey: ["userProfile"],
    queryFn: () => base44.entities.UserProfile.list(),
    initialData: []
  });
  const profile = profiles?.[0];
  const saveProfile = async (data) => {
    if (profile) {
      await base44.entities.UserProfile.update(profile.id, data);
    } else {
      await base44.entities.UserProfile.create(data);
    }
    queryClient.invalidateQueries({ queryKey: ["userProfile"] });
  };
  const buildProfileInfo = (p) => `Profil utilisateur :
- Genre : ${p.gender}
- Taille haut : ${p.size_top}
- Taille bas : ${p.size_bottom}
- Pointure : ${p.shoe_size}
- Hauts préférés : ${p.preferred_tops?.join(", ") || "Tous"}
- Couches intermédiaires : ${p.preferred_mid_layers?.join(", ") || "Toutes"}
- Bas préférés : ${p.preferred_bottoms?.join(", ") || "Tous"}
- Chaussures préférées : ${p.preferred_shoes?.join(", ") || "Toutes"}
- Couleurs favorites : ${p.favorite_colors?.join(", ") || "Toutes"}
- Couleurs à éviter : ${p.avoided_colors?.join(", ") || "Aucune"}
- Marques favorites : ${p.favorite_brands?.join(", ") || "Aucune"}
- Marques à éviter : ${p.avoided_brands?.join(", ") || "Aucune"}
- Style : ${p.style?.join(", ") || "Décontracté"}`;
  const buildLink = (shop, query) => `https://www.google.com/search?tbm=shop&q=${encodeURIComponent(query + " " + shop)}`;
  const getShops = () => kidsMode ? ["Kiabi", "Orchestra", "Vertbaudet", "Zara Kids", "H&M Kids", "Decathlon Kids", "La Redoute Enfant"] : ["Kiabi", "Gémo", "Jules", "Primark", "C&A", "H&M", "Decathlon", "La Halle", "Celio", "La Redoute"];
  const generateOutfit = async () => {
    if (!profile || !budget) return;
    setIsGenerating(true);
    setGeneratedOutfit(null);
    setOutfitPreviewUrl(null);
    const shops = getShops();
    const kidsContext = kidsMode ? `Il s'agit de vêtements ENFANTS (${profile.gender}, environ 6-10 ans). Adapte les tailles et les boutiques en conséquence.` : "";
    const selectedCategories = Object.entries(categoryFilter).filter(([, v]) => v).map(([k]) => k);
    const modeInstructions = {
      outfit: `Génère une tenue complète et cohérente pour un budget maximum de ${budget}€.
Inclus UNIQUEMENT ces catégories : ${selectedCategories.join(", ")}.
Assure-toi que la tenue est cohérente en style et en couleurs.`,
      dressing: `Génère un dressing complet optimisé pour un budget maximum de ${budget}€.
Inclus UNIQUEMENT ces catégories : ${selectedCategories.join(", ")}.
Propose le plus grand nombre d'articles possible (minimum 6) pour constituer une garde-robe variée.
N'inclus AUCUN accessoire (pas de ceinture, chapeau, sac, bijou, montre, etc.).`,
      articles: (() => {
        const parts = [];
        if (articlesSelection.haut > 0) parts.push(`${articlesSelection.haut} haut(s)`);
        if (articlesSelection.couche_intermediaire > 0) parts.push(`${articlesSelection.couche_intermediaire} couche(s) intermédiaire(s) (sweat/pull/veste)`);
        if (articlesSelection.bas > 0) parts.push(`${articlesSelection.bas} bas`);
        if (articlesSelection.chaussures > 0) parts.push(`${articlesSelection.chaussures} paire(s) de chaussures`);
        return `Génère exactement : ${parts.join(", ")} — pour un budget total maximum de ${budget}€.
Respecte scrupuleusement ces quantités par catégorie.`;
      })()
    };
    const prompt = `Tu es un personal shopper expert en mode à petit budget en France.
${kidsMode ? kidsContext + "\n" : ""}${modeInstructions[mode]}

${buildProfileInfo(profile)}

RÈGLES :
- Utilise UNIQUEMENT ces boutiques : ${shops.join(", ")}
- Donne des prix RÉALISTES pour ces enseignes françaises.
- Le total doit être STRICTEMENT inférieur ou égal à ${budget}€.
- Pour "search_query" : mots-clés de recherche concis pour trouver l'article (ex: "jean slim homme bleu 32").
- Pour "image_prompt" : description visuelle détaillée pour illustration (ex: "jean slim homme bleu foncé, coupe moderne, vue de face sur fond blanc, style catalogue mode").`;
    const result = await base44.integrations.Core.InvokeLLM({
      prompt,
      response_json_schema: {
        type: "object",
        properties: {
          outfit_name: { type: "string" },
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
                search_query: { type: "string" },
                image_prompt: { type: "string" },
                color: { type: "string" },
                size: { type: "string" }
              }
            }
          },
          total_price: { type: "number" },
          style_notes: { type: "string" }
        }
      }
    });
    const itemsWithLinks = await Promise.all(
      (result.items || []).map(async (item) => {
        const link = buildLink(item.shop, item.search_query || item.name);
        let image_url = "";
        if (item.image_prompt) {
          const imgResult = await base44.integrations.Core.GenerateImage({ prompt: item.image_prompt });
          image_url = imgResult.url || "";
        }
        return { ...item, link, image_url };
      })
    );
    const outfitData = { ...result, items: itemsWithLinks };
    setGeneratedOutfit(outfitData);
    if (mode === "outfit") {
      const previewPrompt = `Illustration de mode, style catalogue, fond blanc épuré. Tenue complète portée par un mannequin : ${itemsWithLinks.map((i) => i.name + (i.color ? " " + i.color : "")).join(", ")}. Style ${profile.style?.join(", ") || "décontracté"}, rendu réaliste et élégant.`;
      const previewResult = await base44.integrations.Core.GenerateImage({ prompt: previewPrompt });
      setOutfitPreviewUrl(previewResult.url || null);
    }
    setIsGenerating(false);
  };
  const replaceItem = async (index) => {
    if (!profile || !generatedOutfit) return;
    setReplacingIndex(index);
    const item = generatedOutfit.items[index];
    const shops = getShops();
    const prompt = `Tu es un personal shopper. Propose UN SEUL article alternatif pour remplacer : "${item.name}" (${item.category}, environ ${item.price}€, boutique ${item.shop}).
Le nouvel article doit être différent du précédent mais dans la même catégorie, avec un prix similaire (maximum ${Math.round(item.price * 1.2)}€).
Boutiques disponibles : ${shops.join(", ")}.
${buildProfileInfo(profile)}`;
    const result = await base44.integrations.Core.InvokeLLM({
      prompt,
      response_json_schema: {
        type: "object",
        properties: {
          category: { type: "string" },
          name: { type: "string" },
          brand: { type: "string" },
          price: { type: "number" },
          shop: { type: "string" },
          search_query: { type: "string" },
          image_prompt: { type: "string" },
          color: { type: "string" },
          size: { type: "string" }
        }
      }
    });
    const link = buildLink(result.shop, result.search_query || result.name);
    let image_url = "";
    if (result.image_prompt) {
      const imgResult = await base44.integrations.Core.GenerateImage({ prompt: result.image_prompt });
      image_url = imgResult.url || "";
    }
    const newItems = [...generatedOutfit.items];
    newItems[index] = { ...result, link, image_url };
    const newTotal = newItems.reduce((s, i) => s + (i.price || 0), 0);
    setGeneratedOutfit({ ...generatedOutfit, items: newItems, total_price: Math.round(newTotal * 100) / 100 });
    setReplacingIndex(null);
  };
  const saveOutfit = async () => {
    if (!generatedOutfit) return;
    await base44.entities.Outfit.create({
      name: generatedOutfit.outfit_name || "Tenue générée",
      budget: Number(budget),
      total_price: generatedOutfit.total_price,
      items: generatedOutfit.items,
      type: mode === "dressing" ? "dressing" : "outfit",
      status: "saved"
    });
    toast.success("Tenue sauvegardée !");
    queryClient.invalidateQueries({ queryKey: ["outfits"] });
  };
  const canGenerate = profile && budget && (mode !== "articles" || Object.values(articlesSelection).some((v) => v > 0)) && (mode === "articles" || Object.values(categoryFilter).some((v) => v));
  if (profileLoading) {
    return /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Home:236:6", "data-dynamic-content": "false", className: "flex items-center justify-center min-h-[60vh]", children: /* @__PURE__ */ jsxDEV(Loader2, { "data-source-location": "pages/Home:237:8", "data-dynamic-content": "false", className: "w-6 h-6 animate-spin text-primary" }, void 0, false, {
      fileName: "/app/src/pages/Home.jsx",
      lineNumber: 256,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/src/pages/Home.jsx",
      lineNumber: 255,
      columnNumber: 7
    }, this);
  }
  return /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Home:243:4", "data-dynamic-content": "true", className: "max-w-3xl mx-auto px-4 py-6 space-y-4", children: [
    /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Home:245:6", "data-dynamic-content": "true", className: "space-y-0.5", children: [
      /* @__PURE__ */ jsxDEV("h1", { "data-source-location": "pages/Home:246:8", "data-dynamic-content": "true", className: "font-display font-bold text-2xl md:text-3xl", children: [
        "ShopperBot",
        kidsMode && /* @__PURE__ */ jsxDEV("span", { "data-source-location": "pages/Home:247:33", "data-dynamic-content": "false", className: "text-pink-400 ml-2", children: "Kids" }, void 0, false, {
          fileName: "/app/src/pages/Home.jsx",
          lineNumber: 266,
          columnNumber: 34
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/pages/Home.jsx",
        lineNumber: 265,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("p", { "data-source-location": "pages/Home:249:8", "data-dynamic-content": "true", className: "text-muted-foreground text-sm", children: kidsMode ? "Mode enfants activé — articles adaptés pour vos petits" : "Entrez votre budget, ShopperBot s'occupe du reste" }, void 0, false, {
        fileName: "/app/src/pages/Home.jsx",
        lineNumber: 268,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/src/pages/Home.jsx",
      lineNumber: 264,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(InlineProfile, { "data-source-location": "pages/Home:255:6", "data-dynamic-content": "true", profile, onSave: saveProfile }, void 0, false, {
      fileName: "/app/src/pages/Home.jsx",
      lineNumber: 274,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(Card, { "data-source-location": "pages/Home:258:6", "data-dynamic-content": "true", className: "p-4 border-border/50 space-y-3", children: [
      /* @__PURE__ */ jsxDEV("p", { "data-source-location": "pages/Home:259:8", "data-dynamic-content": "false", className: "text-sm font-semibold", children: "Que souhaitez-vous générer ?" }, void 0, false, {
        fileName: "/app/src/pages/Home.jsx",
        lineNumber: 278,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Home:260:8", "data-dynamic-content": "true", className: "grid grid-cols-3 gap-2", children: [
        { value: "outfit", label: "Tenue", desc: "Articles coordonnés", icon: Shirt },
        { value: "dressing", label: "Dressing", desc: "Garde-robe complète", icon: ShoppingBag },
        { value: "articles", label: "Articles", desc: "Pièces au choix", icon: Package }
      ].map(
        ({ value: v, label, desc, icon: Icon, id }) => /* @__PURE__ */ jsxDEV(
          "button",
          {
            "data-source-location": "pages/Home:266:12",
            "data-dynamic-content": "true",
            type: "button",
            onClick: () => setMode(v),
            className: cn(
              "flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all text-center",
              mode === v ? "border-primary bg-primary/5 text-primary" : "border-border bg-background text-foreground hover:border-primary/40"
            ),
            children: [
              /* @__PURE__ */ jsxDEV(Icon, { "data-source-location": "pages/Home:277:14", "data-dynamic-content": "false", className: "w-5 h-5" }, void 0, false, {
                fileName: "/app/src/pages/Home.jsx",
                lineNumber: 296,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { "data-source-location": "pages/Home:278:14", "data-dynamic-content": "true", className: "text-xs font-semibold leading-tight", "data-collection-item-field": "label", "data-collection-item-id": id, children: label }, void 0, false, {
                fileName: "/app/src/pages/Home.jsx",
                lineNumber: 297,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { "data-source-location": "pages/Home:279:14", "data-dynamic-content": "true", className: "text-[10px] text-muted-foreground leading-tight", "data-collection-item-field": "desc", "data-collection-item-id": id, children: desc }, void 0, false, {
                fileName: "/app/src/pages/Home.jsx",
                lineNumber: 298,
                columnNumber: 15
              }, this)
            ]
          },
          v,
          true,
          {
            fileName: "/app/src/pages/Home.jsx",
            lineNumber: 285,
            columnNumber: 11
          },
          this
        )
      ) }, void 0, false, {
        fileName: "/app/src/pages/Home.jsx",
        lineNumber: 279,
        columnNumber: 9
      }, this),
      mode !== "articles" && /* @__PURE__ */ jsxDEV(CategoryFilter, { "data-source-location": "pages/Home:286:10", "data-dynamic-content": "true", selection: categoryFilter, onChange: setCategoryFilter, mode }, void 0, false, {
        fileName: "/app/src/pages/Home.jsx",
        lineNumber: 305,
        columnNumber: 9
      }, this),
      mode === "articles" && /* @__PURE__ */ jsxDEV(ArticlesSelector, { "data-source-location": "pages/Home:291:10", "data-dynamic-content": "true", selection: articlesSelection, onChange: setArticlesSelection }, void 0, false, {
        fileName: "/app/src/pages/Home.jsx",
        lineNumber: 310,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/src/pages/Home.jsx",
      lineNumber: 277,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(Card, { "data-source-location": "pages/Home:296:6", "data-dynamic-content": "true", className: "p-4 border-border/50", children: /* @__PURE__ */ jsxDEV(BudgetSelector, { "data-source-location": "pages/Home:297:8", "data-dynamic-content": "true", value: budget, onChange: setBudget }, void 0, false, {
      fileName: "/app/src/pages/Home.jsx",
      lineNumber: 316,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/src/pages/Home.jsx",
      lineNumber: 315,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(
      Button,
      {
        "data-source-location": "pages/Home:301:6",
        "data-dynamic-content": "true",
        className: "w-full h-14 text-base font-semibold rounded-xl bg-primary hover:bg-primary/90",
        onClick: generateOutfit,
        disabled: isGenerating || !canGenerate,
        children: isGenerating ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
          /* @__PURE__ */ jsxDEV(Loader2, { "data-source-location": "pages/Home:307:12", "data-dynamic-content": "false", className: "w-5 h-5 mr-2 animate-spin" }, void 0, false, {
            fileName: "/app/src/pages/Home.jsx",
            lineNumber: 326,
            columnNumber: 11
          }, this),
          "Génération en cours..."
        ] }, void 0, true, {
          fileName: "/app/src/pages/Home.jsx",
          lineNumber: 326,
          columnNumber: 9
        }, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
          /* @__PURE__ */ jsxDEV(Sparkles, { "data-source-location": "pages/Home:309:12", "data-dynamic-content": "false", className: "w-5 h-5 mr-2" }, void 0, false, {
            fileName: "/app/src/pages/Home.jsx",
            lineNumber: 328,
            columnNumber: 11
          }, this),
          { outfit: `Générer une tenue pour ${budget || "?"} €`, dressing: `Générer un dressing pour ${budget || "?"} €`, articles: `Trouver des articles pour ${budget || "?"} €` }[mode]
        ] }, void 0, true, {
          fileName: "/app/src/pages/Home.jsx",
          lineNumber: 328,
          columnNumber: 9
        }, this)
      },
      void 0,
      false,
      {
        fileName: "/app/src/pages/Home.jsx",
        lineNumber: 320,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ jsxDEV(AnimatePresence, { "data-source-location": "pages/Home:316:6", "data-dynamic-content": "true", children: isGenerating && /* @__PURE__ */ jsxDEV(motion.div, { "data-source-location": "pages/Home:318:10", "data-dynamic-content": "true", initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, className: "space-y-2", children: ["Sélection des articles...", "Construction des liens...", "Génération des visuels...", mode === "outfit" ? "Création de l'aperçu tenue..." : null].filter(Boolean).map(
      (text, i) => /* @__PURE__ */ jsxDEV(
        motion.div,
        {
          "data-source-location": "pages/Home:322:16",
          "data-dynamic-content": "true",
          initial: { opacity: 0, x: -10 },
          animate: { opacity: 1, x: 0 },
          transition: { delay: i * 1.8 },
          className: "flex items-center gap-2 text-sm text-muted-foreground",
          "data-collection-item-field": "text",
          children: [
            /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Home:324:18", "data-dynamic-content": "false", className: "w-1.5 h-1.5 rounded-full bg-primary animate-pulse" }, void 0, false, {
              fileName: "/app/src/pages/Home.jsx",
              lineNumber: 343,
              columnNumber: 19
            }, this),
            text
          ]
        },
        text,
        true,
        {
          fileName: "/app/src/pages/Home.jsx",
          lineNumber: 341,
          columnNumber: 11
        },
        this
      )
    ) }, void 0, false, {
      fileName: "/app/src/pages/Home.jsx",
      lineNumber: 337,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/src/pages/Home.jsx",
      lineNumber: 335,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(AnimatePresence, { "data-source-location": "pages/Home:333:6", "data-dynamic-content": "true", children: generatedOutfit && /* @__PURE__ */ jsxDEV(motion.div, { "data-source-location": "pages/Home:335:10", "data-dynamic-content": "true", initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, className: "space-y-4", "data-collection-item-field": "style_notes", "data-collection-item-id": generatedOutfit?.id || generatedOutfit?._id, children: [
      /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Home:336:12", "data-dynamic-content": "true", className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxDEV("h2", { "data-source-location": "pages/Home:337:14", "data-dynamic-content": "true", className: "font-display font-bold text-lg", "data-collection-item-field": "outfit_name", "data-collection-item-id": generatedOutfit?.id || generatedOutfit?._id, children: generatedOutfit.outfit_name }, void 0, false, {
          fileName: "/app/src/pages/Home.jsx",
          lineNumber: 356,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV(Button, { "data-source-location": "pages/Home:338:14", "data-dynamic-content": "true", variant: "outline", size: "sm", onClick: generateOutfit, className: "gap-1.5 shrink-0", children: [
          /* @__PURE__ */ jsxDEV(RefreshCw, { "data-source-location": "pages/Home:339:16", "data-dynamic-content": "false", className: "w-3.5 h-3.5" }, void 0, false, {
            fileName: "/app/src/pages/Home.jsx",
            lineNumber: 358,
            columnNumber: 17
          }, this),
          " Regénérer"
        ] }, void 0, true, {
          fileName: "/app/src/pages/Home.jsx",
          lineNumber: 357,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/pages/Home.jsx",
        lineNumber: 355,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV(BudgetSummary, { "data-source-location": "pages/Home:343:12", "data-dynamic-content": "true", total: generatedOutfit.total_price, budget: Number(budget) }, void 0, false, {
        fileName: "/app/src/pages/Home.jsx",
        lineNumber: 362,
        columnNumber: 13
      }, this),
      generatedOutfit.style_notes && /* @__PURE__ */ jsxDEV("p", { "data-source-location": "pages/Home:346:14", "data-dynamic-content": "true", className: "text-sm text-muted-foreground bg-muted/50 rounded-lg p-3", "data-collection-item-field": "style_notes", "data-collection-item-id": generatedOutfit?.id || generatedOutfit?._id, children: [
        "💡 ",
        generatedOutfit.style_notes
      ] }, void 0, true, {
        fileName: "/app/src/pages/Home.jsx",
        lineNumber: 365,
        columnNumber: 11
      }, this),
      mode === "outfit" && outfitPreviewUrl && /* @__PURE__ */ jsxDEV(motion.div, { "data-source-location": "pages/Home:353:14", "data-dynamic-content": "true", initial: { opacity: 0, scale: 0.97 }, animate: { opacity: 1, scale: 1 }, className: "rounded-xl overflow-hidden border border-border/50 bg-muted/20", children: [
        /* @__PURE__ */ jsxDEV("img", { "data-source-location": "pages/Home:354:16", "data-dynamic-content": "true", src: outfitPreviewUrl, alt: "Aperçu de la tenue", className: "w-full object-cover max-h-80" }, void 0, false, {
          fileName: "/app/src/pages/Home.jsx",
          lineNumber: 373,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("p", { "data-source-location": "pages/Home:355:16", "data-dynamic-content": "false", className: "text-xs text-center text-muted-foreground py-2", children: "Aperçu visuel de la tenue" }, void 0, false, {
          fileName: "/app/src/pages/Home.jsx",
          lineNumber: 374,
          columnNumber: 17
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/pages/Home.jsx",
        lineNumber: 372,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Home:359:12", "data-dynamic-content": "true", className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: generatedOutfit.items?.map(
        (item, i) => /* @__PURE__ */ jsxDEV(motion.div, { "data-source-location": "pages/Home:361:16", "data-dynamic-content": "true", initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { delay: i * 0.08 }, className: "relative", "data-collection-item-id": item?.["data-collection-item-id"], children: [
          replacingIndex === i && /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Home:363:20", "data-dynamic-content": "false", className: "absolute inset-0 z-10 bg-background/80 rounded-xl flex items-center justify-center", children: /* @__PURE__ */ jsxDEV(Loader2, { "data-source-location": "pages/Home:364:22", "data-dynamic-content": "false", className: "w-6 h-6 animate-spin text-primary" }, void 0, false, {
            fileName: "/app/src/pages/Home.jsx",
            lineNumber: 383,
            columnNumber: 23
          }, this) }, void 0, false, {
            fileName: "/app/src/pages/Home.jsx",
            lineNumber: 382,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(ItemCard, { "data-source-location": "pages/Home:367:18", "data-dynamic-content": "true", item }, void 0, false, {
            fileName: "/app/src/pages/Home.jsx",
            lineNumber: 386,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV(
            Button,
            {
              "data-source-location": "pages/Home:368:18",
              "data-dynamic-content": "true",
              variant: "ghost",
              size: "sm",
              className: "w-full mt-1 h-7 text-xs text-muted-foreground hover:text-primary gap-1",
              onClick: () => replaceItem(i),
              disabled: replacingIndex !== null,
              children: [
                /* @__PURE__ */ jsxDEV(RefreshCcw, { "data-source-location": "pages/Home:375:20", "data-dynamic-content": "false", className: "w-3 h-3" }, void 0, false, {
                  fileName: "/app/src/pages/Home.jsx",
                  lineNumber: 394,
                  columnNumber: 21
                }, this),
                " Changer cet article"
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/src/pages/Home.jsx",
              lineNumber: 387,
              columnNumber: 19
            },
            this
          )
        ] }, i, true, {
          fileName: "/app/src/pages/Home.jsx",
          lineNumber: 380,
          columnNumber: 13
        }, this)
      ) }, void 0, false, {
        fileName: "/app/src/pages/Home.jsx",
        lineNumber: 378,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV(Button, { "data-source-location": "pages/Home:381:12", "data-dynamic-content": "true", onClick: saveOutfit, className: "w-full", children: [
        /* @__PURE__ */ jsxDEV(ShoppingBag, { "data-source-location": "pages/Home:382:14", "data-dynamic-content": "false", className: "w-4 h-4 mr-1.5" }, void 0, false, {
          fileName: "/app/src/pages/Home.jsx",
          lineNumber: 401,
          columnNumber: 15
        }, this),
        " Sauvegarder la tenue"
      ] }, void 0, true, {
        fileName: "/app/src/pages/Home.jsx",
        lineNumber: 400,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/src/pages/Home.jsx",
      lineNumber: 354,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/src/pages/Home.jsx",
      lineNumber: 352,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/src/pages/Home.jsx",
    lineNumber: 262,
    columnNumber: 5
  }, this);
}
_s(Home, "o18sddnk3Hw8hNZJz6ml84MobYI=", false, function() {
  return [useQueryClient, useKidsMode, useQuery];
});
_c = Home;
var _c;
$RefreshReg$(_c, "Home");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/app/src/pages/Home.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/app/src/pages/Home.jsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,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LFVBQU8sd0JBQXFCLHFCQUFvQix3QkFBcUIsUUFBTyxTQUFTVSxZQUFZLFdBQVUsVUFDMUc7QUFBQSwrQkFBQyxlQUFZLHdCQUFxQixxQkFBb0Isd0JBQXFCLFNBQVEsV0FBVSxvQkFBN0Y7QUFBQTtBQUFBO0FBQUE7QUFBQSxlQUE2RztBQUFBLFFBQUc7QUFBQSxXQURsSDtBQUFBO0FBQUE7QUFBQTtBQUFBLGFBRUE7QUFBQSxTQWhESjtBQUFBO0FBQUE7QUFBQTtBQUFBLFdBaURFLEtBbkRKO0FBQUE7QUFBQTtBQUFBO0FBQUEsV0FxREE7QUFBQSxPQS9JRjtBQUFBO0FBQUE7QUFBQTtBQUFBLFNBZ0pBO0FBRUo7QUFBQ2pILEdBaFh1QkQsTUFBSTtBQUFBLFVBU04zQixnQkFDQ29CLGFBRWlDckIsUUFBUTtBQUFBO0FBQUEsS0FaeEM0QjtBQUFJLElBQUF1STtBQUFBLGFBQUFBLElBQUEiLCJuYW1lcyI6WyJ1c2VTdGF0ZSIsImJhc2U0NCIsInVzZVF1ZXJ5IiwidXNlUXVlcnlDbGllbnQiLCJCdXR0b24iLCJDYXJkIiwiU3BhcmtsZXMiLCJMb2FkZXIyIiwiUmVmcmVzaEN3IiwiU2hvcHBpbmdCYWciLCJTaGlydCIsIlBhY2thZ2UiLCJSZWZyZXNoQ2N3IiwibW90aW9uIiwiQW5pbWF0ZVByZXNlbmNlIiwiQnVkZ2V0U2VsZWN0b3IiLCJCdWRnZXRTdW1tYXJ5IiwiSXRlbUNhcmQiLCJBcnRpY2xlc1NlbGVjdG9yIiwiQ2F0ZWdvcnlGaWx0ZXIiLCJJbmxpbmVQcm9maWxlIiwiY24iLCJ0b2FzdCIsInVzZUtpZHNNb2RlIiwiREVGQVVMVF9DQVRFR09SWV9TRUxFQ1RJT04iLCJoYXV0IiwiY291Y2hlX2ludGVybWVkaWFpcmUiLCJiYXMiLCJjaGF1c3N1cmVzIiwiREVGQVVMVF9BUlRJQ0xFU19TRUxFQ1RJT04iLCJIb21lIiwiX3MiLCJidWRnZXQiLCJzZXRCdWRnZXQiLCJtb2RlIiwic2V0TW9kZSIsImNhdGVnb3J5RmlsdGVyIiwic2V0Q2F0ZWdvcnlGaWx0ZXIiLCJhcnRpY2xlc1NlbGVjdGlvbiIsInNldEFydGljbGVzU2VsZWN0aW9uIiwiZ2VuZXJhdGVkT3V0Zml0Iiwic2V0R2VuZXJhdGVkT3V0Zml0Iiwib3V0Zml0UHJldmlld1VybCIsInNldE91dGZpdFByZXZpZXdVcmwiLCJpc0dlbmVyYXRpbmciLCJzZXRJc0dlbmVyYXRpbmciLCJyZXBsYWNpbmdJbmRleCIsInNldFJlcGxhY2luZ0luZGV4IiwicXVlcnlDbGllbnQiLCJraWRzTW9kZSIsImRhdGEiLCJwcm9maWxlcyIsImlzTG9hZGluZyIsInByb2ZpbGVMb2FkaW5nIiwicXVlcnlLZXkiLCJxdWVyeUZuIiwiZW50aXRpZXMiLCJVc2VyUHJvZmlsZSIsImxpc3QiLCJpbml0aWFsRGF0YSIsInByb2ZpbGUiLCJzYXZlUHJvZmlsZSIsInVwZGF0ZSIsImlkIiwiY3JlYXRlIiwiaW52YWxpZGF0ZVF1ZXJpZXMiLCJidWlsZFByb2ZpbGVJbmZvIiwicCIsImdlbmRlciIsInNpemVfdG9wIiwic2l6ZV9ib3R0b20iLCJzaG9lX3NpemUiLCJwcmVmZXJyZWRfdG9wcyIsImpvaW4iLCJwcmVmZXJyZWRfbWlkX2xheWVycyIsInByZWZlcnJlZF9ib3R0b21zIiwicHJlZmVycmVkX3Nob2VzIiwiZmF2b3JpdGVfY29sb3JzIiwiYXZvaWRlZF9jb2xvcnMiLCJmYXZvcml0ZV9icmFuZHMiLCJhdm9pZGVkX2JyYW5kcyIsInN0eWxlIiwiYnVpbGRMaW5rIiwic2hvcCIsInF1ZXJ5IiwiZW5jb2RlVVJJQ29tcG9uZW50IiwiZ2V0U2hvcHMiLCJnZW5lcmF0ZU91dGZpdCIsInNob3BzIiwia2lkc0NvbnRleHQiLCJzZWxlY3RlZENhdGVnb3JpZXMiLCJPYmplY3QiLCJlbnRyaWVzIiwiZmlsdGVyIiwidiIsIm1hcCIsImsiLCJtb2RlSW5zdHJ1Y3Rpb25zIiwib3V0Zml0IiwiZHJlc3NpbmciLCJhcnRpY2xlcyIsInBhcnRzIiwicHVzaCIsInByb21wdCIsInJlc3VsdCIsImludGVncmF0aW9ucyIsIkNvcmUiLCJJbnZva2VMTE0iLCJyZXNwb25zZV9qc29uX3NjaGVtYSIsInR5cGUiLCJwcm9wZXJ0aWVzIiwib3V0Zml0X25hbWUiLCJpdGVtcyIsImNhdGVnb3J5IiwibmFtZSIsImJyYW5kIiwicHJpY2UiLCJzZWFyY2hfcXVlcnkiLCJpbWFnZV9wcm9tcHQiLCJjb2xvciIsInNpemUiLCJ0b3RhbF9wcmljZSIsInN0eWxlX25vdGVzIiwiaXRlbXNXaXRoTGlua3MiLCJQcm9taXNlIiwiYWxsIiwiaXRlbSIsImxpbmsiLCJpbWFnZV91cmwiLCJpbWdSZXN1bHQiLCJHZW5lcmF0ZUltYWdlIiwidXJsIiwib3V0Zml0RGF0YSIsInByZXZpZXdQcm9tcHQiLCJpIiwicHJldmlld1Jlc3VsdCIsInJlcGxhY2VJdGVtIiwiaW5kZXgiLCJNYXRoIiwicm91bmQiLCJuZXdJdGVtcyIsIm5ld1RvdGFsIiwicmVkdWNlIiwicyIsInNhdmVPdXRmaXQiLCJPdXRmaXQiLCJOdW1iZXIiLCJzdGF0dXMiLCJzdWNjZXNzIiwiY2FuR2VuZXJhdGUiLCJ2YWx1ZXMiLCJzb21lIiwidmFsdWUiLCJsYWJlbCIsImRlc2MiLCJpY29uIiwiSWNvbiIsIm9wYWNpdHkiLCJCb29sZWFuIiwidGV4dCIsIngiLCJkZWxheSIsInkiLCJfaWQiLCJzY2FsZSIsIl9jIl0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VzIjpbIkhvbWUuanN4Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IHVzZVN0YXRlIH0gZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgYmFzZTQ0IH0gZnJvbSAnQC9hcGkvYmFzZTQ0Q2xpZW50JztcbmltcG9ydCB7IHVzZVF1ZXJ5LCB1c2VRdWVyeUNsaWVudCB9IGZyb20gJ0B0YW5zdGFjay9yZWFjdC1xdWVyeSc7XG5pbXBvcnQgeyBCdXR0b24gfSBmcm9tICdAL2NvbXBvbmVudHMvdWkvYnV0dG9uJztcbmltcG9ydCB7IENhcmQgfSBmcm9tICdAL2NvbXBvbmVudHMvdWkvY2FyZCc7XG5pbXBvcnQgeyBTcGFya2xlcywgTG9hZGVyMiwgUmVmcmVzaEN3LCBTaG9wcGluZ0JhZywgU2hpcnQsIFBhY2thZ2UsIFJlZnJlc2hDY3cgfSBmcm9tICdsdWNpZGUtcmVhY3QnO1xuaW1wb3J0IHsgbW90aW9uLCBBbmltYXRlUHJlc2VuY2UgfSBmcm9tICdmcmFtZXItbW90aW9uJztcbmltcG9ydCBCdWRnZXRTZWxlY3RvciBmcm9tICdAL2NvbXBvbmVudHMvb3V0Zml0L0J1ZGdldFNlbGVjdG9yJztcbmltcG9ydCBCdWRnZXRTdW1tYXJ5IGZyb20gJ0AvY29tcG9uZW50cy9vdXRmaXQvQnVkZ2V0U3VtbWFyeSc7XG5pbXBvcnQgSXRlbUNhcmQgZnJvbSAnQC9jb21wb25lbnRzL291dGZpdC9JdGVtQ2FyZCc7XG5pbXBvcnQgQXJ0aWNsZXNTZWxlY3RvciBmcm9tICdAL2NvbXBvbmVudHMvb3V0Zml0L0FydGljbGVzU2VsZWN0b3InO1xuaW1wb3J0IENhdGVnb3J5RmlsdGVyIGZyb20gJ0AvY29tcG9uZW50cy9vdXRmaXQvQ2F0ZWdvcnlGaWx0ZXInO1xuaW1wb3J0IElubGluZVByb2ZpbGUgZnJvbSAnQC9jb21wb25lbnRzL3Byb2ZpbGUvSW5saW5lUHJvZmlsZSc7XG5pbXBvcnQgeyBjbiB9IGZyb20gJ0AvbGliL3V0aWxzJztcbmltcG9ydCB7IHRvYXN0IH0gZnJvbSAnc29ubmVyJztcbmltcG9ydCB7IHVzZUtpZHNNb2RlIH0gZnJvbSAnQC9saWIvS2lkc01vZGVDb250ZXh0JztcblxuY29uc3QgREVGQVVMVF9DQVRFR09SWV9TRUxFQ1RJT04gPSB7IGhhdXQ6IHRydWUsIGNvdWNoZV9pbnRlcm1lZGlhaXJlOiB0cnVlLCBiYXM6IHRydWUsIGNoYXVzc3VyZXM6IHRydWUgfTtcbmNvbnN0IERFRkFVTFRfQVJUSUNMRVNfU0VMRUNUSU9OID0geyBoYXV0OiAwLCBjb3VjaGVfaW50ZXJtZWRpYWlyZTogMCwgYmFzOiAwLCBjaGF1c3N1cmVzOiAwIH07XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIEhvbWUoKSB7XG4gIGNvbnN0IFtidWRnZXQsIHNldEJ1ZGdldF0gPSB1c2VTdGF0ZSgnJyk7XG4gIGNvbnN0IFttb2RlLCBzZXRNb2RlXSA9IHVzZVN0YXRlKCdvdXRmaXQnKTsgLy8gJ291dGZpdCcgfCAnZHJlc3NpbmcnIHwgJ2FydGljbGVzJ1xuICBjb25zdCBbY2F0ZWdvcnlGaWx0ZXIsIHNldENhdGVnb3J5RmlsdGVyXSA9IHVzZVN0YXRlKERFRkFVTFRfQ0FURUdPUllfU0VMRUNUSU9OKTtcbiAgY29uc3QgW2FydGljbGVzU2VsZWN0aW9uLCBzZXRBcnRpY2xlc1NlbGVjdGlvbl0gPSB1c2VTdGF0ZShERUZBVUxUX0FSVElDTEVTX1NFTEVDVElPTik7XG4gIGNvbnN0IFtnZW5lcmF0ZWRPdXRmaXQsIHNldEdlbmVyYXRlZE91dGZpdF0gPSB1c2VTdGF0ZShudWxsKTtcbiAgY29uc3QgW291dGZpdFByZXZpZXdVcmwsIHNldE91dGZpdFByZXZpZXdVcmxdID0gdXNlU3RhdGUobnVsbCk7XG4gIGNvbnN0IFtpc0dlbmVyYXRpbmcsIHNldElzR2VuZXJhdGluZ10gPSB1c2VTdGF0ZShmYWxzZSk7XG4gIGNvbnN0IFtyZXBsYWNpbmdJbmRleCwgc2V0UmVwbGFjaW5nSW5kZXhdID0gdXNlU3RhdGUobnVsbCk7XG4gIGNvbnN0IHF1ZXJ5Q2xpZW50ID0gdXNlUXVlcnlDbGllbnQoKTtcbiAgY29uc3QgeyBraWRzTW9kZSB9ID0gdXNlS2lkc01vZGUoKTtcblxuICBjb25zdCB7IGRhdGE6IHByb2ZpbGVzLCBpc0xvYWRpbmc6IHByb2ZpbGVMb2FkaW5nIH0gPSB1c2VRdWVyeSh7XG4gICAgcXVlcnlLZXk6IFsndXNlclByb2ZpbGUnXSxcbiAgICBxdWVyeUZuOiAoKSA9PiBiYXNlNDQuZW50aXRpZXMuVXNlclByb2ZpbGUubGlzdCgpLFxuICAgIGluaXRpYWxEYXRhOiBbXVxuICB9KTtcblxuICBjb25zdCBwcm9maWxlID0gcHJvZmlsZXM/LlswXTtcblxuICBjb25zdCBzYXZlUHJvZmlsZSA9IGFzeW5jIChkYXRhKSA9PiB7XG4gICAgaWYgKHByb2ZpbGUpIHtcbiAgICAgIGF3YWl0IGJhc2U0NC5lbnRpdGllcy5Vc2VyUHJvZmlsZS51cGRhdGUocHJvZmlsZS5pZCwgZGF0YSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGF3YWl0IGJhc2U0NC5lbnRpdGllcy5Vc2VyUHJvZmlsZS5jcmVhdGUoZGF0YSk7XG4gICAgfVxuICAgIHF1ZXJ5Q2xpZW50LmludmFsaWRhdGVRdWVyaWVzKHsgcXVlcnlLZXk6IFsndXNlclByb2ZpbGUnXSB9KTtcbiAgfTtcblxuICBjb25zdCBidWlsZFByb2ZpbGVJbmZvID0gKHApID0+IGBQcm9maWwgdXRpbGlzYXRldXIgOlxuLSBHZW5yZSA6ICR7cC5nZW5kZXJ9XG4tIFRhaWxsZSBoYXV0IDogJHtwLnNpemVfdG9wfVxuLSBUYWlsbGUgYmFzIDogJHtwLnNpemVfYm90dG9tfVxuLSBQb2ludHVyZSA6ICR7cC5zaG9lX3NpemV9XG4tIEhhdXRzIHByw6lmw6lyw6lzIDogJHtwLnByZWZlcnJlZF90b3BzPy5qb2luKCcsICcpIHx8ICdUb3VzJ31cbi0gQ291Y2hlcyBpbnRlcm3DqWRpYWlyZXMgOiAke3AucHJlZmVycmVkX21pZF9sYXllcnM/LmpvaW4oJywgJykgfHwgJ1RvdXRlcyd9XG4tIEJhcyBwcsOpZsOpcsOpcyA6ICR7cC5wcmVmZXJyZWRfYm90dG9tcz8uam9pbignLCAnKSB8fCAnVG91cyd9XG4tIENoYXVzc3VyZXMgcHLDqWbDqXLDqWVzIDogJHtwLnByZWZlcnJlZF9zaG9lcz8uam9pbignLCAnKSB8fCAnVG91dGVzJ31cbi0gQ291bGV1cnMgZmF2b3JpdGVzIDogJHtwLmZhdm9yaXRlX2NvbG9ycz8uam9pbignLCAnKSB8fCAnVG91dGVzJ31cbi0gQ291bGV1cnMgw6Agw6l2aXRlciA6ICR7cC5hdm9pZGVkX2NvbG9ycz8uam9pbignLCAnKSB8fCAnQXVjdW5lJ31cbi0gTWFycXVlcyBmYXZvcml0ZXMgOiAke3AuZmF2b3JpdGVfYnJhbmRzPy5qb2luKCcsICcpIHx8ICdBdWN1bmUnfVxuLSBNYXJxdWVzIMOgIMOpdml0ZXIgOiAke3AuYXZvaWRlZF9icmFuZHM/LmpvaW4oJywgJykgfHwgJ0F1Y3VuZSd9XG4tIFN0eWxlIDogJHtwLnN0eWxlPy5qb2luKCcsICcpIHx8ICdEw6ljb250cmFjdMOpJ31gO1xuXG4gIGNvbnN0IGJ1aWxkTGluayA9IChzaG9wLCBxdWVyeSkgPT5cbiAgYGh0dHBzOi8vd3d3Lmdvb2dsZS5jb20vc2VhcmNoP3RibT1zaG9wJnE9JHtlbmNvZGVVUklDb21wb25lbnQocXVlcnkgKyAnICcgKyBzaG9wKX1gO1xuXG4gIGNvbnN0IGdldFNob3BzID0gKCkgPT4ga2lkc01vZGUgP1xuICBbJ0tpYWJpJywgJ09yY2hlc3RyYScsICdWZXJ0YmF1ZGV0JywgJ1phcmEgS2lkcycsICdIJk0gS2lkcycsICdEZWNhdGhsb24gS2lkcycsICdMYSBSZWRvdXRlIEVuZmFudCddIDpcbiAgWydLaWFiaScsICdHw6ltbycsICdKdWxlcycsICdQcmltYXJrJywgJ0MmQScsICdIJk0nLCAnRGVjYXRobG9uJywgJ0xhIEhhbGxlJywgJ0NlbGlvJywgJ0xhIFJlZG91dGUnXTtcblxuICBjb25zdCBnZW5lcmF0ZU91dGZpdCA9IGFzeW5jICgpID0+IHtcbiAgICBpZiAoIXByb2ZpbGUgfHwgIWJ1ZGdldCkgcmV0dXJuO1xuICAgIHNldElzR2VuZXJhdGluZyh0cnVlKTtcbiAgICBzZXRHZW5lcmF0ZWRPdXRmaXQobnVsbCk7XG4gICAgc2V0T3V0Zml0UHJldmlld1VybChudWxsKTtcblxuICAgIGNvbnN0IHNob3BzID0gZ2V0U2hvcHMoKTtcbiAgICBjb25zdCBraWRzQ29udGV4dCA9IGtpZHNNb2RlID9cbiAgICBgSWwgcydhZ2l0IGRlIHbDqnRlbWVudHMgRU5GQU5UUyAoJHtwcm9maWxlLmdlbmRlcn0sIGVudmlyb24gNi0xMCBhbnMpLiBBZGFwdGUgbGVzIHRhaWxsZXMgZXQgbGVzIGJvdXRpcXVlcyBlbiBjb25zw6lxdWVuY2UuYCA6XG4gICAgJyc7XG5cbiAgICBjb25zdCBzZWxlY3RlZENhdGVnb3JpZXMgPSBPYmplY3QuZW50cmllcyhjYXRlZ29yeUZpbHRlcikuZmlsdGVyKChbLCB2XSkgPT4gdikubWFwKChba10pID0+IGspO1xuXG4gICAgY29uc3QgbW9kZUluc3RydWN0aW9ucyA9IHtcbiAgICAgIG91dGZpdDogYEfDqW7DqHJlIHVuZSB0ZW51ZSBjb21wbMOodGUgZXQgY29ow6lyZW50ZSBwb3VyIHVuIGJ1ZGdldCBtYXhpbXVtIGRlICR7YnVkZ2V0feKCrC5cbkluY2x1cyBVTklRVUVNRU5UIGNlcyBjYXTDqWdvcmllcyA6ICR7c2VsZWN0ZWRDYXRlZ29yaWVzLmpvaW4oJywgJyl9LlxuQXNzdXJlLXRvaSBxdWUgbGEgdGVudWUgZXN0IGNvaMOpcmVudGUgZW4gc3R5bGUgZXQgZW4gY291bGV1cnMuYCxcbiAgICAgIGRyZXNzaW5nOiBgR8OpbsOocmUgdW4gZHJlc3NpbmcgY29tcGxldCBvcHRpbWlzw6kgcG91ciB1biBidWRnZXQgbWF4aW11bSBkZSAke2J1ZGdldH3igqwuXG5JbmNsdXMgVU5JUVVFTUVOVCBjZXMgY2F0w6lnb3JpZXMgOiAke3NlbGVjdGVkQ2F0ZWdvcmllcy5qb2luKCcsICcpfS5cblByb3Bvc2UgbGUgcGx1cyBncmFuZCBub21icmUgZCdhcnRpY2xlcyBwb3NzaWJsZSAobWluaW11bSA2KSBwb3VyIGNvbnN0aXR1ZXIgdW5lIGdhcmRlLXJvYmUgdmFyacOpZS5cbk4naW5jbHVzIEFVQ1VOIGFjY2Vzc29pcmUgKHBhcyBkZSBjZWludHVyZSwgY2hhcGVhdSwgc2FjLCBiaWpvdSwgbW9udHJlLCBldGMuKS5gLFxuICAgICAgYXJ0aWNsZXM6ICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IHBhcnRzID0gW107XG4gICAgICAgIGlmIChhcnRpY2xlc1NlbGVjdGlvbi5oYXV0ID4gMCkgcGFydHMucHVzaChgJHthcnRpY2xlc1NlbGVjdGlvbi5oYXV0fSBoYXV0KHMpYCk7XG4gICAgICAgIGlmIChhcnRpY2xlc1NlbGVjdGlvbi5jb3VjaGVfaW50ZXJtZWRpYWlyZSA+IDApIHBhcnRzLnB1c2goYCR7YXJ0aWNsZXNTZWxlY3Rpb24uY291Y2hlX2ludGVybWVkaWFpcmV9IGNvdWNoZShzKSBpbnRlcm3DqWRpYWlyZShzKSAoc3dlYXQvcHVsbC92ZXN0ZSlgKTtcbiAgICAgICAgaWYgKGFydGljbGVzU2VsZWN0aW9uLmJhcyA+IDApIHBhcnRzLnB1c2goYCR7YXJ0aWNsZXNTZWxlY3Rpb24uYmFzfSBiYXNgKTtcbiAgICAgICAgaWYgKGFydGljbGVzU2VsZWN0aW9uLmNoYXVzc3VyZXMgPiAwKSBwYXJ0cy5wdXNoKGAke2FydGljbGVzU2VsZWN0aW9uLmNoYXVzc3VyZXN9IHBhaXJlKHMpIGRlIGNoYXVzc3VyZXNgKTtcbiAgICAgICAgcmV0dXJuIGBHw6luw6hyZSBleGFjdGVtZW50IDogJHtwYXJ0cy5qb2luKCcsICcpfSDigJQgcG91ciB1biBidWRnZXQgdG90YWwgbWF4aW11bSBkZSAke2J1ZGdldH3igqwuXG5SZXNwZWN0ZSBzY3J1cHVsZXVzZW1lbnQgY2VzIHF1YW50aXTDqXMgcGFyIGNhdMOpZ29yaWUuYDtcbiAgICAgIH0pKClcbiAgICB9O1xuXG4gICAgY29uc3QgcHJvbXB0ID0gYFR1IGVzIHVuIHBlcnNvbmFsIHNob3BwZXIgZXhwZXJ0IGVuIG1vZGUgw6AgcGV0aXQgYnVkZ2V0IGVuIEZyYW5jZS5cbiR7a2lkc01vZGUgPyBraWRzQ29udGV4dCArICdcXG4nIDogJyd9JHttb2RlSW5zdHJ1Y3Rpb25zW21vZGVdfVxuXG4ke2J1aWxkUHJvZmlsZUluZm8ocHJvZmlsZSl9XG5cblLDiEdMRVMgOlxuLSBVdGlsaXNlIFVOSVFVRU1FTlQgY2VzIGJvdXRpcXVlcyA6ICR7c2hvcHMuam9pbignLCAnKX1cbi0gRG9ubmUgZGVzIHByaXggUsOJQUxJU1RFUyBwb3VyIGNlcyBlbnNlaWduZXMgZnJhbsOnYWlzZXMuXG4tIExlIHRvdGFsIGRvaXQgw6p0cmUgU1RSSUNURU1FTlQgaW5mw6lyaWV1ciBvdSDDqWdhbCDDoCAke2J1ZGdldH3igqwuXG4tIFBvdXIgXCJzZWFyY2hfcXVlcnlcIiA6IG1vdHMtY2zDqXMgZGUgcmVjaGVyY2hlIGNvbmNpcyBwb3VyIHRyb3V2ZXIgbCdhcnRpY2xlIChleDogXCJqZWFuIHNsaW0gaG9tbWUgYmxldSAzMlwiKS5cbi0gUG91ciBcImltYWdlX3Byb21wdFwiIDogZGVzY3JpcHRpb24gdmlzdWVsbGUgZMOpdGFpbGzDqWUgcG91ciBpbGx1c3RyYXRpb24gKGV4OiBcImplYW4gc2xpbSBob21tZSBibGV1IGZvbmPDqSwgY291cGUgbW9kZXJuZSwgdnVlIGRlIGZhY2Ugc3VyIGZvbmQgYmxhbmMsIHN0eWxlIGNhdGFsb2d1ZSBtb2RlXCIpLmA7XG5cbiAgICBjb25zdCByZXN1bHQgPSBhd2FpdCBiYXNlNDQuaW50ZWdyYXRpb25zLkNvcmUuSW52b2tlTExNKHtcbiAgICAgIHByb21wdCxcbiAgICAgIHJlc3BvbnNlX2pzb25fc2NoZW1hOiB7XG4gICAgICAgIHR5cGU6IFwib2JqZWN0XCIsXG4gICAgICAgIHByb3BlcnRpZXM6IHtcbiAgICAgICAgICBvdXRmaXRfbmFtZTogeyB0eXBlOiBcInN0cmluZ1wiIH0sXG4gICAgICAgICAgaXRlbXM6IHtcbiAgICAgICAgICAgIHR5cGU6IFwiYXJyYXlcIixcbiAgICAgICAgICAgIGl0ZW1zOiB7XG4gICAgICAgICAgICAgIHR5cGU6IFwib2JqZWN0XCIsXG4gICAgICAgICAgICAgIHByb3BlcnRpZXM6IHtcbiAgICAgICAgICAgICAgICBjYXRlZ29yeTogeyB0eXBlOiBcInN0cmluZ1wiIH0sXG4gICAgICAgICAgICAgICAgbmFtZTogeyB0eXBlOiBcInN0cmluZ1wiIH0sXG4gICAgICAgICAgICAgICAgYnJhbmQ6IHsgdHlwZTogXCJzdHJpbmdcIiB9LFxuICAgICAgICAgICAgICAgIHByaWNlOiB7IHR5cGU6IFwibnVtYmVyXCIgfSxcbiAgICAgICAgICAgICAgICBzaG9wOiB7IHR5cGU6IFwic3RyaW5nXCIgfSxcbiAgICAgICAgICAgICAgICBzZWFyY2hfcXVlcnk6IHsgdHlwZTogXCJzdHJpbmdcIiB9LFxuICAgICAgICAgICAgICAgIGltYWdlX3Byb21wdDogeyB0eXBlOiBcInN0cmluZ1wiIH0sXG4gICAgICAgICAgICAgICAgY29sb3I6IHsgdHlwZTogXCJzdHJpbmdcIiB9LFxuICAgICAgICAgICAgICAgIHNpemU6IHsgdHlwZTogXCJzdHJpbmdcIiB9XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9LFxuICAgICAgICAgIHRvdGFsX3ByaWNlOiB7IHR5cGU6IFwibnVtYmVyXCIgfSxcbiAgICAgICAgICBzdHlsZV9ub3RlczogeyB0eXBlOiBcInN0cmluZ1wiIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gQnVpbGQgbGlua3MgYW5kIGdlbmVyYXRlIGltYWdlcyBpbiBwYXJhbGxlbFxuICAgIGNvbnN0IGl0ZW1zV2l0aExpbmtzID0gYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAocmVzdWx0Lml0ZW1zIHx8IFtdKS5tYXAoYXN5bmMgKGl0ZW0pID0+IHtcbiAgICAgICAgY29uc3QgbGluayA9IGJ1aWxkTGluayhpdGVtLnNob3AsIGl0ZW0uc2VhcmNoX3F1ZXJ5IHx8IGl0ZW0ubmFtZSk7XG4gICAgICAgIGxldCBpbWFnZV91cmwgPSAnJztcbiAgICAgICAgaWYgKGl0ZW0uaW1hZ2VfcHJvbXB0KSB7XG4gICAgICAgICAgY29uc3QgaW1nUmVzdWx0ID0gYXdhaXQgYmFzZTQ0LmludGVncmF0aW9ucy5Db3JlLkdlbmVyYXRlSW1hZ2UoeyBwcm9tcHQ6IGl0ZW0uaW1hZ2VfcHJvbXB0IH0pO1xuICAgICAgICAgIGltYWdlX3VybCA9IGltZ1Jlc3VsdC51cmwgfHwgJyc7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHsgLi4uaXRlbSwgbGluaywgaW1hZ2VfdXJsIH07XG4gICAgICB9KVxuICAgICk7XG5cbiAgICBjb25zdCBvdXRmaXREYXRhID0geyAuLi5yZXN1bHQsIGl0ZW1zOiBpdGVtc1dpdGhMaW5rcyB9O1xuICAgIHNldEdlbmVyYXRlZE91dGZpdChvdXRmaXREYXRhKTtcblxuICAgIC8vIEdlbmVyYXRlIG91dGZpdCBwcmV2aWV3IGZvciAnb3V0Zml0JyBtb2RlXG4gICAgaWYgKG1vZGUgPT09ICdvdXRmaXQnKSB7XG4gICAgICBjb25zdCBwcmV2aWV3UHJvbXB0ID0gYElsbHVzdHJhdGlvbiBkZSBtb2RlLCBzdHlsZSBjYXRhbG9ndWUsIGZvbmQgYmxhbmMgw6lwdXLDqS4gVGVudWUgY29tcGzDqHRlIHBvcnTDqWUgcGFyIHVuIG1hbm5lcXVpbiA6ICR7aXRlbXNXaXRoTGlua3MubWFwKChpKSA9PiBpLm5hbWUgKyAoaS5jb2xvciA/ICcgJyArIGkuY29sb3IgOiAnJykpLmpvaW4oJywgJyl9LiBTdHlsZSAke3Byb2ZpbGUuc3R5bGU/LmpvaW4oJywgJykgfHwgJ2TDqWNvbnRyYWN0w6knfSwgcmVuZHUgcsOpYWxpc3RlIGV0IMOpbMOpZ2FudC5gO1xuICAgICAgY29uc3QgcHJldmlld1Jlc3VsdCA9IGF3YWl0IGJhc2U0NC5pbnRlZ3JhdGlvbnMuQ29yZS5HZW5lcmF0ZUltYWdlKHsgcHJvbXB0OiBwcmV2aWV3UHJvbXB0IH0pO1xuICAgICAgc2V0T3V0Zml0UHJldmlld1VybChwcmV2aWV3UmVzdWx0LnVybCB8fCBudWxsKTtcbiAgICB9XG5cbiAgICBzZXRJc0dlbmVyYXRpbmcoZmFsc2UpO1xuICB9O1xuXG4gIGNvbnN0IHJlcGxhY2VJdGVtID0gYXN5bmMgKGluZGV4KSA9PiB7XG4gICAgaWYgKCFwcm9maWxlIHx8ICFnZW5lcmF0ZWRPdXRmaXQpIHJldHVybjtcbiAgICBzZXRSZXBsYWNpbmdJbmRleChpbmRleCk7XG4gICAgY29uc3QgaXRlbSA9IGdlbmVyYXRlZE91dGZpdC5pdGVtc1tpbmRleF07XG4gICAgY29uc3Qgc2hvcHMgPSBnZXRTaG9wcygpO1xuXG4gICAgY29uc3QgcHJvbXB0ID0gYFR1IGVzIHVuIHBlcnNvbmFsIHNob3BwZXIuIFByb3Bvc2UgVU4gU0VVTCBhcnRpY2xlIGFsdGVybmF0aWYgcG91ciByZW1wbGFjZXIgOiBcIiR7aXRlbS5uYW1lfVwiICgke2l0ZW0uY2F0ZWdvcnl9LCBlbnZpcm9uICR7aXRlbS5wcmljZX3igqwsIGJvdXRpcXVlICR7aXRlbS5zaG9wfSkuXG5MZSBub3V2ZWwgYXJ0aWNsZSBkb2l0IMOqdHJlIGRpZmbDqXJlbnQgZHUgcHLDqWPDqWRlbnQgbWFpcyBkYW5zIGxhIG3Dqm1lIGNhdMOpZ29yaWUsIGF2ZWMgdW4gcHJpeCBzaW1pbGFpcmUgKG1heGltdW0gJHtNYXRoLnJvdW5kKGl0ZW0ucHJpY2UgKiAxLjIpfeKCrCkuXG5Cb3V0aXF1ZXMgZGlzcG9uaWJsZXMgOiAke3Nob3BzLmpvaW4oJywgJyl9LlxuJHtidWlsZFByb2ZpbGVJbmZvKHByb2ZpbGUpfWA7XG5cbiAgICBjb25zdCByZXN1bHQgPSBhd2FpdCBiYXNlNDQuaW50ZWdyYXRpb25zLkNvcmUuSW52b2tlTExNKHtcbiAgICAgIHByb21wdCxcbiAgICAgIHJlc3BvbnNlX2pzb25fc2NoZW1hOiB7XG4gICAgICAgIHR5cGU6IFwib2JqZWN0XCIsXG4gICAgICAgIHByb3BlcnRpZXM6IHtcbiAgICAgICAgICBjYXRlZ29yeTogeyB0eXBlOiBcInN0cmluZ1wiIH0sXG4gICAgICAgICAgbmFtZTogeyB0eXBlOiBcInN0cmluZ1wiIH0sXG4gICAgICAgICAgYnJhbmQ6IHsgdHlwZTogXCJzdHJpbmdcIiB9LFxuICAgICAgICAgIHByaWNlOiB7IHR5cGU6IFwibnVtYmVyXCIgfSxcbiAgICAgICAgICBzaG9wOiB7IHR5cGU6IFwic3RyaW5nXCIgfSxcbiAgICAgICAgICBzZWFyY2hfcXVlcnk6IHsgdHlwZTogXCJzdHJpbmdcIiB9LFxuICAgICAgICAgIGltYWdlX3Byb21wdDogeyB0eXBlOiBcInN0cmluZ1wiIH0sXG4gICAgICAgICAgY29sb3I6IHsgdHlwZTogXCJzdHJpbmdcIiB9LFxuICAgICAgICAgIHNpemU6IHsgdHlwZTogXCJzdHJpbmdcIiB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGNvbnN0IGxpbmsgPSBidWlsZExpbmsocmVzdWx0LnNob3AsIHJlc3VsdC5zZWFyY2hfcXVlcnkgfHwgcmVzdWx0Lm5hbWUpO1xuICAgIGxldCBpbWFnZV91cmwgPSAnJztcbiAgICBpZiAocmVzdWx0LmltYWdlX3Byb21wdCkge1xuICAgICAgY29uc3QgaW1nUmVzdWx0ID0gYXdhaXQgYmFzZTQ0LmludGVncmF0aW9ucy5Db3JlLkdlbmVyYXRlSW1hZ2UoeyBwcm9tcHQ6IHJlc3VsdC5pbWFnZV9wcm9tcHQgfSk7XG4gICAgICBpbWFnZV91cmwgPSBpbWdSZXN1bHQudXJsIHx8ICcnO1xuICAgIH1cblxuICAgIGNvbnN0IG5ld0l0ZW1zID0gWy4uLmdlbmVyYXRlZE91dGZpdC5pdGVtc107XG4gICAgbmV3SXRlbXNbaW5kZXhdID0geyAuLi5yZXN1bHQsIGxpbmssIGltYWdlX3VybCB9O1xuICAgIGNvbnN0IG5ld1RvdGFsID0gbmV3SXRlbXMucmVkdWNlKChzLCBpKSA9PiBzICsgKGkucHJpY2UgfHwgMCksIDApO1xuICAgIHNldEdlbmVyYXRlZE91dGZpdCh7IC4uLmdlbmVyYXRlZE91dGZpdCwgaXRlbXM6IG5ld0l0ZW1zLCB0b3RhbF9wcmljZTogTWF0aC5yb3VuZChuZXdUb3RhbCAqIDEwMCkgLyAxMDAgfSk7XG4gICAgc2V0UmVwbGFjaW5nSW5kZXgobnVsbCk7XG4gIH07XG5cbiAgY29uc3Qgc2F2ZU91dGZpdCA9IGFzeW5jICgpID0+IHtcbiAgICBpZiAoIWdlbmVyYXRlZE91dGZpdCkgcmV0dXJuO1xuICAgIGF3YWl0IGJhc2U0NC5lbnRpdGllcy5PdXRmaXQuY3JlYXRlKHtcbiAgICAgIG5hbWU6IGdlbmVyYXRlZE91dGZpdC5vdXRmaXRfbmFtZSB8fCAnVGVudWUgZ8OpbsOpcsOpZScsXG4gICAgICBidWRnZXQ6IE51bWJlcihidWRnZXQpLFxuICAgICAgdG90YWxfcHJpY2U6IGdlbmVyYXRlZE91dGZpdC50b3RhbF9wcmljZSxcbiAgICAgIGl0ZW1zOiBnZW5lcmF0ZWRPdXRmaXQuaXRlbXMsXG4gICAgICB0eXBlOiBtb2RlID09PSAnZHJlc3NpbmcnID8gJ2RyZXNzaW5nJyA6ICdvdXRmaXQnLFxuICAgICAgc3RhdHVzOiAnc2F2ZWQnXG4gICAgfSk7XG4gICAgdG9hc3Quc3VjY2VzcygnVGVudWUgc2F1dmVnYXJkw6llICEnKTtcbiAgICBxdWVyeUNsaWVudC5pbnZhbGlkYXRlUXVlcmllcyh7IHF1ZXJ5S2V5OiBbJ291dGZpdHMnXSB9KTtcbiAgfTtcblxuICBjb25zdCBjYW5HZW5lcmF0ZSA9IHByb2ZpbGUgJiYgYnVkZ2V0ICYmIChcbiAgbW9kZSAhPT0gJ2FydGljbGVzJyB8fCBPYmplY3QudmFsdWVzKGFydGljbGVzU2VsZWN0aW9uKS5zb21lKCh2KSA9PiB2ID4gMCkpICYmIChcblxuICBtb2RlID09PSAnYXJ0aWNsZXMnIHx8IE9iamVjdC52YWx1ZXMoY2F0ZWdvcnlGaWx0ZXIpLnNvbWUoKHYpID0+IHYpKTtcblxuXG4gIGlmIChwcm9maWxlTG9hZGluZykge1xuICAgIHJldHVybiAoXG4gICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSG9tZToyMzY6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBtaW4taC1bNjB2aF1cIj5cbiAgICAgICAgPExvYWRlcjIgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Ib21lOjIzNzo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInctNiBoLTYgYW5pbWF0ZS1zcGluIHRleHQtcHJpbWFyeVwiIC8+XG4gICAgICA8L2Rpdj4pO1xuXG4gIH1cblxuICByZXR1cm4gKFxuICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Ib21lOjI0Mzo0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwibWF4LXctM3hsIG14LWF1dG8gcHgtNCBweS02IHNwYWNlLXktNFwiPlxuICAgICAgey8qIEhlcm8gKi99XG4gICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSG9tZToyNDU6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cInNwYWNlLXktMC41XCI+XG4gICAgICAgIDxoMSBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0hvbWU6MjQ2OjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJmb250LWRpc3BsYXkgZm9udC1ib2xkIHRleHQtMnhsIG1kOnRleHQtM3hsXCI+XG4gICAgICAgICAgU2hvcHBlckJvdHtraWRzTW9kZSAmJiA8c3BhbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0hvbWU6MjQ3OjMzXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInRleHQtcGluay00MDAgbWwtMlwiPktpZHM8L3NwYW4+fVxuICAgICAgICA8L2gxPlxuICAgICAgICA8cCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0hvbWU6MjQ5OjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJ0ZXh0LW11dGVkLWZvcmVncm91bmQgdGV4dC1zbVwiPlxuICAgICAgICAgIHtraWRzTW9kZSA/ICdNb2RlIGVuZmFudHMgYWN0aXbDqSDigJQgYXJ0aWNsZXMgYWRhcHTDqXMgcG91ciB2b3MgcGV0aXRzJyA6ICdFbnRyZXogdm90cmUgYnVkZ2V0LCBTaG9wcGVyQm90IHNcXCdvY2N1cGUgZHUgcmVzdGUnfVxuICAgICAgICA8L3A+XG4gICAgICA8L2Rpdj5cblxuICAgICAgey8qIElubGluZSBQcm9maWxlICovfVxuICAgICAgPElubGluZVByb2ZpbGUgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Ib21lOjI1NTo2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgcHJvZmlsZT17cHJvZmlsZX0gb25TYXZlPXtzYXZlUHJvZmlsZX0gLz5cblxuICAgICAgey8qIE1vZGUgc2VsZWN0b3IgKi99XG4gICAgICA8Q2FyZCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0hvbWU6MjU4OjZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJwLTQgYm9yZGVyLWJvcmRlci81MCBzcGFjZS15LTNcIj5cbiAgICAgICAgPHAgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Ib21lOjI1OTo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInRleHQtc20gZm9udC1zZW1pYm9sZFwiPlF1ZSBzb3VoYWl0ZXotdm91cyBnw6luw6lyZXIgPzwvcD5cbiAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0hvbWU6MjYwOjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJncmlkIGdyaWQtY29scy0zIGdhcC0yXCI+XG4gICAgICAgICAge1tcbiAgICAgICAgICB7IHZhbHVlOiAnb3V0Zml0JywgbGFiZWw6ICdUZW51ZScsIGRlc2M6ICdBcnRpY2xlcyBjb29yZG9ubsOpcycsIGljb246IFNoaXJ0IH0sXG4gICAgICAgICAgeyB2YWx1ZTogJ2RyZXNzaW5nJywgbGFiZWw6ICdEcmVzc2luZycsIGRlc2M6ICdHYXJkZS1yb2JlIGNvbXBsw6h0ZScsIGljb246IFNob3BwaW5nQmFnIH0sXG4gICAgICAgICAgeyB2YWx1ZTogJ2FydGljbGVzJywgbGFiZWw6ICdBcnRpY2xlcycsIGRlc2M6ICdQacOoY2VzIGF1IGNob2l4JywgaWNvbjogUGFja2FnZSB9XS5cbiAgICAgICAgICBtYXAoKHsgdmFsdWU6IHYsIGxhYmVsLCBkZXNjLCBpY29uOiBJY29uLCBpZCB9KSA9PlxuICAgICAgICAgIDxidXR0b24gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Ib21lOjI2NjoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG4gICAgICAgICAga2V5PXt2fVxuICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHNldE1vZGUodil9XG4gICAgICAgICAgY2xhc3NOYW1lPXtjbihcbiAgICAgICAgICAgIFwiZmxleCBmbGV4LWNvbCBpdGVtcy1jZW50ZXIgZ2FwLTEuNSBwLTMgcm91bmRlZC14bCBib3JkZXItMiB0cmFuc2l0aW9uLWFsbCB0ZXh0LWNlbnRlclwiLFxuICAgICAgICAgICAgbW9kZSA9PT0gdiA/XG4gICAgICAgICAgICBcImJvcmRlci1wcmltYXJ5IGJnLXByaW1hcnkvNSB0ZXh0LXByaW1hcnlcIiA6XG4gICAgICAgICAgICBcImJvcmRlci1ib3JkZXIgYmctYmFja2dyb3VuZCB0ZXh0LWZvcmVncm91bmQgaG92ZXI6Ym9yZGVyLXByaW1hcnkvNDBcIlxuICAgICAgICAgICl9PlxuICAgICAgICAgICAgXG4gICAgICAgICAgICAgIDxJY29uIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSG9tZToyNzc6MTRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidy01IGgtNVwiIC8+XG4gICAgICAgICAgICAgIDxzcGFuIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSG9tZToyNzg6MTRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJ0ZXh0LXhzIGZvbnQtc2VtaWJvbGQgbGVhZGluZy10aWdodFwiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWZpZWxkPVwibGFiZWxcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1pZD17aWR9PntsYWJlbH08L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSG9tZToyNzk6MTRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJ0ZXh0LVsxMHB4XSB0ZXh0LW11dGVkLWZvcmVncm91bmQgbGVhZGluZy10aWdodFwiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWZpZWxkPVwiZGVzY1wiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWlkPXtpZH0+e2Rlc2N9PC9zcGFuPlxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgKX1cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgey8qIENhdGVnb3J5IGZpbHRlciBmb3Igb3V0Zml0ICYgZHJlc3NpbmcgKi99XG4gICAgICAgIHttb2RlICE9PSAnYXJ0aWNsZXMnICYmXG4gICAgICAgIDxDYXRlZ29yeUZpbHRlciBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0hvbWU6Mjg2OjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgc2VsZWN0aW9uPXtjYXRlZ29yeUZpbHRlcn0gb25DaGFuZ2U9e3NldENhdGVnb3J5RmlsdGVyfSBtb2RlPXttb2RlfSAvPlxuICAgICAgICB9XG5cbiAgICAgICAgey8qIEFydGljbGVzIHF1YW50aXR5IHNlbGVjdG9yICovfVxuICAgICAgICB7bW9kZSA9PT0gJ2FydGljbGVzJyAmJlxuICAgICAgICA8QXJ0aWNsZXNTZWxlY3RvciBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0hvbWU6MjkxOjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgc2VsZWN0aW9uPXthcnRpY2xlc1NlbGVjdGlvbn0gb25DaGFuZ2U9e3NldEFydGljbGVzU2VsZWN0aW9ufSAvPlxuICAgICAgICB9XG4gICAgICA8L0NhcmQ+XG5cbiAgICAgIHsvKiBCdWRnZXQgc2VsZWN0aW9uICovfVxuICAgICAgPENhcmQgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Ib21lOjI5Njo2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwicC00IGJvcmRlci1ib3JkZXIvNTBcIj5cbiAgICAgICAgPEJ1ZGdldFNlbGVjdG9yIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSG9tZToyOTc6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIHZhbHVlPXtidWRnZXR9IG9uQ2hhbmdlPXtzZXRCdWRnZXR9IC8+XG4gICAgICA8L0NhcmQ+XG5cbiAgICAgIHsvKiBHZW5lcmF0ZSBidXR0b24gKi99XG4gICAgICA8QnV0dG9uIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSG9tZTozMDE6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG4gICAgICBjbGFzc05hbWU9XCJ3LWZ1bGwgaC0xNCB0ZXh0LWJhc2UgZm9udC1zZW1pYm9sZCByb3VuZGVkLXhsIGJnLXByaW1hcnkgaG92ZXI6YmctcHJpbWFyeS85MFwiXG4gICAgICBvbkNsaWNrPXtnZW5lcmF0ZU91dGZpdH1cbiAgICAgIGRpc2FibGVkPXtpc0dlbmVyYXRpbmcgfHwgIWNhbkdlbmVyYXRlfT5cbiAgICAgICAgXG4gICAgICAgIHtpc0dlbmVyYXRpbmcgP1xuICAgICAgICA8PjxMb2FkZXIyIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSG9tZTozMDc6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidy01IGgtNSBtci0yIGFuaW1hdGUtc3BpblwiIC8+R8OpbsOpcmF0aW9uIGVuIGNvdXJzLi4uPC8+IDpcblxuICAgICAgICA8PjxTcGFya2xlcyBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0hvbWU6MzA5OjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInctNSBoLTUgbXItMlwiIC8+XG4gICAgICAgICAgICB7eyBvdXRmaXQ6IGBHw6luw6lyZXIgdW5lIHRlbnVlIHBvdXIgJHtidWRnZXQgfHwgJz8nfSDigqxgLCBkcmVzc2luZzogYEfDqW7DqXJlciB1biBkcmVzc2luZyBwb3VyICR7YnVkZ2V0IHx8ICc/J30g4oKsYCwgYXJ0aWNsZXM6IGBUcm91dmVyIGRlcyBhcnRpY2xlcyBwb3VyICR7YnVkZ2V0IHx8ICc/J30g4oKsYCB9W21vZGVdfVxuICAgICAgICAgIDwvPlxuICAgICAgICB9XG4gICAgICA8L0J1dHRvbj5cblxuICAgICAgey8qIExvYWRpbmcgc3RlcHMgKi99XG4gICAgICA8QW5pbWF0ZVByZXNlbmNlIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSG9tZTozMTY6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiPlxuICAgICAgICB7aXNHZW5lcmF0aW5nICYmXG4gICAgICAgIDxtb3Rpb24uZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSG9tZTozMTg6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBpbml0aWFsPXt7IG9wYWNpdHk6IDAgfX0gYW5pbWF0ZT17eyBvcGFjaXR5OiAxIH19IGV4aXQ9e3sgb3BhY2l0eTogMCB9fSBjbGFzc05hbWU9XCJzcGFjZS15LTJcIj5cbiAgICAgICAgICAgIHtbJ1PDqWxlY3Rpb24gZGVzIGFydGljbGVzLi4uJywgJ0NvbnN0cnVjdGlvbiBkZXMgbGllbnMuLi4nLCAnR8OpbsOpcmF0aW9uIGRlcyB2aXN1ZWxzLi4uJywgbW9kZSA9PT0gJ291dGZpdCcgPyAnQ3LDqWF0aW9uIGRlIGxcXCdhcGVyw6d1IHRlbnVlLi4uJyA6IG51bGxdLlxuICAgICAgICAgIGZpbHRlcihCb29sZWFuKS5cbiAgICAgICAgICBtYXAoKHRleHQsIGkpID0+XG4gICAgICAgICAgPG1vdGlvbi5kaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Ib21lOjMyMjoxNlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGtleT17dGV4dH0gaW5pdGlhbD17eyBvcGFjaXR5OiAwLCB4OiAtMTAgfX0gYW5pbWF0ZT17eyBvcGFjaXR5OiAxLCB4OiAwIH19IHRyYW5zaXRpb249e3sgZGVsYXk6IGkgKiAxLjggfX1cbiAgICAgICAgICBjbGFzc05hbWU9XCJmbGV4IGl0ZW1zLWNlbnRlciBnYXAtMiB0ZXh0LXNtIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWZpZWxkPVwidGV4dFwiPlxuICAgICAgICAgICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0hvbWU6MzI0OjE4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInctMS41IGgtMS41IHJvdW5kZWQtZnVsbCBiZy1wcmltYXJ5IGFuaW1hdGUtcHVsc2VcIiAvPlxuICAgICAgICAgICAgICAgICAge3RleHR9XG4gICAgICAgICAgICAgICAgPC9tb3Rpb24uZGl2PlxuICAgICAgICAgICl9XG4gICAgICAgICAgPC9tb3Rpb24uZGl2PlxuICAgICAgICB9XG4gICAgICA8L0FuaW1hdGVQcmVzZW5jZT5cblxuICAgICAgey8qIFJlc3VsdHMgKi99XG4gICAgICA8QW5pbWF0ZVByZXNlbmNlIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSG9tZTozMzM6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiPlxuICAgICAgICB7Z2VuZXJhdGVkT3V0Zml0ICYmXG4gICAgICAgIDxtb3Rpb24uZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSG9tZTozMzU6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBpbml0aWFsPXt7IG9wYWNpdHk6IDAsIHk6IDIwIH19IGFuaW1hdGU9e3sgb3BhY2l0eTogMSwgeTogMCB9fSBjbGFzc05hbWU9XCJzcGFjZS15LTRcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1maWVsZD1cInN0eWxlX25vdGVzXCIgZGF0YS1jb2xsZWN0aW9uLWl0ZW0taWQ9e2dlbmVyYXRlZE91dGZpdD8uaWQgfHwgZ2VuZXJhdGVkT3V0Zml0Py5faWR9PlxuICAgICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0hvbWU6MzM2OjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1iZXR3ZWVuXCI+XG4gICAgICAgICAgICAgIDxoMiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0hvbWU6MzM3OjE0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZm9udC1kaXNwbGF5IGZvbnQtYm9sZCB0ZXh0LWxnXCIgZGF0YS1jb2xsZWN0aW9uLWl0ZW0tZmllbGQ9XCJvdXRmaXRfbmFtZVwiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWlkPXtnZW5lcmF0ZWRPdXRmaXQ/LmlkIHx8IGdlbmVyYXRlZE91dGZpdD8uX2lkfT57Z2VuZXJhdGVkT3V0Zml0Lm91dGZpdF9uYW1lfTwvaDI+XG4gICAgICAgICAgICAgIDxCdXR0b24gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Ib21lOjMzODoxNFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIHZhcmlhbnQ9XCJvdXRsaW5lXCIgc2l6ZT1cInNtXCIgb25DbGljaz17Z2VuZXJhdGVPdXRmaXR9IGNsYXNzTmFtZT1cImdhcC0xLjUgc2hyaW5rLTBcIj5cbiAgICAgICAgICAgICAgICA8UmVmcmVzaEN3IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSG9tZTozMzk6MTZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidy0zLjUgaC0zLjVcIiAvPiBSZWfDqW7DqXJlclxuICAgICAgICAgICAgICA8L0J1dHRvbj5cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8QnVkZ2V0U3VtbWFyeSBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0hvbWU6MzQzOjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgdG90YWw9e2dlbmVyYXRlZE91dGZpdC50b3RhbF9wcmljZX0gYnVkZ2V0PXtOdW1iZXIoYnVkZ2V0KX0gLz5cblxuICAgICAgICAgICAge2dlbmVyYXRlZE91dGZpdC5zdHlsZV9ub3RlcyAmJlxuICAgICAgICAgIDxwIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSG9tZTozNDY6MTRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJ0ZXh0LXNtIHRleHQtbXV0ZWQtZm9yZWdyb3VuZCBiZy1tdXRlZC81MCByb3VuZGVkLWxnIHAtM1wiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWZpZWxkPVwic3R5bGVfbm90ZXNcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1pZD17Z2VuZXJhdGVkT3V0Zml0Py5pZCB8fCBnZW5lcmF0ZWRPdXRmaXQ/Ll9pZH0+XG4gICAgICAgICAgICAgICAg8J+SoSB7Z2VuZXJhdGVkT3V0Zml0LnN0eWxlX25vdGVzfVxuICAgICAgICAgICAgICA8L3A+XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgICB7LyogT3V0Zml0IHZpc3VhbCBwcmV2aWV3IChvdXRmaXQgbW9kZSBvbmx5KSAqL31cbiAgICAgICAgICAgIHttb2RlID09PSAnb3V0Zml0JyAmJiBvdXRmaXRQcmV2aWV3VXJsICYmXG4gICAgICAgICAgPG1vdGlvbi5kaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Ib21lOjM1MzoxNFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGluaXRpYWw9e3sgb3BhY2l0eTogMCwgc2NhbGU6IDAuOTcgfX0gYW5pbWF0ZT17eyBvcGFjaXR5OiAxLCBzY2FsZTogMSB9fSBjbGFzc05hbWU9XCJyb3VuZGVkLXhsIG92ZXJmbG93LWhpZGRlbiBib3JkZXIgYm9yZGVyLWJvcmRlci81MCBiZy1tdXRlZC8yMFwiPlxuICAgICAgICAgICAgICAgIDxpbWcgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Ib21lOjM1NDoxNlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIHNyYz17b3V0Zml0UHJldmlld1VybH0gYWx0PVwiQXBlcsOndSBkZSBsYSB0ZW51ZVwiIGNsYXNzTmFtZT1cInctZnVsbCBvYmplY3QtY292ZXIgbWF4LWgtODBcIiAvPlxuICAgICAgICAgICAgICAgIDxwIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSG9tZTozNTU6MTZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidGV4dC14cyB0ZXh0LWNlbnRlciB0ZXh0LW11dGVkLWZvcmVncm91bmQgcHktMlwiPkFwZXLDp3UgdmlzdWVsIGRlIGxhIHRlbnVlPC9wPlxuICAgICAgICAgICAgICA8L21vdGlvbi5kaXY+XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSG9tZTozNTk6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJncmlkIGdyaWQtY29scy0xIHNtOmdyaWQtY29scy0yIGdhcC0zXCI+XG4gICAgICAgICAgICAgIHtnZW5lcmF0ZWRPdXRmaXQuaXRlbXM/Lm1hcCgoaXRlbSwgaSkgPT5cbiAgICAgICAgICAgIDxtb3Rpb24uZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSG9tZTozNjE6MTZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBrZXk9e2l9IGluaXRpYWw9e3sgb3BhY2l0eTogMCwgeTogMTAgfX0gYW5pbWF0ZT17eyBvcGFjaXR5OiAxLCB5OiAwIH19IHRyYW5zaXRpb249e3sgZGVsYXk6IGkgKiAwLjA4IH19IGNsYXNzTmFtZT1cInJlbGF0aXZlXCIgZGF0YS1jb2xsZWN0aW9uLWl0ZW0taWQ9e2l0ZW0/LltcImRhdGEtY29sbGVjdGlvbi1pdGVtLWlkXCJdfT5cbiAgICAgICAgICAgICAgICAgIHtyZXBsYWNpbmdJbmRleCA9PT0gaSAmJlxuICAgICAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSG9tZTozNjM6MjBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwiYWJzb2x1dGUgaW5zZXQtMCB6LTEwIGJnLWJhY2tncm91bmQvODAgcm91bmRlZC14bCBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlclwiPlxuICAgICAgICAgICAgICAgICAgICAgIDxMb2FkZXIyIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSG9tZTozNjQ6MjJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidy02IGgtNiBhbmltYXRlLXNwaW4gdGV4dC1wcmltYXJ5XCIgLz5cbiAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIDxJdGVtQ2FyZCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0hvbWU6MzY3OjE4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgaXRlbT17aXRlbX0gLz5cbiAgICAgICAgICAgICAgICAgIDxCdXR0b24gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Ib21lOjM2ODoxOFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG4gICAgICAgICAgICAgIHZhcmlhbnQ9XCJnaG9zdFwiXG4gICAgICAgICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgICAgICAgIGNsYXNzTmFtZT1cInctZnVsbCBtdC0xIGgtNyB0ZXh0LXhzIHRleHQtbXV0ZWQtZm9yZWdyb3VuZCBob3Zlcjp0ZXh0LXByaW1hcnkgZ2FwLTFcIlxuICAgICAgICAgICAgICBvbkNsaWNrPXsoKSA9PiByZXBsYWNlSXRlbShpKX1cbiAgICAgICAgICAgICAgZGlzYWJsZWQ9e3JlcGxhY2luZ0luZGV4ICE9PSBudWxsfT5cbiAgICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICAgICAgPFJlZnJlc2hDY3cgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Ib21lOjM3NToyMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ3LTMgaC0zXCIgLz4gQ2hhbmdlciBjZXQgYXJ0aWNsZVxuICAgICAgICAgICAgICAgICAgPC9CdXR0b24+XG4gICAgICAgICAgICAgICAgPC9tb3Rpb24uZGl2PlxuICAgICAgICAgICAgKX1cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8QnV0dG9uIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSG9tZTozODE6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBvbkNsaWNrPXtzYXZlT3V0Zml0fSBjbGFzc05hbWU9XCJ3LWZ1bGxcIj5cbiAgICAgICAgICAgICAgPFNob3BwaW5nQmFnIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvSG9tZTozODI6MTRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidy00IGgtNCBtci0xLjVcIiAvPiBTYXV2ZWdhcmRlciBsYSB0ZW51ZVxuICAgICAgICAgICAgPC9CdXR0b24+XG4gICAgICAgICAgPC9tb3Rpb24uZGl2PlxuICAgICAgICB9XG4gICAgICA8L0FuaW1hdGVQcmVzZW5jZT5cbiAgICA8L2Rpdj4pO1xuXG59Il0sImZpbGUiOiIvYXBwL3NyYy9wYWdlcy9Ib21lLmpzeCJ9