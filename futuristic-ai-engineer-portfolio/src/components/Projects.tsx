import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ArrowRight, Lock } from "lucide-react";

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}
import { useInView } from "./useInView";
import { projects } from "../data/portfolio";

export default function Projects() {
  const [ref, inView] = useInView(0.1);
  const [futureRevealed, setFutureRevealed] = useState(false);

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-4" ref={ref}>
        <motion.div
          className="flex items-center gap-3 mb-4"
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
        >
          <span className="h-[1px] w-8 bg-accent/40" />
          <span className="text-[10px] font-mono tracking-[0.3em] text-accent/60">
            03 // PROJECTS
          </span>
        </motion.div>

        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
        >
          PROJECTS <span className="text-gradient">// EXPERIMENTS // BUILDS</span>
        </motion.h2>

        <motion.p
          className="text-text-secondary mb-16 text-sm md:text-base italic"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          Ideas are cheap. Building them is the interesting part.
        </motion.p>

        {/* Project Cards */}
        <div className="space-y-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              className={`group glass-card rounded-2xl overflow-hidden transition-all duration-500 ${
                project.special
                  ? "border-accent-violet/20 hover:border-accent-violet/40"
                  : ""
              }`}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.15, duration: 0.6 }}
            >
              <div className="p-6 md:p-10">
                {/* Label */}
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className={`text-[10px] font-mono tracking-[0.2em] px-3 py-1 rounded-full border ${
                      project.special
                        ? "border-accent-violet/30 text-accent-violet/80"
                        : "border-accent/20 text-accent/70"
                    }`}
                  >
                    {project.label}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl md:text-3xl font-bold mb-4 text-text-primary group-hover:text-gradient transition-all duration-300">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-text-secondary leading-relaxed mb-8 max-w-2xl">
                  {project.description}
                </p>

                {/* Flow */}
                <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-8">
                  {project.flow.map((step, si) => (
                    <div key={step} className="flex items-center gap-2 md:gap-3">
                      <motion.span
                        className={`text-xs font-mono tracking-[0.15em] px-3 py-1.5 rounded-lg ${
                          project.special
                            ? "bg-accent-violet/10 text-accent-violet/80 border border-accent-violet/15"
                            : "bg-accent/10 text-accent/80 border border-accent/15"
                        }`}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.6 + si * 0.1 }}
                      >
                        {step}
                      </motion.span>
                      {si < project.flow.length - 1 && (
                        <ArrowRight
                          size={12}
                          className={project.special ? "text-accent-violet/30" : "text-accent/30"}
                        />
                      )}
                    </div>
                  ))}
                </div>

                {/* Technologies */}
                {project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2 py-1 rounded bg-bg-tertiary/50 text-text-secondary/60 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {/* Links */}
                <div className="flex gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="pointer"
                      className="flex items-center gap-2 text-xs font-mono tracking-wider text-text-secondary hover:text-accent transition-colors"
                    >
                      <GithubIcon size={14} />
                      GITHUB
                    </a>
                  )}
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="pointer"
                      className="flex items-center gap-2 text-xs font-mono tracking-wider text-text-secondary hover:text-accent transition-colors"
                    >
                      <ExternalLink size={14} />
                      LIVE DEMO
                    </a>
                  )}
                  {project.special && (
                    <button
                      data-cursor="pointer"
                      className="flex items-center gap-2 text-xs font-mono tracking-wider text-accent-violet/70 hover:text-accent-violet transition-colors"
                    >
                      <ExternalLink size={14} />
                      EXPLORE MEMORIAL →
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Future Project */}
          <motion.div
            className="glass-card rounded-2xl p-6 md:p-10 text-center cursor-pointer group"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.6 }}
            onClick={() => setFutureRevealed(true)}
            data-cursor="pointer"
          >
            <Lock
              size={24}
              className="mx-auto mb-4 text-accent/30 group-hover:text-accent/60 transition-colors"
            />
            <h3 className="text-xl font-mono tracking-wider text-text-secondary/60 mb-2">
              NEXT BUILD
            </h3>
            <p className="text-sm font-mono text-accent/30 mb-4">STATUS: LOADING...</p>

            <AnimatePresence>
              {futureRevealed ? (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-text-secondary text-sm"
                >
                  The next project hasn't been revealed yet. Stay tuned.
                </motion.p>
              ) : (
                <p className="text-text-secondary/40 text-xs font-mono">
                  Something new is being built. Click to check.
                </p>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
