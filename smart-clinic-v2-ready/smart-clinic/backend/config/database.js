/**
 * Smart Clinic — Database Configuration
 * backend/config/database.js
 */
'use strict';
require('dotenv').config();
const mysql = require('mysql2/promise');

const poolConfig = {
  host:     process.env.DB_HOST     || 'localhost',
  port:     process.env.DB_PORT     || 3306,
  database: process.env.DB_NAME     || 'smart_clinic',
  user:     process.env.DB_USER     || 'root',
  password: process.env.DB_PASS     || '',
  waitForConnections: true,
  connectionLimit:    10,
  charset: 'utf8mb4'
};

// خدمات الاستضافة المجانية (مثل Aiven) بتحتاج SSL — حط DB_SSL=true في .env
if (String(process.env.DB_SSL).toLowerCase() === 'true') {
  poolConfig.ssl = { rejectUnauthorized: false };
}

const pool = mysql.createPool(poolConfig);

pool.getConnection()
  .then(c => { console.log('✅ Database connected'); c.release(); })
  .catch(e => console.error('❌ Database connection error:', e.message));

module.exports = pool;
