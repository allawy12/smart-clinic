/**
 * Smart Clinic — Reports Controller
 * backend/controllers/reportsController.js
 */
'use strict';
const reportService = require('../services/reportService');
const billingService = require('../services/billingService');
const { ok } = require('../helpers/responseHelper');

module.exports = {
  /** GET /api/reports/overview */
  async overview(req, res, next) {
    try {
      const [pressureDays, topServices, retention, noShow, billing] = await Promise.all([
        reportService.pressureDays(),
        reportService.topServices(),
        reportService.retentionRate(),
        reportService.noShowRate(),
        billingService.summary(),
      ]);
      ok(res, { pressureDays, topServices, retention, noShow, billing });
    } catch (e) { next(e); }
  },

  /** GET /api/reports/sources */
  async sources(req, res, next) {
    try {
      const sources = await reportService.patientSources();
      ok(res, sources);
    } catch (e) { next(e); }
  }
};
