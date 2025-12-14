"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface NeonButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  size?: "sm" | "default" | "lg" | "xl";
}

export function NeonButton({ 
  children, 
  onClick, 
  className = "",
  size = "default" 
}: NeonButtonProps) {
  
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    default: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
    xl: "px-10 py-5 text-xl"
  };

  return (
    <motion.button
      onClick={onClick}
      className={`relative group ${sizeClasses[size]} font-semibold rounded-xl overflow-hidden ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Animated border */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary via-cyan-500 to-primary bg-[length:200%_100%] animate-shimmer-slide" />
      
      {/* Inner button */}
      <div className="absolute inset-[2px] rounded-[10px] bg-black flex items-center justify-center">
        <span className="relative z-10 text-white">{children}</span>
      </div>
      
      {/* Pulsing glow */}
      <motion.div
        className="absolute inset-0 rounded-xl bg-primary/30 blur-xl"
        animate={{
          opacity: [0.5, 0.8, 0.5],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      {/* Hover intensity */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.button>
  );
}
