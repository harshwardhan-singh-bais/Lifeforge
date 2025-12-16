'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function OnboardingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleComplete = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/onboarding/complete', {
        method: 'POST',
      });
      
      const data = await response.json();
      
      if (data.success) {
        router.push('/home');
      } else {
        alert('Error completing onboarding');
        setLoading(false);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error completing onboarding');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="bg-zinc-900/50 border border-cyan-500/20 p-8 rounded-lg backdrop-blur">
          <h1 className="text-4xl font-bold text-cyan-400 font-mono mb-4">
            {'>'} INITIALIZE CHARACTER
          </h1>
          <p className="text-zinc-400 font-mono mb-8">
            System ready. Beginning character initialization sequence...
          </p>

          <div className="space-y-4">
            <div className="bg-zinc-900/30 border border-zinc-700 p-4 rounded">
              <p className="text-white font-mono">
                Welcome to LifeForge, your Life Operating System.
              </p>
            </div>

            <div className="bg-zinc-900/30 border border-zinc-700 p-4 rounded">
              <p className="text-yellow-400 font-mono text-sm">
                ⚠ Onboarding flow is currently being built. You'll be redirected to the dashboard.
              </p>
            </div>

            <button
              onClick={handleComplete}
              disabled={loading}
              className="w-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-mono py-3 rounded hover:bg-cyan-500/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'INITIALIZING...' : '>'} SKIP TO DASHBOARD [TEMPORARY]
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
