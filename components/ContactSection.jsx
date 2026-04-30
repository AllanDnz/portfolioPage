import { profile } from "@/data/portfolio";
import styles from "./ContactSection.module.scss";

export function ContactSection() {
  return (
    <section className={styles.section} id="contato">
      <div className={styles.content}>
        <p className={styles.eyebrow}>Contato</p>
        <h2>Vamos construir algo juntos?</h2>
        <p>Entre em contato por e-mail, GitHub ou Instagram para oportunidades e projetos.</p>
      </div>
      <div className={styles.actions}>
        <a className={`${styles.button} ${styles.primary}`} href={`mailto:${profile.email}`}>
          E-mail
        </a>
        <a className={`${styles.button} ${styles.secondary}`} href={profile.github}>
          GitHub
        </a>
        <a className={`${styles.button} ${styles.secondary}`} href={profile.instagram}>
          Instagram
        </a>
      </div>
    </section>
  );
}
