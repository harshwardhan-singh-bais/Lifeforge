import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { users, characters, onboardingProgress } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import HomeClient from './HomeClient';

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

  if (!character) {
    redirect('/onboarding');
  }

  return <HomeClient character={character} />;
}
