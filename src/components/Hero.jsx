import { GitHubIcon } from "./ui/Icons";

export default function Hero({ translations, cvUrl }) {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
      </div>
      <div className="hero-content">
        <p className="hero-eyebrow">{translations.eyebrow}</p>
        <h1 className="hero-name">María Soledad<br /><em>Perozo</em></h1>
        <p className="hero-desc">{translations.heroDesc}</p>
        <div className="hero-links">
          <a href="mailto:mperozo241000@gmail.com" className="pill">✉ mperozo241000@gmail.com</a>
          <span className="pill">📍 Salamanca, España</span>
          <a href="https://github.com/mariasoledadperozo" target="_blank" rel="noopener noreferrer" className="pill">
            <GitHubIcon /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/mariasoledadperozo/" target="_blank" rel="noopener noreferrer" className="pill">
            in LinkedIn
          </a>
          <a href="https://www.behance.net/622a1d22" target="_blank" rel="noopener noreferrer" className="pill">
            <span style={{ fontWeight: 700 }}>Bē</span> Behance
          </a>
          <a href={cvUrl} download="Maria_Perozo_CV.pdf" className="btn-primary">⬇ {translations.download}</a>
        </div>
      </div>
    </section>
  );
}
