"use client";

import { useEffect, useRef } from "react";
import styles from "./Hero.module.css";

/** Letters widen near the pointer while their neighbours give up the space. */
export function StretchName({ name }: { name: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lines = Array.from(root.querySelectorAll<HTMLElement>("[data-line]")).map((el) => {
      const letters = Array.from(el.children) as HTMLElement[];
      return { el, letters, now: letters.map(() => 100), goal: letters.map(() => 100) };
    });
    let frame = 0;

    const step = () => {
      let moving = false;
      for (const line of lines) {
        line.letters.forEach((letter, i) => {
          const gap = line.goal[i] - line.now[i];
          if (Math.abs(gap) < 0.2) return;
          line.now[i] += gap * 0.14;
          letter.style.fontStretch = `${line.now[i].toFixed(1)}%`;
          moving = true;
        });
      }
      frame = moving ? requestAnimationFrame(step) : 0;
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(step); };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      for (const line of lines) {
        const box = line.el.getBoundingClientRect();
        const count = line.letters.length;
        const near = Math.exp(-(((e.clientY - box.top - box.height / 2) / box.height) ** 2) * 1.2);
        const raw = line.letters.map((_, i) => {
          const centre = box.left + ((i + 0.5) / count) * box.width;
          const d = (e.clientX - centre) / (box.width / count);
          return 1 + Math.exp(-(d * d) / 1.4) * 1.3 * near;
        });
        const total = raw.reduce((sum, n) => sum + n, 0);
        line.goal = raw.map((n) => Math.min(150, Math.max(50, (n / total) * count * 100)));
      }
      wake();
    };
    const rest = () => {
      for (const line of lines) line.goal = line.goal.map(() => 100);
      wake();
    };

    const area = root.closest("section") ?? root;
    area.addEventListener("pointermove", move as EventListener);
    area.addEventListener("pointerleave", rest);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", move as EventListener);
      area.removeEventListener("pointerleave", rest);
    };
  }, []);

  return (
    <h1 ref={ref} id="name" className={styles.name}>
      <span className="srOnly">{name}</span>
      {name.split(" ").map((word) => (
        <span key={word} data-line className={styles.line} aria-hidden="true">
          {Array.from(word).map((letter, i) => <span key={i}>{letter}</span>)}
        </span>
      ))}
    </h1>
  );
}
