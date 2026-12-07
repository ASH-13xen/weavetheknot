import Image from "next/image";
import { Countdown } from "./Countdown";
import { SAMPLE_LINK, SAMPLE_WEDDING } from "./content";
import { LanguageToggle } from "./LanguageToggle";
import { delay, Eyebrow, Tick } from "./ui";
import ui from "./ui.module.css";
import styles from "./Features.module.css";

/**
 * Features, on red: a bento grid of fourteen tiles, each a feature with a small picture of it
 * working. Tiles come in different sizes and colours so the grid reads as a collage.
 */

const CODE = ["M", "E", "H", "F", "I", "L"];

const ALBUMS = [
  { name: "Haldi", tone: styles.haldi },
  { name: "Mehendi", tone: styles.mehendi },
  { name: "Sangeet", tone: styles.sangeet },
  { name: "Wedding", tone: styles.wedding },
];

const GUESTS = [
  { initials: "SF", name: "Sharma family", count: "4", yes: true },
  { initials: "IF", name: "Iyer family", count: "2", yes: true },
  { initials: "KF", name: "Khan family", count: "–", yes: false },
];

export function Features() {
  return (
    <section id="features" className={`${ui.section} ${ui.red}`} aria-labelledby="features-title">
      <div className={ui.wrap}>
        <header className={styles.head} data-reveal="">
          <div className={styles.headText}>
            <Eyebrow>Features</Eyebrow>
            <h2 id="features-title" className={ui.title}>
              Everything in <span className={ui.hand}>one link</span>
            </h2>
          </div>
          <p className={ui.lede}>Everything your guests need on the day, and everything you need to look after them.</p>
        </header>

        <div className={styles.grid}>
          {/* Tap to open */}
          <article className={`${styles.tile} ${styles.cream} ${styles.reveal}`} data-reveal="">
            <div className={styles.revealText}>
              <p className={styles.kicker}>Tap to open</p>
              <h3>A reveal worth the wait</h3>
              <p>Doors swing open and the music starts the moment they tap.</p>
            </div>
            <p className={styles.playing}>
              <span className={styles.bars} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              Music · playing
            </p>
            <Image
              className={styles.doors}
              src="/landing/phone-doors.png"
              alt="The invite on a phone, its doors closed with the couple's monogram"
              width={600}
              height={1200}
              sizes="(max-width: 640px) 240px, 300px"
            />
          </article>

          {/* WhatsApp preview */}
          <article className={`${styles.tile} ${styles.chat} ${styles.preview}`} data-reveal="" style={delay(0.06)}>
            <p className={styles.kicker}>WhatsApp preview</p>
            <div className={styles.bubble} aria-hidden="true">
              <span className={styles.bubbleTop}>Meera &amp; Arjun</span>
              <span className={styles.bubbleBody}>
                <b>You&rsquo;re invited · 21 Nov 2027</b>
                <span>{SAMPLE_LINK.site.replace(/\/$/, "")}</span>
              </span>
            </div>
            <p className={styles.small}>Your link arrives as a rich card, not a bare address.</p>
          </article>

          {/* Every function */}
          <article className={`${styles.tile} ${styles.blush} ${styles.functions}`} data-reveal="" style={delay(0.12)}>
            <p className={styles.kicker}>Every function</p>
            <h3>Its own card, map and dress code</h3>
            <Image
              className={styles.cards}
              src="/landing/phone-cards.png"
              alt="The invite on a phone, with a card for each function"
              width={600}
              height={1200}
              sizes="270px"
            />
          </article>

          {/* Countdown */}
          <article className={`${styles.tile} ${styles.white} ${styles.countTile}`} data-reveal="" style={delay(0.1)}>
            <p className={styles.kicker}>Live countdown</p>
            <Countdown to={SAMPLE_WEDDING} />
            <p className={styles.small}>Ticking down to the big day.</p>
          </article>

          {/* RSVP */}
          <article className={`${styles.tile} ${styles.gold} ${styles.rsvp}`} data-reveal="">
            <p className={styles.kicker}>Smart RSVP</p>
            <div className={styles.form} aria-hidden="true">
              <span className={styles.formRow}>
                Sangeet
                <span className={styles.yesNo}>
                  <b>Yes</b>
                  <span>No</span>
                </span>
              </span>
              <span className={styles.formRow}>
                Guests
                <span className={styles.stepper}>
                  <span>−</span>
                  <b>3</b>
                  <span>+</span>
                </span>
              </span>
            </div>
            <p className={styles.small}>Guests pick their functions and how many are coming.</p>
          </article>

          {/* Language */}
          <article className={`${styles.tile} ${styles.white} ${styles.language}`} data-reveal="" style={delay(0.06)}>
            <p className={styles.kicker}>Their language</p>
            <LanguageToggle />
            <p className={styles.small}>Hindi or English, in one tap.</p>
          </article>

          {/* Live edits */}
          <article className={`${styles.tile} ${styles.ink} ${styles.edits}`} data-reveal="" style={delay(0.12)}>
            <div className={styles.editsText}>
              <p className={styles.kicker}>Live edits</p>
              <h3>Change anything. No resending.</h3>
              <p>Everyone sees the new time at the same link.</p>
            </div>
            <div className={styles.editsUi} aria-hidden="true">
              <div className={styles.timeCard}>
                <span>Sangeet</span>
                <span className={styles.times}>
                  <s>7:00</s>
                  <b>8:00 pm</b>
                </span>
              </div>
              <div className={styles.updated}>
                <Tick />
                Updated for every guest
              </div>
            </div>
          </article>

          {/* Directions */}
          <article className={`${styles.tile} ${styles.white} ${styles.directions}`} data-reveal="">
            <p className={styles.kicker}>Directions</p>
            <svg className={styles.map} viewBox="0 0 240 92" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect width="240" height="92" fill="#f3ede4" />
              <path d="M0 30H240M0 66H240M60 0V92M150 0V92" stroke="#ffffff" strokeWidth="7" />
              <path
                className={styles.route}
                d="M30 80C70 70 80 40 120 44S170 30 196 22"
                stroke="#a3102a"
                strokeWidth="3"
                strokeDasharray="5 5"
                fill="none"
                strokeLinecap="round"
              />
              <circle cx="30" cy="80" r="6" fill="#2b1216" />
              <path d="M196 4c-8 0-13 6-13 12 0 9 13 20 13 20s13-11 13-20c0-6-5-12-13-12z" fill="#a3102a" />
              <circle cx="196" cy="16" r="4" fill="#ffffff" />
            </svg>
            <p className={styles.small}>One tap to every venue.</p>
          </article>

          {/* Calendar */}
          <article className={`${styles.tile} ${styles.blush} ${styles.calendar}`} data-reveal="" style={delay(0.06)}>
            <p className={styles.kicker}>Add to calendar</p>
            <div className={styles.cal} aria-hidden="true">
              <span className={styles.date}>
                <small>Nov</small>
                <b>21</b>
                <small>Sun</small>
              </span>
              <span className={styles.addCal}>+ Add to calendar</span>
            </div>
            <p className={styles.small}>Every function, saved to their phone.</p>
          </article>

          {/* Albums */}
          <article className={`${styles.tile} ${styles.wine} ${styles.album}`} data-reveal="" style={delay(0.12)}>
            <div className={styles.albumText}>
              <p className={styles.kicker}>Photo albums</p>
              <h3>An album for every function</h3>
              <p>Guests add their photos to each function&rsquo;s album.</p>
            </div>
            <ul className={styles.albums} aria-hidden="true">
              {ALBUMS.map((a) => (
                <li key={a.name} className={a.tone}>
                  <svg viewBox="0 0 24 24">
                    <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                    <circle cx="12" cy="13" r="3.5" />
                  </svg>
                  {a.name}
                </li>
              ))}
            </ul>
          </article>

          {/* Private events */}
          <article className={`${styles.tile} ${styles.cream} ${styles.private}`} data-reveal="">
            <p className={styles.kicker}>Private events</p>
            <div className={styles.code} aria-hidden="true">
              {CODE.map((c, i) => (
                <span key={i}>{c}</span>
              ))}
            </div>
            <p className={styles.small}>Only guests with the code see them.</p>
          </article>

          {/* Travel and stay */}
          <article className={`${styles.tile} ${styles.white} ${styles.travel}`} data-reveal="" style={delay(0.06)}>
            <p className={styles.kicker}>Travel and stay</p>
            <ul className={styles.trip} aria-hidden="true">
              <li>
                <svg viewBox="0 0 24 24">
                  <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
                </svg>
                Arrival
              </li>
              <li>
                <svg viewBox="0 0 24 24">
                  <path d="M3 17v-4l2-5h14l2 5v4zM3 13h18M7 17v2M17 17v2" />
                </svg>
                Pickup
              </li>
              <li>
                <svg viewBox="0 0 24 24">
                  <path d="M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6" />
                  <circle cx="7" cy="11" r="2" />
                </svg>
                Hotel
              </li>
            </ul>
            <p className={styles.small}>Arrival, pickup and hotel details for your guests.</p>
          </article>

          {/* Reminders */}
          <article className={`${styles.tile} ${styles.ink} ${styles.remind}`} data-reveal="" style={delay(0.12)}>
            <p className={styles.kicker}>Reminders</p>
            <div className={styles.notice} aria-hidden="true">
              <span className={styles.bell}>
                <svg viewBox="0 0 24 24">
                  <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0" />
                </svg>
              </span>
              <span className={styles.noticeText}>
                <b>Sangeet tonight</b>
                <span>Starts at 8:00 pm. See you there!</span>
              </span>
            </div>
            <p className={styles.small}>They go out by themselves before each function.</p>
          </article>

          {/* Guest list */}
          <article className={`${styles.tile} ${styles.white} ${styles.guests}`} data-reveal="" style={delay(0.18)}>
            <p className={styles.kicker}>Guest list</p>
            <ul className={styles.list} aria-hidden="true">
              {GUESTS.map((g) => (
                <li key={g.name}>
                  <span className={styles.avatar}>{g.initials}</span>
                  <span className={styles.who}>{g.name}</span>
                  <span className={g.yes ? styles.going : styles.waiting}>{g.count}</span>
                </li>
              ))}
            </ul>
            <p className={styles.small}>Every guest and every reply, in one place.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
