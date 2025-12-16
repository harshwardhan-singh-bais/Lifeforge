# FastAPI Backend
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings

app = FastAPI(
    title="LifeForge API",
    description="Backend API for LifeForge - Your Life Operating System",
    version="1.0.0",
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {
        "message": "LifeForge API",
        "version": "1.0.0",
        "status": "online",
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

# Import routers here when created
# from app.api.v1 import auth, user, workspace, calendar, rpg, quests, social, ai, tyrant
# app.include_router(auth.router, prefix="/api/v1/auth", tags=["auth"])
# app.include_router(user.router, prefix="/api/v1/user", tags=["user"])
