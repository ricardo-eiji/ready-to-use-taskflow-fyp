from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

EMAIL = "realuser@example.com"
PASSWORD = "StrongPassword123!"

def test_register():
    response = client.post(
        "/users/register",
        json={
            "email": EMAIL,
            "password": PASSWORD
        }
    )
    assert response.status_code in (200, 201)

def test_login():
    response = client.post(
        "/users/login",
        data={
            "username": EMAIL,
            "password": PASSWORD
        }
    )
    assert response.status_code == 200
    assert "access_token" in response.json()

def test_protected_endpoint():
    login = client.post(
        "/users/login",
        data={
            "username": EMAIL,
            "password": PASSWORD
        }
    )
    token = login.json()["access_token"]

    response = client.get(
        "/users",
        headers={
            "Authorization": f"Bearer {token}"
        }
    )
    assert response.status_code == 200
