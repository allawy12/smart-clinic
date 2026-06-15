'use strict';
const router = require('express').Router();
const ctrl   = require('../controllers/labController');

router.get('/',                  ctrl.index);
router.post('/',                 ctrl.store);
router.patch('/:id/results',     ctrl.setResults);

module.exports = router;
