"""
Database Connection - Uses Configuration Module

No hardcoded values. All from environment variables.
"""
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from app.config import settings


# Create engine from resolved URL
engine = create_engine(
    settings.resolved_database_url,
    connect_args={"check_same_thread": False}
    if "sqlite" in settings.resolved_database_url
    else {},
    pool_pre_ping=True,  # Verify connections before using
    echo=settings.debug,  # Log SQL queries if debug mode
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


def get_db():
    """Database session dependency"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()