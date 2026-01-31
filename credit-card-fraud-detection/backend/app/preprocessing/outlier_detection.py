from sklearn.ensemble import IsolationForest

class OutlierDetector:
    def __init__(self, contamination=0.01):
        self.model = IsolationForest(contamination=contamination, random_state=42)

    def fit_predict(self, X):
        # Returns -1 for outliers, 1 for inliers
        return self.model.fit_predict(X)

    def remove_outliers(self, df):
        # Assume df has features + class. We usually only remove outliers from training data
        # For simplicity, let's assume specific columns or whole df
        # This is a placeholder for the logic
        preds = self.fit_predict(df.drop('Class', axis=1))
        return df[preds == 1]
