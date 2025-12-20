# backend/app/api/v1/endpoints/auth.py
from fastapi import APIRouter, HTTPException, Depends, Request
from fastapi.responses import RedirectResponse
from authlib.integrations.starlette_client import OAuth
from app.core.config import settings
from app.models.user import User
from app.core.security import create_access_token, get_password_hash, verify_password
from datetime import timedelta
from pydantic import BaseModel, EmailStr
from fastapi.security import OAuth2PasswordRequestForm

router = APIRouter()

# --- 1. Google OAuth Setup ---
oauth = OAuth()
oauth.register(
    name='google',
    client_id=settings.GOOGLE_CLIENT_ID,
    client_secret=settings.GOOGLE_CLIENT_SECRET,
    server_metadata_url='https://accounts.google.com/.well-known/openid-configuration',
    client_kwargs={'scope': 'openid email profile'}
)

# --- 2. Google Login Endpoints ---

@router.get("/google")
async def login_google(request: Request):
    """
    Redirects user to Google's login page.
    """
    redirect_uri = "http://localhost:8000/api/v1/auth/google/callback"
    return await oauth.google.authorize_redirect(request, redirect_uri)

@router.get("/google/callback")
async def auth_google_callback(request: Request):
    """
    Handle the callback from Google.
    1. Verify token
    2. Check/Create User
    3. Redirect to Frontend with our JWT
    """
    try:
        token = await oauth.google.authorize_access_token(request)
        user_info = token.get('userinfo')
        
        if not user_info:
             raise HTTPException(status_code=400, detail="Google Auth Failed")
             
        email = user_info.get('email')
        name = user_info.get('name')
        
        # Check if user exists
        user = await User.find_one(User.email == email)
        
        if not user:
            # Create new user automatically (random password for security)
            # We use a dummy password since they will login via Google
            import secrets
            random_pass = secrets.token_urlsafe(16)
            hashed_pw = get_password_hash(random_pass)
            
            user = User(
                email=email,
                hashed_password=hashed_pw,
                full_name=name
            )
            await user.create()

        # Generate OUR standard JWT Access Token
        access_token = create_access_token(
            data={"sub": user.email},
            expires_delta=timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
        )
        
        # Redirect back to Frontend with the token in URL
        frontend_url = f"http://localhost:5173/login?token={access_token}"
        return RedirectResponse(url=frontend_url)
        
    except Exception as e:
        # If anything fails, redirect to login with error
        return RedirectResponse(url="http://localhost:5173/login?error=auth_failed")

# --- 3. Keep your existing Manual Login/Signup Routes below ---
# (Your existing signup/token code goes here...)
class UserSignup(BaseModel):
    username: EmailStr
    password: str
    full_name: str | None = None

@router.post("/signup", status_code=201)
async def signup(user_data: UserSignup):
    # ... your existing signup code ...
    pass

@router.post("/token")
async def login(form_data: OAuth2PasswordRequestForm = Depends()):
    # ... your existing login code ...
    pass