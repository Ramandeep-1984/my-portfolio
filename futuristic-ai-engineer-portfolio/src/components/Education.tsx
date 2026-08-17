import { motion } from "framer-motion";
import { useInView } from "./useInView";
import { timeline } from "../data/portfolio";

export default function Education() {
  const [ref, inView] = useInView(0.2);

  return (
    <section className="relative py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-4" ref={ref}>
        <motion.div
          className="flex items-center gap-3 mb-4"
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
        >
          <span className="h-[1px] w-8 bg-accent/40" />
          <span className="text-[10px] font-mono tracking-[0.3em] text-accent/60">
            06 // EDUCATION
          </span>
        </motion.div>

        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-bold mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
        >
          ACADEMIC <span className="text-gradient">JOURNEY</span>
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* Glowing line */}
          <motion.div
            className="absolute left-[23px] top-0 bottom-0 w-[2px]"
            style={{
              background:
                "linear-gradient(to bottom, #00e5ff60, #7c3aed40, transparent)",
              transformOrigin: "top",
            }}
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
          />

          <div className="space-y-16">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                className="relative pl-16"
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.25 }}
              >
                {/* Node */}
                <div className="absolute left-3 top-0">
                  <div className="w-10 h-10 rounded-full border-2 border-accent/30 bg-bg-primary flex items-center justify-center">
                    <div
                      className="w-4 h-4 rounded-full bg-accent/50"
                      style={{ boxShadow: "0 0 15px #00e5ff40" }}
                    />
                  </div>
                </div>

                <div className="glass-card rounded-xl p-6">
                  <span className="text-accent font-mono text-2xl font-bold glow-text">
                    {item.year}
                  </span>
                  <h3 className="text-lg font-semibold text-text-primary mt-2">
                    {item.title}
                  </h3>
                  <p className="text-text-secondary text-sm mt-1">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
