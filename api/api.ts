import axios from 'axios';
import { Platform } from 'react-native';

// API Base Configuration
// For React Native, we need to use the actual IP address instead of localhost/127.0.0.1
const getBaseURL = () => {
  if (Platform.OS === 'web') {
    return 'http://localhost:8000/api/v2/auth';
  }
  // For iOS/Android, use the actual IP address of your development machine
  // You can also use your computer's IP address
  return 'http://192.168.0.103:8000/api/v2/auth';
};

const API_BASE_URL = getBaseURL();

// Log the base URL for debugging
console.log('API Base URL:', API_BASE_URL);

// Create axios instance with base configuration
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  // Remove default Content-Type to allow each request to specify its own
});

// Request interceptor for adding auth tokens
apiClient.interceptors.request.use(
  (config) => {
    // Log the full URL being used for debugging
    console.log('Making request to:', (config.baseURL || '') + (config.url || ''));
    
    // Add auth token if available
    // You can get the token from AsyncStorage or your auth context
    // const token = await AsyncStorage.getItem('authToken');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling common errors
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
        // Log detailed error information for debugging
        console.log('Axios Error Details:', {
          message: error.message,
          code: error.code,
          status: error.response?.status,
          statusText: error.response?.statusText,
          data: error.response?.data,
          url: error.config?.url,
          method: error.config?.method,
          headers: error.config?.headers,
        });
        
        // Log the full error response for 422 errors
        if (error.response?.status === 422) {
          console.log('422 Error Details:', JSON.stringify(error.response?.data, null, 2));
        }
    
    // Handle common error cases
    if (error.response?.status === 401) {
      console.log('Unauthorized access - redirect to login');
    }
    
    if (error.response?.status === 403) {
      console.log('Forbidden access');
    }
    
    if (error.response?.status === 404) {
      console.log('API endpoint not found - check if backend is properly configured');
    }
    
    if (error.response?.status >= 500) {
      console.log('Server error occurred');
    }
    
    // Handle network errors
    if (error.code === 'NETWORK_ERROR' || error.message === 'Network Error') {
      console.log('Network error - check if API server is running');
    }
    
    return Promise.reject(error);
  }
);

// Export the base URL for use in other parts of the app
export { API_BASE_URL };

// Export default apiClient
export default apiClient;
