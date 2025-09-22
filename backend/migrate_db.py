"""
Database migration script to fix the transaction_type enum issue
Run this to drop and recreate the financial_records table
"""

from app.database import engine, Base
from app.models.financial_record import FinancialRecord
from sqlalchemy import text

def migrate_database():
    """Drop and recreate the financial_records table"""
    with engine.connect() as connection:
        # Drop the table and enum if they exist
        connection.execute(text("DROP TABLE IF EXISTS financial_records CASCADE;"))
        connection.execute(text("DROP TYPE IF EXISTS transactiontype CASCADE;"))
        connection.commit()
    
    # Recreate all tables
    Base.metadata.create_all(bind=engine)
    print("Database migration completed successfully!")
    print("The financial_records table has been recreated with the correct schema.")

if __name__ == "__main__":
    migrate_database()