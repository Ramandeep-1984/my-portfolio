import { personalInfo } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="relative border-t border-accent/5 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="text-accent font-mono font-bold text-lg glow-text">RS</span>
            <span className="h-4 w-[1px] bg-text-secondary/10" />
            <span className="text-xs font-mono text-text-secondary/40 tracking-wider">
              RAMANDEEP SINGH — DIGITAL IDENTITY
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-text-secondary/40 hover:text-accent transition-colors tracking-wider"
              data-cursor="pointer"
            >
              GITHUB
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-text-secondary/40 hover:text-accent transition-colors tracking-wider"
              data-cursor="pointer"
            >
              LINKEDIN
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-xs font-mono text-text-secondary/40 hover:text-accent transition-colors tracking-wider"
              data-cursor="pointer"
            >
              EMAIL
            </a>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-[10px] font-mono text-text-secondary/20 tracking-wider">
            DESIGNED & BUILT WITH PURPOSE • {new Date().getFullYear()}
          </p>
          <p className="text-[10px] font-mono text-text-secondary/15 mt-1 tracking-wider">
            CTRL+K FOR COMMAND PALETTE • TERMINAL AVAILABLE
          </p>
        </div>
      </div>
    </footer>
  );
}
