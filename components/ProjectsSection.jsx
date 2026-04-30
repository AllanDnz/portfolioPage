import { projects } from "@/data/portfolio";
import styles from "./ProjectsSection.module.scss";

export function ProjectsSection() {
  return (
    <section className={styles.section} id="projetos">
      <div className={styles.heading}>
        <p className={styles.eyebrow}>Projetos</p>
        <h2>Projetos feitos e em andamento.</h2>
      </div>

      <div className={styles.grid}>
        {projects.map((project) => {
          const coverImage = project.images?.[0];

          return (
            <article className={styles.card} key={project.title}>
              {coverImage ? (
                <a className={styles.cover} href={project.detailHref || project.links[0]?.href}>
                  <img src={coverImage.src} alt={coverImage.alt} />
                  <span>Ver detalhes</span>
                </a>
              ) : (
                <div className={styles.preview}>
                  <span>{project.label}</span>
                </div>
              )}

              <div className={styles.body}>
                <p className={styles.label}>{project.label}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.longDescription ? <p>{project.longDescription}</p> : null}

                <div className={styles.tags}>
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                {project.highlights ? (
                  <ul className={styles.highlights}>
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                ) : null}

                <div className={styles.links}>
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
