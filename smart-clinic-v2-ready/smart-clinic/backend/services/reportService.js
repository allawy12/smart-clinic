/**
 * Smart Clinic — Report Service (analytics & statistics)
 * backend/services/reportService.js
 */
'use strict';
const db = require('../config/database');

module.exports = {
  /**
   * Days of the week with highest patient load
   */
  async pressureDays() {
    const [rows] = await db.query(`
      SELECT DAYNAME(date) as day, COUNT(*) as count
      FROM appointments GROUP BY DAYNAME(date) ORDER BY count DESC LIMIT 5
    `);
    return rows;
  },
  /**
   * Most requested services
   */
  async topServices() {
    const [rows] = await db.query(`
      SELECT service, COUNT(*) as count FROM appointments
      GROUP BY service ORDER BY count DESC LIMIT 5
    `);
    return rows;
  },
  /**
   * Patient retention rate: % of patients with more than 1 visit
   */
  async retentionRate() {
    const [[{total}]] = await db.query('SELECT COUNT(*) as total FROM patients');
    const [[{ret_count}]] = await db.query('SELECT COUNT(*) as ret_count FROM patients WHERE visits > 1');
    return total ? Math.round((ret_count/total)*100) : 0;
  },
  /**
   * No-show rate
   */
  async noShowRate() {
    const [[{total}]] = await db.query('SELECT COUNT(*) as total FROM appointments');
    const [[{noshow}]] = await db.query("SELECT COUNT(*) as noshow FROM appointments WHERE workflow='noshow'");
    return total ? Math.round((noshow/total)*100) : 0;
  },
  /**
   * Patient acquisition sources breakdown
   */
  async patientSources() {
    const [rows] = await db.query(`
      SELECT source, COUNT(*) as count FROM patients
      GROUP BY source ORDER BY count DESC
    `);
    return rows;
  }
};
