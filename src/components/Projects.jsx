import { useState } from "react";
import { PROJECTS, SKILL_CATEGORIES } from "../data/portfolioData";
import { ArrowRightIcon, CloseIcon } from "./Icons";

export default function Projects({ selectedSkill, onClearSkillFilter }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeProject, setActiveProject] = useState(null);

  const visibleProjects = PROJECTS.filter((project) => {
    const matchesCategory =
      activeCategory === "All" || project.category === activeCategory;
    const matchesSkill =
      !selectedSkill || project.skills.includes(selectedSkill);
    return matchesCategory && matchesSkill;
  });

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">Featured Work</span>
          <h2 className="section-title">Software &amp; Engineering Projects</h2>
          <p className="section-subtitle">
            Representative solutions demonstrating enterprise .NET &amp; Java workflows,
            Oracle/SQL database design, C/C++ algorithms, Python automation, and web UI.
          </p>
        </div>

        <div className="projects-controls">
          <div className="filter-bar" role="tablist" aria-label="Project categories">
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-pill ${activeCategory === category ? "active" : ""}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {selectedSkill && (
            <div className="active-skill-filter">
              <span>
                Filtered by skill: <strong>{selectedSkill}</strong>
              </span>
              <button
                type="button"
                className="clear-filter-btn"
                onClick={onClearSkillFilter}
              >
                Clear
              </button>
            </div>
          )}
        </div>

        {visibleProjects.length === 0 ? (
          <div className="empty-state">
            <p>
              No projects match both <strong>{activeCategory}</strong> and{" "}
              <strong>{selectedSkill}</strong>.
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setActiveCategory("All");
                onClearSkillFilter();
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="projects-grid">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="project-card"
                style={{ "--project-accent": project.accent }}
              >
                <div className="project-card-header">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                </div>

                <p className="project-desc">{project.description}</p>

                <div className="tag-row">
                  {project.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`mini-tag ${selectedSkill === skill ? "highlighted" : ""}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  className="project-detail-btn"
                  onClick={() => setActiveProject(project)}
                >
                  <span>View Architecture &amp; Highlights</span>
                  <ArrowRightIcon size={16} />
                </button>
              </article>
            ))}
          </div>
        )}
      </div>

      {activeProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="project-category">{activeProject.category}</span>
                <h3 id="project-modal-title">{activeProject.title}</h3>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
              >
                <CloseIcon />
              </button>
            </div>

            <p className="modal-subtitle">{activeProject.subtitle}</p>
            <p className="modal-body-text">{activeProject.description}</p>

            <div className="modal-section">
              <h4>Key Engineering Highlights</h4>
              <ul className="highlights-list">
                {activeProject.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <h4>Technologies Used</h4>
              <div className="tag-row">
                {activeProject.skills.map((skill) => (
                  <span key={skill} className="mini-tag highlighted">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
