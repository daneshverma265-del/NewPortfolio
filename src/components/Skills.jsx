import { useState } from "react";
import { SKILLS, SKILL_CATEGORIES } from "../data/portfolioData";

export default function Skills({ selectedSkill, onSelectSkill }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills =
    activeCategory === "All"
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  const handleSkillClick = (skillName) => {
    const nextSkill = selectedSkill === skillName ? null : skillName;
    onSelectSkill(nextSkill);
    if (nextSkill) {
      const projectsSection = document.getElementById("projects");
      if (projectsSection) {
        projectsSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">Technical Arsenal</span>
          <h2 className="section-title">Core Skills &amp; Technologies</h2>
          <p className="section-subtitle">
            Click any category to filter, or select a skill card to jump straight to related
            projects.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Skill categories">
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

        <div className="skills-grid">
          {filteredSkills.map((skill) => {
            const isSelected = selectedSkill === skill.name;
            return (
              <button
                key={skill.id}
                type="button"
                className={`skill-card ${isSelected ? "selected" : ""}`}
                onClick={() => handleSkillClick(skill.name)}
                style={{ "--skill-accent": skill.accent }}
              >
                <div className="skill-card-top">
                  <span className="skill-monogram">{skill.short}</span>
                  <div className="skill-heading">
                    <h3>{skill.name}</h3>
                    <span className="skill-cat-label">{skill.category}</span>
                  </div>
                  <span className="skill-level-badge">{skill.level}%</span>
                </div>

                <p className="skill-summary">{skill.summary}</p>

                <div className="skill-meter" aria-hidden="true">
                  <div
                    className="skill-meter-fill"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>

                <div className="tag-row">
                  {skill.tags.map((tag) => (
                    <span key={tag} className="mini-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
