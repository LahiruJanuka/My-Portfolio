import { skillGroups } from "@/data/content";

export const Practice = () => {
  return (
    <section id="practice" className="section" aria-labelledby="practice-title">
      <div className="shell">
        <header className="section-head">
          <p className="eyebrow">03 / Practice</p>
          <h2 id="practice-title" className="section-title">
            Index of <em>capabilities</em>.
          </h2>
          <p className="lede">
            The tools are only half of it. The work is choosing the right layer
            to solve a problem in.
          </p>
        </header>

        <div className="skill-groups">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.label}>
              <h3>{group.label}</h3>
              <ul className="skill-list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="practice-note">
          <span>Core practice: as published on the site</span>
          <span>Toolbox: from the CV</span>
        </div>
      </div>
    </section>
  );
};
