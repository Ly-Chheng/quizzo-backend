const authenticateToken = require('./auth.middleware');
const errorHandler = require('./error.middleware');

module.exports = {
  authenticateToken,
  errorHandler,
};