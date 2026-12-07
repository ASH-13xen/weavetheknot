import type { Fonts } from "../scenes/types";
import { rng } from "./math";

export interface CardStyle {
  paper: string;
  shade: string;
  ink: string;
  inkSoft: string;
  foil: string[];
  grain: "dark" | "light";
}

const GOLD = ["#8C6A2E", "#E8CD8A", "#B8893A", "#F7E6B4", "#9C7733", "#E2C27C"];
const ROSE_GOLD = ["#93545A", "#F2C9C1", "#B97A7E", "#FBE4DE", "#A3646A", "#EBB8B0"];

export const CARD_STYLES = {
  peacock: { paper: "#FBF6EC", shade: "rgba(196,160,110,0.30)", ink: "#163A63", inkSoft: "#5B6B7E", foil: GOLD, grain: "dark" },
  diya: { paper: "#FCF5EA", shade: "rgba(190,140,90,0.30)", ink: "#5A2416", inkSoft: "#8A5A48", foil: GOLD, grain: "dark" },
  kabootar: { paper: "#FFF9F6", shade: "rgba(214,160,160,0.28)", ink: "#5A3340", inkSoft: "#8F6B74", foil: ROSE_GOLD, grain: "dark" },
} satisfies Record<string, CardStyle>;

export function makeCanvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = Math.max(2, Math.round(w));
  c.height = Math.max(2, Math.round(h));
  return c;
}

function ctx2d(c: HTMLCanvasElement) {
  const g = c.getContext("2d");
  if (!g) throw new Error("2D canvas is not available");
  return g;
}

function setFont(g: CanvasRenderingContext2D, font: string, spacing: number) {
  g.font = font;
  g.letterSpacing = `${spacing}px`;
}

export interface CardTex {
  tex: HTMLCanvasElement;
  w: number;
  h: number;
  /** Redraws the foil with its moving shine. */
  glint(t: number): void;
}

/** The printed wedding card: paper, ink, and gold foil that catches the light. */
export function makeCard(style: CardStyle, w: number, h: number, fonts: Fonts): CardTex {
  const base = makeCanvas(w, h);
  const foil = makeCanvas(w, h);
  const tmp = makeCanvas(w, h);
  const tex = makeCanvas(w, h);
  const b = ctx2d(base);
  const f = ctx2d(foil);
  const m = ctx2d(tmp);
  const x = ctx2d(tex);
  w = base.width;
  h = base.height;
  const u = w / 100;

  // Paper.
  b.fillStyle = style.paper;
  b.fillRect(0, 0, w, h);
  const vg = b.createRadialGradient(w * 0.5, h * 0.42, w * 0.15, w * 0.5, h * 0.5, w * 0.95);
  vg.addColorStop(0, "rgba(255,255,255,0)");
  vg.addColorStop(1, style.shade);
  b.fillStyle = vg;
  b.fillRect(0, 0, w, h);
  const r = rng(11);
  for (let i = 0; i < 2600; i++) {
    const a = 0.02 + r() * 0.05;
    b.fillStyle = style.grain === "dark" ? `rgba(70,45,20,${a})` : `rgba(255,255,255,${a})`;
    const s = (0.4 + r() * 0.8) * u * 0.3;
    b.fillRect(r() * w, r() * h, s, s);
  }

  // Ink.
  b.textAlign = "center";
  b.textBaseline = "alphabetic";
  b.fillStyle = style.inkSoft;
  setFont(b, `600 ${2.5 * u}px ${fonts.sans}`, 0.55 * u);
  b.fillText("TOGETHER WITH THEIR FAMILIES", w / 2, 70 * u);
  b.fillStyle = style.ink;
  setFont(b, `italic 600 ${7.3 * u}px ${fonts.serif}`, 0);
  b.fillText("You are cordially invited", w / 2, 84 * u);
  setFont(b, `500 ${4.6 * u}px ${fonts.serif}`, 0);
  b.fillText("to celebrate a wedding", w / 2, 93.5 * u);
  b.fillStyle = style.inkSoft;
  setFont(b, `600 ${2.3 * u}px ${fonts.sans}`, 0.6 * u);
  b.fillText("SAVE THE DATE", w / 2, 115 * u);
  b.fillStyle = style.ink;
  setFont(b, `italic 500 ${4.4 * u}px ${fonts.serif}`, 0);
  b.fillText("Winter, 2027", w / 2, 122.5 * u);

  // Foil, drawn white as a mask; coloured gold in glint().
  f.fillStyle = "#fff";
  f.strokeStyle = "#fff";
  f.lineWidth = 0.9 * u;
  f.strokeRect(5 * u, 5 * u, w - 10 * u, h - 10 * u);
  f.lineWidth = 0.35 * u;
  f.strokeRect(7.6 * u, 7.6 * u, w - 15.2 * u, h - 15.2 * u);
  corners(f, w, h, u);
  rosette(f, 50 * u, 30 * u, u);
  f.textAlign = "center";
  setFont(f, `${10 * u}px ${fonts.deva}`, 0);
  f.fillText("शुभ विवाह", w / 2, 58 * u);
  divider(f, w / 2, 103 * u, u);
  for (const dx of [-3, 0, 3]) dot(f, w / 2 + dx * u, 131 * u, 0.55 * u);

  const glint = (t: number) => {
    m.globalCompositeOperation = "source-over";
    m.clearRect(0, 0, w, h);
    m.drawImage(foil, 0, 0);
    m.globalCompositeOperation = "source-in";
    const g = m.createLinearGradient(0, 0, w, h);
    style.foil.forEach((c, i) => g.addColorStop(i / (style.foil.length - 1), c));
    m.fillStyle = g;
    m.fillRect(0, 0, w, h);
    // A band of light that sweeps across the foil every few seconds.
    m.globalCompositeOperation = "source-atop";
    const c = (((t * 0.2) % 1.6) - 0.3) * (w + h);
    const a = c - 0.28 * w;
    const z = c + 0.28 * w;
    const band = m.createLinearGradient(a / 2, a / 2, z / 2, z / 2);
    band.addColorStop(0, "rgba(255,250,225,0)");
    band.addColorStop(0.5, "rgba(255,250,225,0.9)");
    band.addColorStop(1, "rgba(255,250,225,0)");
    m.fillStyle = band;
    m.fillRect(0, 0, w, h);
    m.globalCompositeOperation = "source-over";

    x.clearRect(0, 0, w, h);
    x.drawImage(base, 0, 0);
    x.shadowColor = "rgba(90,60,20,0.35)";
    x.shadowBlur = 0.5 * u;
    x.shadowOffsetY = 0.2 * u;
    x.drawImage(tmp, 0, 0);
    x.shadowColor = "transparent";
    x.shadowBlur = 0;
    x.shadowOffsetY = 0;
  };
  glint(0);
  return { tex, w, h, glint };
}

