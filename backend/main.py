from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import financial_records
from app.database import engine
from app.models import financial_record

financial_record.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Sistem Manajemen Keuangan",
    description="REST API untuk mengelola catatan keuangan",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(financial_records.router, prefix="/api/v1", tags=["Financial Records"])

@app.get("/")
async def root():
    return {"message": "Financial Management System API"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}