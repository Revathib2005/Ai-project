import os

class Settings:
    PROJECT_NAME: str = "Credit Card Fraud Detection API"
    PROJECT_VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"
    
    # Paths
    BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    MODEL_DIR = os.path.join(BASE_DIR, "app", "models_saved") 
    DATA_PATH = os.path.join(BASE_DIR, "data", "raw", "creditcard.csv")

    # Ensure model directory exists
    os.makedirs(MODEL_DIR, exist_ok=True)

settings = Settings()
