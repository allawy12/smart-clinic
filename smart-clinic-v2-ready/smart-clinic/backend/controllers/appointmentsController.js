/**
 * Smart Clinic — Appointments Controller
 * backend/controllers/appointmentsController.js
 */
'use strict';
const appointmentService = require('../services/appointmentService');
const { ok } = require('../helpers/responseHelper');

module.exports = {
  /** GET /api/appointments?date=&workflow= */
  async index(req, res, next) {
    try {
      const appts = await appointmentService.list(req.query);
      ok(res, appts);
    } catch (e) { next(e); }
  },

  /** GET /api/appointments/today */
  async today(req, res, next) {
    try {
      const appts = await appointmentService.listToday();
      ok(res, appts);
    } catch (e) { next(e); }
  },

  /** POST /api/appointments */
  async store(req, res, next) {
    try {
      const appt = await appointmentService.create(req.body);
      ok(res, appt, 'تم الحجز بنجاح — تم إرسال تأكيد واتساب', 201);
    } catch (e) { next(e); }
  },

  /** PATCH /api/appointments/:id/advance — move to next workflow stage */
  async advance(req, res, next) {
    try {
      const appt = await appointmentService.advanceWorkflow(req.params.id);
      ok(res, appt, 'تم تحديث حالة الموعد');
    } catch (e) { next(e); }
  },

  /** PATCH /api/appointments/:id/noshow */
  async noShow(req, res, next) {
    try {
      await appointmentService.markNoShow(req.params.id);
      ok(res, null, 'تم تسجيل عدم الحضور');
    } catch (e) { next(e); }
  },

  /** PATCH /api/appointments/:id/cancel */
  async cancel(req, res, next) {
    try {
      await appointmentService.cancel(req.params.id);
      ok(res, null, 'تم إلغاء الموعد');
    } catch (e) { next(e); }
  },

  /** PATCH /api/appointments/:id/deposit */
  async confirmDeposit(req, res, next) {
    try {
      await appointmentService.confirmDeposit(req.params.id);
      ok(res, null, 'تم تأكيد الديبوزت');
    } catch (e) { next(e); }
  }
};
