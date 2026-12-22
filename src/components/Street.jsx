import { projects } from "../data/projects";
import Facade from "./Facade";

// La calle: índice ilustrado de los proyectos. Cada fachada lleva a su ficha.
function Street() {
  return (
    <nav className="street" aria-label="Proyectos, local por local">
      <svg className="hills" viewBox="0 0 1600 300" preserveAspectRatio="none" aria-hidden="true">
        <path className="hill-far" d="M0 300V190l180-40 150 30 190-70 130-90 26 10 26-12 30 14 128 88 170 60 200-40 180 50 190-30v140Z" />
        <path className="snow" d="m598 56 52-36 26 10 26-12 30 14 44 31-28-4-20 14-26-16-24 18-28-20-22 14Z" />
        <path className="hill-near" d="M0 300v-62l240 14 260-40 300 40 330-34 240 30 230-22v74Z" />
      </svg>
      <ul>
        {projects.map((p, i) => (
          <li key={p.id} style={{ "--i": i }}>
            <a href={`#${p.id}`} className="plot">
              <Facade project={p} />
              <span className="plot-name">{p.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Street;
