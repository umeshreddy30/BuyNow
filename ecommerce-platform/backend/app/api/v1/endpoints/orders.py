# backend/app/api/v1/endpoints/orders.py
from fastapi import APIRouter, Depends, HTTPException
from typing import List
from app.models.order import Order
from app.models.user import User
from app.api.deps import get_current_user  # Import the new dependency

router = APIRouter()

@router.post("/", status_code=201, response_model=Order)
async def create_order(
    order: Order, 
    current_user: User = Depends(get_current_user) # Auto-injects user
):
    # Link the order to the currently logged-in user
    order.user = current_user.id
    await order.create()
    return order

@router.get("/my-orders", response_model=List[Order])
async def get_my_orders(current_user: User = Depends(get_current_user)):
    # Only return orders belonging to this user
    orders = await Order.find(Order.user.id == current_user.id).to_list()
    return orders