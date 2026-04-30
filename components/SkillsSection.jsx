import { skillGroups } from "@/data/portfolio";
import styles from "./SkillsSection.module.scss";

export function SkillsSection() {
  return (
    <section className={styles.section} id="skills">
      <div className={styles.heading}>
        <p className={styles.eyebrow}>Skills</p>
        <h2>Hard e Soft Skills</h2>
      </div>

      <div className={styles.grid}>
        {skillGroups.map((group) => (
          <div className={styles.card} key={group.title}>
            <h3>{group.title}</h3>
            {group.sections ? (
              <div className={styles.subgroups}>
                {group.sections.map((section) => (
                  <div className={styles.subgroup} key={section.title}>
                    <h4>{section.title}</h4>
                    <div className={styles.tags}>
                      {section.skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className={styles.tags}>
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
