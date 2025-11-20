type TimelineItemProps = {
  period: string;
  title: string;
  points: string[];
};

const TimelineItem = ({ period, title, points }: TimelineItemProps) => (
  <article className="relative border-l border-slate-800/70 pl-6">
    <span className="absolute -left-2 top-2 block h-3 w-3 rounded-full bg-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.8)]" />
    <p className="text-[11px] uppercase tracking-[0.3em] text-slate-400">
      {period}
    </p>
    <p className="mt-1 text-lg font-semibold text-slate-100">{title}</p>
    <ul className="mt-3 space-y-2 text-sm text-slate-400">
      {points.map((point) => (
        <li key={point} className="flex gap-2">
          <span className="text-blue-400">•</span>
          <span>{point}</span>
        </li>
      ))}
    </ul>
  </article>
);

export default TimelineItem;

