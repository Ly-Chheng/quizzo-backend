require('@dotenvx/dotenvx').config();
const jwt = require('jsonwebtoken');
const httpStatus = require('../../constants/httpStatus');
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'] || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if (!token) return res.status(httpStatus.UNAUTHORIZED).json({ error: 'Access token required' });
  
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(httpStatus.FORBIDDEN).json({ error: "Invalid or expired token" });
    req.user = user;
    next();
  });
}

module.exports = authenticateToken;

// try {
//   const payload = jwt.verify(token, JWT_SECRET);
//   req.user = payload; // { id, email, iat, exp }
//   logger.info(`Authenticated user: ${payload.email}`);
//   return next();
// } catch (err) {
//   return res.status(httpStatus.UNAUTHORIZED).json({ error: 'Invalid or expired token' });
// }