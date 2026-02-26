"""
Configuration Module - 12-Factor App Compliant

All configuration comes from environment variables.
No hardcoded values. Works across local/docker/staging/production.
"""
import os
import sys
from typing import Optional
from pydantic import Field
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    """Application Settings - All from Environment Variables"""

    # Application
    app_name: str = Field(default="User Service", alias="APP_NAME")
    environment: str = Field(default="development", alias="ENVIRONMENT")
    debug: bool = Field(default=False, alias="DEBUG")

    # Server
    host: str = Field(default="0.0.0.0", alias="HOST")
    port: int = Field(default=8002, alias="PORT")

    # Database
    database_url: str = Field(..., alias="DATABASE_URL")  # Required!

    # Security - JWT
    secret_key: str = Field(..., alias="SECRET_KEY")  # Required!
    algorithm: str = Field(default="HS256", alias="JWT_ALGORITHM")
    access_token_expire_minutes: int = Field(
        default=30, alias="ACCESS_TOKEN_EXPIRE_MINUTES"
    )

    # CORS (for frontend)
    cors_origins: str = Field(
        default="http://localhost:8080,http://127.0.0.1:8080",
        alias="CORS_ORIGINS",
    )

    # Service URLs
    task_service_url: str = Field(
        default="http://localhost:8001", alias="TASK_SERVICE_URL"
    )

    # Logging
    log_level: str = Field(default="INFO", alias="LOG_LEVEL")

    class Config:
        # Only load .env in development
        env_file = ".env" if os.getenv("ENVIRONMENT") != "production" else None
        env_file_encoding = "utf-8"
        case_sensitive = False

    @property
    def cors_origins_list(self) -> list:
        """Parse CORS origins from comma-separated string"""
        return [origin.strip() for origin in self.cors_origins.split(",")]

    def validate_settings(self) -> None:
        """Validate required settings - Fail fast if missing"""
        errors = []

        if not self.database_url:
            errors.append("DATABASE_URL is required")

        if not self.secret_key:
            errors.append("SECRET_KEY is required")

        if self.secret_key == "your-secret-key-change-this-in-production":
            if self.environment == "production":
                errors.append("SECRET_KEY must be changed in production")

        if "sqlite" in self.database_url and self.environment == "production":
            errors.append("SQLite not allowed in production")

        if len(self.secret_key) < 32 and self.environment == "production":
            errors.append("SECRET_KEY must be at least 32 characters in production")

        if errors:
            print("❌ Configuration Errors:")
            for error in errors:
                print(f"  - {error}")
            sys.exit(1)

        print(f"✅ Configuration loaded successfully")
        print(f"   Environment: {self.environment}")
        print(f"   Database: {self.database_url.split('@')[-1]}")  # Hide password
        print(f"   Debug: {self.debug}")


# Global settings instance
settings = Settings()

# Validate on import
settings.validate_settings()