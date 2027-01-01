import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || (
    import.meta.env.PROD
      ? 'https://issueflow-api-ncvn.onrender.com/api'
      : 'http://localhost:5000/api'
  ),
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('issueflow_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authService = {
  register: (payload) => api.post('/auth/register', payload),
  login: (payload) => api.post('/auth/login', payload),
  me: () => api.get('/auth/me'),
  adminLogin: (payload) => api.post('/admin/login', payload),
};

export const userService = {
  getDashboard: () => api.get('/user/dashboard'),
  getIssues: () => api.get('/user/issues'),
  createIssue: (payload) => api.post('/user/issues', payload),
  getIssue: (id) => api.get(`/user/issues/${id}`),
  updateIssue: (id, payload) => api.put(`/user/issues/${id}`, payload),
  deleteIssue: (id) => api.delete(`/user/issues/${id}`),
};

export const adminService = {
  getDashboard: () => api.get('/admin/dashboard'),
  getUsers: () => api.get('/admin/users'),
  getIssues: (params = {}) => api.get('/admin/issues', { params }),
  getIssue: (id) => api.get(`/admin/issues/${id}`),
  updateIssue: (id, payload) => api.put(`/admin/issues/${id}`, payload),
  updateStatus: (id, payload) => api.patch(`/admin/issues/${id}/status`, payload),
};

export const issueService = {
  getAll: (params = {}) => api.get('/issues', { params }),
  getById: (id) => api.get(`/issues/${id}`),
  getStats: () => api.get('/issues/stats'),
  create: (issue) => api.post('/issues', issue),
  update: (id, issue) => api.put(`/issues/${id}`, issue),
  delete: (id) => api.delete(`/issues/${id}`),
};
