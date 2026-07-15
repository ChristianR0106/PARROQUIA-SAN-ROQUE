import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000', // Cambia esto por la URL de tu backend NestJS
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor: agrega el token automáticamente a cada petición
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor: si el token expira (401), cierra sesión automáticamente
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;