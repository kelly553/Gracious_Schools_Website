import { useSyncExternalStore } from "react";
import AdmissionsPage from "./pages/AdmissionsPage";
import ContactPage from "./pages/ContactPage";
import FacilitiesPage from "./pages/FacilitiesPage";
import LandingPage from "./pages/LandingPage";
import { getPathname, subscribeToHistory } from "./navigation";

export default function App() {
  const pathname = useSyncExternalStore(subscribeToHistory, getPathname, () => "/");

  if (pathname === "/admissions" || pathname.startsWith("/admissions/")) {
    return <AdmissionsPage />;
  }
  if (pathname === "/facilities" || pathname.startsWith("/facilities/")) {
    return <FacilitiesPage />;
  }

  if (pathname === "/contact" || pathname.startsWith("/contact/")) {
    return <ContactPage />;
  }

  return <LandingPage />;
}
