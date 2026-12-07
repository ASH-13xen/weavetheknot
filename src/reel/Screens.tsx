/**
 * The film's other screens: the family chat the invite arrives in, the doors it opens with, and
 * the couple's own dashboard. Screen pixels of a 390 × 844 phone, drawn for one moment, t.
 */
import type { CSSProperties } from "react";
import { easeBack, easeInOut, easeOut, keys, mix, span } from "./clock";
import { DesignCover, DoorArt, Icon, PreviewArt } from "./art";
import { COUPLE, DESIGNS, FUNCTIONS, GUESTS } from "./script";
import s from "./reel.module.css";

const at = (top: number, style?: CSSProperties): CSSProperties => ({ top, ...style });

const pop = (p: number): CSSProperties => ({
  opacity: p > 0 ? Math.min(1, p * 1.6) : 0,
  transform: `translateY(${(1 - p) * 16}px) scale(${mix(0.96, 1, p)})`,
});

/** The family group, where the invite link arrives with its preview. */
export function Chat({ t }: { t: number }) {
  const fresh = t < 20;
  const a = fresh ? easeOut(span(t, 0.4, 0.72)) : 0;
  const b = fresh ? easeBack(span(t, 0.9, 1.3)) : 0;
  const pressed = t > 3.55 && t < 3.8;
  return (
    <div className={s.chat}>
      <div className={s.chatHead}>
        <Icon name="back" size={22} style={{ color: "#a3102a" }} />
        <span className={s.avatar}>SP</span>
        <span>
          <b>Sharma Parivaar</b>
          <span>Sunita, Rakesh, Meera and 24 others</span>
        </span>
      </div>
      <span className={s.dayChip} style={at(124)}>
        Today
      </span>
      <div className={s.bubbleIn} style={at(160)}>
        <b>Sunita Aunty</b>
        Good morning everyone 🌸
        <small>9:02</small>
      </div>
      <div className={s.bubbleOut} style={at(226)}>
        Good morning! 🙏
        <small>9:15</small>
      </div>
      <div className={s.bubbleIn} style={at(286, pop(a))}>
        <b>Sunita Aunty</b>
        Meera&apos;s wedding invite is here! 💌
        <small>10:24</small>
      </div>
      <div className={`${s.bubbleIn} ${s.preview}`} style={at(360, { ...pop(b), filter: pressed ? "brightness(0.93)" : undefined })}>
        <div className={s.previewImg}>
          <PreviewArt />
        </div>
        <b className={s.previewTitle}>Meera &amp; Arjun · 21 Nov 2027</b>
        <span className={s.previewDesc}>You&apos;re invited to our wedding in Jaipur. Tap to open your invite.</span>
        <span className={s.previewHost}>weavetheknot.in</span>
        <span className={s.previewLink}>{COUPLE.link}</span>
        <small>10:24</small>
      </div>
      <div className={s.chatInput}>
        <span>Message</span>
        <i>
          <Icon name="mic" size={20} />
        </i>
      </div>
    </div>
  );
}

/** The closed doors the invite opens with, and their swing open. */
export function Doors({ t }: { t: number }) {
  const open = easeInOut(span(t, 5.0, 5.95));
  const hint = 1 - span(t, 4.95, 5.15);
  const shade = open * 0.45;
  return (
    <div className={s.doors}>
      <div className={s.door} style={{ left: 0, transformOrigin: "0 50%", transform: `rotateY(${-open * 108}deg)` }}>
        <DoorArt />
        <i style={{ opacity: shade }} />
      </div>
      <div className={s.door} style={{ left: 195, transformOrigin: "100% 50%", transform: `rotateY(${open * 108}deg)` }}>
        <div style={{ position: "absolute", left: -195, top: 0, width: 390, height: 844 }}>
          <DoorArt />
        </div>
        <i style={{ opacity: shade }} />
      </div>
      <p className={s.tapHint} style={{ opacity: hint * (0.55 + 0.45 * Math.abs(Math.sin(t * 3))) }}>
        Tap to open
      </p>
    </div>
  );
}

function count(n: number, p: number) {
  return Math.round(n * easeOut(p));
}

