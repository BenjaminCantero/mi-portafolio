import { certifications } from "../data/certifications";

const base = `${import.meta.env.BASE_URL}certificados/`;

function Certifications() {
  return (
    <section id="certificaciones" className="section" aria-labelledby="t-certificaciones">
      <div className="container split">
        <h2 id="t-certificaciones">Certificaciones</h2>
        <ul className="certs">
          {certifications.map((c) => (
            <li key={c.file}>
              <h3>{c.title}</h3>
              <p>
                {c.issuer}, <time dateTime={c.iso}>{c.date.toLowerCase()}</time>
              </p>
              <p className="cert-links">
                <a href={`${base}${c.file}.pdf`} target="_blank" rel="noreferrer" aria-label={`Ver PDF del certificado: ${c.title}`}>
                  Ver PDF
                </a>
                {c.verify && (
                  <a href={c.verify} target="_blank" rel="noreferrer" aria-label={`Verificar en Coursera: ${c.title}`}>
                    Verificar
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
