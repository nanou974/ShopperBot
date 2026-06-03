import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/App.jsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=d6934225"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("/app/src/App.jsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
var _s = $RefreshSig$();
import { Toaster } from "/src/components/ui/toaster.jsx";
import { QueryClientProvider } from "/node_modules/.vite/deps/@tanstack_react-query.js?v=5455be95";
import { queryClientInstance } from "/src/lib/query-client.js";
import { BrowserRouter as Router, Route, Routes, Navigate } from "/node_modules/.vite/deps/react-router-dom.js?v=d94cee0e";
import PageNotFound from "/src/lib/PageNotFound.jsx";
import { AuthProvider, useAuth } from "/src/lib/AuthContext.jsx";
import { KidsModeProvider } from "/src/lib/KidsModeContext.jsx";
import UserNotRegisteredError from "/src/components/UserNotRegisteredError.jsx";
import ProtectedRoute from "/src/components/ProtectedRoute.jsx";
import Login from "/src/pages/Login.jsx";
import Register from "/src/pages/Register.jsx";
import ForgotPassword from "/src/pages/ForgotPassword.jsx";
import ResetPassword from "/src/pages/ResetPassword.jsx";
import AppLayout from "/src/components/layout/AppLayout.jsx";
import Home from "/src/pages/Home.jsx";
import Wardrobe from "/src/pages/Wardrobe.jsx";
import Favorites from "/src/pages/Favorites.jsx";
import HistoryPage from "/src/pages/HistoryPage.jsx";
import Profile from "/src/pages/Profile.jsx";
const AuthenticatedApp = () => {
  _s();
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();
  if (isLoadingPublicSettings || isLoadingAuth) {
    return /* @__PURE__ */ jsxDEV("div", { "data-source-location": "App:28:6", "data-dynamic-content": "false", className: "fixed inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsxDEV("div", { "data-source-location": "App:29:8", "data-dynamic-content": "false", className: "w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin" }, void 0, false, {
      fileName: "/app/src/App.jsx",
      lineNumber: 48,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/src/App.jsx",
      lineNumber: 47,
      columnNumber: 7
    }, this);
  }
  if (authError) {
    if (authError.type === "user_not_registered") {
      return /* @__PURE__ */ jsxDEV(UserNotRegisteredError, { "data-source-location": "App:36:13", "data-dynamic-content": "false" }, void 0, false, {
        fileName: "/app/src/App.jsx",
        lineNumber: 55,
        columnNumber: 14
      }, this);
    } else if (authError.type === "auth_required") {
      navigateToLogin();
      return null;
    }
  }
  return /* @__PURE__ */ jsxDEV(Routes, { "data-source-location": "App:44:4", "data-dynamic-content": "true", children: [
    /* @__PURE__ */ jsxDEV(Route, { "data-source-location": "App:45:6", "data-dynamic-content": "true", path: "/login", element: /* @__PURE__ */ jsxDEV(Login, { "data-source-location": "App:45:36", "data-dynamic-content": "false" }, void 0, false, {
      fileName: "/app/src/App.jsx",
      lineNumber: 64,
      columnNumber: 97
    }, this) }, void 0, false, {
      fileName: "/app/src/App.jsx",
      lineNumber: 64,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(Route, { "data-source-location": "App:46:6", "data-dynamic-content": "true", path: "/register", element: /* @__PURE__ */ jsxDEV(Register, { "data-source-location": "App:46:39", "data-dynamic-content": "false" }, void 0, false, {
      fileName: "/app/src/App.jsx",
      lineNumber: 65,
      columnNumber: 100
    }, this) }, void 0, false, {
      fileName: "/app/src/App.jsx",
      lineNumber: 65,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(Route, { "data-source-location": "App:47:6", "data-dynamic-content": "true", path: "/forgot-password", element: /* @__PURE__ */ jsxDEV(ForgotPassword, { "data-source-location": "App:47:46", "data-dynamic-content": "false" }, void 0, false, {
      fileName: "/app/src/App.jsx",
      lineNumber: 66,
      columnNumber: 107
    }, this) }, void 0, false, {
      fileName: "/app/src/App.jsx",
      lineNumber: 66,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(Route, { "data-source-location": "App:48:6", "data-dynamic-content": "true", path: "/reset-password", element: /* @__PURE__ */ jsxDEV(ResetPassword, { "data-source-location": "App:48:45", "data-dynamic-content": "false" }, void 0, false, {
      fileName: "/app/src/App.jsx",
      lineNumber: 67,
      columnNumber: 106
    }, this) }, void 0, false, {
      fileName: "/app/src/App.jsx",
      lineNumber: 67,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(Route, { "data-source-location": "App:50:6", "data-dynamic-content": "true", element: /* @__PURE__ */ jsxDEV(ProtectedRoute, { "data-source-location": "App:50:22", "data-dynamic-content": "true", unauthenticatedElement: /* @__PURE__ */ jsxDEV(Navigate, { "data-source-location": "App:50:62", "data-dynamic-content": "false", to: "/login", replace: true }, void 0, false, {
      fileName: "/app/src/App.jsx",
      lineNumber: 69,
      columnNumber: 184
    }, this) }, void 0, false, {
      fileName: "/app/src/App.jsx",
      lineNumber: 69,
      columnNumber: 83
    }, this), children: /* @__PURE__ */ jsxDEV(Route, { "data-source-location": "App:51:8", "data-dynamic-content": "true", element: /* @__PURE__ */ jsxDEV(AppLayout, { "data-source-location": "App:51:24", "data-dynamic-content": "false" }, void 0, false, {
      fileName: "/app/src/App.jsx",
      lineNumber: 70,
      columnNumber: 85
    }, this), children: [
      /* @__PURE__ */ jsxDEV(Route, { "data-source-location": "App:52:10", "data-dynamic-content": "true", path: "/", element: /* @__PURE__ */ jsxDEV(Home, { "data-source-location": "App:52:35", "data-dynamic-content": "false" }, void 0, false, {
        fileName: "/app/src/App.jsx",
        lineNumber: 71,
        columnNumber: 97
      }, this) }, void 0, false, {
        fileName: "/app/src/App.jsx",
        lineNumber: 71,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(Route, { "data-source-location": "App:53:10", "data-dynamic-content": "true", path: "/wardrobe", element: /* @__PURE__ */ jsxDEV(Wardrobe, { "data-source-location": "App:53:43", "data-dynamic-content": "false" }, void 0, false, {
        fileName: "/app/src/App.jsx",
        lineNumber: 72,
        columnNumber: 105
      }, this) }, void 0, false, {
        fileName: "/app/src/App.jsx",
        lineNumber: 72,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(Route, { "data-source-location": "App:54:10", "data-dynamic-content": "true", path: "/favorites", element: /* @__PURE__ */ jsxDEV(Favorites, { "data-source-location": "App:54:44", "data-dynamic-content": "false" }, void 0, false, {
        fileName: "/app/src/App.jsx",
        lineNumber: 73,
        columnNumber: 106
      }, this) }, void 0, false, {
        fileName: "/app/src/App.jsx",
        lineNumber: 73,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(Route, { "data-source-location": "App:55:10", "data-dynamic-content": "true", path: "/history", element: /* @__PURE__ */ jsxDEV(HistoryPage, { "data-source-location": "App:55:42", "data-dynamic-content": "false" }, void 0, false, {
        fileName: "/app/src/App.jsx",
        lineNumber: 74,
        columnNumber: 104
      }, this) }, void 0, false, {
        fileName: "/app/src/App.jsx",
        lineNumber: 74,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(Route, { "data-source-location": "App:56:10", "data-dynamic-content": "true", path: "/profile", element: /* @__PURE__ */ jsxDEV(Profile, { "data-source-location": "App:56:42", "data-dynamic-content": "false" }, void 0, false, {
        fileName: "/app/src/App.jsx",
        lineNumber: 75,
        columnNumber: 104
      }, this) }, void 0, false, {
        fileName: "/app/src/App.jsx",
        lineNumber: 75,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/src/App.jsx",
      lineNumber: 70,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/src/App.jsx",
      lineNumber: 69,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(Route, { "data-source-location": "App:60:6", "data-dynamic-content": "true", path: "*", element: /* @__PURE__ */ jsxDEV(PageNotFound, { "data-source-location": "App:60:31", "data-dynamic-content": "false" }, void 0, false, {
      fileName: "/app/src/App.jsx",
      lineNumber: 79,
      columnNumber: 92
    }, this) }, void 0, false, {
      fileName: "/app/src/App.jsx",
      lineNumber: 79,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/src/App.jsx",
    lineNumber: 63,
    columnNumber: 5
  }, this);
};
_s(AuthenticatedApp, "hc27/Ofx9hlCa4t19zXbf5czR38=", false, function() {
  return [useAuth];
});
_c = AuthenticatedApp;
function App() {
  return /* @__PURE__ */ jsxDEV(AuthProvider, { "data-source-location": "App:67:4", "data-dynamic-content": "true", children: /* @__PURE__ */ jsxDEV(KidsModeProvider, { "data-source-location": "App:68:6", "data-dynamic-content": "true", children: /* @__PURE__ */ jsxDEV(QueryClientProvider, { "data-source-location": "App:69:8", "data-dynamic-content": "true", client: queryClientInstance, children: [
    /* @__PURE__ */ jsxDEV(Router, { "data-source-location": "App:70:10", "data-dynamic-content": "false", children: /* @__PURE__ */ jsxDEV(AuthenticatedApp, { "data-source-location": "App:71:12", "data-dynamic-content": "false" }, void 0, false, {
      fileName: "/app/src/App.jsx",
      lineNumber: 90,
      columnNumber: 13
    }, this) }, void 0, false, {
      fileName: "/app/src/App.jsx",
      lineNumber: 89,
      columnNumber: 11
    }, this),
    /* @__PURE__ */ jsxDEV(Toaster, { "data-source-location": "App:73:10", "data-dynamic-content": "false" }, void 0, false, {
      fileName: "/app/src/App.jsx",
      lineNumber: 92,
      columnNumber: 11
    }, this)
  ] }, void 0, true, {
    fileName: "/app/src/App.jsx",
    lineNumber: 88,
    columnNumber: 9
  }, this) }, void 0, false, {
    fileName: "/app/src/App.jsx",
    lineNumber: 87,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/app/src/App.jsx",
    lineNumber: 86,
    columnNumber: 5
  }, this);
}
_c2 = App;
export default App;
var _c, _c2;
$RefreshReg$(_c, "AuthenticatedApp");
$RefreshReg$(_c2, "App");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/app/src/App.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/app/src/App.jsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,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V0FNQSxLQVBGO0FBQUE7QUFBQTtBQUFBO0FBQUEsV0FRQTtBQUFBLElBRUEsdUJBQUMsU0FBTSx3QkFBcUIsWUFBVyx3QkFBcUIsUUFBTyxNQUFLLEtBQUksU0FBUyx1QkFBQyxnQkFBYSx3QkFBcUIsYUFBWSx3QkFBcUIsV0FBcEU7QUFBQTtBQUFBO0FBQUE7QUFBQSxXQUEyRSxLQUFoSztBQUFBO0FBQUE7QUFBQTtBQUFBLFdBQW9LO0FBQUEsT0FoQnRLO0FBQUE7QUFBQTtBQUFBO0FBQUEsU0FpQkE7QUFFSjtBQUFFSixHQXhDSUQsa0JBQWdCO0FBQUEsVUFDMkRkLE9BQU87QUFBQTtBQUFBLEtBRGxGYztBQTBDTixTQUFTTyxNQUFNO0FBQ2IsU0FDRSx1QkFBQyxnQkFBYSx3QkFBcUIsWUFBVyx3QkFBcUIsUUFDakUsaUNBQUMsb0JBQWlCLHdCQUFxQixZQUFXLHdCQUFxQixRQUNyRSxpQ0FBQyx1QkFBb0Isd0JBQXFCLFlBQVcsd0JBQXFCLFFBQU8sUUFBUTdCLHFCQUN2RjtBQUFBLDJCQUFDLFVBQU8sd0JBQXFCLGFBQVksd0JBQXFCLFNBQzVELGlDQUFDLG9CQUFpQix3QkFBcUIsYUFBWSx3QkFBcUIsV0FBeEU7QUFBQTtBQUFBO0FBQUE7QUFBQSxXQUErRSxLQURqRjtBQUFBO0FBQUE7QUFBQTtBQUFBLFdBRUE7QUFBQSxJQUNBLHVCQUFDLFdBQVEsd0JBQXFCLGFBQVksd0JBQXFCLFdBQS9EO0FBQUE7QUFBQTtBQUFBO0FBQUEsV0FBc0U7QUFBQSxPQUp4RTtBQUFBO0FBQUE7QUFBQTtBQUFBLFNBS0EsS0FORjtBQUFBO0FBQUE7QUFBQTtBQUFBLFNBT0EsS0FSRjtBQUFBO0FBQUE7QUFBQTtBQUFBLFNBU0E7QUFFSjtBQUFDOEIsTUFiUUQ7QUFlVCxlQUFlQTtBQUFJLElBQUFFLElBQUFEO0FBQUEsYUFBQUMsSUFBQTtBQUFBLGFBQUFELEtBQUEiLCJuYW1lcyI6WyJUb2FzdGVyIiwiUXVlcnlDbGllbnRQcm92aWRlciIsInF1ZXJ5Q2xpZW50SW5zdGFuY2UiLCJCcm93c2VyUm91dGVyIiwiUm91dGVyIiwiUm91dGUiLCJSb3V0ZXMiLCJOYXZpZ2F0ZSIsIlBhZ2VOb3RGb3VuZCIsIkF1dGhQcm92aWRlciIsInVzZUF1dGgiLCJLaWRzTW9kZVByb3ZpZGVyIiwiVXNlck5vdFJlZ2lzdGVyZWRFcnJvciIsIlByb3RlY3RlZFJvdXRlIiwiTG9naW4iLCJSZWdpc3RlciIsIkZvcmdvdFBhc3N3b3JkIiwiUmVzZXRQYXNzd29yZCIsIkFwcExheW91dCIsIkhvbWUiLCJXYXJkcm9iZSIsIkZhdm9yaXRlcyIsIkhpc3RvcnlQYWdlIiwiUHJvZmlsZSIsIkF1dGhlbnRpY2F0ZWRBcHAiLCJfcyIsImlzTG9hZGluZ0F1dGgiLCJpc0xvYWRpbmdQdWJsaWNTZXR0aW5ncyIsImF1dGhFcnJvciIsIm5hdmlnYXRlVG9Mb2dpbiIsInR5cGUiLCJBcHAiLCJfYzIiLCJfYyJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlcyI6WyJBcHAuanN4Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IFRvYXN0ZXIgfSBmcm9tIFwiQC9jb21wb25lbnRzL3VpL3RvYXN0ZXJcIjtcbmltcG9ydCB7IFF1ZXJ5Q2xpZW50UHJvdmlkZXIgfSBmcm9tICdAdGFuc3RhY2svcmVhY3QtcXVlcnknO1xuaW1wb3J0IHsgcXVlcnlDbGllbnRJbnN0YW5jZSB9IGZyb20gJ0AvbGliL3F1ZXJ5LWNsaWVudCc7XG5pbXBvcnQgeyBCcm93c2VyUm91dGVyIGFzIFJvdXRlciwgUm91dGUsIFJvdXRlcywgTmF2aWdhdGUgfSBmcm9tICdyZWFjdC1yb3V0ZXItZG9tJztcbmltcG9ydCBQYWdlTm90Rm91bmQgZnJvbSAnLi9saWIvUGFnZU5vdEZvdW5kJztcbmltcG9ydCB7IEF1dGhQcm92aWRlciwgdXNlQXV0aCB9IGZyb20gJ0AvbGliL0F1dGhDb250ZXh0JztcbmltcG9ydCB7IEtpZHNNb2RlUHJvdmlkZXIgfSBmcm9tICdAL2xpYi9LaWRzTW9kZUNvbnRleHQnO1xuaW1wb3J0IFVzZXJOb3RSZWdpc3RlcmVkRXJyb3IgZnJvbSAnQC9jb21wb25lbnRzL1VzZXJOb3RSZWdpc3RlcmVkRXJyb3InO1xuaW1wb3J0IFByb3RlY3RlZFJvdXRlIGZyb20gJ0AvY29tcG9uZW50cy9Qcm90ZWN0ZWRSb3V0ZSc7XG5cbmltcG9ydCBMb2dpbiBmcm9tICdAL3BhZ2VzL0xvZ2luJztcbmltcG9ydCBSZWdpc3RlciBmcm9tICdAL3BhZ2VzL1JlZ2lzdGVyJztcbmltcG9ydCBGb3Jnb3RQYXNzd29yZCBmcm9tICdAL3BhZ2VzL0ZvcmdvdFBhc3N3b3JkJztcbmltcG9ydCBSZXNldFBhc3N3b3JkIGZyb20gJ0AvcGFnZXMvUmVzZXRQYXNzd29yZCc7XG5cbmltcG9ydCBBcHBMYXlvdXQgZnJvbSAnQC9jb21wb25lbnRzL2xheW91dC9BcHBMYXlvdXQnO1xuaW1wb3J0IEhvbWUgZnJvbSAnQC9wYWdlcy9Ib21lJztcbmltcG9ydCBXYXJkcm9iZSBmcm9tICdAL3BhZ2VzL1dhcmRyb2JlJztcbmltcG9ydCBGYXZvcml0ZXMgZnJvbSAnQC9wYWdlcy9GYXZvcml0ZXMnO1xuaW1wb3J0IEhpc3RvcnlQYWdlIGZyb20gJ0AvcGFnZXMvSGlzdG9yeVBhZ2UnO1xuaW1wb3J0IFByb2ZpbGUgZnJvbSAnQC9wYWdlcy9Qcm9maWxlJztcblxuY29uc3QgQXV0aGVudGljYXRlZEFwcCA9ICgpID0+IHtcbiAgY29uc3QgeyBpc0xvYWRpbmdBdXRoLCBpc0xvYWRpbmdQdWJsaWNTZXR0aW5ncywgYXV0aEVycm9yLCBuYXZpZ2F0ZVRvTG9naW4gfSA9IHVzZUF1dGgoKTtcblxuICBpZiAoaXNMb2FkaW5nUHVibGljU2V0dGluZ3MgfHwgaXNMb2FkaW5nQXV0aCkge1xuICAgIHJldHVybiAoXG4gICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiQXBwOjI4OjZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwiZml4ZWQgaW5zZXQtMCBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlclwiPlxuICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiQXBwOjI5OjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidy04IGgtOCBib3JkZXItNCBib3JkZXItc2xhdGUtMjAwIGJvcmRlci10LXNsYXRlLTgwMCByb3VuZGVkLWZ1bGwgYW5pbWF0ZS1zcGluXCI+PC9kaXY+XG4gICAgICA8L2Rpdj4pO1xuXG4gIH1cblxuICBpZiAoYXV0aEVycm9yKSB7XG4gICAgaWYgKGF1dGhFcnJvci50eXBlID09PSAndXNlcl9ub3RfcmVnaXN0ZXJlZCcpIHtcbiAgICAgIHJldHVybiA8VXNlck5vdFJlZ2lzdGVyZWRFcnJvciBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cIkFwcDozNjoxM1wiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiAvPjtcbiAgICB9IGVsc2UgaWYgKGF1dGhFcnJvci50eXBlID09PSAnYXV0aF9yZXF1aXJlZCcpIHtcbiAgICAgIG5hdmlnYXRlVG9Mb2dpbigpO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIChcbiAgICA8Um91dGVzIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiQXBwOjQ0OjRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIj5cbiAgICAgIDxSb3V0ZSBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cIkFwcDo0NTo2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgcGF0aD1cIi9sb2dpblwiIGVsZW1lbnQ9ezxMb2dpbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cIkFwcDo0NTozNlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiAvPn0gLz5cbiAgICAgIDxSb3V0ZSBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cIkFwcDo0Njo2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgcGF0aD1cIi9yZWdpc3RlclwiIGVsZW1lbnQ9ezxSZWdpc3RlciBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cIkFwcDo0NjozOVwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiAvPn0gLz5cbiAgICAgIDxSb3V0ZSBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cIkFwcDo0Nzo2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgcGF0aD1cIi9mb3Jnb3QtcGFzc3dvcmRcIiBlbGVtZW50PXs8Rm9yZ290UGFzc3dvcmQgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJBcHA6NDc6NDZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgLz59IC8+XG4gICAgICA8Um91dGUgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJBcHA6NDg6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIHBhdGg9XCIvcmVzZXQtcGFzc3dvcmRcIiBlbGVtZW50PXs8UmVzZXRQYXNzd29yZCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cIkFwcDo0ODo0NVwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiAvPn0gLz5cblxuICAgICAgPFJvdXRlIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiQXBwOjUwOjZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBlbGVtZW50PXs8UHJvdGVjdGVkUm91dGUgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJBcHA6NTA6MjJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiB1bmF1dGhlbnRpY2F0ZWRFbGVtZW50PXs8TmF2aWdhdGUgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJBcHA6NTA6NjJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgdG89XCIvbG9naW5cIiByZXBsYWNlIC8+fSAvPn0+XG4gICAgICAgIDxSb3V0ZSBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cIkFwcDo1MTo4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgZWxlbWVudD17PEFwcExheW91dCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cIkFwcDo1MToyNFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiAvPn0+XG4gICAgICAgICAgPFJvdXRlIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiQXBwOjUyOjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgcGF0aD1cIi9cIiBlbGVtZW50PXs8SG9tZSBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cIkFwcDo1MjozNVwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiAvPn0gLz5cbiAgICAgICAgICA8Um91dGUgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJBcHA6NTM6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBwYXRoPVwiL3dhcmRyb2JlXCIgZWxlbWVudD17PFdhcmRyb2JlIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiQXBwOjUzOjQzXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIC8+fSAvPlxuICAgICAgICAgIDxSb3V0ZSBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cIkFwcDo1NDoxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIHBhdGg9XCIvZmF2b3JpdGVzXCIgZWxlbWVudD17PEZhdm9yaXRlcyBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cIkFwcDo1NDo0NFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiAvPn0gLz5cbiAgICAgICAgICA8Um91dGUgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJBcHA6NTU6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBwYXRoPVwiL2hpc3RvcnlcIiBlbGVtZW50PXs8SGlzdG9yeVBhZ2UgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJBcHA6NTU6NDJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgLz59IC8+XG4gICAgICAgICAgPFJvdXRlIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiQXBwOjU2OjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgcGF0aD1cIi9wcm9maWxlXCIgZWxlbWVudD17PFByb2ZpbGUgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJBcHA6NTY6NDJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgLz59IC8+XG4gICAgICAgIDwvUm91dGU+XG4gICAgICA8L1JvdXRlPlxuXG4gICAgICA8Um91dGUgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJBcHA6NjA6NlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIHBhdGg9XCIqXCIgZWxlbWVudD17PFBhZ2VOb3RGb3VuZCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cIkFwcDo2MDozMVwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiAvPn0gLz5cbiAgICA8L1JvdXRlcz4pO1xuXG59O1xuXG5mdW5jdGlvbiBBcHAoKSB7XG4gIHJldHVybiAoXG4gICAgPEF1dGhQcm92aWRlciBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cIkFwcDo2Nzo0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCI+XG4gICAgICA8S2lkc01vZGVQcm92aWRlciBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cIkFwcDo2ODo2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCI+XG4gICAgICAgIDxRdWVyeUNsaWVudFByb3ZpZGVyIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiQXBwOjY5OjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGllbnQ9e3F1ZXJ5Q2xpZW50SW5zdGFuY2V9PlxuICAgICAgICAgIDxSb3V0ZXIgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJBcHA6NzA6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCI+XG4gICAgICAgICAgICA8QXV0aGVudGljYXRlZEFwcCBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cIkFwcDo3MToxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiAvPlxuICAgICAgICAgIDwvUm91dGVyPlxuICAgICAgICAgIDxUb2FzdGVyIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiQXBwOjczOjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIC8+XG4gICAgICAgIDwvUXVlcnlDbGllbnRQcm92aWRlcj5cbiAgICAgIDwvS2lkc01vZGVQcm92aWRlcj5cbiAgICA8L0F1dGhQcm92aWRlcj4pO1xuXG59XG5cbmV4cG9ydCBkZWZhdWx0IEFwcDsiXSwiZmlsZSI6Ii9hcHAvc3JjL0FwcC5qc3gifQ==