'use client';

import { motion } from 'framer-motion';

interface LeaderboardEntry {
  rank: number;
  name: string;
  xp: number;
  isYou?: boolean;
}

export default function LeaderboardWidget() {
  const entries: LeaderboardEntry[] = [
    { rank: 1, name: 'xXShadowSlayerXx', xp: 89450 },
    { rank: 2, name: 'QuantumGrinder', xp: 78320 },
    { rank: 3, name: 'YOU', xp: 47230, isYou: true },
    { rank: 4, name: 'NeonSamurai', xp: 45100 },
    { rank: 5, name: 'GrimReaper99', xp: 42890 },
  ];

  return (
    <div className="group relative h-full">
      {/* Glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-yellow-600 via-amber-600 to-orange-600 rounded-2xl opacity-20 blur-xl group-hover:opacity-40 transition duration-500" />
      
      {/* Card */}
      <div className="relative h-full bg-gradient-to-br from-yellow-950/40 to-amber-950/40 backdrop-blur-xl border border-yellow-500/20 rounded-2xl p-6 hover:border-yellow-500/40 transition-all duration-300">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-yellow-200 font-mono">LEADERBOARD</h3>
          <span className="text-yellow-300/40 font-mono text-xs">LIVE</span>
        </div>

        {/* Entries */}
        <div className="space-y-2">
          {entries.map((entry, index) => (
            <motion.div
              key={entry.rank}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              className={`group/entry relative ${entry.isYou ? 'z-10' : ''}`}
            >
              {entry.isYou && (
                <div className="absolute -inset-1 bg-gradient-to-r from-violet-500 to-purple-500 rounded-lg opacity-30 blur-md animate-pulse" />
              )}
              
              <div className={`relative bg-black/40 backdrop-blur border ${entry.isYou ? 'border-violet-500/50' : 'border-yellow-500/20'} rounded-lg p-3 hover:border-yellow-500/40 transition-all`}>
                <div className="flex items-center gap-3">
                  {/* Rank */}
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                    entry.rank === 1 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-yellow-950' :
                    entry.rank === 2 ? 'bg-gradient-to-br from-gray-300 to-gray-500 text-gray-950' :
                    entry.rank === 3 ? 'bg-gradient-to-br from-orange-400 to-orange-600 text-orange-950' :
                    'bg-yellow-500/10 text-yellow-300'
                  }`}>
                    {entry.rank === 1 ? '🥇' : entry.rank === 2 ? '🥈' : entry.rank === 3 ? '🥉' : `#${entry.rank}`}
                  </div>

                  {/* Name */}
                  <div className="flex-1">
                    <div className={`font-mono text-sm ${entry.isYou ? 'text-violet-300 font-bold' : 'text-white'}`}>
                      {entry.name}
                    </div>
                  </div>

                  {/* XP */}
                  <div className="text-right">
                    <div className="text-yellow-300 font-mono text-xs">
                      {entry.xp.toLocaleString()}
                    </div>
                    <div className="text-yellow-300/40 font-mono text-xs">XP</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View Full Button */}
        <button className="mt-6 w-full py-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg text-yellow-300 font-mono text-sm hover:bg-yellow-500/20 hover:border-yellow-500/50 transition-all group/btn">
          <span className="group-hover/btn:tracking-wider transition-all duration-300">VIEW GLOBAL RANKINGS</span>
        </button>
      </div>
    </div>
  );
}
