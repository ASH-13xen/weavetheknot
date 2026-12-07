import Image from "next/image";
import Link from "next/link";
import { ALL_DESIGNS_HREF, DESIGNS, type Design } from "./content";
import { Arrow, Eyebrow } from "./ui";
import ui from "./ui.module.css";
import styles from "./Designs.module.css";

/**
 * Designs: two rows of covers drifting in opposite directions, with a few small notes between
 * them. Hovering pauses them; with reduced motion they stand still and scroll sideways instead.
 */

type Item = { design: Design } | { hindi: true } | { note: string; tone: "blush" | "cream" };

const D = DESIGNS;
const ROW_ONE: Item[] = [
  { design: D.sindoor },
  { hindi: true },
  { design: D.rajwada },
  { design: D.kanjivaram },
  { note: "your names,\nyour functions", tone: "blush" },
  { design: D.bibaho },
  { design: D.karaj },
  { design: D.nikah },
  { design: D.minimal },
];
const ROW_TWO: Item[] = [
  { design: D.nikah },
  { design: D.minimal },
  { note: "each design,\nits own price", tone: "cream" },
  { design: D.sindoor },
  { design: D.rajwada },
  { note: "made for every\ntradition", tone: "blush" },
  { design: D.kanjivaram },
  { design: D.bibaho },
  { design: D.karaj },
];

function Card({ item }: { item: Item }) {
  if ("design" in item) {
    const { name, tradition, src } = item.design;
    return (
      <li className={styles.card}>
        <figure>
          <Image src={src} alt={`The ${name} design`} width={660} height={1140} sizes="180px" />
          <figcaption>
            <b>{name}</b>
            <span>{tradition}</span>
          </figcaption>
        </figure>
      </li>
    );
  }
  if ("hindi" in item) {
    return (
      <li className={`${styles.card} ${styles.hindi}`}>
        <span lang="hi">
          शुभ
          <br />
          विवाह
        </span>
        <small>Hindi or English, in one tap</small>
      </li>
    );
  }
  return <li className={`${styles.card} ${styles.note} ${styles[item.tone]}`}>{item.note}</li>;
}

function Row({ items, reverse, label }: { items: Item[]; reverse?: boolean; label: string }) {
  return (
    <div className={styles.row}>
      <div className={reverse ? `${styles.track} ${styles.reverse}` : styles.track}>
        <ul aria-label={label}>
          {items.map((item, i) => (
            <Card key={i} item={item} />
          ))}
        </ul>
        <ul aria-hidden="true" className={styles.copy}>
          {items.map((item, i) => (
            <Card key={i} item={item} />
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Designs() {
  return (
    <section id="designs" className={`${ui.section} ${styles.section}`} aria-labelledby="designs-title">
      <div className={`${ui.wrap} ${styles.head}`} data-reveal="">
        <div className={styles.headText}>
          <Eyebrow>Designs</Eyebrow>
          <h2 id="designs-title" className={ui.title}>
            Find the one that <span className={ui.hand}>feels like yours</span>
          </h2>
          <p className={ui.lede}>Designs for every tradition, each with its own price.</p>
        </div>
        <Link href={ALL_DESIGNS_HREF} className={ui.btn}>
          See all designs
          <Arrow />
        </Link>
      </div>

      <div className={styles.rows} data-reveal="">
        <Row items={ROW_ONE} label="Designs" />
        <Row items={ROW_TWO} reverse label="More designs" />
      </div>
      <p className={`${ui.wrap} ${ui.note} ${styles.hint}`} aria-hidden="true">
        hover to pause
      </p>
    </section>
  );
}
