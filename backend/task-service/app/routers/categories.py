from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.task import Category
from app.schemas.task import CategoryCreate, CategoryResponse, CategoryUpdate

router = APIRouter()


@router.post("/", response_model=CategoryResponse, status_code=201)
def create_category(category: CategoryCreate, db: Session = Depends(get_db)):
    db_cat = Category(
        user_id=category.user_id,
        name=category.name,
        color=category.color,
    )
    db.add(db_cat)
    db.commit()
    db.refresh(db_cat)
    return db_cat


@router.get("/user/{user_id}", response_model=List[CategoryResponse])
def list_user_categories(user_id: int, db: Session = Depends(get_db)):
    return db.query(Category).filter(Category.user_id == user_id).all()


@router.put("/{category_id}", response_model=CategoryResponse)
def update_category(category_id: int, update: CategoryUpdate, db: Session = Depends(get_db)):
    cat = db.query(Category).filter(Category.id == category_id).first()
    if not cat:
        raise HTTPException(status_code=404, detail="Category not found")
    if update.name is not None:
        cat.name = update.name
    if update.color is not None:
        cat.color = update.color
    db.commit()
    db.refresh(cat)
    return cat


@router.delete("/{category_id}", status_code=204)
def delete_category(category_id: int, db: Session = Depends(get_db)):
    cat = db.query(Category).filter(Category.id == category_id).first()
    if not cat:
        raise HTTPException(status_code=404, detail="Category not found")
    # Unlink tasks from this category
    from app.models.task import Task
    db.query(Task).filter(Task.category_id == category_id).update({"category_id": None})
    db.delete(cat)
    db.commit()