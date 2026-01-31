import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const predictFraud = async (data) => {
    try {
        const response = await api.post('/predict', { features: data });
        return response.data;
    } catch (error) {
        console.error("Error predicting fraud:", error);
        throw error;
    }
};

export const checkHealth = async () => {
    try {
        const response = await api.get('/health');
        return response.data;
    } catch (error) {
        console.error("Health check failed:", error);
        throw error;
    }
};

export default api;
