import { useEffect, useRef, useState } from "react";
import { brand, contact, movements } from "@/data/content";

const TICKS = 24;

export function Navbar({ activeId, progress }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const overlayRef = useRef(null);
  const active = movements.find((m) => m.id === activeId) ?? movements[0];
  const filled = Math.round(progress * TICKS);

  useEffect(() => {
    document.body.classList.toggle("is-locked", open);
    return () => document.body.classList.remove("is-locked");
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const trapFocus = (event) => {
    if (event.key !== "Tab") return;
    const nodes = overlayRef.current?.querySelectorAll("a[href], button");
    if (!nodes?.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <>
      <header className="topbar">
        <a className="wordmark" href="#overture" aria-label={`${brand} home`}>
          {brand}
          <span>.</span>
        </a>
        <div className="topbar-right">
          <span className="topbar-note">
            {active.num} / {active.name}
          </span>
          <button
            ref={triggerRef}
            type="button"
            className="index-toggle"
            aria-expanded={open}
            aria-controls="index-overlay"
            onClick={() => setOpen(true)}
          >
            <i aria-hidden="true" />
            Index
          </button>
        </div>
      </header>

      <nav className="rail" aria-label="Movements">
        <ol>
          {movements.map((movement) => (
            <li key={movement.id}>
              <a
                href={`#${movement.id}`}
                aria-current={activeId === movement.id ? "true" : undefined}
              >
                {movement.name}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="readout">
        <span>
          Lahiru Januka <span className="readout-label">/ Portfolio 2026</span>
        </span>
        <span className="readout-progress" aria-hidden="true">
          {Array.from({ length: TICKS }, (_, i) => (
            <i key={i} className={i < filled ? "on" : undefined} />
          ))}
        </span>
        <span className="readout-status">
          <span className="status-dot" aria-hidden="true" />
          Open for work
          <a
            className="readout-cv"
            href="/CV.pdf"
            download="Lahiru_Januka_CV.pdf"
          >
            CV ↗
          </a>
        </span>
      </div>

      <div
        id="index-overlay"
        ref={overlayRef}
        className={`index-overlay${open ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Index of movements"
        inert={!open}
        onKeyDown={trapFocus}
      >
        <div className="index-overlay-head">
          <span className="mono" style={{ color: "var(--color-brass)" }}>
            Index / Movements
          </span>
          <button
            ref={closeRef}
            type="button"
            className="index-close"
            onClick={close}
          >
            Close
          </button>
        </div>

        <nav className="index-list" aria-label="Index">
          {movements.map((movement) => (
            <a
              key={movement.id}
              className="index-link"
              href={`#${movement.id}`}
              onClick={() => setOpen(false)}
            >
              <span className="num">{movement.num}</span>
              {movement.name}
            </a>
          ))}
        </nav>

        <div className="index-overlay-foot">
          <span>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </span>
          <span style={{ display: "flex", gap: "1.25rem" }}>
            <a href={contact.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="/CV.pdf" download="Lahiru_Januka_CV.pdf">
              CV
            </a>
          </span>
        </div>
      </div>
    </>
  );
}
