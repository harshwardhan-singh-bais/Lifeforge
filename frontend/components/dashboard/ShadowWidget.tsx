'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface Shadow {
  id: string;
  level: number;
  timeLeft: number; // in seconds
}

export default function ShadowWidget() {
  const [shadows] = useState<Shadow[]>([
    { id: '1', level: 3, timeLeft: 12240 }, // 3h 24m
    { id: '2', level: 5, timeLeft: 43500 }, // 12h 5m
  ]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className="group relative h-full">
      {/* Danger Glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-red-600 via-rose-600 to-pink-600 rounded-2xl opacity-30 blur-xl group-hover:opacity-50 transition duration-500 animate-pulse" />
      
      {/* Card */}
      <div className="relative h-full bg-gradient-to-br from-red-950/40 to-rose-950/40 backdrop-blur-xl border border-red-500/30 rounded-2xl p-6 hover:border-red-500/50 transition-all duration-300">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-red-200 font-mono">THREATS</h3>
          <div className="px-3 py-1 bg-red-500/20 border border-red-500/30 rounded-lg animate-pulse">
            <span className="text-red-300 text-xs font-mono">{shadows.length} ACTIVE</span>
          </div>
        </div>

        {shadows.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-2">✨</div>
            <p className="text-white/40 font-mono text-sm">No threats detected</p>
          </div>
        ) : (
          <div className="space-y-4">
            {shadows.map((shadow, index) => (
              <motion.div
                key={shadow.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.15, duration: 0.4 }}
                className="group/shadow relative"
              >
                {/* Danger Aura */}
                <div className="absolute -inset-1 bg-gradient-to-r from-red-500 to-rose-500 rounded-xl opacity-20 blur group-hover/shadow:opacity-40 transition duration-300" />
                
                <div className="relative bg-black/60 backdrop-blur border border-red-500/30 rounded-xl p-4 hover:border-red-500/50 transition-all">
                  <div className="flex items-center gap-4">
                    {/* Shadow Icon */}
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-rose-600 rounded-lg flex items-center justify-center shadow-lg shadow-red-500/50">
                      <span className="text-2xl">💀</span>
                    </div>

                    {/* Shadow Info */}
                    <div className="flex-1">
                      <div className="text-white font-mono text-sm mb-1">
                        Shadow Level {shadow.level}
                      </div>
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-red-400 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                        <span className="text-red-300 text-xs font-mono">
                          {formatTime(shadow.timeLeft)}
                        </span>
                      </div>
                    </div>

                    {/* Warning Indicator */}
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-ping absolute top-2 right-2" />
                    <div className="w-3 h-3 bg-red-500 rounded-full absolute top-2 right-2" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Fight Button */}
        {shadows.length > 0 && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-6 w-full py-3 bg-gradient-to-r from-red-500/20 to-rose-500/20 border border-red-500/50 rounded-lg text-red-300 font-mono text-sm hover:from-red-500/30 hover:to-rose-500/30 hover:border-red-500/70 transition-all group/btn shadow-lg shadow-red-500/20"
          >
            <span className="group-hover/btn:tracking-wider transition-all duration-300">⚔️ ENGAGE THREATS</span>
          </motion.button>
        )}
      </div>
    </div>
  );
}
