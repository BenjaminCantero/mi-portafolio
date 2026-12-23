import { useState } from "react";

const EMAIL = "canteroalexander56@gmail.com";

function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contacto" className="section contact" aria-labelledby="t-contacto">
      <div className="container split">
        <h2 id="t-contacto">Contacto</h2>
        <div>
        <p>Estoy abierto a prácticas, proyectos y colaboraciones. Respondo por correo.</p>
        <a className="contact-email" href={`mailto:${EMAIL}`}>
          canteroalexander56<wbr />@gmail.com
        </a>
        <div className="actions">
          <button type="button" className="btn" onClick={handleCopyEmail}>
            <span className={copied ? "copied" : undefined}>{copied ? "Correo copiado" : "Copiar correo"}</span>
          </button>
          <span className="sr-only" role="status">
            {copied ? "Correo copiado al portapapeles" : ""}
          </span>
          <a href="https://github.com/BenjaminCantero" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/benjamín-alexander-cantero-garrido-7628b7321" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
