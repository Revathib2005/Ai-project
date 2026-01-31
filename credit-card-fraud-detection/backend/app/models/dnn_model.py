import tensorflow as tf
from tensorflow.keras.models import Sequential, load_model
from tensorflow.keras.layers import Dense, Dropout
import os
from app.core.config import settings
import numpy as np

class DNNModel:
    def __init__(self, input_dim=None):
        self.model_path = os.path.join(settings.MODEL_DIR, "dnn_model.h5")
        if input_dim:
            self.model = self._build_model(input_dim)
        else:
            self.model = None

    def _build_model(self, input_dim):
        model = Sequential([
            Dense(64, activation='relu', input_dim=input_dim),
            Dropout(0.2),
            Dense(32, activation='relu'),
            Dropout(0.2),
            Dense(1, activation='sigmoid')
        ])
        model.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])
        return model

    def train(self, X_train, y_train, epochs=10, batch_size=32):
        print("Training DNN...")
        if self.model is None:
            self.model = self._build_model(X_train.shape[1])
        self.model.fit(X_train, y_train, epochs=epochs, batch_size=batch_size, verbose=1)
        self.save()

    def predict(self, X):
        return (self.model.predict(X) > 0.5).astype("int32")

    def predict_proba(self, X):
        return self.model.predict(X)

    def save(self):
        self.model.save(self.model_path)

    def load(self):
        if os.path.exists(self.model_path):
            self.model = load_model(self.model_path)
        else:
            raise FileNotFoundError("DNN Model not found")
