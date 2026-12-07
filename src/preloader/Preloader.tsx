"use client";

/**
 * The loader: the Weave the Knot logo film, once per visit. It covers the page until the film
 * ends, then fades and lets the hero start. If the film can't play, or the visitor has asked
 * for less motion, it shows the finished logo for a moment instead. On a repeat visit in the
 * same session an inline script hides it before the first paint.
 */
import { useEffect, useRef, useState } from "react";
import { BRAND } from "@/hero/meta";
import { markRevealed } from "./signals";
import styles from "./Preloader.module.css";

const SEEN = "wtk-seen";
const FADE_MS = 700;
/** The film runs 3.9 s. However slow the network, the page is never held longer than this. */
const LONGEST_MS = 6500;
/** How long the still logo shows when there is no film. */
const STILL_MS = 1100;

/** Runs while the HTML is parsed: hides the loader on a repeat visit, else stops the page scrolling under it. */
const EARLY = `try{document.documentElement.dataset.loader=sessionStorage.getItem("${SEEN}")==="1"?"skip":"on"}catch(e){document.documentElement.dataset.loader="on"}`;

/**
 * The film's own markup, so the server sends `muted` as an attribute (React sets it only as a
 * property), which lets the browser start it before the page has hydrated.
 */
const FILM = `<video src="/loader/weave-the-knot.mp4" poster="/loader/poster.jpg" width="1280" height="720" autoplay muted playsinline preload="auto" aria-hidden="true"></video>`;

function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const filmRef = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const root = rootRef.current;
    const video = filmRef.current?.querySelector("video");
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN) === "1";
    } catch {
      // Storage blocked: play it every time.
    }

    if (seen || !root || !video) {
      delete html.dataset.loader;
      markRevealed();
      setGone(true);
      return;
    }

    html.dataset.loader = "on";
    const timers: number[] = [];
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      try {
        sessionStorage.setItem(SEEN, "1");
      } catch {
        // Nothing to remember it in.
      }
      markRevealed();
      root.dataset.out = "1";
      delete html.dataset.loader;
      timers.push(window.setTimeout(() => setGone(true), FADE_MS));
    };

    const still = () => {
      root.dataset.still = "1";
      timers.push(window.setTimeout(finish, STILL_MS));
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      video.pause();
      still();
    } else if (video.ended) {
      finish();
    } else {
      video.addEventListener("ended", finish);
      video.addEventListener("error", still);
      video.muted = true;
      video.play().catch(still);
      timers.push(window.setTimeout(finish, LONGEST_MS));
    }

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      video.removeEventListener("ended", finish);
      video.removeEventListener("error", still);
      delete html.dataset.loader;
    };
  }, []);

  if (gone) return null;

  return (
    <>
      <InlineScript html={EARLY} />
      <div ref={rootRef} className={styles.loader} role="status" aria-live="polite">
        <span className={styles.sr}>Loading {BRAND}</span>
        <div className={styles.still} aria-hidden="true" />
        <div ref={filmRef} className={styles.film} dangerouslySetInnerHTML={{ __html: FILM }} />
      </div>
    </>
  );
}
