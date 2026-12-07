"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import styles from "./HeroStage.module.css";
import { BRAND, VARIANTS, VARIANT_IDS, type VariantId } from "./meta";
import { PhoneInvite } from "./PhoneInvite";
import { createScene } from "./scenes";
import type { Fonts, Layout, Rect } from "./scenes/types";
import { rng } from "./lib/math";
import { PetalP } from "@/brand/marks";
import { markHeroReady } from "@/preloader/signals";

function rectIn(el: Element, root: DOMRect): Rect {
  const r = el.getBoundingClientRect();
  const x = r.left - root.left;
  const y = r.top - root.top;
  return { x, y, w: r.width, h: r.height, cx: x + r.width / 2, cy: y + r.height / 2 };
}

function readFonts(): Fonts {
  const cs = getComputedStyle(document.documentElement);
  const get = (name: string, fallback: string) => cs.getPropertyValue(name).trim() || fallback;
  return {
    serif: get("--font-serif", "Georgia, serif"),
    sans: get("--font-sans", "system-ui, sans-serif"),
    script: get("--font-script", "cursive"),
    deva: get("--font-deva", "serif"),
  };
}

const STARS = (() => {
  const r = rng(3);
  return Array.from({ length: 70 }, () => ({
    left: `${(r() * 100).toFixed(2)}%`,
    top: `${(r() * 70).toFixed(2)}%`,
    size: 1 + r() * 2,
    delay: `${(r() * 4).toFixed(2)}s`,
  }));
})();

