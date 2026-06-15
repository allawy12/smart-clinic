/**
 * Smart Clinic — Public Routes (no auth required)
 * backend/routes/publicRoutes.js
 *
 * Used by the public patient registration page (register.html)
 */
'use strict';
const router = require('express').Router();
const Doctor = require('../models/Doctor');
const patientService = require('../services/patientService');
const appointmentService = require('../services/appointmentService');
const { ok, fail } = require('../helpers/responseHelper');

/** GET /api/public/doctors — list of doctors for the booking form */
router.get('/doctors', async (req, res, next) => {
  try {
    const doctors = await Doctor.all();
    ok(res, doctors.map(d => ({ id: d.id, name: d.name, specialty: d.specialty, status: d.status })));
  } catch (e) { next(e); }
});

/**
 * POST /api/public/register
 * Patient self-registration (+ optional first appointment booking)
 * body: { name, phone, age, gender, address, bloodType, history, doctorId, date, time, service }
 */
router.post('/register', async (req, res, next) => {
  try {
    const { name, phone } = req.body;
    if (!name || !phone) return fail(res, 'الاسم ورقم الموبايل مطلوبان', 422);
    if (!/^01[0-9]{9}$/.test(phone)) return fail(res, 'رقم الموبايل غير صحيح (يجب أن يبدأ بـ 01 ويكون 11 رقم)', 422);

    const patient = await patientService.create({ ...req.body, source: 'اونلاين' });

    let appointment = null;
    const { doctorId, date, time, service } = req.body;
    if (doctorId && date && time) {
      appointment = await appointmentService.create({
        patientId: patient.id,
        doctorId,
        service: service || 'كشف عام',
        date, time,
        fee: 0, deposit: 0,
        notes: 'تسجيل ذاتي من صفحة الحجز العامة',
        phone,
      });
    }

    ok(res, { patient, appointment }, 'تم التسجيل بنجاح ✅ — هيتم التواصل معك لتأكيد الموعد', 201);
  } catch (e) { next(e); }
});

module.exports = router;
