from fastapi import APIRouter, Depends
from ..database import get_database
from ..schemas.base import GalleryImageSchema
from typing import List

router = APIRouter()

@router.get("/", response_model=List[GalleryImageSchema])
async def get_gallery_images(db = Depends(get_database)):
    images = await db.gallery_images.find().to_list(100)
    return images
