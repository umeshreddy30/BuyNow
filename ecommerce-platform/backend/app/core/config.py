from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "Advanced E-commerce"
    
    # --- Database ---
    MONGODB_URL: str
    
    # --- Security ---
    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # --- Payments (Razorpay) ---
    RAZORPAY_KEY_ID: str
    RAZORPAY_KEY_SECRET: str

    # --- Image Storage (Cloudinary) ---
    # We give these default empty strings so the app doesn't crash if you haven't set them yet
    CLOUDINARY_CLOUD_NAME: str = ""
    CLOUDINARY_API_KEY: str = ""
    CLOUDINARY_API_SECRET: str = ""

    # --- Google OAuth (New!) ---
    GOOGLE_CLIENT_ID: str
    GOOGLE_CLIENT_SECRET: str

    class Config:
        env_file = ".env"
        extra = "ignore"  # This prevents errors if your .env has extra lines

settings = Settings()