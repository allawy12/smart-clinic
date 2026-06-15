'use strict';
const router = require('express').Router();
const ctrl   = require('../controllers/doctorsController');
const roles  = require('../middleware/roles');

router.get('/',                   ctrl.index);
router.get('/:id',                ctrl.show);
router.post('/',    roles('admin'), ctrl.store);
router.put('/:id',  roles('admin'), ctrl.update);
router.patch('/:id/status',       ctrl.setStatus);
router.get('/:id/commission',     ctrl.commission);

module.exports = router;
