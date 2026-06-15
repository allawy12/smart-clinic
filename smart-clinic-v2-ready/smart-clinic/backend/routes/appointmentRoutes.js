'use strict';
const router = require('express').Router();
const ctrl   = require('../controllers/appointmentsController');
const validate = require('../middleware/validate');
const { create } = require('../validators/appointmentValidator');

router.get('/',                    ctrl.index);
router.get('/today',               ctrl.today);
router.post('/', create, validate, ctrl.store);
router.patch('/:id/advance',       ctrl.advance);
router.patch('/:id/noshow',        ctrl.noShow);
router.patch('/:id/cancel',        ctrl.cancel);
router.patch('/:id/deposit',       ctrl.confirmDeposit);

module.exports = router;
