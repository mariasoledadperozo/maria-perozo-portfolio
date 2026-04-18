import { FadeIn } from "./ui/FadeIn";

export default function About({ translations }) {
  // Cambia esta ruta por "/nombre_de_tu_foto.jpg" cuando la tengas en la carpeta public/
  const photoUrl = "/Maria_Ilustracion_IA.png"; 

  return (
    <section className="about" id="about">
      <FadeIn>
        <p className="section-label">// {translations.aboutTitle}</p>
        <h2 className="section-title">{translations.aboutTitle}</h2>
        <div className="section-divider" />
        <div className="about-grid">
          <div className="about-photo">
            <img 
              src={photoUrl} 
              alt="María Soledad Perozo" 
              className="about-photo-img"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <span className="about-photo-placeholder" style={{ display: 'none' }}>M</span>
            <div className="about-photo-label">
              <strong>María Soledad Perozo</strong>
              <span>{translations.eyebrow}</span>
            </div>
          </div>
          <div className="about-text">
            <p dangerouslySetInnerHTML={{ __html: translations.p1 }} />
            <p dangerouslySetInnerHTML={{ __html: translations.p2 }} />
            <p dangerouslySetInnerHTML={{ __html: translations.p3 }} />
            <div className="about-tags">
              {["DAM · FP Superior", "Diplomada UX/UI Coderhouse", "Especialización Visual UI", "Inglés B2", "Disponible para recolocación"].map(t => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
