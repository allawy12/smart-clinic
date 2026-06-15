'use strict';
const router = require('express').Router();
const ctrl   = require('../controllers/emergencyController');

router.get('/status',         ctrl.status);
router.patch('/toggle',       ctrl.toggle);
router.post('/case',          ctrl.registerCase);
router.get('/closing-report', ctrl.closingReport);

module.exports = router;
