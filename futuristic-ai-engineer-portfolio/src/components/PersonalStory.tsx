import { motion } from "framer-motion";
import { useInView } from "./useInView";

const transitionWords = ["HISTORY", "MEMORY", "TECHNOLOGY", "DIGITAL LEGACY"];

export default function PersonalStory() {
  const [ref, inView] = useInView(0.2);

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-violet/[0.02] to-transparent" />

      <div className="max-w-5xl mx-auto px-4" ref={ref}>
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[10px] font-mono tracking-[0.3em] text-accent-violet/60 block mb-4">
            WHERE TECHNOLOGY MEETS PURPOSE
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
            <span className="text-text-primary">TECHNOLOGY</span>{" "}
            <span className="text-gradient">WITH MEANING</span>
          </h2>
        </motion.div>

        <motion.div
          className="glass-card rounded-2xl p-8 md:p-12 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <p className="text-text-secondary leading-relaxed mb-6 text-base md:text-lg">
            One of my most meaningful projects goes beyond code.
          </p>
          <p className="text-text-secondary leading-relaxed mb-6">
            Coming from Chandoosa, Baramulla, I created a digital memorial to preserve
            the memory and history of villagers who were martyred during the events of 1947.
          </p>
          <p className="text-text-secondary leading-relaxed mb-10">
            The project became an example of how technology can preserve stories, connect
            generations, and give important memories a permanent digital presence.
          </p>

          {/* Transition Flow */}
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
            {transitionWords.map((word, i) => (
              <motion.div
                key={word}
                className="flex items-center gap-3 md:gap-4"
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.15 }}
              >
                <span
                  className={`text-xs md:text-sm font-mono tracking-[0.15em] ${
                    i === transitionWords.length - 1
                      ? "text-accent glow-text font-bold"
                      : "text-text-secondary/60"
                  }`}
                >
                  {word}
                </span>
                {i < transitionWords.length - 1 && (
                  <span className="text-accent/30">→</span>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
