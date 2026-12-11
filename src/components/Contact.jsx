import { useState } from "react";
import { PROFILE } from "../data/portfolioData";
import { CheckIcon, CopyIcon, MailIcon, PhoneIcon } from "./Icons";

export default function Contact({ onCopy, copiedField }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submittedNotice, setSubmittedNotice] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Hi Danesh,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}\n`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmittedNotice(
      `Your email client has been prepared to message ${PROFILE.email}. You can also copy the Gmail or mobile number directly.`
    );
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className="section-title">Let&apos;s Build Something Together</h2>
          <p className="section-subtitle">
            Reach out directly via Gmail or Mobile for software development roles, freelance
            projects, or technical collaboration.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-col">
            <div className="contact-card">
              <div className="contact-card-icon">
                <MailIcon size={22} />
              </div>
              <div className="contact-card-body">
                <span className="contact-label">Gmail</span>
                <a href={`mailto:${PROFILE.email}`} className="contact-value">
                  {PROFILE.email}
                </a>
                <div className="contact-actions">
                  <a href={`mailto:${PROFILE.email}`} className="text-link">
                    Send Email
                  </a>
                  <button
                    type="button"
                    className="copy-inline-btn"
                    onClick={() => onCopy(PROFILE.email, "email")}
                  >
                    {copiedField === "email" ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                    <span>{copiedField === "email" ? "Copied" : "Copy Gmail"}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card-icon">
                <PhoneIcon size={22} />
              </div>
              <div className="contact-card-body">
                <span className="contact-label">Mobile</span>
                <a href={`tel:+91${PROFILE.phone}`} className="contact-value">
                  {PROFILE.phoneDisplay}
                </a>
                <div className="contact-actions">
                  <a href={`tel:+91${PROFILE.phone}`} className="text-link">
                    Call Now
                  </a>
                  <button
                    type="button"
                    className="copy-inline-btn"
                    onClick={() => onCopy(PROFILE.phone, "phone")}
                  >
                    {copiedField === "phone" ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                    <span>{copiedField === "phone" ? "Copied" : "Copy Number"}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="availability-box">
              <h3>Quick Summary</h3>
              <p>
                Available for full-time opportunities, internships, and custom projects in{" "}
                <strong>C, C++, Python, Java, C#.NET, VB.NET, SQL, Oracle</strong>, and{" "}
                <strong>HTML / CSS / JavaScript</strong>.
              </p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label className="form-field">
                <span>Your Name</span>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </label>

              <label className="form-field">
                <span>Your Email</span>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </label>
            </div>

            <label className="form-field">
              <span>Subject</span>
              <input
                type="text"
                name="subject"
                placeholder="Project discussion or role opportunity"
                value={formData.subject}
                onChange={handleChange}
              />
            </label>

            <label className="form-field">
              <span>Message</span>
              <textarea
                name="message"
                rows={4}
                required
                placeholder="Tell me about your project, team, or requirement..."
                value={formData.message}
                onChange={handleChange}
              />
            </label>

            <button type="submit" className="btn btn-primary btn-full">
              <MailIcon size={17} />
              <span>Compose Email to {PROFILE.name}</span>
            </button>

            {submittedNotice && (
              <p className="form-notice" role="status">
                {submittedNotice}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
