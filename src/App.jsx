import { useEffect, useState } from "react";
import { observeSize, usePageMotion } from "./motion";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { applyTheme, saveTheme } from "./theme";

const sectionIds = ["inicio", "proyectos", "certificaciones", "sobre-mi", "contacto"];

function App() {
  usePageMotion();
  const [activeSection, setActiveSection] = useState("");

  const toggleTheme = () => {
    const next = document.documentElement.dataset.theme === "oscuro" ? "claro" : "oscuro";
    const update = () => {
      applyTheme(next);
      saveTheme(next);
    };
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.startViewTransition(update);
    } else {
      update();
    }
  };

  useEffect(() => {
    const sections = sectionIds.map((id) => document.getElementById(id));
    function updateSection() {
      // Contacto es demasiado breve para llegar al borde superior.
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      const current = sections.findLast((section) => section.getBoundingClientRect().top <= 100);
      setActiveSection(atEnd ? "contacto" : current?.id ?? "inicio");
    }

    updateSection();
    const stopObserving = observeSize(sections, updateSection);
    window.addEventListener("scroll", updateSection, { passive: true });
    window.addEventListener("resize", updateSection);
    return () => {
      stopObserving?.();
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
  }, []);

  return (
    <>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <Header onToggleTheme={toggleTheme} activeSection={activeSection} />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Projects />
        <Certifications />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
