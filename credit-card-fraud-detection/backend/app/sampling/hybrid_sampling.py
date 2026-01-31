from imblearn.combine import SMOTETomek

class HybridSampler:
    def __init__(self, random_state=42):
        # SMOTETomek combines SMOTE (over-sampling) and Tomek links (under-sampling)
        # to clear the boundary
        self.hybrid = SMOTETomek(random_state=random_state)

    def fit_resample(self, X, y):
        return self.hybrid.fit_resample(X, y)
