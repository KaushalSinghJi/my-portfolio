"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState<string>("about");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.35, rootMargin: "-40% 0px -40% 0px" },
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setActiveSection(id);
    setIsMenuOpen(false);
  };

  const navButtonClasses = (isActive: boolean) =>
    `rounded-full px-4 py-2 text-sm font-medium transition hover:scale-[1.02] ${
      isActive
        ? "bg-blue-500 text-white shadow-lg shadow-blue-500/30"
        : "text-slate-300 hover:bg-white/5"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/60 bg-[#0b0c10]/80 backdrop-blur-2xl">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 md:px-6 lg:px-8">
        <a href="#hero" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-blue-400/60 bg-blue-500/10 text-sm font-semibold text-blue-300 shadow-inner shadow-blue-500/30">
            K
          </span>
          <span className="text-left">
            <p className="text-sm font-semibold text-slate-100">Kaushal Kumar</p>
            <p className="text-xs text-slate-400">
              Engineer • Consultant • GrihFix Founder
            </p>
          </span>
        </a>

        <div className="hidden gap-2 md:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={navButtonClasses(activeSection === item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="relative flex h-10 w-10 items-center justify-center rounded-full border border-slate-800/80 text-slate-200 transition hover:scale-[1.02] hover:border-blue-500/60 md:hidden"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
        >
          <span className="sr-only">Toggle navigation</span>
          <span className="relative block h-4 w-5">
            <span
              className={`absolute left-0 h-0.5 w-full rounded-full bg-current transition-all duration-300 ${
                isMenuOpen ? "top-1/2 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-full rounded-full bg-current transition-all duration-300 ${
                isMenuOpen ? "top-1/2 opacity-0" : "top-1/2 -translate-y-1/2 opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-full rounded-full bg-current transition-all duration-300 ${
                isMenuOpen ? "top-1/2 -rotate-45" : "bottom-0"
              }`}
            />
          </span>
        </button>
      </nav>

      {isMenuOpen ? (
        <div className="border-t border-slate-800/60 bg-[#0b0c10]/90 px-4 py-3 md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={navButtonClasses(activeSection === item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
};

export default Navbar;

