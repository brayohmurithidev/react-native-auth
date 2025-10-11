import { Platform } from 'react-native';
import { debugLog, logError } from './debug';

// Crash reporting utility
export class CrashReporter {
  private static instance: CrashReporter;
  private crashCount = 0;
  private lastCrashTime = 0;

  static getInstance(): CrashReporter {
    if (!CrashReporter.instance) {
      CrashReporter.instance = new CrashReporter();
    }
    return CrashReporter.instance;
  }

  // Report a crash with context
  reportCrash(error: Error, context?: string, additionalData?: any) {
    this.crashCount++;
    this.lastCrashTime = Date.now();
    
    const crashData = {
      error: {
        message: error.message,
        stack: error.stack,
        name: error.name
      },
      context,
      additionalData,
      crashCount: this.crashCount,
      timeSinceLastCrash: this.lastCrashTime - this.lastCrashTime,
      platform: Platform.OS,
      timestamp: new Date().toISOString()
    };

    logError(error, `CRASH REPORT: ${context || 'Unknown'}`);
    debugLog('Crash reported', crashData);

    // In a real app, you would send this to a crash reporting service
    // like Sentry, Crashlytics, or Bugsnag
    this.sendToCrashService(crashData);
  }

  // Get crash statistics
  getCrashStats() {
    return {
      crashCount: this.crashCount,
      lastCrashTime: this.lastCrashTime,
      timeSinceLastCrash: Date.now() - this.lastCrashTime
    };
  }

  // Reset crash counter
  resetCrashCount() {
    this.crashCount = 0;
    this.lastCrashTime = 0;
    debugLog('Crash counter reset');
  }

  // Send crash data to external service (mock implementation)
  private sendToCrashService(crashData: any) {
    // Mock implementation - in real app, send to actual service
    debugLog('Crash data would be sent to crash service', crashData);
  }
}

// Global error handler
export const setupGlobalErrorHandler = () => {
  const originalHandler = ErrorUtils.getGlobalHandler();
  
  ErrorUtils.setGlobalHandler((error: Error, isFatal: boolean) => {
    const crashReporter = CrashReporter.getInstance();
    crashReporter.reportCrash(error, 'Global Error Handler', { isFatal });
    
    // Call original handler
    if (originalHandler) {
      originalHandler(error, isFatal);
    }
  });

  debugLog('Global error handler setup complete');
};

// Component error boundary
export const createErrorBoundary = (componentName: string) => {
  return (error: Error, errorInfo: any) => {
    const crashReporter = CrashReporter.getInstance();
    crashReporter.reportCrash(error, `Error Boundary: ${componentName}`, errorInfo);
  };
};

// Performance monitoring
export const monitorPerformance = (operationName: string) => {
  const startTime = Date.now();
  
  return {
    end: () => {
      const duration = Date.now() - startTime;
      debugLog(`PERFORMANCE: ${operationName} took ${duration}ms`);
      
      if (duration > 1000) { // Log slow operations
        logError(new Error(`Slow operation detected: ${operationName}`), 'Performance Monitor');
      }
    }
  };
};
