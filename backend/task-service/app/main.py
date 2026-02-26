# from fastapi import FastAPI
# from fastapi.middleware.cors import CORSMiddleware

# from database import Base, engine
# from routers import tasks

# Base.metadata.create_all(bind=engine)

# app = FastAPI(title="Task Service", version="1.0.0")

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# app.include_router(tasks.router, prefix="/tasks", tags=["tasks"])


# @app.get("/health")
# def health():
#     return {"status": "ok", "service": "task-service"}


# @app.get("/ready")
# def ready():
#     return {"status": "ready", "service": "task-service"}


# if __name__ == "__main__":
#     import uvicorn

#     uvicorn.run(app, host="0.0.0.0", port=8001)

# ===========================================

"""
Task Service - Main Application

12-Factor App compliant. All configuration from environment variables.
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.database import Base, engine
from app.routers import tasks

# Create database tables
Base.metadata.create_all(bind=engine)

# Create FastAPI application
app = FastAPI(
    title=settings.app_name,
    debug=settings.debug,
    version="1.0.0",
)

# CORS middleware - Origins from config
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(tasks.router, prefix="/tasks", tags=["tasks"])


@app.get("/health")
def health():
    """Health check endpoint"""
    return {
        "status": "ok",
        "service": settings.app_name,
        "environment": settings.environment,
    }


@app.get("/ready")
def ready():
    """Readiness check endpoint"""
    return {
        "status": "ready",
        "service": settings.app_name,
        "database": "connected",
    }


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        app,
        host=settings.host,
        port=settings.port,
        log_level=settings.log_level.lower(),
    )