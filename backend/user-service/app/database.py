# ============== Config for docker PostgreSQL =======================

# import os

# from sqlalchemy import create_engine
# from sqlalchemy.ext.declarative import declarative_base
# from sqlalchemy.orm import sessionmaker

# DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./users.db")
# # This means:
# # SQLite will create users.db
# # Location: inside the container, usually /app/users.db

# engine = create_engine(
#     DATABASE_URL, connect_args={"check_same_thread": False} if "sqlite" in DATABASE_URL else {}
# )

# SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
# Base = declarative_base()


# def get_db():
#     db = SessionLocal()
#     try:
#         yield db
#     finally:
#         db.close()

# ============= Config for Local PostgreSQL ===================

# import os

# from dotenv import load_dotenv
# from sqlalchemy import create_engine
# from sqlalchemy.ext.declarative import declarative_base
# from sqlalchemy.orm import sessionmaker

# load_dotenv()  # Load .env file if exists

# DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./tasks.db")

# engine = create_engine(
#     DATABASE_URL, connect_args={"check_same_thread": False} if "sqlite" in DATABASE_URL else {}
# )

# SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
# Base = declarative_base()


# def get_db():
#     db = SessionLocal()
#     try:
#         yield db
#     finally:
#         db.close()

# ====================================================

# """
# Database Connection - Uses Configuration Module

# No hardcoded values. All from environment variables.
# """
# from sqlalchemy import create_engine
# from sqlalchemy.ext.declarative import declarative_base
# from sqlalchemy.orm import sessionmaker

# from app.config import settings

# # Create engine from settings
# engine = create_engine(
#     settings.database_url,
#     connect_args={"check_same_thread": False}
#     if "sqlite" in settings.database_url
#     else {},
#     pool_pre_ping=True,  # Verify connections before using
#     echo=settings.debug,  # Log SQL queries if debug mode
# )

# SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
# Base = declarative_base()


# def get_db():
#     """Database session dependency"""
#     db = SessionLocal()
#     try:
#         yield db
#     finally:
#         db.close()

# ===========================================================

from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from app.config import settings

engine = create_engine(
    settings.database_url,
    connect_args={"check_same_thread": False} if "sqlite" in settings.database_url else {}
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()