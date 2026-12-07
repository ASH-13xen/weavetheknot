/**
 * Logo marks for Paper and Petals. All drawn on a 100 x 100 grid.
 * `tone="light"` is for use on the brand red; `uid` keeps gradient ids apart.
 */

export type Tone = "color" | "light";

export interface MarkProps {
  uid: string;
  size?: number;
  tone?: Tone;
}

export const BRAND_COLORS = {
  ink: "#2B1216",
  red: "#B8142F",
  redDeep: "#86091F",
  redLight: "#D8344B",
  paper: "#F2E4CF",
  ivory: "#FBF6EE",
  gold: "#B98A3E",
  /** The red the light versions sit on. */
  onRed: "#7A0A1D",
};

const K = BRAND_COLORS;

function Svg({ size = 96, children, label }: { size?: number; children: React.ReactNode; label?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{ display: "block", overflow: "visible" }}
    >
      {children}
    </svg>
  );
}

/* ── 1. Folded petal: left half paper, right half petal ─────── */

const PETAL = "M50 92 C22 72 14 40 29 19 C35 10 44 8 50 13 C56 8 65 10 71 19 C86 40 78 72 50 92 Z";
const VEIN = "M50 13 Q55 52 50 92";
const ROUND = "M50 92 C26 74 19 44 31 24 C37 14 45 10 50 10 C55 10 63 14 69 24 C81 44 74 74 50 92 Z";
const ROUND_L = "M50 92 C26 74 19 44 31 24 C37 14 45 10 50 10 Q54 52 50 92 Z";
const ROUND_R = "M50 10 C55 10 63 14 69 24 C81 44 74 74 50 92 Q54 52 50 10 Z";

