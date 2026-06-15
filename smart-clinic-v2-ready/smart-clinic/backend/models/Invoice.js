/**
 * Smart Clinic — Invoice Model
 * backend/models/Invoice.js
 */
'use strict';
const db = require('../config/database');

class Invoice {
  static async all() {
    const [rows] = await db.query(
      `SELECT i.*, p.name as patient_name FROM invoices i
       JOIN patients p ON p.id=i.patient_id ORDER BY i.id DESC`);
    return rows;
  }
  static async find(id) {
    const [rows] = await db.query('SELECT * FROM invoices WHERE id=?', [id]);
    return rows[0];
  }
  static async create(data) {
    const [r] = await db.query(
      `INSERT INTO invoices (patient_id,services,total,deposit,paid,date,method,status)
       VALUES (?,?,?,?,?,?,?,?)`,
      [data.patientId, JSON.stringify(data.services), data.total, data.deposit||0, data.paid, data.date, data.method, data.status]
    );
    return r.insertId;
  }
  static async totalRevenue(month) {
    const [rows] = await db.query(
      "SELECT SUM(paid) as total FROM invoices WHERE DATE_FORMAT(date,'%Y-%m')=?", [month]);
    return rows[0].total || 0;
  }
  static async pendingAmount() {
    const [rows] = await db.query("SELECT SUM(total-paid) as total FROM invoices WHERE status='جزئي'");
    return rows[0].total || 0;
  }
}
module.exports = Invoice;
