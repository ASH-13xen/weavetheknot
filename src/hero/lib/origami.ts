/**
 * Paper folding with flat triangles. The card is cut into triangles; every
 * shape it folds into (a half fold, a peacock, a lamp, a bird) is the same
 * triangles in other places. Each triangle is drawn as its own piece of the
 * card, stretched by an affine transform, so the print travels with it. A
 * triangle whose corners come round the other way is showing its back.
 */
import { clamp, easeInOut, lerp, smooth } from "./math";

export type P = [number, number];
export type Tri = [P, P, P];

/** Card size in its own units: 1 wide, 1.4 tall, centred on 0. */
export const CARD_W = 1;
export const CARD_H = 1.4;

export interface Key {
  tris: Tri[];
  tone: number[];
  tint: (string | null)[];
  order: number[];
  /** When mixing into this key, how late each facet starts (0 to 1), so a shape builds up piece by piece. */
  delay?: number[];
}

export interface Placement {
  x: number;
  y: number;
  /** CSS pixels for one unit. */
  s: number;
  r: number;
}

export function gridTris(cols: number, rows: number, w = CARD_W, h = CARD_H): Tri[] {
  const out: Tri[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x0 = -w / 2 + (c * w) / cols;
      const x1 = -w / 2 + ((c + 1) * w) / cols;
      const y0 = -h / 2 + (r * h) / rows;
      const y1 = -h / 2 + ((r + 1) * h) / rows;
      const a: P = [x0, y0];
      const b: P = [x1, y0];
      const cc: P = [x1, y1];
      const d: P = [x0, y1];
      if ((r + c) % 2 === 0) out.push([a, b, cc], [a, cc, d]);
      else out.push([a, b, d], [b, cc, d]);
    }
  }
  return out;
}

export const centroid = (t: Tri): P => [(t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][1] + t[1][1] + t[2][1]) / 3];

/** Signed area; the sign tells which way round the corners go. */
export const area = (t: Tri) =>
  ((t[1][0] - t[0][0]) * (t[2][1] - t[0][1]) - (t[2][0] - t[0][0]) * (t[1][1] - t[0][1])) / 2;

/** Folds every triangle on one side of a line over to the other side. */
export function mirror(tris: Tri[], axis: 0 | 1, at: number, side: 1 | -1): Tri[] {
  return tris.map((t) => {
    if ((centroid(t)[axis] - at) * side <= 0) return t;
    return t.map((v) => {
      const n: P = [v[0], v[1]];
      n[axis] = 2 * at - v[axis];
      return n;
    }) as Tri;
  });
}

export const offset = (tris: Tri[], dx: number, dy: number): Tri[] =>
  tris.map((t) => t.map((v) => [v[0] + dx, v[1] + dy]) as Tri);

function normalised(points: P[]): P[] {
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (const [x, y] of points) {
    x0 = Math.min(x0, x);
    y0 = Math.min(y0, y);
    x1 = Math.max(x1, x);
    y1 = Math.max(y1, y);
  }
  const sx = x1 - x0 || 1;
  const sy = y1 - y0 || 1;
  return points.map(([x, y]) => [(x - x0) / sx, (y - y0) / sy]);
}

/** Gives every triangle of `from` the nearest free triangle of `to` (by shape-relative position). */
export function assign(from: Tri[], to: Tri[]): number[] {
  const a = normalised(from.map(centroid));
  const b = normalised(to.map(centroid));
  const pairs: [number, number, number][] = [];
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < b.length; j++) {
      const dx = a[i][0] - b[j][0];
      const dy = a[i][1] - b[j][1];
      pairs.push([dx * dx + dy * dy, i, j]);
    }
  }
  pairs.sort((p, q) => p[0] - q[0] || p[1] - q[1] || p[2] - q[2]);
  const perm = new Array<number>(a.length).fill(-1);
  const used = new Array<boolean>(b.length).fill(false);
  let left = a.length;
  for (const [, i, j] of pairs) {
    if (perm[i] !== -1 || used[j]) continue;
    perm[i] = j;
    used[j] = true;
    if (--left === 0) break;
  }
  return perm;
}

