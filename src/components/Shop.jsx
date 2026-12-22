import { m as M } from "framer-motion";
import ShopWindow from "./ShopWindow";

function Links({ links, name }) {
  if (!links.length) return null;
  return (
    <p className="shop-links">
      {links.map((l, i) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noreferrer"
          className={i === 0 ? "btn" : "btn btn-quiet"}
          aria-label={`${l.label} (${name}, se abre en otra pestaña)`}
        >
          {l.label}
        </a>
      ))}
    </p>
  );
}

// Un local: el frontis lleva el nombre como letrero y la vitrina muestra el producto.
function Shop({ project }) {
  const { id, name, kind, wall, sign, letter, lead, credit, links, features, stack, small } = project;
  return (
    <article
      id={id}
      className={small ? "shop shop-small" : "shop"}
      style={{ "--wall": wall, "--sign": sign }}
      aria-labelledby={`t-${id}`}
    >
      <div className={`front front-${id}`}>
        <h3
          id={`t-${id}`}
          className="front-sign"
          style={{ fontStretch: `${letter.wdth}%`, fontWeight: letter.wght }}
        >
          {name}
        </h3>
        <M.div
          className="awning"
          aria-hidden="true"
          initial={{ scaleY: 0.2 }}
          whileInView={{ scaleY: 1 }}
          transition={{ duration: 0.7, ease: [0.2, 0.9, 0.3, 1] }}
          viewport={{ once: true, amount: "some" }}
        />
        <ShopWindow window={project.window} />
      </div>

      <div className="shop-info">
        <div className="shop-intro">
          <p className="shop-kind">{kind}</p>
          <p className="shop-lead">{lead}</p>
          {credit && <p className="shop-credit">{credit}</p>}
          <Links links={links} name={name} />
        </div>
        <div className="shop-detail">
          {features && (
            <dl className="features">
              {features.map(([title, text]) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          )}
          <ul className="stack" aria-label={`Tecnologías de ${name}`}>
            {stack.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </div>
    </article>
  );
}

export default Shop;
