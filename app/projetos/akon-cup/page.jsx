import { projects } from "@/data/portfolio";

const project = projects.find((item) => item.title === "Akon Cup");

export const metadata = {
  title: "Akon Cup | Projeto de Allan Cristhian",
  description:
    "Estudo de caso do Akon Cup, aplicacao full stack de bolao esportivo com Angular, Spring Boot, JWT, ranking e area administrativa.",
};

const detailSections = [
  {
    eyebrow: "Produto",
    title: "Bolao esportivo com regras bem definidas",
    text:
      "O Akon Cup organiza palpites de partidas do dia, historico pessoal, ranking e conteudos liberados conforme o contexto do jogo. A aplicacao prioriza previsibilidade dos dados, seguranca no acesso e boa experiencia em desktop e mobile.",
  },
  {
    eyebrow: "Frontend",
    title: "Angular modular e experiencia responsiva",
    text:
      "O frontend foi estruturado por dominio, separando autenticacao, partidas, apostas, ranking, layout e area administrativa. A interface usa standalone components, rotas protegidas, interceptor HTTP para JWT, empty states, loading states, toasts, modais, dark mode persistido e feedback visual contextual.",
  },
  {
    eyebrow: "Backend",
    title: "API REST com regras no servidor",
    text:
      "O backend em Spring Boot concentra autenticacao, autorizacao, regras de negocio e disponibilidade dos dados. A API usa Spring Security, JWT, JPA/Hibernate e banco relacional para usuarios, partidas, apostas e classificacoes.",
  },
  {
    eyebrow: "Arquitetura",
    title: "Frontend e backend desacoplados",
    text:
      "A solucao foi pensada com deploy separado: Angular na Vercel e Spring Boot na Railway. Essa separacao ajuda a manter responsabilidades claras, permite evoluir a interface sem acoplar regra sensivel no navegador e facilita crescimento incremental.",
  },
];

export default function AkonCupPage() {
  return (
    <main className="project-detail-page">
      <header className="project-detail-header">
        <a className="back-link" href="/#projetos">
          Voltar ao portfolio
        </a>
        <p className="eyebrow">Projeto full stack</p>
        <h1>{project.title}</h1>
        <p>{project.description}</p>
        <div className="tags large">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </header>

      <section className="project-detail-summary">
        {detailSections.map((section) => (
          <article key={section.title}>
            <p className="eyebrow">{section.eyebrow}</p>
            <h2>{section.title}</h2>
            <p>{section.text}</p>
          </article>
        ))}
      </section>

      <section className="project-detail-gallery" aria-label="Prints do Akon Cup">
        <div className="section-heading">
          <p className="eyebrow">Interface</p>
          <h2>Principais telas da aplicacao.</h2>
        </div>

        {project.images.map((image) => (
          <figure className="project-detail-shot" key={image.src}>
            <img src={image.src} alt={image.alt} />
            <figcaption>{image.alt}</figcaption>
          </figure>
        ))}
      </section>
    </main>
  );
}
