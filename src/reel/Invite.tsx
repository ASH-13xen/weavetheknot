/**
 * The Sindoor invite as a guest sees it on their phone, with the sheets that slide up from it:
 * the venue map, RSVP, the private code, travel and stay, and the photo album. Everything is in
 * screen pixels of a 390 × 844 phone and is drawn for one moment, t.
 */
import type { CSSProperties, ReactNode } from "react";
import { easeBack, easeOut, keys, mix, sheet, span } from "./clock";
import { Icon, SindoorArch, type IconName } from "./art";
import { COUPLE, FUNCTIONS } from "./script";
import s from "./reel.module.css";

const at = (top: number, style?: CSSProperties): CSSProperties => ({ top, ...style });

/** English and Hindi in the same place, crossfading as p goes from 0 to 1. */
function Lang({ en, hi, p, hiClass }: { en: ReactNode; hi: ReactNode; p: number; hiClass?: string }) {
  return (
    <span className={s.lang}>
      <span style={{ opacity: 1 - p }}>{en}</span>
      <span className={`${s.langHi} ${hiClass ?? ""}`} style={{ opacity: p }}>
        {hi}
      </span>
    </span>
  );
}

function Sheet({ p, top, children }: { p: number; top: number; children: ReactNode }) {
  if (p <= 0) return null;
  return (
    <div className={s.sheet} style={{ top: mix(844, top, p) }}>
      <i className={s.handle} />
      {children}
    </div>
  );
}

/** Countdown to the wedding from the film's first frame. */
function countdown(t: number) {
  const left = 68 * 86400 + 14 * 3600 + 22 * 60 + 9 - Math.floor(t);
  const pad = (n: number) => String(n).padStart(2, "0");
  return [
    [pad(Math.floor(left / 86400)), "Days", "दिन"],
    [pad(Math.floor((left % 86400) / 3600)), "Hrs", "घंटे"],
    [pad(Math.floor((left % 3600) / 60)), "Min", "मिनट"],
    [pad(left % 60), "Sec", "सेकंड"],
  ];
}

const PHOTOS = [
  [320, 18, 16],
  [260, 60, 42],
  [300, 8, 45],
  [280, 72, 64],
  [340, 36, 50],
  [260, 38, 88],
  [300, 94, 80],
  [280, 90, 16],
  [320, 64, 96],
  [300, 20, 62],
  [320, 84, 50],
  [280, 50, 8],
];

const photo = (i: number): CSSProperties => {
  const [size, x, y] = PHOTOS[i];
  return { backgroundImage: "url(/hero/invite-flatlay.jpg)", backgroundSize: `${size}%`, backgroundPosition: `${x}% ${y}%` };
};

function Row({ icon, title, sub, top }: { icon: IconName; title: string; sub: string; top: number }) {
  return (
    <div className={s.row} style={at(top)}>
      <span className={s.rowIcon}>
        <Icon name={icon} size={20} />
      </span>
      <span className={s.rowText}>
        <b>{title}</b>
        <span>{sub}</span>
      </span>
      <Icon name="chevron" size={18} style={{ color: "#c9a8a2" }} />
    </div>
  );
}

