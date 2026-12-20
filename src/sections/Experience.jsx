import {
  academicDetail,
  academicRecord,
  educationTimeline,
} from "@/data/content";

export const Experience = () => {
  return (
    <section id="experience" className="section" aria-labelledby="record-title">
      <div className="shell">
        <header className="section-head">
          <p className="eyebrow">05 / Record</p>
          <h2 id="record-title" className="section-title">
            The academic <em>foundation</em>.
          </h2>
          <p className="lede">
            Formal training, measured results and the paper trail behind them.
          </p>
        </header>

        <div className="record-grid">
          <div className="timeline">
            {educationTimeline.map((item) => (
              <article className="timeline-entry" key={item.role}>
                <p className="timeline-period">{item.period}</p>
                <h3 className="timeline-role">{item.role}</h3>
                <p className="timeline-company">{item.company}</p>
                <p className="timeline-desc">{item.description}</p>
                <div className="tech-row">
                  {item.technologies.map((tech) => (
                    <span className="tech" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="record-side">
            <div className="benchmarks">
              {academicRecord.map((item) => (
                <div
                  className={`benchmark${item.wide ? " benchmark--wide" : ""}`}
                  key={item.label}
                >
                  <span>{item.label}</span>
                  <b>{item.value}</b>
                </div>
              ))}
            </div>

            <div className="record-note">
              <strong>Academic detail / CV</strong>
              {academicDetail.school}, {academicDetail.period}.{" "}
              {academicDetail.stream}. {academicDetail.grades}.{" "}
              {academicDetail.honours}.
            </div>

            <a
              className="btn btn--ghost"
              href="/CV.pdf"
              download="Lahiru_Januka_CV.pdf"
            >
              Full record (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