function dot(g: CanvasRenderingContext2D, x: number, y: number, r: number) {
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
}

function corners(g: CanvasRenderingContext2D, w: number, h: number, u: number) {
  const i = 7.6 * u;
  const list: [number, number, number, number, number][] = [
    [i, i, 1, 1, 0],
    [w - i, i, -1, 1, Math.PI / 2],
    [w - i, h - i, -1, -1, Math.PI],
    [i, h - i, 1, -1, Math.PI * 1.5],
  ];
  g.lineWidth = 0.35 * u;
  for (const [x, y, sx, sy, a] of list) {
    g.beginPath();
    g.arc(x, y, 6 * u, a, a + Math.PI / 2);
    g.stroke();
    g.beginPath();
    g.arc(x, y, 9 * u, a, a + Math.PI / 2);
    g.stroke();
    dot(g, x + sx * 3 * u, y + sy * 3 * u, 0.9 * u);
    g.beginPath();
    g.ellipse(x + sx * 7.5 * u, y + sy * 7.5 * u, 1.7 * u, 0.7 * u, sx * sy > 0 ? Math.PI / 4 : -Math.PI / 4, 0, Math.PI * 2);
    g.fill();
  }
}

function rosette(g: CanvasRenderingContext2D, cx: number, cy: number, u: number) {
  for (let k = 0; k < 12; k++) {
    const a = (k * Math.PI) / 6;
    g.beginPath();
    g.ellipse(cx + Math.cos(a) * 7.4 * u, cy + Math.sin(a) * 7.4 * u, 5 * u, 1.9 * u, a, 0, Math.PI * 2);
    g.fill();
  }
  g.globalCompositeOperation = "destination-out";
  for (let k = 0; k < 12; k++) {
    const a = (k * Math.PI) / 6;
    g.beginPath();
    g.ellipse(cx + Math.cos(a) * 7.6 * u, cy + Math.sin(a) * 7.6 * u, 3.4 * u, 0.8 * u, a, 0, Math.PI * 2);
    g.fill();
  }
  g.globalCompositeOperation = "source-over";
  dot(g, cx, cy, 2.6 * u);
  g.lineWidth = 0.35 * u;
  g.beginPath();
  g.arc(cx, cy, 14 * u, 0, Math.PI * 2);
  g.stroke();
  for (let k = 0; k < 24; k++) {
    const a = (k * Math.PI) / 12;
    dot(g, cx + Math.cos(a) * 16.4 * u, cy + Math.sin(a) * 16.4 * u, 0.5 * u);
  }
}

function divider(g: CanvasRenderingContext2D, cx: number, cy: number, u: number) {
  g.lineWidth = 0.3 * u;
  g.beginPath();
  g.moveTo(cx - 20 * u, cy);
  g.lineTo(cx - 3.5 * u, cy);
  g.moveTo(cx + 3.5 * u, cy);
  g.lineTo(cx + 20 * u, cy);
  g.stroke();
  g.beginPath();
  g.moveTo(cx, cy - 1.8 * u);
  g.lineTo(cx + 1.8 * u, cy);
  g.lineTo(cx, cy + 1.8 * u);
  g.lineTo(cx - 1.8 * u, cy);
  g.closePath();
  g.fill();
  dot(g, cx - 22 * u, cy, 0.6 * u);
  dot(g, cx + 22 * u, cy, 0.6 * u);
}

