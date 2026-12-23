import { useLayoutEffect, useRef } from "react";
import { observeSize } from "../motion";

const navItems = [
  { label: "Proyectos", id: "proyectos" },
  { label: "Certificaciones", id: "certificaciones" },
  { label: "Sobre mí", id: "sobre-mi" },
  { label: "Contacto", id: "contacto" },
];

function Header({ onToggleTheme, activeSection }) {
  const navRef = useRef(null);

  useLayoutEffect(() => {
    const nav = navRef.current;
    const current = nav.querySelector("[aria-current]");
    if (!current) {
      // Oculto, el indicador no debe ensanchar la página al achicar la ventana.
      nav.style.removeProperty("--left");
      return;
    }
    const position = () => {
      nav.style.setProperty("--left", `${current.offsetLeft}px`);
      nav.style.setProperty("--width", current.offsetWidth);
    };
    position();
    return observeSize([nav, current], position);
  }, [activeSection]);

  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <a
          href="#inicio"
          className="brand"
          aria-current={activeSection === "inicio" ? "location" : undefined}
        >
          Benjamín Cantero
        </a>
        <nav ref={navRef} aria-label="Principal" className="topnav">
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={activeSection === item.id ? "location" : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button type="button" className="theme-switch" onClick={onToggleTheme}>
          <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M10 2a8 8 0 0 1 0 16Z" fill="currentColor" />
          </svg>
          <span>Modo oscuro</span>
          <span>Modo claro</span>
        </button>
      </div>
    </header>
  );
}

export default Header;
