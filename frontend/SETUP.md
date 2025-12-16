# LifeForge Frontend Setup

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install --legacy-peer-deps
```

### 2. Setup Environment Variables

Create `.env.local` file in the frontend directory:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key_here
CLERK_SECRET_KEY=your_secret_key_here
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/onboarding
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/onboarding

# Clerk Webhook
CLERK_WEBHOOK_SECRET=your_webhook_secret_here

# NeonDB
DATABASE_URL=your_neon_database_url_here

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Get Clerk Keys

1. Go to [Clerk Dashboard](https://dashboard.clerk.com/)
2. Create a new application
3. Copy the publishable key and secret key
4. Update `.env.local`

### 4. Setup NeonDB

1. Go to [Neon Console](https://console.neon.tech/)
2. Create a new project
3. Copy the connection string
4. Update `DATABASE_URL` in `.env.local`

### 5. Push Database Schema

```bash
npm run db:push
```

This will create all the necessary tables in your NeonDB database.

### 6. Setup Clerk Webhook

1. In Clerk Dashboard, go to Webhooks
2. Add new endpoint: `https://your-domain.com/api/webhooks/clerk`
3. Subscribe to events: `user.created`, `user.updated`, `user.deleted`
4. Copy the signing secret
5. Update `CLERK_WEBHOOK_SECRET` in `.env.local`

**For local development:**
- Use ngrok or Clerk's local testing: `npx clerk listen-webhook`

### 7. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📦 Database Commands

- `npm run db:generate` - Generate migrations
- `npm run db:push` - Push schema to database (recommended for development)
- `npm run db:studio` - Open Drizzle Studio (visual database browser)

## 🔐 Authentication Flow

1. User lands on landing page
2. Clicks "Initialize System" → redirected to `/home`
3. Clerk middleware intercepts → not authenticated → `/sign-in`
4. User signs in/up
5. Clerk webhook creates user in database
6. User redirected to `/onboarding`
7. After onboarding → `/home` dashboard

## 📁 Current Structure

```
frontend/
├── app/
│   ├── (auth)/              # Auth pages
│   │   ├── sign-in/
│   │   └── sign-up/
│   ├── (dashboard)/         # Protected pages
│   │   └── home/
│   ├── onboarding/
│   ├── api/
│   │   ├── webhooks/clerk/  # Webhook handler
│   │   └── onboarding/
│   └── page.tsx             # Landing page
├── lib/
│   └── db/
│       ├── schema.ts        # Database schema
│       └── index.ts         # DB connection
└── middleware.ts            # Clerk auth middleware
```

## ✅ What's Done

- ✅ Clerk authentication integration
- ✅ Sign-in / Sign-up pages
- ✅ Protected routes middleware
- ✅ NeonDB connection with Drizzle ORM
- ✅ Core database schema (users, characters, preferences, onboarding)
- ✅ Clerk webhook for user sync
- ✅ Basic home page (protected)
- ✅ Onboarding redirect flow

## 🚧 Next Steps

- Backend setup (FastAPI)
- Full onboarding flow (character creation, stat distribution)
- Dashboard layout with sidebar
- Feature implementation (workspace, calendar, RPG, etc.)

## 🐛 Troubleshooting

### Peer dependency warnings
This is normal due to React 19 compatibility. Install with `--legacy-peer-deps`.

### Webhook not working locally
Use `npx clerk listen-webhook` or ngrok to expose localhost.

### Database connection errors
Make sure `DATABASE_URL` is correct and NeonDB project is active.
