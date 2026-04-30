import { aboutParagraphs } from "@/data/portfolio";
import styles from "./AboutSection.module.scss";

export function AboutSection() {
  return (
    <section className={styles.section} id="sobre">
      <div className={styles.heading}>
        <p className={styles.eyebrow}>Sobre</p>
        <h2>Transformando ideias em software.</h2>
      </div>
      <div className={styles.grid}>
        {aboutParagraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
