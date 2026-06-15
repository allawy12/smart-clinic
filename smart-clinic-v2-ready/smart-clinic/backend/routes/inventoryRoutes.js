'use strict';
const router = require('express').Router();
const ctrl   = require('../controllers/inventoryController');

router.get('/',                  ctrl.index);
router.get('/low-stock',         ctrl.lowStock);
router.get('/check-alerts',      ctrl.checkAlerts);
router.post('/',                 ctrl.store);
router.patch('/:id/add-stock',   ctrl.addStock);
router.put('/:id',               ctrl.update);

module.exports = router;
