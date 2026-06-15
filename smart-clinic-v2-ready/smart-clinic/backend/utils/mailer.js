/**
 * Smart Clinic — Mailer Utility
 * backend/utils/mailer.js
 * (Placeholder — connect to nodemailer/SMTP when ready)
 */
'use strict';
const logger = require('./logger');

module.exports = {
  async send(to, subject, body) {
    // TODO: integrate nodemailer with MAIL_* env vars
    logger.info(`[MAIL] To: ${to} | Subject: ${subject}`);
    return { sent: true };
  }
};
