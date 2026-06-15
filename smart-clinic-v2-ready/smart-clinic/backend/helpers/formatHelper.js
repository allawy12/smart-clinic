/**
 * Smart Clinic — Format Helper
 * backend/helpers/formatHelper.js
 */
'use strict';
module.exports = {
  currency: (n) => `${(n||0).toLocaleString('ar-EG')} ج.م`,
  percent:  (n) => `${n}%`,
  phone:    (p) => p?.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3') || '',
};
