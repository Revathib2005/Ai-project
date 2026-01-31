import pandas as pd
from app.core.config import settings

def load_data():
    """Load credit card data from CSV"""
    try:
        df = pd.read_csv(settings.DATA_PATH)
        return df
    except FileNotFoundError:
        print(f"File not found at {settings.DATA_PATH}")
        return pd.DataFrame() # Return empty if not found, or handle error
