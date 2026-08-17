import { motion } from "framer-motion";
import { useInView } from "./useInView";
import { beyondCode } from "../data/portfolio";

export default function BeyondCode() {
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
            09 // BEYOND CODE
          </span>
        </motion.div>

        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
        >
          BEYOND THE <span className="text-gradient">TERMINAL</span>
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {beyondCode.map((item, i) => (
            <motion.div
              key={item.title}
              className="glass-card rounded-xl p-6 text-center group hover:border-accent/20 transition-all duration-300"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
            >
              <span className="text-3xl mb-3 block group-hover:scale-110 transition-transform duration-300">
                {item.emoji}
              </span>
              <span className="text-sm text-text-secondary font-mono tracking-wider">
                {item.title}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
