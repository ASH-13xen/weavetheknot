/**
 * Time for the feature film. Every frame is a pure function of t (seconds), so the film can be
 * played in real time for a preview or stepped frame by frame to record it.
 */

export const FPS = 30;
/** The film's length in seconds. The last frame leads straight back into the first. */
export const LENGTH = 49;

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

/** How far t is through [a, b], from 0 to 1. */
export const span = (t: number, a: number, b: number) => clamp((t - a) / (b - a));

export const mix = (a: number, b: number, p: number) => a + (b - a) * p;

export const easeOut = (p: number) => 1 - (1 - p) ** 3;
export const easeIn = (p: number) => p ** 3;
export const easeInOut = (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
/** Overshoots a little, then settles. */
export const easeBack = (p: number) => 1 + 2.70158 * (p - 1) ** 3 + 1.70158 * (p - 1) ** 2;

/** 1 inside [a, b], fading in over `fade` seconds after a and out over `fade` seconds before b. */
export const during = (t: number, a: number, b: number, fade = 0.3) =>
  Math.min(easeOut(span(t, a, a + fade)), 1 - easeIn(span(t, b - fade, b)));

/** A value that moves between keyframes [time, value], holding before the first and after the last. */
export function keys(t: number, frames: readonly (readonly [number, number])[], ease = easeInOut) {
  if (t <= frames[0][0]) return frames[0][1];
  for (let i = 1; i < frames.length; i++) {
    const [t1, v1] = frames[i];
    if (t <= t1) {
      const [t0, v0] = frames[i - 1];
      return mix(v0, v1, ease(span(t, t0, t1)));
    }
  }
  return frames[frames.length - 1][1];
}

/** A sheet that slides up from the bottom at `up` and back down at `down`: 0 hidden, 1 fully up. */
export const sheet = (t: number, up: number, down: number) =>
  easeOut(span(t, up, up + 0.38)) * (1 - easeIn(span(t, down, down + 0.3)));
