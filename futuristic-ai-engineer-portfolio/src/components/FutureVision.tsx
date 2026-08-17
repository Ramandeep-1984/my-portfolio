import { motion } from "framer-motion";
import { useInView } from "./useInView";

const roadmapSteps = ["LEARN", "BUILD", "COMPETE", "COLLABORATE", "INNOVATE"];

export default function FutureVision() {
  const [ref, inView] = useInView(0.2);

  return (
    <section id="journey" className="relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 text-center" ref={ref}>
        <motion.div
          className="flex items-center justify-center gap-3 mb-4"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
        >
          <span className="h-[1px] w-8 bg-accent/40" />
          <span className="text-[10px] font-mono tracking-[0.3em] text-accent/60">
            08 // VISION
          </span>
          <span className="h-[1px] w-8 bg-accent/40" />
        </motion.div>

        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
        >
          THE ROAD <span className="text-gradient">AHEAD</span>
        </motion.h2>

        {/* Large quote */}
        <motion.blockquote
          className="text-2xl md:text-3xl lg:text-4xl font-bold mb-8 text-text-primary/80 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          "Learn. Build. Fail. Improve.{" "}
          <span className="text-gradient">Repeat.</span>"
        </motion.blockquote>

        <motion.p
          className="text-text-secondary leading-relaxed mb-16 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          My goal is to grow into a strong AI/ML and software engineering
          professional capable of turning complex problems into practical and
          intelligent solutions.
        </motion.p>

        {/* Roadmap */}
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
          {roadmapSteps.map((step, i) => (
            <motion.div
              key={step}
              className="flex items-center gap-3 md:gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + i * 0.12 }}
            >
              <span
                className={`text-xs md:text-sm font-mono tracking-[0.15em] px-4 py-2 rounded-lg border transition-all duration-300 ${
                  i === roadmapSteps.length - 1
                    ? "border-accent/40 text-accent bg-accent/10 glow-text"
                    : "border-text-secondary/10 text-text-secondary/60 hover:border-accent/20 hover:text-text-secondary"
                }`}
              >
                {step}
              </span>
              {i < roadmapSteps.length - 1 && (
                <span className="text-accent/20 text-lg">→</span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
