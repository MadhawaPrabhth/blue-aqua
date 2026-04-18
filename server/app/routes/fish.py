from fastapi import APIRouter, Depends
from ..database import get_database
from ..schemas.base import FishCategorySchema
from typing import List

router = APIRouter()

@router.get("/", response_model=List[FishCategorySchema])
async def get_fish_categories(db = Depends(get_database)):
    categories = await db.fish_categories.find().to_list(100)
    return categories

@router.get("/{category_name}", response_model=FishCategorySchema)
async def get_fish_category(category_name: str, db = Depends(get_database)):
    category = await db.fish_categories.find_one({"name": category_name})
    return category
