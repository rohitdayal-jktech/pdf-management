from fastapi import FastAPI
from app.api.v1 import books, auth, users
from app.db.session import async_engine
from app.db.base import Base
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Book/Pdf Management", version="1.0")

origins = ["*"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def on_startup():
    async with async_engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

app.include_router(auth.router, prefix="/api/v1/auth", tags=["Auth"])
app.include_router(users.router, prefix="/api/v1/users", tags=["Users"])
app.include_router(books.router, prefix="/api/v1/books", tags=["Books"])

@app.get("/", tags=["Health"])
async def health_check():
    return {"status": "ok", "message": "Book/Pdf Management is running! - Inside the Docker container "}