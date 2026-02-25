import axios from 'axios';
import { API_URL, ENDPOINTS } from '../constants/config';

class ApiService {
  constructor() {
    this.client = axios.create({
      baseURL: API_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response.data,
      (error) => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  setAuthToken(token) {
    if (token) {
      this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete this.client.defaults.headers.common['Authorization'];
    }
  }

  // Auth APIs
  async register(userData) {
    return this.client.post(ENDPOINTS.REGISTER, userData);
  }

  async login(credentials) {
    return this.client.post(ENDPOINTS.LOGIN, credentials);
  }

  async getMe() {
    return this.client.get(ENDPOINTS.GET_ME);
  }

  // Profile APIs
  async getProfile() {
    return this.client.get(ENDPOINTS.GET_PROFILE);
  }

  async updateProfile(profileData) {
    return this.client.put(ENDPOINTS.UPDATE_PROFILE, profileData);
  }

  // Kundli APIs
  async generateKundli() {
    return this.client.post(ENDPOINTS.GENERATE_KUNDLI);
  }

  async getKundli() {
    return this.client.get(ENDPOINTS.GET_KUNDLI);
  }

  // Chat APIs
  async sendMessage(message, sessionId) {
    return this.client.post(ENDPOINTS.SEND_MESSAGE, { message, sessionId });
  }

  async getChatHistory(sessionId) {
    const params = sessionId ? { sessionId } : {};
    return this.client.get(ENDPOINTS.GET_HISTORY, { params });
  }

  async deleteChat(sessionId) {
    return this.client.delete(`${ENDPOINTS.DELETE_CHAT}/${sessionId}`);
  }
}

export default new ApiService();

