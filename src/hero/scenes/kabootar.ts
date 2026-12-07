/**
 * Kabootar: the card folds into a paper pigeon holding a tiny rolled letter.
 * It flies to the phone, lands on top of it and drops the letter in; the
 * screen opens from where the letter lands.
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
  mixKeys,
  mixPl,
  needsSwap,
  offset,
  orderBy,
  pointPx,
  srcToTex,
  toPx,
  type Key,
  type Mixed,
  type P,
  type Placement,
  type Tri,
} from "../lib/origami";
import { clamp, cubic, easeIn, easeInOut, easeOut, lerp, rad, seg, smooth, type Vec } from "../lib/math";
import { softShadow } from "../lib/fx";
import type { Cues, Layout, Scene } from "./types";

const COLS = 4;
const ROWS = 6;
type Pose = "up" | "down" | "fold";

interface Part {
  tris: Tri[];
  back: boolean[];
  tone: number[];
  tint: (string | null)[];
}

function pigeon(pose: Pose): Part {
  const out: Part = { tris: [], back: [], tone: [], tint: [] };
  const add = (t: Tri, back: boolean, tone: number, tint: string | null = null) => {
    out.tris.push(t);
    out.back.push(back);
    out.tone.push(tone);
    out.tint.push(tint);
  };
  const wing = (far: boolean) => {
    const front: P = far ? [0.17, -0.155] : [0.14, -0.13];
    const rear: P = far ? [-0.09, -0.135] : [-0.12, -0.11];
    const spec = pose === "up" ? [-78, -150, 0.56, 0.3] : pose === "down" ? [70, 135, 0.5, 0.28] : [174, 179, 0.42, 0.3];
    const lag = far ? (pose === "up" ? -10 : pose === "down" ? 12 : 0) : 0;
    const roots: P[] = [];
    const tips: P[] = [];
    for (let j = 0; j < 8; j++) {
      const k = j / 7;
      const r: P = [lerp(front[0], rear[0], k), lerp(front[1], rear[1], k)];
      const a = rad(lerp(spec[0], spec[1], k) + lag);
      const len = lerp(spec[2], spec[3], k) * (far ? 0.9 : 1);
      roots.push(r);
      tips.push([r[0] + len * Math.cos(a), r[1] + len * Math.sin(a)]);
    }
    for (let j = 0; j < 7; j++) {
      const tone = far ? -0.2 : j % 2 ? 0.0 : 0.1;
      add([roots[j], tips[j], tips[j + 1]], far, tone);
      add([roots[j], tips[j + 1], roots[j + 1]], far, tone - 0.06);
    }
  };

  wing(true);
  // Tail.
  const bases: P[] = [
    [-0.31, -0.05],
    [-0.32, -0.017],
    [-0.32, 0.017],
    [-0.3, 0.05],
  ];
  const ends: P[] = [
    [-0.6, -0.12],
    [-0.64, -0.04],
    [-0.64, 0.04],
    [-0.6, 0.12],
  ];
  for (let k = 0; k < 3; k++) {
    add([bases[k], ends[k], ends[k + 1]], true, k % 2 ? -0.02 : 0.06);
    add([bases[k], ends[k + 1], bases[k + 1]], true, k % 2 ? -0.08 : 0.0);
  }
  // Body.
  const c: P = [0, -0.01];
  const ring: P[] = [
    [0.3, -0.06],
    [0.2, -0.15],
    [0.0, -0.17],
    [-0.2, -0.12],
    [-0.34, -0.03],
    [-0.22, 0.09],
    [0.02, 0.15],
    [0.22, 0.09],
  ];
  const shades = [0.08, 0.1, 0.08, 0.04, -0.02, -0.1, -0.12, -0.04];
  for (let k = 0; k < 8; k++) add([c, ring[k], ring[(k + 1) % 8]], false, shades[k]);
  // Head.
  const ha: P = [0.27, -0.27];
  const hb: P = [0.38, -0.31];
  const hc: P = [0.45, -0.25];
  const hd: P = [0.42, -0.15];
  add([ring[1], ha, hd], false, 0.06);
  add([ring[1], hd, ring[0]], false, -0.02);
  add([ha, hb, hc], false, 0.12);
  add([ha, hc, hd], false, 0.04);
  // Beak.
  add([hc, [0.54, -0.222], [0.446, -0.205]], false, 0.0, "rgba(232,150,110,0.85)");
  add([[0.446, -0.205], [0.54, -0.222], [0.5, -0.198]], false, -0.1, "rgba(210,120,90,0.85)");
  wing(false);
  return out;
}

function drawLetter(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, rot: number, alpha: number) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;
  const w = s * 0.2;
  const h = s * 0.07;
  const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2);
  g.addColorStop(0, "#FFF8EA");
  g.addColorStop(0.5, "#F3E2C0");
  g.addColorStop(1, "#D2B484");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, w, h, h / 2);
  ctx.fill();
  ctx.fillStyle = "#C9A15B";
  for (const sx of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse((sx * w) / 2, 0, h * 0.18, h / 2, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#C21E3A";
  ctx.fillRect(-h * 0.12, -h / 2, h * 0.24, h);
  ctx.strokeStyle = "#C21E3A";
  ctx.lineWidth = h * 0.12;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, h * 0.4);
  ctx.lineTo(-h * 0.3, h * 0.95);
  ctx.moveTo(0, h * 0.4);
  ctx.lineTo(h * 0.28, h * 0.9);
  ctx.stroke();
  ctx.restore();
}

export function createKabootar(): Scene {
  const src = gridTris(COLS, ROWS);
  let L: Layout | null = null;
  let card: CardTex | null = null;
  let white: HTMLCanvasElement | null = null;
  let dove: HTMLCanvasElement | null = null;
  let srcTex: Tri[] = [];
  let clip: Tri[] = [];
  let k0: Key | null = null;
  let k1: Key | null = null;
  let k2: Key | null = null;
  let up: Key | null = null;
  let down: Key | null = null;
  let fold: Key | null = null;
  let cardPl: Placement = { x: 0, y: 0, s: 1, r: 0 };
  let takeoff: Placement = cardPl;
  let perch: Placement = cardPl;
  let path: [Vec, Vec, Vec, Vec] = [
    [0, 0],
    [0, 0],
    [0, 0],
    [0, 0],
  ];

  return {
    resize(l) {
      L = l;
      const tw = Math.max(64, Math.round(l.card.w * l.dpr));
      const th = Math.round(tw * 1.4);
      card = makeCard(CARD_STYLES.kabootar, tw, th, l.fonts);
      white = makePaper("white", tw, th, 4);
      dove = makePaper("dove", tw, th, 6);
      srcTex = srcToTex(src, card.w, card.h);
      clip = inflateTris(srcTex, 1.3 * l.dpr);

      const ord0 = src.map((_, i) => i);
      const m1 = mirror(src, 0, 0, 1);
      const ord1 = orderBy(ord0, (i) => (centroid(src[i])[0] > 0 ? 1 : 0));
      const m2 = mirror(m1, 1, 0, 1);
      const k2t = offset(m2, 0.25, 0.35);
      const ord2 = orderBy(ord1, (i) => (centroid(m1[i])[1] > 0 ? 1 : 0));
      k0 = makeKey(src, ord0);
      k1 = makeKey(offset(m1, 0.25, 0), ord1);
      k2 = makeKey(k2t, ord2);

      const pu = pigeon("up");
      const pd = pigeon("down");
      const pf = pigeon("fold");
      const perm = assign(k2t, pu.tris);
      const swap = src.map((s, i) => needsSwap(s, pu.tris[perm[i]], pu.back[perm[i]]));
      const order = orderBy(ord0, (i) => perm[i]);
      const tone = src.map((_, i) => pu.tone[perm[i]]);
      const tint = src.map((_, i) => pu.tint[perm[i]]);
      const pose = (part: Part) => makeKey(src.map((_, i) => applySwap(part.tris[perm[i]], swap[i])), order, tone, tint);
      up = pose(pu);
      // Body first, then the wings and tail spread out from it.
      const dist = up.tris.map((t) => Math.hypot(centroid(t)[0], centroid(t)[1] + 0.01));
      const far = Math.max(...dist);
      up.delay = dist.map((d) => d / far);
      down = pose(pd);
      fold = pose(pf);

      cardPl = { x: l.card.cx, y: l.card.cy, s: l.card.w, r: 0 };
      takeoff = { x: l.card.cx + l.card.w * 0.04, y: l.card.cy + l.card.w * 0.08, s: l.card.w * 0.82, r: 0 };
      const ps = l.phone.w * (l.mobile ? 0.66 : 0.62);
      perch = { x: l.phone.x + l.phone.w * 0.36, y: l.phone.y - 0.205 * ps, s: ps, r: 0 };
      path = [
        [takeoff.x, takeoff.y],
        [takeoff.x + l.w * 0.1, Math.max(l.h * 0.14, takeoff.y - l.h * 0.32)],
        [perch.x - l.w * 0.1, Math.max(l.h * 0.14, perch.y - l.h * 0.1)],
        [perch.x, perch.y],
      ];
    },

    draw(ctx, p, t, ptr): Cues {
      const cues: Cues = {
        lit: p > 0.76 ? 1 : 0,
        reveal: easeOut(seg(p, 0.765, 0.87)),
        rx: 0.5,
        ry: 0.42,
        dark: 0,
        copyB: seg(p, 0.84, 0.94),
        on: p > 0.8,
      };
      if (!L || !card || !white || !dove || !k0 || !k1 || !k2 || !up || !down || !fold) return cues;
      const { w, h, dpr } = L;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const idle = 1 - seg(p, 0.02, 0.1);
      const tilt = ptr.active ? clamp((ptr.x - L.card.cx) / L.w, -0.5, 0.5) * 0.1 : 0;
      const cardNow: Placement = { ...cardPl, y: cardPl.y + Math.sin(t * 1.3) * 4 * idle, r: (Math.sin(t * 0.8) * 0.02 + tilt) * idle };

      // Shape.
      const flap = 0.5 + 0.5 * Math.sin(t * 10);
      const flying = mixKeys(up, down, flap);
      let m: Mixed;
      if (p < 0.06) m = mixKeys(k0, k0, 0);
      else if (p < 0.15) m = mixKeys(k0, k1, easeInOut(seg(p, 0.06, 0.15)));
      else if (p < 0.23) m = mixKeys(k1, k2, easeInOut(seg(p, 0.15, 0.23)));
      else if (p < 0.36) m = mixKeys(k2, up, easeInOut(seg(p, 0.23, 0.36)));
      else if (p < 0.38) m = mixKeys(up, flying, seg(p, 0.36, 0.38));
      else if (p < 0.66) m = flying;
      else m = mixKeys(flying, fold, easeOut(seg(p, 0.66, 0.72)));

      // Place.
      let pl: Placement;
      if (p < 0.23) pl = cardNow;
      else if (p < 0.36) pl = mixPl(cardNow, takeoff, easeInOut(seg(p, 0.23, 0.36)));
      else if (p < 0.38) pl = { ...takeoff, y: takeoff.y - Math.sin(t * 10) * 2 };
      else if (p < 0.7) {
        const k = easeInOut(seg(p, 0.38, 0.7));
        const q = cubic(path[0], path[1], path[2], path[3], k);
        const q2 = cubic(path[0], path[1], path[2], path[3], Math.min(1, k + 0.02));
        const ang = Math.atan2(q2[1] - q[1], q2[0] - q[0] + 1e-6);
        const lean = clamp(ang, -0.5, 0.5) * 0.55 * (1 - seg(p, 0.64, 0.7));
        pl = { x: q[0], y: q[1] - Math.sin(t * 10) * 3 * (1 - seg(p, 0.64, 0.7)), s: lerp(takeoff.s, perch.s, k), r: lean };
      } else {
        const bob = Math.sin(t * 2.2);
        pl = { ...perch, y: perch.y - Math.max(0, bob) * 1.5, r: 0.03 * bob };
      }

      const k = smooth(seg(p, 0.23, 0.36));
      const sh = 0.2 * (1 - seg(p, 0.37, 0.45));
      softShadow(
        ctx,
        pl.x,
        lerp(cardPl.y + L.card.h * 0.58, takeoff.y + takeoff.s * 0.5, k),
        lerp(L.card.w * 0.6, takeoff.s * 0.5, k),
        lerp(L.card.w * 0.07, takeoff.s * 0.05, k),
        sh,
      );

      // Legs, once it is on the phone.
      const legs = seg(p, 0.69, 0.72);
      if (legs > 0.01) {
        ctx.save();
        ctx.globalAlpha = legs;
        ctx.strokeStyle = "#D98C8C";
        ctx.lineWidth = Math.max(1.5, pl.s * 0.014);
        ctx.lineCap = "round";
        for (const [a, b] of [
          [
            [-0.01, 0.12],
            [-0.02, 0.205],
          ],
          [
            [0.08, 0.11],
            [0.08, 0.205],
          ],
        ] as [P, P][]) {
          const pa = pointPx(a, pl);
          const pb = pointPx(b, pl);
          ctx.beginPath();
          ctx.moveTo(pa[0], pa[1]);
          ctx.lineTo(pb[0], pb[1]);
          ctx.lineTo(pb[0] + pl.s * 0.035, pb[1]);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (p < 0.3) card.glint(t);
      drawFacets(
        ctx,
        dpr,
        srcTex,
        clip,
        toPx(m.tris, pl),
        m.order,
        { front: card.tex, front2: white, front2Alpha: smooth(seg(p, 0.1, 0.3)), back: dove },
        m.tone,
        m.fore,
        m.tint,
      );

      // Eye.
      const eyeA = seg(p, 0.32, 0.36);
      if (eyeA > 0.01) {
        const e = pointPx([0.392, -0.245], pl);
        ctx.save();
        ctx.globalAlpha = eyeA;
        ctx.fillStyle = "#2A1A20";
        ctx.beginPath();
        ctx.arc(e[0], e[1], Math.max(1.4, pl.s * 0.014), 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(e[0] - pl.s * 0.004, e[1] - pl.s * 0.004, Math.max(0.6, pl.s * 0.004), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // The letter: held in flight, dropped into the phone.
      const hold = seg(p, 0.33, 0.37);
      if (hold > 0.01 && p < 0.79) {
        const held = pointPx([0.05, 0.2], pl);
        const d = seg(p, 0.71, 0.785);
        const target: Vec = [L.screen.cx, L.screen.y + L.screen.h * 0.42];
        const fall = easeIn(d);
        const x = lerp(held[0], target[0], fall);
        const y = lerp(held[1], target[1], fall);
        const sc = lerp(pl.s, pl.s * 0.55, fall) * (0.6 + 0.4 * easeOut(hold));
        drawLetter(ctx, x, y, sc, pl.r + 0.15 + d * 2.4, hold * (1 - seg(p, 0.77, 0.785)));
      }
      return cues;
    },
  };
}
