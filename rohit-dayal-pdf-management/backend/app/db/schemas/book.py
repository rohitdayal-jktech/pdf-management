from pydantic import BaseModel
from typing import Optional


class BookBase(BaseModel):
    title: str
    author: str
    year_published: int
    pdf_url: Optional[str] = None
    category: Optional[str] = None


# For creating books
class BookCreate(BookBase):
    pass


# For updating books: all optional
class BookUpdate(BaseModel):
    title: Optional[str] = None
    author: Optional[str] = None
    year_published: Optional[int] = None
    pdf_url: Optional[str] = None
    summary: Optional[str] = None
    category: Optional[str] = None


# For API response
class BookOut(BookBase):
    id: str
    user_id: str

    model_config = {
        "from_attributes": True
    }
