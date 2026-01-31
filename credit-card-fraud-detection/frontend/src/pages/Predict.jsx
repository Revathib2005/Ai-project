import React, { useState } from 'react';
import FraudForm from '../components/FraudForm';
import PredictionCard from '../components/PredictionCard';
import Loader from '../components/Loader';
import { predictFraud } from '../services/api';

const Predict = () => {
    const [result, setResult] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const handlePrediction = async (features) => {
        setIsLoading(true);
        setError(null);
        setResult(null);
        try {
            const data = await predictFraud(features);
            setResult(data);
        } catch (err) {
            setError("Failed to get prediction. Please ensure backend is running.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto py-8">
            <h1 className="text-3xl font-bold mb-8 text-center text-gray-900">Fraud Prediction</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h2 className="text-xl font-semibold mb-4 text-gray-700">Enter Transaction Data</h2>
                    <FraudForm onSubmit={handlePrediction} isLoading={isLoading} />
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-4 text-gray-700">Analysis Result</h2>
                    {isLoading && <Loader text="Processing transaction..." />}
                    {error && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                            <span className="block sm:inline">{error}</span>
                        </div>
                    )}
                    {!isLoading && !error && !result && (
                        <div className="bg-gray-50 border border-dashed border-gray-300 rounded-lg h-64 flex items-center justify-center text-gray-400">
                            Results will appear here
                        </div>
                    )}
                    <PredictionCard result={result} />
                </div>
            </div>
        </div>
    );
};

export default Predict;
