/**
 * Smart Clinic — Main Server Entry Point
 * backend/server.js
 */
'use strict';
const express = require('express');
const cors    = require('cors');
const helmet  = require('helmet');
const morgan  = require('morgan');
const path    = require('path');

const config       = require('./config/app');
const logger       = require('./utils/logger');
const requestLog   = require('./middleware/logger');
const rateLimiter  = require('./middleware/rateLimiter');
const errorHandler = require('./middleware/errorHandler');
const apiRoutes    = require('./routes');
const { initDatabase } = require('./database/init');

const app = express();

// ── Security & parsing ──────────────────────────────────────────
app.use(helmet({
  contentSecurityPolicy: false,      // الواجهة عندها <style>/<script> inline
  crossOriginResourcePolicy: false,
}));
app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(morgan(config.env === 'development' ? 'dev' : 'tiny'));
app.use(requestLog);

// ── Health check ─────────────────────────────────────────────────
app.get('/health', (req, res) => res.json({ ok: true, name: config.name, env: config.env }));

// ── API routes ───────────────────────────────────────────────────
app.use('/api', rateLimiter, apiRoutes);

// API 404 (لو الراوت بدأ بـ /api ومش موجود)
app.use('/api', (req, res) => {
  res.status(404).json({ success: false, message: 'الصفحة المطلوبة غير موجودة (404)' });
});

// ── Frontend static files (الواجهة كملفات ثابتة) ──────────────────
const frontendDir = path.join(__dirname, '..');
app.use(express.static(frontendDir));

// أي رابط مش API ومش ملف موجود -> رجّع الصفحة الرئيسية
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendDir, 'index.html'));
});

// ── Error handler (لازم يكون آخر شيء) ─────────────────────────────
app.use(errorHandler);

app.listen(config.port, async () => {
  logger.info(`🚀 ${config.name} يعمل الآن على المنفذ ${config.port} (${config.env})`);
  try {
    await initDatabase(msg => logger.info(msg));
  } catch (e) {
    logger.error('❌ فشل تجهيز قاعدة البيانات: ' + e.message);
    logger.error('تأكد من إعدادات DB_HOST / DB_USER / DB_PASS / DB_NAME / DB_SSL في الإعدادات (Environment)');
  }
});
