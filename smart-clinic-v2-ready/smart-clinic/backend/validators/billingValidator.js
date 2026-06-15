/**
 * Smart Clinic — Billing Validator
 * backend/validators/billingValidator.js
 */
'use strict';
const { body } = require('express-validator');

module.exports = {
  create: [
    body('patientId').notEmpty().withMessage('المريض مطلوب').isInt().withMessage('رقم المريض غير صحيح'),
    body('services').isArray({ min:1 }).withMessage('يجب اختيار خدمة واحدة على الأقل'),
    body('method').optional().isIn(['كاش','كارت','تحويل','InstaPay','فودافون كاش']).withMessage('طريقة الدفع غير صحيحة'),
  ]
};
