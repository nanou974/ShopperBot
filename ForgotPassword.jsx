import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/pages/ForgotPassword.jsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=d6934225"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("/app/src/pages/ForgotPassword.jsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
var _s = $RefreshSig$();
import __vite__cjsImport3_react from "/node_modules/.vite/deps/react.js?v=d6934225"; const React = __vite__cjsImport3_react.__esModule ? __vite__cjsImport3_react.default : __vite__cjsImport3_react; const useState = __vite__cjsImport3_react["useState"];
import { Link } from "/node_modules/.vite/deps/react-router-dom.js?v=d94cee0e";
import { base44 } from "/src/api/base44Client.js";
import { Button } from "/src/components/ui/button.jsx";
import { Input } from "/src/components/ui/input.jsx";
import { Label } from "/src/components/ui/label.jsx";
import { Mail, ArrowLeft, Loader2 } from "/node_modules/.vite/deps/lucide-react.js?v=56e2d6cc";
import AuthLayout from "/src/components/AuthLayout.jsx";
export default function ForgotPassword() {
  _s();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await base44.auth.resetPasswordRequest(email);
    } catch {
    } finally {
      setLoading(false);
      setSent(true);
    }
  };
  return /* @__PURE__ */ jsxDEV(
    AuthLayout,
    {
      "data-source-location": "pages/ForgotPassword:29:4",
      "data-dynamic-content": "true",
      icon: Mail,
      title: "Mot de passe oublié",
      subtitle: "Nous vous enverrons un lien pour le réinitialiser",
      footer: /* @__PURE__ */ jsxDEV(Link, { "data-source-location": "pages/ForgotPassword:34:8", "data-dynamic-content": "false", to: "/login", className: "text-primary font-medium hover:underline", children: [
        /* @__PURE__ */ jsxDEV(ArrowLeft, { "data-source-location": "pages/ForgotPassword:35:10", "data-dynamic-content": "false", className: "w-3 h-3 inline mr-1" }, void 0, false, {
          fileName: "/app/src/pages/ForgotPassword.jsx",
          lineNumber: 54,
          columnNumber: 11
        }, this),
        "Retour à la connexion"
      ] }, void 0, true, {
        fileName: "/app/src/pages/ForgotPassword.jsx",
        lineNumber: 53,
        columnNumber: 5
      }, this),
      children: sent ? /* @__PURE__ */ jsxDEV("p", { "data-source-location": "pages/ForgotPassword:40:8", "data-dynamic-content": "false", className: "text-sm text-foreground text-center", children: "Si un compte existe avec cette adresse e-mail, vous recevrez un lien de réinitialisation sous peu." }, void 0, false, {
        fileName: "/app/src/pages/ForgotPassword.jsx",
        lineNumber: 59,
        columnNumber: 7
      }, this) : /* @__PURE__ */ jsxDEV("form", { "data-source-location": "pages/ForgotPassword:44:8", "data-dynamic-content": "true", onSubmit: handleSubmit, className: "space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/ForgotPassword:45:10", "data-dynamic-content": "true", className: "space-y-2", children: [
          /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "pages/ForgotPassword:46:12", "data-dynamic-content": "false", htmlFor: "email", children: "Adresse e-mail" }, void 0, false, {
            fileName: "/app/src/pages/ForgotPassword.jsx",
            lineNumber: 65,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/ForgotPassword:47:12", "data-dynamic-content": "true", className: "relative", children: [
            /* @__PURE__ */ jsxDEV(Mail, { "data-source-location": "pages/ForgotPassword:48:14", "data-dynamic-content": "false", className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground", "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/src/pages/ForgotPassword.jsx",
              lineNumber: 67,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(
              Input,
              {
                "data-source-location": "pages/ForgotPassword:49:14",
                "data-dynamic-content": "true",
                id: "email",
                type: "email",
                autoComplete: "email",
                autoFocus: true,
                placeholder: "you@example.com",
                value: email,
                onChange: (e) => setEmail(e.target.value),
                className: "pl-10 h-12",
                required: true
              },
              void 0,
              false,
              {
                fileName: "/app/src/pages/ForgotPassword.jsx",
                lineNumber: 68,
                columnNumber: 15
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/src/pages/ForgotPassword.jsx",
            lineNumber: 66,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/pages/ForgotPassword.jsx",
          lineNumber: 64,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV(Button, { "data-source-location": "pages/ForgotPassword:62:10", "data-dynamic-content": "true", type: "submit", className: "w-full h-12 font-medium", disabled: loading, children: loading ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
          /* @__PURE__ */ jsxDEV(Loader2, { "data-source-location": "pages/ForgotPassword:65:16", "data-dynamic-content": "false", className: "w-4 h-4 mr-2 animate-spin" }, void 0, false, {
            fileName: "/app/src/pages/ForgotPassword.jsx",
            lineNumber: 84,
            columnNumber: 17
          }, this),
          "Envoi..."
        ] }, void 0, true, {
          fileName: "/app/src/pages/ForgotPassword.jsx",
          lineNumber: 83,
          columnNumber: 11
        }, this) : "Envoyer le lien" }, void 0, false, {
          fileName: "/app/src/pages/ForgotPassword.jsx",
          lineNumber: 81,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/pages/ForgotPassword.jsx",
        lineNumber: 63,
        columnNumber: 7
      }, this)
    },
    void 0,
    false,
    {
      fileName: "/app/src/pages/ForgotPassword.jsx",
      lineNumber: 48,
      columnNumber: 5
    },
    this
  );
}
_s(ForgotPassword, "1VLrM9+u5z0VQL/QQK15I6oOwQg=");
_c = ForgotPassword;
var _c;
$RefreshReg$(_c, "ForgotPassword");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/app/src/pages/ForgotPassword.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/app/src/pages/ForgotPassword.jsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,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bUNBQ007QUFBQSxpQ0FBQyxXQUFRLHdCQUFxQiw4QkFBNkIsd0JBQXFCLFNBQVEsV0FBVSwrQkFBbEc7QUFBQTtBQUFBO0FBQUE7QUFBQSxpQkFBNkg7QUFBQTtBQUFBLGFBRG5JO0FBQUE7QUFBQTtBQUFBO0FBQUEsZUFHSSxJQUVKLHFCQVBBO0FBQUE7QUFBQTtBQUFBO0FBQUEsZUFTQTtBQUFBLFdBM0JKO0FBQUE7QUFBQTtBQUFBO0FBQUEsYUE0QkU7QUFBQTtBQUFBLElBM0NKO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxFQTZDQTtBQUVKO0FBQUNILEdBbEV1QkQsZ0JBQWM7QUFBQSxLQUFkQTtBQUFjLElBQUFlO0FBQUEsYUFBQUEsSUFBQSIsIm5hbWVzIjpbIlJlYWN0IiwidXNlU3RhdGUiLCJMaW5rIiwiYmFzZTQ0IiwiQnV0dG9uIiwiSW5wdXQiLCJMYWJlbCIsIk1haWwiLCJBcnJvd0xlZnQiLCJMb2FkZXIyIiwiQXV0aExheW91dCIsIkZvcmdvdFBhc3N3b3JkIiwiX3MiLCJlbWFpbCIsInNldEVtYWlsIiwibG9hZGluZyIsInNldExvYWRpbmciLCJzZW50Iiwic2V0U2VudCIsImhhbmRsZVN1Ym1pdCIsImUiLCJwcmV2ZW50RGVmYXVsdCIsImF1dGgiLCJyZXNldFBhc3N3b3JkUmVxdWVzdCIsInRhcmdldCIsInZhbHVlIiwiX2MiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZXMiOlsiRm9yZ290UGFzc3dvcmQuanN4Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBSZWFjdCwgeyB1c2VTdGF0ZSB9IGZyb20gXCJyZWFjdFwiO1xuaW1wb3J0IHsgTGluayB9IGZyb20gXCJyZWFjdC1yb3V0ZXItZG9tXCI7XG5pbXBvcnQgeyBiYXNlNDQgfSBmcm9tIFwiQC9hcGkvYmFzZTQ0Q2xpZW50XCI7XG5pbXBvcnQgeyBCdXR0b24gfSBmcm9tIFwiQC9jb21wb25lbnRzL3VpL2J1dHRvblwiO1xuaW1wb3J0IHsgSW5wdXQgfSBmcm9tIFwiQC9jb21wb25lbnRzL3VpL2lucHV0XCI7XG5pbXBvcnQgeyBMYWJlbCB9IGZyb20gXCJAL2NvbXBvbmVudHMvdWkvbGFiZWxcIjtcbmltcG9ydCB7IE1haWwsIEFycm93TGVmdCwgTG9hZGVyMiB9IGZyb20gXCJsdWNpZGUtcmVhY3RcIjtcbmltcG9ydCBBdXRoTGF5b3V0IGZyb20gXCJAL2NvbXBvbmVudHMvQXV0aExheW91dFwiO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBGb3Jnb3RQYXNzd29yZCgpIHtcbiAgY29uc3QgW2VtYWlsLCBzZXRFbWFpbF0gPSB1c2VTdGF0ZShcIlwiKTtcbiAgY29uc3QgW2xvYWRpbmcsIHNldExvYWRpbmddID0gdXNlU3RhdGUoZmFsc2UpO1xuICBjb25zdCBbc2VudCwgc2V0U2VudF0gPSB1c2VTdGF0ZShmYWxzZSk7XG5cbiAgY29uc3QgaGFuZGxlU3VibWl0ID0gYXN5bmMgKGUpID0+IHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgc2V0TG9hZGluZyh0cnVlKTtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgYmFzZTQ0LmF1dGgucmVzZXRQYXNzd29yZFJlcXVlc3QoZW1haWwpO1xuICAgIH0gY2F0Y2gge1xuXG4gICAgICAvLyBBbHdheXMgc2hvdyBzdWNjZXNzIHJlZ2FyZGxlc3NcbiAgICB9IGZpbmFsbHkge3NldExvYWRpbmcoZmFsc2UpO1xuICAgICAgc2V0U2VudCh0cnVlKTtcbiAgICB9XG4gIH07XG5cbiAgcmV0dXJuIChcbiAgICA8QXV0aExheW91dCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0ZvcmdvdFBhc3N3b3JkOjI5OjRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIlxuICAgIGljb249e01haWx9XG4gICAgdGl0bGU9XCJNb3QgZGUgcGFzc2Ugb3VibGnDqVwiXG4gICAgc3VidGl0bGU9XCJOb3VzIHZvdXMgZW52ZXJyb25zIHVuIGxpZW4gcG91ciBsZSByw6lpbml0aWFsaXNlclwiXG4gICAgZm9vdGVyPXtcbiAgICA8TGluayBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0ZvcmdvdFBhc3N3b3JkOjM0OjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgdG89XCIvbG9naW5cIiBjbGFzc05hbWU9XCJ0ZXh0LXByaW1hcnkgZm9udC1tZWRpdW0gaG92ZXI6dW5kZXJsaW5lXCI+XG4gICAgICAgICAgPEFycm93TGVmdCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0ZvcmdvdFBhc3N3b3JkOjM1OjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInctMyBoLTMgaW5saW5lIG1yLTFcIiAvPlJldG91ciDDoCBsYSBjb25uZXhpb25cbiAgICAgICAgPC9MaW5rPlxuICAgIH0+XG4gICAgICBcbiAgICAgIHtzZW50ID9cbiAgICAgIDxwIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvRm9yZ290UGFzc3dvcmQ6NDA6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ0ZXh0LXNtIHRleHQtZm9yZWdyb3VuZCB0ZXh0LWNlbnRlclwiPlxuICAgICAgICAgIFNpIHVuIGNvbXB0ZSBleGlzdGUgYXZlYyBjZXR0ZSBhZHJlc3NlIGUtbWFpbCwgdm91cyByZWNldnJleiB1biBsaWVuIGRlIHLDqWluaXRpYWxpc2F0aW9uIHNvdXMgcGV1LlxuICAgICAgICA8L3A+IDpcblxuICAgICAgPGZvcm0gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Gb3Jnb3RQYXNzd29yZDo0NDo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgb25TdWJtaXQ9e2hhbmRsZVN1Ym1pdH0gY2xhc3NOYW1lPVwic3BhY2UteS00XCI+XG4gICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0ZvcmdvdFBhc3N3b3JkOjQ1OjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwic3BhY2UteS0yXCI+XG4gICAgICAgICAgICA8TGFiZWwgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Gb3Jnb3RQYXNzd29yZDo0NjoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBodG1sRm9yPVwiZW1haWxcIj5BZHJlc3NlIGUtbWFpbDwvTGFiZWw+XG4gICAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvRm9yZ290UGFzc3dvcmQ6NDc6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJyZWxhdGl2ZVwiPlxuICAgICAgICAgICAgICA8TWFpbCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0ZvcmdvdFBhc3N3b3JkOjQ4OjE0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cImFic29sdXRlIGxlZnQtMyB0b3AtMS8yIC10cmFuc2xhdGUteS0xLzIgdy00IGgtNCB0ZXh0LW11dGVkLWZvcmVncm91bmRcIiBhcmlhLWhpZGRlbj1cInRydWVcIiAvPlxuICAgICAgICAgICAgICA8SW5wdXQgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Gb3Jnb3RQYXNzd29yZDo0OToxNFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG4gICAgICAgICAgICBpZD1cImVtYWlsXCJcbiAgICAgICAgICAgIHR5cGU9XCJlbWFpbFwiXG4gICAgICAgICAgICBhdXRvQ29tcGxldGU9XCJlbWFpbFwiXG4gICAgICAgICAgICBhdXRvRm9jdXNcbiAgICAgICAgICAgIHBsYWNlaG9sZGVyPVwieW91QGV4YW1wbGUuY29tXCJcbiAgICAgICAgICAgIHZhbHVlPXtlbWFpbH1cbiAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gc2V0RW1haWwoZS50YXJnZXQudmFsdWUpfVxuICAgICAgICAgICAgY2xhc3NOYW1lPVwicGwtMTAgaC0xMlwiXG4gICAgICAgICAgICByZXF1aXJlZCAvPlxuICAgICAgICAgICAgXG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8QnV0dG9uIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvRm9yZ290UGFzc3dvcmQ6NjI6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiB0eXBlPVwic3VibWl0XCIgY2xhc3NOYW1lPVwidy1mdWxsIGgtMTIgZm9udC1tZWRpdW1cIiBkaXNhYmxlZD17bG9hZGluZ30+XG4gICAgICAgICAgICB7bG9hZGluZyA/XG4gICAgICAgICAgPD5cbiAgICAgICAgICAgICAgICA8TG9hZGVyMiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0ZvcmdvdFBhc3N3b3JkOjY1OjE2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInctNCBoLTQgbXItMiBhbmltYXRlLXNwaW5cIiAvPlxuICAgICAgICAgICAgICAgIEVudm9pLi4uXG4gICAgICAgICAgICAgIDwvPiA6XG5cbiAgICAgICAgICBcIkVudm95ZXIgbGUgbGllblwiXG4gICAgICAgICAgfVxuICAgICAgICAgIDwvQnV0dG9uPlxuICAgICAgICA8L2Zvcm0+XG4gICAgICB9XG4gICAgPC9BdXRoTGF5b3V0Pik7XG5cbn0iXSwiZmlsZSI6Ii9hcHAvc3JjL3BhZ2VzL0ZvcmdvdFBhc3N3b3JkLmpzeCJ9