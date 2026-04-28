import { profile } from "@/data/portfolio";

export function ContactSection() {
  return (
    <section className="contact-section" id="contato">
      <div>
        <p className="eyebrow">Contato</p>
        <h2>Vamos construir algo juntos?</h2>
        <p>Entre em contato por e-mail, GitHub ou Instagram para oportunidades e projetos.</p>
      </div>
      <div className="contact-actions">
        <a className="button button-primary" href={`mailto:${profile.email}`}>
          Email
        </a>
        <a className="button button-secondary" href={profile.github}>
          GitHub
        </a>
        <a className="button button-secondary" href={profile.instagram}>
          Instagram
        </a>
      </div>
    </section>
  );
}
