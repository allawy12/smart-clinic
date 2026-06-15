/**
 * Smart Clinic — Lab Controller
 * backend/controllers/labController.js
 */
'use strict';
const LabResult = require('../models/LabResult');
const { ok, fail } = require('../helpers/responseHelper');

module.exports = {
  /** GET /api/lab */
  async index(req, res, next) {
    try {
      const results = await LabResult.all();
      ok(res, results);
    } catch (e) { next(e); }
  },

  /** POST /api/lab */
  async store(req, res, next) {
    try {
      const { patientId, test, doctorId, date } = req.body;
      if (!patientId || !test) return fail(res, 'المريض ونوع التحليل مطلوبان', 422);
      const id = await LabResult.create({ patientId, test, doctorId, date });
      ok(res, { id }, 'تم إضافة طلب التحليل', 201);
    } catch (e) { next(e); }
  },

  /** PATCH /api/lab/:id/results */
  async setResults(req, res, next) {
    try {
      await LabResult.setResults(req.params.id, req.body.results || {});
      ok(res, null, 'تم تسجيل النتيجة بنجاح');
    } catch (e) { next(e); }
  }
};
