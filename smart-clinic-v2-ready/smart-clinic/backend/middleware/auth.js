/**
 * Smart Clinic — Auth Middleware (JWT verification)
 * backend/middleware/auth.js
 */
'use strict';
const jwt = require('../config/jwt');

module.exports = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ success:false, message:'غير مصرح — يرجى تسجيل الدخول' });
  try {
    req.user = jwt.verify(token);
    next();
  } catch {
    res.status(401).json({ success:false, message:'جلسة منتهية — يرجى إعادة تسجيل الدخول' });
  }
};
