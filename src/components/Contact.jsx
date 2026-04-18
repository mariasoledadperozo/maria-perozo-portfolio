import { FadeIn } from "./ui/FadeIn";
import { GitHubIcon } from "./ui/Icons";

export default function Contact({ translations, cvUrl }) {
  return (
    <section className="contact" id="contact">
      <FadeIn>
        <div className="contact-inner">
          <h2 className="contact-title">{translations.contactTitle}</h2>
          <p className="contact-sub">{translations.contactSub}</p>
          <p className="contact-relocate">{translations.relocate}</p>
          <div className="contact-actions">
            <a href="mailto:mperozo241000@gmail.com" className="btn-primary">✉ {translations.write}</a>
            <a href={cvUrl} download="Maria_Perozo_CV.pdf" className="pill">⬇ {translations.download}</a>
            <a href="https://www.linkedin.com/in/mariasoledadperozo/" target="_blank" rel="noopener noreferrer" className="pill">
              in LinkedIn
            </a>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
            <span className="pill">📍 Salamanca, España</span>
            <a href="https://github.com/mariasoledadperozo" target="_blank" rel="noopener noreferrer" className="pill">
              <GitHubIcon /> GitHub
            </a>
            <a href="https://www.behance.net/622a1d22" target="_blank" rel="noopener noreferrer" className="pill">
              <span style={{ fontWeight: 700 }}>Bē</span> Behance
            </a>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
