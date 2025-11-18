import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Market endpoints
export const getMarketData = () => api.get('/market');

// Portfolio endpoints
export const getPortfolio = (userId = '1') => api.get(`/portfolio?userId=${userId}`);
export const addHolding = (data) => api.post('/portfolio', data);
export const deleteHolding = (id, userId = '1') => api.delete(`/portfolio/${id}?userId=${userId}`);

// Portfolio history endpoints
export const getPortfolioHistory = (userId = '1') => api.get(`/portfolio/history?userId=${userId}`);
export const createSnapshot = (data) => api.post('/portfolio/history', data);

export default api;

