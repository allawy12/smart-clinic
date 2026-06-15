/**
 * Smart Clinic — WhatsApp Notification Utility
 * backend/utils/whatsapp.js
 * (Placeholder — connect to WhatsApp Business API / Twilio)
 */
'use strict';
const logger = require('./logger');

module.exports = {
  /**
   * Send appointment confirmation
   */
  async sendAppointmentConfirmation(phone, details) {
    logger.info(`[WHATSAPP] Confirmation to ${phone}: ${JSON.stringify(details)}`);
    return { sent: true };
  },
  /**
   * Send reminder 24h before appointment
   */
  async sendReminder(phone, appointment) {
    logger.info(`[WHATSAPP] Reminder to ${phone} for ${appointment.date} ${appointment.time}`);
    return { sent: true };
  },
  /**
   * Notify waitlist patient of open slot
   */
  async notifyWaitlist(phone, slot) {
    logger.info(`[WHATSAPP] Waitlist notification to ${phone}: slot ${slot}`);
    return { sent: true };
  },
  /**
   * Send follow-up message after visit
   */
  async sendFollowUp(phone, message) {
    logger.info(`[WHATSAPP] Follow-up to ${phone}: ${message}`);
    return { sent: true };
  }
};
