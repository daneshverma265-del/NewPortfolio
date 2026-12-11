import { useEffect, useState } from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import ResumeModal from "./components/ResumeModal";
import Skills from "./components/Skills";
import "./App.css";

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("dv-theme") || "dark";
  });
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copiedField, setCopiedField] = useState(null);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("dv-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setResumeOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setToastMessage(
        field === "email" ? `Copied Gmail: ${value}` : `Copied Mobile: ${value}`
      );
      setTimeout(() => {
        setCopiedField(null);
        setToastMessage("");
      }, 2400);
    } catch {
      setToastMessage(`Copy manually: ${value}`);
      setTimeout(() => setToastMessage(""), 2800);
    }
  };

  return (
    <div className="app-shell">
      <div className="ambient-glow glow-one" aria-hidden="true" />
      <div className="ambient-glow glow-two" aria-hidden="true" />

      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <Hero
          onOpenResume={() => setResumeOpen(true)}
          onCopy={handleCopy}
          copiedField={copiedField}
        />
        <About />
        <Skills
          selectedSkill={selectedSkill}
          onSelectSkill={setSelectedSkill}
        />
        <Projects
          selectedSkill={selectedSkill}
          onClearSkillFilter={() => setSelectedSkill(null)}
        />
        <Contact onCopy={handleCopy} copiedField={copiedField} />
      </main>

      <Footer />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

      {toastMessage && (
        <div className="toast-banner" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
