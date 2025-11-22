import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health():
    r = client.get("/health")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"

def test_list_characters_default():
    r = client.get("/characters")
    assert r.status_code == 200
    data = r.json()
    assert "total" in data and data["total"] >= 3
    assert len(data["results"]) <= data["per_page"]

def test_search_characters():
    r = client.get("/characters", params={"search": "Leia"})
    assert r.status_code == 200
    payload = r.json()
    assert any(c["name"] == "Leia Organa" for c in payload["results"])  # found

def test_featured_endpoint():
    r = client.get("/characters/featured")
    assert r.status_code == 200
    names = [c["name"] for c in r.json()]
    assert "Leia Organa" in names

def test_create_and_delete_character():
    new_char = {
        "name": "Test Person",
        "gender": "Unknown",
        "summary": "Just for testing",
    }
    create = client.post("/characters", json=new_char)
    assert create.status_code == 201
    cid = create.json()["id"]

    delete = client.delete(f"/characters/{cid}")
    assert delete.status_code == 204

    missing = client.get(f"/characters/{cid}")
    assert missing.status_code == 404
