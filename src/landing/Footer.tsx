import Link from "next/link";
import {
  CREATE_HREF,
  emailHref,
  emailLabel,
  instagramHref,
  instagramLabel,
  LEGAL,
  whatsappHref,
  whatsappLabel,
} from "./content";
import { Arrow } from "./ui";
import ui from "./ui.module.css";
import styles from "./Footer.module.css";

/** The footer: a few links and ways to reach us, then the logo, large and red. */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={`${ui.wrap} ${styles.cols}`}>
        <div className={styles.about}>
          <p className={styles.tagline}>Wedding invites your family opens on WhatsApp.</p>
        </div>

        <nav aria-label="Explore" className={styles.col}>
          <p className={styles.colTitle}>Explore</p>
          <a href="#how">How it works</a>
          <a href="#features">Features</a>
          <a href="#designs">Designs</a>
          <a href="#faq">FAQ</a>
        </nav>

        <div className={styles.col}>
          <p className={styles.colTitle}>Say hello</p>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
            WhatsApp · {whatsappLabel}
          </a>
          <a href={emailHref}>{emailLabel}</a>
          <a href={instagramHref} target="_blank" rel="noopener noreferrer">
            Instagram · {instagramLabel}
          </a>
        </div>

        <div className={styles.ready}>
          <p className={styles.readyNote}>ready when you are</p>
          <Link href={CREATE_HREF} className={ui.btn}>
            Create your invite
            <Arrow />
          </Link>
        </div>
      </div>

      <div className={`${ui.wrap} ${styles.base}`}>
        <p>© {year} Weave the Knot</p>
        <nav aria-label="Legal" className={styles.legal}>
          {LEGAL.map((l) => (
            <a key={l.label} href={l.href || undefined}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>

      <div className={styles.mark} role="img" aria-label="Weave the Knot" />
    </footer>
  );
}
