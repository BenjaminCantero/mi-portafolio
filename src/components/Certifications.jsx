import { certifications } from "../data/certifications";

const base = `${import.meta.env.BASE_URL}certificados/`;

function Certifications() {
  return (
    <section id="certificaciones" className="section wall-section" aria-labelledby="t-certificaciones">
      <div className="container">
        <div className="section-head">
          <h2 id="t-certificaciones">Certificaciones</h2>
          <p>Cursos que complementan mi formación, colgados en la pared.</p>
        </div>
        <ul className="diplomas">
          {certifications.map((c) => (
            <li key={c.file}>
              <div className="diploma-frame">
                <img
                  src={`${base}${c.file}.webp`}
                  alt=""
                  width="560"
                  height={c.height}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3>{c.title}</h3>
              <p>
                {c.issuer}, <time dateTime={c.iso}>{c.date.toLowerCase()}</time>
              </p>
              <p className="diploma-links">
                <a href={`${base}${c.file}.pdf`} target="_blank" rel="noreferrer" aria-label={`Ver certificado: ${c.title} (PDF)`}>
                  Ver certificado
                </a>
                {c.verify && (
                  <a href={c.verify} target="_blank" rel="noreferrer" aria-label={`Verificar en Coursera: ${c.title}`}>
                    Verificar en Coursera
                  </a>
                )}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Certifications;
