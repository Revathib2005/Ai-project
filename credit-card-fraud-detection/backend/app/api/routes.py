from fastapi import APIRouter, HTTPException
from app.api.schemas import TransactionInput, PredictionResponse
import random # Placeholder for now

router = APIRouter()

@router.post("/predict", response_model=PredictionResponse)
def predict_fraud(data: TransactionInput):
    # TODO: Load trained model and predict
    # Placeholder logic
    
    # Example: dummy probability
    dummy_prob = random.random()
    is_fraud = dummy_prob > 0.5
    
    return PredictionResponse(
        probability=dummy_prob,
        is_fraud=is_fraud,
        model_used="Placeholder_Model"
    )
