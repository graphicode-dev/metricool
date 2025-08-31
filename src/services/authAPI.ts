import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/auth/signin';
    }
    return Promise.reject(error);
  }
);

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    id: number;
    name: string;
    email: string;
    emailVerifiedAt: string | null;
    createdAt: string;
    updatedAt: string;
    token: string;
  };
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
}

export const authAPI = {
  // Login user
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await api.post('/login', credentials);
    return response.data;
  },

  // Register user
  register: async (userData: RegisterData): Promise<AuthResponse> => {
    const response = await api.post('/register', userData);
    return response.data;
  },

  // Logout user
  logout: async (): Promise<ApiResponse> => {
    const response = await api.post('/logout');
    return response.data;
  },

  // Forgot password - send reset email
  forgotPassword: async (email: string): Promise<ApiResponse> => {
    const response = await api.post('/forgot-password', { email });
    return response.data;
  },

  // Verify reset code
  verifyResetCode: async (data: { email: string; code: string }): Promise<ApiResponse & { data?: { verifyToken?: string } }> => {
    const response = await api.post('/forgot-verify-code', data);
    return response.data;
  },

  // Reset password with verify token
  resetPassword: async (data: { 
    verifyToken: string; 
    password: string;
  }): Promise<ApiResponse> => {
    const response = await api.post('/reset-password', data);
    return response.data;
  },

  // Change password (authenticated user)
  changePassword: async (data: { 
    current_password: string; 
    password: string; 
    password_confirmation: string;
  }): Promise<ApiResponse> => {
    const response = await api.post('/change-password', data);
    return response.data;
  },

  // Get user profile
  getProfile: async (): Promise<{ user: any }> => {
    const response = await api.get('/auth/profile');
    return response.data;
  },

  // Refresh token
  refreshToken: async (): Promise<AuthResponse> => {
    const response = await api.post('/refresh-token');
    return response.data;
  },
};

export default authAPI;
