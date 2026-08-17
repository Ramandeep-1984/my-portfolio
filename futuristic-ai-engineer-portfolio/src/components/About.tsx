import { motion } from "framer-motion";
import { useInView } from "./useInView";
import { timeline, PROFILE_IMG } from "../data/portfolio";

export default function About() {
  const [ref, inView] = useInView(0.1);

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-4" ref={ref}>
        {/* Section Label */}
        <motion.div
          className="flex items-center gap-3 mb-4"
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="h-[1px] w-8 bg-accent/40" />
          <span className="text-[10px] font-mono tracking-[0.3em] text-accent/60">01 // ABOUT</span>
        </motion.div>

        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          ABOUT THE HUMAN{" "}
          <span className="text-gradient">BEHIND THE CODE</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* Left — Image + Text */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Profile Card */}
            <div className="glass-card rounded-2xl p-5 flex items-center gap-5">
              <div className="relative flex-shrink-0">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border border-accent/15 group">
                  <img
                    src={PROFILE_IMG}
                    alt="Ramandeep Singh"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                {/* Online dot */}
                <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-bg-primary flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" style={{ boxShadow: "0 0 6px #4ade80" }} />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-text-primary">Ramandeep Singh</h3>
                <p className="text-xs font-mono text-accent/70 tracking-wider mt-0.5">AI/ML ENGINEER IN THE MAKING</p>
                <p className="text-xs text-text-secondary/50 mt-1">B.Tech CSE — AI/ML • LPU</p>
              </div>
            </div>

            {/* Text */}
            <div className="space-y-5">
              <p className="text-text-secondary leading-relaxed">
                I'm Ramandeep Singh, a B.Tech Computer Science & Engineering student
                specializing in Artificial Intelligence & Machine Learning at Lovely
                Professional University.
              </p>
              <p className="text-text-secondary leading-relaxed">
                I'm currently in my second year, building strong foundations in
                programming, data structures, AI/ML, databases, software development,
                and modern technologies.
              </p>
              <p className="text-text-secondary leading-relaxed">
                I learn primarily by building. From hackathon projects to personal
                experiments and meaningful digital projects, I enjoy turning ideas into
                working technology.
              </p>
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "UNIVERSITY", value: "LPU" },
                { label: "DEGREE", value: "B.Tech CSE" },
                { label: "SPECIALIZATION", value: "AI/ML" },
                { label: "YEAR", value: "2nd Year" },
              ].map((item, i) => (
                <div key={i} className="glass-card rounded-lg p-3">
                  <span className="text-[9px] font-mono tracking-[0.2em] text-accent/50 block mb-1">
                    {item.label}
                  </span>
                  <span className="text-sm font-medium text-text-primary">{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Timeline */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="absolute left-6 top-0 bottom-0 w-[1px] bg-gradient-to-b from-accent/40 via-accent/20 to-transparent" />

            <div className="space-y-12">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  className="relative pl-16"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.2 }}
                >
                  {/* Node */}
                  <div className="absolute left-4 top-1 w-4 h-4 rounded-full border-2 border-accent/50 bg-bg-primary">
                    <div
                      className="absolute inset-1 rounded-full bg-accent/60"
                      style={{ boxShadow: "0 0 10px #00e5ff40" }}
                    />
                  </div>

                  <span className="text-accent font-mono text-sm tracking-wider font-bold">
                    {item.year}
                  </span>
                  <h3 className="text-text-primary font-semibold mt-1">{item.title}</h3>
                  <p className="text-text-secondary text-sm mt-1">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
