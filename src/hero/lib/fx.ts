/** Small drawings shared by the scenes: shadows, sparkles, a lamp flame, a ball of light. */

export function softShadow(ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, alpha: number) {
  if (alpha <= 0.002 || rx <= 0 || ry <= 0) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  g.addColorStop(0, `rgba(60,35,15,${alpha})`);
  g.addColorStop(0.6, `rgba(60,35,15,${alpha * 0.35})`);
  g.addColorStop(1, "rgba(60,35,15,0)");
  ctx.fillStyle = g;
  ctx.fillRect(-rx, -rx, rx * 2, rx * 2);
  ctx.restore();
}

export function sparkle(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, a: number, color = "255,236,180") {
  if (a <= 0.01) return;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.fillStyle = `rgba(${color},${a})`;
  ctx.beginPath();
  ctx.moveTo(x, y - s);
  ctx.quadraticCurveTo(x, y, x + s, y);
  ctx.quadraticCurveTo(x, y, x, y + s);
  ctx.quadraticCurveTo(x, y, x - s, y);
  ctx.quadraticCurveTo(x, y, x, y - s);
  ctx.fill();
  ctx.restore();
}

function flamePath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, sway: number) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x + w * 1.05, y - h * 0.02, x + w * 0.85 + sway * 0.4, y - h * 0.55, x + sway, y - h);
  ctx.bezierCurveTo(x - w * 0.85 + sway * 0.4, y - h * 0.55, x - w * 1.05, y - h * 0.02, x, y);
  ctx.closePath();
}

/** A diya flame standing on (x, y). size is roughly its width. */
export function drawFlame(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, t: number, power: number) {
  if (power <= 0.001 || size <= 0) return;
  const s = size * power;
  const flick = 1 + 0.07 * Math.sin(t * 13.1) + 0.05 * Math.sin(t * 7.7 + 1.3) + 0.03 * Math.sin(t * 23.3);
  const sway = (0.14 * Math.sin(t * 4.3) + 0.07 * Math.sin(t * 9.1)) * s;
  const h = s * 2.7 * flick;

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const gy = y - h * 0.45;
  const g = ctx.createRadialGradient(x, gy, 0, x, gy, s * 7);
  g.addColorStop(0, `rgba(255,190,90,${0.55 * power})`);
  g.addColorStop(0.35, `rgba(255,140,50,${0.18 * power})`);
  g.addColorStop(1, "rgba(255,120,40,0)");
  ctx.fillStyle = g;
  ctx.fillRect(x - s * 7, gy - s * 7, s * 14, s * 14);
  ctx.restore();

  flamePath(ctx, x, y, s * 0.6, h, sway);
  const o = ctx.createLinearGradient(x, y, x, y - h);
  o.addColorStop(0, "rgba(255,110,25,0.95)");
  o.addColorStop(0.45, "rgba(255,175,60,0.95)");
  o.addColorStop(1, "rgba(255,230,160,0)");
  ctx.fillStyle = o;
  ctx.fill();

  flamePath(ctx, x, y - s * 0.04, s * 0.3, h * 0.56, sway * 0.6);
  const c = ctx.createLinearGradient(x, y, x, y - h * 0.56);
  c.addColorStop(0, "rgba(255,255,245,1)");
  c.addColorStop(1, "rgba(255,240,180,0.25)");
  ctx.fillStyle = c;
  ctx.fill();

  ctx.fillStyle = "rgba(90,120,255,0.45)";
  ctx.beginPath();
  ctx.ellipse(x, y - s * 0.06, s * 0.26, s * 0.16, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function drawOrb(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, alpha: number) {
  if (alpha <= 0.002 || r <= 0) return;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 5);
  g.addColorStop(0, `rgba(255,244,210,${alpha})`);
  g.addColorStop(0.25, `rgba(255,190,90,${0.45 * alpha})`);
  g.addColorStop(1, "rgba(255,150,60,0)");
  ctx.fillStyle = g;
  ctx.fillRect(x - r * 5, y - r * 5, r * 10, r * 10);
  ctx.fillStyle = `rgba(255,255,245,${alpha})`;
  ctx.beginPath();
  ctx.arc(x, y, r * 0.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
