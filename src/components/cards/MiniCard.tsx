type MiniCardProps = {
  label: string;
  items: string[];
};

const baseCard =
  "card-surface p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40";

const MiniCard = ({ label, items }: MiniCardProps) => (
  <article className={baseCard}>
    <p className="text-xs font-semibold uppercase tracking-wider text-slate-200">
      {label}
    </p>
    <ul className="mt-3 space-y-2 text-sm text-slate-300">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-400" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </article>
);

export default MiniCard;

