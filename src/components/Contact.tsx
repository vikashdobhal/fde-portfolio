import { site } from "@/content/site";
import styles from "./Contact.module.css";
import { Terrain } from "./Terrain";

const links = [
  { label: "Email me", href: site.email && `mailto:${site.email}` },
  { label: "LinkedIn", href: site.linkedin },
  { label: "Find me on GitHub", href: site.github },
].filter((link) => link.href);

export function Contact() {
  return (
    <footer id="contact" className={styles.contact}>
      <Terrain className={styles.terrain} />
      <h2>Where does the work get stuck?</h2>
      <p className={styles.lead}>Show me, and we can plan the first step from there.</p>
      <ul>{links.map((link) => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul>
      <p className={styles.sign}>{site.name}, {site.place}</p>
    </footer>
  );
}
