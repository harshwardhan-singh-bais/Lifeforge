"use client";

import { motion } from "framer-motion";
import { FileText, BookOpen, Calendar, Brain, GitBranch, Heart, Dumbbell, Target } from "lucide-react";

export default function LogoMarquee() {
  const integrations = [
    { name: "Notion", icon: FileText },
    { name: "Obsidian", icon: BookOpen },
    { name: "Google Calendar", icon: Calendar },
    { name: "ChatGPT", icon: Brain },
    { name: "GitHub", icon: GitBranch },
    { name: "Apple Health", icon: Heart },
    { name: "Strava", icon: Dumbbell },
    { name: "Todoist", icon: Target },
  ];
  
  const allIntegrations = [...integrations, ...integrations]; // Duplicate for seamless loop

  return (
    <section className="relative py-20 overflow-hidden border-y border-primary-500/10">
      <div className="mb-8 text-center">
        <p className="text-base text-white/90 uppercase tracking-wider font-medium">
          Integrates with your favorite tools
        </p>
      </div>

      <div className="relative flex overflow-hidden">
        <motion.div
          className="flex gap-12 pr-12"
          animate={{
            x: [0, -1440],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {allIntegrations.map((integration, i) => (
            <div
              key={i}
              className="flex-shrink-0 flex flex-col items-center justify-center w-28 h-20 glass rounded-xl opacity-70 hover:opacity-100 hover:glass-strong transition-all duration-300 group"
            >
              <integration.icon className="w-6 h-6 text-primary-400 mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-medium text-white/80">
                {integration.name}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Gradient fade on edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent pointer-events-none" />
      </div>
    </section>
  );
}
