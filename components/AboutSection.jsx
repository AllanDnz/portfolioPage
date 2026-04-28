import { aboutParagraphs } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section className="section" id="sobre">
      <div className="section-heading">
        <p className="eyebrow">Sobre</p>
        <h2>Transformando ideias em software!</h2>
      </div>
      <div className="about-grid">
        {aboutParagraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
