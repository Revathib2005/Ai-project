# Credit Card Fraud Detection - Hybrid Multi-Stage Framework

## Overview
A comprehensive full-stack machine learning application designed to detect fraudulent credit card transactions using a hybrid multi-stage framework. This project addresses class imbalance and leverages ensemble learning for high accuracy.

## Features
- **Hybrid Sampling**: Uses SMOTE and Tomek Links to handle imbalanced data.
- **Ensemble Learning**: Stacking classifier combining LR, SVM, RF, XGBoost, and KNN.
- **Deep Learning**: Integration of DNN for complex pattern recognition.
- **Interactive UI**: React-based dashboard for real-time prediction and analytics.
- **REST API**: Fast and scalable API built with FastAPI.

## Tech Stack
- **Frontend**: React 18, Vite, Tailwind CSS, Chart.js, Axios
- **Backend**: FastAPI, Uvicorn, Pydantic
- **Machine Learning**: Scikit-learn, XGBoost, TensorFlow/Keras, Imbalanced-learn, Pandas, NumPy

## Getting Started

### Prerequisites
- Node.js (v16+)
- Python (3.9+)

### Installation

#### 1. Backend Setup
```bash
cd backend
# Create virtual environment (optional but recommended)
python -m venv venv
# Activate venv (Windows)
.\venv\Scripts\activate
# Activate venv (Mac/Linux)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn app.main:app --reload
```

#### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Usage
1. Open the frontend at `http://localhost:5173`.
2. Navigate to "Predict" to test transaction data.
3. Use the "Dashboard" to view model performance metrics.

## Project Structure
- `backend/app/models`: content ML model wrappers.
- `backend/app/preprocessing`: Data cleaning and transformation logic.
- `backend/app/ensemble`: Stacking and cost function logic.
- `frontend/src/pages`: Main application views.
- `frontend/src/components`: Reusable UI components.

## License
MIT
