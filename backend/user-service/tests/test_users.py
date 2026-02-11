import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from main import app
from database import Base, get_db

TEST_DATABASE_URL = "sqlite:///./test_users.db"
engine = create_engine(TEST_DATABASE_URL, connect_args={"check_same_thread": False})
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def override_get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()


app.dependency_overrides[get_db] = override_get_db


@pytest.fixture(autouse=True)
def setup_database():
    Base.metadata.create_all(bind=engine)
    yield
    Base.metadata.drop_all(bind=engine)


client = TestClient(app)


def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_register_user():
    response = client.post(
        "/users/register",
        json={"username": "testuser", "email": "test@example.com", "password": "testpass123"},
    )
    assert response.status_code == 201
    data = response.json()
    assert data["username"] == "testuser"
    assert data["email"] == "test@example.com"
    assert "hashed_password" not in data  # Should not expose password


def test_login_user():
    # Register first
    client.post(
        "/users/register",
        json={"username": "logintest", "email": "login@test.com", "password": "pass123"},
    )

    # Login
    response = client.post(
        "/users/login",
        data={"username": "logintest", "password": "pass123"},
        headers={"Content-Type": "application/x-www-form-urlencoded"},
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"


def test_get_current_user():
    # Register and login
    client.post(
        "/users/register",
        json={"username": "metest", "email": "me@test.com", "password": "pass123"},
    )
    login_response = client.post(
        "/users/login",
        data={"username": "metest", "password": "pass123"},
        headers={"Content-Type": "application/x-www-form-urlencoded"},
    )
    token = login_response.json()["access_token"]

    # Get current user
    response = client.get(
        "/users/me", headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["username"] == "metest"


def test_list_users():
    # Register and login
    client.post(
        "/users/register",
        json={"username": "listuser", "email": "list@test.com", "password": "pass123"},
    )
    login_response = client.post(
        "/users/login",
        data={"username": "listuser", "password": "pass123"},
        headers={"Content-Type": "application/x-www-form-urlencoded"},
    )
    token = login_response.json()["access_token"]

    # List users (requires authentication)
    response = client.get(
        "/users/", headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 200
    assert len(response.json()) >= 1


def test_delete_user():
    # Register and login
    client.post(
        "/users/register",
        json={"username": "deletetest", "email": "delete@test.com", "password": "pass123"},
    )
    login_response = client.post(
        "/users/login",
        data={"username": "deletetest", "password": "pass123"},
        headers={"Content-Type": "application/x-www-form-urlencoded"},
    )
    token = login_response.json()["access_token"]

    # Get user ID
    user_response = client.get(
        "/users/me", headers={"Authorization": f"Bearer {token}"}
    )
    user_id = user_response.json()["id"]

    # Delete user
    response = client.delete(
        f"/users/{user_id}", headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 204