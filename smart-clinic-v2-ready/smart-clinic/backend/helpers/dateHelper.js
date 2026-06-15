/**
 * Smart Clinic — Date Helper
 * backend/helpers/dateHelper.js
 */
'use strict';
module.exports = {
  today: () => new Date().toISOString().split('T')[0],
  nowTime: () => new Date().toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'}),
  formatArabic: (d) => new Date(d).toLocaleDateString('ar-EG',{year:'numeric',month:'long',day:'numeric'}),
  addDays: (d, days) => { const r=new Date(d); r.setDate(r.getDate()+days); return r.toISOString().split('T')[0]; },
  isToday: (d) => d === new Date().toISOString().split('T')[0],
};
