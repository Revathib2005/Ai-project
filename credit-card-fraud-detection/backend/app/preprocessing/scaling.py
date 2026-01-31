from sklearn.preprocessing import StandardScaler, RobustScaler

class Scaler:
    def __init__(self, robust=True):
        self.scaler = RobustScaler() if robust else StandardScaler()

    def fit_transform(self, X):
        return self.scaler.fit_transform(X)

    def transform(self, X):
        return self.scaler.transform(X)
