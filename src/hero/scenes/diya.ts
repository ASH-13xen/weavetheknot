/**
 * Diya: the card folds into a gold and clay lamp. Its wick catches, the page
 * falls into evening, and a small light leaves the flame, floats to the dark
 * phone and lights the invite from inside.
 */
import { CARD_STYLES, makeCard, makePaper, type CardTex } from "../lib/textures";
import {
  applySwap,
  assign,
  centroid,
  drawFacets,
  gridTris,
  inflateTris,
  makeKey,
  mirror,
  delayBottomUp,
  mixKeys,
  mixPl,
  needsSwap,
  offset,
  orderBy,
  pickKeys,
  pointPx,
  srcToTex,
  toPx,
  type Key,
  type P,
  type Placement,
  type Tri,
} from "../lib/origami";
import { clamp, easeInOut, easeOut, lerp, quad, seg, smooth, type Vec } from "../lib/math";
import { drawFlame, drawOrb, softShadow, sparkle } from "../lib/fx";
import type { Cues, Layout, Scene } from "./types";

const COLS = 4;
const ROWS = 6;
const WICK: P = [0.652, -0.086];

interface Part {
  tris: Tri[];
  back: boolean[];
  tone: number[];
  tint: (string | null)[];
}

function lamp(): Part {
  const out: Part = { tris: [], back: [], tone: [], tint: [] };
  const add = (t: Tri, back: boolean, tone: number, tint: string | null = null) => {
    out.tris.push(t);
    out.back.push(back);
    out.tone.push(tone);
    out.tint.push(tint);
  };
  const cx = -0.04;
  const rx = 0.5;
  const ry = 0.085;
  const k = (x: number) => Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2));
  const rimY = (x: number) => ry * k(x);
  const botY = (x: number) => 0.02 + 0.3 * k(x);

  // Foot.
  const t0: P = [-0.17, 0.31];
  const tm: P = [-0.04, 0.318];
  const t1: P = [0.09, 0.31];
  const b0: P = [-0.21, 0.39];
  const bm: P = [-0.04, 0.396];
  const b1: P = [0.13, 0.39];
  add([t0, tm, bm], true, -0.3);
  add([t0, bm, b0], true, -0.36);
  add([tm, t1, b1], true, -0.18);
  add([tm, b1, bm], true, -0.24);
  // Oil, seen from a little above.
  const oc: P = [cx, 0];
  for (let i = 0; i < 12; i++) {
    const a0 = (i * Math.PI) / 6;
    const a1 = ((i + 1) * Math.PI) / 6;
    add([oc, [cx + 0.45 * Math.cos(a0), 0.064 * Math.sin(a0)], [cx + 0.45 * Math.cos(a1), 0.064 * Math.sin(a1)]], false, -0.42, "rgba(80,32,6,0.45)");
  }
  // Clay bowl.
  for (let i = 0; i < 10; i++) {
    const xa = lerp(cx - rx + 0.006, cx + rx - 0.006, i / 10);
    const xb = lerp(cx - rx + 0.006, cx + rx - 0.006, (i + 1) / 10);
    const ta: P = [xa, rimY(xa)];
    const tb: P = [xb, rimY(xb)];
    const ba: P = [xa, botY(xa)];
    const bb: P = [xb, botY(xb)];
    const s = -0.2 + 0.32 * (i / 9);
    add([ta, tb, bb], true, s);
    add([ta, bb, ba], true, s - 0.05);
  }
  // Gold lip along the front of the rim.
  for (let i = 0; i < 4; i++) {
    const a0 = (i * Math.PI) / 4;
    const a1 = ((i + 1) * Math.PI) / 4;
    const o0: P = [cx + rx * Math.cos(a0), ry * Math.sin(a0)];
    const o1: P = [cx + rx * Math.cos(a1), ry * Math.sin(a1)];
    const i0: P = [cx + (rx - 0.035) * Math.cos(a0), (ry - 0.02) * Math.sin(a0)];
    const i1: P = [cx + (rx - 0.035) * Math.cos(a1), (ry - 0.02) * Math.sin(a1)];
    add([i0, o0, o1], false, 0.2);
    add([i0, o1, i1], false, 0.12);
  }
  // Spout, where the wick sits.
  const rr: P = [cx + rx, 0];
  const up: P = [0.49, -0.045];
  const tip: P = [0.665, -0.078];
  const lo: P = [0.53, 0.055];
  const s1: P = [0.4, 0.17];
  const s2: P = [0.47, 0.13];
  add([up, tip, rr], true, 0.12);
  add([rr, tip, lo], true, 0.02);
  add([rr, lo, s1], true, -0.04);
  add([s1, lo, s2], true, -0.08);
  return out;
}

