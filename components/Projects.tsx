import Image from "next/image";
import { projects } from "@/lib/data";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <Reveal className="section__header">
          <span className="section__label">03 — Projects</span>
          <h2 className="section__title">Dự án nổi bật</h2>
        </Reveal>
        <div className="projects__grid">
          {projects.map((project) => (
            <Reveal key={project.title} className="project-card">
              <div className={`project-card__visual ${project.visual}`}>
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`Screenshot — ${project.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 280px"
                    className="project-card__image"
                  />
                ) : null}
                <span className="project-card__num">{project.num}</span>
              </div>
              <div className="project-card__body">
                <div className="project-card__tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="project-card__results">
                  {project.results.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                <div className="project-card__links">
                  <a
                    href={project.demo}
                    className="project-link"
                    target={project.demo.startsWith("http") ? "_blank" : undefined}
                    rel={project.demo.startsWith("http") ? "noopener noreferrer" : undefined}
                  >
                    Live Demo →
                  </a>
                  {project.github !== "#" && (
                    <a
                      href={project.github}
                      className="project-link project-link--muted"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
