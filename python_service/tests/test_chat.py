from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_chat_endpoint():
    # Envoie une question connue à l'API
    response = client.post("/chat", json={"message": "Qu’est-ce que l’EBITDA ?"})
    data = response.json()

    # Vérifie que la requête fonctionne
    assert response.status_code == 200
    assert "answer" in data
    assert isinstance(data["answer"], str)
    assert "sources" in data
    assert isinstance(data["sources"], list)
