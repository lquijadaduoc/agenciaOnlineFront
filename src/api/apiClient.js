import axios from 'axios';
import authManager from '../auth/authManager';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  },
  timeout: 15000,
  withCredentials: false
});

// Request interceptor: add Authorization header if available
apiClient.interceptors.request.use((cfg) => {
  try {
    const token = authManager.getBackendToken();
    if (token) cfg.headers = { ...cfg.headers, Authorization: `Bearer ${token}` };
  } catch (err) {}
  return cfg;
});

// Response interceptor: if 401, try refresh once and retry request
apiClient.interceptors.response.use(
  (r) => r,
  async (error) => {
    const originalRequest = error.config;
    if (!originalRequest) return Promise.reject(error);

    if (error.response && error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        await authManager.refreshBackendToken();
        const token = authManager.getBackendToken();
        if (token) {
          originalRequest.headers = { ...originalRequest.headers, Authorization: `Bearer ${token}` };
        }
        return apiClient(originalRequest);
      } catch (refreshErr) {
        authManager.callOnLogout();
        return Promise.reject(refreshErr);
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;
