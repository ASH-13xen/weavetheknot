/**
 * Line art for the feature film: the Sindoor design's arch and doors, a small cover for each
 * design in the gallery, and the icons used on the phone.
 */
import type { CSSProperties } from "react";
import { COUPLE, type Design, type Motif } from "./script";

const IVORY = "#f3d9a8";

/** The Sindoor arch: a jharokha arch in fine double lines with a marigold toran (340 × 480). */
export function SindoorArch({ color = "#a3102a", style }: { color?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 340 480" fill="none" stroke={color} strokeLinecap="round" style={style} aria-hidden="true">
      <path
        d="M14 480V190C14 140 44 112 86 96C128 80 152 58 170 30C188 58 212 80 254 96C296 112 326 140 326 190V480"
        strokeWidth="1.8"
      />
      <path
        d="M26 480V194C26 150 54 124 92 109C130 94 154 74 170 50C186 74 210 94 248 109C286 124 314 150 314 194V480"
        strokeWidth="0.9"
      />
      <path
        d="M20 480V192C20 145 49 118 89 102C129 87 153 66 170 40C187 66 211 87 251 102C291 118 320 145 320 192V480"
        strokeWidth="2.6"
        strokeDasharray="0 11"
      />
      <path d="M170 30C163 22 163 12 170 4C177 12 177 22 170 30Z" fill={color} stroke="none" />
      {/* The toran: marigolds on a string, with three drops. */}
      <path d="M58 170Q170 226 282 170" strokeWidth="6.5" strokeDasharray="0 8.5" stroke="#c41e38" />
      <path d="M58 170Q170 226 282 170" strokeWidth="0.8" />
      {[
        [112, 194],
        [170, 205],
        [228, 194],
      ].map(([x, y]) => (
        <g key={x}>
          <path d={`M${x} ${y}V${y + 16}`} strokeWidth="0.9" />
          <path d={`M${x} ${y + 16}c-4 4-4 9 0 13c4-4 4-9 0-13z`} fill={color} stroke="none" />
        </g>
      ))}
    </svg>
  );
}

/** Both doors of the Sindoor cover, as one picture in screen pixels (390 × 844); each door shows its half. */
export function DoorArt() {
  return (
    <svg viewBox="0 0 390 844" fill="none" stroke={IVORY} strokeLinecap="round" aria-hidden="true">
      <rect x="12" y="56" width="366" height="776" rx="6" strokeWidth="1" />
      <rect x="20" y="64" width="350" height="760" rx="4" strokeWidth="0.6" opacity="0.7" />
      <path
        d="M44 790V338C44 266 94 228 152 206C178 196 189 176 195 146C201 176 212 196 238 206C296 228 346 266 346 338V790"
        strokeWidth="1.6"
      />
      <path
        d="M58 790V342C58 278 104 244 158 224C182 215 191 198 195 174C199 198 208 215 232 224C286 244 332 278 332 342V790"
        strokeWidth="0.8"
      />
      <path
        d="M51 790V340C51 272 99 236 155 215C180 205 190 187 195 160C200 187 210 205 235 215C291 236 339 272 339 340V790"
        strokeWidth="2.4"
        strokeDasharray="0 12"
      />
      <path d="M195 146C189 138 189 128 195 120C201 128 201 138 195 146Z" fill={IVORY} stroke="none" />
      <circle cx="195" cy="470" r="58" strokeWidth="1.2" />
      <circle cx="195" cy="470" r="66" strokeWidth="2.4" strokeDasharray="0 9" />
      <text x="168" y="486" fill={IVORY} stroke="none" textAnchor="middle" fontSize="44" style={{ fontFamily: "var(--font-serif)" }}>
        M
      </text>
      <text x="222" y="486" fill={IVORY} stroke="none" textAnchor="middle" fontSize="44" style={{ fontFamily: "var(--font-serif)" }}>
        A
      </text>
      <text x="195" y="300" fill={IVORY} stroke="none" textAnchor="middle" fontSize="17" style={{ fontFamily: "var(--font-deva)" }}>
        ॥ शुभ विवाह ॥
      </text>
      <path d="M120 600H270" strokeWidth="0.8" />
      <path d="M195 594l6 6-6 6-6-6z" fill={IVORY} stroke="none" />
    </svg>
  );
}

