"use client";

import { useEffect, useRef } from "react";

const CELL = 14;
const LEVELS = 11;

/** Layered sines: cheap, smooth and never repeats visibly at page scale. */
function ground(x: number, y: number, t: number) {
  return (
    Math.sin(x * 0.0042 + t * 0.11) * 0.34 +
    Math.sin(y * 0.0061 - t * 0.08 + x * 0.0021) * 0.3 +
    Math.sin((x + y) * 0.0083 + t * 0.06) * 0.16 +
    Math.sin(x * 0.013 - y * 0.009) * 0.08
  );
}

/**
 * Contour map drawn with marching squares. The ground rises under the pointer,
 * and `summit` marks a selector whose element always sits on a peak.
 */
export function Terrain({ summit, className }: { summit?: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stroke = getComputedStyle(canvas).color;
    let width = 0, height = 0, cols = 0, rows = 0;
    let field = new Float32Array(0);
    let peak: { x: number; y: number; r: number } | null = null;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, lift: 0, target: 0 };
    let frame = 0, last = 0, visible = true;
    const born = performance.now();

    const draw = (now: number) => {
      const seconds = still.matches ? 0 : (now - born) / 1000;
      const rise = still.matches ? 1 : 1 - Math.pow(1 - Math.min(seconds / 1.8, 1), 3);
      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;
      pointer.lift += (pointer.target - pointer.lift) * 0.07;

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = i * CELL, y = j * CELL;
          let h = ground(x, y, seconds);
          if (peak) {
            const d = ((x - peak.x) ** 2 + (y - peak.y) ** 2) / (peak.r * peak.r);
            h = h * (1 - Math.exp(-d)) + Math.exp(-d * 0.6) * 0.95;
          }
          if (pointer.lift > 0.01) {
            const d = ((x - pointer.x) ** 2 + (y - pointer.y) ** 2) / 26000;
            if (d < 5) h += Math.exp(-d) * 0.5 * pointer.lift;
          }
          field[j * cols + i] = h * rise;
        }
      }

      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = stroke;
      for (let l = 0; l < LEVELS; l++) {
        const level = -0.75 + (l * 1.8) / LEVELS;
        ctx.lineWidth = l % 4 === 0 ? 1.7 : 0.8;
        ctx.beginPath();
        for (let j = 0; j < rows - 1; j++) {
          for (let i = 0; i < cols - 1; i++) {
            const k = j * cols + i;
            const a = field[k] - level, b = field[k + 1] - level;
            const c = field[k + cols + 1] - level, d = field[k + cols] - level;
            const x = i * CELL, y = j * CELL;
            let open = false;
            const edge = (px: number, py: number) => {
              if (open) ctx.lineTo(px, py);
              else ctx.moveTo(px, py);
              open = !open;
            };
            if (a > 0 !== b > 0) edge(x + (CELL * a) / (a - b), y);
            if (b > 0 !== c > 0) edge(x + CELL, y + (CELL * b) / (b - c));
            if (c > 0 !== d > 0) edge(x + (CELL * d) / (d - c), y + CELL);
            if (d > 0 !== a > 0) edge(x, y + (CELL * a) / (a - d));
          }
        }
        ctx.stroke();
      }
    };

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < 30) return;
      last = now;
      draw(now);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      if (still.matches) draw(performance.now());
      else if (visible && !document.hidden) frame = requestAnimationFrame(loop);
    };
    const resize = () => {
      const box = host.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      cols = Math.ceil(width / CELL) + 2;
      rows = Math.ceil(height / CELL) + 2;
      field = new Float32Array(cols * rows);
      const target = summit ? host.querySelector(summit)?.getBoundingClientRect() : null;
      peak = target
        ? { x: target.left - box.left + target.width / 2, y: target.top - box.top + target.height / 2, r: target.width * 0.72 }
        : null;
      draw(performance.now());
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = host.getBoundingClientRect();
      pointer.tx = e.clientX - box.left;
      pointer.ty = e.clientY - box.top;
      if (pointer.target === 0 && pointer.lift < 0.05) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.target = 1;
    };
    const leave = () => { pointer.target = 0; };

    const sizes = new ResizeObserver(resize);
    const views = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    sizes.observe(host);
    views.observe(host);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", sync);
    still.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", sync);
      still.removeEventListener("change", sync);
    };
  }, [summit]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
