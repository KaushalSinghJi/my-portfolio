type SectionHeadingProps = {
  title: string;
  eyebrow?: string;
};

const SectionHeading = ({ title, eyebrow }: SectionHeadingProps) => (
  <div className="mb-8 flex items-center gap-4 md:gap-5">
    <span className="h-12 w-[3px] rounded-full bg-gradient-to-b from-blue-500 via-blue-400 to-sky-400" />
    <div>
      {eyebrow ? (
        <p className="text-[11px] uppercase tracking-[0.3em] text-slate-400">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-semibold tracking-tight text-slate-100 md:text-4xl">
        {title}
      </h2>
    </div>
  </div>
);

export default SectionHeading;

