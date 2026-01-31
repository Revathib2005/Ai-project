from pydantic import BaseModel
from typing import List, Optional

class TransactionInput(BaseModel):
    # Depending on the dataset, we might have V1-V28 + Amount + Time
    # Allowing list of floats for flexibility or specific fields
    features: List[float]

class PredictionResponse(BaseModel):
    probability: float
    is_fraud: bool
    model_used: str

class HealthResponse(BaseModel):
    status: str
    version: str
