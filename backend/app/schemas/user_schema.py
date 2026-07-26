from pydantic import BaseModel, EmailStr


# Data coming from user during registration
class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str


# Data coming during login
class UserLogin(BaseModel):
    email: EmailStr
    password: str


# Data returned after successful login
class TokenResponse(BaseModel):
    access_token: str
    token_type: str


# Data returned when showing user details
class UserResponse(BaseModel):
    id: int
    username: str
    email: EmailStr
    is_admin: bool

    class Config:
        from_attributes = True