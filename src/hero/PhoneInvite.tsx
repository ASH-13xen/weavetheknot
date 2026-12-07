import type { CSSProperties } from "react";
import styles from "./PhoneInvite.module.css";
import type { VariantId } from "./meta";

const EVENTS = [
  { name: "Haldi", when: "11 Feb · 10 am" },
  { name: "Mehendi", when: "11 Feb · 4 pm" },
  { name: "Sangeet", when: "12 Feb · 7 pm" },
  { name: "Pheras", when: "13 Feb · 8 pm" },
];

const step = (n: number) => ({ "--i": n }) as CSSProperties;

const COUNT = [
  ["68", "Days"],
  ["14", "Hrs"],
  ["22", "Min"],
  ["09", "Sec"],
];

/** A hero option's colours, or the red and white of the home page. */
export type InviteTheme = VariantId | "red";

/** The sample invite shown on the hero's phone: what a guest sees when they open the link. */
export function PhoneInvite({ theme }: { theme: InviteTheme }) {
  return (
    <div className={styles.invite} data-theme={theme}>
      <div className={styles.status}>
        <span>9:41</span>
        <span className={styles.bars} aria-hidden="true">
          <i />
          <i />
          <i />
          <b />
        </span>
      </div>

      <div className={styles.body}>
        <p className={`${styles.item} ${styles.ganesh}`} style={step(0)} lang="hi">
          ॥ श्री गणेशाय नमः ॥
        </p>
        <svg className={`${styles.item} ${styles.orn}`} style={step(1)} viewBox="0 0 120 12" aria-hidden="true">
          <path d="M2 6h44M74 6h44" stroke="currentColor" strokeWidth="0.8" />
          <path d="M60 1l5 5-5 5-5-5z" fill="currentColor" />
          <circle cx="50" cy="6" r="1.4" fill="currentColor" />
          <circle cx="70" cy="6" r="1.4" fill="currentColor" />
        </svg>
        <p className={`${styles.item} ${styles.kicker}`} style={step(2)}>
          Together with their families
        </p>
        <p className={`${styles.item} ${styles.names}`} style={step(3)}>
          Ananya
          <span>&amp; Vihaan</span>
        </p>
        <p className={`${styles.item} ${styles.date}`} style={step(4)}>
          13 · 02 · 2027
        </p>
        <p className={`${styles.item} ${styles.place}`} style={step(5)}>
          Udaipur, Rajasthan
        </p>

        <div className={`${styles.item} ${styles.count}`} style={step(6)}>
          {COUNT.map(([n, u]) => (
            <span key={u}>
              <b>{n}</b>
              {u}
            </span>
          ))}
        </div>

        <ul className={styles.events}>
          {EVENTS.map((e, k) => (
            <li key={e.name} className={styles.item} style={step(7 + k)}>
              <b>{e.name}</b>
              <span>{e.when}</span>
            </li>
          ))}
        </ul>

        <div className={`${styles.item} ${styles.actions}`} style={step(11)}>
          <span className={styles.rsvp}>RSVP</span>
          <span className={styles.map}>Directions</span>
        </div>
      </div>

      <div className={`${styles.item} ${styles.music}`} style={step(12)}>
        <span className={styles.eq} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        Shehnai · playing
      </div>
    </div>
  );
}
