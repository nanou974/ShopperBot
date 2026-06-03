import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/components/profile/ProfileSetup.jsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=d6934225"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("/app/src/components/profile/ProfileSetup.jsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
var _s = $RefreshSig$();
import __vite__cjsImport3_react from "/node_modules/.vite/deps/react.js?v=d6934225"; const useState = __vite__cjsImport3_react["useState"];
import { Button } from "/src/components/ui/button.jsx";
import { Label } from "/src/components/ui/label.jsx";
import { RadioGroup, RadioGroupItem } from "/src/components/ui/radio-group.jsx";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "/src/components/ui/select.jsx";
import { Badge } from "/src/components/ui/badge.jsx";
import { Input } from "/src/components/ui/input.jsx";
import { ChevronRight, ChevronLeft, Check, Sparkles } from "/node_modules/.vite/deps/lucide-react.js?v=56e2d6cc";
import { motion, AnimatePresence } from "/node_modules/.vite/deps/framer-motion.js?v=d6934225";
import { cn } from "/src/lib/utils.js";
const TOPS = ["T-shirt", "Polo", "Chemise", "Débardeur", "Marcel"];
const MID_LAYERS = ["Sweat", "Sweat à capuche", "Pull", "Gilet", "Veste légère"];
const BOTTOMS = ["Jean", "Chino", "Cargo", "Jogging", "Pantalon velours", "Short"];
const SHOES = ["Baskets", "Sneakers", "Tennis", "Chaussures de ville", "Boots"];
const STYLES = ["Décontracté", "Streetwear", "Classique", "Minimaliste", "Sport", "Travail"];
const COLORS = ["Noir", "Blanc", "Gris", "Bleu", "Rouge", "Vert", "Beige", "Marron", "Rose", "Jaune", "Orange", "Violet"];
const TOP_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const BOTTOM_SIZES = ["36", "38", "40", "42", "44", "46", "48"];
function TogglePill({ label, selected, onToggle, "data-collection-item-id": __dataCollectionItemId }) {
  return /* @__PURE__ */ jsxDEV(
    "button",
    {
      "data-source-location": "components/profile/ProfileSetup:23:4",
      "data-dynamic-content": "true",
      type: "button",
      onClick: onToggle,
      className: cn(
        "px-3.5 py-2 rounded-full text-sm font-medium transition-all border",
        selected ? "bg-primary text-primary-foreground border-primary" : "bg-background text-foreground border-border hover:border-primary/40"
      ),
      "data-collection-item-id": __dataCollectionItemId,
      "data-collection-item-field": "label",
      children: label
    },
    void 0,
    false,
    {
      fileName: "/app/src/components/profile/ProfileSetup.jsx",
      lineNumber: 42,
      columnNumber: 5
    },
    this
  );
}
_c = TogglePill;
export default function ProfileSetup({ existingProfile, onSave }) {
  _s();
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState(existingProfile || {
    gender: "homme",
    size_top: "",
    size_bottom: "",
    shoe_size: "",
    preferred_tops: [],
    preferred_mid_layers: [],
    preferred_bottoms: [],
    preferred_shoes: [],
    favorite_colors: [],
    avoided_colors: [],
    favorite_brands: [],
    avoided_brands: [],
    style: []
  });
  const [brandInput, setBrandInput] = useState("");
  const [avoidedBrandInput, setAvoidedBrandInput] = useState("");
  const toggleArray = (field, value) => {
    setProfile((prev) => ({
      ...prev,
      [field]: prev[field]?.includes(value) ? prev[field].filter((v) => v !== value) : [...prev[field] || [], value]
    }));
  };
  const addBrand = (field, inputVal, setInputVal) => {
    if (inputVal.trim()) {
      setProfile((prev) => ({
        ...prev,
        [field]: [...prev[field] || [], inputVal.trim()]
      }));
      setInputVal("");
    }
  };
  const removeBrand = (field, brand) => {
    setProfile((prev) => ({
      ...prev,
      [field]: prev[field].filter((b) => b !== brand)
    }));
  };
  const steps = [
    {
      title: "Informations générales",
      subtitle: "Genre et tailles",
      content: /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:89:8", "data-dynamic-content": "true", className: "space-y-6", children: [
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:90:10", "data-dynamic-content": "true", children: [
          /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "components/profile/ProfileSetup:91:12", "data-dynamic-content": "false", className: "text-sm font-semibold mb-3 block", children: "Genre" }, void 0, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 110,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(RadioGroup, { "data-source-location": "components/profile/ProfileSetup:92:12", "data-dynamic-content": "true", value: profile.gender, onValueChange: (v) => setProfile((p) => ({ ...p, gender: v })), className: "flex gap-4", children: [
            /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:93:14", "data-dynamic-content": "false", className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV(RadioGroupItem, { "data-source-location": "components/profile/ProfileSetup:94:16", "data-dynamic-content": "false", value: "homme", id: "homme" }, void 0, false, {
                fileName: "/app/src/components/profile/ProfileSetup.jsx",
                lineNumber: 113,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "components/profile/ProfileSetup:95:16", "data-dynamic-content": "false", htmlFor: "homme", children: "Homme" }, void 0, false, {
                fileName: "/app/src/components/profile/ProfileSetup.jsx",
                lineNumber: 114,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/src/components/profile/ProfileSetup.jsx",
              lineNumber: 112,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:97:14", "data-dynamic-content": "false", className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV(RadioGroupItem, { "data-source-location": "components/profile/ProfileSetup:98:16", "data-dynamic-content": "false", value: "femme", id: "femme" }, void 0, false, {
                fileName: "/app/src/components/profile/ProfileSetup.jsx",
                lineNumber: 117,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "components/profile/ProfileSetup:99:16", "data-dynamic-content": "false", htmlFor: "femme", children: "Femme" }, void 0, false, {
                fileName: "/app/src/components/profile/ProfileSetup.jsx",
                lineNumber: 118,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/src/components/profile/ProfileSetup.jsx",
              lineNumber: 116,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 111,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/components/profile/ProfileSetup.jsx",
          lineNumber: 109,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:103:10", "data-dynamic-content": "true", className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:104:12", "data-dynamic-content": "true", children: [
            /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "components/profile/ProfileSetup:105:14", "data-dynamic-content": "false", className: "text-sm font-semibold mb-2 block", children: "Taille haut" }, void 0, false, {
              fileName: "/app/src/components/profile/ProfileSetup.jsx",
              lineNumber: 124,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(Select, { "data-source-location": "components/profile/ProfileSetup:106:14", "data-dynamic-content": "true", value: profile.size_top, onValueChange: (v) => setProfile((p) => ({ ...p, size_top: v })), children: [
              /* @__PURE__ */ jsxDEV(SelectTrigger, { "data-source-location": "components/profile/ProfileSetup:107:16", "data-dynamic-content": "false", children: /* @__PURE__ */ jsxDEV(SelectValue, { "data-source-location": "components/profile/ProfileSetup:107:31", "data-dynamic-content": "false", placeholder: "Choisir" }, void 0, false, {
                fileName: "/app/src/components/profile/ProfileSetup.jsx",
                lineNumber: 126,
                columnNumber: 123
              }, this) }, void 0, false, {
                fileName: "/app/src/components/profile/ProfileSetup.jsx",
                lineNumber: 126,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV(SelectContent, { "data-source-location": "components/profile/ProfileSetup:108:16", "data-dynamic-content": "true", children: TOP_SIZES.map((s, __arrIdx__) => /* @__PURE__ */ jsxDEV(SelectItem, { "data-source-location": "components/profile/ProfileSetup:109:38", "data-dynamic-content": "true", value: s, "data-arr-index": __arrIdx__, "data-arr-variable-name": "TOP_SIZES", children: s }, s, false, {
                fileName: "/app/src/components/profile/ProfileSetup.jsx",
                lineNumber: 128,
                columnNumber: 53
              }, this)) }, void 0, false, {
                fileName: "/app/src/components/profile/ProfileSetup.jsx",
                lineNumber: 127,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/src/components/profile/ProfileSetup.jsx",
              lineNumber: 125,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 123,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:113:12", "data-dynamic-content": "true", children: [
            /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "components/profile/ProfileSetup:114:14", "data-dynamic-content": "false", className: "text-sm font-semibold mb-2 block", children: "Taille bas" }, void 0, false, {
              fileName: "/app/src/components/profile/ProfileSetup.jsx",
              lineNumber: 133,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(Select, { "data-source-location": "components/profile/ProfileSetup:115:14", "data-dynamic-content": "true", value: profile.size_bottom, onValueChange: (v) => setProfile((p) => ({ ...p, size_bottom: v })), children: [
              /* @__PURE__ */ jsxDEV(SelectTrigger, { "data-source-location": "components/profile/ProfileSetup:116:16", "data-dynamic-content": "false", children: /* @__PURE__ */ jsxDEV(SelectValue, { "data-source-location": "components/profile/ProfileSetup:116:31", "data-dynamic-content": "false", placeholder: "Choisir" }, void 0, false, {
                fileName: "/app/src/components/profile/ProfileSetup.jsx",
                lineNumber: 135,
                columnNumber: 123
              }, this) }, void 0, false, {
                fileName: "/app/src/components/profile/ProfileSetup.jsx",
                lineNumber: 135,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV(SelectContent, { "data-source-location": "components/profile/ProfileSetup:117:16", "data-dynamic-content": "true", children: BOTTOM_SIZES.map((s, __arrIdx__) => /* @__PURE__ */ jsxDEV(SelectItem, { "data-source-location": "components/profile/ProfileSetup:118:41", "data-dynamic-content": "true", value: s, "data-arr-index": __arrIdx__, "data-arr-variable-name": "BOTTOM_SIZES", children: s }, s, false, {
                fileName: "/app/src/components/profile/ProfileSetup.jsx",
                lineNumber: 137,
                columnNumber: 56
              }, this)) }, void 0, false, {
                fileName: "/app/src/components/profile/ProfileSetup.jsx",
                lineNumber: 136,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/src/components/profile/ProfileSetup.jsx",
              lineNumber: 134,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 132,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:122:12", "data-dynamic-content": "true", children: [
            /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "components/profile/ProfileSetup:123:14", "data-dynamic-content": "false", className: "text-sm font-semibold mb-2 block", children: "Pointure" }, void 0, false, {
              fileName: "/app/src/components/profile/ProfileSetup.jsx",
              lineNumber: 142,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(Select, { "data-source-location": "components/profile/ProfileSetup:124:14", "data-dynamic-content": "true", value: profile.shoe_size, onValueChange: (v) => setProfile((p) => ({ ...p, shoe_size: v })), children: [
              /* @__PURE__ */ jsxDEV(SelectTrigger, { "data-source-location": "components/profile/ProfileSetup:125:16", "data-dynamic-content": "false", children: /* @__PURE__ */ jsxDEV(SelectValue, { "data-source-location": "components/profile/ProfileSetup:125:31", "data-dynamic-content": "false", placeholder: "Choisir" }, void 0, false, {
                fileName: "/app/src/components/profile/ProfileSetup.jsx",
                lineNumber: 144,
                columnNumber: 123
              }, this) }, void 0, false, {
                fileName: "/app/src/components/profile/ProfileSetup.jsx",
                lineNumber: 144,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV(SelectContent, { "data-source-location": "components/profile/ProfileSetup:126:16", "data-dynamic-content": "true", children: Array.from({ length: 13 }, (_, i) => String(36 + i)).map((s) => /* @__PURE__ */ jsxDEV(SelectItem, { "data-source-location": "components/profile/ProfileSetup:127:81", "data-dynamic-content": "true", value: s, "data-collection-item-field": "s", children: s }, s, false, {
                fileName: "/app/src/components/profile/ProfileSetup.jsx",
                lineNumber: 146,
                columnNumber: 84
              }, this)) }, void 0, false, {
                fileName: "/app/src/components/profile/ProfileSetup.jsx",
                lineNumber: 145,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/src/components/profile/ProfileSetup.jsx",
              lineNumber: 143,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 141,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/components/profile/ProfileSetup.jsx",
          lineNumber: 122,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/components/profile/ProfileSetup.jsx",
        lineNumber: 108,
        columnNumber: 5
      }, this)
    },
    {
      title: "Préférences vestimentaires",
      subtitle: "Types de vêtements",
      content: /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:139:8", "data-dynamic-content": "true", className: "space-y-5", children: [
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:140:10", "data-dynamic-content": "true", children: [
          /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "components/profile/ProfileSetup:141:12", "data-dynamic-content": "false", className: "text-sm font-semibold mb-2 block", children: "Hauts" }, void 0, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 160,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:142:12", "data-dynamic-content": "true", className: "flex flex-wrap gap-2", children: TOPS.map((t, __arrIdx__) => /* @__PURE__ */ jsxDEV(TogglePill, { "data-source-location": "components/profile/ProfileSetup:142:65", "data-dynamic-content": "true", label: t, selected: profile.preferred_tops?.includes(t), onToggle: () => toggleArray("preferred_tops", t), "data-arr-index": __arrIdx__, "data-arr-variable-name": "TOPS" }, t, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 161,
            columnNumber: 170
          }, this)) }, void 0, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 161,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/components/profile/ProfileSetup.jsx",
          lineNumber: 159,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:144:10", "data-dynamic-content": "true", children: [
          /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "components/profile/ProfileSetup:145:12", "data-dynamic-content": "false", className: "text-sm font-semibold mb-2 block", children: "Couches intermédiaires" }, void 0, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 164,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:146:12", "data-dynamic-content": "true", className: "flex flex-wrap gap-2", children: MID_LAYERS.map((t, __arrIdx__) => /* @__PURE__ */ jsxDEV(TogglePill, { "data-source-location": "components/profile/ProfileSetup:146:71", "data-dynamic-content": "true", label: t, selected: profile.preferred_mid_layers?.includes(t), onToggle: () => toggleArray("preferred_mid_layers", t), "data-arr-index": __arrIdx__, "data-arr-variable-name": "MID_LAYERS" }, t, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 165,
            columnNumber: 176
          }, this)) }, void 0, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 165,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/components/profile/ProfileSetup.jsx",
          lineNumber: 163,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:148:10", "data-dynamic-content": "true", children: [
          /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "components/profile/ProfileSetup:149:12", "data-dynamic-content": "false", className: "text-sm font-semibold mb-2 block", children: "Bas" }, void 0, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 168,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:150:12", "data-dynamic-content": "true", className: "flex flex-wrap gap-2", children: BOTTOMS.map((t, __arrIdx__) => /* @__PURE__ */ jsxDEV(TogglePill, { "data-source-location": "components/profile/ProfileSetup:150:68", "data-dynamic-content": "true", label: t, selected: profile.preferred_bottoms?.includes(t), onToggle: () => toggleArray("preferred_bottoms", t), "data-arr-index": __arrIdx__, "data-arr-variable-name": "BOTTOMS" }, t, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 169,
            columnNumber: 173
          }, this)) }, void 0, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 169,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/components/profile/ProfileSetup.jsx",
          lineNumber: 167,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:152:10", "data-dynamic-content": "true", children: [
          /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "components/profile/ProfileSetup:153:12", "data-dynamic-content": "false", className: "text-sm font-semibold mb-2 block", children: "Chaussures" }, void 0, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 172,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:154:12", "data-dynamic-content": "true", className: "flex flex-wrap gap-2", children: SHOES.map((t, __arrIdx__) => /* @__PURE__ */ jsxDEV(TogglePill, { "data-source-location": "components/profile/ProfileSetup:154:66", "data-dynamic-content": "true", label: t, selected: profile.preferred_shoes?.includes(t), onToggle: () => toggleArray("preferred_shoes", t), "data-arr-index": __arrIdx__, "data-arr-variable-name": "SHOES" }, t, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 173,
            columnNumber: 171
          }, this)) }, void 0, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 173,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/components/profile/ProfileSetup.jsx",
          lineNumber: 171,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/components/profile/ProfileSetup.jsx",
        lineNumber: 158,
        columnNumber: 5
      }, this)
    },
    {
      title: "Style & Couleurs",
      subtitle: "Vos goûts",
      content: /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:163:8", "data-dynamic-content": "true", className: "space-y-5", children: [
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:164:10", "data-dynamic-content": "true", children: [
          /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "components/profile/ProfileSetup:165:12", "data-dynamic-content": "false", className: "text-sm font-semibold mb-2 block", children: "Style vestimentaire" }, void 0, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 184,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:166:12", "data-dynamic-content": "true", className: "flex flex-wrap gap-2", children: STYLES.map((s, __arrIdx__) => /* @__PURE__ */ jsxDEV(TogglePill, { "data-source-location": "components/profile/ProfileSetup:166:67", "data-dynamic-content": "true", label: s, selected: profile.style?.includes(s), onToggle: () => toggleArray("style", s), "data-arr-index": __arrIdx__, "data-arr-variable-name": "STYLES" }, s, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 185,
            columnNumber: 172
          }, this)) }, void 0, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 185,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/components/profile/ProfileSetup.jsx",
          lineNumber: 183,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:168:10", "data-dynamic-content": "true", children: [
          /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "components/profile/ProfileSetup:169:12", "data-dynamic-content": "false", className: "text-sm font-semibold mb-2 block", children: "Couleurs favorites" }, void 0, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 188,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:170:12", "data-dynamic-content": "true", className: "flex flex-wrap gap-2", children: COLORS.map((c, __arrIdx__) => /* @__PURE__ */ jsxDEV(TogglePill, { "data-source-location": "components/profile/ProfileSetup:170:67", "data-dynamic-content": "true", label: c, selected: profile.favorite_colors?.includes(c), onToggle: () => toggleArray("favorite_colors", c), "data-arr-index": __arrIdx__, "data-arr-variable-name": "COLORS" }, c, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 189,
            columnNumber: 172
          }, this)) }, void 0, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 189,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/components/profile/ProfileSetup.jsx",
          lineNumber: 187,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:172:10", "data-dynamic-content": "true", children: [
          /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "components/profile/ProfileSetup:173:12", "data-dynamic-content": "false", className: "text-sm font-semibold mb-2 block", children: "Couleurs à éviter" }, void 0, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 192,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:174:12", "data-dynamic-content": "true", className: "flex flex-wrap gap-2", children: COLORS.map((c, __arrIdx__) => /* @__PURE__ */ jsxDEV(TogglePill, { "data-source-location": "components/profile/ProfileSetup:174:67", "data-dynamic-content": "true", label: c, selected: profile.avoided_colors?.includes(c), onToggle: () => toggleArray("avoided_colors", c), "data-arr-index": __arrIdx__, "data-arr-variable-name": "COLORS" }, c, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 193,
            columnNumber: 172
          }, this)) }, void 0, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 193,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/components/profile/ProfileSetup.jsx",
          lineNumber: 191,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/components/profile/ProfileSetup.jsx",
        lineNumber: 182,
        columnNumber: 5
      }, this)
    },
    {
      title: "Marques",
      subtitle: "Optionnel",
      content: /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:183:8", "data-dynamic-content": "true", className: "space-y-5", children: [
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:184:10", "data-dynamic-content": "true", children: [
          /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "components/profile/ProfileSetup:185:12", "data-dynamic-content": "false", className: "text-sm font-semibold mb-2 block", children: "Marques favorites" }, void 0, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 204,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:186:12", "data-dynamic-content": "true", className: "flex gap-2 mb-2", children: [
            /* @__PURE__ */ jsxDEV(Input, { "data-source-location": "components/profile/ProfileSetup:187:14", "data-dynamic-content": "true", value: brandInput, onChange: (e) => setBrandInput(e.target.value), placeholder: "Ajouter une marque", onKeyDown: (e) => e.key === "Enter" && (e.preventDefault(), addBrand("favorite_brands", brandInput, setBrandInput)) }, void 0, false, {
              fileName: "/app/src/components/profile/ProfileSetup.jsx",
              lineNumber: 206,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(Button, { "data-source-location": "components/profile/ProfileSetup:188:14", "data-dynamic-content": "true", type: "button", size: "sm", onClick: () => addBrand("favorite_brands", brandInput, setBrandInput), children: "Ajouter" }, void 0, false, {
              fileName: "/app/src/components/profile/ProfileSetup.jsx",
              lineNumber: 207,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 205,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:190:12", "data-dynamic-content": "true", className: "flex flex-wrap gap-2", children: profile.favorite_brands?.map(
            (b) => /* @__PURE__ */ jsxDEV(Badge, { "data-source-location": "components/profile/ProfileSetup:192:16", "data-dynamic-content": "true", variant: "secondary", className: "cursor-pointer", onClick: () => removeBrand("favorite_brands", b), "data-collection-item-field": "b", children: [
              b,
              " ✕"
            ] }, b, true, {
              fileName: "/app/src/components/profile/ProfileSetup.jsx",
              lineNumber: 211,
              columnNumber: 11
            }, this)
          ) }, void 0, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 209,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/components/profile/ProfileSetup.jsx",
          lineNumber: 203,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:196:10", "data-dynamic-content": "true", children: [
          /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "components/profile/ProfileSetup:197:12", "data-dynamic-content": "false", className: "text-sm font-semibold mb-2 block", children: "Marques à éviter" }, void 0, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 216,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:198:12", "data-dynamic-content": "true", className: "flex gap-2 mb-2", children: [
            /* @__PURE__ */ jsxDEV(Input, { "data-source-location": "components/profile/ProfileSetup:199:14", "data-dynamic-content": "true", value: avoidedBrandInput, onChange: (e) => setAvoidedBrandInput(e.target.value), placeholder: "Ajouter une marque", onKeyDown: (e) => e.key === "Enter" && (e.preventDefault(), addBrand("avoided_brands", avoidedBrandInput, setAvoidedBrandInput)) }, void 0, false, {
              fileName: "/app/src/components/profile/ProfileSetup.jsx",
              lineNumber: 218,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(Button, { "data-source-location": "components/profile/ProfileSetup:200:14", "data-dynamic-content": "true", type: "button", size: "sm", onClick: () => addBrand("avoided_brands", avoidedBrandInput, setAvoidedBrandInput), children: "Ajouter" }, void 0, false, {
              fileName: "/app/src/components/profile/ProfileSetup.jsx",
              lineNumber: 219,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 217,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:202:12", "data-dynamic-content": "true", className: "flex flex-wrap gap-2", children: profile.avoided_brands?.map(
            (b) => /* @__PURE__ */ jsxDEV(Badge, { "data-source-location": "components/profile/ProfileSetup:204:16", "data-dynamic-content": "true", variant: "secondary", className: "cursor-pointer", onClick: () => removeBrand("avoided_brands", b), "data-collection-item-field": "b", children: [
              b,
              " ✕"
            ] }, b, true, {
              fileName: "/app/src/components/profile/ProfileSetup.jsx",
              lineNumber: 223,
              columnNumber: 11
            }, this)
          ) }, void 0, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 221,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/components/profile/ProfileSetup.jsx",
          lineNumber: 215,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/components/profile/ProfileSetup.jsx",
        lineNumber: 202,
        columnNumber: 5
      }, this)
    }
  ];
  const canProceed = () => {
    if (step === 0) return profile.gender && profile.size_top && profile.size_bottom && profile.shoe_size;
    return true;
  };
  return /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:219:4", "data-dynamic-content": "true", className: "max-w-2xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:221:6", "data-dynamic-content": "true", className: "flex gap-2 mb-8", children: steps.map(
      (_, i) => /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:223:10", "data-dynamic-content": "true", className: cn("h-1.5 flex-1 rounded-full transition-all", i <= step ? "bg-primary" : "bg-muted") }, i, false, {
        fileName: "/app/src/components/profile/ProfileSetup.jsx",
        lineNumber: 242,
        columnNumber: 9
      }, this)
    ) }, void 0, false, {
      fileName: "/app/src/components/profile/ProfileSetup.jsx",
      lineNumber: 240,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(AnimatePresence, { "data-source-location": "components/profile/ProfileSetup:227:6", "data-dynamic-content": "true", mode: "wait", children: /* @__PURE__ */ jsxDEV(
      motion.div,
      {
        "data-source-location": "components/profile/ProfileSetup:228:8",
        "data-dynamic-content": "true",
        initial: { opacity: 0, x: 20 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -20 },
        transition: { duration: 0.2 },
        "data-collection-item-field": "step.content",
        "data-collection-item-id": steps?.id || steps?._id,
        children: [
          /* @__PURE__ */ jsxDEV("h2", { "data-source-location": "components/profile/ProfileSetup:235:10", "data-dynamic-content": "true", className: "font-display font-bold text-2xl mb-1", "data-collection-item-field": "step.title", "data-collection-item-id": steps?.id || steps?._id, children: steps[step].title }, void 0, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 254,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("p", { "data-source-location": "components/profile/ProfileSetup:236:10", "data-dynamic-content": "true", className: "text-muted-foreground mb-6", "data-collection-item-field": "step.subtitle", "data-collection-item-id": steps?.id || steps?._id, children: steps[step].subtitle }, void 0, false, {
            fileName: "/app/src/components/profile/ProfileSetup.jsx",
            lineNumber: 255,
            columnNumber: 11
          }, this),
          steps[step].content
        ]
      },
      step,
      true,
      {
        fileName: "/app/src/components/profile/ProfileSetup.jsx",
        lineNumber: 247,
        columnNumber: 9
      },
      this
    ) }, void 0, false, {
      fileName: "/app/src/components/profile/ProfileSetup.jsx",
      lineNumber: 246,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/ProfileSetup:241:6", "data-dynamic-content": "true", className: "flex justify-between mt-8", children: [
      /* @__PURE__ */ jsxDEV(Button, { "data-source-location": "components/profile/ProfileSetup:242:8", "data-dynamic-content": "true", variant: "ghost", onClick: () => setStep((s) => s - 1), disabled: step === 0, children: [
        /* @__PURE__ */ jsxDEV(ChevronLeft, { "data-source-location": "components/profile/ProfileSetup:243:10", "data-dynamic-content": "false", className: "w-4 h-4 mr-1" }, void 0, false, {
          fileName: "/app/src/components/profile/ProfileSetup.jsx",
          lineNumber: 262,
          columnNumber: 11
        }, this),
        " Retour"
      ] }, void 0, true, {
        fileName: "/app/src/components/profile/ProfileSetup.jsx",
        lineNumber: 261,
        columnNumber: 9
      }, this),
      step < steps.length - 1 ? /* @__PURE__ */ jsxDEV(Button, { "data-source-location": "components/profile/ProfileSetup:246:10", "data-dynamic-content": "true", onClick: () => setStep((s) => s + 1), disabled: !canProceed(), children: [
        "Suivant ",
        /* @__PURE__ */ jsxDEV(ChevronRight, { "data-source-location": "components/profile/ProfileSetup:247:20", "data-dynamic-content": "false", className: "w-4 h-4 ml-1" }, void 0, false, {
          fileName: "/app/src/components/profile/ProfileSetup.jsx",
          lineNumber: 266,
          columnNumber: 21
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/components/profile/ProfileSetup.jsx",
        lineNumber: 265,
        columnNumber: 9
      }, this) : /* @__PURE__ */ jsxDEV(Button, { "data-source-location": "components/profile/ProfileSetup:250:10", "data-dynamic-content": "true", onClick: () => onSave(profile), className: "bg-primary", children: [
        /* @__PURE__ */ jsxDEV(Sparkles, { "data-source-location": "components/profile/ProfileSetup:251:12", "data-dynamic-content": "false", className: "w-4 h-4 mr-1" }, void 0, false, {
          fileName: "/app/src/components/profile/ProfileSetup.jsx",
          lineNumber: 270,
          columnNumber: 13
        }, this),
        " Terminer"
      ] }, void 0, true, {
        fileName: "/app/src/components/profile/ProfileSetup.jsx",
        lineNumber: 269,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/src/components/profile/ProfileSetup.jsx",
      lineNumber: 260,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/src/components/profile/ProfileSetup.jsx",
    lineNumber: 238,
    columnNumber: 5
  }, this);
}
_s(ProfileSetup, "YLVQ8fZerggwJ6bAUWG09kppJpM=");
_c2 = ProfileSetup;
var _c, _c2;
$RefreshReg$(_c, "TogglePill");
$RefreshReg$(_c2, "ProfileSetup");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/app/src/components/profile/ProfileSetup.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/app/src/components/profile/ProfileSetup.jsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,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O0FBQUEsTUFBWkE7QUFBWSxJQUFBRCxJQUFBa0U7QUFBQSxhQUFBbEUsSUFBQTtBQUFBLGFBQUFrRSxLQUFBIiwibmFtZXMiOlsidXNlU3RhdGUiLCJCdXR0b24iLCJMYWJlbCIsIlJhZGlvR3JvdXAiLCJSYWRpb0dyb3VwSXRlbSIsIlNlbGVjdCIsIlNlbGVjdENvbnRlbnQiLCJTZWxlY3RJdGVtIiwiU2VsZWN0VHJpZ2dlciIsIlNlbGVjdFZhbHVlIiwiQmFkZ2UiLCJJbnB1dCIsIkNoZXZyb25SaWdodCIsIkNoZXZyb25MZWZ0IiwiQ2hlY2siLCJTcGFya2xlcyIsIm1vdGlvbiIsIkFuaW1hdGVQcmVzZW5jZSIsImNuIiwiVE9QUyIsIk1JRF9MQVlFUlMiLCJCT1RUT01TIiwiU0hPRVMiLCJTVFlMRVMiLCJDT0xPUlMiLCJUT1BfU0laRVMiLCJCT1RUT01fU0laRVMiLCJUb2dnbGVQaWxsIiwibGFiZWwiLCJzZWxlY3RlZCIsIm9uVG9nZ2xlIiwiX19kYXRhQ29sbGVjdGlvbkl0ZW1JZCIsIl9jIiwiUHJvZmlsZVNldHVwIiwiZXhpc3RpbmdQcm9maWxlIiwib25TYXZlIiwiX3MiLCJzdGVwIiwic2V0U3RlcCIsInByb2ZpbGUiLCJzZXRQcm9maWxlIiwiZ2VuZGVyIiwic2l6ZV90b3AiLCJzaXplX2JvdHRvbSIsInNob2Vfc2l6ZSIsInByZWZlcnJlZF90b3BzIiwicHJlZmVycmVkX21pZF9sYXllcnMiLCJwcmVmZXJyZWRfYm90dG9tcyIsInByZWZlcnJlZF9zaG9lcyIsImZhdm9yaXRlX2NvbG9ycyIsImF2b2lkZWRfY29sb3JzIiwiZmF2b3JpdGVfYnJhbmRzIiwiYXZvaWRlZF9icmFuZHMiLCJzdHlsZSIsImJyYW5kSW5wdXQiLCJzZXRCcmFuZElucHV0IiwiYXZvaWRlZEJyYW5kSW5wdXQiLCJzZXRBdm9pZGVkQnJhbmRJbnB1dCIsInRvZ2dsZUFycmF5IiwiZmllbGQiLCJ2YWx1ZSIsInByZXYiLCJpbmNsdWRlcyIsImZpbHRlciIsInYiLCJhZGRCcmFuZCIsImlucHV0VmFsIiwic2V0SW5wdXRWYWwiLCJ0cmltIiwicmVtb3ZlQnJhbmQiLCJicmFuZCIsImIiLCJzdGVwcyIsInRpdGxlIiwic3VidGl0bGUiLCJjb250ZW50IiwicCIsIm1hcCIsInMiLCJfX2FycklkeF9fIiwiQXJyYXkiLCJmcm9tIiwibGVuZ3RoIiwiXyIsImkiLCJTdHJpbmciLCJ0IiwiYyIsImUiLCJ0YXJnZXQiLCJrZXkiLCJwcmV2ZW50RGVmYXVsdCIsImNhblByb2NlZWQiLCJvcGFjaXR5IiwieCIsImR1cmF0aW9uIiwiaWQiLCJfaWQiLCJfYzIiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZXMiOlsiUHJvZmlsZVNldHVwLmpzeCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyB1c2VTdGF0ZSB9IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IEJ1dHRvbiB9IGZyb20gJ0AvY29tcG9uZW50cy91aS9idXR0b24nO1xuaW1wb3J0IHsgTGFiZWwgfSBmcm9tICdAL2NvbXBvbmVudHMvdWkvbGFiZWwnO1xuaW1wb3J0IHsgUmFkaW9Hcm91cCwgUmFkaW9Hcm91cEl0ZW0gfSBmcm9tICdAL2NvbXBvbmVudHMvdWkvcmFkaW8tZ3JvdXAnO1xuaW1wb3J0IHsgU2VsZWN0LCBTZWxlY3RDb250ZW50LCBTZWxlY3RJdGVtLCBTZWxlY3RUcmlnZ2VyLCBTZWxlY3RWYWx1ZSB9IGZyb20gJ0AvY29tcG9uZW50cy91aS9zZWxlY3QnO1xuaW1wb3J0IHsgQmFkZ2UgfSBmcm9tICdAL2NvbXBvbmVudHMvdWkvYmFkZ2UnO1xuaW1wb3J0IHsgSW5wdXQgfSBmcm9tICdAL2NvbXBvbmVudHMvdWkvaW5wdXQnO1xuaW1wb3J0IHsgQ2hldnJvblJpZ2h0LCBDaGV2cm9uTGVmdCwgQ2hlY2ssIFNwYXJrbGVzIH0gZnJvbSAnbHVjaWRlLXJlYWN0JztcbmltcG9ydCB7IG1vdGlvbiwgQW5pbWF0ZVByZXNlbmNlIH0gZnJvbSAnZnJhbWVyLW1vdGlvbic7XG5pbXBvcnQgeyBjbiB9IGZyb20gJ0AvbGliL3V0aWxzJztcblxuY29uc3QgVE9QUyA9IFsnVC1zaGlydCcsICdQb2xvJywgJ0NoZW1pc2UnLCAnRMOpYmFyZGV1cicsICdNYXJjZWwnXTtcbmNvbnN0IE1JRF9MQVlFUlMgPSBbJ1N3ZWF0JywgJ1N3ZWF0IMOgIGNhcHVjaGUnLCAnUHVsbCcsICdHaWxldCcsICdWZXN0ZSBsw6lnw6hyZSddO1xuY29uc3QgQk9UVE9NUyA9IFsnSmVhbicsICdDaGlubycsICdDYXJnbycsICdKb2dnaW5nJywgJ1BhbnRhbG9uIHZlbG91cnMnLCAnU2hvcnQnXTtcbmNvbnN0IFNIT0VTID0gWydCYXNrZXRzJywgJ1NuZWFrZXJzJywgJ1Rlbm5pcycsICdDaGF1c3N1cmVzIGRlIHZpbGxlJywgJ0Jvb3RzJ107XG5jb25zdCBTVFlMRVMgPSBbJ0TDqWNvbnRyYWN0w6knLCAnU3RyZWV0d2VhcicsICdDbGFzc2lxdWUnLCAnTWluaW1hbGlzdGUnLCAnU3BvcnQnLCAnVHJhdmFpbCddO1xuY29uc3QgQ09MT1JTID0gWydOb2lyJywgJ0JsYW5jJywgJ0dyaXMnLCAnQmxldScsICdSb3VnZScsICdWZXJ0JywgJ0JlaWdlJywgJ01hcnJvbicsICdSb3NlJywgJ0phdW5lJywgJ09yYW5nZScsICdWaW9sZXQnXTtcbmNvbnN0IFRPUF9TSVpFUyA9IFsnWFMnLCAnUycsICdNJywgJ0wnLCAnWEwnLCAnWFhMJ107XG5jb25zdCBCT1RUT01fU0laRVMgPSBbJzM2JywgJzM4JywgJzQwJywgJzQyJywgJzQ0JywgJzQ2JywgJzQ4J107XG5cbmZ1bmN0aW9uIFRvZ2dsZVBpbGwoeyBsYWJlbCwgc2VsZWN0ZWQsIG9uVG9nZ2xlLCBcImRhdGEtY29sbGVjdGlvbi1pdGVtLWlkXCI6IF9fZGF0YUNvbGxlY3Rpb25JdGVtSWQgfSkge1xuICByZXR1cm4gKFxuICAgIDxidXR0b24gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjIzOjRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIlxuICAgIHR5cGU9XCJidXR0b25cIlxuICAgIG9uQ2xpY2s9e29uVG9nZ2xlfVxuICAgIGNsYXNzTmFtZT17Y24oXG4gICAgICBcInB4LTMuNSBweS0yIHJvdW5kZWQtZnVsbCB0ZXh0LXNtIGZvbnQtbWVkaXVtIHRyYW5zaXRpb24tYWxsIGJvcmRlclwiLFxuICAgICAgc2VsZWN0ZWQgP1xuICAgICAgXCJiZy1wcmltYXJ5IHRleHQtcHJpbWFyeS1mb3JlZ3JvdW5kIGJvcmRlci1wcmltYXJ5XCIgOlxuICAgICAgXCJiZy1iYWNrZ3JvdW5kIHRleHQtZm9yZWdyb3VuZCBib3JkZXItYm9yZGVyIGhvdmVyOmJvcmRlci1wcmltYXJ5LzQwXCJcbiAgICApfSBkYXRhLWNvbGxlY3Rpb24taXRlbS1pZD17X19kYXRhQ29sbGVjdGlvbkl0ZW1JZH0gZGF0YS1jb2xsZWN0aW9uLWl0ZW0tZmllbGQ9XCJsYWJlbFwiPlxuICAgICAgXG4gICAgICB7bGFiZWx9XG4gICAgPC9idXR0b24+KTtcblxufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBQcm9maWxlU2V0dXAoeyBleGlzdGluZ1Byb2ZpbGUsIG9uU2F2ZSB9KSB7XG4gIGNvbnN0IFtzdGVwLCBzZXRTdGVwXSA9IHVzZVN0YXRlKDApO1xuICBjb25zdCBbcHJvZmlsZSwgc2V0UHJvZmlsZV0gPSB1c2VTdGF0ZShleGlzdGluZ1Byb2ZpbGUgfHwge1xuICAgIGdlbmRlcjogJ2hvbW1lJyxcbiAgICBzaXplX3RvcDogJycsXG4gICAgc2l6ZV9ib3R0b206ICcnLFxuICAgIHNob2Vfc2l6ZTogJycsXG4gICAgcHJlZmVycmVkX3RvcHM6IFtdLFxuICAgIHByZWZlcnJlZF9taWRfbGF5ZXJzOiBbXSxcbiAgICBwcmVmZXJyZWRfYm90dG9tczogW10sXG4gICAgcHJlZmVycmVkX3Nob2VzOiBbXSxcbiAgICBmYXZvcml0ZV9jb2xvcnM6IFtdLFxuICAgIGF2b2lkZWRfY29sb3JzOiBbXSxcbiAgICBmYXZvcml0ZV9icmFuZHM6IFtdLFxuICAgIGF2b2lkZWRfYnJhbmRzOiBbXSxcbiAgICBzdHlsZTogW11cbiAgfSk7XG4gIGNvbnN0IFticmFuZElucHV0LCBzZXRCcmFuZElucHV0XSA9IHVzZVN0YXRlKCcnKTtcbiAgY29uc3QgW2F2b2lkZWRCcmFuZElucHV0LCBzZXRBdm9pZGVkQnJhbmRJbnB1dF0gPSB1c2VTdGF0ZSgnJyk7XG5cbiAgY29uc3QgdG9nZ2xlQXJyYXkgPSAoZmllbGQsIHZhbHVlKSA9PiB7XG4gICAgc2V0UHJvZmlsZSgocHJldikgPT4gKHtcbiAgICAgIC4uLnByZXYsXG4gICAgICBbZmllbGRdOiBwcmV2W2ZpZWxkXT8uaW5jbHVkZXModmFsdWUpID9cbiAgICAgIHByZXZbZmllbGRdLmZpbHRlcigodikgPT4gdiAhPT0gdmFsdWUpIDpcbiAgICAgIFsuLi4ocHJldltmaWVsZF0gfHwgW10pLCB2YWx1ZV1cbiAgICB9KSk7XG4gIH07XG5cbiAgY29uc3QgYWRkQnJhbmQgPSAoZmllbGQsIGlucHV0VmFsLCBzZXRJbnB1dFZhbCkgPT4ge1xuICAgIGlmIChpbnB1dFZhbC50cmltKCkpIHtcbiAgICAgIHNldFByb2ZpbGUoKHByZXYpID0+ICh7XG4gICAgICAgIC4uLnByZXYsXG4gICAgICAgIFtmaWVsZF06IFsuLi4ocHJldltmaWVsZF0gfHwgW10pLCBpbnB1dFZhbC50cmltKCldXG4gICAgICB9KSk7XG4gICAgICBzZXRJbnB1dFZhbCgnJyk7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IHJlbW92ZUJyYW5kID0gKGZpZWxkLCBicmFuZCkgPT4ge1xuICAgIHNldFByb2ZpbGUoKHByZXYpID0+ICh7XG4gICAgICAuLi5wcmV2LFxuICAgICAgW2ZpZWxkXTogcHJldltmaWVsZF0uZmlsdGVyKChiKSA9PiBiICE9PSBicmFuZClcbiAgICB9KSk7XG4gIH07XG5cbiAgY29uc3Qgc3RlcHMgPSBbXG4gIHtcbiAgICB0aXRsZTogJ0luZm9ybWF0aW9ucyBnw6luw6lyYWxlcycsXG4gICAgc3VidGl0bGU6ICdHZW5yZSBldCB0YWlsbGVzJyxcbiAgICBjb250ZW50OlxuICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjg5OjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJzcGFjZS15LTZcIj5cbiAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDo5MDoxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiPlxuICAgICAgICAgICAgPExhYmVsIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDo5MToxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ0ZXh0LXNtIGZvbnQtc2VtaWJvbGQgbWItMyBibG9ja1wiPkdlbnJlPC9MYWJlbD5cbiAgICAgICAgICAgIDxSYWRpb0dyb3VwIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDo5MjoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIHZhbHVlPXtwcm9maWxlLmdlbmRlcn0gb25WYWx1ZUNoYW5nZT17KHYpID0+IHNldFByb2ZpbGUoKHApID0+ICh7IC4uLnAsIGdlbmRlcjogdiB9KSl9IGNsYXNzTmFtZT1cImZsZXggZ2FwLTRcIj5cbiAgICAgICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6OTM6MTRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwiZmxleCBpdGVtcy1jZW50ZXIgZ2FwLTJcIj5cbiAgICAgICAgICAgICAgICA8UmFkaW9Hcm91cEl0ZW0gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjk0OjE2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIHZhbHVlPVwiaG9tbWVcIiBpZD1cImhvbW1lXCIgLz5cbiAgICAgICAgICAgICAgICA8TGFiZWwgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjk1OjE2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGh0bWxGb3I9XCJob21tZVwiPkhvbW1lPC9MYWJlbD5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjk3OjE0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cImZsZXggaXRlbXMtY2VudGVyIGdhcC0yXCI+XG4gICAgICAgICAgICAgICAgPFJhZGlvR3JvdXBJdGVtIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDo5ODoxNlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiB2YWx1ZT1cImZlbW1lXCIgaWQ9XCJmZW1tZVwiIC8+XG4gICAgICAgICAgICAgICAgPExhYmVsIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDo5OToxNlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBodG1sRm9yPVwiZmVtbWVcIj5GZW1tZTwvTGFiZWw+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9SYWRpb0dyb3VwPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjEwMzoxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cImdyaWQgZ3JpZC1jb2xzLTEgc206Z3JpZC1jb2xzLTMgZ2FwLTRcIj5cbiAgICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjEwNDoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiPlxuICAgICAgICAgICAgICA8TGFiZWwgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjEwNToxNFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ0ZXh0LXNtIGZvbnQtc2VtaWJvbGQgbWItMiBibG9ja1wiPlRhaWxsZSBoYXV0PC9MYWJlbD5cbiAgICAgICAgICAgICAgPFNlbGVjdCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MTA2OjE0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgdmFsdWU9e3Byb2ZpbGUuc2l6ZV90b3B9IG9uVmFsdWVDaGFuZ2U9eyh2KSA9PiBzZXRQcm9maWxlKChwKSA9PiAoeyAuLi5wLCBzaXplX3RvcDogdiB9KSl9PlxuICAgICAgICAgICAgICAgIDxTZWxlY3RUcmlnZ2VyIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoxMDc6MTZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCI+PFNlbGVjdFZhbHVlIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoxMDc6MzFcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgcGxhY2Vob2xkZXI9XCJDaG9pc2lyXCIgLz48L1NlbGVjdFRyaWdnZXI+XG4gICAgICAgICAgICAgICAgPFNlbGVjdENvbnRlbnQgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjEwODoxNlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiPlxuICAgICAgICAgICAgICAgICAge1RPUF9TSVpFUy5tYXAoKHMsIF9fYXJySWR4X18pID0+IDxTZWxlY3RJdGVtIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoxMDk6MzhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBrZXk9e3N9IHZhbHVlPXtzfSBkYXRhLWFyci1pbmRleD17X19hcnJJZHhfX30gZGF0YS1hcnItdmFyaWFibGUtbmFtZT1cIlRPUF9TSVpFU1wiPntzfTwvU2VsZWN0SXRlbT4pfVxuICAgICAgICAgICAgICAgIDwvU2VsZWN0Q29udGVudD5cbiAgICAgICAgICAgICAgPC9TZWxlY3Q+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjExMzoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiPlxuICAgICAgICAgICAgICA8TGFiZWwgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjExNDoxNFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ0ZXh0LXNtIGZvbnQtc2VtaWJvbGQgbWItMiBibG9ja1wiPlRhaWxsZSBiYXM8L0xhYmVsPlxuICAgICAgICAgICAgICA8U2VsZWN0IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoxMTU6MTRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiB2YWx1ZT17cHJvZmlsZS5zaXplX2JvdHRvbX0gb25WYWx1ZUNoYW5nZT17KHYpID0+IHNldFByb2ZpbGUoKHApID0+ICh7IC4uLnAsIHNpemVfYm90dG9tOiB2IH0pKX0+XG4gICAgICAgICAgICAgICAgPFNlbGVjdFRyaWdnZXIgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjExNjoxNlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIj48U2VsZWN0VmFsdWUgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjExNjozMVwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBwbGFjZWhvbGRlcj1cIkNob2lzaXJcIiAvPjwvU2VsZWN0VHJpZ2dlcj5cbiAgICAgICAgICAgICAgICA8U2VsZWN0Q29udGVudCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MTE3OjE2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCI+XG4gICAgICAgICAgICAgICAgICB7Qk9UVE9NX1NJWkVTLm1hcCgocywgX19hcnJJZHhfXykgPT4gPFNlbGVjdEl0ZW0gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjExODo0MVwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGtleT17c30gdmFsdWU9e3N9IGRhdGEtYXJyLWluZGV4PXtfX2FycklkeF9ffSBkYXRhLWFyci12YXJpYWJsZS1uYW1lPVwiQk9UVE9NX1NJWkVTXCI+e3N9PC9TZWxlY3RJdGVtPil9XG4gICAgICAgICAgICAgICAgPC9TZWxlY3RDb250ZW50PlxuICAgICAgICAgICAgICA8L1NlbGVjdD5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MTIyOjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCI+XG4gICAgICAgICAgICAgIDxMYWJlbCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MTIzOjE0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInRleHQtc20gZm9udC1zZW1pYm9sZCBtYi0yIGJsb2NrXCI+UG9pbnR1cmU8L0xhYmVsPlxuICAgICAgICAgICAgICA8U2VsZWN0IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoxMjQ6MTRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiB2YWx1ZT17cHJvZmlsZS5zaG9lX3NpemV9IG9uVmFsdWVDaGFuZ2U9eyh2KSA9PiBzZXRQcm9maWxlKChwKSA9PiAoeyAuLi5wLCBzaG9lX3NpemU6IHYgfSkpfT5cbiAgICAgICAgICAgICAgICA8U2VsZWN0VHJpZ2dlciBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MTI1OjE2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiPjxTZWxlY3RWYWx1ZSBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MTI1OjMxXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIHBsYWNlaG9sZGVyPVwiQ2hvaXNpclwiIC8+PC9TZWxlY3RUcmlnZ2VyPlxuICAgICAgICAgICAgICAgIDxTZWxlY3RDb250ZW50IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoxMjY6MTZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIj5cbiAgICAgICAgICAgICAgICAgIHtBcnJheS5mcm9tKHsgbGVuZ3RoOiAxMyB9LCAoXywgaSkgPT4gU3RyaW5nKDM2ICsgaSkpLm1hcCgocykgPT4gPFNlbGVjdEl0ZW0gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjEyNzo4MVwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGtleT17c30gdmFsdWU9e3N9IGRhdGEtY29sbGVjdGlvbi1pdGVtLWZpZWxkPVwic1wiPntzfTwvU2VsZWN0SXRlbT4pfVxuICAgICAgICAgICAgICAgIDwvU2VsZWN0Q29udGVudD5cbiAgICAgICAgICAgICAgPC9TZWxlY3Q+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnUHLDqWbDqXJlbmNlcyB2ZXN0aW1lbnRhaXJlcycsXG4gICAgc3VidGl0bGU6ICdUeXBlcyBkZSB2w6p0ZW1lbnRzJyxcbiAgICBjb250ZW50OlxuICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjEzOTo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwic3BhY2UteS01XCI+XG4gICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MTQwOjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCI+XG4gICAgICAgICAgICA8TGFiZWwgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjE0MToxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ0ZXh0LXNtIGZvbnQtc2VtaWJvbGQgbWItMiBibG9ja1wiPkhhdXRzPC9MYWJlbD5cbiAgICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjE0MjoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cImZsZXggZmxleC13cmFwIGdhcC0yXCI+e1RPUFMubWFwKCh0LCBfX2FycklkeF9fKSA9PiA8VG9nZ2xlUGlsbCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MTQyOjY1XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIga2V5PXt0fSBsYWJlbD17dH0gc2VsZWN0ZWQ9e3Byb2ZpbGUucHJlZmVycmVkX3RvcHM/LmluY2x1ZGVzKHQpfSBvblRvZ2dsZT17KCkgPT4gdG9nZ2xlQXJyYXkoJ3ByZWZlcnJlZF90b3BzJywgdCl9IGRhdGEtYXJyLWluZGV4PXtfX2FycklkeF9ffSBkYXRhLWFyci12YXJpYWJsZS1uYW1lPVwiVE9QU1wiIC8+KX08L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoxNDQ6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIj5cbiAgICAgICAgICAgIDxMYWJlbCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MTQ1OjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInRleHQtc20gZm9udC1zZW1pYm9sZCBtYi0yIGJsb2NrXCI+Q291Y2hlcyBpbnRlcm3DqWRpYWlyZXM8L0xhYmVsPlxuICAgICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MTQ2OjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZmxleCBmbGV4LXdyYXAgZ2FwLTJcIj57TUlEX0xBWUVSUy5tYXAoKHQsIF9fYXJySWR4X18pID0+IDxUb2dnbGVQaWxsIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoxNDY6NzFcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBrZXk9e3R9IGxhYmVsPXt0fSBzZWxlY3RlZD17cHJvZmlsZS5wcmVmZXJyZWRfbWlkX2xheWVycz8uaW5jbHVkZXModCl9IG9uVG9nZ2xlPXsoKSA9PiB0b2dnbGVBcnJheSgncHJlZmVycmVkX21pZF9sYXllcnMnLCB0KX0gZGF0YS1hcnItaW5kZXg9e19fYXJySWR4X199IGRhdGEtYXJyLXZhcmlhYmxlLW5hbWU9XCJNSURfTEFZRVJTXCIgLz4pfTwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjE0ODoxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiPlxuICAgICAgICAgICAgPExhYmVsIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoxNDk6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidGV4dC1zbSBmb250LXNlbWlib2xkIG1iLTIgYmxvY2tcIj5CYXM8L0xhYmVsPlxuICAgICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MTUwOjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZmxleCBmbGV4LXdyYXAgZ2FwLTJcIj57Qk9UVE9NUy5tYXAoKHQsIF9fYXJySWR4X18pID0+IDxUb2dnbGVQaWxsIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoxNTA6NjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBrZXk9e3R9IGxhYmVsPXt0fSBzZWxlY3RlZD17cHJvZmlsZS5wcmVmZXJyZWRfYm90dG9tcz8uaW5jbHVkZXModCl9IG9uVG9nZ2xlPXsoKSA9PiB0b2dnbGVBcnJheSgncHJlZmVycmVkX2JvdHRvbXMnLCB0KX0gZGF0YS1hcnItaW5kZXg9e19fYXJySWR4X199IGRhdGEtYXJyLXZhcmlhYmxlLW5hbWU9XCJCT1RUT01TXCIgLz4pfTwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjE1MjoxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiPlxuICAgICAgICAgICAgPExhYmVsIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoxNTM6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidGV4dC1zbSBmb250LXNlbWlib2xkIG1iLTIgYmxvY2tcIj5DaGF1c3N1cmVzPC9MYWJlbD5cbiAgICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjE1NDoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cImZsZXggZmxleC13cmFwIGdhcC0yXCI+e1NIT0VTLm1hcCgodCwgX19hcnJJZHhfXykgPT4gPFRvZ2dsZVBpbGwgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjE1NDo2NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGtleT17dH0gbGFiZWw9e3R9IHNlbGVjdGVkPXtwcm9maWxlLnByZWZlcnJlZF9zaG9lcz8uaW5jbHVkZXModCl9IG9uVG9nZ2xlPXsoKSA9PiB0b2dnbGVBcnJheSgncHJlZmVycmVkX3Nob2VzJywgdCl9IGRhdGEtYXJyLWluZGV4PXtfX2FycklkeF9ffSBkYXRhLWFyci12YXJpYWJsZS1uYW1lPVwiU0hPRVNcIiAvPil9PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ1N0eWxlICYgQ291bGV1cnMnLFxuICAgIHN1YnRpdGxlOiAnVm9zIGdvw7t0cycsXG4gICAgY29udGVudDpcbiAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoxNjM6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cInNwYWNlLXktNVwiPlxuICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjE2NDoxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiPlxuICAgICAgICAgICAgPExhYmVsIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoxNjU6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidGV4dC1zbSBmb250LXNlbWlib2xkIG1iLTIgYmxvY2tcIj5TdHlsZSB2ZXN0aW1lbnRhaXJlPC9MYWJlbD5cbiAgICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjE2NjoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cImZsZXggZmxleC13cmFwIGdhcC0yXCI+e1NUWUxFUy5tYXAoKHMsIF9fYXJySWR4X18pID0+IDxUb2dnbGVQaWxsIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoxNjY6NjdcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBrZXk9e3N9IGxhYmVsPXtzfSBzZWxlY3RlZD17cHJvZmlsZS5zdHlsZT8uaW5jbHVkZXMocyl9IG9uVG9nZ2xlPXsoKSA9PiB0b2dnbGVBcnJheSgnc3R5bGUnLCBzKX0gZGF0YS1hcnItaW5kZXg9e19fYXJySWR4X199IGRhdGEtYXJyLXZhcmlhYmxlLW5hbWU9XCJTVFlMRVNcIiAvPil9PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MTY4OjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCI+XG4gICAgICAgICAgICA8TGFiZWwgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjE2OToxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ0ZXh0LXNtIGZvbnQtc2VtaWJvbGQgbWItMiBibG9ja1wiPkNvdWxldXJzIGZhdm9yaXRlczwvTGFiZWw+XG4gICAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoxNzA6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJmbGV4IGZsZXgtd3JhcCBnYXAtMlwiPntDT0xPUlMubWFwKChjLCBfX2FycklkeF9fKSA9PiA8VG9nZ2xlUGlsbCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MTcwOjY3XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIga2V5PXtjfSBsYWJlbD17Y30gc2VsZWN0ZWQ9e3Byb2ZpbGUuZmF2b3JpdGVfY29sb3JzPy5pbmNsdWRlcyhjKX0gb25Ub2dnbGU9eygpID0+IHRvZ2dsZUFycmF5KCdmYXZvcml0ZV9jb2xvcnMnLCBjKX0gZGF0YS1hcnItaW5kZXg9e19fYXJySWR4X199IGRhdGEtYXJyLXZhcmlhYmxlLW5hbWU9XCJDT0xPUlNcIiAvPil9PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MTcyOjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCI+XG4gICAgICAgICAgICA8TGFiZWwgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjE3MzoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ0ZXh0LXNtIGZvbnQtc2VtaWJvbGQgbWItMiBibG9ja1wiPkNvdWxldXJzIMOgIMOpdml0ZXI8L0xhYmVsPlxuICAgICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MTc0OjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZmxleCBmbGV4LXdyYXAgZ2FwLTJcIj57Q09MT1JTLm1hcCgoYywgX19hcnJJZHhfXykgPT4gPFRvZ2dsZVBpbGwgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjE3NDo2N1wiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGtleT17Y30gbGFiZWw9e2N9IHNlbGVjdGVkPXtwcm9maWxlLmF2b2lkZWRfY29sb3JzPy5pbmNsdWRlcyhjKX0gb25Ub2dnbGU9eygpID0+IHRvZ2dsZUFycmF5KCdhdm9pZGVkX2NvbG9ycycsIGMpfSBkYXRhLWFyci1pbmRleD17X19hcnJJZHhfX30gZGF0YS1hcnItdmFyaWFibGUtbmFtZT1cIkNPTE9SU1wiIC8+KX08L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnTWFycXVlcycsXG4gICAgc3VidGl0bGU6ICdPcHRpb25uZWwnLFxuICAgIGNvbnRlbnQ6XG4gICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MTgzOjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJzcGFjZS15LTVcIj5cbiAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoxODQ6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIj5cbiAgICAgICAgICAgIDxMYWJlbCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MTg1OjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInRleHQtc20gZm9udC1zZW1pYm9sZCBtYi0yIGJsb2NrXCI+TWFycXVlcyBmYXZvcml0ZXM8L0xhYmVsPlxuICAgICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MTg2OjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZmxleCBnYXAtMiBtYi0yXCI+XG4gICAgICAgICAgICAgIDxJbnB1dCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MTg3OjE0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgdmFsdWU9e2JyYW5kSW5wdXR9IG9uQ2hhbmdlPXsoZSkgPT4gc2V0QnJhbmRJbnB1dChlLnRhcmdldC52YWx1ZSl9IHBsYWNlaG9sZGVyPVwiQWpvdXRlciB1bmUgbWFycXVlXCIgb25LZXlEb3duPXsoZSkgPT4gZS5rZXkgPT09ICdFbnRlcicgJiYgKGUucHJldmVudERlZmF1bHQoKSwgYWRkQnJhbmQoJ2Zhdm9yaXRlX2JyYW5kcycsIGJyYW5kSW5wdXQsIHNldEJyYW5kSW5wdXQpKX0gLz5cbiAgICAgICAgICAgICAgPEJ1dHRvbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MTg4OjE0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgdHlwZT1cImJ1dHRvblwiIHNpemU9XCJzbVwiIG9uQ2xpY2s9eygpID0+IGFkZEJyYW5kKCdmYXZvcml0ZV9icmFuZHMnLCBicmFuZElucHV0LCBzZXRCcmFuZElucHV0KX0+QWpvdXRlcjwvQnV0dG9uPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoxOTA6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJmbGV4IGZsZXgtd3JhcCBnYXAtMlwiPlxuICAgICAgICAgICAgICB7cHJvZmlsZS5mYXZvcml0ZV9icmFuZHM/Lm1hcCgoYikgPT5cbiAgICAgICAgICA8QmFkZ2UgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjE5MjoxNlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGtleT17Yn0gdmFyaWFudD1cInNlY29uZGFyeVwiIGNsYXNzTmFtZT1cImN1cnNvci1wb2ludGVyXCIgb25DbGljaz17KCkgPT4gcmVtb3ZlQnJhbmQoJ2Zhdm9yaXRlX2JyYW5kcycsIGIpfSBkYXRhLWNvbGxlY3Rpb24taXRlbS1maWVsZD1cImJcIj57Yn0g4pyVPC9CYWRnZT5cbiAgICAgICAgICApfVxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MTk2OjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCI+XG4gICAgICAgICAgICA8TGFiZWwgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjE5NzoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ0ZXh0LXNtIGZvbnQtc2VtaWJvbGQgbWItMiBibG9ja1wiPk1hcnF1ZXMgw6Agw6l2aXRlcjwvTGFiZWw+XG4gICAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoxOTg6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJmbGV4IGdhcC0yIG1iLTJcIj5cbiAgICAgICAgICAgICAgPElucHV0IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoxOTk6MTRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiB2YWx1ZT17YXZvaWRlZEJyYW5kSW5wdXR9IG9uQ2hhbmdlPXsoZSkgPT4gc2V0QXZvaWRlZEJyYW5kSW5wdXQoZS50YXJnZXQudmFsdWUpfSBwbGFjZWhvbGRlcj1cIkFqb3V0ZXIgdW5lIG1hcnF1ZVwiIG9uS2V5RG93bj17KGUpID0+IGUua2V5ID09PSAnRW50ZXInICYmIChlLnByZXZlbnREZWZhdWx0KCksIGFkZEJyYW5kKCdhdm9pZGVkX2JyYW5kcycsIGF2b2lkZWRCcmFuZElucHV0LCBzZXRBdm9pZGVkQnJhbmRJbnB1dCkpfSAvPlxuICAgICAgICAgICAgICA8QnV0dG9uIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoyMDA6MTRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiB0eXBlPVwiYnV0dG9uXCIgc2l6ZT1cInNtXCIgb25DbGljaz17KCkgPT4gYWRkQnJhbmQoJ2F2b2lkZWRfYnJhbmRzJywgYXZvaWRlZEJyYW5kSW5wdXQsIHNldEF2b2lkZWRCcmFuZElucHV0KX0+QWpvdXRlcjwvQnV0dG9uPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoyMDI6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJmbGV4IGZsZXgtd3JhcCBnYXAtMlwiPlxuICAgICAgICAgICAgICB7cHJvZmlsZS5hdm9pZGVkX2JyYW5kcz8ubWFwKChiKSA9PlxuICAgICAgICAgIDxCYWRnZSBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MjA0OjE2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIga2V5PXtifSB2YXJpYW50PVwic2Vjb25kYXJ5XCIgY2xhc3NOYW1lPVwiY3Vyc29yLXBvaW50ZXJcIiBvbkNsaWNrPXsoKSA9PiByZW1vdmVCcmFuZCgnYXZvaWRlZF9icmFuZHMnLCBiKX0gZGF0YS1jb2xsZWN0aW9uLWl0ZW0tZmllbGQ9XCJiXCI+e2J9IOKclTwvQmFkZ2U+XG4gICAgICAgICAgKX1cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cblxuICB9XTtcblxuXG4gIGNvbnN0IGNhblByb2NlZWQgPSAoKSA9PiB7XG4gICAgaWYgKHN0ZXAgPT09IDApIHJldHVybiBwcm9maWxlLmdlbmRlciAmJiBwcm9maWxlLnNpemVfdG9wICYmIHByb2ZpbGUuc2l6ZV9ib3R0b20gJiYgcHJvZmlsZS5zaG9lX3NpemU7XG4gICAgcmV0dXJuIHRydWU7XG4gIH07XG5cbiAgcmV0dXJuIChcbiAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoyMTk6NFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cIm1heC13LTJ4bCBteC1hdXRvIHB4LTQgcHktOFwiPlxuICAgICAgey8qIFByb2dyZXNzICovfVxuICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MjIxOjZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJmbGV4IGdhcC0yIG1iLThcIj5cbiAgICAgICAge3N0ZXBzLm1hcCgoXywgaSkgPT5cbiAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MjIzOjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIga2V5PXtpfSBjbGFzc05hbWU9e2NuKFwiaC0xLjUgZmxleC0xIHJvdW5kZWQtZnVsbCB0cmFuc2l0aW9uLWFsbFwiLCBpIDw9IHN0ZXAgPyBcImJnLXByaW1hcnlcIiA6IFwiYmctbXV0ZWRcIil9IC8+XG4gICAgICAgICl9XG4gICAgICA8L2Rpdj5cblxuICAgICAgPEFuaW1hdGVQcmVzZW5jZSBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MjI3OjZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBtb2RlPVwid2FpdFwiPlxuICAgICAgICA8bW90aW9uLmRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MjI4OjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIlxuICAgICAgICBrZXk9e3N0ZXB9XG4gICAgICAgIGluaXRpYWw9e3sgb3BhY2l0eTogMCwgeDogMjAgfX1cbiAgICAgICAgYW5pbWF0ZT17eyBvcGFjaXR5OiAxLCB4OiAwIH19XG4gICAgICAgIGV4aXQ9e3sgb3BhY2l0eTogMCwgeDogLTIwIH19XG4gICAgICAgIHRyYW5zaXRpb249e3sgZHVyYXRpb246IDAuMiB9fSBkYXRhLWNvbGxlY3Rpb24taXRlbS1maWVsZD1cInN0ZXAuY29udGVudFwiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWlkPXtzdGVwcz8uaWQgfHwgc3RlcHM/Ll9pZH0+XG4gICAgICAgICAgXG4gICAgICAgICAgPGgyIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoyMzU6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJmb250LWRpc3BsYXkgZm9udC1ib2xkIHRleHQtMnhsIG1iLTFcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1maWVsZD1cInN0ZXAudGl0bGVcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1pZD17c3RlcHM/LmlkIHx8IHN0ZXBzPy5faWR9PntzdGVwc1tzdGVwXS50aXRsZX08L2gyPlxuICAgICAgICAgIDxwIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoyMzY6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJ0ZXh0LW11dGVkLWZvcmVncm91bmQgbWItNlwiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWZpZWxkPVwic3RlcC5zdWJ0aXRsZVwiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWlkPXtzdGVwcz8uaWQgfHwgc3RlcHM/Ll9pZH0+e3N0ZXBzW3N0ZXBdLnN1YnRpdGxlfTwvcD5cbiAgICAgICAgICB7c3RlcHNbc3RlcF0uY29udGVudH1cbiAgICAgICAgPC9tb3Rpb24uZGl2PlxuICAgICAgPC9BbmltYXRlUHJlc2VuY2U+XG5cbiAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjI0MTo2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZmxleCBqdXN0aWZ5LWJldHdlZW4gbXQtOFwiPlxuICAgICAgICA8QnV0dG9uIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL1Byb2ZpbGVTZXR1cDoyNDI6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIHZhcmlhbnQ9XCJnaG9zdFwiIG9uQ2xpY2s9eygpID0+IHNldFN0ZXAoKHMpID0+IHMgLSAxKX0gZGlzYWJsZWQ9e3N0ZXAgPT09IDB9PlxuICAgICAgICAgIDxDaGV2cm9uTGVmdCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MjQzOjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInctNCBoLTQgbXItMVwiIC8+IFJldG91clxuICAgICAgICA8L0J1dHRvbj5cbiAgICAgICAge3N0ZXAgPCBzdGVwcy5sZW5ndGggLSAxID9cbiAgICAgICAgPEJ1dHRvbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MjQ2OjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgb25DbGljaz17KCkgPT4gc2V0U3RlcCgocykgPT4gcyArIDEpfSBkaXNhYmxlZD17IWNhblByb2NlZWQoKX0+XG4gICAgICAgICAgICBTdWl2YW50IDxDaGV2cm9uUmlnaHQgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjI0NzoyMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ3LTQgaC00IG1sLTFcIiAvPlxuICAgICAgICAgIDwvQnV0dG9uPiA6XG5cbiAgICAgICAgPEJ1dHRvbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9Qcm9maWxlU2V0dXA6MjUwOjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgb25DbGljaz17KCkgPT4gb25TYXZlKHByb2ZpbGUpfSBjbGFzc05hbWU9XCJiZy1wcmltYXJ5XCI+XG4gICAgICAgICAgICA8U3BhcmtsZXMgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwOjI1MToxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ3LTQgaC00IG1yLTFcIiAvPiBUZXJtaW5lclxuICAgICAgICAgIDwvQnV0dG9uPlxuICAgICAgICB9XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj4pO1xuXG59Il0sImZpbGUiOiIvYXBwL3NyYy9jb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwLmpzeCJ9