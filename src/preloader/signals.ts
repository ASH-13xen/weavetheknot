/** How the hero and the loader tell each other they are ready. */

export const HERO_READY = "pp:hero-ready";
/** The loader has started to clear away and the hero is coming into view. */
export const REVEALED = "pp:revealed";

declare global {
  interface Window {
    __ppHeroReady?: boolean;
    __ppRevealed?: boolean;
  }
}

export function markHeroReady() {
  if (window.__ppHeroReady) return;
  window.__ppHeroReady = true;
  window.dispatchEvent(new Event(HERO_READY));
}

export function onHeroReady(fn: () => void): () => void {
  if (window.__ppHeroReady) {
    fn();
    return () => undefined;
  }
  window.addEventListener(HERO_READY, fn, { once: true });
  return () => window.removeEventListener(HERO_READY, fn);
}

export function markRevealed() {
  if (window.__ppRevealed) return;
  window.__ppRevealed = true;
  window.dispatchEvent(new Event(REVEALED));
}

/** Calls fn once the loader starts to clear, on the next frame if it already has. */
export function onRevealed(fn: () => void): () => void {
  if (window.__ppRevealed) {
    const raf = requestAnimationFrame(fn);
    return () => cancelAnimationFrame(raf);
  }
  window.addEventListener(REVEALED, fn, { once: true });
  return () => window.removeEventListener(REVEALED, fn);
}
