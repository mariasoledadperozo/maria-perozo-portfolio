import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import { PROJECTS, SKILLS, TRANSLATIONS, CV_URL, buildExperience } from "./constants/data";

export default function Portfolio() {
  const [lang, setLang] = useState("es");
  const experience = buildExperience();
  const T = TRANSLATIONS[lang];

  return (
    <>
      <Navbar lang={lang} setLang={setLang} translations={T} />
      
      <main>
        <Hero translations={T} cvUrl={CV_URL} />
        <About translations={T} />
        <Experience translations={T} experience={experience} />
        <Projects translations={T} projects={PROJECTS} />
        <Skills translations={T} skills={SKILLS} />
        <Contact translations={T} cvUrl={CV_URL} />
      </main>

      <footer>
        © {new Date().getFullYear()} María Soledad Perozo
      </footer>
    </>
  );
}
