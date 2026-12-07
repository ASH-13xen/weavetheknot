"use client";

import { useEffect } from "react";

/**
 * Brings the landing sections in as they scroll into view. Anything marked data-reveal starts
 * hidden and gets data-shown once it is on screen; the CSS (globals.css and the section styles)
 * does the rest. Without JavaScript, or with reduced motion, everything is simply there.
 */
export function Reveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.shown = "";
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    document.documentElement.dataset.reveal = "";
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
