from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

class UserBase(BaseModel):
    email: EmailStr
    username: Optional[str] = None
    first_name: Optional[str] = None
    last_name: Optional[str] = None

class UserResponse(UserBase):
    id: str
    image_url: Optional[str] = None
    created_at: datetime
    
    class Config:
        from_attributes = True

class CharacterStats(BaseModel):
    strength: int = 10
    agility: int = 10
    intelligence: int = 10
    vitality: int = 10
    wisdom: int = 10
    charisma: int = 10
    luck: int = 10
    willpower: int = 10

class CharacterResponse(BaseModel):
    id: str
    user_id: str
    name: str
    archetype: Optional[str] = None
    level: int
    experience: int
    experience_to_next_level: int
    strength: int
    agility: int
    intelligence: int
    vitality: int
    wisdom: int
    charisma: int
    luck: int
    willpower: int
    health: int
    max_health: int
    mana: int
    max_mana: int
    ascension_level: int
    shadows_defeated: int
    total_tasks_completed: int
    current_streak: int
    longest_streak: int
    avatar_url: Optional[str] = None
    
    class Config:
        from_attributes = True
