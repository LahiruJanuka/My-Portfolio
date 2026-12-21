import { aboutCopy } from "@/data/content";

export const About = () => {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="shell">
        <header className="section-head">
          <p className="eyebrow">02 / Calibration</p>
          <h2 id="about-title" className="section-title section-title--accent">
            WHOAMI
          </h2>
        </header>

        <div className="about-grid">
          <div className="about-copy">
            {aboutCopy.paragraphs.map((paragraph, index) => (
              <p key={paragraph.slice(0, 32)}>
                {paragraph}
                {index === aboutCopy.paragraphs.length - 1 && (
                  <>
                    {" "}
                    <strong className="about-signature">
                      {aboutCopy.signOff}
                    </strong>
                  </>
                )}
              </p>
            ))}
          </div>

          <figure className="portrait">
            <picture>
              <source srcSet="/profile-photo.webp" type="image/webp" />
              <img
                src="/profile-photo.jpg"
                alt="Lahiru Januka"
                width="640"
                height="640"
                loading="lazy"
                decoding="async"
              />
            </picture>
            <figcaption>
              <span>Plate 01</span>
              <span>Lahiru Januka</span>
            </figcaption>
          </figure>
        </div>

      </div>
    </section>
  );
};
