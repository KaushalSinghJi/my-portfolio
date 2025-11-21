import Image from "next/image";

const Hero = () => (
  <section
    id="hero"
    className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-4 py-16 opacity-0 [animation:fadeIn_0.9s_ease-out_forwards] md:flex-row md:items-center md:px-6 lg:px-8"
  >
    <div className="flex-1 space-y-6 text-center md:text-left">
      <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-blue-500/40 bg-blue-500/10 px-4 py-1 text-xs font-medium text-blue-200 md:mx-0">
        Computer Science Engineer · Founder of GrihFix
      </p>
      <h1 className="text-4xl font-semibold leading-tight tracking-tight text-slate-100 md:text-6xl">
        Hi, I&apos;m{" "}
        <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-sky-300 bg-clip-text text-transparent animate-gradient-text">
          Kaushal
        </span>{" "}
        — a Computer Science Engineer and former Senior Consultant at InvenioLSI.
      </h1>
      <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-300 md:mx-0">
        Supported Universal Music Group (UMG) enterprise integrations at
        InvenioLSI, working across MuleSoft, AWS, and SAP-driven workflows. Enjoy
        building reliable backend systems, automation scripts, and clean web
        interfaces that solve real business needs.
      </p>
      <p className="text-sm font-medium uppercase tracking-[0.25em] text-blue-300">
        Specializing in backend workflows, integrations, and automation.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4 md:justify-start">
        <a
          href="#projects"
          className="rounded-full bg-blue-500 px-6 py-2.5 text-sm font-semibold text-white shadow-xl shadow-blue-500/30 transition hover:scale-[1.02] hover:bg-blue-600"
        >
          View my projects
        </a>
        <a
          href="#contact"
          className="rounded-full border border-slate-700 px-6 py-2.5 text-sm font-semibold text-slate-200 transition hover:scale-[1.02] hover:border-blue-400 hover:text-blue-200"
        >
          Contact me
        </a>
      </div>
      <div className="flex flex-wrap justify-center gap-3 text-xs text-slate-400 md:justify-start">
        {[
          "Computer Science Engineer",
          "Ex-InvenioLSI (UMG Enterprise Service)",
          "Backend & Integration Enthusiast",
        ].map((badge) => (
          <span
            key={badge}
            className="rounded-full border border-blue-500/30 px-4 py-1 text-blue-100"
          >
            {badge}
          </span>
        ))}
      </div>
    </div>

    <div className="mt-8 flex flex-1 justify-center md:mt-0">
      <div className="rounded-[28px] border border-slate-800/80 bg-slate-900/50 p-5 shadow-[0px_35px_65px_-25px_rgba(59,130,246,0.6)] backdrop-blur-xl">
        <Image
          src="/profile.jpg"
          alt="Portrait of Kaushal Kumar"
          width={340}
          height={400}
          priority
          className="h-auto w-full rounded-2xl object-cover"
        />
        <p className="mt-3 text-center text-sm font-medium text-slate-300">
          Kaushal Kumar
        </p>
      </div>
    </div>
  </section>
);

export default Hero;