const TABLE: [number, number, number, number][] = [
  [0.06, 0.15, 0, 1],
  [0.15, 0.23, 1, 2],
  [0.23, 0.36, 2, 3],
];

export function createDiya(): Scene {
  const src = gridTris(COLS, ROWS);
  let L: Layout | null = null;
  let card: CardTex | null = null;
  let gold: HTMLCanvasElement | null = null;
  let clay: HTMLCanvasElement | null = null;
  let srcTex: Tri[] = [];
  let clip: Tri[] = [];
  let keys: Key[] = [];
  let cardPl: Placement = { x: 0, y: 0, s: 1, r: 0 };
  let lampPl: Placement = cardPl;

  return {
    resize(l) {
      L = l;
      const tw = Math.max(64, Math.round(l.card.w * l.dpr));
      const th = Math.round(tw * 1.4);
      card = makeCard(CARD_STYLES.diya, tw, th, l.fonts);
      gold = makePaper("gold", tw, th, 7);
      clay = makePaper("terracotta", tw, th, 9);
      srcTex = srcToTex(src, card.w, card.h);
      clip = inflateTris(srcTex, 1.3 * l.dpr);

      const ord0 = src.map((_, i) => i);
      const m1 = mirror(src, 0, 0, 1);
      const k1 = offset(m1, 0.25, 0);
      const ord1 = orderBy(ord0, (i) => (centroid(src[i])[0] > 0 ? 1 : 0));
      const m2 = mirror(m1, 1, 0, 1);
      const k2 = offset(m2, 0.25, 0.35);
      const ord2 = orderBy(ord1, (i) => (centroid(m1[i])[1] > 0 ? 1 : 0));

      const d = lamp();
      const perm = assign(k2, d.tris);
      const k3 = src.map((s, i) => applySwap(d.tris[perm[i]], needsSwap(s, d.tris[perm[i]], d.back[perm[i]])));
      keys = [
        makeKey(src, ord0),
        makeKey(k1, ord1),
        makeKey(k2, ord2),
        {
          ...makeKey(
            k3,
            orderBy(ord0, (i) => perm[i]),
            src.map((_, i) => d.tone[perm[i]]),
            src.map((_, i) => d.tint[perm[i]]),
          ),
          delay: delayBottomUp(k3),
        },
      ];
      cardPl = { x: l.card.cx, y: l.card.cy, s: l.card.w, r: 0 };
      lampPl = { x: l.card.cx - l.card.w * 0.07, y: l.card.cy + l.card.w * 0.2, s: l.card.w * 0.95, r: 0 };
    },

    draw(ctx, p, t, ptr): Cues {
      const dark = smooth(seg(p, 0.29, 0.43));
      const cues: Cues = {
        lit: p > 0.69 ? 1 : 0,
        reveal: easeOut(seg(p, 0.7, 0.84)),
        rx: 0.5,
        ry: 0.5,
        dark,
        copyB: seg(p, 0.84, 0.94),
        on: p > 0.75,
      };
      if (!L || !card || !gold || !clay) return cues;
      const { w, h, dpr } = L;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const [ia, ib, u] = pickKeys(p, TABLE);
      const m = mixKeys(keys[ia], keys[ib], u);
      const idle = 1 - seg(p, 0.02, 0.1);
      const tilt = ptr.active ? clamp((ptr.x - L.card.cx) / L.w, -0.5, 0.5) * 0.1 : 0;
      const cardNow: Placement = { ...cardPl, y: cardPl.y + Math.sin(t * 1.3) * 4 * idle, r: (Math.sin(t * 0.8) * 0.02 + tilt) * idle };
      const pl = p < 0.23 ? cardNow : mixPl(cardNow, lampPl, easeInOut(seg(p, 0.23, 0.36)));

      const ign = easeOut(seg(p, 0.38, 0.46));
      const wick = pointPx(WICK, pl);

      // Warm light on the page around the lamp.
      if (ign > 0 && dark > 0) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        const r = Math.max(w, h) * 0.6;
        const g = ctx.createRadialGradient(wick[0], wick[1], 0, wick[0], wick[1], r);
        const f = 1 + 0.04 * Math.sin(t * 11) + 0.03 * Math.sin(t * 6.3);
        g.addColorStop(0, `rgba(255,160,70,${0.28 * ign * dark * f})`);
        g.addColorStop(0.3, `rgba(255,120,50,${0.1 * ign * dark})`);
        g.addColorStop(1, "rgba(255,100,40,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }

      const k = smooth(seg(p, 0.23, 0.36));
      softShadow(
        ctx,
        pl.x + (p < 0.23 ? 0 : lampPl.s * 0.02),
        lerp(cardPl.y + L.card.h * 0.58, lampPl.y + lampPl.s * 0.41, k),
        lerp(L.card.w * 0.6, lampPl.s * 0.36, k),
        lerp(L.card.w * 0.07, lampPl.s * 0.05, k),
        0.2 * (1 - dark * 0.5),
      );

      if (p < 0.3) card.glint(t);
      drawFacets(
        ctx,
        dpr,
        srcTex,
        clip,
        toPx(m.tris, pl),
        m.order,
        { front: card.tex, front2: gold, front2Alpha: smooth(seg(p, 0.1, 0.28)), back: clay },
        m.tone,
        m.fore,
        m.tint,
        1,
        -0.32 * dark + 0.16 * ign * dark,
      );

      // A spark at the wick, then the flame.
      const spark = seg(p, 0.35, 0.39) * (1 - seg(p, 0.4, 0.44));
      if (spark > 0.01) {
        for (let i = 0; i < 6; i++) {
          const a = i * 1.05 + t * 3;
          const d = lampPl.s * 0.03 * (1 + (i % 3));
          sparkle(ctx, wick[0] + Math.cos(a) * d, wick[1] - Math.abs(Math.sin(a)) * d, lampPl.s * 0.012, spark);
        }
      }
      drawFlame(ctx, wick[0], wick[1], pl.s * 0.062, t, ign);

      // A small light leaves the flame and floats into the phone.
      const ot = seg(p, 0.54, 0.7);
      if (ot > 0 && p < 0.735) {
        const start: Vec = [wick[0], wick[1] - pl.s * 0.14];
        const end: Vec = [L.screen.cx, L.screen.cy];
        const ctrl: Vec = [lerp(start[0], end[0], 0.5), Math.min(start[1], end[1]) - h * 0.22];
        const e = easeInOut(ot);
        const r = Math.max(5, pl.s * 0.028);
        const out = 1 - seg(p, 0.7, 0.735);
        for (let j = 14; j >= 1; j--) {
          const kk = e - j * 0.016;
          if (kk <= 0) continue;
          const q = quad(start, ctrl, end, kk);
          drawOrb(ctx, q[0], q[1], r * (1 - j / 16), 0.35 * (1 - j / 15) * out);
        }
        const q = quad(start, ctrl, end, e);
        drawOrb(ctx, q[0], q[1], r, out);
      }
      // A soft flash where it touches the screen.
      const flash = seg(p, 0.69, 0.72) * (1 - seg(p, 0.73, 0.8));
      if (flash > 0.01) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        const r = L.screen.w * (0.4 + seg(p, 0.69, 0.8));
        const g = ctx.createRadialGradient(L.screen.cx, L.screen.cy, 0, L.screen.cx, L.screen.cy, r);
        g.addColorStop(0, `rgba(255,225,160,${0.55 * flash})`);
        g.addColorStop(1, "rgba(255,180,80,0)");
        ctx.fillStyle = g;
        ctx.fillRect(L.screen.cx - r, L.screen.cy - r, r * 2, r * 2);
        ctx.restore();
      }
      return cues;
    },
  };
}
