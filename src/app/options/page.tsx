import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { VARIANTS, VARIANT_IDS } from "@/hero/meta";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Hero options" };

export default function Options() {
  return (
    <main className={styles.page}>
      <header className={styles.head}>
        <p className={styles.kicker}>Landing page · hero options</p>
        <h1 className={styles.title}>
          Paper becomes a link. <em>Pick how it happens.</em>
        </h1>
        <p className={styles.lead}>
          In each option a printed wedding card turns into the live invite on a phone as you scroll. Open one, scroll
          slowly, then scroll back up to replay it.
        </p>
      </header>

      <ol className={styles.grid}>
        {VARIANT_IDS.map((id, i) => {
          const v = VARIANTS[id];
          return (
            <li key={id}>
              <Link href={`/${id}`} className={styles.tile} style={v.vars as CSSProperties}>
                <span className={styles.num}>Option {i + 1}</span>
                <span className={styles.hindi} lang="hi">
                  {v.hindi}
                </span>
                <span className={styles.name}>{v.name}</span>
                <span className={styles.idea}>{v.idea}</span>
                <span className={styles.open}>Open option</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
