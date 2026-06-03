import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/components/profile/InlineProfile.jsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=d6934225"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("/app/src/components/profile/InlineProfile.jsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
var _s = $RefreshSig$();
import __vite__cjsImport3_react from "/node_modules/.vite/deps/react.js?v=d6934225"; const useState = __vite__cjsImport3_react["useState"]; const useEffect = __vite__cjsImport3_react["useEffect"];
import { Button } from "/src/components/ui/button.jsx";
import { Label } from "/src/components/ui/label.jsx";
import { cn } from "/src/lib/utils.js";
import { ChevronDown, ChevronUp, UserPen } from "/node_modules/.vite/deps/lucide-react.js?v=56e2d6cc";
import { useKidsMode } from "/src/lib/KidsModeContext.jsx";
const STYLES = ["Décontracté", "Streetwear", "Classique", "Minimaliste", "Sport", "Travail"];
const TOP_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const BOTTOM_SIZES = ["36", "38", "40", "42", "44", "46", "48"];
const SHOE_SIZES = Array.from({ length: 13 }, (_, i) => String(36 + i));
const KIDS_TOP_SIZES = ["2A", "3A", "4A", "5A", "6A", "8A", "10A", "12A", "14A"];
const KIDS_BOTTOM_SIZES = ["2A", "3A", "4A", "5A", "6A", "8A", "10A", "12A", "14A"];
const KIDS_SHOE_SIZES = Array.from({ length: 13 }, (_, i) => String(24 + i));
function SizeButton({ value, selected, onClick, "data-collection-item-id": __dataCollectionItemId }) {
  return /* @__PURE__ */ jsxDEV(
    "button",
    {
      "data-source-location": "components/profile/InlineProfile:20:4",
      "data-dynamic-content": "true",
      type: "button",
      onClick,
      className: cn(
        "px-2 py-1 rounded-lg text-xs font-medium border transition-all",
        selected ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary/40"
      ),
      "data-collection-item-id": __dataCollectionItemId,
      "data-collection-item-field": "value",
      children: value
    },
    void 0,
    false,
    {
      fileName: "/app/src/components/profile/InlineProfile.jsx",
      lineNumber: 39,
      columnNumber: 5
    },
    this
  );
}
_c = SizeButton;
export default function InlineProfile({ profile, onSave, id }) {
  _s();
  const { kidsMode } = useKidsMode();
  const [expanded, setExpanded] = useState(!profile);
  const [gender, setGender] = useState(profile?.gender || (kidsMode ? "garçon" : "homme"));
  const [sizeTop, setSizeTop] = useState(profile?.size_top || "");
  const [sizeBottom, setSizeBottom] = useState(profile?.size_bottom || "");
  const [shoeSize, setShoeSize] = useState(profile?.shoe_size || "");
  const [styles, setStyles] = useState(profile?.style || []);
  const [saved, setSaved] = useState(!!profile);
  useEffect(() => {
    if (kidsMode && (gender === "homme" || gender === "femme")) {
      setGender("garçon");
      setSizeTop("");
      setSizeBottom("");
      setShoeSize("");
    } else if (!kidsMode && (gender === "garçon" || gender === "fille")) {
      setGender("homme");
      setSizeTop("");
      setSizeBottom("");
      setShoeSize("");
    }
  }, [kidsMode]);
  const toggleStyle = (s) => setStyles((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);
  const canSave = gender && sizeTop && sizeBottom && shoeSize;
  const handleSave = () => {
    const data = { ...profile || {}, gender, size_top: sizeTop, size_bottom: sizeBottom, shoe_size: shoeSize, style: styles };
    onSave(data);
    setSaved(true);
    setExpanded(false);
  };
  const topSizes = kidsMode ? KIDS_TOP_SIZES : TOP_SIZES;
  const bottomSizes = kidsMode ? KIDS_BOTTOM_SIZES : BOTTOM_SIZES;
  const shoeSizes = kidsMode ? KIDS_SHOE_SIZES : SHOE_SIZES;
  const genderOptions = kidsMode ? [{ value: "garçon", label: "👦 Garçon" }, { value: "fille", label: "👧 Fille" }] : [{ value: "homme", label: "👨 Homme" }, { value: "femme", label: "👩 Femme" }];
  const profileSummary = saved && profile ? `${profile.gender === "homme" ? "👨" : profile.gender === "femme" ? "👩" : profile.gender === "garçon" ? "👦" : "👧"} ${profile.gender} · Haut ${profile.size_top} · Bas ${profile.size_bottom} · Pointure ${profile.shoe_size}` : "Configurez votre profil";
  return /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/InlineProfile:82:4", "data-dynamic-content": "true", className: "border border-border/50 rounded-xl overflow-hidden", children: [
    /* @__PURE__ */ jsxDEV(
      "button",
      {
        "data-source-location": "components/profile/InlineProfile:84:6",
        "data-dynamic-content": "true",
        type: "button",
        onClick: () => setExpanded((e) => !e),
        className: "w-full flex items-center justify-between p-4 hover:bg-muted/30 transition-colors",
        children: [
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/InlineProfile:89:8", "data-dynamic-content": "true", className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(UserPen, { "data-source-location": "components/profile/InlineProfile:90:10", "data-dynamic-content": "false", className: "w-4 h-4 text-primary shrink-0" }, void 0, false, {
              fileName: "/app/src/components/profile/InlineProfile.jsx",
              lineNumber: 109,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/InlineProfile:91:10", "data-dynamic-content": "true", className: "text-left", children: [
              /* @__PURE__ */ jsxDEV("p", { "data-source-location": "components/profile/InlineProfile:92:12", "data-dynamic-content": "false", className: "text-sm font-semibold", children: "Mon profil" }, void 0, false, {
                fileName: "/app/src/components/profile/InlineProfile.jsx",
                lineNumber: 111,
                columnNumber: 13
              }, this),
              !expanded && /* @__PURE__ */ jsxDEV("p", { "data-source-location": "components/profile/InlineProfile:93:26", "data-dynamic-content": "true", className: "text-xs text-muted-foreground", "data-collection-item-field": "profileSummary", "data-collection-item-id": id, children: profileSummary }, void 0, false, {
                fileName: "/app/src/components/profile/InlineProfile.jsx",
                lineNumber: 112,
                columnNumber: 27
              }, this)
            ] }, void 0, true, {
              fileName: "/app/src/components/profile/InlineProfile.jsx",
              lineNumber: 110,
              columnNumber: 11
            }, this)
          ] }, void 0, true, {
            fileName: "/app/src/components/profile/InlineProfile.jsx",
            lineNumber: 108,
            columnNumber: 9
          }, this),
          expanded ? /* @__PURE__ */ jsxDEV(ChevronUp, { "data-source-location": "components/profile/InlineProfile:96:20", "data-dynamic-content": "false", className: "w-4 h-4 text-muted-foreground" }, void 0, false, {
            fileName: "/app/src/components/profile/InlineProfile.jsx",
            lineNumber: 115,
            columnNumber: 21
          }, this) : /* @__PURE__ */ jsxDEV(ChevronDown, { "data-source-location": "components/profile/InlineProfile:96:78", "data-dynamic-content": "false", className: "w-4 h-4 text-muted-foreground" }, void 0, false, {
            fileName: "/app/src/components/profile/InlineProfile.jsx",
            lineNumber: 115,
            columnNumber: 170
          }, this)
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/src/components/profile/InlineProfile.jsx",
        lineNumber: 103,
        columnNumber: 7
      },
      this
    ),
    expanded && /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/InlineProfile:101:8", "data-dynamic-content": "true", className: "px-4 pb-4 space-y-4 border-t border-border/50 pt-4", children: [
      /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/InlineProfile:103:10", "data-dynamic-content": "true", children: [
        /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "components/profile/InlineProfile:104:12", "data-dynamic-content": "true", className: "text-xs font-semibold mb-2 block", children: kidsMode ? "Enfant" : "Genre" }, void 0, false, {
          fileName: "/app/src/components/profile/InlineProfile.jsx",
          lineNumber: 123,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/InlineProfile:105:12", "data-dynamic-content": "true", className: "flex gap-2", children: genderOptions.map(
          ({ value, label, id: id2 }) => /* @__PURE__ */ jsxDEV(
            "button",
            {
              "data-source-location": "components/profile/InlineProfile:107:16",
              "data-dynamic-content": "true",
              type: "button",
              onClick: () => {
                setGender(value);
                setSizeTop("");
                setSizeBottom("");
                setShoeSize("");
              },
              className: cn(
                "flex-1 py-2 rounded-xl border-2 text-sm font-semibold transition-all",
                gender === value ? "border-primary bg-primary/10 text-primary" : "border-border hover:border-primary/40"
              ),
              "data-collection-item-field": "label",
              "data-collection-item-id": id2,
              children: label
            },
            value,
            false,
            {
              fileName: "/app/src/components/profile/InlineProfile.jsx",
              lineNumber: 126,
              columnNumber: 13
            },
            this
          )
        ) }, void 0, false, {
          fileName: "/app/src/components/profile/InlineProfile.jsx",
          lineNumber: 124,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/components/profile/InlineProfile.jsx",
        lineNumber: 122,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/InlineProfile:123:10", "data-dynamic-content": "true", className: "grid grid-cols-3 gap-3", children: [
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/InlineProfile:124:12", "data-dynamic-content": "true", children: [
          /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "components/profile/InlineProfile:125:14", "data-dynamic-content": "false", className: "text-xs font-semibold mb-1.5 block", children: "Taille haut" }, void 0, false, {
            fileName: "/app/src/components/profile/InlineProfile.jsx",
            lineNumber: 144,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/InlineProfile:126:14", "data-dynamic-content": "true", className: "flex flex-wrap gap-1", children: topSizes.map((s) => /* @__PURE__ */ jsxDEV(SizeButton, { "data-source-location": "components/profile/InlineProfile:127:35", "data-dynamic-content": "true", value: s, selected: sizeTop === s, onClick: () => setSizeTop(s) }, s, false, {
            fileName: "/app/src/components/profile/InlineProfile.jsx",
            lineNumber: 146,
            columnNumber: 38
          }, this)) }, void 0, false, {
            fileName: "/app/src/components/profile/InlineProfile.jsx",
            lineNumber: 145,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/components/profile/InlineProfile.jsx",
          lineNumber: 143,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/InlineProfile:130:12", "data-dynamic-content": "true", children: [
          /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "components/profile/InlineProfile:131:14", "data-dynamic-content": "false", className: "text-xs font-semibold mb-1.5 block", children: "Taille bas" }, void 0, false, {
            fileName: "/app/src/components/profile/InlineProfile.jsx",
            lineNumber: 150,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/InlineProfile:132:14", "data-dynamic-content": "true", className: "flex flex-wrap gap-1", children: bottomSizes.map((s) => /* @__PURE__ */ jsxDEV(SizeButton, { "data-source-location": "components/profile/InlineProfile:133:38", "data-dynamic-content": "true", value: s, selected: sizeBottom === s, onClick: () => setSizeBottom(s) }, s, false, {
            fileName: "/app/src/components/profile/InlineProfile.jsx",
            lineNumber: 152,
            columnNumber: 41
          }, this)) }, void 0, false, {
            fileName: "/app/src/components/profile/InlineProfile.jsx",
            lineNumber: 151,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/components/profile/InlineProfile.jsx",
          lineNumber: 149,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/InlineProfile:136:12", "data-dynamic-content": "true", children: [
          /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "components/profile/InlineProfile:137:14", "data-dynamic-content": "false", className: "text-xs font-semibold mb-1.5 block", children: "Pointure" }, void 0, false, {
            fileName: "/app/src/components/profile/InlineProfile.jsx",
            lineNumber: 156,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/InlineProfile:138:14", "data-dynamic-content": "true", className: "flex flex-wrap gap-1", children: shoeSizes.map((s) => /* @__PURE__ */ jsxDEV(SizeButton, { "data-source-location": "components/profile/InlineProfile:139:36", "data-dynamic-content": "true", value: s, selected: shoeSize === s, onClick: () => setShoeSize(s) }, s, false, {
            fileName: "/app/src/components/profile/InlineProfile.jsx",
            lineNumber: 158,
            columnNumber: 39
          }, this)) }, void 0, false, {
            fileName: "/app/src/components/profile/InlineProfile.jsx",
            lineNumber: 157,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/components/profile/InlineProfile.jsx",
          lineNumber: 155,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/components/profile/InlineProfile.jsx",
        lineNumber: 142,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/InlineProfile:145:10", "data-dynamic-content": "true", children: [
        /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "components/profile/InlineProfile:146:12", "data-dynamic-content": "false", className: "text-xs font-semibold mb-2 block", children: "Style" }, void 0, false, {
          fileName: "/app/src/components/profile/InlineProfile.jsx",
          lineNumber: 165,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/profile/InlineProfile:147:12", "data-dynamic-content": "true", className: "flex flex-wrap gap-1.5", children: STYLES.map(
          (s, __arrIdx__) => /* @__PURE__ */ jsxDEV(
            "button",
            {
              "data-source-location": "components/profile/InlineProfile:149:16",
              "data-dynamic-content": "true",
              type: "button",
              onClick: () => toggleStyle(s),
              className: cn(
                "px-3 py-1.5 rounded-full text-xs font-medium border transition-all",
                styles.includes(s) ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary/40"
              ),
              "data-arr-index": __arrIdx__,
              "data-arr-variable-name": "STYLES",
              children: s
            },
            s,
            false,
            {
              fileName: "/app/src/components/profile/InlineProfile.jsx",
              lineNumber: 168,
              columnNumber: 13
            },
            this
          )
        ) }, void 0, false, {
          fileName: "/app/src/components/profile/InlineProfile.jsx",
          lineNumber: 166,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/components/profile/InlineProfile.jsx",
        lineNumber: 164,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(Button, { "data-source-location": "components/profile/InlineProfile:164:10", "data-dynamic-content": "true", className: "w-full h-9 text-sm", onClick: handleSave, disabled: !canSave, children: "Enregistrer le profil" }, void 0, false, {
        fileName: "/app/src/components/profile/InlineProfile.jsx",
        lineNumber: 183,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/src/components/profile/InlineProfile.jsx",
      lineNumber: 120,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/src/components/profile/InlineProfile.jsx",
    lineNumber: 101,
    columnNumber: 5
  }, this);
}
_s(InlineProfile, "esIdocHQ9T0Rr7lONmD24IfYl48=", false, function() {
  return [useKidsMode];
});
_c2 = InlineProfile;
var _c, _c2;
$RefreshReg$(_c, "SizeButton");
$RefreshReg$(_c2, "InlineProfile");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/app/src/components/profile/InlineProfile.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/app/src/components/profile/InlineProfile.jsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJtYXBwaW5ncyI6IkFBbUJJOzs7Ozs7Ozs7Ozs7Ozs7OztBQW5CSixTQUFTQSxVQUFVQyxpQkFBaUI7QUFDcEMsU0FBU0MsY0FBYztBQUN2QixTQUFTQyxhQUFhO0FBQ3RCLFNBQVNDLFVBQVU7QUFDbkIsU0FBU0MsYUFBYUMsV0FBV0MsZUFBZTtBQUNoRCxTQUFTQyxtQkFBbUI7QUFFNUIsTUFBTUMsU0FBUyxDQUFDLGVBQWUsY0FBYyxhQUFhLGVBQWUsU0FBUyxTQUFTO0FBQzNGLE1BQU1DLFlBQVksQ0FBQyxNQUFNLEtBQUssS0FBSyxLQUFLLE1BQU0sS0FBSztBQUNuRCxNQUFNQyxlQUFlLENBQUMsTUFBTSxNQUFNLE1BQU0sTUFBTSxNQUFNLE1BQU0sSUFBSTtBQUM5RCxNQUFNQyxhQUFhQyxNQUFNQyxLQUFLLEVBQUVDLFFBQVEsR0FBRyxHQUFHLENBQUNDLEdBQUdDLE1BQU1DLE9BQU8sS0FBS0QsQ0FBQyxDQUFDO0FBR3RFLE1BQU1FLGlCQUFpQixDQUFDLE1BQU0sTUFBTSxNQUFNLE1BQU0sTUFBTSxNQUFNLE9BQU8sT0FBTyxLQUFLO0FBQy9FLE1BQU1DLG9CQUFvQixDQUFDLE1BQU0sTUFBTSxNQUFNLE1BQU0sTUFBTSxNQUFNLE9BQU8sT0FBTyxLQUFLO0FBQ2xGLE1BQU1DLGtCQUFrQlIsTUFBTUMsS0FBSyxFQUFFQyxRQUFRLEdBQUcsR0FBRyxDQUFDQyxHQUFHQyxNQUFNQyxPQUFPLEtBQUtELENBQUMsQ0FBQztBQUUzRSxTQUFTSyxXQUFXLEVBQUVDLE9BQU9DLFVBQVVDLFNBQVMsMkJBQTJCQyx1QkFBdUIsR0FBRztBQUNuRyxTQUNFO0FBQUEsSUFBQztBQUFBO0FBQUEsTUFBTyx3QkFBcUI7QUFBQSxNQUF3Qyx3QkFBcUI7QUFBQSxNQUMxRixNQUFLO0FBQUEsTUFDTDtBQUFBLE1BQ0EsV0FBV3RCO0FBQUFBLFFBQ1Q7QUFBQSxRQUNBb0IsV0FBVyxzREFBc0Q7QUFBQSxNQUNuRTtBQUFBLE1BQUcsMkJBQXlCRTtBQUFBQSxNQUF3Qiw4QkFBMkI7QUFBQSxNQUU1RUg7QUFBQUE7QUFBQUEsSUFSSDtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsRUFTQTtBQUVKO0FBQUNJLEtBYlFMO0FBZVQsd0JBQXdCTSxjQUFjLEVBQUVDLFNBQVNDLFFBQVFDLEdBQUcsR0FBRztBQUFBQyxLQUFBO0FBQzdELFFBQU0sRUFBRUMsU0FBUyxJQUFJekIsWUFBWTtBQUNqQyxRQUFNLENBQUMwQixVQUFVQyxXQUFXLElBQUluQyxTQUFTLENBQUM2QixPQUFPO0FBQ2pELFFBQU0sQ0FBQ08sUUFBUUMsU0FBUyxJQUFJckMsU0FBUzZCLFNBQVNPLFdBQVdILFdBQVcsV0FBVyxRQUFRO0FBQ3ZGLFFBQU0sQ0FBQ0ssU0FBU0MsVUFBVSxJQUFJdkMsU0FBUzZCLFNBQVNXLFlBQVksRUFBRTtBQUM5RCxRQUFNLENBQUNDLFlBQVlDLGFBQWEsSUFBSTFDLFNBQVM2QixTQUFTYyxlQUFlLEVBQUU7QUFDdkUsUUFBTSxDQUFDQyxVQUFVQyxXQUFXLElBQUk3QyxTQUFTNkIsU0FBU2lCLGFBQWEsRUFBRTtBQUNqRSxRQUFNLENBQUNDLFFBQVFDLFNBQVMsSUFBSWhELFNBQVM2QixTQUFTb0IsU0FBUyxFQUFFO0FBQ3pELFFBQU0sQ0FBQ0MsT0FBT0MsUUFBUSxJQUFJbkQsU0FBUyxDQUFDLENBQUM2QixPQUFPO0FBRzVDNUIsWUFBVSxNQUFNO0FBQ2QsUUFBSWdDLGFBQWFHLFdBQVcsV0FBV0EsV0FBVyxVQUFVO0FBQzFEQyxnQkFBVSxRQUFRO0FBQ2xCRSxpQkFBVyxFQUFFO0FBQ2JHLG9CQUFjLEVBQUU7QUFDaEJHLGtCQUFZLEVBQUU7QUFBQSxJQUNoQixXQUFXLENBQUNaLGFBQWFHLFdBQVcsWUFBWUEsV0FBVyxVQUFVO0FBQ25FQyxnQkFBVSxPQUFPO0FBQ2pCRSxpQkFBVyxFQUFFO0FBQ2JHLG9CQUFjLEVBQUU7QUFDaEJHLGtCQUFZLEVBQUU7QUFBQSxJQUNoQjtBQUFBLEVBQ0YsR0FBRyxDQUFDWixRQUFRLENBQUM7QUFFYixRQUFNbUIsY0FBY0EsQ0FBQ0MsTUFBTUwsVUFBVSxDQUFDTSxTQUFTQSxLQUFLQyxTQUFTRixDQUFDLElBQUlDLEtBQUtFLE9BQU8sQ0FBQ0MsTUFBTUEsTUFBTUosQ0FBQyxJQUFJLENBQUMsR0FBR0MsTUFBTUQsQ0FBQyxDQUFDO0FBRTVHLFFBQU1LLFVBQVV0QixVQUFVRSxXQUFXRyxjQUFjRztBQUVuRCxRQUFNZSxhQUFhQSxNQUFNO0FBQ3ZCLFVBQU1DLE9BQU8sRUFBRSxHQUFJL0IsV0FBVyxDQUFDLEdBQUlPLFFBQVFJLFVBQVVGLFNBQVNLLGFBQWFGLFlBQVlLLFdBQVdGLFVBQVVLLE9BQU9GLE9BQU87QUFDMUhqQixXQUFPOEIsSUFBSTtBQUNYVCxhQUFTLElBQUk7QUFDYmhCLGdCQUFZLEtBQUs7QUFBQSxFQUNuQjtBQUVBLFFBQU0wQixXQUFXNUIsV0FBV2QsaUJBQWlCVDtBQUM3QyxRQUFNb0QsY0FBYzdCLFdBQVdiLG9CQUFvQlQ7QUFDbkQsUUFBTW9ELFlBQVk5QixXQUFXWixrQkFBa0JUO0FBRS9DLFFBQU1vRCxnQkFBZ0IvQixXQUN0QixDQUFDLEVBQUVWLE9BQU8sVUFBVTBDLE9BQU8sWUFBWSxHQUFHLEVBQUUxQyxPQUFPLFNBQVMwQyxPQUFPLFdBQVcsQ0FBQyxJQUMvRSxDQUFDLEVBQUUxQyxPQUFPLFNBQVMwQyxPQUFPLFdBQVcsR0FBRyxFQUFFMUMsT0FBTyxTQUFTMEMsT0FBTyxXQUFXLENBQUM7QUFFN0UsUUFBTUMsaUJBQWlCaEIsU0FBU3JCLFVBQ2hDLEdBQUdBLFFBQVFPLFdBQVcsVUFBVSxPQUFPUCxRQUFRTyxXQUFXLFVBQVUsT0FBT1AsUUFBUU8sV0FBVyxXQUFXLE9BQU8sSUFBSSxJQUFJUCxRQUFRTyxNQUFNLFdBQVdQLFFBQVFXLFFBQVEsVUFBVVgsUUFBUWMsV0FBVyxlQUFlZCxRQUFRaUIsU0FBUyxLQUM5TjtBQUVBLFNBQ0UsdUJBQUMsU0FBSSx3QkFBcUIseUNBQXdDLHdCQUFxQixRQUFPLFdBQVUsc0RBRXRHO0FBQUE7QUFBQSxNQUFDO0FBQUE7QUFBQSxRQUFPLHdCQUFxQjtBQUFBLFFBQXdDLHdCQUFxQjtBQUFBLFFBQzFGLE1BQUs7QUFBQSxRQUNMLFNBQVMsTUFBTVgsWUFBWSxDQUFDZ0MsTUFBTSxDQUFDQSxDQUFDO0FBQUEsUUFDcEMsV0FBVTtBQUFBLFFBRVI7QUFBQSxpQ0FBQyxTQUFJLHdCQUFxQix5Q0FBd0Msd0JBQXFCLFFBQU8sV0FBVSwyQkFDdEc7QUFBQSxtQ0FBQyxXQUFRLHdCQUFxQiwwQ0FBeUMsd0JBQXFCLFNBQVEsV0FBVSxtQ0FBOUc7QUFBQTtBQUFBO0FBQUE7QUFBQSxtQkFBNkk7QUFBQSxZQUM3SSx1QkFBQyxTQUFJLHdCQUFxQiwwQ0FBeUMsd0JBQXFCLFFBQU8sV0FBVSxhQUN2RztBQUFBLHFDQUFDLE9BQUUsd0JBQXFCLDBDQUF5Qyx3QkFBcUIsU0FBUSxXQUFVLHlCQUF3QiwwQkFBaEk7QUFBQTtBQUFBO0FBQUE7QUFBQSxxQkFBMEk7QUFBQSxjQUN6SSxDQUFDakMsWUFBWSx1QkFBQyxPQUFFLHdCQUFxQiwwQ0FBeUMsd0JBQXFCLFFBQU8sV0FBVSxpQ0FBZ0MsOEJBQTJCLGtCQUFpQiwyQkFBeUJILElBQUttQyw0QkFBak47QUFBQTtBQUFBO0FBQUE7QUFBQSxxQkFBZ087QUFBQSxpQkFGaFA7QUFBQTtBQUFBO0FBQUE7QUFBQSxtQkFHQTtBQUFBLGVBTEY7QUFBQTtBQUFBO0FBQUE7QUFBQSxpQkFNQTtBQUFBLFVBQ0NoQyxXQUFXLHVCQUFDLGFBQVUsd0JBQXFCLDBDQUF5Qyx3QkFBcUIsU0FBUSxXQUFVLG1DQUFoSDtBQUFBO0FBQUE7QUFBQTtBQUFBLGlCQUErSSxJQUFNLHVCQUFDLGVBQVksd0JBQXFCLDBDQUF5Qyx3QkFBcUIsU0FBUSxXQUFVLG1DQUFsSDtBQUFBO0FBQUE7QUFBQTtBQUFBLGlCQUFpSjtBQUFBO0FBQUE7QUFBQSxNQVpwVDtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsSUFhQTtBQUFBLElBR0NBLFlBQ0QsdUJBQUMsU0FBSSx3QkFBcUIsMENBQXlDLHdCQUFxQixRQUFPLFdBQVUsc0RBRXJHO0FBQUEsNkJBQUMsU0FBSSx3QkFBcUIsMkNBQTBDLHdCQUFxQixRQUN2RjtBQUFBLCtCQUFDLFNBQU0sd0JBQXFCLDJDQUEwQyx3QkFBcUIsUUFBTyxXQUFVLG9DQUFvQ0QscUJBQVcsV0FBVyxXQUF0SztBQUFBO0FBQUE7QUFBQTtBQUFBLGVBQThLO0FBQUEsUUFDOUssdUJBQUMsU0FBSSx3QkFBcUIsMkNBQTBDLHdCQUFxQixRQUFPLFdBQVUsY0FDdkcrQix3QkFBY0k7QUFBQUEsVUFBSSxDQUFDLEVBQUU3QyxPQUFPMEMsT0FBT2xDLFFBQUcsTUFDekM7QUFBQSxZQUFDO0FBQUE7QUFBQSxjQUFPLHdCQUFxQjtBQUFBLGNBQTBDLHdCQUFxQjtBQUFBLGNBRTVGLE1BQUs7QUFBQSxjQUNMLFNBQVMsTUFBTTtBQUFDTSwwQkFBVWQsS0FBSztBQUFFZ0IsMkJBQVcsRUFBRTtBQUFFRyw4QkFBYyxFQUFFO0FBQUVHLDRCQUFZLEVBQUU7QUFBQSxjQUFFO0FBQUEsY0FDbEYsV0FBV3pDO0FBQUFBLGdCQUNUO0FBQUEsZ0JBQ0FnQyxXQUFXYixRQUFRLDhDQUE4QztBQUFBLGNBQ25FO0FBQUEsY0FBRyw4QkFBMkI7QUFBQSxjQUFRLDJCQUF5QlE7QUFBQUEsY0FFeERrQztBQUFBQTtBQUFBQSxZQVJGMUM7QUFBQUEsWUFETDtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLFVBVUk7QUFBQSxRQUNKLEtBYkE7QUFBQTtBQUFBO0FBQUE7QUFBQSxlQWNBO0FBQUEsV0FoQkY7QUFBQTtBQUFBO0FBQUE7QUFBQSxhQWlCQTtBQUFBLE1BR0EsdUJBQUMsU0FBSSx3QkFBcUIsMkNBQTBDLHdCQUFxQixRQUFPLFdBQVUsMEJBQ3hHO0FBQUEsK0JBQUMsU0FBSSx3QkFBcUIsMkNBQTBDLHdCQUFxQixRQUN2RjtBQUFBLGlDQUFDLFNBQU0sd0JBQXFCLDJDQUEwQyx3QkFBcUIsU0FBUSxXQUFVLHNDQUFxQywyQkFBbEo7QUFBQTtBQUFBO0FBQUE7QUFBQSxpQkFBNko7QUFBQSxVQUM3Six1QkFBQyxTQUFJLHdCQUFxQiwyQ0FBMEMsd0JBQXFCLFFBQU8sV0FBVSx3QkFDdkdzQyxtQkFBU08sSUFBSSxDQUFDZixNQUFNLHVCQUFDLGNBQVcsd0JBQXFCLDJDQUEwQyx3QkFBcUIsUUFBZSxPQUFPQSxHQUFHLFVBQVVmLFlBQVllLEdBQUcsU0FBUyxNQUFNZCxXQUFXYyxDQUFDLEtBQWpFQSxHQUE1RztBQUFBO0FBQUE7QUFBQTtBQUFBLGlCQUErSyxDQUFHLEtBRHpNO0FBQUE7QUFBQTtBQUFBO0FBQUEsaUJBRUE7QUFBQSxhQUpGO0FBQUE7QUFBQTtBQUFBO0FBQUEsZUFLQTtBQUFBLFFBQ0EsdUJBQUMsU0FBSSx3QkFBcUIsMkNBQTBDLHdCQUFxQixRQUN2RjtBQUFBLGlDQUFDLFNBQU0sd0JBQXFCLDJDQUEwQyx3QkFBcUIsU0FBUSxXQUFVLHNDQUFxQywwQkFBbEo7QUFBQTtBQUFBO0FBQUE7QUFBQSxpQkFBNEo7QUFBQSxVQUM1Six1QkFBQyxTQUFJLHdCQUFxQiwyQ0FBMEMsd0JBQXFCLFFBQU8sV0FBVSx3QkFDdkdTLHNCQUFZTSxJQUFJLENBQUNmLE1BQU0sdUJBQUMsY0FBVyx3QkFBcUIsMkNBQTBDLHdCQUFxQixRQUFlLE9BQU9BLEdBQUcsVUFBVVosZUFBZVksR0FBRyxTQUFTLE1BQU1YLGNBQWNXLENBQUMsS0FBdkVBLEdBQTVHO0FBQUE7QUFBQTtBQUFBO0FBQUEsaUJBQXFMLENBQUcsS0FEbE47QUFBQTtBQUFBO0FBQUE7QUFBQSxpQkFFQTtBQUFBLGFBSkY7QUFBQTtBQUFBO0FBQUE7QUFBQSxlQUtBO0FBQUEsUUFDQSx1QkFBQyxTQUFJLHdCQUFxQiwyQ0FBMEMsd0JBQXFCLFFBQ3ZGO0FBQUEsaUNBQUMsU0FBTSx3QkFBcUIsMkNBQTBDLHdCQUFxQixTQUFRLFdBQVUsc0NBQXFDLHdCQUFsSjtBQUFBO0FBQUE7QUFBQTtBQUFBLGlCQUEwSjtBQUFBLFVBQzFKLHVCQUFDLFNBQUksd0JBQXFCLDJDQUEwQyx3QkFBcUIsUUFBTyxXQUFVLHdCQUN2R1Usb0JBQVVLLElBQUksQ0FBQ2YsTUFBTSx1QkFBQyxjQUFXLHdCQUFxQiwyQ0FBMEMsd0JBQXFCLFFBQWUsT0FBT0EsR0FBRyxVQUFVVCxhQUFhUyxHQUFHLFNBQVMsTUFBTVIsWUFBWVEsQ0FBQyxLQUFuRUEsR0FBNUc7QUFBQTtBQUFBO0FBQUE7QUFBQSxpQkFBaUwsQ0FBRyxLQUQ1TTtBQUFBO0FBQUE7QUFBQTtBQUFBLGlCQUVBO0FBQUEsYUFKRjtBQUFBO0FBQUE7QUFBQTtBQUFBLGVBS0E7QUFBQSxXQWxCRjtBQUFBO0FBQUE7QUFBQTtBQUFBLGFBbUJBO0FBQUEsTUFHQSx1QkFBQyxTQUFJLHdCQUFxQiwyQ0FBMEMsd0JBQXFCLFFBQ3ZGO0FBQUEsK0JBQUMsU0FBTSx3QkFBcUIsMkNBQTBDLHdCQUFxQixTQUFRLFdBQVUsb0NBQW1DLHFCQUFoSjtBQUFBO0FBQUE7QUFBQTtBQUFBLGVBQXFKO0FBQUEsUUFDckosdUJBQUMsU0FBSSx3QkFBcUIsMkNBQTBDLHdCQUFxQixRQUFPLFdBQVUsMEJBQ3ZHNUMsaUJBQU8yRDtBQUFBQSxVQUFJLENBQUNmLEdBQUdnQixlQUNsQjtBQUFBLFlBQUM7QUFBQTtBQUFBLGNBQU8sd0JBQXFCO0FBQUEsY0FBMEMsd0JBQXFCO0FBQUEsY0FFNUYsTUFBSztBQUFBLGNBQ0wsU0FBUyxNQUFNakIsWUFBWUMsQ0FBQztBQUFBLGNBQzVCLFdBQVdqRDtBQUFBQSxnQkFDVDtBQUFBLGdCQUNBMkMsT0FBT1EsU0FBU0YsQ0FBQyxJQUFJLHNEQUFzRDtBQUFBLGNBQzdFO0FBQUEsY0FBRyxrQkFBZ0JnQjtBQUFBQSxjQUFZLDBCQUF1QjtBQUFBLGNBRS9DaEI7QUFBQUE7QUFBQUEsWUFSRkE7QUFBQUEsWUFETDtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLFVBVUk7QUFBQSxRQUNKLEtBYkE7QUFBQTtBQUFBO0FBQUE7QUFBQSxlQWNBO0FBQUEsV0FoQkY7QUFBQTtBQUFBO0FBQUE7QUFBQSxhQWlCQTtBQUFBLE1BRUEsdUJBQUMsVUFBTyx3QkFBcUIsMkNBQTBDLHdCQUFxQixRQUFPLFdBQVUsc0JBQXFCLFNBQVNNLFlBQVksVUFBVSxDQUFDRCxTQUFRLHFDQUExSztBQUFBO0FBQUE7QUFBQTtBQUFBLGFBRUE7QUFBQSxTQWpFSjtBQUFBO0FBQUE7QUFBQTtBQUFBLFdBa0VFO0FBQUEsT0FyRko7QUFBQTtBQUFBO0FBQUE7QUFBQSxTQXVGQTtBQUVKO0FBQUMxQixHQTFJdUJKLGVBQWE7QUFBQSxVQUNkcEIsV0FBVztBQUFBO0FBQUEsTUFEVm9CO0FBQWEsSUFBQUQsSUFBQTJDO0FBQUEsYUFBQTNDLElBQUE7QUFBQSxhQUFBMkMsS0FBQSIsIm5hbWVzIjpbInVzZVN0YXRlIiwidXNlRWZmZWN0IiwiQnV0dG9uIiwiTGFiZWwiLCJjbiIsIkNoZXZyb25Eb3duIiwiQ2hldnJvblVwIiwiVXNlclBlbiIsInVzZUtpZHNNb2RlIiwiU1RZTEVTIiwiVE9QX1NJWkVTIiwiQk9UVE9NX1NJWkVTIiwiU0hPRV9TSVpFUyIsIkFycmF5IiwiZnJvbSIsImxlbmd0aCIsIl8iLCJpIiwiU3RyaW5nIiwiS0lEU19UT1BfU0laRVMiLCJLSURTX0JPVFRPTV9TSVpFUyIsIktJRFNfU0hPRV9TSVpFUyIsIlNpemVCdXR0b24iLCJ2YWx1ZSIsInNlbGVjdGVkIiwib25DbGljayIsIl9fZGF0YUNvbGxlY3Rpb25JdGVtSWQiLCJfYyIsIklubGluZVByb2ZpbGUiLCJwcm9maWxlIiwib25TYXZlIiwiaWQiLCJfcyIsImtpZHNNb2RlIiwiZXhwYW5kZWQiLCJzZXRFeHBhbmRlZCIsImdlbmRlciIsInNldEdlbmRlciIsInNpemVUb3AiLCJzZXRTaXplVG9wIiwic2l6ZV90b3AiLCJzaXplQm90dG9tIiwic2V0U2l6ZUJvdHRvbSIsInNpemVfYm90dG9tIiwic2hvZVNpemUiLCJzZXRTaG9lU2l6ZSIsInNob2Vfc2l6ZSIsInN0eWxlcyIsInNldFN0eWxlcyIsInN0eWxlIiwic2F2ZWQiLCJzZXRTYXZlZCIsInRvZ2dsZVN0eWxlIiwicyIsInByZXYiLCJpbmNsdWRlcyIsImZpbHRlciIsIngiLCJjYW5TYXZlIiwiaGFuZGxlU2F2ZSIsImRhdGEiLCJ0b3BTaXplcyIsImJvdHRvbVNpemVzIiwic2hvZVNpemVzIiwiZ2VuZGVyT3B0aW9ucyIsImxhYmVsIiwicHJvZmlsZVN1bW1hcnkiLCJlIiwibWFwIiwiX19hcnJJZHhfXyIsIl9jMiJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlcyI6WyJJbmxpbmVQcm9maWxlLmpzeCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyB1c2VTdGF0ZSwgdXNlRWZmZWN0IH0gZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgQnV0dG9uIH0gZnJvbSAnQC9jb21wb25lbnRzL3VpL2J1dHRvbic7XG5pbXBvcnQgeyBMYWJlbCB9IGZyb20gJ0AvY29tcG9uZW50cy91aS9sYWJlbCc7XG5pbXBvcnQgeyBjbiB9IGZyb20gJ0AvbGliL3V0aWxzJztcbmltcG9ydCB7IENoZXZyb25Eb3duLCBDaGV2cm9uVXAsIFVzZXJQZW4gfSBmcm9tICdsdWNpZGUtcmVhY3QnO1xuaW1wb3J0IHsgdXNlS2lkc01vZGUgfSBmcm9tICdAL2xpYi9LaWRzTW9kZUNvbnRleHQnO1xuXG5jb25zdCBTVFlMRVMgPSBbJ0TDqWNvbnRyYWN0w6knLCAnU3RyZWV0d2VhcicsICdDbGFzc2lxdWUnLCAnTWluaW1hbGlzdGUnLCAnU3BvcnQnLCAnVHJhdmFpbCddO1xuY29uc3QgVE9QX1NJWkVTID0gWydYUycsICdTJywgJ00nLCAnTCcsICdYTCcsICdYWEwnXTtcbmNvbnN0IEJPVFRPTV9TSVpFUyA9IFsnMzYnLCAnMzgnLCAnNDAnLCAnNDInLCAnNDQnLCAnNDYnLCAnNDgnXTtcbmNvbnN0IFNIT0VfU0laRVMgPSBBcnJheS5mcm9tKHsgbGVuZ3RoOiAxMyB9LCAoXywgaSkgPT4gU3RyaW5nKDM2ICsgaSkpO1xuXG4vLyBLaWRzIHNpemVzXG5jb25zdCBLSURTX1RPUF9TSVpFUyA9IFsnMkEnLCAnM0EnLCAnNEEnLCAnNUEnLCAnNkEnLCAnOEEnLCAnMTBBJywgJzEyQScsICcxNEEnXTtcbmNvbnN0IEtJRFNfQk9UVE9NX1NJWkVTID0gWycyQScsICczQScsICc0QScsICc1QScsICc2QScsICc4QScsICcxMEEnLCAnMTJBJywgJzE0QSddO1xuY29uc3QgS0lEU19TSE9FX1NJWkVTID0gQXJyYXkuZnJvbSh7IGxlbmd0aDogMTMgfSwgKF8sIGkpID0+IFN0cmluZygyNCArIGkpKTtcblxuZnVuY3Rpb24gU2l6ZUJ1dHRvbih7IHZhbHVlLCBzZWxlY3RlZCwgb25DbGljaywgXCJkYXRhLWNvbGxlY3Rpb24taXRlbS1pZFwiOiBfX2RhdGFDb2xsZWN0aW9uSXRlbUlkIH0pIHtcbiAgcmV0dXJuIChcbiAgICA8YnV0dG9uIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL0lubGluZVByb2ZpbGU6MjA6NFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG4gICAgdHlwZT1cImJ1dHRvblwiXG4gICAgb25DbGljaz17b25DbGlja31cbiAgICBjbGFzc05hbWU9e2NuKFxuICAgICAgXCJweC0yIHB5LTEgcm91bmRlZC1sZyB0ZXh0LXhzIGZvbnQtbWVkaXVtIGJvcmRlciB0cmFuc2l0aW9uLWFsbFwiLFxuICAgICAgc2VsZWN0ZWQgPyBcImJnLXByaW1hcnkgdGV4dC1wcmltYXJ5LWZvcmVncm91bmQgYm9yZGVyLXByaW1hcnlcIiA6IFwiYm9yZGVyLWJvcmRlciBob3Zlcjpib3JkZXItcHJpbWFyeS80MFwiXG4gICAgKX0gZGF0YS1jb2xsZWN0aW9uLWl0ZW0taWQ9e19fZGF0YUNvbGxlY3Rpb25JdGVtSWR9IGRhdGEtY29sbGVjdGlvbi1pdGVtLWZpZWxkPVwidmFsdWVcIj5cbiAgICAgIFxuICAgICAge3ZhbHVlfVxuICAgIDwvYnV0dG9uPik7XG5cbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gSW5saW5lUHJvZmlsZSh7IHByb2ZpbGUsIG9uU2F2ZSwgaWQgfSkge1xuICBjb25zdCB7IGtpZHNNb2RlIH0gPSB1c2VLaWRzTW9kZSgpO1xuICBjb25zdCBbZXhwYW5kZWQsIHNldEV4cGFuZGVkXSA9IHVzZVN0YXRlKCFwcm9maWxlKTtcbiAgY29uc3QgW2dlbmRlciwgc2V0R2VuZGVyXSA9IHVzZVN0YXRlKHByb2ZpbGU/LmdlbmRlciB8fCAoa2lkc01vZGUgPyAnZ2Fyw6dvbicgOiAnaG9tbWUnKSk7XG4gIGNvbnN0IFtzaXplVG9wLCBzZXRTaXplVG9wXSA9IHVzZVN0YXRlKHByb2ZpbGU/LnNpemVfdG9wIHx8ICcnKTtcbiAgY29uc3QgW3NpemVCb3R0b20sIHNldFNpemVCb3R0b21dID0gdXNlU3RhdGUocHJvZmlsZT8uc2l6ZV9ib3R0b20gfHwgJycpO1xuICBjb25zdCBbc2hvZVNpemUsIHNldFNob2VTaXplXSA9IHVzZVN0YXRlKHByb2ZpbGU/LnNob2Vfc2l6ZSB8fCAnJyk7XG4gIGNvbnN0IFtzdHlsZXMsIHNldFN0eWxlc10gPSB1c2VTdGF0ZShwcm9maWxlPy5zdHlsZSB8fCBbXSk7XG4gIGNvbnN0IFtzYXZlZCwgc2V0U2F2ZWRdID0gdXNlU3RhdGUoISFwcm9maWxlKTtcblxuICAvLyBSZXNldCBnZW5kZXIgd2hlbiBraWRzIG1vZGUgdG9nZ2xlc1xuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGlmIChraWRzTW9kZSAmJiAoZ2VuZGVyID09PSAnaG9tbWUnIHx8IGdlbmRlciA9PT0gJ2ZlbW1lJykpIHtcbiAgICAgIHNldEdlbmRlcignZ2Fyw6dvbicpO1xuICAgICAgc2V0U2l6ZVRvcCgnJyk7XG4gICAgICBzZXRTaXplQm90dG9tKCcnKTtcbiAgICAgIHNldFNob2VTaXplKCcnKTtcbiAgICB9IGVsc2UgaWYgKCFraWRzTW9kZSAmJiAoZ2VuZGVyID09PSAnZ2Fyw6dvbicgfHwgZ2VuZGVyID09PSAnZmlsbGUnKSkge1xuICAgICAgc2V0R2VuZGVyKCdob21tZScpO1xuICAgICAgc2V0U2l6ZVRvcCgnJyk7XG4gICAgICBzZXRTaXplQm90dG9tKCcnKTtcbiAgICAgIHNldFNob2VTaXplKCcnKTtcbiAgICB9XG4gIH0sIFtraWRzTW9kZV0pO1xuXG4gIGNvbnN0IHRvZ2dsZVN0eWxlID0gKHMpID0+IHNldFN0eWxlcygocHJldikgPT4gcHJldi5pbmNsdWRlcyhzKSA/IHByZXYuZmlsdGVyKCh4KSA9PiB4ICE9PSBzKSA6IFsuLi5wcmV2LCBzXSk7XG5cbiAgY29uc3QgY2FuU2F2ZSA9IGdlbmRlciAmJiBzaXplVG9wICYmIHNpemVCb3R0b20gJiYgc2hvZVNpemU7XG5cbiAgY29uc3QgaGFuZGxlU2F2ZSA9ICgpID0+IHtcbiAgICBjb25zdCBkYXRhID0geyAuLi4ocHJvZmlsZSB8fCB7fSksIGdlbmRlciwgc2l6ZV90b3A6IHNpemVUb3AsIHNpemVfYm90dG9tOiBzaXplQm90dG9tLCBzaG9lX3NpemU6IHNob2VTaXplLCBzdHlsZTogc3R5bGVzIH07XG4gICAgb25TYXZlKGRhdGEpO1xuICAgIHNldFNhdmVkKHRydWUpO1xuICAgIHNldEV4cGFuZGVkKGZhbHNlKTtcbiAgfTtcblxuICBjb25zdCB0b3BTaXplcyA9IGtpZHNNb2RlID8gS0lEU19UT1BfU0laRVMgOiBUT1BfU0laRVM7XG4gIGNvbnN0IGJvdHRvbVNpemVzID0ga2lkc01vZGUgPyBLSURTX0JPVFRPTV9TSVpFUyA6IEJPVFRPTV9TSVpFUztcbiAgY29uc3Qgc2hvZVNpemVzID0ga2lkc01vZGUgPyBLSURTX1NIT0VfU0laRVMgOiBTSE9FX1NJWkVTO1xuXG4gIGNvbnN0IGdlbmRlck9wdGlvbnMgPSBraWRzTW9kZSA/XG4gIFt7IHZhbHVlOiAnZ2Fyw6dvbicsIGxhYmVsOiAn8J+RpiBHYXLDp29uJyB9LCB7IHZhbHVlOiAnZmlsbGUnLCBsYWJlbDogJ/CfkacgRmlsbGUnIH1dIDpcbiAgW3sgdmFsdWU6ICdob21tZScsIGxhYmVsOiAn8J+RqCBIb21tZScgfSwgeyB2YWx1ZTogJ2ZlbW1lJywgbGFiZWw6ICfwn5GpIEZlbW1lJyB9XTtcblxuICBjb25zdCBwcm9maWxlU3VtbWFyeSA9IHNhdmVkICYmIHByb2ZpbGUgP1xuICBgJHtwcm9maWxlLmdlbmRlciA9PT0gJ2hvbW1lJyA/ICfwn5GoJyA6IHByb2ZpbGUuZ2VuZGVyID09PSAnZmVtbWUnID8gJ/CfkaknIDogcHJvZmlsZS5nZW5kZXIgPT09ICdnYXLDp29uJyA/ICfwn5GmJyA6ICfwn5GnJ30gJHtwcm9maWxlLmdlbmRlcn0gwrcgSGF1dCAke3Byb2ZpbGUuc2l6ZV90b3B9IMK3IEJhcyAke3Byb2ZpbGUuc2l6ZV9ib3R0b219IMK3IFBvaW50dXJlICR7cHJvZmlsZS5zaG9lX3NpemV9YCA6XG4gICdDb25maWd1cmV6IHZvdHJlIHByb2ZpbCc7XG5cbiAgcmV0dXJuIChcbiAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL0lubGluZVByb2ZpbGU6ODI6NFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cImJvcmRlciBib3JkZXItYm9yZGVyLzUwIHJvdW5kZWQteGwgb3ZlcmZsb3ctaGlkZGVuXCI+XG4gICAgICB7LyogSGVhZGVyICovfVxuICAgICAgPGJ1dHRvbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9JbmxpbmVQcm9maWxlOjg0OjZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIlxuICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICBvbkNsaWNrPXsoKSA9PiBzZXRFeHBhbmRlZCgoZSkgPT4gIWUpfVxuICAgICAgY2xhc3NOYW1lPVwidy1mdWxsIGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlbiBwLTQgaG92ZXI6YmctbXV0ZWQvMzAgdHJhbnNpdGlvbi1jb2xvcnNcIj5cbiAgICAgICAgXG4gICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvSW5saW5lUHJvZmlsZTo4OTo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZmxleCBpdGVtcy1jZW50ZXIgZ2FwLTJcIj5cbiAgICAgICAgICA8VXNlclBlbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9JbmxpbmVQcm9maWxlOjkwOjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInctNCBoLTQgdGV4dC1wcmltYXJ5IHNocmluay0wXCIgLz5cbiAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL0lubGluZVByb2ZpbGU6OTE6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJ0ZXh0LWxlZnRcIj5cbiAgICAgICAgICAgIDxwIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL0lubGluZVByb2ZpbGU6OTI6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidGV4dC1zbSBmb250LXNlbWlib2xkXCI+TW9uIHByb2ZpbDwvcD5cbiAgICAgICAgICAgIHshZXhwYW5kZWQgJiYgPHAgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvSW5saW5lUHJvZmlsZTo5MzoyNlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cInRleHQteHMgdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCIgZGF0YS1jb2xsZWN0aW9uLWl0ZW0tZmllbGQ9XCJwcm9maWxlU3VtbWFyeVwiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWlkPXtpZH0+e3Byb2ZpbGVTdW1tYXJ5fTwvcD59XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICB7ZXhwYW5kZWQgPyA8Q2hldnJvblVwIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL0lubGluZVByb2ZpbGU6OTY6MjBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidy00IGgtNCB0ZXh0LW11dGVkLWZvcmVncm91bmRcIiAvPiA6IDxDaGV2cm9uRG93biBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9JbmxpbmVQcm9maWxlOjk2Ojc4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInctNCBoLTQgdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCIgLz59XG4gICAgICA8L2J1dHRvbj5cblxuICAgICAgey8qIEV4cGFuZGVkIGZvcm0gKi99XG4gICAgICB7ZXhwYW5kZWQgJiZcbiAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvSW5saW5lUHJvZmlsZToxMDE6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cInB4LTQgcGItNCBzcGFjZS15LTQgYm9yZGVyLXQgYm9yZGVyLWJvcmRlci81MCBwdC00XCI+XG4gICAgICAgICAgey8qIEdlbnJlICovfVxuICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvSW5saW5lUHJvZmlsZToxMDM6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIj5cbiAgICAgICAgICAgIDxMYWJlbCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9JbmxpbmVQcm9maWxlOjEwNDoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cInRleHQteHMgZm9udC1zZW1pYm9sZCBtYi0yIGJsb2NrXCI+e2tpZHNNb2RlID8gJ0VuZmFudCcgOiAnR2VucmUnfTwvTGFiZWw+XG4gICAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL0lubGluZVByb2ZpbGU6MTA1OjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZmxleCBnYXAtMlwiPlxuICAgICAgICAgICAgICB7Z2VuZGVyT3B0aW9ucy5tYXAoKHsgdmFsdWUsIGxhYmVsLCBpZCB9KSA9PlxuICAgICAgICAgICAgPGJ1dHRvbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9JbmxpbmVQcm9maWxlOjEwNzoxNlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG4gICAgICAgICAgICBrZXk9e3ZhbHVlfVxuICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICBvbkNsaWNrPXsoKSA9PiB7c2V0R2VuZGVyKHZhbHVlKTtzZXRTaXplVG9wKCcnKTtzZXRTaXplQm90dG9tKCcnKTtzZXRTaG9lU2l6ZSgnJyk7fX1cbiAgICAgICAgICAgIGNsYXNzTmFtZT17Y24oXG4gICAgICAgICAgICAgIFwiZmxleC0xIHB5LTIgcm91bmRlZC14bCBib3JkZXItMiB0ZXh0LXNtIGZvbnQtc2VtaWJvbGQgdHJhbnNpdGlvbi1hbGxcIixcbiAgICAgICAgICAgICAgZ2VuZGVyID09PSB2YWx1ZSA/IFwiYm9yZGVyLXByaW1hcnkgYmctcHJpbWFyeS8xMCB0ZXh0LXByaW1hcnlcIiA6IFwiYm9yZGVyLWJvcmRlciBob3Zlcjpib3JkZXItcHJpbWFyeS80MFwiXG4gICAgICAgICAgICApfSBkYXRhLWNvbGxlY3Rpb24taXRlbS1maWVsZD1cImxhYmVsXCIgZGF0YS1jb2xsZWN0aW9uLWl0ZW0taWQ9e2lkfT5cbiAgICAgICAgICAgICAgXG4gICAgICAgICAgICAgICAgICB7bGFiZWx9XG4gICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICApfVxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICB7LyogVGFpbGxlcyAqL31cbiAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL0lubGluZVByb2ZpbGU6MTIzOjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZ3JpZCBncmlkLWNvbHMtMyBnYXAtM1wiPlxuICAgICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9JbmxpbmVQcm9maWxlOjEyNDoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiPlxuICAgICAgICAgICAgICA8TGFiZWwgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvSW5saW5lUHJvZmlsZToxMjU6MTRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidGV4dC14cyBmb250LXNlbWlib2xkIG1iLTEuNSBibG9ja1wiPlRhaWxsZSBoYXV0PC9MYWJlbD5cbiAgICAgICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9JbmxpbmVQcm9maWxlOjEyNjoxNFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cImZsZXggZmxleC13cmFwIGdhcC0xXCI+XG4gICAgICAgICAgICAgICAge3RvcFNpemVzLm1hcCgocykgPT4gPFNpemVCdXR0b24gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvSW5saW5lUHJvZmlsZToxMjc6MzVcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBrZXk9e3N9IHZhbHVlPXtzfSBzZWxlY3RlZD17c2l6ZVRvcCA9PT0gc30gb25DbGljaz17KCkgPT4gc2V0U2l6ZVRvcChzKX0gLz4pfVxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9JbmxpbmVQcm9maWxlOjEzMDoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiPlxuICAgICAgICAgICAgICA8TGFiZWwgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvSW5saW5lUHJvZmlsZToxMzE6MTRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidGV4dC14cyBmb250LXNlbWlib2xkIG1iLTEuNSBibG9ja1wiPlRhaWxsZSBiYXM8L0xhYmVsPlxuICAgICAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL0lubGluZVByb2ZpbGU6MTMyOjE0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZmxleCBmbGV4LXdyYXAgZ2FwLTFcIj5cbiAgICAgICAgICAgICAgICB7Ym90dG9tU2l6ZXMubWFwKChzKSA9PiA8U2l6ZUJ1dHRvbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9JbmxpbmVQcm9maWxlOjEzMzozOFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGtleT17c30gdmFsdWU9e3N9IHNlbGVjdGVkPXtzaXplQm90dG9tID09PSBzfSBvbkNsaWNrPXsoKSA9PiBzZXRTaXplQm90dG9tKHMpfSAvPil9XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL0lubGluZVByb2ZpbGU6MTM2OjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCI+XG4gICAgICAgICAgICAgIDxMYWJlbCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9JbmxpbmVQcm9maWxlOjEzNzoxNFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ0ZXh0LXhzIGZvbnQtc2VtaWJvbGQgbWItMS41IGJsb2NrXCI+UG9pbnR1cmU8L0xhYmVsPlxuICAgICAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL0lubGluZVByb2ZpbGU6MTM4OjE0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZmxleCBmbGV4LXdyYXAgZ2FwLTFcIj5cbiAgICAgICAgICAgICAgICB7c2hvZVNpemVzLm1hcCgocykgPT4gPFNpemVCdXR0b24gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL3Byb2ZpbGUvSW5saW5lUHJvZmlsZToxMzk6MzZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBrZXk9e3N9IHZhbHVlPXtzfSBzZWxlY3RlZD17c2hvZVNpemUgPT09IHN9IG9uQ2xpY2s9eygpID0+IHNldFNob2VTaXplKHMpfSAvPil9XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICB7LyogU3R5bGUgKi99XG4gICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9JbmxpbmVQcm9maWxlOjE0NToxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiPlxuICAgICAgICAgICAgPExhYmVsIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL0lubGluZVByb2ZpbGU6MTQ2OjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInRleHQteHMgZm9udC1zZW1pYm9sZCBtYi0yIGJsb2NrXCI+U3R5bGU8L0xhYmVsPlxuICAgICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9JbmxpbmVQcm9maWxlOjE0NzoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cImZsZXggZmxleC13cmFwIGdhcC0xLjVcIj5cbiAgICAgICAgICAgICAge1NUWUxFUy5tYXAoKHMsIF9fYXJySWR4X18pID0+XG4gICAgICAgICAgICA8YnV0dG9uIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9wcm9maWxlL0lubGluZVByb2ZpbGU6MTQ5OjE2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCJcbiAgICAgICAgICAgIGtleT17c31cbiAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgb25DbGljaz17KCkgPT4gdG9nZ2xlU3R5bGUocyl9XG4gICAgICAgICAgICBjbGFzc05hbWU9e2NuKFxuICAgICAgICAgICAgICBcInB4LTMgcHktMS41IHJvdW5kZWQtZnVsbCB0ZXh0LXhzIGZvbnQtbWVkaXVtIGJvcmRlciB0cmFuc2l0aW9uLWFsbFwiLFxuICAgICAgICAgICAgICBzdHlsZXMuaW5jbHVkZXMocykgPyBcImJnLXByaW1hcnkgdGV4dC1wcmltYXJ5LWZvcmVncm91bmQgYm9yZGVyLXByaW1hcnlcIiA6IFwiYm9yZGVyLWJvcmRlciBob3Zlcjpib3JkZXItcHJpbWFyeS80MFwiXG4gICAgICAgICAgICApfSBkYXRhLWFyci1pbmRleD17X19hcnJJZHhfX30gZGF0YS1hcnItdmFyaWFibGUtbmFtZT1cIlNUWUxFU1wiPlxuICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICAgIHtzfVxuICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgKX1cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPEJ1dHRvbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvcHJvZmlsZS9JbmxpbmVQcm9maWxlOjE2NDoxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cInctZnVsbCBoLTkgdGV4dC1zbVwiIG9uQ2xpY2s9e2hhbmRsZVNhdmV9IGRpc2FibGVkPXshY2FuU2F2ZX0+XG4gICAgICAgICAgICBFbnJlZ2lzdHJlciBsZSBwcm9maWxcbiAgICAgICAgICA8L0J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICB9XG4gICAgPC9kaXY+KTtcblxufSJdLCJmaWxlIjoiL2FwcC9zcmMvY29tcG9uZW50cy9wcm9maWxlL0lubGluZVByb2ZpbGUuanN4In0=