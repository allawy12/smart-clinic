/**
 * Smart Clinic — User Model
 * backend/models/User.js
 */
'use strict';
const db = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  static async findByUsername(username) {
    const [rows] = await db.query('SELECT * FROM users WHERE username=?', [username]);
    return rows[0];
  }
  static async create({ username, password, role, name }) {
    const hash = await bcrypt.hash(password, 10);
    const [r] = await db.query(
      'INSERT INTO users (username,password,role,name) VALUES (?,?,?,?)',
      [username, hash, role, name]
    );
    return r.insertId;
  }
  static async verifyPassword(plain, hash) {
    return bcrypt.compare(plain, hash);
  }
}
module.exports = User;
