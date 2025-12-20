from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.razorpay_service import create_razorpay_order, verify_payment_signature

router = APIRouter()

class OrderRequest(BaseModel):
    amount: float

class VerificationRequest(BaseModel):
    payment_id: str
    order_id: str
    signature: str

@router.post("/create-order")
async def create_order(payload: OrderRequest):
    try:
        order = create_razorpay_order(payload.amount)
        return order
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/verify")
async def verify(payload: VerificationRequest):
    is_valid = verify_payment_signature(
        payload.payment_id, payload.order_id, payload.signature
    )
    if not is_valid:
        raise HTTPException(status_code=400, detail="Invalid Signature")
    return {"status": "success"}