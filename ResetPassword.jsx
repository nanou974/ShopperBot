import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/pages/ResetPassword.jsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=d6934225"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("/app/src/pages/ResetPassword.jsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
var _s = $RefreshSig$();
import __vite__cjsImport3_react from "/node_modules/.vite/deps/react.js?v=d6934225"; const React = __vite__cjsImport3_react.__esModule ? __vite__cjsImport3_react.default : __vite__cjsImport3_react; const useState = __vite__cjsImport3_react["useState"];
import { Link, useSearchParams } from "/node_modules/.vite/deps/react-router-dom.js?v=d94cee0e";
import { base44 } from "/src/api/base44Client.js";
import { Button } from "/src/components/ui/button.jsx";
import { Input } from "/src/components/ui/input.jsx";
import { Label } from "/src/components/ui/label.jsx";
import { Lock, Loader2, AlertTriangle } from "/node_modules/.vite/deps/lucide-react.js?v=56e2d6cc";
import AuthLayout from "/src/components/AuthLayout.jsx";
export default function ResetPassword() {
  _s();
  const [searchParams] = useSearchParams();
  const resetToken = searchParams.get("token");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (newPassword !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }
    setLoading(true);
    try {
      await base44.auth.resetPassword({ resetToken, newPassword });
      window.location.href = "/login";
    } catch (err) {
      setError(err.message || "Échec de la réinitialisation");
    } finally {
      setLoading(false);
    }
  };
  if (!resetToken) {
    return /* @__PURE__ */ jsxDEV(
      AuthLayout,
      {
        "data-source-location": "pages/ResetPassword:39:6",
        "data-dynamic-content": "true",
        icon: AlertTriangle,
        title: "Lien invalide",
        subtitle: "Ce lien de réinitialisation est manquant ou invalide",
        footer: /* @__PURE__ */ jsxDEV(Link, { "data-source-location": "pages/ResetPassword:44:10", "data-dynamic-content": "false", to: "/forgot-password", className: "text-primary font-medium hover:underline", children: "Demander un nouveau lien" }, void 0, false, {
          fileName: "/app/src/pages/ResetPassword.jsx",
          lineNumber: 63,
          columnNumber: 7
        }, this),
        children: /* @__PURE__ */ jsxDEV("p", { "data-source-location": "pages/ResetPassword:49:8", "data-dynamic-content": "false", className: "text-sm text-foreground text-center", children: "Le lien utilisé semble incomplet. Veuillez demander un nouveau lien de réinitialisation." }, void 0, false, {
          fileName: "/app/src/pages/ResetPassword.jsx",
          lineNumber: 68,
          columnNumber: 9
        }, this)
      },
      void 0,
      false,
      {
        fileName: "/app/src/pages/ResetPassword.jsx",
        lineNumber: 58,
        columnNumber: 7
      },
      this
    );
  }
  return /* @__PURE__ */ jsxDEV(
    AuthLayout,
    {
      "data-source-location": "pages/ResetPassword:57:4",
      "data-dynamic-content": "true",
      icon: Lock,
      title: "Nouveau mot de passe",
      subtitle: "Entrez votre nouveau mot de passe",
      children: [
        error && /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/ResetPassword:63:8", "data-dynamic-content": "true", className: "mb-4 p-3 rounded-lg bg-destructive/10 text-destructive text-sm", "data-collection-item-field": "error", children: error }, void 0, false, {
          fileName: "/app/src/pages/ResetPassword.jsx",
          lineNumber: 82,
          columnNumber: 7
        }, this),
        /* @__PURE__ */ jsxDEV("form", { "data-source-location": "pages/ResetPassword:67:6", "data-dynamic-content": "true", onSubmit: handleSubmit, className: "space-y-4", children: [
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/ResetPassword:68:8", "data-dynamic-content": "true", className: "space-y-2", children: [
            /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "pages/ResetPassword:69:10", "data-dynamic-content": "false", htmlFor: "password", children: "Nouveau mot de passe" }, void 0, false, {
              fileName: "/app/src/pages/ResetPassword.jsx",
              lineNumber: 88,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/ResetPassword:70:10", "data-dynamic-content": "true", className: "relative", children: [
              /* @__PURE__ */ jsxDEV(Lock, { "data-source-location": "pages/ResetPassword:71:12", "data-dynamic-content": "false", className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/src/pages/ResetPassword.jsx",
                lineNumber: 90,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV(
                Input,
                {
                  "data-source-location": "pages/ResetPassword:72:12",
                  "data-dynamic-content": "true",
                  id: "password",
                  type: "password",
                  autoComplete: "new-password",
                  autoFocus: true,
                  placeholder: "••••••••",
                  value: newPassword,
                  onChange: (e) => setNewPassword(e.target.value),
                  className: "pl-10 h-12",
                  required: true
                },
                void 0,
                false,
                {
                  fileName: "/app/src/pages/ResetPassword.jsx",
                  lineNumber: 91,
                  columnNumber: 13
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/src/pages/ResetPassword.jsx",
              lineNumber: 89,
              columnNumber: 11
            }, this)
          ] }, void 0, true, {
            fileName: "/app/src/pages/ResetPassword.jsx",
            lineNumber: 87,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/ResetPassword:85:8", "data-dynamic-content": "true", className: "space-y-2", children: [
            /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "pages/ResetPassword:86:10", "data-dynamic-content": "false", htmlFor: "confirm", children: "Confirmer le mot de passe" }, void 0, false, {
              fileName: "/app/src/pages/ResetPassword.jsx",
              lineNumber: 105,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/ResetPassword:87:10", "data-dynamic-content": "true", className: "relative", children: [
              /* @__PURE__ */ jsxDEV(Lock, { "data-source-location": "pages/ResetPassword:88:12", "data-dynamic-content": "false", className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/src/pages/ResetPassword.jsx",
                lineNumber: 107,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV(
                Input,
                {
                  "data-source-location": "pages/ResetPassword:89:12",
                  "data-dynamic-content": "true",
                  id: "confirm",
                  type: "password",
                  autoComplete: "new-password",
                  placeholder: "••••••••",
                  value: confirmPassword,
                  onChange: (e) => setConfirmPassword(e.target.value),
                  className: "pl-10 h-12",
                  required: true
                },
                void 0,
                false,
                {
                  fileName: "/app/src/pages/ResetPassword.jsx",
                  lineNumber: 108,
                  columnNumber: 13
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/src/pages/ResetPassword.jsx",
              lineNumber: 106,
              columnNumber: 11
            }, this)
          ] }, void 0, true, {
            fileName: "/app/src/pages/ResetPassword.jsx",
            lineNumber: 104,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV(Button, { "data-source-location": "pages/ResetPassword:101:8", "data-dynamic-content": "true", type: "submit", className: "w-full h-12 font-medium", disabled: loading, children: loading ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
            /* @__PURE__ */ jsxDEV(Loader2, { "data-source-location": "pages/ResetPassword:104:14", "data-dynamic-content": "false", className: "w-4 h-4 mr-2 animate-spin" }, void 0, false, {
              fileName: "/app/src/pages/ResetPassword.jsx",
              lineNumber: 123,
              columnNumber: 15
            }, this),
            "Réinitialisation..."
          ] }, void 0, true, {
            fileName: "/app/src/pages/ResetPassword.jsx",
            lineNumber: 122,
            columnNumber: 11
          }, this) : "Réinitialiser" }, void 0, false, {
            fileName: "/app/src/pages/ResetPassword.jsx",
            lineNumber: 120,
            columnNumber: 9
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/pages/ResetPassword.jsx",
          lineNumber: 86,
          columnNumber: 7
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/src/pages/ResetPassword.jsx",
      lineNumber: 76,
      columnNumber: 5
    },
    this
  );
}
_s(ResetPassword, "4Tvg+wTmOYrWG4Vg3vIg203F1Mw=", false, function() {
  return [useSearchParams];
});
_c = ResetPassword;
var _c;
$RefreshReg$(_c, "ResetPassword");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/app/src/pages/ResetPassword.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/app/src/pages/ResetPassword.jsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJtYXBwaW5ncyI6IkFBMkNNLFNBMkRJLFVBM0RKOzs7Ozs7Ozs7Ozs7Ozs7OztBQTNDTixPQUFPQSxTQUFTQyxnQkFBZ0I7QUFDaEMsU0FBU0MsTUFBTUMsdUJBQXVCO0FBQ3RDLFNBQVNDLGNBQWM7QUFDdkIsU0FBU0MsY0FBYztBQUN2QixTQUFTQyxhQUFhO0FBQ3RCLFNBQVNDLGFBQWE7QUFDdEIsU0FBU0MsTUFBTUMsU0FBU0MscUJBQXFCO0FBQzdDLE9BQU9DLGdCQUFnQjtBQUV2Qix3QkFBd0JDLGdCQUFnQjtBQUFBQyxLQUFBO0FBQ3RDLFFBQU0sQ0FBQ0MsWUFBWSxJQUFJWCxnQkFBZ0I7QUFDdkMsUUFBTVksYUFBYUQsYUFBYUUsSUFBSSxPQUFPO0FBRTNDLFFBQU0sQ0FBQ0MsYUFBYUMsY0FBYyxJQUFJakIsU0FBUyxFQUFFO0FBQ2pELFFBQU0sQ0FBQ2tCLGlCQUFpQkMsa0JBQWtCLElBQUluQixTQUFTLEVBQUU7QUFDekQsUUFBTSxDQUFDb0IsT0FBT0MsUUFBUSxJQUFJckIsU0FBUyxFQUFFO0FBQ3JDLFFBQU0sQ0FBQ3NCLFNBQVNDLFVBQVUsSUFBSXZCLFNBQVMsS0FBSztBQUU1QyxRQUFNd0IsZUFBZSxPQUFPQyxNQUFNO0FBQ2hDQSxNQUFFQyxlQUFlO0FBQ2pCTCxhQUFTLEVBQUU7QUFDWCxRQUFJTCxnQkFBZ0JFLGlCQUFpQjtBQUNuQ0csZUFBUyx3Q0FBd0M7QUFDakQ7QUFBQSxJQUNGO0FBQ0FFLGVBQVcsSUFBSTtBQUNmLFFBQUk7QUFDRixZQUFNcEIsT0FBT3dCLEtBQUtDLGNBQWMsRUFBRWQsWUFBWUUsWUFBWSxDQUFDO0FBQzNEYSxhQUFPQyxTQUFTQyxPQUFPO0FBQUEsSUFDekIsU0FBU0MsS0FBSztBQUNaWCxlQUFTVyxJQUFJQyxXQUFXLDhCQUE4QjtBQUFBLElBQ3hELFVBQUM7QUFDQ1YsaUJBQVcsS0FBSztBQUFBLElBQ2xCO0FBQUEsRUFDRjtBQUVBLE1BQUksQ0FBQ1QsWUFBWTtBQUNmLFdBQ0U7QUFBQSxNQUFDO0FBQUE7QUFBQSxRQUFXLHdCQUFxQjtBQUFBLFFBQTJCLHdCQUFxQjtBQUFBLFFBQ2pGLE1BQU1MO0FBQUFBLFFBQ04sT0FBTTtBQUFBLFFBQ04sVUFBUztBQUFBLFFBQ1QsUUFDQSx1QkFBQyxRQUFLLHdCQUFxQiw2QkFBNEIsd0JBQXFCLFNBQVEsSUFBRyxvQkFBbUIsV0FBVSw0Q0FBMEMsd0NBQTlKO0FBQUE7QUFBQTtBQUFBO0FBQUEsZUFFSTtBQUFBLFFBR0YsaUNBQUMsT0FBRSx3QkFBcUIsNEJBQTJCLHdCQUFxQixTQUFRLFdBQVUsdUNBQXFDLHdHQUEvSDtBQUFBO0FBQUE7QUFBQTtBQUFBLGVBRUE7QUFBQTtBQUFBLE1BWkY7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLElBYUE7QUFBQSxFQUVKO0FBRUEsU0FDRTtBQUFBLElBQUM7QUFBQTtBQUFBLE1BQVcsd0JBQXFCO0FBQUEsTUFBMkIsd0JBQXFCO0FBQUEsTUFDakYsTUFBTUY7QUFBQUEsTUFDTixPQUFNO0FBQUEsTUFDTixVQUFTO0FBQUEsTUFFTmE7QUFBQUEsaUJBQ0QsdUJBQUMsU0FBSSx3QkFBcUIsNEJBQTJCLHdCQUFxQixRQUFPLFdBQVUsa0VBQWlFLDhCQUEyQixTQUNsTEEsbUJBREw7QUFBQTtBQUFBO0FBQUE7QUFBQSxlQUVFO0FBQUEsUUFFRix1QkFBQyxVQUFLLHdCQUFxQiw0QkFBMkIsd0JBQXFCLFFBQU8sVUFBVUksY0FBYyxXQUFVLGFBQ2xIO0FBQUEsaUNBQUMsU0FBSSx3QkFBcUIsNEJBQTJCLHdCQUFxQixRQUFPLFdBQVUsYUFDekY7QUFBQSxtQ0FBQyxTQUFNLHdCQUFxQiw2QkFBNEIsd0JBQXFCLFNBQVEsU0FBUSxZQUFXLG9DQUF4RztBQUFBO0FBQUE7QUFBQTtBQUFBLG1CQUE0SDtBQUFBLFlBQzVILHVCQUFDLFNBQUksd0JBQXFCLDZCQUE0Qix3QkFBcUIsUUFBTyxXQUFVLFlBQzFGO0FBQUEscUNBQUMsUUFBSyx3QkFBcUIsNkJBQTRCLHdCQUFxQixTQUFRLFdBQVUsMEVBQXlFLGVBQVksVUFBbkw7QUFBQTtBQUFBO0FBQUE7QUFBQSxxQkFBeUw7QUFBQSxjQUN6TDtBQUFBLGdCQUFDO0FBQUE7QUFBQSxrQkFBTSx3QkFBcUI7QUFBQSxrQkFBNEIsd0JBQXFCO0FBQUEsa0JBQzdFLElBQUc7QUFBQSxrQkFDSCxNQUFLO0FBQUEsa0JBQ0wsY0FBYTtBQUFBLGtCQUNiO0FBQUEsa0JBQ0EsYUFBWTtBQUFBLGtCQUNaLE9BQU9SO0FBQUFBLGtCQUNQLFVBQVUsQ0FBQ1MsTUFBTVIsZUFBZVEsRUFBRVMsT0FBT0MsS0FBSztBQUFBLGtCQUM5QyxXQUFVO0FBQUEsa0JBQ1YsVUFBUTtBQUFBO0FBQUEsZ0JBVFI7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLGNBU1E7QUFBQSxpQkFYVjtBQUFBO0FBQUE7QUFBQTtBQUFBLG1CQWFBO0FBQUEsZUFmRjtBQUFBO0FBQUE7QUFBQTtBQUFBLGlCQWdCQTtBQUFBLFVBQ0EsdUJBQUMsU0FBSSx3QkFBcUIsNEJBQTJCLHdCQUFxQixRQUFPLFdBQVUsYUFDekY7QUFBQSxtQ0FBQyxTQUFNLHdCQUFxQiw2QkFBNEIsd0JBQXFCLFNBQVEsU0FBUSxXQUFVLHlDQUF2RztBQUFBO0FBQUE7QUFBQTtBQUFBLG1CQUFnSTtBQUFBLFlBQ2hJLHVCQUFDLFNBQUksd0JBQXFCLDZCQUE0Qix3QkFBcUIsUUFBTyxXQUFVLFlBQzFGO0FBQUEscUNBQUMsUUFBSyx3QkFBcUIsNkJBQTRCLHdCQUFxQixTQUFRLFdBQVUsMEVBQXlFLGVBQVksVUFBbkw7QUFBQTtBQUFBO0FBQUE7QUFBQSxxQkFBeUw7QUFBQSxjQUN6TDtBQUFBLGdCQUFDO0FBQUE7QUFBQSxrQkFBTSx3QkFBcUI7QUFBQSxrQkFBNEIsd0JBQXFCO0FBQUEsa0JBQzdFLElBQUc7QUFBQSxrQkFDSCxNQUFLO0FBQUEsa0JBQ0wsY0FBYTtBQUFBLGtCQUNiLGFBQVk7QUFBQSxrQkFDWixPQUFPakI7QUFBQUEsa0JBQ1AsVUFBVSxDQUFDTyxNQUFNTixtQkFBbUJNLEVBQUVTLE9BQU9DLEtBQUs7QUFBQSxrQkFDbEQsV0FBVTtBQUFBLGtCQUNWLFVBQVE7QUFBQTtBQUFBLGdCQVJSO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxjQVFRO0FBQUEsaUJBVlY7QUFBQTtBQUFBO0FBQUE7QUFBQSxtQkFZQTtBQUFBLGVBZEY7QUFBQTtBQUFBO0FBQUE7QUFBQSxpQkFlQTtBQUFBLFVBQ0EsdUJBQUMsVUFBTyx3QkFBcUIsNkJBQTRCLHdCQUFxQixRQUFPLE1BQUssVUFBUyxXQUFVLDJCQUEwQixVQUFVYixTQUM5SUEsb0JBQ0QsbUNBQ0k7QUFBQSxtQ0FBQyxXQUFRLHdCQUFxQiw4QkFBNkIsd0JBQXFCLFNBQVEsV0FBVSwrQkFBbEc7QUFBQTtBQUFBO0FBQUE7QUFBQSxtQkFBNkg7QUFBQTtBQUFBLGVBRGpJO0FBQUE7QUFBQTtBQUFBO0FBQUEsaUJBR0UsSUFFRixtQkFQRjtBQUFBO0FBQUE7QUFBQTtBQUFBLGlCQVNBO0FBQUEsYUEzQ0Y7QUFBQTtBQUFBO0FBQUE7QUFBQSxlQTRDQTtBQUFBO0FBQUE7QUFBQSxJQXRERjtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsRUF1REE7QUFFSjtBQUFDVixHQXhHdUJELGVBQWE7QUFBQSxVQUNaVCxlQUFlO0FBQUE7QUFBQSxLQURoQlM7QUFBYSxJQUFBeUI7QUFBQSxhQUFBQSxJQUFBIiwibmFtZXMiOlsiUmVhY3QiLCJ1c2VTdGF0ZSIsIkxpbmsiLCJ1c2VTZWFyY2hQYXJhbXMiLCJiYXNlNDQiLCJCdXR0b24iLCJJbnB1dCIsIkxhYmVsIiwiTG9jayIsIkxvYWRlcjIiLCJBbGVydFRyaWFuZ2xlIiwiQXV0aExheW91dCIsIlJlc2V0UGFzc3dvcmQiLCJfcyIsInNlYXJjaFBhcmFtcyIsInJlc2V0VG9rZW4iLCJnZXQiLCJuZXdQYXNzd29yZCIsInNldE5ld1Bhc3N3b3JkIiwiY29uZmlybVBhc3N3b3JkIiwic2V0Q29uZmlybVBhc3N3b3JkIiwiZXJyb3IiLCJzZXRFcnJvciIsImxvYWRpbmciLCJzZXRMb2FkaW5nIiwiaGFuZGxlU3VibWl0IiwiZSIsInByZXZlbnREZWZhdWx0IiwiYXV0aCIsInJlc2V0UGFzc3dvcmQiLCJ3aW5kb3ciLCJsb2NhdGlvbiIsImhyZWYiLCJlcnIiLCJtZXNzYWdlIiwidGFyZ2V0IiwidmFsdWUiLCJfYyJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlcyI6WyJSZXNldFBhc3N3b3JkLmpzeCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgUmVhY3QsIHsgdXNlU3RhdGUgfSBmcm9tIFwicmVhY3RcIjtcbmltcG9ydCB7IExpbmssIHVzZVNlYXJjaFBhcmFtcyB9IGZyb20gXCJyZWFjdC1yb3V0ZXItZG9tXCI7XG5pbXBvcnQgeyBiYXNlNDQgfSBmcm9tIFwiQC9hcGkvYmFzZTQ0Q2xpZW50XCI7XG5pbXBvcnQgeyBCdXR0b24gfSBmcm9tIFwiQC9jb21wb25lbnRzL3VpL2J1dHRvblwiO1xuaW1wb3J0IHsgSW5wdXQgfSBmcm9tIFwiQC9jb21wb25lbnRzL3VpL2lucHV0XCI7XG5pbXBvcnQgeyBMYWJlbCB9IGZyb20gXCJAL2NvbXBvbmVudHMvdWkvbGFiZWxcIjtcbmltcG9ydCB7IExvY2ssIExvYWRlcjIsIEFsZXJ0VHJpYW5nbGUgfSBmcm9tIFwibHVjaWRlLXJlYWN0XCI7XG5pbXBvcnQgQXV0aExheW91dCBmcm9tIFwiQC9jb21wb25lbnRzL0F1dGhMYXlvdXRcIjtcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gUmVzZXRQYXNzd29yZCgpIHtcbiAgY29uc3QgW3NlYXJjaFBhcmFtc10gPSB1c2VTZWFyY2hQYXJhbXMoKTtcbiAgY29uc3QgcmVzZXRUb2tlbiA9IHNlYXJjaFBhcmFtcy5nZXQoXCJ0b2tlblwiKTtcblxuICBjb25zdCBbbmV3UGFzc3dvcmQsIHNldE5ld1Bhc3N3b3JkXSA9IHVzZVN0YXRlKFwiXCIpO1xuICBjb25zdCBbY29uZmlybVBhc3N3b3JkLCBzZXRDb25maXJtUGFzc3dvcmRdID0gdXNlU3RhdGUoXCJcIik7XG4gIGNvbnN0IFtlcnJvciwgc2V0RXJyb3JdID0gdXNlU3RhdGUoXCJcIik7XG4gIGNvbnN0IFtsb2FkaW5nLCBzZXRMb2FkaW5nXSA9IHVzZVN0YXRlKGZhbHNlKTtcblxuICBjb25zdCBoYW5kbGVTdWJtaXQgPSBhc3luYyAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICBzZXRFcnJvcihcIlwiKTtcbiAgICBpZiAobmV3UGFzc3dvcmQgIT09IGNvbmZpcm1QYXNzd29yZCkge1xuICAgICAgc2V0RXJyb3IoXCJMZXMgbW90cyBkZSBwYXNzZSBuZSBjb3JyZXNwb25kZW50IHBhc1wiKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc2V0TG9hZGluZyh0cnVlKTtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgYmFzZTQ0LmF1dGgucmVzZXRQYXNzd29yZCh7IHJlc2V0VG9rZW4sIG5ld1Bhc3N3b3JkIH0pO1xuICAgICAgd2luZG93LmxvY2F0aW9uLmhyZWYgPSBcIi9sb2dpblwiO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgc2V0RXJyb3IoZXJyLm1lc3NhZ2UgfHwgXCLDiWNoZWMgZGUgbGEgcsOpaW5pdGlhbGlzYXRpb25cIik7XG4gICAgfSBmaW5hbGx5IHtcbiAgICAgIHNldExvYWRpbmcoZmFsc2UpO1xuICAgIH1cbiAgfTtcblxuICBpZiAoIXJlc2V0VG9rZW4pIHtcbiAgICByZXR1cm4gKFxuICAgICAgPEF1dGhMYXlvdXQgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9SZXNldFBhc3N3b3JkOjM5OjZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIlxuICAgICAgaWNvbj17QWxlcnRUcmlhbmdsZX1cbiAgICAgIHRpdGxlPVwiTGllbiBpbnZhbGlkZVwiXG4gICAgICBzdWJ0aXRsZT1cIkNlIGxpZW4gZGUgcsOpaW5pdGlhbGlzYXRpb24gZXN0IG1hbnF1YW50IG91IGludmFsaWRlXCJcbiAgICAgIGZvb3Rlcj17XG4gICAgICA8TGluayBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1Jlc2V0UGFzc3dvcmQ6NDQ6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgdG89XCIvZm9yZ290LXBhc3N3b3JkXCIgY2xhc3NOYW1lPVwidGV4dC1wcmltYXJ5IGZvbnQtbWVkaXVtIGhvdmVyOnVuZGVybGluZVwiPlxuICAgICAgICAgICAgRGVtYW5kZXIgdW4gbm91dmVhdSBsaWVuXG4gICAgICAgICAgPC9MaW5rPlxuICAgICAgfT5cbiAgICAgICAgXG4gICAgICAgIDxwIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUmVzZXRQYXNzd29yZDo0OTo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInRleHQtc20gdGV4dC1mb3JlZ3JvdW5kIHRleHQtY2VudGVyXCI+XG4gICAgICAgICAgTGUgbGllbiB1dGlsaXPDqSBzZW1ibGUgaW5jb21wbGV0LiBWZXVpbGxleiBkZW1hbmRlciB1biBub3V2ZWF1IGxpZW4gZGUgcsOpaW5pdGlhbGlzYXRpb24uXG4gICAgICAgIDwvcD5cbiAgICAgIDwvQXV0aExheW91dD4pO1xuXG4gIH1cblxuICByZXR1cm4gKFxuICAgIDxBdXRoTGF5b3V0IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUmVzZXRQYXNzd29yZDo1Nzo0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCJcbiAgICBpY29uPXtMb2NrfVxuICAgIHRpdGxlPVwiTm91dmVhdSBtb3QgZGUgcGFzc2VcIlxuICAgIHN1YnRpdGxlPVwiRW50cmV6IHZvdHJlIG5vdXZlYXUgbW90IGRlIHBhc3NlXCI+XG4gICAgICBcbiAgICAgIHtlcnJvciAmJlxuICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1Jlc2V0UGFzc3dvcmQ6NjM6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cIm1iLTQgcC0zIHJvdW5kZWQtbGcgYmctZGVzdHJ1Y3RpdmUvMTAgdGV4dC1kZXN0cnVjdGl2ZSB0ZXh0LXNtXCIgZGF0YS1jb2xsZWN0aW9uLWl0ZW0tZmllbGQ9XCJlcnJvclwiPlxuICAgICAgICAgIHtlcnJvcn1cbiAgICAgICAgPC9kaXY+XG4gICAgICB9XG4gICAgICA8Zm9ybSBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1Jlc2V0UGFzc3dvcmQ6Njc6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIG9uU3VibWl0PXtoYW5kbGVTdWJtaXR9IGNsYXNzTmFtZT1cInNwYWNlLXktNFwiPlxuICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUmVzZXRQYXNzd29yZDo2ODo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwic3BhY2UteS0yXCI+XG4gICAgICAgICAgPExhYmVsIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUmVzZXRQYXNzd29yZDo2OToxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBodG1sRm9yPVwicGFzc3dvcmRcIj5Ob3V2ZWF1IG1vdCBkZSBwYXNzZTwvTGFiZWw+XG4gICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1Jlc2V0UGFzc3dvcmQ6NzA6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJyZWxhdGl2ZVwiPlxuICAgICAgICAgICAgPExvY2sgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9SZXNldFBhc3N3b3JkOjcxOjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cImFic29sdXRlIGxlZnQtMyB0b3AtMS8yIC10cmFuc2xhdGUteS0xLzIgdy00IGgtNCB0ZXh0LW11dGVkLWZvcmVncm91bmRcIiBhcmlhLWhpZGRlbj1cInRydWVcIiAvPlxuICAgICAgICAgICAgPElucHV0IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUmVzZXRQYXNzd29yZDo3MjoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG4gICAgICAgICAgICBpZD1cInBhc3N3b3JkXCJcbiAgICAgICAgICAgIHR5cGU9XCJwYXNzd29yZFwiXG4gICAgICAgICAgICBhdXRvQ29tcGxldGU9XCJuZXctcGFzc3dvcmRcIlxuICAgICAgICAgICAgYXV0b0ZvY3VzXG4gICAgICAgICAgICBwbGFjZWhvbGRlcj1cIuKAouKAouKAouKAouKAouKAouKAouKAolwiXG4gICAgICAgICAgICB2YWx1ZT17bmV3UGFzc3dvcmR9XG4gICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHNldE5ld1Bhc3N3b3JkKGUudGFyZ2V0LnZhbHVlKX1cbiAgICAgICAgICAgIGNsYXNzTmFtZT1cInBsLTEwIGgtMTJcIlxuICAgICAgICAgICAgcmVxdWlyZWQgLz5cbiAgICAgICAgICAgIFxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1Jlc2V0UGFzc3dvcmQ6ODU6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cInNwYWNlLXktMlwiPlxuICAgICAgICAgIDxMYWJlbCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1Jlc2V0UGFzc3dvcmQ6ODY6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgaHRtbEZvcj1cImNvbmZpcm1cIj5Db25maXJtZXIgbGUgbW90IGRlIHBhc3NlPC9MYWJlbD5cbiAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUmVzZXRQYXNzd29yZDo4NzoxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cInJlbGF0aXZlXCI+XG4gICAgICAgICAgICA8TG9jayBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1Jlc2V0UGFzc3dvcmQ6ODg6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwiYWJzb2x1dGUgbGVmdC0zIHRvcC0xLzIgLXRyYW5zbGF0ZS15LTEvMiB3LTQgaC00IHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiIC8+XG4gICAgICAgICAgICA8SW5wdXQgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9SZXNldFBhc3N3b3JkOjg5OjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCJcbiAgICAgICAgICAgIGlkPVwiY29uZmlybVwiXG4gICAgICAgICAgICB0eXBlPVwicGFzc3dvcmRcIlxuICAgICAgICAgICAgYXV0b0NvbXBsZXRlPVwibmV3LXBhc3N3b3JkXCJcbiAgICAgICAgICAgIHBsYWNlaG9sZGVyPVwi4oCi4oCi4oCi4oCi4oCi4oCi4oCi4oCiXCJcbiAgICAgICAgICAgIHZhbHVlPXtjb25maXJtUGFzc3dvcmR9XG4gICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHNldENvbmZpcm1QYXNzd29yZChlLnRhcmdldC52YWx1ZSl9XG4gICAgICAgICAgICBjbGFzc05hbWU9XCJwbC0xMCBoLTEyXCJcbiAgICAgICAgICAgIHJlcXVpcmVkIC8+XG4gICAgICAgICAgICBcbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxCdXR0b24gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9SZXNldFBhc3N3b3JkOjEwMTo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgdHlwZT1cInN1Ym1pdFwiIGNsYXNzTmFtZT1cInctZnVsbCBoLTEyIGZvbnQtbWVkaXVtXCIgZGlzYWJsZWQ9e2xvYWRpbmd9PlxuICAgICAgICAgIHtsb2FkaW5nID9cbiAgICAgICAgICA8PlxuICAgICAgICAgICAgICA8TG9hZGVyMiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1Jlc2V0UGFzc3dvcmQ6MTA0OjE0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInctNCBoLTQgbXItMiBhbmltYXRlLXNwaW5cIiAvPlxuICAgICAgICAgICAgICBSw6lpbml0aWFsaXNhdGlvbi4uLlxuICAgICAgICAgICAgPC8+IDpcblxuICAgICAgICAgIFwiUsOpaW5pdGlhbGlzZXJcIlxuICAgICAgICAgIH1cbiAgICAgICAgPC9CdXR0b24+XG4gICAgICA8L2Zvcm0+XG4gICAgPC9BdXRoTGF5b3V0Pik7XG5cbn0iXSwiZmlsZSI6Ii9hcHAvc3JjL3BhZ2VzL1Jlc2V0UGFzc3dvcmQuanN4In0=