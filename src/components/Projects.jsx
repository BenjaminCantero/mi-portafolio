import { projects } from "../data/projects";
import Shop from "./Shop";

const main = projects.filter((p) => !p.small);
const small = projects.filter((p) => p.small);

function Projects() {
  return (
    <section id="proyectos" className="section" aria-labelledby="t-proyectos">
      <div className="container">
        <div className="section-head">
          <h2 id="t-proyectos">Proyectos</h2>
          <p>Una tienda y un comparador en producción, tres apps móviles, un sistema de reservas, un simulador y una app de escritorio.</p>
        </div>
        {main.map((p) => <Shop key={p.id} project={p} />)}
        <div className="shop-pair">
          {small.map((p) => <Shop key={p.id} project={p} />)}
        </div>
      </div>
    </section>
  );
}

export default Projects;
