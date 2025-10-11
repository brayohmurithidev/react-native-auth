import { apiClient } from './api';

// Example API service functions
// You can expand these based on your actual API endpoints

// Auth services
export const authService = {
  // Login user
  login: async (credentials: { email: string; password: string; device_info: any }) => {
    console.log('DEBUG - Login credentials received:', {
      email: credentials.email,
      device_info: credentials.device_info,
      password: '[HIDDEN]'
    });
    
    const requestBody = {
      email: credentials.email,
      password: credentials.password,
      device_info: credentials.device_info,
    };
    
    console.log('DEBUG - Request body being sent:', JSON.stringify(requestBody, null, 2));
    
    const response = await apiClient.post('/login', requestBody, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  },

  // Register user
  register: async (userData: {
    email: string;
    password: string;
    name: string;
    avatar?: string;
    about?: string;
    gender?: string;
    birthday?: string;
    fitness_level?: string;
    preferred_workout_types?: string[];
    fitness_goals?: string[];
    schedule?: string[];
    latitude?: number;
    longitude?: number;
    device_info: any;
  }) => {
    const requestBody = {
      ...userData,
    };
    
    console.log('DEBUG - Register request body:', JSON.stringify(requestBody, null, 2));
    
    const response = await apiClient.post('/signup', requestBody, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  },

  // Refresh token
  refreshToken: async (refreshToken: string) => {
    const response = await apiClient.post('/refresh-token', {
      refresh_token: refreshToken,
    }, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  },

  // Logout current session
  logout: async (refreshToken: string) => {
    const response = await apiClient.post('/logout', {
      refresh_token: refreshToken,
    }, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  },

  // Logout all sessions
  logoutAll: async (refreshToken: string) => {
    const response = await apiClient.post('/logout_all', {
      refresh_token: refreshToken,
    }, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  },

  // Google OAuth - Native Login (existing users)
  googleNativeLogin: async (data: {
    id_token: string;
    access_token: string;
    user_info: any;
    device_info: any;
  }) => {
    const requestData = {
      ...data,
      device_info: data.device_info
    };
    
    console.log('DEBUG - Google Native Login request data:', JSON.stringify(requestData, null, 2));
    
    const response = await apiClient.post('/google/native/login', requestData, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  },

  // Google OAuth - Native Signup (new users)
  googleNativeSignup: async (data: {
    id_token: string;
    access_token: string;
    user_info: any;
    device_info: any;
  }) => {
    const requestData = {
      ...data,
      device_info: data.device_info
    };
    
    console.log('DEBUG - Google Native Signup request data:', JSON.stringify(requestData, null, 2));
    
    const response = await apiClient.post('/google/native/signup', requestData, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  },

  // Google OAuth - Native (auto-detect - backward compatibility)
  googleNative: async (data: {
    id_token: string;
    access_token: string;
    user_info: any;
    device_info: any;
  }) => {
    const requestData = {
      ...data,
      device_info: data.device_info
    };
    
    console.log('DEBUG - Google Native (auto-detect) request data:', JSON.stringify(requestData, null, 2));
    
    const response = await apiClient.post('/google/native', requestData, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  },

  // Google OAuth - Get auth URL
  googleAuthUrl: async (deviceInfo: any) => {
    const response = await apiClient.post('/login/google', {
      device_info: deviceInfo, // Send as object
    }, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  },

  // Google OAuth - Handle callback
  googleCallback: async (data: {
    code: string;
    state: string;
    device_info: any;
  }) => {
    // Send device_info as object (server expects dict)
    const response = await apiClient.post('/callback/google', data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  },

  // Password reset - Request
  requestPasswordReset: async (email: string) => {
    const response = await apiClient.post('/request-reset', { email }, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  },

  // Password reset - Verify code
  verifyResetCode: async (email: string, resetCode: string) => {
    const response = await apiClient.post('/verify-reset', { 
      email, 
      reset_code: resetCode 
    }, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  },

  // Password reset - Reset password
  resetPassword: async (email: string, resetCode: string, newPassword: string) => {
    const response = await apiClient.post('/reset-password', { 
      email, 
      reset_code: resetCode, 
      new_password: newPassword 
    }, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  },

};

// User services
export const userService = {
  // Example: Get all users
  getUsers: async (params?: { page?: number; limit?: number; search?: string }) => {
    const response = await apiClient.get('/users', { params });
    return response.data;
  },

  // Example: Get user by ID
  getUserById: async (id: number) => {
    const response = await apiClient.get(`/users/${id}`);
    return response.data;
  },

  // Example: Update user
  updateUser: async (id: number, userData: any) => {
    const response = await apiClient.put(`/users/${id}`, userData);
    return response.data;
  },

  // Example: Delete user
  deleteUser: async (id: number) => {
    const response = await apiClient.delete(`/users/${id}`);
    return response.data;
  },
};

// Export all services
export const apiServices = {
  auth: authService,
  user: userService,
};
