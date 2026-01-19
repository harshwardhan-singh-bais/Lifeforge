'use client';

import { motion } from 'framer-motion';

interface Character {
  name: string;
  level: number;
  health: number;
  maxHealth: number;
  mana: number;
  maxMana: number;
  strength: number;
  agility: number;
  intelligence: number;
  vitality: number;
  wisdom: number;
  charisma: number;
  luck: number;
  willpower: number;
}

export default function CharacterStatsWidget({ character }: { character: Character }) {
  const healthPercent = (character.health / character.maxHealth) * 100;
  const manaPercent = (character.mana / character.maxMana) * 100;

  const stats = [
    { name: 'STR', value: character.strength, color: 'from-red-500 to-orange-500' },
    { name: 'AGI', value: character.agility, color: 'from-green-500 to-emerald-500' },
    { name: 'INT', value: character.intelligence, color: 'from-blue-500 to-cyan-500' },
    { name: 'VIT', value: character.vitality, color: 'from-pink-500 to-rose-500' },
    { name: 'WIS', value: character.wisdom, color: 'from-purple-500 to-violet-500' },
    { name: 'CHA', value: character.charisma, color: 'from-yellow-500 to-amber-500' },
    { name: 'LUK', value: character.luck, color: 'from-indigo-500 to-purple-500' },
    { name: 'WIL', value: character.willpower, color: 'from-teal-500 to-cyan-500' },
  ];

  return (
    <div className="group relative h-full">
      {/* Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 rounded-2xl opacity-20 blur-xl group-hover:opacity-40 transition duration-500" />
      
      {/* Card */}
      <div className="relative h-full bg-gradient-to-br from-violet-950/40 to-purple-950/40 backdrop-blur-xl border border-violet-500/20 rounded-2xl p-6 hover:border-violet-500/40 transition-all duration-300">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-violet-200 font-mono">CHARACTER</h3>
          <div className="px-3 py-1 bg-violet-500/20 border border-violet-500/30 rounded-lg">
            <span className="text-violet-300 text-xs font-mono">LVL {character.level}</span>
          </div>
        </div>

        {/* HP Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-xs text-violet-300 mb-2">
            <span className="font-mono">HP</span>
            <span className="font-mono">{character.health} / {character.maxHealth}</span>
          </div>
          <div className="h-3 bg-black/40 rounded-full overflow-hidden border border-violet-500/20 relative">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${healthPercent}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-red-500 via-pink-500 to-rose-500 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 animate-shimmer" />
              <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/20" />
            </motion.div>
          </div>
        </div>

        {/* MP Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-xs text-violet-300 mb-2">
            <span className="font-mono">MP</span>
            <span className="font-mono">{character.mana} / {character.maxMana}</span>
          </div>
          <div className="h-3 bg-black/40 rounded-full overflow-hidden border border-violet-500/20 relative">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${manaPercent}%` }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
              className="h-full bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 animate-shimmer" style={{ animationDelay: '0.5s' }} />
              <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/20" />
            </motion.div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.05 * index, duration: 0.4 }}
              className="group/stat relative"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r ${stat.color} rounded-lg opacity-0 blur group-hover/stat:opacity-30 transition duration-300" />
              <div className="relative bg-black/40 backdrop-blur border border-violet-500/20 rounded-lg p-3 hover:border-violet-500/40 transition-all">
                <div className="flex items-center justify-between">
                  <span className="text-violet-300/60 text-xs font-mono">{stat.name}</span>
                  <span className="text-white text-lg font-bold">{stat.value}</span>
                </div>
                {/* Stat bar */}
                <div className="mt-2 h-1 bg-violet-950/50 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(stat.value / 100) * 100}%` }}
                    transition={{ delay: 0.05 * index + 0.3, duration: 0.8 }}
                    className={`h-full bg-gradient-to-r ${stat.color}`}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View Details Button */}
        <button className="mt-6 w-full py-3 bg-violet-500/10 border border-violet-500/30 rounded-lg text-violet-300 font-mono text-sm hover:bg-violet-500/20 hover:border-violet-500/50 transition-all group/btn">
          <span className="group-hover/btn:tracking-wider transition-all duration-300">VIEW FULL STATS</span>
        </button>
      </div>
    </div>
  );
}
