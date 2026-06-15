/**
 * Smart Clinic — Billing Controller
 * backend/controllers/billingController.js
 */
'use strict';
const billingService = require('../services/billingService');
const { ok } = require('../helpers/responseHelper');

module.exports = {
  /** GET /api/billing */
  async index(req, res, next) {
    try {
      const invoices = await billingService.list();
      ok(res, invoices);
    } catch (e) { next(e); }
  },

  /** POST /api/billing */
  async store(req, res, next) {
    try {
      const invoice = await billingService.create(req.body);
      ok(res, invoice, 'تم إنشاء الفاتورة بنجاح', 201);
    } catch (e) { next(e); }
  },

  /** GET /api/billing/summary */
  async summary(req, res, next) {
    try {
      const summary = await billingService.summary();
      ok(res, summary);
    } catch (e) { next(e); }
  }
};