export function FoldedPetal({ uid, size, tone = "color" }: MarkProps) {
  const light = tone === "light";
  // Fold line through (40, 12.5) at 49 degrees: the top right of the petal is folded over like a page corner.
  const line = "translate(40 12.5) rotate(49)";
  const flip = "translate(40 12.5) rotate(49) scale(1 -1) rotate(-49) translate(-40 -12.5)";
  return (
    <Svg size={size}>
      <defs>
        <clipPath id={`${uid}-up`}>
          <rect x="-200" y="-200" width="400" height="200" transform={line} />
        </clipPath>
        <clipPath id={`${uid}-dn`}>
          <rect x="-200" y="0" width="400" height="200" transform={line} />
        </clipPath>
        <linearGradient id={`${uid}-r`} x1="0.2" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor={K.redLight} />
          <stop offset="1" stopColor={K.redDeep} />
        </linearGradient>
        <linearGradient id={`${uid}-p`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFBF4" />
          <stop offset="1" stopColor="#E6D3B6" />
        </linearGradient>
      </defs>
      <g transform="rotate(-8 50 52)">
        <path d={ROUND} fill={light ? K.ivory : `url(#${uid}-r)`} clipPath={`url(#${uid}-dn)`} />
        <path d="M50 10 Q54 52 50 92" fill="none" stroke={light ? K.onRed : "rgba(60,0,10,0.3)"} strokeWidth={1.6} clipPath={`url(#${uid}-dn)`} />
        <g transform={flip}>
          <g transform="translate(-2.4 1.2)" opacity={light ? 0.35 : 0.28}>
            <path d={ROUND} fill={light ? "#3a0010" : "#3a0010"} clipPath={`url(#${uid}-up)`} />
          </g>
          <path
            d={ROUND}
            fill={light ? "rgba(251,246,238,0.42)" : `url(#${uid}-p)`}
            stroke={light ? K.ivory : "rgba(110,50,30,0.35)"}
            strokeWidth={1.1}
            strokeLinejoin="round"
            clipPath={`url(#${uid}-up)`}
          />
        </g>
      </g>
    </Svg>
  );
}

/* ── 2. Envelope bloom: a petal rising out of an open envelope ─ */

export function EnvelopeBloom({ uid, size, tone = "color" }: MarkProps) {
  const light = tone === "light";
  const line = light ? K.ivory : K.ink;
  return (
    <Svg size={size}>
      <defs>
        <linearGradient id={`${uid}-r`} x1="0.2" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor={K.redLight} />
          <stop offset="1" stopColor={K.redDeep} />
        </linearGradient>
      </defs>
      <path d="M14 47 L50 21 L86 47 Z" fill={light ? "rgba(251,246,238,0.14)" : "#EBD9BE"} stroke={line} strokeWidth={2.6} strokeLinejoin="round" />
      {/* A lotus: two side petals, then the tall middle one. */}
      <path d="M50 70 C36 66 25 54 24 36 C34 40 44 50 50 70 Z" fill={light ? "rgba(251,246,238,0.62)" : K.redDeep} />
      <path d="M50 70 C64 66 75 54 76 36 C66 40 56 50 50 70 Z" fill={light ? "rgba(251,246,238,0.62)" : K.redDeep} />
      <path d="M50 70 C38 61 35 40 42 26 C45 20 48 16 50 13 C52 16 55 20 58 26 C65 40 62 61 50 70 Z" fill={light ? K.ivory : `url(#${uid}-r)`} />
      <path d="M50 15 Q52.5 44 50 68" fill="none" stroke={light ? K.onRed : "rgba(60,0,10,0.4)"} strokeWidth={1.4} strokeLinecap="round" />
      <path
        d="M14 47 L50 71 L86 47 L86 83 Q86 86 83 86 L17 86 Q14 86 14 83 Z"
        fill={light ? K.onRed : K.ivory}
        stroke={line}
        strokeWidth={2.6}
        strokeLinejoin="round"
      />
      <circle cx="50" cy="71" r="3.6" fill={light ? K.ivory : K.gold} />
    </Svg>
  );
}

/* ── 3. Petal P: a letter P that is also a flower on its stem ─ */

/** The parts of the Petal P, on the 100 x 100 grid. The loader draws them one by one. */
export const PETAL_P = {
  bowl: "M41 58 C52 58 71 51 74 35 C77 19 62 8 45 11.5 C43.5 11.8 42.2 12.2 41 12.8 Z",
  vein: "M42.5 55.5 Q59 42 63.5 17",
  leaf: "M40 74 C31 74 24 68.5 21.5 60 C30 60 37 65 40 74 Z",
  /** Drawn from the foot up. */
  stem: "M38 88 V12",
  foot: "M28.5 88 H47.5",
  cap: "M30.5 12.4 H38",
  /** The middle of the bowl, where the petals gather. */
  bowlCentre: [58, 34] as const,
};

export function PetalP({ uid, size, tone = "color", ink }: MarkProps & { ink?: string }) {
  const light = tone === "light";
  const line = ink ?? (light ? K.ivory : K.ink);
  return (
    <Svg size={size}>
      <defs>
        <linearGradient id={`${uid}-r`} x1="0.1" y1="0.1" x2="0.8" y2="0.9">
          <stop offset="0" stopColor={K.redLight} />
          <stop offset="1" stopColor={K.redDeep} />
        </linearGradient>
      </defs>
      <path d={PETAL_P.bowl} fill={light ? K.ivory : `url(#${uid}-r)`} />
      <path d={PETAL_P.vein} fill="none" stroke={light ? K.onRed : "rgba(60,0,10,0.38)"} strokeWidth={1.8} strokeLinecap="round" />
      <path d={PETAL_P.leaf} fill={line} />
      <path d={PETAL_P.stem} stroke={line} strokeWidth={6.4} />
      <path d={`${PETAL_P.foot} ${PETAL_P.cap}`} stroke={line} strokeWidth={2.6} />
    </Svg>
  );
}

/* ── 4. Paper flower: five petals, each folded into a lit and a shaded half ─ */


export function PaperBloom({ uid, size, tone = "color" }: MarkProps) {
  const light = tone === "light";
  const turns = [0, 72, 144, 216, 288];
  return (
    <Svg size={size}>
      <defs>
        <linearGradient id={`${uid}-a`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E2455C" />
          <stop offset="1" stopColor={K.red} />
        </linearGradient>
      </defs>
      {turns.map((a) => (
        <g key={a} transform={`rotate(${a} 50 50) translate(50 50) scale(0.46) translate(-50 -92)`}>
          <path d={ROUND_L} fill={light ? K.ivory : `url(#${uid}-a)`} />
          <path d={ROUND_R} fill={light ? "rgba(251,246,238,0.55)" : K.redDeep} />
          <path d={ROUND} fill="none" stroke={light ? K.onRed : K.ivory} strokeWidth={3.2} strokeLinejoin="round" />
        </g>
      ))}
      <circle cx="50" cy="50" r="7.5" fill={light ? K.onRed : K.gold} stroke={light ? K.ivory : K.ivory} strokeWidth={1.8} />
      <circle cx="50" cy="50" r="2.4" fill={light ? K.ivory : "#F6E3B8"} />
    </Svg>
  );
}

/* ── 5. Wax seal pressed with a petal ─────────────────────── */

function sealPath(): string {
  const n = 30;
  const pts: [number, number][] = [];
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2;
    const r = 43 + 1.8 * Math.sin(k * 2.7) + 1.3 * Math.cos(k * 5.3) + (k % 7 === 3 ? 1.6 : 0);
    pts.push([50 + r * Math.cos(a), 50 + r * Math.sin(a)]);
  }
  const mid = (i: number) => {
    const a = pts[i % n];
    const b = pts[(i + 1) % n];
    return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  };
  const m0 = mid(0);
  let d = `M${m0[0].toFixed(2)} ${m0[1].toFixed(2)}`;
  for (let i = 1; i <= n; i++) {
    const p = pts[i % n];
    const m = mid(i);
    d += ` Q${p[0].toFixed(2)} ${p[1].toFixed(2)} ${m[0].toFixed(2)} ${m[1].toFixed(2)}`;
  }
  return `${d} Z`;
}

const SEAL = sealPath();

export function WaxSeal({ uid, size, tone = "color" }: MarkProps) {
  const light = tone === "light";
  return (
    <Svg size={size}>
      <defs>
        <radialGradient id={`${uid}-s`} cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#D4283F" />
          <stop offset="0.65" stopColor="#A10F28" />
          <stop offset="1" stopColor="#7C081C" />
        </radialGradient>
      </defs>
      <path d={SEAL} fill={light ? K.ivory : `url(#${uid}-s)`} />
      <circle cx="50" cy="50" r="32.5" fill="none" stroke={light ? "rgba(122,10,29,0.35)" : "rgba(60,0,10,0.4)"} strokeWidth={1.4} />
      <circle cx="50" cy="50" r="31" fill="none" stroke={light ? "rgba(122,10,29,0.2)" : "rgba(255,215,215,0.32)"} strokeWidth={1.2} />
      <g transform="translate(50 51) rotate(-14) scale(0.44) translate(-50 -51)">
        <path d={ROUND} fill={light ? "rgba(122,10,29,0.08)" : "rgba(70,0,12,0.28)"} transform="translate(1.5 2.5)" />
        <path
          d={ROUND}
          fill={light ? "rgba(122,10,29,0.06)" : "rgba(255,190,200,0.12)"}
          stroke={light ? K.onRed : "rgba(255,222,226,0.7)"}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <path d="M50 10 Q54 52 50 92" fill="none" stroke={light ? K.onRed : "rgba(255,222,226,0.7)"} strokeWidth={3.4} strokeLinecap="round" />
      </g>
    </Svg>
  );
}

/* ── 6. A single falling petal, used in place of "and" ─────── */

export function PetalGlyph({ uid, size, tone = "color", turn = 28 }: MarkProps & { turn?: number }) {
  const light = tone === "light";
  return (
    <Svg size={size}>
      <defs>
        <linearGradient id={`${uid}-r`} x1="0.2" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor={K.redLight} />
          <stop offset="1" stopColor={K.redDeep} />
        </linearGradient>
      </defs>
      <g transform={`rotate(${turn} 50 52)`}>
        <path d={PETAL} fill={light ? K.ivory : `url(#${uid}-r)`} />
        <path d={VEIN} fill="none" stroke={light ? K.onRed : "rgba(60,0,10,0.35)"} strokeWidth={2.4} strokeLinecap="round" />
      </g>
    </Svg>
  );
}
