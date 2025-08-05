import os
from typing import List
import uuid

from fastapi import (
    APIRouter, Depends, HTTPException, Query, status, UploadFile, File
)
from fastapi.responses import FileResponse
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import get_session
from app.db.schemas.book import BookCreate, BookUpdate, BookOut
from app.core.security import get_current_user
from app.db.models.user import User
from app.crud.book import (
    create_book_entry, get_books_for_user, get_book_by_id,
    update_book_entry, delete_book_entry
)

from app.utils.pdf_utils import extract_text_from_pdf
from app.services.book import find_book_category
from app.llm.chatbot_selector import get_chatbot


router = APIRouter()
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

MAX_SUMMARY_INPUT_LENGTH = 3000


@router.post("/", response_model=BookOut, status_code=status.HTTP_201_CREATED)
async def create_book(
    book: BookCreate,
    db: AsyncSession = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    return await create_book_entry(book, current_user.id, db)


@router.get("/", response_model=List[BookOut])
async def list_books(
    db: AsyncSession = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    return await get_books_for_user(current_user.id, db)


@router.get("/{book_id}", response_model=BookOut)
async def get_book(
    book_id: str,
    db: AsyncSession = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    return await get_book_by_id(book_id, current_user.id, db)


@router.put("/{book_id}", response_model=BookOut)
async def update_book(
    book_id: str,
    book_update: BookUpdate,
    db: AsyncSession = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    return await update_book_entry(book_id, book_update, db)


@router.delete("/{book_id}")
async def delete_book(
    book_id: str,
    db: AsyncSession = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    return await delete_book_entry(book_id, db)

# --------------------- FILE UPLOAD ---------------------

@router.post("/{book_id}/upload")
async def upload_pdf_file(
    book_id: str,
    file: UploadFile = File(...),
    db: AsyncSession = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are allowed")

    book = await get_book_by_id(book_id, current_user.id, db)

    unique_filename = f"{uuid.uuid4().hex}.pdf"
    file_path = os.path.join(UPLOAD_DIR, unique_filename)
    with open(file_path, "wb") as f:
        f.write(await file.read())

    book.pdf_url = file_path
    text = await extract_text_from_pdf(book.pdf_url)
    book_category = await find_book_category(text)
    book.category = book_category
    await db.commit()
    await db.refresh(book)

    return {"message": "PDF uploaded successfully", "pdf_url": book.pdf_url}


@router.get("/{book_id}/file")
async def get_pdf_file(
    book_id: str,
    db: AsyncSession = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    book = await get_book_by_id(book_id, current_user.id, db)
    if not book.pdf_url or not os.path.exists(book.pdf_url):
        raise HTTPException(status_code=404, detail="PDF file not found")

    return FileResponse(book.pdf_url, media_type="application/pdf", filename=os.path.basename(book.pdf_url))

# --------------------- SUMMARY (LLM) ---------------------

@router.post("/{book_id}/summarize")
async def summarize_book(
    book_id: str,
    db: AsyncSession = Depends(get_session),
    model: str = Query(default="gemini", enum=["gemini", "ollama"]),
    current_user: User = Depends(get_current_user)
):
    book = await get_book_by_id(book_id, current_user.id, db)

    if not book.pdf_url or not os.path.exists(book.pdf_url):
        raise HTTPException(status_code=404, detail="PDF not found")

    try:
        text = await extract_text_from_pdf(book.pdf_url)
    except Exception:
        raise HTTPException(status_code=500, detail="Failed to extract PDF")

    prompt = f"Summarize the following text strictly into one concise paragraph. Do not add any extra information, interpretation, opinion, or introduction. Only return the summary:\n\n{text[:MAX_SUMMARY_INPUT_LENGTH]}"
    
    chatbot = get_chatbot(model)
    summary = chatbot.chat(prompt)

    return {"summary": summary}


