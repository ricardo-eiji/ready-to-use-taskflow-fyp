from sqlalchemy import Boolean, Column, Integer, String, ForeignKey
from app.database import Base


class Category(Base):
    __tablename__ = "categories"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=False, index=True)
    name = Column(String, nullable=False)
    color = Column(String, default="#6ee7b7")


class Task(Base):
    __tablename__ = "tasks"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=False, index=True)
    title = Column(String, nullable=False)
    completed = Column(Boolean, default=False)
    position = Column(Integer, default=0)
    category_id = Column(Integer, ForeignKey("categories.id"), nullable=True)