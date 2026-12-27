# PhishGuard — Intelligent Phishing Website Detection System

PhishGuard is a machine learning-based cybersecurity web application designed to identify potentially phishing websites through structured feature analysis and URL-based screening.

The application combines Random Forest classification, a FastAPI backend, and an interactive React frontend to provide predictions, model insights, and explainable analysis.

## Live Demo

[Launch PhishGuard](https://phishguard-frontend-xayo.onrender.com/)

### Deployment

- Frontend: Render
- Backend: Render (FastAPI)
- Model Inference: Random Forest
- Hosting: Cloud-based deployment

Note: The backend may take a moment to start due to
Render's free-tier cold start.


## Features

- **URL Screening:** Rapid analysis using nine structural URL characteristics.
- **Full Feature Analysis:** Advanced classification using the trained 30-feature Random Forest model.
- **Model Insights:** Interactive model performance and feature importance visualizations.
- **Prediction Results:** Phishing probability and classification status.
- **Scan History:** Session-based history of scanned URLs.
- **Responsive Interface:** Modern cybersecurity-themed dashboard built with React and Tailwind CSS.
- **Local Inference:** Predictions are performed locally without requiring external API keys.

## Technology Stack

| Category | Technologies |
|---|---|
| Programming Language | Python, JavaScript |
| Machine Learning | Scikit-learn, Random Forest |
| Data Processing | Pandas, NumPy, SciPy |
| Visualization | Matplotlib, Seaborn, Recharts |
| Backend | FastAPI, Uvicorn, Pydantic |
| Frontend | React.js, Vite, Tailwind CSS |
| API Communication | Axios |
| Model Persistence | Joblib |
| Development Tools | Jupyter Notebook, VS Code, Git |

## Dataset

The project uses the **UCI Phishing Websites Dataset**, containing extracted characteristics of legitimate and phishing websites.

| Attribute | Details |
|---|---|
| Total records | 11,055 |
| Input features | 30 |
| Target variables | 1 |
| Classification type | Binary classification |
| Legitimate records | 6,157 |
| Phishing records | 4,898 |
| File format | ARFF |

**Dataset source:** [UCI Machine Learning Repository – Phishing Websites](https://archive.ics.uci.edu/dataset/327/phishing+websites)

## Machine Learning Workflow

1. Import the ARFF dataset using SciPy.
2. Convert categorical byte values into numerical features.
3. Analyze missing values and duplicate records.
4. Perform exploratory data analysis.
5. Encode the target variable.
6. Split data into training and testing sets using group-aware splitting.
7. Apply appropriate preprocessing and feature scaling.
8. Train and compare Logistic Regression, Decision Tree, and Random Forest classifiers.
9. Evaluate models using accuracy, precision, recall, F1-score, confusion matrix, and ROC-AUC.
10. Perform feature importance analysis.
11. Save the selected model using Joblib.
12. Integrate the trained model into a full-stack web application.

## Model Performance

### Full Feature Random Forest Model

The original model uses 30 input features and 100 decision trees.

| Evaluation Metric | Test Result |
|---|---:|
| Accuracy | 95.23% |
| Precision | 96.72% |
| Recall | 93.81% |
| F1-score | 95.25% |

Random Forest was selected based on its performance during model comparison.

### URL-Only Screening Model

A separate Random Forest classifier performs rapid screening using nine URL characteristics.

| Attribute | Value |
|---|---|
| Input features | 9 |
| Number of trees | 100 |
| Maximum depth | 10 |
| Reported accuracy | 74.17% |

The URL-only screener and the full-feature classifier are separate models. The full model's 95.23% test accuracy does not represent URL-only screening performance.

## System Architecture

```mermaid
flowchart TD
    A[React Frontend] --> B[FastAPI Backend]
    B --> C{Prediction Mode}
    C --> D[URL Feature Extraction]
    C --> E[Full Feature Input]
    D --> F[URL-Only Random Forest]
    E --> G[30-Feature Random Forest Pipeline]
    F --> H[Prediction Results]
    G --> H
    H --> A
```

## Project Structure

```text
PhishGuard/
├── backend/
│   ├── main.py
│   ├── model_handler.py
│   ├── url_analyzer.py
│   ├── schemas.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
├── models/
│   ├── phishing_model.pkl
│   ├── url_only_model.joblib
│   └── url_only_metrics.joblib
├── dataset/
│   └── Training Dataset.arff
├── tests/
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Python 3.12 recommended
- Node.js version compatible with the project's Vite version
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Dhanush999-code/CodeOrbit_PhishGuard.git
cd CodeOrbit_PhishGuard
```

### 2. Set up the backend

Open a terminal in VS Code.

```powershell
cd backend
python -m venv venv
```

Install dependencies on Windows:

```powershell
.\venv\Scripts\python.exe -m pip install -r requirements.txt
.\venv\Scripts\python.exe -m pip install scikit-learn==1.6.1
```

Start the backend:

```powershell
.\venv\Scripts\python.exe main.py
```

Backend URL: `http://localhost:8000`

API documentation: `http://localhost:8000/docs`

**Model compatibility note:** The original Random Forest pipeline was saved using Scikit-learn 1.6.1, while the URL-only model was saved using version 1.4.2. The URL-only model may produce a compatibility warning and should eventually be retrained using the same version as the primary model.

### 3. Set up the frontend

Open a second terminal from the project directory.

```bash
cd frontend
npm install
npm run dev
```

Open the frontend at:

```text
http://localhost:3000
```

Keep both the frontend and backend servers running simultaneously.

## Security and Privacy

- No API keys are required for local model inference.
- Submitted URLs are analyzed as text rather than automatically visited.
- Website scripts are not executed.
- Scan history is maintained for the current session.
- Model predictions are intended for research and educational purposes.

## Limitations

- The original dataset contains pre-extracted website features rather than raw URLs.
- The nine-feature URL screening model cannot detect every modern phishing technique.
- Certain legitimate and phishing URLs may share identical structural feature combinations.
- Model probabilities are not a guarantee of website safety.
- Some URL-derived features are approximations of the original dataset's feature definitions.
- Evaluation results on historical datasets may not represent performance against current phishing threats.

PhishGuard is an educational machine learning prototype and should not be used as a replacement for professional cybersecurity protection.

## Future Enhancements

- Train a dedicated classifier using a larger dataset of labeled raw URLs.
- Implement character-level TF-IDF for URL classification.
- Add domain reputation and brand impersonation analysis.
- Improve model calibration and explainability.
- Integrate optional threat intelligence services.
- Retrain both models under a consistent Scikit-learn version.
- Deploy the application using cloud infrastructure.

## Author

**Avula Dhanush**

B.Tech Computer Science and Engineering — Artificial Intelligence and Machine Learning

Woxsen University, Hyderabad

GitHub: [Dhanush999-code](https://github.com/Dhanush999-code)

## Acknowledgements

- UCI Machine Learning Repository for the Phishing Websites Dataset.
- CodeOrbit Tech for the machine learning internship task.
- Claude Code and ChatGPT for development assistance, debugging, and documentation support.
