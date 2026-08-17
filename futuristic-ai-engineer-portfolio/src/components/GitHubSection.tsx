import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useInView } from "./useInView";
import { personalInfo } from "../data/portfolio";

export default function GitHubSection() {
  const [ref, inView] = useInView(0.2);

  return (
    <section className="relative py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-4" ref={ref}>
        <motion.div
          className="glass-card rounded-2xl p-8 md:p-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              CODE <span className="text-gradient">// OPEN // BUILD</span>
            </h2>

            {/* Terminal-style display */}
            <div className="bg-bg-primary/80 rounded-lg p-6 max-w-md mx-auto mb-8 text-left font-mono text-sm">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-3 h-3 rounded-full bg-red-400/60" />
                <span className="w-3 h-3 rounded-full bg-yellow-400/60" />
                <span className="w-3 h-3 rounded-full bg-green-400/60" />
              </div>
              <div className="text-text-secondary/60">
                <span className="text-accent">$</span> git config user.name
              </div>
              <div className="text-text-primary mb-2">Ramandeep Singh</div>
              <div className="text-text-secondary/60">
                <span className="text-accent">$</span> git remote -v
              </div>
              <div className="text-text-primary/80 text-xs break-all">
                origin  github.com/Ramandeep-1984
              </div>
            </div>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="pointer"
              className="inline-flex items-center gap-2 px-8 py-3 glow-border rounded-full font-mono text-xs tracking-[0.2em] text-accent hover:bg-accent/10 transition-all duration-300"
            >
              OPEN GITHUB
              <ExternalLink size={14} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
