from beanie import Document, Link
from pydantic import Field
from typing import List
from datetime import datetime
from .user import User
from .product import Product

class OrderItem(Document):
    product: Link[Product]
    quantity: int
    price_at_purchase: float # Snapshot of price

class Order(Document):
    user: Link[User]
    items: List[OrderItem]
    total_amount: float
    status: str = "pending" # pending, paid, shipped
    stripe_payment_id: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "orders"