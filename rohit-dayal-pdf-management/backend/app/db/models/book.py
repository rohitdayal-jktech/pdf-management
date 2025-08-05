from sqlalchemy import Column, String, Text, Integer, ForeignKey, DateTime, func
from sqlalchemy.orm import relationship
import uuid

from app.db.base import Base

class Book(Base):
    __tablename__ = "books"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()), unique=True)
    title = Column(Text, nullable=False)
    author = Column(Text, nullable=False)
    year_published = Column(Integer, nullable=True)
    pdf_url = Column(Text, nullable=True)
    category = Column(Text, nullable=True)

    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    owner = relationship("User", back_populates="books")