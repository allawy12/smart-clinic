/**
 * Smart Clinic — Appointment Validator
 * backend/validators/appointmentValidator.js
 */
'use strict';
const { body } = require('express-validator');

module.exports = {
  create: [
    body('patientId').notEmpty().withMessage('المريض مطلوب').isInt().withMessage('رقم المريض غير صحيح'),
    body('doctorId').notEmpty().withMessage('الطبيب مطلوب').isInt().withMessage('رقم الطبيب غير صحيح'),
    body('date').notEmpty().withMessage('التاريخ مطلوب').isDate().withMessage('التاريخ غير صحيح'),
    body('time').notEmpty().withMessage('الوقت مطلوب'),
    body('deposit').optional().isFloat({ min:0 }).withMessage('قيمة الديبوزت غير صحيحة'),
  ]
};
