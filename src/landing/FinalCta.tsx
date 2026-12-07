import Image from "next/image";
import Link from "next/link";
import { CREATE_HREF, whatsappHref } from "./content";
import { Arrow, ChatIcon, Eyebrow } from "./ui";
import ui from "./ui.module.css";
import styles from "./FinalCta.module.css";

/**
 * The last call to action: a red band with a wavy top edge and a bright rim, like the hero's red
 * field, patterned in white like the other red sections, with the invite on a phone breaking out
 * over the edge.
 */

/** The wave, on a 1440 × 150 box that stretches to the screen's width. The CSS cuts the red to it too. */
const WAVE = "M0 96C220 30 420 144 720 80C1000 20 1200 108 1440 42";

export function FinalCta() {
  return (
    <section id="create" className={styles.section} aria-labelledby="create-title">
      <div className={styles.red} aria-hidden="true" />
      <svg className={styles.edge} viewBox="0 0 1440 150" preserveAspectRatio="none" aria-hidden="true">
        <path className={styles.dots} d={WAVE} transform="translate(0 34)" vectorEffect="non-scaling-stroke" />
        <path className={styles.rim} d={WAVE} vectorEffect="non-scaling-stroke" />
      </svg>

      <div className={`${ui.wrap} ${styles.inner}`}>
        <div className={styles.copy} data-reveal="">
          <Eyebrow className={styles.eyebrow}>Let&rsquo;s begin</Eyebrow>
          <h2 id="create-title" className={styles.title}>
            Your family is waiting <span className={styles.hand}>for the link</span>
          </h2>
          <p className={styles.text}>Pick a design, add your functions, and send it on WhatsApp.</p>
          <div className={styles.ctas}>
            <Link href={CREATE_HREF} className={styles.primary}>
              Create your invite
              <Arrow />
            </Link>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={styles.secondary}>
              <ChatIcon />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className={styles.phone}>
          <Image
            src="/landing/phone-invite.png"
            alt="A Weave the Knot invite open on a phone"
            width={600}
            height={1200}
            sizes="(max-width: 860px) 240px, 300px"
          />
        </div>
        <p className={`${ui.note} ${styles.note}`} aria-hidden="true">
          one link,
          <br />
          every function
        </p>
      </div>
    </section>
  );
}
