import { motion } from "framer-motion";
import { useInView } from "./useInView";
import { currentlyLearning } from "../data/portfolio";

const statusColors: Record<string, string> = {
  "LEARNING": "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
  "EXPLORING": "text-purple-400 bg-purple-400/10 border-purple-400/20",
  "BUILDING WITH": "text-accent bg-accent/10 border-accent/20",
};

export default function CurrentlyLearning() {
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
            07 // CURRENT PROCESS
          </span>
        </motion.div>

        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
        >
          CURRENT <span className="text-gradient">PROCESS</span>
        </motion.h2>

        <div className="space-y-4">
          {currentlyLearning.map((item, i) => (
            <motion.div
              key={item.name}
              className="glass-card rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6"
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
            >
              <span className="text-sm font-mono text-text-primary tracking-wider flex-1">
                {item.name}
              </span>
              <span
                className={`text-[10px] font-mono tracking-[0.15em] px-3 py-1 rounded-full border w-fit ${
                  statusColors[item.status] || "text-accent bg-accent/10 border-accent/20"
                }`}
              >
                {item.status}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
