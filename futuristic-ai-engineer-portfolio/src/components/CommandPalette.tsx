import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { navLinks, personalInfo } from "../data/portfolio";

const commands = [
  ...navLinks.map((l) => ({
    id: l.id,
    label: l.label,
    action: () => {
      document.getElementById(l.id)?.scrollIntoView({ behavior: "smooth" });
    },
  })),
  {
    id: "github",
    label: "GITHUB",
    action: () => window.open(personalInfo.github, "_blank"),
  },
  {
    id: "linkedin",
    label: "LINKEDIN",
    action: () => window.open(personalInfo.linkedin, "_blank"),
  },
  {
    id: "email",
    label: "EMAIL",
    action: () => window.open(`mailto:${personalInfo.email}`, "_blank"),
  },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((o) => !o);
        setQuery("");
        setSelectedIndex(0);
      }
      if (e.key === "Escape") setOpen(false);
    },
    []
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const executeCommand = (cmd: (typeof commands)[0]) => {
    cmd.action();
    setOpen(false);
    setQuery("");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-start justify-center pt-[20vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-bg-primary/80 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />

          <motion.div
            className="relative w-[90vw] max-w-lg glass rounded-xl overflow-hidden border border-accent/20"
            initial={{ y: -20, scale: 0.95 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: -20, scale: 0.95 }}
          >
            {/* Search */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-accent/10">
              <Search size={16} className="text-accent/50" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown")
                    setSelectedIndex((i) => Math.min(i + 1, filtered.length - 1));
                  if (e.key === "ArrowUp")
                    setSelectedIndex((i) => Math.max(i - 1, 0));
                  if (e.key === "Enter" && filtered[selectedIndex]) {
                    executeCommand(filtered[selectedIndex]);
                  }
                }}
                placeholder="Navigate..."
                className="flex-1 bg-transparent text-sm text-text-primary outline-none font-mono"
                autoFocus
              />
              <span className="text-[9px] font-mono text-text-secondary/30 px-1.5 py-0.5 border border-text-secondary/10 rounded">
                ESC
              </span>
            </div>

            {/* Results */}
            <div className="max-h-64 overflow-y-auto py-2">
              {filtered.map((cmd, i) => (
                <button
                  key={cmd.id}
                  onClick={() => executeCommand(cmd)}
                  data-cursor="pointer"
                  className={`w-full text-left px-4 py-2.5 text-sm font-mono tracking-wider transition-colors ${
                    i === selectedIndex
                      ? "bg-accent/10 text-accent"
                      : "text-text-secondary hover:text-text-primary hover:bg-bg-tertiary/30"
                  }`}
                >
                  {cmd.label}
                </button>
              ))}
              {filtered.length === 0 && (
                <div className="px-4 py-4 text-sm text-text-secondary/40 font-mono text-center">
                  No results found
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
