"use client";

import { useState } from "react";
import styles from "./Features.module.css";

/** The couple's names in Hindi or English, switched with one tap, like on the invite. */
export function LanguageToggle() {
  const [hindi, setHindi] = useState(true);
  return (
    <>
      <div className={styles.toggle} role="group" aria-label="Language">
        <button type="button" aria-pressed={!hindi} onClick={() => setHindi(false)}>
          EN
        </button>
        <button type="button" aria-pressed={hindi} onClick={() => setHindi(true)} lang="hi" className={styles.hi}>
          हिं
        </button>
      </div>
      <p className={hindi ? styles.namesHi : styles.namesEn} lang={hindi ? "hi" : "en"} aria-live="polite">
        {hindi ? "मीरा & अर्जुन" : "Meera & Arjun"}
      </p>
    </>
  );
}
