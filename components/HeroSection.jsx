import { codeHighlights, profile, quickStats } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>{profile.headline}</h1>
        <p className="hero-copy">{profile.summary}</p>
        <div className="hero-actions" aria-label="Acoes principais">
          <a className="button button-primary" href="#projetos">
            Ver projetos
          </a>
          <a className="button button-secondary" href={profile.resume}>
            Baixar curriculo
          </a>
          <a className="button button-secondary" href={`mailto:${profile.email}`}>
            Entrar em contato
          </a>
        </div>
      </div>

      <aside className="profile-panel" aria-label="Resumo profissional">
        <div className="status-row">
          <span className="status-dot" />
          <span>{profile.availability}</span>
        </div>
        <div className="code-card">
          <span className="code-line">
            <b>const</b> dev = {"{"}
          </span>
          {codeHighlights.map((line) => (
            <span className="code-line indent" key={line}>
              {line}
            </span>
          ))}
          <span className="code-line">{"}"}</span>
        </div>
        <div className="quick-stats">
          {quickStats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </aside>
    </section>
  );
}
