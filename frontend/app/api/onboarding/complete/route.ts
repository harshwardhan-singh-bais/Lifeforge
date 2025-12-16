import { auth, currentUser } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { onboardingProgress, users, characters, userPreferences } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';

export async function POST() {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    // Check if user exists in database
    const [existingUser] = await db
      .select()
      .from(users)
      .where(eq(users.id, userId));

    // If user doesn't exist (webhook didn't fire), create them now
    if (!existingUser) {
      const clerkUser = await currentUser();
      
      if (clerkUser) {
        // Create user
        await db.insert(users).values({
          id: userId,
          email: clerkUser.emailAddresses[0].emailAddress,
          username: clerkUser.username || null,
          firstName: clerkUser.firstName || null,
          lastName: clerkUser.lastName || null,
          imageUrl: clerkUser.imageUrl || null,
        });

        // Create character
        await db.insert(characters).values({
          userId: userId,
          name: clerkUser.firstName || clerkUser.username || 'Novice',
        });

        // Create preferences
        await db.insert(userPreferences).values({
          userId: userId,
        });

        // Create onboarding progress
        await db.insert(onboardingProgress).values({
          userId: userId,
          completed: true,
        });
      }
    } else {
      // User exists, just update onboarding status
      await db
        .update(onboardingProgress)
        .set({ completed: true, updatedAt: new Date() })
        .where(eq(onboardingProgress.userId, userId));
    }

    return NextResponse.json({ success: true, redirect: '/home' });
  } catch (error) {
    console.error('Error completing onboarding:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
