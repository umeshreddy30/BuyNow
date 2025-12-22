import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie
import cloudinary.uploader
from app.core.config import settings
from app.models.product import Product
from app.models.user import User
from app.models.order import Order

# --- 1. Configure Cloudinary ---
cloudinary.config(
    cloud_name=settings.CLOUDINARY_CLOUD_NAME,
    api_key=settings.CLOUDINARY_API_KEY,
    api_secret=settings.CLOUDINARY_API_SECRET
)

# --- 2. Define Products (Using Web Links) ---
# We use public image URLs so you don't need files on your laptop.
DEMO_PRODUCTS = [
    {
        "name": "Wireless Headphones",
        "price": 2500,
        "description": "Premium noise-canceling headphones with 20h battery life.",
        "category": "Electronics",
        "stock": 50,
        "image_url": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop"
    },
    {
        "name": "Classic White T-Shirt",
        "price": 500,
        "description": "100% Cotton, comfortable fit for daily wear.",
        "category": "Fashion",
        "stock": 100,
        "image_url": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop"
    },
    {
        "name": "Smart Watch Series 5",
        "price": 4500,
        "description": "Track your fitness, heart rate, and notifications.",
        "category": "Electronics",
        "stock": 30,
        "image_url": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop"
    },
    {
        "name": "Running Shoes",
        "price": 1200,
        "description": "Lightweight running shoes for marathon training.",
        "category": "Fashion",
        "stock": 25,
        "image_url": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop"
    }
]

async def seed_db():
    print("🌱 Starting Database Seed (Web Mode)...")
    print("   Connecting to MongoDB...")

    # Connect to DB
    client = AsyncIOMotorClient(settings.MONGODB_URL)
    await init_beanie(database=client.ecommerce_db, document_models=[Product, User, Order])

    for item in DEMO_PRODUCTS:
        try:
            print(f"   Processing: {item['name']}...")
            print(f"      Downloading & Uploading image to Cloudinary...")
            
            # This line downloads the image from the URL and uploads it to your Cloud
            upload_result = cloudinary.uploader.upload(item["image_url"])
            secure_url = upload_result.get("secure_url")

            # Create Product in DB
            product = Product(
                name=item["name"],
                price=item["price"],
                description=item["description"],
                category=item["category"],
                stock=item["stock"],
                images=[secure_url]  # Save the new Cloudinary URL
            )
            await product.create()
            print(f"      ✅ Created successfully!")

        except Exception as e:
            print(f"      ❌ Error processing {item['name']}: {e}")

    print("\n🎉 Seeding Complete! Refresh your website.")

if __name__ == "__main__":
    asyncio.run(seed_db())