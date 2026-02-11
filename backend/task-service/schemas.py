from pydantic import BaseModel


class TaskCreate(BaseModel):
    user_id: int  # ADD THIS
    title: str
    completed: bool = False


class TaskUpdate(BaseModel):
    title: str | None = None
    completed: bool | None = None


class TaskResponse(BaseModel):
    id: int
    user_id: int  # ADD THIS
    title: str
    completed: bool

    class Config:
        from_attributes = True
