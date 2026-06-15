/**
 * Smart Clinic — Doctors Controller
 * backend/controllers/doctorsController.js
 */
'use strict';
const Doctor = require('../models/Doctor');
const { ok, fail } = require('../helpers/responseHelper');

module.exports = {
  /** GET /api/doctors */
  async index(req, res, next) {
    try {
      const doctors = await Doctor.all();
      ok(res, doctors);
    } catch (e) { next(e); }
  },

  /** GET /api/doctors/:id */
  async show(req, res, next) {
    try {
      const doctor = await Doctor.find(req.params.id);
      if (!doctor) return fail(res, 'الطبيب غير موجود', 404);
      ok(res, doctor);
    } catch (e) { next(e); }
  },

  /** POST /api/doctors */
  async store(req, res, next) {
    try {
      const { name } = req.body;
      if (!name) return fail(res, 'اسم الطبيب مطلوب', 422);
      const id = await Doctor.create(req.body);
      ok(res, { id }, 'تم إضافة الطبيب بنجاح', 201);
    } catch (e) { next(e); }
  },

  /** PUT /api/doctors/:id */
  async update(req, res, next) {
    try {
      await Doctor.update(req.params.id, req.body);
      ok(res, null, 'تم تحديث بيانات الطبيب');
    } catch (e) { next(e); }
  },

  /** PATCH /api/doctors/:id/status — متاح / إجازة / سيمشي بدري ... */
  async setStatus(req, res, next) {
    try {
      const { status } = req.body;
      await Doctor.setStatus(req.params.id, status);
      ok(res, null, `تم تحديث حالة الطبيب إلى: ${status}`);
    } catch (e) { next(e); }
  },

  /** GET /api/doctors/:id/commission?month=YYYY-MM */
  async commission(req, res, next) {
    try {
      const month = req.query.month || new Date().toISOString().slice(0,7);
      const revenue = await Doctor.commissionRevenue(req.params.id, month);
      const doctor  = await Doctor.find(req.params.id);
      const commission = Math.round(revenue * (doctor?.commission || 0) / 100);
      ok(res, { revenue, commissionRate: doctor?.commission, commission, salary: doctor?.salary, net: (doctor?.salary||0)+commission });
    } catch (e) { next(e); }
  }
};
