from fastapi import APIRouter, HTTPException
from app.models.product import Product
from typing import List

router = APIRouter()

@router.get("/", response_model=List[Product])
async def get_products():
    return await Product.find_all().to_list()

@router.post("/", status_code=201)
async def create_product(product: Product):
    # Add Admin check dependency here in real app
    await product.create()
    return product

@router.get("/{id}", response_model=Product)
async def get_product(id: str):
    product = await Product.get(id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product