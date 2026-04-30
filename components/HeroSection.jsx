import { codeHighlights, profile, quickStats } from "@/data/portfolio";
import styles from "./HeroSection.module.scss";

export function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1>{profile.headline}</h1>
        <p className={styles.copy}>{profile.summary}</p>
        <div className={styles.actions} aria-label="Ações principais">
          <a className={`${styles.button} ${styles.primary}`} href="#projetos">
            Ver projetos
          </a>
          <a className={`${styles.button} ${styles.secondary}`} href={profile.resume}>
            Baixar currículo
          </a>
          <a className={`${styles.button} ${styles.secondary}`} href={`mailto:${profile.email}`}>
            Entrar em contato
          </a>
        </div>
      </div>

      <aside className={styles.panel} aria-label="Resumo profissional">
        <div className={styles.statusRow}>
          <span className={styles.statusDot} />
          <span>{profile.availability}</span>
        </div>
        <div className={styles.codeCard}>
          <span>
            <b>const</b> dev = {"{"}
          </span>
          {codeHighlights.map((line) => (
            <span className={styles.indent} key={line}>
              {line}
            </span>
          ))}
          <span>{"}"}</span>
        </div>
        <div className={styles.quickStats}>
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
