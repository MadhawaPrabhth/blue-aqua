from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class FishVarietySchema(BaseModel):
    name: str

class FishCategorySchema(BaseModel):
    id: Optional[str] = Field(None, alias="_id")
    name: str
    description: Optional[str] = None
    image_url: Optional[str] = None
    varieties: List[str]
    wholesale_available: bool = True
    retail_available: bool = True

class StoreProductSchema(BaseModel):
    id: Optional[str] = Field(None, alias="_id")
    name: str
    category: str
    description: Optional[str] = None
    price: float
    stock_status: str # "In Stock", "Out of Stock"
    label: str # "Retail", "Wholesale", "Both"
    image_url: Optional[str] = None

class InquirySchema(BaseModel):
    name: str
    business_name: Optional[str] = None
    phone: str
    email: str
    required_items: str
    quantity: Optional[str] = None
    message: str
    type: str # "Retail", "Wholesale"
    created_at: datetime = Field(default_factory=datetime.now)

class GalleryImageSchema(BaseModel):
    id: Optional[str] = Field(None, alias="_id")
    url: str
    caption: str
    category: str
