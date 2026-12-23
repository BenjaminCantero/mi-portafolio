import { live, others } from "../data/projects";

function Index({ title, items }) {
  return (
    <div>
      <h2>{title}</h2>
      <ul>
        {items.map((p) => (
          <li key={p.id}>
            <a href={`#${p.id}`}>
              <span className="index-name">{p.name}</span>
              <span className="index-kind">{p.kind}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="nombre">
      <div className="container hero-grid">
        <div className="hero-text">
          <h1 id="nombre">Benjamín Cantero</h1>
          <p className="hero-role">
            Desarrollador full stack. Construyo tiendas en línea, sistemas de reserva y
            apps móviles, desde la base de datos hasta la interfaz.
          </p>
          <p className="hero-note">
            Ingeniero Civil Informático, Universidad Católica de Temuco. Disponible para
            trabajar en Chile, remoto o presencial.
          </p>
          <div className="actions">
            <a href="#contacto" className="btn">Contacto</a>
            <a href="https://github.com/BenjaminCantero" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/benjamín-alexander-cantero-garrido-7628b7321" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
        <nav className="index" aria-label="Índice de proyectos">
          <Index title="En producción" items={live} />
          <Index title="Otros proyectos" items={others} />
        </nav>
      </div>
    </section>
  );
}

export default Hero;
