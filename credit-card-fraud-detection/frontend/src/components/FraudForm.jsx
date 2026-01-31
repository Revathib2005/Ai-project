import React, { useState } from 'react';

const FraudForm = ({ onSubmit, isLoading }) => {
    const [formData, setFormData] = useState({
        features: Array(30).fill(0).join(', ') // Simple text input for now, or multiple inputs
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Parse the comma separated string to array of floats
        try {
            const featureArray = formData.features.split(',').map(num => parseFloat(num.trim()));
            if (featureArray.some(isNaN)) {
                alert("Please enter valid numbers separated by commas.");
                return;
            }
            onSubmit(featureArray);
        } catch (error) {
            alert("Invalid input format");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Transaction Details</h3>
            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="features">
                    Features (V1-V28, Amount, Time) - Comma Separated
                </label>
                <textarea
                    name="features"
                    id="features"
                    value={formData.features}
                    onChange={handleChange}
                    rows="5"
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline resize-none"
                    placeholder="Example: 1.2, -0.5, 2.1, ..."
                />
                <p className="text-xs text-gray-500 mt-1">
                    Enter 30 numeric values separated by commas.
                </p>
            </div>
            <div className="flex items-center justify-end">
                <button
                    type="submit"
                    disabled={isLoading}
                    className={`bg-primary hover:bg-blue-600 text-white font-bold py-2 px-6 rounded focus:outline-none focus:shadow-outline transition duration-150 ease-in-out ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {isLoading ? 'Analyzing...' : 'Detect Fraud'}
                </button>
            </div>
        </form>
    );
};

export default FraudForm;
