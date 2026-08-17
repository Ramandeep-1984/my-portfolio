import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, ExternalLink, Send, Check } from "lucide-react";
import { useInView } from "./useInView";
import { personalInfo } from "../data/portfolio";

export default function Contact() {
  const [ref, inView] = useInView(0.1);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to an API
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-4" ref={ref}>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <span className="text-[10px] font-mono tracking-[0.3em] text-accent/60 block mb-4">
            10 // CONTACT
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            LET'S BUILD{" "}
            <span className="text-gradient">SOMETHING.</span>
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto">
            Have an idea, project, internship opportunity, hackathon concept, or
            simply want to talk technology?
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left - Links */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            {/* Email */}
            <a
              href={`mailto:${personalInfo.email}`}
              data-cursor="pointer"
              className="glass-card rounded-xl p-6 flex items-center gap-4 group hover:border-accent/30 transition-all duration-300 block"
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                <Mail size={20} className="text-accent" />
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-wider text-text-secondary/50 block">
                  EMAIL
                </span>
                <span className="text-sm text-text-primary group-hover:text-accent transition-colors">
                  {personalInfo.email}
                </span>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="pointer"
              className="glass-card rounded-xl p-6 flex items-center gap-4 group hover:border-accent/30 transition-all duration-300 block"
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                <ExternalLink size={20} className="text-accent" />
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-wider text-text-secondary/50 block">
                  LINKEDIN
                </span>
                <span className="text-sm text-text-primary group-hover:text-accent transition-colors">
                  linkedin.com/in/raman1984
                </span>
              </div>
            </a>

            {/* GitHub */}
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="pointer"
              className="glass-card rounded-xl p-6 flex items-center gap-4 group hover:border-accent/30 transition-all duration-300 block"
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" className="text-accent">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-wider text-text-secondary/50 block">
                  GITHUB
                </span>
                <span className="text-sm text-text-primary group-hover:text-accent transition-colors">
                  github.com/Ramandeep-1984
                </span>
              </div>
            </a>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="glass-card rounded-2xl p-12 text-center h-full flex flex-col items-center justify-center"
                >
                  <div
                    className="w-16 h-16 rounded-full bg-accent/15 flex items-center justify-center mb-6"
                    style={{ boxShadow: "0 0 30px #00e5ff20" }}
                  >
                    <Check size={28} className="text-accent" />
                  </div>
                  <h3 className="text-lg font-mono text-accent tracking-wider glow-text mb-2">
                    MESSAGE TRANSMITTED ✓
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Thank you! I'll get back to you soon.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="glass-card rounded-2xl p-6 md:p-8 space-y-5"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div>
                    <label className="text-[10px] font-mono tracking-[0.2em] text-text-secondary/50 block mb-2">
                      NAME
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full bg-bg-primary/50 border border-text-secondary/10 rounded-lg px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-accent/40 transition-colors font-mono"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono tracking-[0.2em] text-text-secondary/50 block mb-2">
                      EMAIL
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full bg-bg-primary/50 border border-text-secondary/10 rounded-lg px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-accent/40 transition-colors font-mono"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono tracking-[0.2em] text-text-secondary/50 block mb-2">
                      MESSAGE
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full bg-bg-primary/50 border border-text-secondary/10 rounded-lg px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-accent/40 transition-colors resize-none font-mono"
                      placeholder="Your message..."
                    />
                  </div>
                  <button
                    type="submit"
                    data-cursor="pointer"
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 glow-border rounded-lg font-mono text-xs tracking-[0.2em] text-accent hover:bg-accent/10 transition-all duration-300"
                  >
                    SEND MESSAGE
                    <Send size={14} />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
