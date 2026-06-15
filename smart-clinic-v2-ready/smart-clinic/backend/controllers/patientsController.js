/**
 * Smart Clinic — Patients Controller
 * backend/controllers/patientsController.js
 */
'use strict';
const patientService = require('../services/patientService');
const { ok } = require('../helpers/responseHelper');

module.exports = {
  /** GET /api/patients?search= */
  async index(req, res, next) {
    try {
      const patients = await patientService.list(req.query.search);
      ok(res, patients);
    } catch (e) { next(e); }
  },

  /** GET /api/patients/:id — full profile (appointments + invoices + lab) */
  async show(req, res, next) {
    try {
      const profile = await patientService.getProfile(req.params.id);
      ok(res, profile);
    } catch (e) { next(e); }
  },

  /** POST /api/patients */
  async store(req, res, next) {
    try {
      const patient = await patientService.create(req.body);
      ok(res, patient, 'تم إضافة المريض بنجاح', 201);
    } catch (e) { next(e); }
  },

  /** PUT /api/patients/:id */
  async update(req, res, next) {
    try {
      const patient = await patientService.update(req.params.id, req.body);
      ok(res, patient, 'تم تحديث بيانات المريض');
    } catch (e) { next(e); }
  },

  /** DELETE /api/patients/:id */
  async destroy(req, res, next) {
    try {
      await patientService.remove(req.params.id);
      ok(res, null, 'تم حذف المريض');
    } catch (e) { next(e); }
  }
};
