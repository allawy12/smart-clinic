/**
 * Smart Clinic — Backup Service (scheduling wrapper)
 * backend/services/backupService.js
 */
'use strict';
const cron = require('node-cron');
const { runBackup } = require('../utils/backup');
const config = require('../config/app');

module.exports = {
  /**
   * Schedule daily backup (default: 2 AM)
   */
  schedule(cronExpr = '0 2 * * *') {
    cron.schedule(cronExpr, () => {
      runBackup();
    });
  },
  runNow: runBackup,
};
