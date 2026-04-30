import { projects } from "@/data/portfolio";
import styles from "./AkonCupPage.module.scss";

const project = projects.find((item) => item.title === "Akon Cup");

export const metadata = {
  title: "Akon Cup | Projeto de Allan Cristhian",
  description:
    "Estudo de caso do Akon Cup, aplicação full stack de bolão esportivo com Angular, Spring Boot, JWT, ranking e área administrativa.",
};

const detailSections = [
  {
    eyebrow: "Produto",
    title: "Bolão esportivo com regras bem definidas",
    text:
      "O Akon Cup organiza palpites de partidas do dia, histórico pessoal, ranking e conteúdos liberados conforme o contexto do jogo. A aplicação prioriza previsibilidade dos dados, segurança no acesso e boa experiência em desktop e mobile.",
  },
  {
    eyebrow: "Frontend",
    title: "Angular modular e experiência responsiva",
    text:
      "O frontend foi estruturado por domínio, separando autenticação, partidas, apostas, ranking, layout e área administrativa. A interface usa standalone components, rotas protegidas, interceptor HTTP para JWT, empty states, loading states, toasts, modais, dark mode persistido e feedback visual contextual.",
  },
  {
    eyebrow: "Backend",
    title: "API REST com regras no servidor",
    text:
      "O backend em Spring Boot concentra autenticação, autorização, regras de negócio e disponibilidade dos dados. A API usa Spring Security, JWT, JPA/Hibernate e banco relacional para usuários, partidas, apostas e classificações.",
  },
  {
    eyebrow: "Arquitetura",
    title: "Frontend e backend desacoplados",
    text:
      "A solução foi pensada com deploy separado: Angular na Vercel e Spring Boot na Railway. Essa separação ajuda a manter responsabilidades claras, permite evoluir a interface sem acoplar regra sensível no navegador e facilita o crescimento incremental.",
  },
];

export default function AkonCupPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <a className={styles.backLink} href="/#projetos">
          Voltar ao portfólio
        </a>
        <p className={styles.eyebrow}>Projeto full stack</p>
        <h1>{project.title}</h1>
        <p>{project.description}</p>
        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </header>

      <section className={styles.summary}>
        {detailSections.map((section) => (
          <article key={section.title}>
            <p className={styles.eyebrow}>{section.eyebrow}</p>
            <h2>{section.title}</h2>
            <p>{section.text}</p>
          </article>
        ))}
      </section>

      <section className={styles.gallery} aria-label="Prints do Akon Cup">
        <div className={styles.heading}>
          <p className={styles.eyebrow}>Interface</p>
          <h2>Principais telas da aplicação.</h2>
        </div>

        {project.images.map((image) => (
          <figure className={styles.shot} key={image.src}>
            <img src={image.src} alt={image.alt} />
            <figcaption>{image.alt}</figcaption>
          </figure>
        ))}
      </section>
    </main>
  );
}
