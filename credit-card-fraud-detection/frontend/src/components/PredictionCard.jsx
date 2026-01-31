import React from 'react';
import { AlertTriangle, CheckCircle } from 'lucide-react';

const PredictionCard = ({ result }) => {
    if (!result) return null;

    const { is_fraud, probability, model_used } = result;
    const isHighRisk = is_fraud;

    return (
        <div className={`mt-6 p-6 rounded-lg shadow-lg border-l-4 ${isHighRisk ? 'bg-red-50 border-red-500' : 'bg-green-50 border-green-500'}`}>
            <div className="flex items-start">
                <div className="flex-shrink-0">
                    {isHighRisk ? (
                        <AlertTriangle className="h-6 w-6 text-red-500" />
                    ) : (
                        <CheckCircle className="h-6 w-6 text-green-500" />
                    )}
                </div>
                <div className="ml-3 w-full">
                    <h3 className={`text-lg font-medium ${isHighRisk ? 'text-red-800' : 'text-green-800'}`}>
                        {isHighRisk ? 'Potential Fraud Detected' : 'Transaction Appears Legitimate'}
                    </h3>
                    <div className={`mt-2 text-sm ${isHighRisk ? 'text-red-700' : 'text-green-700'}`}>
                        <p className="mb-1">
                            <span className="font-semibold">Probability:</span> {(probability * 100).toFixed(2)}%
                        </p>
                        <p>
                            <span className="font-semibold">Model Used:</span> {model_used}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PredictionCard;
