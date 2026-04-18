export default function Navbar({ lang, setLang, translations }) {
  const navIds = ["hero", "about", "experience", "projects", "skills", "contact"];
  
  return (
    <nav className="nav">
      <a href="#hero" className="nav-logo">María<span>.</span></a>
      <ul className="nav-links">
        {translations.nav.map((n, i) => (
          <li key={i}><a href={`#${navIds[i]}`}>{n}</a></li>
        ))}
      </ul>
      <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
        <span className="nav-badge">✦ {translations.available}</span>
        <button 
          onClick={() => setLang(l => l === "es" ? "en" : "es")} 
          className="pill" 
          style={{ padding: "0.4rem 0.85rem", fontSize: "0.75rem" }}
        >
          {lang === "es" ? "EN" : "ES"}
        </button>
      </div>
    </nav>
  );
}
