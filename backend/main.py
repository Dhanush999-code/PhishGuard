from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict, Any
import os
import pandas as pd

from schemas import (
    ScanRequest, ScanResponse, PredictRequest, PredictResponse,
    BatchPredictRequest, BatchPredictResponse, ModelInfo,
    FeatureImportanceResponse, DatasetSample
)
from url_analyzer import URLAnalyzer
from model_handler import ModelHandler

app = FastAPI(title="PhishGuard API")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize components
analyzer = URLAnalyzer()
model_handler = ModelHandler()

# Load some dataset samples for the "Full Feature Analysis" page
DATASET_PATH = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'dataset', 'Training Dataset.arff'))

def load_samples(n=10):
    try:
        attrs, data, in_data = [], [], False
        with open(DATASET_PATH, 'r', encoding='utf-8', errors='replace') as f:
            for raw in f:
                line = raw.strip()
                if not line or line.startswith('%'):
                    continue
                if line.lower().startswith('@attribute'):
                    attrs.append(line.split(None, 2)[1])
                elif line.lower().startswith('@data'):
                    in_data = True
                elif in_data:
                    data.append([v.strip() for v in line.split(',')])
                    if len(data) >= 100: # Get a pool of 100
                        break

        samples = []
        for i, row in enumerate(data[:n]):
            feats = {}
            for name, val in zip(attrs[:-1], row[:-1]):
                feats[name] = int(float(val))
            samples.append(DatasetSample(id=i, features=feats, actual_result=int(float(row[-1]))))
        return samples
    except Exception as e:
        print(f"Error loading samples: {e}")
        return []

samples_pool = load_samples(20)

@app.get("/api/health")
async def health():
    return {"status": "healthy", "model_loaded": model_handler.main_pipeline is not None}

@app.post("/api/scan", response_model=ScanResponse)
async def scan(request: ScanRequest):
    try:
        features = analyzer.extract_features(request.url)
        prediction_result = model_handler.predict_url_only(features)

        if "error" in prediction_result:
            raise HTTPException(status_code=500, detail=prediction_result["error"])

        return ScanResponse(
            url=request.url,
            prediction=prediction_result["prediction"],
            probability=prediction_result["probability"],
            features_extracted=features,
            is_url_only=True,
            status=prediction_result["status"]
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/predict", response_model=PredictResponse)
async def predict(request: PredictRequest):
    try:
        result = model_handler.predict_full(request.features)
        if "error" in result:
            raise HTTPException(status_code=500, detail=result["error"])
        return PredictResponse(**result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/batch-predict", response_model=BatchPredictResponse)
async def batch_predict(request: BatchPredictRequest):
    try:
        results = []
        for sample in request.samples:
            result = model_handler.predict_full(sample)
            results.append(PredictResponse(**result))
        return BatchPredictResponse(results=results)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/model-info", response_model=List[ModelInfo])
async def get_model_info():
    return [
        ModelInfo(**model_handler.get_model_info(url_only=True)),
        ModelInfo(**model_handler.get_model_info(url_only=False))
    ]

@app.get("/api/feature-importance", response_model=FeatureImportanceResponse)
async def get_feature_importance():
    return FeatureImportanceResponse(importances=model_handler.get_feature_importances())

@app.get("/api/samples", response_model=List[DatasetSample])
async def get_samples():
    return samples_pool

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
