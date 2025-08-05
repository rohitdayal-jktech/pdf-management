from pydantic import BaseModel, field_validator, EmailStr
from typing import Optional
from datetime import datetime
import re

# Used during registration
class UserCreate(BaseModel):
    fullname: str
    email: EmailStr
    password: str
    role: Optional[str] = "user"

    @field_validator("password")
    @classmethod
    def validate_password_strength(cls, value):
        if len(value) < 8:
            raise ValueError("Password must be at least 8 characters long.")
        if not re.search(r"[A-Z]", value):
            raise ValueError("Must include an uppercase letter.")
        if not re.search(r"[a-z]", value):
            raise ValueError("Must include a lowercase letter.")
        if not re.search(r"\d", value):
            raise ValueError("Must include a number.")
        if not re.search(r"[^\w\s]", value):
            raise ValueError("Must include a special character.")
        return value



# Used to show user info publicly or after login
class UserOut(BaseModel):
    id: str
    full_name: str
    email: str
    role: str
    created_at: Optional[datetime] = None  # Optional, include only if needed

    model_config = {
        "from_attributes": True
    }


# Used to update profile
class UserUpdate(BaseModel):
    email: Optional[str] = None
    password: Optional[str] = None
