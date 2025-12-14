"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface TerminalTextProps {
  text: string;
  delay?: number;
  speed?: number;
  onComplete?: () => void;
}

export function TerminalText({ text, delay = 0, speed = 30, onComplete }: TerminalTextProps) {
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex === 0 && delay > 0) {
      const delayTimer = setTimeout(() => {
        setCurrentIndex(1);
      }, delay);
      return () => clearTimeout(delayTimer);
    }

    if (currentIndex > 0 && currentIndex <= text.length) {
      const timer = setTimeout(() => {
        setDisplayText(text.slice(0, currentIndex));
        setCurrentIndex(currentIndex + 1);
      }, speed);
      return () => clearTimeout(timer);
    }

    if (currentIndex > text.length && onComplete) {
      onComplete();
    }
  }, [currentIndex, text, delay, speed, onComplete]);

  return (
    <span className="font-mono">
      {displayText}
      {currentIndex <= text.length && (
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          className="inline-block w-0.5 h-[0.9em] bg-primary ml-1"
        />
      )}
    </span>
  );
}
