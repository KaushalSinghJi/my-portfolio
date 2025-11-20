import { Facebook, Instagram, Linkedin, Mail } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-slate-800/70 bg-[#0b0c10]/60">
    <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-6 text-xs text-slate-400 md:flex-row md:items-center md:justify-between md:px-6 lg:px-8">
      <p>© {new Date().getFullYear()} Kaushal Kumar. All rights reserved.</p>
      <div className="flex flex-col items-center gap-3 md:flex-row md:gap-5">
        <p>Built with Next.js, Tailwind CSS &amp; a lot of chai.</p>
        <div className="flex items-center gap-3">
          <a
            href="mailto:krkaushal4599@gmail.com"
            className="text-slate-400 transition hover:text-blue-400"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
          <a
            href="https://www.instagram.com/singh_kaushal02/"
            target="_blank"
            rel="noreferrer"
            className="text-slate-400 transition hover:text-blue-400"
            aria-label="Instagram"
          >
            <Instagram size={18} />
          </a>
          <a
            href="https://www.facebook.com/kaushaljeedbg"
            target="_blank"
            rel="noreferrer"
            className="text-slate-400 transition hover:text-blue-400"
            aria-label="Facebook"
          >
            <Facebook size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/kaushalkr4599"
            target="_blank"
            rel="noreferrer"
            className="text-slate-400 transition hover:text-blue-400"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;

