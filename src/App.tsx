import HomePage from "./pages/HomePage";
import CityPageView from "./pages/CityPageView";
import LegalPage from "./pages/LegalPage";
import { findRoute } from "./routes";

// Routage minimal : chaque page est pré-rendue en HTML statique au build (voir scripts/prerender.mjs).
function App({ path }: { path: string }) {
  const route = findRoute(path);
  if (route.legal) return <LegalPage />;
  return route.city ? <CityPageView city={route.city} /> : <HomePage />;
}

export default App;
