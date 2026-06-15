/**
 * Smart Clinic — Database Initializer (shared)
 * backend/database/init.js
 *
 * بينشئ قاعدة البيانات والجداول (لو غير موجودة)، وحساب المدير، وبيانات تجريبية.
 * الدالة دي idempotent (آمن تشغيلها أكتر من مرة) — يستخدمها:
 *   - backend/server.js (تلقائياً عند تشغيل السيرفر)
 *   - backend/database/seed.js (تشغيل يدوي من سطر الأوامر)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

async function initDatabase(log = console.log) {
  const dbName = process.env.DB_NAME || 'smart_clinic';
  const baseConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
    multipleStatements: true,
    ...(String(process.env.DB_SSL).toLowerCase() === 'true' ? { ssl: { rejectUnauthorized: false } } : {}),
  };

  let conn;
  try {
    conn = await mysql.createConnection({ ...baseConfig, database: dbName });
  } catch (e) {
    if (e.code === 'ER_BAD_DB_ERROR') {
      // قاعدة البيانات غير موجودة — جرّب تنشئها (يعمل مع root محلياً، قد لا يعمل مع بعض الاستضافات المجانية)
      log(`ℹ️  قاعدة البيانات "${dbName}" غير موجودة — جاري إنشاؤها...`);
      const tmp = await mysql.createConnection(baseConfig);
      await tmp.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
      await tmp.end();
      conn = await mysql.createConnection({ ...baseConfig, database: dbName });
    } else {
      throw e;
    }
  }

  log('📦 التحقق من الجداول...');
  const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  await conn.query(schema);
  log('✅ الجداول جاهزة');

  // ---- حساب المدير ----
  const adminUsername = process.env.ADMIN_USERNAME || 'admin';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
  const adminName     = process.env.ADMIN_NAME     || 'مدير العيادة';

  const [existingAdmin] = await conn.query('SELECT id FROM users WHERE username=?', [adminUsername]);
  if (existingAdmin.length) {
    log(`ℹ️  المستخدم "${adminUsername}" موجود بالفعل`);
  } else {
    const hash = await bcrypt.hash(adminPassword, 10);
    await conn.query('INSERT INTO users (username,password,role,name) VALUES (?,?,?,?)', [adminUsername, hash, 'admin', adminName]);
    log('────────────────────────────────────────');
    log(`✅ تم إنشاء حساب المدير`);
    log(`   اسم المستخدم: ${adminUsername}`);
    log(`   كلمة المرور : ${adminPassword}`);
    log('⚠️  غيّر كلمة المرور بعد أول تسجيل دخول (من صفحة الإعدادات)');
    log('────────────────────────────────────────');
  }

  // ---- بيانات تجريبية: الأطباء ----
  const [doctorCount] = await conn.query('SELECT COUNT(*) as c FROM doctors');
  if (doctorCount[0].c === 0) {
    await conn.query(
      `INSERT INTO doctors (name, specialty, phone, commission, salary, status, patients_count, rating) VALUES
       ('د. عمرو طاهر',  'باطنة وقلب',     '01011111111', 30, 8000, 'متاح', 0, 5.0),
       ('د. سارة منصور', 'تحاليل ومعمل',   '01022222222', 25, 7000, 'متاح', 0, 5.0),
       ('د. هاني زكي',   'أشعة وسونار',    '01033333333', 28, 7500, 'متاح', 0, 5.0)`
    );
    log('✅ تم إضافة أطباء تجريبيين (يمكنك تعديلهم أو حذفهم من لوحة التحكم)');
  }

  // ---- بيانات تجريبية: المخزون ----
  const [invCount] = await conn.query('SELECT COUNT(*) as c FROM inventory');
  if (invCount[0].c === 0) {
    await conn.query(
      `INSERT INTO inventory (name, unit, quantity, min_stock, price, supplier) VALUES
       ('قفازات طبية',   'علبة', 45, 10, 85.00,  'شركة النيل الطبية'),
       ('أنابيب تحاليل', 'علبة',  8, 20, 120.00, 'ميديكال سبلاي'),
       ('كحول 70%',      'لتر',  22, 10, 45.00,  'ميديكال سبلاي')`
    );
    log('✅ تم إضافة بيانات مخزون تجريبية');
  }

  await conn.end();
  log('🎉 قاعدة البيانات جاهزة');
}

module.exports = { initDatabase };
