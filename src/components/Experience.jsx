import { FadeIn } from "./ui/FadeIn";

export default function Experience({ translations, experience }) {
  return (
    <section className="experience" id="experience">
      <FadeIn>
        <p className="section-label">// {translations.exp}</p>
        <h2 className="section-title">{translations.exp}</h2>
        <div className="section-divider" />
        <div className="timeline">
          {experience.map((exp, i) => (
            <FadeIn key={i} delay={i * 100}>
              <div className="timeline-item">
                <div className="timeline-dot">{exp.icon}</div>
                <div className="timeline-content">
                  <div className="timeline-role">{exp.role}</div>
                  <div className="timeline-company">{exp.company}</div>
                  <div className="timeline-date">{exp.date}</div>
                  <ul className="timeline-list">
                    {exp.items.map((item, j) => <li key={j}>{item}</li>)}
                  </ul>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
