'use client';

export default function HomeClient() {
  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-violet-400 to-purple-600 bg-clip-text text-transparent">
          Welcome to LifeForge
        </h1>
        <p className="text-gray-400 mb-8">
          Your journey begins here. This is your dashboard where you'll manage your quests, track your progress, and level up your life.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-gradient-to-br from-violet-950/40 to-purple-950/40 rounded-lg border border-violet-500/20 backdrop-blur-xl">
            <h2 className="text-xl font-bold mb-2">Character Stats</h2>
            <p className="text-gray-400 text-sm">View your character attributes and progression</p>
          </div>
          
          <div className="p-6 bg-gradient-to-br from-violet-950/40 to-purple-950/40 rounded-lg border border-violet-500/20 backdrop-blur-xl">
            <h2 className="text-xl font-bold mb-2">Active Quests</h2>
            <p className="text-gray-400 text-sm">Track your daily and long-term goals</p>
          </div>
          
          <div className="p-6 bg-gradient-to-br from-violet-950/40 to-purple-950/40 rounded-lg border border-violet-500/20 backdrop-blur-xl">
            <h2 className="text-xl font-bold mb-2">Shadow System</h2>
            <p className="text-gray-400 text-sm">Monitor threats and overcome challenges</p>
          </div>
          
          <div className="p-6 bg-gradient-to-br from-violet-950/40 to-purple-950/40 rounded-lg border border-violet-500/20 backdrop-blur-xl">
            <h2 className="text-xl font-bold mb-2">Leaderboard</h2>
            <p className="text-gray-400 text-sm">See how you rank against other players</p>
          </div>
        </div>
      </div>
    </div>
  );
}
