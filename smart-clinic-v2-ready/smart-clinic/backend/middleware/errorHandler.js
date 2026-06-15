/**
 * Smart Clinic — Global Error Handler
 * backend/middleware/errorHandler.js
 */
'use strict';
const logger = require('../utils/logger');

module.exports = (err, req, res, next) => {
  logger.error(`${req.method} ${req.url} - ${err.message}`);
  const status = err.status || 500;
  res.status(status).json({
    success: false,
    message: err.message || 'حدث خطأ في الخادم',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};
