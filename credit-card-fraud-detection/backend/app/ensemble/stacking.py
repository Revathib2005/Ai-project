from sklearn.ensemble import StackingClassifier
from sklearn.linear_model import LogisticRegression
import joblib
import os
from app.core.config import settings

class StackingEnsemble:
    def __init__(self, estimators):
        # estimators is a list of (name, model) tuples
        self.estimators = estimators
        self.final_estimator = LogisticRegression()
        self.model = StackingClassifier(estimators=self.estimators, final_estimator=self.final_estimator)
        self.model_path = os.path.join(settings.MODEL_DIR, "stacking_model.pkl")

    def train(self, X_train, y_train):
        print("Training Stacking Ensemble...")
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
            raise FileNotFoundError("Stacking Model not found")
