const facts = [
  ["Educación", "Ingeniería Civil Informática, Universidad Católica de Temuco"],
  ["Especialidad", "Desarrollo full stack con React, Node.js y Python"],
  ["Intereses", "UI/UX y arquitectura de software"],
  ["Ubicación", "Chile, disponible en remoto o presencial"],
];

const stack = [
  ["Frontend", ["React", "Next.js", "TypeScript", "Flutter"]],
  ["Backend", ["Node.js", "Express", "Python", "FastAPI", "Java"]],
  ["Datos y herramientas", ["PostgreSQL", "MySQL", "Prisma", "Git", "Linux"]],
];

function About() {
  return (
    <section id="sobre-mi" className="section" aria-labelledby="t-sobre-mi">
      <div className="container about">
        <div className="about-text">
          <h2 id="t-sobre-mi">Sobre mí</h2>
          <p className="about-lead">
            Soy Ingeniero Civil Informático y me gusta hacer el producto completo: desde la
            arquitectura hasta el último detalle de la interfaz.
          </p>
          <p>
            Trabajo como desarrollador full stack aplicando Clean Code y arquitecturas que
            aguantan crecer. Para mí el buen código es el que otra persona puede leer, mantener
            y usar para resolver un problema real.
          </p>
          <p>
            Creo que los mejores productos salen de equipos que comparten decisiones y
            conocimiento. Siempre estoy aprendiendo una tecnología nueva y buscando dónde
            aplicarla.
          </p>
        </div>
        <dl className="facts">
          {facts.map(([label, text]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <div className="toolbox">
          <h3>Con qué trabajo</h3>
          <dl>
            {stack.map(([label, items]) => (
              <div key={label}>
                <dt>{label}</dt>
                {items.map((t) => <dd key={t}>{t}</dd>)}
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export default About;
