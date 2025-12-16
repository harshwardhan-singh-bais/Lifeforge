import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { users, characters, onboardingProgress } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';

export default async function HomePage() {
  const { userId } = await auth();

  if (!userId) {
    redirect('/sign-in');
  }

  // Check if user has completed onboarding
  const [onboarding] = await db
    .select()
    .from(onboardingProgress)
    .where(eq(onboardingProgress.userId, userId));

  if (!onboarding?.completed) {
    redirect('/onboarding');
  }

  // Get user character data
  const [character] = await db
    .select()
    .from(characters)
    .where(eq(characters.userId, userId));

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black">
      <div className="container mx-auto p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-cyan-400 font-mono mb-2">
            {'>'} COMMAND CENTER
          </h1>
          <p className="text-zinc-400 font-mono mb-8">
            Welcome back, {character?.name}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Character Stats */}
            <div className="bg-zinc-900/50 border border-cyan-500/20 p-6 rounded-lg backdrop-blur">
              <h2 className="text-xl font-mono text-cyan-400 mb-4">CHARACTER</h2>
              <div className="space-y-2 text-sm font-mono">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Level:</span>
                  <span className="text-white">{character?.level}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">XP:</span>
                  <span className="text-white">{character?.experience} / {character?.experienceToNextLevel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">HP:</span>
                  <span className="text-green-400">{character?.health} / {character?.maxHealth}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">MP:</span>
                  <span className="text-blue-400">{character?.mana} / {character?.maxMana}</span>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-zinc-900/50 border border-cyan-500/20 p-6 rounded-lg backdrop-blur">
              <h2 className="text-xl font-mono text-cyan-400 mb-4">PROGRESS</h2>
              <div className="space-y-2 text-sm font-mono">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Streak:</span>
                  <span className="text-orange-400">{character?.currentStreak} days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Best Streak:</span>
                  <span className="text-orange-400">{character?.longestStreak} days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Tasks Done:</span>
                  <span className="text-white">{character?.totalTasksCompleted}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Shadows:</span>
                  <span className="text-red-400">{character?.shadowsDefeated}</span>
                </div>
              </div>
            </div>

            {/* System Status */}
            <div className="bg-zinc-900/50 border border-cyan-500/20 p-6 rounded-lg backdrop-blur">
              <h2 className="text-xl font-mono text-cyan-400 mb-4">STATUS</h2>
              <div className="space-y-2 text-sm font-mono">
                <div className="flex justify-between">
                  <span className="text-zinc-400">System:</span>
                  <span className="text-green-400">ONLINE</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">AI Oracle:</span>
                  <span className="text-green-400">READY</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Ascension:</span>
                  <span className="text-purple-400">Level {character?.ascensionLevel}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-zinc-900/30 border border-yellow-500/30 p-4 rounded-lg">
            <p className="text-yellow-400 font-mono text-sm">
              ⚠ SYSTEM NOTICE: Features are being initialized. Core functionality coming online soon.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
