from pydantic import BaseModel, EmailStr
from datetime import datetime

class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str  # NEW: Accept password

class UserLogin(BaseModel):  # NEW: Login schema
    username: str
    password: str

class UserUpdate(BaseModel):
    username: str | None = None
    email: EmailStr | None = None

class UserResponse(BaseModel):
    id: int
    username: str
    email: str
    created_at: datetime

    class Config:
        from_attributes = True

class Token(BaseModel):  # NEW: Token response
    access_token: str
    token_type: str

class TokenData(BaseModel):  # NEW: Token payload
    username: str | None = None