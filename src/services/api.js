// src/services/api.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api'; // Adjust to your backend URL

export const projectsAPI = {
  getAll: () => axios.get(`${API_BASE_URL}/projects`),
  create: (project) => axios.post(`${API_BASE_URL}/projects`, project),
  update: (id, project) => axios.put(`${API_BASE_URL}/projects/${id}`, project),
  delete: (id) => axios.delete(`${API_BASE_URL}/projects/${id}`),
};

export default {
  projectsAPI,
};