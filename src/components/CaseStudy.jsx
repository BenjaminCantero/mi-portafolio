import Shot from "./Shot";
import { Features, ProjectLinks, Stack } from "./ProjectParts";

function CaseStudy({ project }) {
  const { id, name, kind, color, credit, links, desktop, phone, features, stack } = project;
  return (
    <article
      id={id}
      className="case"
      style={{ "--accent-project": color }}
      aria-labelledby={`t-${id}`}
    >
      <div className={phone ? "stage stage-duo" : "stage"}>
        <Shot shot={desktop} className="screen" />
        {phone && (
          <div className="phone-slot">
            <Shot shot={phone} className="handset" />
          </div>
        )}
      </div>
      <div className="case-intro">
        <h3 id={`t-${id}`}>{name}</h3>
        <p className="kind">{kind}{credit && ` · ${credit}`}</p>
        <p className="case-lead-text">{project.lead}</p>
        <p className="contribution">{project.contribution}</p>
        <ProjectLinks links={links} name={name} />
      </div>
      <div className="case-detail">
        <Features items={features} />
        <Stack items={stack} name={name} />
      </div>
    </article>
  );
}

export default CaseStudy;
