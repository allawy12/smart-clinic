/**
 * Smart Clinic — Role-Based Access Middleware
 * backend/middleware/roles.js
 */
'use strict';
module.exports = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user?.role)) {
    return res.status(403).json({ success:false, message:'ليس لديك صلاحية الوصول لهذا الإجراء' });
  }
  next();
};
