import type { ReactNode } from "react";

type TimelineItemProps = {
  period: string;
  title: ReactNode;
  points: string[];
};

const TimelineItem = ({ period, title, points }: TimelineItemProps) => (
  <article className="relative border-l border-slate-800/70 pl-6">
    <span className="absolute -left-2 top-2 block h-3 w-3 rounded-full bg-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.8)]" />
    <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
      {period}
    </p>
    <p className="mt-1 text-lg font-semibold text-slate-100">{title}</p>
    <ul className="mt-4 space-y-2 text-sm text-slate-400">
      {points.map((point) => (
        <li key={point} className="flex items-start gap-3">
          <span className="mt-1 inline-flex h-2.5 w-2.5 flex-shrink-0 rounded-full bg-blue-500/80" />
          <span className="leading-relaxed">{point}</span>
        </li>
      ))}
    </ul>
  </article>
);

export default TimelineItem;

