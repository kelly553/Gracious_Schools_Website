/** Tiny client router (no react-router-dom) so `npm install` is not blocked on that package. */

export function navigate(to: string) {
  const next = new URL(to, window.location.origin);
  const nextUrl = `${next.pathname}${next.search}${next.hash}`;
  const cur = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (nextUrl === cur) return;
  window.history.pushState({}, "", nextUrl);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export function getPathname() {
  return window.location.pathname;
}

export function getHash() {
  return window.location.hash;
}

export function subscribeToHistory(cb: () => void) {
  window.addEventListener("popstate", cb);
  return () => window.removeEventListener("popstate", cb);
}
