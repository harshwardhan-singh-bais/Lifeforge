import { Webhook } from 'svix';
import { headers } from 'next/headers';
import { WebhookEvent } from '@clerk/nextjs/server';
import { db } from '@/lib/db';
import { users, characters, userPreferences, onboardingProgress } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';

export async function POST(req: Request) {
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;

  if (!WEBHOOK_SECRET) {
    throw new Error('Missing CLERK_WEBHOOK_SECRET');
  }

  // Get headers
  const headerPayload = await headers();
  const svix_id = headerPayload.get('svix-id');
  const svix_timestamp = headerPayload.get('svix-timestamp');
  const svix_signature = headerPayload.get('svix-signature');

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response('Missing svix headers', { status: 400 });
  }

  // Get body
  const payload = await req.json();
  const body = JSON.stringify(payload);

  // Verify webhook
  const wh = new Webhook(WEBHOOK_SECRET);
  let evt: WebhookEvent;

  try {
    evt = wh.verify(body, {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    }) as WebhookEvent;
  } catch (err) {
    console.error('Error verifying webhook:', err);
    return new Response('Invalid signature', { status: 400 });
  }

  // Handle the event
  const eventType = evt.type;

  if (eventType === 'user.created') {
    const { id, email_addresses, username, first_name, last_name, image_url } = evt.data;

    try {
      // Create user
      await db.insert(users).values({
        id,
        email: email_addresses[0].email_address,
        username: username || null,
        firstName: first_name || null,
        lastName: last_name || null,
        imageUrl: image_url || null,
      });

      // Create default character
      await db.insert(characters).values({
        userId: id,
        name: first_name || username || 'Novice',
      });

      // Create default preferences
      await db.insert(userPreferences).values({
        userId: id,
      });

      // Create onboarding progress
      await db.insert(onboardingProgress).values({
        userId: id,
      });

      console.log('✅ User created in database:', id);
    } catch (error) {
      console.error('Error creating user in database:', error);
      return new Response('Database error', { status: 500 });
    }
  }

  if (eventType === 'user.updated') {
    const { id, email_addresses, username, first_name, last_name, image_url } = evt.data;

    try {
      await db
        .update(users)
        .set({
          email: email_addresses[0].email_address,
          username: username || null,
          firstName: first_name || null,
          lastName: last_name || null,
          imageUrl: image_url || null,
          updatedAt: new Date(),
        })
        .where(eq(users.id, id));

      console.log('✅ User updated in database:', id);
    } catch (error) {
      console.error('Error updating user in database:', error);
      return new Response('Database error', { status: 500 });
    }
  }

  if (eventType === 'user.deleted') {
    const { id } = evt.data;

    try {
      await db.delete(users).where(eq(users.id, id!));
      console.log('✅ User deleted from database:', id);
    } catch (error) {
      console.error('Error deleting user from database:', error);
      return new Response('Database error', { status: 500 });
    }
  }

  return new Response('Webhook processed', { status: 200 });
}
