/**
 * Peacock: the printed card folds in half, in half again, opens into a paper
 * peacock and fans its tail. The bird glides to the phone, and the tail's
 * pleats straighten into the screen, which lights up with the invite.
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
import { clamp, easeInOut, lerp, rad, rng, seg, smooth } from "../lib/math";
import { softShadow, sparkle } from "../lib/fx";
import type { Cues, Layout, Scene } from "./types";

const COLS = 4;
const ROWS = 6;
const C: P = [0, 0.18];
const R0 = 0.2;
const R1 = 0.9;
const PLEATS = 16;
const OPEN: [number, number] = [192, 348];
const SHUT: [number, number] = [262, 278];
const at = (r: number, a: number): P => [C[0] + r * Math.cos(a), C[1] + r * Math.sin(a)];

interface Part {
  tris: Tri[];
  back: boolean[];
  tone: number[];
  tint: (string | null)[];
}

function fan(open: number): Part {
  const a0 = rad(lerp(SHUT[0], OPEN[0], open));
  const a1 = rad(lerp(SHUT[1], OPEN[1], open));
  const out: Part = { tris: [], back: [], tone: [], tint: [] };
  for (let k = 0; k < PLEATS; k++) {
    const u0 = a0 + ((a1 - a0) * k) / PLEATS;
    const u1 = a0 + ((a1 - a0) * (k + 1)) / PLEATS;
    const i0 = at(R0, u0);
    const i1 = at(R0, u1);
    const o0 = at(R1, u0);
    const o1 = at(R1, u1);
    out.tris.push([i0, o0, o1], [i0, o1, i1]);
    const b = k % 2 === 1;
    out.back.push(b, b);
    out.tone.push(b ? 0.02 : 0.12, b ? -0.08 : 0.04);
    out.tint.push(null, null);
  }
  return out;
}

function bird(): Part {
  const out: Part = { tris: [], back: [], tone: [], tint: [] };
  const add = (t: Tri, back: boolean, tone: number, tint: string | null = null) => {
    out.tris.push(t);
    out.back.push(back);
    out.tone.push(tone);
    out.tint.push(tint);
  };
  const c: P = [0, 0.19];
  const ring: P[] = [
    [0, -0.02],
    [0.13, 0.09],
    [0.12, 0.3],
    [0, 0.4],
    [-0.12, 0.3],
    [-0.13, 0.09],
  ];
  const shades = [0.14, 0.05, -0.06, -0.14, -0.05, 0.07];
  for (let k = 0; k < 6; k++) add([c, ring[k], ring[(k + 1) % 6]], true, shades[k]);
  const n0: P = [-0.045, 0.01];
  const n1: P = [0.05, 0.01];
  const m0: P = [-0.015, -0.17];
  const m1: P = [0.075, -0.16];
  const t0: P = [0.005, -0.31];
  const t1: P = [0.085, -0.3];
  add([n0, n1, m1], true, 0.12);
  add([n0, m1, m0], true, 0.03);
  add([m0, m1, t1], true, 0.16);
  add([m0, t1, t0], true, 0.07);
  add([t0, t1, [0.08, -0.385]], true, 0.18);
  add([t0, [0.08, -0.385], [0.005, -0.39]], true, 0.09);
  add([[0.08, -0.33], [0.155, -0.35], [0.078, -0.362]], false, 0.05, "rgba(150,95,30,0.25)");
  const tips: P[] = [
    [-0.03, -0.5],
    [0.035, -0.525],
    [0.1, -0.495],
  ];
  const bases = [0.022, 0.04, 0.058];
  for (let k = 0; k < 3; k++) add([[bases[k] - 0.009, -0.385], [bases[k] + 0.009, -0.385], tips[k]], false, 0.12);
  return out;
}

const TABLE: [number, number, number, number][] = [
  [0.06, 0.16, 0, 1],
  [0.16, 0.25, 1, 2],
  [0.25, 0.37, 2, 3],
  [0.37, 0.48, 3, 4],
  [0.68, 0.79, 4, 5],
];

function drawEye(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, a: number, alpha: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  ctx.globalAlpha = alpha;
  const layers: [number, number, string][] = [
    [1.25, 0.95, "#1F8A6A"],
    [0.95, 0.72, "#E6B850"],
    [0.72, 0.56, "#1E6FA8"],
    [0.42, 0.36, "#0E1E4A"],
  ];
  for (const [rx, ry, fill] of layers) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(r * 0.1, 0, r * rx, r * ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.beginPath();
  ctx.arc(-r * 0.1, -r * 0.12, r * 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function createPeacock(): Scene {
  const src = gridTris(COLS, ROWS);
  let L: Layout | null = null;
  let card: CardTex | null = null;
  let gold: HTMLCanvasElement | null = null;
  let blue: HTMLCanvasElement | null = null;
  let srcTex: Tri[] = [];
  let clip: Tri[] = [];
  let keys: Key[] = [];
  let cardPl: Placement = { x: 0, y: 0, s: 1, r: 0 };
  let birdPl: Placement = cardPl;
  let phonePl: Placement = cardPl;
  const sparks = Array.from({ length: 26 }, (_, i) => {
    const r = rng(100 + i);
    return { a: rad(lerp(OPEN[0] + 6, OPEN[1] - 6, r())), d: lerp(0.98, 1.2, r()), s: lerp(0.018, 0.04, r()), ph: r() * 6.28 };
  });

  return {
    resize(l) {
      L = l;
      const tw = Math.max(64, Math.round(l.card.w * l.dpr));
      const th = Math.round(tw * 1.4);
      card = makeCard(CARD_STYLES.peacock, tw, th, l.fonts);
      gold = makePaper("gold", tw, th, 3);
      blue = makePaper("peacock", tw, th, 5);
      srcTex = srcToTex(src, card.w, card.h);
      clip = inflateTris(srcTex, 1.3 * l.dpr);

      const ord0 = src.map((_, i) => i);
      const m1 = mirror(src, 0, 0, 1);
      const k1 = offset(m1, 0.25, 0);
      const ord1 = orderBy(ord0, (i) => (centroid(src[i])[0] > 0 ? 1 : 0));
      const m2 = mirror(m1, 1, 0, 1);
      const k2 = offset(m2, 0.25, 0.35);
      const ord2 = orderBy(ord1, (i) => (centroid(m1[i])[1] > 0 ? 1 : 0));

      const open = fan(1);
      const shut = fan(0);
      const body = bird();
      const openT = [...open.tris, ...body.tris];
      const shutT = [...shut.tris, ...body.tris];
      const back = [...open.back, ...body.back];
      const tone = [...open.tone, ...body.tone];
      const tint = [...open.tint, ...body.tint];
      const perm = assign(k2, shutT);
      const swap = src.map((s, i) => needsSwap(s, openT[perm[i]], back[perm[i]]));
      const k3 = src.map((_, i) => applySwap(shutT[perm[i]], swap[i]));
      const k4 = src.map((_, i) => applySwap(openT[perm[i]], swap[i]));
      const ordBird = orderBy(ord0, (i) => perm[i]);
      const toneBird = src.map((_, i) => tone[perm[i]]);
      const tintBird = src.map((_, i) => tint[perm[i]]);

      cardPl = { x: l.card.cx, y: l.card.cy, s: l.card.w, r: 0 };
      birdPl = { x: l.card.cx, y: l.card.cy + l.card.w * 0.14, s: l.card.w * 0.8, r: 0 };
      phonePl = { x: l.screen.cx, y: l.screen.cy - l.screen.h * 0.04, s: l.screen.w / 1.76, r: 0 };
      const grid = offset(
        gridTris(COLS, ROWS, l.screen.w / phonePl.s, l.screen.h / phonePl.s),
        0,
        (l.screen.cy - phonePl.y) / phonePl.s,
      );
      const perm5 = assign(k4, grid);
      const k5 = src.map((s, i) => applySwap(grid[perm5[i]], needsSwap(s, grid[perm5[i]], false)));

      keys = [
        makeKey(src, ord0),
        makeKey(k1, ord1),
        makeKey(k2, ord2),
        { ...makeKey(k3, ordBird, toneBird, tintBird), delay: delayBottomUp(k3) },
        makeKey(k4, ordBird, toneBird, tintBird),
        makeKey(k5, ord0, src.map(() => 0.22)),
      ];
    },

    draw(ctx, p, t, ptr): Cues {
      const cues: Cues = { lit: seg(p, 0.78, 0.86), reveal: 1, rx: 0.5, ry: 0.5, dark: 0, copyB: seg(p, 0.84, 0.94), on: p > 0.8 };
      if (!L || !card || !gold || !blue) return cues;
      const { w, h, dpr } = L;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const [ia, ib, u] = pickKeys(p, TABLE);
      const m = mixKeys(keys[ia], keys[ib], u);

      const idle = 1 - seg(p, 0.02, 0.1);
      const tilt = ptr.active ? clamp((ptr.x - L.card.cx) / L.w, -0.5, 0.5) * 0.1 : 0;
      const cardNow: Placement = { ...cardPl, y: cardPl.y + Math.sin(t * 1.3) * 4 * idle, r: (Math.sin(t * 0.8) * 0.02 + tilt) * idle };
      const birdNow: Placement = { ...birdPl, y: birdPl.y + Math.sin(t * 1.5) * 3 };
      let pl: Placement;
      if (p < 0.25) pl = cardNow;
      else if (p < 0.37) pl = mixPl(cardNow, birdNow, easeInOut(seg(p, 0.25, 0.37)));
      else if (p < 0.54) pl = birdNow;
      else if (p < 0.68) {
        const k = easeInOut(seg(p, 0.54, 0.68));
        pl = mixPl(birdNow, phonePl, k);
        pl.y -= Math.sin(Math.PI * k) * h * 0.1;
      } else pl = phonePl;

      const shA = 0.2 * (1 - seg(p, 0.52, 0.6));
      if (shA > 0.002) {
        const k = smooth(seg(p, 0.25, 0.37));
        const gy = lerp(cardPl.y + L.card.h * 0.58, birdPl.y + birdPl.s * 0.47, k);
        softShadow(ctx, pl.x, gy, lerp(L.card.w * 0.6, birdPl.s * 0.6, k), lerp(L.card.w * 0.07, birdPl.s * 0.06, k), shA);
      }

      if (p < 0.34) card.glint(t);
      const fade = 1 - seg(p, 0.79, 0.86);
      if (fade > 0.002) {
        const px = toPx(m.tris, pl);
        const clipIt = p > 0.75;
        if (clipIt) {
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(L.screen.x, L.screen.y, L.screen.w, L.screen.h, L.screenRadius);
          ctx.clip();
        }
        drawFacets(
          ctx,
          dpr,
          srcTex,
          clip,
          px,
          m.order,
          { front: card.tex, front2: gold, front2Alpha: smooth(seg(p, 0.1, 0.3)), back: blue },
          m.tone,
          m.fore,
          m.tint,
          fade,
        );
        if (clipIt) ctx.restore();
      }

      // Eyes on the tail, the bird's own eye and crest, and a little sparkle as the tail opens.
      const eyeA = seg(p, 0.41, 0.48) * (1 - seg(p, 0.68, 0.71));
      if (eyeA > 0.01) {
        const open = ia === 3 && ib === 4 ? u : ia >= 4 ? 1 : 0;
        const a0 = rad(lerp(SHUT[0], OPEN[0], open));
        const a1 = rad(lerp(SHUT[1], OPEN[1], open));
        for (let k = 0; k < PLEATS; k++) {
          const a = a0 + ((a1 - a0) * (k + 0.5)) / PLEATS;
          const c = pointPx(at(R1 - 0.085, a), pl);
          drawEye(ctx, c[0], c[1], 0.05 * pl.s, a + pl.r, eyeA);
        }
      }
      const birdA = seg(p, 0.33, 0.37) * (1 - seg(p, 0.68, 0.71));
      if (birdA > 0.01) {
        ctx.save();
        ctx.globalAlpha = birdA;
        ctx.fillStyle = "#E9C46A";
        for (const tip of [[-0.03, -0.5], [0.035, -0.525], [0.1, -0.495]] as P[]) {
          const c = pointPx(tip, pl);
          ctx.beginPath();
          ctx.arc(c[0], c[1], 0.016 * pl.s, 0, Math.PI * 2);
          ctx.fill();
        }
        const e = pointPx([0.045, -0.362], pl);
        ctx.fillStyle = "#FFF8E8";
        ctx.beginPath();
        ctx.arc(e[0], e[1], 0.012 * pl.s, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#111";
        ctx.beginPath();
        ctx.arc(e[0] + 0.003 * pl.s, e[1], 0.006 * pl.s, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      const spA = seg(p, 0.42, 0.47) * (1 - seg(p, 0.55, 0.62));
      if (spA > 0.01) {
        for (const s of sparks) {
          const c = pointPx(at(R1 * s.d, s.a), pl);
          sparkle(ctx, c[0], c[1], s.s * pl.s, spA * (0.5 + 0.5 * Math.sin(t * 5 + s.ph)));
        }
      }
      return cues;
    },
  };
}
