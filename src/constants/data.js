export const PROJECTS = [
  {
    name: "Mi Tensión", type: "App móvil · TFG", status: "active",
    desc: "App móvil para seguimiento de presión sanguínea, orientada a usuarios no técnicos. Flujos simples, lectura clara de datos y navegación sin fricción.",
    stack: ["Flutter", "ASP.NET Core", "PostgreSQL", "JWT", "REST APIs"],
    links: [
      { label: "Frontend", type: "github", href: "https://github.com/mariasoledadperozo/mi-tension-frontend" },
      { label: "Backend", type: "github", href: "https://github.com/mariasoledadperozo/mi-tension-backend" },
    ],
  },
  {
    name: "Tech Red Systems", type: "Página de servicios · React", status: "done",
    desc: "Desarrollo de una landing page funcional inspirada en servicios reales de mi etapa de prácticas. Proyecto realizado para un curso técnico, integrando diseño en Figma y maquetación profesional en React.",
    stack: ["React", "Figma", "CSS3", "Responsive Design"],
    links: [{ label: "GitHub", type: "github", href: "https://github.com/mariasoledadperozo/tech-red-systems" }],
  },
  {
    name: "TheOutfitHelper", type: "Generador de outfits", status: "done",
    desc: "App web en PHP puro para registrar prendas y generar combinaciones automáticamente. Interfaz centrada en simplicidad de uso, sin dependencias externas.",
    stack: ["PHP", "JavaScript", "CSS3"],
    links: [{ label: "GitHub", type: "github", href: "https://github.com/mariasoledadperozo/the-outfit-helper" }],
  },
  {
    name: "TripMate", type: "Proyecto UX/UI", status: "done",
    desc: "Plataforma diseñada para brindar seguridad y organización a viajeros y mochileros. Incluye investigación de usuario y prototipado interactivo enfocado en la gestión de itinerarios seguros.",
    stack: ["Figma", "UX Research", "UI Design"],
    links: [{ label: "Behance", type: "behance", href: "https://www.behance.net/gallery/182145593/TripMate-Coderhouse-UXUI" }],
  },
  {
    name: "Renovación Web Maaz", type: "Rediseño · UX/UI", status: "done",
    desc: "Rediseño de la experiencia de usuario para un supermercado local. El proyecto se centró en optimizar el 'happy path' de compra y modernizar la interfaz para mejorar los servicios digitales.",
    stack: ["Figma", "UX Research", "UI Design", "Responsive Design"],
    links: [{ label: "Behance", type: "behance", href: "https://www.behance.net/gallery/191294957/Hipermercado-Maaz-Coderhouse-UXUI-Avanzado" }],
  },
];

