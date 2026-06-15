/**
 * Smart Clinic — Emergency Controller
 * backend/controllers/emergencyController.js
 *
 * Emergency unit operates as an independent account:
 * its own cases, revenue, deposits, and invoices.
 */
'use strict';
const config = require('../config/app');
const { ok, fail } = require('../helpers/responseHelper');

// In-memory emergency state (demo). Production: persist to DB table `emergency_log`.
let emState = { open: false, cases: 0, revenue: 0, deposit: 0, invoices: 0 };

module.exports = {
  /** GET /api/emergency/status */
  async status(req, res) {
    ok(res, emState);
  },

  /** PATCH /api/emergency/toggle */
  async toggle(req, res) {
    emState.open = !emState.open;
    ok(res, emState, emState.open ? '🚨 وحدة الطوارئ مفتوحة الآن' : '✅ وحدة الطوارئ مغلقة');
  },

  /** POST /api/emergency/case — register emergency case + mandatory deposit */
  async registerCase(req, res, next) {
    try {
      const { name, phone, complaint, priority, depositCode } = req.body;
      if (!name) return fail(res, 'اسم المريض مطلوب', 422);
      if (!depositCode) return fail(res, 'الديبوزت إلزامي قبل تأكيد الحجز الطارئ', 422);

      emState.cases++;
      emState.deposit += config.depositEmergency;
      emState.invoices++;

      ok(res, { case: { name, phone, complaint, priority }, emState }, '🚨 تم تأكيد حجز الطوارئ');
    } catch (e) { next(e); }
  },

  /** GET /api/emergency/closing-report */
  async closingReport(req, res) {
    ok(res, {
      cases: emState.cases,
      revenue: emState.revenue,
      deposit: emState.deposit,
      net: emState.revenue + emState.deposit,
      invoices: emState.invoices,
    });
  }
};
