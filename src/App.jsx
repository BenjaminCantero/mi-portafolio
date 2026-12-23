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

  useEffect(() => {
    const sections = sectionIds.map((id) => document.getElementById(id));
    function updateSection() {
      // Contacto es demasiado breve para llegar al borde superior.
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      const current = sections.findLast((section) => section.getBoundingClientRect().top <= 100);
      setActiveSection(atEnd ? "contacto" : current?.id ?? "inicio");
    }

    const observer = new ResizeObserver(updateSection);
    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", updateSection, { passive: true });
    window.addEventListener("resize", updateSection);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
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
