"use client";

import { motion } from "framer-motion";

export default function GradientOrbs() {
  const orbs = [
    {
      size: 400,
      color: "rgba(138, 43, 226, 0.3)",
      initialX: "20%",
      initialY: "10%",
      duration: 20,
    },
    {
      size: 500,
      color: "rgba(75, 19, 128, 0.2)",
      initialX: "70%",
      initialY: "60%",
      duration: 25,
    },
    {
      size: 350,
      color: "rgba(138, 43, 226, 0.25)",
      initialX: "50%",
      initialY: "80%",
      duration: 22,
    },
  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: orb.size,
            height: orb.size,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            filter: "blur(60px)",
            left: orb.initialX,
            top: orb.initialY,
          }}
          animate={{
            x: [0, 100, -50, 0],
            y: [0, -100, 50, 0],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
