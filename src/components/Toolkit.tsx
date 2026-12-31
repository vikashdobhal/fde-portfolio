import { toolkit } from "@/content/site";
import styles from "./Toolkit.module.css";

const marks = {
  ridge: <path d="M4 34 22 12l12 14 10-12 32 20" />,
  river: <path d="M4 14c18-12 18 24 36 12s18 20 36 6" />,
  peak: <path d="M40 6 62 38H18Z" />,
  road: <><path d="M4 16h72" /><path d="M4 28h72" strokeDasharray="12 8" /></>,
};

export function Toolkit() {
  return (
    <section id="toolkit" className={styles.toolkit} aria-labelledby="toolkit-title">
      <div className={styles.head}>
        <h2 id="toolkit-title">Map legend</h2>
        <p>The tools behind the projects above, grouped by the job they do.</p>
      </div>
      <dl className={styles.legend}>
        {toolkit.map((group) => (
          <div key={group.area}>
            <dt>
              <svg viewBox="0 0 80 44" aria-hidden="true">{marks[group.mark]}</svg>
              {group.area}
            </dt>
            <dd>{group.tools.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
