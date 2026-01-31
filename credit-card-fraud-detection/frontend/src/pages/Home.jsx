import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, BarChart2, Zap } from 'lucide-react';

const Home = () => {
    return (
        <div className="flex flex-col items-center">
            {/* Hero Section */}
            <section className="w-full py-16 md:py-24 text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
                    Advanced Credit Card <br className="hidden md:block" />
                    <span className="text-primary">Fraud Detection System</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10">
                    Protecting transactions with a Hybrid Multi-Stage Machine Learning Framework.
                    Real-time analysis using Ensemble Models and Deep Learning.
                </p>
                <div className="flex justify-center space-x-4">
                    <Link to="/predict" className="bg-primary text-white hover:bg-blue-600 px-8 py-3 rounded-lg font-semibold text-lg transition duration-200">
                        Try Demo
                    </Link>
                    <Link to="/about" className="bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 px-8 py-3 rounded-lg font-semibold text-lg transition duration-200">
                        Learn More
                    </Link>
                </div>
            </section>

            {/* Features Section */}
            <section className="w-full max-w-6xl py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                    <div className="bg-blue-100 p-3 rounded-full mb-4">
                        <ShieldCheck className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Hybrid Framework</h3>
                    <p className="text-gray-600">
                        Combines multiple ML algorithms (XGBoost, SVM, RF) with Deep Neural Networks for superior accuracy.
                    </p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                    <div className="bg-green-100 p-3 rounded-full mb-4">
                        <Zap className="w-8 h-8 text-secondary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Real-time Analysis</h3>
                    <p className="text-gray-600">
                        Instant fraud scoring with optimized inference time for high-throughput transaction processing.
                    </p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                    <div className="bg-purple-100 p-3 rounded-full mb-4">
                        <BarChart2 className="w-8 h-8 text-accent" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Advanced Sampling</h3>
                    <p className="text-gray-600">
                        Handles class imbalance using SMOTE and Hybrid Boundary-Aware techniques for robust detection.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default Home;
