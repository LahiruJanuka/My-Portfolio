import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, X } from "lucide-react";

/**
 * Focused, full-viewport project presentation.
 * Rendered in a native modal dialog so focus is contained and Escape is
 * handled by the platform; history and closing animation live in Projects.
 */
export function ProjectDossier({
  project,
  index,
  total,
  closing,
  onClose,
  onStep,
}) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const num = String(index + 1).padStart(2, "0");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (!dialog.open) dialog.showModal();

    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.setProperty("--dossier-sbw", `${scrollbar}px`);
    document.documentElement.classList.add("dossier-open");
    closeRef.current?.focus();

    return () => {
      document.documentElement.classList.remove("dossier-open");
      document.documentElement.style.removeProperty("--dossier-sbw");
      if (dialog.open) dialog.close();
    };
  }, []);

  return createPortal(
    <dialog
      ref={dialogRef}
      className={`dossier${closing ? " is-closing" : ""}`}
      aria-labelledby="dossier-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className="dossier-panel">
        <header className="dossier-bar">
          <span className="mono">
            04 / Instruments / {num} of {String(total).padStart(2, "0")}
          </span>
          <button
            ref={closeRef}
            type="button"
            className="dossier-close"
            onClick={onClose}
          >
            Close <X size={13} aria-hidden="true" />
          </button>
        </header>

        <figure className="dossier-plate">
          <picture>
            <source srcSet={project.imageLarge} type="image/webp" />
            <img
              src={project.image}
              alt={`${project.title} interface`}
              width={project.imageWidth}
              height={project.imageHeight}
              decoding="async"
            />
          </picture>
          <figcaption>
            <span>Plate {num}</span>
            <span>{project.tags[0]}</span>
          </figcaption>
        </figure>

        <div className="dossier-body">
          <div>
            <p className="eyebrow">Project dossier</p>
            <h2 id="dossier-title" className="dossier-title">
              {project.title}
            </h2>
            <p className="dossier-desc">{project.desc}</p>
          </div>

          <aside className="dossier-meta">
            <div>
              <h3>Technologies</h3>
              <div className="tag-row">
                {project.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3>Links</h3>
              <div className="dossier-links">
                {project.demo && project.demo !== "#" ? (
                  <a
                    className="btn"
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live demo <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="btn btn--ghost" aria-disabled="true">
                    Code only
                  </span>
                )}
                <a
                  className="btn btn--ghost"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={13} aria-hidden="true" /> Repository
                </a>
              </div>
            </div>

            <div className="dossier-nav">
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => onStep(-1)}
                aria-label="Previous project"
              >
                <ArrowLeft size={13} aria-hidden="true" /> Prev
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => onStep(1)}
                aria-label="Next project"
              >
                Next <ArrowRight size={13} aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </dialog>,
    document.body,
  );
}
