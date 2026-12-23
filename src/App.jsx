import { useEffect, useState } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { applyTheme, saveTheme } from "./theme";

const sectionIds = ["inicio", "proyectos", "certificaciones", "sobre-mi", "contacto"];

function App({ initialTheme }) {
  const [theme, setTheme] = useState(initialTheme);
  const [activeSection, setActiveSection] = useState("");

  const toggleTheme = () => {
    const next = theme === "oscuro" ? "claro" : "oscuro";
    applyTheme(next);
    saveTheme(next);
    setTheme(next);
  };

  // Marca la sección que cruza el centro del viewport para aria-current.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-48% 0px -48% 0px", threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#contenido" className="skip-link">Saltar al contenido</a>
        <Header theme={theme} onToggleTheme={toggleTheme} activeSection={activeSection} />
        <main id="contenido" tabIndex={-1}>
          <Hero />
          <Projects />
          <Certifications />
          <About />
          <Contact />
        </main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
