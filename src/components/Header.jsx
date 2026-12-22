const navItems = [
  { label: "Proyectos", id: "proyectos" },
  { label: "Certificaciones", id: "certificaciones" },
  { label: "Sobre mí", id: "sobre-mi" },
  { label: "Contacto", id: "contacto" },
];

function Header({ theme, onToggleTheme, activeSection }) {
  const night = theme === "noche";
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
        <nav aria-label="Principal" className="topnav">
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
        <button type="button" className="light-switch" onClick={onToggleTheme}>
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <path className="bulb" d="M12 3a6.5 6.5 0 0 0-3.8 11.8c.8.6 1.3 1.4 1.3 2.2h5c0-.8.5-1.6 1.3-2.2A6.5 6.5 0 0 0 12 3Z" />
            <path d="M10 20h4" />
          </svg>
          {night ? "Ver de día" : "Ver de noche"}
        </button>
      </div>
    </header>
  );
}

export default Header;
