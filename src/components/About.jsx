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
            Soy ingeniero civil informático. Trabajo tanto en la arquitectura de una
            aplicación como en los detalles de su interfaz.
          </p>
          <p>
            En equipo, me interesa que las decisiones técnicas se compartan y que
            el código sea fácil de entender y mantener.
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
