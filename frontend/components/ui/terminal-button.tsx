"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface TerminalButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  size?: "sm" | "default" | "lg" | "xl";
}

export function TerminalButton({ 
  children, 
  onClick, 
  className = "",
  size = "default" 
}: TerminalButtonProps) {
  
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    default: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
    xl: "px-10 py-5 text-xl"
  };

  return (
    <motion.button
      onClick={onClick}
      className={`relative group ${sizeClasses[size]} font-mono font-semibold rounded border-2 border-primary bg-black hover:bg-primary/10 transition-colors ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <span className="relative z-10 text-primary">
        {'>'} {children}
      </span>
      
      {/* Scanline effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/20 to-transparent"
        animate={{
          y: ["-100%", "100%"],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      
      {/* Corner brackets */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-primary" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-primary" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-primary" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-primary" />
      
      {/* Glow */}
      <div className="absolute inset-0 rounded bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
    </motion.button>
  );
}
