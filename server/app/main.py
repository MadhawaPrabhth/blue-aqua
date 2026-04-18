from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import ping_db
from .routes import fish, store, inquiries, gallery

app = FastAPI(title="Blue Aqua Fish Farm API", version="1.0.0")

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, specify the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_db_client():
    await ping_db()

@app.get("/")
async def root():
    return {"message": "Welcome to Blue Aqua Fish Farm API"}

# Include routers
app.include_router(fish.router, prefix="/api/fish", tags=["Fish"])
app.include_router(store.router, prefix="/api/store", tags=["Store"])
app.include_router(inquiries.router, prefix="/api/inquiries", tags=["Inquiries"])
app.include_router(gallery.router, prefix="/api/gallery", tags=["Gallery"])
