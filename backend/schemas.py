from pydantic import BaseModel, Field
from typing import List, Dict, Optional, Any

class ScanRequest(BaseModel):
    url: str

class PredictRequest(BaseModel):
    features: Dict[str, int]

class BatchPredictRequest(BaseModel):
    samples: List[Dict[str, int]]

class FeatureInfo(BaseModel):
    name: str
    description: str
    importance: float
    domain: List[int]

class ModelInfo(BaseModel):
    name: str
    version: str
    accuracy: float
    precision: float
    recall: float
    f1: float
    features: List[str]
    label_mapping: Dict[str, str]
    is_url_only: bool

class ScanResponse(BaseModel):
    url: str
    prediction: str
    probability: float
    features_extracted: Dict[str, int]
    is_url_only: bool
    status: str # "likely phishing", "likely legitimate", "inconclusive"

class PredictResponse(BaseModel):
    prediction: str
    probability: float
    status: str

class BatchPredictResponse(BaseModel):
    results: List[PredictResponse]

class FeatureImportanceResponse(BaseModel):
    importances: Dict[str, float]

class DatasetSample(BaseModel):
    id: int
    features: Dict[str, int]
    actual_result: int
