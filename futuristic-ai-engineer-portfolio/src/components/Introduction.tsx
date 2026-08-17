import { motion } from "framer-motion";
import { useInView } from "./useInView";

export default function Introduction() {
  const [ref, inView] = useInView(0.3);

  return (
    <section className="relative py-32 md:py-40 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 text-center" ref={ref}>
        <motion.h2
          className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-text-primary/90"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          I DON'T JUST WANT TO LEARN TECHNOLOGY.
        </motion.h2>

        <motion.h2
          className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-gradient leading-tight mb-10"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          I WANT TO BUILD WITH IT.
        </motion.h2>

        <motion.p
          className="text-text-secondary text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          Technology becomes meaningful when it solves problems, preserves ideas,
          connects people, or creates something useful.
        </motion.p>

        {/* Decorative line */}
        <motion.div
          className="mt-16 flex items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.2 }}
        >
          <span className="h-[1px] w-16 bg-accent/20" />
          <span className="w-2 h-2 rounded-full bg-accent/40" />
          <span className="h-[1px] w-16 bg-accent/20" />
        </motion.div>
      </div>
    </section>
  );
}
