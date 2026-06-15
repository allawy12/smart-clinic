/**
 * Smart Clinic — Doctor Model
 * backend/models/Doctor.js
 */
'use strict';
const db = require('../config/database');

class Doctor {
  static async all() {
    const [rows] = await db.query('SELECT * FROM doctors ORDER BY id');
    return rows;
  }
  static async find(id) {
    const [rows] = await db.query('SELECT * FROM doctors WHERE id=?', [id]);
    return rows[0];
  }
  static async create(data) {
    const [r] = await db.query(
      `INSERT INTO doctors (name,specialty,phone,commission,salary,status)
       VALUES (?,?,?,?,?,?)`,
      [data.name,data.specialty,data.phone,data.commission,data.salary,data.status||'متاح']
    );
    return r.insertId;
  }
  static async update(id, data) {
    await db.query(
      `UPDATE doctors SET name=?,specialty=?,phone=?,commission=?,salary=?,status=? WHERE id=?`,
      [data.name,data.specialty,data.phone,data.commission,data.salary,data.status,id]
    );
  }
  static async setStatus(id, status) {
    await db.query('UPDATE doctors SET status=? WHERE id=?', [status, id]);
  }
  static async commissionRevenue(id, month) {
    const [rows] = await db.query(
      `SELECT SUM(i.total) as revenue FROM invoices i
       JOIN appointments a ON a.patient_id=i.patient_id
       WHERE a.doctor_id=? AND DATE_FORMAT(i.date,'%Y-%m')=?`,
      [id, month]
    );
    return rows[0].revenue || 0;
  }
}
module.exports = Doctor;
