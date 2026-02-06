// API Configuration for Superbaji.club
import axios from 'axios';
import config from '../config/environment';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: config.API_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token to requests
    const token = localStorage.getItem('authToken') || localStorage.getItem('authSubAdminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Log request in development
    if (process.env.NODE_ENV === 'development') {
      console.log('API Request:', {
        method: config.method,
        url: config.url,
        data: config.data,
      });
    }
    
    return config;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    // Log response in development
    if (process.env.NODE_ENV === 'development') {
      console.log('API Response:', {
        url: response.config.url,
        status: response.status,
        data: response.data,
      });
    }
    
    return response;
  },
  (error) => {
    // Handle errors
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      
      switch (status) {
        case 401:
          // Unauthorized - clear auth and redirect to login
          localStorage.removeItem('authToken');
          localStorage.removeItem('authSubAdminToken');
          localStorage.removeItem('userData');
          window.location.href = '/';
          break;
          
        case 403:
          // Forbidden
          console.error('Access forbidden:', data.message);
          break;
          
        case 404:
          // Not found
          console.error('Resource not found:', data.message);
          break;
          
        case 500:
          // Server error
          console.error('Server error:', data.message);
          break;
          
        default:
          console.error('API Error:', data.message || 'Unknown error');
      }
      
      return Promise.reject(error.response.data);
    } else if (error.request) {
      // Request made but no response
      console.error('Network Error: No response from server');
      return Promise.reject({
        message: 'Network error. Please check your connection.',
        error: 'NETWORK_ERROR',
      });
    } else {
      // Error in request setup
      console.error('Request Setup Error:', error.message);
      return Promise.reject({
        message: error.message,
        error: 'REQUEST_ERROR',
      });
    }
  }
);

// API endpoints
export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    VERIFY: '/auth/verify',
    REFRESH_TOKEN: '/auth/refresh',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_OTP: '/auth/verify-otp',
    SEND_OTP: '/auth/send-otp',
  },
  
  // User
  USER: {
    PROFILE: '/user/profile',
    UPDATE_PROFILE: '/user/update-profile',
    CHANGE_PASSWORD: '/user/change-password',
    BALANCE: '/user/balance',
    DETAILS: '/user/details',
    UPDATE_EMAIL: '/user/update-email',
    UPDATE_PHONE: '/user/update-phone',
    VERIFY_EMAIL: '/user/verify-email',
    VERIFY_PHONE: '/user/verify-phone',
  },
  
  // Games
  GAMES: {
    LIST: '/games/list',
    CATEGORIES: '/games/categories',
    PROVIDERS: '/games/providers',
    LAUNCH: '/games/launch',
    FAVORITES: '/games/favorites',
    ADD_FAVORITE: '/games/add-favorite',
    REMOVE_FAVORITE: '/games/remove-favorite',
    SEARCH: '/games/search',
    BY_CATEGORY: '/games/category',
    BY_PROVIDER: '/games/provider',
  },
  
  // Payments
  PAYMENT: {
    DEPOSIT: '/payment/deposit',
    WITHDRAW: '/payment/withdraw',
    METHODS: '/payment/methods',
    HISTORY: '/payment/history',
    TRANSACTION_DETAILS: '/payment/transaction',
    CANCEL: '/payment/cancel',
    GATEWAY: '/payment/gateway',
  },
  
  // Promotions
  PROMOTIONS: {
    LIST: '/promotions/list',
    DETAILS: '/promotions/details',
    CLAIM: '/promotions/claim',
    MY_PROMOTIONS: '/promotions/my-promotions',
    TURNOVER: '/promotions/turnover',
  },
  
  // Betting
  BETTING: {
    HISTORY: '/betting/history',
    DETAILS: '/betting/details',
    ACTIVE_BETS: '/betting/active',
    SETTLED_BETS: '/betting/settled',
  },
  
  // Referral
  REFERRAL: {
    CODE: '/referral/code',
    STATS: '/referral/stats',
    REFERRED_USERS: '/referral/referred-users',
    EARNINGS: '/referral/earnings',
    CLAIM_BONUS: '/referral/claim-bonus',
  },
  
  // Notifications
  NOTIFICATIONS: {
    LIST: '/notifications/list',
    UNREAD_COUNT: '/notifications/unread-count',
    MARK_READ: '/notifications/mark-read',
    MARK_ALL_READ: '/notifications/mark-all-read',
    DELETE: '/notifications/delete',
  },
  
  // Chat
  CHAT: {
    MESSAGES: '/chat/messages',
    SEND: '/chat/send',
    HISTORY: '/chat/history',
    SUPPORT: '/chat/support',
  },
  
  // VIP
  VIP: {
    LEVEL: '/vip/level',
    BENEFITS: '/vip/benefits',
    PROGRESS: '/vip/progress',
    REWARDS: '/vip/rewards',
    CLAIM_REWARD: '/vip/claim-reward',
  },
  
  // Settings
  SETTINGS: {
    GENERAL: '/settings/general',
    PREFERENCES: '/settings/preferences',
    LANGUAGE: '/settings/language',
    CURRENCY: '/settings/currency',
  },
};

// Helper functions for common API calls
export const apiHelpers = {
  // GET request
  get: (endpoint, params = {}) => {
    return apiClient.get(endpoint, { params });
  },
  
  // POST request
  post: (endpoint, data = {}) => {
    return apiClient.post(endpoint, data);
  },
  
  // PUT request
  put: (endpoint, data = {}) => {
    return apiClient.put(endpoint, data);
  },
  
  // PATCH request
  patch: (endpoint, data = {}) => {
    return apiClient.patch(endpoint, data);
  },
  
  // DELETE request
  delete: (endpoint, data = {}) => {
    return apiClient.delete(endpoint, { data });
  },
  
  // Upload file
  upload: (endpoint, formData) => {
    return apiClient.post(endpoint, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

export default apiClient;
