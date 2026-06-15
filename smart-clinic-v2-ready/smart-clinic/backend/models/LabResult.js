/**
 * Smart Clinic — Lab Result Model
 * backend/models/LabResult.js
 */
'use strict';
const db = require('../config/database');

class LabResult {
  static async all() {
    const [rows] = await db.query(
      `SELECT l.*, p.name as patient_name FROM lab_results l
       JOIN patients p ON p.id=l.patient_id ORDER BY l.date DESC`);
    return rows;
  }
  static async create(data) {
    const [r] = await db.query(
      `INSERT INTO lab_results (patient_id,test,date,doctor_id,status,results)
       VALUES (?,?,?,?,?,?)`,
      [data.patientId,data.test,data.date,data.doctorId,'معلق','{}']
    );
    return r.insertId;
  }
  static async setResults(id, results) {
    await db.query(`UPDATE lab_results SET status='جاهز', results=? WHERE id=?`, [JSON.stringify(results), id]);
  }
}
module.exports = LabResult;
