import Image from "next/image";
import { nav, site } from "@/content/site";
import styles from "./Hero.module.css";
import { StretchName } from "./StretchName";
import { Terrain } from "./Terrain";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="name">
      <Terrain className={styles.terrain} summit="[data-summit]" />
      <header className={styles.bar}>
        <p>{site.role}, {site.place}</p>
        <nav aria-label="Main">
          <ul>
            {nav.map((item) => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}
          </ul>
        </nav>
      </header>
      <StretchName name={site.name} />
      <div className={styles.portrait} data-summit>
        <Image src="/vikash-dobhal.jpg" alt="Vikash Dobhal, arms folded, in a dark blazer and glasses" width={400} height={400} sizes="(max-width: 800px) 62vw, 380px" preload />
      </div>
      <div className={styles.intro}>
        <p>{site.intro}</p>
        <a className={styles.cta} href="#work">See the work</a>
      </div>
    </section>
  );
}
