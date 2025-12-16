import { pgTable, text, timestamp, uuid, jsonb, integer, boolean } from 'drizzle-orm/pg-core';

// Users table - synced from Clerk
export const users = pgTable('users', {
  id: text('id').primaryKey(), // Clerk user ID
  email: text('email').notNull().unique(),
  username: text('username'),
  firstName: text('first_name'),
  lastName: text('last_name'),
  imageUrl: text('image_url'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Characters table - RPG stats
export const characters = pgTable('characters', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: text('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull().unique(),
  name: text('name').notNull(),
  archetype: text('archetype'), // Warrior, Mage, Rogue, etc.
  level: integer('level').default(1).notNull(),
  experience: integer('experience').default(0).notNull(),
  experienceToNextLevel: integer('experience_to_next_level').default(100).notNull(),
  
  // 8 Core Attributes
  strength: integer('strength').default(10).notNull(),
  agility: integer('agility').default(10).notNull(),
  intelligence: integer('intelligence').default(10).notNull(),
  vitality: integer('vitality').default(10).notNull(),
  wisdom: integer('wisdom').default(10).notNull(),
  charisma: integer('charisma').default(10).notNull(),
  luck: integer('luck').default(10).notNull(),
  willpower: integer('willpower').default(10).notNull(),
  
  // Derived Stats
  health: integer('health').default(100).notNull(),
  maxHealth: integer('max_health').default(100).notNull(),
  mana: integer('mana').default(50).notNull(),
  maxMana: integer('max_mana').default(50).notNull(),
  
  // Progression
  ascensionLevel: integer('ascension_level').default(0).notNull(),
  shadowsDefeated: integer('shadows_defeated').default(0).notNull(),
  totalTasksCompleted: integer('total_tasks_completed').default(0).notNull(),
  currentStreak: integer('current_streak').default(0).notNull(),
  longestStreak: integer('longest_streak').default(0).notNull(),
  
  // 3D Avatar
  avatarUrl: text('avatar_url'),
  avatarData: jsonb('avatar_data'), // 3D model customization data
  
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// User Preferences - Theme & Customization
export const userPreferences = pgTable('user_preferences', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: text('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull().unique(),
  
  // Theme Settings
  theme: text('theme').default('cyberpunk').notNull(),
  customTheme: jsonb('custom_theme'), // Custom CSS variables
  backgroundEffect: text('background_effect').default('neural-network').notNull(),
  cursorEffect: text('cursor_effect').default('splash').notNull(),
  soundEnabled: boolean('sound_enabled').default(true).notNull(),
  animationIntensity: text('animation_intensity').default('high').notNull(), // low, medium, high
  
  // Layout
  sidebarCollapsed: boolean('sidebar_collapsed').default(false).notNull(),
  layoutDensity: text('layout_density').default('comfortable').notNull(), // compact, comfortable, spacious
  
  // Notifications
  emailNotifications: boolean('email_notifications').default(true).notNull(),
  pushNotifications: boolean('push_notifications').default(true).notNull(),
  shadowAlerts: boolean('shadow_alerts').default(true).notNull(),
  guildNotifications: boolean('guild_notifications').default(true).notNull(),
  
  // Privacy
  profilePublic: boolean('profile_public').default(true).notNull(),
  showOnLeaderboard: boolean('show_on_leaderboard').default(true).notNull(),
  
  // Tyrant Mode (Premium)
  tyrantModeEnabled: boolean('tyrant_mode_enabled').default(false).notNull(),
  publicShamingEnabled: boolean('public_shaming_enabled').default(false).notNull(),
  
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Onboarding Progress
export const onboardingProgress = pgTable('onboarding_progress', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: text('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull().unique(),
  completed: boolean('completed').default(false).notNull(),
  currentStep: integer('current_step').default(0).notNull(),
  steps: jsonb('steps').default([
    { id: 1, name: 'welcome', completed: false },
    { id: 2, name: 'character', completed: false },
    { id: 3, name: 'attributes', completed: false },
    { id: 4, name: 'setup', completed: false },
  ]).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
