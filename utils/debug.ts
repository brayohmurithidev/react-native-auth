import { Platform } from 'react-native';

// Enhanced logging for debugging
export const debugLog = (message: string, data?: any) => {
  const timestamp = new Date().toISOString();
  const platform = Platform.OS;
  
  console.log(`[${timestamp}] [${platform}] ${message}`, data || '');
};

// Error boundary logging
export const logError = (error: Error, context?: string) => {
  const timestamp = new Date().toISOString();
  const platform = Platform.OS;
  
  console.error(`[${timestamp}] [${platform}] ERROR${context ? ` in ${context}` : ''}:`, {
    message: error.message,
    stack: error.stack,
    name: error.name
  });
};

// Performance monitoring
export const logPerformance = (operation: string, startTime: number) => {
  const duration = Date.now() - startTime;
  debugLog(`PERFORMANCE: ${operation} took ${duration}ms`);
};

// Memory usage monitoring (iOS only)
export const logMemoryUsage = () => {
  if (Platform.OS === 'ios') {
    // @ts-ignore - This is a React Native debugger specific API
    if (global.__REACT_DEVTOOLS_GLOBAL_HOOK__) {
      debugLog('Memory usage available in React DevTools');
    }
  }
};

// Component lifecycle logging
export const logComponentLifecycle = (componentName: string, phase: 'mount' | 'unmount' | 'update') => {
  debugLog(`COMPONENT: ${componentName} ${phase}`);
};

// API call logging
export const logApiCall = (method: string, url: string, status?: number, duration?: number) => {
  const statusEmoji = status ? (status < 400 ? '✅' : '❌') : '🔄';
  const durationText = duration ? ` (${duration}ms)` : '';
  debugLog(`API ${statusEmoji}: ${method} ${url}${durationText}`);
};

// State change logging
export const logStateChange = (componentName: string, stateName: string, oldValue: any, newValue: any) => {
  debugLog(`STATE: ${componentName}.${stateName} changed from ${JSON.stringify(oldValue)} to ${JSON.stringify(newValue)}`);
};
