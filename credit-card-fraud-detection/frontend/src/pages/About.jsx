import React from 'react';

const About = () => {
    return (
        <div className="max-w-4xl mx-auto py-12">
            <h1 className="text-3xl font-bold mb-8 text-gray-900 border-b pb-4">About the Project</h1>

            <div className="prose prose-lg text-gray-700">
                <p className="mb-6">
                    This project implements a <strong>Hybrid Multi-Stage Machine Learning Framework</strong> for Credit Card Fraud Detection.
                    It is designed to address the challenges of highly imbalanced datasets and the need for real-time processing in financial systems.
                </p>

                <h3 className="text-xl font-semibold mb-3 text-gray-900">Key Technologies</h3>
                <ul className="list-disc pl-6 mb-6 space-y-2">
                    <li><strong>Backend:</strong> Python, FastAPI, Scikit-learn, TensorFlow/Keras, XGBoost</li>
                    <li><strong>Frontend:</strong> React, Vite, Tailwind CSS, Chart.js</li>
                    <li><strong>Data Handling:</strong> Pandas, NumPy, Imbalanced-learn</li>
                </ul>

                <h3 className="text-xl font-semibold mb-3 text-gray-900">Methodology</h3>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
                    <ol className="list-decimal pl-6 space-y-4">
                        <li>
                            <strong>Data Preprocessing:</strong> Handling missing values, scaling features, and outlier detection using Isolation Forest.
                        </li>
                        <li>
                            <strong>Sampling Strategy:</strong> Utilizing Hybrid Sampling (SMOTE + Tomek Links) to balance the dataset and clarify decision boundaries.
                        </li>
                        <li>
                            <strong>Model Training:</strong> Training diverse base classifiers (LR, SVM, RF, XGB, KNN, DNN).
                        </li>
                        <li>
                            <strong>Ensemble Stacking:</strong> Combining base models using a meta-classifier to improve overall performance and reduce false positives.
                        </li>
                    </ol>
                </div>

                <p>
                    The system provides an interactive dashboard to visualize model performance metrics and a real-time prediction interface for testing transaction data.
                </p>
            </div>
        </div>
    );
};

export default About;
