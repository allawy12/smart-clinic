/**
 * Smart Clinic — Inventory Controller
 * backend/controllers/inventoryController.js
 */
'use strict';
const Inventory = require('../models/Inventory');
const notificationService = require('../services/notificationService');
const { ok, fail } = require('../helpers/responseHelper');

module.exports = {
  /** GET /api/inventory */
  async index(req, res, next) {
    try {
      const items = await Inventory.all();
      ok(res, items);
    } catch (e) { next(e); }
  },

  /** GET /api/inventory/low-stock */
  async lowStock(req, res, next) {
    try {
      const items = await Inventory.lowStock();
      ok(res, items);
    } catch (e) { next(e); }
  },

  /** POST /api/inventory */
  async store(req, res, next) {
    try {
      const { name } = req.body;
      if (!name) return fail(res, 'اسم الصنف مطلوب', 422);
      const id = await Inventory.create(req.body);
      ok(res, { id }, 'تم إضافة الصنف', 201);
    } catch (e) { next(e); }
  },

  /** PATCH /api/inventory/:id/add-stock */
  async addStock(req, res, next) {
    try {
      const qty = +req.body.quantity || 0;
      await Inventory.addStock(req.params.id, qty);
      ok(res, null, `تم إضافة ${qty} وحدة`);
    } catch (e) { next(e); }
  },

  /** PUT /api/inventory/:id */
  async update(req, res, next) {
    try {
      await Inventory.update(req.params.id, req.body);
      ok(res, null, 'تم تحديث الصنف');
    } catch (e) { next(e); }
  },

  /** GET /api/inventory/check-alerts — trigger low-stock email */
  async checkAlerts(req, res, next) {
    try {
      const items = await Inventory.lowStock();
      if (items.length) await notificationService.notifyLowStock(items);
      ok(res, { count: items.length, items });
    } catch (e) { next(e); }
  }
};
