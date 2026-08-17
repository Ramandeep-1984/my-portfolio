import { motion } from "framer-motion";
import { useInView } from "./useInView";
import { stats } from "../data/portfolio";

export default function Stats() {
  const [ref, inView] = useInView(0.3);

  return (
    <section className="relative py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4" ref={ref}>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="glass-card rounded-xl p-6 text-center group"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="text-3xl md:text-4xl font-bold text-accent font-mono glow-text mb-2">
                {stat.value}
                <span className="text-accent/60">{stat.suffix}</span>
              </div>
              <div className="text-[10px] font-mono tracking-[0.2em] text-text-secondary/60 uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
