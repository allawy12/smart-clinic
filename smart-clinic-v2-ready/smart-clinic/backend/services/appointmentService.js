/**
 * Smart Clinic — Appointment Service (business logic)
 * backend/services/appointmentService.js
 */
'use strict';
const Appointment = require('../models/Appointment');
const Patient = require('../models/Patient');
const whatsapp = require('../utils/whatsapp');
const { today } = require('../helpers/dateHelper');

module.exports = {
  async list(filters) {
    return Appointment.all(filters);
  },
  async listToday() {
    return Appointment.all({ date: today() });
  },
  async create(data) {
    if (!data.patientId || !data.date) {
      throw Object.assign(new Error('المريض والتاريخ مطلوبان'), { status:422 });
    }
    const id = await Appointment.create(data);
    await Patient.recordVisit(data.patientId, data.date);
    // Send WhatsApp confirmation (async, non-blocking)
    if (data.phone) whatsapp.sendAppointmentConfirmation(data.phone, data).catch(()=>{});
    return Appointment.find(id);
  },
  /**
   * Advance patient through workflow: waiting -> checkin -> inprog -> done
   */
  async advanceWorkflow(id) {
    const appt = await Appointment.find(id);
    if (!appt) throw Object.assign(new Error('الموعد غير موجود'), { status:404 });
    const order = ['waiting','checkin','inprog','done'];
    const idx = order.indexOf(appt.workflow);
    const next = order[Math.min(idx+1, order.length-1)];
    await Appointment.updateWorkflow(id, next);
    return { ...appt, workflow: next };
  },
  async markNoShow(id) {
    await Appointment.updateWorkflow(id, 'noshow');
  },
  async cancel(id) {
    await Appointment.cancel(id);
    // TODO: trigger waitlist notification via queueService
  },
  async confirmDeposit(id) {
    await Appointment.confirmDeposit(id);
  }
};
