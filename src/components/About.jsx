import { ENGINEERING_PILLARS } from "../data/portfolioData";
import { CodeIcon } from "./Icons";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">About Me</span>
          <h2 className="section-title">Versatile across Systems, Enterprise &amp; Web</h2>
          <p className="section-subtitle">
            I build dependable software from low-level C/C++ logic and relational Oracle/SQL
            databases to enterprise C#.NET, VB.NET, and Java applications, plus clean modern
            interfaces in HTML, CSS, JavaScript, and Python.
          </p>
        </div>

        <div className="pillars-grid">
          {ENGINEERING_PILLARS.map((pillar) => (
            <article key={pillar.title} className="pillar-card">
              <div className="pillar-icon">
                <CodeIcon size={20} />
              </div>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
              <div className="tag-row">
                {pillar.stack.map((tech) => (
                  <span key={tech} className="mini-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
