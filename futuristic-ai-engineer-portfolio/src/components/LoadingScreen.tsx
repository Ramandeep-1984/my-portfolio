import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const loadingSteps = [
  "Loading identity...",
  "Loading projects...",
  "Loading skills...",
  "Loading experience...",
  "SYSTEM READY",
];

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(-1);
  const [showInit, setShowInit] = useState(true);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setShowInit(false);
      setCurrentStep(0);
    }, 800);

    return () => clearTimeout(timer1);
  }, []);

  useEffect(() => {
    if (currentStep < 0) return;
    if (currentStep >= loadingSteps.length) {
      setTimeout(() => setDone(true), 400);
      setTimeout(() => onComplete(), 900);
      return;
    }

    const delay = currentStep === loadingSteps.length - 1 ? 500 : 350;
    const timer = setTimeout(() => {
      setCurrentStep((s) => s + 1);
      setProgress(((currentStep + 1) / loadingSteps.length) * 100);
    }, delay);

    return () => clearTimeout(timer);
  }, [currentStep, onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[10000] flex items-center justify-center"
          style={{ background: "#0a0a0f" }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {/* Grid bg */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,229,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.3) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          <div className="relative text-center px-6">
            {/* Glowing orb */}
            <motion.div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full"
              style={{
                background: "radial-gradient(circle, #00e5ff10 0%, transparent 70%)",
              }}
              animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />

            <AnimatePresence mode="wait">
              {showInit ? (
                <motion.div
                  key="init"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <h1
                    className="text-lg md:text-xl tracking-[0.3em] text-accent font-mono font-medium"
                    style={{ textShadow: "0 0 20px #00e5ff60" }}
                  >
                    INITIALIZING RAMANDEEP.OS
                  </h1>
                </motion.div>
              ) : (
                <motion.div
                  key="steps"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="space-y-2 mb-8 font-mono text-sm">
                    {loadingSteps.map((step, i) => (
                      <motion.div
                        key={step}
                        initial={{ opacity: 0, x: -20 }}
                        animate={
                          i <= currentStep
                            ? { opacity: 1, x: 0 }
                            : { opacity: 0, x: -20 }
                        }
                        transition={{ duration: 0.3 }}
                        className={`${
                          step === "SYSTEM READY"
                            ? "text-accent font-bold mt-4 glow-text"
                            : "text-text-secondary"
                        }`}
                      >
                        {i < currentStep && step !== "SYSTEM READY" && (
                          <span className="text-green-400 mr-2">✓</span>
                        )}
                        {i === currentStep && step !== "SYSTEM READY" && (
                          <span className="text-accent mr-2 animate-pulse">▸</span>
                        )}
                        {step}
                      </motion.div>
                    ))}
                  </div>

                  {/* Progress bar */}
                  <div className="w-64 mx-auto h-[2px] bg-bg-tertiary rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{
                        background: "linear-gradient(90deg, #00e5ff, #7c3aed)",
                        boxShadow: "0 0 10px #00e5ff60",
                      }}
                      initial={{ width: "0%" }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Click to skip */}
          <motion.button
            className="absolute bottom-8 text-text-secondary/40 text-xs font-mono tracking-wider hover:text-accent/60 transition-colors"
            onClick={onComplete}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            PRESS TO SKIP
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
