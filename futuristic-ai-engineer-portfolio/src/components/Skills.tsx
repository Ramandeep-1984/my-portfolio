import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code, Brain, Globe, Database, Wrench } from "lucide-react";
import { useInView } from "./useInView";
import { skillCategories } from "../data/portfolio";

const iconMap: Record<string, React.ReactNode> = {
  code: <Code size={20} />,
  brain: <Brain size={20} />,
  globe: <Globe size={20} />,
  database: <Database size={20} />,
  wrench: <Wrench size={20} />,
};

export default function Skills() {
  const [ref, inView] = useInView(0.15);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-4" ref={ref}>
        <motion.div
          className="flex items-center gap-3 mb-4"
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
        >
          <span className="h-[1px] w-8 bg-accent/40" />
          <span className="text-[10px] font-mono tracking-[0.3em] text-accent/60">02 // SKILLS</span>
        </motion.div>

        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
        >
          SKILL <span className="text-gradient">MATRIX</span>
        </motion.h2>

        <motion.p
          className="text-text-secondary mb-12 text-sm font-mono"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          {">"} SELECT A CATEGORY TO EXPLORE
        </motion.p>

        {/* Category Buttons */}
        <motion.div
          className="flex flex-wrap gap-3 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
        >
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() =>
                setActiveCategory(activeCategory === cat.id ? null : cat.id)
              }
              data-cursor="pointer"
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-mono text-xs tracking-[0.15em] transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-accent/15 border border-accent/40 text-accent glow-text"
                  : activeCategory
                  ? "glass-card text-text-secondary/40 hover:text-text-secondary"
                  : "glass-card text-text-secondary hover:text-accent hover:border-accent/20"
              }`}
            >
              <span className={activeCategory === cat.id ? "text-accent" : "text-text-secondary/50"}>
                {iconMap[cat.icon]}
              </span>
              {cat.title}
            </button>
          ))}
        </motion.div>

        {/* Skills Display */}
        <AnimatePresence mode="wait">
          {activeCategory ? (
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="glass-card rounded-xl p-6 md:p-8"
            >
              {skillCategories
                .filter((c) => c.id === activeCategory)
                .map((cat) => (
                  <div key={cat.id}>
                    <div className="flex items-center gap-3 mb-6">
                      <span className="text-accent">{iconMap[cat.icon]}</span>
                      <h3 className="text-lg font-mono tracking-wider text-accent">
                        {cat.title}
                      </h3>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {cat.skills.map((skill, i) => (
                        <motion.div
                          key={skill}
                          initial={{ opacity: 0, scale: 0.9, y: 10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          transition={{ delay: i * 0.08 }}
                          className="group relative glass-card rounded-lg p-4 text-center hover:border-accent/30 transition-all duration-300"
                        >
                          <div className="text-sm font-medium text-text-primary mb-2">
                            {skill}
                          </div>
                          {/* Decorative bar */}
                          <div className="h-[2px] w-8 mx-auto bg-accent/20 rounded-full group-hover:w-12 group-hover:bg-accent/40 transition-all duration-300" />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
            </motion.div>
          ) : (
            <motion.div
              key="all"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {skillCategories.map((cat, ci) => (
                <motion.div
                  key={cat.id}
                  className="glass-card rounded-xl p-5 hover:border-accent/20 transition-all duration-300 cursor-pointer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + ci * 0.1 }}
                  onClick={() => setActiveCategory(cat.id)}
                  data-cursor="pointer"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-accent/60">{iconMap[cat.icon]}</span>
                    <h3 className="text-sm font-mono tracking-wider text-text-secondary">
                      {cat.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs px-2 py-1 rounded bg-bg-tertiary/50 text-text-secondary/70 font-mono"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
