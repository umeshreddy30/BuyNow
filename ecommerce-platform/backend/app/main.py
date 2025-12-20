from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.sessions import SessionMiddleware
from contextlib import asynccontextmanager

from app.core.config import settings
from app.core.database import init_db
from app.api.v1.api import api_router

# 1. Lifespan: Runs when server starts (Connects to Database)
@asynccontextmanager
async def lifespan(app: FastAPI):
    await init_db()
    yield

# 2. Create the App
app = FastAPI(title="Advanced Ecommerce API", lifespan=lifespan)

# 3. Add Session Middleware (REQUIRED for Google OAuth)
# This allows the server to remember the user during the Google login process
app.add_middleware(SessionMiddleware, secret_key=settings.SECRET_KEY)

# 4. Add CORS Middleware (Allows Frontend to talk to Backend)
app.add_middleware(
    CORSMiddleware,
    # In production, replace "*" with your specific frontend URL
    allow_origins=["http://localhost:5173"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 5. Include Routes
app.include_router(api_router, prefix="/api/v1")

# 6. Root Endpoint (Health Check)
@app.get("/")
async def root():
    return {"message": "Welcome to the Ecommerce API"}