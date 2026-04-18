from fastapi import APIRouter, Depends
from ..database import get_database
from ..schemas.base import InquirySchema

router = APIRouter()

@router.post("/")
async def create_inquiry(inquiry: InquirySchema, db = Depends(get_database)):
    new_inquiry = await db.contact_inquiries.insert_one(inquiry.dict())
    return {"status": "success", "id": str(new_inquiry.inserted_id)}

@router.post("/wholesale")
async def create_wholesale_inquiry(inquiry: InquirySchema, db = Depends(get_database)):
    # You might want a different schema for wholesale, but InquirySchema is flexible
    new_inquiry = await db.wholesale_inquiries.insert_one(inquiry.dict())
    return {"status": "success", "id": str(new_inquiry.inserted_id)}
