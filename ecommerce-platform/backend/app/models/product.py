from beanie import Document
from pydantic import Field
from typing import List, Optional
from datetime import datetime

class Product(Document):
    name: str
    description: str
    price: float
    category: str
    stock: int
    images: List[str] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "products"