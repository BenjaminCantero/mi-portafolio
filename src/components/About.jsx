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
      <div className="container split">
        <h2 id="t-sobre-mi">Sobre mí</h2>
        <div className="about-text">
          <p className="about-lead">
            Soy Ingeniero Civil Informático y me ocupo del producto completo, desde la
            arquitectura hasta los detalles de la interfaz.
          </p>
          <p>
            Trabajo como desarrollador full stack aplicando Clean Code y arquitecturas
            escalables. El mejor código es legible, fácil de mantener y resuelve un problema
            real.
          </p>
          <p>
            Creo que los mejores productos nacen de equipos que comparten decisiones y
            conocimiento, y sigo formándome en nuevas tecnologías.
          </p>
          <dl className="facts">
            {[...facts, ...stack.map(([label, items]) => [label, items.join(", ")])].map(([label, text]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export default About;
