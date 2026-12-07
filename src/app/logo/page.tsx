import type { Metadata } from "next";
import type { CSSProperties, ComponentType } from "react";
import {
  EnvelopeBloom,
  FoldedPetal,
  PetalP,
  PaperBloom,
  PetalGlyph,
  WaxSeal,
  type MarkProps,
  type Tone,
} from "@/brand/marks";
import styles from "./logo.module.css";

export const metadata: Metadata = { title: "Logo options" };

type Layout = "row" | "stack" | "word";

interface Option {
  n: number;
  name: string;
  idea: string;
  Mark: ComponentType<MarkProps>;
  layout: Layout;
  caps?: boolean;
  tagline?: boolean;
}

const OPTIONS: Option[] = [
  {
    n: 1,
    name: "Folded petal",
    idea: "A red petal with its tip folded over like the corner of a page, showing paper underneath. Petal and paper in one shape.",
    Mark: FoldedPetal,
    layout: "row",
  },
  {
    n: 2,
    name: "Envelope bloom",
    idea: "A lotus rising out of an open envelope with a small gold seal. An invitation that blooms, with an Indian flower.",
    Mark: EnvelopeBloom,
    layout: "stack",
    tagline: true,
  },
  {
    n: 3,
    name: "Petal P",
    idea: "The letter P drawn as a flower: the upright is the stem, the bowl is a red petal, with one small leaf.",
    Mark: PetalP,
    layout: "stack",
    caps: true,
  },
  {
    n: 4,
    name: "Paper flower",
    idea: "A five-petal flower folded from paper: each petal has a lit half and a shaded half, around a gold centre.",
    Mark: PaperBloom,
    layout: "row",
  },
  {
    n: 5,
    name: "Wax seal",
    idea: "The red wax seal that closes a wedding envelope, pressed with a petal. Strong as a profile picture.",
    Mark: WaxSeal,
    layout: "row",
  },
  {
    n: 6,
    name: "Wordmark",
    idea: "No symbol, just the name, with a falling petal in place of the word 'and'. The petal alone is the icon.",
    Mark: PetalGlyph,
    layout: "word",
    tagline: true,
  },
];

function Name({ caps, tone, uid, word }: { caps?: boolean; tone: Tone; uid: string; word?: boolean }) {
  if (word) {
    return (
      <span className={styles.name}>
        Paper
        <span className={styles.glyph}>
          <PetalGlyph uid={`${uid}-g`} tone={tone} size={100} />
        </span>
        Petals
      </span>
    );
  }
  if (caps) return <span className={styles.caps}>Paper and Petals</span>;
  return (
    <span className={styles.name}>
      Paper <em>and</em> Petals
    </span>
  );
}

function Lockup({ o, tone, scale, uid }: { o: Option; tone: Tone; scale: number; uid: string }) {
  const style = { "--s": scale } as CSSProperties;
  return (
    <div className={`${styles.lockup} ${styles[o.layout]}`} data-tone={tone} style={style}>
      {o.layout !== "word" && <o.Mark uid={`${uid}-m`} tone={tone} size={(o.layout === "row" ? 78 : 96) * scale} />}
      <div className={styles.words}>
        <Name caps={o.caps} tone={tone} uid={uid} word={o.layout === "word"} />
        {o.tagline && <span className={styles.tag}>Digital wedding invitations</span>}
      </div>
    </div>
  );
}

export default function LogoPage() {
  return (
    <main className={styles.page}>
      <header className={styles.head}>
        <p className={styles.kicker}>Paper and Petals · logo options</p>
        <h1 className={styles.title}>Six ways to sign the name.</h1>
        <p className={styles.lead}>
          Each option is shown large, on the brand red, as a round profile picture (how it appears on WhatsApp and
          Instagram) and at browser-tab size.
        </p>
      </header>

      <ol className={styles.grid}>
        {OPTIONS.map((o) => (
          <li key={o.n} className={styles.card}>
            <div className={styles.meta}>
              <span className={styles.num}>Option {o.n}</span>
              <h2 className={styles.optName}>{o.name}</h2>
              <p className={styles.idea}>{o.idea}</p>
            </div>

            <div className={styles.hero}>
              <Lockup o={o} tone="color" scale={1} uid={`o${o.n}a`} />
            </div>

            <div className={styles.uses}>
              <div className={styles.onRed}>
                <Lockup o={o} tone="light" scale={0.62} uid={`o${o.n}b`} />
              </div>
              <div className={styles.icons}>
                <figure>
                  <span className={styles.avatar}>
                    <o.Mark uid={`o${o.n}c`} size={o.n === 5 ? 70 : 50} />
                  </span>
                  <figcaption>Profile</figcaption>
                </figure>
                <figure>
                  <span className={`${styles.avatar} ${styles.avatarRed}`}>
                    <o.Mark uid={`o${o.n}d`} tone="light" size={o.n === 5 ? 70 : 50} />
                  </span>
                  <figcaption>On red</figcaption>
                </figure>
                <figure>
                  <span className={styles.tab}>
                    <o.Mark uid={`o${o.n}e`} size={32} />
                    <o.Mark uid={`o${o.n}f`} size={16} />
                  </span>
                  <figcaption>32 and 16 px</figcaption>
                </figure>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}
