from typing import List, Optional
from uuid import UUID

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.db.models.user import User
from app.db.schemas.user import UserUpdate
from app.core.security import get_password_hash
from fastapi import HTTPException


async def get_user_or_404(user_id: UUID, db: AsyncSession) -> User:
    result = await db.execute(select(User).where(User.id == user_id))
    user = result.scalar_one_or_none()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user


async def get_all_users(db: AsyncSession) -> List[User]:
    result = await db.execute(select(User))
    return result.scalars().all()


async def update_user_data(user: User, update: UserUpdate, db: AsyncSession) -> User:
    if update.email:
        user.email = update.email
    if update.password:
        user.hashed_password = get_password_hash(update.password)

    await db.commit()
    await db.refresh(user)
    return user


async def delete_user_data(user: User, db: AsyncSession):
    await db.delete(user)
    await db.commit()
