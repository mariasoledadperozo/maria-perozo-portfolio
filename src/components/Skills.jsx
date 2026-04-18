import { FadeIn } from "./ui/FadeIn";

export default function Skills({ translations, skills }) {
  return (
    <section className="skills" id="skills">
      <FadeIn>
        <p className="section-label">// {translations.skills}</p>
        <h2 className="section-title">{translations.skills}</h2>
        <div className="section-divider" />
        <div className="skills-grid">
          {skills.map((g, i) => (
            <FadeIn key={i} delay={i * 60}>
              <div>
                <div className="skill-group-title">{g.title}</div>
                <div className="skill-pills">
                  {g.items.map(s => <span key={s} className="skill-pill">{s}</span>)}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
