import profilePhoto from "../assets/danesh-profile.jpg";
import { ENGINEERING_PILLARS, PROFILE, PROJECTS, SKILLS } from "../data/portfolioData";
import { CloseIcon, DownloadIcon, PrinterIcon } from "./Icons";

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handleDownloadText = () => {
    const lines = [
      `${PROFILE.name.toUpperCase()}`,
      `${PROFILE.title}`,
      `Email: ${PROFILE.email} | Mobile: ${PROFILE.phoneDisplay}`,
      "",
      "SUMMARY",
      PROFILE.tagline,
      "",
      "TECHNICAL SKILLS",
      SKILLS.map((s) => `- ${s.name} (${s.category}): ${s.summary}`).join("\n"),
      "",
      "CORE CAPABILITIES",
      ENGINEERING_PILLARS.map((p) => `- ${p.title}: ${p.description}`).join("\n"),
      "",
      "FEATURED PROJECTS",
      PROJECTS.map(
        (proj) =>
          `- ${proj.title} [${proj.skills.join(", ")}]\n  ${proj.description}`
      ).join("\n"),
    ];

    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Danesh_Verma_Resume.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div className="modal-card resume-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header no-print">
          <div>
            <span className="project-category">Curriculum Vitae</span>
            <h3 id="resume-modal-title">{PROFILE.name} — Resume</h3>
          </div>
          <div className="resume-toolbar">
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleDownloadText}>
              <DownloadIcon size={15} />
              <span>Download .TXT</span>
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={handlePrint}>
              <PrinterIcon size={15} />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label="Close resume modal"
            >
              <CloseIcon />
            </button>
          </div>
        </div>

        <div className="resume-sheet">
          <div className="resume-sheet-header">
            <div className="resume-identity">
              <img
                src={profilePhoto}
                alt={`${PROFILE.name} headshot`}
                className="resume-avatar"
              />
              <div>
                <h2>{PROFILE.name}</h2>
                <p className="resume-role">{PROFILE.title}</p>
              </div>
            </div>
            <div className="resume-contact-meta">
              <span>Gmail: {PROFILE.email}</span>
              <span>Mobile: {PROFILE.phoneDisplay}</span>
            </div>
          </div>

          <div className="resume-block">
            <h4>Profile Summary</h4>
            <p>{PROFILE.tagline}</p>
          </div>

          <div className="resume-block">
            <h4>Technical Skills</h4>
            <div className="resume-skill-list">
              {SKILLS.map((skill) => (
                <span key={skill.id} className="mini-tag highlighted">
                  {skill.name}
                </span>
              ))}
            </div>
          </div>

          <div className="resume-block">
            <h4>Highlighted Projects</h4>
            <div className="resume-projects">
              {PROJECTS.slice(0, 4).map((project) => (
                <div key={project.id} className="resume-project-item">
                  <div className="resume-project-top">
                    <strong>{project.title}</strong>
                    <span>{project.skills.join(" • ")}</span>
                  </div>
                  <p>{project.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
