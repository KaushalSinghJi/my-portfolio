import SectionHeading from "@/components/SectionHeading";
import { Facebook, Instagram, Linkedin, Mail } from "lucide-react";

const socialLinks = [
  {
    label: "Email",
    href: "mailto:krkaushal4599@gmail.com",
    display: "krkaushal4599@gmail.com",
    icon: Mail,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/singh_kaushal02/",
    display: "@singh_kaushal02",
    icon: Instagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/kaushaljeedbg",
    display: "/kaushaljeedbg",
    icon: Facebook,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kaushalkr4599",
    display: "linkedin.com/in/kaushalkr4599",
    icon: Linkedin,
  },
];

const Contact = () => (
  <section
    id="contact"
    className="mx-auto max-w-5xl scroll-mt-32 px-4 py-16 md:px-6 lg:px-8"
  >
    <SectionHeading title="Contact" />
    <p className="mt-3 text-sm text-slate-300">
      Open to software engineering, integration, backend, and automation roles
      or collaborations—let&apos;s talk if something fits.
    </p>
    <p className="mt-2 text-xs uppercase tracking-[0.25em] text-slate-500">
      Preferred contact: <span className="text-blue-200">krkaushal4599@gmail.com</span>
    </p>
    <div className="mt-4 flex flex-wrap gap-3">
      <a
        href="mailto:krkaushal4599@gmail.com"
        className="inline-flex items-center justify-center rounded-full bg-blue-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:scale-[1.02] hover:bg-blue-600"
      >
        Let&apos;s Connect
      </a>
    </div>

    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-[1.4fr,1fr]">
      <form className="card-surface space-y-5 p-6">
        <div>
          <label className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Name
          </label>
          <input
            type="text"
            placeholder="Your name"
            className="mt-2 w-full rounded-xl border border-slate-800 bg-[#111318] px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-blue-500 focus:ring-0"
          />
        </div>
        <div>
          <label className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Email
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            className="mt-2 w-full rounded-xl border border-slate-800 bg-[#111318] px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-blue-500 focus:ring-0"
          />
        </div>
        <div>
          <label className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Message
          </label>
          <textarea
            placeholder="Write your message..."
            className="mt-2 h-32 w-full resize-none rounded-xl border border-slate-800 bg-[#111318] px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-blue-500 focus:ring-0"
          />
        </div>
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="w-full cursor-not-allowed rounded-xl bg-blue-500/50 py-3 text-sm font-semibold text-white/80 opacity-80 shadow-lg shadow-blue-500/20"
        >
          Send (coming soon)
        </button>
      </form>

      <div className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900/40 p-6 text-sm text-slate-300 shadow-lg shadow-blue-500/10">
        <p className="text-slate-400">
          You can reach me directly or connect via social platforms below.
        </p>
        <div className="space-y-3">
          {socialLinks.map(({ label, href, display, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 rounded-2xl border border-transparent px-3 py-2 transition hover:border-slate-800 hover:text-blue-400"
            >
              <Icon
                size={18}
                className="text-slate-400 transition group-hover:text-blue-400"
              />
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500 group-hover:text-blue-400">
                  {label}
                </p>
                <p className="text-sm font-medium text-slate-300 group-hover:text-blue-200">
                  {display}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Contact;

