import { skillGroups } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section className="section skills-section" id="skills">
      <div className="section-heading">
        <p className="eyebrow">Skills</p>
        <h2>Hard e Soft Skills</h2>
      </div>

      <div className="skill-groups skill-groups-grid">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h3>{group.title}</h3>
            {group.sections ? (
              <div className="skill-subgroups">
                {group.sections.map((section) => (
                  <div className="skill-subgroup" key={section.title}>
                    <h4>{section.title}</h4>
                    <div className="tags large">
                      {section.skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="tags large">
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
