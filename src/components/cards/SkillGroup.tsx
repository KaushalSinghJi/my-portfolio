type SkillGroupProps = {
  title: string;
  items: string[];
};

const cardBase =
  "card-surface h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40";

const SkillGroup = ({ title, items }: SkillGroupProps) => (
  <article className={cardBase}>
    <p className="text-base font-semibold text-slate-100">{title}</p>
    <ul className="mt-4 space-y-2 text-sm text-slate-300">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span className="text-blue-400">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </article>
);

export default SkillGroup;

