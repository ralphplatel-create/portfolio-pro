// Configuration de l'API
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

export const API_ENDPOINTS = {
  contact: `${API_BASE_URL}/contact`,
  messages: `${API_BASE_URL}/messages`,
  health: `${API_BASE_URL}/health`,
};

export default API_BASE_URL;