/** True when the corners of `dst` must be swapped to show the wanted side. */
export function needsSwap(src: Tri, dst: Tri, back: boolean) {
  const showsBack = Math.sign(area(src)) * Math.sign(area(dst)) < 0;
  return showsBack !== back;
}

export const applySwap = (t: Tri, swap: boolean): Tri => (swap ? [t[0], t[2], t[1]] : t);

export function orderBy(order: number[], rank: (i: number) => number) {
  return order
    .map((i, k) => [i, rank(i), k] as const)
    .sort((a, b) => a[1] - b[1] || a[2] - b[2])
    .map((x) => x[0]);
}

export function makeKey(tris: Tri[], order?: number[], tone?: number[], tint?: (string | null)[]): Key {
  return {
    tris,
    order: order ?? tris.map((_, i) => i),
    tone: tone ?? tris.map(() => 0),
    tint: tint ?? tris.map(() => null),
  };
}

export interface Mixed extends Key {
  /** 1 = facing us as much as at either end, towards 0 = turned edge-on mid-fold. */
  fore: number[];
}

const STAGGER = 0.5;

/** Delays for a key, bottom facets first: things are built from the ground up. */
export function delayBottomUp(tris: Tri[]): number[] {
  const ys = tris.map((t) => centroid(t)[1]);
  const lo = Math.min(...ys);
  const hi = Math.max(...ys);
  return ys.map((y) => (hi - y) / Math.max(1e-6, hi - lo));
}

export function mixKeys(a: Key, b: Key, t0: number): Mixed {
  const n = a.tris.length;
  const tris: Tri[] = new Array(n);
  const fore: number[] = new Array(n);
  const tone: number[] = new Array(n);
  for (let i = 0; i < n; i++) {
    const t = b.delay && t0 > 0 && t0 < 1 ? smooth(clamp((t0 - b.delay[i] * STAGGER) / (1 - STAGGER))) : t0;
    const ta = a.tris[i];
    const tb = b.tris[i];
    const tri: Tri = [
      [lerp(ta[0][0], tb[0][0], t), lerp(ta[0][1], tb[0][1], t)],
      [lerp(ta[1][0], tb[1][0], t), lerp(ta[1][1], tb[1][1], t)],
      [lerp(ta[2][0], tb[2][0], t), lerp(ta[2][1], tb[2][1], t)],
    ];
    tris[i] = tri;
    const expect = lerp(Math.abs(area(ta)), Math.abs(area(tb)), t);
    fore[i] = expect > 1e-9 ? Math.min(1, Math.abs(area(tri)) / expect) : 1;
    tone[i] = lerp(a.tone[i], b.tone[i], t);
  }
  return { tris, fore, tone, tint: t0 < 0.5 ? a.tint : b.tint, order: t0 < 0.5 ? a.order : b.order };
}

/**
 * Which keys to mix at scroll point p. Each row is [start, end, fromKey, toKey];
 * between rows the last shape holds.
 */
export function pickKeys(p: number, table: [number, number, number, number][]): [number, number, number] {
  let hold = table[0][2];
  for (const [a, b, from, to] of table) {
    if (p < a) return [hold, hold, 0];
    if (p <= b) return [from, to, easeInOut((p - a) / (b - a))];
    hold = to;
  }
  return [hold, hold, 0];
}

export const mixPl = (a: Placement, b: Placement, t: number): Placement => ({
  x: lerp(a.x, b.x, t),
  y: lerp(a.y, b.y, t),
  s: lerp(a.s, b.s, t),
  r: lerp(a.r, b.r, t),
});

export function pointPx(v: P, pl: Placement): P {
  const c = Math.cos(pl.r);
  const s = Math.sin(pl.r);
  return [pl.x + pl.s * (v[0] * c - v[1] * s), pl.y + pl.s * (v[0] * s + v[1] * c)];
}

