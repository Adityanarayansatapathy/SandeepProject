import { LoginCredentials, SignupData, AuthResponse, User, DashboardStats } from '../types';
import { getApiUrl } from '../utils/env';

const API_BASE_URL = getApiUrl();

// API configuration
const apiConfig = {
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds
};

// Enhanced error handling
class ApiError extends Error {
  constructor(public status: number, public message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

// Generic API request handler
const apiRequest = async (url: string, options: RequestInit = {}) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), apiConfig.timeout);

  try {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      ...options,
      headers: {
        ...apiConfig.headers,
        ...options.headers,
      },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'Unknown error' }));
      throw new ApiError(response.status, errorData.message || `HTTP ${response.status}`);
    }

    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      return await response.json();
    }

    return await response.text();
  } catch (error) {
    clearTimeout(timeoutId);

    if (error instanceof ApiError) {
      throw error;
    }

    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        throw new ApiError(408, 'Request timeout');
      }
      throw new ApiError(0, error.message);
    }

    throw new ApiError(0, 'Network error');
  }
};

// Authentication helper to get token from storage
const getAuthToken = (): string | null => {
  return localStorage.getItem('auth_token');
};

// Create authenticated headers
const createAuthHeaders = (token?: string) => {
  const authToken = token || getAuthToken();
  return authToken ? { Authorization: `Bearer ${authToken}` } : {};
};

export const authApi = {
  // Login API
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    return await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },

  // Signup API
  signup: async (signupData: SignupData): Promise<AuthResponse> => {
    if (signupData.password !== signupData.confirmPassword) {
      throw new ApiError(400, 'Passwords do not match');
    }

    return await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(signupData),
    });
  },

  // Get all users (Super Admin only)
  getAllUsers: async (token?: string): Promise<User[]> => {
    return await apiRequest('/admin/users', {
      method: 'GET',
      headers: createAuthHeaders(token),
    });
  },

  // Get dashboard stats
  getDashboardStats: async (token?: string): Promise<DashboardStats> => {
    return await apiRequest('/admin/stats', {
      method: 'GET',
      headers: createAuthHeaders(token),
    });
  },

  // Update user status (Super Admin only)
  updateUserStatus: async (userId: string, isActive: boolean, token?: string): Promise<boolean> => {
    await apiRequest(`/admin/users/${userId}/status?isActive=${isActive}`, {
      method: 'PUT',
      headers: createAuthHeaders(token),
    });
    return true;
  },

  // Delete user (Super Admin only)
  deleteUser: async (userId: string, token?: string): Promise<boolean> => {
    await apiRequest(`/admin/users/${userId}`, {
      method: 'DELETE',
      headers: createAuthHeaders(token),
    });
    return true;
  },

  // Search users (Super Admin only)
  searchUsers: async (query: string, token?: string): Promise<User[]> => {
    return await apiRequest(`/admin/users/search?query=${encodeURIComponent(query)}`, {
      method: 'GET',
      headers: createAuthHeaders(token),
    });
  },

  // Get active users (Super Admin only)
  getActiveUsers: async (token?: string): Promise<User[]> => {
    return await apiRequest('/admin/users/active', {
      method: 'GET',
      headers: createAuthHeaders(token),
    });
  },

  // Get current user profile
  getCurrentUser: async (token?: string): Promise<User | null> => {
    return await apiRequest('/user/profile', {
      method: 'GET',
      headers: createAuthHeaders(token),
    });
  },

  // Update user profile
  updateProfile: async (userData: Partial<User>, token?: string): Promise<User | null> => {
    return await apiRequest('/user/profile', {
      method: 'PUT',
      headers: createAuthHeaders(token),
      body: JSON.stringify(userData),
    });
  },

  // Change password
  changePassword: async (oldPassword: string, newPassword: string, token?: string): Promise<boolean> => {
    await apiRequest('/user/change-password', {
      method: 'POST',
      headers: createAuthHeaders(token),
      body: JSON.stringify({ oldPassword, newPassword }),
    });
    return true;
  },

  // Logout (invalidate token on server)
  logout: async (token?: string): Promise<boolean> => {
    await apiRequest('/auth/logout', {
      method: 'POST',
      headers: createAuthHeaders(token),
    });
    return true;
  },

  // Refresh token
  refreshToken: async (token?: string): Promise<string | null> => {
    const response = await apiRequest('/auth/refresh', {
      method: 'POST',
      headers: createAuthHeaders(token),
    });
    return response.token;
  },

  // Verify email
  verifyEmail: async (email: string, token: string): Promise<AuthResponse> => {
    return await apiRequest(`/auth/verify-email?email=${encodeURIComponent(email)}&token=${token}`, {
      method: 'POST',
    });
  },

  // Resend verification code
  resendVerification: async (email: string): Promise<{ success: boolean; message: string }> => {
    return await apiRequest(`/auth/resend-verification?email=${encodeURIComponent(email)}`, {
      method: 'POST',
    });
  },

  // Health check
  healthCheck: async (): Promise<boolean> => {
    await apiRequest('/health');
    return true;
  },
};
