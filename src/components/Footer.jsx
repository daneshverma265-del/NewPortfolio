import { PROFILE } from "../data/portfolioData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong>{PROFILE.name}</strong>
          <p className="footer-note">
            C • C++ • Python • HTML • CSS • JavaScript • SQL • C#.NET • Java • Oracle • VB.NET
          </p>
        </div>

        <div className="footer-links">
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          <span aria-hidden="true">•</span>
          <a href={`tel:+91${PROFILE.phone}`}>{PROFILE.phoneDisplay}</a>
          <span aria-hidden="true">•</span>
          <span>&copy; {year}</span>
        </div>
      </div>
    </footer>
  );
}
