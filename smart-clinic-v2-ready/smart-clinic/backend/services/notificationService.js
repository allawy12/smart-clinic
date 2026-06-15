/**
 * Smart Clinic — Notification Service
 * backend/services/notificationService.js
 */
'use strict';
const whatsapp = require('../utils/whatsapp');
const mailer   = require('../utils/mailer');

module.exports = {
  /**
   * Send 24h reminder before appointment
   */
  async sendAppointmentReminder(appointment) {
    return whatsapp.sendReminder(appointment.phone, appointment);
  },
  /**
   * Send follow-up "How are you feeling?" message after visit
   */
  async sendFollowUp(patient, message = 'عامل إيه؟ متنساش الدوا 💊') {
    return whatsapp.sendFollowUp(patient.phone, message);
  },
  /**
   * Send rating request after appointment completion
   */
  async sendRatingRequest(patient) {
    return whatsapp.sendFollowUp(patient.phone, 'يسعدنا تقييمك لتجربتك معنا ⭐');
  },
  /**
   * Notify staff via email of low stock
   */
  async notifyLowStock(items) {
    const list = items.map(i => `- ${i.name}: ${i.quantity} ${i.unit}`).join('\n');
    return mailer.send('admin@clinic.com', 'تنبيه مخزون منخفض', list);
  }
};
