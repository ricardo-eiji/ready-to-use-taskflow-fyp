from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def create_user_and_login(client):
    client.post("/users/", json={
        "username": "testuser",
        "email": "test@test.com",
        "password": "password123"
    })

    login = client.post("/users/login", data={
        "username": "testuser",
        "password": "password123"
    })

    token = login.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


def register_user(email="test@example.com", password="password123"):
    return client.post(
        "/users/register",
        json={"email": email, "password": password}
    )

def login_user(email="test@example.com", password="password123"):
    return client.post(
        "/users/login",
        data={"username": email, "password": password}
    )

def get_auth_headers():
    register_user()
    response = login_user()
    token = response.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}

def test_register_user():
    response = register_user("new@example.com", "password123")
    assert response.status_code == 201

def test_login_user():
    register_user("login@example.com", "password123")
    response = login_user("login@example.com", "password123")
    assert response.status_code == 200
    assert "access_token" in response.json()

def test_get_users():
    headers = get_auth_headers()
    response = client.get("/users", headers=headers)
    assert response.status_code == 200

def test_delete_user():
    headers = get_auth_headers()
    response = client.delete("/users/1", headers=headers)
    assert response.status_code in (200, 204)

def test_list_users():
    headers = create_user_and_login(client)
    response = client.get("/users/", headers=headers)
    assert response.status_code == 200

