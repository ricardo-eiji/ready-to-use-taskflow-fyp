from pydantic import BaseModel
from typing import Optional


# ── Category Schemas ──────────────────────────────────────
class CategoryCreate(BaseModel):
    user_id: int
    name: str
    color: str = "#6ee7b7"


class CategoryUpdate(BaseModel):
    name: str | None = None
    color: str | None = None


class CategoryResponse(BaseModel):
    id: int
    user_id: int
    name: str
    color: str

    class Config:
        from_attributes = True


# ── Task Schemas ───────────────────────────────────────────
class TaskCreate(BaseModel):
    user_id: int
    title: str
    completed: bool = False
    position: int = 0
    category_id: Optional[int] = None


class TaskUpdate(BaseModel):
    title: str | None = None
    completed: bool | None = None
    position: int | None = None
    category_id: Optional[int] = None


class TaskResponse(BaseModel):
    id: int
    user_id: int
    title: str
    completed: bool
    position: int
    category_id: Optional[int]

    class Config:
        from_attributes = True