export function HeroStage({ id, chooser = true }: { id: VariantId; chooser?: boolean }) {
  const v = VARIANTS[id];
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const copyARef = useRef<HTMLDivElement>(null);
  const copyBRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const canvas = canvasRef.current;
    const cardEl = cardRef.current;
    const phoneEl = phoneRef.current;
    const screenEl = screenRef.current;
    const copyA = copyARef.current;
    const copyB = copyBRef.current;
    if (!section || !sticky || !canvas || !cardEl || !phoneEl || !screenEl || !copyA || !copyB) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) section.dataset.reduce = "1";
    const scene = createScene(id);
    let layout: Layout | null = null;
    let needMeasure = true;
    let alive = true;
    let raf = 0;
    let p = reduce ? 1 : 0;
    const t0 = performance.now();
    let last = t0;
    const ptr = { x: 0, y: 0, active: false };
    let lastB = -1;
    let lastOn = -1;

    const measure = () => {
      const root = sticky.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(root.width * dpr);
      canvas.height = Math.round(root.height * dpr);
      const screen = rectIn(screenEl, root);
      layout = {
        w: root.width,
        h: root.height,
        dpr,
        mobile: root.width < 820,
        card: rectIn(cardEl, root),
        phone: rectIn(phoneEl, root),
        screen,
        screenRadius: screen.w * 0.12,
        fonts: readFonts(),
      };
      scene.resize(layout);
    };

    const frame = (now: number) => {
      if (!alive) return;
      raf = requestAnimationFrame(frame);
      const rect = section.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      if (needMeasure) {
        needMeasure = false;
        measure();
      }
      if (!layout) return;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const span = Math.max(1, rect.height - window.innerHeight);
      const target = reduce ? 1 : Math.min(1, Math.max(0, -rect.top / span));
      p += (target - p) * (1 - Math.exp(-dt * 6));
      if (Math.abs(target - p) < 0.0002) p = target;

      const cues = scene.draw(ctx, p, (now - t0) / 1000, ptr);
      markHeroReady();
      const st = sticky.style;
      st.setProperty("--p", p.toFixed(4));
      st.setProperty("--lit", cues.lit.toFixed(3));
      st.setProperty("--reveal", cues.reveal.toFixed(3));
      st.setProperty("--rx", `${(cues.rx * 100).toFixed(1)}%`);
      st.setProperty("--ry", `${(cues.ry * 100).toFixed(1)}%`);
      st.setProperty("--dark", cues.dark.toFixed(3));
      st.setProperty("--copyB", cues.copyB.toFixed(3));
      const b = cues.copyB > 0.5 ? 1 : 0;
      if (b !== lastB) {
        lastB = b;
        copyA.inert = b === 1;
        copyB.inert = b === 0;
      }
      const on = cues.on ? 1 : 0;
      if (on !== lastOn) {
        lastOn = on;
        sticky.dataset.on = String(on);
      }
    };

    const ro = new ResizeObserver(() => {
      needMeasure = true;
    });
    ro.observe(sticky);
    const onMove = (e: PointerEvent) => {
      const r = sticky.getBoundingClientRect();
      ptr.x = e.clientX - r.left;
      ptr.y = e.clientY - r.top;
      ptr.active = e.pointerType === "mouse";
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // Draw only once the fonts are in, so the card's print is right; never wait long.
    let started = false;
    const start = () => {
      if (started || !alive) return;
      started = true;
      needMeasure = true;
      raf = requestAnimationFrame(frame);
    };
    const f = readFonts();
    Promise.all([
      document.fonts.load(`600 40px ${f.serif}`),
      document.fonts.load(`italic 600 40px ${f.serif}`),
      document.fonts.load(`500 40px ${f.serif}`),
      document.fonts.load(`600 20px ${f.sans}`),
      document.fonts.load(`40px ${f.deva}`, "शुभ विवाह"),
    ])
      .catch(() => undefined)
      .then(start);
    const timer = window.setTimeout(start, 2500);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [id]);

  return (
    <>
      <section ref={sectionRef} className={styles.hero} data-variant={id} style={v.vars as CSSProperties}>
        <div ref={stickyRef} className={styles.sticky} data-on="0">
          <div className={styles.backdrop} aria-hidden="true">
            <div className={styles.day} />
            <div className={styles.night}>
              {id === "diya" &&
                STARS.map((s, i) => (
                  <i
                    key={i}
                    className={styles.star}
                    style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: s.delay }}
                  />
                ))}
            </div>
            {id === "diya" && <div className={styles.dusk} />}
            {id === "kabootar" && (
              <>
                <i className={styles.cloud} style={{ left: "8%", top: "16%", width: 260 }} />
                <i className={styles.cloud} style={{ left: "62%", top: "10%", width: 200, animationDelay: "-6s" }} />
                <i className={styles.cloud} style={{ left: "40%", top: "70%", width: 320, animationDelay: "-12s" }} />
              </>
            )}
            <div className={styles.grain} />
          </div>

          <header className={styles.nav}>
            <Link href="/" className={styles.brand}>
              <span className={styles.brandMark} data-pp-brand-mark>
                <PetalP uid={`nav-${id}`} size={34} ink="currentColor" />
              </span>
              <span className={styles.brandWord}>{BRAND}</span>
            </Link>
            <nav aria-label="Main" className={styles.links}>
              <a href="#designs">Designs</a>
              <a href="#how">How it works</a>
              <a href="#pricing">Pricing</a>
            </nav>
            <a href="#create" className={styles.navCta}>
              Create your invite
            </a>
          </header>

          <div className={styles.copy}>
            <div ref={copyARef} className={styles.copyA}>
              <p className={styles.eyebrow}>
                <span lang="hi" className={styles.deva}>
                  शुभ विवाह
                </span>
                <span className={styles.rule} aria-hidden="true" />
                Digital wedding invitations
              </p>
              <h1 className={styles.title}>
                Your wedding card, <em>reborn as an experience.</em>
              </h1>
              <p className={styles.lead}>
                Send one link on WhatsApp. It opens like a real card, with music, every function, the venue map and RSVPs.
              </p>
              <div className={styles.ctas}>
                <a href="#create" className={styles.primary}>
                  Create your invite
                </a>
                <a href="#designs" className={styles.secondary}>
                  See designs
                </a>
              </div>
              <p className={styles.trust}>
                <span>Opens in WhatsApp</span>
                <span>No app to install</span>
                <span>Every function, one link</span>
              </p>
            </div>
            <div ref={copyBRef} className={styles.copyB} inert>
              <h2 className={styles.title}>
                {v.endTitle} <em>{v.endEm}</em>
              </h2>
              <p className={styles.lead}>{v.endText}</p>
              <div className={styles.ctas}>
                <a href="#create" className={styles.primary}>
                  Create your invite
                </a>
                <a href="#designs" className={styles.secondary}>
                  See designs
                </a>
              </div>
            </div>
          </div>

          <div ref={cardRef} className={styles.cardSlot} data-pp-card aria-hidden="true" />
          <div ref={phoneRef} className={styles.phone} aria-hidden="true">
            <div ref={screenRef} className={styles.screen}>
              <div className={styles.screenOn}>
                <PhoneInvite theme={id} />
              </div>
              <div className={styles.glass} />
            </div>
          </div>
          <canvas ref={canvasRef} className={styles.fx} aria-hidden="true" />
          <div className={styles.hint} aria-hidden="true">
            <span>Scroll</span>
            <i />
          </div>
        </div>
      </section>

      <section className={styles.after} id="how" style={v.vars as CSSProperties}>
        <div className={styles.afterInner}>
          <p className={styles.afterKicker}>The rest of the landing page continues here</p>
          <h2 className={styles.afterTitle}>How it works</h2>
          <ol className={styles.steps}>
            <li>
              <b>Pick a design</b>
              <span>Royal, floral, minimal and more, each one made to move.</span>
            </li>
            <li>
              <b>Add your functions</b>
              <span>Haldi to reception, with times, venues and dress codes.</span>
            </li>
            <li>
              <b>Share one link</b>
              <span>Send it on WhatsApp. RSVPs come straight back to you.</span>
            </li>
          </ol>
        </div>
      </section>

      {chooser && (
        <nav aria-label="Hero options" className={styles.switcher}>
          <Link href="/options">All</Link>
          {VARIANT_IDS.map((vid) => (
            <Link key={vid} href={`/${vid}`} aria-current={vid === id ? "page" : undefined}>
              {VARIANTS[vid].name}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}
