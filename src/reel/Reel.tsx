"use client";

/**
 * The feature film for the home page: a phone in the middle of a white 540 × 675 stage, a finger
 * tapping through the invite and the couple's dashboard, and red-pen notes with arrows saying
 * what each step is. Plays in real time for a preview; ?record holds still so a script can step
 * through it with window.__reel.seek(t) and capture every frame.
 */
import { useEffect, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { easeIn, easeInOut, easeOut, FPS, LENGTH, mix, span } from "./clock";
import { Invite } from "./Invite";
import { Chat, Dashboard, Doors } from "./Screens";
import { NOTES, TAPS, type Note, type Tap } from "./script";
import s from "./reel.module.css";

declare global {
  interface Window {
    __reel?: { fps: number; length: number; seek: (t: number) => void };
  }
}

/** Where the phone's screen sits on the stage, and its scale from 390 × 844 screen pixels. */
const SCREEN = { x: 154, y: 73, scale: 232 / 390 };
const stage = ([x, y]: readonly [number, number]) => [SCREEN.x + x * SCREEN.scale, SCREEN.y + y * SCREEN.scale] as const;

/** The phone turns over to the couple's side and back. */
function flip(t: number) {
  if (t >= 36.0 && t < 36.35) return 90 * easeIn(span(t, 36.0, 36.35));
  if (t >= 36.35 && t < 36.7) return -90 * (1 - easeOut(span(t, 36.35, 36.7)));
  if (t >= 46.6 && t < 46.95) return 90 * easeIn(span(t, 46.6, 46.95));
  if (t >= 46.95 && t < 47.3) return -90 * (1 - easeOut(span(t, 46.95, 47.3)));
  return 0;
}

function Screen({ t }: { t: number }) {
  const dash = t >= 36.35 && t < 46.95;
  const chat = t < 20 ? 1 - span(t, 3.78, 4.05) : span(t, 48.35, 48.9);
  const doors = t >= 3.7 && t < 6.05;
  // White status text while the red doors fill the screen.
  const onRed = doors && chat < 0.5 && t < 5.4;
  return (
    <div className={s.screen}>
      <div className={s.box}>
        <div className={s.flip} style={{ transform: `perspective(1400px) rotateY(${flip(t)}deg)` }}>
          {dash ? <Dashboard t={t} /> : t >= 3.7 && <Invite t={t} />}
          {doors && (
            <div className={s.layer} style={{ opacity: t < 4.1 ? span(t, 3.78, 4.05) : 1 }}>
              <Doors t={t} />
            </div>
          )}
        </div>
        {chat > 0 && (
          <div className={s.layer} style={{ opacity: chat }}>
            <Chat t={t} />
          </div>
        )}
        <div className={s.status} style={{ color: onRed ? "#fff" : "#1d1416" }}>
          <span>9:41</span>
          <span className={s.bars} aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <b />
          </span>
        </div>
        <i className={s.island} />
      </div>
    </div>
  );
}

const LINE = 23;

function NoteView({ note, t }: { note: Note; t: number }) {
  if (t < note.at - 0.05 || t > note.out + 0.32) return null;
  const left = note.side === "l";
  const fade = 1 - span(t, note.out, note.out + 0.3);
  const arrowAt = note.at + 0.3;
  const draw = easeInOut(span(t, arrowAt, arrowAt + 0.45));
  const head = span(t, arrowAt + 0.4, arrowAt + 0.5);

  const sx = left ? 146 : 394;
  const sy = note.y + (note.lines.length * LINE) / 2 + 2;
  const [ex, ey] = stage(note.to);
  const dir = left ? 1 : -1;
  const dx = Math.abs(ex - sx);
  const c1 = [sx + dir * Math.max(26, dx * 0.45), sy + (ey - sy) * 0.08 - 12];
  const c2 = [ex - dir * Math.max(16, dx * 0.22), ey - (ey - sy) * 0.4 - 8];
  const ang = Math.atan2(ey - c2[1], ex - c2[0]);
  const wing = (da: number) => [ex + 9 * Math.cos(ang + Math.PI + da), ey + 9 * Math.sin(ang + Math.PI + da)];
  const [a, b] = [wing(0.5), wing(-0.5)];

  const box: CSSProperties = left ? { right: 540 - 140, textAlign: "right" } : { left: 400, textAlign: "left" };
  return (
    <>
      <p className={s.note} style={{ ...box, top: note.y, opacity: fade, rotate: `${note.tilt}deg` }}>
        {note.lines.map((line, i) => {
          const p = span(t, note.at + i * 0.2, note.at + i * 0.2 + 0.32);
          return (
            <span key={line} style={{ clipPath: `inset(-20% ${(1 - p) * 100}% -30% -4%)` }}>
              {line}
            </span>
          );
        })}
      </p>
      <svg className={s.arrow} viewBox="0 0 540 675" style={{ opacity: fade }} aria-hidden="true">
        {/* A white edge under the red line keeps it readable where it crosses the phone. */}
        {[s.halo, undefined].map((cls) => (
          <g key={cls ?? "ink"} className={cls}>
            <path
              d={`M${sx} ${sy}C${c1.join(" ")} ${c2.join(" ")} ${ex} ${ey}`}
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={1 - draw}
            />
            {head > 0 && <path d={`M${a.join(" ")}L${ex} ${ey}L${b.join(" ")}`} opacity={head} />}
          </g>
        ))}
      </svg>
    </>
  );
}

function TapView({ tap, t }: { tap: Tap; t: number }) {
  const end = tap.at + (tap.to ? 0.5 : 0);
  if (t < tap.at - 0.3 || t > end + 0.45) return null;
  const move = tap.to ? easeInOut(span(t, tap.at, end)) : 0;
  const [x0, y0] = stage([tap.x, tap.y]);
  const [x1, y1] = tap.to ? stage(tap.to) : [x0, y0];
  const x = mix(x0, x1, move);
  const y = mix(y0, y1, move);
  const shown = easeOut(span(t, tap.at - 0.3, tap.at - 0.12)) * (1 - span(t, end + 0.15, end + 0.42));
  const press = tap.to ? (t >= tap.at && t <= end ? 0.84 : 1) : mix(1, 0.8, span(t, tap.at, tap.at + 0.08)) + 0.2 * span(t, tap.at + 0.1, tap.at + 0.22);
  const ring = span(t, tap.at, tap.at + 0.45);
  return (
    <>
      {!tap.to && ring > 0 && ring < 1 && (
        <i className={s.ripple} style={{ left: x, top: y, width: mix(16, 52, ring), height: mix(16, 52, ring), opacity: 0.7 * (1 - ring) }} />
      )}
      <i className={s.finger} style={{ left: x, top: y, opacity: shown, transform: `translate(-50%, -50%) scale(${press})` }} />
    </>
  );
}

export function Stage({ t }: { t: number }) {
  const mark = easeOut(span(t, 47.1, 47.6)) * (1 - span(t, 48.3, 48.8));
  return (
    <div className={s.stage}>
      <div className={s.phone}>
        <Screen t={t} />
      </div>
      {NOTES.map((n) => (
        <NoteView key={n.at} note={n} t={t} />
      ))}
      {TAPS.map((tap) => (
        <TapView key={tap.at} tap={tap} t={t} />
      ))}
      <div className={s.mark} style={{ opacity: mark, transform: `translateY(${(1 - mark) * 8}px)` }}>
        <i />
        <p>every thread of your big day, in one place</p>
      </div>
      {/* Loaded up front, so the album has its photos the moment it opens. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/hero/invite-flatlay.jpg" alt="" className={s.preload} />
    </div>
  );
}

export function Reel() {
  const [t, setT] = useState(0);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    window.__reel = { fps: FPS, length: LENGTH, seek: (v) => flushSync(() => setT(v)) };
    if (params.has("record")) return;
    const from = Number(params.get("t")) || 0;
    const start = performance.now() - from * 1000;
    let frame = 0;
    const tick = (now: number) => {
      setT(((now - start) / 1000) % LENGTH);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return <Stage t={t} />;
}
