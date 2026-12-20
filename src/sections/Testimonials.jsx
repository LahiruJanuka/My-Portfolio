import { useState } from "react";
import { clientFeedback } from "@/data/content";

function Seal({ avatar, author }) {
  const [failed, setFailed] = useState(false);
  const initials = author
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  return (
    <span className="seal" aria-hidden="true">
      {!avatar || failed ? (
        initials
      ) : (
        <img src={avatar} alt="" loading="lazy" onError={() => setFailed(true)} />
      )}
    </span>
  );
}

export const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="section"
      aria-labelledby="voices-title"
    >
      <div className="shell">
        <header className="section-head">
          <p className="eyebrow">06 / Voices</p>
          <h2 id="voices-title" className="section-title">
            Read by <em>collaborators</em>.
          </h2>
          <p className="lede">
            Kind words from the people I have built alongside. Unedited.
          </p>
        </header>

        <div className="voices">
          {clientFeedback.map((item) => (
            <figure className="voice" key={item.author}>
              <blockquote>{item.quote}</blockquote>
              <footer>
                <Seal avatar={item.avatar} author={item.author} />
                <span>
                  <span className="voice-name">{item.author}</span>
                  <span className="voice-role" style={{ display: "block" }}>
                    {item.role}
                  </span>
                </span>
              </footer>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
