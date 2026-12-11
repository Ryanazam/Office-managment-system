import axios from 'axios';

const api = axios.create({
    baseURL: `http://${window.location.hostname}:import.meta.env.VITE_API_URL/api`, // Dynamically point to whatever host user accessed
});

// Add a request interceptor to include the JWT token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;
