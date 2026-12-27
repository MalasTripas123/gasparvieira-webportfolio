import { useEffect, useRef, useState } from "react";
import { ChevronDown, Download, ExternalLink, Github } from "lucide-react";
import { projectDetailsById } from "./index.jsx";

function ProjectPanel({ project, lang, labels, isDetailOpen, onToggleDetail }) {
  const Detail = projectDetailsById[project.id];
  const suffix = lang === "es" ? "ES" : "EN";
  const links = [
    { href: project.link, label: labels.visitRepo, Icon: Github },
    { href: project.linkDeployed, label: labels.visitPage, Icon: ExternalLink },
    { href: project.linkDirectDownload, label: labels.directDownload, Icon: Download },
  ].filter(({ href }) => href);

  return (
    <div className="space-y-5">
      <div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <h4 id={`project-title-${project.id}`} className="text-2xl font-bold text-white">
            {project.title}
          </h4>
          {project.inDevelopment && (
            <span className="project-status rounded-md px-2 py-1 text-xs font-semibold">
              {labels.inDevelopment}
            </span>
          )}
        </div>
        <p className="mt-1 text-sm font-semibold text-neutral-400">
          {project[`subtitle${suffix}`]}
        </p>
      </div>

      <div className="project-panel-overview grid gap-5">
        <img
          className="project-panel-image"
          src={project.image}
          alt={project[`imageAlt${suffix}`] ?? project.title}
          loading="lazy"
        />
        <div className="min-w-0 space-y-4">
          <p className="leading-relaxed text-neutral-400">{project[`desc${suffix}`]}</p>
          <ul className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li key={tech} className="rounded-md bg-neutral-800 px-2.5 py-1 text-xs font-semibold text-neutral-300">
                {tech}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2.5">
            {links.map(({ href, label, Icon }) => (
              <a key={href} href={href} className="project-action inline-flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-sm font-bold">
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {Detail && (
        <div className="project-panel-details">
          <button
            type="button"
            aria-expanded={isDetailOpen}
            aria-controls={`project-detail-${project.id}`}
            onClick={onToggleDetail}
            className="project-detail-toggle flex w-full items-center justify-between gap-3 rounded-md py-3 text-start text-sm font-bold text-white"
          >
            {labels.projectDetails}
            <ChevronDown className="project-detail-chevron disclosure-chevron h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
          <div id={`project-detail-${project.id}`} className="disclosure-content" inert={!isDetailOpen}>
            <div className="min-h-0 overflow-hidden">
              <div className="project-detail-content pt-2">
                <Detail lang={lang} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function ProjectGallery({ projects, lang, labels }) {
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [detailProjectId, setDetailProjectId] = useState(null);
  const activeProjectId = selectedProjectId ?? projects[0]?.id;
  const sectionRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    if (selectedProjectId === null) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealGallery = () => {
      if (listRef.current.getBoundingClientRect().bottom > window.innerHeight * 0.55) {
        sectionRef.current.scrollIntoView({
          block: "start",
          behavior: reduceMotion ? "instant" : "smooth",
        });
      }
    };

    if (reduceMotion) {
      revealGallery();
      return;
    }

    const panel = document.getElementById(`project-panel-${selectedProjectId}`);
    const handleExpansionEnd = (event) => {
      if (event.target === panel && event.propertyName === "grid-template-rows") {
        revealGallery();
      }
    };
    panel.addEventListener("transitionend", handleExpansionEnd);
    return () => panel.removeEventListener("transitionend", handleExpansionEnd);
  }, [selectedProjectId]);

  return (
    <section id="projects" ref={sectionRef} className="project-gallery scroll-mt-32 max-w-5xl pb-20" aria-labelledby="projects-heading">
      <h3 id="projects-heading" className="mb-8 flex items-center gap-4 text-3xl font-bold text-white lg:text-4xl">
        <span className="h-[3px] w-8 rounded-full bg-[#9D9DCC]" aria-hidden="true" />
        {labels.projectsTitle}
      </h3>

      <div ref={listRef} className="project-gallery-list">
        {projects.map((project) => (
          <button
            key={project.id}
            type="button"
            className="project-tile card-inset"
            aria-labelledby={`project-tile-title-${project.id}`}
            aria-describedby={
              project.inDevelopment
                ? `project-tile-technologies-${project.id} project-tile-status-${project.id}`
                : `project-tile-technologies-${project.id}`
            }
            aria-expanded={activeProjectId === project.id}
            aria-disabled={activeProjectId === project.id}
            aria-controls={`project-panel-${project.id}`}
            onClick={() => {
              if (activeProjectId === project.id) return;
              setSelectedProjectId(project.id);
              setDetailProjectId(null);
            }}
          >
            <span id={`project-tile-technologies-${project.id}`} className="project-tile-technologies">
              {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
            </span>
            <img src={project.image} alt="" loading="lazy" />
            <span className="grid justify-items-center gap-1">
              <span id={`project-tile-title-${project.id}`}>{project.title}</span>
              {project.inDevelopment && (
                <span id={`project-tile-status-${project.id}`} className="project-status rounded px-1.5 py-0.5 text-[0.625rem] font-semibold">
                  {labels.inDevelopment}
                </span>
              )}
            </span>
          </button>
        ))}
      </div>

      {projects.map((project) => (
        <div
          key={project.id}
          id={`project-panel-${project.id}`}
          className="disclosure-content"
          inert={activeProjectId !== project.id}
        >
          <div className="min-h-0 overflow-hidden">
            <article className="project-panel card-inset ornamented-card mt-4 p-4 sm:p-6" aria-labelledby={`project-title-${project.id}`}>
              <ProjectPanel
                project={project}
                lang={lang}
                labels={labels}
                isDetailOpen={detailProjectId === project.id}
                onToggleDetail={() => setDetailProjectId((current) => current === project.id ? null : project.id)}
              />
            </article>
          </div>
        </div>
      ))}
    </section>
  );
}
