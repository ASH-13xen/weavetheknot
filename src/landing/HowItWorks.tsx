import Image from "next/image";
import { DESIGNS, SAMPLE_LINK } from "./content";
import { Eyebrow, LinkIcon } from "./ui";
import ui from "./ui.module.css";
import styles from "./HowItWorks.module.css";

/**
 * How it works: three steps tied along one red thread, each knot a step, ending in the link.
 * On wide screens the thread runs across with the cards above and below it; on phones it runs
 * down the middle, behind the cards, into the link. The thread draws itself and the knots tie as
 * the section comes into view.
 */

/**
 * The thread, on a 1200 × 140 box lined up with the content. It loops through a knot at x 200, 600
 * and 1000, on y 70, and runs on well past both ends, so it reaches the edges of wide screens.
 */
const THREAD =
  "M-760 78C-560 64-380 104-200 92C-120 87-60 90-20 92C60 96 130 60 200 70C250 77 262 30 236 16C210 2 176 22 186 46C196 72 250 96 330 92" +
  "C430 86 520 52 600 70C650 81 664 120 638 128C612 136 580 116 588 92C596 72 660 52 740 52" +
  "C840 52 920 82 1000 70C1050 62 1060 22 1034 14C1008 6 976 26 988 48C998 70 1060 84 1220 66C1400 50 1640 98 1960 76";

const FUNCTIONS = ["Haldi", "Mehendi", "Sangeet", "Wedding", "Reception"];

export function HowItWorks() {
  return (
    <section id="how" className={`${ui.section} ${styles.section}`} aria-labelledby="how-title">
      <div className={ui.wrap}>
        <header className={styles.head} data-reveal="">
          <Eyebrow>How it works</Eyebrow>
          <h2 id="how-title" className={ui.title}>
            Three knots. <span className={ui.hand}>One link.</span>
          </h2>
          <p className={ui.lede}>
            Your invite is a little website your family opens straight from WhatsApp. This is all it takes.
          </p>
        </header>

        <div className={styles.board} data-reveal="stage">
          <svg className={styles.thread} viewBox="0 0 1200 140" aria-hidden="true">
            <path d={THREAD} pathLength={1} />
          </svg>

          {[1, 2, 3].map((n) => (
            <span key={n} className={`${styles.knot} ${styles[`k${n}`]}`} aria-hidden="true">
              {n}
            </span>
          ))}

          <article className={`${styles.card} ${styles.c1}`}>
            <div className={styles.fan} aria-hidden="true">
              <Image src={DESIGNS.rajwada.src} alt="" width={660} height={1140} sizes="60px" />
              <Image src={DESIGNS.kanjivaram.src} alt="" width={660} height={1140} sizes="60px" />
              <Image src={DESIGNS.sindoor.src} alt="" width={660} height={1140} sizes="60px" />
            </div>
            <h3>
              <span className={ui.srOnly}>Step 1: </span>Pick a design
            </h3>
            <p>One made for your tradition. Add your names and date.</p>
          </article>

          <article className={`${styles.card} ${styles.c2}`}>
            <ul className={styles.chips} aria-label="Functions">
              {FUNCTIONS.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <h3>
              <span className={ui.srOnly}>Step 2: </span>Add your functions
            </h3>
            <p>Times, venues, maps and dress codes. Private ones behind a code.</p>
          </article>

          <article className={`${styles.card} ${styles.c3}`}>
            <div className={styles.chat} aria-hidden="true">
              <div className={styles.preview}>
                <span className={styles.previewTop}>Meera &amp; Arjun</span>
                <span className={styles.previewText}>You&rsquo;re invited · 21 Nov 2027</span>
              </div>
            </div>
            <h3>
              <span className={ui.srOnly}>Step 3: </span>Share one link
            </h3>
            <p>Drop it in the family group. It opens right in WhatsApp.</p>
          </article>
        </div>

        <div className={styles.end} data-reveal="">
          <p className={styles.link}>
            <span className={styles.linkIcon}>
              <LinkIcon />
            </span>
            <span>
              {SAMPLE_LINK.site}
              <b>{SAMPLE_LINK.page}</b>
            </span>
            <span className={styles.caret} aria-hidden="true" />
          </p>
          <p className={`${ui.note} ${styles.endNote}`} aria-hidden="true">
            your link,
            <br />
            ready to share
          </p>
        </div>
      </div>
    </section>
  );
}
