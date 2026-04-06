from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.task import Task
from app.schemas.task import TaskCreate, TaskResponse, TaskUpdate

router = APIRouter()


@router.post("/", response_model=TaskResponse, status_code=201) # This handle the request from the Users (Receive the request and activate the def below)
def create_task(task: TaskCreate, db: Session = Depends(get_db)): # This is the backend and what expects from frontend (api.js)
    # Set position to end of list
    max_pos = db.query(Task).filter(Task.user_id == task.user_id).count()
    db_task = Task(
        user_id=task.user_id,
        title=task.title,
        completed=task.completed,
        position=max_pos,
        category_id=task.category_id,
    )
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task


@router.get("/user/{user_id}", response_model=List[TaskResponse])
def list_user_tasks(
    user_id: int,
    category_id: Optional[int] = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(Task).filter(Task.user_id == user_id)
    if category_id is not None:
        query = query.filter(Task.category_id == category_id)
    return query.order_by(Task.position).all()


@router.get("/{task_id}", response_model=TaskResponse)
def get_task(task_id: int, db: Session = Depends(get_db)):
    task = db.query(Task).filter(Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return task


@router.put("/{task_id}", response_model=TaskResponse)
def update_task(task_id: int, task_update: TaskUpdate, db: Session = Depends(get_db)):
    task = db.query(Task).filter(Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    if task_update.title is not None:
        task.title = task_update.title
    if task_update.completed is not None:
        task.completed = task_update.completed
    if task_update.position is not None:
        task.position = task_update.position
    if 'category_id' in task_update.model_fields_set:
        task.category_id = task_update.category_id
    db.commit()
    db.refresh(task)
    return task


@router.put("/reorder/{user_id}", status_code=200)
def reorder_tasks(user_id: int, task_ids: List[int], db: Session = Depends(get_db)):
    """Receives ordered list of task IDs, updates positions."""
    for position, task_id in enumerate(task_ids):
        db.query(Task).filter(
            Task.id == task_id,
            Task.user_id == user_id
        ).update({"position": position})
    db.commit()
    return {"status": "reordered"}


@router.delete("/{task_id}", status_code=204)
def delete_task(task_id: int, db: Session = Depends(get_db)):
    task = db.query(Task).filter(Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    db.delete(task)
    db.commit()