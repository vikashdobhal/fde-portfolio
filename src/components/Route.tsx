"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { route } from "@/content/site";
import styles from "./Route.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const RIDGE =
  "M0 372 C50 366 80 338 120 338 C190 338 200 372 250 352 C300 330 310 262 360 262 C420 262 430 306 480 292 C530 276 550 178 600 178 C660 178 670 232 725 214 C780 194 790 104 840 104 C900 104 905 152 955 136 C1010 116 1030 34 1080 34 C1120 34 1150 62 1200 74";
const PEAKS = [338, 262, 178, 104, 34];

export function Route() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(min-width: 900px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)", () => {
      const section = root.current!;
      const path = section.querySelector<SVGPathElement>("[data-trail]")!;
      const marker = section.querySelector<SVGGElement>("[data-marker]")!;
      const steps = Array.from(section.querySelectorAll<HTMLElement>("[data-step]"));
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;

      const render = (progress: number) => {
        const at = path.getPointAtLength(length * progress);
        path.style.strokeDashoffset = `${length * (1 - progress)}`;
        marker.setAttribute("transform", `translate(${at.x} ${at.y})`);
        steps.forEach((step, i) => step.toggleAttribute("data-reached", at.x >= 100 + i * 240));
      };
      const state = { progress: 0 };
      render(0);
      gsap.to(state, {
        progress: 1,
        ease: "none",
        onUpdate: () => render(state.progress),
        scrollTrigger: { trigger: section, start: "top 35%", end: "bottom bottom", scrub: 0.6 },
      });
      return () => {
        path.removeAttribute("style");
        marker.setAttribute("transform", "translate(1080 34)");
        steps.forEach((step) => step.setAttribute("data-reached", ""));
      };
    });
  }, { scope: root });

  return (
    <section ref={root} id="route" className={styles.route} aria-labelledby="route-title">
      <div className={styles.stage}>
        <h2 id="route-title">The route from their problem to working software</h2>
        <svg className={styles.ridge} viewBox="0 -30 1200 430" aria-hidden="true">
          <path className={styles.land} d={`${RIDGE} V400 H0 Z`} />
          <path className={styles.path} d={RIDGE} />
          <path className={styles.trail} d={RIDGE} data-trail />
          {PEAKS.map((y, i) => <circle key={y} className={styles.stop} cx={120 + i * 240} cy={y} r="7" />)}
          <g data-marker transform="translate(1080 34)">
            <path className={styles.pole} d="M0 0V-52" />
            <path className={styles.flag} d="M0 -54 L36 -42 L0 -29 Z" />
          </g>
        </svg>
        <ol className={styles.steps}>
          {route.map((step, i) => (
            <li key={step.title} data-step data-reached="">
              <h3><span>{i + 1}</span> {step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
