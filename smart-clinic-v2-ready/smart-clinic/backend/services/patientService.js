/**
 * Smart Clinic — Patient Service (business logic)
 * backend/services/patientService.js
 */
'use strict';
const Patient = require('../models/Patient');
const { patientCode } = require('../helpers/codeGenerator');

module.exports = {
  async list(search) {
    return search ? Patient.search(search) : Patient.all();
  },
  async getProfile(id) {
    const patient = await Patient.find(id);
    if (!patient) throw Object.assign(new Error('المريض غير موجود'), { status:404 });
    const [appointments, invoices, labResults] = await Promise.all([
      Patient.appointments(id),
      Patient.invoices(id),
      Patient.labResults(id),
    ]);
    return { ...patient, appointments, invoices, labResults };
  },
  async create(data) {
    if (!data.name || !data.phone) throw Object.assign(new Error('الاسم والهاتف مطلوبان'), { status:422 });
    const all = await Patient.all();
    const id = await Patient.create({ ...data, code: patientCode(all.length + 1) });
    return Patient.find(id);
  },
  async update(id, data) {
    await Patient.update(id, data);
    return Patient.find(id);
  },
  async remove(id) {
    await Patient.delete(id);
  }
};
