"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Network,
  Target,
  Heart,
  Calendar,
  Code,
  Sparkles,
} from "lucide-react";

export default function FeaturesGrid() {
  const features = [
    {
      icon: Brain,
      title: "AI Brain",
      description:
        "Personal AI that learns from your notes, habits, and goals. Get intelligent insights and suggestions.",
      span: "md:col-span-2",
    },
    {
      icon: Network,
      title: "Knowledge Tree",
      description:
        "Visual mind maps and graph views. Connect ideas and see relationships.",
      span: "md:col-span-1",
    },
    {
      icon: Target,
      title: "Productivity OS",
      description:
        "Tasks, projects, notes, and docs in one place. Kanban boards and calendar integration.",
      span: "md:col-span-1",
    },
    {
      icon: Heart,
      title: "Emotional Intelligence",
      description:
        "Mood tracking, journaling, and mental health insights powered by AI.",
      span: "md:col-span-2",
    },
    {
      icon: Calendar,
      title: "Life Management",
      description:
        "Finances, health, relationships, goals. Track everything that matters.",
      span: "md:col-span-2",
    },
    {
      icon: Code,
      title: "Developer Platform",
      description:
        "Custom plugins, API access, and automation. Build your perfect system.",
      span: "md:col-span-1",
    },
    {
      icon: Sparkles,
      title: "Adaptive Experience",
      description:
        "AI that adapts to your workflow. Personalized interface and recommendations.",
      span: "md:col-span-1",
    },
  ];

  return (
    <section id="features" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold gradient-text mb-6">
            7 Systems. One Platform.
          </h2>
          <p className="text-2xl text-white/90 max-w-2xl mx-auto font-medium">
            Everything you need to build your second brain and level up your life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`group glass p-6 rounded-2xl hover:glass-strong transition-all duration-300 ${feature.span}`}
            >
              <div className="flex flex-col h-full">
                <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-4 group-hover:bg-primary-500/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary-400" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">{feature.title}</h3>
                <p className="text-lg text-white/80 leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
