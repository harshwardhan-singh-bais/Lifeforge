'use client';

import { motion } from 'framer-motion';

export default function StreakWidget({ current, longest }: { current: number; longest: number }) {
  return (
    <div className="group relative h-full">
      {/* Fire Glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 via-red-600 to-yellow-600 rounded-2xl opacity-30 blur-xl group-hover:opacity-50 transition duration-500" />
      
      {/* Card */}
      <div className="relative h-full bg-gradient-to-br from-orange-950/40 to-red-950/40 backdrop-blur-xl border border-orange-500/30 rounded-2xl p-6 hover:border-orange-500/50 transition-all duration-300">
        {/* Header */}
        <h3 className="text-lg font-bold text-orange-200 font-mono mb-6">STREAK</h3>

        {/* Current Streak */}
        <div className="text-center mb-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 10 }}
            className="relative inline-block"
          >
            {/* Fire Emoji with Glow */}
            <div className="text-7xl mb-2 relative">
              <span className="absolute inset-0 blur-xl opacity-50">🔥</span>
              <span className="relative z-10">🔥</span>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="text-5xl font-bold bg-gradient-to-r from-orange-400 via-red-400 to-yellow-400 bg-clip-text text-transparent mb-2">
              {current}
            </div>
            <div className="text-orange-300/60 font-mono text-sm">DAYS</div>
          </motion.div>
        </div>

        {/* Best Streak */}
        <div className="bg-black/40 backdrop-blur border border-orange-500/20 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <span className="text-orange-300/60 font-mono text-xs">BEST STREAK</span>
            <div className="flex items-center gap-2">
              <span className="text-lg">🏆</span>
              <span className="text-orange-300 font-bold text-lg">{longest}</span>
            </div>
          </div>
        </div>

        {/* Motivation */}
        <div className="mt-4 text-center">
          <p className="text-white/40 font-mono text-xs italic">
            {current >= longest ? "Breaking records! 🎉" : `${longest - current} days to beat your record`}
          </p>
        </div>
      </div>
    </div>
  );
}
