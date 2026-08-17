import { motion } from "framer-motion";
import { Zap, Trophy, Clock, Users } from "lucide-react";
import { useInView } from "./useInView";

const hackathonHighlights = [
  { icon: <Zap size={20} />, value: "5–6", label: "Hackathons" },
  { icon: <Trophy size={20} />, value: "2–3", label: "Wins" },
  { icon: <Clock size={20} />, value: "24-48h", label: "Build Sprints" },
  { icon: <Users size={20} />, value: "Team", label: "Collaboration" },
];

const placeholderEvents = [
  { id: 1, label: "Hackathon 1", status: "PARTICIPATED", detail: "Details to be added" },
  { id: 2, label: "Hackathon 2", status: "WON", detail: "Details to be added" },
  { id: 3, label: "Hackathon 3", status: "PARTICIPATED", detail: "Details to be added" },
  { id: 4, label: "Hackathon 4", status: "WON", detail: "Details to be added" },
  { id: 5, label: "Hackathon 5", status: "PARTICIPATED", detail: "Details to be added" },
];

export default function Hackathons() {
  const [ref, inView] = useInView(0.1);

  return (
    <section id="hackathons" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-4" ref={ref}>
        <motion.div
          className="flex items-center gap-3 mb-4"
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
        >
          <span className="h-[1px] w-8 bg-accent/40" />
          <span className="text-[10px] font-mono tracking-[0.3em] text-accent/60">
            04 // HACKATHONS
          </span>
        </motion.div>

        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
        >
          BUILT <span className="text-gradient">UNDER PRESSURE</span>
        </motion.h2>

        <motion.p
          className="text-text-secondary mb-12 text-sm md:text-base italic"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          Where ideas meet deadlines.
        </motion.p>

        {/* Highlights */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
        >
          {hackathonHighlights.map((h, i) => (
            <div key={i} className="glass-card rounded-xl p-5 text-center">
              <span className="text-accent/60 flex justify-center mb-2">{h.icon}</span>
              <div className="text-2xl font-bold font-mono text-accent mb-1">{h.value}</div>
              <div className="text-[10px] font-mono tracking-[0.2em] text-text-secondary/50 uppercase">
                {h.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Description */}
        <motion.p
          className="text-text-secondary leading-relaxed mb-12 max-w-2xl"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
        >
          Hackathons have given me an environment to turn ideas into prototypes
          quickly, collaborate under pressure, solve problems creatively, and
          present working solutions.
        </motion.p>

        {/* Hackathon Timeline */}
        <div className="relative">
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-[1px] bg-gradient-to-b from-accent/30 via-accent/15 to-transparent" />

          <div className="space-y-6">
            {placeholderEvents.map((event, i) => (
              <motion.div
                key={event.id}
                className="relative pl-16 md:pl-20"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div className="absolute left-4 md:left-6 top-2 w-4 h-4 rounded-full border border-accent/30 bg-bg-primary flex items-center justify-center">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      event.status === "WON" ? "bg-accent" : "bg-accent/30"
                    }`}
                    style={
                      event.status === "WON"
                        ? { boxShadow: "0 0 8px #00e5ff" }
                        : {}
                    }
                  />
                </div>

                <div className="glass-card rounded-lg p-4 group hover:border-accent/20 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-sm font-mono text-text-primary">{event.label}</h3>
                    <span
                      className={`text-[9px] font-mono tracking-wider px-2 py-0.5 rounded-full ${
                        event.status === "WON"
                          ? "bg-accent/15 text-accent border border-accent/20"
                          : "bg-bg-tertiary text-text-secondary/50"
                      }`}
                    >
                      {event.status}
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary/40 font-mono">{event.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.p
          className="text-xs font-mono text-text-secondary/30 mt-8 pl-16 md:pl-20"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
        >
          * Exact hackathon names and details will be updated
        </motion.p>
      </div>
    </section>
  );
}