/** The couple's side: their functions, their guests and the designs. */
export function Dashboard({ t }: { t: number }) {
  const tab = keys(t, [
    [40.7, 0],
    [41.0, 1],
    [43.5, 1],
    [43.8, 2],
  ]);
  const panel = (i: number) => Math.max(0, 1 - Math.abs(tab - i) * 2.2);
  const editing = t >= 37.0;
  const roll = easeInOut(span(t, 37.25, 37.6));
  const saved = t >= 37.95;
  const toast = easeOut(span(t, 38.05, 38.35)) * (1 - span(t, 39.5, 39.8));
  const banner = easeOut(span(t, 39.1, 39.45)) * (1 - span(t, 40.4, 40.7));
  const imported = span(t, 41.25, 42.3);
  const slide = keys(t, [
    [44.0, 0],
    [44.4, 1],
    [44.8, 1],
    [45.2, 2],
    [45.6, 2],
    [46.0, 3],
  ]);
  return (
    <div className={s.dash}>
      <p className={s.hi} style={at(58)}>
        Hi Meera 👋
      </p>
      <p className={s.dashTitle} style={at(78)}>
        Your dashboard
      </p>
      <span className={s.me}>M</span>
      <div className={s.tabs}>
        <i style={{ transform: `translateX(${tab * 117.33}px)` }} />
        {["Events", "Guests", "Designs"].map((n, i) => (
          <span key={n} style={{ color: Math.round(tab) === i ? "#fff" : "#7a5a55" }}>
            {n}
          </span>
        ))}
      </div>

      <div className={s.panel} style={{ opacity: panel(0) }}>
        {FUNCTIONS.map((f, i) => {
          const sangeet = i === 2;
          return (
            <div key={f.name} className={s.fnRow} style={at(196 + i * 72)}>
              <span>
                <b>{f.name}</b>
                <span>{f.day}</span>
              </span>
              <span className={s.timePill} data-edit={sangeet && editing && !saved ? "1" : "0"} data-done={sangeet && saved ? "1" : "0"}>
                {sangeet ? (
                  <span className={s.roll}>
                    <span style={{ transform: `translateY(${-roll * 50}%)` }}>
                      <span>7:00 pm</span>
                      <span>8:00 pm</span>
                    </span>
                  </span>
                ) : (
                  f.time
                )}
              </span>
              {sangeet && saved && <em className={s.edited}>edited</em>}
            </div>
          );
        })}
        <div
          className={`${s.bigBtn} ${t > 37.85 && t < 38.05 ? s.pressed : ""}`}
          style={at(560, { position: "absolute", left: 16, right: 16, opacity: t >= 37.45 ? 1 : 0.4 })}
        >
          Save changes
        </div>
        <div className={s.darkToast} style={{ opacity: toast, transform: `translateY(${(1 - toast) * 20}px)` }}>
          <Icon name="check" size={18} width={2.4} />
          Updated for all 340 guests. No resending.
        </div>
      </div>

      <div className={s.panel} style={{ opacity: panel(1) }}>
        <div className={s.stats}>
          {(
            [
              [340, "Invited"],
              [212, "Coming"],
              [90, "Pending"],
              [38, "Can't come"],
            ] as const
          ).map(([n, l]) => (
            <span key={l}>
              <b>{count(n, imported)}</b>
              {l}
            </span>
          ))}
        </div>
        <div className={`${s.outlineBtn} ${t > 41.05 && t < 41.25 ? s.pressed : ""}`} style={at(290)}>
          <Icon name="sheet" size={17} /> Import from Excel
        </div>
        {GUESTS.map((g, i) => {
          const p = easeOut(span(t, 41.35 + i * 0.1, 41.65 + i * 0.1));
          return (
            <div key={g.name} className={s.guest} style={at(350 + i * 60, { opacity: p, transform: `translateY(${(1 - p) * 14}px)` })}>
              <span className={s.initials}>{g.name.slice(0, 1)}</span>
              <span>
                <b>{g.name}</b>
                <span>
                  {g.side} · {g.count} guests
                </span>
              </span>
              <em data-status={g.status === "Coming" ? "yes" : g.status === "Pending" ? "wait" : "no"}>{g.status}</em>
            </div>
          );
        })}
      </div>

      <div className={s.panel} style={{ opacity: panel(2) }}>
        <p className={s.pick} style={at(198)}>
          Pick a design
        </p>
        <p className={s.pickSub} style={at(228)}>
          for every tradition
        </p>
        {DESIGNS.map((d, i) => (
          <div key={d.name} className={s.design} style={{ left: 85 + (i - slide) * 236 }}>
            <div className={s.cover}>
              <DesignCover design={d} />
              {i === 0 && <em>In use</em>}
            </div>
            <b>{d.name}</b>
            <span>{d.tradition}</span>
          </div>
        ))}
      </div>

      <div className={s.banner} style={{ top: mix(-120, 50, banner), opacity: banner > 0 ? 1 : 0 }}>
        <span className={s.appIcon}>W</span>
        <span>
          <small>WEAVE THE KNOT · now</small>
          <b>Reminder sent to 340 guests</b>
          <span>&ldquo;Sangeet is now at 8 pm. See you there!&rdquo;</span>
        </span>
      </div>
    </div>
  );
}
