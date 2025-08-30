import api from './api';

const authAPI = {
  // Login user
  login: (userData) => {
    return api.post('/auth/login', userData);
  },

  // Register user
  register: (userData) => {
    return api.post('/auth/register', userData);
  },

  // Logout user
  logout: () => {
    return api.get('/auth/logout');
  },

  // Get current user
  getMe: () => {
    return api.get('/auth/me');
  },

  // Load user from token
  loadUser: () => {
    return api.get('/auth/me');
  }
};

export default authAPI;
