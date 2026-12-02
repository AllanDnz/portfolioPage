import { timelineItems } from "@/data/portfolio";
import styles from "./ExperienceSection.module.scss";

export function ExperienceSection() {
  return (
    <section className={styles.section} id="experiencia">
      <div className={styles.heading}>
        <p className={styles.eyebrow}>Experiência</p>
        <h2>Experiência profissional.</h2>
      </div>

      <div className={styles.timeline}>
        {timelineItems.map((item) => (
          <div className={styles.item} key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            {item.responsibilities?.length > 0 && (
              <ul className={styles.responsibilities}>
                {item.responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
