import { useEffect, useRef, useState } from "react";

import {
  projects,
  projectStatusLabel,
  type Project,
} from "./projectsData";

import "./Projects.css";

const GITHUB_PROFILE_URL = "https://github.com/Jgsantosx";

/* Elementos que podem receber foco dentro do modal */
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

type ProjectLink = {
  label: string;
  href: string;
};

function getProjectLinks(project: Project): ProjectLink[] {
  const links = [
    { label: "Ver código", href: project.githubUrl },
    { label: "Abrir demo", href: project.demoUrl },
    { label: "Ver vídeo", href: project.videoUrl },
  ];

  return links.filter((link): link is ProjectLink =>
    Boolean(link.href),
  );
}

function hasDetails(project: Project) {
  return Boolean(
    project.problem ||
      project.solution ||
      project.technicalDecisions?.length,
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const dialogRef = useRef<HTMLDivElement>(null);

  // Elemento que abriu o modal; recebe o foco de volta ao fechar
  const triggerRef = useRef<HTMLElement | null>(null);

  function openProject(project: Project, trigger: HTMLElement) {
    triggerRef.current = trigger;
    setSelectedProject(project);
  }

  function closeProject() {
    setSelectedProject(null);
  }

  /*
    Enquanto o modal está aberto:
    - trava o scroll da página;
    - move o foco para o diálogo;
    - Escape fecha;
    - Tab / Shift+Tab circulam apenas dentro do diálogo.
    Ao fechar, o foco volta para quem abriu o modal.
  */
  useEffect(() => {
    if (!selectedProject) {
      return;
    }

    const dialog = dialogRef.current;
    const trigger = triggerRef.current;

    document.body.style.overflow = "hidden";
    dialog?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedProject(null);
        return;
      }

      if (event.key !== "Tab" || !dialog) {
        return;
      }

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          FOCUSABLE_SELECTOR,
        ),
      );

      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const focusIsOutside = !dialog.contains(active);

      if (
        event.shiftKey &&
        (active === first ||
          active === dialog ||
          focusIsOutside)
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (active === last || focusIsOutside)
      ) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown,
      );
      document.body.style.overflow = "";
      trigger?.focus();
    };
  }, [selectedProject]);

  const modalLinks = selectedProject
    ? getProjectLinks(selectedProject)
    : [];

  return (
    <section
      className="projects section"
      id="projects"
    >
      <div className="container">
        <div className="section-heading">
          <h2 className="section-title">
            Projetos
          </h2>

          {projects.length === 0 && (
            <div className="projects__empty">
              <p className="section-description">
                Seção em construção: estou organizando meus projetos
                para apresentá-los aqui com código, contexto e as
                decisões técnicas por trás de cada um.
              </p>

              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="projects__empty-link"
              >
                Ver perfil no GitHub
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          )}
        </div>

        {projects.length > 0 && (
          <div className="projects__grid">
            {projects.map((project) => {
              const links = getProjectLinks(project);
              const showDetails = hasDetails(project);

              return (
                <article
                  className="project-card"
                  key={project.id}
                >
                  {project.image && (
                    <div className="project-card__image">
                      <img
                        src={project.image.src}
                        alt={project.image.alt}
                        loading="lazy"
                      />
                    </div>
                  )}

                  <div className="project-card__content">
                    <span className="project-card__status">
                      {projectStatusLabel[project.status]}
                    </span>

                    <h3>{project.title}</h3>

                    <p>{project.description}</p>

                    <ul className="project-card__techs">
                      {project.technologies.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>

                    {(showDetails || links.length > 0) && (
                      <div className="project-card__actions">
                        {showDetails && (
                          <button
                            type="button"
                            onClick={(event) =>
                              openProject(
                                project,
                                event.currentTarget,
                              )
                            }
                          >
                            Detalhes
                            <span aria-hidden="true">→</span>
                          </button>
                        )}

                        {links.map((link) => (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {link.label}
                            <span aria-hidden="true">↗</span>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {selectedProject && (
        <div
          className="project-modal"
          role="presentation"
          onMouseDown={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              // Impede o navegador de mover o foco para o <body>
              // depois que o foco já voltou para quem abriu o modal.
              event.preventDefault();
              closeProject();
            }
          }}
        >
          <div
            ref={dialogRef}
            className="project-modal__content"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            tabIndex={-1}
          >
            <button
              type="button"
              className="project-modal__close"
              onClick={closeProject}
              aria-label="Fechar detalhes do projeto"
            >
              ×
            </button>

            {selectedProject.image && (
              <div className="project-modal__image">
                <img
                  src={selectedProject.image.src}
                  alt={selectedProject.image.alt}
                />
              </div>
            )}

            <div className="project-modal__body">
              <div className="project-modal__header">
                <span className="project-modal__eyebrow">
                  {projectStatusLabel[selectedProject.status]}
                </span>

                <h3 id="project-modal-title">
                  {selectedProject.title}
                </h3>
              </div>

              <div className="project-modal__description">
                <p>{selectedProject.description}</p>

                {selectedProject.problem && (
                  <div className="project-modal__block">
                    <h4>Problema</h4>
                    <p>{selectedProject.problem}</p>
                  </div>
                )}

                {selectedProject.solution && (
                  <div className="project-modal__block">
                    <h4>Solução</h4>
                    <p>{selectedProject.solution}</p>
                  </div>
                )}

                {selectedProject.technicalDecisions &&
                  selectedProject.technicalDecisions.length >
                    0 && (
                    <div className="project-modal__block">
                      <h4>Decisões técnicas</h4>

                      <ul>
                        {selectedProject.technicalDecisions.map(
                          (decision) => (
                            <li key={decision}>
                              {decision}
                            </li>
                          ),
                        )}
                      </ul>
                    </div>
                  )}
              </div>

              <div className="project-modal__stack">
                <h4>Tecnologias</h4>

                <ul>
                  {selectedProject.technologies.map(
                    (tech) => (
                      <li key={tech}>{tech}</li>
                    ),
                  )}
                </ul>
              </div>

              {modalLinks.length > 0 && (
                <div className="project-modal__links">
                  {modalLinks.map(
                    (link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="button button--secondary"
                      >
                        {link.label}
                      </a>
                    ),
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
