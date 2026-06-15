'use strict';
const router = require('express').Router();
const ctrl   = require('../controllers/queueController');

router.get('/',                    ctrl.index);
router.post('/call-next',          ctrl.callNext);
router.post('/no-show',            ctrl.noShow);
router.get('/waitlist',            ctrl.waitlist);
router.post('/waitlist',           ctrl.addWaitlist);
router.post('/waitlist/:id/promote', ctrl.promoteWaitlist);

module.exports = router;
