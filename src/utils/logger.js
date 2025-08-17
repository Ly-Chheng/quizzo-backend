require('@dotenvx/dotenvx').config();

const logger = {
  // Log informational messages.
  info: (message, data) => {
    if (process.env.NODE_ENV !== 'test') {
      console.log(`[INFO] ${new Date().toISOString()}: ${message}`, data || '');
    }
  },

  // Log error messages.
  error: (message, data) => {
    if (process.env.NODE_ENV !== 'test') {
      console.error(`[ERROR] ${new Date().toISOString()}: ${message}`, data || '');
    }
  },

  // Log warning messages.
  warn: (message, data) => {
    if (process.env.NODE_ENV !== 'test') {
      console.warn(`[WARN] ${new Date().toISOString()}: ${message}`, data || '');
    }
  },

  // Log debug messages (useful during development).
  debug: (message, data) => {
    // Only log debug messages in a development environment.
    if (process.env.NODE_ENV === 'development') {
      console.log(`[DEBUG] ${new Date().toISOString()}: ${message}`, data || '');
    }
  },
};

module.exports = logger;
