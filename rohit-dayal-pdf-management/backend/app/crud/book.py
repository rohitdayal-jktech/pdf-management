import os
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from fastapi import HTTPException

from app.db.models.book import Book
from app.db.schemas.book import BookCreate, BookUpdate


async def create_book_entry(book: BookCreate, user_id: int, db: AsyncSession) -> Book:
    new_book = Book(**book.dict(), user_id=user_id)
    db.add(new_book)
    await db.commit()
    await db.refresh(new_book)
    return new_book


async def get_books_for_user(user_id: int, db: AsyncSession):
    result = await db.execute(select(Book).where(Book.user_id == user_id))
    return result.scalars().all()


async def get_book_by_id(book_id: int, user_id: int, db: AsyncSession) -> Book:
    result = await db.execute(
        select(Book).where(Book.id == book_id, Book.user_id == user_id)
    )
    book = result.scalar_one_or_none()
    if not book:
        raise HTTPException(status_code=404, detail="Book not found")
    return book


async def update_book_entry(book_id: int, book_update: BookUpdate, db: AsyncSession) -> Book:
    result = await db.execute(select(Book).where(Book.id == book_id))
    book = result.scalar_one_or_none()

    if not book:
        raise HTTPException(status_code=404, detail="Book not found")

    for field, value in book_update.dict(exclude_unset=True).items():
        setattr(book, field, value)

    await db.commit()
    await db.refresh(book)
    return book



async def delete_book_entry(book_id: int, db: AsyncSession):
    result = await db.execute(select(Book).where(Book.id == book_id))
    book = result.scalar_one_or_none()

    if not book:
        raise HTTPException(status_code=404, detail="Book not found")
    
    # Delete the file from local storage also if it exists
    if book.pdf_url and os.path.exists(book.pdf_url):
        os.remove(book.pdf_url)

    await db.delete(book)
    await db.commit()
    return {"message": "Book deleted successfully"}