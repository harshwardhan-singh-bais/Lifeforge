'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface Quest {
  id: string;
  title: string;
  xp: number;
  completed: boolean;
  timeLeft?: string;
}

export default function QuestWidget() {
  const [quests] = useState<Quest[]>([
    { id: '1', title: 'Morning Workout', xp: 50, completed: true },
    { id: '2', title: 'Read for 30 minutes', xp: 40, completed: true },
    { id: '3', title: 'Meditation Session', xp: 30, completed: true },
    { id: '4', title: 'Code for 2 hours', xp: 80, completed: false, timeLeft: '4h 23m' },
    { id: '5', title: 'Evening Run', xp: 60, completed: false, timeLeft: '8h 45m' },
  ]);

  const completedCount = quests.filter(q => q.completed).length;

  return (
    <div className="group relative h-full">
      {/* Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 rounded-2xl opacity-20 blur-xl group-hover:opacity-40 transition duration-500" />
      
      {/* Card */}
      <div className="relative h-full bg-gradient-to-br from-cyan-950/40 to-blue-950/40 backdrop-blur-xl border border-cyan-500/20 rounded-2xl p-6 hover:border-cyan-500/40 transition-all duration-300">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-cyan-200 font-mono">TODAY'S QUESTS</h3>
          <div className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/30 rounded-lg">
            <span className="text-cyan-300 text-xs font-mono">{completedCount}/{quests.length}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="h-2 bg-black/40 rounded-full overflow-hidden border border-cyan-500/20">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(completedCount / quests.length) * 100}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 animate-shimmer" />
            </motion.div>
          </div>
        </div>

        {/* Quest List */}
        <div className="space-y-3">
          {quests.map((quest, index) => (
            <motion.div
              key={quest.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className={`group/quest relative ${quest.completed ? 'opacity-60' : ''}`}
            >
              {quest.completed && (
                <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg opacity-20 blur" />
              )}
              {!quest.completed && (
                <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg opacity-0 blur group-hover/quest:opacity-30 transition duration-300" />
              )}
              
              <div className={`relative bg-black/40 backdrop-blur border ${quest.completed ? 'border-green-500/20' : 'border-cyan-500/20'} rounded-lg p-4 hover:border-cyan-500/40 transition-all cursor-pointer`}>
                <div className="flex items-center gap-3">
                  {/* Checkbox */}
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${quest.completed ? 'bg-green-500/20 border-green-500' : 'border-cyan-500/50 group-hover/quest:border-cyan-500'}`}>
                    {quest.completed && (
                      <motion.svg
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-4 h-4 text-green-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </motion.svg>
                    )}
                  </div>

                  {/* Quest Info */}
                  <div className="flex-1">
                    <div className={`font-mono text-sm ${quest.completed ? 'text-white/60 line-through' : 'text-white'}`}>
                      {quest.title}
                    </div>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-cyan-400 text-xs font-mono">+{quest.xp} XP</span>
                      {quest.timeLeft && (
                        <span className="text-violet-400 text-xs font-mono">⏱ {quest.timeLeft}</span>
                      )}
                    </div>
                  </div>

                  {/* Status Indicator */}
                  {!quest.completed && (
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add Quest Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mt-6 w-full py-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-cyan-300 font-mono text-sm hover:bg-cyan-500/20 hover:border-cyan-500/50 transition-all group/btn"
        >
          <span className="group-hover/btn:tracking-wider transition-all duration-300">+ NEW QUEST</span>
        </motion.button>
      </div>
    </div>
  );
}
