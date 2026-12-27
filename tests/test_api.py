import sys
import os

# Add backend directory to path so it's a package
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'backend')))

from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_health():
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["model_loaded"] is True

def test_scan_url():
    response = client.post("/api/scan", json={"url": "https://example.com"})
    assert response.status_code == 200
    data = response.json()
    assert "prediction" in data
    assert "probability" in data
    assert "features_extracted" in data
    assert data["is_url_only"] is True

def test_predict_full():
    # Dummy 30 features
    features = {
        "having_IP_Address": -1, "URL_Length": -1, "Shortining_Service": -1,
        "having_At_Symbol": -1, "double_slash_redirecting": -1, "Prefix_Suffix": -1,
        "having_Sub_Domain": -1, "SSLfinal_State": 1, "Domain_registeration_length": 1,
        "Favicon": 1, "port": -1, "HTTPS_token": -1, "Request_URL": 1,
        "URL_of_Anchor": 1, "Links_in_tags": 1, "SFH": 1, "Submitting_to_email": 1,
        "Abnormal_URL": 1, "Redirect": 0, "on_mouseover": 1, "RightClick": 1,
        "popUpWidnow": 1, "Iframe": 1, "age_of_domain": 1, "DNSRecord": 1,
        "web_traffic": 1, "Page_Rank": 1, "Google_Index": 1,
        "Links_pointing_to_page": 1, "Statistical_report": 1
    }
    response = client.post("/api/predict", json={"features": features})
    assert response.status_code == 200
    data = response.json()
    assert "prediction" in data
    assert "probability" in data

def test_model_info():
    response = client.get("/api/model-info")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 2
    assert data[0]["is_url_only"] is True
    assert data[1]["is_url_only"] is False
