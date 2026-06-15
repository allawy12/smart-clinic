/**
 * Smart Clinic — JWT Configuration
 * backend/config/jwt.js
 */
'use strict';
require('dotenv').config();
const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'smart-clinic-secret-key';
const EXPIRES = process.env.JWT_EXPIRES_IN || '7d';

module.exports = {
  sign:   (payload) => jwt.sign(payload, SECRET, { expiresIn: EXPIRES }),
  verify: (token)   => jwt.verify(token, SECRET),
};
