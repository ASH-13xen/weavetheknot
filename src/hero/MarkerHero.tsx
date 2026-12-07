"use client";

/**
 * The home page hero. On the left, a photo of a wedding invitation fills a red field with one
 * wavy edge, and the tagline and buttons sit on it. On the right, on white paper with a faint
 * block-print pattern, a film shows an invite on a phone with every feature in turn. When the
 * loader clears, "in one place!!" writes itself out and the film starts.
 */
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { ALL_DESIGNS_HREF, CREATE_HREF } from "@/landing/content";
import { markHeroReady, onRevealed } from "@/preloader/signals";
import { BRAND } from "./meta";
import { GARLAND_DOTS, GARLAND_INK, type Dot, type Ink } from "./markerArt";
import styles from "./MarkerHero.module.css";

/**
 * The red field's wavy edge, in an 840 × 900 box that runs from the left edge to 120 px past the
 * centre (--split-shift moves it). Its bright border is a stroke, so --split-rim can set its width.
 */
const FIELD = "M0 0H690C726 64 764 150 756 250C748 362 652 424 630 540C610 652 662 764 692 900H0Z";

/** The photo is cut to the field's shape, stretched with it like the red is. */
const FIELD_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 900" preserveAspectRatio="none"><path d="${FIELD}"/></svg>`,
)}")`;

const FEATURES =
  "A link preview in WhatsApp, tap-to-open doors, music, a live countdown, Hindi or English, a card for every function " +
  "with its dress code, directions, add to calendar, RSVP, private events by code, travel and stay, a photo album for " +
  "each function, instant edits with no resending, automatic reminders, the guest list, and designs for every tradition.";

const timing = (at: number, dur?: number) =>
  ({
    animationDelay: `${at}s`,
    ...(dur ? { animationDuration: `${dur}s` } : {}),
  }) as CSSProperties;

function Strokes({ ink }: { ink: Ink[] }) {
  return ink.map((s) => (
    <path key={s.d} className={styles.ink} d={s.d} pathLength={1} strokeWidth={s.w} style={timing(s.at, s.dur)} />
  ));
}

function Dots({ dots }: { dots: Dot[] }) {
  return dots.map((p, i) => (
    <g key={i} className={styles.pop} style={timing(p.at)}>
      <circle cx={p.cx} cy={p.cy} r={p.r} fill={p.ring ? "none" : "currentColor"} strokeWidth={p.ring ? 2.6 : 0} />
      {p.ring && <circle cx={p.cx} cy={p.cy} r={2.2} fill="currentColor" stroke="none" />}
    </g>
  ));
}

export function MarkerHero() {
  const heroRef = useRef<HTMLElement>(null);
  const filmRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const film = filmRef.current;
    if (!hero || !film) return;
    markHeroReady();

    // The film plays once the loader has cleared, and only while it is on screen. With reduced
    // motion it waits for the visitor to press play.
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) film.controls = true;
    let revealed = false;
    let seen = true;
    const sync = () => {
      if (still) return;
      if (revealed && seen) {
        film.muted = true;
        film.play().catch(() => {});
      } else {
        film.pause();
      }
    };

    // Everything starts as the loader clears; with no loader (a repeat visit), straight away.
    const start = () => {
      hero.dataset.on = "1";
      if (!revealed) {
        revealed = true;
        sync();
      }
    };
    const off = onRevealed(start);
    const fallback = window.setTimeout(start, 7000);
    const watch = new IntersectionObserver(
      ([entry]) => {
        seen = entry.isIntersecting;
        sync();
      },
      { threshold: 0.2 },
    );
    watch.observe(film);
    return () => {
      off();
      window.clearTimeout(fallback);
      watch.disconnect();
    };
  }, []);

  return (
    <section ref={heroRef} className={styles.hero} data-on="0">
      <div className={styles.paper} aria-hidden="true" />
      <div className={styles.top}>
        <div className={styles.field} aria-hidden="true">
          <svg className={styles.rim} viewBox="0 0 840 900" preserveAspectRatio="none">
            <path d={FIELD} className={styles.edge} vectorEffect="non-scaling-stroke" />
          </svg>
          <div className={styles.fieldPhoto} style={{ "--mask": FIELD_MASK } as CSSProperties}>
            <div className={styles.photoBox}>
              <Image
                src="/hero/invite-flatlay.jpg"
                alt=""
                fill
                preload
                sizes="(max-width: 820px) 100vw, 60vw"
                className={styles.fieldImg}
              />
            </div>
          </div>
        </div>

        <header className={styles.nav}>
          <Link href="/" className={styles.brand} aria-label={`${BRAND}, home`}>
            <Image
              src="/brand/weave-the-knot-white.png"
              alt=""
              width={720}
              height={185}
              preload
              className={styles.brandImg}
            />
          </Link>
          <nav aria-label="Main" className={styles.links}>
            <a href="#designs">Designs</a>
          </nav>
          <Link href={CREATE_HREF} className={styles.navCta}>
            Create your invite
          </Link>
        </header>

        <div className={styles.copy}>
          <h1 className={styles.title}>
            Every thread
            <br />
            of your big day,{" "}
            <span className={styles.scribble}>
              in one place!!
              <svg className={styles.garland} viewBox="0 0 450 70" aria-hidden="true">
                <Strokes ink={GARLAND_INK} />
                <Dots dots={GARLAND_DOTS} />
              </svg>
            </span>
          </h1>

          <div className={styles.ctas}>
            <Link href={CREATE_HREF} className={styles.primary}>
              Create your invite
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <Link href={ALL_DESIGNS_HREF} className={styles.secondary}>
              See designs
            </Link>
          </div>
          <p className={styles.trust}>No app to install · Every function, one link · Opens in WhatsApp</p>
        </div>
      </div>

      <div className={styles.film}>
        <video
          ref={filmRef}
          muted
          loop
          playsInline
          preload="metadata"
          poster="/reel/poster.jpg"
          width={1080}
          height={1350}
          aria-label="A phone showing a Weave the Knot invite, feature by feature"
          aria-describedby="film-features"
        >
          <source src="/reel/features-720.mp4" type="video/mp4" media="(max-width: 820px)" />
          <source src="/reel/features.mp4" type="video/mp4" />
        </video>
        <p id="film-features" className={styles.srOnly}>
          {FEATURES}
        </p>
      </div>
    </section>
  );
}
