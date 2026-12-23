import { live, others } from "../data/projects";
import Shot from "./Shot";

function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="nombre">
      <div className="container hero-grid">
        <div className="hero-text">
          <h1 id="nombre">Benjamín Cantero</h1>
          <p className="hero-role">Desarrollador full stack</p>
          <p className="hero-founder">Fundador de Cosmo, empresa de software</p>
          <p className="hero-note">
            Construyo tiendas en línea, sistemas de reservas y aplicaciones móviles,
            desde la base de datos hasta la interfaz.
          </p>
          <p className="availability">Disponible en Chile para trabajo remoto o presencial.</p>
          <div className="actions">
            <a href="#contacto" className="btn">Contacto</a>
            <a href="https://github.com/BenjaminCantero" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/benjamín-alexander-cantero-garrido-7628b7321" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
        <nav className="index" aria-label="Índice de proyectos">
          <h2>En producción</h2>
          <ul>
            {live.map(({ id, name, kind, desktop }) => (
              <li key={id}>
                <a href={`#${id}`}>
                  <Shot shot={{ ...desktop, alt: "", sizes: "116px" }} className="preview" />
                  <span>{name}<span className="index-kind">{kind}</span></span>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M4 5l12 11M5 16h11V5" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
          <details>
            <summary>Otros proyectos</summary>
            <ul className="index-more">
              {others.map(({ id, name }) => <li key={id}><a href={`#${id}`}>{name}</a></li>)}
            </ul>
          </details>
        </nav>
      </div>
    </section>
  );
}

export default Hero;
