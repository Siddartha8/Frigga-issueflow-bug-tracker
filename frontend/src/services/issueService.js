import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

export const issueService = {
  getAll: (params = {}) => api.get('/issues', { params }),
  getById: (id) => api.get(`/issues/${id}`),
  getStats: () => api.get('/issues/stats'),
  create: (issue) => api.post('/issues', issue),
  update: (id, issue) => api.put(`/issues/${id}`, issue),
  delete: (id) => api.delete(`/issues/${id}`),
};
