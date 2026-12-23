const facts = [
  ["Educación", "Ingeniería Civil Informática, Universidad Católica de Temuco (en curso)"],
  ["Especialidad", "Desarrollo full stack con React, Node.js y Python"],
  ["Intereses", "UI/UX y arquitectura de software"],
  ["Ubicación", "Chile, disponible en remoto o presencial"],
];

const skills = [
  ["Lenguajes", ["Python", "Java", "JavaScript", "TypeScript"]],
  ["Frameworks y librerías", ["React", "Next.js", "Node.js", "Express", "FastAPI", "Flutter"]],
  ["Bases de datos y ORM", ["PostgreSQL", "MySQL", "MongoDB", "Prisma"]],
  ["DevOps y nube", ["Terraform", "Ansible", "Vercel", "Render", "Linux"]],
  ["Herramientas", ["Git", "Jira"]],
];

function Skills() {
  return (
    <div className="container split skills">
      <h2>Habilidades</h2>
      <div className="skill-groups">
        {skills.map(([category, items]) => (
          <div key={category}>
            <h3>{category}</h3>
            <ul>
              {items.map((name) => {
                const icon = name.toLowerCase().replace(".", "");
                return (
                  <li key={name}>
                    <img
                      src={`${import.meta.env.BASE_URL}tecnologias/${icon}.svg`}
                      width="22"
                      height="22"
                      loading="lazy"
                      alt=""
                    />
                    {name}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="sobre-mi" className="section" aria-labelledby="t-sobre-mi">
      <div className="container split">
        <h2 id="t-sobre-mi">Sobre mí</h2>
        <div className="about-text">
          <p className="about-lead">
            Soy estudiante de Ingeniería Civil Informática y fundador de Cosmo, una
            empresa de software en Chile. Trabajo tanto en la arquitectura de una
            aplicación como en los detalles de su interfaz.
          </p>
          <p>
            En equipo, me interesa que las decisiones técnicas se compartan y que
            el código sea fácil de entender y mantener.
          </p>
          <dl className="facts">
            {facts.map(([label, text]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <Skills />
    </section>
  );
}

export default About;
