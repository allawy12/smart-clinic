'use strict';
const router = require('express').Router();
const ctrl   = require('../controllers/reportsController');

router.get('/overview', ctrl.overview);
router.get('/sources',  ctrl.sources);

module.exports = router;
