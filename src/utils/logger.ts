// Development logging utility
export const logger = {
  error: (message: string, error?: Error | unknown) => {
    console.error(`🚨 ${message}`, error);
    
    // In development, you might want to send errors to a service
    if (import.meta.env.DEV) {
      console.trace('Error trace:');
    }
  },
  
  warn: (message: string, data?: unknown) => {
    console.warn(`⚠️ ${message}`, data);
  },
  
  info: (message: string, data?: unknown) => {
    if (import.meta.env.DEV) {
      console.info(`ℹ️ ${message}`, data);
    }
  },
  
  debug: (message: string, data?: unknown) => {
    if (import.meta.env.DEV) {
      console.debug(`🐛 ${message}`, data);
    }
  }
};

// Global error handler for unhandled promise rejections
window.addEventListener('unhandledrejection', (event) => {
  logger.error('Unhandled promise rejection:', event.reason);
  // Prevent the default browser behavior
  event.preventDefault();
});

// Global error handler for uncaught errors
window.addEventListener('error', (event) => {
  logger.error('Uncaught error:', event.error);
});