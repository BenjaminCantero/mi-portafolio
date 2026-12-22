import Street from "./Street";

function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="nombre">
      <div className="container">
        <h1 id="nombre" className="hero-name">Benjamín Cantero</h1>
        <div className="hero-row">
          <p className="hero-lead">
            <strong>Desarrollador full stack e Ingeniero Civil Informático, en Chile.</strong>{" "}
            Una mueblería, una veterinaria, una barbería: cada proyecto que construí
            tiene su local en esta calle. Entra al que quieras.
          </p>
          <div className="hero-actions">
            <a href="#contacto" className="btn">Escríbeme</a>
            <span className="open-sign">Disponible para trabajar</span>
          </div>
        </div>
      </div>
      <Street />
    </section>
  );
}

export default Hero;
