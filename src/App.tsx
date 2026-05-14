import { useSyncExternalStore } from "react";
import AdmissionsPage from "./pages/AdmissionsPage";
import LandingPage from "./pages/LandingPage";
import { getPathname, subscribeToHistory } from "./navigation";

export default function App() {
  const pathname = useSyncExternalStore(subscribeToHistory, getPathname, () => "/");

  if (pathname === "/admissions" || pathname.startsWith("/admissions/")) {
    return <AdmissionsPage />;
  }

  return <LandingPage />;
}
