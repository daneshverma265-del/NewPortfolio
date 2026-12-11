import { useState } from "react";
import profilePhoto from "../assets/danesh-profile.jpg";
import { PROFILE, SKILLS } from "../data/portfolioData";
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  FileTextIcon,
  MailIcon,
  PhoneIcon,
} from "./Icons";

const STACK_SNIPPETS = [
  {
    id: "enterprise",
    label: "C#.NET / Java / Oracle",
    file: "OrderService.cs",
    code: `public async Task<Invoice> CreateAsync(int orderId)
{
    using var conn = new OracleConnection(_connStr);
    await conn.OpenAsync();
    return await _repo.GenerateInvoiceAsync(conn, orderId);
}`,
  },
  {
    id: "systems",
    label: "C / C++ / Python",
    file: "metrics_engine.cpp",
    code: `template <typename T>
double computeMean(const std::vector<T>& items) {
    if (items.empty()) return 0.0;
    double sum = std::accumulate(items.begin(), items.end(), 0.0);
    return sum / static_cast<double>(items.size());
}`,
  },
  {
    id: "web",
    label: "HTML / CSS / JS / SQL",
    file: "dashboard.js",
    code: `const summary = await db.query(
  "SELECT department, COUNT(*) AS total FROM records GROUP BY department"
);
renderSkillMatrix(summary);`,
  },
];

export default function Hero({ onOpenResume, onCopy, copiedField }) {
  const [activeTab, setActiveTab] = useState(STACK_SNIPPETS[0].id);
  const currentSnippet =
    STACK_SNIPPETS.find((s) => s.id === activeTab) || STACK_SNIPPETS[0];

  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="status-pill">
            <span className="status-dot" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="gradient-text">{PROFILE.name}</span>
          </h1>

          <p className="hero-subtitle">{PROFILE.title}</p>

          <p className="hero-description">{PROFILE.tagline}</p>

          <div className="hero-cta-row">
            <a href="#projects" className="btn btn-primary">
              <span>Explore Projects</span>
              <ArrowRightIcon size={17} />
            </a>
            <button type="button" className="btn btn-secondary" onClick={onOpenResume}>
              <FileTextIcon size={17} />
              <span>View Resume</span>
            </button>
          </div>

          <div className="hero-contact-strip">
            <button
              type="button"
              className="contact-chip"
              onClick={() => onCopy(PROFILE.email, "email")}
              title="Click to copy Gmail"
            >
              <MailIcon size={15} />
              <span>{PROFILE.email}</span>
              <span className="chip-copy-state">
                {copiedField === "email" ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
              </span>
            </button>

            <button
              type="button"
              className="contact-chip"
              onClick={() => onCopy(PROFILE.phone, "phone")}
              title="Click to copy mobile number"
            >
              <PhoneIcon size={15} />
              <span>{PROFILE.phoneDisplay}</span>
              <span className="chip-copy-state">
                {copiedField === "phone" ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
              </span>
            </button>
          </div>
        </div>

        <div className="hero-card-column">
          <div className="hero-profile-card">
            <div className="hero-avatar-ring">
              <img
                src={profilePhoto}
                alt={`${PROFILE.name} portrait`}
                className="hero-avatar-img"
              />
            </div>
            <div className="hero-profile-meta">
              <span className="hero-profile-badge">Developer Profile</span>
              <h2>{PROFILE.name}</h2>
              <p>Systems • .NET • Java • Oracle • Web</p>
            </div>
          </div>

          <div className="terminal-card">
            <div className="terminal-header">
              <div className="window-dots" aria-hidden="true">
                <span className="dot red" />
                <span className="dot amber" />
                <span className="dot green" />
              </div>
              <span className="terminal-filename">{currentSnippet.file}</span>
            </div>

            <div className="terminal-tabs" role="tablist" aria-label="Tech stack code samples">
              {STACK_SNIPPETS.map((snippet) => (
                <button
                  key={snippet.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === snippet.id}
                  className={`terminal-tab ${activeTab === snippet.id ? "active" : ""}`}
                  onClick={() => setActiveTab(snippet.id)}
                >
                  {snippet.label}
                </button>
              ))}
            </div>

            <pre className="terminal-code">
              <code>{currentSnippet.code}</code>
            </pre>

            <div className="terminal-footer">
              <div className="stat-mini">
                <strong>{SKILLS.length}</strong>
                <span>Core Technologies</span>
              </div>
              <div className="stat-mini">
                <strong>4</strong>
                <span>Engineering Domains</span>
              </div>
              <div className="stat-mini">
                <strong>Full-Stack</strong>
                <span>Desktop, DB &amp; Web</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