function MotifArt({ motif, ink }: { motif: Motif; ink: string }) {
  const line = { stroke: ink, fill: "none", strokeLinecap: "round" as const };
  switch (motif) {
    case "arch":
      return (
        <g {...line}>
          <path d="M18 372V142C18 106 40 86 72 74C96 65 106 52 110 30C114 52 124 65 148 74C180 86 202 106 202 142V372" strokeWidth="1.4" />
          <path d="M26 372V145C26 113 46 95 76 84C98 76 106 65 110 46C114 65 122 76 144 84C174 95 194 113 194 145V372" strokeWidth="0.7" />
          <path d="M50 128Q110 166 170 128" strokeWidth="4.5" strokeDasharray="0 6.5" />
        </g>
      );
    case "scallop":
      return (
        <g {...line}>
          <rect x="10" y="10" width="200" height="360" rx="4" strokeWidth="0.8" />
          <path d="M26 372V160Q26 122 52 112Q52 86 80 82Q88 56 110 50Q132 56 140 82Q168 86 168 112Q194 122 194 160V372" strokeWidth="1.4" />
          <path d="M34 372V162Q34 130 58 120Q60 96 85 92Q94 68 110 63Q126 68 135 92Q160 96 162 120Q186 130 186 162V372" strokeWidth="0.7" />
        </g>
      );
    case "temple":
      return (
        <g {...line} strokeWidth="1.2">
          <rect x="10" y="10" width="200" height="360" rx="2" strokeWidth="0.8" />
          <rect x="16" y="16" width="188" height="348" rx="2" strokeWidth="0.5" />
          <path d="M60 134H160L152 112H68Z" />
          <path d="M68 112L76 92H144L152 112" />
          <path d="M76 92L84 74H136L144 92" />
          <path d="M84 74L92 58H128L136 74" />
          <circle cx="110" cy="50" r="5" />
          <path d="M40 30V60M180 30V60" strokeWidth="0.8" />
          <path d="M40 60c-5 0-6 8 0 10c6-2 5-10 0-10zM180 60c-5 0-6 8 0 10c6-2 5-10 0-10z" fill={ink} stroke="none" />
        </g>
      );
    case "alpona":
      return (
        <g {...line}>
          <circle cx="110" cy="96" r="58" strokeWidth="1.2" />
          <circle cx="110" cy="96" r="46" strokeWidth="2.6" strokeDasharray="0 7" />
          <circle cx="110" cy="96" r="30" strokeWidth="1" />
          <circle cx="110" cy="96" r="7" fill={ink} stroke="none" />
          {Array.from({ length: 12 }, (_, i) => (
            <ellipse key={i} cx="110" cy="56" rx="4" ry="9" transform={`rotate(${i * 30} 110 96)`} fill={ink} stroke="none" opacity="0.85" />
          ))}
          <path d="M20 370H200M20 362H200" strokeWidth="0.8" />
        </g>
      );
    case "lotus":
      return (
        <g fill={ink}>
          <path d="M110 124C96 108 96 84 110 64C124 84 124 108 110 124Z" />
          <path d="M110 124C92 122 78 108 74 88C92 92 104 104 110 124ZM110 124C128 122 142 108 146 88C128 92 116 104 110 124Z" opacity="0.8" />
          <path d="M110 124C88 128 66 118 56 102C78 100 96 108 110 124ZM110 124C132 128 154 118 164 102C142 100 124 108 110 124Z" opacity="0.6" />
          <rect x="12" y="12" width="196" height="356" rx="6" fill="none" stroke={ink} strokeWidth="2.4" strokeDasharray="0 8" strokeLinecap="round" />
        </g>
      );
    case "jaali":
      return (
        <g {...line}>
          <path d="M24 372V170C24 122 64 98 110 52C156 98 196 122 196 170V372" strokeWidth="1.4" />
          <path d="M32 372V172C32 128 70 106 110 66C150 106 188 128 188 172V372" strokeWidth="0.7" />
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M${50 + i * 20} 150l8 8-8 8-8-8z`} strokeWidth="0.8" />
          ))}
          <circle cx="110" cy="44" r="4" fill={ink} stroke="none" />
        </g>
      );
    default:
      return (
        <g {...line}>
          <rect x="14" y="14" width="192" height="352" strokeWidth="0.7" />
          <path d="M110 70c0-14 10-22 18-22c-2 10-8 18-18 22zM110 70c0-14-10-22-18-22c2 10 8 18 18 22zM110 70V92" strokeWidth="1" />
        </g>
      );
  }
}

/** A design's cover, as shown in the design gallery (220 × 380). */
export function DesignCover({ design }: { design: Design }) {
  const { bg, ink, motif } = design;
  const top = motif === "alpona" || motif === "lotus" || motif === "temple" ? 190 : 196;
  return (
    <svg viewBox="0 0 220 380" aria-hidden="true">
      <rect width="220" height="380" fill={bg} />
      <MotifArt motif={motif} ink={ink} />
      <text x="110" y={top + 8} textAnchor="middle" fill={ink} fontSize="34" style={{ fontFamily: "var(--font-script)" }}>
        {COUPLE.bride}
      </text>
      <text x="110" y={top + 34} textAnchor="middle" fill={ink} fontSize="16" fontStyle="italic" style={{ fontFamily: "var(--font-serif)" }}>
        &amp;
      </text>
      <text x="110" y={top + 70} textAnchor="middle" fill={ink} fontSize="34" style={{ fontFamily: "var(--font-script)" }}>
        {COUPLE.groom}
      </text>
      <text
        x="110"
        y={top + 104}
        textAnchor="middle"
        fill={ink}
        fontSize="10"
        letterSpacing="2"
        style={{ fontFamily: "var(--font-sans)" }}
        opacity="0.85"
      >
        {COUPLE.date}
      </text>
    </svg>
  );
}

/** The picture in the WhatsApp link preview (290 × 150). */
export function PreviewArt() {
  return (
    <svg viewBox="0 0 290 150" aria-hidden="true">
      <defs>
        <radialGradient id="pv" cx="50%" cy="40%" r="70%">
          <stop offset="0" stopColor="#c41e38" />
          <stop offset="1" stopColor="#86091f" />
        </radialGradient>
      </defs>
      <rect width="290" height="150" fill="url(#pv)" />
      <g fill="none" stroke={IVORY} strokeLinecap="round">
        <path d="M85 150V72C85 52 100 42 118 36C132 31 140 22 145 8C150 22 158 31 172 36C190 42 205 52 205 72V150" strokeWidth="1.2" />
        <path d="M91 150V74C91 57 104 48 120 42C133 37 141 29 145 18C149 29 157 37 170 42C186 48 199 57 199 74V150" strokeWidth="0.6" />
        <path d="M14 14H276V136H14Z" strokeWidth="0.6" opacity="0.6" />
        <path d="M30 74Q48 92 30 110M260 74Q242 92 260 110" strokeWidth="2.4" strokeDasharray="0 6" />
      </g>
      <text x="145" y="86" textAnchor="middle" fill={IVORY} fontSize="25" style={{ fontFamily: "var(--font-script)" }}>
        Meera &amp; Arjun
      </text>
      <text x="145" y="112" textAnchor="middle" fill={IVORY} fontSize="8.5" letterSpacing="2.2" style={{ fontFamily: "var(--font-sans)" }}>
        21 · 11 · 2027 · JAIPUR
      </text>
    </svg>
  );
}

const ICONS = {
  pin: "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  cal: "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3 10h18M8 3v4M16 3v4",
  key: "M8 19a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM11 12l9-9M17 6l3 3M14.5 8.5l2 2",
  bed: "M3 19V7M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6M7 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  train: "M9 3h6a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM6 10h12M9 20l-2 2M15 20l2 2",
  car: "M3 16l2.2-5.5A2 2 0 0 1 7 9h10a2 2 0 0 1 1.8 1.5L21 16v3H3zM7 19v2M17 19v2M6.5 15.5h.01M17.5 15.5h.01",
  camera: "M5 7h3l2-3h4l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z",
  upload: "M12 16V4M7 9l5-5 5 5M4 20h16",
  check: "M5 12.5l4.5 4.5L19 7",
  chevron: "M9 6l6 6-6 6",
  back: "M15 6l-6 6 6 6",
  mic: "M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3",
  lock: "M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1zM8 11V7a4 4 0 0 1 7.7-1.5",
  sheet: "M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM4 9h16M4 15h16M10 3v18",
  bell: "M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0",
  users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 20a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 7M21 20a6 6 0 0 0-4.5-5.8",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  edit: "M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4",
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 20, width = 1.8, style }: { name: IconName; size?: number; width?: number; style?: CSSProperties }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
      aria-hidden="true"
    >
      <path d={ICONS[name]} />
    </svg>
  );
}
