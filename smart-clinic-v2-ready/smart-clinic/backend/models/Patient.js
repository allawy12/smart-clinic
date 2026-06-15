/**
 * Smart Clinic — Patient Model
 * backend/models/Patient.js
 */
'use strict';
const db = require('../config/database');

class Patient {
  static async all() {
    const [rows] = await db.query('SELECT * FROM patients ORDER BY id DESC');
    return rows;
  }
  static async find(id) {
    const [rows] = await db.query('SELECT * FROM patients WHERE id=?', [id]);
    return rows[0];
  }
  static async search(term) {
    const [rows] = await db.query(
      'SELECT * FROM patients WHERE name LIKE ? OR phone LIKE ? OR address LIKE ?',
      [`%${term}%`, `%${term}%`, `%${term}%`]
    );
    return rows;
  }
  static async create(data) {
    const age    = (data.age === undefined || data.age === null || data.age === '' || data.age === '—') ? null : Number(data.age);
    const gender = data.gender && data.gender !== '—' ? data.gender : null;
    const blood  = data.bloodType && data.bloodType !== '—' ? data.bloodType : null;
    const history = data.history && data.history !== '—' ? data.history : null;
    const address = data.address && data.address !== '—' ? data.address : null;
    const [r] = await db.query(
      `INSERT INTO patients (code,name,phone,age,gender,address,blood_type,history,status,source)
       VALUES (?,?,?,?,?,?,?,?,?,?)`,
      [data.code, data.name, data.phone, age, gender, address, blood, history, 'نشط', data.source || 'استقبال']
    );
    return r.insertId;
  }
  static async recordVisit(id, date) {
    await db.query('UPDATE patients SET visits=visits+1, last_visit=? WHERE id=?', [date, id]);
  }
  static async update(id, data) {
    const age    = (data.age === undefined || data.age === null || data.age === '' || data.age === '—') ? null : Number(data.age);
    const gender = data.gender && data.gender !== '—' ? data.gender : null;
    const blood  = data.bloodType && data.bloodType !== '—' ? data.bloodType : null;
    const history = data.history && data.history !== '—' ? data.history : null;
    const address = data.address && data.address !== '—' ? data.address : null;
    await db.query(
      `UPDATE patients SET name=?,phone=?,age=?,gender=?,address=?,blood_type=?,history=? WHERE id=?`,
      [data.name, data.phone, age, gender, address, blood, history, id]
    );
  }
  static async delete(id) {
    await db.query('DELETE FROM patients WHERE id=?', [id]);
  }
  static async appointments(id) {
    const [rows] = await db.query('SELECT * FROM appointments WHERE patient_id=? ORDER BY date DESC', [id]);
    return rows;
  }
  static async invoices(id) {
    const [rows] = await db.query('SELECT * FROM invoices WHERE patient_id=? ORDER BY date DESC', [id]);
    return rows;
  }
  static async labResults(id) {
    const [rows] = await db.query('SELECT * FROM lab_results WHERE patient_id=? ORDER BY date DESC', [id]);
    return rows;
  }
}
module.exports = Patient;
