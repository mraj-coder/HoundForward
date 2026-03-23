import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Profile API
export const profileAPI = {
  createProfile: (userId, dogData) => api.post('/profile', { userId, dog: dogData }),
  getProfile: (userId) => api.get(`/profile/${userId}`),
  getAllProfiles: () => api.get('/profile')
};

// Upload API
export const uploadAPI = {
  uploadVideo: (userId, dogId, videoData, breed) => 
    api.post('/upload', { userId, dogId, video: videoData, breed }),
  confirmUpload: (action, uploadData) => 
    api.post('/upload/confirm', { action, uploadData }),
  getUserUploads: (userId) => api.get(`/upload/${userId}`)
};

// Report API
export const reportAPI = {
  getBasicReport: (userId) => api.get(`/report/${userId}`),
  getAdvancedReport: (userId) => api.get(`/report/advanced/${userId}`)
};

export default api;
