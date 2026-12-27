# PhishGuard — Intelligent Phishing Website Detection System

PhishGuard is a comprehensive, production-grade cybersecurity web application designed to detect phishing websites using machine learning and UCI research standards. It provides two distinct prediction modes: rapid **URL Screening Mode** and advanced **Full Feature Analysis Mode**, backed by a FastAPI backend and a React + Tailwind CSS frontend.

---

## Architecture & Project Structure

```
PhishGuard/
├── backend/
│   ├── main.py            # FastAPI application endpoints
│   ├── model_handler.py   # Model loading and prediction logic
│   ├── url_analyzer.py    # URL structural feature extraction engine
│   ├── schemas.py         # Pydantic data validation schemas
│   └── requirements.txt   # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # LandingPage, ScannerPage, InsightsPage
│   │   ├── App.jsx        # Main router and layout
│   │   └── index.css      # Tailwind styling and custom utilities
│   ├── package.json
│   └── vite.config.js
├── models/
│   ├── phishing_model.pkl # Original trained Random Forest pipeline
│   └── url_only_model.joblib # Lightweight screener model
├── dataset/
│   └── Training Dataset.arff # UCI Phishing Websites dataset (11,055 rows)
└── README.md
```

---

## Key Features

1. **Two Distinct Prediction Modes**:
   - **URL Screening Mode**: Extracts 9 structural features directly from a URL string (IP address, length, shorteners, `@` symbol, redirects, prefix/suffix dashes, subdomains, HTTPS token, port) and evaluates them via a lightweight classifier without visiting or executing live scripts.
   - **Full Feature Analysis Mode**: Leverages the original 30-feature Random Forest pipeline (`phishing_model.pkl`) using complete attribute input forms or dataset benchmark samples.
2. **Transparent Model Insights**:
   - Historical evaluation metrics (Accuracy, Precision, Recall, F1) clearly distinguished from live verification.
   - Interactive feature importance chart powered by Recharts.
   - Dataset overview and model limitations.
3. **Security & Privacy First**:
   - No arbitrary URLs are automatically visited or executed.
   - No sensitive URLs are exposed to third-party services.
   - Session-based scan history stored locally in memory without permanent persistence.

---

## Setup & Launch Instructions (VS Code / Terminal)

### Prerequisites
- Python 3.8+ (with `numpy`, `scikit-learn`, `joblib`, `fastapi`, `uvicorn`)
- Node.js 18+ and npm

### 1. Backend Setup & Run
Open a terminal in VS Code and run:
```bash
cd backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
# source venv/bin/activate

pip install -r requirements.txt
python main.py
```
The FastAPI backend will start at `http://localhost:8000`.

### 2. Frontend Setup & Run
Open a second terminal in VS Code and run:
```bash
cd frontend
npm install
npm run dev
```
The Vite development server will start at `http://localhost:3000`.

---

## License & Attribution

Co-Authored-By: Claude Code <noreply@anthropic.com>
🤖 Generated with [Claude Code](https://claude.com/claude-code)