export const SKILLS = [
  { title: "Backend", items: ["C#", "ASP.NET Core MVC", "RESTful APIs", "SQL Server", "PostgreSQL", "JWT", "Clean Architecture", "PL/SQL"] },
  { title: "Frontend", items: ["React", "JavaScript", "HTML5", "CSS3", "jQuery", "Bootstrap", "Tailwind CSS", "Responsive Design"] },
  { title: "Mobile", items: ["Flutter", "Dart", "Java Android"] },
  { title: "UX/UI & Diseño", items: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Wireframes", "Prototipos", "User Testing", "Accesibilidad"] },
  { title: "Backend / Web", items: ["PHP", "Laravel", "Java", "Spring Boot", "MySQL"] },
  { title: "Herramientas", items: ["Git", "GitHub", "TFS (Microsoft)", "WordPress", "Divi", "Elementor", "Crystal Reports SAP"] },
];

export const CV_URL = "/Maria_Perozo_CV.pdf";

export const TRANSLATIONS = {
  es: {
    available: "Disponible",
    eyebrow: "Desarrolladora FullStack & UX/UI",
    heroDesc: "Creo productos digitales completos — del diseño al código — con .NET, React y Flutter, siempre con foco en la experiencia de usuario.",
    aboutTitle: "Sobre mí",
    p1: "Soy desarrolladora FullStack especializada en <strong>.NET, React y Flutter</strong>, con formación en diseño UX/UI que aplico directamente en el código. Interfaces más limpias, flujos más intuitivos, productos que funcionan bien por dentro y se sienten bien por fuera.",
    p2: "Vengo del diseño gráfico profesional y evolucioné hacia el desarrollo — eso me da una perspectiva única: entiendo cómo un producto <strong>se construye</strong> y cómo debe <strong>sentirse</strong> para quien lo usa.",
    p3: "Busco un equipo donde pueda combinar desarrollo y UX para construir <strong>productos digitales completos</strong>. Disponible para recolocación.",
    exp: "Experiencia", proj: "Proyectos", skills: "Habilidades",
    contactTitle: "¿Hablamos?",
    contactSub: "Estoy abierta a nuevas oportunidades y colaboraciones.",
    relocate: "🌍 Abierta a recolocación",
    write: "Escríbeme", download: "Descargar CV",
    nav: ["Inicio", "Sobre mí", "Experiencia", "Proyectos", "Habilidades", "Contacto"],
  },
  en: {
    available: "Available",
    eyebrow: "FullStack Developer & UX/UI",
    heroDesc: "I build complete digital products — from design to code — with .NET, React and Flutter, always focused on user experience.",
    aboutTitle: "About me",
    p1: "I'm a FullStack Developer specialised in <strong>.NET, React and Flutter</strong>, with UX/UI design training I apply directly in code. Cleaner interfaces, more intuitive flows, products that work well inside and feel good outside.",
    p2: "I come from professional graphic design and evolved into development — that gives me a unique perspective: I understand how a product <strong>gets built</strong> and how it should <strong>feel</strong> for the people who use it.",
    p3: "Looking for a team where I can combine development and UX to build <strong>complete digital products</strong>. Open to relocation.",
    exp: "Experience", proj: "Projects", skills: "Skills",
    contactTitle: "Let's talk?",
    contactSub: "I'm open to new opportunities and collaborations.",
    relocate: "🌍 Open to relocation",
    write: "Write to me", download: "Download CV",
    nav: ["Home", "About", "Experience", "Projects", "Skills", "Contact"],
  },
};

export function buildExperience() {
  const now = new Date();
  const cgbEnd = new Date("2026-06-15");
  const cgbFinished = now > cgbEnd;
  return [
    {
      icon: "C#",
      role: "Desarrolladora .NET — Prácticas de Formación",
      company: "CGB Informática · Salamanca",
      date: cgbFinished ? "Feb 2026 – Jun 2026" : "Feb 2026 – Jun 2026 · En curso",
      items: [
        "Backend de un sistema CRM con ASP.NET Core MVC en Clean Architecture.",
        "APIs RESTful con C# y SQL Server, optimizando consultas en endpoints críticos.",
        "Vistas Razor con jQuery aplicando criterio UX: validaciones claras y flujos intuitivos.",
        "Pruebas unitarias para garantizar la calidad y fiabilidad del código.",
        "Informes automatizados con Crystal Reports SAP.",
        "Control de versiones and revisión de código con TFS (Microsoft).",
      ],
    },
    {
      icon: "JS",
      role: "Desarrolladora Web — Prácticas de Formación",
      company: "Social Red Servicios · Salamanca",
      date: "2024 · 2 meses",
      items: [
        "Sitios web con WordPress, Divi y Elementor con criterios de usabilidad.",
        "Frontend con PHP, JavaScript, jQuery, HTML5, CSS3, Bootstrap y Tailwind CSS.",
        "Integración de APIs Moodle con PHP para contenido educativo dinámico.",
        "Control de versiones con Git. Entrega a clientes reales en plazos ajustados.",
      ],
    },
    {
      icon: "UI",
      role: "Diseñadora Gráfica",
      company: "Majo Portrait · Venezuela (Presencial) & Mijangos RealEstate · Remoto",
      date: "2021 – 2023",
      items: [
        "Materiales gráficos con Adobe Photoshop e Illustrator para campañas de marketing.",
        "Contenido visual para redes sociales alineado con identidad de marca.",
        "Plantillas reutilizables en Figma y gestión de calendario editorial.",
        "Página web corporativa con Elementor. Email marketing con MailChimp.",
      ],
    },
  ];
}
