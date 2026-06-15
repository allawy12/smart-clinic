/**
 * Smart Clinic — Database Backup Utility
 * backend/utils/backup.js
 */
'use strict';
const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');
const logger = require('./logger');
const config = require('../config/app');

function runBackup() {
  const date = new Date().toISOString().split('T')[0];
  const outDir = path.resolve(config.backupPath);
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, `backup-${date}.sql`);
  const cmd = `mysqldump -u ${process.env.DB_USER} -p${process.env.DB_PASS} ${process.env.DB_NAME} > ${outFile}`;
  exec(cmd, (err) => {
    if (err) return logger.error('Backup failed: ' + err.message);
    logger.info('✅ Backup created: ' + outFile);
  });
}

if (require.main === module) runBackup();
module.exports = { runBackup };
