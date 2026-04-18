import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import sys
import os

# Add the current directory to sys.path to import app
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.config import settings

async def seed_data():
    client = AsyncIOMotorClient(settings.MONGODB_URL)
    db = client[settings.DATABASE_NAME]
    
    # Clear existing data
    await db.fish_categories.delete_many({})
    await db.store_products.delete_many({})
    await db.gallery_images.delete_many({})
    
    # Seed Fish Categories
    fish_categories = [
        {
            "name": "Guppy",
            "description": "Premium guppy varieties with vibrant colors.",
            "varieties": ["Golden Body Koi"],
            "image_url": "/images/guppy.png",
            "wholesale_available": True,
            "retail_available": True
        },
        {
            "name": "Betta Fish",
            "description": "Elegant and aggressive Betta varieties.",
            "varieties": ["Dragon", "Yellow Mustard", "Orange Mustard", "Red Butterfly", "Blue Rosetail", "Platinum", "Thai Flag", "Green Rosetail"],
            "image_url": "/images/betta.png",
            "wholesale_available": True,
            "retail_available": True
        },
        {
            "name": "Glow Tetra",
            "description": "Luminous tetra varieties that glow in the dark.",
            "varieties": ["Red", "Green", "Yellow", "Orange", "Blue", "White"],
            "image_url": "/images/tetra.png",
            "wholesale_available": True,
            "retail_available": True
        },
        {
            "name": "Barb",
            "description": "Active and schooling barb species.",
            "varieties": ["Red Tiger Barb"],
            "image_url": "https://images.unsplash.com/photo-1520038410233-7141f71dfbc9?auto=format&fit=crop&q=80&w=800",
            "wholesale_available": True,
            "retail_available": True
        },
        {
            "name": "Goldfish",
            "description": "Classic and ornamental goldfish species.",
            "varieties": ["Oranda", "Red Cap", "Panda"],
            "image_url": "/images/goldfish.png",
            "wholesale_available": True,
            "retail_available": True
        },
        {
            "name": "Angel Fish",
            "description": "Majestic and graceful angelfish species.",
            "varieties": ["Veiltail", "Normal Black Marble", "Platinum", "Wild"],
            "image_url": "/images/angelfish.png",
            "wholesale_available": True,
            "retail_available": True
        }
    ]
    await db.fish_categories.insert_many(fish_categories)
    
    # Seed Store Products
    store_products = [
        # Fish Foods
        {"name": "Galaxy Fish Food", "category": "Fish Foods", "description": "High protein food for all aquarium fish.", "price": 15.99, "stock_status": "In Stock", "label": "Both", "image_url": "https://images.unsplash.com/photo-1582234372722-50d7ccc30ebd?auto=format&fit=crop&q=80&w=400"},
        {"name": "Decapsuled Brine Shrimp", "category": "Fish Foods", "description": "Perfect for fry and small fish.", "price": 12.50, "stock_status": "In Stock", "label": "Both", "image_url": "https://images.unsplash.com/photo-1582234372722-50d7ccc30ebd?auto=format&fit=crop&q=80&w=400"},
        # Accessories
        {"name": "High Performance Air Pump", "category": "Accessories", "description": "Quiet and powerful air pump.", "price": 25.00, "stock_status": "In Stock", "label": "Both", "image_url": "https://images.unsplash.com/photo-1582234372722-50d7ccc30ebd?auto=format&fit=crop&q=80&w=400"},
        {"name": "Durable Air Tube (5m)", "category": "Accessories", "description": "Flexible and long-lasting air tubing.", "price": 5.00, "stock_status": "In Stock", "label": "Both", "image_url": "https://images.unsplash.com/photo-1582234372722-50d7ccc30ebd?auto=format&fit=crop&q=80&w=400"},
        # Medicines
        {"name": "Metholine Blue", "category": "Medicines", "description": "Effective against fungal and bacterial infections.", "price": 8.99, "stock_status": "In Stock", "label": "Both", "image_url": "https://images.unsplash.com/photo-1582234372722-50d7ccc30ebd?auto=format&fit=crop&q=80&w=400"},
        {"name": "Anticloro", "category": "Medicines", "description": "Quickly neutralizes chlorine in tap water.", "price": 6.50, "stock_status": "In Stock", "label": "Both", "image_url": "https://images.unsplash.com/photo-1582234372722-50d7ccc30ebd?auto=format&fit=crop&q=80&w=400"}
    ]
    await db.store_products.insert_many(store_products)
    
    # Seed Gallery
    gallery_images = [
        {"url": "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&q=80&w=800", "caption": "Our Farm Facility", "category": "Farm"},
        {"url": "https://images.unsplash.com/photo-1520038410233-7141f71dfbc9?auto=format&fit=crop&q=80&w=800", "caption": "Vibrant Guppies", "category": "Fish"},
        {"url": "https://images.unsplash.com/photo-1571752726703-5e74ac8691b6?auto=format&fit=crop&q=80&w=800", "caption": "Graceful Angelfish", "category": "Fish"}
    ]
    await db.gallery_images.insert_many(gallery_images)
    
    print("Database seeded successfully!")

if __name__ == "__main__":
    asyncio.run(seed_data())