export type PaperKind = "gold" | "peacock" | "terracotta" | "white" | "dove";

function stops(g: CanvasGradient, colors: string[]) {
  colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c));
}

/** Plain papers that the folded shapes show: the card's own back, or the card once its print has gone. */
export function makePaper(kind: PaperKind, w: number, h: number, seed = 1) {
  const c = makeCanvas(w, h);
  const g = ctx2d(c);
  w = c.width;
  h = c.height;
  const r = rng(seed);
  const u = w / 100;
  if (kind === "gold") {
    const lg = g.createLinearGradient(0, 0, w, h);
    stops(lg, ["#8C6A2E", "#E3C47F", "#B88B3C", "#F4DFA6", "#A27A36", "#E9CD8C"]);
    g.fillStyle = lg;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 320; i++) {
      g.strokeStyle = r() < 0.5 ? `rgba(255,245,210,${0.05 + r() * 0.08})` : `rgba(90,60,20,${0.04 + r() * 0.06})`;
      g.lineWidth = 0.2 + r() * 0.4 * u;
      const y = r() * h;
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(w, y + (r() - 0.5) * 4 * u);
      g.stroke();
    }
  } else if (kind === "peacock") {
    const lg = g.createLinearGradient(0, 0, w, h);
    stops(lg, ["#183A86", "#1C4F96", "#0F5F73", "#1B3F8A"]);
    g.fillStyle = lg;
    g.fillRect(0, 0, w, h);
    g.lineWidth = 0.25 * u;
    for (let i = 0; i < 260; i++) {
      g.strokeStyle = `rgba(150,215,235,${0.06 + r() * 0.1})`;
      const x0 = r() * w;
      const y0 = r() * h;
      const l = (4 + r() * 10) * u;
      g.beginPath();
      g.moveTo(x0, y0);
      g.quadraticCurveTo(x0 + l * 0.5, y0 - l * 0.4, x0 + l, y0 - l * 0.2);
      g.stroke();
    }
    for (let i = 0; i < 90; i++) {
      g.fillStyle = `rgba(235,195,95,${0.15 + r() * 0.2})`;
      g.beginPath();
      g.arc(r() * w, r() * h, (0.3 + r() * 0.5) * u, 0, Math.PI * 2);
      g.fill();
    }
  } else if (kind === "terracotta") {
    const lg = g.createLinearGradient(0, 0, w, h);
    stops(lg, ["#9C4524", "#C26236", "#B5562C", "#A84C27"]);
    g.fillStyle = lg;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) {
      const x0 = r() * w;
      const y0 = r() * h;
      const rr = (4 + r() * 14) * u;
      const rg = g.createRadialGradient(x0, y0, 0, x0, y0, rr);
      const dark = r() < 0.5;
      rg.addColorStop(0, dark ? "rgba(70,25,10,0.12)" : "rgba(240,160,110,0.10)");
      rg.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = rg;
      g.fillRect(x0 - rr, y0 - rr, rr * 2, rr * 2);
    }
    for (let y = 6 * u; y < h; y += 11 * u) {
      g.fillStyle = "rgba(255,240,220,0.8)";
      for (let x = 2 * u; x < w; x += 4.2 * u) {
        g.beginPath();
        g.arc(x, y, 0.55 * u, 0, Math.PI * 2);
        g.fill();
      }
      g.strokeStyle = "rgba(242,193,78,0.85)";
      g.lineWidth = 0.45 * u;
      g.beginPath();
      for (let x = 0; x <= w; x += 3 * u) g.lineTo(x, y + 4 * u + ((x / (3 * u)) % 2 ? 1.4 * u : -1.4 * u));
      g.stroke();
    }
  } else if (kind === "white") {
    const lg = g.createLinearGradient(0, 0, w, h);
    stops(lg, ["#FFFFFF", "#FBF7F1", "#FFFDF9"]);
    g.fillStyle = lg;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1800; i++) {
      g.fillStyle = `rgba(90,70,60,${0.015 + r() * 0.03})`;
      g.fillRect(r() * w, r() * h, 0.3 * u, 0.3 * u);
    }
  } else {
    const lg = g.createLinearGradient(0, 0, w, h);
    stops(lg, ["#E6E8F0", "#CDD1DE", "#DADDE8"]);
    g.fillStyle = lg;
    g.fillRect(0, 0, w, h);
    g.lineWidth = 0.3 * u;
    for (let i = 0; i < 200; i++) {
      g.strokeStyle = r() < 0.5 ? "rgba(255,255,255,0.35)" : "rgba(80,90,120,0.08)";
      const x0 = r() * w;
      const y0 = r() * h;
      g.beginPath();
      g.moveTo(x0, y0);
      g.lineTo(x0 + (5 + r() * 8) * u, y0 + (r() - 0.5) * 3 * u);
      g.stroke();
    }
  }
  return c;
}
