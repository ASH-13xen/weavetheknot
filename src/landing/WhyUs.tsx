import { ALL_FEATURES, COMPARE, type Mark } from "./content";
import { Eyebrow } from "./ui";
import ui from "./ui.module.css";
import styles from "./WhyUs.module.css";

/**
 * Why a website, on red: a printed card, a PDF on WhatsApp and a Weave the Knot invite side by side,
 * with our column in white. Under it, everything that comes in every invite. On phones the first
 * two columns keep only their marks.
 */

function Sign({ mark }: { mark: Mark }) {
  return (
    <svg className={`${styles.sign} ${styles[mark]}`} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="11" />
      <path d={mark === "no" ? "M8 8l8 8M16 8l-8 8" : "M8 12h8"} />
    </svg>
  );
}

function Yes({ className }: { className?: string }) {
  return (
    <svg className={`${styles.sign} ${className ?? styles.yes}`} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="11" />
      <path d="M7 12.5l3.2 3.2L17 9" />
    </svg>
  );
}

const SAY: Record<Mark, string> = { no: "No", some: "Partly" };

export function WhyUs() {
  return (
    <section id="why" className={`${ui.section} ${ui.red}`} aria-labelledby="why-title">
      <div className={ui.wrap}>
        <header className={styles.head} data-reveal="">
          <Eyebrow>Why a website</Eyebrow>
          <h2 id="why-title" className={ui.title}>
            More than a card. <span className={ui.hand}>Better than a PDF.</span>
          </h2>
        </header>

        <div className={styles.box} data-reveal="">
          <table className={styles.table}>
            <caption className={ui.srOnly}>
              A printed card, a PDF on WhatsApp and a Weave the Knot invite, compared
            </caption>
            <thead>
              <tr>
                <td />
                <th scope="col">
                  <span className={styles.long}>Printed card</span>
                  <span className={styles.short} aria-hidden="true">
                    Card
                  </span>
                </th>
                <th scope="col">
                  <span className={styles.long}>PDF on WhatsApp</span>
                  <span className={styles.short} aria-hidden="true">
                    PDF
                  </span>
                </th>
                <th scope="col" className={styles.us}>
                  <span className={styles.logo} role="img" aria-label="Weave the Knot" />
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((row) => (
                <tr key={row.label}>
                  <th scope="row">
                    {row.label}
                    <span className={styles.usNote} aria-hidden="true">
                      {row.us}
                    </span>
                  </th>
                  <td>
                    <Sign mark={row.card[0]} />
                    <span className={ui.srOnly}>{SAY[row.card[0]]}: </span>
                    <span className={styles.text}>{row.card[1]}</span>
                  </td>
                  <td>
                    <Sign mark={row.pdf[0]} />
                    <span className={ui.srOnly}>{SAY[row.pdf[0]]}: </span>
                    <span className={styles.text}>{row.pdf[1]}</span>
                  </td>
                  <td className={styles.us}>
                    <Yes />
                    <span className={ui.srOnly}>Yes: </span>
                    <span className={styles.text}>{row.us}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={`${ui.note} ${styles.aside}`} aria-hidden="true">
            all of it,
            <br />
            in one
            <br />
            link
          </p>
        </div>

        <div className={styles.more} data-reveal="">
          <h3 className={styles.moreTitle}>
            And in every invite, <span className={ui.hand}>all of this</span>
          </h3>
          <ul className={styles.features}>
            {ALL_FEATURES.map((f) => (
              <li key={f}>
                <Yes className={styles.tick} />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
