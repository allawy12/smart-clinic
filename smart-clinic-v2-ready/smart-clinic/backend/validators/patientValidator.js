/**
 * Smart Clinic — Patient Validator
 * backend/validators/patientValidator.js
 */
'use strict';
const { body } = require('express-validator');

module.exports = {
  create: [
    body('name').notEmpty().withMessage('الاسم مطلوب'),
    body('phone').notEmpty().withMessage('رقم الموبايل مطلوب')
      .matches(/^01[0-9]{9}$/).withMessage('رقم الموبايل غير صحيح'),
    body('age').optional().isInt({ min:0, max:120 }).withMessage('العمر غير صحيح'),
    body('gender').optional().isIn(['ذكر','أنثى']).withMessage('الجنس غير صحيح'),
    body('bloodType').optional().isIn(['A+','A-','B+','B-','O+','O-','AB+','AB-','']).withMessage('فصيلة الدم غير صحيحة'),
  ],
  update: [
    body('name').optional().notEmpty().withMessage('الاسم لا يمكن أن يكون فارغاً'),
    body('phone').optional().matches(/^01[0-9]{9}$/).withMessage('رقم الموبايل غير صحيح'),
  ]
};
