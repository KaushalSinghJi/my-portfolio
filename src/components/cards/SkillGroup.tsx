type SkillGroupProps = {
  title: string;
  items: string[];
};

const cardBase =
  "card-surface h-full rounded-2xl border border-slate-800/70 p-6 shadow-[0_20px_45px_-30px_rgba(59,130,246,0.6)] transition duration-300 hover:-translate-y-1 hover:border-blue-500/60 hover:shadow-[0_25px_55px_-30px_rgba(59,130,246,0.8)]";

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

