import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { useInView } from "./useInView";

const placeholderCerts = [
  { id: 1, name: "Certificate 1", issuer: "To be added", date: "—" },
  { id: 2, name: "Certificate 2", issuer: "To be added", date: "—" },
  { id: 3, name: "Certificate 3", issuer: "To be added", date: "—" },
];

export default function Certifications() {
  const [ref, inView] = useInView(0.2);

  return (
    <section className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-4" ref={ref}>
        <motion.div
          className="flex items-center gap-3 mb-4"
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
        >
          <span className="h-[1px] w-8 bg-accent/40" />
          <span className="text-[10px] font-mono tracking-[0.3em] text-accent/60">
            05 // CERTIFICATIONS
          </span>
        </motion.div>

        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
        >
          CONTINUOUSLY <span className="text-gradient">LEARNING</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-4">
          {placeholderCerts.map((cert, i) => (
            <motion.div
              key={cert.id}
              className="glass-card rounded-xl p-6 group hover:border-accent/25 transition-all duration-500"
              initial={{ opacity: 0, y: 20, rotateY: -5 }}
              animate={inView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.15 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <Award size={24} className="text-accent/30 mb-4 group-hover:text-accent/60 transition-colors" />
              <h3 className="text-sm font-mono text-text-primary mb-1">{cert.name}</h3>
              <p className="text-xs text-text-secondary/40 font-mono mb-3">{cert.issuer}</p>
              <p className="text-[10px] text-text-secondary/30 font-mono">{cert.date}</p>
              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-[10px] font-mono tracking-wider text-accent/50">
                  VERIFY →
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-xs font-mono text-text-secondary/30 mt-6 text-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          * Certificates will be updated as they are earned
        </motion.p>
      </div>
    </section>
  );
}
