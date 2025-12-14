"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function TerminalBoot() {
  const [bootComplete, setBootComplete] = useState(false);
  const [currentLine, setCurrentLine] = useState(0);

  const bootSequence = [
    "[ OK ] Initializing LifeForge OS...",
    "[ OK ] Loading neural network...",
    "[ OK ] Connecting knowledge systems...",
    "[ OK ] Activating AI modules...",
    "[ OK ] System ready.",
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentLine < bootSequence.length - 1) {
        setCurrentLine(currentLine + 1);
      } else {
        setTimeout(() => setBootComplete(true), 500);
      }
    }, 200); // Fast boot sequence

    return () => clearTimeout(timer);
  }, [currentLine, bootSequence.length]);

  if (bootComplete) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-[100] flex items-center justify-center font-mono"
    >
      <div className="max-w-2xl w-full px-8">
        {bootSequence.slice(0, currentLine + 1).map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
            className="text-primary text-sm mb-2"
          >
            {line}
          </motion.div>
        ))}
        <motion.div
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          className="inline-block w-2 h-4 bg-primary ml-1"
        />
      </div>
    </motion.div>
  );
}
