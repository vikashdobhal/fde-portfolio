import { featured, projects } from "@/content/site";
import { ContrastCheck } from "./ContrastCheck";
import styles from "./Work.module.css";

export function Work() {
  return (
    <section id="work" className={styles.work} aria-labelledby="work-title">
      <h2 id="work-title">Work you can open and read</h2>
      <article className={styles.featured}>
        <div className={styles.story}>
          <h3>{featured.title}</h3>
          <p>{featured.summary}</p>
          <p className={styles.stack}>Built with {featured.stack}.</p>
          <a className={styles.link} href={featured.href}>Read the ada-scan code</a>
        </div>
        <ContrastCheck />
      </article>
      <ul className={styles.list}>
        {projects.map((project) => (
          <li key={project.title}>
            <a href={project.href}>
              <h3>{project.title}</h3>
              <p>{project.text}</p>
              <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 40 40 8M14 8h26v26" /></svg>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
