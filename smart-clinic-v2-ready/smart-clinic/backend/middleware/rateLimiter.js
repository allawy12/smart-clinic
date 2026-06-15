/**
 * Smart Clinic — Rate Limiter Middleware
 * backend/middleware/rateLimiter.js
 */
'use strict';
const rateLimit = require('express-rate-limit');

module.exports = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 500,
  message: { success:false, message:'طلبات كثيرة جداً — حاول بعد قليل' }
});
