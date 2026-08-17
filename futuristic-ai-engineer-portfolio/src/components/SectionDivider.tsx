import { motion } from "framer-motion";
import { useInView } from "./useInView";

export default function SectionDivider() {
  const [ref, inView] = useInView(0.5);

  return (
    <div ref={ref} className="flex items-center justify-center py-8">
      <motion.div
        className="flex items-center gap-4"
        initial={{ opacity: 0, scaleX: 0 }}
        animate={inView ? { opacity: 1, scaleX: 1 } : {}}
        transition={{ duration: 0.8 }}
      >
        <span className="h-[1px] w-16 md:w-24 bg-gradient-to-r from-transparent to-accent/20" />
        <span
          className="w-1.5 h-1.5 rounded-full bg-accent/30"
          style={{ boxShadow: "0 0 6px #00e5ff30" }}
        />
        <span className="h-[1px] w-16 md:w-24 bg-gradient-to-l from-transparent to-accent/20" />
      </motion.div>
    </div>
  );
}
