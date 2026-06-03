import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/pages/Register.jsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=d6934225"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("/app/src/pages/Register.jsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
var _s = $RefreshSig$();
import __vite__cjsImport3_react from "/node_modules/.vite/deps/react.js?v=d6934225"; const React = __vite__cjsImport3_react.__esModule ? __vite__cjsImport3_react.default : __vite__cjsImport3_react; const useState = __vite__cjsImport3_react["useState"];
import { Link } from "/node_modules/.vite/deps/react-router-dom.js?v=d94cee0e";
import { base44 } from "/src/api/base44Client.js";
import { Button } from "/src/components/ui/button.jsx";
import { Input } from "/src/components/ui/input.jsx";
import { Label } from "/src/components/ui/label.jsx";
import { UserPlus, Mail, Lock, Loader2 } from "/node_modules/.vite/deps/lucide-react.js?v=56e2d6cc";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "/src/components/ui/input-otp.jsx";
import AuthLayout from "/src/components/AuthLayout.jsx";
import GoogleIcon from "/src/components/GoogleIcon.jsx";
import { toast } from "/src/components/ui/use-toast.jsx";
export default function Register() {
  _s();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }
    setLoading(true);
    try {
      await base44.auth.register({ email, password });
      setShowOtp(true);
    } catch (err) {
      setError(err.message || "Échec de l'inscription");
    } finally {
      setLoading(false);
    }
  };
  const handleVerify = async () => {
    setError("");
    setLoading(true);
    try {
      const result = await base44.auth.verifyOtp({ email, otpCode });
      if (result?.access_token) {
        base44.auth.setToken(result.access_token);
      }
      window.location.href = "/";
    } catch (err) {
      setError(err.message || "Code de vérification invalide");
    } finally {
      setLoading(false);
    }
  };
  const handleResend = async () => {
    setError("");
    try {
      await base44.auth.resendOtp(email);
      toast({
        title: "Code envoyé",
        description: "Vérifiez votre e-mail pour le nouveau code."
      });
    } catch (err) {
      setError(err.message || "Échec de l'envoi du code");
    }
  };
  const handleGoogle = () => {
    base44.auth.loginWithProvider("google", "/");
  };
  if (showOtp) {
    return /* @__PURE__ */ jsxDEV(
      AuthLayout,
      {
        "data-source-location": "pages/Register:75:6",
        "data-dynamic-content": "true",
        icon: Mail,
        title: "Vérifiez votre e-mail",
        subtitle: `Un code a été envoyé à ${email}`,
        children: [
          error && /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Register:81:10", "data-dynamic-content": "true", className: "mb-4 p-3 rounded-lg bg-destructive/10 text-destructive text-sm", "data-collection-item-field": "error", children: error }, void 0, false, {
            fileName: "/app/src/pages/Register.jsx",
            lineNumber: 100,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Register:85:8", "data-dynamic-content": "true", className: "flex justify-center mb-6", children: /* @__PURE__ */ jsxDEV(
            InputOTP,
            {
              "data-source-location": "pages/Register:86:10",
              "data-dynamic-content": "true",
              maxLength: 6,
              value: otpCode,
              onChange: setOtpCode,
              autoFocus: true,
              autoComplete: "one-time-code",
              children: /* @__PURE__ */ jsxDEV(InputOTPGroup, { "data-source-location": "pages/Register:93:12", "data-dynamic-content": "false", children: [
                /* @__PURE__ */ jsxDEV(InputOTPSlot, { "data-source-location": "pages/Register:94:14", "data-dynamic-content": "false", index: 0 }, void 0, false, {
                  fileName: "/app/src/pages/Register.jsx",
                  lineNumber: 113,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV(InputOTPSlot, { "data-source-location": "pages/Register:95:14", "data-dynamic-content": "false", index: 1 }, void 0, false, {
                  fileName: "/app/src/pages/Register.jsx",
                  lineNumber: 114,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV(InputOTPSlot, { "data-source-location": "pages/Register:96:14", "data-dynamic-content": "false", index: 2 }, void 0, false, {
                  fileName: "/app/src/pages/Register.jsx",
                  lineNumber: 115,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV(InputOTPSlot, { "data-source-location": "pages/Register:97:14", "data-dynamic-content": "false", index: 3 }, void 0, false, {
                  fileName: "/app/src/pages/Register.jsx",
                  lineNumber: 116,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV(InputOTPSlot, { "data-source-location": "pages/Register:98:14", "data-dynamic-content": "false", index: 4 }, void 0, false, {
                  fileName: "/app/src/pages/Register.jsx",
                  lineNumber: 117,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV(InputOTPSlot, { "data-source-location": "pages/Register:99:14", "data-dynamic-content": "false", index: 5 }, void 0, false, {
                  fileName: "/app/src/pages/Register.jsx",
                  lineNumber: 118,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/src/pages/Register.jsx",
                lineNumber: 112,
                columnNumber: 13
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/src/pages/Register.jsx",
              lineNumber: 105,
              columnNumber: 11
            },
            this
          ) }, void 0, false, {
            fileName: "/app/src/pages/Register.jsx",
            lineNumber: 104,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV(
            Button,
            {
              "data-source-location": "pages/Register:103:8",
              "data-dynamic-content": "true",
              className: "w-full h-12 font-medium",
              onClick: handleVerify,
              disabled: loading || otpCode.length < 6,
              children: loading ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
                /* @__PURE__ */ jsxDEV(Loader2, { "data-source-location": "pages/Register:110:14", "data-dynamic-content": "false", className: "w-4 h-4 mr-2 animate-spin" }, void 0, false, {
                  fileName: "/app/src/pages/Register.jsx",
                  lineNumber: 129,
                  columnNumber: 15
                }, this),
                "Vérification..."
              ] }, void 0, true, {
                fileName: "/app/src/pages/Register.jsx",
                lineNumber: 128,
                columnNumber: 11
              }, this) : "Vérifier"
            },
            void 0,
            false,
            {
              fileName: "/app/src/pages/Register.jsx",
              lineNumber: 122,
              columnNumber: 9
            },
            this
          ),
          /* @__PURE__ */ jsxDEV("p", { "data-source-location": "pages/Register:117:8", "data-dynamic-content": "true", className: "text-center text-sm text-muted-foreground mt-4", children: [
            "Vous n'avez pas reçu le code ?",
            " ",
            /* @__PURE__ */ jsxDEV("button", { "data-source-location": "pages/Register:119:10", "data-dynamic-content": "true", onClick: handleResend, className: "text-primary font-medium hover:underline", children: "Renvoyer" }, void 0, false, {
              fileName: "/app/src/pages/Register.jsx",
              lineNumber: 138,
              columnNumber: 11
            }, this)
          ] }, void 0, true, {
            fileName: "/app/src/pages/Register.jsx",
            lineNumber: 136,
            columnNumber: 9
          }, this)
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/src/pages/Register.jsx",
        lineNumber: 94,
        columnNumber: 7
      },
      this
    );
  }
  return /* @__PURE__ */ jsxDEV(
    AuthLayout,
    {
      "data-source-location": "pages/Register:128:4",
      "data-dynamic-content": "true",
      icon: UserPlus,
      title: "Créer un compte",
      subtitle: "Inscrivez-vous pour commencer",
      footer: /* @__PURE__ */ jsxDEV(Fragment, { children: [
        "Déjà un compte ?",
        " ",
        /* @__PURE__ */ jsxDEV(Link, { "data-source-location": "pages/Register:135:10", "data-dynamic-content": "false", to: "/login", className: "text-primary font-medium hover:underline", children: "Se connecter" }, void 0, false, {
          fileName: "/app/src/pages/Register.jsx",
          lineNumber: 154,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/pages/Register.jsx",
        lineNumber: 152,
        columnNumber: 5
      }, this),
      children: [
        /* @__PURE__ */ jsxDEV(
          Button,
          {
            "data-source-location": "pages/Register:141:6",
            "data-dynamic-content": "true",
            variant: "outline",
            className: "w-full h-12 text-sm font-medium mb-6",
            onClick: handleGoogle,
            children: [
              /* @__PURE__ */ jsxDEV(GoogleIcon, { "data-source-location": "pages/Register:146:8", "data-dynamic-content": "false", className: "w-5 h-5 mr-2" }, void 0, false, {
                fileName: "/app/src/pages/Register.jsx",
                lineNumber: 165,
                columnNumber: 9
              }, this),
              "Continuer avec Google"
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/src/pages/Register.jsx",
            lineNumber: 160,
            columnNumber: 7
          },
          this
        ),
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Register:150:6", "data-dynamic-content": "false", className: "relative mb-6", children: [
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Register:151:8", "data-dynamic-content": "false", className: "absolute inset-0 flex items-center", children: /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Register:152:10", "data-dynamic-content": "false", className: "w-full border-t border-border" }, void 0, false, {
            fileName: "/app/src/pages/Register.jsx",
            lineNumber: 171,
            columnNumber: 11
          }, this) }, void 0, false, {
            fileName: "/app/src/pages/Register.jsx",
            lineNumber: 170,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Register:154:8", "data-dynamic-content": "false", className: "relative flex justify-center text-xs uppercase", children: /* @__PURE__ */ jsxDEV("span", { "data-source-location": "pages/Register:155:10", "data-dynamic-content": "false", className: "bg-card px-3 text-muted-foreground", children: "ou" }, void 0, false, {
            fileName: "/app/src/pages/Register.jsx",
            lineNumber: 174,
            columnNumber: 11
          }, this) }, void 0, false, {
            fileName: "/app/src/pages/Register.jsx",
            lineNumber: 173,
            columnNumber: 9
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/pages/Register.jsx",
          lineNumber: 169,
          columnNumber: 7
        }, this),
        error && /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Register:160:8", "data-dynamic-content": "true", className: "mb-4 p-3 rounded-lg bg-destructive/10 text-destructive text-sm", "data-collection-item-field": "error", children: error }, void 0, false, {
          fileName: "/app/src/pages/Register.jsx",
          lineNumber: 179,
          columnNumber: 7
        }, this),
        /* @__PURE__ */ jsxDEV("form", { "data-source-location": "pages/Register:165:6", "data-dynamic-content": "true", onSubmit: handleSubmit, className: "space-y-4", children: [
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Register:166:8", "data-dynamic-content": "true", className: "space-y-2", children: [
            /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "pages/Register:167:10", "data-dynamic-content": "false", htmlFor: "email", children: "E-mail" }, void 0, false, {
              fileName: "/app/src/pages/Register.jsx",
              lineNumber: 186,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Register:168:10", "data-dynamic-content": "true", className: "relative", children: [
              /* @__PURE__ */ jsxDEV(Mail, { "data-source-location": "pages/Register:169:12", "data-dynamic-content": "false", className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/src/pages/Register.jsx",
                lineNumber: 188,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV(
                Input,
                {
                  "data-source-location": "pages/Register:170:12",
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
                  fileName: "/app/src/pages/Register.jsx",
                  lineNumber: 189,
                  columnNumber: 13
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/src/pages/Register.jsx",
              lineNumber: 187,
              columnNumber: 11
            }, this)
          ] }, void 0, true, {
            fileName: "/app/src/pages/Register.jsx",
            lineNumber: 185,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Register:183:8", "data-dynamic-content": "true", className: "space-y-2", children: [
            /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "pages/Register:184:10", "data-dynamic-content": "false", htmlFor: "password", children: "Mot de passe" }, void 0, false, {
              fileName: "/app/src/pages/Register.jsx",
              lineNumber: 203,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Register:185:10", "data-dynamic-content": "true", className: "relative", children: [
              /* @__PURE__ */ jsxDEV(Lock, { "data-source-location": "pages/Register:186:12", "data-dynamic-content": "false", className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/src/pages/Register.jsx",
                lineNumber: 205,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV(
                Input,
                {
                  "data-source-location": "pages/Register:187:12",
                  "data-dynamic-content": "true",
                  id: "password",
                  type: "password",
                  autoComplete: "new-password",
                  placeholder: "••••••••",
                  value: password,
                  onChange: (e) => setPassword(e.target.value),
                  className: "pl-10 h-12",
                  required: true
                },
                void 0,
                false,
                {
                  fileName: "/app/src/pages/Register.jsx",
                  lineNumber: 206,
                  columnNumber: 13
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/src/pages/Register.jsx",
              lineNumber: 204,
              columnNumber: 11
            }, this)
          ] }, void 0, true, {
            fileName: "/app/src/pages/Register.jsx",
            lineNumber: 202,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Register:199:8", "data-dynamic-content": "true", className: "space-y-2", children: [
            /* @__PURE__ */ jsxDEV(Label, { "data-source-location": "pages/Register:200:10", "data-dynamic-content": "false", htmlFor: "confirm", children: "Confirmer le mot de passe" }, void 0, false, {
              fileName: "/app/src/pages/Register.jsx",
              lineNumber: 219,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("div", { "data-source-location": "pages/Register:201:10", "data-dynamic-content": "true", className: "relative", children: [
              /* @__PURE__ */ jsxDEV(Lock, { "data-source-location": "pages/Register:202:12", "data-dynamic-content": "false", className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/src/pages/Register.jsx",
                lineNumber: 221,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV(
                Input,
                {
                  "data-source-location": "pages/Register:203:12",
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
                  fileName: "/app/src/pages/Register.jsx",
                  lineNumber: 222,
                  columnNumber: 13
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/src/pages/Register.jsx",
              lineNumber: 220,
              columnNumber: 11
            }, this)
          ] }, void 0, true, {
            fileName: "/app/src/pages/Register.jsx",
            lineNumber: 218,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV(Button, { "data-source-location": "pages/Register:215:8", "data-dynamic-content": "true", type: "submit", className: "w-full h-12 font-medium", disabled: loading, children: loading ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
            /* @__PURE__ */ jsxDEV(Loader2, { "data-source-location": "pages/Register:218:14", "data-dynamic-content": "false", className: "w-4 h-4 mr-2 animate-spin" }, void 0, false, {
              fileName: "/app/src/pages/Register.jsx",
              lineNumber: 237,
              columnNumber: 15
            }, this),
            "Création du compte..."
          ] }, void 0, true, {
            fileName: "/app/src/pages/Register.jsx",
            lineNumber: 236,
            columnNumber: 11
          }, this) : "Créer un compte" }, void 0, false, {
            fileName: "/app/src/pages/Register.jsx",
            lineNumber: 234,
            columnNumber: 9
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/pages/Register.jsx",
          lineNumber: 184,
          columnNumber: 7
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/src/pages/Register.jsx",
      lineNumber: 147,
      columnNumber: 5
    },
    this
  );
}
_s(Register, "wvvyyIR/BGyyOafH20Ax1B9tIJI=");
_c = Register;
var _c;
$RefreshReg$(_c, "Register");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/app/src/pages/Register.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/app/src/pages/Register.jsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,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akM7QUFBQUEsa0JBQ1AsVUFBVSxDQUFDVyxNQUFNVixtQkFBbUJVLEVBQUVxQixPQUFPQyxLQUFLO0FBQUEsa0JBQ2xELFdBQVU7QUFBQSxrQkFDVixVQUFRO0FBQUE7QUFBQSxnQkFSUjtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsY0FRUTtBQUFBLGlCQVZWO0FBQUE7QUFBQTtBQUFBO0FBQUEsbUJBWUE7QUFBQSxlQWRGO0FBQUE7QUFBQTtBQUFBO0FBQUEsaUJBZUE7QUFBQSxVQUNBLHVCQUFDLFVBQU8sd0JBQXFCLHdCQUF1Qix3QkFBcUIsUUFBTyxNQUFLLFVBQVMsV0FBVSwyQkFBMEIsVUFBVTdCLFNBQ3pJQSxvQkFDRCxtQ0FDSTtBQUFBLG1DQUFDLFdBQVEsd0JBQXFCLHlCQUF3Qix3QkFBcUIsU0FBUSxXQUFVLCtCQUE3RjtBQUFBO0FBQUE7QUFBQTtBQUFBLG1CQUF3SDtBQUFBO0FBQUEsZUFENUg7QUFBQTtBQUFBO0FBQUE7QUFBQSxpQkFHRSxJQUVGLHFCQVBGO0FBQUE7QUFBQTtBQUFBO0FBQUEsaUJBU0E7QUFBQSxhQTNERjtBQUFBO0FBQUE7QUFBQTtBQUFBLGVBNERBO0FBQUE7QUFBQTtBQUFBLElBakdGO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxFQWtHQTtBQUVKO0FBQUNULEdBdk51QkQsVUFBUTtBQUFBLEtBQVJBO0FBQVEsSUFBQXdDO0FBQUEsYUFBQUEsSUFBQSIsIm5hbWVzIjpbIlJlYWN0IiwidXNlU3RhdGUiLCJMaW5rIiwiYmFzZTQ0IiwiQnV0dG9uIiwiSW5wdXQiLCJMYWJlbCIsIlVzZXJQbHVzIiwiTWFpbCIsIkxvY2siLCJMb2FkZXIyIiwiSW5wdXRPVFAiLCJJbnB1dE9UUEdyb3VwIiwiSW5wdXRPVFBTbG90IiwiQXV0aExheW91dCIsIkdvb2dsZUljb24iLCJ0b2FzdCIsIlJlZ2lzdGVyIiwiX3MiLCJlbWFpbCIsInNldEVtYWlsIiwicGFzc3dvcmQiLCJzZXRQYXNzd29yZCIsImNvbmZpcm1QYXNzd29yZCIsInNldENvbmZpcm1QYXNzd29yZCIsImVycm9yIiwic2V0RXJyb3IiLCJsb2FkaW5nIiwic2V0TG9hZGluZyIsInNob3dPdHAiLCJzZXRTaG93T3RwIiwib3RwQ29kZSIsInNldE90cENvZGUiLCJoYW5kbGVTdWJtaXQiLCJlIiwicHJldmVudERlZmF1bHQiLCJhdXRoIiwicmVnaXN0ZXIiLCJlcnIiLCJtZXNzYWdlIiwiaGFuZGxlVmVyaWZ5IiwicmVzdWx0IiwidmVyaWZ5T3RwIiwiYWNjZXNzX3Rva2VuIiwic2V0VG9rZW4iLCJ3aW5kb3ciLCJsb2NhdGlvbiIsImhyZWYiLCJoYW5kbGVSZXNlbmQiLCJyZXNlbmRPdHAiLCJ0aXRsZSIsImRlc2NyaXB0aW9uIiwiaGFuZGxlR29vZ2xlIiwibG9naW5XaXRoUHJvdmlkZXIiLCJsZW5ndGgiLCJ0YXJnZXQiLCJ2YWx1ZSIsIl9jIl0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VzIjpbIlJlZ2lzdGVyLmpzeCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgUmVhY3QsIHsgdXNlU3RhdGUgfSBmcm9tIFwicmVhY3RcIjtcbmltcG9ydCB7IExpbmsgfSBmcm9tIFwicmVhY3Qtcm91dGVyLWRvbVwiO1xuaW1wb3J0IHsgYmFzZTQ0IH0gZnJvbSBcIkAvYXBpL2Jhc2U0NENsaWVudFwiO1xuaW1wb3J0IHsgQnV0dG9uIH0gZnJvbSBcIkAvY29tcG9uZW50cy91aS9idXR0b25cIjtcbmltcG9ydCB7IElucHV0IH0gZnJvbSBcIkAvY29tcG9uZW50cy91aS9pbnB1dFwiO1xuaW1wb3J0IHsgTGFiZWwgfSBmcm9tIFwiQC9jb21wb25lbnRzL3VpL2xhYmVsXCI7XG5pbXBvcnQgeyBVc2VyUGx1cywgTWFpbCwgTG9jaywgTG9hZGVyMiB9IGZyb20gXCJsdWNpZGUtcmVhY3RcIjtcbmltcG9ydCB7IElucHV0T1RQLCBJbnB1dE9UUEdyb3VwLCBJbnB1dE9UUFNsb3QgfSBmcm9tIFwiQC9jb21wb25lbnRzL3VpL2lucHV0LW90cFwiO1xuaW1wb3J0IEF1dGhMYXlvdXQgZnJvbSBcIkAvY29tcG9uZW50cy9BdXRoTGF5b3V0XCI7XG5pbXBvcnQgR29vZ2xlSWNvbiBmcm9tIFwiQC9jb21wb25lbnRzL0dvb2dsZUljb25cIjtcbmltcG9ydCB7IHRvYXN0IH0gZnJvbSBcIkAvY29tcG9uZW50cy91aS91c2UtdG9hc3RcIjtcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gUmVnaXN0ZXIoKSB7XG4gIGNvbnN0IFtlbWFpbCwgc2V0RW1haWxdID0gdXNlU3RhdGUoXCJcIik7XG4gIGNvbnN0IFtwYXNzd29yZCwgc2V0UGFzc3dvcmRdID0gdXNlU3RhdGUoXCJcIik7XG4gIGNvbnN0IFtjb25maXJtUGFzc3dvcmQsIHNldENvbmZpcm1QYXNzd29yZF0gPSB1c2VTdGF0ZShcIlwiKTtcbiAgY29uc3QgW2Vycm9yLCBzZXRFcnJvcl0gPSB1c2VTdGF0ZShcIlwiKTtcbiAgY29uc3QgW2xvYWRpbmcsIHNldExvYWRpbmddID0gdXNlU3RhdGUoZmFsc2UpO1xuICBjb25zdCBbc2hvd090cCwgc2V0U2hvd090cF0gPSB1c2VTdGF0ZShmYWxzZSk7XG4gIGNvbnN0IFtvdHBDb2RlLCBzZXRPdHBDb2RlXSA9IHVzZVN0YXRlKFwiXCIpO1xuXG4gIGNvbnN0IGhhbmRsZVN1Ym1pdCA9IGFzeW5jIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIHNldEVycm9yKFwiXCIpO1xuICAgIGlmIChwYXNzd29yZCAhPT0gY29uZmlybVBhc3N3b3JkKSB7XG4gICAgICBzZXRFcnJvcihcIkxlcyBtb3RzIGRlIHBhc3NlIG5lIGNvcnJlc3BvbmRlbnQgcGFzXCIpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzZXRMb2FkaW5nKHRydWUpO1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBiYXNlNDQuYXV0aC5yZWdpc3Rlcih7IGVtYWlsLCBwYXNzd29yZCB9KTtcbiAgICAgIHNldFNob3dPdHAodHJ1ZSk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICBzZXRFcnJvcihlcnIubWVzc2FnZSB8fCBcIsOJY2hlYyBkZSBsJ2luc2NyaXB0aW9uXCIpO1xuICAgIH0gZmluYWxseSB7XG4gICAgICBzZXRMb2FkaW5nKGZhbHNlKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgaGFuZGxlVmVyaWZ5ID0gYXN5bmMgKCkgPT4ge1xuICAgIHNldEVycm9yKFwiXCIpO1xuICAgIHNldExvYWRpbmcodHJ1ZSk7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJlc3VsdCA9IGF3YWl0IGJhc2U0NC5hdXRoLnZlcmlmeU90cCh7IGVtYWlsLCBvdHBDb2RlIH0pO1xuICAgICAgaWYgKHJlc3VsdD8uYWNjZXNzX3Rva2VuKSB7XG4gICAgICAgIGJhc2U0NC5hdXRoLnNldFRva2VuKHJlc3VsdC5hY2Nlc3NfdG9rZW4pO1xuICAgICAgfVxuICAgICAgd2luZG93LmxvY2F0aW9uLmhyZWYgPSBcIi9cIjtcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIHNldEVycm9yKGVyci5tZXNzYWdlIHx8IFwiQ29kZSBkZSB2w6lyaWZpY2F0aW9uIGludmFsaWRlXCIpO1xuICAgIH0gZmluYWxseSB7XG4gICAgICBzZXRMb2FkaW5nKGZhbHNlKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgaGFuZGxlUmVzZW5kID0gYXN5bmMgKCkgPT4ge1xuICAgIHNldEVycm9yKFwiXCIpO1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBiYXNlNDQuYXV0aC5yZXNlbmRPdHAoZW1haWwpO1xuICAgICAgdG9hc3Qoe1xuICAgICAgICB0aXRsZTogXCJDb2RlIGVudm95w6lcIixcbiAgICAgICAgZGVzY3JpcHRpb246IFwiVsOpcmlmaWV6IHZvdHJlIGUtbWFpbCBwb3VyIGxlIG5vdXZlYXUgY29kZS5cIlxuICAgICAgfSk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICBzZXRFcnJvcihlcnIubWVzc2FnZSB8fCBcIsOJY2hlYyBkZSBsJ2Vudm9pIGR1IGNvZGVcIik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGhhbmRsZUdvb2dsZSA9ICgpID0+IHtcbiAgICBiYXNlNDQuYXV0aC5sb2dpbldpdGhQcm92aWRlcihcImdvb2dsZVwiLCBcIi9cIik7XG4gIH07XG5cbiAgaWYgKHNob3dPdHApIHtcbiAgICByZXR1cm4gKFxuICAgICAgPEF1dGhMYXlvdXQgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9SZWdpc3Rlcjo3NTo2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCJcbiAgICAgIGljb249e01haWx9XG4gICAgICB0aXRsZT1cIlbDqXJpZmlleiB2b3RyZSBlLW1haWxcIlxuICAgICAgc3VidGl0bGU9e2BVbiBjb2RlIGEgw6l0w6kgZW52b3nDqSDDoCAke2VtYWlsfWB9PlxuICAgICAgICBcbiAgICAgICAge2Vycm9yICYmXG4gICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9SZWdpc3Rlcjo4MToxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cIm1iLTQgcC0zIHJvdW5kZWQtbGcgYmctZGVzdHJ1Y3RpdmUvMTAgdGV4dC1kZXN0cnVjdGl2ZSB0ZXh0LXNtXCIgZGF0YS1jb2xsZWN0aW9uLWl0ZW0tZmllbGQ9XCJlcnJvclwiPlxuICAgICAgICAgICAge2Vycm9yfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICB9XG4gICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9SZWdpc3Rlcjo4NTo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZmxleCBqdXN0aWZ5LWNlbnRlciBtYi02XCI+XG4gICAgICAgICAgPElucHV0T1RQIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUmVnaXN0ZXI6ODY6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIlxuICAgICAgICAgIG1heExlbmd0aD17Nn1cbiAgICAgICAgICB2YWx1ZT17b3RwQ29kZX1cbiAgICAgICAgICBvbkNoYW5nZT17c2V0T3RwQ29kZX1cbiAgICAgICAgICBhdXRvRm9jdXNcbiAgICAgICAgICBhdXRvQ29tcGxldGU9XCJvbmUtdGltZS1jb2RlXCI+XG4gICAgICAgICAgICBcbiAgICAgICAgICAgIDxJbnB1dE9UUEdyb3VwIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUmVnaXN0ZXI6OTM6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCI+XG4gICAgICAgICAgICAgIDxJbnB1dE9UUFNsb3QgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9SZWdpc3Rlcjo5NDoxNFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBpbmRleD17MH0gLz5cbiAgICAgICAgICAgICAgPElucHV0T1RQU2xvdCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1JlZ2lzdGVyOjk1OjE0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGluZGV4PXsxfSAvPlxuICAgICAgICAgICAgICA8SW5wdXRPVFBTbG90IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUmVnaXN0ZXI6OTY6MTRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgaW5kZXg9ezJ9IC8+XG4gICAgICAgICAgICAgIDxJbnB1dE9UUFNsb3QgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9SZWdpc3Rlcjo5NzoxNFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBpbmRleD17M30gLz5cbiAgICAgICAgICAgICAgPElucHV0T1RQU2xvdCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1JlZ2lzdGVyOjk4OjE0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGluZGV4PXs0fSAvPlxuICAgICAgICAgICAgICA8SW5wdXRPVFBTbG90IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUmVnaXN0ZXI6OTk6MTRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgaW5kZXg9ezV9IC8+XG4gICAgICAgICAgICA8L0lucHV0T1RQR3JvdXA+XG4gICAgICAgICAgPC9JbnB1dE9UUD5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxCdXR0b24gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9SZWdpc3RlcjoxMDM6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG4gICAgICAgIGNsYXNzTmFtZT1cInctZnVsbCBoLTEyIGZvbnQtbWVkaXVtXCJcbiAgICAgICAgb25DbGljaz17aGFuZGxlVmVyaWZ5fVxuICAgICAgICBkaXNhYmxlZD17bG9hZGluZyB8fCBvdHBDb2RlLmxlbmd0aCA8IDZ9PlxuICAgICAgICAgIFxuICAgICAgICAgIHtsb2FkaW5nID9cbiAgICAgICAgICA8PlxuICAgICAgICAgICAgICA8TG9hZGVyMiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1JlZ2lzdGVyOjExMDoxNFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ3LTQgaC00IG1yLTIgYW5pbWF0ZS1zcGluXCIgLz5cbiAgICAgICAgICAgICAgVsOpcmlmaWNhdGlvbi4uLlxuICAgICAgICAgICAgPC8+IDpcblxuICAgICAgICAgIFwiVsOpcmlmaWVyXCJcbiAgICAgICAgICB9XG4gICAgICAgIDwvQnV0dG9uPlxuICAgICAgICA8cCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1JlZ2lzdGVyOjExNzo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwidGV4dC1jZW50ZXIgdGV4dC1zbSB0ZXh0LW11dGVkLWZvcmVncm91bmQgbXQtNFwiPlxuICAgICAgICAgIFZvdXMgbidhdmV6IHBhcyByZcOndSBsZSBjb2RlID97XCIgXCJ9XG4gICAgICAgICAgPGJ1dHRvbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1JlZ2lzdGVyOjExOToxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIG9uQ2xpY2s9e2hhbmRsZVJlc2VuZH0gY2xhc3NOYW1lPVwidGV4dC1wcmltYXJ5IGZvbnQtbWVkaXVtIGhvdmVyOnVuZGVybGluZVwiPlxuICAgICAgICAgICAgUmVudm95ZXJcbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9wPlxuICAgICAgPC9BdXRoTGF5b3V0Pik7XG5cbiAgfVxuXG4gIHJldHVybiAoXG4gICAgPEF1dGhMYXlvdXQgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9SZWdpc3RlcjoxMjg6NFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG4gICAgaWNvbj17VXNlclBsdXN9XG4gICAgdGl0bGU9XCJDcsOpZXIgdW4gY29tcHRlXCJcbiAgICBzdWJ0aXRsZT1cIkluc2NyaXZlei12b3VzIHBvdXIgY29tbWVuY2VyXCJcbiAgICBmb290ZXI9e1xuICAgIDw+XG4gICAgICAgICAgRMOpasOgIHVuIGNvbXB0ZSA/e1wiIFwifVxuICAgICAgICAgIDxMaW5rIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUmVnaXN0ZXI6MTM1OjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIHRvPVwiL2xvZ2luXCIgY2xhc3NOYW1lPVwidGV4dC1wcmltYXJ5IGZvbnQtbWVkaXVtIGhvdmVyOnVuZGVybGluZVwiPlxuICAgICAgICAgICAgU2UgY29ubmVjdGVyXG4gICAgICAgICAgPC9MaW5rPlxuICAgICAgICA8Lz5cbiAgICB9PlxuICAgICAgXG4gICAgICA8QnV0dG9uIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUmVnaXN0ZXI6MTQxOjZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIlxuICAgICAgdmFyaWFudD1cIm91dGxpbmVcIlxuICAgICAgY2xhc3NOYW1lPVwidy1mdWxsIGgtMTIgdGV4dC1zbSBmb250LW1lZGl1bSBtYi02XCJcbiAgICAgIG9uQ2xpY2s9e2hhbmRsZUdvb2dsZX0+XG4gICAgICAgIFxuICAgICAgICA8R29vZ2xlSWNvbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1JlZ2lzdGVyOjE0Njo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInctNSBoLTUgbXItMlwiIC8+XG4gICAgICAgIENvbnRpbnVlciBhdmVjIEdvb2dsZVxuICAgICAgPC9CdXR0b24+XG5cbiAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9SZWdpc3RlcjoxNTA6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJyZWxhdGl2ZSBtYi02XCI+XG4gICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9SZWdpc3RlcjoxNTE6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJhYnNvbHV0ZSBpbnNldC0wIGZsZXggaXRlbXMtY2VudGVyXCI+XG4gICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1JlZ2lzdGVyOjE1MjoxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ3LWZ1bGwgYm9yZGVyLXQgYm9yZGVyLWJvcmRlclwiIC8+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUmVnaXN0ZXI6MTU0OjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwicmVsYXRpdmUgZmxleCBqdXN0aWZ5LWNlbnRlciB0ZXh0LXhzIHVwcGVyY2FzZVwiPlxuICAgICAgICAgIDxzcGFuIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUmVnaXN0ZXI6MTU1OjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cImJnLWNhcmQgcHgtMyB0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5vdTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAge2Vycm9yICYmXG4gICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUmVnaXN0ZXI6MTYwOjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJtYi00IHAtMyByb3VuZGVkLWxnIGJnLWRlc3RydWN0aXZlLzEwIHRleHQtZGVzdHJ1Y3RpdmUgdGV4dC1zbVwiIGRhdGEtY29sbGVjdGlvbi1pdGVtLWZpZWxkPVwiZXJyb3JcIj5cbiAgICAgICAgICB7ZXJyb3J9XG4gICAgICAgIDwvZGl2PlxuICAgICAgfVxuXG4gICAgICA8Zm9ybSBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1JlZ2lzdGVyOjE2NTo2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgb25TdWJtaXQ9e2hhbmRsZVN1Ym1pdH0gY2xhc3NOYW1lPVwic3BhY2UteS00XCI+XG4gICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9SZWdpc3RlcjoxNjY6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cInNwYWNlLXktMlwiPlxuICAgICAgICAgIDxMYWJlbCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1JlZ2lzdGVyOjE2NzoxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBodG1sRm9yPVwiZW1haWxcIj5FLW1haWw8L0xhYmVsPlxuICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9SZWdpc3RlcjoxNjg6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJyZWxhdGl2ZVwiPlxuICAgICAgICAgICAgPE1haWwgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9SZWdpc3RlcjoxNjk6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwiYWJzb2x1dGUgbGVmdC0zIHRvcC0xLzIgLXRyYW5zbGF0ZS15LTEvMiB3LTQgaC00IHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiIC8+XG4gICAgICAgICAgICA8SW5wdXQgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9SZWdpc3RlcjoxNzA6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIlxuICAgICAgICAgICAgaWQ9XCJlbWFpbFwiXG4gICAgICAgICAgICB0eXBlPVwiZW1haWxcIlxuICAgICAgICAgICAgYXV0b0NvbXBsZXRlPVwiZW1haWxcIlxuICAgICAgICAgICAgYXV0b0ZvY3VzXG4gICAgICAgICAgICBwbGFjZWhvbGRlcj1cInlvdUBleGFtcGxlLmNvbVwiXG4gICAgICAgICAgICB2YWx1ZT17ZW1haWx9XG4gICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHNldEVtYWlsKGUudGFyZ2V0LnZhbHVlKX1cbiAgICAgICAgICAgIGNsYXNzTmFtZT1cInBsLTEwIGgtMTJcIlxuICAgICAgICAgICAgcmVxdWlyZWQgLz5cbiAgICAgICAgICAgIFxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1JlZ2lzdGVyOjE4Mzo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwic3BhY2UteS0yXCI+XG4gICAgICAgICAgPExhYmVsIGRhdGEtc291cmNlLWxvY2F0aW9uPVwicGFnZXMvUmVnaXN0ZXI6MTg0OjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGh0bWxGb3I9XCJwYXNzd29yZFwiPk1vdCBkZSBwYXNzZTwvTGFiZWw+XG4gICAgICAgICAgPGRpdiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1JlZ2lzdGVyOjE4NToxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cInJlbGF0aXZlXCI+XG4gICAgICAgICAgICA8TG9jayBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1JlZ2lzdGVyOjE4NjoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJhYnNvbHV0ZSBsZWZ0LTMgdG9wLTEvMiAtdHJhbnNsYXRlLXktMS8yIHctNCBoLTQgdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCIgLz5cbiAgICAgICAgICAgIDxJbnB1dCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1JlZ2lzdGVyOjE4NzoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG4gICAgICAgICAgICBpZD1cInBhc3N3b3JkXCJcbiAgICAgICAgICAgIHR5cGU9XCJwYXNzd29yZFwiXG4gICAgICAgICAgICBhdXRvQ29tcGxldGU9XCJuZXctcGFzc3dvcmRcIlxuICAgICAgICAgICAgcGxhY2Vob2xkZXI9XCLigKLigKLigKLigKLigKLigKLigKLigKJcIlxuICAgICAgICAgICAgdmFsdWU9e3Bhc3N3b3JkfVxuICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiBzZXRQYXNzd29yZChlLnRhcmdldC52YWx1ZSl9XG4gICAgICAgICAgICBjbGFzc05hbWU9XCJwbC0xMCBoLTEyXCJcbiAgICAgICAgICAgIHJlcXVpcmVkIC8+XG4gICAgICAgICAgICBcbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9SZWdpc3RlcjoxOTk6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cInNwYWNlLXktMlwiPlxuICAgICAgICAgIDxMYWJlbCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1JlZ2lzdGVyOjIwMDoxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBodG1sRm9yPVwiY29uZmlybVwiPkNvbmZpcm1lciBsZSBtb3QgZGUgcGFzc2U8L0xhYmVsPlxuICAgICAgICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9SZWdpc3RlcjoyMDE6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJyZWxhdGl2ZVwiPlxuICAgICAgICAgICAgPExvY2sgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9SZWdpc3RlcjoyMDI6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwiYWJzb2x1dGUgbGVmdC0zIHRvcC0xLzIgLXRyYW5zbGF0ZS15LTEvMiB3LTQgaC00IHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiIC8+XG4gICAgICAgICAgICA8SW5wdXQgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJwYWdlcy9SZWdpc3RlcjoyMDM6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIlxuICAgICAgICAgICAgaWQ9XCJjb25maXJtXCJcbiAgICAgICAgICAgIHR5cGU9XCJwYXNzd29yZFwiXG4gICAgICAgICAgICBhdXRvQ29tcGxldGU9XCJuZXctcGFzc3dvcmRcIlxuICAgICAgICAgICAgcGxhY2Vob2xkZXI9XCLigKLigKLigKLigKLigKLigKLigKLigKJcIlxuICAgICAgICAgICAgdmFsdWU9e2NvbmZpcm1QYXNzd29yZH1cbiAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gc2V0Q29uZmlybVBhc3N3b3JkKGUudGFyZ2V0LnZhbHVlKX1cbiAgICAgICAgICAgIGNsYXNzTmFtZT1cInBsLTEwIGgtMTJcIlxuICAgICAgICAgICAgcmVxdWlyZWQgLz5cbiAgICAgICAgICAgIFxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPEJ1dHRvbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1JlZ2lzdGVyOjIxNTo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgdHlwZT1cInN1Ym1pdFwiIGNsYXNzTmFtZT1cInctZnVsbCBoLTEyIGZvbnQtbWVkaXVtXCIgZGlzYWJsZWQ9e2xvYWRpbmd9PlxuICAgICAgICAgIHtsb2FkaW5nID9cbiAgICAgICAgICA8PlxuICAgICAgICAgICAgICA8TG9hZGVyMiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cInBhZ2VzL1JlZ2lzdGVyOjIxODoxNFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ3LTQgaC00IG1yLTIgYW5pbWF0ZS1zcGluXCIgLz5cbiAgICAgICAgICAgICAgQ3LDqWF0aW9uIGR1IGNvbXB0ZS4uLlxuICAgICAgICAgICAgPC8+IDpcblxuICAgICAgICAgIFwiQ3LDqWVyIHVuIGNvbXB0ZVwiXG4gICAgICAgICAgfVxuICAgICAgICA8L0J1dHRvbj5cbiAgICAgIDwvZm9ybT5cbiAgICA8L0F1dGhMYXlvdXQ+KTtcblxufSJdLCJmaWxlIjoiL2FwcC9zcmMvcGFnZXMvUmVnaXN0ZXIuanN4In0=