import React from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

const Dashboard = () => {
    // Dummy data for visualization
    const modelPerformanceData = {
        labels: ['Logistic Regression', 'SVM', 'Random Forest', 'XGBoost', 'DNN', 'Hybrid Ensemble'],
        datasets: [
            {
                label: 'Accuracy',
                data: [0.94, 0.96, 0.98, 0.985, 0.97, 0.992],
                backgroundColor: 'rgba(59, 130, 246, 0.6)',
            },
            {
                label: 'Recall (Fraud)',
                data: [0.88, 0.90, 0.93, 0.95, 0.94, 0.97],
                backgroundColor: 'rgba(16, 185, 129, 0.6)',
            },
        ],
    };

    const fraudDistributionData = {
        labels: ['Legitimate', 'Fraudulent'],
        datasets: [
            {
                data: [99.8, 0.2],
                backgroundColor: [
                    'rgba(59, 130, 246, 0.6)',
                    'rgba(239, 68, 68, 0.6)',
                ],
                borderColor: [
                    'rgba(59, 130, 246, 1)',
                    'rgba(239, 68, 68, 1)',
                ],
                borderWidth: 1,
            },
        ],
    };

    return (
        <div className="py-8">
            <h1 className="text-3xl font-bold mb-8 text-gray-900">Analytics Dashboard</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Model Performance Chart */}
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <h2 className="text-xl font-semibold mb-6 text-gray-800">Model Performance Comparison</h2>
                    <Bar
                        data={modelPerformanceData}
                        options={{
                            responsive: true,
                            plugins: {
                                legend: {
                                    position: 'top',
                                },
                            },
                        }}
                    />
                </div>

                {/* Fraud Distribution Chart */}
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center">
                    <h2 className="text-xl font-semibold mb-6 text-gray-800">Dataset Distribution (Imbalance)</h2>
                    <div className="w-2/3">
                        <Doughnut data={fraudDistributionData} />
                    </div>
                    <p className="mt-6 text-sm text-gray-600 text-center">
                        The dataset is highly imbalanced, which is why we use advanced sampling techniques like SMOTE and Hybrid Sampling.
                    </p>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
                <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-blue-500">
                    <p className="text-gray-500 text-sm font-medium">Total Transactions Analyzed</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">284,807</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-red-500">
                    <p className="text-gray-500 text-sm font-medium">Fraud Detected</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">492</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-green-500">
                    <p className="text-gray-500 text-sm font-medium">Best Model Accuracy</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">99.92%</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-purple-500">
                    <p className="text-gray-500 text-sm font-medium">Preprocessing Time</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">~1.2s</p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
