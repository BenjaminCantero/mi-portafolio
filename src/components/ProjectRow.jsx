import Shot from "./Shot";
import { Features, ProjectLinks, Stack } from "./ProjectParts";

function ProjectRow({ project }) {
  const { id, name, kind, color, lead, credit, links, phones, tablet, features, stack } = project;
  return (
    <article id={id} className="row" style={{ "--accent-project": color }} aria-labelledby={`t-${id}`}>
      <div className="row-head">
        <h3 id={`t-${id}`}>{name}</h3>
        <p className="kind">{kind}</p>
      </div>
      <div className="row-body">
        <p>{lead}</p>
        {credit && <p className="credit">{credit}</p>}
        <Stack items={stack} name={name} />
        {phones && (
          <div className={tablet ? "stage stage-phones stage-tablets" : "stage stage-phones"}>
            {phones.map((p) => <Shot key={p.alt} shot={p} className="handset" />)}
          </div>
        )}
        {features && (
          <details>
            <summary>Detalle técnico<span className="sr-only"> de {name}</span></summary>
            <Features items={features} />
          </details>
        )}
      </div>
      <ProjectLinks links={links} name={name} />
    </article>
  );
}

export default ProjectRow;