export const toPx = (tris: Tri[], pl: Placement): Tri[] => tris.map((t) => t.map((v) => pointPx(v, pl)) as Tri);

/** Card units to texture pixels. */
export const srcToTex = (tris: Tri[], tw: number, th: number): Tri[] =>
  tris.map((t) => t.map(([x, y]) => [(x / CARD_W + 0.5) * tw, (y / CARD_H + 0.5) * th]) as Tri);

/** Grows each triangle a little so neighbours overlap and no hairline gaps show. */
export function inflateTris(tris: Tri[], by: number): Tri[] {
  return tris.map((t) => {
    const c = centroid(t);
    return t.map((v) => {
      const dx = v[0] - c[0];
      const dy = v[1] - c[1];
      const d = Math.hypot(dx, dy) || 1;
      return [v[0] + (dx / d) * by, v[1] + (dy / d) * by];
    }) as Tri;
  });
}

export interface Faces {
  front: CanvasImageSource;
  /** Laid over the front, e.g. plain paper replacing the print. */
  front2?: CanvasImageSource;
  front2Alpha?: number;
  back: CanvasImageSource;
}

export function drawFacets(
  ctx: CanvasRenderingContext2D,
  dpr: number,
  src: Tri[],
  clip: Tri[],
  dst: Tri[],
  order: number[],
  faces: Faces,
  tone: number[],
  fore: number[],
  tint: (string | null)[],
  alpha = 1,
  toneAdd = 0,
) {
  const f2 = faces.front2 && (faces.front2Alpha ?? 0) > 0.002 ? faces.front2 : null;
  const f2a = faces.front2Alpha ?? 0;
  ctx.save();
  ctx.globalAlpha = alpha;
  for (const i of order) {
    const s = src[i];
    const d = dst[i];
    const sx1 = s[1][0] - s[0][0];
    const sy1 = s[1][1] - s[0][1];
    const sx2 = s[2][0] - s[0][0];
    const sy2 = s[2][1] - s[0][1];
    const det = sx1 * sy2 - sx2 * sy1;
    if (Math.abs(det) < 1e-9) continue;
    const dx1 = d[1][0] - d[0][0];
    const dy1 = d[1][1] - d[0][1];
    const dx2 = d[2][0] - d[0][0];
    const dy2 = d[2][1] - d[0][1];
    const a = (dx1 * sy2 - dx2 * sy1) / det;
    const c = (dx2 * sx1 - dx1 * sx2) / det;
    const b = (dy1 * sy2 - dy2 * sy1) / det;
    const dd = (dy2 * sx1 - dy1 * sx2) / det;
    const detA = a * dd - b * c;
    if (Math.abs(detA) < 1e-5) continue;
    const e = d[0][0] - a * s[0][0] - c * s[0][1];
    const f = d[0][1] - b * s[0][0] - dd * s[0][1];
    const back = detA < 0;
    ctx.setTransform(dpr * a, dpr * b, dpr * c, dpr * dd, dpr * e, dpr * f);
    const k = clip[i];
    ctx.beginPath();
    ctx.moveTo(k[0][0], k[0][1]);
    ctx.lineTo(k[1][0], k[1][1]);
    ctx.lineTo(k[2][0], k[2][1]);
    ctx.closePath();
    ctx.save();
    ctx.clip();
    ctx.drawImage(back ? faces.back : faces.front, 0, 0);
    if (!back && f2) {
      ctx.globalAlpha = alpha * f2a;
      ctx.drawImage(f2, 0, 0);
      ctx.globalAlpha = alpha;
    }
    const shade = tone[i] + toneAdd - (1 - fore[i]) * 0.6 - (back ? 0.03 : 0);
    if (shade < -0.005) {
      ctx.fillStyle = `rgba(25,12,4,${Math.min(0.88, -shade)})`;
      ctx.fill();
    } else if (shade > 0.005) {
      ctx.fillStyle = `rgba(255,248,230,${Math.min(0.6, shade)})`;
      ctx.fill();
    }
    const ti = tint[i];
    if (ti) {
      ctx.fillStyle = ti;
      ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
