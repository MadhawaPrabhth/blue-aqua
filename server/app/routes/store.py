from fastapi import APIRouter, Depends, Query
from ..database import get_database
from ..schemas.base import StoreProductSchema
from typing import List, Optional

router = APIRouter()

@router.get("/", response_model=List[StoreProductSchema])
async def get_store_products(
    category: Optional[str] = None,
    label: Optional[str] = None,
    db = Depends(get_database)
):
    query = {}
    if category:
        query["category"] = category
    if label:
        query["label"] = label
        
    products = await db.store_products.find(query).to_list(100)
    return products

@router.get("/{product_id}", response_model=StoreProductSchema)
async def get_product_details(product_id: str, db = Depends(get_database)):
    # In a real app, you'd use ObjectId
    product = await db.store_products.find_one({"_id": product_id})
    return product
