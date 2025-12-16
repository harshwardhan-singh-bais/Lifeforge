# 🎮 LifeForge - Complete Setup Guide

**Week 1 Complete**: Core infrastructure is ready!

---

## ✅ What's Been Built

### **Frontend (Next.js + TypeScript)**
- ✅ Clerk authentication (Google, Email, Discord)
- ✅ Sign-in / Sign-up pages with cyberpunk theme
- ✅ Protected routes middleware
- ✅ NeonDB connection with Drizzle ORM
- ✅ Core database schema:
  - `users` (synced from Clerk)
  - `characters` (RPG stats, attributes, progression)
  - `user_preferences` (theme customization, settings)
  - `onboarding_progress` (character creation flow)
- ✅ Clerk webhook for automatic user sync
- ✅ Basic protected home page (dashboard placeholder)
- ✅ Onboarding flow structure
- ✅ Landing page "Initialize System" button → redirects to `/home`

### **Backend (FastAPI + Python)**
- ✅ FastAPI app structure
- ✅ SQLAlchemy database connection
- ✅ Clerk JWT authentication middleware
- ✅ User & Character models + schemas
- ✅ CORS configuration
- ✅ Environment config with Pydantic Settings
- ✅ Project folder structure for all features

---

## 🚀 Quick Start (First Time Setup)

