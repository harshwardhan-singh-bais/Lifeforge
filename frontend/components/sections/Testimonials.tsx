"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Quote } from "lucide-react";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      quote:
        "LifeForge completely transformed how I organize my life. The AI insights are incredible.",
      name: "Sarah Chen",
      role: "Product Designer",
      avatar: "SC",
    },
    {
      quote:
        "Finally, a tool that brings together everything I need. No more app-switching chaos.",
      name: "Marcus Rivera",
      role: "Software Engineer",
      avatar: "MR",
    },
    {
      quote:
        "The gamification keeps me motivated. I've leveled up my productivity 10x.",
      name: "Emily Watson",
      role: "Entrepreneur",
      avatar: "EW",
    },
    {
      quote:
        "Best investment in my personal growth. The knowledge graph changed how I think.",
      name: "David Park",
      role: "Student",
      avatar: "DP",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="relative py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold gradient-text mb-4">
            Loved by Thousands
          </h2>
          <p className="text-2xl text-white/90 font-medium">
            See what our users have to say
          </p>
        </motion.div>

        <div className="relative h-80 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="glass-strong p-8 md:p-12 rounded-2xl max-w-3xl relative"
            >
              <Quote className="w-12 h-12 text-primary-400/20 absolute top-4 left-4" />
              
              <p className="text-xl md:text-2xl text-gray-200 mb-8 italic relative z-10">
                "{testimonials[activeIndex].quote}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-primary-400 font-bold">
                  {testimonials[activeIndex].avatar}
                </div>
                <div>
                  <p className="font-semibold">{testimonials[activeIndex].name}</p>
                  <p className="text-base text-white/70 font-medium">
                    {testimonials[activeIndex].role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                i === activeIndex
                  ? "bg-primary-500 w-8"
                  : "bg-primary-500/30 hover:bg-primary-500/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
