/**
 * Smart Clinic — Routes Aggregator
 * backend/routes/index.js
 */
'use strict';
const express = require('express');
const router  = express.Router();
const auth    = require('../middleware/auth');

router.use('/auth',         require('./authRoutes'));
router.use('/public',       require('./publicRoutes'));
router.use('/patients',     auth, require('./patientRoutes'));
router.use('/appointments', auth, require('./appointmentRoutes'));
router.use('/billing',      auth, require('./billingRoutes'));
router.use('/lab',          auth, require('./labRoutes'));
router.use('/doctors',      auth, require('./doctorRoutes'));
router.use('/inventory',    auth, require('./inventoryRoutes'));
router.use('/reports',      auth, require('./reportRoutes'));
router.use('/queue',        auth, require('./queueRoutes'));
router.use('/emergency',    auth, require('./emergencyRoutes'));

module.exports = router;
