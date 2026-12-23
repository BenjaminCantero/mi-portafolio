import { live, others } from "../data/projects";
import CaseStudy from "./CaseStudy";
import ProjectRow from "./ProjectRow";

function Projects() {
  return (
    <div id="proyectos">
      <section className="section section-first" aria-labelledby="t-produccion">
        <div className="container">
          <h2 id="t-produccion">Proyectos en producción</h2>
          {live.map((p, i) => <CaseStudy key={p.id} project={p} lead={i === 0} />)}
        </div>
      </section>
      <section className="section" aria-labelledby="t-otros">
        <div className="container">
          <h2 id="t-otros">Otros proyectos</h2>
          {others.map((p) => <ProjectRow key={p.id} project={p} />)}
        </div>
      </section>
    </div>
  );
}

export default Projects;
