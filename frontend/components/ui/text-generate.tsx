"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface TextGenerateProps {
  words: string;
  className?: string;
  delay?: number;
}

export function TextGenerate({ words, className = "", delay = 0 }: TextGenerateProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const timer = setTimeout(() => {
      if (currentIndex < words.length) {
        setDisplayedText(words.slice(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }
    }, delay + currentIndex * 30); // 30ms per character

    return () => clearTimeout(timer);
  }, [currentIndex, words, isInView, delay]);

  return (
    <span ref={ref} className={className}>
      {displayedText}
      {currentIndex < words.length && (
        <motion.span
          className="inline-block w-0.5 h-[0.9em] bg-primary ml-1"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        />
      )}
    </span>
  );
}
