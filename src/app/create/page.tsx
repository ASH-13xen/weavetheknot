import type { Metadata } from "next";
import Link from "next/link";
import styles from "./create.module.css";

/** A placeholder until the invite builder exists: a line saying so, and a way back. */

export const metadata: Metadata = {
  title: "Create your invite",
  robots: { index: false },
};

export default function CreatePage() {
  return (
    <main className={styles.page}>
      <div className={styles.box}>
        <h1 className={styles.title}>
          We&rsquo;re working on <span className={styles.hand}>this</span>
        </h1>
        <Link href="/" className={styles.back}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
          Go back
        </Link>
      </div>
    </main>
  );
}