export function Invite({ t }: { t: number }) {
  const outro = t > 46;
  const scroll = outro
    ? 0
    : keys(t, [
        [9.3, 0],
        [9.9, 250],
        [14.8, 250],
        [15.4, 600],
        [27.6, 600],
        [28.2, 960],
      ]);
  const show = (k: number) => (outro ? 1 : easeOut(span(t, 5.45 + k * 0.09, 5.95 + k * 0.09)));
  const rise = (k: number): CSSProperties => ({ opacity: show(k), transform: `translateY(${(1 - show(k)) * 12}px)` });
  const hi = outro ? 0 : span(t, 12.35, 12.65) * (1 - span(t, 14.35, 14.65));
  const chrome = outro ? 1 : easeOut(span(t, 6.1, 6.5));
  const card = keys(t, [
    [15.6, 0],
    [16.1, 1],
    [16.6, 1],
    [17.1, 2],
  ]);
  const paused = span(t, 7.72, 7.8) * (1 - span(t, 8.42, 8.5));

  // Sheets and toasts.
  const map = sheet(t, 19.0, 21.0);
  const cal = easeOut(span(t, 21.75, 22.1)) * (1 - span(t, 23.3, 23.6));
  const rsvp = sheet(t, 24.0, 27.25);
  const code = sheet(t, 28.6, 30.55);
  const stay = sheet(t, 31.1, 33.2);
  const album = outro ? 0 : sheet(t, 33.7, 99);
  const dim = Math.max(map, rsvp, code, stay, album);

  const checked = [false, false, t >= 24.62, t >= 24.87, t >= 25.12];
  const guests = 2 + (t >= 25.52 ? 1 : 0) + (t >= 25.82 ? 1 : 0);
  const sent = easeOut(span(t, 26.6, 26.95));
  const code6 = "MEHFIL";
  const typed = Math.floor(clampTyped((t - 28.95) / 0.12));
  const unlocked = span(t, 29.8, 29.95);
  const reveal = easeBack(span(t, 29.9, 30.3));

  return (
    <div className={s.invite}>
      <div className={s.doc} style={{ transform: `translateY(${-scroll}px)` }}>
        <SindoorArch style={{ position: "absolute", left: 25, top: 60, width: 340, height: 480, ...rise(0) }} />
        <p className={`${s.c} ${s.ganesh}`} style={at(166, rise(1))} lang="hi">
          ॥ श्री गणेशाय नमः ॥
        </p>
        <svg className={s.orn} style={at(196, rise(1))} viewBox="0 0 120 12" aria-hidden="true">
          <path d="M2 6h44M74 6h44" stroke="currentColor" strokeWidth="0.8" />
          <path d="M60 1l5 5-5 5-5-5z" fill="currentColor" />
        </svg>
        <p className={`${s.c} ${s.kicker}`} style={at(298, rise(2))}>
          <Lang en="Together with their families" hi="सपरिवार सादर आमंत्रित" p={hi} hiClass={s.deva} />
        </p>
        <p className={`${s.c} ${s.name}`} style={at(316, rise(3))}>
          <Lang en={COUPLE.bride} hi={COUPLE.brideHi} p={hi} hiClass={s.nameHi} />
        </p>
        <p className={`${s.c} ${s.amp}`} style={at(380, rise(3))}>
          &amp;
        </p>
        <p className={`${s.c} ${s.name}`} style={at(398, rise(4))}>
          <Lang en={COUPLE.groom} hi={COUPLE.groomHi} p={hi} hiClass={s.nameHi} />
        </p>
        <p className={`${s.c} ${s.date}`} style={at(482, rise(5))}>
          <Lang en={COUPLE.date} hi={COUPLE.dateHi} p={hi} hiClass={s.deva} />
        </p>
        <p className={`${s.c} ${s.place}`} style={at(516, rise(5))}>
          <Lang en={COUPLE.city} hi={COUPLE.cityHi} p={hi} hiClass={s.deva} />
        </p>

        <p className={`${s.c} ${s.label}`} style={at(568, rise(6))}>
          <Lang en="Counting down" hi="शुभ घड़ी तक" p={hi} hiClass={s.deva} />
        </p>
        <div className={s.count} style={at(592, rise(6))}>
          {countdown(t).map(([n, en, h]) => (
            <span key={en}>
              <b>{n}</b>
              <Lang en={en} hi={h} p={hi} hiClass={s.deva} />
            </span>
          ))}
        </div>

        <p className={`${s.c} ${s.section}`} style={at(694, rise(7))}>
          <Lang en="The celebrations" hi="शुभ कार्यक्रम" p={hi} hiClass={s.deva} />
        </p>
        <p className={`${s.c} ${s.sub}`} style={at(736, rise(7))}>
          Five functions · 19 to 22 Nov
        </p>
        {FUNCTIONS.map((f, i) => (
          <div key={f.name} className={s.card} style={{ top: 772, left: 45 + (i - card) * 312, ...rise(8) }}>
            <div className={s.band}>
              <b>{f.name}</b>
              <span>Day {Math.min(i, 3) + 1}</span>
            </div>
            <p className={s.when}>
              {f.day} · {f.time}
            </p>
            <p className={s.venue}>
              <Icon name="pin" size={14} /> {f.venue}
            </p>
            <p className={s.dressLabel}>Dress code</p>
            <p className={s.dress}>
              {f.swatches.map((c) => (
                <i key={c} style={{ background: c }} />
              ))}
              {f.dress}
            </p>
            <div className={s.cardBtns}>
              <span className={i === 2 && t > 18.85 && t < 19.1 ? s.pressed : undefined}>
                <Icon name="pin" size={15} /> Directions
              </span>
              <span className={i === 2 && t > 21.55 && t < 21.8 ? s.pressed : undefined}>
                <Icon name="cal" size={15} /> Add to calendar
              </span>
            </div>
          </div>
        ))}

        <p className={`${s.c} ${s.sub}`} style={at(1084)}>
          For our guests
        </p>
        <Row icon="key" title="Have a private invite code?" sub="Unlock the events you're invited to" top={1110} />
        <Row icon="bed" title="Your travel and stay" sub="Arrival, pickup and hotel" top={1178} />
        <Row icon="camera" title="Photo albums" sub="See and share photos from every function" top={1246} />
        <p className={`${s.c} ${s.footer}`} style={at(1336)}>
          With love, the Sharma and Rathore families
        </p>
      </div>

      <div className={s.inviteTop} />
      <div className={s.inviteBottom} style={{ opacity: chrome }} />
      <div className={s.langPill} style={{ opacity: chrome }}>
        <span style={{ background: hi < 0.5 ? "#a3102a" : "transparent", color: hi < 0.5 ? "#fff" : "#a3102a" }}>EN</span>
        <span className={s.deva} style={{ background: hi >= 0.5 ? "#a3102a" : "transparent", color: hi >= 0.5 ? "#fff" : "#a3102a" }}>
          हिं
        </span>
      </div>

      <div className={s.bottomBar} style={{ opacity: chrome, transform: `translateY(${(1 - chrome) * 30}px)` }}>
        <div className={s.music}>
          <span className={s.eq}>
            {[0, 1, 2, 3].map((i) => (
              <i key={i} style={{ height: 5 + (1 - paused) * 12 * Math.abs(Math.sin(t * 5.2 + i * 1.4)) }} />
            ))}
          </span>
          <span className={s.musicText}>
            <b>Shehnai</b>
            {paused > 0.5 ? "paused" : "playing"}
          </span>
          <span className={s.musicBtn}>
            {paused > 0.5 ? (
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M8 5v14l11-7z" fill="currentColor" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" />
              </svg>
            )}
          </span>
        </div>
        <div className={`${s.rsvpBtn} ${t > 23.85 && t < 24.1 ? s.pressed : ""}`}>
          <Icon name="check" size={18} width={2.2} /> RSVP
        </div>
      </div>

      {/* What slides over the invite. */}
      <div className={s.dim} style={{ opacity: dim * 0.4 }} />

      <div className={s.toast} style={{ top: mix(-110, 54, cal), opacity: cal > 0 ? 1 : 0 }}>
        <span className={s.calIcon}>
          <small>NOV</small>
          <b>20</b>
        </span>
        <span>
          <b>Added to your calendar</b>
          <span>Sangeet · Sat 20 Nov · 7 pm · reminder set</span>
        </span>
      </div>

      <Sheet p={map} top={380}>
        <p className={s.sheetTitle}>Sangeet</p>
        <p className={s.sheetSub}>
          <Icon name="pin" size={14} /> Sheesh Mahal Gardens, Amer Road
        </p>
        <div className={s.map}>
          <svg viewBox="0 0 358 220" aria-hidden="true">
            <rect width="358" height="220" fill="#f2ebe1" />
            <path d="M0 150C80 140 120 170 200 150S320 120 358 130" stroke="#cfe0ea" strokeWidth="26" fill="none" />
            <rect x="200" y="20" width="110" height="70" rx="10" fill="#dfe9d2" />
            <path d="M-10 60H370M70 -10V230M250 -10V230M-10 190H370M140 40L300 210" stroke="#fff" strokeWidth="9" fill="none" />
            <path d="M-10 60H370M70 -10V230M250 -10V230" stroke="#eadfcf" strokeWidth="1" fill="none" />
            <path
              d="M84 176C84 140 120 120 160 112S236 96 246 84"
              stroke="#a3102a"
              strokeWidth="4"
              strokeDasharray="1 9"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="84" cy="178" r="8" fill="#2f6fdb" stroke="#fff" strokeWidth="3" />
          </svg>
          <span className={s.pin} style={{ transform: `translate(-50%, ${(1 - easeBack(span(t, 19.4, 19.75))) * -40}px)`, opacity: span(t, 19.38, 19.45) }}>
            <Icon name="pin" size={34} width={2} />
          </span>
        </div>
        <div className={s.bigBtn} style={at(328, { position: "absolute", left: 16, right: 16 })}>
          Open in Maps
        </div>
        <p className={s.sheetSub} style={at(390, { position: "absolute", left: 0, right: 0, textAlign: "center" })}>
          18 min from your hotel
        </p>
      </Sheet>

      <Sheet p={rsvp} top={230}>
        <div style={{ opacity: 1 - sent }}>
          <p className={s.sheetTitle}>Will you join us?</p>
          <p className={s.sheetSub}>Sharma family · pick the functions you&apos;ll attend</p>
          {FUNCTIONS.map((f, i) => (
            <div key={f.name} className={s.check} style={at(92 + i * 46)}>
              <span className={s.tick} data-on={checked[i] ? "1" : "0"}>
                {checked[i] && <Icon name="check" size={16} width={2.6} />}
              </span>
              <b>{f.name}</b>
              <span>
                {f.day} · {f.time}
              </span>
            </div>
          ))}
          <div className={s.stepRow} style={at(326)}>
            <b>How many of you?</b>
            <span className={s.stepper}>
              <i>
                <Icon name="minus" size={16} />
              </i>
              <b>{guests}</b>
              <i className={t > 25.45 && t < 25.95 ? s.pressed : undefined}>
                <Icon name="plus" size={16} />
              </i>
            </span>
          </div>
          <p className={s.miniLabel} style={at(386)}>
            Food preference
          </p>
          <div className={s.chips} style={at(404)}>
            {["Veg", "Jain", "Non-veg"].map((m) => (
              <span key={m} data-on={m === "Veg" && t >= 26.12 ? "1" : "0"}>
                {m}
              </span>
            ))}
          </div>
          <div className={`${s.bigBtn} ${t > 26.45 && t < 26.65 ? s.pressed : ""}`} style={at(462, { position: "absolute", left: 16, right: 16 })}>
            Send RSVP
          </div>
        </div>
        {sent > 0 && (
          <div className={s.sent} style={{ opacity: sent }}>
            <svg viewBox="0 0 80 80" width="86" height="86" aria-hidden="true">
              <circle cx="40" cy="40" r="36" fill="#a3102a" />
              <path
                d="M24 41l11 11 21-23"
                fill="none"
                stroke="#fff"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray="1 1"
                strokeDashoffset={1 - span(t, 26.75, 27.05)}
              />
            </svg>
            <b>See you there!</b>
            <span>Meera and Arjun have your RSVP for 3 functions, 4 guests.</span>
          </div>
        )}
      </Sheet>

      <Sheet p={code} top={470}>
        <p className={s.sheetTitle}>Got a private code?</p>
        <p className={s.sheetSub}>Enter the code from your invite card</p>
        <div className={s.codeBoxes}>
          {code6.split("").map((ch, i) => (
            <span key={i} data-on={i < typed ? "1" : "0"} data-ok={unlocked > 0.5 ? "1" : "0"}>
              {i < typed ? ch : ""}
            </span>
          ))}
        </div>
        <div className={s.secret} style={{ opacity: reveal > 0 ? 1 : 0, transform: `scale(${mix(0.85, 1, reveal)})` }}>
          <span className={s.rowIcon}>
            <Icon name="key" size={20} />
          </span>
          <span className={s.rowText}>
            <b>Unlocked: Cocktail Night</b>
            <span>Fri, 19 Nov · 9:00 pm · The Rooftop</span>
            <em>Only for close friends</em>
          </span>
        </div>
      </Sheet>

      <Sheet p={stay} top={400}>
        <p className={s.sheetTitle}>Your travel and stay</p>
        <p className={s.sheetSub}>Sharma family · 4 guests</p>
        {(
          [
            ["train", "Arriving Fri, 19 Nov · 6:40 am", "Train 12956 to Jaipur Junction"],
            ["car", "Pickup arranged", "Your driver will message you on the day"],
            ["bed", "Hotel Suryagarh · Room 214", "Check-in 19 Nov · 3 nights"],
          ] as const
        ).map(([icon, title, sub], i) => {
          const p = easeOut(span(t, 31.35 + i * 0.14, 31.7 + i * 0.14));
          return (
            <div key={title} className={s.stayRow} style={at(92 + i * 76, { opacity: p, transform: `translateY(${(1 - p) * 14}px)` })}>
              <span className={s.rowIcon}>
                <Icon name={icon} size={20} />
              </span>
              <span className={s.rowText}>
                <b>{title}</b>
                <span>{sub}</span>
              </span>
              {i === 1 && (
                <span className={s.ok}>
                  <Icon name="check" size={14} width={2.6} />
                </span>
              )}
            </div>
          );
        })}
      </Sheet>

      <Sheet p={album} top={230}>
        <p className={s.sheetTitle}>Mehendi album</p>
        <p className={s.sheetSub}>248 photos · from 61 guests</p>
        <span className={`${s.upload} ${t > 34.25 && t < 34.45 ? s.pressed : ""}`}>
          <Icon name="upload" size={15} /> Upload
        </span>
        <div className={s.albumTabs}>
          {["Haldi", "Mehendi", "Sangeet", "Wedding"].map((n) => (
            <span key={n} data-on={n === "Mehendi" ? "1" : "0"}>
              {n}
            </span>
          ))}
        </div>
        <div className={s.grid}>
          {PHOTOS.map((_, i) => {
            const fresh = i >= 9;
            const p = fresh ? easeBack(span(t, 34.45 + (i - 9) * 0.15, 34.75 + (i - 9) * 0.15)) : 1;
            const load = fresh ? span(t, 34.6 + (i - 9) * 0.15, 35.3 + (i - 9) * 0.15) : 1;
            return (
              <span key={i} className={s.tile} data-fresh={fresh ? "1" : "0"}>
                <i style={{ ...photo(i), transform: `scale(${p})`, opacity: p > 0 ? 1 : 0 }} />
                {fresh && p > 0 && load < 1 && (
                  <svg className={s.ring} viewBox="0 0 40 40" aria-hidden="true">
                    <circle cx="20" cy="20" r="14" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="4" />
                    <circle
                      cx="20"
                      cy="20"
                      r="14"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="4"
                      pathLength={1}
                      strokeDasharray="1 1"
                      strokeDashoffset={1 - load}
                      transform="rotate(-90 20 20)"
                    />
                  </svg>
                )}
                {fresh && load >= 1 && (
                  <span className={s.tileOk}>
                    <Icon name="check" size={12} width={3} />
                  </span>
                )}
              </span>
            );
          })}
        </div>
      </Sheet>
    </div>
  );
}

function clampTyped(v: number) {
  return Math.min(6, Math.max(0, v + 1));
}
