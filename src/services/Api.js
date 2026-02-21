import axios from 'axios';
import { storage } from '../utils/Storage';
import Constants from 'expo-constants';

// Dynamically determine backend host for device / emulator / web
const debuggerHost = Constants.manifest?.debuggerHost || '';
const deviceIp = debuggerHost ? debuggerHost.split(':')[0] : 'localhost';
export const BASE_URL = `http://${deviceIp}:5000/api`;

const api = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add token
api.interceptors.request.use(
    async (config) => {
        const token = await storage.getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        console.error('API Request Error:', error.message || error);
        return Promise.reject(error);
    }
);

export default api;