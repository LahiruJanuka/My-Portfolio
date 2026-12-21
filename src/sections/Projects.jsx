import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projectEntries } from "@/data/content";
import { ProjectDossier } from "@/components/ProjectDossier";

const hashFor = (slug) => `#project-${slug}`;

export const Projects = ({ onFocusProject }) => {
  const [openIndex, setOpenIndex] = useState(-1);
  const [closing, setClosing] = useState(false);
  const openRef = useRef(-1);
  const triggerRef = useRef(null);
  const closeTimer = useRef(0);
  const savedScroll = useRef(0);
  const pushedRef = useRef(false);

  useEffect(() => {
    openRef.current = openIndex;
  }, [openIndex]);

  useEffect(() => {
    const previous = window.history.scrollRestoration;
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    return () => {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = previous;
      }
    };
  }, []);

  const startClose = useCallback(() => {
    if (openRef.current < 0) return;
    const projects = document.getElementById("projects");
    const fallback = projects
      ? projects.getBoundingClientRect().top + window.scrollY
      : 0;
    window.scrollTo(0, savedScroll.current || fallback);
    setClosing(true);
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      setOpenIndex(-1);
      setClosing(false);
      triggerRef.current?.focus({ preventScroll: true });
    }, 300);
  }, []);

  useEffect(() => {
    const syncFromLocation = () => {
      const match = window.location.hash.match(/^#project-(.+)$/);
      const index = match
        ? projectEntries.findIndex((project) => project.slug === match[1])
        : -1;
      if (index >= 0) {
        window.clearTimeout(closeTimer.current);
        setClosing(false);
        setOpenIndex(index);
      } else {
        pushedRef.current = false;
        startClose();
      }
    };

    syncFromLocation();
    window.addEventListener("popstate", syncFromLocation);
    return () => {
      window.removeEventListener("popstate", syncFromLocation);
      window.clearTimeout(closeTimer.current);
    };
  }, [startClose]);

  const show = (index, { replace = false } = {}) => {
    window.clearTimeout(closeTimer.current);
    setClosing(false);
    setOpenIndex(index);
    const url = hashFor(projectEntries[index].slug);
    if (replace || openRef.current >= 0) {
      window.history.replaceState({ dossier: url }, "", url);
    } else {
      window.history.pushState({ dossier: url }, "", url);
      pushedRef.current = true;
    }
    openRef.current = index;
  };

  const openFromRow = (index) => {
    savedScroll.current = window.scrollY;
    triggerRef.current = document.activeElement;
    show(index);
  };

  const step = (direction) => {
    show(
      (openIndex + direction + projectEntries.length) % projectEntries.length,
      { replace: true },
    );
  };

  const close = () => {
    if (pushedRef.current && window.history.state?.dossier) {
      window.history.back();
    } else {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
      startClose();
    }
  };

  const activeProject = openIndex >= 0 ? projectEntries[openIndex] : null;

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="shell">
        <header className="section-head">
          <p className="eyebrow">04 / Instruments</p>
          <h2 id="projects-title" className="section-title">
            Selected <em>creations</em>.
          </h2>
          <p className="lede">
            From architecture to production deployments. Open a dossier for the
            full account of each build.
          </p>
        </header>

        <div className="project-list">
          {projectEntries.map((project, index) => (
            <article className="project" key={project.slug}>
              <h3 style={{ fontWeight: 400 }}>
                <button
                  type="button"
                  className="project-head"
                  aria-haspopup="dialog"
                  onClick={() => openFromRow(index)}
                  onPointerEnter={() => onFocusProject?.(index)}
                  onPointerLeave={() => onFocusProject?.(-1)}
                  onFocus={() => onFocusProject?.(index)}
                  onBlur={() => onFocusProject?.(-1)}
                >
                  <span className="project-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="project-thumb" aria-hidden="true">
                    <picture>
                      <source srcSet={project.imageThumb} type="image/webp" />
                      <img
                        src={project.image}
                        alt=""
                        width={project.imageWidth}
                        height={project.imageHeight}
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                  </span>
                  <span className="project-title">{project.title}</span>
                  <span className="project-toggle">
                    Open dossier
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </span>
                  <span className="project-tags-inline">
                    {project.tags.join(" / ")}
                  </span>
                </button>
              </h3>
            </article>
          ))}
        </div>
      </div>

      {activeProject && (
        <ProjectDossier
          project={activeProject}
          index={openIndex}
          total={projectEntries.length}
          closing={closing}
          onClose={close}
          onStep={step}
        />
      )}
    </section>
  );
};
