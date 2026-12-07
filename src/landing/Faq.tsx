import { emailHref, emailLabel, FAQS, whatsappHref, whatsappLabel } from "./content";
import { Arrow, ChatIcon, Eyebrow } from "./ui";
import ui from "./ui.module.css";
import styles from "./Faq.module.css";

/**
 * FAQ: an accordion of questions, one open at a time, beside a title that stays in view and a red
 * card for asking us on WhatsApp. Plain <details>, so it works before any script loads.
 */
export function Faq() {
  return (
    <section id="faq" className={ui.section} aria-labelledby="faq-title">
      <div className={`${ui.wrap} ${styles.layout}`}>
        <div className={styles.side}>
          <header className={styles.head} data-reveal="">
            <Eyebrow>FAQ</Eyebrow>
            <h2 id="faq-title" className={ui.title}>
              Questions,
              <br />
              <span className={ui.hand}>answered</span>
            </h2>
            <p className={ui.lede}>Can&rsquo;t find yours? We&rsquo;re one message away.</p>
          </header>

          <aside className={styles.help} aria-label="Ask us on WhatsApp" data-reveal="">
            <p className={styles.helpTitle}>
              <span className={styles.helpIcon}>
                <ChatIcon />
              </span>
              Talk to us on WhatsApp
            </p>
            <p className={styles.helpText}>Happy to help you pick a design or set up your functions.</p>
            <p className={styles.number}>{whatsappLabel}</p>
            <p className={styles.helpLinks}>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={styles.helpBtn}>
                Message us
                <Arrow />
              </a>
              <span>
                or <a href={emailHref}>{emailLabel}</a>
              </span>
            </p>
          </aside>
        </div>

        <div className={styles.list} data-reveal="">
          {FAQS.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0} className={styles.item}>
              <summary>
                <span>{f.q}</span>
                <span className={styles.plus} aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
