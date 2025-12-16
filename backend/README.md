# LifeForge Backend (FastAPI)

Backend API for LifeForge - Your Life Operating System.

## 🚀 Setup

### 1. Create Virtual Environment

```bash
cd backend
python -m venv venv
```

### 2. Activate Virtual Environment

**Windows:**
```bash
venv\Scripts\activate
```

**macOS/Linux:**
```bash
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Update the values in `.env`:
- `DATABASE_URL`: Your NeonDB connection string
- `CLERK_SECRET_KEY`: From Clerk dashboard
- `CLERK_PUBLISHABLE_KEY`: From Clerk dashboard
- `OPENAI_API_KEY`: From OpenAI dashboard
- `REDIS_URL`: Your Redis connection string (Upstash or local)

### 5. Run Development Server

```bash
uvicorn main:app --reload
```

API will be available at: `http://localhost:8000`

API docs: `http://localhost:8000/docs`

## 📁 Project Structure

```
backend/
├── main.py                  # FastAPI app entry
├── app/
│   ├── api/
│   │   └── v1/              # API routes
│   │       ├── auth.py
│   │       ├── user.py
│   │       ├── workspace/
│   │       ├── calendar/
│   │       ├── rpg/
│   │       ├── quests/
│   │       ├── social/
│   │       ├── ai/
│   │       └── tyrant/
│   ├── core/
│   │   ├── config.py        # Settings
│   │   ├── database.py      # DB connection
│   │   └── security.py      # Auth middleware
│   ├── models/              # SQLAlchemy models
│   │   └── user.py
│   ├── schemas/             # Pydantic schemas
│   │   └── user.py
│   ├── services/            # Business logic
│   │   ├── leveling.py
│   │   ├── shadow_spawn.py
│   │   └── ai_oracle.py
│   ├── tasks/               # Celery tasks
│   │   └── daily_reset.py
│   └── utils/
├── requirements.txt
└── .env
```

## 🔐 Authentication

The backend uses Clerk for authentication:

1. Frontend sends JWT token in Authorization header
2. Backend verifies token with Clerk API
3. Extracts user ID from verified session
4. Uses user ID for database queries

Protected route example:
```python
from app.core.security import get_current_user

@router.get("/protected")
async def protected_route(user_id: str = Depends(get_current_user)):
    return {"user_id": user_id}
```

## 🗄️ Database

Using SQLAlchemy with PostgreSQL (NeonDB).

The database is shared with the frontend's Drizzle ORM setup. The frontend handles migrations via Drizzle Kit.

## 📝 API Documentation

Once the server is running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## 🧪 Development

### Add New Route

1. Create route file in `app/api/v1/`
2. Import and register in `main.py`
3. Add Pydantic schemas in `app/schemas/`
4. Add SQLAlchemy models in `app/models/`
5. Add business logic in `app/services/`

### Run with Auto-reload

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## ✅ Status

- ✅ FastAPI app structure
- ✅ Database connection (SQLAlchemy)
- ✅ Clerk authentication middleware
- ✅ User & Character models/schemas
- ✅ CORS configuration
- 🚧 API routes (coming soon)
- 🚧 Background tasks (Celery)
- 🚧 AI services (LangChain)

## 🔗 Integration with Frontend

Frontend (Next.js) at `localhost:3000` → Backend (FastAPI) at `localhost:8000`

CORS is configured to allow requests from the frontend.
