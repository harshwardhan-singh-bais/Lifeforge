"use client";

import { motion } from "framer-motion";
import { 
  FileText, 
  Network, 
  CheckSquare, 
  Trophy, 
  Calendar, 
  Target,
  Sparkles,
  GitBranch,
  Users,
  BarChart3
} from "lucide-react";

const systems = [
  {
    icon: FileText,
    title: "BLOCK_EDITOR",
    tagline: "> Think it. Write it. Shape it.",
    description: "Notion-like editor that adapts to your mind. Drag, drop, nest—your thoughts flow naturally into structured brilliance."
  },
  {
    icon: Network,
    title: "KNOWLEDGE_GRAPH",
    tagline: "> Your second brain, visualized.",
    description: "See how everything connects. Like Obsidian's graph view, but smarter—your ideas form a living network that reveals hidden insights."
  },
  {
    icon: CheckSquare,
    title: "TASK_MANAGEMENT",
    tagline: "> From scattered to sorted.",
    description: "Kanban boards, lists, timelines—every project view you need. Manage everything from daily tasks to year-long goals in one unified space."
  },
  {
    icon: Trophy,
    title: "GAMIFICATION",
    tagline: "> Level up your life.",
    description: "Turn habits into quests. Earn XP for completing tasks. Build streaks. Unlock achievements. Your productivity becomes an RPG where you're the hero."
  },
  {
    icon: Calendar,
    title: "UNIFIED_CALENDAR",
    tagline: "> Time, tamed.",
    description: "Every deadline, event, and habit in one timeline. No more app-switching—your entire schedule flows in perfect sync."
  },
  {
    icon: Target,
    title: "GOALS_HABITS",
    tagline: "> Build the life you want.",
    description: "Set goals. Track habits. Watch progress compound. From tiny daily actions to massive yearly milestones—all visualized, all achievable."
  },
  {
    icon: Sparkles,
    title: "AI_ASSISTANT",
    tagline: "> Your intelligent copilot.",
    description: "AI that understands your workflow. Auto-organize notes, suggest connections, draft content, and spot patterns you'd miss—all working quietly in the background."
  },
  {
    icon: GitBranch,
    title: "MIND_MAPPING",
    tagline: "> Ideas, branching infinitely.",
    description: "Visual thinking at its finest. Create mind maps that connect to your notes, tasks, and goals—watch your ideas branch into brilliant strategies."
  },
  {
    icon: Users,
    title: "COLLABORATION",
    tagline: "> Better together.",
    description: "Share workspaces, assign tasks, comment in real-time. Your team works in perfect sync—no more scattered tools or lost updates."
  },
  {
    icon: BarChart3,
    title: "ANALYTICS",
    tagline: "> Know thyself, with data.",
    description: "Insights into your productivity patterns, habit streaks, focus times, and goal progress. Data-driven self-improvement."
  }
];

export default function SystemsExplained() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6 font-mono">
            <span className="text-primary">$</span> ls -la /features{" "}
            <span className="gradient-text animate-pulse">█</span>
          </h2>
          <p className="text-lg text-muted-foreground font-mono">
            // Hover to reveal details
          </p>
        </motion.div>

        {/* Flip Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-16">
          {systems.map((system, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group h-64 [perspective:1000px]"
            >
              <div className="relative h-full w-full transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                {/* Front */}
                <div className="absolute inset-0 h-full w-full [backface-visibility:hidden] border border-primary/40 bg-black p-6 flex flex-col items-center justify-center">
                  <system.icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-sm font-mono font-bold text-primary text-center">
                    {system.title}
                  </h3>
                </div>
                
                {/* Back */}
                <div className="absolute inset-0 h-full w-full [backface-visibility:hidden] [transform:rotateY(180deg)] border border-primary bg-black p-6 flex flex-col justify-center">
                  <p className="text-xs text-primary/80 mb-3 font-mono">
                    {system.tagline}
                  </p>
                  <p className="text-xs text-foreground/70 leading-relaxed">
                    {system.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-mono"
        >
          <p className="text-lg text-muted-foreground mb-2">
            <span className="text-primary">$</span> echo "Why juggle ten apps?"
          </p>
          <p className="text-xl font-semibold gradient-text">
            &gt; One system. Infinite possibilities.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
