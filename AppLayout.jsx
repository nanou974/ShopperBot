import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/components/layout/AppLayout.jsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=d6934225"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("/app/src/components/layout/AppLayout.jsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
var _s = $RefreshSig$();
import { Outlet, Link, useLocation } from "/node_modules/.vite/deps/react-router-dom.js?v=d94cee0e";
import { ShoppingBag, Heart, History, User, Sparkles, LayoutGrid, Baby } from "/node_modules/.vite/deps/lucide-react.js?v=56e2d6cc";
import { cn } from "/src/lib/utils.js";
import { useKidsMode } from "/src/lib/KidsModeContext.jsx";
const navItems = [
  { path: "/", icon: Sparkles, label: "Générer" },
  { path: "/wardrobe", icon: LayoutGrid, label: "Dressing" },
  { path: "/favorites", icon: Heart, label: "Favoris" },
  { path: "/history", icon: History, label: "Historique" },
  { path: "/profile", icon: User, label: "Profil" }
];
export default function AppLayout() {
  _s();
  const location = useLocation();
  const { kidsMode, setKidsMode } = useKidsMode();
  if (kidsMode) {
    document.documentElement.classList.add("kids-mode");
  } else {
    document.documentElement.classList.remove("kids-mode");
  }
  return /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/layout/AppLayout:26:4", "data-dynamic-content": "true", className: "min-h-screen bg-background flex flex-col", children: [
    /* @__PURE__ */ jsxDEV("header", { "data-source-location": "components/layout/AppLayout:28:6", "data-dynamic-content": "true", className: "sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50", children: /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/layout/AppLayout:29:8", "data-dynamic-content": "true", className: "max-w-5xl mx-auto px-4 py-3 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxDEV(Link, { "data-source-location": "components/layout/AppLayout:30:10", "data-dynamic-content": "true", to: "/", className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/layout/AppLayout:31:12", "data-dynamic-content": "true", className: cn("w-9 h-9 rounded-xl flex items-center justify-center transition-colors", kidsMode ? "bg-pink-400" : "bg-primary"), children: kidsMode ? /* @__PURE__ */ jsxDEV(Baby, { "data-source-location": "components/layout/AppLayout:32:26", "data-dynamic-content": "false", className: "w-5 h-5 text-white" }, void 0, false, {
          fileName: "/app/src/components/layout/AppLayout.jsx",
          lineNumber: 51,
          columnNumber: 27
        }, this) : /* @__PURE__ */ jsxDEV(ShoppingBag, { "data-source-location": "components/layout/AppLayout:32:68", "data-dynamic-content": "false", className: "w-5 h-5 text-primary-foreground" }, void 0, false, {
          fileName: "/app/src/components/layout/AppLayout.jsx",
          lineNumber: 51,
          columnNumber: 155
        }, this) }, void 0, false, {
          fileName: "/app/src/components/layout/AppLayout.jsx",
          lineNumber: 50,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/layout/AppLayout:34:12", "data-dynamic-content": "true", className: "font-display font-bold text-xl tracking-tight", children: [
          kidsMode ? "ShopperBot" : "ShopperBot",
          kidsMode && /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/layout/AppLayout:36:27", "data-dynamic-content": "false", className: "text-pink-400 text-sm font-semibold ml-1", children: "Kids" }, void 0, false, {
            fileName: "/app/src/components/layout/AppLayout.jsx",
            lineNumber: 55,
            columnNumber: 28
          }, this)
        ] }, void 0, true, {
          fileName: "/app/src/components/layout/AppLayout.jsx",
          lineNumber: 53,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/src/components/layout/AppLayout.jsx",
        lineNumber: 49,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          "data-source-location": "components/layout/AppLayout:40:10",
          "data-dynamic-content": "true",
          type: "button",
          onClick: () => setKidsMode((k) => !k),
          className: cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-full border-2 text-xs font-bold transition-all",
            kidsMode ? "border-pink-400 bg-pink-50 text-pink-500" : "border-border text-muted-foreground hover:border-pink-300 hover:text-pink-400"
          ),
          children: [
            /* @__PURE__ */ jsxDEV(Baby, { "data-source-location": "components/layout/AppLayout:50:12", "data-dynamic-content": "false", className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/src/components/layout/AppLayout.jsx",
              lineNumber: 69,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/layout/AppLayout:51:12", "data-dynamic-content": "false", className: "hidden sm:inline", children: "Mode Kids" }, void 0, false, {
              fileName: "/app/src/components/layout/AppLayout.jsx",
              lineNumber: 70,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/src/components/layout/AppLayout.jsx",
          lineNumber: 59,
          columnNumber: 11
        },
        this
      ),
      /* @__PURE__ */ jsxDEV("nav", { "data-source-location": "components/layout/AppLayout:54:10", "data-dynamic-content": "true", className: "hidden md:flex items-center gap-1", children: navItems.map(
        ({ path, icon: Icon, label, id }) => /* @__PURE__ */ jsxDEV(
          Link,
          {
            "data-source-location": "components/layout/AppLayout:56:14",
            "data-dynamic-content": "true",
            to: path,
            className: cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all",
              location.pathname === path ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground hover:bg-muted"
            ),
            "data-collection-item-field": "label",
            "data-collection-item-id": id,
            children: [
              /* @__PURE__ */ jsxDEV(Icon, { "data-source-location": "components/layout/AppLayout:66:16", "data-dynamic-content": "false", className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/src/components/layout/AppLayout.jsx",
                lineNumber: 85,
                columnNumber: 17
              }, this),
              label
            ]
          },
          path,
          true,
          {
            fileName: "/app/src/components/layout/AppLayout.jsx",
            lineNumber: 75,
            columnNumber: 13
          },
          this
        )
      ) }, void 0, false, {
        fileName: "/app/src/components/layout/AppLayout.jsx",
        lineNumber: 73,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/src/components/layout/AppLayout.jsx",
      lineNumber: 48,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/src/components/layout/AppLayout.jsx",
      lineNumber: 47,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("main", { "data-source-location": "components/layout/AppLayout:75:6", "data-dynamic-content": "false", className: "flex-1 pb-20 md:pb-6", children: /* @__PURE__ */ jsxDEV(Outlet, { "data-source-location": "components/layout/AppLayout:76:8", "data-dynamic-content": "false" }, void 0, false, {
      fileName: "/app/src/components/layout/AppLayout.jsx",
      lineNumber: 95,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/src/components/layout/AppLayout.jsx",
      lineNumber: 94,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("nav", { "data-source-location": "components/layout/AppLayout:80:6", "data-dynamic-content": "true", className: "md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-xl border-t border-border/50", children: /* @__PURE__ */ jsxDEV("div", { "data-source-location": "components/layout/AppLayout:81:8", "data-dynamic-content": "true", className: "flex items-center justify-around py-2 px-2", children: navItems.map(
      ({ path, icon: Icon, label, id }) => /* @__PURE__ */ jsxDEV(
        Link,
        {
          "data-source-location": "components/layout/AppLayout:83:12",
          "data-dynamic-content": "true",
          to: path,
          className: cn(
            "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all text-xs",
            location.pathname === path ? "text-primary" : "text-muted-foreground"
          ),
          children: [
            /* @__PURE__ */ jsxDEV(Icon, { "data-source-location": "components/layout/AppLayout:93:14", "data-dynamic-content": "true", className: cn("w-5 h-5", location.pathname === path && "fill-primary/20") }, void 0, false, {
              fileName: "/app/src/components/layout/AppLayout.jsx",
              lineNumber: 112,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { "data-source-location": "components/layout/AppLayout:94:14", "data-dynamic-content": "true", className: "font-medium", "data-collection-item-field": "label", "data-collection-item-id": id, children: label }, void 0, false, {
              fileName: "/app/src/components/layout/AppLayout.jsx",
              lineNumber: 113,
              columnNumber: 15
            }, this)
          ]
        },
        path,
        true,
        {
          fileName: "/app/src/components/layout/AppLayout.jsx",
          lineNumber: 102,
          columnNumber: 11
        },
        this
      )
    ) }, void 0, false, {
      fileName: "/app/src/components/layout/AppLayout.jsx",
      lineNumber: 100,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/src/components/layout/AppLayout.jsx",
      lineNumber: 99,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/src/components/layout/AppLayout.jsx",
    lineNumber: 45,
    columnNumber: 5
  }, this);
}
_s(AppLayout, "CJ+axv+0QtB+AcJdd9EeemlJeVI=", false, function() {
  return [useLocation, useKidsMode];
});
_c = AppLayout;
var _c;
$RefreshReg$(_c, "AppLayout");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/app/src/components/layout/AppLayout.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/app/src/components/layout/AppLayout.jsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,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QUFBLE1BQUksQ0FBQyxFQUFFZCxNQUFNQyxNQUFNYyxNQUFNYixPQUFPYyxHQUFHLE1BQzdDO0FBQUEsUUFBQztBQUFBO0FBQUEsVUFBSyx3QkFBcUI7QUFBQSxVQUFvQyx3QkFBcUI7QUFBQSxVQUVwRixJQUFJaEI7QUFBQUEsVUFDSixXQUFXSDtBQUFBQSxZQUNUO0FBQUEsWUFDQVEsU0FBU1ksYUFBYWpCLE9BQ3RCLGlCQUNBO0FBQUEsVUFDRjtBQUFBLFVBRUk7QUFBQSxtQ0FBQyxRQUFLLHdCQUFxQixxQ0FBb0Msd0JBQXFCLFFBQU8sV0FBV0gsR0FBRyxXQUFXUSxTQUFTWSxhQUFhakIsUUFBUSxpQkFBaUIsS0FBbks7QUFBQTtBQUFBO0FBQUE7QUFBQSxtQkFBcUs7QUFBQSxZQUNySyx1QkFBQyxVQUFLLHdCQUFxQixxQ0FBb0Msd0JBQXFCLFFBQU8sV0FBVSxlQUFjLDhCQUEyQixTQUFRLDJCQUF5QmdCLElBQUtkLG1CQUFwTDtBQUFBO0FBQUE7QUFBQTtBQUFBLG1CQUEwTDtBQUFBO0FBQUE7QUFBQSxRQVZ6TEY7QUFBQUEsUUFETDtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLE1BWUU7QUFBQSxJQUNGLEtBZkY7QUFBQTtBQUFBO0FBQUE7QUFBQSxXQWdCQSxLQWpCRjtBQUFBO0FBQUE7QUFBQTtBQUFBLFdBa0JBO0FBQUEsT0F4RUY7QUFBQTtBQUFBO0FBQUE7QUFBQSxTQXlFQTtBQUVKO0FBQUNJLEdBdkZ1QkQsV0FBUztBQUFBLFVBQ2RkLGFBQ2lCUyxXQUFXO0FBQUE7QUFBQSxLQUZ2Qks7QUFBUyxJQUFBZTtBQUFBLGFBQUFBLElBQUEiLCJuYW1lcyI6WyJPdXRsZXQiLCJMaW5rIiwidXNlTG9jYXRpb24iLCJTaG9wcGluZ0JhZyIsIkhlYXJ0IiwiSGlzdG9yeSIsIlVzZXIiLCJTcGFya2xlcyIsIkxheW91dEdyaWQiLCJCYWJ5IiwiY24iLCJ1c2VLaWRzTW9kZSIsIm5hdkl0ZW1zIiwicGF0aCIsImljb24iLCJsYWJlbCIsIkFwcExheW91dCIsIl9zIiwibG9jYXRpb24iLCJraWRzTW9kZSIsInNldEtpZHNNb2RlIiwiZG9jdW1lbnQiLCJkb2N1bWVudEVsZW1lbnQiLCJjbGFzc0xpc3QiLCJhZGQiLCJyZW1vdmUiLCJrIiwibWFwIiwiSWNvbiIsImlkIiwicGF0aG5hbWUiLCJfYyJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlcyI6WyJBcHBMYXlvdXQuanN4Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IE91dGxldCwgTGluaywgdXNlTG9jYXRpb24gfSBmcm9tICdyZWFjdC1yb3V0ZXItZG9tJztcbmltcG9ydCB7IFNob3BwaW5nQmFnLCBIZWFydCwgSGlzdG9yeSwgVXNlciwgU3BhcmtsZXMsIExheW91dEdyaWQsIEJhYnkgfSBmcm9tICdsdWNpZGUtcmVhY3QnO1xuaW1wb3J0IHsgY24gfSBmcm9tICdAL2xpYi91dGlscyc7XG5pbXBvcnQgeyB1c2VLaWRzTW9kZSB9IGZyb20gJ0AvbGliL0tpZHNNb2RlQ29udGV4dCc7XG5cbmNvbnN0IG5hdkl0ZW1zID0gW1xueyBwYXRoOiAnLycsIGljb246IFNwYXJrbGVzLCBsYWJlbDogJ0fDqW7DqXJlcicgfSxcbnsgcGF0aDogJy93YXJkcm9iZScsIGljb246IExheW91dEdyaWQsIGxhYmVsOiAnRHJlc3NpbmcnIH0sXG57IHBhdGg6ICcvZmF2b3JpdGVzJywgaWNvbjogSGVhcnQsIGxhYmVsOiAnRmF2b3JpcycgfSxcbnsgcGF0aDogJy9oaXN0b3J5JywgaWNvbjogSGlzdG9yeSwgbGFiZWw6ICdIaXN0b3JpcXVlJyB9LFxueyBwYXRoOiAnL3Byb2ZpbGUnLCBpY29uOiBVc2VyLCBsYWJlbDogJ1Byb2ZpbCcgfV07XG5cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gQXBwTGF5b3V0KCkge1xuICBjb25zdCBsb2NhdGlvbiA9IHVzZUxvY2F0aW9uKCk7XG4gIGNvbnN0IHsga2lkc01vZGUsIHNldEtpZHNNb2RlIH0gPSB1c2VLaWRzTW9kZSgpO1xuXG4gIC8vIEFwcGx5IGtpZHMgdGhlbWUgdG8gcm9vdCBlbGVtZW50XG4gIGlmIChraWRzTW9kZSkge1xuICAgIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5jbGFzc0xpc3QuYWRkKCdraWRzLW1vZGUnKTtcbiAgfSBlbHNlIHtcbiAgICBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuY2xhc3NMaXN0LnJlbW92ZSgna2lkcy1tb2RlJyk7XG4gIH1cblxuICByZXR1cm4gKFxuICAgIDxkaXYgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL2xheW91dC9BcHBMYXlvdXQ6MjY6NFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiIGNsYXNzTmFtZT1cIm1pbi1oLXNjcmVlbiBiZy1iYWNrZ3JvdW5kIGZsZXggZmxleC1jb2xcIj5cbiAgICAgIHsvKiBIZWFkZXIgKi99XG4gICAgICA8aGVhZGVyIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9sYXlvdXQvQXBwTGF5b3V0OjI4OjZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJzdGlja3kgdG9wLTAgei01MCBiZy1iYWNrZ3JvdW5kLzgwIGJhY2tkcm9wLWJsdXIteGwgYm9yZGVyLWIgYm9yZGVyLWJvcmRlci81MFwiPlxuICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9sYXlvdXQvQXBwTGF5b3V0OjI5OjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJtYXgtdy01eGwgbXgtYXV0byBweC00IHB5LTMgZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1iZXR3ZWVuXCI+XG4gICAgICAgICAgPExpbmsgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL2xheW91dC9BcHBMYXlvdXQ6MzA6MTBcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiB0bz1cIi9cIiBjbGFzc05hbWU9XCJmbGV4IGl0ZW1zLWNlbnRlciBnYXAtMi41XCI+XG4gICAgICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9sYXlvdXQvQXBwTGF5b3V0OjMxOjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPXtjbihcInctOSBoLTkgcm91bmRlZC14bCBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciB0cmFuc2l0aW9uLWNvbG9yc1wiLCBraWRzTW9kZSA/IFwiYmctcGluay00MDBcIiA6IFwiYmctcHJpbWFyeVwiKX0+XG4gICAgICAgICAgICAgIHtraWRzTW9kZSA/IDxCYWJ5IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9sYXlvdXQvQXBwTGF5b3V0OjMyOjI2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInctNSBoLTUgdGV4dC13aGl0ZVwiIC8+IDogPFNob3BwaW5nQmFnIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9sYXlvdXQvQXBwTGF5b3V0OjMyOjY4XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cInctNSBoLTUgdGV4dC1wcmltYXJ5LWZvcmVncm91bmRcIiAvPn1cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPHNwYW4gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL2xheW91dC9BcHBMYXlvdXQ6MzQ6MTJcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJmb250LWRpc3BsYXkgZm9udC1ib2xkIHRleHQteGwgdHJhY2tpbmctdGlnaHRcIj5cbiAgICAgICAgICAgICAge2tpZHNNb2RlID8gJ1Nob3BwZXJCb3QnIDogJ1Nob3BwZXJCb3QnfVxuICAgICAgICAgICAgICB7a2lkc01vZGUgJiYgPHNwYW4gZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL2xheW91dC9BcHBMYXlvdXQ6MzY6MjdcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cImZhbHNlXCIgY2xhc3NOYW1lPVwidGV4dC1waW5rLTQwMCB0ZXh0LXNtIGZvbnQtc2VtaWJvbGQgbWwtMVwiPktpZHM8L3NwYW4+fVxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgIDwvTGluaz5cbiAgICAgICAgICB7LyogS2lkcyB0b2dnbGUgKi99XG4gICAgICAgICAgPGJ1dHRvbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvbGF5b3V0L0FwcExheW91dDo0MDoxMFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwidHJ1ZVwiXG4gICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgb25DbGljaz17KCkgPT4gc2V0S2lkc01vZGUoKGspID0+ICFrKX1cbiAgICAgICAgICBjbGFzc05hbWU9e2NuKFxuICAgICAgICAgICAgXCJmbGV4IGl0ZW1zLWNlbnRlciBnYXAtMiBweC0zIHB5LTEuNSByb3VuZGVkLWZ1bGwgYm9yZGVyLTIgdGV4dC14cyBmb250LWJvbGQgdHJhbnNpdGlvbi1hbGxcIixcbiAgICAgICAgICAgIGtpZHNNb2RlID9cbiAgICAgICAgICAgIFwiYm9yZGVyLXBpbmstNDAwIGJnLXBpbmstNTAgdGV4dC1waW5rLTUwMFwiIDpcbiAgICAgICAgICAgIFwiYm9yZGVyLWJvcmRlciB0ZXh0LW11dGVkLWZvcmVncm91bmQgaG92ZXI6Ym9yZGVyLXBpbmstMzAwIGhvdmVyOnRleHQtcGluay00MDBcIlxuICAgICAgICAgICl9PlxuICAgICAgICAgICAgXG4gICAgICAgICAgICA8QmFieSBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvbGF5b3V0L0FwcExheW91dDo1MDoxMlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ3LTQgaC00XCIgLz5cbiAgICAgICAgICAgIDxzcGFuIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9sYXlvdXQvQXBwTGF5b3V0OjUxOjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cImhpZGRlbiBzbTppbmxpbmVcIj5Nb2RlIEtpZHM8L3NwYW4+XG4gICAgICAgICAgPC9idXR0b24+XG5cbiAgICAgICAgICA8bmF2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9sYXlvdXQvQXBwTGF5b3V0OjU0OjEwXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiaGlkZGVuIG1kOmZsZXggaXRlbXMtY2VudGVyIGdhcC0xXCI+XG4gICAgICAgICAgICB7bmF2SXRlbXMubWFwKCh7IHBhdGgsIGljb246IEljb24sIGxhYmVsLCBpZCB9KSA9PlxuICAgICAgICAgICAgPExpbmsgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL2xheW91dC9BcHBMYXlvdXQ6NTY6MTRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIlxuICAgICAgICAgICAga2V5PXtwYXRofVxuICAgICAgICAgICAgdG89e3BhdGh9XG4gICAgICAgICAgICBjbGFzc05hbWU9e2NuKFxuICAgICAgICAgICAgICBcImZsZXggaXRlbXMtY2VudGVyIGdhcC0yIHB4LTMuNSBweS0yIHJvdW5kZWQtbGcgdGV4dC1zbSBmb250LW1lZGl1bSB0cmFuc2l0aW9uLWFsbFwiLFxuICAgICAgICAgICAgICBsb2NhdGlvbi5wYXRobmFtZSA9PT0gcGF0aCA/XG4gICAgICAgICAgICAgIFwiYmctcHJpbWFyeSB0ZXh0LXByaW1hcnktZm9yZWdyb3VuZFwiIDpcbiAgICAgICAgICAgICAgXCJ0ZXh0LW11dGVkLWZvcmVncm91bmQgaG92ZXI6dGV4dC1mb3JlZ3JvdW5kIGhvdmVyOmJnLW11dGVkXCJcbiAgICAgICAgICAgICl9IGRhdGEtY29sbGVjdGlvbi1pdGVtLWZpZWxkPVwibGFiZWxcIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1pZD17aWR9PlxuICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICA8SWNvbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvbGF5b3V0L0FwcExheW91dDo2NjoxNlwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiBjbGFzc05hbWU9XCJ3LTQgaC00XCIgLz5cbiAgICAgICAgICAgICAgICB7bGFiZWx9XG4gICAgICAgICAgICAgIDwvTGluaz5cbiAgICAgICAgICAgICl9XG4gICAgICAgICAgPC9uYXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9oZWFkZXI+XG5cbiAgICAgIHsvKiBNYWluIGNvbnRlbnQgKi99XG4gICAgICA8bWFpbiBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cImNvbXBvbmVudHMvbGF5b3V0L0FwcExheW91dDo3NTo2XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJmYWxzZVwiIGNsYXNzTmFtZT1cImZsZXgtMSBwYi0yMCBtZDpwYi02XCI+XG4gICAgICAgIDxPdXRsZXQgZGF0YS1zb3VyY2UtbG9jYXRpb249XCJjb21wb25lbnRzL2xheW91dC9BcHBMYXlvdXQ6NzY6OFwiIGRhdGEtZHluYW1pYy1jb250ZW50PVwiZmFsc2VcIiAvPlxuICAgICAgPC9tYWluPlxuXG4gICAgICB7LyogTW9iaWxlIGJvdHRvbSBuYXYgKi99XG4gICAgICA8bmF2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9sYXlvdXQvQXBwTGF5b3V0OjgwOjZcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJtZDpoaWRkZW4gZml4ZWQgYm90dG9tLTAgbGVmdC0wIHJpZ2h0LTAgei01MCBiZy1iYWNrZ3JvdW5kLzkwIGJhY2tkcm9wLWJsdXIteGwgYm9yZGVyLXQgYm9yZGVyLWJvcmRlci81MFwiPlxuICAgICAgICA8ZGl2IGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9sYXlvdXQvQXBwTGF5b3V0OjgxOjhcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiBjbGFzc05hbWU9XCJmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWFyb3VuZCBweS0yIHB4LTJcIj5cbiAgICAgICAgICB7bmF2SXRlbXMubWFwKCh7IHBhdGgsIGljb246IEljb24sIGxhYmVsLCBpZCB9KSA9PlxuICAgICAgICAgIDxMaW5rIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9sYXlvdXQvQXBwTGF5b3V0OjgzOjEyXCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCJcbiAgICAgICAgICBrZXk9e3BhdGh9XG4gICAgICAgICAgdG89e3BhdGh9XG4gICAgICAgICAgY2xhc3NOYW1lPXtjbihcbiAgICAgICAgICAgIFwiZmxleCBmbGV4LWNvbCBpdGVtcy1jZW50ZXIgZ2FwLTAuNSBweC0zIHB5LTEuNSByb3VuZGVkLXhsIHRyYW5zaXRpb24tYWxsIHRleHQteHNcIixcbiAgICAgICAgICAgIGxvY2F0aW9uLnBhdGhuYW1lID09PSBwYXRoID9cbiAgICAgICAgICAgIFwidGV4dC1wcmltYXJ5XCIgOlxuICAgICAgICAgICAgXCJ0ZXh0LW11dGVkLWZvcmVncm91bmRcIlxuICAgICAgICAgICl9PlxuICAgICAgICAgICAgXG4gICAgICAgICAgICAgIDxJY29uIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9sYXlvdXQvQXBwTGF5b3V0OjkzOjE0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPXtjbihcInctNSBoLTVcIiwgbG9jYXRpb24ucGF0aG5hbWUgPT09IHBhdGggJiYgXCJmaWxsLXByaW1hcnkvMjBcIil9IC8+XG4gICAgICAgICAgICAgIDxzcGFuIGRhdGEtc291cmNlLWxvY2F0aW9uPVwiY29tcG9uZW50cy9sYXlvdXQvQXBwTGF5b3V0Ojk0OjE0XCIgZGF0YS1keW5hbWljLWNvbnRlbnQ9XCJ0cnVlXCIgY2xhc3NOYW1lPVwiZm9udC1tZWRpdW1cIiBkYXRhLWNvbGxlY3Rpb24taXRlbS1maWVsZD1cImxhYmVsXCIgZGF0YS1jb2xsZWN0aW9uLWl0ZW0taWQ9e2lkfT57bGFiZWx9PC9zcGFuPlxuICAgICAgICAgICAgPC9MaW5rPlxuICAgICAgICAgICl9XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9uYXY+XG4gICAgPC9kaXY+KTtcblxufSJdLCJmaWxlIjoiL2FwcC9zcmMvY29tcG9uZW50cy9sYXlvdXQvQXBwTGF5b3V0LmpzeCJ9