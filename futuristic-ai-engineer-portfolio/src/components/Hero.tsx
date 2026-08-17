import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import ParticleField from "./ParticleField";
import { personalInfo, rotatingTexts, PROFILE_IMG } from "../data/portfolio";

export default function Hero() {
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((i) => (i + 1) % rotatingTexts.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ParticleField />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 z-[1] opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,229,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.5) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-[2] bg-gradient-to-b from-bg-primary/30 via-transparent to-bg-primary" />
      <div className="absolute inset-0 z-[2] bg-gradient-to-r from-bg-primary/50 via-transparent to-bg-primary/50" />

      {/* Content — two column on desktop */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-12 lg:gap-16 py-24 lg:py-0">

        {/* Left — Text */}
        <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="mb-4 flex items-center justify-center lg:justify-start gap-3">
              <span className="h-[1px] w-8 bg-accent/50" />
              <span className="text-xs font-mono tracking-[0.3em] text-accent/80">
                DIGITAL INTELLIGENCE INTERFACE
              </span>
              <span className="h-[1px] w-8 bg-accent/50 hidden lg:block" />
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4">
              <span className="block text-gradient">RAMANDEEP</span>
              <span className="block text-text-primary">SINGH</span>
            </h1>

            <motion.p
              className="text-sm md:text-base tracking-[0.25em] text-accent font-mono mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              AI/ML ENGINEER IN THE MAKING
            </motion.p>

            <motion.p
              className="text-text-secondary text-sm md:text-base max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {personalInfo.tagline}
            </motion.p>

            {/* Rotating Text */}
            <motion.div
              className="h-8 mb-10 overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <motion.div
                key={textIndex}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="text-lg md:text-xl font-mono text-accent/70 tracking-[0.2em]"
              >
                {"< "}{rotatingTexts[textIndex]}{" />"}
              </motion.div>
            </motion.div>

            {/* Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              <button
                onClick={() => scrollTo("projects")}
                data-cursor="pointer"
                className="group relative px-8 py-3 glow-border rounded-full font-mono text-xs tracking-[0.2em] text-accent hover:bg-accent/10 transition-all duration-300"
              >
                <span className="relative z-10 flex items-center gap-2 justify-center">
                  EXPLORE MY WORK
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <button
                onClick={() => scrollTo("contact")}
                data-cursor="pointer"
                className="group relative px-8 py-3 border border-text-secondary/20 rounded-full font-mono text-xs tracking-[0.2em] text-text-secondary hover:text-accent hover:border-accent/30 transition-all duration-300"
              >
                <span className="relative z-10 flex items-center gap-2 justify-center">
                  LET'S CONNECT
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Right — Profile Image with AI Core */}
        <motion.div
          className="relative flex-shrink-0 order-1 lg:order-2"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
        >
          {/* Outermost ring */}
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] md:w-[400px] md:h-[400px] rounded-full border border-accent/[0.07]"
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          >
            {/* Dot on ring */}
            <div
              className="absolute w-2 h-2 rounded-full bg-accent/60 top-0 left-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ boxShadow: "0 0 10px #00e5ff60" }}
            />
          </motion.div>

          {/* Middle ring */}
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] sm:w-[310px] sm:h-[310px] md:w-[370px] md:h-[370px] rounded-full border border-accent-violet/[0.08]"
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            <div
              className="absolute w-1.5 h-1.5 rounded-full bg-accent-violet/60 bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2"
              style={{ boxShadow: "0 0 8px #7c3aed60" }}
            />
          </motion.div>

          {/* Inner ring */}
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] md:w-[340px] md:h-[340px] rounded-full border border-accent/10"
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          >
            <div
              className="absolute w-1.5 h-1.5 rounded-full bg-accent/50 top-1/2 right-0 translate-x-1/2 -translate-y-1/2"
              style={{ boxShadow: "0 0 8px #00e5ff50" }}
            />
          </motion.div>

          {/* Glow behind image */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] sm:w-[230px] sm:h-[230px] md:w-[280px] md:h-[280px] rounded-full"
            style={{
              background: "radial-gradient(circle, #00e5ff08 0%, #7c3aed06 40%, transparent 70%)",
            }}
          />

          {/* Profile Image */}
          <div className="relative w-[200px] h-[200px] sm:w-[230px] sm:h-[230px] md:w-[280px] md:h-[280px] rounded-full overflow-hidden border-2 border-accent/20 group">
            <img
              src={PROFILE_IMG}
              alt="Ramandeep Singh — AI/ML Engineer"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              loading="eager"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/40 via-transparent to-transparent opacity-60" />
            {/* Subtle scan line effect */}
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.04]"
              style={{
                backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,229,255,0.3) 2px, rgba(0,229,255,0.3) 3px)",
              }}
            />
          </div>

          {/* Corner accents around the image */}
          <div className="absolute -top-3 -left-3 w-6 h-6 border-t border-l border-accent/30 rounded-tl-lg" />
          <div className="absolute -top-3 -right-3 w-6 h-6 border-t border-r border-accent/30 rounded-tr-lg" />
          <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b border-l border-accent/30 rounded-bl-lg" />
          <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b border-r border-accent/30 rounded-br-lg" />

          {/* Label under image */}
          <motion.div
            className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
          >
            <span className="text-[9px] font-mono tracking-[0.25em] text-text-secondary/30 flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-accent/40" style={{ boxShadow: "0 0 4px #00e5ff40" }} />
              AI CORE ACTIVE
              <span className="w-1 h-1 rounded-full bg-accent/40" style={{ boxShadow: "0 0 4px #00e5ff40" }} />
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* System Status Panel */}
      <motion.div
        className="absolute bottom-24 right-4 md:right-8 z-10 hidden lg:block"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        <div className="glass-card rounded-lg p-4 text-xs font-mono space-y-3 w-52">
          <div className="flex items-center gap-2 text-accent">
            <span className="text-[10px] tracking-[0.2em]">SYSTEM STATUS</span>
            <span className="flex items-center gap-1 ml-auto">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-400 text-[10px]">ONLINE</span>
            </span>
          </div>
          <div className="h-[1px] bg-accent/10" />
          <div>
            <span className="text-text-secondary/60 text-[10px] tracking-wider">CURRENTLY</span>
            <p className="text-text-secondary text-[11px] mt-0.5">Learning • Building • Experimenting</p>
          </div>
          <div>
            <span className="text-text-secondary/60 text-[10px] tracking-wider">FOCUS</span>
            <p className="text-text-secondary text-[11px] mt-0.5">
              Artificial Intelligence<br />
              Machine Learning<br />
              Software Development
            </p>
          </div>
          <div>
            <span className="text-text-secondary/60 text-[10px] tracking-wider">LOCATION</span>
            <p className="text-text-secondary text-[11px] mt-0.5">India</p>
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-[10px] font-mono tracking-[0.3em] text-text-secondary/40">
          SCROLL TO EXPLORE
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={16} className="text-accent/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
