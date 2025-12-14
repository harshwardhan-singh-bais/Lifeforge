"use client";

import { motion } from "framer-motion";
import { ReactNode, useState } from "react";

interface LiquidButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  size?: "sm" | "default" | "lg" | "xl";
}

export function LiquidButton({ 
  children, 
  onClick, 
  className = "",
  size = "default" 
}: LiquidButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    default: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
    xl: "px-10 py-5 text-xl"
  };

  return (
    <motion.button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative group ${sizeClasses[size]} font-semibold rounded-xl overflow-hidden ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Static border with flicker */}
      <motion.div 
        className="absolute inset-0 rounded-xl border-2 border-primary"
        animate={isHovered ? {
          opacity: [1, 0.7, 1, 0.8, 1],
        } : {}}
        transition={{
          duration: 0.15,
          repeat: isHovered ? Infinity : 0,
          repeatDelay: 0.1
        }}
      />
      
      {/* Liquid fill effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-primary via-violet-600 to-primary"
        initial={{ y: "100%" }}
        animate={{ y: isHovered ? "0%" : "100%" }}
        transition={{
          duration: 0.6,
          ease: [0.23, 1, 0.32, 1]
        }}
      />
      
      {/* Liquid wave effect on top */}
      <svg className="absolute inset-x-0 top-0 w-full h-full pointer-events-none" style={{ transform: `translateY(${isHovered ? '0%' : '100%'})`, transition: 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)' }}>
        <motion.path
          d="M0,10 Q25,0 50,10 T100,10 L100,100 L0,100 Z"
          fill="url(#liquidGradient)"
          vectorEffect="non-scaling-stroke"
          initial={{ d: "M0,10 Q25,0 50,10 T100,10 L100,100 L0,100 Z" }}
          animate={isHovered ? {
            d: [
              "M0,10 Q25,0 50,10 T100,10 L100,100 L0,100 Z",
              "M0,5 Q25,15 50,5 T100,5 L100,100 L0,100 Z",
              "M0,10 Q25,0 50,10 T100,10 L100,100 L0,100 Z",
            ]
          } : {}}
          transition={{
            duration: 1.5,
            repeat: isHovered ? Infinity : 0,
            ease: "easeInOut"
          }}
        />
        <defs>
          <linearGradient id="liquidGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(138, 43, 226, 0.8)" />
            <stop offset="100%" stopColor="rgba(138, 43, 226, 1)" />
          </linearGradient>
        </defs>
      </svg>
      
      {/* Inner content */}
      <div className="absolute inset-[2px] rounded-[10px] bg-black/90 flex items-center justify-center pointer-events-none">
        <motion.span 
          className="relative z-10 font-semibold"
          animate={{
            color: isHovered ? "#ffffff" : "#8A2BE2"
          }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.span>
      </div>
      
      {/* Digital static overlay */}
      <motion.div
        className="absolute inset-0 rounded-xl pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.15'/%3E%3C/svg%3E")`,
        }}
        animate={isHovered ? {
          opacity: [0.3, 0.5, 0.3],
        } : { opacity: 0 }}
        transition={{
          duration: 0.1,
          repeat: isHovered ? Infinity : 0,
        }}
      />
      
      {/* Outer glow */}
      <motion.div
        className="absolute inset-0 rounded-xl bg-primary/40 blur-xl -z-10"
        animate={isHovered ? {
          opacity: [0.4, 0.7, 0.4],
          scale: [1, 1.1, 1],
        } : { opacity: 0.2 }}
        transition={{
          duration: 1.5,
          repeat: isHovered ? Infinity : 0,
          ease: "easeInOut"
        }}
      />
    </motion.button>
  );
}
