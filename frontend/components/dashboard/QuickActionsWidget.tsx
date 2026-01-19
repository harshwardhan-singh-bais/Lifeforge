'use client';

import { motion } from 'framer-motion';

export default function QuickActionsWidget() {
  const actions = [
    { icon: '📝', label: 'New Quest', color: 'from-cyan-500 to-blue-500' },
    { icon: '⚔️', label: 'Battle', color: 'from-red-500 to-rose-500' },
    { icon: '🔮', label: 'Oracle', color: 'from-purple-500 to-violet-500' },
    { icon: '🗓️', label: 'Calendar', color: 'from-green-500 to-emerald-500' },
    { icon: '🛡️', label: 'Guild', color: 'from-yellow-500 to-amber-500' },
    { icon: '📊', label: 'Stats', color: 'from-pink-500 to-rose-500' },
  ];

  return (
    <div className="group relative h-full">
      {/* Glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl opacity-20 blur-xl group-hover:opacity-40 transition duration-500" />
      
      {/* Card */}
      <div className="relative h-full bg-gradient-to-br from-indigo-950/40 to-purple-950/40 backdrop-blur-xl border border-indigo-500/20 rounded-2xl p-6 hover:border-indigo-500/40 transition-all duration-300">
        {/* Header */}
        <h3 className="text-lg font-bold text-indigo-200 font-mono mb-6">QUICK ACTIONS</h3>

        {/* Action Grid */}
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action, index) => (
            <motion.button
              key={action.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="group/action relative"
            >
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${action.color} rounded-lg opacity-0 blur group-hover/action:opacity-50 transition duration-300`} />
              <div className="relative bg-black/60 backdrop-blur border border-indigo-500/20 rounded-lg p-4 hover:border-indigo-500/40 transition-all">
                <div className="text-3xl mb-2">{action.icon}</div>
                <div className="text-white font-mono text-xs">{action.label}</div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Add Custom Button */}
        <button className="mt-6 w-full py-3 bg-indigo-500/10 border border-indigo-500/30 rounded-lg text-indigo-300 font-mono text-sm hover:bg-indigo-500/20 hover:border-indigo-500/50 transition-all group/btn">
          <span className="group-hover/btn:tracking-wider transition-all duration-300">+ CUSTOMIZE</span>
        </button>
      </div>
    </div>
  );
}
