import { timelineItems } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section className="section experience-section" id="experiencia">
      <div className="section-heading">
        <p className="eyebrow">Experiencia</p>
        <h2>Experiencia profissional.</h2>
      </div>

      <div className="timeline experience-list">
        {timelineItems.map((item) => (
          <div className="timeline-item" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
