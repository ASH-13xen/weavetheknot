/**
 * Drawings for the home hero: the garland under "in one place!!". The same on the server and in
 * the browser.
 */

const n = (v: number) => Math.round(v * 10) / 10;

/** One stroke that draws itself in: when it starts, how long it takes, and how thick it is. */
export interface Ink {
  d: string;
  at: number;
  dur: number;
  w: number;
}

/** A dot that pops in, filled or as a ring. */
export interface Dot {
  cx: number;
  cy: number;
  r: number;
  at: number;
  ring?: boolean;
}

/* ── The garland under "in one place!!", in a 450 × 70 box ───────────────────── */

export const GARLAND_INK: Ink[] = [
  { d: "M6 8Q226 70 446 4", at: 1.85, dur: 0.8, w: 3 },
  { d: "M6 8L3 34", at: 2.5, dur: 0.2, w: 2.6 },
  { d: "M446 4L450 30", at: 2.55, dur: 0.2, w: 2.6 },
];

export const GARLAND_DOTS: Dot[] = [
  ...Array.from({ length: 12 }, (_, i) => {
    const t = i / 11;
    const x = (1 - t) ** 2 * 6 + 2 * (1 - t) * t * 226 + t * t * 446;
    const y = (1 - t) ** 2 * 8 + 2 * (1 - t) * t * 70 + t * t * 4 + 2;
    return {
      cx: n(x),
      cy: n(y),
      r: 7.5,
      ring: i % 3 !== 1,
      at: Math.round((2 + i * 0.06) * 100) / 100,
    };
  }),
  { cx: 3, cy: 40, r: 4.5, at: 2.7 },
  { cx: 450, cy: 36, r: 4.5, at: 2.75 },
];