### **Prerequisites**
1. Node.js 18+ installed
2. Python 3.11+ installed
3. Clerk account ([clerk.com](https://clerk.com))
4. NeonDB account ([neon.tech](https://neon.tech))
5. Upstash Redis (optional, for later)

---

### **1. Frontend Setup**

#### Install Dependencies
```bash
cd frontend
npm install --legacy-peer-deps
```

#### Setup Clerk
1. Go to [Clerk Dashboard](https://dashboard.clerk.com/)
2. Create new application
3. Enable providers: Email, Google, Discord (optional)
4. Copy API keys

#### Setup NeonDB
1. Go to [Neon Console](https://console.neon.tech/)
2. Create new project
3. Copy connection string

#### Create `.env.local`
```bash
cd frontend
# Copy from SETUP.md or create manually
```

Add your keys:
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
CLERK_WEBHOOK_SECRET=whsec_...
DATABASE_URL=postgresql://...@....neon.tech/...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

#### Push Database Schema
```bash
npm run db:push
```

This creates all tables in NeonDB.

#### Setup Clerk Webhook
1. In Clerk Dashboard → Webhooks
2. Add endpoint: `http://localhost:3000/api/webhooks/clerk` (for local testing, use ngrok or `npx clerk listen-webhook`)
3. Subscribe to: `user.created`, `user.updated`, `user.deleted`
4. Copy signing secret → update `CLERK_WEBHOOK_SECRET` in `.env.local`

#### Run Frontend
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

### **2. Backend Setup**

#### Create Virtual Environment
```bash
cd backend
python -m venv venv
```

#### Activate Virtual Environment
**Windows:**
```bash
venv\Scripts\activate
```

**macOS/Linux:**
```bash
source venv/bin/activate
```

#### Install Dependencies
```bash
pip install -r requirements.txt
```

#### Create `.env`
```bash
cp .env.example .env
```

Update with your values:
```env
DATABASE_URL=postgresql://...@....neon.tech/...
CLERK_SECRET_KEY=sk_test_...
CLERK_PUBLISHABLE_KEY=pk_test_...
OPENAI_API_KEY=sk-...  # (optional, for AI features later)
REDIS_URL=redis://...  # (optional, for now)
```

#### Run Backend
```bash
uvicorn main:app --reload
```

API: [http://localhost:8000](http://localhost:8000)
Docs: [http://localhost:8000/docs](http://localhost:8000/docs)

---

## 🧪 Test the Setup

1. **Landing Page**: Go to `http://localhost:3000`
2. **Click "Initialize System"** → redirects to `/home`
3. **Redirected to Sign-In** (not authenticated)
4. **Sign Up** with email or Google
5. **Clerk webhook** creates user in database
6. **Redirected to `/onboarding`**
7. **Click "Skip to Dashboard"** (temporary)
8. **See Dashboard** with character stats

---

## 📊 Current Database Schema

### **users**
- Synced from Clerk
- Fields: id, email, username, name, image_url

### **characters**
- RPG stats for each user
- 8 attributes: STR, AGI, INT, VIT, WIS, CHA, LUK, WIL
- Derived stats: HP, MP, level, XP
- Progression: streaks, shadows defeated, ascension level

### **user_preferences**
- Theme customization (60+ options)
- Layout settings
- Notification preferences
- Tyrant mode toggles

### **onboarding_progress**
- Tracks character creation steps
- Redirects to onboarding if incomplete

---

## 🗂️ File Structure

```
lifeforge/
├── frontend/                        # Next.js app
│   ├── app/
│   │   ├── (auth)/                  # Sign-in, Sign-up
│   │   ├── (dashboard)/             # Protected pages
│   │   │   └── home/                # Dashboard
│   │   ├── onboarding/              # Character creation
│   │   ├── api/
│   │   │   ├── webhooks/clerk/      # User sync
│   │   │   └── onboarding/complete/
│   │   └── page.tsx                 # Landing page
│   ├── lib/
│   │   └── db/
│   │       ├── schema.ts            # Drizzle schema
│   │       └── index.ts             # DB connection
│   ├── middleware.ts                # Clerk auth
│   └── .env.local                   # Secrets
│
└── backend/                         # FastAPI app
    ├── main.py                      # Entry point
    ├── app/
    │   ├── api/v1/                  # Routes (empty for now)
    │   ├── core/
    │   │   ├── config.py            # Settings
    │   │   ├── database.py          # SQLAlchemy
    │   │   └── security.py          # Clerk JWT
    │   ├── models/                  # SQLAlchemy models
    │   ├── schemas/                 # Pydantic schemas
    │   ├── services/                # Business logic (future)
    │   └── tasks/                   # Celery jobs (future)
    └── .env                         # Secrets
```

---

## 🎯 Next Steps (Week 2+)

### **Immediate (This Week)**
1. ✅ ~~Core setup~~ **DONE**
2. 🚧 Full onboarding flow (character creation UI)
3. 🚧 Dashboard layout with sidebar
4. 🚧 Theme customization system
5. 🚧 Basic Zustand stores

### **Feature Development (Sequential)**
Each feature will have:
- Frontend UI (with 3D animations)
- Backend API routes
- Database models
- Business logic
- Real-time updates (where needed)

**Feature Order:**
1. **Workspace** (Notion clone)
2. **LifeCalendar** (100-year grid)
3. **RPG System** (stats, skills, leveling)
4. **Quests** (tasks, rewards, streaks)
5. **Social** (guilds, battles, wars)
6. **AI Oracle** (chatbot, twin, forecasts)
7. **Tyrant Mode** (punishment realm)

---

## 🛠️ Development Workflow

### Frontend
```bash
npm run dev          # Start dev server
npm run db:push      # Push schema changes
npm run db:studio    # Visual DB browser
```

### Backend
```bash
uvicorn main:app --reload    # Start API server
```

### Both Running
- Frontend: `localhost:3000`
- Backend: `localhost:8000`
- Backend API Docs: `localhost:8000/docs`

---

## 🔐 Authentication Flow

1. User clicks "Initialize System"
2. Redirects to `/home` (protected route)
3. Clerk middleware intercepts
4. Not authenticated → `/sign-in`
5. User signs up/in
6. Clerk webhook creates user in DB
7. Redirects to `/onboarding`
8. User creates character
9. Redirects to `/home` dashboard

---

## ❓ Troubleshooting

### "Module not found" errors
```bash
npm install --legacy-peer-deps
```

### Clerk webhook not firing locally
Use ngrok or:
```bash
npx clerk listen-webhook
```

### Database connection errors
- Check DATABASE_URL is correct
- NeonDB project is active (not paused)
- Run `npm run db:push` to ensure tables exist

### Python import errors
```bash
# Make sure venv is activated
pip install -r requirements.txt
```

---

## 📝 Clerk vs Vercel Deployment

**Clerk + Vercel = Zero Config** ✅

When deploying to Vercel:
1. Add environment variables in Vercel dashboard
2. Update Clerk webhook URL to production domain
3. Done!

Clerk is designed for serverless/edge environments. No issues.

---

## 🎮 Current Features (Playable)

- ✅ Landing page with cyberpunk theme
- ✅ Sign in with Google / Email
- ✅ Basic dashboard with character stats
- ✅ Character data persistence
- ✅ Theme system foundation

**Not yet playable:**
- Onboarding (skip button only)
- Workspace, Calendar, Quests, etc.

---

## 🚀 You're Ready to Build Features!

The foundation is **100% complete**. Everything needed to start building features sequentially is in place.

**Start with:** Character creation onboarding flow (next session)

---

**Questions? Check:**
- Frontend: `frontend/SETUP.md`
- Backend: `backend/README.md`
- This file: Master overview
