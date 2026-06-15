/**
 * Smart Clinic — Billing Service (business logic)
 * backend/services/billingService.js
 */
'use strict';
const Invoice = require('../models/Invoice');
const { invoiceCode } = require('../helpers/codeGenerator');
const { today } = require('../helpers/dateHelper');

module.exports = {
  async list() {
    return Invoice.all();
  },
  async create(data) {
    if (!data.patientId || !data.services?.length) {
      throw Object.assign(new Error('المريض والخدمات مطلوبة'), { status:422 });
    }
    const total = data.services.reduce((sum, s) => sum + (s.price || 0), 0);
    const id = await Invoice.create({
      patientId: data.patientId,
      services: data.services.map(s => s.name),
      total,
      deposit: data.deposit || 0,
      paid: total - (data.deposit || 0) >= 0 ? total : data.paid || total,
      date: data.date || today(),
      method: data.method || 'كاش',
      status: 'مدفوع',
    });
    return Invoice.find(id);
  },
  async summary() {
    const month = today().slice(0,7);
    const [revenue, pending, all] = await Promise.all([
      Invoice.totalRevenue(month),
      Invoice.pendingAmount(),
      Invoice.all(),
    ]);
    return { revenue, pending, count: all.length };
  }
};
