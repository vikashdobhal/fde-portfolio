"use client";

import { useState } from "react";
import styles from "./Work.module.css";

const AA = 4.5;
const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

function luminance(hex: string) {
  const [r, g, b] = channels(hex).map((value) => {
    const c = value / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Moves the text towards black or white, whichever can pass, in small steps. */
function repair(text: string, ground: string) {
  const end = contrast("#000000", ground) > contrast("#ffffff", ground) ? 0 : 255;
  for (let mix = 0; mix <= 1; mix += 0.02) {
    const next = `#${channels(text).map((c) => Math.round(c + (end - c) * mix).toString(16).padStart(2, "0")).join("")}`;
    if (contrast(next, ground) >= AA) return next;
  }
  return end ? "#ffffff" : "#000000";
}

export function ContrastCheck() {
  const [text, setText] = useState("#e58f6d");
  const [ground, setGround] = useState("#f6efe2");
  const ratio = contrast(text, ground);
  const passes = ratio >= AA;
  // Round down so a near miss never reads as 4.5.
  const shown = (Math.floor(ratio * 100) / 100).toFixed(2);

  return (
    <div className={styles.check}>
      <p className={styles.checkTitle}>Try one of the rules it tests</p>
      <p className={styles.sample} style={{ color: text, background: ground }}>Can everyone read this?</p>
      <div className={styles.controls}>
        <label><input type="color" value={text} onChange={(e) => setText(e.target.value)} />Text</label>
        <label><input type="color" value={ground} onChange={(e) => setGround(e.target.value)} />Background</label>
        <button type="button" aria-disabled={passes} onClick={() => { if (!passes) setText(repair(text, ground)); }}>Fix the text colour</button>
      </div>
      <p className={styles.result} role="status">
        <strong>{shown}:1</strong> {passes ? "Passes for body text. WCAG AA asks for 4.5:1." : "Too faint for body text. WCAG AA asks for 4.5:1."}
      </p>
    </div>
  );
}
