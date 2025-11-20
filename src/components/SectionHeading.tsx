type SectionHeadingProps = {
  title: string;
  eyebrow?: string;
};

const SectionHeading = ({ title, eyebrow }: SectionHeadingProps) => (
  <div className="flex items-center gap-4">
    <span className="h-12 w-[3px] rounded-full bg-gradient-to-b from-blue-500 via-sky-500 to-blue-300" />
    <div>
      {eyebrow ? (
        <p className="text-[11px] uppercase tracking-[0.3em] text-slate-400">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-2xl font-semibold tracking-tight text-slate-100">
        {title}
      </h2>
    </div>
  </div>
);

export default SectionHeading;

