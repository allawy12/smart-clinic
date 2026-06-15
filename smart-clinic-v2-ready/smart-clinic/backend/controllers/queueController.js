/**
 * Smart Clinic — Queue Controller
 * backend/controllers/queueController.js
 */
'use strict';
const queueService = require('../services/queueService');
const { ok, fail } = require('../helpers/responseHelper');

module.exports = {
  /** GET /api/queue */
  async index(req, res) {
    ok(res, { queue: queueService.getQueue(), stats: queueService.stats() });
  },

  /** POST /api/queue/call-next */
  async callNext(req, res, next) {
    try {
      const result = await queueService.callNext();
      ok(res, result, 'تم استدعاء الدور التالي');
    } catch (e) { next(e); }
  },

  /** POST /api/queue/no-show */
  async noShow(req, res) {
    const removed = queueService.markNoShow();
    ok(res, removed, 'تم تسجيل الغياب');
  },

  /** GET /api/queue/waitlist */
  async waitlist(req, res) {
    ok(res, queueService.getWaitlist());
  },

  /** POST /api/queue/waitlist */
  async addWaitlist(req, res) {
    const { name, phone, doc } = req.body;
    if (!name || !phone) return fail(res, 'الاسم والموبايل مطلوبان', 422);
    const list = queueService.addToWaitlist({ id: Date.now(), name, phone, doc, addedAt: new Date().toLocaleTimeString('ar-EG') });
    ok(res, list, 'تم الإضافة لقائمة الانتظار');
  },

  /** POST /api/queue/waitlist/:id/promote */
  async promoteWaitlist(req, res, next) {
    try {
      const person = await queueService.promoteWaitlist(+req.params.id);
      if (!person) return fail(res, 'غير موجود في القائمة', 404);
      ok(res, person, 'تم ترقية المريض من قائمة الانتظار وإشعاره');
    } catch (e) { next(e); }
  }
};
