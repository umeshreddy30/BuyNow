# backend/app/core/database.py

from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie
from app.models.user import User
from app.models.product import Product
from app.models.order import Order
from app.core.config import settings

async def init_db():
    try:
        # 1. Create the Client
        client = AsyncIOMotorClient(settings.MONGODB_URL)
        
        # 2. Initialize the Database
        await init_beanie(
            database=client.ecommerce_db,
            document_models=[User, Product, Order]
        )
        
        # 3. PRINT SUCCESS MESSAGE
        print("\n✅✅✅ ---------------------------------------------")
        print("✅✅✅ DATABASE CONNECTED SUCCESSFULLY!")
        print("✅✅✅ ---------------------------------------------\n")
        
    except Exception as e:
        # 4. PRINT ERROR MESSAGE
        print("\n❌❌❌ ---------------------------------------------")
        print("❌❌❌ DATABASE CONNECTION FAILED")
        print(f"❌❌❌ ERROR: {str(e)}")
        print("❌❌❌ ---------------------------------------------\n")