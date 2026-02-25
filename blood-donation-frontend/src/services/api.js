import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = {
  registerDonor: (donorData) => axios.post(`${API_BASE_URL}/donors/register`, donorData),
  registerUser: (userData) => axios.post(`${API_BASE_URL.replace('/api','')}/api/auth/signup`, userData),
  signinUser: (payload) => axios.post(`${API_BASE_URL.replace('/api','')}/api/auth/signin`, payload),
  getAllDonors: () => axios.get(`${API_BASE_URL}/donors`),
  createBloodRequest: (requestData) => axios.post(`${API_BASE_URL}/requests/create`, requestData),
  getAllRequests: () => axios.get(`${API_BASE_URL}/requests`),
  matchDonors: (bloodGroup, location) => axios.get(`${API_BASE_URL}/match`, { params: { blood_group: bloodGroup, location } }),
};

export default api;