import { ArrowDownRight, Download, Github, Linkedin } from "lucide-react";
import { bioData, contact } from "@/data/content";

export const Hero = () => {
  return (
    <section id="overture" className="section hero" aria-labelledby="hero-title">
      <div className="shell hero-inner">
        <div className="hero-kicker load-in" style={{ "--delay": "40ms" }}>
          <span className="status">
            <span className="status-dot" aria-hidden="true" />
            {bioData.status}
          </span>
          <span>Dambulla, Sri Lanka</span>
          <span>Portfolio / 2026</span>
        </div>

        <h1 id="hero-title" className="hero-name load-in" style={{ "--delay": "120ms" }}>
          <span className="line">Lahiru</span>
          <span className="line line--outline">Januka</span>
        </h1>

        <div className="hero-meta load-in" style={{ "--delay": "220ms" }}>
          <p className="hero-role">
            {bioData.title}
            <span>{bioData.institution}</span>
            <span>{bioData.department}</span>
          </p>
          <p className="hero-tagline">{bioData.tagline}</p>
        </div>

        <div className="hero-actions load-in" style={{ "--delay": "300ms" }}>
          <a className="btn" href="#projects">
            Enter the instrument <ArrowDownRight size={13} aria-hidden="true" />
          </a>
          <a
            className="btn btn--ghost"
            href="/CV.pdf"
            download="Lahiru_Januka_CV.pdf"
          >
            Download CV <Download size={13} aria-hidden="true" />
          </a>
          <span className="social-row">
            <a
              className="social-link"
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={13} aria-hidden="true" /> GitHub
            </a>
            <a
              className="social-link"
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={13} aria-hidden="true" /> LinkedIn
            </a>
          </span>
        </div>

        <div className="hero-foot load-in" style={{ "--delay": "380ms" }}>
          <span>Computer Science & Engineering / University of Moratuwa</span>
          <span className="scroll-cue">Scroll to calibrate</span>
        </div>
      </div>
    </section>
  );
};
