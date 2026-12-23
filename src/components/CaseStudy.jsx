import { m as M } from "framer-motion";
import Shot from "./Shot";
import { Features, ProjectLinks, Stack } from "./ProjectParts";

function CaseStudy({ project, lead = false }) {
  const { id, name, kind, color, credit, links, desktop, phone, features, stack } = project;
  return (
    <article
      id={id}
      className={lead ? "case case-lead" : "case"}
      style={{ "--accent-project": color }}
      aria-labelledby={`t-${id}`}
    >
      <div className={phone ? "stage stage-duo" : "stage"}>
        <Shot shot={desktop} className="screen" />
        {phone && (
          <M.div
            className="phone-slot"
            initial={{ y: 32 }}
            whileInView={{ y: 0 }}
            transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <Shot shot={phone} className="handset" />
          </M.div>
        )}
      </div>
      <div className="case-intro">
        <h3 id={`t-${id}`}>{name}</h3>
        <p className="kind">{kind}</p>
        {credit && <p className="credit">{credit}</p>}
        <p className="case-lead-text">{project.lead}</p>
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
