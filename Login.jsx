import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/pages/Login.jsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=d6934225"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("/app/src/pages/Login.jsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
var _s = $RefreshSig$();
import __vite__cjsImport3_react from "/node_modules/.vite/deps/react.js?v=d6934225"; const React = __vite__cjsImport3_react.__esModule ? __vite__cjsImport3_react.default : __vite__cjsImport3_react; const useState = __vite__cjsImport3_react["useState"];
import { Link } from "/node_modules/.vite/deps/react-router-dom.js?v=d94cee0e";
import { base44 } from "/src/api/base44Client.js";
import { Button } from "/src/components/ui/button.jsx";
import { Input } from "/src/components/ui/input.jsx";
import { Label } from "/src/components/ui/label.jsx";
import { LogIn, Mail, Lock, Loader2 } from "/node_modules/.vite/deps/lucide-react.js?v=56e2d6cc";
import AuthLayout from "/src/components/AuthLayout.jsx";
import GoogleIcon from "/src/components/GoogleIcon.jsx";
export default function Login() {
  _s();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await base44.auth.loginViaEmailPassword(email, password);
      window.location.href = "/";
    } catch (err) {
      setError(err.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };
  const handleGoogle = () => {
    base44.auth.loginWithProvider("google", "/");
  };
  return /* @__PURE__ */ jsxDEV(
    AuthLayout,
    {
      "data-source-location": "pages/Login:36:4",
      "data-dynamic-content": "true",
      icon: LogIn,
      title: "Bon retour",
      subtitle: "Connectez-vous à votre compte",
      footer: /* @__PURE__ */ jsxDEV(Fragment, { children: [
        "Pas encore de compte ?",
        " ",
        /* @__PURE__ */ jsxDEV(Link, { "data-source-location": "pages/Login:43:10", "data-dynamic-content": "false", to: "/register", className: "text-primary font-medium hover:underline", children: "Créer un compte" }, void 0, false, {
          fileName: "/app/src/pages/Login.jsx",
          lineNumber: 62,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/pages/Login.jsx",
        lineNumber: 60,
        columnNumber: 5
      }, this),
      children: [
        /* @__PURE__ */ jsxDEV(
          Button,
          {
            "data-source-location": "pages/Login:49:6",
            "data-dynamic-content": "true",
            variant: "outline",
            className: "w-full h-12 text-sm font-medium mb-6",
            onClick: handleGoogle,
            children: [
              /* @__PURE__ */ jsxDEV(GoogleIcon, { "data-source-location": "pages/Login:54:8", "data-dynamic-content": "false", className: "w-5 h-5 mr-2" }, void 0, false, {
                fileName: "/app/src/pages/Login.jsx",
                lineNumber: 73,
                columnNumber: 9
              }, this),
              "Continuer avec Google"
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/src/pages/Login.jsx",
            lineNumber: 68,
            columnNumber: 7
          },
          this
        ),
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Login:58:6", "data-dynamic-content": "false", className: "relative mb-6", children: [
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Login:59:8", "data-dynamic-content": "false", className: "absolute inset-0 flex items-center", children: /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Login:60:10", "data-dynamic-content": "false", className: "w-full border-t border-border" }, void 0, false, {
            fileName: "/app/src/pages/Login.jsx",
            lineNumber: 79,
            columnNumber: 11
          }, this) }, void 0, false, {
            fileName: "/app/src/pages/Login.jsx",
            lineNumber: 78,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Login:62:8", "data-dynamic-content": "false", className: "relative flex justify-center text-xs uppercase", children: /* @__PURE__ */ jsxDEV("span", { "data-source-location": "pages/Login:63:10", "data-dynamic-content": "false", className: "bg-card px-3 text-muted-foreground", children: "ou" }, void 0, false, {
            fileName: "/app/src/pages/Login.jsx",
            lineNumber: 82,
            columnNumber: 11
          }, this) }, void 0, false, {
            fileName: "/app/src/pages/Login.jsx",
            lineNumber: 81,
            columnNumber: 9
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/pages/Login.jsx",
          lineNumber: 77,
          columnNumber: 7
        }, this),
        error && /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Login:68:8", "data-dynamic-content": "true", className: "mb-4 p-3 rounded-lg bg-destructive/10 text-destructive text-sm", "data-collection-item-field": "error", children: error }, void 0, false, {
          fileName: "/app/src/pages/Login.jsx",
          lineNumber: 87,
          columnNumber: 7
        }, this),
        /* @__PURE__ */ jsxDEV("form", { "data-source-location": "pages/Login:73:6", "data-dynamic-content": "true", onSubmit: handleSubmit, className: "space-y-4", children: [
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Login:74:8", "data-dynamic-content": "true", className: "space-y-2", children: [
            /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "pages/Login:75:10", "data-dynamic-content": "false", htmlFor: "email", children: "E-mail" }, void 0, false, {
              fileName: "/app/src/pages/Login.jsx",
              lineNumber: 94,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Login:76:10", "data-dynamic-content": "true", className: "relative", children: [
              /* @__PURE__ */ jsxDEV(Mail, { "data-source-location": "pages/Login:77:12", "data-dynamic-content": "false", className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/src/pages/Login.jsx",
                lineNumber: 96,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV(
                Input,
                {
                  "data-source-location": "pages/Login:78:12",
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
                  fileName: "/app/src/pages/Login.jsx",
                  lineNumber: 97,
                  columnNumber: 13
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/src/pages/Login.jsx",
              lineNumber: 95,
              columnNumber: 11
            }, this)
          ] }, void 0, true, {
            fileName: "/app/src/pages/Login.jsx",
            lineNumber: 93,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Login:91:8", "data-dynamic-content": "true", className: "space-y-2", children: [
            /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Login:92:10", "data-dynamic-content": "false", className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "pages/Login:93:12", "data-dynamic-content": "false", htmlFor: "password", children: "Mot de passe" }, void 0, false, {
                fileName: "/app/src/pages/Login.jsx",
                lineNumber: 112,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV(Link, { "data-source-location": "pages/Login:94:12", "data-dynamic-content": "false", to: "/forgot-password", className: "text-xs text-primary hover:underline", children: "Mot de passe oublié ?" }, void 0, false, {
                fileName: "/app/src/pages/Login.jsx",
                lineNumber: 113,
                columnNumber: 13
              }, this)
            ] }, void 0, true, {
              fileName: "/app/src/pages/Login.jsx",
              lineNumber: 111,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Login:98:10", "data-dynamic-content": "true", className: "relative", children: [
              /* @__PURE__ */ jsxDEV(Lock, { "data-source-location": "pages/Login:99:12", "data-dynamic-content": "false", className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/src/pages/Login.jsx",
                lineNumber: 118,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV(
                Input,
                {
                  "data-source-location": "pages/Login:100:12",
                  "data-dynamic-content": "true",
                  id: "password",
                  type: "password",
                  autoComplete: "current-password",
                  placeholder: "••••••••",
                  value: password,
                  onChange: (e) => setPassword(e.target.value),
                  className: "pl-10 h-12",
                  required: true
                },
                void 0,
                false,
                {
                  fileName: "/app/src/pages/Login.jsx",
                  lineNumber: 119,
                  columnNumber: 13
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/src/pages/Login.jsx",
              lineNumber: 117,
              columnNumber: 11
            }, this)
          ] }, void 0, true, {
            fileName: "/app/src/pages/Login.jsx",
            lineNumber: 110,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV(Button, { "data-source-location": "pages/Login:112:8", "data-dynamic-content": "true", type: "submit", className: "w-full h-12 font-medium", disabled: loading, children: loading ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
            /* @__PURE__ */ jsxDEV(Loader2, { "data-source-location": "pages/Login:115:14", "data-dynamic-content": "false", className: "w-4 h-4 mr-2 animate-spin" }, void 0, false, {
              fileName: "/app/src/pages/Login.jsx",
              lineNumber: 134,
              columnNumber: 15
            }, this),
            "Connexion..."
          ] }, void 0, true, {
            fileName: "/app/src/pages/Login.jsx",
            lineNumber: 133,
            columnNumber: 11
          }, this) : "Se connecter" }, void 0, false, {
            fileName: "/app/src/pages/Login.jsx",
            lineNumber: 131,
            columnNumber: 9
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/pages/Login.jsx",
          lineNumber: 92,
          columnNumber: 7
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/src/pages/Login.jsx",
      lineNumber: 55,
      columnNumber: 5
    },
    this
  );
}
_s(Login, "yCbXNlOJJPJVRLyAaaIx7/HBJhw=");
_c = Login;
var _c;
$RefreshReg$(_c, "Login");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/app/src/pages/Login.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/app/src/pages/Login.jsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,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QkFBcUIsU0FBUSxXQUFVLCtCQUExRjtBQUFBO0FBQUE7QUFBQTtBQUFBLG1CQUFxSDtBQUFBO0FBQUEsZUFEekg7QUFBQTtBQUFBO0FBQUE7QUFBQSxpQkFHRSxJQUVGLGtCQVBGO0FBQUE7QUFBQTtBQUFBO0FBQUEsaUJBU0E7QUFBQSxhQWhERjtBQUFBO0FBQUE7QUFBQTtBQUFBLGVBaURBO0FBQUE7QUFBQTtBQUFBLElBdEZGO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxFQXVGQTtBQUVKO0FBQUNQLEdBbEh1QkQsT0FBSztBQUFBLEtBQUxBO0FBQUssSUFBQXdCO0FBQUEsYUFBQUEsSUFBQSIsIm5hbWVzIjpbIlJlYWN0IiwidXNlU3RhdGUiLCJMaW5rIiwiYmFzZTQ0IiwiQnV0dG9uIiwiSW5wdXQiLCJMYWJlbCIsIkxvZ0luIiwiTWFpbCIsIkxvY2siLCJMb2FkZXIyIiwiQXV0aExheW91dCIsIkdvb2dsZUljb24iLCJMb2dpbiIsIl9zIiwiZW1haWwiLCJzZXRFbWFpbCIsInBhc3N3b3JkIiwic2V0UGFzc3dvcmQiLCJlcnJvciIsInNldEVycm9yIiwibG9hZGluZyIsInNldExvYWRpbmciLCJoYW5kbGVTdWJtaXQiLCJlIiwicHJldmVudERlZmF1bHQiLCJhdXRoIiwibG9naW5WaWFFbWFpbFBhc3N3b3JkIiwid2luZG93IiwibG9jYXRpb24iLCJocmVmIiwiZXJyIiwibWVzc2FnZSIsImhhbmRsZUdvb2dsZSIsImxvZ2luV2l0aFByb3ZpZGVyIiwidGFyZ2V0IiwidmFsdWUiLCJfYyJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlcyI6WyJMb2dpbi5qc3giXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFJlYWN0LCB7IHVzZVN0YXRlIH0gZnJvbSBcInJlYWN0XCI7XG5pbXBvcnQgeyBMaW5rIH0gZnJvbSBcInJlYWN0LXJvdXRlci1kb21cIjtcbmltcG9ydCB7IGJhc2U0NCB9IGZyb20gXCJAL2FwaS9iYXNlNDRDbGllbnRcIjtcbmltcG9ydCB7IEJ1dHRvbiB9IGZyb20gXCJAL2NvbXBvbmVudHMvdWkvYnV0dG9uXCI7XG5pbXBvcnQgeyBJbnB1dCB9IGZyb20gXCJAL2NvbXBvbmVudHMvdWkvaW5wdXRcIjtcbmltcG9ydCB7IExhYmVsIH0gZnJvbSBcIkAvY29tcG9uZW50cy91aS9sYWJlbFwiO1xuaW1wb3J0IHsgTG9nSW4sIE1haWwsIExvY2ssIExvYWRlcjIgfSBmcm9tIFwibHVjaWRlLXJlYWN0XCI7XG5pbXBvcnQgQXV0aExheW91dCBmcm9tIFwiQC9jb21wb25lbnRzL0F1dGhMYXlvdXRcIjtcbmltcG9ydCBHb29nbGVJY29uIGZyb20gXCJAL2NvbXBvbmVudHMvR29vZ2xlSWNvblwiO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBMb2dpbigpIHtcbiAgY29uc3QgW2VtYWlsLCBzZXRFbWFpbF0gPSB1c2VTdGF0ZShcIlwiKTtcbiAgY29uc3QgW3Bhc3N3b3JkLCBzZXRQYXNzd29yZF0gPSB1c2VTdGF0ZShcIlwiKTtcbiAgY29uc3QgW2Vycm9yLCBzZXRFcnJvcl0gPSB1c2VTdGF0ZShcIlwiKTtcbiAgY29uc3QgW2xvYWRpbmcsIHNldExvYWRpbmddID0gdXNlU3RhdGUoZmFsc2UpO1xuXG4gIGNvbnN0IGhhbmRsZVN1Ym1pdCA9IGFzeW5jIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIHNldEVycm9yKFwiXCIpO1xuICAgIHNldExvYWRpbmcodHJ1ZSk7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGJhc2U0NC5hdXRoLmxvZ2luVmlhRW1haWxQYXNzd29yZChlbWFpbCwgcGFzc3dvcmQpO1xuICAgICAgd2luZG93LmxvY2F0aW9uLmhyZWYgPSBcIi9cIjtcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIHNldEVycm9yKGVyci5tZXNzYWdlIHx8IFwiSW52YWxpZCBlbWFpbCBvciBwYXNzd29yZFwiKTtcbiAgICB9IGZpbmFsbHkge1xuICAgICAgc2V0TG9hZGluZyhmYWxzZSk7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGhhbmRsZUdvb2dsZSA9ICgpID0+IHtcbiAgICBiYXNlNDQuYXV0aC5sb2dpbldpdGhQcm92aWRlcihcImdvb2dsZVwiLCBcIi9cIik7XG4gIH07XG5cbiAgcmV0dXJuIChcbiAgICA8QXV0aExheW91dCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0xvZ2luOjM2OjRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIlxuICAgIGljb249e0xvZ0lufVxuICAgIHRpdGxlPVwiQm9uIHJldG91clwiXG4gICAgc3VidGl0bGU9XCJDb25uZWN0ZXotdm91cyDDoCB2b3RyZSBjb21wdGVcIlxuICAgIGZvb3Rlcj17XG4gICAgPD5cbiAgICAgICAgICBQYXMgZW5jb3JlIGRlIGNvbXB0ZSA/e1wiIFwifVxuICAgICAgICAgIDxMaW5rIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvTG9naW46NDM6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgdG89XCIvcmVnaXN0ZXJcIiBjbGFzc05hbWU9XCJ0ZXh0LXByaW1hcnkgZm9udC1tZWRpdW0gaG92ZXI6dW5kZXJsaW5lXCI+XG4gICAgICAgICAgICBDcsOpZXIgdW4gY29tcHRlXG4gICAgICAgICAgPC9MaW5rPlxuICAgICAgICA8Lz5cbiAgICB9PlxuICAgICAgXG4gICAgICA8QnV0dG9uIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvTG9naW46NDk6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG4gICAgICB2YXJpYW50PVwib3V0bGluZVwiXG4gICAgICBjbGFzc05hbWU9XCJ3LWZ1bGwgaC0xMiB0ZXh0LXNtIGZvbnQtbWVkaXVtIG1iLTZcIlxuICAgICAgb25DbGljaz17aGFuZGxlR29vZ2xlfT5cbiAgICAgICAgXG4gICAgICAgIDxHb29nbGVJY29uIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvTG9naW46NTQ6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ3LTUgaC01IG1yLTJcIiAvPlxuICAgICAgICBDb250aW51ZXIgYXZlYyBHb29nbGVcbiAgICAgIDwvQnV0dG9uPlxuXG4gICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvTG9naW46NTg6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJyZWxhdGl2ZSBtYi02XCI+XG4gICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Mb2dpbjo1OTo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cImFic29sdXRlIGluc2V0LTAgZmxleCBpdGVtcy1jZW50ZXJcIj5cbiAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvTG9naW46NjA6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidy1mdWxsIGJvcmRlci10IGJvcmRlci1ib3JkZXJcIiAvPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0xvZ2luOjYyOjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwicmVsYXRpdmUgZmxleCBqdXN0aWZ5LWNlbnRlciB0ZXh0LXhzIHVwcGVyY2FzZVwiPlxuICAgICAgICAgIDxzcGFuIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvTG9naW46NjM6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwiYmctY2FyZCBweC0zIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPm91PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICB7ZXJyb3IgJiZcbiAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Mb2dpbjo2ODo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwibWItNCBwLTMgcm91bmRlZC1sZyBiZy1kZXN0cnVjdGl2ZS8xMCB0ZXh0LWRlc3RydWN0aXZlIHRleHQtc21cIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1maWVsZD1cImVycm9yXCI+XG4gICAgICAgICAge2Vycm9yfVxuICAgICAgICA8L2Rpdj5cbiAgICAgIH1cblxuICAgICAgPGZvcm0gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Mb2dpbjo3Mzo2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgb25TdWJtaXQ9e2hhbmRsZVN1Ym1pdH0gY2xhc3NOYW1lPVwic3BhY2UteS00XCI+XG4gICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Mb2dpbjo3NDo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwic3BhY2UteS0yXCI+XG4gICAgICAgICAgPExhYmVsIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvTG9naW46NzU6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgaHRtbEZvcj1cImVtYWlsXCI+RS1tYWlsPC9MYWJlbD5cbiAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvTG9naW46NzY6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJyZWxhdGl2ZVwiPlxuICAgICAgICAgICAgPE1haWwgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Mb2dpbjo3NzoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJhYnNvbHV0ZSBsZWZ0LTMgdG9wLTEvMiAtdHJhbnNsYXRlLXktMS8yIHctNCBoLTQgdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCIgLz5cbiAgICAgICAgICAgIDxJbnB1dCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0xvZ2luOjc4OjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCJcbiAgICAgICAgICAgIGlkPVwiZW1haWxcIlxuICAgICAgICAgICAgdHlwZT1cImVtYWlsXCJcbiAgICAgICAgICAgIGF1dG9Db21wbGV0ZT1cImVtYWlsXCJcbiAgICAgICAgICAgIGF1dG9Gb2N1c1xuICAgICAgICAgICAgcGxhY2Vob2xkZXI9XCJ5b3VAZXhhbXBsZS5jb21cIlxuICAgICAgICAgICAgdmFsdWU9e2VtYWlsfVxuICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiBzZXRFbWFpbChlLnRhcmdldC52YWx1ZSl9XG4gICAgICAgICAgICBjbGFzc05hbWU9XCJwbC0xMCBoLTEyXCJcbiAgICAgICAgICAgIHJlcXVpcmVkIC8+XG4gICAgICAgICAgICBcbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Mb2dpbjo5MTo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwic3BhY2UteS0yXCI+XG4gICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0xvZ2luOjkyOjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cImZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlblwiPlxuICAgICAgICAgICAgPExhYmVsIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvTG9naW46OTM6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgaHRtbEZvcj1cInBhc3N3b3JkXCI+TW90IGRlIHBhc3NlPC9MYWJlbD5cbiAgICAgICAgICAgIDxMaW5rIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvTG9naW46OTQ6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgdG89XCIvZm9yZ290LXBhc3N3b3JkXCIgY2xhc3NOYW1lPVwidGV4dC14cyB0ZXh0LXByaW1hcnkgaG92ZXI6dW5kZXJsaW5lXCI+XG4gICAgICAgICAgICAgIE1vdCBkZSBwYXNzZSBvdWJsacOpID9cbiAgICAgICAgICAgIDwvTGluaz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvTG9naW46OTg6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJyZWxhdGl2ZVwiPlxuICAgICAgICAgICAgPExvY2sgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9Mb2dpbjo5OToxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJhYnNvbHV0ZSBsZWZ0LTMgdG9wLTEvMiAtdHJhbnNsYXRlLXktMS8yIHctNCBoLTQgdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCIgLz5cbiAgICAgICAgICAgIDxJbnB1dCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL0xvZ2luOjEwMDoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG4gICAgICAgICAgICBpZD1cInBhc3N3b3JkXCJcbiAgICAgICAgICAgIHR5cGU9XCJwYXNzd29yZFwiXG4gICAgICAgICAgICBhdXRvQ29tcGxldGU9XCJjdXJyZW50LXBhc3N3b3JkXCJcbiAgICAgICAgICAgIHBsYWNlaG9sZGVyPVwi4oCi4oCi4oCi4oCi4oCi4oCi4oCi4oCiXCJcbiAgICAgICAgICAgIHZhbHVlPXtwYXNzd29yZH1cbiAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gc2V0UGFzc3dvcmQoZS50YXJnZXQudmFsdWUpfVxuICAgICAgICAgICAgY2xhc3NOYW1lPVwicGwtMTAgaC0xMlwiXG4gICAgICAgICAgICByZXF1aXJlZCAvPlxuICAgICAgICAgICAgXG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8QnV0dG9uIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvTG9naW46MTEyOjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiB0eXBlPVwic3VibWl0XCIgY2xhc3NOYW1lPVwidy1mdWxsIGgtMTIgZm9udC1tZWRpdW1cIiBkaXNhYmxlZD17bG9hZGluZ30+XG4gICAgICAgICAge2xvYWRpbmcgP1xuICAgICAgICAgIDw+XG4gICAgICAgICAgICAgIDxMb2FkZXIyIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvTG9naW46MTE1OjE0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInctNCBoLTQgbXItMiBhbmltYXRlLXNwaW5cIiAvPlxuICAgICAgICAgICAgICBDb25uZXhpb24uLi5cbiAgICAgICAgICAgIDwvPiA6XG5cbiAgICAgICAgICBcIlNlIGNvbm5lY3RlclwiXG4gICAgICAgICAgfVxuICAgICAgICA8L0J1dHRvbj5cbiAgICAgIDwvZm9ybT5cbiAgICA8L0F1dGhMYXlvdXQ+KTtcblxufSJdLCJmaWxlIjoiL2FwcC9zcmMvcGFnZXMvTG9naW4uanN4In0=