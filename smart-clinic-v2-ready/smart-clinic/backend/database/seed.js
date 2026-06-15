/**
 * Smart Clinic — Database Seeder (CLI)
 * تشغيل: node backend/database/seed.js
 *
 * نفس العملية اللي تحصل تلقائياً عند تشغيل السيرفر لأول مرة،
 * بس ده بيشغلها يدوياً (مفيد للتجهيز المحلي أو إعادة التحقق).
 */
'use strict';
require('dotenv').config();
const { initDatabase } = require('./init');

initDatabase().catch(err => {
  console.error('❌ خطأ في التجهيز:', err.message);
  process.exit(1);
});
