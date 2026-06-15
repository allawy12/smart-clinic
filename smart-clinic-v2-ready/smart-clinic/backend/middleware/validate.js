/**
 * Smart Clinic — Validation Middleware (express-validator wrapper)
 * backend/middleware/validate.js
 */
'use strict';
const { validationResult } = require('express-validator');

module.exports = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      message: 'خطأ في البيانات المدخلة',
      errors: errors.array().map(e => ({ field: e.path, message: e.msg }))
    });
  }
  next();
};
