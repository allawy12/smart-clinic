'use strict';
const router = require('express').Router();
const ctrl   = require('../controllers/patientsController');
const validate = require('../middleware/validate');
const { create, update } = require('../validators/patientValidator');

router.get('/',          ctrl.index);
router.get('/:id',       ctrl.show);
router.post('/',   create, validate, ctrl.store);
router.put('/:id', update, validate, ctrl.update);
router.delete('/:id',    ctrl.destroy);

module.exports = router;
