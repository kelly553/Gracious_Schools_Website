import { useState, useSyncExternalStore } from "react";
import { ClientLink } from "./ClientLink";
import { getHash, getPathname, subscribeToHistory } from "../navigation";
import { siteNavLinks } from "../navConfig";
import { LogoMark } from "./SchoolIcons";

function navLinkIsActive(pathname: string, hash: string, to: string) {
  if (to === "/admissions") return pathname === "/admissions";
  if (to === "/contact") return pathname === "/contact";
  if (to === "/") return pathname === "/" && !hash;
  if (to.startsWith("/#")) return pathname === "/" && hash === to.slice(1);
  return false;
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useSyncExternalStore(subscribeToHistory, getPathname, () => "/");
  const hash = useSyncExternalStore(subscribeToHistory, getHash, () => "");

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 font-sans backdrop-blur">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-3 px-4 py-4 sm:px-6 md:grid-cols-[minmax(0,auto)_1fr_minmax(0,auto)] md:gap-4 md:px-8">
        <ClientLink to="/" className="flex min-w-0 shrink-0 items-center gap-2 text-lg font-bold tracking-tight text-navy">
          <LogoMark className="h-9 w-9 sm:h-10 sm:w-10" />
          <span>Gracious Schools</span>
        </ClientLink>
        <nav className="hidden min-w-0 flex-wrap items-center justify-center justify-self-center gap-x-3 gap-y-1 text-sm font-medium text-navy/80 md:flex xl:gap-x-5">
          {siteNavLinks.map((l) => {
            const active = navLinkIsActive(pathname, hash, l.to);
            return (
              <ClientLink
                key={l.to}
                to={l.to}
                className={`text-center transition hover:text-brand-sky ${active ? "rounded-sm border-b-2 border-navy pb-0.5 text-navy" : ""}`}
              >
                {l.labelLine2 ? (
                  <span className="inline-flex flex-col items-center leading-[1.15]">
                    <span>{l.label}</span>
                    <span>{l.labelLine2}</span>
                  </span>
                ) : (
                  l.label
                )}
              </ClientLink>
            );
          })}
        </nav>
        <div className="flex shrink-0 items-center justify-end gap-2 sm:gap-3">
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-navy md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="sr-only">Toggle menu</span>
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
          <ClientLink
            to="/admissions"
            className="rounded-full bg-brand-sky px-4 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-sky-bright sm:px-5"
          >
            Apply to join
          </ClientLink>
        </div>
      </div>
      {menuOpen ? (
        <div id="mobile-nav" className="border-t border-slate-100 bg-white px-4 py-4 md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-3 text-sm font-medium text-navy/90 sm:px-6 lg:px-8">
            {siteNavLinks.map((l) => (
              <ClientLink
                key={l.to}
                to={l.to}
                className="rounded-lg px-2 py-2 hover:bg-cream"
                onClick={() => setMenuOpen(false)}
              >
                {l.labelLine2 ? `${l.label} ${l.labelLine2}` : l.label}
              </ClientLink>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
