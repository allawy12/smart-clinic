/**
 * Smart Clinic — Appointment Model
 * backend/models/Appointment.js
 */
'use strict';
const db = require('../config/database');

class Appointment {
  static async all(filters = {}) {
    let sql = `SELECT a.*, p.name as patient_name, d.name as doctor_name
               FROM appointments a
               JOIN patients p ON p.id=a.patient_id
               JOIN doctors d ON d.id=a.doctor_id WHERE 1=1`;
    const params = [];
    if (filters.date)     { sql += ' AND a.date=?';     params.push(filters.date); }
    if (filters.workflow) { sql += ' AND a.workflow=?'; params.push(filters.workflow); }
    sql += ' ORDER BY a.date DESC, a.time ASC';
    const [rows] = await db.query(sql, params);
    return rows;
  }
  static async find(id) {
    const [rows] = await db.query('SELECT * FROM appointments WHERE id=?', [id]);
    return rows[0];
  }
  static async create(data) {
    const [r] = await db.query(
      `INSERT INTO appointments (patient_id,doctor_id,service,date,time,status,workflow,fee,deposit,deposit_paid,notes)
       VALUES (?,?,?,?,?,?,?,?,?,?,?)`,
      [data.patientId, data.doctorId || null, data.service || 'كشف عام', data.date, data.time || '09:00', 'مؤكد', 'waiting', data.fee || 0, data.deposit || 0, false, data.notes || '']
    );
    return r.insertId;
  }
  static async updateWorkflow(id, workflow) {
    await db.query('UPDATE appointments SET workflow=? WHERE id=?', [workflow, id]);
  }
  static async confirmDeposit(id) {
    await db.query('UPDATE appointments SET deposit_paid=1 WHERE id=?', [id]);
  }
  static async cancel(id) {
    await db.query("UPDATE appointments SET status='ملغي', workflow='cancel' WHERE id=?", [id]);
  }
  static async todayCount() {
    const [rows] = await db.query("SELECT COUNT(*) as c FROM appointments WHERE date=CURDATE()");
    return rows[0].c;
  }
}
module.exports = Appointment;
