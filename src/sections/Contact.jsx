import { useState } from "react";
import { Button } from "@/components/Button";
import { contact } from "@/data/content";

export const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitResult(null);

    const form = event.currentTarget;
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setSubmitResult("unconfigured");
      setIsSubmitting(false);
      return;
    }

    const formData = new FormData(form);
    formData.append("access_key", accessKey);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setSubmitResult("success");
        form.reset();
      } else {
        setSubmitResult("error");
      }
    } catch (error) {
      console.error("Form transmission failed:", error);
      setSubmitResult("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="shell">
        <header className="section-head">
          <p className="eyebrow">07 / Signal</p>
          <h2 id="contact-title" className="section-title">
            Form a <em>connection</em>.
          </h2>
          <p className="lede">
            Looking to engineer a scalable solution or a system design? Send a
            signal and we will start the blueprint.
          </p>
        </header>

        <div className="signal-grid">
          <div className="signal-copy">
            <p>
              I am currently open to work and internships in software
              engineering, agentic systems and full-stack architecture.
            </p>

            <div className="contact-lines">
              <a className="contact-line" href={`mailto:${contact.email}`}>
                <span className="key">Mail</span>
                <span className="val">{contact.email}</span>
                <span className="arr" aria-hidden="true">
                  ↗
                </span>
              </a>
              <div className="contact-line">
                <span className="key">Based</span>
                <span className="val">{contact.location}</span>
                <span className="arr" aria-hidden="true">
                  ◎
                </span>
              </div>
              <a
                className="contact-line"
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="key">GitHub</span>
                <span className="val">github.com/lahirujanuka</span>
                <span className="arr" aria-hidden="true">
                  ↗
                </span>
              </a>
              <a
                className="contact-line"
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="key">LinkedIn</span>
                <span className="val">linkedin.com/in/lahirujanuka</span>
                <span className="arr" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </div>

          <form className="form" onSubmit={handleFormSubmit} noValidate={false}>
            <div className="field-row">
              <div className="field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                />
              </div>
              <div className="field">
                <label htmlFor="contact-email">Email address</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={4}
                name="message"
                required
                placeholder="Describe your vision..."
              />
            </div>

            {submitResult === "success" && (
              <div className="notice notice--ok" role="status">
                Transmission dispatched successfully. I will reach out shortly.
              </div>
            )}
            {submitResult === "error" && (
              <div className="notice notice--err" role="alert">
                Failed to dispatch transmission. Please try again or reach out
                directly via email.
              </div>
            )}
            {submitResult === "unconfigured" && (
              <div className="notice notice--err" role="alert">
                The form is not configured in this build. Write to{" "}
                <a href={`mailto:${contact.email}`}>{contact.email}</a> instead.
              </div>
            )}

            <div className="form-foot">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Dispatching..." : "Dispatch transmission"}
              </Button>
              <span className="form-note">Replies by email</span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
