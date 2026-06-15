'use strict';
const router = require('express').Router();
const ctrl   = require('../controllers/billingController');
const validate = require('../middleware/validate');
const { create } = require('../validators/billingValidator');

router.get('/',          ctrl.index);
router.get('/summary',   ctrl.summary);
router.post('/', create, validate, ctrl.store);

module.exports = router;
