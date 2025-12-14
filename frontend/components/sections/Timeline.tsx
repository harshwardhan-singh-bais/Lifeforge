"use client";

import { motion } from "framer-motion";
import { Download, FileText, Zap, TrendingUp } from "lucide-react";

export default function Timeline() {
  const steps = [
    {
      icon: Download,
      title: "Create Your Second Brain",
      description:
        "Start with our visual Knowledge Tree. Connect ideas, notes, and thoughts like neurons in your brain. Import from Notion or Obsidian.",
    },
    {
      icon: FileText,
      title: "Capture Everything",
      description:
        "Tasks, projects, notes, journal entries, goals, and daily habits. All in one place with AI-powered organization and smart templates.",
    },
    {
      icon: Zap,
      title: "Let AI Assist You",
      description:
        "Your personal AI learns from your patterns. Get intelligent insights, writing assistance, mood tracking, and personalized recommendations.",
    },
    {
      icon: TrendingUp,
      title: "Level Up Like an RPG",
      description:
        "Track your life stats, complete quests, unlock achievements. Watch yourself improve across health, productivity, knowledge, and relationships.",
    },
  ];

  return (
    <section id="how-it-works" className="relative py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold gradient-text mb-4">
            How It Works
          </h2>
          <p className="text-2xl text-white/90 font-medium">
            Get started in minutes, improve for a lifetime
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary-500/50 to-transparent md:left-1/2" />

          <div className="space-y-12">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className={`relative flex items-center gap-8 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 md:left-1/2 w-12 h-12 -ml-6 rounded-full glass-strong border-2 border-primary-500 flex items-center justify-center z-10">
                  <step.icon className="w-6 h-6 text-primary-400" />
                </div>

                {/* Content */}
                <div
                  className={`flex-1 ml-16 md:ml-0 ${
                    i % 2 === 0 ? "md:text-right md:pr-16" : "md:pl-16"
                  }`}
                >
                  <div className="glass p-6 rounded-xl">
                    <h3 className="text-2xl font-semibold mb-2">
                      {step.title}
                    </h3>
                    <p className="text-lg text-white/80">{step.description}</p>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
