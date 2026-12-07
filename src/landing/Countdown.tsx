"use client";

import { useSyncExternalStore } from "react";
import styles from "./Features.module.css";

const MINUTE = 60_000;

/** Wakes React each second; it only re-renders when the minute changes. */
const subscribe = (tick: () => void) => {
  const id = window.setInterval(tick, 1000);
  return () => window.clearInterval(id);
};
const nowMinute = () => Math.floor(Date.now() / MINUTE);
const serverMinute = () => -1;

/** Days, hours and minutes to the sample couple's wedding, ticking. Blank until it is in the browser. */
export function Countdown({ to }: { to: string }) {
  const minute = useSyncExternalStore(subscribe, nowMinute, serverMinute);
  const left = minute < 0 ? null : Math.max(0, Math.floor((Date.parse(to) - minute * MINUTE) / MINUTE));
  const parts: [string, string][] = [
    [left === null ? "--" : String(Math.floor(left / 1440)), "Days"],
    [left === null ? "--" : String(Math.floor(left / 60) % 24).padStart(2, "0"), "Hrs"],
    [left === null ? "--" : String(left % 60).padStart(2, "0"), "Min"],
  ];
  return (
    <div className={styles.count} role="timer" aria-label="Time left to the wedding">
      {parts.map(([value, unit]) => (
        <span key={unit}>
          {value}
          <small>{unit}</small>
        </span>
      ))}
    </div>
  );
}
