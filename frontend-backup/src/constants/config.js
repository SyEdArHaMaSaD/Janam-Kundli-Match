// API Configuration
export const API_URL = "http://192.168.10.8:5000/api";

// Update this with your backend URL
// For local development:
// - Android Emulator: http://10.0.2.2:5000/api
// - iOS Simulator: http://localhost:5000/api
// - Physical Device: http://YOUR_IP_ADDRESS:5000/api
// For production: https://your-backend-domain.com/api

export const ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  GET_ME: '/auth/me',
  
  // Profile
  GET_PROFILE: '/profile',
  UPDATE_PROFILE: '/profile',
  
  // Kundli
  GENERATE_KUNDLI: '/kundli/generate',
  GET_KUNDLI: '/kundli',
  
  // Chat
  SEND_MESSAGE: '/chat/message',
  GET_HISTORY: '/chat/history',
  DELETE_CHAT: '/chat'
};

export const COLORS = {
  primary: '#6B46C1',
  secondary: '#9F7AEA',
  accent: '#F6AD55',
  background: '#F7FAFC',
  white: '#FFFFFF',
  black: '#1A202C',
  gray: '#718096',
  lightGray: '#E2E8F0',
  success: '#48BB78',
  error: '#F56565',
  warning: '#ED8936'
};

export const SIZES = {
  base: 8,
  font: 14,
  radius: 12,
  padding: 16
};

