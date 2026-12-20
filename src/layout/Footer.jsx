import { Github, Linkedin } from "lucide-react";
import { brand, contact, movements } from "@/data/content";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <div className="footer-meta">
          <a className="wordmark" href="#overture" aria-label={`${brand} home`}>
            {brand}
            <span>.</span>
          </a>
          <span>
            © {year} Lahiru Januka. All rights reserved.
          </span>
        </div>

        <nav className="footer-nav" aria-label="Footer">
          {movements.slice(1).map((movement) => (
            <a key={movement.id} href={`#${movement.id}`}>
              {movement.nav}
            </a>
          ))}
        </nav>

        <div className="footer-socials">
          <a
            className="social-link"
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <Github size={14} aria-hidden="true" />
          </a>
          <a
            className="social-link"
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};
