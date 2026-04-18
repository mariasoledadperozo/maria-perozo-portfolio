import { FadeIn } from "./ui/FadeIn";
import { LinkIcon } from "./ui/Icons";

export default function Projects({ translations, projects }) {
  return (
    <section className="projects" id="projects">
      <FadeIn>
        <p className="section-label">// {translations.proj}</p>
        <h2 className="section-title">{translations.proj}</h2>
        <div className="section-divider" />
        <div className="projects-grid">
          {projects.map((p, i) => (
            <FadeIn key={i} delay={i * 80}>
              <div className="project-card">
                <a
                  href={p.links[0]?.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-card-main-link"
                >
                  <div className="project-header">
                    <div className="project-name">{p.name}</div>
                    <span className={`project-status ${p.status === "active" ? "status-active" : "status-done"}`}>
                      {p.status === "active" ? (translations.nav[0] === "Inicio" ? "En proceso" : "In process") : (translations.nav[0] === "Inicio" ? "Terminado" : "Finished")}
                    </span>
                  </div>
                  <div className="project-type">{p.type}</div>
                  <p className="project-desc">{p.desc}</p>
                  <div className="project-stack">
                    {p.stack.map(s => <span key={s} className="stack-tag">{s}</span>)}
                  </div>
                </a>
                <div className="project-links">
                  {p.links.map((l, j) => (
                    <a key={j} href={l.href} target="_blank" rel="noopener noreferrer" className="project-link">
                      <LinkIcon type={l.type} /> {l.label}
                    </a>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
