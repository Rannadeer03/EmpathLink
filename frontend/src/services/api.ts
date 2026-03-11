import axios, { type AxiosInstance } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

export const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refresh_token');
        if (!refreshToken) {
          throw new Error('No refresh token');
        }

        const response = await api.post('/auth/refresh', { refresh_token: refreshToken });
        const { access_token, refresh_token } = response.data;

        localStorage.setItem('access_token', access_token);
        localStorage.setItem('refresh_token', refresh_token);

        api.defaults.headers.common['Authorization'] = `Bearer ${access_token}`;
        originalRequest.headers['Authorization'] = `Bearer ${access_token}`;

        return api(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user_id');
        window.location.href = '/auth/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// ============================================================================
// AUTH API
// ============================================================================

export const authAPI = {
  signup: (googleToken: string, data: any) =>
    api.post('/auth/signup', { google_token: googleToken, ...data }),
  register: (data: any) =>
    api.post('/auth/register', data),
  login: (googleToken: string) =>
    api.post('/auth/login', { google_token: googleToken }),
  logout: () => api.post('/auth/logout'),
  getCurrentUser: () => api.get('/auth/me'),
};

// ============================================================================
// USERS API
// ============================================================================

export const usersAPI = {
  getMyProfile: () => api.get('/users/me'),
  getUser: (userId: string) => api.get(`/users/${userId}`),
  updateProfile: (data: any) => api.put('/users/me', data),
  followUser: (userId: string) => api.post(`/users/${userId}/follow`),
  unfollowUser: (userId: string) => api.delete(`/users/${userId}/follow`),
  getFollowers: (userId: string, limit?: number) =>
    api.get(`/users/${userId}/followers`, { params: { limit } }),
};

// ============================================================================
// POSTS API
// ============================================================================

export const postsAPI = {
  createPost: (data: any) => api.post('/posts', data),
  getPosts: (limit?: number, offset?: number) =>
    api.get('/posts', { params: { limit, offset } }),
  getPost: (postId: string) => api.get(`/posts/${postId}`),
  updatePost: (postId: string, data: any) => api.put(`/posts/${postId}`, data),
  deletePost: (postId: string) => api.delete(`/posts/${postId}`),
  likePost: (postId: string) => api.post(`/posts/${postId}/like`),
  unlikePost: (postId: string) => api.delete(`/posts/${postId}/like`),
};

// ============================================================================
// LISTENING CIRCLES API
// ============================================================================

export const circlesAPI = {
  createCircle: (data: any) => api.post('/circles', data),
  getCircles: (limit?: number, offset?: number) =>
    api.get('/circles', { params: { limit, offset } }),
  getCircle: (circleId: string) => api.get(`/circles/${circleId}`),
  updateCircle: (circleId: string, data: any) => api.put(`/circles/${circleId}`, data),
  joinCircle: (circleId: string) => api.post(`/circles/${circleId}/join`),
  leaveCircle: (circleId: string) => api.delete(`/circles/${circleId}/leave`),
  getParticipants: (circleId: string) =>
    api.get(`/circles/${circleId}/participants`),
};

// ============================================================================
// REPORTS API
// ============================================================================

export const reportsAPI = {
  createReport: (data: any) => api.post('/reports', data),
  getReport: (reportId: string) => api.get(`/reports/${reportId}`),
  listReports: (status?: string, limit?: number, offset?: number) =>
    api.get('/reports', { params: { status, limit, offset } }),
  updateReport: (reportId: string, data: any) => api.put(`/reports/${reportId}`, data),
  createAppeal: (reportId: string, data: any) =>
    api.post(`/reports/${reportId}/appeal`, data),
};

// ============================================================================
// MEETINGS API
// ============================================================================

export const meetingsAPI = {
  createMeeting: (userId: string, data: any) =>
    api.post(`/meetings/?user_id=${userId}`, data),
  getAvailableMeetings: () => api.get('/meetings/available'),
};

export default api;
