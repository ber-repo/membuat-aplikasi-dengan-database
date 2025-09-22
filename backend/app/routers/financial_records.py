from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models.financial_record import FinancialRecord
from app.schemas.financial_record import (
    FinancialRecordCreate,
    FinancialRecordUpdate,
    FinancialRecordResponse,
    TransactionType
)

router = APIRouter()

@router.post("/records", response_model=FinancialRecordResponse, status_code=status.HTTP_201_CREATED)
async def create_financial_record(
    record: FinancialRecordCreate,
    db: Session = Depends(get_db)
):
    """Create a new financial record"""
    db_record = FinancialRecord(**record.model_dump())
    db.add(db_record)
    db.commit()
    db.refresh(db_record)
    return db_record

@router.get("/records", response_model=List[FinancialRecordResponse])
async def get_financial_records(
    skip: int = 0,
    limit: int = 100,
    transaction_type: Optional[TransactionType] = None,
    category: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(FinancialRecord)
    
    if transaction_type:
        query = query.filter(FinancialRecord.transaction_type == transaction_type)
    
    if category:
        query = query.filter(FinancialRecord.category.ilike(f"%{category}%"))
    
    records = query.order_by(FinancialRecord.date.desc()).offset(skip).limit(limit).all()
    return records

@router.get("/records/{record_id}", response_model=FinancialRecordResponse)
async def get_financial_record(
    record_id: int,
    db: Session = Depends(get_db)
):
    record = db.query(FinancialRecord).filter(FinancialRecord.id == record_id).first()
    if not record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Financial record not found"
        )
    return record

@router.put("/records/{record_id}", response_model=FinancialRecordResponse)
async def update_financial_record(
    record_id: int,
    record_update: FinancialRecordUpdate,
    db: Session = Depends(get_db)
):
    db_record = db.query(FinancialRecord).filter(FinancialRecord.id == record_id).first()
    if not db_record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Financial record not found"
        )
    
    update_data = record_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_record, field, value)
    
    db.commit()
    db.refresh(db_record)
    return db_record

@router.delete("/records/{record_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_financial_record(
    record_id: int,
    db: Session = Depends(get_db)
):
    db_record = db.query(FinancialRecord).filter(FinancialRecord.id == record_id).first()
    if not db_record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Financial record not found"
        )
    
    db.delete(db_record)
    db.commit()
    return None