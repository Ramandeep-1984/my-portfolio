import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Konami code: up up down down left right left right b a
const KONAMI = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
  "KeyB", "KeyA",
];

export default function EasterEgg() {
  const [show, setShow] = useState(false);
  const [sequence, setSequence] = useState<string[]>([]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const newSeq = [...sequence, e.code].slice(-KONAMI.length);
      setSequence(newSeq);

      if (newSeq.length === KONAMI.length && newSeq.every((k, i) => k === KONAMI[i])) {
        setShow(true);
        setSequence([]);
        setTimeout(() => setShow(false), 3000);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sequence]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[300] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-bg-primary/90 backdrop-blur-md" />
          <motion.div
            className="relative text-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
          >
            <div
              className="text-accent text-xl font-mono tracking-[0.3em] mb-4 glow-text"
            >
              ACCESS GRANTED
            </div>
            <div className="text-text-primary text-lg font-mono">
              WELCOME, DEVELOPER.
            </div>
            <div className="mt-4 text-text-secondary/40 text-xs font-mono">
              You found the easter egg 🥚
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
