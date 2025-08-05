from typing import List
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_session
from app.db.models.user import User
from app.db.schemas.user import UserUpdate, UserOut
from app.core.security import get_current_user
from app.crud import user as crud_user

router = APIRouter()


def is_admin(user: User) -> bool:
    return user.role == "admin"


def is_authorized(current_user: User, target_user_id: str) -> bool:
    return current_user.id == target_user_id or is_admin(current_user)


@router.get("/", response_model=List[UserOut])
async def list_users(
    db: AsyncSession = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    if not is_admin(current_user):
        raise HTTPException(status_code=403, detail="Admin privileges required")

    return await crud_user.get_all_users(db)


@router.get("/{user_id}", response_model=UserOut)
async def get_user_by_id(
    user_id: str,
    db: AsyncSession = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    if not is_authorized(current_user, user_id):
        raise HTTPException(status_code=403, detail="Unauthorized access")

    return await crud_user.get_user_or_404(user_id, db)


@router.put("/{user_id}", response_model=UserOut)
async def update_user(
    user_id: str,
    user_update: UserUpdate,
    db: AsyncSession = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    if not is_authorized(current_user, user_id):
        raise HTTPException(status_code=403, detail="Unauthorized")

    user = await crud_user.get_user_or_404(user_id, db)
    return await crud_user.update_user_data(user, user_update, db)


@router.delete("/{user_id}")
async def delete_user(
    user_id: str,
    db: AsyncSession = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    if not is_authorized(current_user, user_id):
        raise HTTPException(status_code=403, detail="Unauthorized")

    user = await crud_user.get_user_or_404(user_id, db)
    await crud_user.delete_user_data(user, db)
    return {"msg": "User deleted successfully"}
