from fastapi import APIRouter
from app.api.v1.endpoints import auth, products, orders, payments, utils

api_router = APIRouter()

# Authentication (Login/Signup)
api_router.include_router(auth.router, prefix="/auth", tags=["Auth"])

# Product Management
api_router.include_router(products.router, prefix="/products", tags=["Products"])

# Order Management
api_router.include_router(orders.router, prefix="/orders", tags=["Orders"])

# Payments (Razorpay)
api_router.include_router(payments.router, prefix="/payments", tags=["Payments"])

# Utilities (Image Uploads)
api_router.include_router(utils.router, prefix="/utils", tags=["Utilities"])