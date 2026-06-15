/**
 * Smart Clinic — App Configuration
 * backend/config/app.js
 */
'use strict';
require('dotenv').config();
module.exports = {
  name:    process.env.APP_NAME  || 'Smart Clinic',
  url:     process.env.APP_URL   || 'http://localhost:3000',
  port:    process.env.APP_PORT  || 3000,
  env:     process.env.NODE_ENV  || 'development',
  jwtSecret:   process.env.JWT_SECRET     || 'smart-clinic-secret-key',
  jwtExpires:  process.env.JWT_EXPIRES_IN || '7d',
  uploadPath:  './backend/uploads',
  backupPath:  './backend/database/backups',
  roles: ['admin','doctor','receptionist'],
  depositDefault:   200,
  depositEmergency: 500,
};
