import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth functions
export const registerUser = async (userData) => {
  const response = await api.post('/auth/register', userData);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

// Quiz functions
export const fetchQuizzes = async () => {
  const response = await api.get('/quizzes');
  return response.data;
};

export const fetchQuizById = async (id) => {
  const response = await api.get(`/quizzes/${id}`);
  return response.data;
};

export const createQuiz = async (quizData) => {
  const response = await api.post('/admin/createQuiz', quizData);
  return response.data;
};

export const updateQuiz = async (id, quizData) => {
  const response = await api.put(`/admin/updateQuiz/${id}`, quizData);
  return response.data;
};

export const deleteQuiz = async (id) => {
  const response = await api.delete(`/admin/deleteQuiz/${id}`);
  return response.data;
};

export const submitQuiz = async (quizId, answers) => {
  const response = await api.post('/quizzes/submit', { quizId, answers });
  return response.data;
};

// Results function
export const getResults = async (userId) => {
  const response = await api.get(`/results/${userId}`);
  return response.data;
};

// Get all results (admin only)
export const getAllResults = async () => {
  const response = await api.get('/results/admin/all');
  return response.data;
};

// Logout function
export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

// Fetch admin quizzes (uses admin endpoint)
export const fetchAdminQuizzes = async () => {
  const response = await api.get('/admin/quizzes');
  return response.data;
};

export default api;
