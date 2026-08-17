import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal as TerminalIcon, X } from "lucide-react";
import { terminalCommands } from "../data/portfolio";

interface TerminalLine {
  type: "input" | "output";
  text: string;
}

export default function Terminal() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: "output", text: 'Welcome to ramandeep.os — Type "help" for commands.' },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newLines: TerminalLine[] = [
      ...lines,
      { type: "input", text: cmd },
    ];

    if (trimmed === "clear") {
      setLines([
        { type: "output", text: "Terminal cleared." },
      ]);
    } else if (terminalCommands[trimmed]) {
      newLines.push({ type: "output", text: terminalCommands[trimmed] });
      setLines(newLines);
    } else if (trimmed === "") {
      setLines(newLines);
    } else {
      newLines.push({
        type: "output",
        text: `Command not found: ${trimmed}. Type "help" for available commands.`,
      });
      setLines(newLines);
    }
    setInput("");
  };

  return (
    <>
      {/* Terminal Button */}
      <motion.button
        className="fixed bottom-6 right-6 z-[90] w-12 h-12 rounded-full glass-card flex items-center justify-center text-accent/60 hover:text-accent hover:border-accent/30 transition-all duration-300"
        onClick={() => setOpen(!open)}
        data-cursor="pointer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        title="Open Terminal"
      >
        <TerminalIcon size={18} />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed bottom-20 right-6 z-[95] w-[90vw] max-w-md"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <div className="glass rounded-xl overflow-hidden border border-accent/15">
              {/* Title bar */}
              <div className="flex items-center justify-between px-4 py-2 border-b border-accent/10">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-400/60" />
                  <span className="w-3 h-3 rounded-full bg-yellow-400/60" />
                  <span className="w-3 h-3 rounded-full bg-green-400/60" />
                </div>
                <span className="text-[10px] font-mono tracking-wider text-text-secondary/40">
                  ramandeep@portfolio
                </span>
                <button
                  onClick={() => setOpen(false)}
                  className="text-text-secondary/40 hover:text-text-primary transition-colors"
                  data-cursor="pointer"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Terminal body */}
              <div
                ref={scrollRef}
                className="p-4 h-64 overflow-y-auto font-mono text-xs space-y-1"
              >
                {lines.map((line, i) => (
                  <div key={i}>
                    {line.type === "input" ? (
                      <div className="text-text-secondary/80">
                        <span className="text-accent">ramandeep@portfolio:~$</span>{" "}
                        {line.text}
                      </div>
                    ) : (
                      <div className="text-text-secondary/60 whitespace-pre-wrap">
                        {line.text}
                      </div>
                    )}
                  </div>
                ))}

                {/* Input */}
                <div className="flex items-center gap-1">
                  <span className="text-accent text-xs">ramandeep@portfolio:~$</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleCommand(input);
                      }
                    }}
                    className="flex-1 bg-transparent text-text-primary text-xs outline-none caret-accent"
                    autoFocus
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
