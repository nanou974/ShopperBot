import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/pages/Profile.jsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=d6934225"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("/app/src/pages/Profile.jsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
var _s = $RefreshSig$();
import { base44 } from "/src/api/base44Client.js";
import { useQuery, useQueryClient } from "/node_modules/.vite/deps/@tanstack_react-query.js?v=5455be95";
import { Loader2, User, LogOut, Edit } from "/node_modules/.vite/deps/lucide-react.js?v=56e2d6cc";
import { Button } from "/src/components/ui/button.jsx";
import { Card } from "/src/components/ui/card.jsx";
import { Badge } from "/src/components/ui/badge.jsx";
import ProfileSetup from "/src/components/profile/ProfileSetup.jsx";
import __vite__cjsImport10_react from "/node_modules/.vite/deps/react.js?v=d6934225"; const useState = __vite__cjsImport10_react["useState"];
import { toast } from "/node_modules/.vite/deps/sonner.js?v=d42aae2e";
export default function Profile() {
  _s();
  const [editing, setEditing] = useState(false);
  const queryClient = useQueryClient();
  const { data: profiles, isLoading } = useQuery({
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
    setEditing(false);
    toast.success("Profil mis à jour");
  };
  if (isLoading) {
    return /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Profile:36:6", "data-dynamic-content": "false", className: "flex justify-center py-12", children: /* @__PURE__ */ jsxDEV(Loader2, { "data-source-location": "pages/Profile:37:8", "data-dynamic-content": "false", className: "w-6 h-6 animate-spin text-primary" }, void 0, false, {
      fileName: "/app/src/pages/Profile.jsx",
      lineNumber: 56,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/src/pages/Profile.jsx",
      lineNumber: 55,
      columnNumber: 7
    }, this);
  }
  if (editing || !profile) {
    return /* @__PURE__ */ jsxDEV(ProfileSetup, { "data-source-location": "pages/Profile:43:11", "data-dynamic-content": "true", existingProfile: profile, onSave: saveProfile }, void 0, false, {
      fileName: "/app/src/pages/Profile.jsx",
      lineNumber: 62,
      columnNumber: 12
    }, this);
  }
  const sections = [
    {
      title: "Informations",
      items: [
        { label: "Genre", value: profile.gender === "homme" ? "Homme" : "Femme" },
        { label: "Taille haut", value: profile.size_top },
        { label: "Taille bas", value: profile.size_bottom },
        { label: "Pointure", value: profile.shoe_size }
      ]
    },
    {
      title: "Style",
      tags: profile.style
    },
    {
      title: "Hauts préférés",
      tags: profile.preferred_tops
    },
    {
      title: "Couches intermédiaires",
      tags: profile.preferred_mid_layers
    },
    {
      title: "Bas préférés",
      tags: profile.preferred_bottoms
    },
    {
      title: "Chaussures",
      tags: profile.preferred_shoes
    },
    {
      title: "Couleurs favorites",
      tags: profile.favorite_colors
    },
    {
      title: "Couleurs à éviter",
      tags: profile.avoided_colors,
      variant: "destructive"
    },
    {
      title: "Marques favorites",
      tags: profile.favorite_brands
    },
    {
      title: "Marques à éviter",
      tags: profile.avoided_brands,
      variant: "destructive"
    }
  ];
  return /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Profile:97:4", "data-dynamic-content": "true", className: "max-w-2xl mx-auto px-4 py-6 space-y-6", children: [
    /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Profile:98:6", "data-dynamic-content": "true", className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Profile:99:8", "data-dynamic-content": "false", children: [
        /* @__PURE__ */ jsxDEV("h1", { "data-source-location": "pages/Profile:100:10", "data-dynamic-content": "false", className: "font-display font-bold text-2xl", children: "Mon profil" }, void 0, false, {
          fileName: "/app/src/pages/Profile.jsx",
          lineNumber: 119,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("p", { "data-source-location": "pages/Profile:101:10", "data-dynamic-content": "false", className: "text-sm text-muted-foreground", children: "Vos préférences vestimentaires" }, void 0, false, {
          fileName: "/app/src/pages/Profile.jsx",
          lineNumber: 120,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/pages/Profile.jsx",
        lineNumber: 118,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV(Button, { "data-source-location": "pages/Profile:103:8", "data-dynamic-content": "true", variant: "outline", size: "sm", onClick: () => setEditing(true), children: [
        /* @__PURE__ */ jsxDEV(Edit, { "data-source-location": "pages/Profile:104:10", "data-dynamic-content": "false", className: "w-4 h-4 mr-1.5" }, void 0, false, {
          fileName: "/app/src/pages/Profile.jsx",
          lineNumber: 123,
          columnNumber: 11
        }, this),
        "Modifier"
      ] }, void 0, true, {
        fileName: "/app/src/pages/Profile.jsx",
        lineNumber: 122,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/src/pages/Profile.jsx",
      lineNumber: 117,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Profile:109:6", "data-dynamic-content": "true", className: "space-y-3", children: sections.map((section) => {
      const hasContent = section.items?.length || section.tags?.length;
      if (!hasContent) return null;
      return /* @__PURE__ */ jsxDEV(Card, { "data-source-location": "pages/Profile:115:12", "data-dynamic-content": "true", className: "p-4 border-border/50", children: [
        /* @__PURE__ */ jsxDEV("h3", { "data-source-location": "pages/Profile:116:14", "data-dynamic-content": "true", className: "font-semibold text-sm text-muted-foreground mb-2", "data-collection-item-field": "title", "data-collection-item-id": section?.id || section?._id, children: section.title }, void 0, false, {
          fileName: "/app/src/pages/Profile.jsx",
          lineNumber: 135,
          columnNumber: 15
        }, this),
        section.items ? /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Profile:118:16", "data-dynamic-content": "true", className: "grid grid-cols-2 gap-2", "data-collection-item-field": "items", "data-collection-item-id": section?.id || section?._id, children: section.items.map(
          ({ label, value, id }) => /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Profile:120:20", "data-dynamic-content": "true", children: [
            /* @__PURE__ */ jsxDEV("span", { "data-source-location": "pages/Profile:121:22", "data-dynamic-content": "true", className: "text-xs text-muted-foreground", "data-collection-item-field": "label", "data-collection-item-id": id, children: label }, void 0, false, {
              fileName: "/app/src/pages/Profile.jsx",
              lineNumber: 140,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("p", { "data-source-location": "pages/Profile:122:22", "data-dynamic-content": "true", className: "font-medium text-sm", children: value || "—" }, void 0, false, {
              fileName: "/app/src/pages/Profile.jsx",
              lineNumber: 141,
              columnNumber: 23
            }, this)
          ] }, label, true, {
            fileName: "/app/src/pages/Profile.jsx",
            lineNumber: 139,
            columnNumber: 17
          }, this)
        ) }, void 0, false, {
          fileName: "/app/src/pages/Profile.jsx",
          lineNumber: 137,
          columnNumber: 15
        }, this) : /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Profile:127:16", "data-dynamic-content": "true", className: "flex flex-wrap gap-1.5", children: section.tags?.map(
          (tag) => /* @__PURE__ */ jsxDEV(Badge, { "data-source-location": "pages/Profile:129:20", "data-dynamic-content": "true", variant: section.variant === "destructive" ? "destructive" : "secondary", className: "text-xs", "data-collection-item-field": "tag", children: tag }, tag, false, {
            fileName: "/app/src/pages/Profile.jsx",
            lineNumber: 148,
            columnNumber: 17
          }, this)
        ) }, void 0, false, {
          fileName: "/app/src/pages/Profile.jsx",
          lineNumber: 146,
          columnNumber: 15
        }, this)
      ] }, section.title, true, {
        fileName: "/app/src/pages/Profile.jsx",
        lineNumber: 134,
        columnNumber: 13
      }, this);
    }) }, void 0, false, {
      fileName: "/app/src/pages/Profile.jsx",
      lineNumber: 128,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(
      Button,
      {
        "data-source-location": "pages/Profile:140:6",
        "data-dynamic-content": "true",
        variant: "ghost",
        className: "text-destructive w-full",
        onClick: () => {
          base44.auth.logout();
        },
        children: [
          /* @__PURE__ */ jsxDEV(LogOut, { "data-source-location": "pages/Profile:147:8", "data-dynamic-content": "false", className: "w-4 h-4 mr-1.5" }, void 0, false, {
            fileName: "/app/src/pages/Profile.jsx",
            lineNumber: 166,
            columnNumber: 9
          }, this),
          "Se déconnecter"
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/src/pages/Profile.jsx",
        lineNumber: 159,
        columnNumber: 7
      },
      this
    )
  ] }, void 0, true, {
    fileName: "/app/src/pages/Profile.jsx",
    lineNumber: 116,
    columnNumber: 5
  }, this);
}
_s(Profile, "r1LH+OAaj7A3Z0VBQThkuUhp7uY=", false, function() {
  return [useQueryClient, useQuery];
});
_c = Profile;
var _c;
$RefreshReg$(_c, "Profile");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/app/src/pages/Profile.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/app/src/pages/Profile.jsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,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TSx3QkFBcUIsd0JBQXVCLHdCQUFxQixRQUFpQixTQUFTSixRQUFRSixZQUFZLGdCQUFnQixnQkFBZ0IsYUFBYSxXQUFVLFdBQVUsOEJBQTJCLE9BQzNNUSxpQkFENkVBLEtBQXBGO0FBQUE7QUFBQTtBQUFBO0FBQUEsaUJBRUk7QUFBQSxRQUNKLEtBTEY7QUFBQTtBQUFBO0FBQUE7QUFBQSxlQU1FO0FBQUEsV0FsQitFSixRQUFRcEIsT0FBM0Y7QUFBQTtBQUFBO0FBQUE7QUFBQSxhQW9CQTtBQUFBLElBRUosQ0FBQyxLQTVCSDtBQUFBO0FBQUE7QUFBQTtBQUFBLFdBNkJBO0FBQUEsSUFFQTtBQUFBLE1BQUM7QUFBQTtBQUFBLFFBQU8sd0JBQXFCO0FBQUEsUUFBc0Isd0JBQXFCO0FBQUEsUUFDeEUsU0FBUTtBQUFBLFFBQ1IsV0FBVTtBQUFBLFFBQ1YsU0FBUyxNQUFNO0FBQ2JuQyxpQkFBTzRELEtBQUtDLE9BQU87QUFBQSxRQUNyQjtBQUFBLFFBRUU7QUFBQSxpQ0FBQyxVQUFPLHdCQUFxQix1QkFBc0Isd0JBQXFCLFNBQVEsV0FBVSxvQkFBMUY7QUFBQTtBQUFBO0FBQUE7QUFBQSxpQkFBMEc7QUFBQTtBQUFBO0FBQUE7QUFBQSxNQVA1RztBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsSUFTQTtBQUFBLE9BcERGO0FBQUE7QUFBQTtBQUFBO0FBQUEsU0FxREE7QUFFSjtBQUFDL0MsR0E3SXVCRCxTQUFPO0FBQUEsVUFFVFgsZ0JBRWtCRCxRQUFRO0FBQUE7QUFBQSxLQUp4Qlk7QUFBTyxJQUFBaUQ7QUFBQSxhQUFBQSxJQUFBIiwibmFtZXMiOlsiYmFzZTQ0IiwidXNlUXVlcnkiLCJ1c2VRdWVyeUNsaWVudCIsIkxvYWRlcjIiLCJVc2VyIiwiTG9nT3V0IiwiRWRpdCIsIkJ1dHRvbiIsIkNhcmQiLCJCYWRnZSIsIlByb2ZpbGVTZXR1cCIsInVzZVN0YXRlIiwidG9hc3QiLCJQcm9maWxlIiwiX3MiLCJlZGl0aW5nIiwic2V0RWRpdGluZyIsInF1ZXJ5Q2xpZW50IiwiZGF0YSIsInByb2ZpbGVzIiwiaXNMb2FkaW5nIiwicXVlcnlLZXkiLCJxdWVyeUZuIiwiZW50aXRpZXMiLCJVc2VyUHJvZmlsZSIsImxpc3QiLCJpbml0aWFsRGF0YSIsInByb2ZpbGUiLCJzYXZlUHJvZmlsZSIsInVwZGF0ZSIsImlkIiwiY3JlYXRlIiwiaW52YWxpZGF0ZVF1ZXJpZXMiLCJzdWNjZXNzIiwic2VjdGlvbnMiLCJ0aXRsZSIsIml0ZW1zIiwibGFiZWwiLCJ2YWx1ZSIsImdlbmRlciIsInNpemVfdG9wIiwic2l6ZV9ib3R0b20iLCJzaG9lX3NpemUiLCJ0YWdzIiwic3R5bGUiLCJwcmVmZXJyZWRfdG9wcyIsInByZWZlcnJlZF9taWRfbGF5ZXJzIiwicHJlZmVycmVkX2JvdHRvbXMiLCJwcmVmZXJyZWRfc2hvZXMiLCJmYXZvcml0ZV9jb2xvcnMiLCJhdm9pZGVkX2NvbG9ycyIsInZhcmlhbnQiLCJmYXZvcml0ZV9icmFuZHMiLCJhdm9pZGVkX2JyYW5kcyIsIm1hcCIsInNlY3Rpb24iLCJoYXNDb250ZW50IiwibGVuZ3RoIiwiX2lkIiwidGFnIiwiYXV0aCIsImxvZ291dCIsIl9jIl0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VzIjpbIlByb2ZpbGUuanN4Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IGJhc2U0NCB9IGZyb20gJ0AvYXBpL2Jhc2U0NENsaWVudCc7XG5pbXBvcnQgeyB1c2VRdWVyeSwgdXNlUXVlcnlDbGllbnQgfSBmcm9tICdAdGFuc3RhY2svcmVhY3QtcXVlcnknO1xuaW1wb3J0IHsgTG9hZGVyMiwgVXNlciwgTG9nT3V0LCBFZGl0IH0gZnJvbSAnbHVjaWRlLXJlYWN0JztcbmltcG9ydCB7IEJ1dHRvbiB9IGZyb20gJ0AvY29tcG9uZW50cy91aS9idXR0b24nO1xuaW1wb3J0IHsgQ2FyZCB9IGZyb20gJ0AvY29tcG9uZW50cy91aS9jYXJkJztcbmltcG9ydCB7IEJhZGdlIH0gZnJvbSAnQC9jb21wb25lbnRzL3VpL2JhZGdlJztcbmltcG9ydCBQcm9maWxlU2V0dXAgZnJvbSAnQC9jb21wb25lbnRzL3Byb2ZpbGUvUHJvZmlsZVNldHVwJztcbmltcG9ydCB7IHVzZVN0YXRlIH0gZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgdG9hc3QgfSBmcm9tICdzb25uZXInO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBQcm9maWxlKCkge1xuICBjb25zdCBbZWRpdGluZywgc2V0RWRpdGluZ10gPSB1c2VTdGF0ZShmYWxzZSk7XG4gIGNvbnN0IHF1ZXJ5Q2xpZW50ID0gdXNlUXVlcnlDbGllbnQoKTtcblxuICBjb25zdCB7IGRhdGE6IHByb2ZpbGVzLCBpc0xvYWRpbmcgfSA9IHVzZVF1ZXJ5KHtcbiAgICBxdWVyeUtleTogWyd1c2VyUHJvZmlsZSddLFxuICAgIHF1ZXJ5Rm46ICgpID0+IGJhc2U0NC5lbnRpdGllcy5Vc2VyUHJvZmlsZS5saXN0KCksXG4gICAgaW5pdGlhbERhdGE6IFtdXG4gIH0pO1xuXG4gIGNvbnN0IHByb2ZpbGUgPSBwcm9maWxlcz8uWzBdO1xuXG4gIGNvbnN0IHNhdmVQcm9maWxlID0gYXN5bmMgKGRhdGEpID0+IHtcbiAgICBpZiAocHJvZmlsZSkge1xuICAgICAgYXdhaXQgYmFzZTQ0LmVudGl0aWVzLlVzZXJQcm9maWxlLnVwZGF0ZShwcm9maWxlLmlkLCBkYXRhKTtcbiAgICB9IGVsc2Uge1xuICAgICAgYXdhaXQgYmFzZTQ0LmVudGl0aWVzLlVzZXJQcm9maWxlLmNyZWF0ZShkYXRhKTtcbiAgICB9XG4gICAgcXVlcnlDbGllbnQuaW52YWxpZGF0ZVF1ZXJpZXMoeyBxdWVyeUtleTogWyd1c2VyUHJvZmlsZSddIH0pO1xuICAgIHNldEVkaXRpbmcoZmFsc2UpO1xuICAgIHRvYXN0LnN1Y2Nlc3MoJ1Byb2ZpbCBtaXMgw6Agam91cicpO1xuICB9O1xuXG4gIGlmIChpc0xvYWRpbmcpIHtcbiAgICByZXR1cm4gKFxuICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1Byb2ZpbGU6MzY6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJmbGV4IGp1c3RpZnktY2VudGVyIHB5LTEyXCI+XG4gICAgICAgIDxMb2FkZXIyIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUHJvZmlsZTozNzo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInctNiBoLTYgYW5pbWF0ZS1zcGluIHRleHQtcHJpbWFyeVwiIC8+XG4gICAgICA8L2Rpdj4pO1xuXG4gIH1cblxuICBpZiAoZWRpdGluZyB8fCAhcHJvZmlsZSkge1xuICAgIHJldHVybiA8UHJvZmlsZVNldHVwIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUHJvZmlsZTo0MzoxMVwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGV4aXN0aW5nUHJvZmlsZT17cHJvZmlsZX0gb25TYXZlPXtzYXZlUHJvZmlsZX0gLz47XG4gIH1cblxuICBjb25zdCBzZWN0aW9ucyA9IFtcbiAge1xuICAgIHRpdGxlOiAnSW5mb3JtYXRpb25zJyxcbiAgICBpdGVtczogW1xuICAgIHsgbGFiZWw6ICdHZW5yZScsIHZhbHVlOiBwcm9maWxlLmdlbmRlciA9PT0gJ2hvbW1lJyA/ICdIb21tZScgOiAnRmVtbWUnIH0sXG4gICAgeyBsYWJlbDogJ1RhaWxsZSBoYXV0JywgdmFsdWU6IHByb2ZpbGUuc2l6ZV90b3AgfSxcbiAgICB7IGxhYmVsOiAnVGFpbGxlIGJhcycsIHZhbHVlOiBwcm9maWxlLnNpemVfYm90dG9tIH0sXG4gICAgeyBsYWJlbDogJ1BvaW50dXJlJywgdmFsdWU6IHByb2ZpbGUuc2hvZV9zaXplIH1dXG5cbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnU3R5bGUnLFxuICAgIHRhZ3M6IHByb2ZpbGUuc3R5bGVcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnSGF1dHMgcHLDqWbDqXLDqXMnLFxuICAgIHRhZ3M6IHByb2ZpbGUucHJlZmVycmVkX3RvcHNcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnQ291Y2hlcyBpbnRlcm3DqWRpYWlyZXMnLFxuICAgIHRhZ3M6IHByb2ZpbGUucHJlZmVycmVkX21pZF9sYXllcnNcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnQmFzIHByw6lmw6lyw6lzJyxcbiAgICB0YWdzOiBwcm9maWxlLnByZWZlcnJlZF9ib3R0b21zXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ0NoYXVzc3VyZXMnLFxuICAgIHRhZ3M6IHByb2ZpbGUucHJlZmVycmVkX3Nob2VzXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ0NvdWxldXJzIGZhdm9yaXRlcycsXG4gICAgdGFnczogcHJvZmlsZS5mYXZvcml0ZV9jb2xvcnNcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnQ291bGV1cnMgw6Agw6l2aXRlcicsXG4gICAgdGFnczogcHJvZmlsZS5hdm9pZGVkX2NvbG9ycyxcbiAgICB2YXJpYW50OiAnZGVzdHJ1Y3RpdmUnXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ01hcnF1ZXMgZmF2b3JpdGVzJyxcbiAgICB0YWdzOiBwcm9maWxlLmZhdm9yaXRlX2JyYW5kc1xuICB9LFxuICB7XG4gICAgdGl0bGU6ICdNYXJxdWVzIMOgIMOpdml0ZXInLFxuICAgIHRhZ3M6IHByb2ZpbGUuYXZvaWRlZF9icmFuZHMsXG4gICAgdmFyaWFudDogJ2Rlc3RydWN0aXZlJ1xuICB9XTtcblxuXG4gIHJldHVybiAoXG4gICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1Byb2ZpbGU6OTc6NFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cIm1heC13LTJ4bCBteC1hdXRvIHB4LTQgcHktNiBzcGFjZS15LTZcIj5cbiAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Qcm9maWxlOjk4OjZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW5cIj5cbiAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1Byb2ZpbGU6OTk6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIj5cbiAgICAgICAgICA8aDEgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Qcm9maWxlOjEwMDoxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJmb250LWRpc3BsYXkgZm9udC1ib2xkIHRleHQtMnhsXCI+TW9uIHByb2ZpbDwvaDE+XG4gICAgICAgICAgPHAgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Qcm9maWxlOjEwMToxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ0ZXh0LXNtIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPlZvcyBwcsOpZsOpcmVuY2VzIHZlc3RpbWVudGFpcmVzPC9wPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPEJ1dHRvbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1Byb2ZpbGU6MTAzOjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiB2YXJpYW50PVwib3V0bGluZVwiIHNpemU9XCJzbVwiIG9uQ2xpY2s9eygpID0+IHNldEVkaXRpbmcodHJ1ZSl9PlxuICAgICAgICAgIDxFZGl0IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUHJvZmlsZToxMDQ6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidy00IGgtNCBtci0xLjVcIiAvPlxuICAgICAgICAgIE1vZGlmaWVyXG4gICAgICAgIDwvQnV0dG9uPlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Qcm9maWxlOjEwOTo2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwic3BhY2UteS0zXCI+XG4gICAgICAgIHtzZWN0aW9ucy5tYXAoKHNlY3Rpb24pID0+IHtcbiAgICAgICAgICBjb25zdCBoYXNDb250ZW50ID0gc2VjdGlvbi5pdGVtcz8ubGVuZ3RoIHx8IHNlY3Rpb24udGFncz8ubGVuZ3RoO1xuICAgICAgICAgIGlmICghaGFzQ29udGVudCkgcmV0dXJuIG51bGw7XG5cbiAgICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgPENhcmQgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Qcm9maWxlOjExNToxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGtleT17c2VjdGlvbi50aXRsZX0gY2xhc3NOYW1lPVwicC00IGJvcmRlci1ib3JkZXIvNTBcIj5cbiAgICAgICAgICAgICAgPGgzIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUHJvZmlsZToxMTY6MTRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJmb250LXNlbWlib2xkIHRleHQtc20gdGV4dC1tdXRlZC1mb3JlZ3JvdW5kIG1iLTJcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1maWVsZD1cInRpdGxlXCIgZGF0YS1jb2xsZWN0aW9uLWl0ZW0taWQ9e3NlY3Rpb24/LmlkIHx8IHNlY3Rpb24/Ll9pZH0+e3NlY3Rpb24udGl0bGV9PC9oMz5cbiAgICAgICAgICAgICAge3NlY3Rpb24uaXRlbXMgP1xuICAgICAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUHJvZmlsZToxMTg6MTZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJncmlkIGdyaWQtY29scy0yIGdhcC0yXCIgZGF0YS1jb2xsZWN0aW9uLWl0ZW0tZmllbGQ9XCJpdGVtc1wiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWlkPXtzZWN0aW9uPy5pZCB8fCBzZWN0aW9uPy5faWR9PlxuICAgICAgICAgICAgICAgICAge3NlY3Rpb24uaXRlbXMubWFwKCh7IGxhYmVsLCB2YWx1ZSwgaWQgfSkgPT5cbiAgICAgICAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUHJvZmlsZToxMjA6MjBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBrZXk9e2xhYmVsfT5cbiAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1Byb2ZpbGU6MTIxOjIyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwidGV4dC14cyB0ZXh0LW11dGVkLWZvcmVncm91bmRcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1maWVsZD1cImxhYmVsXCIgZGF0YS1jb2xsZWN0aW9uLWl0ZW0taWQ9e2lkfT57bGFiZWx9PC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICAgIDxwIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUHJvZmlsZToxMjI6MjJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJmb250LW1lZGl1bSB0ZXh0LXNtXCI+e3ZhbHVlIHx8ICfigJQnfTwvcD5cbiAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgICAgICA8L2Rpdj4gOlxuXG4gICAgICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Qcm9maWxlOjEyNzoxNlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cImZsZXggZmxleC13cmFwIGdhcC0xLjVcIj5cbiAgICAgICAgICAgICAgICAgIHtzZWN0aW9uLnRhZ3M/Lm1hcCgodGFnKSA9PlxuICAgICAgICAgICAgICAgIDxCYWRnZSBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1Byb2ZpbGU6MTI5OjIwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIga2V5PXt0YWd9IHZhcmlhbnQ9e3NlY3Rpb24udmFyaWFudCA9PT0gJ2Rlc3RydWN0aXZlJyA/ICdkZXN0cnVjdGl2ZScgOiAnc2Vjb25kYXJ5J30gY2xhc3NOYW1lPVwidGV4dC14c1wiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWZpZWxkPVwidGFnXCI+XG4gICAgICAgICAgICAgICAgICAgICAge3RhZ31cbiAgICAgICAgICAgICAgICAgICAgPC9CYWRnZT5cbiAgICAgICAgICAgICAgICApfVxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICA8L0NhcmQ+KTtcblxuICAgICAgICB9KX1cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8QnV0dG9uIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUHJvZmlsZToxNDA6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG4gICAgICB2YXJpYW50PVwiZ2hvc3RcIlxuICAgICAgY2xhc3NOYW1lPVwidGV4dC1kZXN0cnVjdGl2ZSB3LWZ1bGxcIlxuICAgICAgb25DbGljaz17KCkgPT4ge1xuICAgICAgICBiYXNlNDQuYXV0aC5sb2dvdXQoKTtcbiAgICAgIH19PlxuICAgICAgICBcbiAgICAgICAgPExvZ091dCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1Byb2ZpbGU6MTQ3OjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidy00IGgtNCBtci0xLjVcIiAvPlxuICAgICAgICBTZSBkw6ljb25uZWN0ZXJcbiAgICAgIDwvQnV0dG9uPlxuICAgIDwvZGl2Pik7XG5cbn0iXSwiZmlsZSI6Ii9hcHAvc3JjL3BhZ2VzL1Byb2ZpbGUuanN4In0=