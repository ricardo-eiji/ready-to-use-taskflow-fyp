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

def test_create_user():
    response = client.post("/users/", json={
        "username": "testuser",
        "email": "test@example.com"
    })
    assert response.status_code == 201
    data = response.json()
    assert data["username"] == "testuser"
    assert data["email"] == "test@example.com"

def test_list_users():
    client.post("/users/", json={"username": "user1", "email": "user1@test.com"})
    client.post("/users/", json={"username": "user2", "email": "user2@test.com"})
    response = client.get("/users/")
    assert response.status_code == 200
    assert len(response.json()) == 2

def test_get_user():
    create_response = client.post("/users/", json={
        "username": "gettest",
        "email": "get@test.com"
    })
    user_id = create_response.json()["id"]
    response = client.get(f"/users/{user_id}")
    assert response.status_code == 200
    assert response.json()["username"] == "gettest"

def test_delete_user():
    create_response = client.post("/users/", json={
        "username": "deleteme",
        "email": "delete@test.com"
    })
    user_id = create_response.json()["id"]
    response = client.delete(f"/users/{user_id}")
    assert response.status_code == 204