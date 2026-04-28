import { projects } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section className="section section-muted" id="projetos">
      <div className="section-heading">
        <p className="eyebrow">Projetos</p>
        <h2>Trabalhos selecionados.</h2>
      </div>

      <div className="project-grid project-grid-featured">
        {projects.map((project) => {
          const coverImage = project.images?.[0];

          return (
            <article className="project-card project-card-featured" key={project.title}>
              {coverImage ? (
                <a className="project-cover" href={project.detailHref || project.links[0]?.href}>
                  <img src={coverImage.src} alt={coverImage.alt} />
                  <span>Ver detalhes</span>
                </a>
              ) : (
                <div className="project-preview preview-blue">
                  <span>{project.label}</span>
                </div>
              )}

              <div className="project-body project-body-featured">
                <p className="project-label">{project.label}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.longDescription ? <p>{project.longDescription}</p> : null}

                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                {project.highlights ? (
                  <ul className="project-highlights">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                ) : null}

                <div className="project-links">
                  {project.links.map((link) => (
                    <a href={link.href} key={`${project.title}-${link.label}`}>
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
