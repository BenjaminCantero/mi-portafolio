export function ProjectLinks({ links, name }) {
  if (!links.length) return null;
  return (
    <p className="project-links">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${l.label} (${name}, se abre en otra pestaña)`}
        >
          {l.label}
        </a>
      ))}
    </p>
  );
}

export function Features({ items }) {
  return (
    <dl className="features">
      {items.map(([title, text]) => (
        <div key={title}>
          <dt>{title}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Stack({ items, name }) {
  return (
    <ul className="stack" aria-label={`Tecnologías de ${name}`}>
      {items.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
}
