"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Zap, Sparkles, Rocket, Star, CheckCircle2, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function LatestFeatures() {
  const [activeIndex, setActiveIndex] = useState(0);

  const features = [
    {
      icon: Zap,
      title: "Real-time Collaboration",
      description: "Work together with your team in real-time. Share notes, brainstorm ideas, and build together.",
      version: "v2.4.0",
      date: "Dec 2025",
      progress: 100,
      status: "deployed",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: Sparkles,
      title: "AI Writing Assistant",
      description: "Enhanced AI that helps you write better. Grammar corrections, style suggestions, and content generation.",
      version: "v2.3.0",
      date: "Nov 2025",
      progress: 100,
      status: "deployed",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Rocket,
      title: "Mobile Apps",
      description: "Native iOS and Android apps. Access your second brain anywhere, anytime.",
      version: "v2.2.0-beta",
      date: "Oct 2025",
      progress: 85,
      status: "beta",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Star,
      title: "Smart Templates",
      description: "Pre-built templates for everything. Daily journals, project plans, meeting notes, and more.",
      version: "v2.1.0",
      date: "Sep 2025",
      progress: 100,
      status: "deployed",
      color: "from-green-500 to-emerald-500",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % features.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-32 px-4 overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(to right, #8A2BE2 1px, transparent 1px),
                           linear-gradient(to bottom, #8A2BE2 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-block mb-4 px-4 py-2 border border-primary/40 rounded-full">
            <span className="font-mono text-sm text-primary-300">$ npm install @lifeforge/latest</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold gradient-text mb-6">
            Discover New Features
          </h2>
          <p className="text-2xl text-white/90 max-w-3xl mx-auto font-medium">
            Continuous innovation. Latest releases and updates.
          </p>
        </motion.div>

        {/* Feature Installation Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Feature List */}
          <div className="space-y-4">
            {features.map((feature, i) => {
              const ProgressBar = ({ progress }: { progress: number }) => {
                const [displayProgress, setDisplayProgress] = useState(0);

                useEffect(() => {
                  if (i === activeIndex) {
                    const timer = setTimeout(() => {
                      setDisplayProgress(progress);
                    }, 100);
                    return () => clearTimeout(timer);
                  }
                }, [activeIndex, progress]);

                return (
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-white/60">Installing...</span>
                      <span className="text-primary-300">{displayProgress}%</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${feature.color}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${displayProgress}%` }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                );
              };

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  onMouseEnter={() => setActiveIndex(i)}
                  className={`relative p-6 rounded-xl border transition-all duration-500 cursor-pointer ${
                    activeIndex === i
                      ? "bg-white/5 border-primary/60 shadow-lg shadow-primary/20"
                      : "bg-white/[0.02] border-white/10 hover:border-primary/30"
                  }`}
                >
                  {/* Status Badge */}
                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    {feature.status === "deployed" ? (
                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                    ) : (
                      <Loader2 className="w-4 h-4 text-orange-400 animate-spin" />
                    )}
                    <span className={`text-xs font-mono uppercase tracking-wider ${
                      feature.status === "deployed" ? "text-green-400" : "text-orange-400"
                    }`}>
                      {feature.status}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} bg-opacity-10 flex items-center justify-center mb-4`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Content */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                    <p className="text-xs font-mono text-primary-300/80">{feature.version} • {feature.date}</p>
                    <p className="text-base text-white/70 leading-relaxed">
                      {feature.description}
                    </p>

                    {/* Progress bar - only show for active */}
                    {activeIndex === i && <ProgressBar progress={feature.progress} />}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Terminal Output */}
          <div className="glass-strong rounded-xl p-6 font-mono text-sm h-fit sticky top-24">
            <div className="flex items-center gap-2 mb-4 pb-4 border-b border-white/10">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-white/40">release-log.sh</span>
            </div>

            <div className="space-y-2 text-white/60">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-2"
              >
                <p className="text-primary-300">$ git log --oneline -1</p>
                <p className="text-white/80">
                  <span className="text-yellow-400">{features[activeIndex].version.substring(1)}</span>{" "}
                  {features[activeIndex].title}
                </p>
                <p className="mt-4 text-white/60">Author: LifeForge Team</p>
                <p className="text-white/60">Date: {features[activeIndex].date}</p>
                <div className="mt-4 p-3 bg-black/30 rounded border border-white/5">
                  <p className="text-green-400">+ {features[activeIndex].description}</p>
                </div>
                <p className="mt-4 text-cyan-400">
                  Status: {features[activeIndex].status === "deployed" ? "✓ Deployed" : "○ In Beta"}
                </p>
                {features[activeIndex].status === "beta" && (
                  <div className="flex items-center gap-2 mt-2">
                    <Loader2 className="w-3 h-3 animate-spin text-orange-400" />
                    <span className="text-orange-400">Rolling out to users...</span>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
