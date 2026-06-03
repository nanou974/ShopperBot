import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/lib/KidsModeContext.jsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=d6934225"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("/app/src/lib/KidsModeContext.jsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
var _s = $RefreshSig$(), _s2 = $RefreshSig$();
import __vite__cjsImport3_react from "/node_modules/.vite/deps/react.js?v=d6934225"; const createContext = __vite__cjsImport3_react["createContext"]; const useContext = __vite__cjsImport3_react["useContext"]; const useState = __vite__cjsImport3_react["useState"];
const KidsModeContext = createContext({ kidsMode: false, setKidsMode: () => {
} });
export function KidsModeProvider({ children }) {
  _s();
  const [kidsMode, setKidsMode] = useState(false);
  return /* @__PURE__ */ jsxDEV(KidsModeContext.Provider, { "data-source-location": "KidsModeContext:8:4", "data-dynamic-content": "true", value: { kidsMode, setKidsMode }, children }, void 0, false, {
    fileName: "/app/src/lib/KidsModeContext.jsx",
    lineNumber: 27,
    columnNumber: 5
  }, this);
}
_s(KidsModeProvider, "OK+MYF8D5Er+/2W3BQtnuTaB1PU=");
_c = KidsModeProvider;
export function useKidsMode() {
  _s2();
  return useContext(KidsModeContext);
}
_s2(useKidsMode, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
var _c;
$RefreshReg$(_c, "KidsModeProvider");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/app/src/lib/KidsModeContext.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/app/src/lib/KidsModeContext.jsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJtYXBwaW5ncyI6IkFBT0k7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBUEosU0FBU0EsZUFBZUMsWUFBWUMsZ0JBQWdCO0FBRXBELE1BQU1DLGtCQUFrQkgsY0FBYyxFQUFFSSxVQUFVLE9BQU9DLGFBQWFBLE1BQU07QUFBQyxFQUFFLENBQUM7QUFFekUsZ0JBQVNDLGlCQUFpQixFQUFFQyxTQUFTLEdBQUc7QUFBQUMsS0FBQTtBQUM3QyxRQUFNLENBQUNKLFVBQVVDLFdBQVcsSUFBSUgsU0FBUyxLQUFLO0FBQzlDLFNBQ0UsdUJBQUMsZ0JBQWdCLFVBQWhCLEVBQXlCLHdCQUFxQix1QkFBc0Isd0JBQXFCLFFBQU8sT0FBTyxFQUFFRSxVQUFVQyxZQUFZLEdBQzdIRSxZQURIO0FBQUE7QUFBQTtBQUFBO0FBQUEsU0FFQTtBQUVKO0FBQUNDLEdBUGVGLGtCQUFnQjtBQUFBLEtBQWhCQTtBQVNULGdCQUFTRyxjQUFjO0FBQUFDLE1BQUE7QUFDNUIsU0FBT1QsV0FBV0UsZUFBZTtBQUNuQztBQUFDTyxJQUZlRCxhQUFXO0FBQUEsSUFBQUU7QUFBQSxhQUFBQSxJQUFBIiwibmFtZXMiOlsiY3JlYXRlQ29udGV4dCIsInVzZUNvbnRleHQiLCJ1c2VTdGF0ZSIsIktpZHNNb2RlQ29udGV4dCIsImtpZHNNb2RlIiwic2V0S2lkc01vZGUiLCJLaWRzTW9kZVByb3ZpZGVyIiwiY2hpbGRyZW4iLCJfcyIsInVzZUtpZHNNb2RlIiwiX3MyIiwiX2MiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZXMiOlsiS2lkc01vZGVDb250ZXh0LmpzeCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBjcmVhdGVDb250ZXh0LCB1c2VDb250ZXh0LCB1c2VTdGF0ZSB9IGZyb20gJ3JlYWN0JztcblxuY29uc3QgS2lkc01vZGVDb250ZXh0ID0gY3JlYXRlQ29udGV4dCh7IGtpZHNNb2RlOiBmYWxzZSwgc2V0S2lkc01vZGU6ICgpID0+IHt9IH0pO1xuXG5leHBvcnQgZnVuY3Rpb24gS2lkc01vZGVQcm92aWRlcih7IGNoaWxkcmVuIH0pIHtcbiAgY29uc3QgW2tpZHNNb2RlLCBzZXRLaWRzTW9kZV0gPSB1c2VTdGF0ZShmYWxzZSk7XG4gIHJldHVybiAoXG4gICAgPEtpZHNNb2RlQ29udGV4dC5Qcm92aWRlciBkYXRhLXNvdXJjZS1sb2NhdGlvbj1cIktpZHNNb2RlQ29udGV4dDo4OjRcIiBkYXRhLWR5bmFtaWMtY29udGVudD1cInRydWVcIiB2YWx1ZT17eyBraWRzTW9kZSwgc2V0S2lkc01vZGUgfX0+XG4gICAgICB7Y2hpbGRyZW59XG4gICAgPC9LaWRzTW9kZUNvbnRleHQuUHJvdmlkZXI+KTtcblxufVxuXG5leHBvcnQgZnVuY3Rpb24gdXNlS2lkc01vZGUoKSB7XG4gIHJldHVybiB1c2VDb250ZXh0KEtpZHNNb2RlQ29udGV4dCk7XG59Il0sImZpbGUiOiIvYXBwL3NyYy9saWIvS2lkc01vZGVDb250ZXh0LmpzeCJ9