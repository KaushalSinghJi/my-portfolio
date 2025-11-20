type ProjectCardProps = {
  title: string;
  tag: string;
  tech: string[];
  description: string;
  bullets: string[];
  linkHref?: string;
  linkLabel?: string;
};

const cardBase =
  "card-surface flex h-full flex-col gap-4 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40";

const ProjectCard = ({
  title,
  tag,
  tech,
  description,
  bullets,
  linkHref,
  linkLabel,
}: ProjectCardProps) => (
  <article className={cardBase}>
    <header className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h3 className="text-lg font-semibold text-slate-50">{title}</h3>
        <p className="text-sm text-emerald-300">{tag}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {tech.map((stack) => (
          <span
            key={stack}
            className="rounded-full border border-slate-700/70 px-3 py-1 text-xs text-slate-200"
          >
            {stack}
          </span>
        ))}
      </div>
    </header>
    <p className="text-sm leading-relaxed text-slate-300">{description}</p>
    <ul className="space-y-2 text-sm text-slate-400">
      {bullets.map((point) => (
        <li key={point} className="flex gap-2">
          <span className="text-blue-400">•</span>
          <span>{point}</span>
        </li>
      ))}
    </ul>
    {linkHref && linkLabel ? (
      <a
        href={linkHref}
        className="text-sm font-medium text-blue-300 underline-offset-4 transition hover:scale-[1.02] hover:text-blue-200 hover:underline"
      >
        {linkLabel}
      </a>
    ) : null}
  </article>
);

export default ProjectCard;

