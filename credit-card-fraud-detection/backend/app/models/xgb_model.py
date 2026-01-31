import xgboost as xgb
import joblib
import os
from app.core.config import settings

class XGBModel:
    def __init__(self):
        self.model = xgb.XGBClassifier(use_label_encoder=False, eval_metric='logloss')
        self.model_path = os.path.join(settings.MODEL_DIR, "xgb_model.pkl")

    def train(self, X_train, y_train):
        print("Training XGBoost...")
        self.model.fit(X_train, y_train)
        self.save()

    def predict(self, X):
        return self.model.predict(X)

    def predict_proba(self, X):
        return self.model.predict_proba(X)

    def save(self):
        joblib.dump(self.model, self.model_path)

    def load(self):
        if os.path.exists(self.model_path):
            self.model = joblib.load(self.model_path)
        else:
            raise FileNotFoundError("XGB Model not found")
