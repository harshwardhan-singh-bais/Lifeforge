from fastapi import HTTPException, Security, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from clerk_backend_api import Clerk
from app.core.config import settings
import httpx

security = HTTPBearer()
clerk = Clerk(bearer_auth=settings.CLERK_SECRET_KEY)

async def verify_token(credentials: HTTPAuthorizationCredentials = Security(security)) -> dict:
    """Verify Clerk JWT token and return user data"""
    token = credentials.credentials
    
    try:
        # Verify token with Clerk
        async with httpx.AsyncClient() as client:
            response = await client.get(
                f"https://api.clerk.com/v1/sessions/verify",
                headers={
                    "Authorization": f"Bearer {token}",
                    "Content-Type": "application/json",
                },
            )
            
            if response.status_code != 200:
                raise HTTPException(status_code=401, detail="Invalid authentication token")
            
            session_data = response.json()
            return session_data
    except Exception as e:
        raise HTTPException(status_code=401, detail=f"Authentication failed: {str(e)}")

async def get_current_user(session_data: dict = Depends(verify_token)) -> str:
    """Extract user ID from verified session"""
    user_id = session_data.get("user_id")
    if not user_id:
        raise HTTPException(status_code=401, detail="User ID not found in session")
    return user_id
